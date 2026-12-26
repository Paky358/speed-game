/* =========================================================
   🦸 L'ASTA · I SUPERPOTERI · il mondo e le frasi del racconto. RIFATTO DA CAPO il 26 dic 2026: la prima versione (una commedia di quartiere) l'ha bocciata
   il proprietario, «serve una storia vera, non le gag… Roba seria». IN PROVA: lo vede solo IL PAPPONE. Lo stesso motore e lo stesso disegno dello zombie
   (js/asta-zombie.js, js/asta-zombie-vista.js): qui il MONDO (SG_ASTA_MONDI.superpoteri) e le FRASI (SG_ASTA_SUPERPOTERI). Le carte: data/asta-superpoteri.js.
   LA STORIA: Nox ha messo una bomba sotto la città (24 ore) e dà la caccia agli eroi, uno per uno. Prima tappa sempre 🌆 il primo attacco (il potere), poi
   ⚔️ faccia a faccia con Nox, 🏦 gli ostaggi, 🕳️ in trappola, 🚁 la caccia, 🚨 l'assalto al covo, 🚧 il posto di blocco, 🔎 l'interrogatorio.
   Chi non regge CADE; la ferita la cura la spalla quando libera dalla trappola. L'ultimo in piedi ferma Nox e la bomba GRAZIE AL SUO POTERE («finale» di ogni potere).
   L'evento raro 💥 «eroi contro»: un motivo vero, e chi perde ci rimette una carta. Il duello finale è spento (eventi.elicottero 0): così il finale nomina sempre il potere.
   LE REGOLE (guida: D:\\SG-asta-prove\\superpoteri\\nuovo\\GUIDA.md; docs/giochi/asta.md): dove siamo, cosa fa QUELLA carta, cosa cambia per {A}; pericolo vero, mai la gag;
   {A} mai maschile né femminile. tag: r = si fa notare. Ogni frase è «fatto ¦ battuta».
   ========================================================= */
window.SG_ASTA_SUPERPOTERI = {
  ogg: {
    // ---------------- ⚡ IL SUPERPOTERE ----------------
    "Volare": { tag: "r",
      attacco: {
        ok: ["Il palazzo brucia e le scale non ci sono più. {A} vola di finestra in finestra e porta giù tutti, uno a uno.",
          "Dal ponte spezzato un'auto pende nel vuoto. {A} vola fin lì e tira fuori chi guida un attimo prima che cada."],
        perde: ["Un raggio nero va dritto verso l'ospedale. {A} vola a mettersi in mezzo: l'ospedale è salvo, il volo è spento."],
        ferito: ["Un operaio cade dalla gru. {A} lo prende al volo a un metro da terra e atterra male: caviglia rotta."]
      },
      scontro: {
        ok: ["Nox stringe {A} per la gola. Salgono insieme, cento metri sopra il porto, finché Nox molla e cade in mare.",
          "Nox fa crollare il tetto sotto i piedi di {A}. Precipita tutto, tranne chi sa volare."],
        perde: ["Il raggio nero prende {A} in pieno a dieci metri da terra. Un tendone salva le ossa, ma il volo è spento."],
        ferito: ["{A} vola via tra due palazzi, ma il raggio nero passa di striscio: una lunga bruciatura sulla schiena."],
        male: ["In cielo non c'è un muro dietro cui ripararsi. Nox prende la mira con calma, e {A} cade da molto in alto."]
      },
      finale: ["{A} piomba dal cielo su Nox, lo stende e porta la bomba oltre le nuvole. Il lampo non tocca un solo tetto.",
        "In cima alla torre Nox alza il detonatore. {A} arriva in volo, glielo strappa e porta lui dritto in cella. ¦ Il conto alla rovescia si ferma lì."] },
    "La Forza di Hulk": { tag: "r",
      attacco: {
        ok: ["Il soffitto della stazione cede. {A} lo regge a braccia alzate finché l'ultimo pendolare è in strada.",
          "Un carro armato avanza sulla folla. {A} lo solleva da terra e lo posa rovesciato, coi soldati ancora dentro."],
        perde: ["{A} solleva dodici vagoni deragliati, uno dopo l'altro. Sotto c'è gente viva. Con l'ultimo la forza finisce."],
        ferito: ["Una ciminiera cade verso le case. {A} la prende al volo e la posa nel cortile vuoto, con una spalla slogata."]
      },
      scontro: {
        ok: ["Nox è forte come dieci uomini, {A} come cento. Basta un pugno, e Nox finisce dall'altra parte del fiume.",
          "{A} batte le mani una volta sola. L'onda d'urto spazza la piazza e porta via le auto, i lampioni e Nox."],
        perde: ["{A} stringe la mano di Nox fino a piegare il metallo. Il raggio nero parte da quella mano: la forza è spenta."],
        ferito: ["Pugno contro pugno: l'asfalto si spacca per cento metri. Nox arretra, a {A} restano due dita rotte."],
        male: ["La forza di Hulk arriva con la rabbia. Nox non le dà il tempo: spara subito, e {A} cade prima di arrabbiarsi."]
      },
      finale: ["Nox si chiude con la bomba sotto una collina. {A} solleva la collina, afferra lui e strappa via il timer. ¦ In città tremano appena i lampadari.",
        "{A} piega una trave d'acciaio intorno a Nox come una corda. Poi apre la bomba a mani nude e strappa l'innesco."] },
    "Invisibilità": { tag: "",
      attacco: {
        ok: ["Il blindato avanza sulla folla. {A} sale a bordo senza che nessuno veda, spegne il motore e sfila la chiave.",
          "Un cecchino sul campanile tiene ferma tutta la piazza. {A}, invisibile, sale le scale e gli toglie il fucile."],
        perde: ["Il raggio nero va verso un'ambulanza, ma in mezzo c'è {A}. L'ambulanza riparte, l'invisibilità è spenta."],
        ferito: ["{A} tiene aperto il cancello mentre la folla scappa. Nessuno può evitare chi non si vede: due costole rotte."]
      },
      scontro: {
        ok: ["Nox chiude la porta e cerca {A} in tutta la stanza, a vuoto. Quando la riapre per andarsene, escono in due.",
          "Nox para tutti i colpi che vede. Quelli di {A} non si vedono, e dopo il quinto è Nox a ritirarsi."],
        perde: ["Comincia a piovere, e l'acqua disegna {A} nell'aria. Il raggio nero va a segno: l'invisibilità è finita."],
        ferito: ["Nox non vede {A}, ma vede le impronte che si formano nella polvere. Spara lì: una caviglia bruciata."],
        male: ["{A} non si vede, ma nella cella frigorifera il fiato fa una nuvola bianca. Nox spara lì, e non sbaglia."]
      },
      finale: ["Nox sorveglia la porta e aspetta {A}. Una mano invisibile ha già spento la bomba, e ora si chiude su di lui. ¦ Fuori, la città è salva.",
        "Nox mostra il detonatore in diretta. Tutti lo vedono volare via da solo: è {A}, che poi stende lui. ¦ La città esulta, e non sa per chi."] },
    "La Velocità di Flash": { tag: "",
      attacco: {
        ok: ["I soldati sparano sulla folla. {A} corre più veloce dei colpi: quando arrivano, la piazza è vuota.",
          "Cento passeggeri su un treno senza freni. Prima della curva {A} li ha già portati tutti sulla banchina."],
        perde: ["Per svuotare la galleria che crolla {A} corre oltre ogni limite. Escono tutti. Quella velocità non torna più."],
        ferito: ["{A} toglie un uomo da sotto la gru che cade. A quella velocità basta un gradino: ginocchio rotto."]
      },
      scontro: {
        ok: ["Nox spara. Prima che il raggio tocchi il muro, {A} ha fatto il giro dell'isolato e lo colpisce alle spalle.",
          "{A} corre intorno a Nox e alza un muro di polvere. Quando la polvere si posa, nella piazza c'è solo Nox."],
        perde: ["{A} corre più del raggio nero per tre strade. La quarta è chiusa: il raggio arriva e la velocità si spegne."],
        ferito: ["Nox spara dieci volte. {A} schiva nove colpi. Il decimo brucia un fianco."],
        male: ["Nox non insegue: spezza la strada. A quella velocità {A} vede la buca troppo tardi e non si rialza più."]
      },
      finale: ["Il dito di Nox scende sul pulsante. Prima che lo tocchi, {A} stacca i fili della bomba e mette lui a terra. ¦ La città non se n'è nemmeno accorta.",
        "Tre secondi. {A} corre sull'acqua, lascia la bomba al largo e torna a stendere Nox. In città arriva un tuono."] },
    "Leggere nel Pensiero": { tag: "",
      attacco: {
        ok: ["Sotto le macerie nessuno ha più voce per gridare. {A} sente i loro pensieri e dice ai pompieri dove scavare.",
          "Nella folla c'è un uomo di Nox con un detonatore in tasca. {A} sente che cosa pensa e gli blocca il polso."],
        perde: ["La metro è minata. {A} legge cento soldati insieme e trova tutte le mine. Poi le menti tacciono per sempre."],
        ferito: ["{A} legge nella mente del cecchino chi sarà il bersaglio e gli fa da scudo. Il colpo brucia una spalla."]
      },
      scontro: {
        ok: ["Nox pensa: «A sinistra». {A} si butta a destra prima ancora che il raggio parta, e infila le scale.",
          "{A} cerca nella mente di Nox e trova la sua paura: una crepa nell'armatura. Un colpo lì, e Nox si ritira."],
        perde: ["{A} entra nella mente di Nox e ci resta un secondo di troppo. Il raggio nero parte: ora c'è solo silenzio."],
        ferito: ["Nox pensa a un colpo alla testa. {A} lo sente e si abbassa in tempo: il raggio brucia soltanto una spalla."],
        male: ["Nox svuota la mente e spara senza pensare. {A} aspetta un pensiero che non arriva. Arriva il raggio, l'ultimo."]
      },
      finale: ["«Il codice non lo avrai mai», dice Nox. Ma intanto lo pensa. {A} lo legge, lo digita e il timer si ferma. ¦ Nox è in manette. La città è salva.",
        "Nox dice: «Taglia il rosso». {A} gli legge nel pensiero che è il blu. Taglia quello, poi stende lui. ¦ La città non salta per una bugia."] },
    "Teletrasporto": { tag: "",
      attacco: {
        ok: ["L'ospedale sta crollando. {A} compare in ogni stanza, prende una mano e riappare nel parco. Novanta volte.",
          "Il camion dei prigionieri arriva alla base di Nox. I soldati lo aprono ed è vuoto: {A} li ha portati a casa."],
        perde: ["Quaranta persone in una galleria allagata. {A} le porta fuori una a una, e con l'ultima il potere si consuma."],
        ferito: ["{A} appare nel rogo, afferra un pompiere e sparisce con lui. Quel secondo costa un'ustione al braccio."]
      },
      scontro: {
        ok: ["Nox afferra {A}. Un attimo dopo sono su uno scoglio in mezzo al mare, e solo uno dei due può sparire.",
          "Il raggio nero colpisce il vuoto. {A} riappare dietro Nox, lo spinge giù dal tetto e sparisce."],
        perde: ["Il raggio nero prende {A} nell'istante della partenza. L'arrivo è al porto, in salvo, ma era l'ultimo viaggio."],
        ferito: ["{A} sparisce in fretta, senza scegliere dove. Riappare a tre metri da terra, e cadendo si rompe un polso."],
        male: ["Due volte {A} riappare alle spalle di Nox. Alla terza il raggio nero è già puntato lì, e non c'è una quarta."]
      },
      finale: ["La bomba ha due chiavi ai due capi della città. {A} si teletrasporta, le gira entrambe e porta Nox in cella. ¦ La città non salterà.",
        "Nox preme il pulsante. Col teletrasporto {A} ha già lasciato la bomba in un deserto, e ora torna per lui. ¦ La città è ancora lì, tutta."] },
    "Fermare il Tempo": { tag: "",
      attacco: {
        ok: ["Il treno corre verso i binari interrotti. {A} ferma il tempo, gira lo scambio a mano e il treno passa oltre.",
          "I soldati premono il grilletto e non parte un colpo: nel tempo fermo {A} ha tolto le munizioni a tutti."],
        perde: ["{A} tiene fermo il tempo un'ora intera per svuotare l'ospedale che crolla. Quando riparte, non si ferma più."],
        ferito: ["Nel tempo fermo {A} toglie una donna da sotto il cornicione, ma non riesce a scansarsi: una costola rotta."]
      },
      scontro: {
        ok: ["Il raggio nero è a un dito dalla fronte. {A} ferma il tempo, fa un passo di lato e se ne va.",
          "{A} ferma il tempo e gira la mano di Nox verso l'alto. Poi il raggio parte, e il soffitto cade addosso a Nox."],
        perde: ["{A} ferma il tempo un istante troppo tardi: il raggio nero è già arrivato, e il tempo non ubbidisce più."],
        ferito: ["Il raggio nero tocca già la spalla quando {A} ferma il tempo e si scansa. La bruciatura resta."],
        male: ["Per fermare il tempo bisogna vedere il colpo. Nox arriva da dietro, e l'ultimo secondo di {A} è già passato."]
      },
      finale: ["Nox comincia una minaccia. {A} ferma il tempo, spegne la bomba e lo chiude in cella. La minaccia finisce lì.",
        "Il timer segna uno. {A} ferma il tempo, porta la bomba in mare aperto e incatena Nox. Poi il tempo riparte. ¦ Un tuono lontano. La città è intera."] },
    "Comandare i Fulmini": { tag: "r",
      attacco: {
        ok: ["L'ospedale è al buio, con tre operazioni in corso. {A} guida un fulmine sul generatore, e torna la luce.",
          "I droni sparano sulla gente lungo il fiume. {A} alza una mano: dieci fulmini, e in acqua cadono dieci rottami."],
        perde: ["I cavi della corrente cadono sulla folla. {A} attira tutta la scarica su di sé, e il cielo non risponde più."],
        ferito: ["Un fulmine di {A} abbatte un traliccio davanti ai blindati. Si fermano, ma la scarica torna: mano ustionata."]
      },
      scontro: {
        ok: ["Piove, e Nox è coperto di metallo. {A} lo indica col dito: il fulmine lo scaglia attraverso due muri.",
          "Al raggio nero {A} risponde con un fulmine. Si scontrano a mezz'aria, e lo scoppio butta Nox giù dal tetto."],
        perde: ["Il raggio nero prende {A} con le braccia alzate al cielo. Le nuvole si aprono: i fulmini non ubbidiscono più."],
        ferito: ["Un fulmine di {A} abbatte Nox sulla scala di ferro. Ma il ferro porta la corrente a tutti: due mani bruciate."],
        male: ["Trenta metri sotto terra i fulmini non arrivano. Nox ha scelto bene dove aspettare {A}, che non risale più."]
      },
      finale: ["Nox è sulla torre col detonatore. Un fulmine di {A} abbatte lui, un altro brucia i circuiti della bomba. ¦ La città riaccende le luci.",
        "{A} chiude tutto il temporale in un solo fulmine. Nox crolla, la bomba si fonde, la città esce dai rifugi."] },
    "I Poteri di Superman": { tag: "r",
      attacco: {
        ok: ["Un aereo perde quota sopra le case. {A} ci vola sotto, lo regge con le mani e lo posa piano sul fiume.",
          "Il grattacielo si piega sulla piazza. {A} vola fin lassù e lo regge con le spalle finché è uscito l'ultimo."],
        perde: ["La centrale sta per scoppiare. {A} ci entra in volo e la spegne con le mani. Ne esce a piedi, senza poteri."],
        ferito: ["{A} regge la volta della metro finché la gente è fuori. Quando la lascia andare, una spalla è fuori posto."]
      },
      scontro: {
        ok: ["Nox spara. Dagli occhi di {A} parte un raggio rosso che respinge quello nero, fino a bruciargli la mano.",
          "Nox scaglia un camion vuoto addosso a {A}. Una mano sola lo ferma, e il camion torna indietro, contro Nox."],
        perde: ["Il raggio nero colpisce {A} in volo, sopra il mare. L'acqua salva la vita, ma si torna a riva senza poteri."],
        ferito: ["Un pugno di {A} manda Nox attraverso tre muri. Ma il raggio era già partito, e lascia un fianco bruciato."],
        male: ["Nox apre una scatola di piombo, e dentro brilla una pietra verde. {A} cade in ginocchio e non si rialza più."]
      },
      finale: ["Nox preme il pulsante. La pelle d'acciaio di {A} si chiude sulla bomba e regge lo scoppio. Adesso tocca a lui. ¦ In città è arrivato solo un po' di vento.",
        "Il soffio gelido di {A} congela la bomba a due secondi dallo zero. Per Nox basta un pugno. ¦ Il timer segna due. Resterà così."] },
    "I Poteri di Spider-Man": { tag: "",
      attacco: {
        ok: ["Un autobus pende dal viadotto. {A} lo lega al pilone con la ragnatela, e i passeggeri escono da dietro.",
          "Un cornicione si stacca sopra la folla. La ragnatela di {A} lo ferma a due metri dalle teste."],
        perde: ["{A} tiene insieme il palazzo con cento ragnatele finché escono tutti. Poi dai polsi non esce più un filo."],
        ferito: ["Le ragnatele di {A} fermano il treno a un metro dal vuoto. Lo strappo è tremendo: una spalla slogata."]
      },
      scontro: {
        ok: ["Una ragnatela sugli occhi di Nox, un'altra sul palazzo di fronte: {A} è già tre strade più in là.",
          "Nox spara alle spalle. Il senso di ragno avverte {A} un attimo prima, e il raggio prende solo il muro."],
        perde: ["Nox afferra la ragnatela e tira. {A} gli finisce davanti, il raggio nero parte: niente più fili né riflessi."],
        ferito: ["{A} si arrampica su un muro a mani nude, ma Nox fa crollare il muro. Tre piani più giù, una costola rotta."],
        male: ["{A} si lancia tra i palazzi. Nox non mira a chi salta: mira alla ragnatela. Il filo si spezza sopra il vuoto."]
      },
      finale: ["{A} incolla Nox al muro e avvolge la bomba in cento strati di ragnatela. L'esplosione resta lì dentro. ¦ In città tremano soltanto i vetri.",
        "Nox getta la bomba dal tetto. {A} la riprende con la ragnatela, poi lega lui. La città è salva per un filo."] },
    "L'Ultima Armatura di Iron Man": { tag: "",
      attacco: {
        ok: ["Un elicottero precipita sul mercato. {A} accende i razzi dell'armatura, lo prende al volo e lo posa sul molo.",
          "Cento soldati, cento bersagli sul visore dell'armatura. {A} spara cento colpi insieme, e centra solo i fucili."],
        perde: ["Un pompiere è chiuso nel rogo. {A} gli manda addosso l'armatura: lui ne esce vivo, lei si fonde sulla soglia."],
        ferito: ["{A} regge un palazzo coi razzi dell'armatura al massimo finché è vuoto. Sotto la corazza cede una costola."]
      },
      scontro: {
        ok: ["{A} scarica su Nox il raggio dell'armatura, a piena potenza. Lui attraversa tre muri e non torna indietro.",
          "Nox apre l'armatura con le mani, e dentro non c'è nessuno. {A} la guida da un tetto, tre strade più in là."],
        perde: ["Il raggio nero spegne l'armatura: cento chili di metallo fermo. {A} apre i ganci a mano e scappa senza."],
        ferito: ["Nox piega la corazza come latta. {A} riaccende i razzi e gli sfugge, ma il metallo ha rotto due costole."],
        male: ["Armatura all'uno per cento. Nox aspetta che la luce sul petto di {A} si spenga, poi colpisce. Finisce così."]
      },
      finale: ["L'armatura si stacca da {A}, si chiude su Nox e diventa la sua cella. Poi la voce del casco dice: «Filo blu». ¦ Tagliato. Il timer si ferma.",
        "La bomba scoppia. {A} ne assorbe la forza nell'armatura e la scarica su Nox, in un raggio solo. ¦ In città ne arriva soltanto la luce."] },
    "Il Martello di Thor": { tag: "r",
      attacco: {
        ok: ["Un carro armato punta la piazza. Il martello di {A} gli strappa il cannone, fa il giro e torna in mano.",
          "Il rifugio è in fiamme e la porta blindata non si apre. Il martello di {A} la abbatte, ed escono in sessanta."],
        perde: ["Il raggio nero punta la scuola. {A} gli lancia contro il martello: la scuola è salva, il martello va in pezzi."],
        ferito: ["Un blindato corre sulla folla. {A} lo ferma con una martellata, ma una lamiera apre un taglio nel fianco."]
      },
      scontro: {
        ok: ["Nox afferra il martello caduto e non riesce ad alzarlo da terra. Il pugno di {A} lo trova ancora chinato.",
          "{A} fa roteare il martello e si alza in volo con lui. Il raggio di Nox colpisce solo il marciapiede vuoto."],
        perde: ["{A} lancia il martello. Nox non si scansa: spara al martello, e a terra ricadono soltanto schegge."],
        ferito: ["{A} para il raggio nero col martello e lo rimanda a Nox. Il contraccolpo, però, rompe un polso."],
        male: ["Il martello torna sempre in mano, ma ci mette due secondi. Nox spara al primo, e {A} non lo riprende più."]
      },
      finale: ["{A} posa il martello sul petto di Nox, che non riesce a spostarlo. Poi, con calma, stacca i fili della bomba. ¦ La città può tornare a dormire.",
        "Il fulmine più grande mai visto scende sul martello di {A} e brucia l'armatura di Nox e il timer della bomba. ¦ La città è al buio, ma è salva."] },
    "Tutti i Gadget di Batman": { tag: "",
      attacco: {
        ok: ["{A} riempie la strada di fumo. Dal fumo escono lame a pipistrello, e i fucili dei soldati cadono uno a uno.",
          "Il cavo della funivia si sta spezzando. {A} aggancia la cabina col rampino e la riporta alla stazione."],
        perde: ["La galleria è crollata. {A} usa ogni gadget che ha per aprire un varco. Escono in cento, la cintura è vuota."],
        ferito: ["{A} scende nel crollo col rampino e risale con due operai. Il cavo regge, la mano no: un taglio profondo."]
      },
      scontro: {
        ok: ["Nox prende al volo la lama a pipistrello. {A} ci contava: è una bomba, e Nox vola dall'altra parte della sala.",
          "Una fiala di fumo ai piedi di Nox, il rampino sul lucernario: quando l'aria si schiarisce, {A} non c'è."],
        perde: ["Nox strappa la cintura a {A} e la stritola nel pugno: fumogeni, rampino, lame. Resta solo una finestra aperta."],
        ferito: ["Il rampino porta {A} fuori dalla finestra mentre Nox spara. Il vetro apre un taglio lungo tutto il braccio."],
        male: ["Quaranta gadget nella cintura e un secondo per scegliere. {A} ne impiega due: Nox spara, ed è la fine."]
      },
      finale: ["{A} acceca Nox col fumo e lo appende al soffitto col rampino. Poi una lama a pipistrello trancia l'innesco.",
        "Nox preme il detonatore: niente. Un gadget di {A} copre il segnale da un'ora, e un altro gli chiude i polsi."] },
    "I Poteri di Wonder Woman": { tag: "",
      attacco: {
        ok: ["I soldati sparano sulla gente in fuga. {A} si mette in mezzo e para ogni colpo coi bracciali.",
          "{A} stringe un ufficiale nel lazo della verità. Lui deve dire dov'è la mina, e la stazione si svuota in tempo."],
        perde: ["La tribuna dello stadio cede. {A} la regge col lazo finché è vuota. Poi il lazo si spezza, e i poteri con lui."],
        ferito: ["Una raffica va verso un'ambulanza. {A} la para coi bracciali, ma un colpo passa: un taglio nel fianco."]
      },
      scontro: {
        ok: ["Nox scaglia un'auto. {A} la taglia in due con la spada e continua ad avanzare: alla fine è lui a ritirarsi.",
          "Nel lazo della verità Nox non può mentire: dice dove ha messo i suoi soldati. {A} fugge dall'altra parte."],
        perde: ["Nox afferra il lazo e ci fa correre dentro il raggio nero. {A} molla la presa, ma i poteri sono già spenti."],
        ferito: ["Stretto nel lazo, Nox dà uno strappo tremendo. {A} non molla finché lui cade, ma una spalla si sloga."],
        male: ["Nox spara a un passante. {A} lo salva coi bracciali, ma scopre la schiena. Il colpo dopo arriva lì, l'ultimo."]
      },
      finale: ["Stretto nel lazo della verità, Nox deve dire il codice della bomba. {A} lo digita all'ultimo secondo. ¦ La prima verità di Nox salva la città.",
        "{A} batte i bracciali uno contro l'altro: l'onda d'urto stende Nox e spacca il timer. Le strade tornano piene."] },
    "Lo Scudo di Capitan America": { tag: "",
      attacco: {
        ok: ["{A} lancia lo scudo: rimbalza su un lampione, su un muro, su un blindato. Tre soldati a terra, piazza libera.",
          "Una granata rotola tra la gente. {A} la copre con lo scudo e ci si butta sopra: un colpo sordo, nessun ferito."],
        perde: ["{A} incastra lo scudo sotto la volta che cede. Escono tutti, ma lo scudo resta là sotto a reggere la galleria."],
        ferito: ["Piovono vetri dal grattacielo. {A} ripara con lo scudo due passanti: loro sono salvi, il suo braccio è ferito."]
      },
      scontro: {
        ok: ["Il raggio nero rimbalza sullo scudo e torna indietro. Nox si butta a terra, e {A} ha il tempo di sparire.",
          "Sesto piano, Nox è sulla porta. {A} salta dalla finestra, atterra sullo scudo e si rialza."],
        perde: ["{A} lancia lo scudo. Nox lo prende al volo e se lo infila al braccio: adesso è suo, e bisogna correre."],
        ferito: ["Lo scudo ferma il pugno di Nox senza un graffio. Il braccio di {A}, che lo tiene, si rompe."],
        male: ["Lo scudo para tutto quello che arriva davanti. Nox fa crollare il soffitto, e {A} non esce più da lì."]
      },
      finale: ["Lo scudo di {A} rimbalza sul muro, trancia il filo della bomba, stende Nox e torna al braccio. Un lancio solo.",
        "Nox chiude la porta blindata. Lo scudo di {A} si incastra nello spiraglio: un pugno a lui, un taglio ai fili. ¦ Fuori la città non sa quanto c'è mancato."] },
    "Passare Attraverso i Muri": { tag: "",
      attacco: {
        ok: ["Chi dà la mano a {A} passa attraverso le macerie: dal palazzo crollato escono in undici, in fila.",
          "La metro si allaga e la serranda è bloccata. {A} ci passa attraverso, la sgancia da dentro e la gente esce."],
        perde: ["L'ospedale brucia. {A} porta i malati fuori attraverso il muro, letto dopo letto. Poi il muro torna un muro."],
        ferito: ["{A} porta un uomo attraverso il muro, che poi crolla. Lui è illeso, chi lo portava ha una caviglia rotta."]
      },
      scontro: {
        ok: ["Nox mette {A} con le spalle al muro. È il posto migliore: un passo indietro, e nella stanza resta solo Nox.",
          "Parte il raggio. {A} sprofonda nel pavimento, piano dopo piano, fino alla metropolitana. Nox perde le tracce."],
        perde: ["Il raggio nero prende {A} mentre esce dal muro. La fuga riesce, ma da lì in poi servono le porte."],
        ferito: ["{A} attraversa il muro. Un attimo dopo lo attraversa anche il raggio di Nox: i mattoni rompono due costole."],
        male: ["{A} entra nel muro. Nox ci appoggia la mano e fa partire il raggio nero. Dall'altra parte non esce nessuno."]
      },
      finale: ["La bomba è in un caveau senza porte. {A} entra, la spegne, ci trascina dentro Nox ed esce senza di lui. ¦ La città è salva. Il caveau resta chiuso.",
        "Il comando della bomba è nell'armatura di Nox. {A} ci infila la mano e lo strappa: si spengono tutte e due. ¦ La città resta accesa."] },
    "Spostare le Cose col Pensiero": { tag: "",
      attacco: {
        ok: ["Una nave senza controllo punta il molo pieno di gente. {A} la ferma col pensiero a un metro dalle transenne.",
          "Il tribunale è crollato. {A} solleva le macerie col pensiero, come foglie: sotto, venti persone respirano."],
        perde: ["{A} regge col pensiero un cavalcavia finché passano le ambulanze. Poi non riesce più a muovere una foglia."],
        ferito: ["{A} ferma col pensiero una raffica diretta alla folla. Un proiettile gli sfugge e apre un taglio nella gamba."]
      },
      scontro: {
        ok: ["{A} solleva col pensiero dieci auto e le impila sopra Nox. Quando lui riemerge, la piazza è deserta.",
          "Nox si lancia all'attacco. {A} lo ferma col pensiero a mezz'aria e lo appende a una gru, a sessanta metri."],
        perde: ["{A} blocca il raggio nero col pensiero, a un palmo dal viso. Regge un minuto, poi cede: il potere si spegne."],
        ferito: ["{A} alza col pensiero una lastra di cemento come scudo. Il raggio di Nox la spacca: un taglio sulla fronte."],
        male: ["Col pensiero {A} ferma solo quello che vede. Nox spegne la luce, e il raggio arriva dal buio. È la fine."]
      },
      finale: ["{A} appende Nox a mezz'aria col pensiero. Davanti ai suoi occhi la bomba si smonta da sola, pezzo per pezzo.",
        "La bomba scoppia. {A} ferma lo scoppio col pensiero e lo stringe fino a una scintilla. Nox si arrende. ¦ La città non saprà quanto è mancato."] },
    "Il Guanto di Thanos": { tag: "r",
      attacco: {
        ok: ["{A} schiocca le dita del guanto, e in tutta la città i fucili dei soldati diventano polvere.",
          "Un quartiere è crollato. {A} chiude il guanto, il tempo torna indietro e le case si rialzano, con chi c'era."],
        perde: ["{A} chiude il guanto e la frana sopra la metro svanisce. Poi le sei gemme si spengono, una dopo l'altra."],
        ferito: ["{A} schiocca le dita del guanto e l'onda sul porto svanisce. Il guanto però è rovente: un braccio ustionato."]
      },
      scontro: {
        ok: ["Nox alza la mano per colpire. {A} schiocca le dita, e Nox si trova dall'altra parte del mondo, nella neve.",
          "Il raggio nero entra nel palmo del guanto e sparisce. Nox guarda la mano di {A}, capisce e si ritira."],
        perde: ["Nox sa dove mirare, e il raggio nero spacca le gemme. {A} scappa con un guanto di ferro che non fa più niente."],
        ferito: ["Nox stringe il guanto prima dello schiocco. Una gemma si accende e lo respinge, ma {A} ha due dita rotte."],
        male: ["Basterebbe uno schiocco. {A} alza il guanto, ma il raggio nero arriva prima che le dita si tocchino. È finita."]
      },
      finale: ["«Nessuno può fermarla», dice Nox. {A} schiocca le dita del guanto: bomba e armatura diventano polvere. ¦ Restano un uomo solo e una città salva.",
        "La bomba esplode. {A} chiude il guanto e torna a un minuto prima: basta per stendere Nox e tagliare i fili. ¦ La città non lo saprà mai."] },
    "Gli Incantesimi di Doctor Strange": { tag: "r",
      attacco: {
        ok: ["Il palazzo viene giù. {A} disegna nell'aria un cerchio di fuoco: chi ci salta dentro esce in piazza.",
          "La diga è rotta e l'onda arriva sulle case. {A} apre un portale grande come la valle: l'acqua finisce in mare."],
        perde: ["{A} tiene aperto il portale finché passa l'ultimo ferito. Poi il cerchio si chiude, e nessun gesto lo riapre."],
        ferito: ["{A} regge il tetto dello stadio con uno scudo di luce finché escono tutti. Le mani restano ustionate."]
      },
      scontro: {
        ok: ["Nox spara. {A} apre un portale davanti a sé e un altro dietro Nox: il raggio nero gli torna nella schiena.",
          "{A} piega la strada come un foglio. Nox fa un passo avanti e si trova dall'altra parte della città."],
        perde: ["Il raggio nero colpisce {A} a metà incantesimo. Il portale si spegne, e le formule ormai sono solo parole."],
        ferito: ["{A} salta nel portale mentre si chiude. Di là c'è il porto, lontano da Nox. Resta un taglio alla gamba."],
        male: ["Per un incantesimo servono due mani. Nox ne blocca una, e {A} cade prima di finire l'ultimo cerchio."]
      },
      finale: ["{A} apre un portale sotto la bomba, che esplode tra le stelle. Un altro inghiotte Nox. La città è intatta.",
        "Un incantesimo chiude Nox nello stesso minuto, per sempre. Intanto {A} smonta la bomba, e la città va avanti."] },
    "Creare Campi di Forza": { tag: "",
      attacco: {
        ok: ["Una facciata crolla sulla via affollata. {A} alza un campo di forza, e le pietre scivolano via come pioggia.",
          "Il fiume entra nella metro. {A} chiude il tunnel con un campo di forza, e mille persone salgono all'asciutto."],
        perde: ["Una mina salta in piazza. {A} la chiude in un campo di forza: la gente è salva, il potere si è bruciato lì."],
        ferito: ["{A} regge a braccia tese un campo di forza davanti al pronto soccorso. Fuori sparano un'ora: spalla slogata."]
      },
      scontro: {
        ok: ["Nox carica il raggio. {A} gli chiude intorno un campo di forza: il colpo rimbalza lì dentro, addosso a lui.",
          "{A} stende un campo di forza tra due tetti e ci corre sopra. Quando tocca a Nox, la passerella non c'è più."],
        perde: ["Nox tiene il raggio nero sul campo di forza finché va in pezzi come un vetro. {A} non ne creerà altri."],
        ferito: ["Il campo di forza regge il pugno di Nox, ma {A} vola contro il muro con tutta la bolla: una costola rotta."],
        male: ["Nel campo di forza di {A} non entra niente, nemmeno l'aria. Nox aspetta che si apra. Il suo colpo è l'ultimo."]
      },
      finale: ["{A} chiude Nox e la bomba nello stesso campo di forza. «Adesso spegnila». Nox guarda il timer, e la spegne. ¦ La città è salva. Purtroppo anche lui.",
        "La bomba scoppia in un campo di forza di {A}, un altro inchioda Nox a terra. In città non cade un bicchiere."] },
    "L'Arco di Occhio di Falco": { tag: "",
      attacco: {
        ok: ["Una famiglia è su un tetto in fiamme. La freccia di {A} porta un cavo fino a loro, e scendono tutti da lì.",
          "Un soldato punta il lanciafiamme sulla folla. La freccia di {A} taglia il tubo, e la fiamma si spegne."],
        perde: ["La serranda della metro cala sulla folla. {A} ci mette sotto l'arco: passano tutti, poi l'arco si spezza."],
        ferito: ["Da un tetto {A} copre con l'arco la fuga della gente. Si salvano tutti, ma un proiettile ferisce una spalla."]
      },
      scontro: {
        ok: ["La freccia manca Nox di un metro. {A} mirava alla fune sopra di lui: un container cade in mezzo a loro.",
          "{A} pianta una freccia col cavo nel palazzo di fronte e scivola via, mentre Nox sbriciola la terrazza."],
        perde: ["Da vicino un arco serve a poco. Nox lo strappa di mano a {A} e lo spezza: resta solo la scala antincendio."],
        ferito: ["{A} scocca, Nox spara. La freccia gli sposta il braccio quanto basta: il raggio nero brucia solo una mano."],
        male: ["Dieci frecce si spezzano sull'armatura di Nox. {A} cerca l'undicesima, ma la faretra è vuota. È la fine."]
      },
      finale: ["Trecento metri, vento forte. L'arco di {A} scocca due volte: la prima taglia il filo, la seconda stende Nox. ¦ La città è salva per due frecce.",
        "Una freccia dell'arco di {A} inchioda al muro il detonatore, un'altra Nox. La terza taglia il filo."] },
    "Gli Artigli di Wolverine": { tag: "",
      attacco: {
        ok: ["Il vagone è in fiamme e le porte sono bloccate. {A} taglia la lamiera con gli artigli, e la gente salta giù.",
          "I soldati puntano i fucili sulla folla. Un giro di artigli, e {A} lascia in mano a ognuno mezzo fucile."],
        perde: ["{A} pianta gli artigli nel muro e regge la scala dei pompieri finché scendono tutti. Poi si spezzano."],
        ferito: ["{A} apre con gli artigli il tetto di un autobus in fiamme. Escono in trenta. Le mani sono ustionate."]
      },
      scontro: {
        ok: ["Gli artigli di {A} tagliano quello che nessuno aveva mai tagliato: l'armatura di Nox. Nox arretra e sparisce.",
          "{A} pianta gli artigli nella facciata e sale dieci piani, mentre il raggio di Nox sbriciola quelli sotto."],
        perde: ["Nox ferma gli artigli con una mano e li spezza, uno dopo l'altro. {A} si libera e salta dalla finestra."],
        ferito: ["{A} incrocia gli artigli e devia il raggio nero sul soffitto. Il colpo passa, i polsi restano bruciati."],
        male: ["Gli artigli arrivano a mezzo metro. Il raggio di Nox arriva dappertutto, e {A} cade a tre passi da lui."]
      },
      finale: ["{A} apre l'armatura di Nox con tre artigli. Poi, con la punta di uno, taglia il filo: la città non salterà.",
        "Nox si chiude nel bunker con la bomba. Gli artigli di {A} tagliano la porta, poi l'armatura, poi i fili. ¦ Fuori, un milione di persone respira."] },
    "La Frusta di Catwoman": { tag: "",
      attacco: {
        ok: ["Un uomo scivola dal cornicione del quarto piano. La frusta di {A} gli prende il polso e lo riporta dentro.",
          "La frusta di {A} schiocca tre volte. Tre fucili volano nel canale, e la gente passa davanti ai soldati."],
        perde: ["L'albergo brucia. {A} lega la frusta al balcone, e scendono in venti. Poi il fuoco si prende anche la frusta."],
        ferito: ["{A} aggancia con la frusta un'auto che affonda e la tiene a galla. Escono in tre, ma una spalla si sloga."]
      },
      scontro: {
        ok: ["La frusta si stringe alla caviglia di Nox. {A} tira, e lui precipita giù per la scalinata del tribunale.",
          "{A} aggancia un lampione con la frusta e vola oltre la strada. Il raggio di Nox colpisce un marciapiede vuoto."],
        perde: ["Nox si lascia avvolgere il braccio, poi spezza la frusta con uno strappo. A {A} restano il manico e la fuga."],
        ferito: ["Un colpo di frusta sposta la mano di Nox. Il raggio non prende {A} in pieno: brucia soltanto un braccio."],
        male: ["La frusta di {A} ferma la mano destra di Nox. Il raggio parte dalla sinistra, e da così vicino è finita."]
      },
      finale: ["La frusta di {A} strappa il detonatore dalla mano di Nox, poi gli lega i polsi. La città ha ancora un domani.",
        "Il filo giusto è dietro una griglia elettrica. {A} lo strappa con la frusta. Il secondo colpo è per Nox. ¦ Nox cade. La città no."] },
    "Urlo Supersonico": { tag: "r",
      attacco: {
        ok: ["I soldati caricano. {A} urla: le visiere scoppiano, loro si tengono le orecchie, e la folla può scappare.",
          "Le macerie chiudono la galleria. {A} urla finché la pietra si spacca, e chi è dentro torna a respirare."],
        perde: ["Il fiume esce dagli argini e il quartiere dorme. {A} urla finché sono tutti in salvo. Resta un filo di voce."],
        ferito: ["L'urlo di {A} fa cadere un cornicione davanti ai soldati e li ferma. Un pezzo di pietra rompe una clavicola."]
      },
      scontro: {
        ok: ["Nox avanza contro l'urlo come contro una tempesta. {A} non smette, finché il pavimento cede sotto di lui.",
          "In galleria l'urlo rimbalza e torna dieci volte più forte. Nox finisce in ginocchio, {A} arriva all'uscita."],
        perde: ["Nox stringe la gola di {A} mentre parte l'urlo. Lo scoppio li divide, ma quella voce è rotta per sempre."],
        ferito: ["L'urlo di {A} ferma Nox e fa esplodere la vetrata della stazione: una scheggia apre un taglio sulla fronte."],
        male: ["Per urlare serve fiato. Un pugno di Nox lo toglie a {A}: niente urlo, solo il raggio nero. Poi più niente."]
      },
      finale: ["Nox è dietro un vetro blindato. L'urlo di {A} spacca il vetro, poi l'armatura, poi il detonatore. Nox crolla.",
        "{A} urla una nota sola, altissima. L'armatura di Nox si apre in due, il timer si crepa e si ferma a quattro. ¦ In città sono saltati solo i vetri."] },
    "Diventare Minuscolo": { tag: "",
      attacco: {
        ok: ["Il treno non frena. {A} rimpicciolisce, entra nel quadro dei comandi e riattacca il cavo del freno.",
          "Da sotto le macerie arriva una voce. {A} si riduce a tre centimetri, passa tra le crepe e la trova."],
        perde: ["La via sta per esplodere. {A} si riduce a un granello e chiude il gas da dentro. Lo sforzo brucia il potere."],
        ferito: ["Un blindato punta la folla. {A} rimpicciolisce e lo spegne da dentro. Una cinghia del motore rompe un braccio."]
      },
      scontro: {
        ok: ["Il pugno di Nox spacca il pavimento. {A} si riduce a un centimetro e scappa dentro la crepa appena aperta.",
          "{A} rimpicciolisce, entra nell'armatura di Nox e stacca un cavo. Il raggio non parte, e la porta è vicina."],
        perde: ["Nox vede un puntino correre sul marmo e spara. {A} torna alla statura di sempre, e ci resta per sempre."],
        ferito: ["{A} si riduce a due centimetri e salta in una grata. Nox la schiaccia: due costole rotte, sottili come spilli."],
        male: ["{A} rimpicciolisce e corre. La porta era a tre passi, ora è a un chilometro. Nox alza il piede: è la fine."]
      },
      finale: ["{A} rimpicciolisce, entra nell'armatura di Nox e la spegne dall'interno. Poi entra nella bomba e fa lo stesso. ¦ La città non ha sentito niente.",
        "{A} entra nella bomba e strappa un filo alto come un albero. Poi torna grande, col pugno già in faccia a Nox. ¦ Lui cade, la città resta in piedi."] },
    "Corpo di Gomma": { tag: "",
      attacco: {
        ok: ["Le scale sono crollate. {A} si allunga dal terzo piano alla strada, e un'intera famiglia scivola giù in salvo.",
          "Una donna cade dal tetto dell'ospedale. {A} si tende tra due pali come un telone: lei rimbalza, e respira."],
        perde: ["{A} si gonfia e tappa la falla nel tunnel finché escono tutti. Poi la gomma si secca e non si tende più."],
        ferito: ["{A} avvolge col corpo di gomma una bombola che scoppia. La gente è salva, ma il petto è ustionato."]
      },
      scontro: {
        ok: ["Il pugno di Nox affonda nella gomma e gli torna indietro con la stessa forza. {A} non ha mosso un dito.",
          "Nox ha sbarrato tutte le uscite. {A} si fa sottile come un foglio, passa sotto la porta e corre via."],
        perde: ["Il raggio nero spegne la gomma mentre {A} si allunga verso un tetto. Le mani, per fortuna, erano già arrivate."],
        ferito: ["Nox lega a una trave il braccio di gomma di {A} e tira. Il nodo si scioglie, ma il gomito è slogato."],
        male: ["La gomma regge i pugni, non il gelo. Nox apre i tubi dell'azoto: {A} si irrigidisce e non si muove mai più."]
      },
      finale: ["{A} avvolge Nox come una corda e stringe. Intanto un dito sottile come un filo entra nella bomba e la spegne. ¦ Un clic, e la città è salva.",
        "Nox schiaccia il pulsante, ma sotto c'è un dito di gomma di {A}. Il pugno arriva da dieci metri. ¦ Nox è a terra, la città è in piedi."] },
    "Superudito": { tag: "",
      attacco: {
        ok: ["I soccorritori chiamano, dalle macerie nessuno risponde. {A} sente un cuore che batte, e indica dove scavare.",
          "{A} sente gli ordini dei soldati a tre strade di distanza, e guida la folla nell'unica che lasciano libera."],
        perde: ["Tra le esplosioni {A} tende l'orecchio e trova nove persone sepolte. L'ultimo scoppio spegne il superudito."],
        ferito: ["Solo {A} sente il soffitto scricchiolare. Due infermieri escono illesi, chi li ha spinti ha un piede rotto."]
      },
      scontro: {
        ok: ["Prima di ogni colpo la mano di Nox fa un ronzio che nessuno sente. {A} sì, e si sposta sempre in tempo.",
          "{A} sente scorrere l'acqua dietro la parete: c'è una galleria. Due calci ai mattoni, e Nox resta indietro."],
        perde: ["Nox accende tutte le sirene della base. {A} riesce a scappare, ma da quel momento sente come tutti gli altri."],
        ferito: ["{A} sente partire il raggio e si butta a terra. Il colpo va sul muro, il muro cade: una caviglia rotta."],
        male: ["{A} sente i passi di Nox, il respiro, il ronzio del raggio. Ma il vicolo è cieco, e sentire non salva la vita."]
      },
      finale: ["Sotto i rumori della città {A} sente un ticchettio. Lo segue, stende Nox e spegne la bomba. ¦ Poi sente un milione di persone respirare.",
        "Col superudito {A} apre la bomba uno scatto alla volta. Sente anche Nox alle spalle, e si volta in tempo. ¦ Un pugno, e la città è salva."] },
    "Calamita Umana": { tag: "",
      attacco: {
        ok: ["Venti soldati puntano la folla. {A} apre le braccia, e venti fucili volano via dalle loro mani.",
          "Un'auto scivola dal molo con due anziani a bordo. {A} la attira a riva come una calamita, un metro alla volta."],
        perde: ["{A} tiene su la gru che crolla finché il cantiere è vuoto. Poi la gru cade, e il ferro non risponde più."],
        ferito: ["Una raffica va verso la folla. {A} attira i proiettili e li frena quasi tutti: uno apre un taglio nel braccio."]
      },
      scontro: {
        ok: ["{A} attira un furgone parcheggiato in fondo alla via. In mezzo, di spalle, c'è Nox.",
          "Nox punta la mano. {A} attira di lato quel braccio di metallo, e il raggio nero apre nel muro una via di fuga."],
        perde: ["{A} attira l'armatura di Nox, e con lei arriva il raggio nero, da un palmo. Il ferro non ubbidisce più."],
        ferito: ["{A} attira una porta di ferro e la usa come scudo. Il raggio di Nox la piega: dietro c'è un polso rotto."],
        male: ["Una calamita non sceglie. Nox spezza un traliccio, e tutto quel ferro corre addosso a {A}. È la fine."]
      },
      finale: ["Nox è coperto di ferro. {A} lo schiaccia da lontano contro una trave, e il detonatore gli vola via di mano. ¦ Il timer si spegne. La città no.",
        "Nox getta la bomba in un pozzo. {A} la attira su e la spegne, poi attira Nox: tra loro due c'è il pozzo. ¦ In fondo resta lui, non la città."] },
    "Fare la Nebbia": { tag: "",
      attacco: {
        ok: ["I cecchini tengono la piazza sotto tiro. {A} fa salire la nebbia, e cinquecento persone spariscono dai mirini.",
          "La nebbia di {A} scende sul porto. Le barche di Nox perdono la rotta, e i traghetti partono carichi di gente."],
        perde: ["{A} copre di nebbia tutta la città finché i rifugi sono pieni. Quando si alza, non ne scende più."],
        ferito: ["Nella nebbia {A} porta via i feriti tra i soldati. Nessuno vede niente, nemmeno la buca: caviglia rotta."]
      },
      scontro: {
        ok: ["Sale la nebbia. Nox spara a una sagoma e abbatte una statua. {A} è già dall'altra parte della piazza.",
          "Nella nebbia Nox segue un rumore fino in fondo al molo. È una bottiglia che rotola: {A} l'ha spinta di là."],
        perde: ["Il raggio nero taglia la nebbia in due e trova {A} in fondo. L'aria torna limpida, e limpida resterà."],
        ferito: ["Nox non vede niente, così spara raso terra. La nebbia copre la fuga di {A}, ma una gamba è bruciata."],
        male: ["La nebbia nasconde anche Nox. {A} fa tre passi indietro, sente il metallo contro la schiena e non ne fa altri."]
      },
      finale: ["Nella nebbia di {A} Nox spara alla cieca. Dal bianco un pugno lo stende, poi due mani staccano i fili. ¦ Si dirada, e la città c'è ancora.",
        "Nox comanda la bomba con un raggio di luce. La nebbia di {A} lo spegne, e un colpo alle spalle stende lui. ¦ Poi torna il sole sulla città."] },
    "Far Crescere le Piante": { tag: "",
      attacco: {
        ok: ["Il terzo piano brucia, le scale sono crollate. {A} fa salire l'edera alle finestre, e la gente scende da lì.",
          "I blindati entrano nel viale. {A} tocca un platano: le radici spaccano l'asfalto, e nessun blindato va oltre."],
        perde: ["Il viadotto cede. {A} ci fa crescere sotto una quercia enorme: passano tutti, ma nient'altro crescerà più."],
        ferito: ["Un muro di rovi ferma i soldati. Per farlo crescere {A} ci tiene dentro le mani: tagli profondi, folla salva."]
      },
      scontro: {
        ok: ["Nox attraversa il parco. {A} chiama le radici, che gli legano le gambe: quando si libera, non trova nessuno.",
          "In tre secondi la serra diventa una giungla. {A} è già in strada, e Nox sta ancora sparando alle foglie."],
        perde: ["Il raggio nero prende {A} in pieno, e l'edera smette di crescere. È già alta abbastanza per fuggire sul tetto."],
        ferito: ["Nox getta {A} dal terrazzo. Un albero cresce di corsa e frena la caduta, ramo dopo ramo: due costole rotte."],
        male: ["Nox ha scelto bene il posto: un garage di solo cemento. {A} cerca un filo d'erba, e non esce più da lì."]
      },
      finale: ["Nox guarda le mani di {A}. Intanto una radice sale nella bomba, strappa i fili, poi si stringe su di lui. ¦ Sulla città salva spuntano le foglie.",
        "La bomba è sotto il cemento. Le radici di {A} lo spaccano, strappano l'innesco e legano Nox fino al collo."] },
    "Far Addormentare la Gente": { tag: "",
      attacco: {
        ok: ["I soldati circondano la piazza. {A} li fa dormire in piedi, e la folla passa tra i fucili in punta di piedi.",
          "Una donna urla sotto le lamiere e nessuno può toccarla. {A} la fa dormire, e i soccorritori la tirano fuori."],
        perde: ["{A} addormenta cento soldati tutti insieme, un attimo prima che sparino. Uno sforzo così si fa una volta sola."],
        ferito: ["Il soldato si addormenta col dito sul grilletto. Parte un colpo solo: brucia un fianco a {A}, e nessun altro."]
      },
      scontro: {
        ok: ["Il sonno piega le ginocchia a Nox per cinque secondi. A {A} ne bastano quattro per sparire.",
          "Nox resiste al sonno. Le sue guardie no: cadono tutte, e {A} esce dalla porta che sorvegliavano."],
        perde: ["Nox vacilla, quasi dorme, ma spara lo stesso. Il raggio nero prende {A}: nessuno si addormenterà più."],
        ferito: ["Nox spara con gli occhi che si chiudono. Il raggio va storto: {A} se la cava con una spalla bruciata."],
        male: ["Per addormentare uno come Nox servono dieci secondi. Nox ne concede tre, e {A} non ne avrà altri."]
      },
      finale: ["Se Nox apre la mano, la bomba esplode. {A} lo addormenta, gli tiene chiuso il pugno e stacca i fili. ¦ La città non si è nemmeno svegliata.",
        "Nox allunga il dito. {A} lo fa addormentare a un millimetro dal pulsante, poi spegne la bomba in silenzio. ¦ Si sveglierà in cella."] },
    "Pelle di Roccia": { tag: "",
      attacco: {
        ok: ["I soldati aprono il fuoco sulla folla. {A} fa da muro, e i proiettili si schiacciano sulla pelle di roccia.",
          "Le scale sono in fiamme. {A} sale con la sua pelle di roccia, avvolge un anziano in un telo e lo porta giù."],
        perde: ["{A} fa da pilastro alla galleria che cede. Escono tutti, poi la pelle di roccia si sgretola e cade a terra."],
        ferito: ["Un blindato punta la folla, {A} non si sposta. Il blindato si accartoccia, la roccia si crepa: spalla rotta."]
      },
      scontro: {
        ok: ["Nox sferra un pugno tremendo. Sulla pelle di roccia di {A} il suo guanto si spacca, e lui arretra.",
          "Nox getta {A} dal decimo piano. La pelle di roccia sfonda la strada e finisce in metro: comoda via di fuga."],
        perde: ["Il raggio nero si ferma sulla pelle di roccia. Poi la roccia cade a pezzi, e {A} ha una pelle come tutti."],
        ferito: ["Nox colpisce tre volte lo stesso punto. La roccia si apre, e {A} scappa con una costola rotta."],
        male: ["Nox spacca il molo. La pelle di roccia ferma i proiettili, ma in acqua è un sasso: {A} non torna a galla."]
      },
      finale: ["{A} si butta sulla bomba, e lo scoppio resta sotto la pelle di roccia. Poi si rialza e stende Nox. ¦ Sulla città non cade un granello.",
        "Nox si chiude in un cerchio di fuoco. {A} lo attraversa con la pelle di roccia, stende lui e ferma la bomba. ¦ Fuori, la città festeggia."] },
    "Vista a Raggi X": { tag: "",
      attacco: {
        ok: ["{A} guarda attraverso il palazzo crollato: undici persone, dietro il terzo pilastro. I pompieri scavano lì.",
          "La folla corre verso la stazione. {A} vede oltre il muro i fucili che aspettano, e la manda dall'altra parte."],
        perde: ["{A} fissa le macerie per ore, finché trova l'ultimo disperso. Quando rialza gli occhi, vede solo polvere."],
        ferito: ["{A} vede sotto l'asfalto un tubo del gas spezzato e allontana tutti. L'ultima fiammata ustiona un braccio."]
      },
      scontro: {
        ok: ["Oltre il muro {A} vede Nox che alza la mano, e si abbassa un attimo prima che il raggio lo sfondi.",
          "Sotto l'armatura di Nox {A} vede un ginocchio già rotto una volta. Basta un calcio lì, e la strada è libera."],
        perde: ["Nox spara dritto agli occhi di {A}. Dopo un minuto la vista torna, ma si ferma al primo muro."],
        ferito: ["{A} vede una scala dietro il muro di mattoni e lo sfonda di corsa. Nox resta indietro, ma la spalla è rotta."],
        male: ["{A} vede Nox oltre tre muri e pensa di avere tempo. Il raggio nero li passa tutti e tre: è la fine."]
      },
      finale: ["Dieci valigie uguali, una bomba sola. {A} ci guarda dentro coi raggi X, stende Nox e apre quella giusta. ¦ Nove erano vuote. La città è ancora piena.",
        "Coi raggi X {A} vede la crepa nell'armatura di Nox: un colpo lì, e cade. Poi vede il filo giusto, e lo taglia."] },
    "Imitare Ogni Voce": { tag: "",
      attacco: {
        ok: ["Alla radio dei soldati la voce del comandante ordina: «Cessate il fuoco». È {A}, e la folla può scappare.",
          "Nel fumo nessuno trova le scale. {A} grida con la voce del capo dei pompieri, e tutti vanno verso quella voce."],
        perde: ["{A} urla «Andate via!» con la voce di Nox finché i soldati obbediscono. Poi quella gola non fa più altre voci."],
        ferito: ["Con la voce di un ufficiale {A} manda via la pattuglia. L'ultimo ha un dubbio e spara: un braccio ferito."]
      },
      scontro: {
        ok: ["«Comandante, hanno trovato la bomba!» Nox riconosce la voce del suo ufficiale e corre via. Era {A}.",
          "Nel fumo {A} grida con la voce di Nox: «Fuoco sull'ombra!». L'ombra è Nox, e deve mettersi al riparo."],
        perde: ["Il raggio nero prende {A} alla gola. Sapeva fare mille voci: ne resta una, la sua."],
        ferito: ["Un pugno di Nox rompe una costola. Dal fumo {A} grida con la voce di un soldato: «È sul tetto!», e Nox sale."],
        male: ["{A} imita alla perfezione l'ufficiale di Nox. L'ufficiale è in piedi accanto a Nox. Il raggio non sbaglia."]
      },
      finale: ["La bomba ubbidisce solo a Nox. «Annulla», dice {A} con la sua voce. Poi ordina ai soldati di arrestarlo. ¦ Una parola, e la città è salva.",
        "Due Nox alla radio. Quello vero dice «Accendetela». Quello di {A} dice «Spegnetela, e arrestate l'impostore». ¦ I soldati obbediscono al secondo."] },
    "Comandare la Propria Ombra": { tag: "",
      attacco: {
        ok: ["L'ombra di {A} striscia fino ai soldati e li tira per le caviglie. Cadono in fila, e la gente corre via.",
          "La porta è sbarrata e dentro c'è chi soffoca. L'ombra di {A} passa sotto la soglia e tira il chiavistello."],
        perde: ["{A} manda l'ombra a reggere un muro finché escono tutti. Il muro cade su di lei, e l'ombra non torna più."],
        ferito: ["I soldati inseguono l'ombra di {A} lontano dai feriti. Uno solo si volta e spara: un fianco bruciato."]
      },
      scontro: {
        ok: ["Nox vede un'ombra dietro la colonna e spara. Lì c'è soltanto l'ombra: {A} corre già giù per le scale.",
          "L'ombra di {A} si stacca dal muro e afferra Nox alle spalle. Lo tiene dieci secondi, quanto basta per fuggire."],
        perde: ["Il raggio nero inchioda l'ombra al pavimento. {A} corre fuori, in pieno sole, e per terra non c'è più niente."],
        ferito: ["L'ombra afferra il braccio di Nox un attimo tardi. Il raggio devia, ma brucia la spalla di {A}."],
        male: ["Nox spegne ogni luce. Senza luce niente ombra, e senza ombra {A} non ha difese. L'ultimo colpo viene dal buio."]
      },
      finale: ["Nox tiene d'occhio {A}, non l'ombra sul muro. È lei che stacca i fili della bomba, poi si chiude su di lui. ¦ E la città torna alla luce.",
        "Un faro allunga l'ombra di {A} fino al soffitto. Una mano nera si chiude su Nox, l'altra strappa l'innesco."] },
    "Mimetizzarsi come un Camaleonte": { tag: "",
      attacco: {
        ok: ["Tre soldati si riparano contro un muro di mattoni. Un pezzo di quel muro è {A}, e li disarma da dietro.",
          "I soldati entrano nel cortile a cercare la folla. {A}, dello stesso verde del cancello, lo chiude a chiave."],
        perde: ["{A} prende il colore del muro e copre tre persone per ore. I soldati se ne vanno, e il potere con loro."],
        ferito: ["Color asfalto, {A} striscia fino ai feriti e li salva. Il blindato non vede nessuno e passa: un piede rotto."]
      },
      scontro: {
        ok: ["Nel museo Nox passa davanti a un grande mosaico. Non si accorge che un pezzo respira: è {A}.",
          "Nox spara alla parete rossa. {A} ha già preso il grigio del pavimento, e striscia verso la porta."],
        perde: ["Nox spara a tutta la parete, metro per metro, e trova {A}. La fuga riesce, ma la pelle non cambia più colore."],
        ferito: ["Nox si appoggia al muro, e il muro è {A}. Guai a muoversi o a gridare: sotto quel peso si rompe una costola."],
        male: ["{A} ha il bianco esatto della parete, ma la sua ombra resta nera. Nox la vede, spara lì accanto, ed è finita."]
      },
      finale: ["Nox controlla ogni angolo della sala e si volta verso la bomba. Dal muro si stacca {A}, e lo mette a terra. ¦ Un filo tagliato, una città salva.",
        "Nox tocca il pulsante grigio. È la mano di {A}, dello stesso grigio, che afferra la sua e lo stende. ¦ Il pulsante vero non lo tocca nessuno."] },
    "Vedere al Buio": { tag: "",
      attacco: {
        ok: ["La metro è al buio e l'acqua sale. {A} vede la scala che nessuno vede e porta fuori trecento persone.",
          "Nox spegne i lampioni e manda i soldati nel nero. Solo {A} li vede arrivare, e fa sgombrare la via in tempo."],
        perde: ["I soldati accecano il tunnel coi fari. {A} tiene gli occhi aperti e guida fuori tutti. Poi il buio resta buio."],
        ferito: ["{A} vede al buio una mano tra le macerie e tira fuori un operaio. Un ferro cade e rompe una clavicola."]
      },
      scontro: {
        ok: ["{A} spacca l'unica lampada del magazzino. Adesso Nox spara a caso, e uno solo dei due vede la porta.",
          "Fogne senza luce: a ogni bivio Nox deve rallentare, {A} no. Al quinto, i passi dietro non si sentono più."],
        perde: ["Il raggio nero prende {A} in piena fronte. Gli occhi vedono ancora, ma solo se c'è luce."],
        ferito: ["{A} corre al buio tra le colonne senza sfiorarne una. Nox spara verso i passi e brucia una spalla."],
        male: ["Nox accende un faro bianco. Per occhi che vedono al buio è come un muro: {A} non vede partire l'ultimo colpo."]
      },
      finale: ["Nox spegne tutto e aspetta nel buio, accanto alla bomba. {A} lo vede, lo stende da dietro e stacca i fili. ¦ Poi in città torna la luce.",
        "Salta la luce. Nox spara a vuoto, {A} ci vede benissimo: un pugno a lui, poi un taglio al filo giusto."] },
    "Volare a Dieci Centimetri da Terra": { tag: "",
      attacco: {
        ok: ["Nox ha minato la piazza. {A} vola a dieci centimetri da terra, non tocca una mina e porta fuori i feriti.",
          "Sul binario allagato è caduto un cavo elettrico. {A} vola appena sopra l'acqua e va a staccare la corrente."],
        perde: ["Il pavimento cede a ogni passo. {A} porta fuori trenta malati volando basso. Con l'ultimo il volo si spegne."],
        ferito: ["{A} porta via un ferito volando raso terra. Ma dieci centimetri in più contano: una trave taglia la fronte."]
      },
      scontro: {
        ok: ["Nox spinge {A} fino al fiume e crede di aver vinto. Ma si può volare anche a dieci centimetri dall'acqua.",
          "Nox batte il pugno a terra, e la scossa abbatte tutto. {A} vola dieci centimetri più su: non trema, e fugge."],
        perde: ["{A} scivola via a un palmo da terra. Il raggio nero è più veloce: i piedi toccano l'asfalto, e ci restano."],
        ferito: ["{A} vola giù per le scale senza toccare un gradino. Nox fa crollare la parete in fondo: un polso rotto."],
        male: ["Un muro alto un metro chiude il vicolo. {A} vola, ma a dieci centimetri. Nox arriva senza fretta: è la fine."]
      },
      finale: ["Un passo sul pavimento e la bomba esplode. {A} vola a dieci centimetri, arriva dietro a Nox e lo stende. ¦ Anche il filo lo taglia a mezz'aria.",
        "Nox aspetta con la bomba su un lago di ghiaccio sottile. {A} ci vola sopra, stende lui e spegne il timer. ¦ La città riprende a camminare."] },
    "Saltare un Metro più in Alto": { tag: "",
      attacco: {
        ok: ["L'acqua sale nel sottopasso e la botola è troppo in alto per tutti. {A} ci salta, la apre e tira su gli altri.",
          "I soldati chiudono la folla in un cortile. {A} salta in cima al muro che nessuno raggiunge e cala una corda."],
        perde: ["Fumo ovunque, una finestra troppo alta. {A} ci salta venti volte, sempre con qualcuno. Poi salta come tutti."],
        ferito: ["{A} salta il cancello e lo apre da dentro. La folla è libera, ma il filo spinato lascia un taglio alla gamba."]
      },
      scontro: {
        ok: ["Nox calcola il salto e spara. {A} salta un metro più in alto di chiunque altro, e il raggio passa sotto.",
          "Vicolo cieco, muro di tre metri: Nox rallenta, sicuro. {A} prende la rincorsa e si aggrappa al bordo."],
        perde: ["Il raggio nero prende {A} in pieno salto. Le mani arrivano al balcone, ma un salto così non riesce più."],
        ferito: ["{A} salta sul tetto accanto, un metro più su. Nox non ci arriva, ma nell'atterraggio si rompe una caviglia."],
        male: ["La buca è profonda quattro metri. {A} salta più in alto di tutti e arriva a tre. Sul bordo c'è Nox: è finita."]
      },
      finale: ["Nox ha appeso la bomba al soffitto, dove nessuno arriva. {A} salta, strappa l'innesco e gli piomba addosso. ¦ La città è salva per un metro.",
        "L'elicottero si alza con Nox e il detonatore. {A} salta, gli afferra un piede e li riporta giù tutti e due."] },
    "Invisibilità solo al Buio": { tag: "",
      attacco: {
        ok: ["Con un sasso {A} spegne l'ultimo lampione e scompare. I soldati non vedono chi porta via i feriti.",
          "Sottopasso buio. La guardia cade senza capire chi l'ha colpita: {A} lì non si vede. I prigionieri sono liberi."],
        perde: ["Al buio {A} si mette tra il raggio nero e i feriti. Nessuno vede chi li ha salvati. Un attimo dopo, sì."],
        ferito: ["Al buio nessuno vede {A} che scava tra le macerie. Nemmeno chi sposta la trave sopra: un polso rotto."]
      },
      scontro: {
        ok: ["Luce spenta. Nox accende il visore e vede tutto anche al buio: le sedie, le porte, i muri. Non vede {A}.",
          "Una nuvola copre la luna e {A} svanisce. Quando torna la luce, davanti a Nox c'è un tetto vuoto."],
        perde: ["Al buio {A} non si vede, ma si sente il respiro. Nox spara lì: da oggi il buio non nasconde più."],
        ferito: ["{A} sparisce nel buio del vicolo. Nox non vede nessuno e spara a ventaglio: un colpo brucia una gamba."],
        male: ["Nox sfonda il muro ed entra la luce. {A} ricompare a due metri da lui, e il secondo colpo è l'ultimo."]
      },
      finale: ["{A} rompe l'ultimo faro e scompare. Nox si volta tre volte. Alla quarta è a terra, e la bomba è spenta. ¦ La città non ha visto chi l'ha salvata.",
        "{A} stacca il generatore e nel buio diventa invisibile. A Nox arriva un pugno, alla bomba un paio di forbici. ¦ Si ferma il timer, non la città."] },
    "Vedere Tre Secondi nel Futuro": { tag: "",
      attacco: {
        ok: ["{A} vede il balcone cadere tre secondi prima. Un urlo, la gente si sposta: le pietre trovano solo asfalto.",
          "{A} vede quale soldato sparerà tra tre secondi. Gli arriva addosso in due, e il colpo finisce in cielo."],
        perde: ["Tre secondi alla volta {A} guida cento persone tra i crolli. All'uscita il futuro si fa nero, e resta così."],
        ferito: ["{A} vede il crollo tre secondi prima. Bastano per spingere fuori un pompiere, non per salvare una caviglia."]
      },
      scontro: {
        ok: ["{A} vede ogni pugno di Nox tre secondi prima. Il quinto va a vuoto e sfonda il muro: ecco la via di fuga.",
          "Tra tre secondi Nox sfonderà la porta. {A} lo vede, e lui entra in una stanza vuota con la finestra aperta."],
        perde: ["{A} vede arrivare il raggio nero, e vede che non c'è dove andare. Tre secondi dopo, il futuro non si vede più."],
        ferito: ["{A} vede arrivare due colpi e può evitarne uno. Sceglie bene: niente raggio nero, solo una costola rotta."],
        male: ["Nox ha chiuso ogni uscita. {A} vede la propria fine tre secondi prima, e non può farci niente."]
      },
      finale: ["Nox è a terra, restano due fili. {A} sceglie il rosso, vede l'esplosione tra tre secondi e taglia il blu. ¦ Tre secondi dopo la città è ancora lì.",
        "Tra tre secondi Nox premerà il tasto. {A} lo vede, lo ferma in due e taglia il filo: la città ha un futuro."] },
    "Supervelocità per Tre Secondi": { tag: "",
      attacco: {
        ok: ["Un balcone cade sulla fermata del tram. Ci mette tre secondi, quelli che servono a {A} per spostare tutti.",
          "Una granata cade in mezzo alla folla. In tre secondi {A} la prende, la getta in un pozzo e torna indietro."],
        perde: ["Tre secondi non bastano a vuotare il vagone in fiamme. {A} ne corre dieci: escono tutti, il potere si consuma."],
        ferito: ["In due secondi {A} porta un pompiere fuori dal crollo. Nel terzo c'è un muro: un polso rotto."]
      },
      scontro: {
        ok: ["La porta blindata si chiude in quattro secondi. {A} ne usa tre per uscire, e Nox resta dentro.",
          "Nox prende la mira. {A} aspetta che spari, e solo allora corre: tre secondi dopo è in fondo al viale."],
        perde: ["Un secondo, la porta. Due, le scale. Al terzo {A} è in strada, ma il raggio nero ha spento la velocità."],
        ferito: ["Tre secondi portano {A} lontano da Nox, giù per le scale. Il quarto arriva a metà rampa: una costola rotta."],
        male: ["Nox indietreggia e conta: uno, due, tre. Al quattro {A} corre come tutti gli altri, ed è l'ultima corsa."]
      },
      finale: ["Mancano tre secondi e Nox sorride. Con la supervelocità {A} ne usa uno per stendere lui e due per i fili. ¦ A zero, la città è ancora lì.",
        "Nox è a cento metri, col dito sul detonatore. Tre secondi di supervelocità, e il detonatore è in mano a {A}. ¦ Al quarto secondo Nox è a terra."] },
    "Una Mano Sola Invisibile": { tag: "",
      attacco: {
        ok: ["«Mani in alto!» Il soldato ne vede una sola. L'altra mano di {A} gli sfila la pistola, e la gente scappa.",
          "Il soldato conta gli ostaggi. Non sente la mano invisibile di {A} sfilargli le chiavi, e il cancello si apre."],
        perde: ["La mano invisibile di {A} devia il raggio nero dalla folla. Sono tutti salvi, ma ora quella mano si vede."],
        ferito: ["Una mano invisibile alza la canna del fucile: il colpo va in cielo, la folla scappa, {A} ha il palmo bruciato."]
      },
      scontro: {
        ok: ["Nox tiene d'occhio il pugno destro di {A}. È il sinistro, quello che non si vede, a colpirlo in faccia.",
          "Dietro la schiena una mano invisibile preme un pulsante. La porta tagliafuoco cade tra Nox e {A}."],
        perde: ["La polvere si posa su cinque dita che non ci sono. Nox spara lì, e la mano di {A} torna visibile per sempre."],
        ferito: ["Con la mano che Nox non vede {A} gli devia il braccio. Il raggio sbaglia bersaglio, ma il polso è rotto."],
        male: ["La mano non si vede. Tutto il resto di {A} sì. Nox mira a quello, e non sbaglia."]
      },
      finale: ["«Via le mani dalla bomba», dice Nox. {A} alza quella che si vede. L'altra strappa l'innesco e poi stende lui. ¦ La città è salva per cinque dita.",
        "Nox punta il raggio. La mano invisibile di {A} gli gira il polso: il colpo stende lui e spacca il timer."] },
    "Parlare coi Piccioni": { tag: "",
      attacco: {
        ok: ["{A} chiede ai piccioni dove c'è ancora qualcuno. Si posano tutti sulla stessa lastra: si scava lì, ed è vivo.",
          "Un cecchino tiene ferma la piazza. {A} parla ai piccioni: cento ali davanti al mirino, e la gente può correre."],
        perde: ["{A} chiede ai piccioni di gettarsi contro i droni. Il quartiere è salvo, ma da allora loro non rispondono più."],
        ferito: ["I piccioni guidano {A} fino a un uomo sul tetto in fiamme. Lui si salva, poi cede la grondaia: braccio rotto."]
      },
      scontro: {
        ok: ["Un piccione batte sul vetro: Nox sta salendo. {A} scappa dal retro. Di sopra Nox trova solo un po' di pane.",
          "Nox prende la mira. {A} chiama i piccioni del campanile: ne scendono mille, e tra i due non si vede più nulla."],
        perde: ["Il raggio nero prende {A} in mezzo allo stormo. I piccioni tubano ancora, ma ora è soltanto un rumore."],
        ferito: ["I piccioni coprono gli occhi a Nox un istante. {A} salta sul tetto di sotto e atterra male: ginocchio rotto."],
        male: ["I piccioni arrivano in cento, ma al primo lampo di Nox volano via. {A} non ha altro, e il secondo non sbaglia."]
      },
      finale: ["Nox alza il detonatore. {A} dice due parole, e un piccione glielo porta via. Un pugno, e Nox è a terra. ¦ Città salva. Briciole per tutti.",
        "Nessuno sa dov'è la bomba, tranne i piccioni. Portano {A} fin lì e accecano Nox: un colpo a lui, uno al timer. ¦ La città è salva. Anche le statue."] },
    "Brillare al Buio": { tag: "r",
      attacco: {
        ok: ["Il faro è spento e un traghetto va verso gli scogli. {A} sale in cima e brilla: il traghetto vira in tempo.",
          "{A} brilla e corre verso il fiume. I soldati inseguono quella luce, e la gente lascia il quartiere al buio."],
        perde: ["{A} brilla per ore sotto il crollo, così i soccorsi sanno dove scavare. Escono tutti, e la luce si spegne."],
        ferito: ["Nel tunnel {A} brilla e mostra a tutti l'uscita. Anche ai soldati, che sparano alla luce: un braccio ferito."]
      },
      scontro: {
        ok: ["Nox ha un visore per vedere al buio. {A} gli brilla davanti all'improvviso, e per un minuto lui non vede più.",
          "Nel magazzino degli specchi {A} brilla, e Nox vede cento luci. Mentre lui spara alle altre, quella vera esce."],
        perde: ["Il raggio nero spegne la luce di {A} per sempre. Ora però la stanza è buia, e Nox non sa più dove sparare."],
        ferito: ["{A} si tuffa nel fiume, ma brilla anche sott'acqua. Nox spara a quella luce: resta una gamba ferita."],
        male: ["Nox spegne tutte le lampade. Ne resta accesa una, ed è {A}. Un colpo solo, e la stanza è davvero buia."]
      },
      finale: ["Nox cerca il pulsante al buio. {A} gli brilla a un palmo dagli occhi, lo stende e stacca i fili con calma.",
        "La bomba esplode se resta al buio, e Nox spegne tutto. {A} brilla, stende lui e taglia il filo giusto. ¦ All'alba la città è ancora lì."] },
    "Trattenere il Fiato per un'Ora": { tag: "",
      attacco: {
        ok: ["Un autobus affonda nel canale. {A} va sotto e non risale a respirare finché non sono fuori tutti.",
          "La galleria è piena di fumo, i pompieri si fermano. {A} prende un respiro, entra e torna con otto persone."],
        perde: ["{A} sta sott'acqua cinquanta minuti a tenere aperta una paratia. La metro si svuota. Quel fiato non torna più."],
        ferito: ["{A} entra nel fumo senza respirare e salva un anziano. Il fiato basta, ma la porta rovente brucia la mano."]
      },
      scontro: {
        ok: ["Nox getta {A} nel porto e aspetta che torni su. Dopo dieci minuti se ne va. Sott'acqua qualcuno nuota ancora.",
          "Nox riempie la stanza di gas. {A} si stende e non respira più. Nox ci crede e se ne va, con un'ora d'anticipo."],
        perde: ["Il raggio nero arriva anche sott'acqua. {A} torna a galla ansimando: quel fiato lungo un'ora è spento."],
        ferito: ["{A} aspetta sul fondo del fiume mentre Nox spara nell'acqua. Il fiato basta, ma una scheggia è nella gamba."],
        male: ["Niente acqua, niente gas: Nox usa il raggio. {A} trattiene il fiato lo stesso, ed è l'ultimo."]
      },
      finale: ["Nox allaga la sala della bomba. Lui ha aria per dieci minuti, {A} per un'ora: lui sviene, la bomba si spegne. ¦ La città torna a respirare.",
        "La bomba è in fondo al porto. Nox scende a difenderla e sviene senz'aria. {A} ha un'ora per tagliare i fili. ¦ Dieci minuti dopo, il timer è fermo."] },
    "Non Sentire il Freddo": { tag: "",
      attacco: {
        ok: ["Un'auto è nel fiume gelato. {A} non sente il freddo e si tuffa tre volte, finché a bordo non c'è più nessuno.",
          "Dieci operai sono chiusi in una cella a meno trenta. {A} non sente il freddo: entra dal condotto e li libera."],
        perde: ["{A} tiene a galla i naufraghi due ore nell'acqua gelida. Arriva la barca, e per la prima volta il freddo."],
        ferito: ["Un tubo di gas gelato si rompe in corsia. {A} lo chiude a mani nude: il freddo non si sente, l'ustione resta."]
      },
      scontro: {
        ok: ["{A} si butta nel fiume ghiacciato. Nox sa che lì dentro nessuno resiste un minuto, e smette di cercare.",
          "{A} attira Nox nei magazzini del ghiaccio. A meno quaranta l'armatura si blocca. Chi non sente il freddo esce."],
        perde: ["Il raggio nero prende {A} sotto la neve. La fuga riesce, ma per la prima volta i denti battono."],
        ferito: ["{A} fugge da Nox a piedi nudi sulla neve. Il freddo non si sente, il vetro lì sotto sì: un piede tagliato."],
        male: ["Nox dà fuoco alla stanza e blocca la porta. {A} non sente il freddo, ma il fuoco sì, e non esce più da lì."]
      },
      finale: ["Nox tiene la bomba in una cella a meno sessanta. {A} entra in maglietta, la spegne e ci chiude dentro lui. ¦ Fuori la città è salva, e fa caldo.",
        "{A} apre le bombole del gelo: Nox si blocca nella sua armatura. Solo chi non sente il freddo arriva ai fili."] },
    "Teletrasporto di un Metro": { tag: "",
      attacco: {
        ok: ["La porta blindata è bloccata e dentro c'è fumo. {A} sparisce, riappare un metro più in là e apre da dentro.",
          "Un soldato si è chiuso in cabina col macchinista. {A} salta un metro oltre la porta e lo disarma da dietro."],
        perde: ["Un metro di macerie chiude la cantina. {A} lo passa venti volte e salva venti feriti. Poi non ci riesce più."],
        ferito: ["Un metro di fiamme divide {A} da due operai. Lo salta sparendo, ma torna a piedi con loro: gambe ustionate."]
      },
      scontro: {
        ok: ["Il raggio nero è largo mezzo metro. {A} sparisce e riappare un metro più in là, già sulla porta.",
          "Nox chiude {A} in cella e va a chiamare i soldati. Le sbarre sono solide, ma basta sparire per un metro."],
        perde: ["{A} schiva il raggio di un metro, poi di un altro. Il terzo colpo va a segno: ora ogni metro si fa a piedi."],
        ferito: ["{A} schiva il raggio di un metro e riappare sopra le scale, senza un gradino sotto i piedi: un polso rotto."],
        male: ["Nox non mira: fa crollare tutto il tetto. {A} si sposta di un metro, e anche lì sotto c'è solo il vuoto."]
      },
      finale: ["Un vetro blindato protegge Nox e la bomba. {A} si teletrasporta di un metro, ed è dentro, alle sue spalle. ¦ Un colpo, un filo, e la città è salva.",
        "Sul tetto Nox carica. {A} gli strappa il detonatore e si teletrasporta di un metro: nel vuoto finisce lui. ¦ La città è salva per un passo."] },
    "Accendere una Fiammella col Dito": { tag: "",
      attacco: {
        ok: ["Metro al buio, scale crollate. La fiammella sul dito di {A} è l'unica luce, e duecento persone la seguono.",
          "Porte bloccate. {A} tiene la fiammella sotto il sensore antincendio: si aprono tutte, e la gente è fuori."],
        perde: ["Ospedale senza luce. {A} tiene il dito acceso finché il chirurgo ha finito. Il paziente vive, la fiammella no."],
        ferito: ["{A} brucia con la fiammella le corde di sei prigionieri. L'ultima prende fuoco tutta: una mano ustionata."]
      },
      scontro: {
        ok: ["Il raggio di Nox ha rotto un tubo del gas. {A} accende il dito sulla porta e salta fuori: la stanza esplode.",
          "{A} accosta il dito acceso al sipario del teatro. In pochi secondi davanti a Nox c'è un muro di fuoco."],
        perde: ["Nox chiude la mano attorno al dito acceso di {A} e fa partire il raggio. Quella fiammella non si accende più."],
        ferito: ["{A} accende col dito una scia di benzina. Le fiamme fermano Nox, ma la vampata ustiona un braccio."],
        male: ["La fiammella di {A} non scalda nemmeno l'armatura di Nox. Lui ci soffia sopra, alza la mano, spara: è la fine."]
      },
      finale: ["Il serbatoio si è rotto, Nox è fradicio di benzina. {A} accende la fiammella sul dito: lui ferma il timer. ¦ La città è salva, e nessuno si è bruciato.",
        "La fiammella di {A} fa scattare l'antincendio. L'acqua manda in corto l'armatura di Nox, poi la bomba. ¦ Sulla città piove, e basta."] },
    "Spostare col Pensiero Solo Cose Leggere": { tag: "",
      attacco: {
        ok: ["Il ponte è minato, il detonatore è dietro un vetro. {A} ne stacca il filo col pensiero, e il ponte è salvo.",
          "I soldati hanno i fumogeni alla cintura. {A} ne apre uno col pensiero, e nel fumo la piazza si svuota."],
        perde: ["Una scheggia è vicina al cuore di un ferito. {A} la toglie col pensiero. Lui vive, ma il potere si consuma lì."],
        ferito: ["{A} soffia col pensiero la polvere negli occhi dei soldati. La folla fugge, un colpo a caso brucia un braccio."]
      },
      scontro: {
        ok: ["Nox avanza. {A} apre col pensiero i piccoli ganci dell'armatura, uno a uno: la corazza cade, e lui si ritira.",
          "La sicura di un estintore pesa pochi grammi. {A} la sfila col pensiero e scappa nella nuvola bianca."],
        perde: ["{A} alza mille fogli davanti a Nox. Il raggio nero buca la carta, e il potere si spegne insieme ai fogli."],
        ferito: ["{A} muove una tenda col pensiero, e Nox spara lì. Crolla mezza parete: è una costola rotta, non la fine."],
        male: ["Nox abbatte una colonna. Il pensiero di {A} sposta una piuma, non una tonnellata. Lì sotto finisce tutto."]
      },
      finale: ["La vite del timer pesa un grammo. {A} la svita col pensiero mentre Nox parla. Poi tira un pugno, quello vero. ¦ Un grammo ha salvato una città.",
        "Nox preme il pulsante e non succede niente: col pensiero {A} gli ha sfilato la pila. Il pugno dopo lo stende. ¦ Una pila in meno, una città in più."] },
    "Guarire Solo i Graffi": { tag: "",
      attacco: {
        ok: ["Vetri ovunque, cento feriti, tre medici. {A} chiude tutti i graffi, e i medici pensano a chi rischia la vita.",
          "{A} striscia sotto il filo spinato e libera i prigionieri. I graffi sono tanti, ma guariscono subito."],
        perde: ["All'ospedale da campo {A} chiude i graffi di trecento persone. Dopo l'ultima, quelle mani non guariscono più."],
        ferito: ["{A} porta un uomo fuori dalle fiamme. I graffi sulle braccia guariscono subito, l'ustione resta."]
      },
      scontro: {
        ok: ["Nox segue le gocce rosse di {A} tra i vetri rotti. Al secondo angolo il graffio è guarito: la pista finisce.",
          "Nox graffia {A} in viso, poi la folla li divide. «Cercate quel graffio!» ordina. Ma il graffio non c'è più."],
        perde: ["Il raggio nero butta {A} nel canale, fuori tiro. Sulla mano c'è un graffio, e per la prima volta non guarisce."],
        ferito: ["Nox scaglia {A} attraverso una vetrina. Trenta graffi guariscono prima dell'angolo, la costola rotta no."],
        male: ["Un graffio guarisce in un attimo. Quello che lascia il raggio nero no: {A} cade davanti a Nox, per sempre."]
      },
      finale: ["La bomba è in una gabbia di lame. {A} ci infila il braccio, la spegne e guarisce i graffi. Il pugno è per Nox. ¦ Sulla città, nemmeno un graffio.",
        "Alla bomba si scende da un cavo tagliente. A ogni metro {A} guarisce i graffi, poi stende Nox e stacca i fili. ¦ Lassù la città è salva."] },
    "Dare la Scossa con un Dito": { tag: "",
      attacco: {
        ok: ["Un uomo è a terra e il cuore è fermo. {A} gli appoggia un dito sul petto: una scossa, due. Alla terza respira.",
          "Un soldato tiene la gente contro il muro. {A} gli tocca il collo con un dito: cade il fucile, poi cade lui."],
        perde: ["Metro allagata, porte senza corrente. {A} mette il dito nei fili e le apre, ma lì finisce tutta la sua scossa."],
        ferito: ["Tre soldati avanzano nell'acqua. {A} ci immerge il dito: cadono tutti e tre, ma la mano resta ustionata."]
      },
      scontro: {
        ok: ["Nox stringe {A} per il collo. Un dito gli tocca la corazza: l'armatura va in corto e la presa si apre.",
          "Nox sale la scala di ferro. In cima {A} posa un dito sulla ringhiera: la scossa lo blocca, e la fuga riesce."],
        perde: ["Scossa e raggio nero partono insieme. Nox è scagliato indietro, {A} si rialza, ma quel dito è spento."],
        ferito: ["{A} riesce a toccare Nox e la scossa lo ferma. Prima, però, è arrivato un suo pugno: una costola rotta."],
        male: ["{A} allunga il dito verso Nox. Mancano cinque centimetri quando parte il raggio. Quel dito non arriva più."]
      },
      finale: ["{A} tocca il timer: la scossa lo ferma a tre secondi. Un altro tocco, sulla corazza, e si ferma anche Nox. ¦ Per la città il tempo continua.",
        "Nox è nell'acqua fino alle ginocchia, con la bomba in mano. {A} immerge un dito: la scossa li spegne insieme."] },
    "Allungare un Braccio Solo": { tag: "",
      attacco: {
        ok: ["Un operaio è in fondo a un pozzo e la corda non arriva. Il braccio di {A} si allunga otto metri e lo tira su.",
          "Un soldato mira alla folla dal secondo piano. Dalla strada {A} allunga il braccio e gli strappa il fucile."],
        perde: ["{A} allunga il braccio da un tetto all'altro, e ci si aggrappano in venti. Salvi tutti, ma non si allunga più."],
        ferito: ["{A} infila il braccio per sei metri nelle macerie e trova una mano. L'uomo esce vivo, il gomito è slogato."]
      },
      scontro: {
        ok: ["Nox è dall'altra parte del viale e si crede lontano. Il pugno di {A} arriva lo stesso, e lo butta nel canale.",
          "Nox getta {A} dal tetto. Un braccio si allunga, prende la grondaia di fronte, e la caduta finisce lì."],
        perde: ["{A} allunga il braccio, Nox lo afferra a metà strada e spara. Il braccio torna corto, e corto rimane."],
        ferito: ["Da dieci metri {A} allunga il braccio e chiude il portone davanti a Nox. Lo ritira tardi: polso rotto."],
        male: ["Il braccio di {A} arriva alla finestra ed è in salvo. Tutto il resto è ancora davanti a Nox. Finisce lì."]
      },
      finale: ["Nox tiene {A} a terra e guarda il timer. Non vede il braccio che si allunga dietro di lui e strappa i fili. ¦ Poi quel braccio torna, e stende lui.",
        "La bomba è in fondo a un pozzo, Nox sul bordo. Il braccio di {A} scende a spegnerla, e risalendo stende lui."] },
    "Superfiuto": { tag: "",
      attacco: {
        ok: ["{A} sente odore di gas prima di tutti e fa uscire l'intero cinema. Cinque minuti dopo, il cinema non c'è più.",
          "Nel fumo nessuno trova l'uscita. {A} sente odore di mare e lo segue: dal tunnel del porto escono in quaranta."],
        perde: ["Brucia un deposito di vernici. {A} fiuta i dispersi nel fumo acido e li trova tutti. Poi non sente più odori."],
        ferito: ["{A} segue un profumo tra le macerie e trova una donna viva. La tira fuori con le mani: un taglio profondo."]
      },
      scontro: {
        ok: ["L'armatura di Nox sa di olio e di bruciato. {A} sente l'odore dietro l'angolo, e quell'angolo non lo gira.",
          "Nox è vicino, le cantine sono un labirinto. {A} segue un odore di pane fresco e sbuca in un forno aperto."],
        perde: ["Nox rompe una bottiglia di ammoniaca in faccia a {A}. La fuga riesce, ma gli odori non tornano più."],
        ferito: ["{A} sente odore di benzina e salta dalla finestra. Nox spara, la stanza esplode: solo un gomito rotto."],
        male: ["Il vento è contrario: {A} sente l'odore del porto, non quello di Nox alle spalle. Quando si volta, è la fine."]
      },
      finale: ["La bomba sa di polvere e metallo caldo. {A} la fiuta fin sotto la città, stende Nox e stacca i fili. ¦ Sopra, la città sa di caffè.",
        "Dieci armature uguali. {A} fiuta quella che sa di esplosivo: è Nox. Lui a terra, bomba spenta, città in piedi."] },

    // ---------------- 🐕 LA SPALLA ----------------
    "Il Maggiordomo": { tag: "",
      ostaggi: {
        ok: ["Il maggiordomo ottiene di portare la cena agli ostaggi. Sotto la tovaglia del carrello, in silenzio, c'è {A}.",
          "Nel museo salta la luce. Il maggiordomo ci ha servito a cento feste: al buio guida {A} fino agli ostaggi."],
        scappa: ["Il maggiordomo si consegna in cambio degli ostaggi. Passa accanto a {A}, si sistema i guanti e non si volta."],
        ferito: ["Dalla porta di servizio il maggiordomo fa uscire gli ostaggi. {A} copre la fila e prende un colpo al braccio."],
        male: ["Il maggiordomo ha l'ordine di aspettare fuori, e obbedisce. Nell'albergo {A} cade davanti a dieci fucili."]
      },
      trappola: {
        ok: ["Il maggiordomo scende nel crollo in giacca nera, alza la trave col cric e ricuce {A}. Poi si liscia la giacca.",
          "Nox ha chiuso {A} nelle cantine di una villa. Il maggiordomo ci ha lavorato: conosce la porta dietro le botti."],
        scappa: ["Il maggiordomo tiene alzata la grata finché {A} è fuori. Poi le braccia cedono, e lui resta dall'altra parte."],
        ferito: ["Il maggiordomo tira {A} fuori per le braccia, ma il soffitto è più veloce: una trave spezza una caviglia."],
        male: ["Il maggiordomo scava a mani nude, ma ha settant'anni e due metri di cemento davanti. {A} finisce l'aria prima."]
      } },
    "Robin": { tag: "",
      ostaggi: {
        ok: ["Robin volteggia sopra i banchi del tribunale e spacca le luci col bastone. Al buio {A} slega gli ostaggi.",
          "Robin si toglie la maschera e si siede tra gli studenti in ostaggio. Al segnale di {A} apre lui, da dentro."],
        scappa: ["Robin libera gli ostaggi, poi tra le nuvole si accende un segnale che conosce. Stringe la mano a {A} e va."],
        ferito: ["Robin salta dal loggione sui soldati, e gli ostaggi scappano. {A} salta dopo di lui e si rompe una caviglia."],
        male: ["Robin è abituato ad aspettare un ordine. Davanti ai fucili non arriva, e {A} cade prima che lui si muova."]
      },
      trappola: {
        ok: ["Robin scende nel pozzo a testa in giù, appeso al rampino, e afferra {A} un attimo prima dell'acqua.",
          "Dalla cintura di Robin escono una sega, una torcia e delle bende: in pochi minuti {A} è fuori dalla cella."],
        scappa: ["Robin spinge {A} fuori dal condotto. Un ragazzo chiama da un'altra cella, e lui torna indietro da quella voce."],
        ferito: ["Il pavimento crolla. Robin lancia il cavo e {A} lo afferra al volo: il cavo tiene, le mani si bruciano."],
        male: ["Robin lancia il rampino nel crepaccio. Il cavo è fatto per il peso di un ragazzo: si spezza, e {A} precipita."]
      } },
    "Batgirl": { tag: "",
      ostaggi: {
        ok: ["Batgirl cala dal tetto del teatro e stacca la luce. Quando {A} sfonda la porta, i fucili sono già a terra.",
          "Batgirl riempie di fumo il vagone della metro: i soldati non vedono niente e {A} fa uscire tutti dal fondo."],
        scappa: ["Batgirl salta sul furgone in corsa e fa scendere gli ostaggi. Lei no: {A} vede i fari sparire in galleria."],
        ferito: ["Il rampino di Batgirl porta sul tetto l'ultimo ostaggio. {A} sale dopo, con una pallottola nel polpaccio."],
        male: ["Batgirl è veloce, ma è una sola: ne stende quattro. Il quinto soldato ha già {A} nel mirino, e non sbaglia."]
      },
      trappola: {
        ok: ["La cella è al decimo piano. Batgirl taglia le sbarre da fuori, appesa al rampino, e cala {A} fino in strada.",
          "Il tunnel è pieno d'acqua. Batgirl si tuffa, divide il respiratore con {A} e nuotano fino alla grata aperta."],
        scappa: ["Batgirl spinge {A} fuori dal condotto e resta giù a chiudere la valvola. Poi la sua radio non risponde più."],
        ferito: ["Il rampino di Batgirl tira {A} fuori dal pozzo un attimo prima dell'onda. Lo strappo sloga una spalla."],
        male: ["Il rampino di Batgirl regge due persone, il cornicione no. {A} lascia la presa e cade, perché lei si salvi."]
      } },
    "Supergirl": { tag: "r",
      ostaggi: {
        ok: ["Supergirl si mette davanti agli ostaggi e i proiettili le cadono ai piedi. {A} accompagna tutti alla porta.",
          "Supergirl solleva il vagone con gli ostaggi e lo posa fuori dalla stazione, dove {A} apre le porte. ¦ Ai soldati resta il binario."],
        scappa: ["Supergirl porta via in volo gli ostaggi. All'ultimo viaggio il raggio nero la prende: {A} la vede cadere."],
        ferito: ["Supergirl fonde i fucili con lo sguardo e gli ostaggi fuggono. Una canna esplode, e {A} si brucia un braccio."],
        male: ["Il comandante apre una scatola: dentro c'è una pietra verde. Supergirl cade in ginocchio, e {A} non ha scampo."]
      },
      trappola: {
        ok: ["Supergirl vede {A} attraverso dieci metri di cemento, e li solleva tutti insieme come si alza una coperta.",
          "Il tunnel si allaga. Supergirl soffia, l'acqua diventa ghiaccio, e {A} esce camminandoci sopra."],
        scappa: ["Supergirl tira {A} fuori dal crollo, poi sente un aereo che precipita. Un colpo di vento, e non c'è più."],
        ferito: ["Supergirl strappa {A} alla frana volando troppo in fretta per un corpo umano: due costole non reggono."],
        male: ["Supergirl vede attraverso tutto, tranne il piombo. Nox ha chiuso {A} in una cella di piombo, e l'aria finisce."]
      } },
    "Groot": { tag: "r",
      ostaggi: {
        ok: ["I soldati aprono il fuoco. Groot allarga i rami e ferma ogni colpo: dietro di lui {A} porta via gli ostaggi.",
          "Le radici di Groot spaccano dal basso il pavimento del caveau: {A} fa scendere gli ostaggi, uno per uno."],
        scappa: ["Groot diventa un muro di rami tra i soldati e gli ostaggi. {A} li porta via. Lui non può più staccarsi da lì."],
        ferito: ["Groot fa da scudo agli ostaggi, ma tra i rami c'è un varco: una pallottola passa e rompe una costola a {A}."],
        male: ["I soldati hanno i lanciafiamme. Groot arretra coi rami accesi e {A}, senza più riparo, cade tra gli ostaggi."]
      },
      trappola: {
        ok: ["Groot fa crescere i rami tra le lastre dell'ospedale crollato e le solleva: {A} striscia verso la luce.",
          "Groot chiude {A} in un guscio di rami e il palazzo ci crolla sopra. Poi il guscio si apre: nemmeno un graffio. ¦ «Io sono Groot.» Non serve altro."],
        scappa: ["«Io sono Groot», e regge la volta della galleria finché {A} è fuori. Poi viene giù tutto, con lui sotto."],
        ferito: ["Il pavimento cede e Groot afferra {A} con un ramo. La stretta evita il vuoto e incrina due costole."],
        male: ["Groot allunga un ramo nel crepaccio e {A} si aggrappa. Il ramo è giovane e si spezza: sotto c'è il vuoto."]
      } },
    "Harley Quinn": { tag: "r",
      ostaggi: {
        ok: ["Harley Quinn entra in banca ridendo, con la mazza in spalla. I soldati guardano lei, {A} slega gli ostaggi.",
          "Harley Quinn fa rotolare una bomba nell'atrio. I soldati corrono fuori, {A} porta via gli ostaggi. Era finta. ¦ «Quasi sicuramente», dice lei."],
        scappa: ["Harley Quinn stende l'ultimo soldato, prova il suo blindato e le piace. Gli ostaggi sono salvi, {A} è a piedi."],
        ferito: ["Nel fumo la mazza di Harley Quinn stende quattro soldati e un gomito di {A}. Gli ostaggi, almeno, sono interi."],
        male: ["Il piano chiede silenzio. A Harley Quinn scappa da ridere, i fucili si voltano, e {A} cade a metà corridoio."]
      },
      trappola: {
        ok: ["Harley Quinn una volta era una psichiatra. Parla dieci minuti con la guardia, e quella apre la cella di {A}. ¦ Poi si licenzia.",
          "La galleria viene giù e scappano tutti. Harley Quinn ci corre dentro, salta tra i massi e trascina fuori {A}."],
        scappa: ["Harley Quinn tira {A} fuori dalle macerie, poi sente le sirene. Manda un bacio e corre dalla parte opposta."],
        ferito: ["Harley Quinn apre la cella con la dinamite, e ne mette il doppio. {A} esce con una gamba bruciata."],
        male: ["Due leve, e Harley Quinn sceglie la rossa perché le piace il rosso. Apriva l'acqua: per {A} è finita."]
      } },
    "La Scienziata Geniale": { tag: "",
      ostaggi: {
        ok: ["La scienziata manda un sonnifero nei condotti del municipio. {A} entra con la maschera: i soldati russano.",
          "Con due cavi la scienziata fa del binario una calamita: i fucili volano via dalle mani e {A} apre il vagone."],
        scappa: ["Nox libera gli ostaggi in cambio di un cervello. La scienziata accetta, e {A} la vede salire sul blindato."],
        ferito: ["La bomba sonora della scienziata stende tutti i soldati e libera la sala. {A} ne esce con un timpano rotto."],
        male: ["La scienziata ha contato otto soldati. Sono nove. {A} si fida di quel numero, e il nono non sbaglia mira."]
      },
      trappola: {
        ok: ["La scienziata ascolta il cemento con un sensore, segna una croce e fa bucare lì. Sotto la croce c'è {A}.",
          "Azoto liquido sulla porta, poi un colpo di martello: l'acciaio va in pezzi e la scienziata tira fuori {A}."],
        scappa: ["La scienziata scioglie la serratura di {A}, ma respira i fumi dell'acido. Si salverà, ma si ferma in ospedale."],
        ferito: ["La scienziata scioglie le sbarre con l'acido. Arrivano le guardie, {A} passa subito e si brucia un braccio."],
        male: ["Per forare la parete alla scienziata servono sei minuti, e i suoi conti sono esatti. {A} ha aria per cinque."]
      } },
    "L'Ex Agente Segreta": { tag: "",
      ostaggi: {
        ok: ["L'ex agente entra in ospedale con un camice e una siringa. I soldati dormono, e {A} porta via i malati.",
          "L'ex agente si fa catturare apposta. Tra gli ostaggi conta i fucili, e con uno specchietto lo segnala a {A}."],
        scappa: ["Tra i soldati l'ex agente riconosce un vecchio compagno. Affida gli ostaggi a {A}, e va a cercare lui."],
        ferito: ["L'ex agente spara al lampadario e la sala resta al buio. Gli ostaggi escono, un vetro taglia la schiena a {A}."],
        male: ["L'ex agente digita un codice di dieci anni fa. Suona l'allarme, e {A} non arriva nemmeno alla porta."]
      },
      trappola: {
        ok: ["L'ex agente si presenta al carcere con un ordine firmato da Nox. Le guardie salutano e le consegnano {A}. ¦ La firma l'ha fatta in macchina.",
          "L'ex agente ha nel tacco un filo che taglia l'acciaio. Due sbarre cadono, e {A} esce dal tetto del carcere."],
        scappa: ["Per far evadere {A} l'ex agente si è fatta vedere in faccia. Scende al semaforo, e nessuno la vede più."],
        ferito: ["L'ex agente fa saltare la serratura con un orecchino esplosivo. {A} esce dalla cella con il collo bruciato."],
        male: ["L'ex agente ha addestrato quelle guardie: conoscono ogni suo trucco. La fermano, e {A} non esce più."]
      } },
    "La Migliore Hacker del Paese": { tag: "",
      ostaggi: {
        ok: ["L'hacker copia la voce del comandante e ordina la ritirata: {A} entra in tribunale e trova soltanto ostaggi.",
          "Sui monitor dei soldati l'hacker manda le immagini di un'ora prima. {A} svuota l'ospedale e nessuno lo vede."],
        scappa: ["L'hacker apre le porte agli ostaggi, ma Nox risale al segnale. In cuffia {A} sente dei passi, poi più niente."],
        ferito: ["L'hacker chiude le porte di ferro davanti ai soldati. Gli ostaggi sono fuori, {A} ci lascia due dita rotte."],
        male: ["L'hacker vede tutto, tranne un corridoio senza telecamere. {A} gira l'angolo davanti ai fucili, e cade lì."]
      },
      trappola: {
        ok: ["Il tunnel è pieno d'acqua. L'hacker entra nell'acquedotto, inverte le pompe e {A} torna a respirare.",
          "Il carcere di Nox ha duecento celle. L'hacker le apre tutte insieme, e {A} esce in mezzo alla folla."],
        scappa: ["Per aprire la cella di {A} l'hacker resta in linea un minuto di troppo. Nox la trova, e lo schermo si spegne."],
        ferito: ["L'hacker riesce ad aprire la porta stagna solo a metà: {A} passa a forza e si rompe una costola."],
        male: ["L'hacker apre ogni porta elettronica. Quella di {A} ha un lucchetto di ferro, e il carcere viene giù."]
      } },
    "Il Medico del Pronto Soccorso": { tag: "",
      ostaggi: {
        ok: ["Il medico visita un ostaggio e dice: «Infarto». I soldati fanno entrare la barella, e a spingerla è {A}.",
          "Un soldato sta male e il medico lo salva. In cambio quello lascia aperta la porta: {A} fa uscire gli ostaggi."],
        scappa: ["Gli ostaggi sono liberi, ma cinque sono feriti. Il medico si inginocchia tra loro, e fa segno a {A} di andare."],
        ferito: ["Il medico spinge fuori gli ostaggi in barella. {A} copre il corridoio, e si prende una scheggia nel fianco."],
        male: ["Il medico ha giurato di curare tutti, anche il soldato a terra. È quello che riprende il fucile e spara a {A}."]
      },
      trappola: {
        ok: ["Il cuore di {A} non batte più. Il medico striscia sotto le macerie, preme, conta, preme ancora. Riparte.",
          "Il medico opera {A} dentro il crollo, con la torcia tra i denti. Escono tutti e due camminando."],
        scappa: ["Il medico tira {A} fuori dalla galleria, poi squilla il telefono: in ospedale arrivano cento feriti. Corre là."],
        ferito: ["«Al tre», dice il medico, e tira al due. {A} esce da sotto la trave con una gamba rotta."],
        male: ["Il medico tiene in vita {A} sotto la trave per sei ore. Serviva una gru. Alla settima posa lo stetoscopio."]
      } },
    "La Pilota di Elicotteri": { tag: "r",
      ostaggi: {
        ok: ["La pilota appoggia un solo pattino al bordo del tetto e resta immobile finché {A} fa salire tutti gli ostaggi.",
          "L'elicottero scende davanti alle vetrate: il vento delle pale acceca i soldati e {A} arriva agli ostaggi."],
        scappa: ["La pilota porta via gli ostaggi col serbatoio bucato. {A} vede l'elicottero scendere oltre il porto. Poi fumo."],
        ferito: ["La pilota porta via gli ostaggi dal tetto. {A} salta sul pattino all'ultimo, con una scheggia nella gamba."],
        male: ["L'elicottero fermo in aria è un bersaglio enorme. Il raggio di Nox lo spezza in due, e a bordo c'è {A}."]
      },
      trappola: {
        ok: ["La pilota aggancia il cavo alla lastra e dà tutto motore: il cemento si alza e {A} rivede il cielo.",
          "La diga cede. La pilota infila l'elicottero nella gola, cala il cavo e porta via {A} da sotto l'onda."],
        scappa: ["La pilota posa {A} sul molo col motore in fiamme, poi porta l'elicottero lontano dalle case. Non torna."],
        ferito: ["Il cavo dell'elicottero tira {A} fuori dal pozzo allagato, ma nella salita una spalla si rompe sulla roccia."],
        male: ["La pilota gira in tondo sopra la galleria crollata: lì sotto non si vola. Poi la radio di {A} tace per sempre."]
      } },
    "La Ninja Silenziosa": { tag: "",
      ostaggi: {
        ok: ["Nella scuola i soldati si chiamano per radio. Uno alla volta tacciono: è la ninja, e {A} arriva agli ostaggi.",
          "La ninja passa sulle travi, sopra le teste dei soldati. Cala una corda, e {A} tira su gli ostaggi uno a uno."],
        scappa: ["Gli ostaggi sono salvi. La ninja lascia la spada ai piedi di {A}: nessuno la sente andare via."],
        ferito: ["La ninja stende cinque soldati senza un rumore. Il sesto spara: ostaggi salvi, {A} con un ginocchio ferito."],
        male: ["La ninja vede il cecchino e fa solo un cenno. Non grida mai: {A} se ne accorge tardi, e cade sulla scalinata."]
      },
      trappola: {
        ok: ["La guardia fa il giro delle celle. Dietro, passo per passo, c'è la ninja: al secondo giro {A} non è più lì.",
          "La ninja attraversa il tunnel allagato respirando da una canna di bambù. Ne ha portata una anche per {A}."],
        scappa: ["La ninja apre la cella di {A} e si inchina. Aveva un debito, ora è pari: un attimo dopo il corridoio è vuoto."],
        ferito: ["La ninja lancia una lama da venti metri e taglia le corde di {A}. Sul braccio resta un taglio lungo."],
        male: ["La ninja non alza mai la voce, nemmeno per chiamare aiuto. I soccorsi passano oltre, e {A} resta sotto."]
      } },
    "Il Supercattivo Pentito": { tag: "",
      ostaggi: {
        ok: ["Il pentito ha già rapinato quella banca: il suo tunnel c'è ancora, e {A} ci fa passare tutti gli ostaggi.",
          "Il pentito entra a testa alta, come quando dava gli ordini. I soldati scattano sull'attenti, e {A} li disarma."],
        scappa: ["Nox offre gli ostaggi in cambio del traditore. Il pentito fa un cenno a {A} e attraversa la piazza."],
        ferito: ["Un ostaggio riconosce il supercattivo, raccoglie un fucile e spara. Il colpo finisce nel braccio di {A}."],
        male: ["Gli ostaggi vedono il supercattivo e non si fidano a seguirlo. {A} rientra a convincerli, e non esce più."]
      },
      trappola: {
        ok: ["Quella cella l'ha costruita lui, quando stava con Nox. Il pentito preme un mattone e {A} esce dal muro.",
          "Il pentito rimette la vecchia divisa e ordina alle guardie di consegnare {A}. La sua voce fa ancora paura."],
        scappa: ["Il pentito fa uscire {A} dalla cella e ci entra lui: quando le guardie contano, i conti devono tornare. ¦ «Anche i miei», dice."],
        ferito: ["Il pentito conosce solo le maniere forti: fa saltare la parete della cella. {A} esce con due costole rotte."],
        male: ["Nox promette il perdono al supercattivo, e lui ci pensa un'ora. Nel tunnel allagato {A} aveva mezz'ora."]
      } },
    "Il Lupo Mannaro": { tag: "",
      ostaggi: {
        ok: ["Il lupo mannaro ulula nel parcheggio sotterraneo. I soldati arretrano fino al muro, {A} porta via gli ostaggi.",
          "La porta della banca resiste alle bombe, non al lupo mannaro: la strappa via, e {A} corre dagli ostaggi."],
        scappa: ["Il lupo mannaro ha steso i soldati e ora ringhia agli ostaggi. Incrocia gli occhi di {A}, capisce, e fugge."],
        ferito: ["Il lupo mannaro non riconosce più nessuno. {A} fa da scudo agli ostaggi, e gli artigli arrivano al petto."],
        male: ["Una nuvola copre la luna, e il lupo mannaro torna un uomo che trema. I soldati sparano, e {A} cade."]
      },
      trappola: {
        ok: ["Il lupo mannaro sente battere il cuore di {A} sotto tre piani crollati, e scava con le unghie fino a lì.",
          "Nox chiude {A} in cella con un ometto tranquillo. Poi sorge la luna, e il lupo mannaro strappa via le sbarre."],
        scappa: ["Il lupo mannaro porta {A} fuori dal tunnel. La luna tramonta: l'uomo che resta non ricorda nulla, e se ne va."],
        ferito: ["Il lupo mannaro tira {A} su dal pozzo con una zampa sola. Gli artigli non mollano, e il braccio porta i segni."],
        male: ["Senza luna il lupo mannaro è solo un uomo che tira le sbarre. Le fiamme arrivano prima: {A} non esce più."]
      } },
    "La Pantera Addestrata": { tag: "",
      ostaggi: {
        ok: ["La pantera salta giù dalle travi: tre soldati a terra prima che uno spari. {A} apre la porta agli ostaggi.",
          "Un ringhio nel buio della metro. Le torce cercano la pantera, e dietro di loro {A} slega gli ostaggi."],
        scappa: ["La pantera si fa inseguire dai soldati nel parco, lontano dagli ostaggi. {A} la chiama a lungo. Non torna."],
        ferito: ["La pantera atterra il soldato mentre spara. Gli ostaggi sono salvi, il colpo deviato prende {A} alla gamba."],
        male: ["Un ostaggio vede la pantera e urla. I soldati si voltano tutti insieme, e {A} cade in mezzo alla sala."]
      },
      trappola: {
        ok: ["La pantera striscia in un varco tra le macerie e ne esce all'indietro, trascinando {A} per la giacca.",
          "La guardia sente il fiato della pantera sul collo. Posa a terra le chiavi, molto piano, e {A} apre la cella."],
        scappa: ["La pantera scava finché {A} esce dal crollo. Poi alza il muso verso i monti, oltre la città, e ci va."],
        ferito: ["La pantera tira {A} fuori dalla corrente nell'unico modo che conosce: coi denti, stretti intorno al braccio."],
        male: ["Una porta d'acciaio, una maniglia da girare. La pantera graffia per ore; dall'altra parte {A} finisce l'aria."]
      } },
    "Il Robot da Combattimento": { tag: "r",
      ostaggi: {
        ok: ["Il robot entra dalla porta principale. I soldati svuotano i caricatori sulla corazza, {A} svuota la stazione.",
          "«Avete cinque secondi», dice il robot. I soldati ne usano tre per posare i fucili, e {A} apre agli ostaggi."],
        scappa: ["I soldati lasciano una bomba tra gli ostaggi. Il robot ci si chiude sopra: {A} ritrova solo lamiere calde."],
        ferito: ["Il robot sfonda il muro e gli ostaggi fuggono da lì. Dall'altra parte però c'era {A}: due costole rotte."],
        male: ["Il robot fa da scudo. Poi un raggio nero lo spegne, i soldati girano intorno alla corazza, e {A} cade."]
      },
      trappola: {
        ok: ["Nox affonda un container con {A} dentro. Il robot non respira: cammina sul fondo del porto e lo riporta su.",
          "La galleria trema. Il robot si inginocchia sopra {A}, e il cemento gli si rompe addosso, un blocco alla volta."],
        scappa: ["Il robot piega le sbarre di {A} con l'ultima energia. La luce sul petto lampeggia, rallenta, si spegne."],
        ferito: ["Il robot strappa {A} alla frana con una mano. È una mano fatta per piegare l'acciaio, e il polso si rompe."],
        male: ["Il robot calcola le probabilità di salvare {A}: tre su cento. Si volta e se ne va. Da lì non esce nessuno."]
      } },
    "L'Eroe in Pensione": { tag: "",
      ostaggi: {
        ok: ["I soldati sono cresciuti col suo poster in camera: davanti all'eroe in pensione esitano, e {A} li disarma.",
          "L'eroe in pensione solleva il blindato che chiude l'uscita. {A} fa passare gli ostaggi lì sotto, di corsa. ¦ «Trent'anni fa lo lanciavo.»"],
        scappa: ["L'eroe in pensione porta fuori gli ostaggi, poi si siede con una mano sul petto. {A} prosegue senza di lui."],
        ferito: ["L'eroe in pensione ferma i proiettili col petto, ma non più tutti: uno passa e arriva alla spalla di {A}."],
        male: ["Vent'anni fa l'eroe in pensione arrivava prima dello sparo. Oggi arriva un secondo dopo, e {A} non si rialza."]
      },
      trappola: {
        ok: ["L'eroe in pensione mette le mani sotto la lastra, chiude gli occhi e spinge. {A} esce. A lui tremano le gambe.",
          "L'eroe in pensione scende in apnea nel tunnel allagato, come da giovane, e riporta su {A} con l'ultimo fiato."],
        scappa: ["L'eroe in pensione apre la cella con l'ultima forza che ha. Dà a {A} il suo vecchio distintivo, e va a casa."],
        ferito: ["Un tempo l'eroe in pensione avrebbe lanciato via la trave. Ora la alza a metà: {A} esce con un piede rotto."],
        male: ["La trave si alza di un palmo, di due, poi le braccia dell'eroe in pensione cedono. Lì sotto c'è ancora {A}."]
      } },
    "L'Artificiere della Polizia": { tag: "",
      ostaggi: {
        ok: ["Gli ostaggi sono seduti sopra una bomba. L'artificiere taglia l'ultimo filo, e {A} dice a tutti di alzarsi.",
          "Una carica grande come una moneta, un colpo secco: l'artificiere apre il caveau, e {A} fa uscire gli ostaggi."],
        scappa: ["La bomba non si spegne. L'artificiere manda via {A} e gli ostaggi, poi chiude la porta da dentro."],
        ferito: ["L'artificiere spegne tre bombe su quattro. Dalla quarta gli ostaggi si salvano, {A} con una mano spezzata."],
        male: ["«Il corridoio è minato, piano», dice l'artificiere. Ma i soldati sparano, {A} corre, e non arriva in fondo."]
      },
      trappola: {
        ok: ["Sotto i piedi di {A} c'è una mina: un passo e salta. L'artificiere ci lavora un'ora, poi dice: «Cammina».",
          "Il tunnel si riempie d'acqua. L'artificiere fa saltare la parete giusta: l'acqua esce di lì, e poi esce {A}."],
        scappa: ["L'artificiere apre la cella di {A}, poi guarda nella stanza accanto: altre nove bombe. Posa la borsa e resta."],
        ferito: ["L'artificiere usa la carica più piccola che ha. La porta salta, e {A} esce di lì con un braccio bruciato."],
        male: ["Sulla cella c'è una bomba mai vista. L'artificiere la studia fino allo zero, e {A} è ancora lì dentro."]
      } },
    "L'Autista del Carro Attrezzi": { tag: "",
      ostaggi: {
        ok: ["L'autista aggancia la serranda della banca al carro attrezzi e parte. Viene via mezzo muro, e {A} entra di lì.",
          "Gli ostaggi sono chiusi in un autobus. Il carro attrezzi lo aggancia e se lo porta via, {A} copre la fuga."],
        scappa: ["L'autista mette il carro attrezzi di traverso contro i blindati. {A} fugge con gli ostaggi, il carro resta lì."],
        ferito: ["Il gancio strappa la porta del tribunale e gli ostaggi corrono fuori. Un cardine vola e rompe il naso a {A}."],
        male: ["Il carro attrezzi si sente da tre isolati. I soldati aspettano alle finestre, e {A} non arriva alla porta."]
      },
      trappola: {
        ok: ["Il carro attrezzi tira, il cavo fischia, la lastra si sposta di mezzo metro. Per far uscire {A} basta.",
          "L'auto affonda nel canale, con {A} dentro. L'autista si tuffa col gancio e il carro attrezzi riporta su tutto."],
        scappa: ["Il cavo tira fuori {A}, poi la strada inghiotte il carro attrezzi. L'autista si salva, e torna a casa a piedi."],
        ferito: ["L'autista strappa via la trave col gancio e il resto si muove: {A} striscia fuori con una caviglia rotta."],
        male: ["Il carro attrezzi si ferma dove finisce la strada. Il cavo è corto di dieci metri: {A} resta sotto la frana."]
      } },
    "L'Infermiera di Turno": { tag: "",
      ostaggi: {
        ok: ["I soldati in ospedale vogliono un caffè. L'infermiera ci scioglie il sonnifero, e {A} libera tutto il reparto.",
          "«Fuori, qui c'è gente che sta male», ordina l'infermiera. I soldati escono in corridoio, dove aspetta {A}. ¦ L'orario di visita è finito."],
        scappa: ["Gli ostaggi escono, ma tre malati non si possono spostare. L'infermiera saluta {A} e torna accanto ai letti."],
        ferito: ["L'infermiera spinge fuori i letti degli ostaggi. {A} tiene aperta la porta di ferro, e si rompe due dita."],
        male: ["Suona un campanello in fondo al reparto e l'infermiera corre, come ogni volta. Nessuno copre {A}, che cade."]
      },
      trappola: {
        ok: ["L'infermiera infila un tubicino tra le macerie: acqua, zucchero, aria. {A} resiste finché arrivano le ruspe.",
          "L'infermiera solleva malati da vent'anni. Si carica {A} sulle spalle e risale la galleria, senza fermarsi."],
        scappa: ["L'infermiera porta {A} fuori dal crollo, poi si guarda il fianco: c'è una scheggia. «Io mi fermo qui», dice."],
        ferito: ["L'infermiera tira {A} fuori dalle macerie e stecca la gamba rotta con due assi. Si cammina, non si corre."],
        male: ["L'infermiera parla a {A} attraverso il cemento, per tenere lontano il sonno. A un certo punto parla da sola."]
      } },
    "Il Vigile del Fuoco": { tag: "",
      ostaggi: {
        ok: ["Il vigile del fuoco mette la scala sul retro: i soldati guardano l'ingresso, {A} fa scendere gli ostaggi.",
          "Il vigile del fuoco apre l'idrante nell'atrio: il getto butta a terra i soldati e {A} arriva agli ostaggi."],
        scappa: ["Il vigile del fuoco conta gli ostaggi: ne manca uno. Rientra tra le fiamme, e {A} resta a guardare la porta."],
        ferito: ["Il vigile del fuoco sfonda la porta con l'ascia. {A} fa da scudo agli ostaggi e si prende un colpo al fianco."],
        male: ["Il vigile del fuoco sa buttare giù una porta, non fermare un fucile. Cade la porta, e subito dopo cade {A}."]
      },
      trappola: {
        ok: ["Il vigile del fuoco batte tre colpi sul cemento e ascolta. {A} risponde con altri tre: ora sa dove tagliare.",
          "Fumo fino a terra. Il vigile del fuoco dà la sua maschera a {A} e trova l'uscita a tentoni, lungo il muro."],
        scappa: ["Il vigile del fuoco tira fuori {A}, poi sente altri colpi sotto le macerie. «Vai», dice. Lui torna giù."],
        ferito: ["Il vigile del fuoco taglia la trave, una scintilla trova il gas: {A} esce con una mano bruciata."],
        male: ["A scavare in fretta crolla tutto. Il vigile del fuoco scava piano, come si deve, ma {A} non ha quel tempo."]
      } },
    "La Meccanica di Fiducia": { tag: "",
      ostaggi: {
        ok: ["La meccanica ha messo le mani sui blindati dei soldati. Non ne parte uno, e {A} porta via gli ostaggi.",
          "La meccanica infila un cacciavite nel quadro della metro: le porte si aprono, e {A} fa scendere gli ostaggi."],
        scappa: ["Il pullman degli ostaggi va solo se la meccanica tiene le mani nel motore. Partono, e {A} resta a terra."],
        ferito: ["La meccanica dà a {A} un furgone senza freni. Sfonda il cancello, gli ostaggi escono, una costola si rompe."],
        male: ["«Il motore va scaldato», avverte la meccanica. I soldati non danno il tempo, e {A} cade al volante."]
      },
      trappola: {
        ok: ["La meccanica non tocca la serratura: svita i cardini, otto bulloni, e posa la porta. {A} esce dalla cella. ¦ «Montata male», dice.",
          "Il tunnel si allaga, e le pompe sono ferme da anni. La meccanica le fa ripartire a martellate: {A} respira."],
        scappa: ["La paratoia resta alzata solo finché la meccanica gira la manovella. {A} passa. Lei continua a girare."],
        ferito: ["La meccanica alza la trave col cric dell'officina. Il cric scivola: {A} esce con un piede schiacciato."],
        male: ["Nel bunker l'aria arriva da una ventola rotta. Alla meccanica manca un pezzo, e {A} smette di respirare."]
      } },
    "Il Detective in Impermeabile": { tag: "",
      ostaggi: {
        ok: ["Il detective guarda le scarpe degli ostaggi: uno ha stivali da soldato. {A} blocca quello e libera gli altri.",
          "Dalle impronte fuori dal tribunale il detective conta i soldati: sei davanti, uno sul retro. {A} passa di lì."],
        scappa: ["Il detective segue il furgone con l'ultimo ostaggio. Lascia a {A} il taccuino, e non torna a riprenderlo."],
        ferito: ["Il detective trova la botola del caveau. {A} la regge finché passano gli ostaggi, e ci rimette un polso."],
        male: ["Il fango sulle scale parla di un'imboscata. Il detective lo capisce tardi: in cima {A} cade al primo sparo."]
      },
      trappola: {
        ok: ["Un biglietto strappato, della sabbia, un molo in disuso: il detective unisce tutto e trova la cella di {A}.",
          "Nel registro del carcere c'è una cella vuota che riceve tre pasti al giorno. Il detective la apre: c'è {A}."],
        scappa: ["Il detective porta {A} fuori dal tunnel, poi si china su un'impronta. La segue nella nebbia, e sparisce."],
        ferito: ["Il detective ha trovato la cella, non la chiave. Spallate dai due lati: cede la porta, e una costola di {A}."],
        male: ["Il detective segue la pista giusta, un indizio alla volta. Quando arriva alla cella, {A} non risponde più."]
      } },
    "Il Muratore": { tag: "",
      ostaggi: {
        ok: ["Il muratore bussa sulla parete della scuola: lì è cartongesso. Una spallata, e {A} è in mezzo agli ostaggi.",
          "Il muratore mura la porta dei rinforzi. {A} porta via gli ostaggi, mentre i soldati spingono contro i mattoni."],
        scappa: ["Escono gli ostaggi, esce {A}. Il muratore chiude il varco coi mattoni, e resta dalla parte dei soldati."],
        ferito: ["Il muratore butta giù la parete e gli ostaggi scappano. L'ultimo mattone cade tardi, sulla spalla di {A}."],
        male: ["I soldati sentono ogni martellata del muratore. Quando il varco si apre sono già in fila, e {A} non ha riparo."]
      },
      trappola: {
        ok: ["Il muratore guarda il muro della cella: troppa sabbia. Gratta la malta con un chiodo, e {A} esce dal buco. ¦ «Io così non lavoro», dice.",
          "Il muratore puntella la galleria con assi da cantiere, un metro alla volta, finché stringe la mano di {A}."],
        scappa: ["Il muratore tira fuori {A}, poi riconosce le macerie: quella casa l'aveva costruita lui. Si siede, e resta lì."],
        ferito: ["Nox versa cemento nel pozzo. Il muratore tira fuori {A} prima che indurisca, ma la calce brucia le gambe."],
        male: ["Per reggere la galleria servono dieci puntelli, il muratore ne ha nove. Viene giù tutto, e sotto c'è {A}."]
      } },
    "Il Cane Poliziotto": { tag: "",
      ostaggi: {
        ok: ["Il cane poliziotto si attacca al braccio che tiene il detonatore e non molla. {A} porta fuori gli ostaggi.",
          "Il cane poliziotto si siede davanti a una porta: esplosivo. {A} fa uscire gli ostaggi dal lato opposto."],
        scappa: ["Il cane poliziotto insegue i soldati in galleria. {A} libera gli ostaggi, poi fischia. Nessuno abbaia."],
        ferito: ["Il cane poliziotto blocca un soldato, l'altro spara. Gli ostaggi corrono fuori, {A} li segue su una gamba."],
        male: ["Quando trova qualcuno, il cane poliziotto abbaia. Trova gli ostaggi, abbaia, e i soldati sparano a {A}."]
      },
      trappola: {
        ok: ["Il cane poliziotto porta ai soccorritori un guanto di {A} e tira verso il crollo finché qualcuno lo segue.",
          "Nelle fogne ci sono cento bivi e l'acqua sale. Il cane poliziotto fiuta la strada di casa: {A} esce con lui."],
        scappa: ["Il cane poliziotto porta {A} all'aperto, poi drizza le orecchie: il fischio del suo agente. E corre da lui."],
        ferito: ["Il cane poliziotto trascina {A} per la manica giù dal palazzo che crolla. Tre rampe di scale, un polso rotto."],
        male: ["La pioggia lava via gli odori. Il cane poliziotto scava nel punto sbagliato, e più in là {A} finisce l'aria."]
      } },
    "Il Falco Addestrato": { tag: "",
      ostaggi: {
        ok: ["Il falco piomba sul comandante e gli strappa di mano il detonatore. {A} può entrare, gli ostaggi sono salvi.",
          "L'albergo ha nove piani, e il falco gira sempre intorno al quinto. Gli ostaggi sono lì: {A} sa dove salire."],
        scappa: ["Il falco si tira dietro i droni, sempre più in alto. {A} libera gli ostaggi, poi guarda su: il cielo è vuoto."],
        ferito: ["Il falco si avventa sul soldato, che spara alla cieca. Gli ostaggi fuggono, {A} ha un colpo nella coscia."],
        male: ["Il falco vede un topo da un chilometro, ma non oltre un muro. Lì dietro sono in sei, e {A} cade sulla soglia."]
      },
      trappola: {
        ok: ["Un'ombra sul carcere: il falco strappa le chiavi alla guardia e le lascia cadere nella cella di {A}.",
          "La marea sale, e lo scoglio di {A} è quasi sparito. Il falco va a strillare su un peschereccio finché vira."],
        scappa: ["Il falco guida i soccorsi fino a {A}, si posa un momento sul guanto, poi sente il vento. E non scende più."],
        ferito: ["Il falco si posa su {A}, in mezzo al crollo, e strilla ai soccorritori. Gli artigli, però, bucano una spalla."],
        male: ["Dall'alto il falco vede tutta la città. {A} è venti metri sotto terra, dove un falco non guarda, e lì resta."]
      } },
    "La Motociclista": { tag: "",
      ostaggi: {
        ok: ["La motociclista entra in banca dalla vetrata. I soldati si buttano a terra, {A} porta fuori gli ostaggi.",
          "La motociclista si fa inseguire dalle guardie fino al porto. Davanti agli ostaggi {A} trova un soldato solo."],
        scappa: ["Un ostaggio sta male e in sella c'è un posto solo. {A} fa segno di andare: la motociclista parte, e non torna."],
        ferito: ["La motociclista piomba in stazione con {A} in sella: gli ostaggi scappano, un ginocchio si rompe nella caduta."],
        male: ["La motociclista prende troppo forte l'ultima curva. {A} vola dalla sella e cade davanti ai fucili dei soldati."]
      },
      trappola: {
        ok: ["La galleria crolla un pezzo alla volta. La motociclista carica {A} in corsa ed esce un attimo prima del buio.",
          "La motociclista lega una catena tra la moto e le sbarre, poi dà gas. La finestra vola via, e {A} salta giù."],
        scappa: ["La motociclista porta {A} fuori dal tunnel, poi si guarda le mani: tremano. Lascia il casco e se ne va."],
        ferito: ["La strada è crollata e la motociclista salta il vuoto, con {A} in sella. L'atterraggio rompe una clavicola."],
        male: ["La motociclista arriva al crollo in tre minuti. Ha un casco e due mani, nessun attrezzo: {A} resta lì sotto."]
      } },
    "Il Contorsionista": { tag: "",
      ostaggi: {
        ok: ["I soldati ritirano una cassa di viveri. Dentro, piegato in quattro, c'è il contorsionista: apre lui a {A}.",
          "Il contorsionista passa tra le sbarre dello sportello e sfila le chiavi alla guardia. {A} libera gli ostaggi."],
        scappa: ["Il contorsionista apre agli ostaggi, ma il condotto gli ha spezzato una gamba. {A} lo lascia ai medici."],
        ferito: ["Il contorsionista arriva agli ostaggi da un condotto strettissimo. {A} lo segue, e si sloga un'anca."],
        male: ["Dalla grata passa solo il contorsionista. {A} resta nel vicolo cieco, coi soldati alle spalle, e non ne esce."]
      },
      trappola: {
        ok: ["La cella si apre solo da fuori. Il contorsionista esce dallo sportello del cibo, e gira la maniglia per {A}.",
          "«Prima il gomito, poi il mento.» Il contorsionista insegna a {A} a uscire dalle macerie, un osso alla volta."],
        scappa: ["Il contorsionista si sfila dalle catene, apre quelle di {A} e se ne va da un tubo largo un palmo. Non saluta."],
        ferito: ["Il contorsionista sfila {A} dalle lamiere come farebbe con sé stesso. Ma una spalla normale si rompe."],
        male: ["Il contorsionista striscia fino a {A}, sotto una trave. Sa piegarsi, non sollevarla: torna fuori solo lui."]
      } },
    "Il Ladro Gentiluomo": { tag: "",
      ostaggi: {
        ok: ["Il ladro gentiluomo urta un soldato e si scusa. Un minuto dopo {A} apre agli ostaggi con le chiavi di quello.",
          "Il caveau degli ostaggi ha sei serrature. Il ladro gentiluomo le apre a orecchio, {A} tiene a bada i soldati."],
        scappa: ["Il ladro gentiluomo libera gli ostaggi, poi vede il caveau aperto. {A} trova solo un biglietto di scuse."],
        ferito: ["Il ladro gentiluomo scarica di nascosto tre fucili. Del quarto si accorge {A}, con una pallottola nel braccio."],
        male: ["Il ladro gentiluomo non porta armi, per principio. I soldati scoprono {A} e sparano: lui può solo guardare."]
      },
      trappola: {
        ok: ["Due forcine, dodici secondi: il ladro gentiluomo apre la cella di {A}. ¦ Poi la richiude, per educazione.",
          "Il palazzo cede, le scale non ci sono più. Il ladro gentiluomo guida {A} sui cornicioni, un passo alla volta."],
        scappa: ["Il ladro gentiluomo fa uscire {A}, poi fa scattare l'allarme altrove. Prendono lui, che saluta con un inchino."],
        ferito: ["Il pavimento crolla e il ladro gentiluomo afferra {A} per un polso. Il polso si rompe, la presa no."],
        male: ["Il ladro gentiluomo apre qualsiasi serratura. Ma sopra {A} non c'è una porta: ci sono tre piani di cemento."]
      } },
    "La Tassista di Notte": { tag: "",
      ostaggi: {
        ok: ["La tassista carica un soldato a fine turno, e quello parla. Ora {A} sa in che stanza sono gli ostaggi. ¦ La corsa gliela fa pagare lo stesso.",
          "La tassista chiama i colleghi via radio. Dodici taxi arrivano sul retro, e {A} ci fa salire tutti gli ostaggi."],
        scappa: ["La tassista parte con sei ostaggi in un'auto da quattro. {A} resta sul marciapiede, e non la rivede più."],
        ferito: ["La tassista mette l'auto tra i fucili e gli ostaggi. I finestrini esplodono, e un vetro taglia il viso a {A}."],
        male: ["La tassista aspetta in strada, col motore acceso. Dal caveau sono duecento passi, e {A} cade al centesimo."]
      },
      trappola: {
        ok: ["La tassista conosce ogni buca della città. Una dà sul tunnel: ci cala il cavo da traino e tira su {A}.",
          "La tassista tira {A} fuori dalla cantina e corre in ospedale contromano. I medici fanno appena in tempo. ¦ Il tassametro era spento."],
        scappa: ["La tassista porta {A} via dal crollo, col parabrezza a pezzi. Poi spegne la luce sul tetto: fine del turno."],
        ferito: ["La tassista sfonda in retromarcia il cancello del carcere. {A} sale in corsa, e lo sportello rompe due dita."],
        male: ["La tassista conosce tutte le strade, ma alla miniera non ne arriva nessuna. {A} resta sul fondo, per sempre."]
      } },
    "Il Pugile": { tag: "",
      ostaggi: {
        ok: ["Corridoio stretto, i soldati passano uno alla volta. Il pugile li stende in fila, {A} arriva agli ostaggi.",
          "Il pugile si fa picchiare dai soldati e resta in piedi. Guardano tutti lui: {A} libera gli ostaggi dal retro."],
        scappa: ["Il pugile resta sulla porta a coprire la fuga degli ostaggi. {A} sente i colpi, poi non li sente più."],
        ferito: ["Il pugile stende la guardia, ma cadendo il fucile spara. Gli ostaggi sono tutti salvi, un piede di {A} no."],
        male: ["A un metro di distanza il pugile non ha rivali. I soldati sparano da venti, e {A} cade accanto a lui."]
      },
      trappola: {
        ok: ["Il pugile colpisce il muro della cella sempre nello stesso punto. Al centesimo pugno passa la luce, poi {A}.",
          "L'acqua arriva al mento. Il pugile colpisce il vetro blindato finché si crepa, e {A} torna a respirare."],
        scappa: ["Per liberare {A} il pugile si rompe tutte e due le mani contro la porta. Il suo ultimo incontro è questo."],
        ferito: ["Il pugile butta giù la parete, ma un pezzo cade dal lato sbagliato: {A} esce con una spalla rotta."],
        male: ["Il pugile martella la porta d'acciaio finché non sente più le mani. Non cede, e {A} smette di rispondere."]
      } },
    "La Scalatrice": { tag: "",
      ostaggi: {
        ok: ["La scalatrice sale a mani nude i dodici piani dell'albergo e cala la corda: {A} entra da dove nessuno guarda.",
          "I soldati sorvegliano le scale della torre. La scalatrice cala gli ostaggi dalla finestra, a terra c'è {A}."],
        scappa: ["La corda non regge tutti. La scalatrice si sgancia e resta sul cornicione: {A} scende con gli ostaggi."],
        ferito: ["Una raffica taglia la corda della scalatrice. Gli ostaggi sono già a terra, {A} cade e si rompe un tallone."],
        male: ["La scalatrice tende la mano dalla cima. {A} non ha le sue dita: a metà parete molla, e sotto c'è il vuoto."]
      },
      trappola: {
        ok: ["Il pozzo è liscio, quaranta metri. La scalatrice pianta un chiodo a ogni passo, e {A} risale su quelli.",
          "Le scale sono crollate, il palazzo pende. La scalatrice arriva dalla facciata, lega {A} a sé e scende piano."],
        scappa: ["La corda è una e la roccia si sbriciola. La scalatrice manda su {A}, e cerca un'altra via, giù nel buio."],
        ferito: ["{A} precipita nel crepaccio, poi la corda della scalatrice si tende. La vita è salva, una costola no."],
        male: ["La scalatrice sa salire sulla roccia, non spostarla. Sotto la frana {A} chiama per un'ora, poi più niente."]
      } },
    "Il Traslocatore": { tag: "",
      ostaggi: {
        ok: ["Il traslocatore spinge una cassaforte in corridoio: i colpi rimbalzano, e dietro {A} porta via gli ostaggi.",
          "Dal quarto piano il traslocatore cala gli ostaggi con le cinghie del pianoforte, mentre {A} sbarra la scala."],
        scappa: ["Il traslocatore tiene chiusa la porta con la schiena: {A} e gli ostaggi escono, lui non può più spostarsi. ¦ «Ho retto di peggio.»"],
        ferito: ["Il traslocatore rovescia uno scaffale sui soldati. Gli ostaggi fuggono, una mensola rompe un piede a {A}."],
        male: ["Il traslocatore porta via due ostaggi sulle spalle, piano. {A} copre quella lentezza finché può, poi cade."]
      },
      trappola: {
        ok: ["Il traslocatore guarda le macerie e decide l'ordine: prima questa, poi quella. Sotto l'ultima lastra c'è {A}.",
          "La lastra pesa tre quintali. Il traslocatore passa le cinghie, piega le ginocchia, solleva: {A} esce di lì."],
        scappa: ["Il traslocatore solleva la trave da {A} e la schiena fa un rumore secco. Si siede per terra: lui si ferma qui."],
        ferito: ["Il traslocatore tira {A} fuori dalle macerie, ma la lastra scivola dalle cinghie e rompe tre dita."],
        male: ["Il traslocatore toglie subito la lastra più pesante. Era quella che teneva su tutto il resto, sopra {A}."]
      } },
    "La Reporter di Guerra": { tag: "",
      ostaggi: {
        ok: ["La reporter chiede un'intervista al comandante. Lui parla alla telecamera, e dietro {A} svuota la scuola.",
          "La reporter ha visto dieci assedi, sa quando una guardia è sfinita. «Adesso», dice, e {A} libera gli ostaggi."],
        scappa: ["Gli ostaggi sono liberi, e la reporter ha le foto di tutto. Qualcuno deve portarle fuori: saluta {A} e va."],
        ferito: ["«A terra!» La reporter conosce quel fischio. Gli ostaggi si salvano, {A} ha una scheggia nel braccio."],
        male: ["Nel buio della metro parte il flash della reporter. Dura un attimo: i soldati vedono {A}, e non sbagliano."]
      },
      trappola: {
        ok: ["La reporter è già stata sotto le macerie. Insegna a {A} a respirare piano: l'aria basta fino ai soccorsi.",
          "La reporter riguarda le foto fatte prima del crollo: dietro le macerie c'era una porta. {A} esce di lì."],
        scappa: ["La reporter tira {A} fuori dalle macerie, poi posa la macchina fotografica. Di guerre ne ha viste abbastanza."],
        ferito: ["Una pallottola prende {A} fuori dalla cella. La reporter lega la gamba con la tracolla, e riescono a fuggire."],
        male: ["La reporter racconta in diretta il crollo su {A}. Guardano in milioni, e nessuno arriva in tempo con una pala."]
      } },
    "Il Fan Numero Uno": { tag: "r",
      ostaggi: {
        ok: ["Il fan si mostra sul tetto con una copia del costume: i soldati corrono su, e {A} libera gli ostaggi di sotto.",
          "Il fan sa a memoria ogni mossa di {A}: spegne le luci del teatro al momento esatto, e gli ostaggi escono."],
        scappa: ["«Cercate me!» grida il fan, e porta i soldati lontano dagli ostaggi. {A} non riesce a fermarlo."],
        ferito: ["Il fan corre verso gli ostaggi senza guardare. {A} fa da scudo a tutti e prende il colpo nella spalla."],
        male: ["Il fan trasmette il salvataggio in diretta. Lo guardano anche i soldati: {A} apre la porta e cade lì."]
      },
      trappola: {
        ok: ["Il fan sa tutto di {A}, anche il gruppo sanguigno. Appena fuori dalle macerie la trasfusione è già pronta.",
          "Il fan chiama a raccolta tutti gli altri: in trecento, a mani nude, spostano le macerie sopra {A}. ¦ Nessuno chiede l'autografo."],
        scappa: ["Il fan tira fuori {A} dal tunnel, e da vicino vede la paura vera. Restituisce l'autografo e torna a casa."],
        ferito: ["Il fan tira {A} fuori dalle macerie con tutta la forza che ha. È troppa: il braccio esce dalla spalla."],
        male: ["Il fan è sicuro che {A} se la cavi sempre. Guarda le macerie e non chiama nessuno, finché è troppo tardi."]
      } },
    "Il Vicino Impiccione": { tag: "",
      ostaggi: {
        ok: ["Il vicino sa tutto, anche che il bidello tiene una chiave nel vaso. {A} apre la scuola e libera gli ostaggi.",
          "Il vicino attacca discorso con la sentinella e non la molla più. Alle sue spalle {A} fa uscire gli ostaggi."],
        scappa: ["Il vicino era venuto solo per vedere. Ha visto i fucili: corre a casa, e {A} pensa agli ostaggi."],
        ferito: ["Il vicino si sporge, e un soldato spara. {A} butta a terra lui e gli ostaggi, e si rompe un gomito."],
        male: ["Il vicino racconta il piano a tutta la via: si entra dal retro. Lo sentono anche i soldati, e lì {A} cade."]
      },
      trappola: {
        ok: ["Il vicino ascolta i muri con un bicchiere da trent'anni. Lo appoggia sulle macerie, e sente {A} che chiama. ¦ Finalmente è servito.",
          "Il vicino ha visto il furgone, la targa e il portone. Dieci minuti dopo la polizia lo sfonda, e {A} è fuori."],
        scappa: ["Il vicino indica ai soccorsi dov'è {A}. Poi un soldato alza gli occhi: tapparella giù, e non si rialza più."],
        ferito: ["Il vicino vede la crepa allargarsi e urla. {A} salta fuori dalla cantina, e il muro prende una caviglia."],
        male: ["Il vicino racconta a tutti il crollo del palazzo. Dei colpi là sotto parla solo a sera: {A} non batte più."]
      } },
    "Il Nonno col Bastone": { tag: "",
      ostaggi: {
        ok: ["Il nonno è tra gli ostaggi. Allunga il bastone tra i piedi del capo: quello cade, e {A} gli toglie il fucile.",
          "Il nonno cade apposta davanti alla banca. I soldati di guardia si voltano un attimo, e {A} è già dentro."],
        scappa: ["Gli ostaggi sono salvi. Il nonno si siede sui gradini e saluta {A} col bastone: più in là non ce la fa."],
        ferito: ["Il nonno fa le scale un gradino alla volta. {A} copre lui e gli ostaggi, e prende una pallottola nel braccio."],
        male: ["Gli ostaggi corrono, il nonno col bastone no. {A} torna indietro per lui, e dalla porta esce solo il nonno."]
      },
      trappola: {
        ok: ["Il nonno infila il bastone sotto la lastra e ci si appoggia con tutto il peso: un palmo, e {A} striscia fuori.",
          "Il nonno ha scavato quelle gallerie da ragazzo. Batte il bastone sul muro, sente il vuoto, e {A} esce di lì."],
        scappa: ["Il bastone puntella la trave e {A} esce. Senza bastone il nonno non va lontano: resta con i soccorritori."],
        ferito: ["Il nonno aggancia {A} col manico del bastone e tira su dal pozzo. La presa tiene, una costola no."],
        male: ["Duecento gradini fino alla cella. Il nonno si riposa a ogni piano, e quando arriva {A} non respira più."]
      } },
    "Lo Stagista": { tag: "",
      ostaggi: {
        ok: ["Nessuno guarda in faccia uno stagista. Entra in banca coi caffè, esce con le chiavi, e {A} apre agli ostaggi.",
          "Lo stagista ha passato sei mesi in archivio. Sa dove sono le piante del municipio, e {A} trova il passaggio."],
        scappa: ["Lo stagista libera gli ostaggi. Uno è il direttore della banca, e lo assume: {A} gli stringe la mano e va."],
        ferito: ["Lo stagista preme tutti i pulsanti. La porta degli ostaggi si apre, di colpo, e rompe uno zigomo a {A}."],
        male: ["Lo stagista deve staccare l'allarme, ma nessuno gli ha spiegato quale. Suona, e {A} cade nell'atrio."]
      },
      trappola: {
        ok: ["Allo stagista hanno dato un badge il primo giorno, e se ne sono scordati. Apre tutto, anche la cella di {A}.",
          "Lo stagista è abituato ai lavori che non vuole nessuno. Toglie le macerie, un secchio dopo l'altro: ecco {A}."],
        scappa: ["Lo stagista tira {A} fuori dal tunnel, poi ripensa allo stipendio: non ne ha uno. Posa il badge e se ne va."],
        ferito: ["Lo stagista sfonda la porta della cella con un estintore, senza avvisare. {A} era lì dietro: polso rotto."],
        male: ["Nella cella entra il gas. Lo stagista gira la valvola dalla parte sbagliata, e {A} non si sveglia più."]
      } },
    "Il Gatto Dormiglione": { tag: "",
      ostaggi: {
        ok: ["Il gatto dorme sempre dove esce aria calda: sotto di lui c'è una grata, e {A} arriva agli ostaggi da lì.",
          "Un rumore vicino agli ostaggi. La guardia illumina il gatto che dorme, e se ne va. Il rumore era {A}."],
        scappa: ["Gli ostaggi sono liberi. Una bambina porta via il gatto, che le dorme in braccio, e {A} non dice niente."],
        ferito: ["Gli ostaggi sono fuori, il gatto dorme sulla linea di tiro. {A} va a prenderlo e torna con un braccio ferito."],
        male: ["Il gatto doveva distrarre la guardia. Si addormenta sul posto, e la guardia alza gli occhi e spara a {A}."]
      },
      trappola: {
        ok: ["Al buio, sotto il crollo, {A} sente delle fusa: il gatto dorme accanto a uno spiraglio, e da lì si esce.",
          "Il gatto dorme sulle macerie e non si sposta. Un pompiere lo solleva e sente battere, lì sotto: è {A}."],
        scappa: ["Una scossa sveglia il gatto, che schizza via tra le pietre. {A} esce dallo stesso buco, ma lui non c'è più."],
        ferito: ["Il gatto dorme sul petto di {A} e tiene lontano il freddo fino ai soccorsi. La gamba rotta resta rotta."],
        male: ["Il fumo riempie la cantina. Il gatto sente {A} chiamare, apre un occhio e lo richiude. Poi nessuno chiama più."]
      } },
    "Il Chihuahua": { tag: "",
      ostaggi: {
        ok: ["{A} lega una radio al collare del chihuahua. Lui passa sotto la porta, e gli ostaggi dicono dove colpire.",
          "Il chihuahua abbaia in galleria e l'eco ne fa un branco. I fucili puntano là, {A} porta via gli ostaggi. ¦ Dal buio escono due chili di cane."],
        scappa: ["Il chihuahua trema in braccio a una signora appena liberata, e non vuole scendere. {A} lo lascia a lei."],
        ferito: ["Il chihuahua morde la caviglia al soldato, e il colpo va storto. Salva gli ostaggi, non la mano di {A}."],
        male: ["Manca un metro agli ostaggi. Il chihuahua vede un fucile e abbaia, perché è coraggioso: {A} cade lì."]
      },
      trappola: {
        ok: ["Tra le macerie c'è un buco da topi. Il chihuahua ci passa con un filo al collare: i pompieri trovano {A}.",
          "La guardia si china ad accarezzare il chihuahua. Dalle sbarre esce il braccio di {A}, e prende le chiavi."],
        scappa: ["Il chihuahua porta i soccorsi da {A}. Poi passa un drone, basso, e lui schizza via sotto le auto. Non torna."],
        ferito: ["Sotto il crollo il chihuahua morde {A} ogni volta che arriva il sonno. Bilancio: un piede rotto e dieci morsi."],
        male: ["Il chihuahua scava con tutta l'anima. In un'ora fa un buco come una tazza, e {A} di ore non ne ha altre."]
      } },
    "Il Pappagallo Parlante": { tag: "",
      ostaggi: {
        ok: ["Il pappagallo ripete quello che ha sentito in banca: «Cambio turno, porta nord». {A} aspetta lì, ed entra.",
          "«Mani in alto!» grida il pappagallo dal fondo della sala. I soldati si girano, e {A} li disarma da dietro."],
        scappa: ["Al primo sparo il pappagallo vola via dalla finestra. {A} libera gli ostaggi e la lascia aperta. Non torna."],
        ferito: ["Il pappagallo urla e i soldati sparano verso la voce. Gli ostaggi fuggono, un rimbalzo prende {A} al piede."],
        male: ["Nel silenzio del museo il pappagallo ripete il piano ad alta voce. I soldati sparano prima che {A} si muova."]
      },
      trappola: {
        ok: ["Sotto il crollo la voce di {A} è un filo. Il pappagallo la ripete, fortissimo, finché arrivano i soccorsi.",
          "Il pappagallo ripete i numeri che la guardia borbotta a ogni turno. {A} li prova sulla cella: si apre."],
        scappa: ["Il pappagallo guida {A} fuori dai tunnel, a forza di gridare. All'aperto vede il cielo, e sceglie quello."],
        ferito: ["«Di qua», ripete il pappagallo nel fumo. {A} segue la voce, trova l'uscita e tre gradini: caviglia rotta."],
        male: ["Il pappagallo grida «Aiuto!» tutti i giorni. Quando lo grida {A} dal fondo del pozzo, nessuno si affaccia."]
      } },
    "L'Amico Sempre in Ritardo": { tag: "",
      ostaggi: {
        ok: ["I soldati hanno preso in ostaggio chi era in orario. L'amico arriva tardi, è ancora fuori, e apre a {A}.",
          "I soldati pensano che non venga più nessuno, e posano i fucili. Arriva l'amico: con {A} libera gli ostaggi."],
        scappa: ["{A} libera gli ostaggi e aspetta l'amico finché può. Quando lui arriva, nella piazza non c'è più nessuno."],
        ferito: ["Gli ostaggi sono in strada, l'amico col furgone no. {A} li copre finché può, e si prende un colpo al braccio."],
        male: ["L'amico deve togliere la luce al segnale. La toglie due minuti dopo: {A} è già a terra, sotto i riflettori."]
      },
      trappola: {
        ok: ["L'amico arriva dopo il secondo crollo. In orario, ci sarebbe rimasto sotto anche lui: scava, e {A} esce.",
          "I soldati aspettano nascosti chi verrà a salvare {A}. Dopo tre ore vanno via. Dopo quattro arriva l'amico. ¦ «C'era traffico», dice."],
        scappa: ["L'amico apre la cella a {A}, poi guarda l'orologio e impallidisce: lo aspettano a casa da ieri. Corre via."],
        ferito: ["La trave scende un dito ogni ora, e l'amico arriva alla quinta. {A} esce di lì con due costole rotte."],
        male: ["«Sono per strada», scrive l'amico, e cerca le scarpe. Quando arriva, nel pozzo galleggia la torcia di {A}."]
      } },
    "Il Mini Drone con Poca Batteria": { tag: "",
      ostaggi: {
        ok: ["Il mini drone ha un minuto di batteria: mostra dove sono i soldati e si spegne. {A} entra dalla porta giusta.",
          "Il mini drone si scarica e cade in fondo all'atrio. I soldati corrono a vedere, {A} apre agli ostaggi."],
        scappa: ["Il mini drone porta i soldati lontano dagli ostaggi. Dal tetto {A} vede la lucina spegnersi sopra il fiume."],
        ferito: ["Il mini drone si spegne prima dell'ultima stanza. Lì c'è un soldato: ostaggi salvi, {A} col fianco ferito."],
        male: ["Lo schermo mostra un corridoio vuoto. Il mini drone è scarico, l'immagine è ferma: {A} entra, e cade lì."]
      },
      trappola: {
        ok: ["Con l'ultima tacca il mini drone porta giù un filo. Al filo è legata una corda, e {A} risale dal pozzo.",
          "La lucina del mini drone lampeggia due minuti sopra le macerie. Una squadra la vede, scava, e trova {A}."],
        scappa: ["Il mini drone fa luce a {A} fino all'ultima curva del tunnel. Poi si spegne, e l'acqua se lo porta via."],
        ferito: ["La luce del mini drone dura dieci gradini su venti. Gli altri {A} li fa al buio, e si rompe un gomito."],
        male: ["Il mini drone trova {A} sotto il crollo e si spegne prima di dire dove. Nessuno scava nel punto giusto."]
      } },
    "La Recluta al Primo Giorno": { tag: "",
      ostaggi: {
        ok: ["La recluta segue il manuale: pagina uno, controllare il tetto. C'è una botola, e {A} scende dagli ostaggi.",
          "I soldati ridono della recluta che trema in mezzo alla piazza. Guardano lei, e {A} porta via gli ostaggi."],
        scappa: ["Gli ostaggi sono salvi. La recluta si stacca il distintivo, lo dà a {A} e prende il primo autobus per casa."],
        ferito: ["La recluta spara il suo primo colpo. Fuggono i soldati e gli ostaggi. La pallottola è nella gamba di {A}."],
        male: ["La recluta preme il grilletto, ma ha scordato la sicura. Il soldato davanti a lei no, e {A} cade."]
      },
      trappola: {
        ok: ["Alla recluta hanno insegnato un nodo solo, e se lo ricorda. La corda tiene, e {A} risale dal pozzo.",
          "Gli esperti dicono che là sotto non c'è più nessuno. La recluta non ha sentito, scava ancora, e trova {A}."],
        scappa: ["La recluta tira {A} fuori dal tunnel, e le mani non smettono di tremare. Un collega la riporta a casa."],
        ferito: ["Mai tirare chi è sotto una trave, dice il manuale. La recluta lo legge dopo: {A} è fuori, col femore rotto."],
        male: ["Per aprire la paratoia la recluta deve chiedere il permesso. Il permesso arriva. {A} non c'è più."]
      } },
    "La Guardia Giurata col Colpo di Sonno": { tag: "",
      ostaggi: {
        ok: ["La guardia giurata dormiva in archivio: i soldati non l'hanno vista. Ora è sveglia, ha le chiavi e apre a {A}.",
          "La guardia giurata sa dove si dorme lontano dalle telecamere: {A} passa di lì e arriva agli ostaggi."],
        scappa: ["Sull'autobus che porta in salvo gli ostaggi la guardia giurata chiude gli occhi. {A} la lascia dormire."],
        ferito: ["La guardia giurata si sveglia al primo sparo e mette in fuga i soldati. Quello sparo ha preso {A} al braccio."],
        male: ["La guardia giurata deve gridare se arriva qualcuno. Chiude gli occhi un attimo, e {A} cade senza un avviso."]
      },
      trappola: {
        ok: ["La guardia giurata riapre gli occhi sul monitor: {A} è nel caveau che si allaga. Lei sa il codice, e corre.",
          "La guardia giurata resta sveglia dieci minuti filati: il tempo di fare il giro delle porte e aprire a {A}. ¦ Il suo record."],
        scappa: ["La guardia giurata apre la cella a {A}, poi si siede un momento. I soldati la trovano lì, che dorme."],
        ferito: ["La guardia giurata arriva con le chiavi, in ritardo. Il soffitto già cede: {A} esce con una costola rotta."],
        male: ["Sul monitor {A} batte alla porta del caveau, senza più aria. Davanti al monitor la guardia giurata dorme."]
      } },
    "L'Amico che Ha Paura di Tutto": { tag: "",
      ostaggi: {
        ok: ["L'amico ha paura dei luoghi chiusi: della metro conosce ogni uscita. {A} porta via gli ostaggi dalla settima.",
          "Nell'atrio l'amico lancia un urlo terribile. I soldati corrono da lui, {A} porta via gli ostaggi. ¦ Aveva visto un ragno."],
        scappa: ["L'amico arriva fino alla porta della banca, che per lui è già tanto. Poi scappa, e {A} va dagli ostaggi."],
        ferito: ["L'amico si blocca in mezzo agli spari. {A} mette in salvo gli ostaggi, poi lui, e prende un colpo alla spalla."],
        male: ["L'amico deve solo tenere aperta la porta. Sente uno sparo e la lascia: {A} resta dentro, e non esce più."]
      },
      trappola: {
        ok: ["L'amico teme ogni disgrazia, e gira con corda, fischietto, torcia e bende. Nel crollo servono tutti: {A} esce.",
          "L'amico ha paura dell'acqua, del buio e dei topi. Nel tunnel c'è tutto. Entra lo stesso, e porta fuori {A}."],
        scappa: ["L'amico tira {A} fuori dal crollo tenendo gli occhi chiusi. Poi li apre, vede dov'è, e corre fino a casa."],
        ferito: ["L'amico afferra {A} sull'orlo del pozzo. Dalla paura stringe così forte che si spezzano due dita."],
        male: ["La leva è a tre passi, nel buio. L'amico è fermo sulla soglia, e dietro la grata il fuoco raggiunge {A}."]
      } },
    "Il Complottista": { tag: "",
      ostaggi: {
        ok: ["Il complottista lo dice da anni: sotto la banca c'è un tunnel. È vero, e {A} ci fa passare gli ostaggi. ¦ Adesso non lo ferma più nessuno.",
          "Il complottista ascolta radio segrete da vent'anni. Una è dei soldati: {A} sa quale porta è senza guardia."],
        scappa: ["I soldati, i droni, la bomba: il complottista aveva ragione su tutto. {A} lo vede impallidire e correre via."],
        ferito: ["Gli ostaggi corrono, il complottista fa domande ai soldati. {A} lo trascina via e prende un colpo al braccio."],
        male: ["Il complottista giura che i fucili sono finti, è tutta una messinscena. {A} fa un passo avanti. È l'ultimo."]
      },
      trappola: {
        ok: ["Il complottista gira con un rilevatore fatto in cantina. Ridevano tutti. Ora suona, e lì sotto c'è {A}.",
          "Contro i gas segreti il complottista porta sempre maschera e bombola. Nel tunnel allagato le dà a {A}."],
        scappa: ["Nel carcere di Nox il complottista trova un fascicolo col proprio nome. Apre la cella a {A}, e sparisce."],
        ferito: ["Il complottista non chiama i soccorsi: «Stanno con Nox». Scava lui, sbaglia trave e rompe una gamba a {A}."],
        male: ["Per il complottista i soccorritori sono spie. Li manda dalla parte opposta, e {A} resta sotto per sempre."]
      } },
    "Il Ragazzo delle Pizze": { tag: "",
      ostaggi: {
        ok: ["I soldati sono in banca da ore, e hanno fame. Il ragazzo delle pizze suona, loro aprono, ed entra {A}. ¦ Niente mancia.",
          "Venti pizze al primo piano, due al quinto. Il ragazzo capisce: gli ostaggi hanno due guardie, e {A} sale lì."],
        scappa: ["Il ragazzo delle pizze porta via l'ultimo ostaggio in motorino. Fuori c'è suo padre: {A} li lascia andare."],
        ferito: ["Il ragazzo delle pizze lancia il motorino nella vetrata. Gli ostaggi escono, un vetro taglia il braccio a {A}."],
        male: ["Il ragazzo delle pizze suona alla banca, ma nessuno ha ordinato. I soldati capiscono, e trovano {A} lì dietro."]
      },
      trappola: {
        ok: ["Il ragazzo delle pizze trova anche gli indirizzi che non esistono. «Cella sotto il porto»: arriva, apre a {A}.",
          "L'ambulanza tra le macerie non passa, il motorino delle pizze sì: {A} è in ospedale in ventinove minuti. ¦ Al trentesimo era gratis."],
        scappa: ["Il ragazzo delle pizze porta {A} fuori dalla galleria. Poi risponde al telefono: è sua madre, e lui va a casa."],
        ferito: ["Una corda lega {A} al motorino delle pizze. Il ragazzo dà gas: il pozzo è alle spalle, una costola è rotta."],
        male: ["Al ragazzo delle pizze la guardia apre. Prende la pizza, paga e richiude. La cella di {A} non si apre più."]
      } },
    "Il Piccione Viaggiatore": { tag: "",
      ostaggi: {
        ok: ["Nella scuola i telefoni sono muti. Il piccione vola via col biglietto di un ostaggio: {A} sa da dove entrare.",
          "Un battito d'ali sotto la volta della stazione: i fucili si alzano verso il piccione, {A} arriva agli ostaggi."],
        scappa: ["Il piccione porta a {A} un biglietto: «Siamo nel caveau». Poi fa un giro sui tetti e torna a casa sua."],
        ferito: ["«Cecchino sul tetto», scrive un ostaggio. Il piccione arriva appena in tempo: {A} si scansa, la spalla no."],
        male: ["«È una trappola», dice il biglietto. Ma il piccione sa tornare solo a casa, e {A} entra tra i fucili."]
      },
      trappola: {
        ok: ["{A} infila il piccione tra le sbarre con un biglietto alla zampa. I soccorsi arrivano con la fiamma ossidrica.",
          "Il piccione trova sempre la via di casa: nelle fogne al buio {A} segue il battito d'ali fino all'aria aperta."],
        scappa: ["Il piccione porta ai soccorsi il biglietto di {A}. Trova una finestra calda, del pane, e non riparte più."],
        ferito: ["Il piccione consegna il biglietto, ma ha volato controvento. I soccorsi trovano {A} con due dita congelate."],
        male: ["Il piccione porta il biglietto di {A} al rifugio. Sono tutti fuori a cercare: lo leggono quando è tardi."]
      } },
    "Il Cuoco della Mensa": { tag: "",
      ostaggi: {
        ok: ["Il cuoco serve ai soldati il pesce di lunedì scorso. Un'ora dopo sono tutti a terra, e {A} apre agli ostaggi. ¦ Agli ostaggi aveva detto: digiuno.",
          "Nella mensa della scuola c'è un montacarichi per i vassoi. Il cuoco cala gli ostaggi, e sotto li aspetta {A}."],
        scappa: ["Gli ostaggi sono salvi, e non mangiano da un giorno. Il cuoco accende i fornelli: {A} va avanti, lui resta."],
        ferito: ["Il cuoco rovescia un pentolone bollente sulla scala. Nessuno insegue gli ostaggi, ma {A} si brucia un piede."],
        male: ["Contro i fucili il cuoco ha solo un coperchio. Il coperchio ferma il primo colpo, e {A} cade al secondo."]
      },
      trappola: {
        ok: ["Il cuoco ha messo una lima nel pane dei prigionieri. {A} ci mette ore, ma le sbarre vengono via. ¦ Il pane era più duro della lima.",
          "La mensa crolla. Il cuoco tira {A} nella cella frigorifera: pareti d'acciaio. Cade il tetto, il frigo tiene."],
        scappa: ["Il cuoco fa uscire {A} dalla porta dei rifiuti, poi torna al banco: se manca lui, le guardie lo capiscono."],
        ferito: ["Il cuoco versa olio sulla grata e tira forte. {A} scivola fuori dal tunnel, con una spalla fuori posto."],
        male: ["Il cuoco batte sulle pentole per chiamare i soccorsi. Pensano che sia pronto il pranzo, e {A} resta lì sotto."]
      } },

    // ---------------- 🏚️ IL COVO SEGRETO ----------------
    "La Batcaverna": { tag: "",
      caccia: {
        ok: ["I droni sentono il calore di mille pipistrelli. Quello di {A}, in fondo alla grotta, si perde in mezzo.",
          "I soldati frugano la villa stanza per stanza. {A} li guarda dagli schermi, trenta metri sotto i loro stivali."],
        perde: ["Una pattuglia segue i pipistrelli fino alla grotta. {A} fugge dal fiume sotterraneo e la lascia a Nox."],
        ferito: ["Droni sopra la villa: {A} entra nella grotta dalla cascata, a luci spente, e una roccia rompe due costole."],
        male: ["Un drone segue i fari dell'auto fin dentro la grotta. Quando {A} spegne il motore, Nox è lì e non sbaglia."]
      },
      assalto: {
        ok: ["Mille pipistrelli escono mentre i soldati entrano. Si scontrano nel punto più stretto: {A} usa l'altra uscita.",
          "I soldati scendono dalla villa. {A} sale sull'auto nera, sfonda la cascata e sparisce nel bosco."],
        perde: ["Nox vuole i computer della grotta. {A} avvia l'autodistruzione e risale nel bosco: dietro, la terra sprofonda."],
        ferito: ["I soldati fanno saltare la passerella sull'abisso. {A} si lancia lo stesso e arriva di là, con un polso rotto."],
        male: ["Il raggio di Nox spezza la volta. Le rocce chiudono ogni uscita e la grotta diventa la tomba di {A}."]
      } },
    "La Torre degli Avengers": { tag: "r",
      caccia: {
        ok: ["Nox punta i fari sulla torre. {A} oscura tutti i vetri: da fuori sono novanta piani di uffici vuoti.",
          "Un drone si posa sul tetto. I robot della torre lo catturano, e {A} lo rimanda a Nox con una mappa falsa."],
        perde: ["La torre si vede da tutta la città, e Nox la vuole per sé. {A} scende nelle fogne mentre lui sale in cima."],
        ferito: ["I droni girano attorno alla torre. {A} stacca l'energia a mano: buio completo, e un braccio ustionato."],
        male: ["Tutta la città è al buio, la torre ha una finestra accesa. Nox mira lì, e {A} cade dietro quel vetro."]
      },
      assalto: {
        ok: ["I soldati salgono in ascensore. {A} lo blocca al sessantesimo piano e scende in strada dalle scale.",
          "I soldati sfondano l'ingresso. {A} è già sulla pista del novantesimo piano, e il jet si stacca dalla torre."],
        perde: ["Il raggio spezza i piloni. La gente è fuori, {A} decolla col jet, e dietro la torre si piega e cade."],
        ferito: ["{A} si lancia dalla torre con un'armatura mai provata. Regge fino al tetto accanto, la spalla invece no."],
        male: ["Nox sale dalle scale, i droni aspettano sul tetto. A novanta piani da terra, per {A} è finita."]
      } },
    "Il Palazzo Reale di Wakanda": { tag: "",
      caccia: {
        ok: ["Nei visori dei droni c'è solo una montagna coperta di alberi. Dietro quell'immagine finta c'è {A}.",
          "I droni toccano la cupola invisibile e cadono uno dopo l'altro. {A} ne smonta uno e scopre tutte le rotte."],
        perde: ["Un drone buca l'ologramma e fotografa il palazzo. {A} se ne va per sempre, o Nox colpirà tutto il regno."],
        ferito: ["{A} attraversa lo scudo un istante prima dei droni. Un colpo passa lo stesso e brucia una spalla."],
        male: ["Lo scudo si apre per far entrare {A}. Basta quel secondo: il raggio nero passa dallo stesso varco e colpisce."]
      },
      assalto: {
        ok: ["Lo scudo si apre quanto una porta. I soldati entrano, vedono cento lance e chiedono a {A} di riaprirlo.",
          "Nox scarica il raggio sulla cupola per un'ora. Il vibranio assorbe tutto, {A} glielo restituisce in un colpo."],
        perde: ["La cupola cede. {A} fa uscire la gente dalle miniere, poi le fa crollare: il palazzo sprofonda col vibranio."],
        ferito: ["Sulla scalinata del trono {A} ferma i soldati con una lancia di vibranio. Vince, con due costole rotte."],
        male: ["Lo scudo ferma chi arriva da fuori. Nox sbuca da sotto, dalle miniere, e {A} cade ai piedi del trono."]
      } },
    "La Fortezza di Ghiaccio di Superman": { tag: "",
      caccia: {
        ok: ["I droni di Nox arrivano fino al Polo. Il gelo ferma i motori uno a uno, e {A} li vede cadere nella neve.",
          "I cristalli mostrano a {A} ogni pattuglia della città. La fortezza, sulle mappe di Nox, non esiste."],
        perde: ["Un drone segue {A} fino al Polo. Per non finire a Nox i cristalli si spengono, e la fortezza si scioglie."],
        ferito: ["{A} corre verso la fortezza e il ghiaccio si spacca. I droni passano senza vedere, ma una gamba è rotta."],
        male: ["La chiave della fortezza pesa mezza tonnellata. {A} non la smuove, e il raggio di Nox arriva prima."]
      },
      assalto: {
        ok: ["{A} pianta un cristallo nel pavimento. Un muro di ghiaccio alto venti metri si alza davanti ai soldati.",
          "Le pareti di cristallo riflettono {A} cento volte. I soldati sparano a cento immagini e finiscono i colpi."],
        perde: ["Il raggio nero spegne il cristallo centrale. {A} esce mentre le torri si sciolgono: resta solo mare."],
        ferito: ["Una colonna di cristallo esplode sotto il raggio. {A} esce dal retro con una scheggia nel fianco."],
        male: ["Attorno alla fortezza ci sono mille chilometri di neve. {A} fugge a piedi dai soldati, e il Polo fa il resto."]
      } },
    "Bunker Sotterraneo": { tag: "",
      caccia: {
        ok: ["Quattro metri di cemento: per i droni, sopra la testa di {A}, c'è soltanto un campo d'erba.",
          "I soldati camminano sulla botola coperta di terra. {A} spegne il generatore finché i passi si allontanano."],
        perde: ["Fuori gela, ma sopra il bunker l'erba è asciutta. Un drone lo nota: {A} scappa, e là sotto si piazza Nox."],
        ferito: ["Coi droni in arrivo {A} chiude la botola di corsa: due quintali d'acciaio cadono su una mano."],
        male: ["{A} chiama aiuto con la radio del bunker. Nox ascolta, trova la botola e scende. A risalire è soltanto lui."]
      },
      assalto: {
        ok: ["La porta blindata regge tre cariche. {A} intanto striscia nel tunnel di riserva ed esce in mezzo al grano.",
          "I soldati si accampano sulla botola e aspettano la fame. {A} ha scorte per nove anni, loro due panini."],
        perde: ["{A} allaga il bunker per fermare i soldati ed esce a nuoto dal pozzo. Là sotto adesso c'è solo acqua."],
        ferito: ["La carica stacca la porta dai cardini e il ferro rompe un braccio a {A}. Il tunnel, però, è ancora libero."],
        male: ["I soldati non provano a entrare: tappano la presa d'aria. {A} respira sempre più piano, poi più niente."]
      } },
    "Base sotto il Mare": { tag: "",
      caccia: {
        ok: ["Attorno alla base gira un banco di tonni. Il sonar di Nox vede soltanto pesci, e {A} spegne le luci.",
          "I droni di Nox si fermano a pelo d'acqua. La base di {A} è nel buio, dove non arriva neanche il sole."],
        perde: ["Un cavo della corrente parte dal porto. Nox lo segue fino alla base: {A} fugge in capsula, il resto è suo."],
        ferito: ["Il sonar è vicino e una ventola fa rumore. {A} la ferma a mano: silenzio perfetto, due dita rotte."],
        male: ["Dalla base sale una fila di bolle. Una nave di Nox la segue, sgancia le bombe, e {A} resta sul fondo."]
      },
      assalto: {
        ok: ["{A} lascia allagare il primo corridoio. I soldati tornano a nuoto da dove sono venuti, la porta interna regge.",
          "I soldati entrano nella camera stagna. {A} blocca la porta davanti e quella dietro, poi risale con calma."],
        perde: ["Il vetro cede sotto il raggio. Dalla capsula {A} vede il mare riprendersi la base, una stanza alla volta."],
        ferito: ["Un arpione dei soldati prende {A} alla gamba, sul portello. La capsula parte lo stesso verso la superficie."],
        male: ["I soldati se ne vanno con l'unica capsula. {A} resta sotto trecento metri d'acqua, con l'aria che finisce."]
      } },
    "Sottomarino": { tag: "",
      caccia: {
        ok: ["{A} spegne i motori e si posa sul fondo del porto. Il sonar di Nox sente un relitto in mezzo ai relitti.",
          "I droni setacciano la città casa per casa. {A} li guarda dal periscopio, col mare sopra la testa."],
        perde: ["Una mina di Nox apre uno squarcio nello scafo. {A} risale a nuoto, il sottomarino continua a scendere."],
        ferito: ["{A} risale troppo in fretta per sfuggire al sonar: un timpano rotto, ma le navi cercano da un'altra parte."],
        male: ["Una chiave inglese cade sul ferro. Nel silenzio il sonar la sente, e per {A} non c'è più risalita."]
      },
      assalto: {
        ok: ["I soldati salgono sullo scafo con la fiamma ossidrica. {A} s'immerge e li lascia a nuotare.",
          "Due navi di Nox chiudono l'uscita del porto. {A} ci passa sotto, con un palmo d'acqua sopra la torretta."],
        perde: ["{A} lancia il sottomarino vuoto contro lo sbarramento di Nox e nuota a riva. La gente può scappare via mare."],
        ferito: ["Una bomba di profondità scuote lo scafo. {A} chiude la falla in tempo, con una spalla rotta contro i tubi."],
        male: ["Il raggio nero ferma i motori. Il fondo è mille metri più giù, e il metallo comincia a piegarsi attorno a {A}."]
      } },
    "Stazione della Metro Abbandonata": { tag: "",
      caccia: {
        ok: ["La stazione non è sulle mappe da quarant'anni. I soldati passano in treno a un metro da {A} e vedono buio.",
          "Sottoterra i droni perdono il segnale. {A} li sente sbattere contro le piastrelle, uno dopo l'altro."],
        perde: ["Cadono le bombe e {A} apre i cancelli alla gente. Si salvano in duecento, e la stazione non è più un segreto."],
        ferito: ["Passa il treno dei soldati e {A} si schiaccia contro il muro. Un gancio sporge dal vagone e rompe una spalla."],
        male: ["I soldati seguono i binari coi cani. La galleria finisce contro un muro, e lì finisce la fuga di {A}."]
      },
      assalto: {
        ok: ["I soldati avanzano sui binari. {A} ridà corrente alla linea, e nessuno di loro osa più muovere un piede.",
          "Nel deposito c'è un vecchio carrello a leva. {A} pompa con tutta la forza, e i soldati restano nel buio."],
        perde: ["Nox devia il fiume nelle gallerie. {A} sale da un pozzo dell'aria, la stazione resta sott'acqua."],
        ferito: ["La vecchia scala mobile cede sotto {A}, coi soldati dietro. La strada è lì, ma il ginocchio è rotto."],
        male: ["Nox fa colare cemento su tutte le uscite e se ne va. Sotto la città {A} bussa ancora. Nessuno sente."]
      } },
    "Rifugio nel Ghiacciaio": { tag: "",
      caccia: {
        ok: ["La bufera cancella le orme in cinque minuti. I soldati passano sopra il rifugio di {A} e vedono solo neve.",
          "Dieci metri di ghiaccio sopra {A}: i droni cercano calore e trovano il punto più freddo della montagna."],
        perde: ["Il calore della stufa ha consumato il ghiaccio: il tetto cede, i droni vedono tutto e {A} fugge con gli sci."],
        ferito: ["Coi droni sopra la testa {A} non può accendere il fuoco. Quando se ne vanno, due dita sono congelate."],
        male: ["Tutto è bianco, tranne il fumo della stufa. I soldati chiudono il passo e {A} non scende più a valle."]
      },
      assalto: {
        ok: ["Troppi spari sotto la parete: la valanga taglia la strada ai soldati, e il rifugio di {A} è dall'altra parte.",
          "{A} attira i soldati nelle gallerie di ghiaccio, tutte uguali. Esce a valle mentre loro cercano la strada."],
        perde: ["{A} fa saltare l'ingresso davanti ai soldati. Il ghiacciaio si muove e stritola il rifugio, stanza per stanza."],
        ferito: ["{A} aggira i soldati calandosi in un crepaccio. La corda tiene, ma sul ghiaccio un ginocchio si rompe."],
        male: ["Il raggio nero apre un crepaccio sotto il rifugio. {A} corre verso l'uscita, ma il pavimento non c'è più."]
      } },
    "Laboratorio nel Vulcano": { tag: "",
      caccia: {
        ok: ["Attorno al laboratorio la roccia è rovente. I sensori dei droni vedono solo fuoco, e {A} è là in mezzo.",
          "I droni scendono nel cratere e i gas li spengono. {A} ne ripara uno e ascolta gli ordini di Nox."],
        perde: ["I soldati trovano la porta nella lava secca. {A} scappa lungo il versante, e nel laboratorio entra Nox."],
        ferito: ["Soldati sul bordo del cratere. {A} resta sulla scala di ferro finché vanno via, coi palmi che bruciano."],
        male: ["{A} esce a prendere aria sull'orlo del cratere. Contro il rosso della lava è un bersaglio, e Nox spara."]
      },
      assalto: {
        ok: ["{A} apre la chiusa e un fiume di lava taglia l'ingresso. I soldati buttano i fucili e scendono di corsa.",
          "Il vulcano trema da sempre. {A} fa suonare la sirena dell'eruzione, e i soldati corrono a valle da soli."],
        perde: ["{A} risveglia il vulcano. Davanti alla lava i blindati di Nox tornano indietro, e il laboratorio è sepolto."],
        ferito: ["{A} fugge nel condotto del vapore, dove i soldati non entrano. Il getto arriva presto: schiena ustionata."],
        male: ["Nox spacca il raffreddamento. Il caldo sale, le porte di ferro si bloccano, e {A} è ancora dentro."]
      } },
    "Grotta dietro la Cascata": { tag: "",
      caccia: {
        ok: ["L'acqua gelata copre il calore, il rumore copre i passi. I soldati riempiono le borracce a due metri da {A}.",
          "I cani seguono l'odore di {A} fino al torrente, poi lo perdono. Nessuno pensa a guardare dietro la cascata."],
        perde: ["Nox chiude la diga a monte e la cascata si ferma. {A} fugge tra i sassi: la grotta è lì, aperta a tutti."],
        ferito: ["Coi droni vicini {A} attraversa la cascata di corsa. Un tronco viene giù con l'acqua e rompe una costola."],
        male: ["Il rumore della cascata copre tutto, anche i passi di Nox. {A} si volta quando il raggio è già partito."]
      },
      assalto: {
        ok: ["Si entra solo attraverso l'acqua, alla cieca e uno per volta. {A} aspetta dentro e li ributta nel torrente.",
          "I soldati entrano dalla cascata. {A} si infila nel cunicolo scavato dall'acqua ed esce in cima, sopra di loro."],
        perde: ["I soldati minano la roccia. {A} salta un attimo prima, poi la cascata scorre su un muro di massi."],
        ferito: ["{A} si butta con la cascata, tra i proiettili. L'acqua è bassa e rompe una gamba, poi la corrente fa il resto."],
        male: ["Nella grotta piovono fumogeni. Dietro c'è soltanto roccia, davanti i fucili: {A} non rivede la luce."]
      } },
    "Treno Blindato": { tag: "r",
      caccia: {
        ok: ["Nox cerca un covo e fa frugare ogni palazzo. Quello di {A} passa sui binari a centoventi all'ora.",
          "{A} aggancia il treno in coda a un merci. I soldati vedono passare carbone e lasciano su la sbarra. ¦ Nessuno ha contato i vagoni."],
        perde: ["Nox fa sparire cento metri di binari. {A} salta un attimo prima, e il treno finisce nel fiume."],
        ferito: ["{A} guida a fari spenti e i droni perdono il treno. In galleria c'è un vagone fermo: due costole rotte."],
        male: ["Un treno va solo dove vanno i binari. Nox sceglie una curva, aspetta, e il suo raggio ferma {A} per sempre."]
      },
      assalto: {
        ok: ["I soldati saltano sull'ultimo vagone. {A} lo sgancia, e loro restano fermi in aperta campagna.",
          "Le camionette affiancano il treno e sparano. Poi la strada finisce, i binari no, e {A} le vede sparire."],
        perde: ["{A} lancia il treno vuoto contro i blindati di Nox. La stazione piena di gente è salva, il treno è un rottame."],
        ferito: ["Un colpo passa dalla feritoia e prende un braccio di {A}. Il treno non rallenta, i soldati restano indietro."],
        male: ["I soldati rompono i freni e saltano giù. Il binario finisce contro la montagna, e {A} è ancora a bordo."]
      } },
    "Base sulla Luna": { tag: "",
      caccia: {
        ok: ["I droni di Nox frugano ogni strada e ogni tetto. {A} guarda le loro luci da 400.000 chilometri.",
          "Nox punta i radar al cielo. {A} spegne la radio: la base è sulla faccia della Luna che nessuno vede."],
        perde: ["Un satellite di Nox trova la base. {A} scappa con la capsula di rientro, che basta per un viaggio solo."],
        ferito: ["Un missile segue il razzo. {A} accelera oltre il limite e arriva sulla Luna con due costole rotte."],
        male: ["I droni vedono la scia del razzo e Nox spara prima che esca dalle nuvole. {A} sulla Luna non ci arriva."]
      },
      assalto: {
        ok: ["Sulla Luna ogni sparo spinge indietro chi spara. {A} aspetta che i soldati siano lontani e sigilla la base.",
          "I soldati circondano la base. {A} fa il giro del cratere, sale sulla loro navetta e torna sulla Terra. ¦ A loro lascia la Luna."],
        perde: ["Nox buca la cupola e l'aria esce fischiando. {A} raggiunge la navetta, la base resta vuota e gelata."],
        ferito: ["Un proiettile buca la tuta. {A} tappa il foro con la mano fino al portello: respira, ma la mano è congelata."],
        male: ["Nox non sfonda la porta: colpisce i serbatoi d'ossigeno. {A} ha davanti la Terra e dieci minuti d'aria."]
      } },
    "Stazione Spaziale": { tag: "",
      caccia: {
        ok: ["I droni di Nox volano a cento metri. {A} li guarda dallo spazio, uno per uno, e sa sempre dove cercano.",
          "La stazione è un puntino che attraversa il cielo. Un soldato esprime un desiderio, e {A} è già sull'oceano."],
        perde: ["Un missile di Nox sale verso la stazione. {A} rientra in capsula, e dal mare vede una stella che si spegne."],
        ferito: ["Nox segue il segnale radio. {A} esce nello spazio e strappa l'antenna: il segnale muore, una spalla si sloga."],
        male: ["{A} manda un messaggio alla città. Nox segue il segnale, e dalla stazione non risponde più nessuno."]
      },
      assalto: {
        ok: ["La navetta dei soldati si aggancia al portello. {A} fa girare la stazione su sé stessa, e l'aggancio salta.",
          "I soldati non hanno mai combattuto senza peso. {A} passa dal soffitto e li disarma mentre girano a vuoto."],
        perde: ["{A} manda la stazione contro il razzo di Nox e scende in capsula. In cielo resta una scia di rottami."],
        ferito: ["La capsula si stacca sotto gli spari e rientra troppo in fretta. {A} tocca terra con una clavicola rotta."],
        male: ["Il raggio di Nox spinge la stazione fuori dall'orbita. Cade come una stella, e dentro c'è ancora {A}."]
      } },
    "Caveau della Banca Centrale": { tag: "",
      caccia: {
        ok: ["Un metro d'acciaio attorno a {A}: i sensori dei droni vedono una banca chiusa, fredda, senza nessuno.",
          "I soldati provano la porta del caveau: serratura a tempo, si apre lunedì. Se ne vanno, e {A} è lì dentro."],
        perde: ["I soldati vengono a prendersi l'oro. {A} esce dai condotti un minuto prima, il caveau adesso è di Nox."],
        ferito: ["La porta del caveau si chiude in faccia ai droni e sul polso di {A}. Venti tonnellate non si fermano in tempo."],
        male: ["I soldati se ne vanno, ma il caveau si riapre solo fra tre giorni. {A} ha aria per due."]
      },
      assalto: {
        ok: ["I soldati consumano tre trapani sulla porta. {A} esce dal pavimento, nel tunnel che anni fa scavarono i ladri.",
          "Appena i soldati forzano la porta scendono le grate. {A} esce dal condotto, loro restano chiusi in banca."],
        perde: ["Il raggio nero scioglie la porta come cera. {A} scappa dalle fogne, il caveau ormai è un buco nel muro."],
        ferito: ["La carica apre la porta e riempie l'aria di schegge. {A} esce in mezzo al fumo, con una nel fianco."],
        male: ["Una stanza, una porta sola. Quando Nox la apre, {A} ha dietro un muro d'oro e nessun posto dove andare."]
      } },
    "Miniera Abbandonata": { tag: "",
      caccia: {
        ok: ["Trenta chilometri di gallerie e una mappa sola, quella di {A}. I soldati tornano indietro al secondo bivio.",
          "I soldati inseguono una luce in fondo alla miniera. È una lampada su un carrello: {A} è dall'altra parte."],
        perde: ["I soldati riempiono i pozzi di gas. {A} esce dal condotto dell'aria, ma là sotto non si respira più."],
        ferito: ["Arrivano i soldati e {A} spegne la lampada. Al buio un passo sbagliato: tre metri di pozzo, un polso rotto."],
        male: ["Una voce chiede aiuto nella miniera e {A} risponde. È una radio di Nox: i soldati sparano verso la voce."]
      },
      assalto: {
        ok: ["{A} butta giù l'ultimo puntello di legno. Una frana ferma i soldati, e dall'altro lato c'è l'uscita.",
          "{A} spegne la lampada e segue l'aria fredda sul viso fino all'uscita. I soldati, al buio, girano in tondo."],
        perde: ["Nelle gallerie c'è gas, e i soldati sparano lo stesso. {A} è già fuori quando la collina sprofonda."],
        ferito: ["Una trave cade su un piede di {A} e lo rompe. Dietro, però, si è aperto un passaggio verso l'esterno."],
        male: ["Nox non entra nella miniera: fa saltare l'ingresso. {A} sente cadere l'ultimo sasso, poi la lampada muore."]
      } },
    "Stanza Segreta nella Diga": { tag: "",
      caccia: {
        ok: ["Dietro il muro di {A} c'è un lago intero, freddo e nero. I droni sorvolano la diga e non sentono nessuno.",
          "Sulla pianta della diga quella stanza non c'è. I soldati contano le porte, i conti tornano, e {A} respira."],
        perde: ["Le turbine si fermano, e nel silenzio si sente una radio dentro il muro. {A} scappa, Nox trova la stanza."],
        ferito: ["Soldati nelle gallerie: {A} si appende fuori, alla parete della diga. Le mani tengono, una spalla si sloga."],
        male: ["Nox fa allagare le gallerie per stanare chiunque. L'acqua blocca la porta da fuori: {A} non esce più da lì."]
      },
      assalto: {
        ok: ["{A} apre una paratoia: un muro d'acqua corre nella galleria e porta i soldati giù a valle, senza fucili.",
          "Mentre i soldati abbattono il muro, {A} scende i mille gradini dei tecnici ed esce ai piedi della diga."],
        perde: ["Il raggio apre una crepa nella diga. {A} riempie di cemento la stanza segreta: il paese a valle è salvo."],
        ferito: ["{A} apre la paratoia a mano, sotto gli spari. L'acqua porta via i soldati, ma un proiettile prende un braccio."],
        male: ["Nox colpisce la diga, non la porta. {A} sente il muro tremare, poi tutto il lago entra nella stanza."]
      } },
    "Fabbrica Abbandonata": { tag: "r",
      caccia: {
        ok: ["{A} riaccende i vecchi forni. Sugli schermi dei droni ci sono cento macchie di calore, e una sola respira.",
          "I soldati cercano tra le macchine ferme. Nessuno guarda nella ciminiera, dove {A} sta in piedi su un piolo."],
        perde: ["Esce fumo da una ciminiera spenta da vent'anni, e Nox capisce. {A} scappa dai tetti, la fabbrica è perduta."],
        ferito: ["{A} sta sotto il nastro trasportatore. Un soldato prova la leva, e i rulli schiacciano una mano. Silenzio."],
        male: ["I vetri della fabbrica sono rotti da anni. Un drone entra, illumina {A}, e il raggio nero segue la luce."]
      },
      assalto: {
        ok: ["{A} accende il magnete della gru. I fucili volano via dalle mani dei soldati e restano attaccati lassù.",
          "{A} riaccende tutte le macchine insieme. Nel frastuono i soldati non sentono gli ordini, e il retro è libero."],
        perde: ["{A} abbatte la ciminiera sui blindati di Nox e corre via. Sotto i mattoni, però, resta tutta la fabbrica."],
        ferito: ["{A} si cala dalla gru lungo la catena, lontano dai soldati. Venti metri di ferro, e le mani sono scorticate."],
        male: ["L'uscita sul retro ha una catena nuova. {A} la scuote, tira, si volta: i soldati sono lì, e sparano."]
      } },
    "Torre dell'Orologio": { tag: "r",
      caccia: {
        ok: ["Un drone illumina il quadrante. {A} si ferma dietro la lancetta più grande, e l'ombra è quella di un orologio.",
          "{A} sta dietro gli ingranaggi. Un soldato ci infila il fucile per frugare, le ruote lo spezzano, e rinuncia."],
        perde: ["La torre è buia da anni. Una luce dietro il quadrante basta a Nox: {A} scappa sui tetti e non ci torna più."],
        ferito: ["{A} si nasconde in mezzo agli ingranaggi. I soldati guardano e scendono, ma una ruota ha schiacciato una mano."],
        male: ["La luce del quadrante disegna sulla piazza l'ombra di {A}, alta dieci metri. Nox alza la mano e spara."]
      },
      assalto: {
        ok: ["Trecento gradini, poi una scala a pioli. {A} l'ha tirata su: i soldati restano sotto, a guardare una botola.",
          "Il contrappeso dell'orologio pende sulle scale. {A} taglia la fune, e i soldati si buttano giù per i gradini."],
        perde: ["La campana grande si stacca e sfonda ogni piano. {A} salta sul tetto accanto, la torre viene giù."],
        ferito: ["{A} scende dalla torre lungo la corda della campana, sotto il fuoco. Arriva in piazza con le mani bruciate."],
        male: ["La scala è una sola, e i soldati la stanno salendo. {A} arretra fino al quadrante: il vetro cede sul vuoto."]
      } },
    "Faro sulla Scogliera": { tag: "r",
      caccia: {
        ok: ["{A} accende il faro in faccia ai droni. Per un secondo volano alla cieca, e la scogliera è vicina.",
          "La strada del faro è sotto le onde. I soldati guardano da lontano e scrivono «controllato»: {A} è lì dentro."],
        perde: ["Una nave piena di gente va sugli scogli. {A} accende il faro, la salva e scappa: la luce l'ha vista anche Nox."],
        ferito: ["Coi droni vicini la lampada si accende da sola. {A} la svita a mani nude: torna il buio, i palmi bruciano."],
        male: ["Un faro è fatto apposta per essere visto da tutti. Nox sale i gradini senza fretta, e {A} non scende più."]
      },
      assalto: {
        ok: ["La scala a chiocciola è stretta: i soldati salgono uno per volta, e {A} li rimanda giù uno per volta.",
          "{A} si tuffa sull'onda più alta. Poi l'acqua si ritira, restano gli scogli, e nessun soldato osa saltare."],
        perde: ["Il raggio taglia il faro alla base. {A} salta in mare, e la torre cade nell'acqua un attimo dopo."],
        ferito: ["{A} scende dal faro con una corda, lontano dai soldati. Un colpo di vento, e una spalla si rompe sul muro."],
        male: ["Il faro ha una porta sola, e la tengono i soldati. {A} si butta dall'alto, e il mare in tempesta non perdona."]
      } },
    "Osservatorio Astronomico": { tag: "",
      caccia: {
        ok: ["Col telescopio {A} vede i droni alzarsi dal porto. Quando arrivano, la cupola è chiusa, spenta, fredda.",
          "I soldati cercano in ogni stanza e nessuno alza gli occhi: {A} sta dentro il tubo del telescopio."],
        perde: ["Un drone vede la cupola aprirsi. {A} scappa nel bosco, e il raggio di Nox taglia l'osservatorio in due."],
        ferito: ["La cupola si chiude solo a mano. {A} gira la ruota mentre i droni salgono: chiusa in tempo, spalla slogata."],
        male: ["In cima alla collina non c'è un albero. I droni vedono uscire {A} e Nox ha tutto il tempo di mirare."]
      },
      assalto: {
        ok: ["I soldati avanzano coi fari accesi. {A} gira lo specchio del telescopio: la luce li acceca, la porta è libera.",
          "I soldati tengono la porta. {A} fa ruotare la cupola finché l'apertura guarda il bosco, e salta da lì."],
        perde: ["{A} sgancia il telescopio: dieci tonnellate sbarrano l'ingresso ai soldati, e tirano giù tutta la cupola."],
        ferito: ["Lo specchio grande va in pezzi sotto gli spari. {A} raggiunge il bosco con un taglio profondo al braccio."],
        male: ["Una sola strada scende dalla collina, ed è piena di soldati. Le stelle sono l'ultima cosa che {A} vede."]
      } },
    "Stanza dietro la Libreria": { tag: "",
      caccia: {
        ok: ["Un soldato prende un libro a caso. Quello che apre la porta di {A} è il successivo, e lui non lo tocca.",
          "I soldati misurano la casa, e manca un metro. «Muri vecchi», dice il capo. {A} riprende a respirare."],
        perde: ["Un soldato nota i graffi sul pavimento, davanti alla libreria. Quando la spostano, {A} è già sui tetti."],
        ferito: ["La libreria sta per sbattere, coi soldati in salotto. {A} la frena col corpo: zero rumore, una costola rotta."],
        male: ["Tutti i libri hanno la polvere, tranne uno. Nox lo tira, la parete si apre, e per {A} non c'è scampo."]
      },
      assalto: {
        ok: ["{A} rovescia la libreria sulla porta. I soldati devono scavalcare tremila libri, e la finestra è aperta.",
          "I soldati sparano alla libreria. L'enciclopedia ferma tutti i colpi, e {A} esce dalla botola. ¦ Finalmente è servita a qualcuno."],
        perde: ["Nox dà fuoco alla casa. {A} esce dal cortile con una mappa sotto il braccio, e dietro bruciano tremila libri."],
        ferito: ["Una carica fa cadere uno scaffale su {A}: costola rotta. Ma i soldati vedono solo libri, e vanno via."],
        male: ["I soldati inchiodano la libreria al muro e vanno via. Nella stanza non ci sono finestre, e {A} è dentro."]
      } },
    "Hangar dell'Aeroporto": { tag: "r",
      caccia: {
        ok: ["Nell'hangar ci sono sei aerei coi motori ancora caldi: per i sensori dei droni {A} non si distingue.",
          "In fondo all'hangar ci sono i bagagli smarriti. {A} si nasconde lì: nessuno ci ha mai ritrovato niente."],
        perde: ["Nox si prende l'aeroporto per i suoi droni. {A} striscia sotto la recinzione mentre loro riempiono l'hangar."],
        ferito: ["I droni cercano calore. {A} si stringe a un motore appena spento: non trovano nessuno, ma la schiena brucia."],
        male: ["L'hangar è vuoto e di lamiera, ogni passo rimbomba. I soldati sparano verso il rumore, e {A} non si rialza."]
      },
      assalto: {
        ok: ["{A} accende i motori di un vecchio jet fermo nell'hangar: il getto d'aria ribalta le camionette di Nox.",
          "Il portone cade sotto i colpi. {A} è già ai comandi del bimotore e decolla sopra le teste dei soldati."],
        perde: ["Un colpo prende le cisterne del carburante. {A} corre sulla pista, e dietro l'hangar diventa una torcia."],
        ferito: ["{A} decolla con un'ala bucata e scende in un campo, lontano dai soldati. L'atterraggio costa due costole."],
        male: ["L'aereo corre verso il portone, l'unica uscita. Nox ci si mette davanti e alza la mano: {A} non decolla."]
      } },
    "Castello in Rovina": { tag: "",
      caccia: {
        ok: ["I soldati frugano le torri. {A} sta dentro il pozzo, su una pietra sporgente, e vede le torce passare in alto.",
          "Il vento urla tra le mura. I soldati fanno il giro in fretta, e nelle segrete, da {A}, non scende nessuno."],
        perde: ["Un drone trova una coperta e un fuoco ancora caldo. {A} vede da lontano i soldati prendersi il castello."],
        ferito: ["Un drone passa sulle mura e {A} si butta sotto un arco. Dall'arco si stacca una pietra: clavicola rotta."],
        male: ["Al castello manca il tetto da trecento anni. I droni guardano dentro dall'alto, e Nox colpisce {A} in cortile."]
      },
      assalto: {
        ok: ["Il passaggio segreto del castello esiste davvero. {A} sbuca nel bosco mentre i soldati assediano la torre.",
          "I soldati salgono in fila per il sentiero. {A} fa rotolare i massi delle mura, e la fila torna a valle."],
        perde: ["Quelle mura hanno retto a sei assedi. Al raggio di Nox no: {A} esce dal fossato mentre cade l'ultima torre."],
        ferito: ["{A} salta dalle mura per sfuggire ai soldati. Il fossato è asciutto da secoli, e una gamba si spezza."],
        male: ["Il portone è marcio, il fossato è vuoto. I soldati entrano da tre lati, e il castello cade insieme a {A}."]
      } },
    "Ex Caserma dei Pompieri": { tag: "r",
      caccia: {
        ok: ["I soldati salgono le scale. {A} scende dal palo, esce dal cortile e li lascia a cercare di sopra.",
          "{A} si chiude nella cisterna vuota dell'autobotte. Il drone vede solo un vecchio camion, freddo da anni."],
        perde: ["Il quartiere brucia. {A} esce con la vecchia autobotte e lo salva, ma adesso Nox conosce la caserma."],
        ferito: ["Soldati al piano di sopra: {A} scivola giù dal palo al buio. Nessuno sente, ma il ginocchio batte e cede."],
        male: ["Torna la corrente e la vecchia sirena si mette a urlare. {A} corre al portone: dall'altra parte c'è già Nox."]
      },
      assalto: {
        ok: ["L'idrante del cortile funziona ancora. {A} lo apre: l'acqua inchioda i soldati al muro e strappa via i fucili.",
          "I soldati sbarrano la strada con due auto. {A} esce con l'autobotte, dodici tonnellate, e la strada si riapre."],
        perde: ["I soldati incendiano la caserma dei pompieri, e non c'è più nessuno che possa spegnerla. {A} scappa dai tetti."],
        ferito: ["L'autoscala porta {A} sul tetto di fronte. Un proiettile spezza l'ultimo piolo, e l'arrivo costa una spalla."],
        male: ["Il palo è la via più veloce per scendere. {A} si lancia senza guardare: in fondo c'è Nox, col raggio acceso."]
      } },
    "Attico in Centro": { tag: "",
      caccia: {
        ok: ["Nox cerca gli eroi nelle fogne e nelle rovine. {A} sta nel palazzo più caro della città, con le luci accese.",
          "Dalla terrazza {A} vede la pattuglia due strade prima. Quando sfondano, l'attico è vuoto e il letto rifatto."],
        perde: ["Nox vuole l'attico più alto, per guardare la città che trema. {A} esce dalla scala di servizio, senza chiavi."],
        ferito: ["Un drone si affaccia alla vetrata. {A} si appende fuori dal cornicione finché va via, e una spalla si strappa."],
        male: ["Una parete intera di vetro, sopra tutta la città. Un drone vede {A} sul divano, e subito arriva il raggio."]
      },
      assalto: {
        ok: ["Tra la terrazza e il tetto accanto c'è il vuoto, due metri. {A} salta. I soldati, con venti chili addosso, no.",
          "La porta blindata regge dieci minuti. A {A} ne bastano tre per scendere col montacarichi del cantiere."],
        perde: ["Una granata fa volare l'attico in strada. {A} è sul tetto accanto, con in mano le chiavi di niente."],
        ferito: ["{A} si cala con la fune dei lavavetri. Uno sparo la taglia: il tendone del bar salva tutto, tranne un polso."],
        male: ["L'ascensore si apre dentro il salotto. {A} sente il campanello e si volta: Nox è già in casa, e spara."]
      } },
    "Teatro Chiuso": { tag: "",
      caccia: {
        ok: ["La torcia si ferma su {A}, in mezzo a venti manichini. «Questo è venuto male», dice il soldato, e passa oltre.",
          "I soldati attraversano il palco. {A} è sotto le assi, dove stava il suggeritore, e sente i passi andarsene."],
        perde: ["Tra i costumi di scena uno ha bruciature vere. I soldati lo trovano, {A} scappa, e Nox fa murare il teatro."],
        ferito: ["Le torce frugano la platea. {A} striscia sulle passerelle in alto e un chiodo apre una gamba. Non un grido."],
        male: ["In un teatro vuoto si sente tutto. {A} sposta una sedia dietro le quinte, e in platea Nox alza la mano."]
      },
      assalto: {
        ok: ["I soldati avanzano nel buio della platea. {A} accende tutti i riflettori insieme ed esce mentre non vedono.",
          "{A} sgancia il sipario di ferro: due tonnellate cadono tra il palco e i soldati, e il retro è libero."],
        perde: ["Il velluto prende fuoco al primo sparo. {A} esce dai camerini, e l'ultimo spettacolo del teatro è un incendio."],
        ferito: ["{A} taglia la fune del lampadario e i soldati lasciano la platea. La frustata della corda rompe un polso."],
        male: ["Un riflettore si accende su {A}, al centro del palco. Dalla platea parte il raggio nero, poi cala il sipario."]
      } },
    "Campanile": { tag: "r",
      caccia: {
        ok: ["{A} sta dentro la campana grande. Un soldato sale, guarda il panorama e scende senza alzare gli occhi.",
          "I soldati sono a metà scala quando {A} fa partire le campane. Con le mani sulle orecchie, tornano tutti giù."],
        perde: ["Nox attacca il quartiere e {A} suona le campane: la gente scappa in tempo, ma adesso il covo è scoperto."],
        ferito: ["Coi soldati sotto, la campana comincia a muoversi. {A} la ferma col petto: non suona, ma due costole cedono."],
        male: ["{A} urta la corda e la campana dà un colpo solo. Nox alza gli occhi: il raggio arriva prima dell'eco."]
      },
      assalto: {
        ok: ["I soldati sparano dalla scala. {A} sta dietro tre tonnellate di bronzo: ogni colpo suona, nessuno passa.",
          "I soldati salgono da dentro, {A} scende da fuori lungo il parafulmine. Si incrociano, con un muro in mezzo."],
        perde: ["Nox colpisce il campanile a metà. {A} si cala in tempo con la corda, e le campane arrivano in piazza da sole."],
        ferito: ["{A} salta sul tetto della chiesa e le tegole cedono. I soldati perdono la traccia, ma un ginocchio è rotto."],
        male: ["Dal campanile si scende da una scala sola, e Nox la sta salendo. {A} arretra tra le campane, poi il raggio."]
      } },
    "Barca sul Fiume": { tag: "",
      caccia: {
        ok: ["{A} toglie gli ormeggi a motore spento. La corrente porta la barca fuori dalla zona dei droni, in silenzio.",
          "I soldati perquisiscono la barca da cima a fondo. {A} è sotto la chiglia, e respira da un tubo di gomma."],
        perde: ["Un drone legge il nome sullo scafo. {A} si tuffa in tempo, e i soldati affondano la barca in mezzo al fiume."],
        ferito: ["{A} si cala in acqua mentre perquisiscono la barca. L'elica della loro lancia apre un taglio in una gamba."],
        male: ["Su tutto il fiume si muove una barca sola. I droni la seguono dall'alto, e {A} non tocca più riva."]
      },
      assalto: {
        ok: ["{A} manda avanti la scialuppa vuota con un lume acceso. I soldati sparano a quella, la barca passa al buio.",
          "Sei soldati saltano a bordo dal molo. {A} gira tutto il timone: la barca si inclina e il fiume se li prende."],
        perde: ["Lo scafo è pieno di buchi. {A} affonda la barca di traverso sotto il ponte: le lance di Nox non passano più."],
        ferito: ["{A} porta la barca giù per le rapide e semina le lance di Nox. Il timone impazzito, però, spezza un braccio."],
        male: ["Due lance a monte, due a valle, e il fiume è stretto. Il raggio spezza la barca e l'acqua si chiude su {A}."]
      } },
    "Vecchio Mulino": { tag: "",
      caccia: {
        ok: ["{A} squarcia un vecchio sacco e l'aria si riempie di farina. I soldati tossiscono, non vedono niente, escono.",
          "La ruota batte nell'acqua e copre ogni rumore. {A} è lì dietro, e i soldati non sentono nemmeno un respiro."],
        perde: ["Nella farina per terra ci sono impronte fresche. {A} esce dalla finestra, e i soldati si prendono il mulino."],
        ferito: ["{A} sta tra le macine. Un soldato ci si appoggia e la pietra si muove: un piede rotto, ma nessun grido."],
        male: ["Il mulino è l'unica casa in dieci chilometri di campi. Nox va dritto lì, e {A} cade in mezzo al grano."]
      },
      assalto: {
        ok: ["{A} si aggrappa alla ruota, passa sott'acqua e riemerge a valle. I soldati tengono d'occhio la porta.",
          "Soldati sulle scale. {A} fa rotolare giù la macina, mezza tonnellata di pietra, e le scale si svuotano."],
        perde: ["{A} riempie l'aria di farina e lancia la lanterna. Lo scoppio ferma i soldati, del mulino resta la ruota."],
        ferito: ["Il pavimento marcio cede e {A} finisce nel canale. La corrente passa sotto i soldati, ma una spalla è rotta."],
        male: ["Assi vecchie di due secoli, e ai soldati basta un fiammifero. {A} corre alla porta, ma la porta è già fuoco."]
      } },
    "Garage dello Zio": { tag: "",
      caccia: {
        ok: ["I soldati alzano la serranda: trent'anni di scatoloni fino al soffitto. {A} è dietro l'ultima fila.",
          "I soldati frugano nella vecchia auto dello zio. {A} è sotto, nella buca del meccanico, col fiato sospeso."],
        perde: ["Lo zio tiene i soldati sulla porta più che può. {A} scappa dal retro, ma il garage ora è sulla mappa di Nox."],
        ferito: ["I droni girano sopra la strada e {A} tira giù la serranda di colpo. Chiusa in tempo, con due dita sotto."],
        male: ["La serranda è lamiera sottile: i sensori ci vedono {A} attraverso, e Nox spara dalla strada."]
      },
      assalto: {
        ok: ["La vecchia auto dello zio parte al terzo tentativo. {A} sfonda la serranda e i soldati si buttano di lato.",
          "I soldati vogliono le chiavi. Lo zio prova tutto il mazzo, una per una, e {A} intanto esce dal cortile."],
        perde: ["Uno sparo, le taniche, i solventi dello zio. {A} è in strada per un soffio, il garage salta in aria."],
        ferito: ["Una camionetta strappa via la serranda. La lamiera colpisce {A} alle costole, ma la porta sul retro è aperta."],
        male: ["L'auto dello zio non parte. {A} gira la chiave una, due, tre volte. Alla quarta c'è Nox davanti, e spara."]
      } },
    "Archivio del Comune": { tag: "",
      caccia: {
        ok: ["Quaranta chilometri di scaffali. I soldati cercano {A} per ore, sono ancora alla lettera B, e rinunciano.",
          "I soldati vogliono la cartella di {A} e trovano un posto vuoto. Dietro lo scaffale, qualcuno la tiene stretta."],
        perde: ["Nox vuole le mappe della città. {A} le porta via dalla finestra, ma ora l'archivio è pieno di soldati."],
        ferito: ["Gli scaffali scorrono sui binari. Un soldato gira la manovella: {A} resta in mezzo, con due costole rotte."],
        male: ["In archivio si registra tutto, anche chi ha preso la chiave. Nox legge il nome di {A}, scende e spara."]
      },
      assalto: {
        ok: ["{A} spinge il primo scaffale. Cadono tutti, uno sull'altro, per cinquanta metri, e i soldati corrono indietro.",
          "Su una mappa del 1890 c'è un tunnel sotto l'archivio. {A} l'ha letta, i soldati no."],
        perde: ["Una granata, e un secolo di carta prende fuoco. {A} esce dal cortile, dell'archivio resta la cenere."],
        ferito: ["{A} si arrampica sugli scaffali fino alla finestra e salta in strada. I soldati no, ma un ginocchio è rotto."],
        male: ["Contro gli incendi l'archivio toglie l'aria alle stanze. I soldati tirano la leva, e {A} è tra gli scaffali."]
      } },
    "Ospedale Abbandonato": { tag: "",
      caccia: {
        ok: ["Trecento stanze vuote e una pattuglia sola. {A} cambia piano ogni volta che lo cambiano loro.",
          "{A} si stende in una cella dell'obitorio. «Apri tu», dice un soldato. «No, tu». Se ne vanno tutti e due."],
        perde: ["Trecento stanze sono troppe: i soldati danno fuoco all'ospedale. {A} esce dalla cucina, tra il fumo."],
        ferito: ["Coi soldati vicini {A} cammina senza torcia. Il pavimento è crollato: un piano di volo, due costole rotte. ¦ Loro danno la colpa ai muri vecchi."],
        male: ["La polvere di vent'anni tiene le impronte. I soldati seguono quelle di {A} fino all'ultima stanza, e sparano."]
      },
      assalto: {
        ok: ["{A} chiude otto porte tagliafuoco. Quando i soldati sfondano l'ultima, nel reparto non c'è più nessuno.",
          "I soldati salgono da tutte le scale. {A} si lancia nello scivolo della biancheria: tre piani, ed è cortile."],
        perde: ["Uno sparo centra le vecchie bombole d'ossigeno. {A} è già in cortile quando i quattro piani vengono giù."],
        ferito: ["Una granata rotola in corsia. {A} si ripara dietro un letto di ferro, ma una scheggia trova la spalla."],
        male: ["L'uscita di emergenza è murata da vent'anni. {A} lo scopre coi soldati già nel corridoio, e non esce più."]
      } },
    "Camper": { tag: "",
      caccia: {
        ok: ["Nox perquisisce una zona alla volta. {A} sposta il camper, ogni volta, dove hanno appena finito di cercare.",
          "Quaranta camper di sfollati in fila. I soldati bussano a {A}, vedono la pasta sul fuoco e vanno oltre."],
        perde: ["Un drone legge la targa. {A} lascia il camper in un piazzale e scappa: poco dopo il raggio lo spacca in due."],
        ferito: ["{A} si chiude nel vano sotto il pavimento. I soldati non trovano niente, ma la marmitta ustiona una gamba."],
        male: ["Il camper resta senza benzina in mezzo alla piazza. {A} gira la chiave, si accendono i droni, poi il raggio."]
      },
      assalto: {
        ok: ["I soldati circondano il camper. {A} toglie il freno a mano: tre tonnellate in discesa, e il cerchio si apre.",
          "{A} scappa dallo sportello del bagno chimico. È l'unico lato che i soldati non hanno voluto sorvegliare."],
        perde: ["{A} mette il camper di traverso in galleria e gli dà fuoco. I soldati si fermano, la gente è già lontana."],
        ferito: ["Una raffica prende le gomme e il camper si ribalta. {A} esce dal parabrezza e corre, con un braccio rotto."],
        male: ["Le pareti di un camper sono di plastica. I soldati non bussano: sparano, e {A} non risponde più."]
      } },
    "Cantina del Condominio": { tag: "",
      caccia: {
        ok: ["La caldaia è accesa e copre il calore di {A}. Per i droni, in quella cantina c'è solo il riscaldamento.",
          "Nella cantina accanto c'è il vino buono. I soldati la perquisiscono a lungo, e a quella di {A} non arrivano."],
        perde: ["I soldati aprono le cantine una per una e trovano una branda e un costume. {A} li vede dalla grata e se ne va."],
        ferito: ["{A} esce dalla finestrella della cantina coi soldati sulle scale. Ci passa, ma il ferro lacera un fianco."],
        male: ["Là sotto il telefono non prende. Il messaggio «scappa» non arriva mai a {A}. I soldati sì."]
      },
      assalto: {
        ok: ["La porta di legno cede subito. {A} però ha già buttato giù il muro sottile della cantina accanto.",
          "In cantina ci sono i contatori e {A} li stacca tutti. Al buio i soldati inciampano, e il portone resta libero."],
        perde: ["Uno sparo rompe il tubo dell'acqua. {A} esce dalla grata, e la cantina si riempie fino al soffitto."],
        ferito: ["{A} blocca la porta con la schiena finché tutto il palazzo è fuori. L'ariete, intanto, rompe due costole."],
        male: ["In cantina la scala per scendere è la stessa per salire. Ci sono sopra i soldati, e per {A} è finita."]
      } },
    "Tenda nel Parco": { tag: "",
      caccia: {
        ok: ["Nel parco ci sono duecento tende di sfollati. I soldati smettono alla cento, e {A} dorme nella centodieci.",
          "Tenda verde, foglie sopra, e il fuoco spento appena in tempo. Il drone passa su {A} e vede solo un prato."],
        perde: ["Un soldato inciampa in una corda tesa tra i cespugli. {A} striscia via dal retro, la tenda resta a loro."],
        ferito: ["Al buio un soldato pesta la tenda e tira dritto. Sotto c'era la mano di {A}: due dita rotte, zero grida."],
        male: ["{A} accende la torcia nella tenda, per un attimo solo. Da fuori si vede la sagoma, e Nox spara a quella."]
      },
      assalto: {
        ok: ["Un soldato apre piano la cerniera. {A} ha tagliato la tela dall'altra parte, ed è già in mezzo agli alberi.",
          "{A} strappa via i picchetti e la tenda cade addosso ai soldati. Quando ne trovano l'uscita, il parco è vuoto."],
        perde: ["Un razzo di segnalazione, e la tenda brucia in dieci secondi. A {A} ne sono bastati cinque per uscire."],
        ferito: ["Una camionetta schiaccia la tenda. {A} rotola via e si butta nel laghetto, al buio, con una gamba rotta."],
        male: ["I soldati si mettono tutti intorno alla tenda. {A} sente togliere le sicure, e la tela non ferma niente."]
      } },
    "Cabina Telefonica": { tag: "",
      caccia: {
        ok: ["I vetri della cabina sono coperti di manifesti strappati. La pattuglia passa a un metro da {A} e tira dritto.",
          "Un soldato fissa la cabina. {A} alza la cornetta e piange sulla linea morta: lui si volta, per educazione."],
        perde: ["Un drone illumina la cabina. {A} scappa nel vicolo, il raggio colpisce, e resta una cornetta che dondola."],
        ferito: ["Una raffica a caso manda in pezzi i vetri della cabina. {A} si accuccia, coi tagli sulle braccia, e tace."],
        male: ["Quattro vetri e una luce che non si spegne. In mezzo alla strada buia c'è {A}, e a Nox basta un colpo."]
      },
      assalto: {
        ok: ["Nox ha un numero per chi fa la spia. {A} lo chiama dalla cabina e manda i soldati in un altro quartiere.",
          "Soldati ai due lati della via. {A} solleva la lastra sotto la cabina e scende nel cunicolo dei cavi."],
        perde: ["Una camionetta punta la cabina. {A} salta fuori all'ultimo, e il muso si porta via vetri, porta e telefono."],
        ferito: ["La porta della cabina è incastrata. {A} la sfonda un attimo prima della raffica, e si rompe una spalla."],
        male: ["Da una cabina si esce da una parte sola, e lì c'è Nox. {A} ha ancora la cornetta in mano quando lui spara."]
      } },
    "Edicola Chiusa": { tag: "",
      caccia: {
        ok: ["{A} ha scritto «chiuso per lutto» sulla serranda. I soldati leggono, abbassano la voce e passano oltre.",
          "Da una fessura {A} conta gli stivali della pattuglia davanti all'edicola. Sono otto, poi due, poi nessuno."],
        perde: ["Un soldato punta la torcia nella fessura dei giornali e vede una branda. {A} scappa, l'edicola viene bruciata."],
        ferito: ["Un soldato prende a calci la serranda, per provarla. La lamiera spacca un labbro e due denti a {A}. Silenzio."],
        male: ["Un'edicola sola in mezzo a una piazza vuota. Nox non la fa nemmeno aprire: un raggio, e {A} era lì dentro."]
      },
      assalto: {
        ok: ["I soldati forzano la serranda. {A} esce dallo sportello delle consegne, largo quanto un pacco di giornali.",
          "I soldati intimano la resa all'edicola, e una voce risponde. È la radio: {A} è già oltre la piazza."],
        perde: ["Una camionetta entra nell'edicola a tutta velocità. {A} salta di lato, e sulla piazza piovono riviste."],
        ferito: ["La serranda si blocca a metà. {A} ci striscia sotto e corre via, con un proiettile nel polpaccio."],
        male: ["Per un proiettile la lamiera dell'edicola è carta di giornale. {A} si abbassa dietro il banco, e non basta."]
      } },
    "Bagagliaio della Macchina": { tag: "",
      caccia: {
        ok: ["I soldati fanno aprire tutti i bagagliai. In quello di {A} la chiave gira a vuoto dal 2009, e si arrendono.",
          "L'auto è stata al sole ed è rovente. Il drone la sorvola e non distingue {A} nel bagagliaio."],
        perde: ["Il carro attrezzi di Nox sgombera la via. {A} salta dal bagagliaio in corsa e guarda la macchina sparire."],
        ferito: ["Una camionetta fa manovra e urta il bagagliaio. La lamiera si piega e rompe una costola, ma {A} non grida."],
        male: ["Il bagagliaio si apre solo da fuori. {A} aspetta che qualcuno tiri la maniglia, e a tirarla è un soldato."]
      },
      assalto: {
        ok: ["I soldati sparano ai finestrini. {A} abbatte il sedile dal bagagliaio, striscia al volante e parte alla cieca.",
          "Un soldato apre il bagagliaio col fucile a tracolla. {A} calcia con tutte e due le gambe, poi corre."],
        perde: ["Uno sparo prende il serbatoio. {A} rotola dietro un muretto, e la macchina brucia fino ai cerchioni."],
        ferito: ["L'auto vola giù per la scarpata con {A} nel bagagliaio. Si apre in fondo: spalla rotta, soldati lontani."],
        male: ["I soldati non aprono nemmeno: spingono la macchina nel porto. Il bagagliaio è chiuso, e {A} è dentro."]
      } },
    "Sotto il Letto": { tag: "",
      caccia: {
        ok: ["Un soldato si siede sul letto e si riposa dieci minuti. {A} è sotto, con la rete a un dito dal naso.",
          "Sotto il letto {A} sta dietro le scatole delle scarpe. Il soldato ne apre due, trova scarpe e se ne va."],
        perde: ["I soldati rovesciano il letto: una coperta, una torcia, una mappa. {A} li sente dal cornicione, e non torna."],
        ferito: ["Un soldato si butta sul letto con tutto il peso. La rete rompe una costola a {A}, che morde la manica e tace."],
        male: ["Sotto il letto ci guardano tutti i bambini, e anche i soldati. La torcia illumina {A}, e sparano."]
      },
      assalto: {
        ok: ["Da sotto il letto {A} afferra due caviglie e tira. Il soldato urla, gli altri si voltano, la porta è libera. ¦ Da piccolo lo sapeva, che c'era qualcuno.",
          "I soldati puntano i fucili sull'armadio. {A} striscia da sotto il letto al corridoio, dietro di loro."],
        perde: ["{A} alza il letto e lo usa come scudo fino alla finestra. Poi salta, e il letto resta lì, pieno di buchi."],
        ferito: ["Una granata rotola sotto il letto. {A} la calcia in corridoio ed esce dal balcone, con una scheggia nel piede."],
        male: ["Da sotto il letto si vedono solo stivali. {A} ne conta dodici, tutti girati da quella parte. Poi sparano."]
      } },
    "Armadio della Camera": { tag: "",
      caccia: {
        ok: ["Un soldato apre l'armadio, vede una fila fitta di cappotti e richiude. {A} è dietro l'ultimo, contro il muro.",
          "{A} spalanca la finestra e si chiude nell'armadio. I soldati vedono la tenda muoversi e corrono in strada."],
        perde: ["I soldati svuotano l'armadio e trovano il costume. {A} è sul balcone accanto, senza più un posto dove tornare."],
        ferito: ["Un soldato infila il coltello tra le ante e la lama entra in una spalla. {A} stringe i denti, lui passa oltre."],
        male: ["L'armadio è il primo posto dove si guarda. I soldati sparano alle ante prima di aprirle, e {A} è lì dietro."]
      },
      assalto: {
        ok: ["{A} rovescia l'armadio contro la porta. I soldati ci mettono un minuto, la scala antincendio ne chiede mezzo.",
          "L'armadio copre una vecchia porta tra due appartamenti. I soldati entrano da una parte, {A} esce dall'altra."],
        perde: ["All'armadio manca una vite dal primo giorno. Crolla sui soldati: {A} scappa, del covo resta un mucchio d'assi."],
        ferito: ["L'armadio cade sotto i calci dei soldati. {A} sbuca dal fondo sfondato e corre alle scale, con un polso rotto."],
        male: ["Un'anta di legno contro dieci fucili. {A} la tiene chiusa da dentro, con due dita, finché non serve più."]
      } },
    "Tombino sotto Casa": { tag: "",
      caccia: {
        ok: ["La pattuglia si ferma a fumare proprio sopra il tombino. {A}, un metro sotto, riceve la cenere e non tossisce.",
          "I droni cercano sui tetti e dentro le case. Da tre buchi nel ferro, sotto la strada, {A} li guarda passare."],
        perde: ["Nox fa saldare i tombini, strada per strada. {A} salta fuori mentre la fiamma ossidrica è già all'angolo."],
        ferito: ["Arriva la pattuglia e {A} si cala di fretta. Il coperchio cade sul polso: sessanta chili, e nessun grido."],
        male: ["Piove forte e il tombino si riempie. Una camionetta ha parcheggiato sul coperchio: {A} spinge, e non si apre."]
      },
      assalto: {
        ok: ["Nella fogna {A} segue i topi, che sanno sempre dov'è l'uscita. I soldati si perdono al primo bivio.",
          "{A} scappa e lascia il tombino aperto. La camionetta ci infila una ruota, e l'inseguimento finisce lì."],
        perde: ["I soldati versano cemento nel tombino. {A} esce dalla fogna in riva al fiume, e il covo è marciapiede."],
        ferito: ["Un fumogeno cade nel tombino. {A} striscia nel tubo fino al fiume, e un ferro apre un taglio nella schiena."],
        male: ["Il tubo sotto il tombino è largo trenta centimetri. {A} ci prova lo stesso, ma il raggio di Nox arriva prima."]
      } },
    "Capanno degli Attrezzi": { tag: "",
      caccia: {
        ok: ["Il tosaerba è ancora caldo e {A} ci sta dietro. Il drone vede una macchia sola, un motore, e se ne va.",
          "Sulla porta c'è un lucchetto arrugginito e i soldati tirano dritto. {A} entra ed esce da un'asse smossa."],
        perde: ["I cani si fermano davanti al capanno e ringhiano. {A} esce dal retro e salta la siepe, il capanno brucia."],
        ferito: ["{A} si schiaccia al buio contro la parete degli attrezzi. I soldati passano, ma una falce ha aperto la gamba."],
        male: ["Tra un'asse e l'altra ci passa un dito. Ci passa la luce dei droni, poi il raggio nero, e {A} cade."]
      },
      assalto: {
        ok: ["I soldati puntano la porta. {A} stacca due assi dal fondo col piede di porco e sparisce tra gli alberi.",
          "{A} trancia con le cesoie il cavo del lampione. Il giardino va al buio, e i soldati non vedono più nessuno."],
        perde: ["{A} rovescia la tanica del tosaerba e accende: il fuoco ferma i soldati e si mangia il capanno in un minuto."],
        ferito: ["Alla prima spallata il capanno crolla. {A} striscia via da sotto il tetto, con una clavicola rotta."],
        male: ["Quattro assi non fermano un proiettile. {A} alza la vanga, e i soldati sparano attraverso la parete."]
      } },
    "Casa sull'Albero": { tag: "",
      caccia: {
        ok: ["I cani abbaiano sotto l'albero di {A}. «Sarà un gatto», dice il soldato, e li trascina via.",
          "Il faro del drone si spezza tra mille foglie. Sulle assi della casetta {A} è un'ombra come le altre."],
        perde: ["Cadono le foglie e la casetta si vede dalla strada. {A} scende un minuto prima dei soldati, poi vede il fumo."],
        ferito: ["{A} si sposta dietro il tronco e il drone tira dritto. Poi un ramo cede: tre metri di volo, un polso rotto."],
        male: ["Sulla casetta c'è ancora scritto «vietato entrare». Nox legge dal prato, spara, e {A} cade con l'albero."]
      },
      assalto: {
        ok: ["I soldati salgono la scala di corda. {A} cammina sul ramo più lungo fino al tetto accanto, e sparisce.",
          "Tra l'albero e il campo c'è una vecchia carrucola da gioco. {A} ci si appende e passa sopra i soldati."],
        perde: ["I soldati arrivano con la motosega. {A} salta sulla siepe mentre l'albero cade, e la casetta va in pezzi."],
        ferito: ["Una raffica spezza il ramo e la casetta precipita oltre il muro. {A} è fuori tiro, con una spalla rotta."],
        male: ["Quattro metri d'altezza sembravano tanti. I soldati alzano i fucili tra i rami, e per {A} è finita."]
      } },
    "Cassonetto della Carta": { tag: "",
      caccia: {
        ok: ["Un soldato apre il cassonetto e ci butta i volantini dei ricercati. Cadono su {A}, che riconosce la foto.",
          "I cartoni tengono dentro il calore. Il drone si ferma sul cassonetto, non trova {A} e cambia strada."],
        perde: ["Nox fa sparire tutti i cassonetti dalle strade. {A} salta fuori un attimo prima che arrivi il camion."],
        ferito: ["Un soldato pianta una sbarra tra i cartoni per controllare. {A} la prende nelle costole e non fa un suono."],
        male: ["Il camion solleva il cassonetto con {A} dentro. L'autista non sente gridare: la pressa fa troppo rumore."]
      },
      assalto: {
        ok: ["I soldati crivellano il cassonetto. I pacchi di giornali fermano i colpi, e {A} esce mentre ricaricano.",
          "Il cassonetto ha le ruote e la strada è ripida. {A} toglie il freno, e i soldati sparano a un'ombra lontana."],
        perde: ["{A} dà fuoco alla carta: il fumo riempie il vicolo e copre la fuga. Resta una pozza di plastica nera."],
        ferito: ["Nel cassonetto cade un fumogeno acceso. {A} lo ributta ai soldati e scappa nel fumo, con una mano bruciata."],
        male: ["Carta secca, un accendino, il coperchio bloccato da fuori. I soldati si allontanano, {A} no."]
      } },
    "Retro del Cartellone Pubblicitario": { tag: "",
      caccia: {
        ok: ["Sul cartellone una famiglia sorride a colazione. I droni riprendono i sorrisi, e {A} sta dietro il latte.",
          "Nox fa incollare la faccia di {A} su ogni cartellone. I soldati la studiano bene. Nessuno guarda dietro."],
        perde: ["Il vento strappa un angolo del manifesto e un drone vede la branda. {A} scende dai tubi, i soldati salgono."],
        ferito: ["Soldati sotto il cartellone. {A} resta immobile con la schiena contro un faro acceso, e la pelle si brucia."],
        male: ["Il drone fa il giro del cartellone. Dietro non ci sono pareti, solo tubi e {A}, e Nox non può sbagliare."]
      },
      assalto: {
        ok: ["{A} taglia le corde del telone. Cento metri quadri di pubblicità cadono sui soldati, e la scala è libera.",
          "I soldati svuotano i fucili sul cartellone. Muore un dentifricio alto sei metri, e {A} scappa dal retro."],
        perde: ["Un blindato abbatte i pali. {A} salta sul terrapieno, e il cartellone si stende sulla strada, covo compreso."],
        ferito: ["Un proiettile buca il manifesto e un braccio di {A}, che scivola giù dai tubi e scappa tra le auto ferme."],
        male: ["La carta ferma il vento, non i proiettili. I soldati sparano al centro del manifesto, e dietro {A} cade."]
      } },
    "Serra di Vetro": { tag: "",
      caccia: {
        ok: ["Nella serra fa caldo quanto un corpo. Per i droni è una macchia rossa unica, e {A} ci sparisce dentro.",
          "Sul vaso c'è scritto «carnivora» e il soldato tira via la mano. A trenta centimetri da lì c'è {A}."],
        perde: ["{A} rompe un vetro per uscire dal retro e la pattuglia sente. Della serra resta solo il telaio di ferro."],
        ferito: ["Un drone si abbassa sul tetto. {A} si stende tra i vasi, su un vetro rotto: il drone riparte, il taglio resta."],
        male: ["Basta un faro e ogni parete è trasparente. Nox vede {A} tra le foglie, e il vetro non ferma il raggio."]
      },
      assalto: {
        ok: ["{A} apre l'acqua sui tubi bollenti e la serra si riempie di vapore. I soldati entrano, e nessuno li aspetta.",
          "A terra è tutto vetro rotto e ogni passo dei soldati scricchiola. {A} sente dove sono e passa dall'altro lato."],
        perde: ["La prima raffica porta via le pareti, la seconda il tetto. {A} scappa tra i rami, e la serra non c'è più."],
        ferito: ["I soldati sparano al tetto. {A} corre sotto una pioggia di vetri e arriva al muro con la schiena tagliata."],
        male: ["Dietro un vetro non ci si ripara. I soldati circondano la serra e sparano, e {A} cade in mezzo ai vasi."]
      } },
    "Casa dei Genitori": { tag: "",
      caccia: {
        ok: ["Il padre apre con la foto di {A} listata a lutto tra le mani. I soldati abbassano i fucili e si scusano.",
          "La madre mostra ai soldati l'album di famiglia. Alla quinta foto di {A} al mare, hanno fretta di andarsene."],
        perde: ["I soldati hanno segnato l'indirizzo. {A} fa salire i genitori in macchina, e in quella casa non si torna."],
        ferito: ["Soldati in cucina: {A} scende dalla finestra della cameretta. La grondaia si stacca, e un gomito si rompe."],
        male: ["Nox comincia dal posto più ovvio, la casa dei genitori. {A} dorme nella cameretta, e non si sveglia più."]
      },
      assalto: {
        ok: ["Il quarto gradino scricchiola da trent'anni. {A} lo sente, capisce, ed esce dal balcone prima dei soldati.",
          "La madre chiama a gran voce tutta la via. Escono in quaranta, davanti ai fucili, e {A} se ne va dagli orti."],
        perde: ["I soldati incendiano la casa. {A} porta fuori i genitori e una fotografia. Tutto il resto brucia."],
        ferito: ["{A} tiene chiusa la porta finché i genitori sono dai vicini. Poi il legno si spacca, e una spalla con lui."],
        male: ["{A} è già in giardino, ma i genitori sono dentro, coi fucili puntati. Torna indietro. Nox contava su questo."]
      } },
    "Stanza d'Albergo": { tag: "",
      caccia: {
        ok: ["Il portiere giura che la 214 è chiusa per lavori. I soldati aprono la 215, e {A} li ascolta dal muro.",
          "Sul registro dell'albergo sono tutti nomi falsi. Ai soldati quello di {A} sembra il più onesto."],
        perde: ["I soldati leggono il registro e un nome non li convince. {A} esce dalle cucine, la stanza viene sigillata."],
        ferito: ["Soldati nel corridoio: {A} salta sul balcone di sotto e finisce sulla ringhiera. Due costole rotte, ma tace."],
        male: ["Per avere la stanza serviva un documento. Nox legge il nome prima di sera, e {A} non lascia più l'albergo."]
      },
      assalto: {
        ok: ["{A} fa scattare l'allarme antincendio: duecento clienti in pigiama sulle scale, e i soldati ne cercano uno.",
          "I soldati sfondano la stanza: vuota. In corridoio un cameriere spinge le lenzuola sporche, e sotto c'è {A}."],
        perde: ["Una granata distrugge la stanza. {A} è già sulla scala di servizio, e lì non c'è più niente a cui tornare."],
        ferito: ["{A} si cala per tre piani con le lenzuola annodate. L'ultimo nodo cede: un piede rotto, ma i soldati sono su."],
        male: ["Settimo piano, una finestra, una porta. Dalla porta entra Nox, e {A} ha finito le uscite."]
      } },
    "Sottoscala": { tag: "",
      caccia: {
        ok: ["I soldati cercano di sopra, poi cercano di sotto. {A} li sente passare sui gradini, a un palmo dalla testa.",
          "La porticina ha la stessa carta da parati del muro. I soldati ci passano davanti quattro volte, e {A} conta."],
        perde: ["Un soldato cerca il contatore e apre il sottoscala. {A} lo travolge e scappa, ma adesso il posto è noto."],
        ferito: ["Uno stivale sfonda un gradino e rompe una spalla a {A}. Il soldato impreca, tira su il piede e se ne va."],
        male: ["Il sottoscala è pieno di polvere. {A} trattiene uno starnuto, poi un altro. Al terzo, i soldati sparano."]
      },
      assalto: {
        ok: ["I soldati corrono tutti di sopra. {A} apre la porticina del sottoscala: tre passi, ed è in strada.",
          "Da sotto, {A} toglie i cunei alla vecchia scala. Cede con cinque soldati sopra, e il portone resta libero."],
        perde: ["Una granata fa crollare la scala. {A} esce in mezzo alla polvere, e il covo è un mucchio di gradini."],
        ferito: ["{A} esce dal sottoscala e corre al portone. Uno sparo solo arriva a segno, in una coscia, ma fuori è libero."],
        male: ["Il sottoscala ha una porta alta un metro e nient'altro. Quando i soldati la aprono, per {A} è finita."]
      } },
    "Cabina in Spiaggia": { tag: "",
      caccia: {
        ok: ["Cento cabine identiche. I soldati ne aprono trenta, poi sale la marea e rinunciano. {A} era nella trentuno.",
          "I soldati aprono una cabina e trovano due amanti. Chiedono scusa e saltano quella dopo: dentro c'è {A}."],
        perde: ["I soldati abbattono le cabine una per una, dalla prima. {A} entra in mare prima che tocchi alla sua."],
        ferito: ["Droni sulla spiaggia: {A} esce dalla cabina e si tiene agli scogli. Le onde sbattono forte, una costola cede."],
        male: ["Sulla sabbia bagnata c'è una sola fila di orme. Nox la segue fino alla cabina di {A} e spara dentro."]
      },
      assalto: {
        ok: ["{A} alza un'asse del pavimento e striscia sotto tutta la fila. I soldati circondano una cabina vuota.",
          "Nella cabina c'è una tavola da surf. {A} rema oltre le onde, e dalla riva i fucili non ci arrivano."],
        perde: ["Una raffica e le assi volano via col vento. {A} nuota verso il molo, della cabina resta un numero dipinto."],
        ferito: ["I soldati ribaltano la cabina con {A} dentro. Il fondo si spacca e si può scappare, ma un ginocchio è rotto."],
        male: ["Davanti i soldati, dietro il mare aperto, in mezzo quattro assi dipinte. {A} non arriva all'acqua."]
      } },

    // ---------------- 🎭 L'IDENTITÀ SEGRETA ----------------
    "Giornalista": { tag: "",
      blocco: {
        ok: ["Al blocco {A} accende il registratore e chiede il nome al capitano. Lui non vuole finire sul giornale, e apre.",
          "Una fonte del porto avvisa {A}: a ogni cambio di guardia il blocco resta vuoto per tre minuti. Bastano."],
        perde: ["Il tesserino di {A} apre la sbarra. Poi Nox chiude i giornali: chi ha quel tesserino finisce tra i ricercati."],
        ferito: ["{A} chiede perché arrestano un uomo. Un fucile rompe una costola, ma davanti alla stampa si fermano."],
        male: ["Nel taccuino di {A} c'è l'attacco minuto per minuto, visto dall'alto. I soldati leggono, poi sparano."]
      },
      interrogatorio: {
        ok: ["«Perché era sul luogo dell'attacco?» {A} mostra la prima pagina con la sua firma: era lì per lavoro.",
          "«Chi scrive degli eroi?» In redazione si alzano in trenta, e {A} è tra loro. Nox non sa chi portare via."],
        perde: ["Per salvare le sue fonti {A} brucia l'archivio e scappa dalla tipografia. Quella firma non uscirà mai più."],
        ferito: ["{A} butta il taccuino nelle rotative prima che Nox lo legga. Le fonti sono salve, due dita sono rotte."],
        male: ["Dieci articoli raccontano cose che solo un eroe può sapere. Nox li ha letti, e {A} non ne scriverà altri."]
      } },
    "Chirurgo": { tag: "",
      blocco: {
        ok: ["«Qui dentro c'è un cuore, vive quattro ore.» {A} solleva la borsa termica, e i soldati fermano il traffico.",
          "Il capitano del blocco ha le labbra viola. {A} dice «ospedale, subito», e ci vanno insieme, a sirena accesa."],
        perde: ["Nox vieta di curare i ribelli. {A} ne opera uno in coda al blocco: lui vive, ma quel volto è ricercato."],
        ferito: ["Un soldato torce il polso a {A} e lo rompe. La diagnosi arriva subito, in latino: chirurgia vera, si passa."],
        male: ["I soldati chiamano l'ospedale: {A} manca dalla notte dell'attacco. Un camice bianco si centra anche al buio."]
      },
      interrogatorio: {
        ok: ["Nox entra in sala operatoria. {A} opera un suo capitano, a petto aperto, e non si ferma. Nox esce in silenzio.",
          "I soldati cercano una ferita alla spalla. {A} l'ha ricucita allo specchio, così bene che non la trova nessuno."],
        perde: ["I soldati portano via un'infermiera al posto di {A}, che li ferma e la libera. In corsia resta solo il camice."],
        ferito: ["{A} continua a operare anche quando Nox rompe una costola. Il paziente vive, e conferma l'alibi."],
        male: ["Un paziente si sveglia e sorride a {A}: «È l'eroe che mi ha salvato». Dietro la tenda Nox ha sentito, e spara."]
      } },
    "Investigatore Privato": { tag: "",
      blocco: {
        ok: ["{A} segue quel capitano da mesi, per conto della moglie. Gli mostra due foto, e la sbarra si alza. ¦ La terza resta in cassaforte.",
          "Due ore di appostamento e {A} ha capito: i furgoni della lavanderia non li aprono mai. Ne prende uno."],
        perde: ["I soldati trovano sei documenti falsi con la stessa faccia. {A} fugge, e nessuno dei sei nomi serve più."],
        ferito: ["Da un tetto {A} studia il blocco e trova un vicolo senza guardie. Scendendo una tegola cede: polso rotto."],
        male: ["I soldati aprono l'auto: microfoni, binocoli, foto di ogni base di Nox. Il viaggio di {A} finisce lì."]
      },
      interrogatorio: {
        ok: ["«E quella notte?» {A} apre un fascicolo: otto ore sotto un albergo, foto con l'orario. L'alibi regge.",
          "{A} ascolta bugiardi per mestiere e sa dove sbagliano: dicono troppo. Tre risposte brevi, e i soldati escono."],
        perde: ["Nell'ufficio c'è un fascicolo su Nox. {A} appicca il fuoco e fugge dai tetti: di quel nome resta cenere."],
        ferito: ["Un soldato ha perso la moglie per una foto di {A}. Il pugno rompe il naso, e dell'eroe non chiede più niente."],
        male: ["Sul muro dell'ufficio c'è una mappa con tutte le mosse di Nox. Lui la studia con calma, e {A} non esce di lì."]
      } },
    "Miliardario": { tag: "",
      blocco: {
        ok: ["Tre auto nere uguali lasciano la villa in tre direzioni. I soldati seguono le prime due, {A} guida la terza.",
          "Transenne, fari, camionette: è tutto a noleggio, e la ditta è di {A}. Una telefonata, e il blocco si smonta. ¦ Contratto scaduto."],
        perde: ["Il capitano prende i soldi, alza la sbarra, poi vende a Nox il nome di {A}: conti bloccati, villa occupata."],
        ferito: ["L'auto blindata di {A} sfonda le transenne. I vetri fermano i colpi, ma contro il muro si rompe una costola."],
        male: ["{A} offre un milione per passare. «Nox ci ha promesso la città», risponde il capitano, e ordina il fuoco."]
      },
      interrogatorio: {
        ok: ["Trecento invitati giurano che {A} era alla festa in villa. Hanno visto un sosia, da lontano, e ben pagato.",
          "I soldati cercano chi ha ordinato quel costume. {A} ha comprato la fabbrica un'ora prima, registri compresi."],
        perde: ["Nox tiene cento ostaggi. Per farli uscire {A} cede banche, case e fabbriche: del miliardario non resta niente."],
        ferito: ["{A} chiude i soldati nella stanza blindata della villa. Un colpo passa prima della porta, e prende un fianco."],
        male: ["Nox sposta un libro e la parete si apre: c'è il costume. La villa ha venti uscite, {A} non ne raggiunge una."]
      } },
    "Autista di Ambulanze": { tag: "",
      blocco: {
        ok: ["Sirena accesa, una donna che sta per partorire. {A} non frena nemmeno, e i soldati spostano le transenne.",
          "I soldati vogliono aprire l'ambulanza. {A} porge due mascherine e dice «è contagioso»: la sbarra si alza."],
        perde: ["{A} sfonda il blocco con un uomo in fin di vita a bordo. Lui si salva, ma la targa e il nome li ha Nox."],
        ferito: ["I soldati sparano alle gomme. {A} tiene la strada fino al pronto soccorso, col polso rotto contro il volante."],
        male: ["La sirena suona, ma la barella è vuota. I soldati aprono il portellone e capiscono: {A} non riparte più."]
      },
      interrogatorio: {
        ok: ["La centrale registra tutto. Quella notte la voce di {A} dice «arrivo» diciannove volte, e ai soldati basta.",
          "Durante le domande un soldato si accascia: è il cuore. {A} lo rianima in due minuti, e nessuno chiede altro."],
        perde: ["L'ambulanza era sul luogo dell'attacco prima della chiamata, e Nox lo scopre. {A} fugge e perde divisa e nome."],
        ferito: ["{A} nasconde il costume sotto un ferito e giura che è contagioso. Un pugno rompe il naso, poi se ne vanno."],
        male: ["Quella notte la centrale ha chiamato {A} per due ore. Sul nastro c'è solo silenzio. Poi, il raggio nero."]
      } },
    "Vigile del Fuoco": { tag: "",
      blocco: {
        ok: ["Oltre il blocco brucia una caserma di Nox. I soldati vedono l'autopompa di {A} e aprono la strada di corsa.",
          "{A} alza la scala dell'autopompa e sale sui tetti. I soldati sorvegliano la strada, e nessuno guarda in su."],
        perde: ["{A} apre l'idrante sui soldati, e duecento persone superano il blocco. Ma sul casco c'è scritto il nome."],
        ferito: ["I soldati danno fuoco a un'auto in coda. {A} tira fuori chi guida e passa nel fumo, ma si brucia una mano."],
        male: ["«Dov'è l'incendio?» Dal blocco si vede tutta la città, senza un filo di fumo. {A} non risale sul camion."]
      },
      interrogatorio: {
        ok: ["Sulla giacca di {A} c'è la cenere dell'attacco. C'è anche sulle altre quaranta della caserma, e Nox rinuncia.",
          "«Dov'era quella notte?» Rispondono sei persone con le coperte addosso: {A} le ha portate fuori dalle fiamme."],
        perde: ["Durante le domande suona l'allarme: brucia l'ospedale. {A} ci corre in costume, e in caserma non torna più."],
        ferito: ["Un soldato fa cadere una bombola. {A} la spinge fuori prima che scoppi: braccio bruciato, soldati in debito."],
        male: ["Quella notte il camion è uscito con cinque pompieri su sei. Il posto vuoto era di {A}. Nox non fa prigionieri."]
      } },
    "Attrice di Teatro": { tag: "",
      blocco: {
        ok: ["Parrucca, bastone, schiena curva: al blocco {A} dimostra ottant'anni, e un soldato offre il braccio.",
          "{A} telefona al blocco con la voce del loro colonnello, sentita una volta sola. La sbarra si alza subito."],
        perde: ["Un soldato va spesso a teatro, e conosce quel volto anche sotto il trucco. {A} fugge, e lascia il palco."],
        ferito: ["{A} finge un malore e cade sull'asfalto senza mettere le mani. Ci credono tutti, ma la spalla è rotta davvero."],
        male: ["Davanti alla sbarra la pioggia scioglie il trucco. Sotto le rughe finte c'è {A}, e i fucili sono già alzati."]
      },
      interrogatorio: {
        ok: ["«Dov'era quella notte?» In scena. {A} ha quattrocento testimoni, e metà ha ancora il biglietto in tasca.",
          "Nox cerca la paura negli occhi. {A} ne recita una piccola, da persona qualunque, e lui passa al prossimo nome."],
        perde: ["Nox scopre che quella notte ha recitato una sostituta. {A} fugge dalla botola, e su quel palco non sale più."],
        ferito: ["Un eroe si difenderebbe: i soldati spingono {A} giù dal palco per vedere. Costola rotta, ma la recita regge."],
        male: ["Chi è innocente balbetta. {A} risponde a Nox senza un errore, come a teatro, e lui capisce. Il raggio parte."]
      } },
    "Ambasciatore": { tag: "",
      blocco: {
        ok: ["Con la bandierina sul cofano, quell'auto è un altro Paese. Nox non vuole una seconda guerra, e {A} passa.",
          "Una valigia diplomatica non si può aprire. Quella di {A} passa col sigillo intero, e dentro c'è il costume."],
        perde: ["Con l'auto di Stato {A} porta oltre il blocco nove ricercati. Nox lo scopre, e fa annullare il passaporto."],
        ferito: ["Il capitano rispetta la bandiera, il drone no. L'auto di {A} si ribalta oltre la sbarra: clavicola rotta."],
        male: ["Nox ha appena cancellato tutte le ambasciate. {A} mostra il passaporto diplomatico, e i soldati sparano."]
      },
      interrogatorio: {
        ok: ["{A} indica la riga d'ottone sulla soglia: di là è un altro Paese, con le navi al largo. Nox non la supera.",
          "{A} risponde per tre ore, con garbo, senza dire nulla. I soldati escono con venti pagine e nessuna notizia. ¦ È il suo mestiere da trent'anni."],
        perde: ["Nox vuole i duecento rifugiati dell'ambasciata. {A} li fa uscire dal giardino, e poi deve sparire con loro."],
        ferito: ["Nox resta fuori dall'ambasciata, il raggio no. Un muro rompe una spalla a {A}, ma i documenti sono cenere."],
        male: ["«Ero a cena col ministro», dice {A}. Nox fa entrare il ministro, che scuote la testa. Il colpo arriva subito."]
      } },
    "Guardia Notturna": { tag: "",
      blocco: {
        ok: ["Divisa scura, torcia, passo lento: al buio i soldati scambiano {A} per il cambio della guardia e salutano.",
          "{A} ha le chiavi di ogni magazzino del porto. Entra nel primo, esce dall'ultimo, e il blocco è già dietro."],
        perde: ["{A} apre un magazzino e fa passare venti persone oltre il blocco. La telecamera legge il nome sulla divisa."],
        ferito: ["{A} aggira il blocco dai magazzini, ma manca una chiave. L'ultimo cancello si scavalca, e una caviglia cede."],
        male: ["Dopo il coprifuoco in strada c'è soltanto {A}, con la torcia in mano. I soldati mirano alla luce."]
      },
      interrogatorio: {
        ok: ["A ogni giro la guardia timbra un cartellino. Quella notte {A} ha otto timbri in fila, e Nox cerca altrove.",
          "Chi custodisce i filmati di quella notte? {A}. I soldati se ne vanno con otto ore di corridoio vuoto. ¦ Alla quinta ora passa un topo."],
        perde: ["Nel filmato, quella notte, la sedia della guardia è vuota. {A} vede arrivare i soldati e lascia lì la divisa."],
        ferito: ["Nox vuole vedere il magazzino al buio. {A} fa strada e una cassa cade su un piede: si rompe, ma l'alibi no."],
        male: ["Il turno di notte si fa senza colleghi. Nox entra, chiude il cancello, e nessuno sente {A} gridare."]
      } },
    "Elicotterista": { tag: "r",
      blocco: {
        ok: ["Nox ha chiuso ogni strada, non il cielo. {A} vola a dieci metri dai camini, troppo in basso per i radar.",
          "{A} atterra dentro il blocco: «Ho un ferito grave». I soldati fanno luce, e lasciano ripartire l'elicottero."],
        perde: ["{A} cala la scaletta e porta via la gente ferma al blocco. Tutti leggono la matricola, e Nox trova il nome."],
        ferito: ["Un colpo rompe l'elica di coda. {A} scende girando su un parcheggio oltre il blocco: due costole rotte."],
        male: ["Nox ha teso cavi d'acciaio tra i palazzi, sopra ogni blocco. Al buio {A} non li vede, e l'elicottero cade."]
      },
      interrogatorio: {
        ok: ["Quella notte {A} versava acqua di mare sugli incendi. Dodici palazzi ancora in piedi valgono come alibi.",
          "I soldati fanno domande sotto le pale in moto. {A} indica le cuffie, annuisce tre volte e decolla. ¦ Nel verbale scrivono: collabora."],
        perde: ["Nox vuole l'elicottero per cercare gli eroi. {A} lo porta al largo, si butta e lo lascia affondare per sempre."],
        ferito: ["{A} porta in volo il soldato e gira finché passa la voglia di chiedere. Un polso si rompe nell'atterraggio."],
        male: ["Il contatore segna tre ore di volo in più, quelle dell'attacco. {A} corre verso la pista, e non ci arriva."]
      } },
    "Giudice di Tribunale": { tag: "",
      blocco: {
        ok: ["Il capitano del blocco ha un processo in corso. {A} legge il nome sulla divisa, e lui apre senza una parola.",
          "L'auto del tribunale ha la scorta e i vetri blindati. I soldati vedono {A} in toga e fanno segno di andare."],
        perde: ["Con una firma {A} libera dodici persone ferme al blocco. Nox legge quel nome: in tribunale non si torna più."],
        ferito: ["{A} pretende di leggere il mandato: non ha la firma. Il fucile rompe una costola, ma la sbarra si alza."],
        male: ["Nox ha aperto le prigioni, e al blocco ci sono i condannati di {A}. Non chiedono i documenti: sparano."]
      },
      interrogatorio: {
        ok: ["Gli uomini di Nox fanno una domanda, {A} ne fa sei. Dopo un'ora sono loro a dire dov'erano quella notte. ¦ L'udienza è tolta.",
          "Quella notte {A} decideva una sentenza: porta chiusa, cinque colleghi, verbale firmato. Nox chiude la pratica."],
        perde: ["Nox vuole una firma sotto la condanna degli eroi. {A} strappa il foglio e fugge: la toga resta sulla sedia."],
        ferito: ["{A} non firma la condanna degli eroi, e Nox spezza due dita. Con quella mano, ormai, non si firma più niente."],
        male: ["In aula {A} non ha mai mentito. «Lei è uno di loro?» chiede Nox. Il silenzio è una condanna, eseguita subito."]
      } },
    "Agente di Polizia": { tag: "",
      blocco: {
        ok: ["{A} mette le manette a un amico: «Questo lo porto io in cella». I soldati alzano la sbarra per tutti e due.",
          "Nox ha messo ai blocchi anche la polizia. Uno tocca a {A}, che controlla la fila e non trova mai nessuno."],
        perde: ["Il capitano ordina di sparare sulla coda. {A} gli punta la pistola e la gente passa: il distintivo resta lì."],
        ferito: ["Un ragazzo forza il blocco e i soldati sparano. {A} si mette in mezzo: il giubbotto tiene, una costola no."],
        male: ["La radio di servizio annuncia un nuovo ricercato: {A}. Il soldato al finestrino sente il nome, e spara."]
      },
      interrogatorio: {
        ok: ["L'indagine sull'eroe misterioso è affidata a {A}, che segue con cura ogni pista. Tranne quella giusta. ¦ Nox ha lodato l'impegno.",
          "{A} conosce il trucco: chi ha le prove non fa domande. Tace, aspetta, e dopo un'ora i soldati aprono la porta."],
        perde: ["Un testimone disegna il volto dell'eroe, e in centrale tutti guardano {A}. Il distintivo resta sul tavolo."],
        ferito: ["{A} toglie dall'archivio il fascicolo sull'eroe. I soldati sfondano la porta: polso rotto, prova sparita."],
        male: ["Un bossolo trovato all'attacco viene dalla pistola di {A}. Nox ha la perizia in una mano, e alza l'altra."]
      } },
    "Programmatrice da Casa": { tag: "",
      blocco: {
        ok: ["Dal telefono {A} entra nel sistema del blocco e aggiunge un nome ai permessi: il suo. La sbarra si alza.",
          "{A} manda un aggiornamento ai lettori di documenti. Restano tutti spenti, e i soldati fanno passare la fila. ¦ Fermi al novantanove per cento."],
        perde: ["{A} apre la sbarra dal telefono, ma Nox risale al segnale: nome, casa e volto finiscono su ogni schermo."],
        ferito: ["Il cancello è elettronico e {A} lo apre dal telefono. Si richiude troppo presto, e schiaccia una spalla."],
        male: ["{A} lavora sempre in casa, e nessuno nel quartiere conosce quel volto. Per i soldati è una spia, e sparano."]
      },
      interrogatorio: {
        ok: ["Il computer di {A} ha registrato nove ore di lavoro, quella notte. Le ha scritte un programma, e Nox ci crede.",
          "I soldati trovano {A} in pigiama, con undici colleghi collegati in video. Troppi testimoni: se ne vanno."],
        perde: ["I soldati salgono le scale. {A} spacca il computer e scappa dal tetto: di quella vita non resta un solo file."],
        ferito: ["{A} strappa i cavi prima che i soldati vedano lo schermo. Una scarica brucia la mano, ma il computer è muto."],
        male: ["Nox entra senza bussare. Sullo schermo di {A} ci sono i suoi piani, rubati in rete. A chiuderli è il raggio."]
      } },
    "Tassista": { tag: "",
      blocco: {
        ok: ["Sul taxi di {A} sale un colonnello di Nox, in ritardo. Al blocco è lui che urla di alzare la sbarra. ¦ Non ha lasciato la mancia.",
          "Sotto il vecchio mercato c'è una rampa che le mappe non hanno. {A} ci infila il taxi e sbuca oltre il blocco."],
        perde: ["Sei corse, sei ricercati oltre il blocco nel bagagliaio. Alla settima, sulla sbarra c'è la foto di {A}."],
        ferito: ["Un soldato spara al lunotto. {A} entra contromano in galleria e passa, con una scheggia di vetro nella spalla."],
        male: ["Il tassametro corre, ma dietro non c'è nessuno. «Chi paga?» chiede il soldato. {A} esita, e lui spara."]
      },
      interrogatorio: {
        ok: ["Il soldato fa domande dal sedile di dietro. {A} attacca col traffico, il tempo, il calcio. Lui scende prima.",
          "Hanno visto un taxi bianco vicino all'attacco. {A} apre il deposito: ce ne sono duecento, tutti uguali."],
        perde: ["I soldati trovano un guanto dell'eroe sotto il sedile. {A} salta dal taxi in corsa: auto e licenza restano lì."],
        ferito: ["Nox ferma il taxi in corsa con una mano. {A} si rompe lo zigomo sul volante, ma il costume non salta fuori."],
        male: ["«Mi porti dove andò quella notte», dice Nox. Sul navigatore di {A} c'è ancora l'indirizzo. È l'ultima corsa."]
      } },
    "Pilota di Linea": { tag: "",
      blocco: {
        ok: ["In aeroporto gli equipaggi hanno un varco loro. {A} ci passa in divisa, e i soldati frugano i passeggeri.",
          "Ogni strada è sbarrata. {A} decolla con duecento sfollati, e il blocco diventa un punto sotto le ali."],
        perde: ["Nox vieta tutti i voli. {A} porta via lo stesso i malati dell'ospedale: loro sono salvi, la carriera è finita."],
        ferito: ["Un drone colpisce il motore. {A} plana senza spinta fin oltre il blocco: tutti vivi, una clavicola rotta."],
        male: ["{A} prova a superare il blocco in aereo. Nox aspetta in fondo alla pista, e il raggio centra la cabina."]
      },
      interrogatorio: {
        ok: ["«Dov'era quella notte?» {A} apre il registro di volo: undicimila metri di quota, e 180 testimoni.",
          "Nox aspetta che la voce di {A} tremi. È la voce che calma duecento persone nella tempesta: non trema."],
        perde: ["Nox ascolta la scatola nera: quella notte ai comandi c'era un'altra voce. {A} fugge, e non volerà più."],
        ferito: ["{A} fa scattare lo scivolo d'emergenza e i soldati volano fuori dall'aereo. Nella spinta si rompe un braccio."],
        male: ["«Ero in volo», dice {A}. Quella notte Nox aveva chiuso l'aeroporto. È l'ultima bugia, e il raggio la spegne."]
      } },
    "Scienziata": { tag: "",
      blocco: {
        ok: ["{A} mostra una provetta: «Se si rompe, evacuate il quartiere». È acqua, ma nessun soldato vuole controllare.",
          "Il lettore del blocco suona se passa un potere. {A} sa quali onde usa, e ha in tasca il metallo che le ferma."],
        perde: ["Nox avvelena l'acqua. {A} dà l'antidoto a tutta la coda del blocco, e quel volto finisce su ogni schermo."],
        ferito: ["Un soldato scuote la valigetta, e un flacone di acido si rompe. {A} passa il blocco, ma con una mano bruciata."],
        male: ["Nella borsa di {A} c'è una scheggia dell'armatura di Nox, con data e luogo. I soldati leggono e sparano."]
      },
      interrogatorio: {
        ok: ["Nox ha un capello dell'eroe e vuole un nome. L'esame lo fa {A}, e il nome che esce è di un suo colonnello.",
          "«Che faceva quella notte?» {A} lo spiega con le formule. Alla seconda lavagna i soldati chiudono il taccuino."],
        perde: ["Nox pretende un'arma. {A} fa saltare il laboratorio vuoto ed esce dal retro: nome e ricerche vanno in fumo."],
        ferito: ["{A} versa azoto liquido sugli appunti prima che Nox li legga. I fogli si sbriciolano, due dita congelano."],
        male: ["Sul vetrino {A} ha scritto «il mio potere, prova 12». Nox alza l'occhio dal microscopio: non ci sarà la 13."]
      } },
    "Impiegata dell'Anagrafe": { tag: "",
      blocco: {
        ok: ["{A} si prepara un documento nuovo: nome finto, timbro vero. Il soldato lo controlla due volte, e saluta.",
          "Chi non ha documenti resta fuori. {A} tira fuori timbro e moduli, e passa il blocco con tutta la fila."],
        perde: ["Una donna è sulla lista di Nox. {A} le dà i propri documenti e la fa passare: da oggi quel nome è di lei."],
        ferito: ["Il documento falso macchia d'inchiostro il guanto del soldato. {A} salta la sbarra, e un colpo apre un fianco."],
        male: ["Il documento falso è perfetto. Ma dalla fila una collega saluta {A} col nome vero, e i fucili si alzano."]
      },
      interrogatorio: {
        ok: ["Nox vuole l'elenco di chi abita in centro. {A} glielo stampa: trentamila nomi, tutti morti da un secolo.",
          "I soldati hanno il nome giusto e vogliono una verifica. {A} cerca, timbra, consegna: morte di tre anni fa. ¦ Condoglianze."],
        perde: ["Nox vuole i nomi di tutta la città. {A} brucia l'archivio e scappa: tra quelle schede c'era anche la sua."],
        ferito: ["{A} sfila la scheda un attimo prima che un soldato chiuda il cassetto. Tre dita rotte, ma quel nome è salvo."],
        male: ["Le schede tolte dall'archivio portano una firma. Sotto quelle degli eroi Nox legge il nome di {A}, e spara."]
      } },
    "Bidello": { tag: "",
      blocco: {
        ok: ["Il cortile della scuola ha due cancelli: uno prima del blocco, uno dopo. {A} ha le chiavi, e passa di lì.",
          "{A} passa col fischietto in bocca e quaranta studenti in fila. I soldati contano loro, e perdono il conto."],
        perde: ["Il mazzo di chiavi fa suonare il controllo, e sotto le chiavi c'è la maschera. {A} fugge, la scuola è persa."],
        ferito: ["{A} svuota l'estintore della scuola e passa nella nuvola. Un colpo alla cieca, però, brucia un fianco."],
        male: ["«Le scuole sono chiuse», dice il soldato. {A} ha il camice, le chiavi e nessun posto dove andare. Sparano."]
      },
      interrogatorio: {
        ok: ["I soldati salgono a prendere {A}, che suona la campanella: mille ragazzi sulle scale, e in mezzo si sparisce.",
          "Nox interroga il preside a porta chiusa. Lì davanti {A} passa lo straccio, piano, e sente ogni parola."],
        perde: ["Uno studente ha disegnato l'eroe con la faccia di {A}. Nox si ferma davanti al foglio, e resta solo la fuga."],
        ferito: ["{A} suona la campanella e la scuola corre fuori, addosso ai soldati. Nella ressa si rompe un piede."],
        male: ["La notte dell'attacco la gente bussava alla scuola, e le chiavi le aveva {A}. Dov'era? Nox lo sa già, e spara."]
      } },
    "Barista": { tag: "",
      blocco: {
        ok: ["I soldati sono in piedi da dodici ore. {A} porta il caffè a tutto il blocco, e nessuno chiede i documenti.",
          "Due soldati, al banco, si sono detti la parola d'ordine. {A} asciugava i bicchieri, e al blocco la ripete."],
        perde: ["Per farsi lasciare andare, un cliente fa ai soldati il nome di {A}. Sulla porta del bar ci sono già i sigilli."],
        ferito: ["{A} offre caffè a tutto il blocco e la sbarra si alza. Il thermos si rovescia, e un braccio è ustionato."],
        male: ["«Vado ad aprire il bar», dice {A}. Ma il bar è bruciato nell'attacco. I soldati lo sanno, e aprono il fuoco."]
      },
      interrogatorio: {
        ok: ["«Chi serviva qui, quella notte?» I venti clienti al banco rispondono insieme: {A}. Non è vero, ma basta.",
          "Gli uomini di Nox bevono e fanno domande. Al terzo giro parlano solo loro, e {A} scopre dove colpiranno."],
        perde: ["Un soldato cerca il bagno, apre il magazzino e trova il costume. {A} esce dal retro, e quel bar non riapre."],
        ferito: ["{A} fa cadere una bottiglia sul nome scritto nel conto. L'inchiostro sparisce, il palmo è tagliato a fondo."],
        male: ["Nox scorre gli scontrini: tre ore vuote, le stesse dell'attacco. Posa la tazza, e {A} non ne serve altre."]
      } },
    "Idraulico": { tag: "",
      blocco: {
        ok: ["{A} solleva un tombino e cammina tra i tubi per un chilometro. Gli stivali del blocco passano sopra la testa.",
          "La guardiola del blocco si allaga. I soldati vedono {A} con la chiave inglese in mano, e la sbarra vola su. ¦ Quella valvola non si era aperta da sola."],
        perde: ["{A} apre la condotta e l'acqua porta via il blocco. Lì resta la chiave inglese, col nome inciso sul manico."],
        ferito: ["Nel cunicolo sotto il blocco scoppia un tubo di vapore. {A} esce dall'altra parte con una spalla bruciata."],
        male: ["{A} striscia nel tubo sotto il blocco, ma Nox ha saldato l'uscita. Poi, alle spalle, qualcuno apre l'acqua."]
      },
      interrogatorio: {
        ok: ["Dal tubo del lavandino {A} sente i soldati, di sopra, scegliere le domande. Le risposte sono già pronte.",
          "Quella notte {A} riparava una perdita. La cliente mostra la fattura, e i soldati se la passano, increduli. ¦ Non ne avevano mai vista una."],
        perde: ["I soldati smontano i tubi della bottega: in uno c'è il costume. {A} fugge dalle fogne, e il furgone resta lì."],
        ferito: ["{A} apre la valvola della caldaia: il vapore riempie la stanza e i soldati escono. Un braccio è ustionato."],
        male: ["Nella cassetta di {A} c'è un posto vuoto. Nox ci posa la chiave trovata all'attacco: entra giusta. E spara."]
      } },
    "Bibliotecaria": { tag: "",
      blocco: {
        ok: ["Un soldato apre tre libri del carrello, poi si stanca. Il costume di {A} è nel quarto, tra le pagine tagliate.",
          "Su una vecchia mappa {A} trova un canale coperto. Passa sotto il blocco, sotto gli stivali dei soldati."],
        perde: ["Al blocco i soldati bruciano i libri. {A} ne salva una cassa e fugge, ma la tessera col nome resta a terra."],
        ferito: ["Il canale sotto il blocco c'è davvero, come dicono i libri. Ma la volta cede, e {A} ne esce col braccio rotto."],
        male: ["«Perché porta dei libri in giro col coprifuoco?» {A} cerca una risposta. I soldati non l'aspettano, e sparano."]
      },
      interrogatorio: {
        ok: ["Nox chiede chi ha preso in prestito le piante del suo palazzo. {A} cerca a lungo, poi dà il nome di un morto.",
          "I soldati cercano il diario di un eroe. È lì, in mezzo a duecentomila libri, e solo {A} sa su quale scaffale."],
        perde: ["Nox vuole bruciare la biblioteca. {A} apre le porte e la gente salva i libri, ma lì dentro non si torna più."],
        ferito: ["{A} rovescia lo scaffale davanti alla stanza col costume. Una gamba si rompe, ma lì dietro nessuno guarda."],
        male: ["Nel silenzio della biblioteca gracchia la radio nascosta di {A}. Nox si volta e spara. Poi torna il silenzio."]
      } },
    "Farmacista": { tag: "",
      blocco: {
        ok: ["Il capitano ha finito l'insulina. L'ultima è nella farmacia di {A}, oltre la sbarra, e lui la alza subito.",
          "I soldati non dormono da tre notti e vogliono restare svegli. {A} dà la scatola sbagliata, e aspetta. ¦ Due compresse, dopo i pasti."],
        perde: ["Nox vieta le medicine agli sfollati. {A} ne lancia uno zaino oltre la rete, col timbro sopra: farmacia chiusa."],
        ferito: ["I soldati schiacciano i flaconi uno a uno. {A} copre l'ultimo antibiotico con la mano: tre dita rotte."],
        male: ["«Per chi sono tutte queste bende?» Nella borsa di {A} bastano per dieci eroi feriti. I soldati sparano."]
      },
      interrogatorio: {
        ok: ["I soldati prendono dal banco il siero della verità e lo danno a {A}. L'etichetta è giusta, dentro è camomilla.",
          "Nox vuole sapere chi cura gli eroi. {A} consegna tutte le ricette, scritte a mano dai medici. ¦ Le stanno ancora leggendo."],
        perde: ["Davanti ai soldati una cliente ringrazia {A} per avere curato l'eroe. La croce verde si spegne per sempre."],
        ferito: ["{A} rompe un flacone di ammoniaca, e i soldati escono tossendo. Il vetro apre un taglio lungo nel braccio."],
        male: ["Manca un sonnifero, lo stesso che ha steso le guardie di Nox. Sul registro c'è la firma di {A}: è l'ultima."]
      } },
    "Meccanico": { tag: "",
      blocco: {
        ok: ["La camionetta del blocco non parte più. {A} apre il cofano, stringe un cavo, e in cambio la sbarra si alza.",
          "I soldati smontano i sedili e guardano nelle ruote. Il costume di {A} è nel serbatoio finto, saldato a mano."],
        perde: ["Sei camionette di Nox si fermano insieme, tutte riparate da {A}. Nox capisce, e fa bruciare l'officina."],
        ferito: ["{A} passa il blocco sotto un camion, con le mani strette al telaio. Il tubo di scarico brucia un braccio."],
        male: ["Il motore truccato di {A} semina le camionette, ma si sente in tutta la città. Dopo la curva c'è Nox, e spara."]
      },
      interrogatorio: {
        ok: ["Fra una domanda e l'altra {A} controlla i freni ai soldati. Ripartono contenti, con un microfono a bordo. ¦ Il controllo era gratis.",
          "«È il mestiere», dice {A}, e mostra tagli e bruciature sulle mani. Sono dell'attacco, ma i soldati ci credono."],
        perde: ["In officina c'è l'auto dell'eroe, sotto un telo. I soldati lo alzano: {A} salta al volante e non torna più."],
        ferito: ["{A} abbassa il cric sul costume mentre entrano i soldati. L'auto lo copre tutto, e schiaccia anche due dita."],
        male: ["Sul banco c'è un drone di Nox, fatto a pezzi. Lui abbassa la serranda, e {A} non esce più dall'officina."]
      } },
    "Elettricista": { tag: "",
      blocco: {
        ok: ["{A} apre la centralina dietro l'angolo e stacca un filo. Il blocco resta al buio, e passano in cinquanta.",
          "Casco in testa, scala in spalla, {A} sale sul palo davanti ai soldati. E scende dall'altra parte del muro."],
        perde: ["{A} spegne il quartiere e fa fuggire la coda. Ma quella centralina ha una chiave sola, e Nox sa di chi è."],
        ferito: ["La rete attorno al blocco è sotto tensione. {A} la stacca per tutti, ma il primo contatto ustiona una mano."],
        male: ["{A} toglie la luce al blocco e corre. Ma Nox ha un generatore: i fari si riaccendono, e i soldati sparano."]
      },
      interrogatorio: {
        ok: ["Sulla macchina della verità la luce rossa vuol dire bugia. {A} chiede di controllare la spina: resta verde.",
          "«Chi ha spento la città quella notte?» {A} mostra un quadro fuso dal raggio nero. È stato Nox: caso chiuso."],
        perde: ["Nox spegne l'ospedale finché l'eroe non esce. {A} ridà la luce in tre minuti, e adesso tutti sanno chi è."],
        ferito: ["Un soldato tocca il quadro aperto. {A} lo spinge via e si ustiona una mano. Lui straccia il verbale."],
        male: ["Quella notte qualcuno ha tagliato i cavi delle antenne. Nox prova le pinze di {A}: stesso taglio. Poi spara."]
      } },
    "Autista di Autobus": { tag: "",
      blocco: {
        ok: ["Cinquanta passeggeri hanno visto {A} nascondere il costume. Al blocco i soldati chiedono, e nessuno parla.",
          "I soldati controllano i passeggeri uno per uno. A chi guida non chiedono niente: {A} chiude le porte e va."],
        perde: ["{A} mette l'autobus di traverso e copre la gente in fuga. Sono salvi, ma ora Nox ha il nome di chi guidava."],
        ferito: ["{A} blocca la porta con la spalla finché salgono tutti, poi riparte. Il blocco è dietro, la spalla è rotta."],
        male: ["Un autobus fa sempre la stessa strada. Al capolinea {A} apre le porte, e c'è Nox col raggio acceso."]
      },
      interrogatorio: {
        ok: ["{A} mostra i biglietti timbrati quella notte: uno ogni due minuti, per sei ore. I soldati scendono zitti.",
          "Gli uomini di Nox salgono a fare domande. {A} riparte e indica il cartello: vietato parlare a chi guida. ¦ Scendono alla fermata dopo."],
        perde: ["Una telecamera a bordo ha ripreso il costume. {A} scende al semaforo, si perde tra la gente e non torna più."],
        ferito: ["{A} infila il costume nel vano motore prima che i soldati salgano. Non lo trovano, ma un braccio è ustionato."],
        male: ["Durante l'attacco l'autobus di {A} era fermo in strada, senza nessuno al volante. Nox lo ha visto, e spara."]
      } },
    "Netturbino": { tag: "",
      blocco: {
        ok: ["{A} svuota i cassonetti del blocco, saluta e risale. Chi porta via i rifiuti, per i soldati, non ha un volto.",
          "Il camion di {A} si ferma sotto la sbarra e perde il carico. Sono i soldati a spingerlo dall'altra parte. ¦ Trattenendo il fiato."],
        perde: ["Un soldato infila la lama nei sacchi, e dal quarto spunta una maschera. {A} corre via, il camion resta lì."],
        ferito: ["{A} passa il blocco nel cassone del camion. La pressa parte, e si ferma appena in tempo: due costole rotte."],
        male: ["Un soldato annusa il camion: non puzza. Oggi nessuno ha raccolto niente, e {A} non fa in tempo a ripartire."]
      },
      interrogatorio: {
        ok: ["{A} conosce i rifiuti del capitano: lettere, bottiglie, ricevute. Ne cita due, e le domande finiscono.",
          "Nox cerca il costume strappato che l'eroe ha buttato via. I rifiuti di quella via li ritira {A}: è già cenere."],
        perde: ["Nello spogliatoio, sotto la tuta arancione, i soldati trovano il costume. {A} scappa e lascia lì il camion."],
        ferito: ["Il costume è nel sacco più sporco. {A} lo apre, e i soldati si voltano. Un vetro taglia la mano a fondo."],
        male: ["Dopo l'attacco una sola via aveva ancora i sacchi in strada. Nox legge i turni: toccava a {A}. E spara."]
      } },
    "Rider delle Consegne": { tag: "",
      blocco: {
        ok: ["Il blocco ferma le auto, non i vicoli. {A} taglia in bicicletta per il mercato e se lo lascia alle spalle.",
          "Due pizze a nome del capitano del blocco. Le ha ordinate {A}, da un altro telefono, e la sbarra si alza. ¦ Ha lasciato anche la mancia."],
        perde: ["Al blocco bisogna mostrare l'app delle consegne, con foto e nome. Nox riconosce il volto: {A} deve sparire."],
        ferito: ["{A} passa tra due camionette senza frenare. Uno sportello si apre: clavicola rotta, ma il blocco è superato."],
        male: ["Nello zaino i soldati si aspettano una cena e trovano un costume. {A} non arriva alla consegna dopo."]
      },
      interrogatorio: {
        ok: ["Quella notte {A} ha ventidue consegne: ventidue nomi, ventidue firme. Nox ne controlla tre, e gli bastano.",
          "I soldati fermano {A} sotto un portone. Dal quarto piano urlano che la cena si fredda, e le domande finiscono. ¦ Erano lasagne."],
        perde: ["Una cliente racconta di una cena arrivata al quinto piano, dalla finestra. {A} cancella il profilo e sparisce."],
        ferito: ["Un soldato infila il fucile tra i raggi della ruota. {A} vola sull'asfalto: gomito rotto, ma nessun sospetto."],
        male: ["Il telefono di {A} ha segnato ogni strada di quella notte. L'ultima arriva sul luogo dell'attacco. Nox spara."]
      } },
    "Portiere di Notte": { tag: "",
      blocco: {
        ok: ["{A} prende due valigie e segue un generale fino alla sbarra. A chi porta i bagagli nessuno chiede chi è.",
          "I soldati del blocco dormono in albergo. Uno riconosce {A}, che ogni sera gli dà la chiave, e apre subito."],
        perde: ["{A} fa passare la coda dall'albergo: dentro dalla hall, fuori dalle cucine. Un ospite parla, e Nox lo chiude."],
        ferito: ["{A} evita il blocco passando dall'albergo. Il montacarichi cede: caviglia rotta, ma l'uscita è lì davanti."],
        male: ["«Vado al lavoro», dice {A}. Ma c'è il sole, e sulla divisa è scritto «portiere di notte». I soldati sparano."]
      },
      interrogatorio: {
        ok: ["{A} apre il registro: l'eroe era alla 12, ed è partito in treno. I soldati corrono alla stazione, a vuoto.",
          "A ogni domanda dei soldati arriva un ospite: la chiave, un cuscino, la sveglia. {A} serve tutti. Loro escono."],
        perde: ["Nox prende una camera e riconosce la voce di {A}: è quella dell'eroe. Resta soltanto la porta di servizio."],
        ferito: ["{A} strappa una pagina dal registro e la ingoia. Un pugno rompe una costola, ma quel nome non si legge più."],
        male: ["Quella notte un ospite ha suonato il campanello per un'ora, e {A} non c'era. L'ospite era Nox, e ora spara."]
      } },
    "Postina": { tag: "",
      blocco: {
        ok: ["C'è una raccomandata per il capitano del blocco. Lui la apre, impallidisce, e {A} passa con la borsa chiusa.",
          "{A} conosce ogni cortile con due portoni. Entra al numero 12, esce al 31, e il blocco è rimasto in mezzo."],
        perde: ["I soldati svuotano la borsa della posta: tra le buste c'è una maschera. {A} fugge, e la divisa resta a terra."],
        ferito: ["{A} aggira il blocco passando dai giardini. I soldati non ci sono, il cane del 14 sì: morso a una gamba."],
        male: ["Nox ha chiuso le poste, oggi nessuno consegna. {A} arriva al blocco con la borsa piena, e i soldati sparano."]
      },
      interrogatorio: {
        ok: ["I soldati vogliono l'indirizzo di un eroe. {A} conosce ogni porta, e li manda in una casa vuota da dieci anni.",
          "I soldati aspettano per posta la foto dell'eroe. La busta è nella borsa di {A}, e nessuno la vedrà mai."],
        perde: ["Tra le buste da consegnare {A} trova un ordine d'arresto col proprio nome. La borsa resta lì, sul marciapiede."],
        ferito: ["{A} ha spedito il costume a un indirizzo inventato. I soldati rompono un gomito, ma la borsa è pulita."],
        male: ["Dopo l'attacco la posta non è arrivata a nessuno. Nox va da {A} a chiedere perché, ed è l'ultima visita."]
      } },
    "Muratore": { tag: "",
      blocco: {
        ok: ["Nox fa chiudere la via con un muro, e lo tira su {A}. Otto mattoni sono senza cemento: si sfilano, e si passa.",
          "Un ponteggio chiuso dai teli passa sopra il blocco. {A} ci cammina dentro, e giù nessuno alza la testa."],
        perde: ["Una facciata sta per cadere sulla coda. {A} la puntella e tutti scappano, ma un drone ha ripreso quel volto."],
        ferito: ["{A} fa crollare una pila di mattoni tra sé e i soldati. Loro restano di là, ma un piede è rotto."],
        male: ["Il soldato bussa sul cemento nel secchio di {A}: è duro da giorni. Fa un passo indietro, e spara."]
      },
      interrogatorio: {
        ok: ["Il costume è murato in una parete del cantiere. I soldati fanno domande a {A} con la schiena appoggiata lì.",
          "«Dov'era quella notte?» {A} indica un solaio, con la data incisa nel cemento ancora fresco. Nox passa oltre."],
        perde: ["I soldati abbattono un muro ancora fresco e trovano il costume. {A} salta dal ponteggio e non torna più."],
        ferito: ["{A} mura il costume mentre i soldati salgono. Loro bussano su ogni parete, poi rompono una spalla e vanno via."],
        male: ["Il muro di quella notte è storto: chi lavorava aveva fretta di andare altrove. Nox lo capisce, e {A} cade lì."]
      } },
    "Panettiere": { tag: "",
      blocco: {
        ok: ["Prima dell'alba passa solo il furgone del pane. I soldati lo vedono da anni: per {A} la sbarra è già alzata.",
          "Un soldato infila il braccio nella farina fino al gomito e rinuncia. Il costume di {A} è un palmo più giù."],
        perde: ["Un soldato spezza una pagnotta e dentro c'è un messaggio per gli eroi. {A} fugge, e il forno lo chiude Nox."],
        ferito: ["{A} sposta a mani nude le teglie roventi. Il soldato vede solo pane e saluta, ma le ustioni sono profonde."],
        male: ["Il pane si consegna all'alba, e adesso è sera. I soldati ci arrivano in fretta, e {A} non rivede il forno."]
      },
      interrogatorio: {
        ok: ["«Dov'era quella notte?» {A} indica gli scaffali: quattrocento pagnotte non si fanno da sole. Ne comprano due. ¦ Ancora calde.",
          "Di notte nella via c'è una sola luce accesa, quella del forno. Tutti giurano che {A} era lì, come sempre."],
        perde: ["Dopo l'attacco il quartiere è rimasto senza pane, e la voce arriva a Nox. {A} abbassa la serranda per sempre."],
        ferito: ["I soldati entrano e {A} spinge nel forno acceso la mappa degli eroi. È cenere, ma un braccio è ustionato."],
        male: ["Nox posa la mano sul forno: è freddo dalla notte dell'attacco. Poi alza quella stessa mano verso {A}."]
      } },
    "Veterinaria": { tag: "",
      blocco: {
        ok: ["Il cane del blocco ringhia a tutti. Davanti a {A} si siede e dà la zampa, e i soldati si fidano del cane.",
          "Nel trasportino di {A}, sotto un gatto furioso, c'è il costume. Un soldato infila la mano, e la ritira subito. ¦ Può andare. Vada, vada."],
        perde: ["Un cane di Nox non attacca la folla, e stanno per sparargli. {A} fugge con lui, e l'ambulatorio è perso."],
        ferito: ["Gli spari fanno impazzire un cavallo in mezzo alla coda. {A} lo calma, ma un calcio ha rotto una costola."],
        male: ["I cani del blocco annusano {A}. Sotto l'odore di gatti e medicine c'è quello dell'attacco, e parte la raffica."]
      },
      interrogatorio: {
        ok: ["«E quei graffi?» chiede Nox. Vengono dall'attacco, ma {A} mostra il paziente sul tavolo: la tigre dello zoo.",
          "I soldati entrano durante un parto difficile. {A} dà a ognuno un cucciolo da asciugare, e nessuno chiede più. ¦ Uno ha già scelto il nome."],
        perde: ["Il costume è nella cuccia di un vecchio mastino. Lui trattiene i soldati, {A} fugge, l'ambulatorio è perso."],
        ferito: ["Il cane dei soldati si lancia su un'assistente. {A} ci mette il braccio: morso profondo, e domande finite."],
        male: ["Il cane salvato dall'eroe quella notte entra e fa le feste a {A}. Al guinzaglio lo teneva Nox, che ora spara."]
      } },
    "Fotoreporter": { tag: "",
      blocco: {
        ok: ["Nox vuole foto della vittoria, e {A} ha la macchina al collo. I soldati si mettono in posa e alzano la sbarra.",
          "Con lo zoom {A} studia il blocco da un chilometro: tre soldati, un cane, e un vicolo che nessuno guarda."],
        perde: ["Tutte le foto degli eroi hanno la stessa firma. Un soldato la ritrova sul tesserino, e {A} deve sparire."],
        ferito: ["{A} fa scattare il flash in faccia ai soldati e corre oltre la sbarra. Un colpo alla cieca trova una spalla."],
        male: ["I soldati scorrono le foto. Nell'ultima c'è uno specchio, e {A} in costume. Non ce ne sarà un'altra."]
      },
      interrogatorio: {
        ok: ["{A} stende sul tavolo quaranta foto dell'attacco. Chi le ha scattate non poteva combattere: Nox cerca altrove.",
          "I soldati spalancano la camera oscura, e la luce cancella le foto. Erano le uniche prove contro {A}."],
        perde: ["Nox guarda un negativo in controluce: un costume, e sopra un volto. {A} fugge dai tetti, senza più un nome."],
        ferito: ["{A} rovescia l'acido sulle foto prima che i soldati le vedano. Le prove spariscono, la mano è ustionata."],
        male: ["Nella vaschetta la foto appare piano: il costume, la bocca, gli occhi di {A}. Nox ha visto abbastanza: spara."]
      } },
    "Cameriere": { tag: "",
      blocco: {
        ok: ["Oltre il blocco Nox dà una cena. {A} prende un vassoio e passa in mezzo a dodici camerieri vestiti uguali.",
          "«Il solito, capitano? Senza cipolla.» {A} ricorda i gusti di ogni cliente. Lui sorride, e alza la sbarra."],
        perde: ["«Quella notte mollò i piatti e uscì dalla finestra!» Un cliente in coda indica {A}, e bisogna fuggire."],
        ferito: ["{A} evita il blocco passando dalle cucine. Una pentola d'olio si rovescia: braccio ustionato, ma si esce."],
        male: ["Ristoranti chiusi, e {A} in strada col vassoio. Il primo colpo prende i bicchieri, il secondo no."]
      },
      interrogatorio: {
        ok: ["Nox cena e fa domande. {A} versa il vino fino all'orlo senza perdere una goccia: chi mente, pensa lui, trema.",
          "Il tavolo 9 giura: quella notte la zuppa è tornata in cucina quattro volte, e la portava {A}. Alibi perfetto. ¦ La quarta era ancora fredda."],
        perde: ["{A} versa il vino e la manica si alza: c'è il segno del raggio. Nox lo riconosce, e il vassoio vola a terra."],
        ferito: ["La maschera spunta dalla giacca. {A} ci versa sopra il brodo bollente: l'ustione è vera, il segreto è salvo."],
        male: ["Nox spinge giù un bicchiere e {A} lo prende al volo, troppo in fretta per chiunque. Il raggio è più veloce."]
      } },
    "Influencer": { tag: "r",
      blocco: {
        ok: ["{A} accende la diretta davanti alla sbarra: due milioni di persone guardano il capitano. Lui fa passare tutti.",
          "Un giovane soldato chiede una foto. {A} dice che oltre la sbarra c'è una luce migliore, e la fanno lì. ¦ Lui ha messo pure il filtro."],
        perde: ["{A} pubblica una foto in coda al blocco, e dietro si vede il costume. Un minuto dopo quel volto è ricercato."],
        ferito: ["Un soldato strappa il telefono a {A} e il polso si spezza. Ma la diretta era già partita, e la sbarra si alza."],
        male: ["{A} scrive a tutti dove va, come ogni giorno. Nox legge, arriva prima al blocco e aspetta col raggio acceso."]
      },
      interrogatorio: {
        ok: ["{A} mostra la diretta di quella notte: sei ore di consigli sulla pelle. Era registrata, ma Nox non lo sa.",
          "I soldati minacciano {A} e non vedono il telefono acceso sulla mensola. Li guardano in tre milioni: escono."],
        perde: ["Un ammiratore nota la stessa cicatrice sull'eroe e nei video. {A} chiude ogni profilo e fa perdere le tracce."],
        ferito: ["{A} va in diretta appena entrano i soldati. Un pugno rompe il naso, ma con un milione di testimoni escono."],
        male: ["{A} racconta ogni minuto della sua vita. Mancano solo le tre ore dell'attacco. Nox le ha contate, e spara."]
      } },
    "Cantante Famosa": { tag: "r",
      blocco: {
        ok: ["Quaranta casse di strumenti per il concerto. I soldati aprono le prime dieci, {A} viaggia nell'undicesima.",
          "I soldati vogliono una canzone. {A} canta, la coda canta, e i ricercati passano dietro il coro a testa bassa."],
        perde: ["{A} chiama i fan, e in cinquemila travolgono il blocco. Nox mette una taglia su quella voce: concerti finiti."],
        ferito: ["I fan riconoscono {A} e buttano giù le transenne. Il blocco è superato, ma nella ressa si rompe una costola."],
        male: ["Il pullman del tour ha il nome di {A} sulla fiancata, alto un metro. I soldati hanno un bersaglio, e sparano."]
      },
      interrogatorio: {
        ok: ["Quarantamila persone hanno sentito cantare {A}, quella notte. Era un disco, dietro un telo, e Nox non lo sa.",
          "In camerino {A} si tocca la gola e scrive: «Devo riposare la voce». Al quarto biglietto i soldati se ne vanno."],
        perde: ["Un tecnico confessa: quella notte la voce era registrata. {A} esce dal retro, e non sale più su un palco."],
        ferito: ["{A} tiene un acuto finché i vetri scoppiano e i soldati scappano. Una scheggia apre un taglio nel braccio."],
        male: ["Quella notte {A} lasciò il palco per un'ora: «guasto tecnico». Nox ha ancora il biglietto in tasca, e spara."]
      } },
    "Calciatore Famoso": { tag: "r",
      blocco: {
        ok: ["Il capitano ha il numero di {A} tatuato sul braccio. Non apre la borsa, chiede solo un gol domenica.",
          "{A} calcia un sasso contro l'allarme di un'auto, a cinquanta metri. I soldati corrono là, la sbarra è libera."],
        perde: ["Nella ressa dei tifosi, al blocco, una borsa si apre: c'è il costume. {A} fugge, e in campo non torna più."],
        ferito: ["{A} corre più dei soldati e salta la transenna. Dall'altra parte, però, cede il ginocchio già operato."],
        male: ["Un tifoso urla il nome di {A}, e tutti si voltano. Si volta anche Nox, dal tetto, e il raggio parte."]
      },
      interrogatorio: {
        ok: ["Quella notte {A} era in campo e ha segnato all'ultimo minuto. Il soldato che fa le domande era in curva.",
          "Gli uomini di Nox sono in quattro. Fuori sessantamila tifosi aspettano {A}, e cominciano a chiamare. ¦ I quattro non li fanno aspettare."],
        perde: ["{A} doveva avere una gamba rotta, ma quella notte l'eroe correva. Nox lo dice in televisione: carriera finita."],
        ferito: ["«Vediamo se è un eroe», dice Nox, e colpisce al ginocchio. {A} va giù come chiunque, e il sospetto passa."],
        male: ["Quella notte {A} lasciò il campo a metà partita. Nox era in tribuna, e il colpo arriva prima della scusa."]
      } },
    "Sosia di una Rockstar": { tag: "r",
      blocco: {
        ok: ["Il capitano crede di avere davanti la vera rockstar e si fa firmare il casco. {A} firma, e la sbarra si alza. ¦ Adesso è un casco rovinato.",
          "I soldati scoprono che la rockstar è una copia. Ridono così tanto che non aprono la borsa di {A}."],
        perde: ["La parrucca resta impigliata nella sbarra, e sotto c'è un volto che Nox cerca. {A} fugge: niente più serate."],
        ferito: ["{A} si tuffa sulla folla dal furgone, come la vera rockstar. Passa le transenne, ma un polso si rompe."],
        male: ["La vera rockstar ha insultato Nox in diretta. {A} grida di essere una copia, ma i soldati sparano da lontano."]
      },
      interrogatorio: {
        ok: ["Quella notte {A} cantava a un matrimonio: c'è un video di tre ore. Nox ne guarda dieci minuti, e ci crede. ¦ Gli sposi non sono mai arrivati in fondo.",
          "Nox vuole {A}, ma alla gara dei sosia ci sono undici rockstar identiche. I soldati non sanno chi portare via."],
        perde: ["Durante l'attacco l'eroe ha perso un tatuaggio finto. Nox lo appoggia sul braccio di {A}, e bisogna sparire."],
        ferito: ["Nox ha un conto aperto con la rockstar vera. Quando capisce che {A} è la copia, il braccio è già rotto."],
        male: ["«Quella notte cantavo», dice {A}. «Canti adesso», risponde Nox. Due note stonate, poi il raggio nero."]
      } },
    "Attore di Soap Opera": { tag: "",
      blocco: {
        ok: ["Il capitano non perde una puntata e vuole sapere chi muore nel finale. {A} glielo dice, e la sbarra si alza. ¦ Muore il gemello.",
          "{A} sviene a comando da dodici stagioni. Crolla davanti ai soldati, e passa il blocco in ambulanza."],
        perde: ["Il manifesto della serie è accanto a quello dei ricercati: stessi occhi. {A} fugge, e non torna sul set."],
        ferito: ["{A} salta da un furgone in corsa ed evita il blocco. In televisione lo faceva la controfigura: braccio rotto."],
        male: ["{A} mente al soldato con gli occhi lucidi e la voce rotta. Ma lui quella scena l'ha già vista, e spara."]
      },
      interrogatorio: {
        ok: ["«Dov'era quella notte?» Sul set, dice {A}, e sei colleghi confermano. Fingere, insieme, è il loro lavoro.",
          "I soldati sentono che {A} nasconde qualcosa. Confessa un amante, in lacrime: è la trama della terza stagione."],
        perde: ["Una collega gelosa racconta a Nox chi mancava dal set, quella notte. {A} fugge, e la serie chiude per sempre."],
        ferito: ["Il pugno del soldato non è di scena e rompe la mascella. {A} non esce dalla parte, e i soldati escono dal set."],
        male: ["Nox fa ripetere la risposta tre volte. {A} piange sempre alla stessa parola, come da copione, e lui spara."]
      } },
    "Statua Vivente": { tag: "",
      blocco: {
        ok: ["Un camion porta via otto statue dal museo. I soldati ne contano nove, incolpano l'elenco, e {A} passa.",
          "Arriva una pattuglia. {A} sale su un piedistallo vuoto e non respira. Ci si appoggiano, fumano, e vanno via."],
        perde: ["Un soldato si appoggia alla statua e sente battere un cuore. {A} scappa, e ora Nox fa controllare ogni statua."],
        ferito: ["Un soldato spegne la sigaretta sulla mano della statua. {A} non si muove: ustione profonda, ma se ne vanno."],
        male: ["{A} non batte ciglio sotto i fari. Ma lì non c'è mai stata una statua: un soldato lo sa, e prende la mira."]
      },
      interrogatorio: {
        ok: ["Nox interroga la piazza, uno per uno. Alla statua non chiede niente, e {A} ascolta tutti i nomi che cerca.",
          "Il soldato ripete la domanda, {A} resta di pietra. Un passante gli spiega che serve una moneta. ¦ Paga, riceve un inchino e se ne va."],
        perde: ["Dal luogo dell'attacco partono impronte d'argento, fino alla piazza. {A} lascia il piedistallo per sempre."],
        ferito: ["Un soldato spinge giù la statua per vedere se è vera. {A} cade senza aprire le braccia: spalla rotta."],
        male: ["Nelle foto di quella notte il piedistallo è vuoto. Ora {A} è lì, in posa, e il raggio non può sbagliare."]
      } },
    "Mascotte del Supermercato": { tag: "",
      blocco: {
        ok: ["Un soldato ordina al pupazzo di togliersi la testa. Due bambini scoppiano a piangere, e {A} passa così com'è.",
          "Nel pupazzo c'è posto per due. {A} ci nasconde la ragazza che i soldati cercano, saluta tutti e passa."],
        perde: ["I soldati strappano la testa al pupazzo e fanno una foto. {A} salta il muro, ma ormai quel volto è ovunque."],
        ferito: ["Un soldato prova la gommapiuma con la punta del coltello. La lama trova una spalla, e {A} continua a salutare."],
        male: ["I soldati gridano di fermarsi, o sparano. Dentro la testa di gommapiuma {A} non sente, e fa un altro passo."]
      },
      interrogatorio: {
        ok: ["Quella notte la mascotte era al supermercato, l'hanno vista tutti. Che dentro non ci fosse {A}, nessuno lo sa.",
          "I soldati interrogano cassieri e magazzinieri. Al grosso pollo in fondo nessuno chiede niente: dentro c'è {A}."],
        perde: ["Nell'armadietto ci sono due costumi. Uno è da pollo, l'altro no: {A} scappa dal magazzino e non torna più."],
        ferito: ["Nox tira un pugno al pupazzo per sapere se è vuoto. Dentro c'è {A}, con due costole rotte, e non fa un suono."],
        male: ["{A} scappa tra gli scaffali con due zampe di gommapiuma ai piedi. Nox non corre nemmeno: prende la mira."]
      } },
    "Wrestler Mascherato": { tag: "",
      blocco: {
        ok: ["Nessun tifoso ha mai visto il volto di {A}. Basta togliersi la maschera, e passa una persona qualunque.",
          "Nella borsa di {A} ci sono sei maschere da ring e una da eroe. Il soldato le prova tutte, e non nota niente."],
        perde: ["«Giù la maschera, o non passa nessuno.» {A} se la toglie per la coda, e dieci telefoni riprendono quel volto."],
        ferito: ["Il capitano vuole una prova. {A} si lancia di schiena dalla camionetta: costola rotta, ma la sbarra si alza. ¦ Ha chiesto il bis."],
        male: ["Nox ha vietato le maschere. {A} non toglie la sua da undici anni. I soldati contano fino a tre, e sparano."]
      },
      interrogatorio: {
        ok: ["I soldati entrano in palestra per {A}. Sul ring nove colossi con la stessa maschera si voltano insieme. ¦ Le domande possono aspettare.",
          "Quella notte un amico ha lottato con la maschera di {A}. Tremila tifosi giurano che era l'originale."],
        perde: ["L'eroe ha steso un soldato con una mossa tutta sua. Nox la ritrova sul manifesto di {A}: carriera finita."],
        ferito: ["Nox sale sul ring per vedere se {A} è un eroe. Perdere bene è un mestiere: spalla rotta, sospetto caduto."],
        male: ["Sul ring i colpi sono finti, e chi cade si rialza. Nox sale tra le corde e colpisce davvero: {A} resta giù."]
      } },
    "Conduttore del Telegiornale": { tag: "",
      blocco: {
        ok: ["Il soldato non guarda i documenti: ascolta la voce. È quella del telegiornale di ogni sera, e {A} passa.",
          "Dal furgone della televisione {A} annuncia in diretta un attacco al porto. Mezzo blocco corre là, e si passa."],
        perde: ["Al blocco c'è un televisore acceso: un collega legge il nome di {A} tra i ricercati. Non resta che la fuga."],
        ferito: ["Al megafono {A} annuncia che la guerra è finita. I soldati esitano, l'auto passa, ma un colpo apre un braccio."],
        male: ["Sciarpa, cappello, occhiali scuri. {A} dice soltanto «buonasera», come ogni sera, e i soldati aprono il fuoco."]
      },
      interrogatorio: {
        ok: ["La notte dell'attacco {A} era in onda, senza una pausa. Nox lo sa bene: guardava per sentir parlare di sé.",
          "Nox fa le domande e {A} legge le risposte sullo schermo dietro di lui. Le scrive la redazione, riga per riga."],
        perde: ["In diretta arriva una notizia: il nome dell'eroe. {A} legge il proprio, posa i fogli ed esce per sempre."],
        ferito: ["Nox fa esplodere le luci dello studio: un eroe reagirebbe. {A} legge fino in fondo, ma una spalla brucia."],
        male: ["La notte dell'attacco, al posto di {A}, c'erano tre ore di musica. Nox le ha ascoltate tutte, e ora spara."]
      } },
    "Cosplayer di Supereroi": { tag: "",
      blocco: {
        ok: ["Quaranta finti eroi vanno alla fiera del fumetto. I soldati ridono e aprono. Un costume è vero, quello di {A}.",
          "Il soldato tira la stoffa: colla, gommapiuma, cuciture storte. Sotto quel costume finto {A} porta il vero."],
        perde: ["Un soldato fotografa il costume di {A} per i figli. Nox ci vede il segno del suo raggio, e la caccia comincia."],
        ferito: ["La spada di plastica sembra vera, e un soldato colpisce. {A} ha un braccio rotto, lui si scusa e apre."],
        male: ["Nox ha ordinato di sparare agli eroi. {A} arriva in costume, e non fa in tempo a dire che va a una fiera."]
      },
      interrogatorio: {
        ok: ["I soldati portano via il costume più bello dell'armadio. A {A} resta quello vero, col cartellino: venti euro. ¦ Trattabili.",
          "Alle pareti ci sono cento foto dell'eroe. {A} mostra ago, stoffa e modelli: per i soldati è solo una mania."],
        perde: ["La giuria della fiera premia {A}: «Costume identico all'originale». Lo pensa anche Nox, e resta solo la fuga."],
        ferito: ["«Se è finta si rompe», dice Nox, e colpisce {A} sulla corazza. È cartone davvero: due costole rotte."],
        male: ["Venti costumi sanno di colla, uno di fumo. Nox lo porge a {A}: «Lo metta». Poi accende il raggio."]
      } },
    "Sindaco": { tag: "r",
      blocco: {
        ok: ["{A} arriva alla sbarra con la fascia tricolore e duemila cittadini dietro. I soldati sono dodici, e la alzano.",
          "Sotto il blocco passa una galleria che tutti hanno dimenticato. La chiave è nel cassetto di {A}, in Comune."],
        perde: ["{A} ordina ai vigili di togliere i blocchi, e mezza città si salva. Nox mette quel volto in cima ai ricercati."],
        ferito: ["{A} si mette tra i fucili e la folla. Parte un colpo e prende un braccio, poi il capitano ordina di fermarsi."],
        male: ["{A} va al blocco con la fascia tricolore, per trattare. Per chi la porta Nox ha dato un ordine solo: sparare."]
      },
      interrogatorio: {
        ok: ["{A} apre il verbale di quella notte: sei ore di consiglio comunale su una rotonda. I soldati ci credono. ¦ Nessuno inventerebbe una cosa simile.",
          "I soldati vogliono parlare a porte chiuse. {A} apre la finestra sulla piazza piena: le domande durano poco."],
        perde: ["Nox minaccia di bruciare un quartiere. {A} si dimette in piazza, davanti a lui, e il quartiere resta in piedi."],
        ferito: ["Il raggio spezza il balcone del municipio e {A} cade di un piano. Braccio rotto, ma Nox non ha una risposta."],
        male: ["La notte dell'attacco mille persone hanno chiamato il sindaco, e {A} non rispondeva. Nox capisce, e spara."]
      } },
    "Modella delle Pubblicità": { tag: "",
      blocco: {
        ok: ["Tra i trenta abiti per le foto c'è il costume da eroe. «Va di moda», dice {A}, e il soldato ci crede.",
          "Il manifesto di {A} copre un palazzo intero. Al blocco nessuno chiede i documenti: chiedono una foto."],
        perde: ["Nox stampa una taglia sui manifesti di {A}. Sono già su ogni autobus, e con quel volto non si esce più."],
        ferito: ["{A} sale sull'impalcatura del proprio manifesto e scavalca il blocco. Un'asse cede: polso rotto, ma è fatta."],
        male: ["{A} alza il bavero e abbassa gli occhi. Dietro, sul muro, la stessa faccia sorride ai soldati. Sparano."]
      },
      interrogatorio: {
        ok: ["«Sorrida», ordina Nox, e cerca la bugia. {A} fa lo stesso sorriso da dieci anni, e non ci si legge niente.",
          "Quella notte {A} posava in studio: ottocento scatti, tutti con l'orario. I soldati li scorrono, e ci credono."],
        perde: ["Per contratto {A} non può avere un graffio. Nox ne conta sei, dell'attacco: niente più foto, solo la fuga."],
        ferito: ["«Fermi tutti e nessuna paura»: {A} posa così da anni. La lama di Nox apre una guancia, e il volto non cambia."],
        male: ["Nel manifesto nuovo, sotto la giacca di {A}, spunta il costume. È alto sei metri: lo vede anche Nox, e spara."]
      } },
    "Disoccupato sul Divano": { tag: "",
      blocco: {
        ok: ["«Vado a un colloquio di lavoro», dice {A}. Il soldato legge il curriculum, due righe, e alza la sbarra. ¦ «Buona fortuna», e lo pensa davvero.",
          "Niente ufficio, niente tessere, niente orari: nei computer di Nox {A} non esiste, e la sbarra si alza."],
        perde: ["«Che lavoro fa?» Il silenzio insospettisce, e i soldati aprono lo zaino. {A} fugge, nome e costume restano lì."],
        ferito: ["Dopo mesi di divano {A} corre per trecento metri e aggira il blocco. Ce la fa, ma un tendine si strappa."],
        male: ["«Dove sta andando?» {A} non ha un lavoro, un orario, una scusa per stare in strada. I soldati aprono il fuoco."]
      },
      interrogatorio: {
        ok: ["«Dov'era quella notte?» {A} indica il divano: c'è un'impronta profonda, della misura giusta. Ai soldati basta. ¦ Un alibi di tre cuscini.",
          "I soldati cercano un eroe e trovano {A}: tuta, briciole, telecomando. Cancellano il nome e vanno via."],
        perde: ["I soldati alzano un cuscino e trovano la maschera. {A} salta dal balcone: a quel divano non si torna più."],
        ferito: ["I soldati ribaltano il divano con {A} sopra. Il polso si rompe, ma chi sta lì da mesi non può essere un eroe."],
        male: ["«Un collega, un capo: chi può confermare?» {A} non ha né l'uno né l'altro. Nox ha già finito, e spara."]
      } },
    "Studente Fuori Corso": { tag: "",
      blocco: {
        ok: ["{A} mostra il libretto: undici anni, quattro esami. Il capitano lo rilegge, sospira e alza la sbarra. ¦ Ha un figlio uguale.",
          "In undici anni {A} ha girato ogni cantina dell'università. Una ha una porta che dà sulla via oltre il blocco."],
        perde: ["La tessera è scaduta, e i soldati aprono lo zaino di {A}. Sotto i libri c'è il costume: niente più università."],
        ferito: ["Gli studenti in corteo spingono le transenne, con {A} in prima fila. Cede il blocco, e anche una clavicola."],
        male: ["«Vado a dare un esame», dice {A}. «Quale?» chiede il soldato. La risposta arriva tardi, i colpi no."]
      },
      interrogatorio: {
        ok: ["I soldati chiedono di {A} ai professori. Nessuno ha mai sentito quel nome: pensano a un errore e vanno via.",
          "{A} sa parlare venti minuti di una cosa che non ha studiato. I soldati prendono appunti e ringraziano. ¦ Voto: diciotto."],
        perde: ["I coinquilini cedono: quella notte la stanza era vuota. {A} scende dalla grondaia, e la laurea non arriverà."],
        ferito: ["{A} mostra undici anni di esami mai dati. I soldati ridono e rompono il naso: un eroe, dicono, li finisce."],
        male: ["«Quella notte studiavo», dice {A}. Nox prende il libro: è ancora nella plastica. Niente secondo appello."]
      } },
    "Campionessa Olimpica": { tag: "",
      blocco: {
        ok: ["Tra la sbarra e il primo vicolo ci sono cento metri. {A} li corre prima che i soldati alzino i fucili.",
          "I soldati vogliono vedere la medaglia d'oro. {A} la fa passare di mano in mano, e nessuno apre la borsa."],
        perde: ["{A} salta una sbarra di due metri con un bambino in braccio. Ci riesce una persona sola, e Nox sa il nome."],
        ferito: ["{A} aggira il blocco correndo sui binari, e nessuno tiene il passo. All'ultimo scambio una caviglia si rompe."],
        male: ["La faccia di {A} è sulle scatole dei cereali. Il soldato al blocco ha fatto colazione con quelli, e spara."]
      },
      interrogatorio: {
        ok: ["«Dov'era quella notte?» In pista. L'allenatore di {A} ha un quaderno coi tempi di ogni giro: tutto vero.",
          "Nox cerca chi ha battuto in velocità i suoi droni. {A} corre contro uno di loro, e perde apposta. ¦ Mai perso così bene."],
        perde: ["Nox confronta la corsa dell'eroe coi video delle Olimpiadi: è identica. {A} lascia la medaglia e sparisce."],
        ferito: ["«Corra», ordina Nox. Per non farsi scoprire {A} cade apposta al terzo passo, e la clavicola si rompe davvero."],
        male: ["Quella notte l'eroe ha corso tre chilometri in otto minuti. Nel libro dei record Nox trova {A}. Poi spara."]
      } },
    "Ex Detenuto": { tag: "",
      blocco: {
        ok: ["Il soldato alla sbarra ha diviso la cella con {A} per tre anni. Non dice una parola, guarda altrove e apre.",
          "In carcere {A} ha imparato a contare i passi delle guardie. Quattordici, poi si voltano: ne bastano dieci."],
        perde: ["Le impronte di {A} sono in archivio da anni, e sono quelle dell'eroe. Il lettore suona: bisogna sparire."],
        ferito: ["{A} butta la giacca sul filo spinato e scavalca, come in carcere. La stoffa è sottile: palmo tagliato a fondo."],
        male: ["Sullo schermo del blocco esce il nome di {A}: rapina, quattro anni. Il soldato non legge altro, e spara."]
      },
      interrogatorio: {
        ok: ["Cinque ore di domande, una lampada negli occhi. {A} ha passato anni peggiori: tace, e alla fine aprono.",
          "{A} ha l'obbligo di firma in questura, e quella notte la firma c'è. L'ha messa un vecchio amico falsario."],
        perde: ["«Un nome, e cancello il tuo passato.» {A} tace, e Nox manda in onda la vecchia foto segnaletica."],
        ferito: ["«Chi difende uno come te?» Un soldato colpisce {A} alle costole. Una si rompe, il silenzio no."],
        male: ["Nox promette la libertà a chi gli dà l'eroe. Un vecchio compagno di cella indica {A}, e il raggio nero parte."]
      } },
    "Mago da Palcoscenico": { tag: "",
      blocco: {
        ok: ["Il soldato apre il baule: vuoto. Il costume di {A} è dietro lo specchio, dove di solito sta la colomba.",
          "I soldati chiudono {A} nella camionetta, in manette. Quando riaprono, ci sono soltanto le manette."],
        perde: ["Un soldato tira un fazzoletto dalla manica di {A}: rosso, giallo, blu, poi la maschera. Fine degli spettacoli."],
        ferito: ["{A} si sloga un pollice e sfila le manette, senza trucco. Quando i soldati si voltano, la camionetta è vuota."],
        male: ["Un baule pieno di doppi fondi insospettisce i soldati. Nell'ultimo c'è il costume, e per {A} è finita."]
      },
      interrogatorio: {
        ok: ["Sul tavolo c'è la foto dell'eroe. {A} parla, muove le mani, e i soldati ripartono con un fante di cuori. ¦ Se ne accorgono in caserma.",
          "Quella notte {A} era in un baule chiuso, davanti a trecento persone. Che fosse vuoto, non lo sa nessuno."],
        perde: ["L'assistente parla: quella notte il baule era vuoto. {A} sparisce davvero, e i manifesti vengono strappati."],
        ferito: ["{A} fa sparire la maschera in una fiammata, davanti ai soldati. Il trucco riesce, le dita sono bruciate."],
        male: ["Tutti guardano la mano che si muove. Nox guarda l'altra, dove {A} ha la maschera, e il raggio chiude lo show."]
      } }
  },

  // ---------------- quando il posto è vuoto ----------------
  senza: {
    attacco: {
      ok: ["Un autobus brucia di traverso sul viale. Senza poteri, {A} rompe il vetro col martelletto e fa uscire tutti.",
        "I soldati di Nox avanzano sulla piazza. {A} non ha poteri: suona l'allarme della metro e la folla corre di sotto.",
        "Il palazzo cede e {A} non può reggerlo. Può bussare a ogni porta, però: quando crolla, dentro è vuoto.",
        "Senza poteri, {A} si mette alla guida di un camion e lo lascia di traverso: i blindati di Nox restano fuori."],
      ferito: ["Senza poteri, {A} si butta su un passante mentre crolla la facciata: due vite salve, tre costole rotte.",
        "{A} affronta un soldato di Nox a mani nude. Vince, ma il calcio del fucile lascia una spalla fuori posto.",
        "La vetrina esplode verso la gente. {A} non ha un potere per fermarla: ha la schiena, e usa quella.",
        "{A} tiene aperta a mano la porta del vagone finché escono tutti. Poi la porta si chiude su due dita."]
    },
    scontro: {
      ok: ["Nox alza la mano e {A} non ha poteri. Ha un estintore: una nuvola bianca, tre secondi, una finestra aperta.",
        "Senza poteri contro Nox, {A} colpisce il tubo del gas e accende la fuga. Nox deve arretrare, e basta.",
        "Nox cerca un eroe e trova {A} tra la folla, a mani vuote. Lo sguardo passa oltre. ¦ Mai sentirsi così inutili, e così salvi.",
        "{A} non può battere Nox, quindi corre dove la strada è già crepata. È Nox, che pesa il doppio, a cadere di sotto."],
      ferito: ["Nox lancia {A} contro un'auto come si lancia una giacca. Un polso rotto, e la voglia di alzarsi lo stesso.",
        "Senza poteri, {A} para il colpo di Nox con una porta di ferro. La porta si piega, il braccio pure.",
        "Il raggio nero manca {A} e prende il muro. I mattoni no, quelli non mancano: una spalla e la testa.",
        "{A} salta dal secondo piano per non farsi prendere da Nox. La strada è dura: caviglia rotta, ma strada libera."],
      male: ["Nox chiede a {A}: «Dov'è il tuo potere?». Non c'è risposta. Non c'è nemmeno un secondo colpo.",
        "Per far scappare la gente {A} si mette davanti a Nox, a mani vuote. Si salvano tutti gli altri.",
        "Senza un potere, contro Nox resta il coraggio. Dura quattro secondi, e {A} cade a testa alta.",
        "Il raggio nero attraversa la strada e {A} non ha niente per fermarlo. Quando torna il silenzio, manca un eroe."]
    },
    ostaggi: {
      ok: ["Nessuno copre le spalle a {A}. Allora stacca la corrente alla banca e fa uscire gli ostaggi a mano, nel buio.",
        "{A} entra dal condotto senza nessuno al fianco e apre la porta di servizio: gli ostaggi escono in fila, zitti.",
        "Serve una distrazione e {A} è senza spalla. Un sasso, un allarme d'auto, due soldati in meno alla porta.",
        "{A} si consegna al posto di una donna incinta. Poi, dentro, slega gli altri ostaggi uno alla volta."],
      ferito: ["Senza nessuno a coprire la porta, {A} porta fuori gli ostaggi e prende una botta alla nuca dall'ultimo soldato.",
        "{A} tiene aperta da dentro la porta blindata. Gli ostaggi passano tutti, il gomito resta schiacciato.",
        "Nessuno avvisa {A} del soldato sulle scale. Volano giù in due e si rialza solo un eroe, con una gamba che trema.",
        "Gli ostaggi sono fuori. {A} scende dopo di loro, al buio, e manca un gradino: caviglia rotta."],
      male: ["{A} fa uscire gli ostaggi e resta in coda. Nessuno, fuori, sa che dentro c'è ancora qualcuno.",
        "Un soldato arriva alle spalle di {A}. Una spalla serve a questo, a gridare «dietro di te». Non grida nessuno.",
        "{A} entra a trattare e i soldati chiudono la porta. Fuori non c'è nessuno che verrà a riaprirla.",
        "Due porte da sorvegliare e un paio d'occhi. {A} sceglie la sinistra. I soldati entrano da destra."]
    },
    trappola: {
      ok: ["Nessuno sa che {A} è sotto le macerie. Un tubo, una pietra, tre colpi e una pausa: dopo un'ora qualcuno risponde.",
        "L'acqua sale nella cella e non viene nessuno. {A} aspetta che arrivi al soffitto: lassù la grata si svita a mano.",
        "Senza aiuto, {A} smonta la branda della cella e fa leva sui cardini. Tre ore, e la porta è per terra.",
        "Il tunnel è bloccato e {A} non ha chi scavi da fuori. Allora segue l'aria fresca, e l'aria sa la strada."],
      ferito: ["Nessuno viene a sollevare la trave. {A} si sfila da sotto senza aiuto, e una costola non la perdona.",
        "{A} passa dalla grata tagliata a metà. Fuori è libertà, ma il ferro ha lasciato un taglio lungo sul fianco.",
        "{A} rompe il vetro della cella a gomitate. Al quinto colpo cede il vetro, al quarto aveva ceduto il gomito.",
        "Una notte intera nel pozzo prima di risalire a mani nude. {A} esce all'aria con le dita spaccate."],
      male: ["{A} batte sul tubo per ore. Il segnale è chiaro, forte, perfetto. Fuori non c'è nessuno ad ascoltarlo.",
        "L'acqua arriva al soffitto del tunnel prima di chiunque altro. Per {A} non è venuto nessuno.",
        "Le macerie si assestano con un colpo sordo. Qualcuno avrebbe dovuto cercare {A}, ma non sapeva dove.",
        "La cella ha una serratura sola e la chiave è fuori. {A} aspetta una voce nel corridoio. Arriva quella di Nox."]
    },
    caccia: {
      ok: ["Senza un covo, {A} si stende tra i feriti in ospedale. I droni contano i letti, non le facce.",
        "I droni cercano chi si nasconde. {A}, senza un posto dove andare, cammina in mezzo agli sfollati e passa.",
        "{A} non ha un covo: salta su un merci in corsa e resta lì. I droni battono la città, il treno ne è fuori.",
        "Le pattuglie chiudono il quartiere. {A} si infila sotto un camion loro e gira la città aggrappandosi al telaio."],
      ferito: ["Senza un covo, {A} passa ore immobile su un cornicione. I droni se ne vanno, la schiena non si raddrizza più.",
        "Un drone illumina il tetto. {A} si cala dalla grondaia, che si stacca a metà: due piani, una gamba.",
        "{A} si nasconde nel canale fino al collo finché passano le pattuglie. Ne esce con la febbre e le mani blu.",
        "Un cane delle pattuglie fiuta {A} dietro un muretto. La fuga riesce, con un morso al polpaccio."],
      male: ["La luce di un drone, poi dieci. {A} corre da un portone all'altro, e sono tutti chiusi.",
        "{A} non ha un posto dove sparire. Nox non deve nemmeno cercare: basta aspettare che finiscano le strade.",
        "Ogni eroe ha un buco dove passare la caccia. {A} ha una panchina, e sopra la panchina c'è un drone.",
        "I sensori leggono il calore di un corpo in mezzo alla piazza vuota. Un punto rosso, ed è {A}."]
    },
    assalto: {
      ok: ["I soldati cercano il covo di {A}, che non c'è più. Sfondano una porta vuota mentre {A} è già tre strade più in là.",
        "Senza un covo da difendere, {A} colpisce i camion dei soldati mentre sono dentro a cercare. Tornano a piedi.",
        "Circondano l'isolato sbagliato. {A} non ha un covo, e per una volta non avere niente è la difesa migliore.",
        "I soldati lanciano l'assalto e {A} non ha muri: ha la metropolitana, sei uscite e due minuti di vantaggio."],
      ferito: ["Senza muri attorno, {A} si ripara dietro un'auto. I colpi dei soldati la passano: una scheggia nel braccio.",
        "Assalto in mezzo alla strada: {A} esce dal cerchio sfondando una vetrina, con i vetri addosso.",
        "I soldati arrivano da tre lati. {A} prende il quarto, che è un muro alto: su ci va, giù ci cade male.",
        "Niente porta da sbarrare: {A} tiene i soldati in fondo a un vicolo finché può. Finché cede il ginocchio."],
      male: ["I soldati chiudono la piazza da ogni lato. {A} cerca una porta con gli occhi, una qualunque. Non ce n'è.",
        "Senza un covo si dorme dove capita. I soldati di Nox trovano {A} prima che si svegli.",
        "Senza un covo {A} si ferma con le spalle al fiume. I soldati di Nox hanno anche le barche.",
        "Allo scoperto {A} resiste un'ora intera. I soldati di Nox hanno tutta la notte."]
    },
    blocco: {
      ok: ["Il volto di {A} è su ogni schermo. Allora passa sotto il posto di blocco, nelle fogne, con l'acqua alla vita.",
        "Senza un nome da mostrare, {A} si stende sulla barella di un'ambulanza. Nessuno controlla chi sta morendo.",
        "Al posto di blocco un uomo riconosce {A} e capisce. Fa cadere la spesa, i soldati si voltano. Basta quello.",
        "{A} non ha più documenti validi. Aspetta il cambio della guardia, quei dodici secondi, e attraversa."],
      ferito: ["I soldati riconoscono {A} al primo sguardo. La corsa finisce oltre il filo spinato, ma il filo si fa sentire.",
        "Senza documenti si passa dal tetto. {A} salta tra due palazzi, arriva con le mani e poi col mento.",
        "{A} forza il posto di blocco su un furgone rubato. Passa il furgone, e una spalla paga la sbarra.",
        "Una guardia afferra {A} per il braccio: «Tu sei…». Lo strattone libera il braccio e lo fa uscire dalla spalla."],
      male: ["«Documenti». {A} non ne ha più, ha solo una faccia che conoscono tutti. La guardia fa un cenno a Nox.",
        "Lo schermo sopra il posto di blocco mostra {A}. Sotto lo schermo c'è {A}. I soldati guardano su, poi giù.",
        "In coda qualcuno sussurra il nome di {A}, con ammirazione. È l'ultima cosa che doveva succedere.",
        "Senza un'altra vita da mostrare, {A} prova a correre. Il posto di blocco è fatto proprio per chi corre."]
    },
    interrogatorio: {
      ok: ["Tutti sanno chi è {A}. Gli uomini di Nox fanno domande a un quartiere intero, e un quartiere intero non sa niente.",
        "Gli uomini di Nox arrivano dove lavorava {A}. Trovano una sedia vuota e un caffè ancora caldo. ¦ Freddo, tra poco.",
        "Senza una vita di copertura, {A} risponde con la verità: «Sì, sono io». Poi spegne la luce, ed è già sul tetto.",
        "Nox fa domande e {A} parla, parla, contando i passi della guardia. Al decimo, la finestra è libera."],
      ferito: ["Senza un alibi, le domande a {A} le fanno con le mani. Un occhio chiuso, la bocca anche: nessun nome.",
        "{A} non sa dire dov'era quella notte. Lo spintone contro il muro costa una costola, la fuga un'altra.",
        "Gli uomini di Nox legano {A} a una sedia. Per uscire bisogna rompere la sedia: ci va di mezzo un polso.",
        "«Ultima domanda». {A} risponde con una testata e salta dalla finestra. Primo piano, per fortuna: solo la caviglia."],
      male: ["«Che lavoro fa?». {A} non ha più niente da rispondere. Nox si toglie i guanti e chiude la porta.",
        "Nox posa sul tavolo una foto di {A} col costume. Non fa domande. Non gli servono più risposte.",
        "Senza una copertura, {A} inventa un nome. Nox lo cerca nell'elenco, con calma, fino all'ultima riga. Non c'è.",
        "L'indirizzo di {A} ormai ce l'hanno tutti. All'alba i soldati di Nox bussano una volta sola."]
    }
  },

  // ---------------- il finale (alba: chi vince non ha più il potere; elicottero: a zero sono ancora in più d'uno) ----------------
  finale: {
    alba: ["Nox sa che {A} non ha poteri e guarda altrove. È l'errore: una mano gli strappa il detonatore.",
      "Senza poteri, {A} trascina Nox nel fiume col detonatore. L'armatura va a fondo, il conto si ferma.",
      "«Senza potere non sei nessuno», dice Nox. {A} apre la mano: dentro c'è l'innesco della bomba. ¦ Sfilato mentre parlava.",
      "Restano sette secondi e {A} non ha poteri: ha le forbici di un elettricista e due fili. Sceglie il rosso. Silenzio.",
      "Il raggio nero non può spegnere un potere che non c'è: {A} arriva fino a Nox e gli strappa il detonatore.",
      "{A} non ha più poteri, ma ha la chiave di un caveau: ci chiude Nox, e da lì il detonatore non prende.",
      "Dietro {A}, che non ha più poteri, scende in strada tutta la città. I soldati di Nox contano, e abbassano i fucili.",
      "Senza poteri, {A} apre a mano la chiusa e allaga la galleria. Il conto si ferma a tre. Nox non risale."],
    elicottero: ["Il conto è a zero e non succede niente: {A} ha staccato la bomba, mentre ai soldati di Nox pensava {B}.",
      "A tenere fermo Nox è {B}. A strappargli il detonatore, un secondo prima dello zero, è {A}. La città riaccende le luci.",
      "Sul fondo della galleria arriva {A} e disinnesca la bomba. Sulle scale, a fermare i soldati, è rimasto chi poteva: {B}."]
  },

  // ---------------- gli eventi rari: {A} e {B} sono due persone ----------------
  eventi: {
    incontro: {
      intro: ["{B} vuole attaccare Nox subito. {A} vuole prima portare via la gente. Uno dei due piani esclude l'altro.",
        "C'è una mappa sola della bomba. {A} vuole bruciarla prima che la prenda Nox, {B} vuole seguirla. Volano i pugni.",
        "Qualcuno sta passando a Nox i nomi degli eroi. {B} ha una prova, e nella prova c'è {A}.",
        "{B} ha perso amici nell'ultimo attacco e accusa {A}: «Tu eri lì, e hai scelto di scappare».",
        "{B} vuole far saltare il ponte per fermare Nox. Sul ponte ci sono ancora persone, e {A} si mette in mezzo.",
        "Sul tetto della stazione {B} aspetta {A}: «Hai le cose migliori e le stai sprecando. Dammele, o me le prendo».",
        "Nox ha offerto un patto agli eroi: chi ne consegna uno vive. {A} e {B} lo hanno sentito tutti e due.",
        "{A} ha lasciato andare un soldato di Nox, e quel soldato ha portato gli altri. {B} vuole una risposta.",
        "Nox tiene prigioniera la sorella di {B}, e in cambio vuole {A}. {B} arriva sul tetto con le manette.",
        "{A} ha spento la radio per nascondersi, e la squadra di {B} è caduta aspettando aiuto. Adesso {B} vuole i conti.",
        "Resta una dose sola di antidoto al raggio nero. {B} la vuole usare subito, {A} la tiene per un ragazzo ferito.",
        "{B} tiene un generale di Nox sul bordo del tetto. {A} lo vuole vivo, perché sa dov'è la bomba.",
        "{A} ha promesso di coprire il fianco a {B}, e non c'era. {B} arriva con una ferita e una domanda sola.",
        "Nox manda a {B} un filmato: {A} entra nella sua torre, e ne esce senza un graffio. Serve una spiegazione."],
      ruba: {
        potere: ["Finisce a colpi. {B} ha un guanto strappato a Nox, di quelli che rubano i poteri: quello di {A} cambia padrone.",
          "{A} abbassa la guardia un attimo prima. {B} usa il guanto preso a Nox, e il potere passa da una mano all'altra.",
          "«Con quello posso fermarlo io», dice {B}. Il guanto rubato a Nox si accende, e {A} sente il potere andarsene.",
          "Lo scontro dura un minuto. Quando la polvere scende, il potere che era di {A} ce l'ha {B}, e lo prova contro un muro."],
        spalla: ["La spalla di {A} ha sentito i due piani e sceglie quello di {B}. Cambia parte, senza voltarsi.",
          "«Così ci farai ammazzare», dice la spalla a {A}. Raccoglie le sue cose e passa con {B}.",
          "Nello scontro crolla il tetto. {B} salva la spalla di {A}, e certe cose contano: da adesso combattono insieme.",
          "Volano parole che non si ritirano. Quando {A} si gira a cercare la spalla, è già accanto a {B}."],
        covo: ["{B} arriva al covo prima di {A} e cambia i codici. Da fuori si può solo bussare.",
          "Lo scontro lo vince {B} e si prende il covo di {A}, chiavi comprese: «Serve a chi ha un piano».",
          "{B} porta venti feriti nel covo di {A} e lo tiene. Con venti feriti dentro, nessuno può mandarli via.",
          "Mentre {A} porta via la gente, {B} si chiude nel covo. «Serve più a me», dice la radio."],
        identita: ["{B} si prende i documenti di {A}: nome, lavoro, lasciapassare. Da adesso, ai controlli, passa con quelli.",
          "{A} cade a terra e perde il portafoglio. {B} lo apre, guarda la foto e la cambia con la sua.",
          "{B} vince e si prende i documenti di {A}. Da domani quel nome, quella casa e quel lavoro sono di {B}.",
          "Lo scontro lo vince {B}, e in cambio del silenzio vuole i documenti di {A}. Tutti."]
      },
      guai: {
        potere: ["La spalla di {A} si mette in mezzo nel momento sbagliato. {B} ha il guanto di Nox pronto, e il potere passa di mano.",
          "«Attacca adesso!» grida la spalla. {A} attacca, ed è quello che {B} aspettava: il guanto di Nox prende il potere."],
        spalla: ["La spalla di {A} ha indicato la strada ai soldati, per paura. {B} la porta via con sé, prima che lo rifaccia.",
          "Nella lite la spalla di {A} scappa dalla parte sbagliata. {B} la trova per strada, e non la rimanda indietro."],
        covo: ["La spalla di {A} ha lasciato aperta la porta del covo. {B} entra, la chiude, e resta dalla parte buona.",
          "Per calmare le acque la spalla di {A} dice a {B} dov'è il covo. Mezz'ora dopo i codici sono cambiati."],
        identita: ["La spalla chiama {A} per nome e cognome, davanti a {B}. Un nome vero, di questi tempi, vale un lasciapassare.",
          "La spalla di {A} tiene i documenti nello zaino, lo zaino resta a terra. {B} lo raccoglie."]
      },
      difende: {
        potere: ["{B} fa un passo avanti, {A} usa il potere una volta sola, sul muro accanto. Il muro non c'è più. Il passo torna indietro.",
          "Il primo colpo lo tira {B}. Il secondo lo tira {A}, col potere, e un terzo colpo non serve.",
          "{B} attacca. {A} risponde col potere, ma si trattiene, e si vede: usato tutto, avrebbe fatto male.",
          "{B} alza i pugni. {A} mostra il potere, senza usarlo. Basta vederlo: {B} abbassa le mani e se ne va."],
        spalla: ["La spalla di {A} si mette tra i due: «Nox sta guardando, e sta ridendo». {B} abbassa i pugni.",
          "{B} prova ad arrivare alle spalle, ma alle spalle di {A} c'è qualcuno. È il suo mestiere.",
          "La spalla di {A} ha le prove che quella notte è andata diversamente. {B} legge, chiede scusa e se ne va.",
          "{B} si trova davanti in due, {A} e la spalla, fianco a fianco. I conti sono presto fatti."],
        fortuna: ["{B} sta per colpire {A} quando un drone di Nox illumina il tetto. Via, ognuno dalla sua parte, con le sue cose.",
          "{B} ha {A} a terra e la mano alzata. Poi, sotto, un bambino chiama aiuto, e corrono tutti e due.",
          "Il pavimento cede tra {A} e {B}. Restano ai due lati di un buco di sei metri. ¦ Discussione rimandata.",
          "{B} può prendersi ogni cosa di {A}. Poi guarda la città che brucia, e abbassa la mano."]
      },
      allea: ["{A} dice com'è andata davvero quella notte. {B} ascolta fino in fondo, poi tende la mano: fino a domani si combatte in due.",
        "Un raggio nero spacca il tetto tra {A} e {B}. Si salvano a vicenda, senza pensarci. Dopo, litigare non ha più senso.",
        "{A} ha metà del codice della bomba, {B} l'altra metà. Da soli non serve a niente: per ora si resta insieme.",
        "{B} ha una ferita e la nascondeva. {A} la vede, smette di gridare e la fascia. Per un po' si coprono le spalle.",
        "«Se cadi tu, tocca a me», dice {A}. «Lo stesso vale per me», dice {B}. È un patto, anche se non sembra.",
        "Portano fuori insieme gli ultimi del palazzo, {A} da una scala e {B} dall'altra. In cima si guardano: squadra."]
    },
    duello: {
      intro: ["Restano {A} e {B}. Nox è in fondo alla galleria con la bomba, e la galleria si sta chiudendo: ne passa uno.",
        "Il conto è agli ultimi minuti. Nox aspetta accanto alla bomba, e in piedi ci sono solo {A} e {B}.",
        "Nox ha chiuso tutte le strade tranne una. {A} e {B} la vedono insieme, ai due capi della città."],
      corsa: {
        con: ["I soldati lasciano passare {A}, che sul documento è una persona qualunque. {B} deve fare il giro dai tetti.",
          "Con i panni di tutti i giorni {A} attraversa tre posti di blocco. {B} combatte ancora al primo.",
          "Nessuno guarda {A} tra la gente in fuga. Tutti guardano {B}, e i soldati con loro."],
        senza: ["Il volto di {A} è su ogni schermo: niente trucchi, si corre. {B} si ferma a mostrare i documenti.",
          "{A} non ha più niente da nascondere e taglia dritto per il centro. {B} perde due minuti a cambiarsi.",
          "La gente riconosce {A} e apre la strada a braccia. {B} arriva quando si è già richiusa."]
      },
      scaletta: {
        prima: {
          con: ["{A} arriva davanti a Nox e non gli lascia il tempo di parlare: il potere strappa il detonatore. {B} spegne la bomba.",
            "Nox spara il raggio nero, {A} risponde col potere, tutto quello che resta. È Nox a cadere. {B} arriva nel silenzio."],
          senza: ["{A} non ha poteri e Nox lo sa. Non sa che ha già staccato i fili. {B} arriva e trova Nox che preme a vuoto.",
            "Senza poteri, {A} si butta su Nox e lo trascina lontano dalla bomba. A {B} restano otto secondi. Bastano."]
        },
        dopo: {
          con: ["Nox ha steso {B} e alza la mano per finire. Dal fondo della galleria {A} usa il potere, e quella mano non scende.",
            "{B} tiene fermo Nox finché può. È il tempo che serve a {A} per arrivare e usare il potere una volta sola, bene."],
          senza: ["{B} è a terra e Nox guarda solo lì. Alle sue spalle {A}, senza poteri, stacca la bomba filo per filo.",
            "Nox ha vinto contro {B} e si volta tardi. {A} ha in mano il detonatore, e non serve un potere per romperlo."]
        }
      },
      fine: ["Il conto si ferma. In città tornano le luci, una via alla volta, e tutti sanno il nome di {A}.",
        "La bomba è spenta e Nox è a terra. Fuori la gente aspetta notizie: la prima a uscire è la voce di {A}.",
        "{A} risale dalla galleria nella luce. La città è ancora lì, ammaccata e intera."]
    }
  },

  // ---------------- di riserva, quando l'oggetto ha già detto tutto ----------------
  ancora: {
    attacco: {
      ok: ["Un altro crollo, un'altra corsa: {A} sa già cosa fare, e la strada si svuota in tempo.",
        "I soldati di Nox tornano in piazza. {A} pure, e la gente ha il tempo di sparire."],
      ferito: ["{A} porta fuori l'ultima persona dal palazzo. L'ultimo pezzo di soffitto arriva insieme a loro.",
        "Un'esplosione sbatte {A} contro un'auto: orecchie che fischiano, una costola che non va."]
    },
    scontro: {
      ok: ["Nox cambia attacco, ma {A} ha imparato a leggergli le spalle: il colpo trova solo il muro.",
        "Nox colpisce tre volte. {A} è ancora in piedi alla quarta, e Nox deve andarsene."],
      ferito: ["{A} regge lo scontro con Nox, ma il pugno di metallo lascia il segno sulle costole.",
        "Il raggio nero passa a un dito da {A}: il potere resta, la pelle del braccio brucia."]
    },
    ostaggi: {
      ok: ["Altri ostaggi, un altro ingresso sul retro: {A} e la spalla si capiscono senza parlare.",
        "I soldati guardano la porta. {A} e la spalla passano dal tetto, e gli ostaggi escono di lì."],
      ferito: ["Gli ostaggi sono fuori, ma nella calca {A} vola giù per le scale: un ginocchio fuori uso.",
        "{A} fa da scudo all'ultimo ostaggio e si prende il calcio di un fucile sulla schiena."]
    },
    trappola: {
      ok: ["Un colpo sul tubo, uno di risposta: la spalla sa dove scavare e {A} rivede il cielo.",
        "La spalla arriva con la corda e con le bende: {A} esce dal pozzo e cammina già meglio."],
      ferito: ["La spalla tira fuori {A} dalle macerie, ma una gamba è rimasta sotto un minuto di troppo.",
        "{A} esce dal tunnel allagato tossendo acqua, con la mano della spalla stretta al polso e il polso gonfio."]
    },
    caccia: {
      ok: ["I droni ripassano sul covo. {A} spegne ogni luce, trattiene il fiato, e quelli vanno oltre.",
        "Un'altra pattuglia, un altro giro a vuoto: dal covo {A} sente i passi allontanarsi."],
      ferito: ["{A} chiude il covo appena in tempo davanti ai droni. La porta è pesante, la mano era ancora lì.",
        "Per non far vedere la luce {A} si muove al buio nel covo e cade dalle scale. I droni passano."]
    },
    assalto: {
      ok: ["I soldati riprovano dallo stesso lato e {A} ha già ammassato i mobili contro quella porta. Il covo tiene.",
        "{A} conosce ogni angolo del covo, i soldati no. Dopo un'ora sono loro a chiedere rinforzi."],
      ferito: ["Il covo regge all'assalto, ma una granata stordente lascia {A} con un orecchio che non sente.",
        "{A} difende l'ingresso del covo fino all'ultimo soldato. Una scheggia resta nella spalla."]
    },
    blocco: {
      ok: ["Stesso posto di blocco, stesse domande, stesse risposte: {A} passa, e respira solo dopo la curva.",
        "Il soldato riconosce {A} dalla volta prima: «Ancora lei? Vada». La copertura tiene."],
      ferito: ["Al posto di blocco qualcuno scappa e i soldati caricano la fila. {A} finisce sotto con un polso.",
        "{A} passa il controllo, ma il calcio di un soldato impaziente lascia un livido grande così."]
    },
    interrogatorio: {
      ok: ["Tornano con altre domande. {A} dà le risposte di prima, parola per parola, e chiudono il fascicolo.",
        "Gli uomini di Nox cercano una contraddizione per ore. {A} non ne lascia nemmeno una."],
      ferito: ["{A} non cambia versione, e gli uomini di Nox perdono la pazienza: un labbro spaccato, nessun nome.",
        "L'interrogatorio dura tutta la notte. {A} esce in piedi, con due dita rotte e il segreto intero."]
    }
  }
};

window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.superpoteri = {
  id: "superpoteri",
  posti: ["potere", "spalla", "covo", "identita"],   // nell'ordine dei 4 round del tema
  emergenze: {
    attacco: { posto: "potere", nome: "Il primo attacco", e: "🌆" },
    scontro: { posto: "potere", nome: "Faccia a faccia con Nox", e: "⚔️" },
    ostaggi: { posto: "spalla", nome: "Gli ostaggi", e: "🏦" },
    trappola: { posto: "spalla", nome: "In trappola", e: "🕳️" },
    caccia: { posto: "covo", nome: "La caccia", e: "🚁" },
    assalto: { posto: "covo", nome: "L'assalto al covo", e: "🚨" },
    blocco: { posto: "identita", nome: "Il posto di blocco", e: "🚧" },
    interrogatorio: { posto: "identita", nome: "L'interrogatorio", e: "🔎" }
  },
  primo: ["attacco"], notte: ["scontro", "trappola", "caccia", "blocco"], giorno: ["ostaggi", "assalto", "interrogatorio", "scontro"], diNotte: true,
  pesante: "", cura: "trappola",
  finale: "potere",   // chi resta alla fine ferma Nox grazie al suo potere (le frasi «finale» dell'oggetto)
  inc: { arma: "potere", comp: "spalla" },
  duello: { tipo: "resa", nome: "La resa dei conti", e: "💣", corsa: "identita", scaletta: "potere" },
  N: {"ok":{"A":0.9,"B":0.62,"C":0.34,"":0.3},"male":{"A":0.02,"B":0.1,"C":0.22,"":0.34},"ferito":0.1,"sale":0.035,"pesante":0.08,"rumore":2,"attSceso":0.5,"pesoBase":0.5,"pesoForza":0.08,"pesoAtt":0.45,"quanti":0.85,"grazia":2,"maledetta":1,"graziaPochi":3,"quantiDopo":0.8,"libero":0.25,"folla":8,"saleFolla":0.047,"chiude":0.65,"peso":{"pochi":{"potere":1.113,"spalla":0.932,"covo":1.091,"identita":1.104},"medi":{"potere":1.111,"spalla":1.018,"covo":1.061,"identita":1.051},"tanti":{"potere":1.004,"spalla":1.026,"covo":1.089,"identita":1.12}},"fasi":10,"eventi":{"incontro":0.34,"incDa":1,"incGiorni":1,"allea":0.2,"ruba":0.7,"difArma":0.06,"difComp":{"A":0.12,"B":0.06,"C":-0.12},"alleaOk":0.15,"alleaMale":0.06,"elicottero":0,"elDa":2,"elSpan":4,"vantaggio":1}},
  testi: {
    fasi: ["Meno 24 ore", "Meno 21 ore", "Meno 18 ore", "Meno 15 ore", "Meno 12 ore", "Meno 9 ore", "Meno 6 ore", "Meno 3 ore", "Meno 1 ora", "Meno 10 minuti"], fasiDuello: "Ultimi minuti", faseIcona: "💣",
    posto: { potere: "⚡ Potere", spalla: "🐕 Spalla", covo: "🏚️ Covo", identita: "🎭 Identità" },
    spiega: { attacco: "Nox colpisce la città: tocca ai superpoteri.", scontro: "Nox in persona trova gli eroi: tocca ai superpoteri.",
      ostaggi: "I soldati di Nox tengono degli ostaggi: tocca alle spalle.", trappola: "Gli eroi finiscono in trappola: tocca alle spalle tirarli fuori.",
      caccia: "Droni e pattuglie cercano gli eroi: tocca ai covi nasconderli.", assalto: "I soldati hanno trovato i covi: reggeranno?",
      blocco: "I soldati controllano chiunque passi: tocca alle identità segrete.", interrogatorio: "Nox vuole i nomi degli eroi: tocca alle identità segrete.",
      resa: "Nox è accanto alla bomba, lo ferma uno solo: decidono l'identità e il potere." },
    ok: "✅ {n} resta in piedi", cura: "💚 {n} guarisce", male: "💀 {n} cade", ferito: "🩹 {n}: una ferita", scappa: "💔 La spalla non c'è più",
    perde: { potere: "❌ {n} perde il potere", spalla: "❌ {n} perde la spalla", covo: "❌ {n} perde il covo", identita: "❌ {n} perde l'identità segreta" },
    fuori: "💀", feritoIcona: "🩹", vivi: ["🦸", "in piedi"], alba: "🌅 La città è salva", vince: "🏆 {n} salva la città!",
    att: "👀 Si fa notare: ", coppia: "🤝 In squadra con ", incontro: "💥 Eroe contro eroe", allea: "🤝 Per una prova fanno squadra",
    sale: "💣 {n} ferma Nox", senza: { identita: "Senza identità", potere: "Senza potere" },
    classifica: { vince: "🦸 Salva la città", terra: "🥈 A un passo", fuori: "💀 Fuori · " },
    chi: "🦸 Chi resta in piedi?", aCheSiamo: "🦸 il racconto: chi resta in piedi?",
    maledetta: "attira i droni"
  },
  frasi: window.SG_ASTA_SUPERPOTERI
};
