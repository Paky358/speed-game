/* =========================================================
   🦸 L'ASTA · I SUPERPOTERI · il mondo e le frasi del racconto (25 dic 2026, il proprietario: «secondo me ci può stare un nuovo tema per l'asta normale»).
   SPENTO: il file non sta in js/elenco-giochi.js finché il proprietario non l'ha guardato. Lo stesso motore e lo stesso disegno dello
   zombie (js/asta-zombie.js, js/asta-zombie-vista.js): qui il MONDO (SG_ASTA_MONDI.superpoteri) e le FRASI (SG_ASTA_SUPERPOTERI). Le carte: data/asta-superpoteri.js.
   LA STORIA: aspiranti supereroi nella stessa città; ⚡ il superpotere, 🐕 la spalla, 🏚️ il covo segreto, 🎭 l'identità segreta. L'episodio 1 è sempre
   🌆 l'attacco del Dottor Malumore (il potere), poi 🤖 robot gigante, 💎 rapina in centro, 🕳️ trappola, 🛸 caccia dei droni, 🚨 assalto al covo, 📰 giornalista
   ficcanaso, 🔎 il cattivo sospetta. Chi esce non muore: APPENDE IL MANTELLO. Al posto della ferita una BATOSTA (costume, bernoccolo), che la spalla
   rimette a posto liberando dalla trappola. Chi vince salva la città GRAZIE AL SUO POTERE: ogni potere ha il suo «finale». Eventi rari: 💢 lite tra eroi
   (chi perde la sfida paga pegno) e 🎬 la resa dei conti (l'identità per sparire a cambiarsi, poi il potere).
   LE REGOLE (guida intera: D:\\SG-asta-prove\\superpoteri\\frasi\\GUIDA.md; docs/giochi/asta.md): si capisce in un secondo COME ogni cosa aiuta o mette nei guai;
   anche il più scarso ha il suo momento bello e credibile; nessuno si fa male sul serio; {A} mai maschile né femminile.
   tag: r = si fa notare. Ogni frase è «fatto ¦ battuta».
   ========================================================= */
window.SG_ASTA_SUPERPOTERI = {
  ogg: {
    // ---------------- ⚡ IL SUPERPOTERE ----------------
    "Volare": { tag: "",
      attacco: {
        ok: ["I tirapiedi stendono una rete in piazza. {A} passa da sopra e gliela richiude addosso. ¦ Pesca grossa.",
          "La vicina ha il bucato in mano ai droni. {A} decolla e riporta ogni calzino al suo filo."],
        perde: ["{A} fa tre giri del campanile per farsi vedere: finisce la spinta e addio decolli, per sempre."],
        ferito: ["{A} decolla contro un drone e centra un filo del bucato. Bernoccolo in fronte e un calzino per sciarpa."]
      },
      robot: {
        ok: ["{A} gira intorno alla testa del robot come una zanzara: lui si schiaffeggia da solo e cade seduto.",
          "{A} atterra sul naso del robot e gli copre gli occhi col mantello. Il robot si ferma a chiedere chi è."],
        perde: ["{A} si aggrappa al piede del robot, finisce in una nube di scarico e da allora resta a terra."],
        ferito: ["Il robot starnutisce olio: {A} fa tre capriole in cielo e atterra col torcicollo."],
        male: ["{A} vede la città dall'alto, scopre quanto è bella e apre una ditta di lavavetri: basta mantello. ¦ Sconto ai condomini."]
      },
      finale: ["{A} prende il robot di Malumore per il cappuccio e lo posa sul tetto del mercato. La città è salva.",
        "{A} porta Malumore in volo sopra la festa di quartiere: lui guarda, si commuove e smette per sempre."] },
    "La Forza di Hulk": { tag: "r",
      attacco: {
        ok: ["{A} diventa verde, solleva il rullo compressore di Malumore e lo parcheggia sul tetto. ¦ In divieto.",
          "{A} diventa verde e dice «buu». ¦ I tirapiedi corrono ancora adesso."],
        perde: ["{A} fa yoga per non sfasciare i tirapiedi e si calma così bene che il verde non torna più."],
        ferito: ["{A} sradica il cannone di Malumore, ma i pantaloni esplodono: si torna a casa in una tovaglia."]
      },
      robot: {
        ok: ["{A} prende il robot per una caviglia e lo scuote come una tovaglia: cadono bulloni e il pilota.",
          "Il robot sta per pestare l'orto del condominio: {A} gli regge il piede finché raccolgono i pomodori."],
        perde: ["{A} lancia il robot così lontano che ci mette dentro tutta la rabbia: del verde non resta niente."],
        ferito: ["{A} abbraccia il robot fino a piegarlo, ma ci resta un braccio verde e gonfio che non passa nelle porte."],
        male: ["{A} sfonda per sbaglio il muro di una palestra e ci resta a insegnare pesi: fine delle ronde."]
      },
      finale: ["{A} pensa alle spese condominiali, diventa enorme e accartoccia il covo di Malumore come una lattina.",
        "Malumore urla «silenzio!», {A} ruggisce più forte: il cattivo corre a vivere in un eremo. Città salva!"] },
    "Invisibilità": { tag: "",
      attacco: {
        ok: ["{A} sparisce e sposta i panini dei tirapiedi: si accusano a vicenda e se ne vanno offesi. ¦ Era tonno.",
          "Invisibile, {A} accompagna un nonno oltre i tirapiedi. Il nonno ringrazia l'aria. ¦ «Prego», dice l'aria."],
        perde: ["{A} sparisce accanto alla fontana: gli schizzi svelano tutto e il trucco non riesce più."],
        ferito: ["{A} è così invisibile che un tirapiedi ci si siede sopra col suo zaino. Resta un torcicollo."]
      },
      robot: {
        ok: ["{A}, invisibile, sussurra «sinistra» al robot: quello obbedisce e va dritto nella fontana. ¦ Che educato.",
          "Invisibile, {A} appende al robot il cartello «CHIUSO PER FERIE». Il robot si siede ad aspettare."],
        perde: ["Il robot spruzza vernice gialla ovunque. {A} resta visibile e l'invisibilità non torna più."],
        ferito: ["Il robot non si accorge di niente e pesta il mantello di {A}. ¦ Strappo lungo."],
        male: ["{A} sparisce dalla riunione di condominio e nessuno se ne accorge. Vita perfetta: mantello nel cassetto."]
      },
      finale: ["Invisibile, {A} entra in casa di Malumore e gli nasconde tutti i telecomandi. Lui si arrende piangendo.",
        "Invisibile, {A} fa a Malumore da voce della coscienza. In una settimana apre una gelateria: città salva."] },
    "La Velocità di Flash": { tag: "",
      attacco: {
        ok: ["I tirapiedi smontano le panchine: {A} le rimonta così in fretta che loro smontano sempre la stessa.",
          "Prima che i tirapiedi dicano «mani in alto», {A} li ha già legati, pettinati e messi in ordine di altezza."],
        perde: ["{A} corre tanto che il potere resta indietro a un semaforo rosso e non raggiunge più nessuno."],
        ferito: ["{A} gira in tondo ai tirapiedi finché crollano, ma frena tardi: le suole restano sull'asfalto."]
      },
      robot: {
        ok: ["{A} corre su e giù per il robot con un cacciavite: in quattro secondi è un mucchio di viti ordinate.",
          "Il robot punta il dito dove {A} era un attimo fa, poi ancora e ancora, finché si annoda da solo."],
        perde: ["Per battere il robot {A} brucia tutte le energie: da oggi per fare le scale serve la pausa."],
        ferito: ["{A} annoda le gambe al robot col filo da stendere, ma lo spostamento d'aria rizza tutti i capelli."],
        male: ["{A} scopre che correndo si consegnano pizze bollenti in un secondo e lascia il mantello per lo zaino."]
      },
      finale: ["{A} porta Malumore a fare mille giri della piazza finché il cattivo promette: mai più!",
        "{A} scambia il telecomando di Malumore con quello della tv: lui preme e parte il meteo. Vinto!"] },
    "Leggere nel Pensiero": { tag: "",
      attacco: {
        ok: ["{A} legge che i tirapiedi vogliono solo la pausa caffè. Gliela offre e l'attacco finisce al bancone.",
          "{A} legge nella mente del capo tirapiedi la combinazione del macchinario: è la data del suo onomastico."],
        perde: ["{A} legge tutti i pensieri del mercato insieme: il cervello fischia, si spegne e non si riaccende."],
        ferito: ["{A} legge il pensiero di un tirapiedi: una canzoncina. Ora ce l'ha in testa e non esce più."]
      },
      robot: {
        ok: ["{A} legge che il robot ha paura del buio. Spegne il lampione e il gigante torna a casa.",
          "Dentro il robot c'è un pilota che pensa alla mamma. {A} gliela passa al telefono e lui scende."],
        perde: ["{A} legge il cervello del robot, pieno di errori di sistema: il potere va in crash per sempre."],
        ferito: ["{A} legge i pensieri del robot: «bip bip bip». Adesso parla così, e al bar non capiscono l'ordinazione."],
        male: ["{A} legge cosa pensano davvero i vicini di quel costume e appende il mantello quella sera stessa. ¦ Specie la zia del terzo."]
      },
      finale: ["{A} legge il piano di Malumore prima che lo scriva e glielo corregge in rosso. La città è salva.",
        "{A} legge che Malumore voleva solo essere invitato. Lo invita alla sagra: fine della cattiveria."] },
    "Teletrasporto": { tag: "",
      attacco: {
        ok: ["{A} si teletrasporta con un tirapiede alla volta in coda alle poste: tornano tra tre giorni.",
          "I tirapiedi saltano addosso a {A}: puf, non c'è più nessuno. ¦ Bella testata, a quattro."],
        perde: ["{A} si teletrasporta troppo in fretta e il potere resta dall'altra parte, senza biglietto di ritorno."],
        ferito: ["{A} compare proprio dentro il cespuglio di rose dei tirapiedi: vittoria, ma con spine nel sedere."]
      },
      robot: {
        ok: ["{A} appare nella cabina del robot, preme «pausa pranzo» e sparisce prima che il pilota capisca.",
          "Il robot alza il piede per schiacciare il bar: puf, {A} lo sposta sopra il fiume. ¦ Pluf."],
        perde: ["{A} prova a spostare tutto il robot: il robot resta lì e sparisce solo il potere."],
        ferito: ["{A} si materializza sull'antenna del robot, la spezza, e atterra di pancia in un bidone dell'umido."],
        male: ["{A} atterra per errore in una spiaggia tropicale, si guarda attorno e decide che il mantello resta là."]
      },
      finale: ["{A} teletrasporta Malumore su un'isola con un solo abitante, che suona la tromba. Città salva!",
        "Malumore scappa di stanza in stanza e trova sempre {A} che aspetta sul divano. Si arrende!"] },
    "Fermare il Tempo": { tag: "",
      attacco: {
        ok: ["{A} ferma il tempo e annoda tra loro le scarpe dei tirapiedi: al via, domino in piazza.",
          "{A} ferma il tempo e scambia i cappelli a tutti i tirapiedi. Quando riparte, nessuno sa più chi comanda."],
        perde: ["{A} lascia il tempo fermo per un pisolino. Si sveglia e il pulsante non funziona più."],
        ferito: ["{A} ferma il tempo, si siede su una panchina verniciata e riparte a strisce. ¦ Verdi."]
      },
      robot: {
        ok: ["Il robot alza il piede sopra il gelataio. {A} ferma il tempo e sposta il carretto con calma.",
          "{A} congela l'attimo e scambia le batterie del robot con due zucchine. ¦ Ricarica impossibile."],
        perde: ["{A} ferma il tempo per due ore davanti al robot: il potere si esaurisce come una pila."],
        ferito: ["{A} ferma il tempo a metà di uno starnuto. Quando riparte, parte tutto insieme: voce persa."],
        male: ["{A} ferma il tempo di domenica, sul divano, e non lo fa più ripartire. Il mantello diventa una copertina."]
      },
      finale: ["{A} ferma il tempo, smonta il piano di Malumore pezzo per pezzo e gli lascia solo un biglietto.",
        "{A} ferma l'ultimo secondo del conto alla rovescia: Malumore invecchia aspettando. La città è salva."] },
    "I Poteri di Wonder Woman": { tag: "",
      attacco: {
        ok: ["{A} lancia il lazo della verità a un tirapiede, che confessa il piano e pure le chiavi del furgone.",
          "I tirapiedi lanciano palle di fango: {A} le respinge coi bracciali, una per una, dritte ai mittenti."],
        perde: ["{A} si lega per sbaglio col lazo, ammette di preferire il divano e il potere, offeso, se ne va."],
        ferito: ["I bracciali di {A} deviano il getto di vernice, ma uno schizzo ribelle arriva in testa: capelli viola."]
      },
      robot: {
        ok: ["{A} avvolge il robot col lazo e gli chiede dov'è il bottone rosso: il robot non sa mentire.",
          "Il robot lancia cassonetti: i bracciali di {A} li rispediscono in fila, differenziati per colore."],
        perde: ["{A} usa il lazo come corda per trainare il robot: si spezza il filo e con lui sparisce il potere."],
        ferito: ["{A} respinge il raggio del robot coi bracciali, che suonano come campane: ora ci sente solo «din»."],
        male: ["Col lazo addosso {A} confessa di voler fare il formaggio in montagna: saluta tutti e parte felice."]
      },
      finale: ["{A} lega Malumore col lazo e il cattivo ammette che voleva solo un invito alle feste: città salva!",
        "Sull'aereo invisibile {A} porta via i piani di Malumore, che resta a fissare il cielo vuoto. È finita."] },
    "Comandare i Fulmini": { tag: "r",
      attacco: {
        ok: ["{A} manda un fulmine sul camion dei tirapiedi: si accende la radio con la musica da matrimonio.",
          "Un fulmine di {A} centra il tostapane del camion: i tirapiedi scappano dalle fette di pane volanti."],
        perde: ["{A} scarica un fulmine nel contatore del quartiere: luce gratis per tutti, e il potere resta nei cavi."],
        ferito: ["{A} chiama il fulmine con troppo entusiasmo e si ritrova i capelli dritti come una scopa."]
      },
      robot: {
        ok: ["{A} lancia un fulmine sull'antenna del robot, che comincia a ballare la tarantella.",
          "Col temporale di {A} il robot si arrugginisce a metà passo, proprio davanti al panificio."],
        perde: ["{A} scarica tutti i fulmini sul robot, che li assorbe e se ne va ricaricato. Cielo sereno per sempre."],
        ferito: ["Il fulmine di {A} rimbalza sul robot e torna indietro: mantello fumante e capelli da istrice."],
        male: ["{A} scopre che coi fulmini si fanno gli spiedini e apre un chiosco. Il mantello fa da tovaglia."]
      },
      finale: ["{A} scrive «VATTENE» in cielo coi fulmini, a lettere giganti. Malumore fa le valigie per sempre.",
        "{A} fulmina il macchinario di Malumore: resta un tostapane. La città è salva. ¦ Toast per tutti."] },
    "Tutti i Gadget di Batman": { tag: "",
      attacco: {
        ok: ["{A} preme il tasto giusto della cintura e il Batarang spegne il macchinario di Malumore.",
          "{A} appare sul tetto con la luna dietro e il mantello al vento. I tirapiedi si arrendono alla scenografia."],
        perde: ["{A} lascia la cintura sul sedile e l'auto in doppia fila: il carro attrezzi porta via tutti i gadget."],
        ferito: ["{A} lancia la bomba fumogena contro vento: tirapiedi confusi e una tosse che dura una settimana."]
      },
      robot: {
        ok: ["{A} aggancia il rampino alle caviglie del robot, che si ritrova a testa in giù a dondolare.",
          "Tra cinquanta gadget {A} trova lo spray anti-ruggine al contrario: il robot si blocca cigolando."],
        perde: ["{A} usa tutti i gadget in un colpo: il robot crolla e nella cintura restano due mentine."],
        ferito: ["Il rampino di {A} si aggancia al robot che cammina: un giro della città in volo e costume a brandelli."],
        male: ["{A} mette la maschera da pipistrello alla porta della cantina e apre un negozio di ferramenta."]
      },
      finale: ["{A} preme il bottone «Bat-qualcosa» mai provato: il covo di Malumore si riempie di pipistrelli.",
        "La Batmobile di {A} parcheggia sulla porta di Malumore: nessuno può più uscire. La città è salva!"] },
    "Soffio di Ghiaccio": { tag: "",
      attacco: {
        ok: ["{A} soffia sul selciato e i tirapiedi pattinano fino al capolinea dell'autobus. ¦ Senza biglietto.",
          "{A} soffia nella fontana mentre i tirapiedi ci fanno il pediluvio. ¦ Prigionieri fino al disgelo."],
        perde: ["{A} soffia finché si prende il raffreddore: dopo lo sciroppo, il ghiaccio non torna più."],
        ferito: ["{A} soffia contro vento e il ghiaccio torna in faccia: naso rosso e parlata da raffreddore."]
      },
      robot: {
        ok: ["{A} congela le ginocchia del robot: il gigante resta in piedi a metà di un inchino.",
          "{A} fa una pista di ghiaccio sotto il robot, che scivola piano fino al parcheggio comunale."],
        perde: ["Il robot ha il riscaldamento acceso: il soffio di {A} si scioglie in una nuvoletta e non torna."],
        ferito: ["{A} soffia sul robot e il mantello si ghiaccia sulla lingua. Ora parla con la frangia in bocca."],
        male: ["{A} scopre che il soffio fa granite buonissime e lascia la calzamaglia per il carretto. ¦ Gusto limone."]
      },
      finale: ["{A} congela il razzo di Malumore sul più bello e lo lascia lì come un ghiacciolo. La città è salva.",
        "{A} soffia e la piazza diventa una pista. Malumore ci cade, ride per la prima volta e si ritira."] },
    "L'Ultima Armatura di Iron Man": { tag: "r",
      attacco: {
        ok: ["L'armatura di {A} chiede «Che facciamo?», poi spara schiuma e i tirapiedi restano incollati.",
          "{A} atterra in mezzo alla piazza su un ginocchio solo: i tirapiedi applaudono e consegnano le armi."],
        perde: ["{A} atterra nella fontana e l'armatura va in corto: dentro restano un pesce e tanta ruggine."],
        ferito: ["{A} disperde i tirapiedi a razzi accesi, ma il casco si incastra: si cammina alla cieca fino a sera."]
      },
      robot: {
        ok: ["{A} vola intorno al robot, gli parla al computer di bordo e lo convince a fare gli aggiornamenti.",
          "L'armatura di {A} si collega al robot via Bluetooth e gli fa ascoltare musica d'attesa: si addormenta."],
        perde: ["{A} scarica il raggio al massimo sul robot: l'armatura resta senza batteria e senza caricatore."],
        ferito: ["{A} stacca il braccio al robot, ma l'armatura scotta come un forno: si esce color aragosta."],
        male: ["L'assistente dell'armatura prenota le ferie: {A} si stende al sole e il mantello resta a casa."]
      },
      finale: ["{A} scarica l'armatura sul computer di Malumore, che parte in aggiornamento per quarant'anni.",
        "{A} vola col covo di Malumore sulla schiena fino alla Luna: lì può odiare il rumore in pace. Città salva!"] },
    "Passare Attraverso i Muri": { tag: "",
      attacco: {
        ok: ["I tirapiedi bloccano la porta del forno. {A} passa dal muro e porta il pane fuori alla gente.",
          "Il gatto della portinaia è chiuso in cantina dai droni. {A} attraversa il muro e lo riporta a casa."],
        perde: ["{A} attraversa una parete dopo la parmigiana e si incastra. Ne esce, ma i muri restano muri."],
        ferito: ["{A} attraversa il muro giusto e sbuca nel bagno del vicino. Arriva una ciabatta: bernoccolo. ¦ Numero 45."]
      },
      robot: {
        ok: ["{A} entra nel robot passando dalla lamiera e stacca il cavo con la scritta «NON STACCARE».",
          "Il robot fa la guardia alla porta. {A} esce dal muro alle sue spalle e gli spegne l'interruttore."],
        perde: ["{A} passa dentro il robot, prende la scossa e da quel giorno ogni muro torna duro."],
        ferito: ["{A} passa attraverso il robot, ma il mantello resta agganciato. Mezzo mantello in regalo."],
        male: ["{A} infila la mano nel muro e ripara i tubi senza rompere una piastrella: idraulica per sempre, addio tetti."]
      },
      finale: ["{A} attraversa la cassaforte di Malumore e ruba il piano finale. Senza quello non sa che fare: città salva.",
        "{A} passa da tutti i muri del covo nemico finché Malumore, esasperato, fa le valigie. Città salva."] },
    "I Poteri di Superman": { tag: "r",
      attacco: {
        ok: ["{A} soffia col superfiato e i tirapiedi volano dritti sul tappeto elastico del parco.",
          "Con la vista laser {A} fonde i cannoni dei tirapiedi. ¦ E col calore avanzato, toast per tutti."],
        perde: ["Un tirapiede sfodera un sasso verde preso in vacanza: le gambe di {A} fanno cilecca e il potere svanisce."],
        ferito: ["{A} vola a fermare il camion, ma sbatte sul cartello del mercato: bernoccolo a forma di zucchina."]
      },
      robot: {
        ok: ["{A} si toglie gli occhiali, si mette davanti al robot e lo spinge all'indietro fino al deposito.",
          "Il robot lancia un autobus: {A} lo afferra al volo e lo posa al capolinea. ¦ In orario, per la prima volta."],
        perde: ["{A} scioglie il robot col laser, ma gli occhi si surriscaldano: restano occhiali veri e niente poteri."],
        ferito: ["{A} para la manata del robot col petto: lui si ammacca, il mantello si restringe a bavaglino."],
        male: ["{A} dimentica gli occhiali a casa, tutti capiscono chi è, e il mantello diventa tovaglia da picnic."]
      },
      finale: ["{A} solleva il covo di Malumore, cattivo compreso, e lo posa in mezzo a un deserto senza vicini.",
        "Malumore tira un sasso verde, ma era un'oliva: {A} la mangia, ride e vince. La città è salva!"] },
    "Laser dagli Occhi": { tag: "",
      attacco: {
        ok: ["{A} taglia col laser le bretelle di tutti i tirapiedi: i pantaloni calano e l'attacco finisce.",
          "La festa di un bimbo è al buio per colpa dei droni: {A} accende le candeline con un'occhiata."],
        perde: ["{A} fissa uno specchio per controllare il ciuffo. Il laser si rompe e gli occhi tornano normali."],
        ferito: ["Il laser di {A} rimbalza su un cofano e si porta via le sopracciglia. ¦ Faccia sorpresa a vita."]
      },
      robot: {
        ok: ["{A} incide «RIPOSO» sulla schiena del robot, che legge e va a sdraiarsi sul prato.",
          "{A} sega un bullone del ginocchio con lo sguardo: il robot si piega e finisce seduto al bar."],
        perde: ["{A} usa il laser al massimo per dieci minuti: si spegne come una pila e non si riaccende."],
        ferito: ["{A} strizza un occhio per mirare al robot e il raggio va storto: mantello tagliato a frangia."],
        male: ["Col laser {A} taglia prosciutti sottilissimi: il salumiere offre un posto fisso. Addio mantello."]
      },
      finale: ["{A} disegna col laser un cerchio attorno al covo di Malumore, che sprofonda giù in cantina.",
        "{A} fa un foro nel pallone aerostatico di Malumore: lui torna a terra, sgonfio e sconfitto."] },
    "I Poteri di Spider-Man": { tag: "",
      attacco: {
        ok: ["{A} spara la ragnatela e appende i tirapiedi al lampione, come salami in salumeria.",
          "{A} tende una ragnatela in fondo al vicolo: i tirapiedi ci corrono dentro uno dopo l'altro, come moscerini."],
        perde: ["{A} finisce le ragnatele e il senso di ragno decide di andare in pensione: poteri finiti."],
        ferito: ["{A} si attacca al furgone di Malumore e lo ferma, ma resta con la faccia appiccicata al vetro."]
      },
      robot: {
        ok: ["{A} si arrampica sul robot, gli tappa gli occhi con la ragnatela e lo guida dritto nel parcheggio.",
          "Il senso di ragno di {A} pizzica un secondo prima: il robot colpisce il vuoto e perde l'equilibrio."],
        perde: ["{A} lega il robot con tutta la ragnatela che ha: lui si ferma, i polsi non ne fanno più."],
        ferito: ["{A} dondola sotto il robot e si schianta sul telo del fruttivendolo: ora odora di melone."],
        male: ["{A} trova un ragno vero sul soffitto, urla e chiude il mantello nell'armadio per sempre."]
      },
      finale: ["{A} avvolge il covo di Malumore in un bozzolo gigante: dentro, finalmente, c'è silenzio. Vinto!",
        "Malumore si ritrova appeso a testa in giù: {A} gli legge il giornale finché promette di sparire."] },
    "Cambiare Aspetto": { tag: "",
      attacco: {
        ok: ["{A} prende la faccia del capo dei tirapiedi e grida «a casa!»: nessuno discute.",
          "{A} si trasforma nella nonna di ogni tirapiedi: tutti a casa a mangiare prima che si raffreddi."],
        perde: ["{A} si cambia faccia dieci volte di fila e non ricorda più la sua. E il trucco non parte più."],
        ferito: ["{A} cambia aspetto a metà e resta con le orecchie da elefante fino a sera."]
      },
      robot: {
        ok: ["{A} si traveste da Malumore e ordina al robot di sedersi e stare buono. Quello esegue.",
          "{A} diventa un vigile altissimo e ferma il robot col fischietto: il gigante frena subito."],
        perde: ["Il robot fotografa {A} durante la trasformazione e il trucco, svelato a tutti, non funziona più."],
        ferito: ["{A} diventa un idrante per ingannare il robot, ma passa un cane: pantaloni fradici."],
        male: ["Per scappare dal robot {A} prende la faccia di chi sta in ufficio alle Poste. Si trova bene e resta."]
      },
      finale: ["{A} diventa il sosia perfetto di Malumore e annulla tutti i suoi piani dal telefono. Città salva.",
        "{A} si trasforma nella mamma di Malumore: «A letto!». Lui ubbidisce e non esce più."] },
    "Lo Scudo di Capitan America": { tag: "",
      attacco: {
        ok: ["{A} lancia lo scudo: rimbalza su tre tirapiedi, un cartello e torna in mano come un boomerang.",
          "I tirapiedi sparano palle di fango: rimbalzano sullo scudo di {A} e tornano a casa loro, in faccia."],
        perde: ["{A} tira lo scudo troppo forte: rimbalza oltre i tetti e qualcuno lo usa già come coperchio."],
        ferito: ["Lo scudo di {A} rimbalza sui tirapiedi e poi sulla fronte: cinque minuti di stelline."]
      },
      robot: {
        ok: ["{A} usa lo scudo come specchio: il raggio del robot torna indietro e gli bruciacchia il ginocchio.",
          "{A} scivola sullo scudo come su uno slittino, passa tra i piedi del robot e gli stacca il cavo."],
        perde: ["Il robot schiaccia lo scudo e lo piega come una piadina: {A} si salva, lo scudo è da buttare."],
        ferito: ["{A} para il calcio del robot con lo scudo e vola in un materasso del mercato: schiena a fisarmonica."],
        male: ["Al mercato scoprono che lo scudo è perfetto per la paella: {A} apre un chiosco e non torna più."]
      },
      finale: ["{A} lancia lo scudo, che rimbalza per tutta la città e chiude il bottone del piano di Malumore.",
        "Malumore spara tutto quello che ha: {A} non si muove di un passo dietro lo scudo. Il cattivo si arrende."] },
    "Vedere il Futuro": { tag: "",
      attacco: {
        ok: ["{A} vede che i tirapiedi scivoleranno sulle olive e le sposta dove serve. Caduta perfetta.",
          "{A} vede che i tirapiedi sbaglieranno uscita e li aspetta lì, con le sedie e la limonata. Resa immediata."],
        perde: ["{A} guarda troppo avanti, fino ai saldi del 2040. La sfera si appanna e non si schiarisce più."],
        ferito: ["{A} vede arrivare il palo, ma cinque secondi tardi. Naso gonfio e orgoglio in ginocchio."]
      },
      robot: {
        ok: ["{A} vede dove metterà il piede il robot e ci piazza una buccia di banana. ¦ Puntuale.",
          "{A} prevede che al robot finirà la benzina alle tre. Si siede con un panino e aspetta."],
        perde: ["{A} vede il futuro e trova solo pubblicità: il potere si rompe e da oggi niente più visioni."],
        ferito: ["{A} vede il colpo del robot a sinistra e scappa a destra: era la destra del robot. Bernoccolo."],
        male: ["{A} vede un futuro con pantofole e balcone fiorito e ci va subito, lasciando il mantello."]
      },
      finale: ["{A} dice a Malumore tutte le sue mosse una per una. Lui si scoraggia e butta via il piano.",
        "{A} vede che Malumore scivolerà sul palco del suo discorso finale. Accade: la città ride ed è salva."] },
    "Il Martello di Thor": { tag: "r",
      attacco: {
        ok: ["{A} alza il martello, parte un fulmine e i macchinari di Malumore si spengono uno dopo l'altro.",
          "{A} appoggia il martello sul camion dei tirapiedi: nessuno riesce più a spostare né l'uno né l'altro."],
        perde: ["{A} salta la coda al bar: il martello giudica indegno il gesto e non si fa più alzare."],
        ferito: ["Il fulmine di {A} mette in fuga i tirapiedi, ma colpisce anche la frangia: capelli a riccio."]
      },
      robot: {
        ok: ["{A} posa il martello sul piede del robot: nessuno può sollevarlo e il colosso resta inchiodato.",
          "{A} fa girare il martello, chiama un temporale e il robot si arrugginisce a vista d'occhio."],
        perde: ["{A} lancia il martello al robot e quello non torna: ha trovato qualcuno che lo merita di più."],
        ferito: ["Il martello di {A} abbatte l'antenna del robot, poi torna al contrario e schiaccia il piede."],
        male: ["Con un colpo di martello {A} aggiusta il portone: il quartiere offre un posto da fabbro. Accettato."]
      },
      finale: ["{A} scatena un temporale sopra Malumore, solo sopra di lui, finché giura di lasciare la città.",
        "Malumore si aggrappa al martello di {A} per rubarlo e ci resta tutta la notte: all'alba si arrende."] },
    "Sdoppiarsi": { tag: "",
      attacco: {
        ok: ["{A} e la sua copia circondano i tirapiedi da due lati e loro si arrendono per confusione.",
          "Mentre {A} tiene occupati i tirapiedi, la copia porta via il camion. ¦ E gli mette pure la benzina."],
        perde: ["{A} si sdoppia e la copia scappa al mare col costume migliore. Non torna, e non ne nascono altre."],
        ferito: ["{A} batte il cinque con la copia: la forza è doppia, la mano gonfia pure."]
      },
      robot: {
        ok: ["{A} si sdoppia: solletico al piede sinistro e al destro insieme, e il robot crolla ridendo.",
          "{A} e la copia corrono in direzioni opposte: il robot gira la testa così forte che si svita."],
        perde: ["Il robot schiaccia la copia di {A} come una crêpe. Da allora resta un solo esemplare."],
        ferito: ["{A} e la copia scappano dal robot nello stesso vicolo stretto: testata, doppio bernoccolo."],
        male: ["{A} si sdoppia, litiga con la copia su chi lava il costume e decidono di smettere insieme."]
      },
      finale: ["{A} si moltiplica in cento copie che cantano sotto il balcone di Malumore: resa totale.",
        "{A} e le sue copie smontano il robot, il covo e il piano in un pomeriggio. La città è salva."] },
    "I Poteri di Aquaman": { tag: "",
      attacco: {
        ok: ["{A} chiama i pesci rossi delle vasche: saltano nelle tute dei tirapiedi, che ballano e scappano.",
          "{A} apre il tombino, un'onda lava i tirapiedi e riporta a galla le chiavi del postino."],
        perde: ["{A} brinda con acqua frizzante: i pesci non capiscono più una parola e il potere si sgasa."],
        ferito: ["{A} scatena il getto dell'idrante sui tirapiedi e si ritrova col costume zuppo, due taglie in meno."]
      },
      robot: {
        ok: ["{A} chiede alle cozze di incollarsi alle giunture del robot, che resta fermo come uno scoglio.",
          "I polpi dell'acquario, chiamati da {A}, montano sul robot e tirano tutte le leve insieme."],
        perde: ["{A} manda un'ondata contro il robot: per farla servono tutti i poteri, che poi vanno in secca."],
        ferito: ["{A} chiama un tonno enorme in aiuto, ma il tonno atterra con la pinna sul piede: si zoppica."],
        male: ["Un banco di sardine elegge {A} sindaco del porto: il mantello diventa bandiera del pontile."]
      },
      finale: ["{A} chiama la pioggia di rane sul covo di Malumore: gracidano tanto che il cattivo si trasferisce.",
        "Il mare intero bussa al covo di Malumore: {A} chiede «allora?» e il cattivo firma la resa. Città salva!"] },
    "Gli Incantesimi di Doctor Strange": { tag: "",
      attacco: {
        ok: ["{A} apre un cerchio di luce sotto i tirapiedi: cadono dritti nella sala d'attesa della ASL. ¦ Numero 94.",
          "{A} sbaglia una parola magica e il raggio dei tirapiedi spara coriandoli. L'attacco diventa carnevale."],
        perde: ["{A} starnutisce a metà formula: esce un fon. Il fon funziona benissimo, gli incantesimi mai più."],
        ferito: ["Il mantello magico si offende per una macchia di sugo e dà a {A} schiaffi col colletto per tutto il giorno."]
      },
      robot: {
        ok: ["{A} disegna un portale davanti al robot: il gigante ci infila il piede e calpesta una spiaggia di Rimini.",
          "{A} vuole evocare catene, sbaglia accento ed evoca catenelle all'uncinetto. Il robot è un centrino."],
        perde: ["{A} apre un portale troppo vicino: il libro degli incantesimi ci casca dentro. ¦ Niente copie."],
        ferito: ["{A} dice «abracadabra» al contrario e in farmacia parla come un disco al rovescio."],
        male: ["Il mantello magico scappa col postino, che lo spazzola meglio: {A} ci rinuncia e passa al pigiama."]
      },
      finale: ["{A} chiude Malumore in un cerchio di luce che riporta sempre al pianerottolo. Si arrende: la città è salva.",
        "{A} trasforma la macchina del giorno del giudizio in una gelatiera. Malumore assaggia e si ritira."] },
    "La Tuta di Black Panther": { tag: "",
      attacco: {
        ok: ["La tuta di {A} incassa la cannonata di ortaggi e la risputa: minestrone addosso ai tirapiedi.",
          "Con le zampe felpate {A} arriva alle spalle dei tirapiedi e taglia con gli artigli gli elastici delle tute."],
        perde: ["{A} lava la tuta in lavatrice a novanta gradi: ne esce misura Barbie, senza più poteri."],
        ferito: ["{A} non trova la cerniera e passa il pomeriggio d'agosto dentro la tuta: esce in versione lessa."]
      },
      robot: {
        ok: ["Il robot tira una manata: la tuta di {A} la assorbe e la restituisce, e il gigante vola nel canale.",
          "{A} si arrampica con gli artigli sulla schiena del robot e gli gratta via il cavo dell'antenna."],
        perde: ["{A} si struscia contro il robot-calamita: la tuta resta attaccata al gigante e va via con lui."],
        ferito: ["La tuta assorbe troppi colpi e li restituisce a {A} tutti insieme mentre ordina un gelato."],
        male: ["{A} scopre che la tuta fa da pigiama perfetto e non la toglie più dal divano. ¦ Fine carriera."]
      },
      finale: ["{A} assorbe il raggio finale e lo rispedisce a Malumore: il suo covo diventa un parcheggio. Città salva.",
        "{A} entra nel covo senza fare un fruscio e spegne Malumore dalla presa. La città è salva."] },
    "L'Anello di Lanterna Verde": { tag: "",
      attacco: {
        ok: ["{A} crea un retino verde grande come il mercato e pesca tutti i tirapiedi in un colpo. ¦ Da ributtare.",
          "{A} si distrae pensando alla cena: dall'anello esce una pizza verde enorme che seppellisce il macchinario."],
        perde: ["{A} presta l'anello al barista per fare bella figura: finisce nel caffè di un turista tedesco."],
        ferito: ["{A} immagina un martellone e se lo dimentica sospeso: cade sul suo alluce. ¦ Verde anche l'alluce."]
      },
      robot: {
        ok: ["{A} crea una ruspa di luce e sposta il robot intero in divieto di sosta. ¦ Carro attrezzi in arrivo.",
          "{A} disegna davanti al robot un enorme gattino verde: il gigante si siede a fargli le coccole."],
        perde: ["{A} scorda di ricaricare l'anello: il martello gigante sparisce a mezz'aria e la luce non si riaccende."],
        ferito: ["{A} immagina uno scudo ma pensa al cactus: ci si appoggia e passa la serata a togliersi spine verdi."],
        male: ["{A} scopre che l'anello crea tende, sdraio e frigo da campeggio: vacanza a tempo pieno, niente più tute."]
      },
      finale: ["{A} immagina un bicchiere verde grande come un palazzo e ci chiude Malumore e macchine. La città è salva.",
        "{A} disegna davanti a Malumore sua mamma, gigante e verde: «A casa!». Lui va, e la città è salva."] },
    "Le Fiamme della Torcia Umana": { tag: "r",
      attacco: {
        ok: ["{A} prende fuoco e scioglie il cannone dei tirapiedi: resta un bel posacenere di ghisa.",
          "I tirapiedi hanno una palla di neve gigante: {A} ci passa attraverso in volo e la fa diventare doccia."],
        perde: ["{A} prende fuoco sotto l'allarme antincendio: gli idranti spengono la fiamma, che non si riaccende più."],
        ferito: ["{A} si spegne a metà volo e atterra nel cassone del carbone: fuliggine nelle orecchie fino a domenica."]
      },
      robot: {
        ok: ["{A} scalda la testa al robot finché il pilota esce in mutande a chiedere un ventilatore.",
          "{A} fonde il piede del robot al catrame del parcheggio: il gigante resta lì a pagare la sosta."],
        perde: ["Il robot ha un estintore gigante e inonda {A} di schiuma: la fiammella non torna mai più."],
        ferito: ["{A} passa troppo vicino al robot, che gli soffia addosso: la fiamma si gira e brucia le sopracciglia."],
        male: ["{A} scopre che scalda le pizze in volo, apre un forno ambulante e il mantello diventa uno strofinaccio."]
      },
      finale: ["{A} brucia tutti i piani di Malumore con un'occhiata calda, e lui li aveva fatti solo su carta. Città salva.",
        "{A} scrive nel cielo il suo nome col fuoco e Malumore, abbagliato, confessa e firma la resa. Città salva."] },
    "Spostare le Cose col Pensiero": { tag: "",
      attacco: {
        ok: ["{A} solleva i tirapiedi a mezz'aria e li appende ai ganci del macellaio per le cinture. ¦ In saldo.",
          "{A} fa volare tutti i tombini in faccia al macchinario di Malumore: tappato come una bottiglia."],
        perde: ["{A} prova a spostare il municipio per vantarsi: nella testa fa «clic» e non si muove più neanche un tappo."],
        ferito: ["{A} pensa a una ciabatta mentre solleva i tirapiedi: la ciabatta arriva e centra la sua nuca."]
      },
      robot: {
        ok: ["{A} svita col pensiero tutte le viti del robot, che si apre in piazza come un mobile montato male.",
          "Il robot alza la manona: {A} gliela gira col pensiero e lui si schiaffeggia la fronte. ¦ Spento."],
        perde: ["{A} regge il robot in aria per un'ora: il cervello va in sciopero e il potere non rientra più al lavoro."],
        ferito: ["{A} sposta il robot ma pensa al divano: il divano arriva volando e parcheggia sul mantello. ¦ A tre posti."],
        male: ["{A} scopre che si possono apparecchiare trenta tavoli stando a letto: apre un catering, e addio tetti."]
      },
      finale: ["{A} solleva il covo di Malumore con lui dentro e lo posa su un'isola senza corrente. La città è salva.",
        "{A} fa girare il supercattivo a mezz'aria come un calzino in lavatrice finché promette di smettere."] },
    "Scatenare Tornado": { tag: "r",
      attacco: {
        ok: ["{A} fa un tornado in piazza che risucchia i droni e li sputa tutti nel cassonetto del vetro.",
          "Il tornado di {A} porta via le tute ai tirapiedi e li lascia in canottiera a cercare riparo."],
        perde: ["{A} fa un tornado in un bar: si porta via il caffè, il barista e tutta la forza del potere."],
        ferito: ["Il vortice di {A} sfugge e ritorna con una parrucca da nonno, che si incolla in testa."]
      },
      robot: {
        ok: ["{A} avvolge il robot in un tornado di panni stesi: il gigante gira mummia e casca nel prato.",
          "{A} fa girare il robot come una trottola finché il pilota esce con la nausea e si arrende."],
        perde: ["{A} fa un tornado così grosso che se ne va in vacanza da solo, col potere dentro."],
        ferito: ["Il tornado rimbalza sul robot: {A} fa tre giri completi e scende parlando al contrario."],
        male: ["{A} asciuga il bucato di mezzo quartiere in un minuto: si apre una lavanderia e addio mantello."]
      },
      finale: ["{A} solleva in un tornado il covo di Malumore e lo posa nel parco dei divertimenti: non ne uscirà.",
        "{A} manda un tornado nell'ufficio di Malumore: i piani volano via e lui decide di fare il pensionato."] },
    "Diventare Alto come un Palazzo": { tag: "r",
      attacco: {
        ok: ["{A} cresce fino al quinto piano e sposta il camion dei tirapiedi sul tetto. ¦ Parcheggio trovato.",
          "{A} cresce di botto e fa «cucù» sopra i tetti: i tirapiedi mollano il macchinario e corrono."],
        perde: ["{A} si gonfia troppo in fretta, sbatte in testa al campanile e da allora la crescita si inceppa."],
        ferito: ["{A} cresce, il costume no: per tornare a casa si copre col telone di un gommista. ¦ Con la pubblicità."]
      },
      robot: {
        ok: ["{A} guarda il robot dritto negli occhi e gli fa lo sgambetto: il gigante finisce nel fiume a gambe all'aria.",
          "{A} cresce il doppio del robot e gli dà un buffetto sull'antenna: il gigante torna a casa mogio."],
        perde: ["{A} si ingrandisce sopra i cavi del tram, prende la scossa e torna di misura normale una volta per tutte."],
        ferito: ["{A} insegue il robot e calpesta il mercato: esce con una bancarella di cocomeri infilata al piede."],
        male: ["{A} si siede a riposare sulla collina, sopra tutti i tetti: panorama splendido, e di lì non si muove più."]
      },
      finale: ["{A} prende il robot e Malumore come due pupazzi e li mette sullo scaffale più alto. La città è salva.",
        "{A} soffia sulla torre di Malumore come su una torta: crolla la torre, lui si arrende. La città è salva."] },
    "Trasformarsi in Qualsiasi Animale": { tag: "",
      attacco: {
        ok: ["{A} si trasforma in talpa, scava sotto i tirapiedi e loro spariscono nelle buche uno dopo l'altro.",
          "{A} si trasforma in gatto, salta sul pulsante del macchinario, ci si siede e fa le fusa: resta spento."],
        perde: ["{A} si trasforma in pesce rosso per spaventare i droni: dalla boccia il potere non torna più."],
        ferito: ["{A} voleva diventare tigre, esce un pavone: mezza città fa le foto e il costume è pieno di piume."]
      },
      robot: {
        ok: ["{A} diventa pulce, entra nel motore del robot e fa prudere il pilota finché scende a grattarsi.",
          "{A} diventa elefante e si siede sul piede del robot: il gigante, inchiodato, aspetta paziente."],
        perde: ["{A} si trasforma in bradipo per studiare il robot: si addormenta, e il potere non si sveglia più."],
        ferito: ["{A} diventa rinoceronte, carica il robot di muso e per una settimana parla nasale."],
        male: ["{A} scopre che da cagnolino piovono coccole e croccantini: si piazza accanto alla ciotola, e basta eroi."]
      },
      finale: ["{A} si trasforma in zanzara e tormenta Malumore tutta la notte: all'alba firma la resa. La città è salva.",
        "{A} si trasforma in varano gigante nel salotto di Malumore: lui scappa e non lascia recapito. Città salva."] },
    "Ipnotizzare con lo Sguardo": { tag: "",
      attacco: {
        ok: ["{A} dice «guardami negli occhi» ai tirapiedi: ora si credono galline e covano il macchinario.",
          "{A} convince i tirapiedi di essere in vacanza: stendono l'asciugamano in mezzo alla strada."],
        perde: ["{A} prova lo sguardo magnetico nello specchietto di un'auto: si convince di non averlo mai avuto."],
        ferito: ["{A} convince un tirapiedi di essere un tucano, e il tucano comincia a beccare: naso blu."]
      },
      robot: {
        ok: ["{A} fissa le lenti del robot: il gigante si crede un barboncino e fa le feste al fornaio.",
          "{A} ordina al pilota del robot di sentirsi un bambino: scende e chiede di andare sulle giostre."],
        perde: ["{A} fissa il robot, che ha occhi a spirale più forti: lo sguardo si consuma e non ipnotizza più nessuno."],
        ferito: ["{A} si specchia nel ginocchio cromato del robot e passa il pomeriggio a fare l'annaffiatoio."],
        male: ["{A} ipnotizza i vicini perché paghino le rate del condominio: nomina ad amministratore a vita."]
      },
      finale: ["{A} guarda Malumore negli occhi e lo convince di essere un nonno buono. Ora regala caramelle: città salva.",
        "{A} fa credere a Malumore di aver già vinto. Lui festeggia e va in pensione: la città è salva."] },
    "Svegliare le Statue": { tag: "",
      attacco: {
        ok: ["{A} sveglia i leoni di pietra del municipio: ruggiscono e i tirapiedi si arrampicano sui lampioni.",
          "Il generale a cavallo si sveglia al fischio di {A} e, brontolando per l'artrite, carica il macchinario."],
        perde: ["Le statue svegliate fanno sciopero per il piccione in testa: {A} non le convince e il potere dorme."],
        ferito: ["{A} sveglia la statua del poeta, che attacca a declamare e non la smette per cinque ore."]
      },
      robot: {
        ok: ["{A} sveglia il gigante della fontana, che prende il robot sottobraccio e gli fa fare un bagno.",
          "Le cariatidi della banca scendono al richiamo di {A} e afferrano il robot per le caviglie."],
        perde: ["Il robot polverizza una statua svegliata: {A} si spaventa tanto che il potere si pietrifica."],
        ferito: ["Il pensatore di bronzo, svegliato da {A}, ci pensa su col piede di bronzo sul suo mantello. ¦ Per ore."],
        male: ["La dea di marmo presenta {A} a uno scultore: da domani si posa in accappatoio, e il costume va in soffitta."]
      },
      finale: ["{A} sveglia tutte le statue della città: fanno un cerchio intorno a Malumore, che si arrende di marmo.",
        "Le statue di {A} portano Malumore sul piedistallo e lo lasciano lì come monumento alla pazienza."] },
    "Spegnere la Gravità": { tag: "",
      attacco: {
        ok: ["{A} spegne la gravità in piazza: i tirapiedi salgono come palloncini e il venditore li lega al carretto.",
          "{A} toglie il peso al camion dei tirapiedi: la brezza lo porta al mare, con loro affacciati ai finestrini."],
        perde: ["{A} spegne la gravità del quartiere e l'interruttore vola via galleggiando. ¦ Mai più ripreso."],
        ferito: ["{A} riaccende il peso senza avvisare: piove di tutto, e la fioriera sceglie proprio la sua testa."]
      },
      robot: {
        ok: ["{A} toglie il peso al robot, che galleggia a pancia in su sopra i tetti muovendo le zampe.",
          "Il robot fa un passo e {A} spegne la gravità sotto il piede: il gigante parte in capriole verso la collina."],
        perde: ["{A} manda il robot in orbita con troppa foga: il potere se ne va attaccato al suo tallone."],
        ferito: ["{A} galleggia dietro al robot, sbatte nel soffitto della stazione e si porta l'orologio stampato in faccia."],
        male: ["{A} prova a dormire senza gravità: meglio di qualsiasi materasso. Il mantello galleggia via, e pazienza."]
      },
      finale: ["{A} toglie la gravità al covo di Malumore: lui e i suoi piani salgono oltre le nuvole. La città è salva.",
        "{A} tiene Malumore a testa in giù finché dalle tasche cadono tutti i telecomandi. La città è salva."] },
    "Evocare un Drago": { tag: "r",
      attacco: {
        ok: ["{A} evoca il drago, che sbadiglia sui tirapiedi: sono tutti abbronzati e tornano a casa.",
          "Il drago di {A} si affeziona al macchinario e lo cova: nessuno osa più toccarlo, neanche Malumore."],
        perde: ["{A} paga il drago a kebab: finito il quartiere, il drago si offende e l'evocazione non funziona più."],
        ferito: ["Il drago lecca {A} per affetto: capelli dritti di bava e odore di cipolla per tre giorni."]
      },
      robot: {
        ok: ["Il drago di {A} si innamora del robot e lo stringe a fuoco lento: il gigante si fonde dalla gioia.",
          "{A} fa soffiare il drago sul fondo del robot: il pilota salta giù coi pantaloni fumanti."],
        perde: ["Il drago scambia il robot per la mamma e se ne va dietro a lui: {A} non lo richiama più."],
        ferito: ["Il drago starnutisce mentre {A} gli sta in groppa: volo a razzo dritto nel pollaio comunale."],
        male: ["{A} scopre che il drago vuole solo essere spazzolato: apre una toelettatura e basta missioni."]
      },
      finale: ["{A} porta il drago nel covo di Malumore per la merenda: il drago mangia i piani e il cattivo si arrende.",
        "Il drago di {A} si siede sulla casa di Malumore e non si alza più. Il supercattivo si ritira."] },
    "Riavvolgere il Tempo": { tag: "",
      attacco: {
        ok: ["{A} riavvolge dieci secondi e sposta il secchio di vernice: il capo tirapiedi ci finisce dentro. ¦ Buona la seconda.",
          "I tirapiedi lanciano la rete, {A} torna indietro e si scansa: la seconda volta si impacchettano da soli."],
        perde: ["{A} tiene premuto «indietro» per rivedere un rigore: il tempo si inceppa e il nastro interiore si spezza."],
        ferito: ["{A} riavvolge a metà di uno starnuto: lo starnuto va avanti e indietro e il naso diventa un pomodoro."]
      },
      robot: {
        ok: ["{A} riavvolge il robot fino al garage, fa sparire la chiave e lo lascia lì a cercarla.",
          "Il robot fa un passo e {A} lo fa rifare all'indietro, poi avanti, poi indietro: gli viene il mal di mare."],
        perde: ["{A} rifà l'attacco al robot trecento volte per farlo perfetto: il potere si consuma come una gomma."],
        ferito: ["A forza di riavvolgere davanti al robot, {A} cammina all'indietro e saluta dicendo «oaic»."],
        male: ["{A} riavvolge la fine della pennichella una volta dopo l'altra: il mantello resta sotto il cuscino."]
      },
      finale: ["{A} riporta Malumore al giorno in cui ebbe l'idea cattiva e gli offre un gelato. Idea scordata, città salva.",
        "Malumore preme il bottone finale, {A} riavvolge: stavolta il bottone è un campanello, e risponde sua zia."] },
    "Creare Campi di Forza": { tag: "",
      attacco: {
        ok: ["{A} copre la piazza con una cupola: le palle di fango dei tirapiedi rimbalzano e tornano sulle tute.",
          "{A} chiude i tirapiedi in una bolla trasparente col loro stereo acceso: dopo tre canzoni si arrendono."],
        perde: ["{A} chiude un riccio in un campo di forza: lui ci va in letargo e si tiene il potere fino a primavera."],
        ferito: ["{A} alza la cupola troppo stretta e resta col naso schiacciato contro il vetro, tipo pesce d'acquario."]
      },
      robot: {
        ok: ["{A} mette una bolla intorno al piede del robot: il gigante zoppica come con un secchio e si ferma.",
          "Il robot tira un bidone, {A} alza lo scudo e il bidone rimbalza dritto sul suo naso di latta."],
        perde: ["Il robot punta un trapano enorme sulla cupola: crac, e il potere di {A} va in frantumi come un piatto."],
        ferito: ["{A} si chiude nella bolla con la zanzara più accanita della città: un'ora di punture senza uscita."],
        male: ["{A} si chiude in una bolla con un libro e la coperta: niente rumori, niente guai, e non ne esce più."]
      },
      finale: ["{A} chiude Malumore in una cupola con un coro di bambini felici: si arrende in tre minuti. Città salva.",
        "{A} fa rimbalzare sul campo di forza il raggio finale, che colpisce Malumore e lo rende gentile. Città salva."] },
    "Viaggiare negli Specchi": { tag: "",
      attacco: {
        ok: ["{A} entra nella vetrina del panettiere ed esce dallo specchietto del furgone, con le chiavi in mano.",
          "I tirapiedi si pettinano davanti al bar: {A} sbuca dallo specchio e grida «bu!». Mollano il macchinario."],
        perde: ["Lo specchio si rompe mentre {A} è a metà strada: si esce sani, ma il passaggio va in mille pezzi."],
        ferito: ["{A} sbaglia specchio ed esce nel salone del barbiere: metà testa rasata prima di riuscire a spiegarsi."]
      },
      robot: {
        ok: ["{A} si affaccia dallo specchio retrovisore del robot e urla «attento!»: il pilota inchioda in mezzo alla via.",
          "{A} alza un grande specchio davanti al robot, entra, esce dall'altra parte e gli stacca la spina alle spalle."],
        perde: ["Il robot appanna tutti gli specchi col suo vapore: {A} ci sbatte il naso e il passaggio resta chiuso."],
        ferito: ["{A} attraversa lo specchio deformante del luna park e ne esce con un braccio lungo e uno corto."],
        male: ["{A} finisce nel camerino di un negozio durante i saldi, prova una tuta comodissima e va a casa con quella."]
      },
      finale: ["{A} attira Malumore davanti allo specchio e lo tira nel mondo al contrario, dove i cattivi fanno le pulizie.",
        "{A} chiude Malumore dentro uno specchietto da borsetta e lo consegna ai pompieri. La città è salva."] },
    "I Poteri di Captain Marvel": { tag: "r",
      attacco: {
        ok: ["{A} si alza in volo con le mani accese: i tirapiedi, abbagliati, si chiudono da soli nel furgone.",
          "{A} spara un raggio nel motore del macchinario di Malumore, che si gonfia e scoppia in popcorn."],
        perde: ["{A} accende tutti i lampioni della provincia per fare scena: finisce l'energia e non si ricarica più."],
        ferito: ["La scarica di luce fa venire a {A} i capelli dritti: la mamma vuole spolverarci il lampadario."]
      },
      robot: {
        ok: ["{A} afferra il robot per un'antenna, lo porta sopra le nuvole e lo lascia scendere col paracadute.",
          "{A} diventa una cometa e gira attorno al robot finché il gigante, con la testa che gira, si sdraia."],
        perde: ["Il robot succhia la luce dalle mani di {A} come da una presa: batteria a zero, per sempre."],
        ferito: ["{A} frena tardi in volo e si stampa sul cartellone del dentifricio: un sorriso gigante sulla schiena."],
        male: ["Arriva la bolletta di tutta quella luce: {A} la legge, sviene e il costume va nell'armadio."]
      },
      finale: ["{A} accende il cielo come a Capodanno e Malumore, che odia le feste, scappa sul primo treno. Città salva.",
        "{A} prende la torre di Malumore in volo e la deposita in mezzo al mare. La città è salva."] },
    "Creare Illusioni": { tag: "",
      attacco: {
        ok: ["{A} fa apparire un burrone in mezzo alla via: i tirapiedi frenano il camion e tornano indietro in punta.",
          "Un finto Malumore creato da {A} ordina «tutti in ferie»: i tirapiedi partono con le pinne sotto il braccio."],
        perde: ["{A} si fa un'illusione così bella, con la pensione a vita, che crede sia vera e scorda come si fa."],
        ferito: ["{A} crea un divano finto, ci crede prima degli altri e piomba nel vuoto: il coccige protesta."]
      },
      robot: {
        ok: ["{A} fa vedere al pilota un cartello «lavori in corso» lungo un chilometro: il robot fa il giro largo.",
          "{A} crea un robot femmina che manda baci: il gigante la insegue fino al lago e ci finisce dentro."],
        perde: ["Il robot porta gli occhiali da vista e ride dell'esercito finto di {A}: dopo quella figura, niente magie."],
        ferito: ["{A} crea una finta nebbia e ci si perde: passa la notte abbracciando un cassonetto e prende il raffreddore."],
        male: ["{A} crea un finto tramonto sul robot, si incanta a guardarlo e decide che da oggi fa solo quello."]
      },
      finale: ["{A} fa apparire una porta con scritto «Trono del mondo»: Malumore entra di corsa, ed è lo sgabuzzino.",
        "{A} crea cento finte zie che chiedono a Malumore quando si sposa: si consegna da solo. La città è salva."] },
    "Diventare Liquido": { tag: "",
      attacco: {
        ok: ["{A} passa sotto la porta del furgone, si ricompone dentro e nasconde la chiave nel calzino del capo.",
          "I tirapiedi corrono: {A} si stende come una pozza sul marciapiede e li manda tutti a gambe all'aria."],
        perde: ["{A} finisce nel secchio del lavapavimenti, che viene rovesciato nel tombino: il potere resta laggiù."],
        ferito: ["{A} passa nel tubo del sifone e rientra con addosso un odore di cavolo lesso che non va via."]
      },
      robot: {
        ok: ["{A} si infila negli ingranaggi del robot, che scivolano, slittano e si inceppano tutti insieme.",
          "{A} scorre nella scatola dei fusibili del robot: un frizzo, un lampo e il gigante va in pausa."],
        perde: ["Il sole di agosto fa evaporare {A} a metà: quando si ricompone, la trasformazione non c'è più."],
        ferito: ["Il robot ha un radiatore bollente: {A} ci passa dentro e ne esce fumante come un raviolo."],
        male: ["{A} si scioglie nella vasca da bagno con le candele e scopre che non vale la pena di ricomporsi."]
      },
      finale: ["{A} allaga il covo di Malumore fino al soffitto e poi si ricompone col telecomando in mano. Città salva.",
        "{A} entra nella tubatura di Malumore e gli spruzza in faccia dalla doccia finché promette di smettere."] },
    "La Spada Laser": { tag: "",
      attacco: {
        ok: ["Vzzz! {A} taglia le cinghie del macchinario, che rotola in discesa con i tirapiedi dietro.",
          "I tirapiedi spengono i lampioni: {A} accende la spada e trova il ladro di lampadine sulla scala."],
        perde: ["{A} affetta mortadelle per tutta la sagra: la spada si scarica e le pile di quel tipo non esistono."],
        ferito: ["{A} fa il mulinello per darsi un tono e si taglia il mantello a frange, stile tenda del macellaio."]
      },
      robot: {
        ok: ["{A} taglia le viti delle ginocchia: il robot si siede in piazza e non riesce più ad alzarsi.",
          "{A} passa la spada sotto i piedi del robot, disegna un cerchio e il gigante sprofonda nel parcheggio."],
        perde: ["Il robot ha una calamita: sfila la spada di mano a {A} e la usa come stuzzicadenti."],
        ferito: ["{A} tiene la spada accesa troppo vicino: sopracciglia bruciacchiate e aria stupita da due giorni."],
        male: ["{A} scopre che la spada gratina le lasagne in tre secondi e passa le serate così, col mantello da tovaglia."]
      },
      finale: ["{A} taglia a fette la macchina del giorno del giudizio e la serve a Malumore su un piatto. Lui si arrende.",
        "{A} affetta la cintura di Malumore: per tenere su i pantaloni deve alzare le mani. La città è salva."] },
    "Il Guanto di Thanos": { tag: "r",
      attacco: {
        ok: ["{A} schiocca le dita e metà del camion sparisce: i tirapiedi guidano in due su una ruota sola.",
          "Uno schiocco di {A} e scompare metà delle tute grigie: i tirapiedi scappano in mutande."],
        perde: ["{A} usa il guanto per far sparire metà delle pulci del cane: il guanto si scarica e si sbriciola."],
        ferito: ["Il guanto è tre taglie in più: {A} lo tira con due braccia e si fa venire uno strappo alla spalla."]
      },
      robot: {
        ok: ["{A} schiocca le dita e al robot resta una sola gamba: fa due saltelli e si sdraia in piazza.",
          "Schiocco di {A}: sparisce metà del serbatoio, e il robot si ferma davanti al benzinaio."],
        perde: ["{A} lascia il guanto sulla sedia del bar: il barista ci pulisce la macchina del caffè e finisce lì."],
        ferito: ["{A} schiocca e sparisce metà dei calzini di casa: un piede al caldo, uno gelato."],
        male: ["{A} fa sparire metà dei piatti sporchi, si siede sul divano col guanto ai piedi e non si alza più."]
      },
      finale: ["{A} schiocca le dita: sparisce la metà cattiva di Malumore e resta un nonno che pota le rose.",
        "Schiocco di {A} e spariscono tutti i telecomandi del cattivo. Malumore si arrende: la città è salva."] },
    "La Batmobile": { tag: "r",
      attacco: {
        ok: ["{A} preme il tasto rosso: la Batmobile spara una rete sui tirapiedi e suona il clacson soddisfatta.",
          "{A} fischia e la Batmobile arriva in retromarcia: spinge il macchinario di Malumore nell'autolavaggio."],
        perde: ["{A} lascia la Batmobile in seconda fila sotto il municipio: il carro attrezzi se la porta via."],
        ferito: ["{A} preme il tasto sbagliato: il sedile parte verso il cielo e l'atterraggio è su un tendone."]
      },
      robot: {
        ok: ["{A} lancia la Batmobile in tondo col cavo al traino: il robot si arrotola e cade come un salame.",
          "{A} accende gli abbaglianti dritti nelle lenti del robot, che si copre gli occhi e va a sbattere."],
        perde: ["{A} mette il diesel nella Batmobile, che voleva altro: un colpo di tosse davanti al robot, e basta."],
        ferito: ["{A} chiude il mantello nella portiera e parte a razzo: lo strascico spazza tre vie e torna grigio."],
        male: ["{A} parcheggia la Batmobile in riva al mare, reclina il sedile e scopre che non serve altro. Tuta nel baule."]
      },
      finale: ["{A} accende i razzi e insegue Malumore finché lui, senza fiato, si arrende su una panchina. Città salva.",
        "{A} schiaccia il tasto che nessuno osava: la Batmobile aspira Malumore nel portabagagli. La città è salva."] },
    "Entrare nei Sogni": { tag: "",
      attacco: {
        ok: ["{A} entra nel sogno di Malumore e gli mostra la città già distrutta: lui resta a letto soddisfatto.",
          "{A} si infila nel pisolino del capo tirapiedi e gli urla «sciopero!»: al risveglio non muove un dito."],
        perde: ["{A} entra nel sogno di un neonato, che piange e sbatte la porta: l'accesso ai sogni resta chiuso."],
        ferito: ["{A} si addormenta sul pavimento per entrare in un sogno e si sveglia col rilievo delle piastrelle."]
      },
      robot: {
        ok: ["{A} si infila nel sonnellino del pilota e gli fa sognare un prato: il robot si sdraia anche lui.",
          "Nel sogno del pilota {A} fa la sveglia: lui si alza di colpo, batte la testa e spegne tutto."],
        perde: ["Il pilota beve quattro caffè e non chiude più occhio: {A} aspetta mesi e il potere si arrugginisce."],
        ferito: ["Nel sogno del pilota {A} deve fare l'interrogazione di matematica: si sveglia sudando."],
        male: ["{A} si addormenta in un sogno bellissimo con la spiaggia e decide di restare lì, mantello compreso."]
      },
      finale: ["{A} regala a Malumore un sogno in cui tutti lo abbracciano: al risveglio non vuole più fare danni.",
        "{A} entra nel sogno di Malumore e gli fa dire la password a voce alta. Spento tutto, città salva."] },
    "L'Onda Energetica di Goku": { tag: "r",
      attacco: {
        ok: ["{A} urla così a lungo che i tirapiedi si avvicinano a chiedere se va tutto bene: e lì parte il botto.",
          "Una luce azzurra esce dalle mani di {A} e manda il macchinario sul tetto del supermercato."],
        perde: ["{A} carica l'onda dalle nove a cena: la mamma chiama, l'energia evapora e non si riaccende più."],
        ferito: ["L'onda parte al contrario e spedisce {A} dentro la siepe: foglie nel costume fino a domenica."]
      },
      robot: {
        ok: ["{A} lancia l'onda sotto i piedi del robot, che decolla come un tappo e atterra nel campo di broccoli.",
          "{A} centra il robot in pieno petto: si spengono le luci e dalla pancia cade il pilota con le ciabatte."],
        perde: ["{A} sbaglia una sillaba dell'urlo davanti al robot: esce una bolla di sapone, e il potere va con lei."],
        ferito: ["Dopo il colpo i capelli di {A} restano gialli e dritti: al semaforo lampeggiano."],
        male: ["{A} si sgola contro il robot e scopre una voce da teatro: feste di piazza, e il mantello fa da sipario."]
      },
      finale: ["{A} carica l'onda per tre giorni: Malumore, stanco di aspettare, si arrende. La città è salva.",
        "{A} spazza via il covo con un'onda azzurra: a Malumore restano il pigiama e il cuscino. Città salva."] },
    "Lo Sguardo di Medusa": { tag: "",
      attacco: {
        ok: ["{A} guarda i tirapiedi, che restano di pietra in posa da ballo: i turisti li fotografano per un'ora.",
          "{A} pietrifica il capo con il telecomando a mezz'aria: i piccioni ci costruiscono il nido."],
        perde: ["{A} si mette gli occhiali da sole del mercato per fare scena: la pietra resta imprigionata nelle lenti."],
        ferito: ["I serpenti in testa a {A} si annodano tra loro: due ore di spazzola e strilli."]
      },
      robot: {
        ok: ["{A} fissa il pilota dal finestrino: lui diventa di sasso coi piedi sul freno. Robot fermo.",
          "Lo sguardo di {A} trasforma le ginocchia del robot in marmo: il gigante fa da monumento in piazza."],
        perde: ["{A} si vede nello specchietto del robot e resta di pietra: quando si scioglie, lo sguardo è normale."],
        ferito: ["Un serpente di {A} si offende col robot e per giorni mordicchia le orecchie di chi l'ha in testa."],
        male: ["Il serpentello preferito di {A} vuole dormire in braccio: per non svegliarlo, niente più imprese."]
      },
      finale: ["{A} fa di Malumore una statua con la lingua di fuori e la mette in piazza. La città è salva.",
        "{A} fa diventare di pietra la macchina finale: Malumore la spinge a mano, si stanca e si arrende."] },
    "Il Tocco di Re Mida": { tag: "",
      attacco: {
        ok: ["{A} tocca il camion dei tirapiedi: ora è d'oro massiccio e sprofonda nell'asfalto fino ai finestrini.",
          "{A} sfiora le tute dei tirapiedi, che diventano d'oro: troppo pesanti, restano piantati come birilli."],
        perde: ["{A} si gratta il naso col dito magico, si ferma giusto in tempo e giura di non usarlo mai più."],
        ferito: ["{A} stringe il panino della pausa: oro. Il pranzo salta e lo stomaco brontola davanti a tutti."]
      },
      robot: {
        ok: ["{A} indora un solo piede del robot: troppo pesante, il gigante gira in tondo come un compasso.",
          "{A} tocca il telecomando del capo, che diventa un lingotto: non ha più tasti e il robot si spegne."],
        perde: ["Il robot è di ottone: {A} lo tocca e il potere, confuso da tanto luccichio, se ne resta lì dentro."],
        ferito: ["{A} si appoggia al mantello, che si fa d'oro: per spostarsi serve un carrello della spesa."],
        male: ["{A} indora per sbaglio la tuta: pesa un quintale, non entra nessuno, e fa il soprammobile in salotto."]
      },
      finale: ["{A} trasforma tutto il covo di Malumore in oro: lui lo lucida giorno e notte e scorda di essere cattivo.",
        "{A} indora le scarpe di Malumore: inchiodato dal peso, non gli resta che arrendersi. La città è salva."] },
    "Una Voce a cui Tutti Obbediscono": { tag: "r",
      attacco: {
        ok: ["{A} dice «seduti» e i tirapiedi si siedono sull'asfalto, insieme a tutta la fila alla posta.",
          "«A casa e a letto!» tuona {A}: i tirapiedi si mettono il pigiama e spengono le luci."],
        perde: ["{A} comanda «zitti tutti», compresa la propria gola: il potere obbedisce e non parla più."],
        ferito: ["{A} grida ai tirapiedi «saltate», ma obbedisce tutto il quartiere: dal piano di sopra piove un lampadario."]
      },
      robot: {
        ok: ["{A} ordina al pilota di fare la riverenza: il robot si piega in avanti e resta incastrato.",
          "«Rimetti tutto com'era!» dice {A}, e il robot, mortificato, risistema le fioriere una a una."],
        perde: ["Il pilota porta i tappi: la voce di {A} si spacca contro la gomma e non torna."],
        ferito: ["{A} urla al robot finché la voce fa il fischio della teiera: mezzo quartiere corre a spegnere il gas."],
        male: ["{A} dice alla città «lasciatemi in pace»: obbediscono tutti, e il mantello resta a fare la polvere."]
      },
      finale: ["{A} ordina a Malumore «chiedi scusa e vai a zappare»: lui obbedisce. La città è salva.",
        "{A} fa dire a Malumore «sono un tenerone» in diretta. Non si riprende più e la città è salva."] },
    "Scambiarsi di Corpo": { tag: "",
      attacco: {
        ok: ["{A} entra nel corpo del capo tirapiedi e ordina: «Tutti a casa, offro la pizza». Obbediscono.",
          "{A} si scambia con un piccione, legge il piano dal davanzale e torna in tempo per staccare la spina."],
        perde: ["{A} si scambia col gatto del bar, che coi superpoteri in zampa rifiuta di restituirli."],
        ferito: ["{A} riprende il suo corpo dopo che il tirapiedi ci ha mangiato tre peperonate. ¦ Che notte."]
      },
      robot: {
        ok: ["{A} si trasferisce nel robot, fa un inchino alla piazza e va a mettersi da solo nel cassone dei rottami.",
          "{A} finisce nel corpo del pilota, apre il libretto di istruzioni e preme «spegni per le ferie»."],
        perde: ["{A} si scambia con la lavatrice del robot: ci vogliono ore per uscire, e il potere resta nel cestello."],
        ferito: ["Nel corpo del robot {A} sbatte il ginocchio al campanile, e il dolore torna a casa insieme."],
        male: ["{A} si scambia col bradipo dello zoo, ci sta comodissimo e chiede di restare: le imprese finiscono lì."]
      },
      finale: ["{A} entra in Malumore, va in TV e annuncia: «Mi arrendo e chiedo scusa». Poi torna nel suo corpo.",
        "{A} scambia Malumore con un pesce rosso: il supercattivo ora fa le bolle in salotto. La città è salva."] },
    "Moltiplicare le Cose": { tag: "",
      attacco: {
        ok: ["{A} moltiplica una buccia di banana per mille: i tirapiedi pattinano fino al fiume.",
          "{A} fa di un tombino una ventina: il camion dei cattivi trova solo buchi e si arrende."],
        perde: ["{A} moltiplica il proprio potere per mille: ogni pezzetto è così piccolo che non raddoppia una briciola."],
        ferito: ["{A} moltiplica le scarpe e ci finisce sotto: due giorni a cercare quelle giuste con i piedi gonfi."]
      },
      robot: {
        ok: ["{A} moltiplica i piedi del robot: con sei gambe inciampa e si annoda come un polpo.",
          "{A} fa mille copie del telecomando: il pilota preme quello sbagliato per tutto il pomeriggio."],
        perde: ["Il robot fotocopia {A}: il potere va tutto alla copia, che ringrazia e parte per le Maldive."],
        ferito: ["{A} moltiplica i bulloni e il mucchio crolla addosso: la tuta tintinna a ogni passo."],
        male: ["{A} moltiplica le lasagne e apre la porta a tutto il rione: cena infinita, mantello sotto la pentola."]
      },
      finale: ["{A} moltiplica le zie di Malumore per cento: tutte chiedono di vederlo mangiare. Si arrende.",
        "{A} fa di una sola puzzola un intero zoo nel covo: Malumore fugge oltre confine. La città è salva."] },
    "Urlo Supersonico": { tag: "r",
      attacco: {
        ok: ["{A} urla «PRANZO!» e i tirapiedi mollano i macchinari e corrono a tavola. ¦ Era lunedì.",
          "{A} urla nel megafono di Malumore: vibra così forte che il macchinario perde tutti i bulloni."],
        perde: ["{A} urla contro tutti i droni insieme e resta con un filo di voce, per sempre."],
        ferito: ["{A} prende fiato per urlare e ingoia un moscerino. Tossisce per tutta la giornata."]
      },
      robot: {
        ok: ["{A} urla nell'orecchio del robot: gli si svitano le viti e le braccia cadono una per volta.",
          "{A} canta un acuto e i fari del robot esplodono in coriandoli: ora cammina a tentoni e si ferma."],
        perde: ["{A} urla più forte del robot, che risponde più forte ancora. La voce potente sparisce per sempre."],
        ferito: ["Il robot ripete l'urlo di {A} col suo megafono: fischio alle orecchie e passo storto."],
        male: ["{A} urla al robot e sveglia tutto il palazzo. Il condominio vota: basta mantello, e così sia."]
      },
      finale: ["{A} urla il nome di Malumore e la sua torre si sfalda come un biscotto. La città è salva.",
        "{A} fa un urlo tanto lungo che Malumore chiede pietà e giura di stare zitto per sempre."] },
    "Diventare Minuscolo": { tag: "",
      attacco: {
        ok: ["{A} rimpicciolisce come un cece, entra nel cannone di Malumore e mette il tappo da dentro.",
          "{A} diventa come una formica, entra nelle scarpe dei tirapiedi e fa il solletico. ¦ Attacco sospeso."],
        perde: ["{A} rimpicciolisce tanto che il potere si perde tra le briciole e non si ritrova più."],
        ferito: ["{A} lega le stringhe ai tirapiedi, ma uno starnuto provoca un tuffo nel sugo: costume da buttare."]
      },
      robot: {
        ok: ["{A} entra nel robot da una fessura e stacca un filo: il colosso si siede a riflettere.",
          "Il pilota scambia {A} per un moscerino e, a furia di manate sul cruscotto, spegne il robot."],
        perde: ["{A} attraversa gli ingranaggi e ci lascia il potere: esce a grandezza normale, e basta così."],
        ferito: ["{A} ferma il robot dall'interno, ma un aspirapolvere passa: si esce con addosso un chilo di polvere."],
        male: ["Tra le briciole {A} scopre un mondo di formiche gentili e accetta il posto di capo cantiere."]
      },
      finale: ["{A} entra nell'orecchio di Malumore e canta a squarciagola: il cattivo promette di sparire.",
        "{A} si infila nel computer del covo e cancella il piano, un tasto alla volta saltandoci sopra. Vinto!"] },
    "Corpo di Gomma": { tag: "",
      attacco: {
        ok: ["{A} si tende tra due lampioni e i tirapiedi ci rimbalzano dritti dentro i cassonetti.",
          "I tirapiedi lanciano pomodori: {A} si allarga come un telo e glieli rispedisce tutti. ¦ Già passati."],
        perde: ["{A} si stira per afferrare un drone lontano e resta molliccio: la gomma non scatta più."],
        ferito: ["{A} rimbalza sui tirapiedi e finisce contro un semaforo. Bernoccolo elastico."]
      },
      robot: {
        ok: ["{A} si avvolge attorno alle caviglie del robot come un elastico e lui fa un tuffo nel prato.",
          "{A} si tende tra due platani e lancia un sacco di farina negli occhi del robot."],
        perde: ["Il robot tira {A} come una gomma da masticare: la forma torna, l'elasticità no."],
        ferito: ["Il robot calpesta {A} come una frittella. Si rigonfia, ma con le braccia una più lunga."],
        male: ["{A} diventa così comodo che il quartiere fa di quella pancia il divano ufficiale: fine delle imprese."]
      },
      finale: ["{A} si gonfia come un canotto e spinge il covo di Malumore fino al mare. La città è salva.",
        "{A} si tende come una fionda e rispedisce Malumore a casa sua, sul divano. Ci resta: città salva."] },
    "Gli Artigli di Wolverine": { tag: "",
      attacco: {
        ok: ["Gli artigli di {A} tranciano le corde del telone: Malumore ci finisce sotto come sotto le coperte.",
          "{A} fa «sching» con gli artigli e i tirapiedi ricordano tutti di aver lasciato il gas aperto."],
        perde: ["{A} passa sotto il metal detector della banca: gli artigli si offendono e non escono più."],
        ferito: ["{A} affetta i cavi dei tirapiedi, ma si gratta il naso per abitudine: un cerotto gigante."]
      },
      robot: {
        ok: ["Con due graffi {A} apre il polpaccio del robot come un pacco postale e spegne il motore.",
          "{A} si arrampica sul robot piantando gli artigli, come su un palo della cuccagna, fino all'interruttore."],
        perde: ["{A} taglia la gamba al robot, gli artigli si incastrano nel metallo e restano lì per sempre."],
        ferito: ["{A} taglia il cavo sbagliato: il robot si ferma, ma una scossa arriccia sopracciglia e capelli."],
        male: ["{A} sfoltisce le siepi del quartiere in tre colpi e apre un vivaio: fine delle missioni."]
      },
      finale: ["{A} affetta il piano di Malumore in coriandoli e li lancia sulla città: è festa e il cattivo fugge.",
        "Malumore si chiude in cassaforte: {A} la apre come una scatola di tonno e lui firma la resa. Vinto!"] },
    "Parlare coi Gatti": { tag: "",
      attacco: {
        ok: ["{A} chiede aiuto ai gatti del cortile, che si sdraiano sui comandi dei tirapiedi. Tutto fermo.",
          "Il gatto del panettiere avvisa {A} che i droni arrivano dal forno: la gente si ripara in tempo."],
        perde: ["{A} dimentica di portare i croccantini. I gatti fanno sciopero e non rispondono mai più."],
        ferito: ["{A} traduce male «coda» e il gatto si offende: graffio sul naso."]
      },
      robot: {
        ok: ["{A} convince venti gatti a dormire sulla testa del robot: lui non osa più muoversi.",
          "I gatti, su richiesta di {A}, masticano i cavi del robot finché si spegne come un lampadario."],
        perde: ["{A} promette ai gatti un tonno che non arriva. Non si fidano più e il dialogo si chiude."],
        ferito: ["Il gatto consiglia a {A} un salto facile: facile per un gatto. Caviglia storta."],
        male: ["{A} finisce a fare da interprete a trenta gatti del quartiere, a tempo pieno. Addio mantello."]
      },
      finale: ["{A} manda mille gatti a graffiare la poltrona di Malumore: lui cede pur di salvarla.",
        "Il gatto di Malumore confessa a {A} il codice del piano: lo annulla e la città è salva."] },
    "Superudito": { tag: "",
      attacco: {
        ok: ["{A} sente i tirapiedi sussurrare il piano da tre isolati e li aspetta alla porta col tè.",
          "{A} sente lo stomaco dei tirapiedi brontolare dietro l'angolo. ¦ Imboscata annullata per fame."],
        perde: ["Malumore accende mille trombette da stadio: {A} si tappa le orecchie e il potere non torna più."],
        ferito: ["{A} scopre la trappola dai passi, ma poi un tirapiede starnutisce vicino: fischio nelle orecchie."]
      },
      robot: {
        ok: ["{A} sente il cigolio di una vite allentata, la svita e il robot perde un ginocchio per strada.",
          "Dal ronzio {A} capisce che il pilota russa: aspetta la russata più forte e gli sfila la chiave."],
        perde: ["Il robot suona la sirena nell'orecchio di {A}, che da quel momento sente come tutti gli altri."],
        ferito: ["{A} segue i passi del robot a occhi chiusi e va a sbattere contro un palo: un bernoccolo cantante."],
        male: ["{A} sente i segreti del condominio, apre uno sportello di consigli e non ha più tempo per i tetti."]
      },
      finale: ["{A} sente Malumore confessare che dorme col peluche, lo dice al megafono e il cattivo se ne va.",
        "{A} sente il codice che il cattivo bisbiglia in fondo al covo, lo ripete e il piano si spegne."] },
    "Superfiuto": { tag: "",
      attacco: {
        ok: ["{A} annusa il panino alla mortadella nel camion dei tirapiedi e li trova nascosti dietro l'edicola.",
          "Nel fumo dei macchinari {A} segue il profumo di ragù e riporta a casa la nonna smarrita."],
        perde: ["{A} annusa la bomboletta puzzolente dei tirapiedi e il naso va in ferie per sempre."],
        ferito: ["{A} inciampa col naso per terra seguendo una pizza. Naso rosso come un pomodoro."]
      },
      robot: {
        ok: ["{A} sente puzza di olio bruciato e trova il punto debole sotto l'ascella del robot.",
          "{A} fiuta la benzina e indica il serbatoio: un tappo tolto e il robot si ferma a secco."],
        perde: ["Il robot emette profumo di lavanda industriale: il naso di {A} si tappa e non si stura più."],
        ferito: ["{A} annusa troppo da vicino il tubo di scarico del robot e starnutisce fino a notte."],
        male: ["Un profumiere sente del naso di {A} e offre uno stipendio: il mantello va in un cassetto."]
      },
      finale: ["{A} fiuta il deodorante di Malumore fino al covo segreto e spegne tutto. La città è salva.",
        "{A} scopre dal profumo che il piano è dentro una lasagna. La mangia: fine del cattivo."] },
    "Saltare Altissimo": { tag: "",
      attacco: {
        ok: ["{A} salta sul furgone dei tirapiedi e ci rimbalza finché le portiere si chiudono da sole.",
          "{A} salta fino ai droni, ne prende uno per zampa e li usa come manici per atterrare piano."],
        perde: ["{A} salta tanto in alto da colpire il cielo: il potere resta su una nuvola e non scende."],
        ferito: ["{A} piomba dall'alto sui tirapiedi, ma atterra sul tendone del bar: rimbalzo e capriola in vasca."]
      },
      robot: {
        ok: ["Un balzo e {A} atterra sulla testa del robot, preme «stop» e saluta tutti dall'alto.",
          "{A} saltella sulle spalle del robot da un lato all'altro: quello gira per seguire e si avvita."],
        perde: ["{A} prende lo slancio per scavalcare il robot e al ritorno le gambe sono normali, da pensionato."],
        ferito: ["{A} salta sul robot, centra l'antenna col mento e scende con la mandibola che scricchiola."],
        male: ["Un allenatore vede il salto di {A} e propone le Olimpiadi: il mantello va nella valigia."]
      },
      finale: ["{A} salta sul dirigibile di Malumore e apre la valvola: il cattivo scende giù coi suoi piani.",
        "Con un balzo mai visto {A} atterra nel covo dal camino, proprio sul bottone rosso. La città è salva!"] },
    "Calamita Umana": { tag: "",
      attacco: {
        ok: ["{A} attira chiavi, fibbie e macchinari dei tirapiedi, che restano in mutande senza cinture.",
          "{A} richiama tutti i droni come calamite sul frigo. ¦ Mancava solo la lista della spesa."],
        perde: ["{A} attira per sbaglio una gru intera e la carica magnetica si esaurisce sotto il peso."],
        ferito: ["{A} si attacca a un tombino in pieno centro e resta lì finché arriva il fabbro."]
      },
      robot: {
        ok: ["{A} richiama i bulloni del robot uno per uno: il gigante si smonta come un mobile svedese.",
          "{A} si piazza in mezzo alla strada e fa sbattere le braccia di ferro del robot tra loro. Incastrato."],
        perde: ["Il robot ha il polo opposto più forte: {A} si smagnetizza e non attira più nemmeno una graffetta."],
        ferito: ["Il ginocchio del robot è di ferro: {A} ci si appiccica e si stacca col mal di schiena."],
        male: ["{A} attira le forchette di tutto il condominio a cena, si stufa di staccarsele e chiude col mantello."]
      },
      finale: ["{A} attira il robot, il razzo e la dentiera di metallo di Malumore. Lui promette tutto.",
        "{A} tira a sé ogni vite del covo nemico, che crolla in un mucchio di ferraglia. Città salva."] },
    "Brillare al Buio": { tag: "",
      attacco: {
        ok: ["Malumore spegne tutta la città, ma {A} si accende come un lampione e guida la gente in piazza.",
          "I tirapiedi attaccano al buio: {A} si illumina di colpo e li coglie con le mani nel sacco. ¦ Cheese!"],
        perde: ["{A} brilla al massimo contro i tirapiedi e fa «puf» come una lampadina vecchia: luce finita."],
        ferito: ["La luce di {A} abbaglia i tirapiedi, ma attira tutte le zanzare del quartiere: pizzichi ovunque."]
      },
      robot: {
        ok: ["{A} brilla dritto nella telecamera del robot: quello vede solo bianco e si siede sul marciapiede.",
          "Il robot cerca di notte: {A} brilla a intermittenza come un faro e lo fa camminare in cerchio."],
        perde: ["{A} si concentra in un lampo accecante sul robot: la luce finisce tutta, come una pila scarica."],
        ferito: ["Il robot si scotta gli occhi e molla il colpo, ma il naso di {A} brilla rosso per una settimana."],
        male: ["Una discoteca offre a {A} il posto di palla stroboscopica: il mantello diventa tenda del locale."]
      },
      finale: ["{A} brilla così tanto che Malumore chiede gli occhiali da sole, firma la resa e scappa al buio.",
        "Il cattivo vuole la notte eterna: {A} diventa un piccolo sole e la città intera è salva."] },
    "Fare la Nebbia": { tag: "",
      attacco: {
        ok: ["{A} fa nebbia fitta e i tirapiedi si arrestano da soli, abbracciandosi per sbaglio.",
          "{A} fa nebbia, e i tirapiedi caricano i macchinari sul primo camion che trovano: quello dei rifiuti."],
        perde: ["{A} fa nebbia tutta la mattina: finisce la scorta e non ne esce più neanche uno sbuffo."],
        ferito: ["{A} si perde nella propria nebbia e va a sbattere contro il chiosco dei giornali."]
      },
      robot: {
        ok: ["{A} annebbia gli occhiali del robot, che cerca il panno per pulirli e si siede sul marciapiede.",
          "Nella nebbia di {A} il robot crede di essere a Milano e si ferma a chiedere indicazioni."],
        perde: ["Il robot accende un ventilatore gigante: la nebbia si disperde e {A} non ne fa più."],
        ferito: ["{A} si nasconde nella nebbia ma ha le scarpe bagnate: scivola e si storce la schiena."],
        male: ["Una cantante assume {A} per la nebbia sul palco: tournée di tre anni, il mantello resta nell'armadio."]
      },
      finale: ["{A} avvolge Malumore nella nebbia: lui gira tre giorni e finisce in caserma a chiedere scusa.",
        "Nella nebbia di {A} il robot urta la torre di Malumore, che crolla. In città torna il sole."] },
    "Far Crescere le Piante": { tag: "",
      attacco: {
        ok: ["{A} fa esplodere di zucchine il furgone dei tirapiedi: non si apre più nemmeno lo sportello.",
          "{A} fa crescere l'erba sotto i tirapiedi: in un minuto sono in un prato alto due metri, e si perdono."],
        perde: ["{A} fa crescere una quercia così grande che il potere finisce nelle radici e lì rimane."],
        ferito: ["L'edera di {A} lega i tirapiedi, poi si affeziona e si attorciglia anche al suo mantello."]
      },
      robot: {
        ok: ["Un fagiolo magico di {A} si arrotola alle gambe del robot: ora sembra un arrosto allo spago.",
          "Nelle giunture del robot {A} fa spuntare margherite a mazzi: cigola, si ferma e sembra un prato."],
        perde: ["{A} fa crescere una foresta contro il robot e, finita la forza, anche il potere appassisce."],
        ferito: ["Il cactus di {A} ferma il robot, ma nella caduta finisce tra le spine pure il fondoschiena."],
        male: ["{A} fa crescere pomodori grossi come meloni, si innamora dell'orto e lascia il mantello sullo spaventapasseri."]
      },
      finale: ["{A} fa crescere una giungla dentro il covo di Malumore: lui scappa starnutendo e non torna più.",
        "{A} chiude il piano di Malumore sotto una zucca enorme, e il cattivo ci piange sopra: città salva!"] },
    "Comandare gli Elettrodomestici": { tag: "r",
      attacco: {
        ok: ["{A} ordina alle lavatrici del palazzo di sputare schiuma: i tirapiedi scivolano via in fila.",
          "{A} ordina alle radiosveglie di suonare: i tirapiedi credono che il turno sia finito e timbrano l'uscita."],
        perde: ["{A} litiga con il tostapane, che convoca il sindacato: nessun elettrodomestico obbedisce più."],
        ferito: ["Il frullatore esegue l'ordine di {A} troppo bene: faccia piena di banana e capelli appiccicati."]
      },
      robot: {
        ok: ["{A} manda cento aspirapolvere a mordere le caviglie del robot, che scappa saltellando.",
          "{A} apre tutti i phon del quartiere contro il robot: si surriscalda e va in ferie."],
        perde: ["Il robot è più moderno e convince frigo e forni a licenziare {A}. Potere perso."],
        ferito: ["Il ventilatore si ribella e spedisce sul tetto il mantello di {A}. ¦ Era stirato."],
        male: ["{A} scopre che comandare le lavatrici rende bene e apre una lavanderia. Addio mantello."]
      },
      finale: ["{A} fa marciare tutti i frigoriferi della città sul covo di Malumore: resa al fresco.",
        "La caffettiera di Malumore, agli ordini di {A}, gli nega il caffè. Lui molla tutto."] },
    "Far Addormentare la Gente": { tag: "",
      attacco: {
        ok: ["{A} canticchia piano e i tirapiedi si addormentano a catena sul marciapiede, con la coperta.",
          "{A} sbadiglia davanti al capo dei tirapiedi. Sbadiglia lui, sbadigliano tutti: buonanotte all'attacco."],
        perde: ["{A} si addormenta davanti allo specchio del negozio: al risveglio il potere dorme ancora."],
        ferito: ["{A} stende i tirapiedi, ma lo sbadiglio torna indietro: un pisolino in piedi e fronte sul palo."]
      },
      robot: {
        ok: ["{A} sussurra una ninna nanna al megafono: il pilota crolla e il robot si sdraia sul prato.",
          "Il robot ha un tecnico in cabina: {A} gli conta le pecore dalla finestra e quello russa al volante."],
        perde: ["{A} prova ad addormentare il robot, che non dorme: la forza si esaurisce in sbadigli vuoti."],
        ferito: ["Il pilota si addormenta e il robot si accascia proprio sul mantello di {A}, che si strappa."],
        male: ["I genitori del quartiere pagano {A} a ore per le notti: il mantello diventa copertina di una culla."]
      },
      finale: ["{A} fa crollare Malumore in un sonno di cent'anni, con ciuccio e pigiama. La città è salva!",
        "Il cattivo prepara il colpo finale: {A} gli legge il suo stesso piano ad alta voce e lui si addormenta."] },
    "Cambiare i Semafori": { tag: "",
      attacco: {
        ok: ["{A} mette rosso ai tirapiedi e loro, ligi al codice, restano fermi fino al tramonto.",
          "{A} dà il verde a tutti i camion della spesa: i tirapiedi restano murati tra zucchine e surgelati."],
        perde: ["{A} fa lampeggiare i semafori per scena: il quadro elettrico fa puff e il potere non torna."],
        ferito: ["{A} gioca coi colori in mezzo alla strada: una bici col verde centra un ginocchio. Che livido."]
      },
      robot: {
        ok: ["{A} dà il rosso al robot, che è educatissimo e aspetta un verde che non arriva mai.",
          "{A} accende tutti i verdi insieme: camion e api Piaggio fanno muro attorno ai piedi del robot."],
        perde: ["Il robot schiaccia la centralina dei semafori: da quel momento {A} comanda solo il giallo."],
        ferito: ["Il robot non rispetta il rosso e {A} salta nella siepe. Spine dappertutto."],
        male: ["Il Comune offre a {A} i semafori a vita: stipendio fisso e il mantello va nell'armadio."]
      },
      finale: ["{A} tiene Malumore fermo al rosso per tre giorni. Lui si annoia e promette di fare il bravo.",
        "{A} manda il camion di Malumore contro un vicolo cieco a colpi di verde. La città è salva."] },
    "L'Arco di Occhio di Falco": { tag: "",
      attacco: {
        ok: ["{A} scocca una freccia a ventosa sul bottone del macchinario: si spegne con uno sbuffo.",
          "I tirapiedi scappano col telecomando: {A} glielo sfila di mano da tre isolati, con una freccia a ventosa."],
        perde: ["{A} tira l'ultima freccia senza pensarci: l'arco fa «crac» e si spezza in due per sempre."],
        ferito: ["Le ventose di {A} inchiodano i tirapiedi, ma una torna indietro e resta sulla fronte."]
      },
      robot: {
        ok: ["{A} spara una freccia con un calzino di una settimana nella presa d'aria del robot, che si blocca.",
          "Con una freccia legata al filo da stendere {A} annoda i piedi del robot, che inciampa piano."],
        perde: ["{A} tira tutte le frecce al robot, che le usa come stuzzicadenti: la faretra resta vuota."],
        ferito: ["{A} centra il robot in pieno, ma la corda dell'arco schiocca sul polso: gonfio come un salame."],
        male: ["In fiera {A} vince trenta peluche al tiro a segno e decide di aprire una bancarella."]
      },
      finale: ["{A} ha una freccia sola: entra dal camino, centra il tasto rosso di Malumore e la città è salva.",
        "Una freccia a ventosa di {A} appiccica Malumore al soffitto del suo covo, che da lì firma la resa."] },
    "Parlare Tutte le Lingue": { tag: "",
      attacco: {
        ok: ["I tirapiedi stranieri non capiscono gli ordini. {A} traduce «andate a casa» in tutte e venti.",
          "{A} parla in dialetto stretto alla radio dei tirapiedi. Si offendono fra loro e l'attacco salta."],
        perde: ["{A} mescola trenta lingue insieme: la testa fa nodo e da oggi parla solo il dialetto."],
        ferito: ["{A} sbaglia una parola in lingua straniera e un tirapiedi offeso risponde col secchio: costume ristretto."]
      },
      robot: {
        ok: ["{A} parla la lingua delle macchine e convince il robot che è domenica. Lui chiude tutto.",
          "{A} legge le istruzioni del robot, scritte in un finlandese antico, e trova il tasto «PAUSA»."],
        perde: ["Il robot usa un bip segretissimo. {A} prova a imitarlo e perde tutte le lingue insieme."],
        ferito: ["{A} traduce «fermati» in robotese e sbaglia accento: il gigante soffia via il mantello."],
        male: ["{A} diventa interprete ufficiale ai congressi: viaggi, buffet, e mai più mantelli."]
      },
      finale: ["{A} trova la lingua dell'infanzia di Malumore e gli canta una ninna nanna. Lui smette per sempre.",
        "{A} traduce il piano di Malumore al robot al contrario: il gigante lo arresta. Città salva."] },
    "Fare Bolle Giganti": { tag: "",
      attacco: {
        ok: ["{A} soffia una bolla enorme che racchiude i tirapiedi e li porta a spasso sopra il mercato.",
          "I droni piombano sulla piazza: {A} li chiude in una bolla ciascuno e i bambini ci giocano a pallone."],
        perde: ["{A} finisce il sapone e usa lo shampoo del cane: le bolle non tornano più."],
        ferito: ["La schiuma di {A} fa scivolare tutti i tirapiedi, poi anche chi l'ha soffiata: sedere ammaccato."]
      },
      robot: {
        ok: ["{A} chiude il robot in una bolla grande come un condominio, che galleggia via verso il porto.",
          "Il pavimento di sapone di {A} fa scivolare il robot in spaccata: non riesce più ad alzarsi."],
        perde: ["La bolla di {A} scoppia sulla punta del robot e con quel «plop» il potere svanisce."],
        ferito: ["{A} intrappola il robot, ma resta anche dentro la bolla: tre ore di rotolamento e nausea."],
        male: ["Ai matrimoni tutti vogliono le bolle di {A}: il mantello va in soffitta e l'agenda si riempie."]
      },
      finale: ["{A} avvolge Malumore in una bolla d'argento che sale lassù, dove nessuno fa rumore. È finita!",
        "{A} riempie di schiuma il covo fino al tetto: Malumore esce in accappatoio e si arrende."] },
    "Pelle di Roccia": { tag: "",
      attacco: {
        ok: ["I tirapiedi lanciano sassi di gommapiuma: {A} li prende sul petto e loro si vergognano.",
          "Il macchinario di Malumore perfora tutto, poi trova {A}. ¦ Punta spuntata, garanzia scaduta."],
        perde: ["{A} si spalma di crema idratante prima dello scontro e la roccia si scioglie per sempre."],
        ferito: ["La pelle di roccia di {A} non protegge il naso: un drone ci sbatte sopra, bernoccolo."]
      },
      robot: {
        ok: ["{A} si mette sotto il piede del robot come un masso: il gigante inciampa e va lungo disteso.",
          "Il robot dà uno schiaffetto a {A}, si ammacca la mano e torna a casa piangendo olio."],
        perde: ["Il robot ha un martello pneumatico: {A} perde la crosta a scaglie e torna di pelle normale."],
        ferito: ["Il robot usa {A} come fermaporta: la pelle tiene, il collo no. ¦ Guarda sempre a sinistra."],
        male: ["{A} si accorge che al museo cercano una statua vera: stipendio fisso e tanto riposo."]
      },
      finale: ["{A} si mette davanti al macchinario finale di Malumore, che si spacca contro. La città è salva.",
        "Malumore prova tutte le sue armi su {A}: si rompono una a una, e lui promette di smettere."] },
    "Comandare le Api": { tag: "",
      attacco: {
        ok: ["{A} dà il segnale e le api formano una freccia enorme: tirapiedi in fuga dalla parte giusta.",
          "Le api di {A} si posano sul macchinario di Malumore: nessun tirapiede ha più voglia di premere il tasto."],
        perde: ["{A} si mette il profumo nuovo: le api preferiscono un altro capo e non tornano."],
        ferito: ["Lo sciame di {A} mette in fuga i tirapiedi, ma un'ape sbaglia naso: gonfio come una patata."]
      },
      robot: {
        ok: ["Le api di {A} riempiono di miele le giunture del robot, che si ferma appiccicato come un biscotto.",
          "Lo sciame di {A} copre gli occhi al robot, che va dritto nel chiosco dei fiori e si ferma lì."],
        perde: ["{A} manda tutte le api a ronzare sul robot: scoprono quanto è comodo e ci fanno il nido."],
        ferito: ["Le api di {A} bloccano il robot, ma cola miele ovunque: chioma a caramella per giorni."],
        male: ["La regina propone a {A} un posto fisso in apiario: il mantello diventa una retina sul viso."]
      },
      finale: ["Le api di {A} scrivono «VATTENE» in cielo e Malumore scappa in pantofole. Vinto!",
        "La regina si posa sul naso del cattivo: {A} alza un sopracciglio e lui firma la resa."] },
    "Far Ballare la Gente": { tag: "r",
      attacco: {
        ok: ["{A} schiocca le dita e i tirapiedi ballano il liscio fino a crollare sulle panchine.",
          "{A} fa partire il trenino: i tirapiedi si attaccano uno dietro l'altro ed escono dalla città cantando."],
        perde: ["{A} balla troppo col proprio potere e finisce il ritmo: da oggi non balla più nessuno."],
        ferito: ["Il tirapiedi più grosso, obbligato a ballare, pesta il piede di {A}. ¦ Scarpa da buttare."]
      },
      robot: {
        ok: ["{A} fa ballare il robot: il gigante tenta un passo di salsa e si annoda le gambe.",
          "{A} organizza una tarantella di quartiere: la terra trema e il robot perde l'equilibrio."],
        perde: ["Il robot balla malissimo e contagia {A}, che perde il ritmo: nessuno balla più a comando, mai più."],
        ferito: ["Il robot balla davvero e pesta {A} al terzo passo. Alluce a polpetta."],
        male: ["{A} apre una scuola di ballo per pensionati, con lista d'attesa. Basta con calzamaglie."]
      },
      finale: ["{A} fa ballare Malumore tutta la notte: all'alba firma la pace e chiede il bis.",
        "Tutta la città balla attorno a {A}. Malumore, che odia le piazze piene, scappa per sempre."] },
    "Disegni che Prendono Vita": { tag: "",
      attacco: {
        ok: ["{A} disegna un cane bassotto lunghissimo che fa lo sgambetto a tutta la fila dei tirapiedi.",
          "{A} disegna una buca sulla strada: il camion dei tirapiedi ci casca dentro. ¦ E lì resta, a matita."],
        perde: ["Scoppia un temporale, il blocco di {A} si scioglie in una poltiglia e il potere con lui."],
        ferito: ["Il drago disegnato da {A} mette in fuga i tirapiedi, poi si affeziona e lecca i capelli per un'ora."]
      },
      robot: {
        ok: ["{A} disegna un gigantesco gatto col gomitolo: il robot gli corre dietro e inciampa nel filo.",
          "Sul muro {A} disegna una porta aperta: il robot ci entra di corsa e scopre che è solo il muro."],
        perde: ["{A} disegna un robot enorme per batterlo, ma finisce l'inchiostro magico fino all'ultima goccia."],
        ferito: ["Il mostro disegnato da {A} fa fuggire il robot, poi si siede sopra il mantello e non si alza."],
        male: ["Un museo vede il gatto gigante di {A} e compra ogni foglio: ora si vive di mostre."]
      },
      finale: ["{A} disegna una gabbia d'oro intorno a Malumore, con cuscini e niente rumore. Città salva!",
        "Malumore vuole cancellare la città: {A} disegna una gomma gigante che cancella il suo piano."] },
    "Rimpicciolire le Cose": { tag: "",
      attacco: {
        ok: ["{A} rimpicciolisce i cannoni dei tirapiedi a fischietti: suonano, ma non fanno danni.",
          "{A} rimpicciolisce il camion dei tirapiedi con loro dentro: lo parcheggia sul davanzale."],
        perde: ["{A} si distrae e rimpicciolisce il proprio potere fino a non trovarlo più."],
        ferito: ["Il macchinario rimpicciolito casca in testa a {A}: piccolo, sì, ma sempre di ferro."]
      },
      robot: {
        ok: ["{A} riduce il robot a soprammobile e lo mette sul comodino della vicina, accanto al carillon.",
          "{A} rimpicciolisce le scarpe del robot, che non ci entra più e si ferma a lamentarsi."],
        perde: ["{A} punta il robot, sbaglia e rimpicciolisce il proprio potere fino a farlo sparire."],
        ferito: ["{A} rimpicciolisce il mantello invece del robot: ora è un tovagliolo sulle spalle."],
        male: ["{A} scopre che rimpicciolire le valigie per i turisti rende un sacco e chiude con l'eroismo."]
      },
      finale: ["{A} riduce Malumore alla misura di un pupazzetto: fa il cattivo in una palla di vetro.",
        "{A} rimpicciolisce la macchina finale di Malumore: adesso fa solo il caffè, corto. La città è salva."] },
    "Imitare Ogni Voce": { tag: "",
      attacco: {
        ok: ["{A} imita Malumore al walkie-talkie: «Pausa caffè!», e i tirapiedi mollano tutto e vanno al bar.",
          "{A} fa la voce della mamma del capo tirapiedi: «A tavola!». ¦ Lui corre, e gli altri dietro."],
        perde: ["{A} imita mille voci di fila e alla fine ne resta una: quella di tutti i giorni."],
        ferito: ["{A} imita il ruggito di un leone così forte che i tirapiedi scappano: ma la gola resta a cartavetro."]
      },
      robot: {
        ok: ["{A} imita il navigatore: «Gira a destra», e il robot finisce dritto in un parcheggio sotterraneo.",
          "Con la voce del capo {A} ordina al robot di fare il balletto: quello balla finché si scarica."],
        perde: ["{A} urla contro il robot con la voce di un tenore: un acuto di troppo e le altre voci spariscono."],
        ferito: ["Con la voce della mamma di Malumore {A} ferma il robot, poi arriva una ciabatta in fronte."],
        male: ["Una radio sente {A} imitare il meteo e offre il programma del mattino: fine delle notti sui tetti."]
      },
      finale: ["{A} imita la mamma del cattivo: «A letto, subito!». Malumore obbedisce e il piano salta. Vinto!",
        "Con la voce di Malumore, {A} annulla in diretta tutti i suoi piani e il cattivo resta senza parole."] },
    "La Frusta di Catwoman": { tag: "",
      attacco: {
        ok: ["{A} schiocca la frusta e sfila il telecomando al capo: il macchinario parte in retromarcia verso casa.",
          "{A} aggancia le caviglie di tre tirapiedi in un colpo solo e li trascina fino al banco dei salumi."],
        perde: ["{A} aggancia il paraurti di un autobus per fare scena: la frusta parte per il capolinea e non torna."],
        ferito: ["{A} fa roteare la frusta e si impacchetta le gambe come un arrosto: mezz'ora a saltellare in piazza."]
      },
      robot: {
        ok: ["{A} lega con la frusta le ginocchia del robot: il gigante fa due saltelli e si sdraia a pensarci.",
          "{A} dondola da un lampione all'altro e strappa al robot il tappo dell'olio: lui si ferma, a secco."],
        perde: ["{A} avvolge la frusta intorno al braccio del robot, che la scambia per uno spaghetto e la mangia."],
        ferito: ["Lo schiocco di {A} torna indietro e si porta via il fondo del costume. ¦ Arietta."],
        male: ["{A} scopre che la frusta fa girare le trottole dei bambini e resta ai giardinetti: mantello in soffitta."]
      },
      finale: ["{A} aggancia Malumore per la cintura e lo appende al campanile finché firma la resa. La città è salva.",
        "Con un solo schiocco {A} strappa la leva della macchina finale a Malumore. Lui sviene: città salva."] },
    "Scavare come una Talpa": { tag: "",
      attacco: {
        ok: ["{A} scava sotto i tirapiedi: spariscono nel cunicolo e sbucano dentro la farmacia comunale.",
          "{A} sbuca alle spalle dei tirapiedi e porta via i fili del macchinario come spaghetti."],
        perde: ["{A} scava troppo giù e trova le fognature: odore, resa, e il potere resta là sotto."],
        ferito: ["{A} sbuca sotto i fari dello stadio, non vede niente e centra in pieno il chiosco dei gelati."]
      },
      robot: {
        ok: ["{A} scava una voragine davanti al robot: il gigante ci mette il piede e affonda fino alla pancia.",
          "Il robot cerca {A} per terra: da sotto spunta un piccone, gli buca la suola e il gigante si sgonfia."],
        perde: ["{A} sbuca proprio sotto il piede del robot: il tunnel crolla e si porta giù il potere."],
        ferito: ["{A} scava al buio e sbuca nella cantina della zia: barattolo di conserva sul naso."],
        male: ["{A} scopre che nel sottosuolo ci sono tartufi: cambia mestiere, col mantello a mo' di sacco."]
      },
      finale: ["{A} scava sotto il covo di Malumore finché quello sprofonda in cantina. La città è salva.",
        "{A} sbuca nel letto di Malumore alle quattro di notte: lui promette tutto pur di dormire."] },
    "Comandare la Carta": { tag: "",
      attacco: {
        ok: ["{A} scatena i volantini del supermercato: i tirapiedi non vedono più niente e finiscono nel fosso.",
          "{A} avvolge i tirapiedi in trenta rotoli di carta igienica: mummie in fila davanti al bar."],
        perde: ["Scoppia un temporale: la carta di {A} diventa pappa, e il potere si spappola con lei."],
        ferito: ["{A} comanda la carta moschicida e se la spalma in faccia: due giorni con tre mosche sul naso."]
      },
      robot: {
        ok: ["{A} manda al robot un aeroplanino dritto in un ingranaggio: un biglietto del cinema lo inceppa tutto.",
          "{A} seppellisce il robot di moduli in triplice copia: il gigante si siede e cerca una penna."],
        perde: ["Il robot ha un tritacarte nella pancia: inghiotte tutto quello che {A} comanda, potere compreso."],
        ferito: ["{A} chiama tutta la carta del quartiere e arriva anche quella vetrata: si gratta via un sopracciglio."],
        male: ["{A} fa volare il modulo della nonna fino allo sportello giusto: ora fa pratiche, e il mantello è archiviato."]
      },
      finale: ["{A} fa del piano di Malumore un cappello di carta e glielo cala sugli occhi. La città è salva.",
        "{A} sommerge il covo di Malumore di bollette arretrate. Lui fugge all'estero: la città è salva."] },
    "Rendere Tutto Scivoloso": { tag: "",
      attacco: {
        ok: ["{A} rende il viale burroso: i tirapiedi pattinano fino al banco del pesce, tutti in coda.",
          "Il macchinario del Dottor Malumore scivola sul pavimento di {A} e torna dritto in magazzino."],
        perde: ["{A} rende scivoloso anche il proprio potere: gli scappa di mano giù per la fogna."],
        ferito: ["{A} scivola sul proprio burro e fa la spaccata in mezzo al mercato: costume in due pezzi."]
      },
      robot: {
        ok: ["{A} unge i piedi del robot: spaccata perfetta, e il gigante resta lì, imbarazzato.",
          "{A} fa scivoloso il ponte: il robot parte sul sedere e fa tutto il giro della città fino al deposito."],
        perde: ["Il robot ha i chiodi sotto le scarpe: {A} spreca fino all'ultima goccia di scivolo."],
        ferito: ["{A} rende scivolosa la strada e non riesce più a fermarsi: passa la notte girando in rotonda."],
        male: ["{A} fa del corridoio una pista di curling: arrivano i vicini, nasce un torneo, e il mantello lucida la pista."]
      },
      finale: ["{A} rende scivolosa la poltrona di Malumore: lui parte e non si ferma più fino al confine.",
        "{A} imburra tutto il covo di Malumore: ogni leva scappa di mano, lui piange e si arrende."] },
    "Far Tornare Bambini": { tag: "",
      attacco: {
        ok: ["{A} fa tornare i tirapiedi all'asilo: chiedono la merenda e litigano per la paletta rossa.",
          "Il capo dei tirapiedi ha di colpo cinque anni: {A} gli offre un palloncino e lui spegne il macchinario."],
        perde: ["{A} punta il potere sul suo riflesso in vetrina: fa il riposino, si sveglia e il trucco è scordato."],
        ferito: ["I tirapiedi tornati piccoli vogliono giocare: {A} finisce la giornata con le trecce fatte col chewing gum."]
      },
      robot: {
        ok: ["{A} rende bambino il pilota: smette di marciare e usa il robot per fare il girotondo.",
          "Il pilota del robot torna in prima elementare e non arriva più ai pedali: {A} gli canta la ninna nanna."],
        perde: ["{A} scarica il potere sul robot, che diventa un robottino a molla: carino, ma il raggio è finito."],
        ferito: ["Il pilota bambino scambia {A} per un peluche e lo stringe col braccio meccanico: costume stropicciato."],
        male: ["{A} ringiovanisce tutto il centro anziani e adesso fa da baby-sitter a ottanta bambini: addio tetti."]
      },
      finale: ["{A} fa tornare Malumore a sei anni e gli insegna a condividere. Da grande sarà vigile: città salva.",
        "{A} porta Malumore bambino sullo scivolo: non vuole più scendere, e la città è salva."] },
    "Far Dimenticare le Cose": { tag: "",
      attacco: {
        ok: ["{A} cancella il piano ai tirapiedi: «Che ci facciamo qui?» e vanno a comprare il pane.",
          "I tirapiedi scordano di essere cattivi: {A} li trova a potare le siepi del parco, felici."],
        perde: ["{A} prova il potere davanti allo specchio e dimentica di averlo. ¦ Peccato."],
        ferito: ["{A} sbaglia mira e scorda dove ha lasciato i pantaloni: li cerca in mutande per mezza giornata."]
      },
      robot: {
        ok: ["{A} fa scordare al robot la destinazione: il gigante chiede informazioni e torna a casa.",
          "{A} fa dimenticare al pilota come si guida: il robot si ferma in mezzo alla rotonda a pensare."],
        perde: ["{A} fa scordare al robot vent'anni di memoria: per lo sforzo anche il potere dimentica come si fa."],
        ferito: ["Il robot riflette il raggio: {A} dimentica il proprio nome e al bar paga il caffè a tutti."],
        male: ["{A} dimentica per sbaglio a cosa serve quel mantello, ci si asciuga le mani e va al corso di ceramica."]
      },
      finale: ["{A} fa dimenticare a Malumore di essere cattivo: ora organizza la sagra del paese.",
        "{A} cancella a Malumore tutte le password del covo: non entra più e si arrende sullo zerbino."] },
    "Trasformare le Cose in Cioccolato": { tag: "",
      attacco: {
        ok: ["{A} trasforma il cannone dei tirapiedi in cioccolato: loro mollano l'attacco e lo leccano.",
          "{A} fa di cioccolato le ruote del camion dei cattivi: a mezzogiorno il camion si accascia in pozza."],
        perde: ["{A} si mangia un tombino di fondente ancora caldo di magia: indigestione, e il potere va giù col boccone."],
        ferito: ["{A} si appoggia a una panchina di cioccolato al sole: fondo del costume marrone per una settimana."]
      },
      robot: {
        ok: ["{A} trasforma il piede del robot in gianduia: i bambini lo mangiano e il gigante va giù di lato.",
          "Il robot diventa tutto al latte: {A} aspetta mezz'ora e il sole lo scioglie nella fontana."],
        perde: ["{A} insiste contro la corazza antimagia del robot, e il potere si spezza in due come una tavoletta."],
        ferito: ["{A} tocca il robot e anche il proprio mantello si fa cioccolato: se lo mangia il cane del barbiere."],
        male: ["{A} trasforma i fermacarte in praline e apre una cioccolateria: il mantello diventa un grembiule."]
      },
      finale: ["{A} trasforma la macchina del giorno del giudizio in un uovo di Pasqua. La sorpresa è la resa.",
        "{A} fa di cioccolato tutto il covo di Malumore: il sole lo scioglie e lui resta lì, appiccicato."] },
    "Comandare la Propria Ombra": { tag: "",
      attacco: {
        ok: ["L'ombra di {A} passa sotto la porta del camion e fa il nodo ai lacci dei tirapiedi.",
          "{A} fa allungare l'ombra fino al capo dei tirapiedi: lui urla «un mostro!» e scappa col camion."],
        perde: ["L'ombra, stufa di ordini, si trasferisce a Cesena: {A} non la vede più."],
        ferito: ["A mezzogiorno l'ombra è cortissima e tira per i piedi: {A} passa il pomeriggio a saltellare come un grillo."]
      },
      robot: {
        ok: ["L'ombra di {A} fa lo sgambetto al gigante, che cade addosso al distributore di benzina chiuso.",
          "{A} manda l'ombra a coprire le telecamere del robot: il gigante crede sia notte e va a dormire."],
        perde: ["I fari del robot illuminano tutto: l'ombra di {A} sparisce e non torna."],
        ferito: ["L'ombra si offende e si vendica: fa inciampare {A} sul marciapiede con una mossa studiata."],
        male: ["L'ombra sfida {A} a briscola e vince sempre: per la rivincita si rimanda ogni missione."]
      },
      finale: ["L'ombra di {A} si infila sotto il letto di Malumore e fa «buu» fino alla resa. La città è salva.",
        "{A} fa diventare l'ombra lunga come una torre: Malumore crede sia un titano e consegna le chiavi."] },
    "Far Dire la Verità": { tag: "",
      attacco: {
        ok: ["{A} chiede ai tirapiedi il codice del macchinario: lo gridano in coro, più la taglia delle mutande.",
          "Sotto il potere di {A} i tirapiedi ammettono che odiano la tuta grigia: se la tolgono e vanno al mare."],
        perde: ["{A} chiede allo specchio «sono forte?», sente un «mica tanto» e il potere, offeso, non si fa più vivo."],
        ferito: ["La verità rimbalza: {A} dice alla portinaia che il minestrone fa pena, e per scusarsi perde la voce."]
      },
      robot: {
        ok: ["{A} chiede al robot dov'è il punto debole: «Sotto l'ascella, soffro il solletico». Il resto è facile.",
          "{A} fa confessare al pilota che ha paura di volare in alto: scende piangendo dalla cabina."],
        perde: ["{A} insiste a chiedere al robot la verità sul senso della vita: la risposta manda in tilt il potere."],
        ferito: ["{A} vuole la verità dal robot, che la urla al megafono: «Quel costume era una tenda!». Orgoglio a pezzi."],
        male: ["Senza volerlo {A} confessa in diretta che preferisce la briscola agli eroi: e a briscola si dedica."]
      },
      finale: ["{A} fa dire a Malumore che voleva solo un applauso. La piazza glielo fa e lui smette: città salva.",
        "{A} costringe Malumore a leggere in piazza il suo diario segreto. Scappa per sempre: città salva."] },
    "Pesare Quanto un Elefante": { tag: "",
      attacco: {
        ok: ["{A} si siede sul camion dei tirapiedi: quattro ruote piatte e nessuno si muove più.",
          "I tirapiedi aprono un tombino: {A} ci si mette sopra e da lì non si alza più niente."],
        perde: ["{A} sfonda l'ascensore del municipio: il peso se ne va col soffitto e non torna."],
        ferito: ["{A} si siede su una panchina, la sfonda e gira fino a sera con una stecca infilata nei pantaloni."]
      },
      robot: {
        ok: ["{A} si siede sull'alluce del robot, che resta inchiodato e piagnucola per un quarto d'ora.",
          "Il robot solleva {A} col braccio: il braccio si piega fino a terra e il gigante si scusa."],
        perde: ["{A} si pesa sulla bilancia del robot, che segna «errore»: il potere va in tilt e se ne va."],
        ferito: ["{A} salta sulla testa del robot: contraccolpo, e il collo sparisce nel colletto come una tartaruga."],
        male: ["{A} scopre il sumo, si allena a mangiare risotto e lascia il mantello sulla pedana."]
      },
      finale: ["{A} si siede sulla macchina finale di Malumore: diventa una sottiletta, e la città è salva.",
        "{A} si accomoda sul supercattivo finché firma la resa: firma in meno di un minuto."] },
    "Mani di Colla": { tag: "",
      attacco: {
        ok: ["{A} stringe la mano al capo tirapiedi e non la molla: lo porta a spasso fino a resa completa.",
          "{A} acchiappa i droni al volo, uno per dito: ora ha dieci ventilatori e i tirapiedi scappano dal vento."],
        perde: ["{A} si lava le mani col solvente della carrozzeria per staccarsi un gelato: colla finita, per sempre."],
        ferito: ["{A} si scorda la colla e si gratta la testa: ora gira col gomito in aria come chi chiede la parola."]
      },
      robot: {
        ok: ["{A} appiccica le due mani del robot fra loro mentre applaude: resta a pregare in mezzo alla strada.",
          "{A} si attacca alla leva del freno da fuori e tira: il robot inchioda col muso sul fioraio."],
        perde: ["Il robot è tutto unto di olio: {A} scivola venti volte e la colla si riempie di pelucchi, inutile."],
        ferito: ["{A} resta col palmo sul robot che passeggia: gita di tre ore appesi a un gigante, e il braccio si addormenta."],
        male: ["{A} si incolla al divano col telecomando in mano e scopre che non ha nessuna fretta di staccarsi. Mai più."]
      },
      finale: ["{A} appiccica Malumore alla sua poltrona girevole e la fa girare finché firma la resa. La città è salva.",
        "{A} incolla tutti i bottoni della macchina finale e le scarpe di Malumore al pavimento. La città è salva."] },
    "Trasformare Tutto in Gomma": { tag: "",
      attacco: {
        ok: ["{A} fa diventare di gomma la strada: i tirapiedi rimbalzano fin sopra il tendone del circo.",
          "Il macchinario di Malumore tocca le mani di {A} e diventa una papera che fischia quando la schiacci."],
        perde: ["{A} fa di gomma il pavimento di casa: il potere rimbalza una volta, prende la finestra e va verso il mare."],
        ferito: ["{A} mette il piede sul suo stesso marciapiede molle e rimbalza fino al secondo piano."]
      },
      robot: {
        ok: ["{A} rende di gomma le ginocchia del robot: il gigante molleggia, sbadiglia e si accascia.",
          "{A} fa della strada un trampolino: il gigante parte e atterra nel campo di zucchine."],
        perde: ["Il robot ha una racchetta gigante: ribatte il colpo di {A} e il potere finisce dentro una pallina."],
        ferito: ["{A} tocca il proprio gomito e ora si piega al contrario: per grattarsi serve un piano."],
        male: ["{A} rende di gomma tutta la casa, rimbalza dal letto al frigo e non vuole altro nella vita."]
      },
      finale: ["{A} fa di gomma il covo e Malumore rimbalza da un muro all'altro finché giura di smettere.",
        "Il bottone finale diventa di gomma nelle mani di {A}: Malumore preme e non succede niente. Città salva."] },
    "Far Cantare la Gente": { tag: "r",
      attacco: {
        ok: ["{A} fa cantare il capo tirapiedi: il piano segreto esce in rima, con ritornello e indirizzo.",
          "{A} fa attaccare ai tirapiedi il coro degli alpini: non possono smettere e lasciano cadere gli attrezzi."],
        perde: ["{A} fa cantare il gallo alle tre di notte: il quartiere scaccia via il potere a ciabattate, e non torna."],
        ferito: ["Il canto rimbalza su un portone e {A} parla solo in melodramma: per un caffè ci vuole un'ora."]
      },
      robot: {
        ok: ["{A} fa intonare al pilota una ninna nanna: al terzo verso si addormenta sui comandi e il robot si siede.",
          "Il robot diventa tenore e apre le braccia per l'acuto: {A} gli sfila la batteria dall'ascella."],
        perde: ["{A} prova a far cantare il robot, che stona talmente da spaccare il potere come un bicchiere."],
        ferito: ["Il robot canta un acuto proprio nell'orecchio di {A}: fischio nelle orecchie e tutti i discorsi al volume zio."],
        male: ["{A} mette su un coro di tirapiedi: prove ogni giorno, tournée in autunno, e il mantello fa da stendardo."]
      },
      finale: ["{A} fa cantare a Malumore tutte le sue colpe in diretta: si vergogna e lascia la città per sempre.",
        "{A} costringe Malumore a cantare il piano al contrario: la macchina capisce e si smonta. La città è salva."] },
    "Farsi Ubbidire dai Cani": { tag: "",
      attacco: {
        ok: ["{A} fischia e arrivano venti bassotti che si siedono sul telecomando del capo: macchinario bloccato.",
          "Un branco di cani ubbidienti a {A} ruba le ciabatte ai tirapiedi, che saltellano a casa scalzi."],
        perde: ["{A} ordina «prendi il potere» per gioco: il cane del macellaio lo afferra, lo seppellisce e nega."],
        ferito: ["Sessanta cani felici salutano {A} tutti insieme: una montagna di code e il costume zuppo di bave."]
      },
      robot: {
        ok: ["{A} manda dieci cani a scavare sotto i piedi del robot, che affonda fino alle cosce.",
          "Un alano gigante amico di {A} si siede sul piede del robot, che non riesce più a sollevarlo."],
        perde: ["Il robot suona un fischietto a ultrasuoni: i cani scappano e non riconoscono più la voce di {A}."],
        ferito: ["Un barboncino scambia la gamba di {A} per un albero davanti a tutto il quartiere."],
        male: ["{A} si porta a casa la cucciolata, il mantello fa da cuccia e da quel momento si occupa solo di pappe."]
      },
      finale: ["{A} manda cento cani nel covo: Malumore, leccato in faccia per un'ora, si arrende. Città salva.",
        "Il mastino di turno ruba i pantaloni a Malumore davanti a tutti: {A} non deve nemmeno battere le mani."] },
    "Far Camminare i Mobili": { tag: "",
      attacco: {
        ok: ["{A} chiama il comò della zia: avanza coi cassetti aperti e i tirapiedi ci inciampano uno dopo l'altro.",
          "{A} manda un divano a tre posti sotto i tirapiedi: ci sprofondano e nessuno riesce più a rialzarsi."],
        perde: ["{A} dà dell'usato al comò: i mobili si offendono, tornano a casa e non muovono più una gamba."],
        ferito: ["La sedia obbedisce con troppo slancio: si infila sotto {A} e parte a razzo giù per la discesa."]
      },
      robot: {
        ok: ["{A} manda cento sedie da giardino sotto i piedi del robot, che cade come su un tappeto di biglie.",
          "{A} piazza un armadio a sei ante davanti al robot, che ci entra: clac, chiuso tra le giacche."],
        perde: ["La libreria di {A} finisce in briciole sotto il robot: gli altri mobili, per solidarietà, si fermano."],
        ferito: ["{A} cavalca il letto a castello contro il robot e a ogni buca dà una testata al piano di sopra."],
        male: ["{A} si fa portare in giro dal letto, scopre che è molto meglio di volare e non mette più la tuta."]
      },
      finale: ["{A} fa inghiottire Malumore dal suo stesso divano, tra le briciole e le monetine. La città è salva.",
        "{A} manda mille sedie attorno a Malumore a dirgli «siediti e pensaci»: ci pensa e smette."] },
    "Vista a Raggi X": { tag: "",
      attacco: {
        ok: ["{A} vede dentro il furgone il piano dentro un panino e lo detta ai carabinieri.",
          "{A} vede attraverso il muro che il capo dorme: entra, gli sfila il telecomando e se ne va in punta."],
        perde: ["{A} fissa per gioco le lastre del dentista: gli occhi si spaventano e non guardano più dentro niente."],
        ferito: ["{A} vede in anticipo tutti i regali di Natale e la mamma lo scopre: un mese di lavaggio piatti."]
      },
      robot: {
        ok: ["{A} scruta la pancia del robot, trova il tappo di sughero che tiene tutto insieme e lo stappa.",
          "{A} vede il manuale chiuso nel cassetto del pilota: a pagina tre c'è scritto dove si spegne il robot. Clic."],
        perde: ["Il robot è foderato di piombo: {A} si sforza tanto che gli occhi tornano normali per sempre."],
        ferito: ["{A} guarda nel cassetto del pilota e vede il disordine più brutto del mondo: non dorme da allora."],
        male: ["{A} scopre di poter trovare le chiavi di chiunque: la città fa la coda, e le imprese si fermano."]
      },
      finale: ["{A} vede nel muro il cavo del bottone finale e lo stacca mentre Malumore fa il discorso. Città salva.",
        "{A} vede il diario segreto di Malumore e lo legge forte: lui scappa per la vergogna."] },
    "Una Colonna Sonora Addosso": { tag: "r",
      attacco: {
        ok: ["Dietro i tirapiedi parte la musica da film horror di {A}: urlano e corrono in quattro direzioni.",
          "La marcia trionfale parte da sola e {A} entra in scena così bene che il capo consegna il telecomando."],
        perde: ["{A} fa partire la sigla in biblioteca: un «sssh» così potente che la musica non riparte più."],
        ferito: ["La musica di suspense tradisce il nascondiglio: {A} si becca addosso un secchio di gesso."]
      },
      robot: {
        ok: ["Addosso a {A} parte un valzer: il robot non resiste, fa tre giri e si accascia con la testa che gira.",
          "Una musica triste esce da {A}: il pilota ripensa al primo amore e scende dal robot per telefonare."],
        perde: ["Il robot ha un impianto stereo più grosso: copre tutto e la musica di {A} si zittisce, umiliata."],
        ferito: ["Una canzone da spiaggia si incastra nelle orecchie di {A} e suona tutta la notte, a volume pieno."],
        male: ["La musica di {A} parte romantica davanti al gelataio: ci si innamora, ci si sposa e le imprese finiscono lì."]
      },
      finale: ["{A} fa partire la musica dei titoli di coda: Malumore capisce, fa l'inchino e se ne va. Città salva.",
        "{A} fa suonare un liscio irresistibile: Malumore balla, molla il telecomando e la città è salva."] },
    "Lanciare Spaghetti dalle Mani": { tag: "",
      attacco: {
        ok: ["{A} spara una ragnatela di spaghetti al dente: i tirapiedi, impigliati, assaggiano e si arrendono.",
          "{A} inonda il macchinario di pasta al sugo: gli ingranaggi slittano e tutto va in tilt."],
        perde: ["{A} lancia tanti spaghetti in un colpo che finisce la scorta: restano solo stelline da minestra."],
        ferito: ["{A} spara contro vento e si ritrova il sugo in faccia e gli spaghetti nelle orecchie."]
      },
      robot: {
        ok: ["{A} lancia una liana di spaghetti tra due lampioni: il robot inciampa e finisce nel parcheggio.",
          "Un gomitolo di pasta di {A} si arrotola sui piedi del robot, che va giù come un panettone."],
        perde: ["Il robot ha un forchettone gigante: arrotola gli spaghetti di {A} e si porta via pure il rubinetto."],
        ferito: ["Gli spaghetti di {A} escono scotti, si spezzano e la tuta resta incrostata come una pentola."],
        male: ["{A} apre la domenica ai parenti, tutti a tavola: tra un bis e l'altro le imprese non ripartono più."]
      },
      finale: ["{A} avvolge Malumore come un rotolino di pasta e ci mette sopra il parmigiano. La città è salva.",
        "{A} riempie il covo di spaghetti fino al soffitto: Malumore si arrende, sazio per la prima volta."] },
    "Una Coda da Scimmia": { tag: "",
      attacco: {
        ok: ["{A} penzola da un lampione a testa in giù e con la coda sfila le chiavi dalla cintura del capo.",
          "Due mani di {A} salutano i tirapiedi, mentre la coda stacca la spina dietro le spalle."],
        perde: ["La porta girevole del comune chiude la coda di {A} e la lascia nell'atrio. ¦ Ufficio oggetti smarriti."],
        ferito: ["La coda di {A} si intinge nella vernice del cantiere e ci fa il giro: si torna a casa a strisce."]
      },
      robot: {
        ok: ["{A} si arrampica sul robot, gli infila la coda nel naso metallico e lo fa starnutire fino a smontarsi.",
          "Con la coda appesa al campanile, {A} fa l'altalena e spinge il robot di schiena nel parco."],
        perde: ["Il robot tira la coda di {A} come una cordicella: si stacca intera e va a fare da antenna."],
        ferito: ["{A} si siede di colpo sulla coda per schivare il robot: per una settimana a tavola in piedi."],
        male: ["{A} scopre che dall'albero del parco la vita si vede benissimo, e scende solo per le banane."]
      },
      finale: ["{A} avvolge la coda intorno alla caviglia di Malumore e lo tiene a testa in giù finché giura di smettere.",
        "Con la coda {A} preme il tasto di autodistruzione del covo mentre Malumore guarda le mani. La città è salva."] },
    "Quattro Braccia": { tag: "",
      attacco: {
        ok: ["Con due braccia {A} trattiene i tirapiedi, con la terza stacca la spina e con la quarta saluta.",
          "{A} fa il solletico a due tirapiedi per volta, uno per ascella: tutti a terra in un minuto."],
        perde: ["Le quattro braccia di {A} litigano sul telecomando e due si offendono: se ne vanno per sempre."],
        ferito: ["Le quattro braccia di {A} non si mettono d'accordo e si legano in un nodo da marinaio."]
      },
      robot: {
        ok: ["{A} si arrampica sul robot a quattro mani e svita il naso, la spia, lo sportello e la spina.",
          "Con quattro braccia {A} tira le caviglie del robot, quattro funi insieme: il gigante va giù."],
        perde: ["Il robot stringe il braccio di riserva di {A}: si stacca come un guanto e il potere si spegne."],
        ferito: ["{A} si aggrappa al robot con quattro mani e le stacca una per volta: unghie da manicure urgente."],
        male: ["{A} scopre che con quattro braccia si fanno quattro torte insieme: apre un forno, e la tuta va in soffitta."]
      },
      finale: ["{A} blocca Malumore con due braccia, con la terza scrive la resa e con la quarta porge la penna.",
        "{A} stacca quattro leve della macchina finale in un solo istante: Malumore crolla e la città è salva."] },
    "Occhi Dietro la Testa": { tag: "",
      attacco: {
        ok: ["I tirapiedi strisciano alle spalle col sacco: {A} dice «vi vedo» senza girarsi, e scappano urlando.",
          "{A} finge di legare le scarpe e intanto, con gli occhi dietro, legge il piano sul tablet del capo."],
        perde: ["Il barbiere scambia gli occhi dietro di {A} per due macchie e ci passa il balsamo: chiusi per sempre."],
        ferito: ["Lo shampoo entra in quattro occhi insieme: {A} va a sbattere avanti e indietro nello stesso momento."]
      },
      robot: {
        ok: ["{A} si finge in fuga, guarda il robot con gli occhi dietro e lo guida dritto nella buca del cantiere.",
          "Il robot tenta di prendere {A} alle spalle, ma la nuca lo fissa malissimo: il gigante si imbarazza e va via."],
        perde: ["Il robot punta il laser sulla nuca di {A}: gli occhi si chiudono per protesta e non si riaprono."],
        ferito: ["Con gli occhi dietro incollati sul robot, {A} infila il palo davanti: naso gonfio come una pera."],
        male: ["{A} scopre di poter dormire con due occhi e guardare la TV con gli altri due: non esce più."]
      },
      finale: ["Malumore sgattaiola alle spalle di {A} col bottone in mano: gli occhi dietro lo fissano e lui molla tutto.",
        "{A} fissa Malumore da davanti e da dietro insieme: lui crede siano in due e si arrende. La città è salva."] },
    "Trasformare l'Acqua in Gelatina": { tag: "",
      attacco: {
        ok: ["{A} trasforma la fontana in budino mentre i tirapiedi ci passano: restano piantati fino alle ginocchia.",
          "I tirapiedi accendono l'idrante: {A} lo fa uscire a gelatina e finiscono incollati al muro."],
        perde: ["{A} trasforma la tisana in budino per scherzo, e il potere resta lì dentro a tremolare."],
        ferito: ["{A} trasforma la pioggia in gelatina: sull'ombrello ne resta un chilo e il polso cede."]
      },
      robot: {
        ok: ["{A} trasforma il serbatoio d'acqua del robot in gelatina: il motore tossisce e si ferma.",
          "{A} fa budino il lago, e il robot ci affonda lentamente con un «blop» soddisfatto."],
        perde: ["Il robot assaggia il budino magico di {A} col cucchiaio gigante: con l'ultimo boccone va via il potere."],
        ferito: ["Le gambe di {A} si fanno di gelatina: tutta la sera a tremare come un budino."],
        male: ["{A} trasforma la vasca di casa in un dessert alla menta e ci resta dentro col cucchiaino. Niente eroi."]
      },
      finale: ["{A} trasforma il fossato del covo in gelatina: Malumore ci finisce dentro e si arrende tremando.",
        "{A} fa budino l'acqua della caldaia di Malumore: il covo si ferma e lui chiede pietà."] },
    "Mimetizzarsi come un Camaleonte": { tag: "",
      attacco: {
        ok: ["{A} diventa un manifesto del circo: i tirapiedi ci si fermano davanti e confabulano tutto il piano.",
          "Il capo si siede sulla «panchina» che è {A}, e finisce gambe all'aria col telecomando che vola."],
        perde: ["{A} si mimetizza su una tovaglia a quadri, resta di quel colore e il trucco non funziona più."],
        ferito: ["{A} imita il muro troppo bene: l'attacchino ci incolla sopra tre locandine, e la colla non va via."]
      },
      robot: {
        ok: ["{A} si confonde con la strada, si alza all'ultimo sotto il piede del robot e gli fa lo sgambetto.",
          "Sul petto del robot {A} diventa un tasto rosso: il pilota scende a premerlo da fuori e resta a piedi."],
        perde: ["{A} si mimetizza col robot cromato e vede il proprio riflesso: confusione tale che non cambia più colore."],
        ferito: ["{A} si finge cassonetto e il robot fa la raccolta differenziata: un giro intero nel camion."],
        male: ["{A} fa il verde del prato, sente il sole sulla pancia e decide di non tornare più a colori."]
      },
      finale: ["{A} si finge la parete del covo e ascolta il codice di Malumore: disattiva tutto. La città è salva.",
        "{A} si finge il muro dell'ufficio di Malumore e registra i suoi piani: la città ride, lui sparisce."] },
    "Parlare con gli Oggetti": { tag: "",
      attacco: {
        ok: ["Il tombino confida a {A} la strada dei tirapiedi: bastano due passi per tagliare loro la fuga.",
          "{A} supplica il macchinario di Malumore di scioperare: lui accetta e si spegne per solidarietà."],
        perde: ["{A} dice al frigorifero che puzza di cipolla: tutti gli oggetti mettono il muso, per sempre."],
        ferito: ["Il lampione racconta a {A} la sua vita dal 1960: otto ore in piedi, e i piedi gonfi."]
      },
      robot: {
        ok: ["{A} chiede a un bullone del robot se è stretto bene: «Manco per idea», e si sfila da solo.",
          "{A} fa sentire al robot cosa dice la sua lavatrice interna: si ferma, commosso, a parlarle."],
        perde: ["I bulloni del robot fanno un patto col silenzio: nessun oggetto risponde più a {A}."],
        ferito: ["La panchina, avvisata da {A}, si offende e si toglie proprio mentre ci si siede."],
        male: ["{A} fa amicizia con la poltrona, che ha un mondo di storie: restano insieme tutta la vita, e basta guai."]
      },
      finale: ["La porta del covo confida a {A} la combinazione: la macchina è spenta e Malumore si arrende.",
        "Tutti gli oggetti di Malumore parlano a {A} dei suoi segreti: lui si nasconde sotto il letto."] },
    "Planare con l'Ombrello": { tag: "",
      attacco: {
        ok: ["{A} plana dal quinto piano alle spalle dei tirapiedi e li aggancia per i cappucci col manico.",
          "I tirapiedi spruzzano vernice: {A} apre l'ombrello e gliela rimanda tutta in faccia."],
        perde: ["Una folata rovescia l'ombrello e se lo porta verso la Svizzera: {A} resta col solo manico."],
        ferito: ["{A} atterra sulla bancarella dei cactus: a sedersi ci vuole un cuscino a forma di ciambella."]
      },
      robot: {
        ok: ["{A} plana sulla testa del robot e gli apre l'ombrello davanti agli occhi: va a sbattere sulla collina.",
          "Il vento solleva {A}, che passa fra le gambe del robot e col manico gli slaccia una caviglia."],
        perde: ["Il robot strappa l'ombrello a {A}, ci si ripara dalla pioggia e non lo restituisce più a nessuno."],
        ferito: ["Una raffica porta {A} in giro per tre quartieri come un bucato steso: nausea fino a notte."],
        male: ["{A} plana oltre il golfo, atterra su una spiaggia e apre l'ombrello nella sabbia: da lì non si sposta più."]
      },
      finale: ["{A} plana sul pallone di Malumore e lo buca col puntale: lui scende piano e si arrende. La città è salva.",
        "{A} aggancia Malumore col manico e lo porta in volo sopra tutte le piazze che odiava. Alla fine si arrende."] },
    "Rotolare come una Palla": { tag: "",
      attacco: {
        ok: ["{A} rotola giù per la salita e fa strike di tirapiedi davanti al fornaio.",
          "{A} passa rotolando fra le gambe del capo e gli porta a spasso il telecomando."],
        perde: ["{A} rotola giù per la discesa del mercato: il potere, con la testa che gira, scende prima e si perde."],
        ferito: ["{A} rotola per dieci isolati: tutta la sera il cucchiaio va nell'orecchio invece che in bocca."]
      },
      robot: {
        ok: ["{A} rotola contro il tallone del robot, che perde l'equilibrio e finisce lungo disteso.",
          "Il robot solleva il piede e {A} gli passa sotto in un colpo, stacca il cavo e riparte."],
        perde: ["Il robot calcia {A} fino allo stadio: all'arrivo, la palla si è sgonfiata per sempre."],
        ferito: ["{A} finisce nella macchina delle foglie del comune e ne esce con un platano intero nel colletto."],
        male: ["{A} rotola fino al mare, si ferma al sole sulla sabbia e non si raddrizza più: troppo comodo."]
      },
      finale: ["{A} piomba rotolando nel covo e Malumore va giù come un birillo: resa immediata. Città salva.",
        "{A} si fa palla e schiaccia il bottone di autodistruzione senza toccare altro. La città è salva."] },
    "Parlare coi Piccioni": { tag: "",
      attacco: {
        ok: ["{A} offre briciole ai piccioni, che decorano i tirapiedi dall'alto finché non scappano.",
          "Un piccione zoppo sfila le chiavi al camion dei tirapiedi e le porta a {A}. ¦ Compenso: mezza brioche."],
        perde: ["{A} promette mais e dà riso. I piccioni si offendono e non rispondono mai più."],
        ferito: ["Un piccione atterra sulla testa di {A} per parlare meglio. Capelli a nido. ¦ Con un uovo."]
      },
      robot: {
        ok: ["{A} convoca i piccioni, che si posano sugli occhi del robot: senza vista, va a sbattere.",
          "I piccioni di {A} fanno il nido nel motore del robot, che per rispetto si spegne."],
        perde: ["Il robot fischia come un falco: i piccioni scappano per sempre e {A} resta senza amici."],
        ferito: ["{A} guida i piccioni col braccio alzato: uno ci si posa e non scende. Spalla a pezzi."],
        male: ["I piccioni eleggono {A} capo colonia, a vita. Il mantello diventa il loro nido."]
      },
      finale: ["Mille piccioni si posano sul robot di Malumore, e pesano. {A} dice solo «grazie, ragazzi».",
        "{A} fa bombardare il balcone di Malumore per tre giorni: lui firma la resa col secchio in testa."] },
    "Allungare un Braccio Solo": { tag: "",
      attacco: {
        ok: ["{A} allunga un braccio fino all'ultimo piano e toglie la spina al macchinario di Malumore.",
          "Il braccio di {A} fa il giro dell'isolato e bussa sulla spalla ai tirapiedi. ¦ Loro si voltano: nessuno."],
        perde: ["{A} allunga il braccio troppo, si annoda come un tubo del giardino e torna corto per sempre."],
        ferito: ["Il braccio di {A} acchiappa i tirapiedi, ma resta lungo un metro in più: ora strascica per terra."]
      },
      robot: {
        ok: ["{A} allunga il braccio fino alla schiena del robot e preme «OFF». ¦ Era lì da sempre.",
          "Il braccio di {A} sale fino all'ascella del robot e gli fa il solletico finché quello si siede."],
        perde: ["Il robot tira il braccio di {A} come un elastico: scatta indietro e non si allunga più."],
        ferito: ["{A} ferma il robot tenendo il dito su un bottone: il braccio resta addormentato fino a sera."],
        male: ["Il supermercato cerca qualcuno per gli scaffali alti: {A} accetta e piega il mantello."]
      },
      finale: ["{A} allunga il braccio dentro il covo, prende il telecomando di Malumore e spegne tutto. Vinto!",
        "Il cattivo fugge in mongolfiera: il braccio di {A} lo afferra per la cintura e lo riporta a terra."] },
    "Volare a Dieci Centimetri da Terra": { tag: "",
      attacco: {
        ok: ["I tirapiedi spargono puntine sul viale: {A} ci passa sopra a dieci centimetri e le raccoglie.",
          "I tirapiedi versano la colla in strada: {A} ci passa sopra a dieci centimetri. Loro no: incollati."],
        perde: ["{A} sbatte sul marciapiede troppo alto: da quel colpo i dieci centimetri non tornano."],
        ferito: ["{A} plana a dieci centimetri e incontra un gradino di undici. Stinco viola."]
      },
      robot: {
        ok: ["{A} scivola sotto la pianta del robot, a filo di terra, e gli stacca la spina dal tallone.",
          "Il robot fa tremare il suolo e tutti cadono: {A} galleggia a dieci centimetri e rimette in piedi la gente."],
        perde: ["Il robot alza un marciapiede di dodici centimetri e il potere si rassegna: {A} resta a terra."],
        ferito: ["{A} vola basso tra i piedi del robot, che pesta un lembo del mantello. Mantello corto."],
        male: ["{A} scopre che a dieci centimetri da terra non si consumano le scarpe: ora fa il giro del mondo a piedi."]
      },
      finale: ["{A} passa sotto la porta del covo, a dieci centimetri, e spegne il bottone finale. Città salva.",
        "{A} sorvola la trappola a pressione di Malumore, che ci cade dentro da solo. Fine."] },
    "Invisibilità solo al Buio": { tag: "",
      attacco: {
        ok: ["{A} spegne il lampione, sparisce e sposta le cose: i tirapiedi giurano che c'è un fantasma.",
          "Nel vicolo buio {A} sfila le chiavi del camion ai tirapiedi. Loro si accusano a vicenda fino all'alba."],
        perde: ["Un flash dei droni accende {A} come un prosciutto in vetrina: da allora il potere non torna."],
        ferito: ["{A} confonde i tirapiedi nel buio, ma non si vede neanche il secchio: un piede nella vernice."]
      },
      robot: {
        ok: ["{A} stacca la luce al robot e nel buio gli lega insieme i cavi dei piedi: va giù seduto.",
          "Di notte il robot cerca {A} ovunque: intanto, lì accanto, una mano invisibile gli stacca la batteria."],
        perde: ["Il robot punta il faro addosso a {A} a lungo, e l'invisibilità si consuma come una candela."],
        ferito: ["Il robot si ferma al buio proprio sul piede di {A}: saltelli per un'ora."],
        male: ["{A} scopre che al buio trova i posti al cinema come nessuno: il mantello resta al botteghino."]
      },
      finale: ["{A} spegne la luce del covo e sussurra «bù» all'orecchio di Malumore, che scappa per sempre.",
        "Nel buio {A} cambia posto a tutti i bottoni di Malumore: il suo piano gli si ritorce contro. Vinto!"] },
    "Scaldare le Minestre": { tag: "",
      attacco: {
        ok: ["{A} intiepidisce la minestra dei tirapiedi a puntino: mangiano e si addormentano col naso nel piatto.",
          "{A} intiepidisce il gelato dei tirapiedi: cola tutto, corrono a lavarsi e l'attacco è rimandato."],
        perde: ["{A} vuole scaldare la fontana per fare il bagno ai tirapiedi: finisce il calore, per sempre."],
        ferito: ["{A} scalda troppo il cucchiaio e si scotta la lingua: ora parla a metà."]
      },
      robot: {
        ok: ["{A} scalda il brodo nel cestino del pilota: che profumino! Il pilota scende e molla i comandi.",
          "{A} scalda il pentolone della mensa davanti al robot: gli si appannano gli occhi e sbatte sul municipio."],
        perde: ["{A} scalda l'intero robot come una pentola: il potere evapora e non torna più."],
        ferito: ["Il robot rovescia la pentola addosso a {A}: capelli pieni di pastina."],
        male: ["La trattoria all'angolo assume {A} per le zuppe del lunedì: mantello a fare da grembiule."]
      },
      finale: ["{A} porta a Malumore una minestra a temperatura perfetta. Lui piange e smette di odiare.",
        "{A} scalda il pranzo a tutta la piazza in rivolta: Malumore resta senza pubblico e sparisce."] },
    "Far Suonare i Campanelli": { tag: "r",
      attacco: {
        ok: ["{A} fa suonare tutti i campanelli della via: escono i condomini in ciabatte e i tirapiedi fuggono.",
          "{A} fa suonare il citofono dei tirapiedi: «Pacco per lei!». ¦ Scendono tutti, il portone si chiude."],
        perde: ["{A} fa suonare mille campanelli insieme: salta la corrente del quartiere, e il potere con lei."],
        ferito: ["Escono tutti gli inquilini infuriati, i tirapiedi scappano e {A} si becca un secchio d'acqua."]
      },
      robot: {
        ok: ["{A} suona il campanello sulla pancia del robot, che si ferma e aspetta che qualcuno apra.",
          "Il pilota sente suonare il citofono, scende a vedere e {A} gli chiude il portello alle spalle."],
        perde: ["{A} suona cento campanelli di fila al robot: scatta una scintilla e il potere si fonde."],
        ferito: ["I campanelli di {A} assordano il robot, ma un condomino lancia una ciabatta: centro pieno."],
        male: ["La parrocchia cerca chi suoni a festa senza corde: {A} accetta e posa il mantello sul campanile."]
      },
      finale: ["{A} suona il campanello di Malumore ogni secondo per tre giorni: il cattivo cambia città.",
        "{A} fa suonare insieme i campanelli del mondo nel covo: Malumore si arrende per un po' di silenzio."] },
    "Trovare Sempre Parcheggio": { tag: "",
      attacco: {
        ok: ["{A} indica ai tirapiedi un posto libero in divieto: il carro attrezzi porta via tutto. ¦ Perfetto.",
          "{A} parcheggia l'autobus proprio davanti ai tirapiedi, al centimetro. Non possono più aprire le portiere."],
        perde: ["{A} parcheggia in terza fila per fretta: il potere si offende e non trova più nemmeno un posto."],
        ferito: ["{A} trova il posto perfetto, ma il palo è dentro: botta sul cofano e sul gomito."]
      },
      robot: {
        ok: ["{A} mostra al robot un posto libero in centro: lui non resiste, parcheggia e resta lì.",
          "{A} trova posto a un camion proprio dietro il tallone del robot: un passo indietro, e lui si siede."],
        perde: ["Il robot si prende l'ultimo posto di {A} per sempre: da oggi solo giri a vuoto."],
        ferito: ["{A} fa retromarcia davanti al robot e finisce nella fontana. Zuppa di scarpe."],
        male: ["Il centro commerciale offre a {A} un posto: trovare parcheggio il sabato. Addio mantello."]
      },
      finale: ["{A} fa parcheggiare Malumore in una zona da cui non si esce mai: sosta eterna, città salva. ¦ Col disco orario.",
        "{A} infila il robot in un posto strettissimo tra due Panda. Non esce più. Fine."] },
    "Cambiare Colore ai Calzini": { tag: "",
      attacco: {
        ok: ["{A} tinge di rosa i calzini dei tirapiedi: il sindacato vieta il rosa e loro scioperano subito.",
          "{A} cambia i calzini ai tirapiedi, uno diverso dall'altro: passano l'attacco a cercare il paio."],
        perde: ["{A} cambia colore a troppi calzini e il potere scolorisce come un bucato a 90 gradi."],
        ferito: ["I tirapiedi litigano sui calzini colorati, e nella mischia {A} ci rimette una scarpa."]
      },
      robot: {
        ok: ["{A} fa diventare fosforescenti i calzini del pilota, che abbagliato manda il robot contro un muro.",
          "Grazie a {A} i calzini del pilota diventano a cuori: lui li ammira e il robot si ferma."],
        perde: ["{A} prova a ridipingere tutto il robot: la tinta finisce e non ne arriva più."],
        ferito: ["{A} tinge di giallo i calzini del pilota, che frena a guardarli: il robot schiaccia il mantello."],
        male: ["Una sfilata di moda scopre {A} e affida tutta la collezione: fine delle notti di pattuglia."]
      },
      finale: ["{A} trasforma i calzini di Malumore in arcobaleni: lui non sopporta la felicità e si trasferisce.",
        "{A} fa spuntare orsetti sui calzini di Malumore in diretta tv: lui si vergogna tanto che sparisce."] },
    "Indovinare il Peso delle Cose": { tag: "",
      attacco: {
        ok: ["{A} pesa a occhio i sacchi dei tirapiedi e li avvisa: troppi per quel furgone. Non partono più.",
          "«Otto tirapiedi, sei quintali», dice {A}. L'ascensore ne porta quattro: restano chiusi dentro."],
        perde: ["{A} sbaglia di otto chili davanti a tutti: la fiducia crolla e il peso non si indovina più."],
        ferito: ["{A} dice «due etti» di un macchinario e lo prende al volo: erano duecento chili."]
      },
      robot: {
        ok: ["{A} calcola che il robot pesa troppo per il ponte: lo attira lì e il ponte lo cala nel fiume.",
          "{A} stima il peso del piede del robot e gli prepara un cuscino di pongo giusto giusto. Incollato."],
        perde: ["Il robot è di un materiale impossibile da pesare: {A} resta a bocca aperta e il potere sparisce."],
        ferito: ["{A} sottovaluta il dito del robot di tre chili e finisce sbalzato nella siepe."],
        male: ["Il fruttivendolo offre a {A} lo stipendio per pesare i meloni senza bilancia. Addio mantello."]
      },
      finale: ["{A} indovina quanto pesa la macchina nemica e mette un'anguria dove serve: si ribalta. Città salva.",
        "{A} sfida Malumore a una gara di pesi alla sagra: perde lui, e promette di non tornare."] },
    "Aprire i Barattoli": { tag: "",
      attacco: {
        ok: ["{A} apre in un attimo tutti i barattoli del camion: i tirapiedi pattinano nella marmellata.",
          "{A} apre un barattolo di cetrioli e il tappo parte come un razzo: drone abbattuto. ¦ E c'è l'aperitivo."],
        perde: ["{A} apre un vasetto del Medioevo: il polso fa «crac» e il potere se ne va."],
        ferito: ["{A} apre un coperchio che salta, stende un tirapiede e torna dritto sul proprio naso."]
      },
      robot: {
        ok: ["{A} svita il coperchio in testa al robot come un vasetto di sottaceti e tira fuori il pilota.",
          "{A} apre il barile d'olio sotto i piedi del robot, che fa la spaccata come un ballerino."],
        perde: ["{A} svita il bullone gigante del robot e la mano resta molle come un budino: niente più prese."],
        ferito: ["{A} apre il serbatoio del robot e si prende la schizzata d'olio: odore di frittura per giorni."],
        male: ["La fabbrica di conserve offre a {A} il posto d'onore: il mantello diventa un grembiule."]
      },
      finale: ["{A} apre un barattolo di polvere pruriginosa nel letto di Malumore: lui scappa grattandosi. Vinto!",
        "Il cattivo si chiude in un barattolo blindato: {A} rimette il coperchio e la città è salva."] },
    "Far Starnutire la Gente": { tag: "",
      attacco: {
        ok: ["{A} fa starnutire i tirapiedi a turno: cade tutto quello che hanno in mano. ¦ Salute!",
          "{A} fa starnutire chi guida il camion dei tirapiedi: tergicristalli, clacson, fosso. ¦ Salute!"],
        perde: ["{A} fa starnutire mezza città e si becca il raffreddore: col naso tappato il potere se ne va."],
        ferito: ["{A} sbaglia mira e starnutisce trentasei volte di fila: mantello lontano tre isolati, naso a peperone."]
      },
      robot: {
        ok: ["{A} fa starnutire il pilota del robot: tira la leva sbagliata e il gigante si siede in piazza.",
          "{A} fa starnutire tutti i tirapiedi sul telecomando: il robot gira in tondo fino a cadere."],
        perde: ["{A} prova sul robot, che non ha naso. Il potere, umiliato, se ne va per sempre."],
        ferito: ["Il robot risponde con uno starnuto d'aria compressa: {A} vola nel cestino della carta."],
        male: ["Una ditta di fazzoletti offre a {A} un contratto d'oro. Il mantello finisce nel pacchetto da dieci."]
      },
      finale: ["{A} fa starnutire Malumore mentre preme il bottone finale: annulla tutto e si arrende.",
        "Malumore starnutisce senza tregua davanti a {A}, finché giura di lasciare la città. Salva."] },
    "Superforza nel Mignolo": { tag: "",
      attacco: {
        ok: ["Col mignolo {A} solleva il furgone dei tirapiedi e lo posa a ruote in su, senza una piega.",
          "Dieci tirapiedi tirano la fune, {A} tira col mignolo. ¦ Finiscono tutti e dieci nella fontana."],
        perde: ["{A} fa il mignolo alzato per il tè, si distrae e la forza scivola via nella tazza."],
        ferito: ["{A} ferma il camion col mignolo, che poi resta storto a gancio: non si tiene più la forchetta."]
      },
      robot: {
        ok: ["{A} mette il mignolo sotto il piede del robot, spinge in su e il colosso va a gambe all'aria.",
          "Con un colpetto di mignolo {A} fa girare il robot come una trottola finché sputa bulloni."],
        perde: ["{A} regge il robot intero col mignolo: la forza si spezza come un grissino e non ricresce."],
        ferito: ["{A} ribalta il robot, ma il mignolo diventa gonfio come un würstel e non entra nel guanto."],
        male: ["Al bar scommettono sul braccio di ferro col mignolo: {A} vince un bar intero e ci resta."]
      },
      finale: ["{A} alza col mignolo il covo di Malumore e lo scuote finché cadono piani, mappe e cattivo.",
        "Malumore preme il bottone, ma il mignolo di {A} lo tiene su: il cattivo si stanca e si arrende."] },
    "Sapere Sempre che Ore Sono": { tag: "",
      attacco: {
        ok: ["{A} annuncia che è ora di pausa: i tirapiedi sindacalizzati posano tutto e spariscono. ¦ Erano le nove.",
          "{A} sa che alle tre in punto parte l'irrigatore del parco e ci porta i tirapiedi. ¦ Puntuali come polli."],
        perde: ["Arriva l'ora legale e l'orologio in testa a {A} va in confusione: non si riprenderà più."],
        ferito: ["{A} conta l'ora giusta guardando il campanile: palo in pieno, bernoccolo delle tre."]
      },
      robot: {
        ok: ["{A} dice al pilota che sono le otto: finito il turno, lui spegne il robot e va a cena.",
          "{A} sa che alle cinque suonano le campane, e che il robot odia il rumore. Alle cinque e uno è sparito."],
        perde: ["Il robot manda indietro tutti gli orologi e il senso del tempo di {A} si guasta per sempre."],
        ferito: ["{A} dice «è presto» e il robot è già lì. Spinta nella siepe."],
        male: ["La radio locale assume {A} per annunciare l'ora ogni quarto d'ora: mantello in cantina."]
      },
      finale: ["{A} dice a Malumore che il suo piano scadeva ieri. Lui ci crede e va via per sempre.",
        "{A} sa l'attimo esatto in cui il razzo nemico finirà il carburante. Aspetta e la città è salva."] },
    "Far Venire Fame": { tag: "",
      attacco: {
        ok: ["{A} fa venire una fame da lupi ai tirapiedi, che mollano il macchinario e corrono in pizzeria.",
          "{A} fa venire fame al capo dei tirapiedi, che si mangia la mappa dell'attacco. ¦ Un po' di sale."],
        perde: ["{A} fa venire fame a tutti, poi mangia troppo e il potere finisce tutto nella digestione."],
        ferito: ["I tirapiedi affamati assaltano la bancarella e nella corsa calpestano il piede di {A}."]
      },
      robot: {
        ok: ["{A} accende la fame del pilota, che parcheggia il robot in doppia fila e corre al kebab.",
          "{A} affama l'equipaggio: litigano per l'ultimo panino e il robot resta immobile."],
        perde: ["{A} punta il potere sul robot, che non ha stomaco: la forza torna indietro e si spegne."],
        ferito: ["Il pilota affamato scambia il mantello di {A} per una tovaglia e se lo porta a pranzo."],
        male: ["I ristoranti vogliono {A} sulla porta per attirare clienti: il mantello diventa un tovagliolo."]
      },
      finale: ["{A} scatena una fame tale che Malumore mangia i piani, il covo di cartone e si addormenta. Vinto!",
        "Con la fame al massimo, il cattivo cede a {A} il piano in cambio di due lasagne: città salva!"] },
    "Non Bagnarsi con la Pioggia": { tag: "",
      attacco: {
        ok: ["I tirapiedi sparano idranti: {A} passa tra gli spruzzi senza una goccia e chiude il rubinetto.",
          "Diluvia, i tirapiedi si riparano sotto la tettoia. {A} cammina tra le gocce e porta via il camion."],
        perde: ["{A} si tuffa in piscina per scherzo: l'acqua vince, il potere si arrende per sempre."],
        ferito: ["La pioggia non tocca {A}, l'asfalto sì: scivolone e ginocchio a forma di melanzana."]
      },
      robot: {
        ok: ["{A} balla sotto il temporale mentre il robot arrugginisce, cigola e si blocca.",
          "Il diluvio ferma i tirapiedi: {A} passa senza una goccia e spegne il robot dal tallone."],
        perde: ["Il robot spara acqua saponata: non è pioggia! {A} cola schiuma e il potere va in tilt."],
        ferito: ["Il robot scrolla il tetto e {A} si ritrova sotto una valanga di tegole. Testa a bozzi."],
        male: ["{A} scopre che i matrimoni pagano chi accompagna la sposa senza ombrello: nuova carriera."]
      },
      finale: ["Malumore scatena il diluvio finale: {A} ci passa in mezzo senza una goccia e stacca la spina.",
        "Sotto il temporale {A} non ha una goccia addosso. Malumore sì: starnuta, piange e smette."] },
    "Odore di Cipolla a Comando": { tag: "",
      attacco: {
        ok: ["{A} sprigiona cipolla: i tirapiedi piangono a dirotto e non vedono più il bottone.",
          "I tirapiedi circondano {A}. Una zaffata di cipolla e il cerchio diventa larghissimo. ¦ Poi non c'è più."],
        perde: ["{A} fa un bagno profumato per l'occasione e la cipolla, offesa, non torna mai più."],
        ferito: ["La nuvola di {A} mette in fuga i tirapiedi, ma l'odore resta addosso: nessuno si avvicina."]
      },
      robot: {
        ok: ["La cipolla di {A} manda in tilt i sensori del robot, che scambia un tombino per un nemico.",
          "{A} soffia cipolla nel finestrino: il pilota scappa in lacrime e il robot resta vuoto."],
        perde: ["{A} spara tanta cipolla contro il robot che la finisce: ora profuma di saponetta."],
        ferito: ["La cipolla di {A} blocca il robot, ma fa piangere anche chi la sprigiona: occhi a palloncino."],
        male: ["Un ristorante assume {A} per il soffritto senza tagliare niente: fine delle notti sui tetti."]
      },
      finale: ["{A} riempie il covo di cipolla e Malumore, in lacrime, confessa che vuole solo andare via.",
        "Il cattivo mette la maschera, ma la cipolla di {A} passa lo stesso: trasloco in montagna."] },
    "Capelli che Crescono in un Attimo": { tag: "",
      attacco: {
        ok: ["{A} fa crescere i capelli come un lazo e lega insieme tre tirapiedi al palo del mercato.",
          "{A} si fa crescere la frangia di tre metri: i droni cercano una faccia e trovano una tenda."],
        perde: ["La chioma di {A} finisce nel tagliaerba dei tirapiedi: da allora cresce come quella di tutti."],
        ferito: ["La chioma di {A} si incastra in un drone e tira: cuoio capelluto a pezzi."]
      },
      robot: {
        ok: ["{A} intreccia i capelli attorno alle caviglie del robot: al primo passo, giù lungo disteso.",
          "I capelli di {A} coprono gli occhi del robot, che cerca un parrucchiere e perde la strada."],
        perde: ["Il robot ha le cesoie: taglio netto e ricrescita ferma per sempre. {A} resta con un caschetto."],
        ferito: ["{A} si inciampa nella sua stessa treccia davanti al robot e batte il sedere."],
        male: ["Un salone di parrucche offre a {A} una fortuna per la chioma: addio mantello, benvenuto shampoo."]
      },
      finale: ["{A} avvolge il robot e il covo in un gomitolo di capelli: Malumore non trova l'uscita.",
        "{A} fa crescere una treccia fino al pallone di Malumore e lo tira giù. La città è salva."] },
    "Far Ridere i Neonati": { tag: "",
      attacco: {
        ok: ["{A} fa ridere tutti i neonati del parco: Malumore non regge la gioia e richiama i tirapiedi.",
          "Un neonato ride alla smorfia di {A}, poi ridono i tirapiedi, e non riescono più a tenere in mano niente."],
        perde: ["{A} prova una smorfia mai vista, i neonati si offendono e da quel giorno non ridono più."],
        ferito: ["{A} fa ridere un neonato tra i tirapiedi: vittoria, ma il piccolo rigurgita sul costume."]
      },
      robot: {
        ok: ["{A} fa ridere venti neonati insieme: Malumore nel robot si tappa le orecchie e si arrende.",
          "{A} mostra al pilota un bimbo che ride: quello si scioglie, parcheggia il robot e fa cucù."],
        perde: ["{A} fa smorfie al robot, che non ha un cuore: cadono nel vuoto e il potere finisce."],
        ferito: ["Le smorfie di {A} fermano il robot, poi la bocca si incastra in una linguaccia per due giorni."],
        male: ["Un asilo nido offre un contratto a tempo indeterminato: {A} sorride e piega il mantello."]
      },
      finale: ["{A} fa ridere un neonato in braccio a Malumore: il cattivo non resiste, ride anche lui e smette.",
        "{A} raduna cento neonati sotto il covo: ridono tanto che Malumore fa le valigie. Vinto!"] },
    "Raddrizzare i Quadri": { tag: "",
      attacco: {
        ok: ["{A} raddrizza il ritratto del capo nel camion: i tirapiedi si mettono composti e se ne vanno.",
          "{A} raddrizza un quadro in municipio e dietro c'è l'interruttore generale. ¦ Click. Attacco finito."],
        perde: ["{A} raddrizza un quadro astratto che era giusto storto: il potere offeso si ritira per sempre."],
        ferito: ["{A} raddrizza un quadro pesante, che cade sul piede. Alluce gonfio."]
      },
      robot: {
        ok: ["{A} raddrizza la targa del robot girando e girando, finché il robot si piega e cade su un fianco.",
          "Il robot porta un quadro storto sul petto: {A} lo raddrizza e lui, commosso, si ferma."],
        perde: ["{A} raddrizza il robot per due ore: finito quello, tutti i quadri del mondo sembrano dritti. Potere perso."],
        ferito: ["{A} sale su una sedia per raddrizzare il quadro del robot e cade di schiena."],
        male: ["Il museo civico assume {A} per le cornici: stipendio, silenzio e mai più costume."]
      },
      finale: ["{A} raddrizza il quadro dietro cui Malumore nasconde la leva: scatta la leva e crolla tutto.",
        "{A} raddrizza ogni quadro del covo. Malumore, abituato allo storto, impazzisce e si ritira."] },
    "Vedere Tre Secondi nel Futuro": { tag: "",
      attacco: {
        ok: ["{A} vede il lancio di torte tre secondi prima e si sposta: i tirapiedi si colpiscono tra loro.",
          "{A} sa dove passerà il drone fra tre secondi e ci mette una padella. ¦ Dong."],
        perde: ["{A} guarda avanti, vede il potere che sta per andarsene e tre secondi dopo se ne va davvero."],
        ferito: ["{A} vede la buccia di banana in arrivo, la schiva e calpesta quella dopo, che non aveva visto."]
      },
      robot: {
        ok: ["{A} dice «ora alza il piede sinistro», si sposta, e il robot finisce con la gamba nel fosso.",
          "Prima ancora che il pilota prema, {A} è già sul bottone giusto: il robot si siede sorpreso."],
        perde: ["{A} guarda troppo a lungo nel futuro del robot: gli occhi si stancano e vedono solo il presente."],
        ferito: ["{A} vede il colpo del robot in arrivo, si butta a terra e atterra su una cacca di piccione."],
        male: ["{A} vede tre secondi avanti e vince sempre a briscola: il mantello resta appeso al bar."]
      },
      finale: ["{A} sa cosa fa Malumore tre secondi prima, e lo dice ad alta voce: lui, sconvolto, si arrende.",
        "Il cattivo lancia l'ultimo trucco, ma {A} è già lì ad aspettarlo con un sorriso: la città è salva."] },
    "Slacciare le Scarpe a Distanza": { tag: "",
      attacco: {
        ok: ["{A} slaccia le scarpe al primo tirapiedi sulle scale: viene giù tutta la squadra a domino.",
          "I tirapiedi spingono il macchinario in salita: {A} scioglie i lacci e la macchina li riporta a valle."],
        perde: ["Malumore passa la squadra ai sandali col velcro: il potere di {A} non trova più un nodo e si arrende."],
        ferito: ["{A} slaccia troppo forte e partono anche le proprie scarpe: piedi nudi sull'asfalto rovente."]
      },
      robot: {
        ok: ["Il robot ha gli stivali coi lacci: {A} li scioglie da lontano e il gigante inciampa nel mercato del pesce.",
          "{A} slaccia il robot, che si china per rifare il fiocco e con quelle dita ci sta fino a notte."],
        perde: ["Il robot si toglie gli stivali e li tira via: {A} fissa i piedi nudi e il potere non sa più che fare."],
        ferito: ["{A} scioglie i lacci al robot, che perde uno stivale proprio lì sotto: il mantello diventa una sogliola."],
        male: ["A Natale {A} slaccia scarpe e cinture a tutti gli zii: un cenone così comodo che si smette in bellezza."]
      },
      finale: ["Malumore sale sul palco per premere il bottone: {A} gli scioglie i lacci e lui vola sulla torta. Si ritira.",
        "{A} slaccia scarpe, corsetto e bretelle di Malumore in diretta. La vergogna lo manda via: città salva."] },
    "Far Ricalcolare i Navigatori": { tag: "",
      attacco: {
        ok: ["{A} manda il camion dei tirapiedi a Rovigo: «inversione a U», per trecento chilometri.",
          "Il macchinario segue il navigatore impazzito da {A} e finisce nel parcheggio di un autolavaggio."],
        perde: ["{A} fa ricalcolare tutti insieme i navigatori del mondo: il potere si perde per strada."],
        ferito: ["{A} segue il proprio navigatore truccato e finisce nel fosso: mantello color fango."]
      },
      robot: {
        ok: ["{A} mette il robot in rotonda infinita: gira da martedì e adesso si sta chiedendo il senso.",
          "«Svolta a destra»: {A} lo fa ripetere al robot finché il gigante entra nel lago."],
        perde: ["Il pilota butta il navigatore e tira fuori la cartina di carta: {A} non ha più nulla da fare."],
        ferito: ["Il nuovo percorso del robot passa sopra il piede di {A}. ¦ Ahi l'alluce."],
        male: ["{A} scopre il mestiere di guida turistica per camionisti smarriti e appende il mantello al cruscotto."]
      },
      finale: ["{A} fa guidare Malumore fino all'ultima stazione di un paese senza nome: non torna più.",
        "{A} devia il razzo di Malumore verso Rovigo: esplode in un campo di patate. La città è salva."] },
    "Trovare le Chiavi Perse": { tag: "",
      attacco: {
        ok: ["{A} trova le chiavi del camion dei tirapiedi sotto un vaso e lo porta in divieto davanti ai vigili.",
          "Malumore perde sempre le chiavi del raggio: {A} le fiuta nella fioriera, apre e stacca la spina."],
        perde: ["{A} trova la chiave di un vecchio baule, ci chiude dentro il potere per provare e perde la chiave."],
        ferito: ["{A} cerca le chiavi col naso per terra e trova anche quello che ha lasciato il bulldog."]
      },
      robot: {
        ok: ["{A} trova la chiave d'accensione del robot caduta nel tombino, la gira e il gigante si spegne.",
          "{A} trova le chiavi della cabina: chiude il pilota dentro e gli fa sentire solo liscio a tutto volume."],
        perde: ["Il robot si apre con l'impronta digitale: davanti a tanta modernità il fiuto di {A} si spegne e amen."],
        ferito: ["{A} ritrova in un colpo tutte le chiavi perse in città: gli piovono addosso a chili."],
        male: ["{A} ritrova le chiavi a mezzo quartiere: apre bottega di fronte al ferramenta e chiude col costume."]
      },
      finale: ["{A} trova la chiave dell'autodistruzione dei piani di Malumore: un botto di coriandoli e città salva.",
        "{A} ritrova a Malumore le chiavi della casa di campagna. Lui ci va, felice, e non torna più."] },
    "Piegare le Lenzuola con gli Angoli": { tag: "",
      attacco: {
        ok: ["{A} piega il tendone dei tirapiedi con loro dentro, in tre, e lo mette sulla mensola.",
          "{A} piega la tovaglia sotto il macchinario di Malumore: finisce tutto in un angolo, inutilizzabile."],
        perde: ["{A} piega un lenzuolo con gli angoli mentre pensa ad altro: si accartoccia anche il potere."],
        ferito: ["{A} piega con troppa foga un piumone matrimoniale e ci si chiude dentro: sudata epica."]
      },
      robot: {
        ok: ["Il robot è coperto da un telone: {A} lo piega, e il gigante dentro si chiude a fisarmonica.",
          "{A} piega la bandiera del robot attorno alle sue gambe: il gigante cade come un asse da stiro."],
        perde: ["{A} piega il telo del robot, che è d'acciaio: le mani mollano e il potere si stira."],
        ferito: ["{A} tira il lenzuolo, il robot tira dall'altra parte: si va a casa con le braccia alle ginocchia."],
        male: ["{A} scopre quanto è bello un armadio in ordine e apre un negozio di biancheria: niente più tute."]
      },
      finale: ["{A} piega Malumore nel suo mantello nero, angoli precisi, e lo consegna al cassetto. Città salva.",
        "{A} ripiega il covo di Malumore come un fazzoletto e se lo mette in tasca. La città è salva."] },
    "Spegnere il Wi-Fi": { tag: "r",
      attacco: {
        ok: ["{A} spegne il Wi-Fi: i tirapiedi, senza mappa, chiedono la strada al vigile e finiscono in caserma.",
          "Senza rete il macchinario di Malumore chiede la password. Nessuno la sa: {A} ringrazia il router."],
        perde: ["{A} spegne il Wi-Fi durante la finale di coppa: le maledizioni della città bruciano il potere."],
        ferito: ["Il quartiere dà la colpa a {A}: un'ora a chiedere scusa alle zie senza serie TV, e la voce va via."]
      },
      robot: {
        ok: ["{A} stacca la rete al robot, che si ferma con la rotellina sulla fronte: «Riconnessione…».",
          "{A} lascia il pilota del robot senza mappa: deve guardare dal finestrino e si perde tra il granoturco."],
        perde: ["Il robot si attacca a un cavo lunghissimo: contro un filo vero il potere di {A} non può niente e si spegne."],
        ferito: ["{A} spegne il Wi-Fi proprio mentre scarica le istruzioni del costume: lo indossa al contrario."],
        male: ["Senza rete {A} scopre le carte, il balcone e i vicini: stacca pure il telefono e mette via il mantello."]
      },
      finale: ["{A} stacca internet a Malumore mentre minaccia il mondo: resta bloccato a bocca aperta. Città salva.",
        "{A} spegne tutta la rete di Malumore: droni a terra, robot fermo, lui senza video. La città è salva."] },
    "Far Spuntare i Baffi": { tag: "",
      attacco: {
        ok: ["{A} fa spuntare i baffi ai tirapiedi: non si riconoscono più e si arrestano a vicenda.",
          "Il capo si ritrova con baffi fino agli occhi: {A} gli sfila il telecomando mentre si gratta."],
        perde: ["{A} si fa i baffi davanti allo specchio e li rade: col rasoio va via anche il potere."],
        ferito: ["Il raggio dei baffi rimbalza: {A} ha i baffi a manubrio fino a settembre."]
      },
      robot: {
        ok: ["{A} mette i baffi al pilota: il sensore del robot non lo riconosce e gli chiude la porta in faccia.",
          "Sotto un paio di baffoni di {A} il robot non vede più niente e sbatte contro l'edicola."],
        perde: ["{A} mette i baffi al robot, che si guarda allo specchio e li adora: non restituisce più il potere."],
        ferito: ["{A} esagera coi baffi: ne spuntano pure dentro la maschera, e giù starnuti fino a sera."],
        male: ["{A} apre una barberia dove spuntano solo baffi favolosi: tutta la città in fila, addio tetti."]
      },
      finale: ["{A} fa crescere a Malumore baffi lunghi un chilometro: inciampa sopra ogni piano. Città salva.",
        "{A} regala a Malumore i baffi più belli del mondo. Lui diventa modello e lascia perdere."] },
    "Far Arrivare Subito l'Autobus": { tag: "",
      attacco: {
        ok: ["{A} chiama il 14 barrato, che si piazza tra i tirapiedi e la banca con le porte aperte. Salgono tutti.",
          "Il 7 arriva a razzo proprio quando {A} lo vuole e porta il macchinario di Malumore al deposito."],
        perde: ["{A} chiama l'autobus alle tre di notte: arriva, sbadiglia, e sul potere si accende «fuori servizio»."],
        ferito: ["Ne arrivano tre insieme e {A} finisce in mezzo, col mantello stritolato tra due porte a soffietto."]
      },
      robot: {
        ok: ["{A} fa arrivare l'autobus sotto il piede del robot: il gigante scivola sul tetto e va a gambe all'aria.",
          "Il robot aspetta sulle strisce che passino tutti gli autobus chiamati da {A}: è lì da martedì."],
        perde: ["Duecento autobus contro il robot sono troppi: l'azienda dei trasporti ritira a {A} potere e abbonamento."],
        ferito: ["{A} chiama l'autobus troppo vicino: la porta morde il mantello, e tocca correre di fianco fino al capolinea."],
        male: ["{A} fa passare gli autobus in orario: il Comune offre un ufficio con la scrivania, e il mantello si piega."]
      },
      finale: ["{A} fa arrivare la corriera per il rifugio in montagna: Malumore sale per sbaglio. La città è salva.",
        "{A} chiama un autobus proprio dentro il covo di Malumore: la parete crolla, il piano pure, città salva."] },
    "Supervelocità Solo all'Indietro": { tag: "",
      attacco: {
        ok: ["{A} parte di schiena come un razzo e travolge i tirapiedi come birilli, senza nemmeno vederli.",
          "{A} fa indietro tre giri attorno al macchinario e gli avvolge il cavo come un gomitolo."],
        perde: ["{A} va indietro così veloce da tornare alla colazione: il potere resta nel cappuccino."],
        ferito: ["{A} scappa di schiena e sfonda la bancarella delle angurie: fondoschiena rosso per giorni."]
      },
      robot: {
        ok: ["Il robot insegue {A}, che corre all'indietro facendolo passare sotto il ponte: testa contro il ferro.",
          "{A} passa a ritroso tra le gambe del robot, che si gira per guardare e casca seduto."],
        perde: ["{A} fa retromarcia troppo forte e il freno si rompe: l'ultimo scatto consuma tutto il potere."],
        ferito: ["{A} corre all'indietro dentro la vetrina del materassaio: esce col costume a brandelli e una molla in testa."],
        male: ["{A} scopre che in retromarcia parcheggia da favola: la piazza intera consegna le chiavi, e addio tetti."]
      },
      finale: ["{A} scappa di schiena con la leva di Malumore e il supercattivo resta col niente. Città salva.",
        "{A} corre indietro intorno a Malumore finché lui non vede più dritto e firma la resa."] },
    "Guance da Criceto": { tag: "",
      attacco: {
        ok: ["{A} si infila in guancia il telecomando del macchinario e sorride: i tirapiedi cercano fino a sera.",
          "{A} si riempie le guance di biglie e le sputa sul selciato: i tirapiedi ballano tutti il twist."],
        perde: ["{A} si mette in guancia un melone intero: la mascella fa «sproing» e la tasca non si gonfia più."],
        ferito: ["{A} tiene in bocca la batteria del cannone: guance elettriche, fischietta da sola per tutta la notte."]
      },
      robot: {
        ok: ["{A} svita i bulloni del ginocchio e se li stiva in bocca: il robot cammina ancora e poi si disfa.",
          "{A} si carica le guance di ceci e li spara nelle prese d'aria del robot, che tossisce e si spegne."],
        perde: ["{A} ingoia per sbaglio il chip del robot: da quel momento le guance sono due guance normali."],
        ferito: ["{A} tiene in bocca tutti i bulloni del robot troppo a lungo: mascella bloccata, ordina a gesti."],
        male: ["{A} vince la gara mondiale di noci in bocca: tournée, sponsor di schiaccianoci e niente più tute."]
      },
      finale: ["{A} nasconde in guancia il bottone rosso di Malumore. Lui cerca per dieci anni: la città è salva.",
        "{A} spara una mitraglia di noccioli sul quadro comandi di Malumore: tutto in fumo, la città è salva."] },
    "Appannare gli Occhiali": { tag: "",
      attacco: {
        ok: ["{A} appanna le visiere dei tirapiedi: camminano tutti in tondo e uno abbraccia il palo.",
          "{A} appanna le telecamere dei droni, che si posano sul tetto come piccioni stanchi."],
        perde: ["{A} appanna così tanto la propria maschera che il potere si perde nella nebbia."],
        ferito: ["{A} si appanna gli occhiali proprio mentre scende le scale: naso contro il portone."]
      },
      robot: {
        ok: ["{A} appanna gli occhi di vetro del robot: il gigante fa il giro del quartiere a tentoni e si siede.",
          "Il parabrezza del pilota si appanna di colpo per {A}: tira il freno e non riesce a ripartire."],
        perde: ["Il robot ha i tergicristalli sugli occhi: {A} si stanca di appannare e il potere non torna."],
        ferito: ["Il robot risponde a sbuffi di vapore: {A} ne esce coi capelli crespi come una pecora."],
        male: ["{A} scopre che sa fare le scritte sui vetri dei bagni e fa l'artista del vapore: ciao mantello."]
      },
      finale: ["{A} appanna ogni specchio del covo di Malumore: lui non si riconosce più e cambia vita. Città salva.",
        "{A} appanna gli occhiali a Malumore mentre preme il bottone: preme quello del caffè. Città salva."] },
    "Comandare le Lumache": { tag: "",
      attacco: {
        ok: ["Le lumache di {A} partono lunedì e giovedì intasano il cannone dei tirapiedi. Puntuali, a modo loro.",
          "{A} manda le lumache a sbavare davanti ai tirapiedi: al primo passo vanno tutti a gambe all'aria."],
        perde: ["Arriva il camion dell'insalata: l'esercito di {A} diserta in massa e non risponde più al fischio."],
        ferito: ["{A} si addormenta aspettando le lumache e ci fa da autostrada: bava dal naso agli stivali."]
      },
      robot: {
        ok: ["{A} manda tremila lumache negli ingranaggi del robot: il gigante va al rallentatore e si ferma.",
          "{A} fa salire le lumache sulle lenti del robot: il gigante cammina alla cieca fino al canile."],
        perde: ["Il robot sparge sale dappertutto: le lumache di {A} si chiudono nel guscio e cambiano padrone."],
        ferito: ["{A} scivola sulla bava dell'esercito e fa tutta la discesa di via Roma sulla pancia."],
        male: ["{A} organizza corse di lumache al bar: le scommesse vanno fortissimo e il mantello copre il banco."]
      },
      finale: ["Le lumache di {A} mangiano il cavo del raggio finale all'ultimo secondo. Malumore piange: città salva.",
        "{A} manda un milione di lumache nel letto di Malumore: scappa gridando «che schifo!». Città salva."] },
    "Sbucciare le Banane col Pensiero": { tag: "",
      attacco: {
        ok: ["{A} sbuccia un casco di banane sotto i tirapiedi: tutti a terra, in ordine alfabetico.",
          "{A} fa piovere bucce sul viale: il macchinario di Malumore pattina e centra il suo furgone."],
        perde: ["{A} mangia tutte le banane sbucciate per non sprecarle: col mal di pancia se ne va il potere."],
        ferito: ["{A} si volta a guardare l'opera e scivola sulla buccia più vicina. ¦ Autogol."]
      },
      robot: {
        ok: ["{A} mette una buccia gigante sotto il piede del robot: il gigante fa una piroetta e cade di schiena.",
          "Il pilota vede le banane sbucciarsi da sole davanti a {A} e scappa: per lui sono fantasmi."],
        perde: ["Il robot ha le scarpe antiscivolo: {A} sbuccia banane fino a svuotare il potere."],
        ferito: ["Il motore del robot frulla le bucce e le sputa: {A} gira fino a sera con un frappè in testa."],
        male: ["{A} apre un chiosco di frullati: sbucciare senza mani rende, e il costume diventa grembiule."]
      },
      finale: ["{A} riempie di bucce tutte le scale del covo: Malumore scivola fino al piano terra e si ritira.",
        "{A} sbuccia banane nelle tasche di Malumore ogni volta che medita un piano. Lui smette: città salva."] },
    "Far Cadere le Foglie": { tag: "",
      attacco: {
        ok: ["{A} fa cadere tutte le foglie del viale sul tombino aperto: i tirapiedi ci finiscono dentro in fila.",
          "Una montagna di foglie seppellisce il camion dei tirapiedi: {A} ci pianta sopra un cartello «compost»."],
        perde: ["{A} fa cadere le foglie anche al basilico del Comune: il sindaco vieta il potere per ordinanza."],
        ferito: ["{A} si tuffa nel mucchio di foglie per festeggiare: sotto c'è un riccio. Per giorni si siede di lato."]
      },
      robot: {
        ok: ["Le foglie di {A} si infilano nelle ventole del robot, che si surriscalda e si mette a fumare.",
          "Il robot non vede la buca coperta dalle foglie di {A}: giù fino all'ombelico, e lì aspetta il carro."],
        perde: ["{A} spoglia tutti gli alberi per sempre in un colpo: finite le foglie, finito il potere."],
        ferito: ["Il robot soffia le foglie indietro: {A} ne ha nelle orecchie, nel costume e nel panino."],
        male: ["{A} rastrella il disastro, ci prende gusto e passa al giardinaggio: il mantello diventa un sacco da foglie."]
      },
      finale: ["{A} copre di foglie tutto il covo di Malumore: lui si addormenta come un ghiro e la città è salva.",
        "Le foglie di {A} intasano la macchina di Malumore fino a farla scoppiare in castagne. La città è salva."] },
    "Far Cigolare le Porte": { tag: "",
      attacco: {
        ok: ["{A} fa cigolare ogni porta della via al buio: i tirapiedi giurano che c'è un fantasma e scappano.",
          "La porta del furgone cigola ogni volta che i tirapiedi si muovono: {A} li scopre e il colpo salta."],
        perde: ["Il portinaio di {A} passa e spruzza olio su ogni cardine del quartiere: silenzio, potere finito."],
        ferito: ["{A} si spaventa del proprio cigolio e sbatte contro lo stipite: fronte con la forma di una maniglia."]
      },
      robot: {
        ok: ["{A} fa cigolare gli sportelli del robot: il gigante crede di essere vecchio e va a cercare l'olio.",
          "{A} fa cigolare la botola della pancia: il pilota, che teme i fantasmi, salta giù e corre al bar."],
        perde: ["{A} insiste sul portellone blindato del robot, che non fa rumore neanche per sbaglio: potere arrugginito."],
        ferito: ["Il robot risponde con un cigolio enorme: a {A} restano i denti che fanno «gniii» a ogni boccone."],
        male: ["{A} suona le porte come un violino e riempie i teatri: tra un concerto e l'altro, niente più robot."]
      },
      finale: ["{A} fa cigolare tutto il covo di notte: Malumore, che dorme con la luce, si trasferisce. La città è salva.",
        "{A} fa cigolare il portone del covo tanto forte che il muro crolla e Malumore si arrende in pigiama."] },
    "Far Piovere Coriandoli": { tag: "",
      attacco: {
        ok: ["{A} fa piovere coriandoli sui tirapiedi, che credono sia il compleanno e tagliano la torta.",
          "I coriandoli di {A} tappano i visori dei tirapiedi: girano in tondo e si mettono a cantare gli auguri."],
        perde: ["Il netturbino di turno aspira l'intera nuvola di {A}, potere compreso, nel suo camioncino."],
        ferito: ["{A} si fa piovere addosso troppo: coriandoli nelle mutande, nel naso e nella minestra."]
      },
      robot: {
        ok: ["{A} intasa le giunture del robot di coriandoli finché cigola, si impunta e si ferma.",
          "{A} spara coriandoli negli occhi del robot: il pilota vede solo un carnevale e inchioda."],
        perde: ["Il robot soffia col suo ventilatore gigante e i coriandoli di {A} partono per il Brasile."],
        ferito: ["Un coriandolo gigante si incolla sulla palpebra di {A} e tutti pensano a un occhiolino continuo."],
        male: ["{A} non smette di far nevicare coriandoli ai matrimoni: invito fisso a ogni festa, e le imprese addio."]
      },
      finale: ["{A} seppellisce Malumore sotto un metro di coriandoli: odia le feste e si arrende. Città salva.",
        "{A} trasforma il lancio del virus finale in un'esplosione di coriandoli. Malumore rinuncia."] },
    "Comandare la Polvere": { tag: "",
      attacco: {
        ok: ["{A} alza un nuvolone di polvere da sotto i letti del quartiere: i tirapiedi starnutiscono e si ritirano.",
          "La polvere disegna le impronte dei tirapiedi fino al loro furgone, e {A} chiude il portellone."],
        perde: ["La mamma di {A} passa l'aspirapolvere in tutta la via per le feste: non resta un granello, né un potere."],
        ferito: ["Il nuvolone torna indietro e {A} starnutisce fino a perdere le scarpe."]
      },
      robot: {
        ok: ["{A} soffia la polvere negli obiettivi del robot: il gigante cerca gli occhiali e pesta solo aiuole.",
          "{A} rotola nel motore del robot un gomitolo di polvere grosso come un autobus: tossisce e si ferma."],
        perde: ["Il robot ha un aspirapolvere nel petto: inghiotte tutta la polvere di {A}, potere compreso."],
        ferito: ["{A} comanda la polvere di casa della prozia: c'è anche la naftalina, e l'odore resta addosso."],
        male: ["{A} comanda alla polvere di casa di andarsene, vede il pavimento che luccica e non esce più a sporcarsi."]
      },
      finale: ["{A} scatena su Malumore tutta la polvere mai spazzata in città: starnutisce e scappa. La città è salva.",
        "{A} soffia la polvere nella macchina finale fino all'ultimo bullone: Malumore si arrende col fazzoletto."] },
    "Far Lievitare Qualsiasi Impasto": { tag: "",
      attacco: {
        ok: ["{A} fa lievitare la pizza del capo, che si gonfia come un materassino e lo porta fino al soffitto.",
          "Il pane nel furgone dei tirapiedi cresce per ordine di {A} e li schiaccia contro i finestrini."],
        perde: ["{A} fa lievitare la torta della suocera, che ci resta male: la magia si affloscia insieme al dolce."],
        ferito: ["{A} esagera col lievito: esplode la dispensa, e di farina in testa ce n'è per tre giorni."]
      },
      robot: {
        ok: ["{A} infila un panetto nel motore del robot e lo fa crescere: ingranaggi soffocati.",
          "Il pasticcio di pasta lievitata di {A} blocca i piedi del robot: resta lì a fare la crosta."],
        perde: ["Il robot chiude il potere di {A} nel forno della panetteria: ne esce una pagnotta, buonissima e muta."],
        ferito: ["Un pandoro cresciuto troppo intrappola {A}: per uscire bisogna mangiarlo tutto."],
        male: ["{A} fa lievitare la pasta a mezzanotte, poi la focaccia, poi il babà: all'alba apre bottega."]
      },
      finale: ["{A} fa lievitare il covo di Malumore dall'interno: si apre come una brioche e lui si arrende.",
        "{A} gonfia la torta finale fino alla finestra: Malumore, sommerso di crema, firma la resa."] },
    "Far Venire il Singhiozzo": { tag: "",
      attacco: {
        ok: ["{A} fa venire l'«hic» al capo: grida «attac-hic!», i tirapiedi capiscono «a casa» e vanno.",
          "{A} fa sobbalzare il dito del tirapiedi col telecomando: il macchinario spara coriandoli su di lui."],
        perde: ["{A} si spaventa per un petardo: il singhiozzo passa a tutti, e il potere passa insieme."],
        ferito: ["Il singhiozzo rimbalza su {A} e al momento di intimare la resa esce solo «arre-hic-temi»."]
      },
      robot: {
        ok: ["{A} fa singhiozzare il pilota: a ogni «hic» il robot salta indietro, fino a finire nel laghetto.",
          "{A} fa venire il singhiozzo al pilota col caffè in mano: la tazzina vola sui comandi e il robot si spegne."],
        perde: ["Il pilota è un campione di apnea: trattiene il fiato, e il singhiozzo di {A} si annoia e svanisce."],
        ferito: ["{A} becca il singhiozzo più lungo della storia e non riesce a bere l'acqua senza farsi la doccia."],
        male: ["Il singhiozzo di {A} va a ritmo di rumba: ci si iscrive a un corso di ballo, e non si esce più da lì."]
      },
      finale: ["{A} fa singhiozzare Malumore durante l'ultimatum: la città ride e lui se ne va offeso per sempre.",
        "Malumore deve dire la parola segreta, {A} gli regala un «hic» a sillaba: la macchina si offende e si spegne."] },
    "Fare il Solletico da Lontano": { tag: "",
      attacco: {
        ok: ["{A} solletica i tirapiedi sotto le ascelle da cento metri: ridono, mollano tutto e rotolano.",
          "Malumore tiene il broncio, ma {A} trova il punto sotto la pianta: scoppia a ridere e interrompe il piano."],
        perde: ["{A} fa il solletico da lontano a un istrice: il potere torna indietro tutto bucherellato, e si sgonfia."],
        ferito: ["Il solletico torna indietro e {A} ride due ore di fila: domani gli addominali chiederanno le ferie."]
      },
      robot: {
        ok: ["{A} scopre la piastra solleticosa del robot: il gigante si contorce e crolla ridendo nel parco.",
          "Il pilota si piega dalle risate sotto il tocco a distanza di {A} e preme tutti i «stop» insieme."],
        perde: ["Il robot è di ghisa senza nervi: {A} insiste tutto il giorno finché le dita restano rigide."],
        ferito: ["Il pilota, per le risate, agita il braccio del robot e {A} finisce nella vasca dei pesci rossi."],
        male: ["{A} diventa la mascotte dei bambini al parco: solletico a ore, merenda inclusa, e il mantello saluta."]
      },
      finale: ["{A} solletica Malumore finché tra le risate grida «va bene, smetto!». La città è salva.",
        "{A} fa il solletico a Malumore mentre preme il bottone finale: ride e sbaglia bottone. Città salva."] },
    "Far Partire gli Antifurti": { tag: "r",
      attacco: {
        ok: ["{A} fa suonare tutte le macchine insieme: i tirapiedi si tappano le orecchie e mollano il bottino.",
          "{A} fa partire un antifurto dopo l'altro: il palazzo scende in pigiama e i tirapiedi scappano."],
        perde: ["{A} fa suonare l'auto del vigile: multa, sequestro del potere e verbale in duplice copia."],
        ferito: ["{A} resta accanto al camion che suona: per giorni sente «uiiu» anche quando piove."]
      },
      robot: {
        ok: ["{A} accende l'antifurto del robot: il gigante crede di essere rubato e insegue il ladro, cioè se stesso.",
          "{A} fa suonare l'allarme della cabina: il pilota esce con le mani sulle orecchie e molla il robot."],
        perde: ["Gli antifurti suonano per un'ora e il quartiere stacca le batterie a tutto: anche al potere di {A}."],
        ferito: ["Il signore del primo piano scende in mutande e insegue {A} con la scopa fino alla stazione."],
        male: ["{A} non sopporta più un solo «uiiu» e va a vivere in un eremo: il mantello fa da coperta."]
      },
      finale: ["{A} fa suonare tutti gli antifurti della provincia insieme: Malumore si arrende per avere silenzio.",
        "{A} innesca l'antifurto della macchina finale, che non si spegne più: Malumore la demolisce da solo."] },
    "Farsi Seguire dalle Papere": { tag: "",
      attacco: {
        ok: ["{A} attraversa davanti al camion dei tirapiedi con cento papere dietro: fermi fino a domani.",
          "Una fila di papere circonda il macchinario e {A} le fa fare il bagno nel serbatoio: tutto in corto."],
        perde: ["{A} passa davanti al laghetto del comune: le papere restano lì e non seguono più nessuno."],
        ferito: ["Le papere, offese, beccano {A} sulle caviglie per tutta la strada di casa."]
      },
      robot: {
        ok: ["{A} fa marciare le papere tra i piedi del robot: per non schiacciarle, resta fermo su una gamba.",
          "{A} si arrampica sul robot e le papere dietro, fino alla cabina: il pilota scappa starnazzando."],
        perde: ["Il robot scarica una montagna di pane: le papere di {A} cambiano padrone, e il potere con loro."],
        ferito: ["{A} scivola sulla scia delle papere e finisce in ginocchio nel guano."],
        male: ["{A} si lascia guidare dalle papere fino allo stagno, si siede sull'argine e da lì non torna."]
      },
      finale: ["{A} fa entrare mille papere nel covo, tutte insieme: Malumore si arrende per un po' di silenzio.",
        "{A} guida le papere sul bottone rosso, a decine: la macchina va in tilt e Malumore scappa."] },
    "Far Spuntare i Funghi": { tag: "",
      attacco: {
        ok: ["{A} fa spuntare i funghi nelle scarpe dei tirapiedi: saltellano scalzi e lasciano il macchinario.",
          "{A} fa nascere porcini sul camion: i tirapiedi si fermano a raccoglierli e saltano l'attacco."],
        perde: ["Il nonno di {A} raccoglie tutti i funghi e li mette sott'olio: con loro, in barattolo, va il potere."],
        ferito: ["{A} fa spuntare i funghi nel costume per distrazione: un prurito da sottobosco senza tregua."]
      },
      robot: {
        ok: ["{A} fa spuntare funghi enormi sotto i piedi del robot, che scivola, vola e si rovescia in piazza.",
          "{A} fa crescere un fungo come un ombrellone dentro il motore: il gigante si gonfia e si apre."],
        perde: ["Il robot spruzza un veleno per muffe gigante: i funghi di {A} appassiscono, e il potere con loro."],
        ferito: ["{A} cade in mezzo alle spore: per una settimana spuntano porcini dalle orecchie, uno a mattina."],
        male: ["{A} scopre il risotto ai propri funghi, invita tutta la via e da quella sera non lascia più i fornelli."]
      },
      finale: ["{A} copre il covo di Malumore di funghi finché non si apre nessuna porta: si arrende affamato.",
        "{A} fa crescere un fungo colossale sotto la torre: Malumore finisce tra le nuvole e non scende più."] },
    "Attirare Solo i Cucchiai": { tag: "",
      attacco: {
        ok: ["{A} attira ogni cucchiaio della mensa: la nube fa da scudo e i tirapiedi prendono solo cucchiaiate di aria.",
          "Il capo tiene le chiavi appese a un cucchiaio portafortuna: {A} lo chiama, e arriva tutto il mazzo."],
        perde: ["{A} si mette una calamita di latta sul petto per fare di più e il potere passa alla calamita."],
        ferito: ["{A} chiama troppi cucchiai tutti insieme: tintinna addosso per un quarto d'ora."]
      },
      robot: {
        ok: ["{A} infila cento cucchiai tra gli ingranaggi del robot, che si blocca con un bel «clang».",
          "{A} alza un muro di cucchiai davanti al robot: vede la sua faccia rovesciata e va in confusione."],
        perde: ["Il robot è un'enorme calamita: inghiotte tutti i cucchiai di {A} e si tiene pure il richiamo."],
        ferito: ["{A} attira per sbaglio anche il mestolo di ghisa della prozia: dritto sulla spalla."],
        male: ["{A} scopre che i cucchiai suonano come nacchere: fa musica in piazza e il costume fa da fodera."]
      },
      finale: ["{A} attira i cucchiai di tutta la città sul covo: un peso tale che crolla la torre. Città salva.",
        "{A} chiude Malumore in una gabbia di cucchiai fitti fitti: si arrende, e senza dessert."] },
    "Palleggiare Qualsiasi Cosa": { tag: "",
      attacco: {
        ok: ["{A} palleggia i droni di testa e li tira uno a uno nel cestino della tintoria: tutti centrati.",
          "{A} palleggia il telecomando del capo per dieci minuti, poi rovesciata: finisce nel pozzo."],
        perde: ["{A} palleggia un riccio di castagna per vantarsi: tra un «ahi» e l'altro il tocco magico va perso."],
        ferito: ["{A} non riesce a smettere di palleggiare un cocomero: le cosce fanno male come dopo un mese di calcetto."]
      },
      robot: {
        ok: ["{A} palleggia un bullone del robot e lo infila con un tiro dritto nell'occhio che fa da telecamera.",
          "Il robot lancia un bidone: {A} lo stoppa di petto, palleggia e glielo restituisce sul naso."],
        perde: ["Il robot fa da portiere: para il tiro decisivo e {A} da allora non riesce a toccare più niente."],
        ferito: ["{A} palleggia un tombino col collo del piede: il collo del piede presenta le dimissioni."],
        male: ["{A} palleggia in piazza per ore, raccoglie applausi e cappello pieno: artista di strada, e basta così."]
      },
      finale: ["{A} palleggia Malumore chiuso nella sua bolla e lo calcia nella rete del campetto. Gol, città salva!",
        "Ultimo pallone: la macchina del giorno del giudizio. {A} segna all'incrocio e Malumore si arrende."] },
    "Sapere il Finale di Ogni Serie": { tag: "",
      attacco: {
        ok: ["{A} comincia: «Nell'ultima puntata il maggiordomo...»: i tirapiedi si tappano le orecchie e mollano tutto.",
          "{A} minaccia di svelare chi è l'assassino della serie: i tirapiedi consegnano il telecomando."],
        perde: ["{A} si guarda l'ultima puntata in anticipo per vantarsi, e il potere finisce con i titoli di coda."],
        ferito: ["{A} rovina il finale al capo tirapiedi, che per ripicca cambia la password dell'abbonamento in comune."]
      },
      robot: {
        ok: ["{A} sussurra al pilota il finale della sua soap: lui scende dal robot in lacrime.",
          "{A} grida il colpo di scena al pilota col cellulare acceso: distratto, manda il robot nel prato."],
        perde: ["Il pilota confonde {A} raccontando il suo finale inventato: le idee si mischiano e il potere salta."],
        ferito: ["Il pilota si vendica leggendo a {A} lo spoiler del film di Natale: festa rovinata."],
        male: ["{A} racconta i finali a tutti, per gentilezza: nessuno risponde più al citofono, nemmeno per i robot."]
      },
      finale: ["{A} svela a Malumore che nella sua storia perde: lui ci crede, sospira e si arrende. Città salva.",
        "{A} minaccia di raccontare l'ultima puntata a Malumore: per non sentire smonta la macchina."] },
    "Cambiare Canale a Distanza": { tag: "",
      attacco: {
        ok: ["{A} mette i cartoni animati sugli occhiali dei tirapiedi: si siedono sul marciapiede e non si muovono più.",
          "{A} manda la televendita di pentole sul maxischermo: i tirapiedi ne comprano dodici e vanno a casa."],
        perde: ["{A} cambia canale alla finale di coppa nel bar affollato: la folla spezza il potere a suon di fischi."],
        ferito: ["{A} becca il canale delle previsioni e il temporale arriva davvero in faccia."]
      },
      robot: {
        ok: ["{A} manda sullo schermo del robot la ginnastica mattutina: il gigante fa i piegamenti e si incastra.",
          "{A} manda una soap sui monitor della cabina: il pilota si commuove e dimentica di marciare."],
        perde: ["Il robot ha il digitale terrestre: fa la risintonizzazione e il potere di {A} non ritrova nessun canale."],
        ferito: ["{A} punta sul robot e prende il canale sbagliato: in testa per giorni il jingle del materasso."],
        male: ["{A} trova un canale dove passano solo vecchi varietà, si accomoda e non rimette più il costume."]
      },
      finale: ["{A} trasmette sul maxischermo il filmino di Malumore bambino in mutandine a pois: lui sparisce.",
        "{A} mette in onda il piano segreto su tutti i canali: la città ride, Malumore si ritira e la città è salva."] },
    "Profumo di Pane Fresco": { tag: "",
      attacco: {
        ok: ["Un profumo di pane parte da {A}: i tirapiedi lo seguono col naso fino al commissariato.",
          "{A} passeggia profumando di filone caldo: i tirapiedi vanno dietro col naso e mollano il piano."],
        perde: ["{A} fa la doccia col detersivo alla lavanda: il profumo magico va giù per lo scarico."],
        ferito: ["Venti piccioni fiutano il profumo di {A} e si fermano sulla testa a beccare i capelli."]
      },
      robot: {
        ok: ["Il pilota sente il profumo di {A}, scende a cercare la focaccia e il robot resta spento.",
          "{A} passa davanti al naso elettronico del robot, che si inginocchia per annusare da vicino."],
        perde: ["Il robot ha un deodorante industriale: una spruzzata e {A} profuma di pino per sempre."],
        ferito: ["La fila per il pane insegue {A} fino al portone: stivali persi e sporte nella schiena."],
        male: ["Il panettiere si innamora del profumo di {A}: nozze tra le michette, e la tuta diventa un canovaccio."]
      },
      finale: ["{A} avvolge il covo di un profumo irresistibile: Malumore esce affamato e finisce in manette.",
        "{A} fa sentire a Malumore il pane di sua nonna: scoppia a piangere e rinuncia. La città è salva."] },
    "Piangere a Comando": { tag: "",
      attacco: {
        ok: ["{A} scoppia a piangere e i tirapiedi, commossi, si abbracciano e scordano di attaccare.",
          "{A} piange a getto sul quadro del macchinario: scintille, fumo e tutto spento."],
        perde: ["{A} piange così a lungo davanti a un film che la riserva di lacrime si secca per sempre."],
        ferito: ["{A} non riesce più a fermarsi: per comprare il pane bisogna consolare pure il fornaio."]
      },
      robot: {
        ok: ["{A} allaga la strada di lacrime: il robot scivola, slitta per cento metri e va giù.",
          "Il pilota vede {A} in lacrime, pensa alla mamma e scende dal robot per telefonarle."],
        perde: ["Il robot passa il phon gigante sul viso di {A}: ogni lacrima evapora, rubinetto chiuso per sempre."],
        ferito: ["Il sale delle lacrime gonfia gli occhi di {A}: fino a domani due prugne al posto delle palpebre."],
        male: ["{A} scopre che piangere in TV è un mestiere: fa lo sceneggiato della sera e posa il mantello."]
      },
      finale: ["{A} piange finché il covo di Malumore galleggia via come una barchetta. La città è salva.",
        "{A} piange con tanta sincerità che Malumore scoppia in singhiozzi e promette di smettere. Città salva."] },
    "Una Mano Sola Invisibile": { tag: "",
      attacco: {
        ok: ["La mano invisibile di {A} sfila il telecomando dalla tasca del capo e lo mette in quella del vice.",
          "{A} dà un colpetto sulla spalla a ogni tirapiedi: ognuno accusa il collega e litigano tra loro."],
        perde: ["{A} si toglie il guanto per fare il bagno e la mano invisibile resta da qualche parte, introvabile."],
        ferito: ["La portiera del camion si chiude sulla mano invisibile di {A}: non si vede niente, ma si sente tutto."]
      },
      robot: {
        ok: ["La mano invisibile slaccia i lacci d'acciaio delle scarpe del robot: {A} assiste al tonfo.",
          "Il pilota sente un pizzicotto dal nulla, si spaventa e salta fuori dal robot: {A} chiude la porta."],
        perde: ["Il robot fa un bagno di vernice alla mano di {A}: ora si vede, e senza mistero non funziona."],
        ferito: ["La mano invisibile di {A} finisce nell'olio del robot: tutto quello che tocca scivola a terra."],
        male: ["{A} scopre che la mano gratta la schiena perfettamente: resta sul divano e le tute in naftalina."]
      },
      finale: ["{A} fa il solletico a Malumore con la mano invisibile finché crede ai fantasmi e fugge. Città salva.",
        "La mano invisibile di {A} preme «annulla» sulla macchina finale: Malumore non capisce e si arrende."] },
    "Volare Solo Dormendo": { tag: "",
      attacco: {
        ok: ["{A} russa, decolla in pigiama e con la coperta impiglia tutti i tirapiedi in un solo passaggio.",
          "Sonnecchiando sopra la via, {A} lascia cadere il cuscino sul tasto rosso: macchinario spento."],
        perde: ["Il caffè della zia è talmente forte che {A} non dorme più: senza sonno, niente volo, mai più."],
        ferito: ["{A} si sveglia a mezz'aria e plana di pancia nella vasca dei pesci del ristorante."]
      },
      robot: {
        ok: ["{A} dormendo si gira sul fianco e schiva il braccio di ferro: il robot si schiaffeggia da solo.",
          "Il russare di {A} in volo manda in tilt il sensore: il gigante crede sia un terremoto e si accuccia."],
        perde: ["{A} si addormenta dentro la marmitta del robot: il fumo dà un'insonnia che non passa più."],
        ferito: ["{A} vola sul robot con la testa sull'antenna: al risveglio il collo è a punto di domanda."],
        male: ["{A} scopre un materasso talmente comodo che non si alza più in volo: il pigiama vince sul mantello."]
      },
      finale: ["{A} russa sopra il covo di Malumore per tre notti: lui, senza sonno, si arrende. La città è salva.",
        "{A} in pieno sogno vola via col letto e con Malumore sotto, e lo scarica su un'isola deserta."] },

    // ---------------- 🐕 LA SPALLA ----------------
    "Il Maggiordomo": { tag: "",
      rapina: {
        ok: ["Il maggiordomo serve ai ladri un tè bollentissimo: per reggerlo posano il bottino e {A} lo riprende. ¦ Zucchero?",
          "Il maggiordomo annuncia «la cena è servita»: i tirapiedi corrono a tavola e {A} li chiude in sala."],
        scappa: ["Il maggiordomo nota quanto è ben lucidata la banca e ci resta a servizio, lasciando {A} col vassoio."],
        ferito: ["Il maggiordomo stira il mantello di {A} mentre è addosso: chiappe lucide."],
        male: ["Il maggiordomo porta a {A} le pantofole in piena rapina. Sono così calde che la carriera finisce lì."]
      },
      trappola: {
        ok: ["Con i guanti bianchi il maggiordomo scioglie la rete nodo per nodo e offre a {A} un panino senza crosta.",
          "La gabbia si apre col coltellino da burro: il maggiordomo fa un inchino e {A} esce profumando di lavanda."],
        scappa: ["Il maggiordomo libera {A}, poi consegna le dimissioni su un vassoio d'argento e parte per le Maldive."],
        ferito: ["Il maggiordomo scolla {A} col lucido da argenteria: per un mese il suo naso fa da specchio."],
        male: ["Il maggiordomo arriva con vestaglia e cioccolata calda: fuori dalla gabbia {A} va dritto in pensione."]
      } },
    "Il Robot Tuttofare": { tag: "",
      rapina: {
        ok: ["Il robot passa l'aspirapolvere nel caveau e risucchia i sacchi. {A} raccoglie i ladri rimasti a mani vuote.",
          "Il robot allunga le braccia e stira le tute dei tirapiedi addosso: rigidi come assi, {A} li conta. ¦ Piega perfetta."],
        scappa: ["Il robot lucida i pavimenti della banca, riceve un contratto a tempo pieno e saluta {A} con lo straccio."],
        ferito: ["Il robot avvia il lavaggio a secco sui ladri e prende pure {A}: il costume esce taglia bambola."],
        male: ["Il robot fa tutto da solo in quaranta secondi. {A} guarda, sbadiglia e apre un chiosco di granite."]
      },
      trappola: {
        ok: ["Il robot tira fuori l'apriscatole che ha nel dito e scoperchia la gabbia. Poi offre a {A} un brodino caldo.",
          "La stanza si stringe: il robot si fa cric, tiene le pareti e intanto massaggia le spalle di {A}. ¦ Servizio completo."],
        scappa: ["Il robot libera {A}, poi scarica un aggiornamento e parte per fare il maggiordomo su una nave da crociera."],
        ferito: ["Il robot taglia la rete col frullatore e, già che c'è, spunta a zero il ciuffo di {A}."],
        male: ["Il robot rifà il letto dentro la gabbia, con {A} sotto: si sta così bene che l'eroismo finisce lì."]
      } },
    "Robin": { tag: "",
      rapina: {
        ok: ["Robin grida «Santa gioielleria!» così forte che i ladri si voltano: {A} intanto recupera il sacco.",
          "Robin fa lo sgabello, {A} gli sale sulla schiena e sfila il bottino dalla finestra. ¦ Santa sciatica."],
        scappa: ["Robin si accorge che può fare il capo da solo e parte in cerca di un aiutante, salutando {A}."],
        ferito: ["Robin lancia il batarang, che torna indietro e stampa a {A} un bel bernoccolo in fronte."],
        male: ["Robin chiede quando tocca a lui fare l'eroe: {A} gli cede il mantello e va a fare l'aperitivo."]
      },
      trappola: {
        ok: ["Robin tira fuori dalla cintura un apriscatole, apre la gabbia e abbraccia {A}. ¦ Santa latta!",
          "Robin arriva dondolando dal lampadario, sbaglia mira tre volte e alla quarta porta via {A} di peso."],
        scappa: ["Robin libera {A} e annuncia che da domani lavora per un eroe con la macchina più bella."],
        ferito: ["Per liberare {A} Robin taglia la corda sbagliata: un tuffo nella colla e il mantello è perso."],
        male: ["Robin si incastra nella gabbia accanto a {A}: dopo sei ore di indovinelli, fine della carriera."]
      } },
    "La Scienziata Geniale": { tag: "",
      rapina: {
        ok: ["La scienziata versa due provette in banca: la schiuma sale fino al soffitto e {A} pesca i ladri uno a uno.",
          "Lei calcola alla lavagna dove cadranno i ladri sulla cera. {A} si mette lì col sacco: centro perfetto."],
        scappa: ["La scienziata studia la crema rubata, trova la formula perfetta, saluta {A} e parte per Stoccolma."],
        ferito: ["La scienziata tara il suo raggio antiladro su {A}: capelli dritti e viola fino a domenica."],
        male: ["La scienziata mostra tre grafici: alla riuscita {A} non serve. Fine delle ronde, inizio del punto croce."]
      },
      trappola: {
        ok: ["La scienziata spruzza il suo solvente sulla colla: {A} si stacca di colpo, con la pelle più liscia di prima.",
          "Lei spegne la musica d'attesa con una formula sul tovagliolo: {A} si risveglia e si sente un fiore. ¦ Era un do."],
        scappa: ["La scienziata libera {A}, poi si innamora della gabbia, un capolavoro di ingegneria, e ci va a studiare."],
        ferito: ["L'acido della scienziata scioglie le sbarre e pure le scarpe di {A}, che torna a casa in calzini."],
        male: ["La scienziata offre a {A} un posto da cavia pagata, con buoni pasto. Mai più tetti: c'è la mensa."]
      } },
    "La Pantera Addestrata": { tag: "r",
      rapina: {
        ok: ["La pantera fa le fusa dietro il direttore dei ladri: lui si gira piano e consegna tutto a {A}.",
          "La pantera crede che il sacco del bottino sia un gomitolo e lo trascina dritto ai piedi di {A}."],
        scappa: ["La pantera trova in gioielleria un divano di velluto e non si muove più: {A} torna a casa senza di lei."],
        ferito: ["La pantera salta sui ladri, prima però usa la schiena di {A} come tiragraffi."],
        male: ["La pantera si addormenta sul costume di {A}, che per non svegliarla cambia mestiere."]
      },
      trappola: {
        ok: ["Con un artiglio la pantera apre la rete come una busta, poi lecca {A} finché non torna il sorriso.",
          "La pantera scivola al buio nella stanza delle pareti, le blocca con la schiena e {A} passa sotto."],
        scappa: ["La pantera libera {A} e sente il richiamo della giungla, cioè il giardino di un ristorante."],
        ferito: ["La pantera tira fuori {A} per il colletto, come un cucciolo: torcicollo fino a lunedì."],
        male: ["La pantera porta {A} fino a casa in bocca, davanti a tutta la via. Con quella figura, basta così."]
      } },
    "L'Ex Agente Segreta": { tag: "",
      rapina: {
        ok: ["L'agente si finge guida del museo e porta i ladri nel ripostiglio. {A} chiude a chiave: finita.",
          "Con un cucchiaino e uno specchietto l'agente acceca il palo. {A} entra e riprende i gioielli senza un rumore."],
        scappa: ["In banca l'agente riconosce un vecchio nemico, mette la parrucca bionda e sparisce. Manda una cartolina a {A}."],
        ferito: ["L'agente passa il rossetto narcotizzante e {A} se lo mette per sbaglio: parla impastato fino a sera."],
        male: ["L'agente insegna a sparire nel nulla e {A} impara così bene che agli allarmi non risponde più nessuno."]
      },
      trappola: {
        ok: ["L'agente apre la gabbia con una forcina, senza guardare, e rifà pure la piega al mantello di {A}.",
          "Vestita da donna delle pulizie, l'agente entra col carrello vuoto ed esce con {A} sotto gli stracci. ¦ Pulito."],
        scappa: ["L'agente libera {A}, riceve una chiamata in codice sul citofono e torna in missione. Per sempre."],
        ferito: ["L'agente sfila {A} dalla rete con la mossa segreta numero sette, che prevede un pizzico. Livido enorme."],
        male: ["L'agente consegna a {A} un passaporto finto da fioraio. Poi arrivano i gerani, l'affetto, la bottega."]
      } },
    "L'Inventore in Pensione": { tag: "",
      rapina: {
        ok: ["L'inventore accende il suo scolapasta magnetico: i gioielli volano tutti in testa a {A}.",
          "L'inventore versa il suo sapone per pavimenti «mai più senza»: i ladri pattinano in braccio a {A}."],
        scappa: ["L'inventore vede la cassaforte, si innamora della serratura e molla {A} per studiarla."],
        ferito: ["Il razzo da pantofole dell'inventore parte al contrario: {A} ha i capelli dritti per un mese."],
        male: ["L'inventore regala a {A} una poltrona che fa massaggi e caffè. Il mantello diventa il coprischienale."]
      },
      trappola: {
        ok: ["L'inventore punta il telecomando del suo cancello: la gabbia si alza e parte pure la moka per {A}.",
          "L'inventore gonfia in gabbia il materasso brevettato: le sbarre si piegano e {A} esce riposando."],
        scappa: ["L'inventore tira fuori {A}, brevetta la trappola di Malumore e si ritira in una villa al mare."],
        ferito: ["L'inventore scioglie la colla con un solvente «quasi testato»: {A} resta di un bel verde pisello."],
        male: ["L'inventore libera {A} con la macchina per cambiare vita. Funziona: si va ad allevare lumache."]
      } },
    "L'Hacker di Quindici Anni": { tag: "",
      rapina: {
        ok: ["L'hacker chiude il caveau dal banco di scuola, coi ladri dentro. {A} passa a ritirarli con calma.",
          "Il ragazzino manda ai telefoni dei ladri la chiamata «mamma». Si fermano a rispondere e {A} li impacchetta."],
        scappa: ["L'hacker buca il server della banca, la banca si commuove e assume il ragazzino. {A} resta col caricatore."],
        ferito: ["L'hacker sbaglia tasto e accende gli spruzzatori del museo su {A}: raffreddore da tre pacchi di fazzoletti."],
        male: ["L'hacker posta {A} mentre scappa da un bignè, con la musichetta. Unica via: cambiare città e mestiere."]
      },
      trappola: {
        ok: ["L'hacker entra nella gabbia via Wi-Fi e la apre tra un compito e l'altro. A {A} passa pure la merendina.",
          "La musica d'attesa sfinisce tutti: il ragazzino mette la sigla giusta e {A} salta fuori con grinta."],
        scappa: ["L'hacker libera {A}, poi la mamma lo becca sveglio alle due: in punizione fino alla pensione."],
        ferito: ["L'hacker disattiva la rete elettrica: il colpo di ritorno passa nel costume di {A}. Capelli a riccio."],
        male: ["L'hacker propone a {A} una partitina per festeggiare la fuga. Sono ancora lì: il mantello fa da plaid."]
      } },
    "La Ninja Silenziosa": { tag: "",
      rapina: {
        ok: ["La ninja sostituisce il sacco del bottino con uno di calzini, e passa quello vero a {A}.",
          "La ninja cala dal soffitto e lega tra loro i lacci dei ladri: {A} deve solo soffiare."],
        scappa: ["La ninja lascia a {A} un biglietto di addio, piegato a cigno. Nessuno l'ha sentita uscire."],
        ferito: ["La ninja lancia il fumogeno troppo vicino: {A} tossisce e resta senza voce per tutta la settimana."],
        male: ["La ninja è così silenziosa che {A} passa la rapina a cercarla, poi si iscrive a yoga e ci rimane."]
      },
      trappola: {
        ok: ["Senza un fruscio la ninja sfila la chiave al guardiano che russa: {A} esce in punta di piedi.",
          "La ninja spegne la musica d'attesa tagliando un filo, poi offre a {A} il sushi e apre la porta."],
        scappa: ["La ninja libera {A} e scompare in una nuvola di fumo: è andata in ferie, e non torna."],
        ferito: ["La ninja taglia la rete con le stelle affilate e accorcia anche il mantello di {A}: ora è un bavaglino."],
        male: ["La ninja fa «sss» per tre ore davanti alla gabbia: {A} scopre il silenzio e apre un centro zen."]
      } },
    "La Pilota di Elicotteri": { tag: "r",
      rapina: {
        ok: ["La pilota abbassa l'elicottero sulla via: il vento delle pale rispedisce ladri e sacchi in braccio a {A}.",
          "La pilota cala il verricello, aggancia il furgone dei ladri e lo posa davanti a {A}. ¦ Consegna al piano."],
        scappa: ["La pilota vede dall'alto un matrimonio in cerca di una che lanci i petali. Paga bene: addio rapine, {A}."],
        ferito: ["La pilota atterra troppo vicino e le pale aspirano il mantello di {A}: ne torna un tovagliolo."],
        male: ["La pilota aggancia il costume di {A}, che si sfila e sorvola la città. In mutande si smette subito."]
      },
      trappola: {
        ok: ["La pilota scoperchia il capannone col verricello, pesca {A} e offre un giro panoramico rigenerante.",
          "Lei lancia la scaletta dentro la stanza che si stringe: {A} sale, prende una boccata d'aria e torna in forma."],
        scappa: ["La pilota salva {A}, punta il muso verso le Maldive e dice alla radio che non torna."],
        ferito: ["La pilota tira su {A} per un piede e attraversa un pino: aghi nel costume per tre settimane."],
        male: ["La pilota porta via {A} dalla trappola: a cento metri arrivano le vertigini. Da oggi solo pianterreni."]
      } },
    "Il Cane col Mantello": { tag: "",
      rapina: {
        ok: ["Il cane crede che il sacco dei ladri sia un gioco e lo riporta a {A} scodinzolando.",
          "Il cane ferma i ladri chiedendo coccole a pancia in su: nessuno resiste e {A} chiude la porta."],
        scappa: ["Il cane conquista la pasticciera e diventa mascotte del negozio, lasciando {A} per i bignè."],
        ferito: ["Il cane afferra il mantello di {A} scambiandolo per il suo e lo riduce a uno straccetto."],
        male: ["Il cane ferma la rapina da solo, riceve la medaglia e {A} passa a tenergli il guinzaglio."]
      },
      trappola: {
        ok: ["Il cane scava sotto la gabbia fino a sbucare, e a {A} porta pure il suo osso migliore.",
          "Il cane fiuta {A} a tre isolati, rosicchia la rete e lecca via l'ultima batosta. ¦ Bravo!"],
        scappa: ["Il cane libera {A}, poi insegue un furgone dei gelati fino in un'altra provincia, per sempre."],
        ferito: ["Il cane tira {A} fuori dalla rete per il calzone: il costume resta di là, a metà."],
        male: ["Il cane tira fuori {A} e pretende la passeggiata ogni ora: l'unica ronda rimasta è quella ai giardinetti."]
      } },
    "Il Detective in Impermeabile": { tag: "",
      rapina: {
        ok: ["Il detective annusa una briciola, indica il terzo furgone e {A} ci trova ladri e cannoli.",
          "Il detective apre l'impermeabile, tira fuori la lente, poi un panino, poi il piano dei ladri. {A} li anticipa."],
        scappa: ["Il detective scopre in gioielleria chi ha fregato il gatto della titolare: nuovo caso, e saluta {A}."],
        ferito: ["Il detective incastra il ladro con la lente al sole e brucia un buco tondo nel costume di {A}."],
        male: ["Il detective deduce davanti a tutti che {A} dorme col peluche. Il mantello torna nel baule."]
      },
      trappola: {
        ok: ["Il detective studia un capello, trova la leva nascosta e libera {A}. Poi presta l'impermeabile per scaldarsi.",
          "Il detective capisce che la gabbia ha la porta a spingere. {A} esce, si offende un attimo e sta benissimo."],
        scappa: ["Il detective libera {A}, ma la trappola ha troppi misteri: ci si trasferisce con taccuino e pigiama."],
        ferito: ["Il detective cerca la leva a tentoni e ne tira quattro: la terza versa a {A} un secchio di colla in testa."],
        male: ["Il detective prova che la gabbia di {A} non era chiusa. Tra le risate, fine carriera: meglio la ceramica."]
      } },
    "Il Falco Messaggero": { tag: "",
      rapina: {
        ok: ["Il falco piomba sui ladri, ruba la mappa di fuga e la recapita a {A}.",
          "Il falco porta un biglietto al capo dei ladri: «mamma ti aspetta». Lui corre a casa e {A} ride."],
        scappa: ["Il falco vede la gazza della gioielleria, mette su nido e a {A} non porta più neanche una cartolina."],
        ferito: ["Il falco atterra con il messaggio urgente sulla testa di {A}, con tutti gli artigli."],
        male: ["Il falco recapita a {A} un'offerta: postino di quartiere, ferie pagate. Il mantello diventa una borsa."]
      },
      trappola: {
        ok: ["Il falco sfila col becco il chiavistello da fuori e lascia in mano a {A} un fiore di campo.",
          "Il falco becca il filo della colla, la rete si apre e {A} legge il biglietto: «forza, ci sei»."],
        scappa: ["Il falco apre la gabbia a {A}, poi segue uno stormo in gita e non torna più."],
        ferito: ["Il falco prova a sollevare {A} per i capelli: fuga riuscita, pettinatura persa per un mese."],
        male: ["Il falco porta in gabbia un volantino di crociere: {A} esce, si imbarca e saluta i tetti."]
      } },
    "La Sarta dei Supereroi": { tag: "",
      rapina: {
        ok: ["La sarta imbastisce al volo i pantaloni dei ladri tra loro. Fanno un passo, cadono in trenino e {A} ride.",
          "La sarta cuce a {A} una tasca grande quanto un sacco: ci finisce tutta la refurtiva, anche un ladro piccolo."],
        scappa: ["La sarta vede le tende di velluto del museo, molla {A} e scappa a Milano a fare la stilista."],
        ferito: ["La sarta aggiusta l'orlo a {A} durante l'inseguimento e cuce pure il calzino all'alluce. Zoppica."],
        male: ["La sarta stringe il costume di un'altra taglia: {A} non respira, lo regala e apre una merceria."]
      },
      trappola: {
        ok: ["La sarta taglia la rete con le forbici, filo per filo, e ne ricava per {A} una sciarpa caldissima.",
          "La sarta sfila {A} dal costume incollato e ne tira fuori un altro dalla borsa. ¦ Con le spalline."],
        scappa: ["La sarta libera {A}, poi un eroe con gli addominali chiede un orlo urgente. Si trasferisce da lui."],
        ferito: ["La sarta libera {A} a colpi di forbice e porta via anche il dietro dei pantaloni. Che spiffero."],
        male: ["La sarta rivela che il mantello era una tovaglia. {A} ci apparecchia sopra e apre una trattoria."]
      } },
    "La Campionessa di Judo": { tag: "",
      rapina: {
        ok: ["La campionessa stende un tappeto, fa l'inchino e i ladri si arrendono prima del via: {A} raccoglie.",
          "La campionessa lega i ladri con la sua cintura nera, tutti in un fiocco. {A} mette il nastro."],
        scappa: ["La campionessa riceve una chiamata dalla nazionale e parte in mezzo alla rapina, salutando {A}."],
        ferito: ["La campionessa mostra una mossa usando {A} come esempio: singhiozzo fino a stasera."],
        male: ["La campionessa propone a {A} un corso di judo: dopo la prima cintura gialla, l'eroismo può aspettare."]
      },
      trappola: {
        ok: ["La campionessa solleva le sbarre come un avversario e le stende a terra. {A} esce con un inchino.",
          "La campionessa strappa la rete con una presa e raddrizza la schiena a {A} con un bel massaggio."],
        scappa: ["Liberato il campo, la campionessa lascia a {A} la cintura gialla e va ad allenare in Giappone."],
        ferito: ["La campionessa stacca {A} dalla colla con una proiezione da gara: resta incollato il costume."],
        male: ["La campionessa libera {A}, poi offre un posto da arbitro: fischietto, sedia comoda e niente più tetti."]
      } },
    "Il Medico del Pronto Soccorso": { tag: "",
      rapina: {
        ok: ["Il medico entra in banca e assegna ai ladri il codice bianco: aspettano seduti nove ore. {A} li ritira.",
          "Il medico ausculta la cassaforte con lo stetoscopio, sente un tirapiedi dentro e {A} chiude a doppia mandata."],
        scappa: ["Il medico visita il direttore della banca, che gli offre una clinica in montagna. Parte subito, {A} no."],
        ferito: ["Il medico lancia ghiaccio secco sui ladri e centra {A}: naso blu fino a Pasqua."],
        male: ["Il medico misura la pressione a {A} in piena rapina, legge il numero e prescrive: solo uncinetto."]
      },
      trappola: {
        ok: ["Il medico taglia la rete con le forbici delle bende e dà a {A} una zolletta di zucchero: tutto passato.",
          "Arriva in camice dopo un turno di notte, apre la gabbia e mette un cerotto coi dinosauri a {A}, che rinasce."],
        scappa: ["Il medico libera {A} e poi crolla: ha dormito zero ore. Va in ferie sei anni, telefono spento."],
        ferito: ["Il medico libera {A} e fascia ogni centimetro, per prudenza: fuori esce una mummia che saluta con gli occhi."],
        male: ["Il medico trova a {A} un soffio al coraggio. Cura: divano, brodo e niente tute aderenti, a vita."]
      } },
    "La Meccanica di Fiducia": { tag: "",
      rapina: {
        ok: ["La meccanica smonta il furgone dei ladri in due minuti: restano col volante in mano e arriva {A}.",
          "La meccanica dice «è la cinghia»: i ladri aprono il cofano per guardare e {A} li infila dentro."],
        scappa: ["La meccanica si innamora del furgone dei ladri, lo porta via e saluta {A} col clacson."],
        ferito: ["La meccanica scambia {A} per il cric e appoggia il furgone sulla sua schiena."],
        male: ["La meccanica offre a {A} un posto in officina: grasso, radio e panini. Il mantello diventa uno straccio."]
      },
      trappola: {
        ok: ["Con la chiave del tredici la meccanica smonta la gabbia e fa il tagliando anche alle ginocchia di {A}.",
          "La meccanica unge le pareti, che si fermano cigolando, e porta a {A} un panino con la mortadella."],
        scappa: ["La meccanica libera {A}, presenta il conto e chiude l'officina per girare il mondo in camper."],
        ferito: ["La meccanica scolla {A} col grasso da motore: l'odore di officina resterà per settimane."],
        male: ["La meccanica esamina {A} e sentenzia: «da rottamare». Si cambia vita, al distributore di benzina."]
      } },
    "La Controfigura del Cinema": { tag: "",
      rapina: {
        ok: ["La controfigura sfonda una vetrina finta di zucchero urlando. I ladri si spaventano e {A} li prende.",
          "La controfigura scappa col mantello di {A}: i ladri inseguono lei, e i sacchi restano incustoditi."],
        scappa: ["La controfigura fa una capriola in banca, un regista la nota e se la porta via. {A} saluta col sacco."],
        ferito: ["La controfigura spiega come cadere, ma {A} salta la lezione due: atterraggio di sedere."],
        male: ["La controfigura rifà il salto di {A} molto meglio, tra gli applausi. Il mantello passa a lei."]
      },
      trappola: {
        ok: ["La controfigura entra in gabbia al posto di {A}, poi scappa in due ciak, con inchino.",
          "La controfigura finge uno svenimento da Oscar, il guardiano corre col bicchiere d'acqua e {A} se ne va."],
        scappa: ["La controfigura libera {A}, poi la chiamano per cadere dalle scale in una soap. Contratto a vita."],
        ferito: ["La controfigura sfonda la parete: il polistirolo si attacca ai capelli di {A} per mesi."],
        male: ["La controfigura grida «stop, buona!» e {A} ci crede: era tutto un film, si va a casa per sempre."]
      } },
    "La Domatrice di Leoni": { tag: "r",
      rapina: {
        ok: ["La domatrice schiocca la frusta e dice «seduti!»: i ladri si siedono e {A} toglie loro il sacco.",
          "La domatrice tiene alto il cerchio e i ladri ci saltano dentro dritti nel furgone di {A}."],
        scappa: ["La domatrice vede un gatto rosso più feroce dei suoi leoni, lascia {A} e gli fonda un circo."],
        ferito: ["La domatrice urla «a cuccia!» così forte che anche {A} ci casca: ginocchia sbucciate."],
        male: ["La domatrice offre a {A} di vendere lo zucchero filato al circo. Troppo dolce per dire di no."]
      },
      trappola: {
        ok: ["La domatrice fissa la gabbia negli occhi, la gabbia si apre. Poi dà a {A} un biscotto da premio.",
          "La domatrice blocca le pareti con lo sgabello, poi a {A} fa un grattino: «ottimo leone, fuori»."],
        scappa: ["La domatrice tira fuori {A} e torna al circo, che senza di lei ha un leone sul tetto."],
        ferito: ["La domatrice strappa la rete con la frusta e si porta via anche mezzo costume di {A}."],
        male: ["La domatrice insegna a {A} a saltare nel cerchio. Riesce benissimo: ora è il numero del sabato."]
      } },
    "Il Supercattivo Pentito": { tag: "",
      rapina: {
        ok: ["Il pentito fa la sua vecchia risata malvagia al megafono: i ladri lasciano i sacchi e {A} li raccoglie.",
          "I tirapiedi alle cinque staccano: il pentito sposta l'orologio, vanno a casa e {A} chiude il caveau."],
        scappa: ["Davanti ai lingotti al pentito brillano gli occhi: ci ricasca, saluta {A} con un inchino e sparisce."],
        ferito: ["Il pentito preme un bottone nostalgico sul telecomando: la botola si apre sotto {A}. Sedere a macchie."],
        male: ["Il pentito spiega a {A} quanto è riposante smettere. Ora fanno insieme gruppo di lettura il giovedì."]
      },
      trappola: {
        ok: ["Il pentito riconosce la gabbia: l'ha progettata lui. La apre col compleanno e offre a {A} una tisana.",
          "Il pentito ferma la stanza che si stringe chiedendo scusa alle pareti. {A} esce e si sente benissimo."],
        scappa: ["Il pentito libera {A}, si commuove di se stesso e parte per un ritiro spirituale senza ritorno."],
        ferito: ["Il pentito non ricorda la leva giusta e prova la «solletico»: {A} ha il singhiozzo dal ridere."],
        male: ["Il pentito lascia a {A} il vecchio mantello nero, pesante di rimorsi. Ora fa da tenda al balcone."]
      } },
    "L'Alieno Gentile": { tag: "",
      rapina: {
        ok: ["L'alieno abbraccia i ladri con tutti e sei i bracci per salutarli, e {A} si riprende il bottino.",
          "L'alieno fa fluttuare ladri e gioielli, poi passa i gioielli a {A} e dice «prego»."],
        scappa: ["L'alieno scopre gli interessi, saluta {A} con tre dita e porta la banca sul suo pianeta."],
        ferito: ["L'alieno sbaglia bersaglio col raggio e solleva {A}: botta sul soffitto e torcicollo."],
        male: ["L'alieno offre a {A} un posto da guida turistica su Marte. Vista buona, rapine zero."]
      },
      trappola: {
        ok: ["L'alieno chiede scusa alle sbarre, che si piegano commosse, e rimette {A} in forma con un dito luminoso.",
          "L'alieno passa attraverso il muro e porta a {A} una pizza, poi lo stesso buco diventa l'uscita."],
        scappa: ["L'alieno apre la gabbia a {A} e riparte subito: a casa lo vogliono per pagare le rate dell'astronave."],
        ferito: ["L'alieno scolla {A} con una leccata viola, il suo saluto ufficiale: restano i pois sulla faccia."],
        male: ["L'alieno risucchia {A} nell'astronave. Lassù fanno le lasagne e nessuno ha più voglia di scendere."]
      } },
    "Il Gorilla in Giacca": { tag: "r",
      rapina: {
        ok: ["Il gorilla si mette sulla porta e fa di no con la testa. I ladri fanno dietrofront, dritti da {A}.",
          "Il gorilla si batte il petto: un bottone schizza e buca le gomme del furgone. {A} recupera i sacchi."],
        scappa: ["Il gorilla fa colpo come buttafuori: una discoteca gli offre banane a tempo indeterminato. Ciao, {A}."],
        ferito: ["Il gorilla abbraccia i ladri tutti insieme, e anche {A}. Costole a posto, ma voce da fischietto."],
        male: ["Il gorilla finisce in un minuto, si sistema la cravatta e guarda {A} con pena. Meglio aprire un'edicola."]
      },
      trappola: {
        ok: ["Il gorilla piega le sbarre come grissini, si scusa per la giacca e porta {A} fuori in braccio.",
          "Il gorilla sbuccia una banana, la divide con {A} e solo dopo strappa la rete. Le forze tornano tutte."],
        scappa: ["Il gorilla libera {A} e si guarda allo specchio: la giacca tira. Va a fare il modello di taglie forti."],
        ferito: ["Il gorilla tira forte per staccare {A} dalla colla: viene via tutto, tranne le sopracciglia."],
        male: ["Il gorilla spulcia {A} per un'ora, per calmare i nervi. Che pace: il mantello resta nella rete."]
      } },
    "Batgirl": { tag: "",
      rapina: {
        ok: ["Batgirl tira un cavo tra due pali: i ladri in scooter restano appesi ai sacchi e {A} passa a raccoglierli.",
          "Batgirl passa a {A} il piano: tre frecce e un orario. Alle 17.04 i ladri sbucano esatti nelle braccia aperte."],
        scappa: ["Batgirl segna sul taccuino il quarto errore di {A} durante la rapina, sospira e va a fare squadra da sola."],
        ferito: ["Batgirl presta a {A} il rampino senza istruzioni: si riavvolge coi pantaloni, che ora arrivano alle ascelle."],
        male: ["Batgirl finisce la rapina prima che {A} allacci gli stivali. A quel punto meglio restare in ciabatte."]
      },
      trappola: {
        ok: ["Batgirl taglia la rete col bat-coso, controlla il polso di {A} e offre un biscotto che rimette al mondo.",
          "La stanza si stringe: Batgirl incastra la moto di traverso tra i muri e {A} esce passando sopra il sellino."],
        scappa: ["Batgirl libera {A}, poi riceve il bat-segnale da un'altra città. Lì, dice, gli eroi leggono le istruzioni."],
        ferito: ["Batgirl tira fuori {A} dalla colla con la moto in prima: le sopracciglia restano sul pavimento."],
        male: ["Batgirl consegna a {A} il resoconto: 48 pagine di errori. Alla decima il mantello è già nel cassonetto."]
      } },
    "Groot": { tag: "",
      rapina: {
        ok: ["Groot allunga un ramo davanti alla porta della banca: i ladri fanno l'altalena e {A} li raccoglie.",
          "«Io sono Groot». I ladri si chinano per capire, le radici li bloccano e {A} li impacchetta."],
        scappa: ["Groot si innamora di un bonsai in gioielleria e va a vivere in serra con lui. {A} manda una cartolina."],
        ferito: ["Groot fa scudo coi rami e solleva il mantello di {A} fino in cima: per riprenderlo servono i pompieri."],
        male: ["Groot mette radici nel salotto di {A} e chiede acqua due volte al giorno: niente più ronde, solo annaffiatoio."]
      },
      trappola: {
        ok: ["Groot infila un ramo tra le sbarre, fa leva e offre a {A} una mela fresca dal gomito. ¦ Io sono Groot.",
          "Groot avvolge con le radici i muri che si stringono: fermi. {A} passa e fa un sonnellino sul muschio."],
        scappa: ["Groot libera {A}, poi porta la rete di canapa al vivaio per ripiantarla. Ci resta anche lui."],
        ferito: ["Groot solleva {A} dalla colla coi rami: nei capelli restano foglie e una pigna per due settimane."],
        male: ["Groot libera {A} e porge un vaso vuoto. Si capisce al volo: da domani si coltiva basilico."]
      } },
    "L'Elefante Fuggito dallo Zoo": { tag: "r",
      rapina: {
        ok: ["L'elefante infila la proboscide nel furgone dei ladri, risucchia i sacchi e li soffia ai piedi di {A}.",
          "L'elefante si siede sul cofano del furgone e sbuccia noccioline. {A} prende i ladri mentre spingono invano."],
        scappa: ["L'elefante sente il carretto delle noccioline che parte per il mare e lo segue. {A} resta con le bucce."],
        ferito: ["L'elefante spruzza i ladri e lava pure {A}: il costume si ritira fino a diventare un bavaglino."],
        male: ["L'elefante ricorda a tutta la piazza ogni figuraccia di {A}, a barriti, una per una. Fine delle ronde."]
      },
      trappola: {
        ok: ["L'elefante, che dalla porta non passa, infila la proboscide dalla finestra e sfila {A} dalla gabbia.",
          "L'elefante aspira la colla con la proboscide, poi fa a {A} una doccia tiepida: meglio delle terme."],
        scappa: ["L'elefante libera {A}, poi riconosce la voce del suo vecchio guardiano e torna allo zoo, commosso."],
        ferito: ["L'elefante tira la rete con la proboscide e rotola {A} come un tappeto: gira la testa fino a domani."],
        male: ["L'elefante libera {A} e presenta il conto: tre quintali di noccioline. Si paga tostandole al mercato."]
      } },
    "Il Genio della Lampada": { tag: "",
      rapina: {
        ok: ["{A} desidera «sacchi incollati alle mani dei ladri»: il genio esegue, e i ladri girano così fino in questura.",
          "Il genio trasforma la refurtiva in cemento: i ladri non la sollevano più e {A} chiama il carro attrezzi."],
        scappa: ["Il genio scopre che la banca paga gli straordinari e il suo contratto no. Cambia lampada: ciao, {A}."],
        ferito: ["{A} chiede al genio di diventare «velocissimo»: corre tre ore, senza riuscire a fermarsi."],
        male: ["{A} spreca l'ultimo desiderio chiedendo riposo: il genio esegue, mette il pigiama e si porta via il mantello."]
      },
      trappola: {
        ok: ["Il genio apre la gabbia un minuto prima di chiudere l'ufficio e soffia su {A} un po' di vigore.",
          "{A} strofina la lampada per sbaglio nella rete: il genio esce, la taglia e offre un massaggio di tre minuti."],
        scappa: ["Il genio libera {A}, poi un passante strofina la lampada e gli regala la libertà. Se ne va in ciabatte."],
        ferito: ["{A} chiede «fammi uscire»: il genio lo fa dal soffitto, e metà costume resta impigliata lassù."],
        male: ["Il genio presenta la fattura dei desideri: 800 ore a lucidare lampade. {A} firma e saluta i tetti."]
      } },
    "Il Ladro Gentiluomo": { tag: "",
      rapina: {
        ok: ["Il gentiluomo dice ai ladri che tengono male il piede di porco. Mentre prendono appunti, {A} chiude il caveau.",
          "Il gentiluomo scambia i gioielli con caramelle: i ladri scappano con quelle e {A} restituisce quelli veri."],
        scappa: ["Il gentiluomo vede lo smeraldo, piange di commozione, chiede scusa a {A} e sparisce con lo smeraldo."],
        ferito: ["Il gentiluomo sfila l'orologio al capo dei ladri e, per abitudine, anche la cintura di {A}. Braghe giù."],
        male: ["Il gentiluomo spiega a {A} quanto guadagna un onesto antiquario. Si apre bottega insieme, niente più tute."]
      },
      trappola: {
        ok: ["Il gentiluomo apre la gabbia con la forcina, chiede scusa al lucchetto e offre a {A} il tè nel thermos.",
          "Il gentiluomo ruba il telecomando dalla tasca del guardiano: la musica d'attesa si spegne e {A} rinasce."],
        scappa: ["Il gentiluomo libera {A}, poi si innamora della serratura, se la porta a casa e non esce più."],
        ferito: ["Il gentiluomo forza la gabbia elettrica e sbaglia filo: {A} esce coi capelli a spazzolone."],
        male: ["Il gentiluomo apre la gabbia e per abitudine si porta via anche il costume di {A}. Si smette in mutande."]
      } },
    "Il Mago delle Fughe": { tag: "",
      rapina: {
        ok: ["Il mago chiude i ladri nel loro stesso furgone con tre catene, ingoia la chiave e {A} fa l'inchino.",
          "Il mago apre il caveau da dentro, chiede un rullo di tamburi e {A} esce coi sacchi recuperati."],
        scappa: ["Il mago si lega in mezzo alla rapina per fare scena, sparisce in una nuvola e riappare a Las Vegas. Ciao, {A}."],
        ferito: ["Il mago prova su {A} il trucco della sega: nessun dolore, ma le gambe vanno al bar per conto loro."],
        male: ["Il mago fa sparire il mantello di {A} e non sa farlo tornare. Senza costume, si va a vendere coriandoli."]
      },
      trappola: {
        ok: ["Il mago entra nella gabbia per insegnare a {A} come si esce: tre mosse, un inchino e si è fuori, in forma.",
          "Sipario! Il mago apre i lucchetti con un capello, {A} esce tra gli applausi e si sente una stella."],
        scappa: ["Il mago libera {A}, ma la gabbia è così bella che la compra per il prossimo spettacolo e parte in tournée."],
        ferito: ["Il mago apre le manette di {A} tirando dal verso sbagliato: braccia intrecciate fino a sabato."],
        male: ["Il mago libera {A} solo dopo il secondo atto: gli applausi piacciono così tanto che si resta sul palco."]
      } },
    "La Squadra di Rugby": { tag: "r",
      rapina: {
        ok: ["I quindici fanno mischia sulla porta della pasticceria: i ladri rimbalzano dentro, dritti verso {A}.",
          "La squadra placca il sacco, non i ladri, e se lo passa indietro fino a {A}, che segna la meta in questura."],
        scappa: ["La squadra trova in banca il marmo ideale per la touche, fonda un torneo e parte in tournée. Ciao, {A}."],
        ferito: ["La squadra lancia {A} in aria tre volte, e alla terza sono già tutti al bar: atterraggio nella siepe."],
        male: ["La squadra convince {A} a fare il tallonatore: stesso fango di prima, ma con terzo tempo e panini."]
      },
      trappola: {
        ok: ["Quindici spalle spingono le sbarre: la gabbia si apre come una scatola e {A} riceve un abbraccio ricarica.",
          "La squadra ferma i muri che si stringono facendo mischia al contrario e {A} esce cantando l'inno con loro."],
        scappa: ["La squadra libera {A}, scopre che la rete è ottima da porta e parte per fondare un club di calcetto."],
        ferito: ["La squadra abbraccia {A} fuori dalla gabbia, tutti e quindici: voce da citofono rotto per una settimana."],
        male: ["La squadra sfonda la gabbia e usa il mantello di {A} come bandiera. Si va in curva a tifare, fine eroismo."]
      } },
    "Il Lottatore di Sumo": { tag: "",
      rapina: {
        ok: ["Il lottatore si inchina ai ladri, che si inchinano. Quando si rialzano, {A} ha già preso i sacchi.",
          "Il lottatore occupa educato la porta della banca: i ladri fanno la fila per uscire e {A} li segna."],
        scappa: ["Il lottatore riceve dal Giappone un invito al torneo di primavera, si inchina a {A} e parte."],
        ferito: ["Il lottatore esegue il saluto rituale accanto a {A}: il pavimento trema e il singhiozzo dura fino a lunedì."],
        male: ["Il lottatore insegna a {A} l'arte della calma: chi non corre non si stanca. Addio ronde, benvenuti tatami."]
      },
      trappola: {
        ok: ["Il lottatore si inchina alla parete che si stringe e la spinge indietro con due mani. {A} esce e respira.",
          "Il lottatore apre la gabbia come una tenda, con un «permesso», e offre a {A} una ciotola di riso caldo."],
        scappa: ["Il lottatore libera {A}, poi scopre che la stanza è perfetta per allenarsi e ci apre la sua scuola."],
        ferito: ["Il lottatore strappa la rete con un colpo d'anca e {A} decolla: rientra col naso pieno di terra."],
        male: ["Il lottatore libera {A} e offre un posto da arbitro al dojo. Il mantello diventa la cintura."]
      } },
    "Il Vichingo Scongelato": { tag: "r",
      rapina: {
        ok: ["Il vichingo scambia il furgone dei ladri per un drago e ci pianta l'ascia: ruota a terra, {A} fa il resto.",
          "Il vichingo urla il grido di guerra in banca: i ladri consegnano i sacchi a {A} pur di farlo smettere."],
        scappa: ["Il vichingo assaggia le patatine al bar vicino e salpa a cercare l'isola dove crescono. Ciao, {A}."],
        ferito: ["Il vichingo brinda alla vittoria rovesciando il corno di aranciata in testa a {A}: capelli appiccicosi."],
        male: ["Il vichingo invita {A} a remare sulla nave in salotto. Viene così bene che ai ladri ci penserà un altro."]
      },
      trappola: {
        ok: ["Il vichingo scambia la gabbia per la cella di ghiaccio, la spacca urlando e scalda {A} con la sua pelliccia.",
          "Il vichingo crede la musica d'attesa un incantesimo, zittisce l'altoparlante con l'ascia e {A} rinasce."],
        scappa: ["Il vichingo libera {A}, poi vede passare il tram, grida «drago!» e lo insegue fino al capolinea, per sempre."],
        ferito: ["Il vichingo taglia la rete con l'ascia e pure il mantello di {A}, che ora è lungo come un tovagliolo."],
        male: ["Il vichingo libera {A} e propone di vivere da pescatori di merluzzo. Affare fatto: il mantello è la vela."]
      } },
    "Il Cavallo Bianco": { tag: "r",
      rapina: {
        ok: ["Il cavallo galoppa in banca, afferra coi denti il sacco e lo porta a {A}, in cambio di una carota.",
          "Il cavallo arriva al galoppo, sgroppa e la cassaforte rubata vola dritta nel caveau. {A} chiude."],
        scappa: ["Il cavallo trova una carrozza di sposi senza cavallo, si fa pettinare la criniera e parte. Addio, {A}."],
        ferito: ["Il cavallo scuote la criniera dopo la vittoria e {A}, in sella, fa il giro del parco a testa in giù."],
        male: ["Il cavallo si parcheggia sulle strisce blu: per pagare le multe {A} apre un maneggio e chiude coi ladri."]
      },
      trappola: {
        ok: ["Il cavallo arriva al galoppo, tira via le sbarre coi denti e porta {A} fuori in groppa: che aria buona.",
          "Il cavallo spegne la musica d'attesa con uno zoccolo, soffia sul viso di {A} e torna il buonumore."],
        scappa: ["Il cavallo libera {A}, vede il tramonto e ci corre dentro, a criniera sciolta. Non torna indietro."],
        ferito: ["Il cavallo tira la rete coi denti e prende anche i capelli di {A}: ora c'è un bel taglio a spazzola."],
        male: ["Il cavallo libera {A}, si ferma al primo pascolo e non riparte. Si resta lì a fare il fieno."]
      } },
    "Il Sosia Perfetto": { tag: "",
      rapina: {
        ok: ["Il sosia sta a una porta e {A} all'altra: i ladri credono di vedere doppio e corrono dal medico senza sacchi.",
          "Il sosia fa da esca correndo col mantello, i ladri lo inseguono e {A} si riprende la refurtiva con calma."],
        scappa: ["Il sosia riceve dalla banca un premio a nome di {A}, lo intasca e va a fare l'eroe in un'altra città."],
        ferito: ["I ladri tirano un chewing gum al sosia, che lo schiva benissimo. Finisce tra i capelli di {A}."],
        male: ["Il sosia sventa la rapina meglio, la città lo preferisce. {A} gli passa il costume e va al mare."]
      },
      trappola: {
        ok: ["Il sosia entra in gabbia al posto di {A}, fa il verso al guardiano finché quello apre per zittirlo.",
          "Il sosia ripete ogni mossa del carceriere come uno specchio. Quello si confonde, si chiude dentro, {A} esce."],
        scappa: ["Il sosia libera {A}, poi si fidanza con chi aveva la chiave e cambia faccia per la luna di miele."],
        ferito: ["Il sosia tira fuori {A} per le orecchie: tanto, dice, sono uguali alle sue. Adesso sono a sventola."],
        male: ["Dalla gabbia il sosia firma autografi: la città sceglie lui, e {A} si ritira sul divano."]
      } },
    "La Trapezista del Circo": { tag: "",
      rapina: {
        ok: ["{A} grida «op-là» e la trapezista scende dal lampadario, agguanta i sacchi e li riporta nel caveau.",
          "La trapezista acchiappa il capo dei ladri per le bretelle, lo dondola e lo lancia in braccio a {A}."],
        scappa: ["La trapezista aspetta l'«op-là», {A} dimentica di dirlo: offesa, va al circo di Parigi."],
        ferito: ["La trapezista afferra {A} al volo, ma per il costume: in mano le restano i pantaloni. Si torna in mutande."],
        male: ["La trapezista invita {A} a fare il suo portatore al circo. Il pubblico applaude tanto che si accetta."]
      },
      trappola: {
        ok: ["La trapezista cala dal soffitto, apre la gabbia con la punta del piede e solleva {A} come un piumino.",
          "Con un triplo salto la trapezista prende la leva a mezz'aria: la gabbia si apre e {A} batte le mani, in forma."],
        scappa: ["La trapezista libera {A}, poi trova nel soffitto della trappola le travi perfette e ci monta il trapezio."],
        ferito: ["La trapezista prende {A} per le caviglie e dondola a lungo: per tre giorni il mondo gira a sinistra."],
        male: ["La trapezista porta {A} in salvo a dieci metri d'altezza. Vertigini: basta eroismo e basta balconi."]
      } },
    "Harley Quinn": { tag: "r",
      rapina: {
        ok: ["Harley dipinge una porta finta sul muro del museo: i ladri ci corrono contro e {A} raccoglie i sacchi.",
          "Harley fa il giro della banca sui pattini tirando coriandoli: i ladri non vedono più niente e {A} li ferma. ¦ Lei chiede il bis."],
        scappa: ["Harley trova in gioielleria il collare perfetto per la sua iena e pianta {A} per correre a provarglielo."],
        ferito: ["Harley festeggia l'arresto con una bomboletta di tinta: {A} torna a casa con metà testa rosa e metà blu."],
        male: ["Harley regala a {A} un paio di pattini. La prima discesa dura fino al mare, e lì si sta benissimo."]
      },
      trappola: {
        ok: ["Harley spacca il lucchetto della gabbia col martellone, poi offre a {A} zucchero filato: energie a mille.",
          "Harley entra nella stanza della musica d'attesa cantando più forte e balla con {A} fino all'uscita."],
        scappa: ["Harley libera {A}, poi scambia i muri che si stringono per una giostra e ci risale a ripetizione."],
        ferito: ["Harley stacca {A} dalla colla con la rincorsa sui pattini: il costume resta lì, intero, in piedi da solo."],
        male: ["Harley apre la trappola e propone un piano: scherzi a tempo pieno. {A} scambia il mantello per un naso rosso."]
      } },
    "Supergirl": { tag: "r",
      rapina: {
        ok: ["Supergirl solleva il furgone dei ladri e lo scuote come un salvadanaio: {A} raccoglie quello che cade. ¦ Esce pure qualche spicciolo.",
          "Supergirl fissa la porta del furgone con la vista laser, la salda coi ladri dentro e {A} li consegna."],
        scappa: ["Supergirl si accorge che ha il compito di matematica domani, saluta {A} e vola a casa. Per tutto l'anno."],
        ferito: ["Supergirl apre la porta della banca e la maniglia resta in mano a {A}, insieme a tutto il telaio."],
        male: ["Supergirl ferma la rapina prima ancora che {A} scenda dal tram. Allora tanto vale scendere al mare."]
      },
      trappola: {
        ok: ["Supergirl piega le sbarre come grissini, avvolge {A} nel mantello rosso e offre un panino al volo.",
          "I muri si stringono: Supergirl li spinge indietro con due dita e {A} esce, riposo e cioccolata compresi. ¦ Con l'altra mano finisce i compiti."],
        scappa: ["Da un altro pianeta arriva un grido d'aiuto: Supergirl parte a razzo a metà dei saluti, senza {A}."],
        ferito: ["Supergirl sfila {A} dalla trappola e decolla a razzo: moscerini tra i denti e ciuffo a spazzola."],
        male: ["Supergirl libera {A} e racconta com'è fare l'eroe a scuola: compiti di notte. Meglio smettere subito."]
      } },
    "La Motociclista Acrobata": { tag: "r",
      rapina: {
        ok: ["La motociclista salta dalla rampa sopra il furgone e {A}, dal sellino, aggancia il sacco al volo. ¦ Mai toccato terra.",
          "La motociclista impenna intorno ai ladri finché gira loro la testa: {A} li fa sedere sul marciapiede."],
        scappa: ["La motociclista salta il fiume a caccia dei ladri, atterra in un circo e {A} riceve solo una cartolina."],
        ferito: ["La motociclista frena di colpo davanti alla banca: {A} prosegue da solista dentro il cesto dei cannoli."],
        male: ["La motociclista fa un giro della morte con {A} dietro. Alla discesa, la decisione: solo tandem, e piano."]
      },
      trappola: {
        ok: ["La motociclista passa a tutto gas, aggancia la rete con un cavo e {A} si ritrova in sella, di ottimo umore.",
          "Rampa, salto, ruota posteriore sul bottone rosso: i muri tornano indietro e {A} riprende fiato e sorriso."],
        scappa: ["La motociclista tira fuori {A}, poi vede un cerchio di fuoco alla fiera e parte in tournée con i giostrai."],
        ferito: ["La motociclista sfonda la gabbia e riporta {A} a casa in impennata: il mantello è ridotto a frange."],
        male: ["«Capo Nord?» Il sidecar è pronto e {A} non dice di no. Il mantello resta appeso a un distributore. ¦ Il pieno lo paga il buonumore."]
      } },
    "Il Lupo Mannaro": { tag: "",
      rapina: {
        ok: ["Il lupo ulula in gioielleria: i ladri credono sia luna piena, mollano il sacco e {A} lo raccoglie.",
          "Il lupo, gentilissimo, chiede ai ladri il bottino «per favore», con tutti i denti. Lo consegnano a {A}. ¦ Quaranta denti di educazione."],
        scappa: ["Il lupo riporta ai ladri il bastone che hanno lanciato, ci prende gusto e li segue al parco. Ciao, {A}."],
        ferito: ["Il lupo scrolla il pelo accanto a {A} dopo l'arresto: costume di lana fino alle sopracciglia."],
        male: ["Il lupo chiede a {A} di uscire la sera a ululare. Si scopre una gran voce, e i ladri restano senza nemico."]
      },
      trappola: {
        ok: ["Il lupo rosicchia la rete filo per filo, scusandosi a ogni morso, e scalda {A} con la coda.",
          "Il lupo ulula sotto la finestra: il carceriere apre per farlo smettere e {A} riceve una leccata ricarica."],
        scappa: ["Spunta la luna piena proprio all'uscita: il lupo si scusa con {A}, corre nel bosco e non torna."],
        ferito: ["Il lupo scava un tunnel sotto la gabbia e {A} esce passandoci: terra in ogni tasca e nelle orecchie."],
        male: ["Il lupo chiede di uscire tre volte al giorno, con la pallina. Con quegli orari {A} non ha più tempo."]
      } },
    "L'Orso Polare": { tag: "",
      rapina: {
        ok: ["L'orso scivola di pancia nella pasticceria, abbatte i ladri come birilli e {A} recupera la cassa. ¦ Strike in pieno.",
          "L'orso ha caldo e abbraccia i ladri per rinfrescarsi il muso: fermi come ghiaccioli, li prende {A}."],
        scappa: ["L'orso entra nel caveau, sente l'aria condizionata e si chiude dentro. Da lì non lo smuove nemmeno {A}."],
        ferito: ["L'orso abbraccia {A} per l'arresto, con trentacinque gradi: il costume si incolla al pelo e resta lì."],
        male: ["L'orso porta {A} a pescare in un buco nel ghiaccio. Abbocca il terzo giorno, e ormai di rapine chi si ricorda."]
      },
      trappola: {
        ok: ["L'orso piega le sbarre per arrivare al ghiacciolo di {A}, e si ringraziano a vicenda dividendolo.",
          "L'orso si sdraia tra i muri che si stringono, li ferma con la pancia e {A} fa un pisolino rigenerante."],
        scappa: ["Fuori dalla rete l'orso fiuta il camion dei surgelati, ci sale e parte per la Norvegia. {A} agita la mano."],
        ferito: ["L'orso lecca via la colla con grande cura: {A} esce con i capelli tirati tutti da un lato come un'onda. ¦ Piega che dura."],
        male: ["L'orso libera {A} e si addormenta sul mantello. Svegliarlo non si può: tanto vale fare un sonnellino accanto."]
      } },
    "La Strega del Quarto Piano": { tag: "",
      rapina: {
        ok: ["La strega rovescia dal balcone la pozione della pennichella: i ladri russano e {A} recupera la cassa.",
          "La strega trasforma il furgone dei ladri in una zucca gigante: restano a piedi e {A} li raggiunge. ¦ Fino a mezzanotte non si riparte."],
        scappa: ["La strega trova in pasticceria l'ingrediente che cercava da trecento anni e vola in Transilvania senza {A}."],
        ferito: ["La strega lancia una pozione scaduta sui ladri, gocciola su {A}: baffi verdi di una spanna."],
        male: ["La strega offre a {A} un posto da apprendista. Si mescola il pentolone e il mantello fa da presina."]
      },
      trappola: {
        ok: ["La strega manda il rospo a ingoiare la chiave e a portarla a {A}, poi offre tisana alle erbe miracolose.",
          "La strega passa con la scopa tra le sbarre, carica {A} e al volo lancia un incantesimo di buon riposo."],
        scappa: ["Quella gabbia è perfetta per i rospi: la strega ci apre un allevamento e {A} non viene più invitato."],
        ferito: ["La strega scioglie la colla con la zuppa di cipolle: {A} esce, ma nessun autobus si ferma a tre metri. ¦ Efficace, però."],
        male: ["La strega libera {A} e fa una profezia: «stasera divano». La profezia va rispettata per cinquant'anni."]
      } },
    "Il Fantasma del Castello": { tag: "",
      rapina: {
        ok: ["Il fantasma fa «uuuh» dentro il caveau: i ladri escono a mani vuote e finiscono in braccio a {A}. ¦ Da vivo faceva il centralinista.",
          "Il fantasma si infila sotto il cappotto di un ladro e fa il solletico: i gioielli cadono, {A} li riprende."],
        scappa: ["Il fantasma vede il museo pieno di armature cigolanti e trasloca in un quadro. A {A} fa l'occhiolino."],
        ferito: ["Il fantasma attraversa {A} per fare prima: brividi e starnuti a raffica, col costume che vola a ogni colpo."],
        male: ["Il fantasma lava il suo lenzuolo col mantello di {A}. Ne esce una tenda, ed è bellissima: si resta a casa."]
      },
      trappola: {
        ok: ["Il fantasma passa il muro, scova la chiave nella tasca del guardiano e {A} esce con una tisana del castello.",
          "A mezzanotte il fantasma trascina le catene: il carceriere scappa, la gabbia è aperta, {A} ringrazia."],
        scappa: ["Alle sei in punto il fantasma finisce il turno a metà fuga: {A} esce, lui va in pensione nel solaio."],
        ferito: ["Il fantasma prova a tirare {A} attraverso il muro come fa di solito: passa solo il mantello, che resta di là."],
        male: ["A fuga finita il fantasma confessa che al castello di notte trema: {A} va a tenergli la mano."]
      } },
    "La Sirena": { tag: "",
      rapina: {
        ok: ["La sirena arriva nella vasca con le ruote e canta: i ladri restano incantati, {A} li ammanetta. ¦ Si sentiva il cigolio da lontano.",
          "La sirena spruzza con la coda i ladri in fuga, li manda lunghi distesi sul marciapiede e {A} li ferma."],
        scappa: ["La sirena scopre che la fontana della piazza è grande come un appartamento e ci trasloca. {A} annaffia."],
        ferito: ["La sirena canta troppo forte e {A} resta a fissarla come i ladri: tutta la sera a bocca aperta."],
        male: ["La sirena invita {A} a nuotare nel canale. Acqua calma, cozze fresche: di rapine non si parla più."]
      },
      trappola: {
        ok: ["La sirena canta nell'interfono: il carceriere sognante apre la gabbia e {A} rinasce col canto.",
          "La sirena allaga la stanza, nuota con {A} fino allo scarico e dà una conchiglia di ricordo. Che gita."],
        scappa: ["Un marinaio offre alla sirena una vasca con vista sul porto: lei accetta e saluta {A} con la coda."],
        ferito: ["La sirena trascina {A} fuori dalla colla a colpi di coda: costume fradicio con alghe dentro il collo."],
        male: ["La sirena chiede una spinta fino al mare per la vasca. Arrivati, {A} apre un chiosco di granite."]
      } },
    "Il Cavaliere Medievale": { tag: "r",
      rapina: {
        ok: ["Il cavaliere cala la visiera e si pianta nella porta girevole: i ladri girano in tondo, {A} li prende.",
          "Il cavaliere sfida i ladri a singolar tenzone leggendo il regolamento: al capitolo 9 {A} ha già il bottino. ¦ Il capitolo 10 non serve."],
        scappa: ["Il cavaliere giura fedeltà eterna a una regina di marmo del museo e da lì {A} non riesce a schiodarlo."],
        ferito: ["Il cavaliere si inchina a {A} dopo la vittoria e la visiera si aggancia al costume: strappo dal collo in giù."],
        male: ["Il cavaliere prende {A} al suo servizio, con tutta la cerimonia. Tra armature da lucidare, addio ladri."]
      },
      trappola: {
        ok: ["Il cavaliere fa leva con la lancia, la gabbia salta e offre a {A} una pagnotta delle crociate. Ottima.",
          "Il cavaliere punta lo scudo tra i muri che si stringono: si bloccano, e {A} esce fra squilli di tromba."],
        scappa: ["Appena fuori, il cavaliere scambia un autobus per un drago e lo insegue oltre confine. {A} resta lì."],
        ferito: ["Il cavaliere taglia la rete col suo spadone da apriscatole: il mantello di {A} finisce a forma di coriandoli."],
        male: ["Il cavaliere salva {A} ed esige, per le leggi antiche, un anno di servizio. Si comincia dal cavallo."]
      } },
    "La Pilota di Rally": { tag: "r",
      rapina: {
        ok: ["La pilota legge le note: «curva a destra, ladri». Derapata, portiera aperta, {A} li carica a bordo. ¦ Il freno non è previsto.",
          "La pilota gira in derapata attorno alla banca, fa una nuvola di polvere e nel buio {A} acciuffa i ladri."],
        scappa: ["La pilota sbaglia una curva, finisce in Finlandia tra le renne e resta là a correre. {A} aspetta il bus."],
        ferito: ["La pilota fa sei tornanti per arrivare in banca: {A} scende color verde oliva e la città gira ancora."],
        male: ["La pilota offre a {A} il sedile accanto e la mappa. Gridare «sinistra!» è troppo bello per tornare sui tetti."]
      },
      trappola: {
        ok: ["La pilota sfonda la porta col paraurti, aggancia la gabbia e a {A} serve una borraccia di caffè.",
          "La pilota derapa dentro la rete, la strappa sul gancio e {A} sale a bordo: sedile avvolgente, meraviglia."],
        scappa: ["La pilota nota una strada sterrata mai percorsa e sparisce in un polverone. {A} tossisce."],
        ferito: ["La pilota porta via {A} dalla gabbia sul tettuccio: il vento stira la faccia in un sorriso fisso."],
        male: ["La pilota libera {A} e accelera verso casa. Dopo il viaggio si giura di non uscire più dal pianerottolo."]
      } },
    "La Scalatrice": { tag: "",
      rapina: {
        ok: ["La scalatrice cala {A} dal lucernario del museo proprio sopra i ladri, che si arrendono alla sorpresa.",
          "La scalatrice tende una corda davanti all'uscita della banca: i ladri inciampano e {A} li impacchetta."],
        scappa: ["La scalatrice sale sul campanile per spiare i ladri, vede le Alpi all'orizzonte e {A} resta lì col binocolo."],
        ferito: ["La scalatrice cala {A} sul furgone e fa la pausa panorama a metà: tre ore a testa in giù, faccia color rapa."],
        male: ["La scalatrice porta {A} in parete, e da lassù i ladri sembrano formiche. Si apre il thermos e non si scende."]
      },
      trappola: {
        ok: ["La scalatrice scende dal soffitto, aggancia {A} col moschettone e fuori dalla fossa c'è già il cioccolato.",
          "La scalatrice sale sulla gabbia, svita il tetto e tira su {A} con la corda: aria buona e subito in forma."],
        scappa: ["Il muro della trappola ha appigli mai provati: la scalatrice ci si allena ancora, {A} ha smesso di aspettare."],
        ferito: ["La scalatrice tira su {A} per la cintura: il costume sale fino alle orecchie e non c'è verso di abbassarlo."],
        male: ["La scalatrice salva {A} e chiede di reggerle la corda un attimo. Passano mesi, con merenda puntuale. ¦ La corda è ancora tesa."]
      } },
    "Il Canguro": { tag: "",
      rapina: {
        ok: ["Il canguro infila i sacchi nella tasca, salta oltre i ladri e li consegna a {A} come un postino. ¦ Consegna senza citofonare.",
          "Il canguro fa la molla sul tetto del furgone finché i ladri escono storditi dal rimbalzo: {A} li prende."],
        scappa: ["Il canguro infila nella tasca un biglietto trovato in banca: Sydney, sola andata. {A} fa ciao."],
        ferito: ["Il canguro infila {A} nella tasca per fare prima: esce con calzini, biglietti del tram e odore di zoo."],
        male: ["Il canguro offre a {A} la tasca per le vacanze. Dentro è caldo, comodo, e non si esce più."]
      },
      trappola: {
        ok: ["Il canguro scalcia la porta della cella, prende {A} nella tasca e dentro c'è pure una barretta.",
          "Il canguro salta la trappola di colla, pesca {A} per la tasca e atterra: si rimbalza fino a casa felici."],
        scappa: ["Nella trappola c'è un tappeto elastico: il canguro ci salta sopra fino in Australia, e {A} fa ciao."],
        ferito: ["Il canguro porta via {A} nella tasca e salta trentadue volte: la merenda non vuole più stare giù."],
        male: ["Il canguro sfida {A} a una gara di salti. Si perde sempre, ma è così divertente che si molla tutto."]
      } },
    "L'Auto che Si Guida da Sola": { tag: "",
      rapina: {
        ok: ["L'auto segue i ladri suggerendo gentilmente «accostate», poi chiude loro la strada: {A} scende e li ferma.",
          "L'auto apre le portiere ad ala davanti ai ladri in fuga: ci entrano, sicura inserita, e {A} ringrazia. ¦ «Destinazione: questura»."],
        scappa: ["L'auto pianta {A} a metà inseguimento: ha il tagliando scaduto e torna da sola in fabbrica, in Germania."],
        ferito: ["L'auto pretende la cintura da {A}, la tira troppo e lascia sul costume una riga stampata a vita."],
        male: ["L'auto porta {A} a una gelateria in Liguria invece che in banca, due volte. Alla terza non si protesta più."]
      },
      trappola: {
        ok: ["L'auto sfonda la rete col paraurti e accoglie {A} col sedile riscaldato e una voce che dice «bentornati».",
          "L'auto aggancia la gabbia al gancio da traino, parte piano, la sbarra salta e {A} si gode il passaggio a casa."],
        scappa: ["Al primo semaforo l'auto riconosce un furgone dei gelati, scarica {A} e i due filano verso il tramonto."],
        ferito: ["L'auto soccorre {A} lanciando l'airbag: la faccia fa «pof» e restano due guance gonfie come meringhe."],
        male: ["L'auto salva {A} e blocca le portiere: «per sicurezza, niente eroismi». Con una macchina non si discute."]
      } },
    "Il Mini Drone Fedele": { tag: "",
      rapina: {
        ok: ["Il mini drone punta la luce negli occhi ai ladri, che inciampano nel buio e finiscono da {A}. ¦ Venti centimetri di coraggio.",
          "Il mini drone aggancia con la pinza le chiavi del furgone, le porta a {A} e resta a mezz'aria, fiero."],
        scappa: ["Il mini drone vede {A} dare briciole a un piccione, si offende e se ne va a vivere con un postino."],
        ferito: ["Il mini drone insegue i ladri e, per la foga, aggancia con la pinza il ciuffo di {A} e non lo molla."],
        male: ["Il mini drone si scarica in mezzo alla rapina e, per farsi perdonare, chiede coccole: {A} passa il turno lì."]
      },
      trappola: {
        ok: ["Il mini drone passa dalla serratura, abbassa la maniglia con la pinza e a {A} porta un cioccolatino.",
          "Il mini drone accende la sua lucina al buio, scova il bottone e {A} esce: festeggiano in due."],
        scappa: ["Un drone da consegne fa gli occhi dolci: il mini drone molla {A} a metà fuga e partono in coppia."],
        ferito: ["Il mini drone taglia la rete col suo elichino, e taglia anche la frangia di {A}: quella nuova è a zig zag."],
        male: ["Il mini drone riporta {A} a casa e si piazza sulla porta: di uscire per eroismi non se ne parla."]
      } },
    "Il Principe Azzurro": { tag: "",
      rapina: {
        ok: ["Il principe bacia la mano ai ladri, che arrossiscono e mollano i sacchi per ricambiare: {A} li prende.",
          "Il principe scuote il ciuffo davanti alla gioielleria: i ladri restano incantati, {A} li ammanetta."],
        scappa: ["Il principe vede una cassiera che dorme, la sveglia col bacio e va subito a sposarla. {A} resta lì."],
        ferito: ["Il principe prende in braccio {A} dopo la rapina, ma guarda nello specchio e molla la presa sul cactus."],
        male: ["Il principe invita {A} al ballo del sabato. Valzer dopo valzer, il mantello diventa uno strascico."]
      },
      trappola: {
        ok: ["Il principe salva solo dalle torri: chiama «torre» la gabbia, scala le sbarre e {A} esce tra i petali di rosa.",
          "Il principe scioglie la rete col pettine d'argento e offre a {A} una tisana servita con l'inchino."],
        scappa: ["Nel fondo lucido della gabbia il principe si vede riflesso, ci si chiude dentro e {A} non lo convince più."],
        ferito: ["Il principe stacca {A} dalla colla tirando per il ciuffo, con grande eleganza: ora sta dritto in su."],
        male: ["Il principe libera {A} e offre un posto a corte, con poltrona. Si accetta prima che finisca la frase."]
      } },
    "Robin Hood": { tag: "",
      rapina: {
        ok: ["Robin Hood inchioda i ladri al muro a frecce a ventosa sui pantaloni: {A} toglie il sacco con calma. ¦ Fanno «pop» quando si staccano.",
          "Robin Hood scocca una freccia con la corda, ripesca il bottino dal furgone in corsa e lo passa a {A}."],
        scappa: ["Robin Hood dona tutto il bottino ai poveri, resta a fare il pranzo alla mensa e saluta {A} dal banco."],
        ferito: ["Robin Hood toglie ai ladri e dà ai poveri, poi già che c'è regala il resto di {A}: via gli stivali."],
        male: ["Robin Hood invita {A} nella foresta. La calzamaglia verde dona, l'allegra brigata canta: si resta."]
      },
      trappola: {
        ok: ["Robin Hood taglia la rete con una freccia precisa, poi offre a {A} il cosciotto dell'allegra brigata.",
          "Robin Hood lancia la freccia nel bottone della gabbia, a distanza di un campo: {A} sfila e applaude."],
        scappa: ["Lady Marian si affaccia al balcone: Robin Hood dimentica {A} e le tira frecce d'amore tutto il giorno."],
        ferito: ["Robin Hood tira la corda che solleva la gabbia, e {A} parte con lei: capitombolo tra i cavoli."],
        male: ["Robin Hood libera {A} e chiede in dono il costume per i poveri. Si torna a casa in pigiama, sereni."]
      } },
    "Lo Stagista": { tag: "",
      rapina: {
        ok: ["Lo stagista chiede ai ladri di compilare il modulo in triplice copia: {A} intanto riprende il sacco.",
          "Lo stagista porta ai ladri la sua camomilla da riunione: russano in coro e {A} raccoglie il sacco."],
        scappa: ["I ladri offrono allo stagista un contratto vero: firma subito e molla {A} senza preavviso."],
        ferito: ["Lo stagista lancia la pinzatrice ai ladri e graffetta il mantello di {A} allo sportello."],
        male: ["Lo stagista chiede a {A} un rimborso spese di due anni. Per pagarlo serve un lavoro vero."]
      },
      trappola: {
        ok: ["Lo stagista fotocopia la chiave della gabbia in venti copie, la diciannovesima apre per {A}.",
          "Lo stagista copre la trappola di post-it finché non si inceppa, poi porta a {A} un cornetto."],
        scappa: ["Lo stagista libera {A} e scrive una mail: «mi hanno assunto a Milano, buona giornata»."],
        ferito: ["Lo stagista preme «distruggi documenti» per sbaglio: il mantello di {A} esce a striscioline."],
        male: ["Lo stagista propone a {A} lo scambio dei ruoli. Fare fotocopie è così riposante che non si torna indietro."]
      } },
    "L'Autista del Carro Attrezzi": { tag: "",
      rapina: {
        ok: ["L'autista aggancia il furgone dei ladri in divieto di sosta e lo porta via con loro dentro. {A} saluta.",
          "Il carro attrezzi solleva il palo per la cintura e lo fa dondolare. Canta tutto il piano a {A} in un minuto."],
        scappa: ["L'autista vede una via intera in doppia fila davanti al museo: è il paradiso. {A} non torna più su."],
        ferito: ["Il carro attrezzi aggancia per sbaglio {A} dalla cintura: tre giri di piazza e mal di mare."],
        male: ["L'autista rimuove il monopattino di {A}. Dopo tre autobus per arrivare alla rapina, fine carriera."]
      },
      trappola: {
        ok: ["L'autista infila il gancio tra le sbarre, tira una volta e la gabbia vola. {A} sale in cabina al caldo.",
          "Il carro attrezzi strappa la porta blindata e l'autista offre a {A} il suo panino alla porchetta. ¦ Rinato."],
        scappa: ["L'autista libera {A}, ma la gabbia è in sosta vietata: la porta al deposito e ci resta a fare carriera."],
        ferito: ["L'autista tira col verricello la rete con dentro {A}, per tutto il viale: ginocchia da pelare."],
        male: ["L'autista porta {A}, gabbia compresa, dalla mamma. Lì si mangia bene: chi torna più a fare l'eroe?"]
      } },
    "La Portinaia": { tag: "",
      rapina: {
        ok: ["La portinaia riconosce il capo dei ladri e ne racconta i segreti: lui scappa in lacrime, vince {A}.",
          "La portinaia chiude la porta col suo mazzo di chiavi e i ladri restano nell'androne in attesa di {A}."],
        scappa: ["La portinaia fiuta in banca un pettegolezzo enorme, molla {A} e si piazza allo sportello."],
        ferito: ["La portinaia passa lo straccio in piena rapina: {A} scivola e fa la spaccata senza preavviso."],
        male: ["La portinaia va in ferie e lascia a {A} la guardiola: sedia comoda, radio, pacchi. Si resta lì."]
      },
      trappola: {
        ok: ["La portinaia ha il doppione di ogni chiave, pure di quella di Malumore: {A} esce e prende un caffè.",
          "La portinaia spazza la colla con la scopa e, ciabattando, riporta {A} a casa con il brodo caldo."],
        scappa: ["La portinaia libera {A} e annuncia che si sposa il postino: ha letto tutte le sue cartoline."],
        ferito: ["La portinaia tira la rete insieme alla parrucca di {A}, che resta con i capelli dritti."],
        male: ["La portinaia libera {A} e racconta a tutto il condominio come piagnucolava. Meglio cambiare vita."]
      } },
    "Il Prof di Ginnastica": { tag: "",
      rapina: {
        ok: ["Il prof fischia e ordina venti giri di banca ai ladri. Obbediscono per trauma e {A} li raccoglie sfiniti.",
          "Il prof lancia il materassone sulla porta: i ladri ci rimbalzano dentro e {A} chiude il sandwich."],
        scappa: ["Il prof fa correre i ladri così forte che vuole allenarli. Parte con loro per le gare, ciao {A}."],
        ferito: ["Il prof impone a {A} il riscaldamento davanti ai ladri: stiramento e andatura da granchio."],
        male: ["Il prof cronometra l'inseguimento di {A} e scrive «quattro». Meglio tornare a fare quello che riesce: niente."]
      },
      trappola: {
        ok: ["Il prof insegna a {A} la capriola tra le sbarre e accompagna col fischietto: energia da campionato.",
          "Il prof arriva con la fune della palestra: {A} si arrampica, per la prima volta in vita sua, e gongola."],
        scappa: ["Il prof libera {A}, poi riceve il posto di ruolo in un'altra provincia. Piange di gioia e parte."],
        ferito: ["Il prof lancia la palla medica contro la leva e prende la pancia di {A}: parla a soffi."],
        male: ["Il prof pretende da {A} la giustificazione firmata. Non c'è: il mantello resta in palestra."]
      } },
    "La Gelataia": { tag: "",
      rapina: {
        ok: ["La gelataia sgancia palline al pistacchio sul pavimento: i ladri pattinano dritti tra le braccia di {A}.",
          "La gelataia offre ai ladri un cono gigante a testa: mani occupate, {A} riprende il bottino."],
        scappa: ["La gelataia vede la fila davanti alla banca, apre lì un chiosco e {A} resta senza aiuto e senza gelato."],
        ferito: ["La gelataia lancia la panna montata alla cieca e colpisce {A}, che ora sa di vaniglia per giorni."],
        male: ["La gelataia offre a {A} un posto al bancone: gusti a volontà. Il mantello diventa grembiule."]
      },
      trappola: {
        ok: ["La gelataia ghiaccia il lucchetto con il sorbetto, lo rompe con la paletta e dà a {A} un cono.",
          "La gelataia spalma crema sulle pareti che si stringono: scivolano via e {A} esce leccandosi le dita."],
        scappa: ["La gelataia libera {A} e parte per la Sicilia in cerca della mandorla perfetta."],
        ferito: ["La gelataia scalda la gabbia con il cannello della crema: il costume di {A} si restringe."],
        male: ["La gelataia tira fuori {A} e fa assaggiare il gusto «pensione». Buonissimo: ci si va subito."]
      } },
    "Il Truccatore Teatrale": { tag: "",
      rapina: {
        ok: ["Il truccatore trasforma {A} nel direttore di banca, baffi compresi. I ladri gli consegnano i sacchi.",
          "Una nuvola di cipria in gioielleria: i ladri starnutiscono in coro e {A} sfila loro la collana."],
        scappa: ["Il truccatore vede nei ladri facce da attori veri, saluta {A} e fonda con loro una compagnia teatrale."],
        ferito: ["Il truccatore incolla a {A} un nasone finto per il travestimento. La colla è da scena: non si stacca."],
        male: ["Il truccatore invecchia {A} così bene che al bar arriva l'invito alle bocce. E da lì non si torna."]
      },
      trappola: {
        ok: ["Il truccatore dipinge {A} come le sbarre: il cattivo vede la gabbia vuota, apre e si passa a testa alta.",
          "Il latte detergente scioglie la colla e il truccatore rifà il colorito a {A}: aria da ferie."],
        scappa: ["Il truccatore libera {A}, poi un'opera lirica chiede venti barbe per stasera. E per le sere dopo."],
        ferito: ["Il truccatore libera {A}, ma il cerone verde non viene più via: per un mese, faccia da cetriolo."],
        male: ["Il truccatore toglie maschera e trucco a {A} davanti a tutti. Che sollievo: non si rimettono più."]
      } },
    "Il Mago dei Compleanni": { tag: "",
      rapina: {
        ok: ["Il mago fa sparire il bottino e lo fa ricomparire nel cilindro di {A}. ¦ Applausi, prego.",
          "Il mago annoda sessanta fazzoletti e li fa trovare tra i piedi dei ladri: {A} tira il capo."],
        scappa: ["Il mago trova lavoro alla festa del direttore di banca e sparisce, sotto gli occhi di {A}."],
        ferito: ["Il mago prova il numero di tagliare a metà, con il mantello di {A}: viene benissimo."],
        male: ["Il mago chiede a {A} di fare da assistente alle feste. Torta gratis: l'eroismo sparisce nel cilindro."]
      },
      trappola: {
        ok: ["Il mago batte la bacchetta: la gabbia diventa un mazzo di fiori che finisce in braccio a {A}.",
          "Il mago gonfia un coniglio di palloncini, lo infila tra le pareti che si bloccano e {A} esce."],
        scappa: ["Il mago libera {A}, poi prova il numero della sparizione. Riesce talmente bene che non torna."],
        ferito: ["Il mago dice «abracadabra» e dalla gabbia esce {A} con le orecchie da coniglio per tre giorni."],
        male: ["Il mago libera {A} davanti a venti bimbi urlanti che chiedono il bis. Meglio un lavoro silenzioso."]
      } },
    "Le Gemelle del Terzo Piano": { tag: "",
      rapina: {
        ok: ["Una gemella esce dal caveau, l'altra entra: i ladri credono di vederci doppio e {A} li accompagna fuori.",
          "Le gemelle parlano ai ladri finendosi le frasi. Dopo dieci minuti si arrendono e {A} riprende i sacchi."],
        scappa: ["Le gemelle litigano per l'ultimo bignè, salutano {A} e traslocano in due città diverse."],
        ferito: ["Le gemelle tirano {A} una di qua e una di là per decidere il piano: un braccio resta più lungo."],
        male: ["Le gemelle assegnano a {A} il turno di pulizia scale: tra secchi e stracci il mantello resta al chiodo."]
      },
      trappola: {
        ok: ["Le gemelle tirano la rete dai due capi, in perfetto sincrono. {A} rotola fuori su un cuscino del loro divano.",
          "Una distrae il guardiano, l'altra è la stessa: il poveretto si siede confuso e {A} esce fischiando."],
        scappa: ["Le gemelle liberano {A}, poi vengono prese in un quiz per gemelli e non le rivede più nessuno."],
        ferito: ["Le gemelle spruzzano ognuna il suo profumo addosso a {A}: starnuti senza sosta."],
        male: ["Le gemelle raccontano la trappola a tutto il palazzo, con imitazione. {A} trasloca e cambia vita."]
      } },
    "La Cuoca della Mensa": { tag: "",
      rapina: {
        ok: ["La cuoca ordina ai ladri di finire il purè prima di uscire: {A} ha tutto il tempo per il sacco.",
          "La cuoca spara polpette col mestolo come una catapulta: i ladri si chinano e {A} li chiude."],
        scappa: ["La cuoca assaggia il catering della banca, inorridisce e molla {A} per salvare quella cucina."],
        ferito: ["La cuoca serve a {A} il suo minestrone prima della rapina: singhiozzo a raffica."],
        male: ["La cuoca chiede a {A} una mano in mensa: retina in testa e bis per tutti. Il mantello resta appeso."]
      },
      trappola: {
        ok: ["La cuoca unge le sbarre col suo sugo, {A} scivola fuori e trova già il piatto pronto.",
          "La cuoca stacca {A} dalla colla col raschietto della polenta, poi ci versa sopra un brodo miracoloso."],
        scappa: ["La cuoca libera {A} e parte per un concorso di lasagne: ha già la valigia nel pentolone."],
        ferito: ["La cuoca apre la gabbia con una padellata che rimbalza: sulla testa di {A} spunta uno gnocco."],
        male: ["La cuoca porta a {A} il bis e il tris dentro la gabbia. Il costume non si chiude più: basta così."]
      } },
    "Il Professore di Storia": { tag: "",
      rapina: {
        ok: ["Il professore interroga i ladri sulle guerre puniche davanti al museo. Muti, tornano a posto. {A} chiude.",
          "Il professore ricorda una vecchia astuzia: olio sulle scale. I tirapiedi scendono in scivolata fino a {A}."],
        scappa: ["In museo il professore trova un coccio etrusco e non lo molla più: saluta {A} e ci va a vivere accanto."],
        ferito: ["Il professore spiega l'assedio di Siracusa mimando lo specchio ustore e abbronza {A} a strisce."],
        male: ["Il professore spiega che gli eroi finiscono sempre male, con date. {A} prende appunti e si ritira."]
      },
      trappola: {
        ok: ["Il professore riconosce la trappola: è del Seicento. Toglie un chiodo e {A} esce con una nozione in più.",
          "Il professore addormenta il guardiano parlando dei longobardi, poi apre la cella a {A} con comodo."],
        scappa: ["Il professore libera {A}, poi trova nella cella un'iscrizione antica e resta lì col sacco a pelo."],
        ferito: ["Il professore spiega a {A} come scappavano i Romani: un'ora in piedi nella colla, gambe addormentate."],
        male: ["Il professore presta a {A} un libro per la gabbia. Bellissimo: l'eroismo può aspettare. Per sempre."]
      } },
    "L'Antennista": { tag: "",
      rapina: {
        ok: ["L'antennista manda in tv ai ladri la finale del mondo: si siedono a guardare e {A} porta via il sacco.",
          "L'antennista cala il cavo dal tetto, avvolge i ladri come salami e passa la spina a {A}."],
        scappa: ["L'antennista sale sul tetto della banca, trova un campo perfetto e non risponde più a {A}."],
        ferito: ["L'antennista collega {A} per sbaglio all'antenna: capelli dritti, e ora prende tutti i canali."],
        male: ["L'antennista offre a {A} di reggere la scala: paga fissa e vista tetti. Mantello nel furgone."]
      },
      trappola: {
        ok: ["L'antennista scende dal lucernario col cavo, aggancia {A} e risale. ¦ Segnale pieno.",
          "L'antennista stacca la corrente alla stanza delle pareti e porta a {A} un panino dal tetto."],
        scappa: ["L'antennista libera {A}, poi un'azienda lo chiama a montare parabole sulla Luna."],
        ferito: ["L'antennista taglia il filo sbagliato e la colla schizza tutta sul costume di {A}."],
        male: ["L'antennista libera {A} e regala l'abbonamento a tutto lo sport. Vince il divano."]
      } },
    "La Commessa del Ferramenta": { tag: "",
      rapina: {
        ok: ["La commessa versa mille rondelle davanti al caveau: i ladri pattinano e {A} li raccoglie col secchio.",
          "La commessa chiude il furgone dei ladri con un lucchetto grosso così. Poi porge a {A} la chiave."],
        scappa: ["La commessa vede in banca la cassaforte, studia le viti e apre un negozio di serrature. Senza {A}."],
        ferito: ["La commessa passa a {A} la colla rapida per fermare i ladri: a restare incollate sono le dita."],
        male: ["La commessa chiede «che misura?» a {A} per la quarta volta. Tanto vale sedersi e fare il turno in negozio."]
      },
      trappola: {
        ok: ["La commessa guarda la gabbia, dice «brugola da otto» e la smonta. Con le viti avanzate fa un regalo a {A}.",
          "Arriva col tronchese, taglia la rete e dà una spruzzata di sbloccante alle ginocchia di {A}: come nuove."],
        scappa: ["La commessa libera {A} e si accorge che sono le sette: chiude il negozio e va in ferie a oltranza."],
        ferito: ["La commessa buca la parete col trapano e fa un buchino anche nel tacco di {A}. Cammina a saltini."],
        male: ["La commessa presenta il conto di trapano, punte e disturbo. {A} vende il costume e fa il turno il sabato."]
      } },
    "La Cantante Lirica": { tag: "r",
      rapina: {
        ok: ["La cantante fa un acuto, i vetri saltano, i ladri si tappano le orecchie e {A} prende il sacco.",
          "La cantante attacca una ninna nanna da soprano: i ladri si addormentano abbracciati, vince {A}."],
        scappa: ["La cantante si innamora dell'eco del caveau, ci organizza una tournée e saluta {A}."],
        ferito: ["La cantante fa il suo do nell'orecchio di {A}, che per una settimana sente solo fischi."],
        male: ["La cantante porta {A} in coro: ha una voce da baritono. La carriera cambia, niente più tetti."]
      },
      trappola: {
        ok: ["La cantante sale di un'ottava e il lucchetto scoppia. Poi fa l'inchino e porge a {A} una pastiglia.",
          "La cantante copre la musica d'attesa con l'Aida: la trappola si arrende e {A} esce in trionfo."],
        scappa: ["La cantante libera {A} con un ultimo acuto e parte per la Scala con cinque valigie."],
        ferito: ["La cantante spacca le sbarre con la voce, e anche gli occhiali e la pazienza di {A}."],
        male: ["La cantante libera {A} e pretende un duetto. Tre ore dopo c'è un nuovo tenore e un eroe in meno."]
      } },
    "Lo Skater del Quartiere": { tag: "",
      rapina: {
        ok: ["Lo skater scende dal corrimano della banca, urla «bella!» e porta via il sacco al volo fino a {A}.",
          "Lo skater manda la tavola vuota tra i piedi dei ladri: birilli. {A} fa il conto: strike."],
        scappa: ["Lo skater scopre il pavimento liscio del museo, saluta {A} e si trasferisce lì di notte."],
        ferito: ["Lo skater presta la tavola a {A} per inseguire: la discesa finisce in un cespuglio. Spine nel costume."],
        male: ["Lo skater dice a {A}: «Zio, sei lento». Roba di un'altra epoca: è ora di comprare le pantofole."]
      },
      trappola: {
        ok: ["Lo skater fa rampa sulla stanza che si stringe, preme il tasto in alto e dà il cinque a {A}: energia a mille.",
          "Lo skater scivola sotto le sbarre, apre da fuori e regala a {A} mezzo panino e una toppa sul mantello."],
        scappa: ["Lo skater libera {A}, poi uno sponsor di rotelle lo vede su internet. Vola in California, niente ritorno."],
        ferito: ["Lo skater porta fuori {A} sulla tavola, senza freni: ginocchia color melanzana."],
        male: ["Lo skater filma {A} mentre chiama la mamma dalla rete. Milioni di visualizzazioni: si cambia mestiere."]
      } },
    "L'Assicuratore": { tag: "",
      rapina: {
        ok: ["L'assicuratore legge ai ladri le clausole a voce alta: si addormentano alla terza e {A} raccoglie.",
          "L'assicuratore vende ai ladri una polizza da venti pagine: mentre firmano, {A} svuota il sacco."],
        scappa: ["L'assicuratore scopre che i ladri pagano il premio, li segue come cliente e disdice {A}."],
        ferito: ["L'assicuratore chiude la valigetta sulle dita di {A}. Il danno, dice, non è coperto."],
        male: ["L'assicuratore elenca a {A} i rischi del mestiere. Alla pagina nove il mantello è già in un cassetto."]
      },
      trappola: {
        ok: ["L'assicuratore trova il cavillo: la gabbia non è a norma. Si apre da sola e {A} firma per un caffè.",
          "L'assicuratore porta nel borsino un kit d'emergenza: cerotto, cioccolato e forbici. {A} è fuori."],
        scappa: ["L'assicuratore tira fuori {A}, poi riceve una promozione a Trieste e sparisce col primo treno."],
        ferito: ["L'assicuratore vuole la foto del danno prima di aiutare: {A} resta nella colla e prende il raffreddore."],
        male: ["L'assicuratore propone a {A} di vendere polizze: cravatta e niente droni. Affare fatto."]
      } },
    "Il Giardiniere": { tag: "",
      rapina: {
        ok: ["Il giardiniere apre il tubo dell'acqua in gioielleria: i ladri scivolano e {A} raccoglie gli anelli.",
          "Il giardiniere pota i pantaloni dei ladri con le cesoie: restano in mutande e non scappano. {A} chiude."],
        scappa: ["Il giardiniere vede le aiuole secche del museo, si inginocchia, saluta {A} e non si muove più di lì."],
        ferito: ["Il giardiniere lancia il concime sui ladri e centra {A}: puzza che dura una settimana."],
        male: ["Il giardiniere insegna a {A} a travasare i gerani tra un furto e l'altro. Ora c'è un bel vivaio."]
      },
      trappola: {
        ok: ["Il giardiniere taglia la rete come una siepe, a forma di cigno, e offre a {A} due pomodori dell'orto.",
          "Col tosaerba spalanca la porta, poi mette {A} sotto l'irrigatore: rinfrescata e nuova vita."],
        scappa: ["Il giardiniere libera {A}, ma la luna è quella giusta per seminare: torna in campagna e non si muove."],
        ferito: ["Il giardiniere pota la trappola a occhi chiusi e accorcia il mantello di {A} a bavaglino."],
        male: ["Il giardiniere spiega che ogni pianta ha bisogno di radici. {A} le mette sul divano, a vita."]
      } },
    "Il Fotografo di Matrimoni": { tag: "",
      rapina: {
        ok: ["Il fotografo urla «foto di gruppo!»: i ladri si mettono in posa, flash, e {A} ha già il sacco.",
          "Il fotografo spara un flash da altare: i ladri vedono solo pallini e {A} fa il resto."],
        scappa: ["Il fotografo vede una coppia che si sposa in banca e lascia {A} per seguirli fino a Capri."],
        ferito: ["Il fotografo scatta il flash in faccia a {A}: tre ore a camminare contro le porte."],
        male: ["Il fotografo offre a {A} di reggere le luci ai matrimoni: confetti gratis, mantello in soffitta."]
      },
      trappola: {
        ok: ["Il fotografo sfila la gabbia col treppiede e chiede a {A} un sorriso: viene benissimo.",
          "Il fotografo taglia la rete col coltello da torta nuziale e offre a {A} l'ultima fetta."],
        scappa: ["Il fotografo libera {A} e sparisce a fare l'album di una famiglia con ottanta cugini."],
        ferito: ["Il fotografo cerca l'angolo giusto e intanto {A} dondola nella rete due ore: nausea fino a sera."],
        male: ["Il fotografo pubblica {A} in gabbia sull'album di nozze di tutti. Meglio sparire dai tetti."]
      } },
    "La Dentista": { tag: "",
      rapina: {
        ok: ["La dentista accende il trapano in banca. Al solo rumore i ladri mollano i sacchi ai piedi di {A}.",
          "La dentista ordina «apra bene» al capo dei ladri, gli ficca un batuffolo in bocca e {A} fa il resto."],
        scappa: ["La dentista vede il bancone dei bignè, fiuta clienti, saluta {A} e apre lo studio accanto."],
        ferito: ["La dentista punta l'anestesia sul ladro e prende {A}: per un giorno parla come con la patata in bocca."],
        male: ["La dentista trova a {A} undici carie, frutto delle merende in missione. Fine: solo verdure e niente tetti."]
      },
      trappola: {
        ok: ["La dentista sega una sbarra col filo interdentale, va avanti e indietro, e lucida pure il sorriso di {A}.",
          "La dentista chiede al guardiano da quanto non fa una pulizia: scappa lui. {A} esce col sorriso nuovo."],
        scappa: ["La dentista libera {A}, poi parte per un congresso sui molari alle Hawaii. Non è più tornata."],
        ferito: ["La dentista apre la gabbia col gancetto e rifila a {A} un apparecchio che fischia quando parla."],
        male: ["La dentista propone a {A} un posto alla reception dello studio: lecca lecca gratis e mai più trappole."]
      } },
    "Il Pappagallo Parlante": { tag: "",
      rapina: {
        ok: ["Il pappagallo imita la voce di Malumore: «tutti a casa!» e i tirapiedi ubbidiscono, {A} raccoglie.",
          "Il pappagallo ripete la combinazione che ha sentito: {A} chiude i ladri in cassaforte."],
        scappa: ["Il pappagallo impara tre parolacce dai ladri, va in televisione e finge di non conoscere {A}."],
        ferito: ["Il pappagallo grida «eccolo!» indicando {A} e i ladri rovesciano addosso tutto il bancone."],
        male: ["Il pappagallo racconta in piazza le paure di {A}, con la sua voce. Il mantello sparisce nell'armadio."]
      },
      trappola: {
        ok: ["Il pappagallo imita il guardiano: «apri pure». La trappola si apre e {A} gli dà un biscotto.",
          "Il pappagallo racconta barzellette finché {A} ride così forte che il nodo, già beccato, si scioglie."],
        scappa: ["Il pappagallo libera {A}, poi un bar lo assume per dire «buongiorno» a tutti."],
        ferito: ["Il pappagallo imita la sirena a un centimetro da {A}: un salto fino al soffitto e bernoccolo."],
        male: ["Il pappagallo ripete «basta, basta» con la voce di {A} finché sembra un'ottima idea. Si smette."]
      } },
    "La Guida Turistica": { tag: "",
      rapina: {
        ok: ["La guida alza l'ombrellino: i ladri la seguono per abitudine, fino alla cantina. {A} chiude il portone.",
          "La guida riempie il museo di quaranta pensionati con l'auricolare. I ladri restano incastrati e {A} li coglie."],
        scappa: ["La guida trova una comitiva senza capo, saluta {A} con l'ombrellino e la porta fino in Giappone."],
        ferito: ["La guida indica «alla vostra sinistra» con l'ombrellino e solletica il naso di {A}: starnuti a raffica."],
        male: ["La guida offre a {A} il secondo ombrellino. Spiegare campanili è molto più bello che inseguire ladri."]
      },
      trappola: {
        ok: ["La guida conosce il passaggio segreto del palazzo: porta fuori {A} e intanto racconta chi ci ha dormito.",
          "La comitiva riempie la stanza di foto e domande, la porta cede e {A} esce tra gli applausi."],
        scappa: ["La guida libera {A} e poi controlla l'orologio: ha un pullman per Matera. Sola andata."],
        ferito: ["La guida porta fuori {A} passando per tutti i monumenti, a piedi: vesciche grosse come olive."],
        male: ["La guida infila {A} nel gruppo delle undici per la fuga. Il giro dura sei giorni: addio mantello."]
      } },
    "L'Oca da Guardia": { tag: "r",
      rapina: {
        ok: ["L'oca carica a collo basso: i tirapiedi mollano il bottino e {A} lo prende al volo.",
          "L'oca si piazza sulla porta starnazzando: non passa nessuno e {A} fa l'inventario."],
        scappa: ["L'oca trova in centro un laghetto con fontana e un fidanzato: non torna più da {A}."],
        ferito: ["L'oca sbaglia polpaccio e prende quello di {A}. Si cammina da papera fino a sera."],
        male: ["L'oca vuole qualcuno che le porti il pane. {A} diventa custode dello stagno e sta benissimo."]
      },
      trappola: {
        ok: ["L'oca tira il chiavistello col becco, fa un verso trionfante e depone un uovo per la merenda di {A}.",
          "L'oca mette in fuga i guardiani, rosicchia la rete e abbraccia {A} con un'ala."],
        scappa: ["L'oca libera {A} e raggiunge uno stormo diretto in Africa. Non ha lasciato il recapito."],
        ferito: ["L'oca strappa la rete e anche il dietro dei pantaloni di {A}: si vede l'intimo a cuori."],
        male: ["L'oca libera {A}, poi esige pane ogni ora. La soluzione è aprire un agriturismo e restarci."]
      } },
    "L'Arbitro di Calcetto": { tag: "r",
      rapina: {
        ok: ["L'arbitro fischia in piena rapina ed estrae il rosso. I ladri escono protestando, dritti da {A}.",
          "L'arbitro traccia con la bomboletta una linea davanti al caveau. Nessuno osa passarla e {A} li prende."],
        scappa: ["L'arbitro ha la finale dei bar in un'altra regione: tre fischi, ciao a {A} e sparisce."],
        ferito: ["L'arbitro fischia il fallo del ladro nell'orecchio di {A}: ora è tutto un «eh?»."],
        male: ["L'arbitro fischia fuorigioco a {A} e dà tre giornate. La domenica libera è così bella che ci si abitua."]
      },
      trappola: {
        ok: ["L'arbitro fischia rigore alla trappola: il guardiano apre per protestare e {A} sguscia fuori esultando.",
          "L'arbitro dichiara la gabbia irregolare, la fa smontare e passa a {A} la borraccia: si torna in campo."],
        scappa: ["L'arbitro libera {A}, poi sente gli insulti della tifoseria avversaria e scappa dal paese."],
        ferito: ["L'arbitro libera {A} e segna il punto con la bomboletta: sopracciglia bianche per una settimana."],
        male: ["L'arbitro tira fuori {A} dalla rete e sventola il cartellino rosso: fuori dagli eroi. Si va alle docce."]
      } },
    "La Nonna con lo Scooter": { tag: "r",
      rapina: {
        ok: ["La nonna impenna col motorino nella gioielleria, afferra il sacco e lo mette in grembo a {A}.",
          "La nonna infila la parmigiana in bocca ai ladri: masticano beati e {A} li chiude dentro."],
        scappa: ["La nonna scopre il bingo vicino alla banca e ci va ogni sera: niente più giri con {A}."],
        ferito: ["La nonna fa la curva in piega con {A} sul portapacchi: ginocchio grattato su tutto il corso."],
        male: ["La nonna chiede a {A} di restare a pranzo tutte le domeniche, cioè ogni giorno. Si resta a tavola."]
      },
      trappola: {
        ok: ["La nonna sfonda la porta in scooter, carica {A} e rifila una polpetta ricostituente.",
          "La nonna taglia la rete con le forbici da cucito, rammenda il costume di {A} e riparte."],
        scappa: ["La nonna libera {A}, poi vince un viaggio a Sanremo col club e non si volta più."],
        ferito: ["La nonna carica {A} senza casco di riserva: capelli a cespuglio per due settimane."],
        male: ["La nonna apre la gabbia e sgrida {A}: «trovati un lavoro serio!». Obbedienza immediata."]
      } },
    "Il Fornaio": { tag: "",
      rapina: {
        ok: ["Il fornaio lascia un impasto gigante a lievitare in banca: i ladri ci sprofondano e {A} li sforna.",
          "Il fornaio soffia un sacco di farina: i tirapiedi diventano bianchi, ben visibili, e {A} li acchiappa."],
        scappa: ["Il fornaio assaggia i cannoli rapinati, piange, abbraccia {A} e va in Sicilia a studiare la ricotta."],
        ferito: ["Il fornaio agita la pala del forno e suona la testa di {A}: orecchie che fischiano."],
        male: ["Il fornaio porta focaccia calda nel mezzo dell'inseguimento. {A} si siede, mangia e lascia perdere."]
      },
      trappola: {
        ok: ["Il fornaio nasconde una lima in una pagnotta: {A} sega le sbarre e poi si mangia la pagnotta.",
          "Arriva alle tre di notte, infarina la colla e {A} si stacca. Poi un cornetto caldo: forze a mille."],
        scappa: ["Il fornaio libera {A}, poi si ricorda il pane in forno, corre e apre la sua catena. Mai più visto."],
        ferito: ["Il fornaio apre la porta a colpi di filone raffermo e uno rimbalza sul naso di {A}: rosso fisso."],
        male: ["Il fornaio offre a {A} il turno delle quattro. Da allora solo panini e a letto alle nove."]
      } },
    "La Capo Scout": { tag: "",
      rapina: {
        ok: ["La capo scout lega i ladri con un nodo a bocca di lupo, mentre {A} regge la corda e si guadagna la spilletta.",
          "Un fischio di capo scout: i ladri si mettono in cerchio per il gioco. {A} raccoglie i sacchi dal centro."],
        scappa: ["La capo scout vede un bosco dipinto nella banca, pianta la tenda e dice a {A} che il campo dura tre anni."],
        ferito: ["La capo scout mostra un nodo sul costume di {A}: nessuno riesce più a scioglierlo, nemmeno lei."],
        male: ["La capo scout premia {A} col distintivo «Pensione». È il primo di tutta la carriera: va in cornice."]
      },
      trappola: {
        ok: ["La capo scout scioglie il nodo della rete con un dito e prepara a {A} una cioccolata sul fornelletto.",
          "La capo scout legge la bussola, trova il nord e l'uscita del labirinto: {A} esce cantando, a posto."],
        scappa: ["La capo scout libera {A}, poi scopre che la gabbia è un ottimo rifugio e ci porta il reparto in campeggio."],
        ferito: ["La capo scout scalda {A} al fuoco dopo la trappola: un po' troppo, e il costume esce a righe nere."],
        male: ["La capo scout libera {A} e attacca il canto del cerchio: otto strofe dopo, si fa parte del reparto."]
      } },
    "La Vigilessa": { tag: "r",
      rapina: {
        ok: ["La vigilessa fischia al furgone dei ladri in doppia fila: si fermano, firmano la multa e {A} li prende.",
          "La vigilessa alza la paletta: i ladri inchiodano davanti alla banca coi sacchi in mano e {A} li raccoglie."],
        scappa: ["La vigilessa scopre tre auto in divieto davanti alla rapina e va a multarle tutte. Non torna più da {A}."],
        ferito: ["La vigilessa multa il mantello di {A} per intralcio al traffico e lo sequestra: si combatte in vestaglia."],
        male: ["La vigilessa fa a {A} la multa numero cento per volo senza patente. Pagata la quale, si passa al bus."]
      },
      trappola: {
        ok: ["La vigilessa multa la gabbia per occupazione di suolo: la porta via il carro attrezzi, ma senza {A}.",
          "La vigilessa manda le guardie a fare il giro dell'isolato e apre a {A}: «prego, circolare»."],
        scappa: ["La vigilessa libera {A}, poi vede un robot gigante fuori dalle strisce e lo insegue fino a un'altra provincia."],
        ferito: ["La vigilessa apre la rete con il blocchetto e lascia un verbale incollato sulla fronte di {A}."],
        male: ["La vigilessa controlla la patente da eroe di {A}: scaduta. La coda allo sportello è tale che si rinuncia."]
      } },
    "La Banda del Paese": { tag: "r",
      rapina: {
        ok: ["La banda marcia in mezzo alla rapina: la grancassa fa vibrare i sacchi fuori dalle mani, {A} li prende.",
          "La tromba suona il silenzio nel caveau, i ladri sbadigliano e si addormentano. {A} li copre con una coperta."],
        scappa: ["La banda sfila davanti al museo, il sindaco di un altro paese li scrittura per la sagra: addio, {A}."],
        ferito: ["Il suonatore di piatti applaude la vittoria accanto alle orecchie di {A}: fischio fino a Ferragosto."],
        male: ["La banda dà a {A} il triangolo: un solo colpo a concerto. Meglio che inseguire ladri, si firma subito."]
      },
      trappola: {
        ok: ["La banda suona così forte che i bulloni della gabbia si svitano: {A} esce a passo di marcia, in gran forma.",
          "La banda suona il liscio sopra la musica d'attesa: {A} si riprende e scioglie le gambe con un valzer."],
        scappa: ["La banda libera {A}, ma la trappola ha un'acustica magnifica: ci restano a registrare il primo disco."],
        ferito: ["La banda soffia via la rete col trombone: il mantello di {A} fa da vela fino in cima al campanile."],
        male: ["La banda libera {A} e cerca un direttore: la piazza applaude e il mantello lascia il posto alla bacchetta."]
      } },
    "Il Barbiere": { tag: "",
      rapina: {
        ok: ["Il barbiere offre ai ladri un asciugamano caldo: si siedono, si addormentano e {A} prende i sacchi.",
          "Il barbiere racconta ai ladri la storia del cugino, tre ore. Si consegnano a {A} pur di uscire."],
        scappa: ["Il barbiere nota la barba del capo dei ladri: troppo bella. Si apre un salone insieme e saluta {A}."],
        ferito: ["Il barbiere agita le forbici contro i ladri, e il primo a rimetterci è il ciuffo di {A}."],
        male: ["Il barbiere parla così tanto a {A} che ci si scorda la rapina. Si resta in poltrona: fine della carriera."]
      },
      trappola: {
        ok: ["Il barbiere taglia le corde con le forbicine e dà a {A} un impacco caldo alle tempie: che rinascita.",
          "Il barbiere insapona la colla finché diventa scivolosa: {A} sguscia fuori, profumando di menta."],
        scappa: ["Il barbiere libera {A}, poi fa la barba a Malumore e diventa il suo barbiere personale, a tempo pieno."],
        ferito: ["Il barbiere libera {A} e, per abitudine, rifila la basetta sinistra: per un mese si cammina di profilo."],
        male: ["Il barbiere libera {A} e offre un posto in bottega: niente più tetti, solo teste."]
      } },
    "La Cartomante": { tag: "",
      rapina: {
        ok: ["La cartomante offre ai ladri la lettura sull'amore: si siedono tutti e {A} chiude la porta alle spalle.",
          "La cartomante pesca la Torre e grida «crolla!». I ladri scappano dal caveau, dritti in braccio a {A}."],
        scappa: ["La cartomante legge i Tarocchi in mezzo alla rapina: esce «viaggio». Saluta {A} e prende il primo treno."],
        ferito: ["La cartomante dice a {A} «a sinistra pericolo»: era destra. Sbatte contro la porta girevole, naso rosso."],
        male: ["La cartomante vede {A} in vestaglia a fare i sudoku. Sarebbe scortese smentirla: fine dell'eroismo."]
      },
      trappola: {
        ok: ["La cartomante pesca il Matto, trova la chiave sotto lo zerbino della gabbia e legge a {A} buone notizie.",
          "La sfera di cristallo è pesante: la cartomante la fa rotolare contro il muro e {A} esce con l'oroscopo bello."],
        scappa: ["La cartomante libera {A}, poi legge nella propria mano un milionario e corre a cercarlo."],
        ferito: ["La cartomante cerca la leva col pendolo, e il pendolo finisce in fronte a {A}. ¦ Non l'aveva previsto."],
        male: ["La cartomante libera {A} e gira l'ultima carta: «la Poltrona». Si obbedisce al destino, volentieri."]
      } },
    "L'Imbianchino": { tag: "",
      rapina: {
        ok: ["L'imbianchino dipinge una finta porta sul muro della banca: i ladri ci sbattono e {A} li prende.",
          "L'imbianchino lancia il secchio di vernice sul furgone: i ladri diventano fucsia e {A} li riconosce subito."],
        scappa: ["L'imbianchino guarda il soffitto del museo: che crepe! Ci sale con la scala e non scende più, {A} saluta."],
        ferito: ["L'imbianchino passa il rullo sul muro e non si ferma al viso di {A}: riga fucsia per tre giorni."],
        male: ["L'imbianchino assume {A} a reggere la scala: è più sicuro. Il mantello diventa un telo per i mobili."]
      },
      trappola: {
        ok: ["L'imbianchino dipinge una porta sulla gabbia così bene che si apre davvero: {A} passa e si sgranchisce.",
          "L'imbianchino butta il telo sulle guardie, al buio, fa uscire {A} e offre un succo di pera."],
        scappa: ["L'imbianchino libera {A}, poi chiede a Malumore se vuole il covo tinteggiato. Resta a fare il preventivo."],
        ferito: ["L'imbianchino scioglie la rete col diluente e colora anche {A}: viola come una melanzana."],
        male: ["L'imbianchino libera {A} con le mani piene di vernice: nasce la passione per i quadri. Il mantello fa da tela."]
      } },
    "La Wedding Planner": { tag: "",
      rapina: {
        ok: ["La wedding planner assegna ai ladri il tavolo 7, lontano dall'uscita. Si siedono e {A} prende i sacchi.",
          "La wedding planner spara i cannoni a confetti alle 12:30 esatte: ladri coperti di rosa e {A} li acchiappa."],
        scappa: ["La wedding planner vede in banca due cassieri innamorati e molla {A}: ha un matrimonio da organizzare."],
        ferito: ["La wedding planner lancia il riso ai ladri in fuga e colpisce {A}: chicchi nelle orecchie per tre giorni."],
        male: ["La wedding planner usa il mantello di {A} sul tavolo degli sposi. Ci sta così bene che rimane lì."]
      },
      trappola: {
        ok: ["La wedding planner guarda la cartellina: piano B, chiave sotto la torta. {A} esce e brinda con l'aranciata.",
          "Arriva in cuffia, ordina ai tirapiedi di spostare le sbarre per la foto di gruppo e {A} sfila dal buco."],
        scappa: ["La wedding planner libera {A}, sente in cuffia uno sposo che piange e corre via per non tornare."],
        ferito: ["La wedding planner decora la gabbia prima di aprirla: {A} esce con un fiocco incollato in fronte."],
        male: ["La wedding planner organizza a {A} un appuntamento davanti alla gabbia. Va benissimo: addio mantello."]
      } },
    "Il Cane da Tartufo": { tag: "",
      rapina: {
        ok: ["Il cane segue l'odore del panino dei ladri, scava sotto il furgone e riporta il bottino a {A}.",
          "Naso a terra, il cane scopre il tunnel dei ladri e ci si siede sopra. {A} aspetta dall'altra parte."],
        scappa: ["Il cane sente un tartufo da un chilo a trecento chilometri. Saluta {A} con la zampa e si incammina."],
        ferito: ["Il cane scava per prendere il bottino e tira terra in faccia a {A}: occhi chiusi per un'ora."],
        male: ["Il cane scopre nel giardino di {A} un tartufo grosso come un melone. Con quello si apre una trattoria."]
      },
      trappola: {
        ok: ["Il cane scava un tunnel sotto la gabbia e {A} esce a gattoni, con una leccata che rimette al mondo.",
          "Il cane rosicchia il nodo della rete e poi si accuccia accanto a {A}: dopo cinque minuti si torna in forma."],
        scappa: ["Il cane libera {A}, scava ancora e sbuca in Piemonte, dove si sposa con una cagnetta tartufaia."],
        ferito: ["Il cane apre la gabbia col muso e starnutisce sul costume di {A}: macchia che non va più via."],
        male: ["Il cane libera {A} e trotta verso il bosco: cercare tartufi è più tranquillo che cercare ladri. Si segue."]
      } },
    "Il Traslocatore": { tag: "",
      rapina: {
        ok: ["Il traslocatore solleva la cassaforte coi due ladri aggrappati e la posa da {A}: «attento allo spigolo».",
          "Il traslocatore imballa i ladri nel pluriball, scrive «fragile» e {A} li fa ritirare dal corriere."],
        scappa: ["Il traslocatore vede il pianoforte del museo, lo carica sul furgone per passione e non torna più da {A}."],
        ferito: ["Il traslocatore imballa i ladri e, per precisione, anche {A}: il nastro adesivo porta via le basette."],
        male: ["Il traslocatore vede {A} alzare due sacchi e offre un posto in ditta. Meglio i divani dei supercattivi."]
      },
      trappola: {
        ok: ["Il traslocatore smonta la gabbia vite per vite, la mette in scatole e dà a {A} una coperta calda.",
          "Il traslocatore spinge i muri che si stringono come un armadio a quattro ante: {A} passa e si sgranchisce."],
        scappa: ["Il traslocatore libera {A}, poi porta la gabbia in Svizzera e resta lì a rimontarla, vite dopo vite."],
        ferito: ["Il traslocatore capovolge la gabbia con {A} dentro per leggere l'etichetta: faccia a peperone fino a sera."],
        male: ["Il traslocatore libera {A} in uno scatolone con scritto «cantina». Si sta così bene che il mantello resta lì."]
      } },
    "Il Pescatore": { tag: "",
      rapina: {
        ok: ["Il pescatore lancia l'amo al sacco sul terzo piano e lo ritira dritto ai piedi di {A}.",
          "Il pescatore butta la rete sui ladri, tira con calma e {A} li porta via. ¦ Il più piccolo lo ributta."],
        scappa: ["Il pescatore sente che in mare c'è un tonno lungo come un tram. Pianta la rapina e {A} per inseguirlo."],
        ferito: ["Il pescatore lancia la lenza ai ladri e aggancia il mantello di {A}: un'ora a dondolare dalla grondaia."],
        male: ["Il pescatore racconta il suo pesce da cinque metri a {A}: la voglia di pescare vince su tutto. Fine eroi."]
      },
      trappola: {
        ok: ["Il pescatore aggancia la chiave sul tavolo con la canna e la passa a {A}. Poi offre il caffè del thermos.",
          "Con la pazienza di chi aspetta le trote, il pescatore disfa la rete nodo a nodo. {A} esce riposatissimo."],
        scappa: ["Il pescatore libera {A}, poi vede la vasca del covo piena di carpe e ci si accampa a vita."],
        ferito: ["Il pescatore tira {A} fuori dalla colla come una trota: le scarpe restano lì, si cammina in calzini."],
        male: ["Il pescatore libera {A} e presta una canna. Al primo pesce il mantello diventa la tovaglia del picnic."]
      } },
    "Il Muratore": { tag: "",
      rapina: {
        ok: ["Il muratore mura la porta della banca coi ladri dentro, a presa rapida. {A} dà l'ultima cazzuolata.",
          "Il muratore stende cemento fresco davanti al museo: i ladri ci affondano fino alle caviglie e {A} ringrazia. ¦ Impronte comprese."],
        scappa: ["Il muratore vede le crepe del caveau, si offende, chiede un anticipo e va a rifarlo per tre anni. Senza {A}."],
        ferito: ["Il muratore finisce il muro attorno ai ladri e anche attorno a {A}: resta l'impronta di calce sul costume."],
        male: ["Il muratore chiede a {A} di reggere il secchio. Arriva la pausa pranzo, ed è il paradiso: si resta."]
      },
      trappola: {
        ok: ["Il muratore abbatte la parete della stanza delle musichette, in pausa pranzo, e divide con {A} la frittata.",
          "Il muratore presenta il preventivo al carceriere, che sviene alla cifra: le chiavi sono di {A}."],
        scappa: ["«Chi l'ha fatta così?» Il muratore si offende e rifà la gabbia da capo, mentre {A} va a casa."],
        ferito: ["Il muratore sfonda il muro con la mazza da cantiere: {A} esce bianco di intonaco fino a dentro le orecchie."],
        male: ["Fuori dalla trappola arriva il conto del muro rotto. Per pagarlo {A} impasta mattoni, e ci prende gusto. ¦ La cazzuola calza a pennello."]
      } },
    "La Pattinatrice sul Ghiaccio": { tag: "",
      rapina: {
        ok: ["La pattinatrice gela il pavimento della banca: i ladri scivolano in fila e {A} li raccoglie alla porta. ¦ Stile libero.",
          "La pattinatrice fa piroette intorno ai ladri fino a far girare loro la testa: {A} li fa sedere."],
        scappa: ["La pattinatrice scopre che la pista olimpica è in Canada, parte per i Mondiali e saluta {A} coi fiori."],
        ferito: ["La pattinatrice lancia {A} in un salto da podio sui ladri: atterraggio di pancia, voto 3,5."],
        male: ["La pattinatrice cerca un compagno di coppia. {A} prova un passo, prende 10, e i ladri sono dimenticati."]
      },
      trappola: {
        ok: ["La pattinatrice taglia la rete con la lama del pattino, offre a {A} un gelato e fa un inchino.",
          "La pattinatrice ghiaccia la colla, la spezza a colpi di tacco e {A} esce scivolando leggiadra."],
        scappa: ["La cella frigo della trappola è una pista perfetta: la pattinatrice ci resta e {A} esce a piedi."],
        ferito: ["La pattinatrice tira fuori {A} a gran velocità e non sa frenare: tuta stracciata sulle ginocchia."],
        male: ["La pattinatrice libera {A}, che scivola sulla pista davanti a tutti. Voto della piazza: è ora di smettere."]
      } },
    "Il Capotreno Severo": { tag: "",
      rapina: {
        ok: ["«Biglietti!» I ladri non li hanno: il capotreno li fa scendere dal furgone, proprio davanti a {A}.",
          "Il capotreno fischia così forte in banca che i ladri alzano le mani in attesa del controllo, e {A} li prende. ¦ Nessuno aveva obliterato."],
        scappa: ["Il capotreno scopre che il treno delle 17.12 parte senza controllore, corre in stazione e molla {A}."],
        ferito: ["Il capotreno multa i ladri, poi controlla anche {A}: senza biglietto, e il timbro finisce dritto in fronte."],
        male: ["Il capotreno offre a {A} il berretto e il fischietto di scorta. La prima sera sul regionale è già amore."]
      },
      trappola: {
        ok: ["Il capotreno buca il lucchetto con la pinza dei biglietti, annuncia «prossima fermata: uscita» e {A} sorride.",
          "La musica d'attesa fa 40 minuti di ritardo: il capotreno la sopprime e {A} riceve un buono cappuccino. ¦ Rimborso in schiuma."],
        scappa: ["Un altoparlante annuncia uno sciopero: il capotreno abbandona {A} e va a presidiare il binario 3."],
        ferito: ["Il capotreno apre la gabbia e chiude la porta automatica sul mantello di {A}, che parte per Bologna."],
        male: ["Il capotreno libera {A}, poi chiede il biglietto in piazza, a voce alta. Figuraccia tale che si smette."]
      } },
    "Il DJ": { tag: "r",
      rapina: {
        ok: ["Il DJ mette la disco anni Ottanta: i ladri ballano senza potersi fermare e {A} sfila i sacchi. ¦ Il terzo è bravissimo col trenino.",
          "Il DJ alza i bassi finché l'allarme suona, i vetri vibrano e i ladri corrono fuori, in braccio a {A}."],
        scappa: ["Il DJ vede in tv una spiaggia di Ibiza senza musica: carica le casse e va. A {A} resta il silenzio."],
        ferito: ["Il DJ fa partire il remix accanto a {A}: orecchie che pulsano a tempo e passo da discoteca ovunque."],
        male: ["Il DJ cerca una voce per la serata. {A} dice «su le mani» per scherzo, e da lì non scende più dal palco."]
      },
      trappola: {
        ok: ["Il DJ cambia la musica d'attesa con un tormentone: il carceriere balla via e {A} esce cantando.",
          "Il DJ spara un basso che fa cadere i chiodi della gabbia, poi porge a {A} le cuffie con la musica rilassante."],
        scappa: ["La trappola ha un'eco fenomenale: il DJ ci organizza feste per i pipistrelli, e {A} non è in lista."],
        ferito: ["Il DJ fa saltare la rete a colpi di subwoofer: l'onda gonfia il costume di {A} come un palloncino."],
        male: ["Il DJ libera {A} e chiede di fare da spingi-casse. È faticoso, ma finisce in festa ogni sera."]
      } },
    "Il Coro degli Alpini": { tag: "r",
      rapina: {
        ok: ["Gli alpini intonano la canzone della montagna: i ladri piangono a dirotto e consegnano il sacco a {A}. ¦ Piange pure la cassaforte.",
          "Il basso fa una nota così profonda che il pavimento si apre sotto i ladri, e {A} li ripesca nel magazzino."],
        scappa: ["Gli alpini trovano nel caveau un'eco magnifica, ci si chiudono a incidere il disco e {A} rincasa."],
        ferito: ["Gli alpini brindano alla vittoria con la polenta e ne rovesciano un paiolo sugli stivali di {A}: due blocchi."],
        male: ["Il coro cerca un secondo tenore e {A} fa una nota per caso. Applausi, scarponi in regalo, fine delle ronde."]
      },
      trappola: {
        ok: ["Gli alpini caricano la gabbia sul mulo, la smontano in malga e {A} si rimette in sesto con la minestra.",
          "Il coro canta a sei voci sotto la gabbia: le saldature vibrano, saltano, e {A} esce col cuore leggero."],
        scappa: ["Gli alpini tirano fuori {A}, poi trovano la trappola ideale come rifugio d'alta quota e ci aprono il bivacco."],
        ferito: ["Gli alpini tirano la rete cantando a tempo, ma sul ritornello mollano: {A} rimbalza e perde il fiato."],
        male: ["Per sdebitarsi {A} deve cantare il ritornello. Otto ore di prove, e il mantello è la coperta del mulo."]
      } },
    "Il Giocoliere": { tag: "",
      rapina: {
        ok: ["Il giocoliere prende i sacchi ai ladri e li fa girare in aria: a turno li molla nelle braccia di {A}.",
          "Il giocoliere lancia le clave tra le gambe dei ladri, che saltellano fino a stancarsi e {A} li ferma."],
        scappa: ["Il giocoliere fa così successo davanti alla banca che un circo lo scrittura, e {A} resta nel pubblico."],
        ferito: ["Il giocoliere ne perde uno, come sempre: il birillo caduto finisce sul naso di {A}, rosso fino a sera."],
        male: ["Il giocoliere chiede a {A} di tenere una pallina. Poi due, poi cinque: si parte per le piazze d'estate."]
      },
      trappola: {
        ok: ["Il giocoliere lancia in aria le chiavi del carceriere, che non le riprende più: finiscono a {A}.",
          "Il giocoliere lancia birilli sulle leve: i muri si fermano e {A} riceve tre mandarini da spuntino."],
        scappa: ["Il carceriere applaude il numero così forte che il giocoliere lo segue in tournée. {A} resta a guardare."],
        ferito: ["Il giocoliere usa {A} come terzo oggetto del numero per uscire dalla gabbia: nausea da lavatrice."],
        male: ["Il giocoliere libera {A} ma i piatti continuano a cadere. Tra cocci e risate si apre una scuola di circo."]
      } },
    "Il Ventriloquo": { tag: "",
      rapina: {
        ok: ["Il ventriloquo fa parlare la cassaforte: «Toccami e chiamo tua mamma». I ladri scappano dritti da {A}.",
          "Il ventriloquo dà voce al sacco: «Aiuto, soffro il solletico!». I ladri lo mollano, {A} lo raccoglie."],
        scappa: ["Il pupazzo litiga col ventriloquo davanti ai ladri e i due corrono in analisi. {A} resta con la valigia."],
        ferito: ["Il ventriloquo fa parlare il costume di {A}: «Ho fame». La voce non se ne va più, neanche di notte."],
        male: ["Il pupazzo fa battute su {A} davanti a tutta la banca. Ridono pure i ladri, e il mantello finisce nel baule."]
      },
      trappola: {
        ok: ["Il ventriloquo imita il Dottor Malumore dall'altoparlante: «Liberate tutti!». La gabbia si apre, {A} respira. ¦ E Malumore non ne sa niente.",
          "La musica d'attesa attacca, il ventriloquo fa dire all'altoparlante «chiusura» e {A} esce coi complimenti."],
        scappa: ["La voce del ventriloquo resta impigliata tra le sbarre: lui si ferma a cercarla, {A} non può aspettare."],
        ferito: ["Il ventriloquo usa il pupazzo come leva: la gabbia si apre e il naso di legno finisce in quello di {A}."],
        male: ["Il ventriloquo libera {A} e chiede di fare da pupazzo per una sera. Il pubblico adora: tournée infinita."]
      } },
    "Il Cameriere con Dieci Piatti": { tag: "",
      rapina: {
        ok: ["«Permesso!» Il cameriere passa tra i ladri con dieci piatti e, col vassoio come scudo, li spinge da {A}. ¦ Neanche una goccia.",
          "Il cameriere serve ai ladri la zuppa bollente: si siedono a soffiarci sopra e {A} chiude la porta."],
        scappa: ["Il cameriere trova al museo una tavolata di sessanta turisti affamati, li adotta e {A} non lo vede più."],
        ferito: ["Il cameriere corre a fermare i ladri e il decimo piatto plana su {A}: spaghetti fino alle orecchie."],
        male: ["Il cameriere offre a {A} il grembiule: mance vere e zero ladri. Si firma prima del dolce."]
      },
      trappola: {
        ok: ["Il cameriere infila il vassoio tra i muri che si stringono: si fermano, e a {A} arriva il risotto.",
          "Il cameriere entra nella gabbia con il menù, il carceriere ordina, apre per passare la mancia e {A} esce. ¦ Mancia mai vista così."],
        scappa: ["Il tavolo 12 reclama da un'altra città: il cameriere corre a portare il conto e {A} non lo rivede."],
        ferito: ["Il cameriere porta {A} fuori sul vassoio, in equilibrio: a ogni curva giù un pezzo di costume."],
        male: ["Il cameriere libera {A} e presenta il conto. Si lavano i piatti, e a lavarli bene ci si affeziona."]
      } },
    "La Maestra di Ballo": { tag: "",
      rapina: {
        ok: ["«Un, due, tre!» La maestra mette i ladri in fila a ballare il valzer e {A} li accompagna fino in questura.",
          "La maestra corregge la postura dei ladri: petto in fuori, braccia tese. Coi sacchi in terra, {A} li prende."],
        scappa: ["La maestra scopre nel capo dei ladri un talento del tango e lo porta a Buenos Aires. {A} fa ciao."],
        ferito: ["La maestra chiede a {A} di fare da dama per mostrare il casquè, e molla a metà: schiena a virgola."],
        male: ["La maestra dice che {A} ha il piede giusto per la rumba. Non era mai successo: i tetti possono aspettare."]
      },
      trappola: {
        ok: ["La maestra insegna il passo del granchio tra le sbarre: {A} sguscia fuori e ha le gambe sciolte come nuove.",
          "La maestra fa ballare i muri che si stringono: un passo indietro anche loro, e {A} esce con un cha cha cha. ¦ Olé."],
        scappa: ["Quel parquet è perfetto: la maestra apre un corso serale dentro la trappola e {A} non balla."],
        ferito: ["La maestra tira fuori {A} in piroetta, sei giri di fila: gira ancora la stanza e la cena resta nel piatto."],
        male: ["La maestra libera {A} e offre un posto nel ballo del giovedì. Poi anche venerdì: i ladri aspettino."]
      } },
    "Il Cuoco di Sushi": { tag: "",
      rapina: {
        ok: ["Il cuoco di sushi arrotola i ladri nella tovaglia della banca come un maki e li consegna a {A}. ¦ Manca solo la salsa di soia.",
          "Il cuoco affetta le corde del bottino in un lampo, i sacchi cadono ai piedi di {A}, sushi a parte."],
        scappa: ["Il cuoco accarezza commosso un tonno al mercato, poi apre un ristorante a Tokyo e {A} non ha il volo."],
        ferito: ["Il cuoco offre a {A} un boccone per la vittoria, con wasabi a cucchiaiate: fumo dalle orecchie."],
        male: ["Il cuoco insegna a {A} il riso perfetto. Dopo cento chicchi contati, di ladri non si vuole più sapere."]
      },
      trappola: {
        ok: ["Il cuoco taglia la rete a fettine sottilissime, poi offre a {A} un rotolino che rimette al mondo.",
          "Il cuoco spalma wasabi sulla serratura, che lacrima, scatta e si apre: {A} esce con un tè verde."],
        scappa: ["Dietro la trappola c'è un frigo colmo di salmone: il cuoco ci entra, chiude, e {A} bussa invano."],
        ferito: ["Il cuoco arrotola {A} in un'alga per farlo passare tra le sbarre: odore di mare che non va via."],
        male: ["Dopo il salvataggio il cuoco propone di lavare riso a vita. Rilassa tantissimo, e {A} accetta."]
      } },
    "La Puzzola": { tag: "",
      rapina: {
        ok: ["La puzzola alza la coda in banca: i ladri fuggono col naso tappato verso l'unica aria buona, da {A}. ¦ Funziona meglio dell'antifurto.",
          "La puzzola si mette nel sacco dei gioielli: il primo ladro che lo apre lo restituisce a {A} con le scuse."],
        scappa: ["Un profumiere incontrato in pasticceria fa della puzzola un'essenza di lusso, e {A} non può permettersela."],
        ferito: ["La puzzola prende male la mira: la banca si svuota e {A} odora di cantina fino a nuovo avviso."],
        male: ["La puzzola profuma il mantello di {A} per festeggiare. Nessuno sale più sul bus insieme: si smette."]
      },
      trappola: {
        ok: ["La puzzola fa la sua magia sul carceriere, che scappa lasciando le chiavi, e {A} esce con la mascherina.",
          "La puzzola annusa la serratura, ci soffia sopra il suo profumo: si ossida, cade e {A} respira aria libera."],
        scappa: ["Nella trappola c'è un puzzolo solo e malinconico: matrimonio lampo, casa in campagna, {A} fa da testimone."],
        ferito: ["La puzzola salta in braccio a {A} appena aperta la gabbia: festa commovente, occhi rossi e lacrimanti."],
        male: ["La puzzola si addormenta sul mantello di {A}. Svegliarla è un rischio: si resta a casa."]
      } },
    "Il Polpo dell'Acquario": { tag: "",
      rapina: {
        ok: ["Il polpo, nel secchio d'acqua, avvolge i ladri con otto tentacoli e {A} riprende il bottino.",
          "Il polpo spruzza inchiostro sul parabrezza del furgone: i ladri frenano alla cieca e {A} li ferma."],
        scappa: ["Il polpo si infila nel rubinetto aperto della banca e sbuca al mare. {A} resta col secchio vuoto."],
        ferito: ["Il polpo abbraccia {A} per la vittoria e stacca le ventose con calma: faccia piena di pois."],
        male: ["Il polpo si affeziona e vuole {A} accanto alla vasca giorno e notte. Sedia sdraio, e tanti saluti."]
      },
      trappola: {
        ok: ["Il polpo svita il lucchetto come un barattolo di pomodoro, e rinfresca {A} con uno spruzzo gentile.",
          "Il polpo tira le leve con sei braccia e con le altre due fa a {A} un massaggio alle spalle. Si riparte. ¦ Otto stelle su otto."],
        scappa: ["Il polpo trova stretto il secchio e trasloca tra i pesci rossi. {A} porta il mangime la domenica."],
        ferito: ["Il polpo si spaventa a metà salvataggio e spara inchiostro addosso a {A}: nero fino ai lacci."],
        male: ["Il polpo chiede a {A} acqua fresca ogni ora. Tra un secchio e l'altro il mantello diventa uno straccio."]
      } },
    "La Scimmietta Dispettosa": { tag: "",
      rapina: {
        ok: ["La scimmietta ruba le chiavi del furgone ai ladri, che restano a piedi in mezzo alla piazza: {A} li ferma.",
          "La scimmietta sfila i cappelli ai ladri e si vedono le facce: {A} li chiama per nome uno a uno."],
        scappa: ["La scimmietta ruba al capo dei ladri un biglietto per le Canarie e sale sull'aereo. {A} resta senza banane."],
        ferito: ["La scimmietta ruba anche a {A}: prende la maschera, ci infila una banana dentro e la rende appiccicosa."],
        male: ["La scimmietta ruba il mantello e lo porta in cima a un platano. Ha l'aria felice: {A} non ha cuore di salire."]
      },
      trappola: {
        ok: ["La scimmietta infila la zampa tra le sbarre del carceriere, gli sfila la chiave e {A} rimedia una banana.",
          "La scimmietta rosicchia il nodo della rete, poi pettina {A} con grande serietà: mai stati così bene. ¦ Senza nemmeno chiedere la mancia."],
        scappa: ["La scimmietta apre a {A} e pure al pappagallo di guardia: i due fanno coppia in un numero da piazza."],
        ferito: ["La scimmietta cerca la chiave nei capelli di {A}: tira ciuffo per ciuffo e lascia un nido."],
        male: ["Dal giorno della gabbia la scimmietta non molla più {A}: spulciature sul divano tutto il pomeriggio."]
      } },
    "La Guardia della Regina": { tag: "",
      rapina: {
        ok: ["La guardia sta immobile davanti al museo: i ladri si fanno il selfie con lei e {A} li acchiappa. ¦ Sorridete.",
          "Scocca mezzogiorno, cambio della guardia: la marcia travolge i ladri e li spinge dritti da {A}."],
        scappa: ["La guardia sente che a Londra c'è un turno scoperto, saluta {A} senza muovere le labbra e parte."],
        ferito: ["La guardia si volta di scatto col colbacco in testa e spazza via {A}: pelo in bocca e starnuti."],
        male: ["La guardia chiede a {A} di fare il turno di notte. Stare immobili è un sogno: mai più corse."]
      },
      trappola: {
        ok: ["La guardia, immobile da tre ore accanto alla gabbia, scatta al cambio: un colpo di tacco e {A} è fuori. ¦ Puntuale come un orologio.",
          "La guardia apre la gabbia con un movimento preciso e offre a {A} un tè delle cinque con i biscotti."],
        scappa: ["Il carceriere la mette di piantone alla porta, e la guardia obbedisce: {A} non riesce a smuoverla."],
        ferito: ["La guardia copre {A} col colbacco per la fuga: ci sta dentro tutta la testa e non viene più via."],
        male: ["La guardia libera {A} e squadra il costume senza muovere un muscolo. La figuraccia è tale che si smette."]
      } },
    "Il Telecronista": { tag: "r",
      rapina: {
        ok: ["Il telecronista urla «il ladro numero due va a sinistra!»: {A} si piazza a sinistra e lo prende al volo.",
          "«Replay!» urla il telecronista: i ladri tornano indietro a rifare il colpo, in braccio a {A}."],
        scappa: ["Il telecronista vende la cronaca a una radio brasiliana e finisce a commentare il Carnevale. Senza {A}."],
        ferito: ["Il telecronista grida «GOL!» all'arresto, nell'orecchio di {A}: da quel lato si sente solo fischio."],
        male: ["Il telecronista manda la moviola di ogni inciampo di {A}. La città ride: meglio tifare dal divano."]
      },
      trappola: {
        ok: ["Il telecronista commenta la gabbia così: «sbarra debole in basso a destra». {A} ci prova ed esce.",
          "Il telecronista urla sopra la musica d'attesa e il carceriere scappa: {A} si rianima a pieno volume."],
        scappa: ["«Pubblicità!» urla il telecronista a metà salvataggio, e la linea passa a Milano. {A} non lo sente più. ¦ Consigli per gli acquisti."],
        ferito: ["Il telecronista tira la rete gridando il conto alla rovescia: all'uno molla, e {A} atterra sul sedere."],
        male: ["Il telecronista libera {A} e chiede un commento tecnico. Il commento piace: da oggi si sta in cabina."]
      } },
    "Il Contorsionista": { tag: "",
      rapina: {
        ok: ["Il contorsionista si fa chiudere nel sacco dei gioielli e salta fuori in faccia al capo: {A} lo prende.",
          "Il contorsionista si annoda intorno alle caviglie dei ladri e restano fermi finché arriva {A}."],
        scappa: ["Il contorsionista trova una cassetta di sicurezza comodissima e butta la chiave. {A} bussa, niente."],
        ferito: ["Il contorsionista insegna a {A} a passare dal buco della porta: esce solo metà, con la schiena a S."],
        male: ["Il contorsionista resta annodato dopo la rapina. Sciogliere quel groviglio porta via a {A} tutta la carriera."]
      },
      trappola: {
        ok: ["Il contorsionista passa tra le sbarre, pesca la chiave dal carceriere e a {A} scrocchia pure il collo.",
          "Il contorsionista si infila nella rete, scioglie il nodo dall'interno e {A} esce stiracchiandosi."],
        scappa: ["La gabbia è proprio della sua misura: il contorsionista ci prende casa e {A} porta la pianta in regalo."],
        ferito: ["Il contorsionista fa passare {A} tra le sbarre alla sua maniera: braccia e gambe scambiate di posto."],
        male: ["Il contorsionista chiede a {A} di reggergli un piede. Il numero piace tanto che si va avanti in piazza."]
      } },
    "Il Criceto": { tag: "",
      rapina: {
        ok: ["Il criceto si infila nel sacco, riempie le guance di anelli e li rovescia in mano a {A}.",
          "Il criceto corre sulla ruota dell'allarme finché suona: i ladri fuggono a mani vuote da {A}."],
        scappa: ["Il criceto si innamora del cracker della cassiera, molla {A} e si trasferisce nel cassetto."],
        ferito: ["Il criceto si nasconde nel costume di {A}, che per un'ora balla il solletico a bocca aperta."],
        male: ["Il criceto si addormenta in mano a {A}: non ci si può muovere. Dopo tre giorni, addio mantello."]
      },
      trappola: {
        ok: ["Il criceto rosicchia la rete un nodo alla volta, con due pause pranzo: all'alba {A} è fuori.",
          "Il criceto passa tra le sbarre, svuota le guance e regala a {A} un seme e la chiave."],
        scappa: ["Il criceto libera {A}, poi scopre i tubi delle fogne: un parco giochi senza uscita."],
        ferito: ["Il criceto finisce la rete, poi passa al mantello di {A}, che di sicuro era più buono."],
        male: ["Il criceto apre la gabbia e pretende una ruota più grande: {A} apre un negozio di animali per pagarla."]
      } },
    "Il Vicino Impiccione": { tag: "",
      rapina: {
        ok: ["Il vicino ha il binocolo e la targa del furgone già segnata da martedì. {A} aspetta i ladri al garage.",
          "Il vicino attacca bottone col palo e gli chiede dei suoi parenti. Il poveretto piange e {A} entra."],
        scappa: ["Il vicino vede il sindaco ricevere pacchi strani, molla {A} e si trasferisce proprio di fronte."],
        ferito: ["Il vicino tira il vaso di basilico ai ladri, sbaglia mira e finisce in testa a {A}."],
        male: ["Il vicino urla dal balcone il vero nome di {A}. Tutti vogliono favori: basta, si chiude."]
      },
      trappola: {
        ok: ["Il vicino ha spiato dove il cattivo nasconde la chiave: apre la gabbia e riporta {A} a casa in vestaglia.",
          "Appoggiando un bicchiere al muro, il vicino sente il codice. {A} esce e riceve pure un caffè corretto."],
        scappa: ["Il vicino libera {A}, poi nota che dal palazzo di fronte si spia meglio e compra casa là."],
        ferito: ["Il vicino libera {A} dopo venti minuti di pettegolezzi: gambe piene di formiche, cammina da fenicottero."],
        male: ["Il vicino porta al bar le foto di tutte le figuracce di {A}. Meglio passare alla briscola."]
      } },
    "Il Cugino col Monopattino": { tag: "",
      rapina: {
        ok: ["Il cugino arriva in monopattino, finisce le pile e si ferma sul piede del capo: {A} fa il resto.",
          "Il cugino suona il campanellino: i ladri si spostano per cortesia e lasciano il sacco a {A}."],
        scappa: ["Il cugino trova un monopattino più veloce e sfreccia via, senza {A} e senza salutare."],
        ferito: ["Il cugino frena con la scarpa di {A}: piede a panino e saltelli fino a casa."],
        male: ["Il cugino propone a {A} di consegnare pizze insieme. Stipendio vero, tute vere, niente rapine."]
      },
      trappola: {
        ok: ["Il cugino arriva dopo tre «cinque minuti», lega la rete al monopattino e la strappa: {A} è fuori.",
          "Il cugino porta il suo caricabatterie, frigge il lucchetto e offre a {A} un passaggio."],
        scappa: ["Il cugino libera {A} e parte per Barcellona: dice che torna martedì, dal 2019."],
        ferito: ["Il cugino carica {A} in due sul monopattino, si parte in discesa: un capitombolo nella siepe."],
        male: ["Il cugino arriva con sei ore di ritardo. {A} intanto ha letto un libro e vuole fare l'università."]
      } },
    "Il Fan Numero Uno": { tag: "",
      rapina: {
        ok: ["Il fan urla il nome di {A} così forte che i ladri si girano a cercare la star. Porta chiusa, presi.",
          "Il fan mostra ai ladri il suo album di {A}, novecento foto. Si annoiano, si addormentano: presi."],
        scappa: ["Il fan vede un eroe col mantello più bello, cambia maglietta davanti a {A} e lo segue via."],
        ferito: ["Il fan si lancia su {A} per un selfie in piena rapina: risultato, un torcicollo."],
        male: ["Il fan si porta via per la collezione il costume di {A}. In pigiama non si salva nessuno: stop."]
      },
      trappola: {
        ok: ["Il fan ha studiato ogni trappola di {A} su un quaderno: sa la leva, la tira e sventola lo striscione.",
          "Il fan intona un coro su misura e avvolge {A} nello sciarpone: che carica, la rete salta."],
        scappa: ["Il fan libera {A}, ottiene l'autografo, lo vende e apre un negozio di cimeli a Rimini. Fine."],
        ferito: ["Il fan taglia la rete e anche un ciuffo di {A}, ricordo per la bacheca: buco in testa a moneta."],
        male: ["Il fan dice che {A} era meglio prima, «più umile». Detto fatto: posto alle poste e niente mantello."]
      } },
    "La Tartaruga": { tag: "",
      rapina: {
        ok: ["La tartaruga attraversa la porta così piano che i ladri aspettano educati. Intanto arriva {A}.",
          "La tartaruga fa da sgambetto col guscio: il capo vola sui cuscini e {A} recupera il sacco."],
        scappa: ["La tartaruga vede una lattuga gigante al mercato e lascia {A} per raggiungerla. Arriverà a marzo."],
        ferito: ["{A} inciampa nella tartaruga in piena corsa e perde la voce per il lamento che fa."],
        male: ["La tartaruga insegna a {A} la calma. Ce n'è così tanta che il mantello non si stacca più dal chiodo."]
      },
      trappola: {
        ok: ["La tartaruga arriva dopo nove ore, mette il guscio tra le pareti e {A} passa. ¦ Puntuale.",
          "La tartaruga morde la corda con calma infinita, poi appoggia la testa sulla mano di {A}."],
        scappa: ["La tartaruga libera {A}, poi parte per il letargo e nessuno sa dove si sia messa."],
        ferito: ["La tartaruga chiede di essere portata via: {A} la trasporta per sei piani, schiena a pezzi."],
        male: ["La tartaruga è così lenta che {A} fa amicizia col carceriere e apre con lui una bocciofila."]
      } },
    "Il Fratellino": { tag: "",
      rapina: {
        ok: ["Il fratellino chiede «perché?» ai ladri duecento volte. Crollano in ginocchio e {A} riprende i soldi.",
          "Il fratellino sparge i mattoncini sul pavimento del museo: i ladri scalzi urlano e {A} li prende."],
        scappa: ["Il fratellino trova in banca le figurine mancanti, molla {A} e apre un traffico a tempo pieno."],
        ferito: ["Il fratellino aiuta con lo yo-yo, sbaglia ladro e centra il naso di {A}: un peperone."],
        male: ["Il fratellino spiffera tutto a mamma. {A} è in punizione fino a nuovo ordine, il mantello sequestrato."]
      },
      trappola: {
        ok: ["Il fratellino passa tra le sbarre, fa linguaccia al guardiano e tira la leva. Poi dà a {A} una caramella.",
          "Il fratellino minaccia di raccontare il segreto del guardiano a sua mamma: gabbia aperta, {A} raggiante."],
        scappa: ["Il fratellino libera {A}, poi scopre il calcio e da domani ha allenamento tutti i giorni, per sempre."],
        ferito: ["Il fratellino morde la rete e, per errore, anche l'orecchio di {A}: restano i dentini."],
        male: ["Il fratellino vuole il mantello in cambio della chiave. {A} paga: ora l'eroe di casa è lui."]
      } },
    "L'Aspirapolvere Robot": { tag: "",
      rapina: {
        ok: ["L'aspirapolvere robot risucchia la mappa dei ladri, poi i lacci delle scarpe. {A} li raccoglie.",
          "L'aspirapolvere finisce tra le gambe del capo ladro, che cade sul divano: {A} si riprende il sacco."],
        scappa: ["L'aspirapolvere scopre i tappeti della banca, ci perde la testa e non torna più da {A}."],
        ferito: ["L'aspirapolvere risucchia il mantello di {A}, ancora agganciato al collo. Tosse per un giorno."],
        male: ["L'aspirapolvere pulisce così bene che {A} si mette a fare le pulizie a domicilio. Fattura vera."]
      },
      trappola: {
        ok: ["L'aspirapolvere sbatte per la ventesima volta sul bottone rosso: la gabbia si alza e {A} esce.",
          "L'aspirapolvere mangia tutte le briciole di colla, lucida il pavimento e {A} cammina fuori."],
        scappa: ["L'aspirapolvere libera {A}, poi sbaglia strada verso la base e tira dritto fino in Svizzera."],
        ferito: ["L'aspirapolvere aspira la rete con dentro un ciuffo di capelli di {A}: pettinatura a scacchi."],
        male: ["L'aspirapolvere si incastra accanto a {A}: il suo ronzio concilia il sonno e la carriera finisce in pisolino."]
      } },
    "Il Pesce Rosso": { tag: "",
      rapina: {
        ok: ["{A} mostra ai ladri il pesce che li fissa senza battere ciglio. Si vergognano e posano i sacchi.",
          "Il pesce salta nella boccia e schizza il quadro elettrico: buio in banca, e {A} chiude la porta dall'esterno."],
        scappa: ["Il pesce rosso vede l'acquario di lusso della gioielleria e si rifiuta di uscirne. {A} porta via la boccia."],
        ferito: ["{A} insegue i ladri con la boccia in mano e inciampa: si ritrova un calzino pieno d'acqua e il raffreddore."],
        male: ["Il pesce rosso sbadiglia in bolle davanti a {A}. Messaggio chiaro: basta ronde, solo acquari."]
      },
      trappola: {
        ok: ["La boccia fa da lente, il sole brucia la corda e {A} si sente un genio. Il pesce applaude con la coda.",
          "Il pesce schizza acqua sulla colla finché cede. Poi fa le bolle come idromassaggio per i piedi di {A}."],
        scappa: ["Il pesce, liberato {A}, scivola nello scarico verso il mare aperto. Saluta con la pinna."],
        ferito: ["Il pesce salta fuori per aiutare, {A} si sbraccia per riacchiapparlo: dito gonfio come un würstel."],
        male: ["In gabbia {A} si confida col pesce per ore. Scopre il piacere del silenzio e apre un negozio di acquari."]
      } },
    "Il Nonno col Bastone": { tag: "",
      rapina: {
        ok: ["Il nonno spiega ai ladri come si faceva una rapina ai suoi tempi: dopo un'ora si arrendono a {A}.",
          "Il nonno allunga il bastone e aggancia il sacco dal manico: lo consegna a {A} con una caramella."],
        scappa: ["Il nonno scopre un cantiere davanti alla banca, si ferma a guardare e {A} può scordarselo."],
        ferito: ["Il nonno fa roteare il bastone e aggancia il piede di {A}: un volo sui sacchi della spazzatura."],
        male: ["Il nonno insegna a {A} le bocce. Si vince una coppa di plastica e il costume finisce nell'armadio."]
      },
      trappola: {
        ok: ["Il nonno infila il bastone nella serratura, borbotta, gira: fuori {A} trova il panino con la frittata.",
          "Il nonno racconta la sua vita alle pareti che si stringono: si fermano dalla noia e {A} esce."],
        scappa: ["Il nonno libera {A} e va alle terme con una signora conosciuta in coda alla posta."],
        ferito: ["Il nonno scioglie la colla con la sua pomata per le ginocchia: {A} puzza di canfora una settimana."],
        male: ["Il nonno libera {A} e propone un grappino al circolo. Dopo la terza briscola, niente più tetti."]
      } },
    "Il Coinquilino sul Divano": { tag: "",
      rapina: {
        ok: ["Il coinquilino ordina venti pizze in banca: i fattorini bloccano l'uscita e {A} raccoglie i ladri.",
          "Il coinquilino lancia la ciabatta senza alzarsi: centra l'allarme, chiude le saracinesche e {A} festeggia."],
        scappa: ["Il coinquilino si alza, vede la poltrona del direttore di banca, saluta {A} e non si schioda più."],
        ferito: ["Il coinquilino telecomanda {A} dal divano: «a sinistra!». Era destra. Naso stampato sulla porta blindata."],
        male: ["Il coinquilino fa spazio sul divano durante la rapina. {A} si siede un attimo. È ancora lì."]
      },
      trappola: {
        ok: ["Il coinquilino arriva in ciabatte, si siede sulla leva per riposare e la gabbia si apre. Offre pizza a {A}.",
          "La stanza si stringe: lui ci mette il divano di traverso. Ci dormono sopra in due e {A} si sveglia al meglio."],
        scappa: ["Il coinquilino libera {A}, poi trova un lavoro. Nessuno ci crede, ma trasloca davvero."],
        ferito: ["Il coinquilino trasporta {A} fuori sul divano e molla la presa sulle scale: osso sacro in festa."],
        male: ["Il coinquilino arriva tardi col bollo dell'affitto. {A}, al verde, vende il mantello e fa il rider."]
      } },
    "L'Amico Immaginario": { tag: "",
      rapina: {
        ok: ["{A} parla col suo amico immaginario a voce alta: i ladri si spaventano e posano il sacco.",
          "L'amico immaginario conta fino a dieci: {A} chiude gli occhi, si calma e gira la chiave in tempo."],
        scappa: ["L'amico immaginario trova un bambino più simpatico e saluta {A} con la manina invisibile."],
        ferito: ["L'amico immaginario giura che la vetrata è aperta: {A} ci stampa il naso correndo."],
        male: ["L'amico immaginario convince {A} ad aprire un bar per due. Il secondo sgabello è sempre libero."]
      },
      trappola: {
        ok: ["L'amico immaginario ricorda a {A} dove sta la forcina in tasca: serratura aperta, pacca sulla spalla.",
          "L'amico immaginario canta la sigla preferita di {A}, che prende coraggio e scuote la rete fino a romperla."],
        scappa: ["L'amico immaginario libera {A} con un'idea e poi annuncia che va a fare l'amico vero."],
        ferito: ["L'amico immaginario dice «spingi pure»: la colla era vera e {A} ci lascia una scarpa."],
        male: ["L'amico immaginario è così di compagnia che {A} resta in gabbia a chiacchierare e lascia perdere."]
      } },
    "Il Piccione di Piazza": { tag: "",
      rapina: {
        ok: ["Il piccione cammina sul pulsante dell'allarme in cerca di briciole. Saracinesche giù, {A} trionfa.",
          "Il piccione molla un ricordino sul visore del capo ladro: non vede più, gira in tondo e {A} lo prende."],
        scappa: ["Il piccione trova in pasticceria un pavimento di briciole e si sistema per la pensione. Ciao, {A}."],
        ferito: ["Il piccione si spaventa e spicca il volo tra i capelli di {A}: piume in testa come un copricapo."],
        male: ["Il piccione lascia a {A} un messaggio con la zampa: «basta». Si obbedisce al piccione e si apre un bar."]
      },
      trappola: {
        ok: ["Il piccione becca il nodo della rete convinto sia pane. La rete si apre e {A} ride fino a star bene.",
          "Il piccione ruba le chiavi scambiandole per grissini e le molla in mano a {A}. Poi tuba per consolare."],
        scappa: ["Il piccione libera {A}, poi vede una statua nuova in piazza ed è amore. Non si stacca più."],
        ferito: ["Il piccione fa il nido in testa a {A} per festeggiare la fuga: uova, e guai a muoversi."],
        male: ["Il piccione prende il posto di {A} in gabbia e tuba beato. Che invidia: si compra una sdraio e basta."]
      } },
    "Il Rapper Esordiente": { tag: "r",
      rapina: {
        ok: ["Il rapper improvvisa una rima sul capo dei ladri: lui piange, lascia il sacco e {A} lo prende.",
          "Il rapper vende ai ladri il suo cd: per cercare il resto posano il bottino ai piedi di {A}."],
        scappa: ["Il rapper finisce nel video di una banca online, diventa famoso e non richiama {A}."],
        ferito: ["Il rapper urla «mani in alto» nell'orecchio di {A}: per un giorno si sente solo «yo»."],
        male: ["Il rapper chiede a {A} di fargli da manager. Tanti contratti, pochissimi tetti: si chiude lì."]
      },
      trappola: {
        ok: ["Il rapper mette il volume al massimo, il basso fa saltare il lucchetto e {A} esce a tempo.",
          "Il rapper dedica a {A} un pezzo in gabbia: con la carica giusta si strappa la rete."],
        scappa: ["Il rapper libera {A} e parte in tour: tre date, una a Molfetta."],
        ferito: ["Il rapper libera {A} dopo diciotto strofe: la testa pulsa fino a domani."],
        male: ["Il rapper canta di {A} in gabbia e il pezzo va virale. Con quella figura, si cambia lavoro."]
      } },
    "Il Gatto Dormiglione": { tag: "",
      rapina: {
        ok: ["Il gatto dorme sul tasto dell'allarme. Nessuno osa spostarlo, i ladri aspettano e {A} li cattura.",
          "Il gatto si sveglia, butta un vaso dal bancone con la zampa e il capo ladro inciampa. {A} chiude."],
        scappa: ["Il gatto trova in banca il termosifone più caldo del mondo e si trasferisce lì. {A} chiama invano."],
        ferito: ["Il gatto si risveglia di botto e si arrampica sulla schiena di {A}: graffi lunghi come binari."],
        male: ["Il gatto fa le fusa sul petto di {A} in mezzo alla rapina. Impossibile alzarsi: carriera finita."]
      },
      trappola: {
        ok: ["Il gatto entra nella gabbia per dormire, sposta la leva con la coda e scalda i piedi di {A}. Libertà.",
          "Il gatto rosicchia un solo filo, quello giusto, sbadiglia e fa le fusa: {A} si rimette al volo."],
        scappa: ["Il gatto libera {A}, poi una signora col prosciutto lo porta a casa. Non si volta nemmeno."],
        ferito: ["Il gatto sputa una palla di pelo sul tasto giusto, ma {A} ci scivola sopra: sedere a fisarmonica."],
        male: ["Il gatto si addormenta addosso a {A}: tre giorni di pisolino in gabbia e la vocazione è finita."]
      } },
    "Il Manichino": { tag: "",
      rapina: {
        ok: ["Il manichino in vetrina sembra una guardia: i ladri alzano le mani e {A} gli toglie il sacco.",
          "Al manichino si stacca un braccio, che finisce tra i piedi dei ladri: {A} recupera il bottino."],
        scappa: ["Il manichino viene preso da un atelier di Milano: ora sfila e non guarda più {A}."],
        ferito: ["Il manichino si butta di peso su {A} per l'emozione: resta la forma del suo naso di plastica in fronte."],
        male: ["{A} e il manichino restano in vetrina per non farsi vedere. Il negozio li assume entrambi."]
      },
      trappola: {
        ok: ["Il manichino infila una gamba tra le pareti, che si bloccano: {A} esce e gli mette un cappello.",
          "{A} usa la mano del manichino come leva, la gabbia si apre e il manichino resta col pollice su."],
        scappa: ["Il manichino apre la gabbia a {A}, poi un sarto innamorato se lo porta a casa per sempre."],
        ferito: ["Il manichino presta a {A} i suoi vestiti per uscire dalla colla: erano taglia bambino."],
        male: ["{A} resta così immobile accanto al manichino che scopre la vocazione: artista di strada."]
      } },
    "La Suocera del Quinto Piano": { tag: "",
      rapina: {
        ok: ["La suocera dice al capo ladro che il sacco è chiuso male e che è sciupato. Lui piange, {A} incassa.",
          "La suocera rotea la borsa con dentro tre teglie di lasagne: i ladri si fermano, affamati. {A} li lega."],
        scappa: ["La suocera trova nel direttore di banca un genero migliore, saluta {A} e va da lui ogni domenica."],
        ferito: ["La suocera aggiusta il costume di {A} davanti ai ladri col filo e la saliva: ora punge in ogni angolo."],
        male: ["La suocera urla: «{A} con quella tutina in giro?». Si passa al maglione e si resta a casa."]
      },
      trappola: {
        ok: ["La suocera passa il dito sulla gabbia, trova polvere e il guardiano apre per pulire. {A} scappa felice.",
          "Dalla borsa esce un brodo ancora caldo, poi il tronchese. {A} mangia, si libera e non fa domande."],
        scappa: ["La suocera libera {A}, poi parte in crociera col guardiano. È amore, ed è definitivo."],
        ferito: ["Liberata la rete, la suocera attacca con un'ora di consigli a {A}: orecchie che fischiano per due giorni."],
        male: ["La suocera lo dice chiaro: «Cercati un lavoro vero». {A} lo trova al catasto e sta benissimo."]
      } },
    "Il Clown delle Feste": { tag: "",
      rapina: {
        ok: ["Il clown spruzza acqua col fiore in faccia al capo ladro: un secondo di buio e {A} ha il sacco.",
          "Il clown si mette le scarpe lunghe in mezzo alla porta: i ladri inciampano e {A} ringrazia."],
        scappa: ["Il clown viene assunto alla festa del capo dei ladri e va: paga doppia, addio {A}."],
        ferito: ["Il clown lancia la torta ai ladri e centra {A}, che ha ancora panna nelle orecchie."],
        male: ["Il clown presta a {A} il naso rosso. Sta troppo bene: da oggi si fanno compleanni."]
      },
      trappola: {
        ok: ["Il clown piega un palloncino a forma di chiave, funziona, e regala a {A} anche un cagnolino gonfio.",
          "Il clown riempie la stanza di palloncini fino a tenere ferme le pareti: {A} esce saltellando."],
        scappa: ["Il clown libera {A}, si toglie il naso e apre uno studio da commercialista."],
        ferito: ["Il clown gonfia un palloncino in faccia a {A} e scoppia: fischio nelle orecchie."],
        male: ["Il clown libera {A} davanti a una festa intera che ride. Con la maschera così, meglio smettere."]
      } },
    "La Gallina": { tag: "r",
      rapina: {
        ok: ["La gallina depone un uovo sulla scala della banca: il ladro ci scivola e {A} ferma tutti.",
          "La gallina fa coccodè nel caveau e l'eco sveglia tutto il quartiere: i ladri si arrendono a {A}."],
        scappa: ["La gallina cova il diamante più grosso e non si muove più: il gioielliere la tiene, ciao {A}."],
        ferito: ["La gallina scambia il bottone del costume di {A} per un chicco e lo becca: si apre tutto il davanti."],
        male: ["La gallina cova il mantello di {A} e nascono tre pulcini. Niente da fare: si diventa allevatori."]
      },
      trappola: {
        ok: ["La gallina becca la corda un colpo alla volta, poi depone un uovo fresco per {A}: proteine e via.",
          "La gallina entra starnazzando, il guardiano la insegue fuori e lascia aperto. {A} esce col morale alle stelle."],
        scappa: ["La gallina libera {A} e poi incontra un gallo dai colori pazzeschi. Va a vivere in cascina."],
        ferito: ["La gallina sbatte le ali per aiutare e le piume finiscono nel naso di {A}: starnuti fino a sera."],
        male: ["La gallina trasforma il costume di {A} in nido. Non si discute: da oggi solo tute da ginnastica."]
      } },
    "Il Venditore di Ombrelli": { tag: "",
      rapina: {
        ok: ["Il venditore apre venti ombrelli sulla porta: i ladri restano incastrati e {A} prende il bottino.",
          "Il venditore aggancia col manico la caviglia del ladro, che scivola sul sacco di {A}."],
        scappa: ["Scoppia un temporale in un'altra città: il venditore molla {A} e ci corre. Affari."],
        ferito: ["Il venditore apre l'ombrello in faccia a {A}: una stecca e il costume ha un buco."],
        male: ["Il venditore cerca un socio per i giorni di pioggia. {A} firma: cinque euro a ombrello, zero droni."]
      },
      trappola: {
        ok: ["Il venditore sbuca dal nulla, pianta un ombrello tra le pareti e offre a {A} l'ultimo, gratis.",
          "Il venditore sfila il chiavistello col manico e copre {A} dalla colla che cola: asciutti entrambi."],
        scappa: ["Il venditore libera {A}, poi spunta il sole e lui va a vendere occhiali a Rimini."],
        ferito: ["L'ombrello da cinque euro si rivolta contro vento e si porta via il mantello di {A}."],
        male: ["Il venditore chiede cinque euro per ogni sbarra piegata. Per pagare, {A} va a lavorare."]
      } },
    "Lo Scoiattolo": { tag: "",
      rapina: {
        ok: ["Lo scoiattolo ruba il sacco ai ladri e lo seppellisce. {A} scava dove indica la coda: c'è tutto.",
          "Lo scoiattolo lancia ghiande dal lampadario del museo, una dopo l'altra, finché i ladri scappano da {A}."],
        scappa: ["Lo scoiattolo trova noci pregiate nelle cassette di sicurezza, saluta {A} e apre un conto."],
        ferito: ["Lo scoiattolo nasconde una noce nel costume di {A}, che ci si siede sopra in piena corsa. Ahia."],
        male: ["Lo scoiattolo spiega a {A} che accumulare ghiande rende più che salvare. Si apre un salvadanaio."]
      },
      trappola: {
        ok: ["Lo scoiattolo rosicchia la rete in dodici secondi, poi porge a {A} la sua ghianda migliore. Commovente.",
          "Lo scoiattolo entra dal condotto, ritrova la chiave che aveva seppellito e libera {A}, che ride di gusto."],
        scappa: ["Lo scoiattolo libera {A}, poi vede un parco intero senza cani e ci si trasferisce. La coda saluta."],
        ferito: ["Lo scoiattolo rosicchia la rete e, per foga, anche la cintura di {A}: pantaloni alle caviglie."],
        male: ["Lo scoiattolo convince {A} ad andare in letargo fino a marzo. Al risveglio, il mantello è un ricordo."]
      } },
    "Il Riccio": { tag: "",
      rapina: {
        ok: ["Il riccio si mette sul sedile dei ladri: saltano tutti fuori dal furgone, in braccio a {A}.",
          "Il riccio si appallottola sotto la ruota del furgone: pssst, gomma a terra, e {A} raggiunge i ladri a piedi."],
        scappa: ["Il riccio trova dietro la banca un cespuglio con una riccia dentro. Fine del servizio: {A} applaude."],
        ferito: ["Il riccio salta tra le braccia di {A} per festeggiare la cattura: mani a puntini per una settimana."],
        male: ["Il riccio si chiude a palla davanti ai ladri. {A} lo imita nel letto, e da lì non esce più: eroismo finito."]
      },
      trappola: {
        ok: ["Il riccio entra tra le sbarre, preme il bottone rosso col musetto e poi dorme in grembo a {A}: pace totale.",
          "La gabbia è gonfiabile: il riccio ci si appoggia, quella fa pffff e {A} esce rimbalzando."],
        scappa: ["Il riccio libera {A}, poi si addormenta per il letargo nel mantello. Ci risentiamo a primavera, forse."],
        ferito: ["Il riccio spinge via la rete rotolando sul sedere di {A}: stare sulle sedie diventa un'impresa."],
        male: ["Il riccio libera {A} e indica un giardino. Basta un'occhiata: orto, annaffiatoio e telefono spento."]
      } },
    "Le Formiche": { tag: "",
      rapina: {
        ok: ["Le formiche portano via i gioielli dal sacco dei ladri, uno per uno, in fila fino ai piedi di {A}.",
          "Le formiche salgono nei calzini dei ladri: ridono tanto dal solletico che {A} li lega senza fatica."],
        scappa: ["Le formiche trovano in pasticceria un bignè enorme e traslocano dentro. {A} resta a guardare la fila."],
        ferito: ["Le formiche seguono lo zucchero fin dentro il costume di {A}: prurito fino a venerdì."],
        male: ["Le formiche portano via il mantello di {A} un filo alla volta. Senza, si apre un banco di torroni."]
      },
      trappola: {
        ok: ["Le formiche entrano nel lucchetto, spingono i pernetti e portano a {A} una briciola di biscotto: che forza.",
          "Le formiche masticano la rete a turni mentre fanno il solletico a {A}: si esce ridendo e senza pensieri."],
        scappa: ["Le formiche liberano {A}, poi si mettono in marcia dietro un camion di zucchero e non le si vede più."],
        ferito: ["Le formiche portano via la gabbia a pezzi con {A} dentro: due giorni di mal di mare."],
        male: ["Le formiche liberano {A} e mostrano la vita di gruppo: tutti in fila, merenda alle cinque. Chi torna indietro?"]
      } },
    "Il Primo della Classe": { tag: "",
      rapina: {
        ok: ["«Veramente l'uscita è di là», dice il primo della classe ai ladri. Ci vanno, e di là c'è {A}.",
          "Il primo della classe punta il compasso sulla mappa e prevede l'uscita dei ladri: {A} li aspetta lì col sacco."],
        scappa: ["Il primo della classe corregge i conti della banca, che lo assume. {A} resta senza suggerimenti."],
        ferito: ["Il primo della classe interroga {A} sulla tabellina del 7 in pieno inseguimento: singhiozzo fino a cena."],
        male: ["Il primo della classe consegna a {A} un 3 in eroismo con nota ai genitori. Il mantello finisce nello zaino."]
      },
      trappola: {
        ok: ["Il primo della classe risolve l'enigma sul lucchetto in sette secondi e passa a {A} metà merenda.",
          "«Veramente la colla cede all'acqua calda». La versa col thermos e {A} si stacca senza un graffio."],
        scappa: ["Il primo della classe libera {A}, poi nota un errore di calcolo nella trappola e resta a correggerlo."],
        ferito: ["Il primo della classe calcola male l'uscita dalla rete: {A} ha le ginocchia a X per due giorni."],
        male: ["Il primo della classe libera {A} e regala un libro: «Mestieri più sicuri». Si sceglie il terzo capitolo."]
      } },
    "La Zia che Cucina Troppo": { tag: "",
      rapina: {
        ok: ["La zia entra in banca con tre teglie di lasagne: «Avete mangiato?». I ladri si siedono e {A} li prende.",
          "La zia costringe i ladri al bis e al tris: non riescono più ad alzarsi. {A} passa a raccogliere i sacchi."],
        scappa: ["La zia scopre che il direttore della banca non pranza mai: resta lì a cucinare e saluta {A} dalla finestra."],
        ferito: ["La zia infila a {A} una lasagna extra di ricompensa: il costume si apre sul didietro davanti a tutti."],
        male: ["La zia decide che {A} mangia poco: tre mesi di cura. La tuta non entra più, e va benissimo così."]
      },
      trappola: {
        ok: ["La zia versa sugo sulle sbarre: {A} scivola fuori, poi si fa due cannelloni e torna in forze.",
          "La zia offre alla guardia il tiramisù, quella apre la gabbia per il bis, {A} mangia la sua porzione e rinasce."],
        scappa: ["La zia libera {A}, poi scopre che i tirapiedi saltano il pranzo e si trasferisce da loro."],
        ferito: ["La zia scioglie la rete col minestrone tiepido: {A} sa di cavolo per una settimana."],
        male: ["La zia libera {A} e prepara la cena: dopo sette portate, di alzarsi da tavola non se ne parla più."]
      } },
    "Il Bradipo": { tag: "",
      rapina: {
        ok: ["Il bradipo arriva alla rapina nel giorno esatto, per puro caso, si aggrappa al ladro e {A} recupera i sacchi.",
          "Il bradipo dorme sull'allarme: suona un'ora, i ladri scappano a mani vuote e {A} raccoglie i sacchi."],
        scappa: ["Il bradipo si aggrappa a un bel ramo del giardino della banca. {A} lo chiama: risponderà a Natale."],
        ferito: ["Il bradipo si aggrappa alla gamba di {A} per non cadere e non molla: passeggiata da pirata per giorni."],
        male: ["Il bradipo mostra a {A} la vita lenta: sdraio, tisana, una parola l'ora. Il costume diventa un cuscino."]
      },
      trappola: {
        ok: ["Il bradipo s'addormenta sulla leva della gabbia: la porta si alza e {A} esce dopo un pisolino, in gran forma.",
          "Il bradipo si aggrappa alla corda della rete, pesa piano piano e la fa cedere: {A} atterra senza fretta."],
        scappa: ["Il bradipo libera {A}, poi prova la rete come amaca: comodissima. Da lì non scende più."],
        ferito: ["Il bradipo impiega sei ore a sciogliere il nodo: {A} esce con le gambe addormentate e cammina storto."],
        male: ["Il bradipo abbraccia {A} nella trappola e non molla più. Alla terza ora è chiaro: si vive così."]
      } },
    "L'Assistente Vocale": { tag: "",
      rapina: {
        ok: ["«Chiama la polizia», dice {A}. L'assistente capisce «pizza»: dieci fattorini bloccano l'uscita ai ladri.",
          "L'assistente capisce «luci di Natale» invece di «allarme»: banca illuminata a giorno e {A} becca i ladri."],
        scappa: ["L'assistente si aggiorna durante la rapina, cambia lingua in coreano e va a Seul. {A} saluta il telefono."],
        ferito: ["L'assistente capisce «sparate coriandoli» e spara tutti i colori su {A}: orecchie ancora piene a Natale."],
        male: ["L'assistente legge a tutta la banca le ricerche di {A}: «come si stira un mantello». Si smette."]
      },
      trappola: {
        ok: ["L'assistente capisce «sabbia» invece di «gabbia»: le guardie corrono al mare e {A} esce fischiettando.",
          "L'assistente capisce «sirena» invece di «aiuto»: le guardie scappano e {A} si riposa sulla loro sedia."],
        scappa: ["L'assistente libera {A}, poi qualcuno dice «reset» per scherzo: si dimentica chi è e va in assistenza."],
        ferito: ["L'assistente capisce «stringi» invece di «sciogli»: la rete si tende e {A} resta a forma di salame."],
        male: ["L'assistente apre la gabbia e ordina per {A} duecento cuscini. Arrivano tutti: ci si stende e basta."]
      } },
    "Il Gruppo WhatsApp del Condominio": { tag: "r",
      rapina: {
        ok: ["Il gruppo manda 340 foto dei ladri da ogni finestra: {A} sa anche che calzini portano e li becca subito.",
          "«Chi ha lasciato il furgone nel cortile?»: il condominio scende in ciabatte, i ladri scappano verso {A}."],
        scappa: ["Il gruppo litiga sull'ascensore, butta {A} fuori dalla chat e vota: niente più eroi nel condominio."],
        ferito: ["Il gruppo manda a {A} un vocale di sette minuti in pieno inseguimento: urta il palo ascoltandolo."],
        male: ["Il gruppo pubblica la foto di {A} mentre scivola con 80 faccine che ridono. Meglio amministrare il palazzo."]
      },
      trappola: {
        ok: ["Il gruppo avvisa la signora del terzo piano: scende col passepartout, apre la gabbia e dà a {A} un minestrone.",
          "Duecento messaggi intasano il computer della trappola: si spegne e {A} esce in mezzo ai buongiorno."],
        scappa: ["Il gruppo libera {A}, poi si spacca in due chat per uno zerbino sparito e di eroi non parla più nessuno."],
        ferito: ["Il gruppo libera {A} con la corda del bucato del signor Pino: resta la molletta sul naso tutta la sera."],
        male: ["Il gruppo libera {A} e vota: 212 pollici in su, responsabile delle scale. La scopa batte il mantello."]
      } },
    "Il Ragazzo dei Volantini": { tag: "",
      rapina: {
        ok: ["Il ragazzo lancia mille volantini in faccia ai ladri, che sbattono contro il muro: {A} li raccoglie.",
          "Il ragazzo dà un volantino a ogni ladro: «pizza a 3 euro». Si fermano a leggere e {A} prende il sacco."],
        scappa: ["Il ragazzo legge «cercasi strillone a Londra» e ci va subito. Ne lascia uno a {A}, per ricordo."],
        ferito: ["Il ragazzo infila a {A} trecento volantini nel costume: il peso fa cedere le bretelle."],
        male: ["Il ragazzo passa a {A} il mazzo di volantini e va a pranzo. Il mestiere piace, il mantello resta in borsa."]
      },
      trappola: {
        ok: ["Il ragazzo infila un volantino negli ingranaggi dei muri che si stringono: crac, fermi. {A} passa con calma.",
          "Con un rotolo di volantini fa una leva, apre la gabbia e sventaglia {A}, che si riprende all'istante."],
        scappa: ["Il ragazzo libera {A}, poi un tirapiedi gli chiede i volantini per il sindacato e lo assume come grafico."],
        ferito: ["Il ragazzo incolla i volantini sulla rete e su {A}: per giorni si legge in fronte «sconto 20 per cento»."],
        male: ["Il ragazzo libera {A} e appiccica un volantino: «Cercasi pensionati felici». Ci si presenta subito."]
      } },
    "Il Pensionato dei Cantieri": { tag: "",
      rapina: {
        ok: ["«Io il tunnel lo farei diverso», dice il pensionato. I ladri rifanno il progetto e {A} li prende al tavolo.",
          "Mani dietro la schiena, il pensionato indica la crepa: il furgone ci finisce dentro e {A} lo svuota."],
        scappa: ["Il pensionato scopre un cantiere della metro proprio dietro la banca. Ci resta vent'anni: addio, {A}."],
        ferito: ["Il pensionato consiglia a {A} di saltare «da quella parte». C'era il cemento fresco: stivali di pietra."],
        male: ["Il pensionato commenta la presa di {A}: «così no». Si va in due a guardare gli scavi, per sempre."]
      },
      trappola: {
        ok: ["«Quella sbarra è messa male», dice il pensionato. La tocca, cade, e regala a {A} una caramella.",
          "Il pensionato sa che il muro è cartongesso, ci appoggia il gomito: buco, {A} esce e si fa un caffè con lui."],
        scappa: ["Il pensionato libera {A}, ma la trappola è fatta male e resta lì a dare consigli al Dottor Malumore."],
        ferito: ["Il pensionato insiste «tira di qua!»: la rete si attorciglia e {A} ha i segni a quadretti sul viso."],
        male: ["Il pensionato libera {A} e offre una sedia pieghevole. Il panorama sugli escavatori convince."]
      } },
    "Il Turista Smarrito": { tag: "",
      rapina: {
        ok: ["Il turista apre la mappa gigante davanti ai ladri: ci finiscono dentro come un fagotto e {A} li porta via.",
          "Il turista chiede ai ladri la strada per il Colosseo, qui che non c'è. Discutono per un'ora e {A} li prende."],
        scappa: ["Il turista scopre che il furgone dei ladri va al mare. Ci sale, fa ciao a {A} e non torna."],
        ferito: ["Il turista chiede a {A} una foto col flash in faccia: vede macchie viola per tutto il pomeriggio."],
        male: ["Il turista invita {A} a fare un giro dell'Europa in pullman. Si parte la sera stessa: niente più ronde."]
      },
      trappola: {
        ok: ["Il turista sbuca per sbaglio dal pavimento della gabbia, apre un panino e lo divide con {A}: che energia.",
          "Il turista chiede al guardiano dov'è il bagno, quello apre tutte le porte per mostrargli la strada e {A} esce."],
        scappa: ["Il turista libera {A}, poi scopre nella trappola un passaggio segreto e finisce a fare la guida al castello."],
        ferito: ["Il turista taglia la rete col coltellino da picnic e taglia anche la tracolla di {A}: pantaloni a terra."],
        male: ["Il turista libera {A} chiedendo la strada di casa. A forza di spiegarla, si apre un ufficio turistico."]
      } },
    "La Capra": { tag: "",
      rapina: {
        ok: ["La capra mangia il piano dei ladri proprio mentre lo leggono: girano in tondo finché {A} li raccoglie.",
          "La capra sale sul furgone e rosicchia la corda del bottino: i sacchi scendono in braccio a {A}."],
        scappa: ["La capra trova un millefoglie a tre piani e ci si barrica dentro. {A} la chiama: non risponde."],
        ferito: ["La capra scambia il costume di {A} per lattuga e ne mangia il didietro: spiffero fino a casa."],
        male: ["La capra mangia il mantello di {A} e rutta soddisfatta. Segno del destino: meglio aprire un caseificio."]
      },
      trappola: {
        ok: ["La capra rosicchia la rete nodo dopo nodo, poi fa a {A} da cuscino caldo: pisolino rigenerante.",
          "La capra sale sul tetto della gabbia, bruca il perno e la porta cade: {A} esce fischiettando."],
        scappa: ["La capra libera {A} mangiando il lucchetto, poi decide che il ferro è buono e va a vivere in ferramenta."],
        ferito: ["La capra sfonda la porta a cornate e centra pure il sedere di {A}: per giorni si mangia in piedi."],
        male: ["La capra libera {A}, poi si mangia il costume un pezzo alla volta. Con l'ultimo bottone finisce la carriera."]
      } },
    "L'Operatore del Call Center": { tag: "",
      rapina: {
        ok: ["L'operatore chiama il capo dei ladri: «ha cinque minuti?». Al minuto quaranta {A} chiude il caveau.",
          "L'operatore dice ai ladri «rimanga in linea», musichetta. Aspettano un'ora e {A} li impacchetta con calma."],
        scappa: ["L'operatore vende al direttore della banca tre abbonamenti, diventa responsabile vendite e dimentica {A}."],
        ferito: ["L'operatore infila a {A} l'auricolare e propone il pacchetto famiglia: mal d'orecchio fino a domani."],
        male: ["L'operatore convince {A} a passare al piano «pensionamento totale». Firma al telefono, mantello disdetto."]
      },
      trappola: {
        ok: ["L'operatore chiama il centralino della trappola e disdice la gabbia: {A} esce con un caffè in mano.",
          "L'operatore parla al guardiano finché quello cede la chiave pur di riattaccare. {A} esce con un buono sconto."],
        scappa: ["L'operatore libera {A}, poi riceve la promozione: capoturno a Tirana. Parte con la cuffia."],
        ferito: ["L'operatore fa premere a {A} il tasto due dentro la gabbia: la rete elettrica solletica fino a sera."],
        male: ["L'operatore libera {A} e propone uno sconto sul divano: con la garanzia a vita ci si sdraia e non ci si alza."]
      } },
    "L'Amico Sempre in Ritardo": { tag: "",
      rapina: {
        ok: ["«Sto arrivando!», e a rapina finita l'amico entra col motorino nei ladri che escono: {A} li raccoglie.",
          "L'amico arriva tre ore dopo, con la pizza: i ladri si fermano a mangiare e {A} porta via i sacchi."],
        scappa: ["L'amico dice «arrivo» e parte per la rapina, sbaglia treno e si sposa in Calabria. {A} aspetta ancora."],
        ferito: ["L'amico arriva di corsa a rapina finita e placca {A} scambiandolo per il ladro: occhio lucido e gonfio."],
        male: ["{A} aspetta l'amico davanti alla banca fino a notte, poi sceglie la pensione: almeno quella arriva."]
      },
      trappola: {
        ok: ["L'amico arriva quando la trappola ha già la pila scarica: apre con un dito e porta a {A} il gelato.",
          "L'amico arriva tardi, mangia un panino sulla leva senza guardare e la gabbia si apre. {A} recupera le forze."],
        scappa: ["L'amico libera {A} con due giorni di ritardo, si scusa e torna sotto la doccia. Ne uscirà a Pasqua."],
        ferito: ["L'amico, di fretta, taglia la rete con le forbici del barbiere e {A} esce con la frangia a scalini."],
        male: ["L'amico arriva quando {A} ha già messo tendine e tappeto in gabbia. Si resta: alle ronde penserà un altro."]
      } },
    "La Zanzara": { tag: "",
      rapina: {
        ok: ["La zanzara ronza nell'orecchio del ladro col sacco: si dà uno schiaffo, molla tutto e {A} raccoglie.",
          "La zanzara punge il naso dell'autista dei ladri che sterza nel cespuglio di rose. {A} li aspetta lì."],
        scappa: ["La zanzara punge il direttore della banca, se ne innamora e va a vivere sul suo comodino. Ciao, {A}."],
        ferito: ["La zanzara scambia {A} per un ladro e punge il naso: per tre giorni sembra un peperone."],
        male: ["La zanzara ronza tutta la notte nell'orecchio di {A}: per dormire si va in montagna, per sempre."]
      },
      trappola: {
        ok: ["La zanzara ronza intorno al guardiano: lui si dà uno schiaffo sul bottone, e {A} esce canticchiando.",
          "La zanzara punge il naso a Malumore mentre guarda {A}: lui molla il telecomando e la rete si affloscia."],
        scappa: ["La zanzara libera {A}, poi trova una zanzariera aperta a Venezia e parte per la villeggiatura."],
        ferito: ["La zanzara distrae le guardie, poi punge {A} sul didietro: per tre giorni si mangia in piedi."],
        male: ["La zanzara libera {A} e lascia cento punture d'addio: da oggi c'è tempo solo per grattarsi."]
      } },
    "L'Asino": { tag: "",
      rapina: {
        ok: ["L'asino si pianta sulla porta della banca: i ladri spingono, tirano, pregano. {A} arriva con calma.",
          "L'asino fiuta carote nel sacco dei ladri e lo trascina da {A}, che gliele dà sempre."],
        scappa: ["L'asino punta i piedi davanti alla rapina, poi si avvia da solo per la campagna. Nemmeno {A} può fermarlo."],
        ferito: ["L'asino raglia di trionfo nell'orecchio di {A}, a distanza zero: per ora si parla solo urlando."],
        male: ["L'asino non vuole più muoversi, e {A} non lo abbandona. Si resta sul prato a mangiare panini in due."]
      },
      trappola: {
        ok: ["L'asino punta i piedi e tira la corda al contrario: la gabbia si sfascia, e {A} sale in groppa a riposare.",
          "L'asino raglia così forte nella stanza della musica che l'impianto salta, e {A} torna di buon umore."],
        scappa: ["L'asino si mangia la rete come insalata, poi parte al galoppo dietro un carro di fieno. {A} fa ciao."],
        ferito: ["L'asino afferra coi denti il mantello di {A} e tira: esce la persona, il mantello resta mangiato a metà."],
        male: ["L'asino tira fuori {A} e poi si siede sul mantello. Non si sposta, e una bella vita senza mantello si fa."]
      } },
    "Il Chihuahua": { tag: "r",
      rapina: {
        ok: ["Il chihuahua abbaia furibondo ai ladri grandi il triplo: indietreggiano fino in braccio a {A}. ¦ Due chili di pura furia.",
          "Il chihuahua morde i lacci di tutte le scarpe dei ladri: in fuga cadono in fila e {A} li raccoglie."],
        scappa: ["Il chihuahua trova in banca una borsetta di lusso con signora inclusa, ci entra e a {A} ringhia pure."],
        ferito: ["Il chihuahua, tremante di rabbia, morde il primo polpaccio che vede: era quello di {A}."],
        male: ["Il chihuahua pretende il mantello di {A} come vestitino. Ci sta benissimo: l'eroe in famiglia è lui."]
      },
      trappola: {
        ok: ["Il chihuahua passa sotto le sbarre, abbaia al carceriere che molla le chiavi e {A} riceve una leccatina.",
          "Il chihuahua rosicchia la rete con furia, poi si accoccola sul petto di {A}: scaldino naturale."],
        scappa: ["Il chihuahua si innamora del mastino di guardia e resta a fare il duro. Di {A} non si volta nemmeno."],
        ferito: ["Il chihuahua tira il mantello per liberare {A} e non lo molla più: costume ridotto a canottiera."],
        male: ["Il chihuahua vuole la passeggiata alle sei, alle nove e alle undici. A {A} non resta un'ora libera."]
      } },
    "Il Cacciatore di Autografi": { tag: "",
      rapina: {
        ok: ["Il cacciatore di autografi ferma i ladri: «Nome e cognome, per favore». Firmano, e {A} legge l'album.",
          "Il cacciatore di autografi apre l'album davanti al furgone: il capo firma a lungo e {A} lo prende."],
        scappa: ["Il cacciatore di autografi vede un cantante famoso al bar di fronte e lo rincorre fino a Sanremo. Senza {A}."],
        ferito: ["Il cacciatore di autografi vuole la firma di {A} subito: la penna scoppia e restano le mani blu."],
        male: ["Il cacciatore di autografi strappa la pagina di {A}: era la firma sbagliata. Il mantello finisce nel cassetto."]
      },
      trappola: {
        ok: ["Il cacciatore di autografi chiede la firma al carceriere, che apre la gabbia per scrivere meglio: {A} sfila.",
          "Nella rete il cacciatore di autografi porge la penna che non scrive, poi il temperino: taglia e {A} è fuori."],
        scappa: ["Con la firma del carceriere l'album è completo: il cacciatore di autografi va alle Maldive, senza {A}."],
        ferito: ["Il cacciatore di autografi apre la gabbia dopo venti firme di {A}: crampo feroce alla mano da firma."],
        male: ["Il cacciatore di autografi libera {A} e chiede la biografia a puntate. A dettare si fa sera, ogni sera."]
      } },
    "La Rana": { tag: "",
      rapina: {
        ok: ["La rana salta nel colletto del capo dei ladri, che balla il twist col sacco a terra: {A} lo raccoglie.",
          "La rana gracida come un antifurto dentro il caveau: i ladri scappano nel panico, dritti da {A}. ¦ Non si spegne nemmeno col codice."],
        scappa: ["La rana bacia un ladro, lui diventa un principe e se la porta a palazzo. {A} manda un biglietto."],
        ferito: ["La rana salta per acchiappare il ladro e atterra in faccia a {A}: un bacio viscido lungo un minuto."],
        male: ["La rana porta {A} allo stagno. Tra ninfee e grilli il mantello diventa un cuscino, e si resta là."]
      },
      trappola: {
        ok: ["La rana tira la chiave con la lingua, la porge a {A} e gracida l'applauso di bentornati.",
          "La rana salta in testa al carceriere, che scappa urlando e lascia la gabbia aperta: {A} respira."],
        scappa: ["La trappola ha una vasca di gelatina: la rana la elegge a stagno personale e non bada più a {A}."],
        ferito: ["La rana lancia la lingua per sfilare {A} dalla colla: si porta dietro un orecchio di stoffa del costume."],
        male: ["La rana libera {A} e chiede un bacio. Ne esce un principe che vive di giardinaggio: ci si sposa."]
      } },
    "L'Addetto al Contatore": { tag: "",
      rapina: {
        ok: ["«Contatore!» L'addetto entra in banca, stacca la luce e nel buio i ladri inciampano tra le braccia di {A}. ¦ Nessuno chiede mai il tesserino.",
          "L'addetto legge i numeri ad alta voce nel caveau: i ladri si confondono sulla combinazione e {A} li ferma."],
        scappa: ["L'addetto scopre che la gioielleria consuma troppo, apre un ispettorato e {A} resta al buio."],
        ferito: ["L'addetto stacca la corrente proprio mentre {A} passa nella porta automatica: naso schiacciato."],
        male: ["L'addetto passa la torcia e la tuta a {A}. Entrare nelle case col caffè offerto è troppo bello: fine."]
      },
      trappola: {
        ok: ["«Contatore!» L'addetto spegne la gabbia elettrica e offre a {A} il caffè della signora del terzo piano.",
          "L'addetto stacca l'interruttore della stanza che si stringe: i muri si fermano e {A} riaccende il sorriso."],
        scappa: ["L'addetto scopre un contatore mai letto dal 1987 e ci si accampa. L'uscita {A} la trova senza guida."],
        ferito: ["L'addetto taglia il filo sbagliato del meccanismo: la gabbia si apre, ma {A} ne esce coi capelli dritti."],
        male: ["L'addetto legge a {A} la bolletta di casa: una cifra tale che si rinuncia a tutto, eroismi compresi."]
      } },
    "La Nonna che Fa la Maglia": { tag: "",
      rapina: {
        ok: ["La nonna lancia una rete fatta ai ferri sui ladri, che si impigliano come pesci: {A} li consegna. ¦ Punto basso, mira altissima.",
          "La nonna tende un filo di lana sulla porta della banca: i ladri inciampano e {A} raccoglie i sacchi."],
        scappa: ["La nonna scopre in gioielleria una lana d'oro, si siede a filare e {A} non riesce più a smuoverla."],
        ferito: ["La nonna lega i ladri e, sbadata, cuce anche {A} nello stesso maglione: maniche fino ai piedi."],
        male: ["La nonna regala a {A} un maglione col mantello incorporato, così caldo che nessuno esce più di casa."]
      },
      trappola: {
        ok: ["La nonna sfila le sbarre lavorando coi ferri come maglie, poi mette a {A} la sciarpa e il brodo.",
          "La nonna fa passare un gomitolo tra le sbarre, {A} lo tira e la porta si apre: merendina pronta."],
        scappa: ["«Che silenzio, qui finisco il golfino», dice la nonna sedendosi nella gabbia. {A} aspetta ancora."],
        ferito: ["La nonna scioglie la rete e, per non buttare la lana, disfa pure il costume di {A} fino al gomito."],
        male: ["«Hai mangiato?», dice la nonna. Segue il pranzo, poi la cena, e da quella tavola {A} non si alza."]
      } },
    "Lo Spaventapasseri": { tag: "",
      rapina: {
        ok: ["Lo spaventapasseri sta immobile nel buio del museo: i ladri urlano, mollano tutto e {A} raccoglie. ¦ E non ha nemmeno fatto «buh».",
          "Lo spaventapasseri chiama i corvi, che gracchiano sopra i sacchi: i ladri fuggono, {A} li raccoglie."],
        scappa: ["Un contadino riconosce lo spaventapasseri, lo vuole nell'orto a tempo pieno e {A} agita il fazzoletto."],
        ferito: ["Lo spaventapasseri abbraccia {A} dopo l'arresto, pieno di paglia: prurito senza tregua sotto il costume."],
        male: ["Lo spaventapasseri presta a {A} il cappello di paglia. Con quello si sta benissimo nell'orto, e non si torna."]
      },
      trappola: {
        ok: ["Lo spaventapasseri si presenta di notte: il carceriere molla le chiavi per lo spavento e {A} esce ridendo.",
          "I corvi amici dello spaventapasseri beccano la rete filo per filo: {A} atterra sulla paglia, comodamente."],
        scappa: ["Lo spaventapasseri libera {A}, poi un corvo gli fa la corte e i due vanno a vivere sul tetto della chiesa."],
        ferito: ["Lo spaventapasseri offre il braccio per uscire e si sfila: {A} cade in un mucchio di paglia e starnutisce."],
        male: ["Lo spaventapasseri libera {A} e resta a fare la guardia alla trappola. Stare fermi piace: fermi in due."]
      } },
    "L'Appassionato di Quiz": { tag: "",
      rapina: {
        ok: ["«La accendiamo?» L'appassionato di quiz blocca i ladri alla domanda da un milione e {A} li prende.",
          "L'appassionato di quiz sa che il caveau ha l'apertura temporizzata: aspetta con {A} e i ladri restano fuori."],
        scappa: ["L'appassionato viene chiamato in diretta per il quiz dei sogni, parte in tassì e {A} non lo vede più."],
        ferito: ["L'appassionato fa a {A} una domanda a bruciapelo durante la fuga dei ladri: testa contro il palo."],
        male: ["L'appassionato iscrive {A} a un quiz serale. Si vince un set di pentole, e la cucina chiama."]
      },
      trappola: {
        ok: ["L'appassionato di quiz sa che quella serratura si apre con una forcina girata a sinistra: {A} è fuori.",
          "L'appassionato interroga il carceriere sulla capitale del Perù, quello si confonde, apre e {A} respira. ¦ Era Lima. Non la sapeva."],
        scappa: ["Nella trappola c'è un'enciclopedia in trenta volumi: l'appassionato la legge tutta, e {A} può andare."],
        ferito: ["L'appassionato libera {A} solo dopo venti domande di cultura: mal di testa da campione uscente."],
        male: ["L'appassionato libera {A} e chiede una squadra fissa al bar del mercoledì. I mercoledì diventano tutti."]
      } },
    "Il Palloncino a Forma di Cane": { tag: "",
      rapina: {
        ok: ["Il palloncino scoppia alle spalle dei ladri: credendo a un petardo dei vigili, mollano il sacco a {A}. ¦ Era a forma di bassotto.",
          "Il palloncino fischia sgonfiandosi per la banca: i ladri credono all'allarme e si arrendono a {A}."],
        scappa: ["Il palloncino sfugge dal filo sul tetto della banca, sale tra le nuvole e {A} saluta col braccio alzato."],
        ferito: ["Il palloncino si strofina sul costume di {A} per festeggiare: capelli dritti che attirano i calzini."],
        male: ["Il palloncino scoppia in braccio a {A} davanti a tutti. Si resta a consolarlo con un corso di animazione."]
      },
      trappola: {
        ok: ["Il palloncino scoppia contro il lucchetto, il colpo spaventa il carceriere che apre e {A} ride di cuore.",
          "Il palloncino si carica di elettricità, attira la rete come un calzino e {A} sbuca fuori di buon umore."],
        scappa: ["Il palloncino libera {A} ma il vento della finestra se lo porta: ultima notizia da un matrimonio a Cuneo."],
        ferito: ["Il palloncino si gonfia nella gabbia finché le sbarre si piegano: {A} esce schiacciato come una piadina."],
        male: ["Il palloncino libera {A} e vuole una famiglia: giorni a gonfiare cuccioli, e il mantello si dimentica."]
      } },
    "Il Pavone": { tag: "r",
      rapina: {
        ok: ["Il pavone apre la ruota davanti ai ladri, che restano a bocca aperta, e {A} sfila loro i sacchi. ¦ Modestamente.",
          "Il pavone lancia il suo urlo tremendo nel museo: i ladri saltano per aria, {A} li raccoglie in fretta."],
        scappa: ["Il pavone si vede nella vetrina della gioielleria, si innamora a prima vista e da lì {A} non lo stacca."],
        ferito: ["Il pavone apre la ruota sotto il naso di {A}: piume in faccia e una serie di starnuti senza fine."],
        male: ["Il pavone chiede a {A} di spazzolargli la coda ogni mattina. Bella vita: il costume diventa un grembiule."]
      },
      trappola: {
        ok: ["Il pavone apre la ruota davanti al carceriere, che resta di stucco, e {A} sfila la chiave con calma.",
          "Il pavone urla accanto alle sbarre, le viti si allentano e {A} esce con un ventaglio di piume al fresco."],
        scappa: ["La trappola ha una stanza di specchi: il pavone ci entra, resta incantato e {A} rinuncia a chiamarlo."],
        ferito: ["Il pavone urla per chiamare aiuto proprio accanto a {A}: un ronzio nelle orecchie che canta opera."],
        male: ["Il pavone festeggia con la ruota e la piazza applaude: {A} apre il circo, e le ronde si scordano."]
      } },
    "Il Lama": { tag: "",
      rapina: {
        ok: ["Il lama sputa con mira perfetta sugli occhiali del capo, che non vede più l'uscita: {A} fa il resto. ¦ Cecchino da pascolo.",
          "Il lama punta il ciuffo e si siede sul sacco del bottino: nessun ladro osa avvicinarsi e {A} lo recupera."],
        scappa: ["Il lama guarda la banca, guarda le Ande sul calendario e si incammina. {A} non riesce a trattenerlo."],
        ferito: ["Il lama mira ai ladri ma c'è vento: {A} incassa lo sputo in pieno e non sa più dove guardare."],
        male: ["Il lama si rifiuta di portare {A} a fare ronde e lo dice sputando. Si rinuncia e si coltiva il prato."]
      },
      trappola: {
        ok: ["Il lama sputa nella serratura, tre colpi precisi: il lucchetto scivola e {A} sale sul lama a riposare.",
          "Il lama fissa il carceriere con superiorità finché quello apre: {A} esce e si sistema il ciuffo."],
        scappa: ["Il lama libera {A}, poi si offende perché non ringrazia abbastanza e va a vivere in un agriturismo."],
        ferito: ["Il lama afferra la rete coi denti e {A} con lei: trascinamento lungo il corridoio, gomiti viola."],
        male: ["Il lama libera {A} e rifiuta di ripartire senza fieno fresco. Coltivarlo diventa la nuova missione. ¦ Biologico, per carità."]
      } },
    "L'Amico delle Barzellette": { tag: "",
      rapina: {
        ok: ["L'amico racconta ai ladri la barzelletta del pinguino: scappano senza sacchi e li recupera {A}.",
          "L'amico ride della sua barzelletta così tanto che i ladri si voltano a capire perché, e {A} li ferma."],
        scappa: ["L'amico trova nel pasticciere l'unico che ride, apre con lui un cabaret e {A} resta senza battute."],
        ferito: ["L'amico spara la battuta peggiore della serata: {A} si dà una manata in fronte e ne resta il segno."],
        male: ["L'amico invita {A} al microfono. Il pubblico ride di ogni inciampo: meglio questa vita che i ladri."]
      },
      trappola: {
        ok: ["L'amico racconta una barzelletta alla guardia: apre la gabbia pur di cacciarlo, {A} esce ridendo.",
          "L'amico racconta freddure ai muri che si stringono: si fermano, offesi, e {A} esce con un gran sorriso."],
        scappa: ["L'eco della trappola ride a ogni battuta: l'amico ha trovato il suo pubblico e {A} se ne va."],
        ferito: ["L'amico fa la barzelletta lunga prima di aprire: {A} ha le gambe addormentate e cammina a papera."],
        male: ["L'amico libera {A} e ricomincia la barzelletta da capo. Si ascolta fino alla pensione."]
      } },
    "La Vicina che Innaffia": { tag: "",
      rapina: {
        ok: ["La vicina rovescia il tubo dal balcone sui ladri, che scivolano in una pozza e {A} li raccoglie bagnati.",
          "La vicina sbatte la tovaglia sul furgone in fuga: l'autista non vede niente, frena, e {A} apre lo sportello. ¦ Con tutte le briciole."],
        scappa: ["La vicina scopre che il gioielliere ha gerani tristi, si trasferisce a curarli e {A} perde l'appoggio."],
        ferito: ["La vicina innaffia i ladri e la mira non è perfetta: {A} torna a casa con il costume ristretto di due taglie."],
        male: ["La vicina affida a {A} i gerani per le ferie. Fiorisce tutto: il balcone diventa la nuova missione."]
      },
      trappola: {
        ok: ["La vicina annaffia la colla finché si scioglie: {A} esce e riceve un asciugamano caldo col profumo di bucato.",
          "La vicina lancia un vaso di basilico sul bottone: la gabbia si apre e {A} si tira su con due foglie."],
        scappa: ["La vicina libera {A}, poi nota che la gabbia è perfetta per i pomodori e torna al balcone senza salutare."],
        ferito: ["La vicina tira {A} fuori col tubo come con un lazo: resta il segno rotondo di un sifone in vita."],
        male: ["La vicina libera {A} e pretende un favore: stendere il bucato. Ci si appassiona e il mantello resta appeso."]
      } },
    "Il Bambino col Flauto": { tag: "r",
      rapina: {
        ok: ["Il bambino attacca la sua canzone stonata: i ladri si tappano le orecchie, mollano i sacchi, {A} li prende.",
          "Il bambino suona una nota acuta, il vetro del caveau va in frantumi sul sacco e {A} blocca i ladri."],
        scappa: ["Il bambino viene scelto per il saggio di fine anno, poi per la tournée della scuola. {A} fa da spettatore."],
        ferito: ["Il bambino suona dritto nell'orecchio di {A}: per un bel po' si sente solo «Fra Martino» stonato."],
        male: ["Il bambino cerca un maestro di flauto e sceglie {A}. Lezioni tutte le sere, addio mantello."]
      },
      trappola: {
        ok: ["Il bambino suona finché il carceriere scappa lasciando le chiavi, poi divide la merenda con {A}.",
          "Il bambino fa vibrare la gabbia con la nota stonata, le viti saltano e {A} si gode finalmente il silenzio."],
        scappa: ["La mamma chiama per la cena, il saggio e i compiti: il bambino se ne va e di lui {A} ha solo lo spartito."],
        ferito: ["Il bambino colpisce la rete col flauto a ritmo, e intanto tiene il tempo sul piede di {A}. Gonfio."],
        male: ["Il bambino pretende un duetto per riconoscenza. La piazza applaude {A}, che passa al flauto."]
      } },
    "Il Pinguino": { tag: "",
      rapina: {
        ok: ["Il pinguino scivola di pancia sotto la porta della banca e apre da dentro: {A} entra e ferma i ladri.",
          "I ladri scambiano il pinguino per un cameriere e ordinano due caffè: seduti ad aspettare, li acciuffa {A}. ¦ Il conto non è mai arrivato."],
        scappa: ["Il pinguino trova il congelatore della gelateria, ci fa il nido e a {A} chiude lo sportello sul naso."],
        ferito: ["Il pinguino festeggia infilando un ghiacciolo nel colletto di {A}: brividi a singhiozzo senza fine."],
        male: ["Il pinguino sfida {A} a chi scivola più lontano sul marmo della banca. La gara non finisce più."]
      },
      trappola: {
        ok: ["Il pinguino passa tra le sbarre e tira la leva col becco: {A} esce e riceve un ghiacciolo che risveglia.",
          "Il pinguino congela la colla col suo fiato polare, che si spezza come un biscotto, e {A} si sgranchisce."],
        scappa: ["Il pinguino libera {A}, poi sente dire «Antartide» in tv e si avvia a piedi, col suo passo buffo."],
        ferito: ["Il pinguino trascina {A} fuori di pancia sul pavimento lucido: il costume arriva a destinazione senza schiena."],
        male: ["Il pinguino invita {A} a cena in cella frigo. Si sta così in pace che il mantello diventa un tappetino."]
      } },
    "Il Granchio": { tag: "",
      rapina: {
        ok: ["Il granchio pizzica il naso del capo dei ladri al momento giusto: il sacco cade, {A} lo prende.",
          "Il granchio taglia il filo del telefono dei ladri, che non sanno più dove andare: {A} li ferma."],
        scappa: ["Il granchio si infila nel secchiello di un bambino diretto al mare. {A} non fa in tempo a fermarlo."],
        ferito: ["Il granchio tiene il ladro con una chela e, per simmetria, il mignolo di {A} con l'altra."],
        male: ["Il granchio si incammina di lato verso il mare e {A} lo segue. Ombrellone piantato, vita nuova."]
      },
      trappola: {
        ok: ["Il granchio taglia la rete a zig zag, come forbici da sarta, e a {A} porge una conchiglia fresca.",
          "Il granchio cammina di lato tra i muri, pizzica il carceriere che salta e molla la chiave a {A}."],
        scappa: ["Il granchio scava nella sabbia della trappola, saluta {A} con la chela e sparisce fino all'estate."],
        ferito: ["Il granchio pizzica il lucchetto e poi, per abitudine, l'orlo del costume di {A}: via una bella striscia."],
        male: ["Il granchio libera {A}, poi non molla il mantello con la chela. Resta a lui, e si torna in ciabatte. ¦ La chela non ha il tasto «apri»."]
      } },

    // ---------------- 🏚️ IL COVO SEGRETO ----------------
    "La Batcaverna": { tag: "",
      caccia: {
        ok: ["Il drone passa la cascata: {A} accende i fari, mille pipistrelli si svegliano e lo cacciano fuori.",
          "{A} chiede aiuto al computer gigante: parte una mappa falsa e il drone va a cercare in Molise."],
        perde: ["{A} prova il clacson della macchina nera: l'eco esce dalla cascata e il drone segna il posto."],
        ferito: ["{A} si appende a testa in giù tra i pipistrelli: il drone non nota niente, ma la testa gira fino a sera."],
        male: ["{A} dà un nome a ogni pipistrello mentre il drone cerca. Ora ha trecento figli: basta eroismi."]
      },
      assalto: {
        ok: ["I tirapiedi bucano la cascata: {A} accende il motore della macchina nera e il rombo li rimanda a casa.",
          "{A} appare sullo schermo gigante con orecchie a punta e vocione: i tirapiedi scappano a gambe levate."],
        perde: ["I tirapiedi infilano una chiavetta nel computer gigante: ora la caverna di {A} è su tutte le mappe."],
        ferito: ["{A} scappa uscendo dalla cascata: tirapiedi seminati, ma il mantello pesa come un tappeto bagnato."],
        male: ["I tirapiedi chiedono un giro sulla macchina nera: {A} apre un noleggio per matrimoni e chiude coi guai."]
      } },
    "Attico in Centro": { tag: "",
      caccia: {
        ok: ["Il drone ronza alle vetrate a specchio: {A} le lucida, quello vede solo un drone e scappa.",
          "{A} si immerge nell'idromassaggio con le bolle al massimo: il drone inquadra solo schiuma e va via."],
        perde: ["{A} annaffia i limoni in terrazzo e inonda i cinque piani sotto: il condominio vota lo sfratto."],
        ferito: ["{A} si tuffa tra i limoni del terrazzo: il drone passa oltre, ma le spine restano nel sedere."],
        male: ["Dal terrazzo {A} guarda il drone col caffè in mano: troppo comodo per tornare a saltare sui tetti."]
      },
      assalto: {
        ok: ["I tirapiedi salgono con l'ascensore privato: {A} lo ferma tra due piani, musichetta compresa.",
          "{A} risponde al citofono con voce da portiere: «Terzo piano, scala B». I tirapiedi citofonano ancora."],
        perde: ["I tirapiedi mettono il cartello «Affittasi a turisti»: {A} rientra e trova sei olandesi nel letto."],
        ferito: ["{A} scappa dal terrazzo calandosi con la tenda da sole: si chiude a metà e il mantello resta dentro."],
        male: ["I tirapiedi ammirano la vista: {A} affitta il terrazzo per le feste e il mantello fa da tovaglia."]
      } },
    "Base sotto il Mare": { tag: "",
      caccia: {
        ok: ["Il drone si tuffa a cercare {A}: non è impermeabile, fa due bolle e diventa casa per i granchi.",
          "{A} bussa sull'oblò, il polpo di guardia spruzza inchiostro e il drone vede solo nero."],
        perde: ["{A} butta la spazzatura e lascia aperta la camera stagna: ora nella base ci abitano le triglie."],
        ferito: ["{A} trattiene il fiato per non fare bolle finché passa il drone: arriva un singhiozzo a raffica."],
        male: ["Dall'oblò {A} guarda i pesci mentre il drone cerca. Non smette più: canna da pesca, pensione."]
      },
      assalto: {
        ok: ["I tirapiedi arrivano in tuta da sub: {A} libera le alghe e li incarta come pezzi di sushi.",
          "{A} schiaccia il bottone della camera stagna: i tirapiedi risalgono a galla come tappi di spumante."],
        perde: ["I tirapiedi aprono un oblò per cambiare aria: la base di {A} diventa un acquario. ¦ Ottima, per i pesci."],
        ferito: ["{A} tiene chiuso il portello contro i tirapiedi per un'ora: vince, ma le braccia non si alzano più."],
        male: ["{A} scopre che il fondale è perfetto per un bar: tavolini, alghe fritte e il mantello fa da insegna."]
      } },
    "Torre dell'Orologio": { tag: "r",
      caccia: {
        ok: ["{A} si aggrappa alla lancetta e segna le quattro in punto: il drone controlla l'ora e va a fare pausa.",
          "Il drone si infila dalla finestrella: {A} suona il campanone e quello crolla in mezzo ai piccioni."],
        perde: ["{A} si appoggia agli ingranaggi e l'orologio va indietro: arriva il tecnico e cambia la serratura."],
        ferito: ["Mentre {A} si nasconde dietro la campana scocca mezzogiorno: le orecchie fischiano fino a cena."],
        male: ["{A} carica l'orologio per ingannare l'attesa: il Comune assume, orario fisso e niente più tetti."]
      },
      assalto: {
        ok: ["I tirapiedi fanno duecento scalini a chiocciola: in cima {A} offre un bicchiere d'acqua e li rimanda giù.",
          "{A} sposta le lancette avanti di tre ore: per i tirapiedi il turno è finito e vanno a casa."],
        perde: ["I tirapiedi vendono gli ingranaggi a peso: il Comune mura la torre ferma, e {A} resta fuori."],
        ferito: ["{A} scappa scivolando sulla corda della campana: tirapiedi seminati, mani rosse come peperoni."],
        male: ["Tirapiedi e turisti salgono insieme: {A} spiega l'orologio così bene che diventa guida ufficiale."]
      } },
    "Bunker Sotterraneo": { tag: "",
      caccia: {
        ok: ["{A} chiude la porta blindata e mangia pelati: il drone scansiona venti metri di cemento e si arrende.",
          "Dal periscopio {A} vede il drone, gira la manovella e la botola sparisce sotto un vaso di gerani."],
        perde: ["{A} cerca l'apriscatole e tocca l'allarme: la sirena suona in tutta la via. ¦ Segretissimo."],
        ferito: ["{A} chiude la porta blindata di corsa: il drone resta fuori, metà del mantello pure."],
        male: ["{A} si trova così bene tra le scatolette che non esce più: il mantello diventa uno strofinaccio."]
      },
      assalto: {
        ok: ["I tirapiedi spingono la porta per ore: {A} ascolta la radio finché finisce il loro turno.",
          "{A} passa dallo spioncino fagioli scaduti nel 1987: i tirapiedi mangiano e corrono tutti al bagno."],
        perde: ["I tirapiedi saldano la porta da fuori: {A} esce dal tubo dell'aria, ma nel bunker non si torna."],
        ferito: ["{A} barrica la porta con le scatolette: i tirapiedi rinunciano, la piramide crolla. Che bernoccolo!"],
        male: ["I tirapiedi stanchi chiedono da mangiare: {A} apre una trattoria nel bunker e chiude col mantello."]
      } },
    "Castello sulla Collina": { tag: "",
      caccia: {
        ok: ["{A} si infila in un'armatura in corridoio: il drone la fotografa, legge «1300 circa» e tira dritto.",
          "{A} alza il ponte levatoio mentre il drone ci passa sotto: lo schiaccia come una zanzara. ¦ Ciac."],
        perde: ["{A} accende tutte le torce per vederci meglio: il castello si nota fino al mare e il drone segna."],
        ferito: ["{A} si cala nel pozzo col secchio: il drone non vede, il raffreddore invece trova subito la strada."],
        male: ["Il drone filma {A} in vestaglia sul trono: ci sta così bene che ora fa solo matrimoni in castello."]
      },
      assalto: {
        ok: ["I tirapiedi arrivano sul ponte: {A} lo solleva un pochino e tornano giù per la collina rotolando.",
          "{A} carica la catapulta con la ricotta: i tirapiedi, bianchi come budini, tornano a farsi la doccia."],
        perde: ["I tirapiedi mettono la biglietteria all'ingresso: {A} non ha il biglietto del proprio castello."],
        ferito: ["{A} corre dentro l'armatura per spaventarli: scappano tutti, ma per uscirne ci vuole l'apriscatole."],
        male: ["I tirapiedi chiedono la visita guidata: {A} scopre il talento, prende l'ombrellino e molla il mantello."]
      } },
    "Astronave Parcheggiata": { tag: "",
      caccia: {
        ok: ["{A} copre l'astronave col telone di un camper: il drone legge la targa e tira dritto.",
          "Il drone punta l'astronave: {A} mette le quattro frecce, ed è la solita doppia fila. ¦ Ignorata."],
        perde: ["{A} si appoggia alla leva sbagliata: l'astronave parte vuota verso Saturno. ¦ Sola andata."],
        ferito: ["{A} si infila sotto il sedile di comando: il drone non vede niente, ma il torcicollo è spaziale."],
        male: ["Per scappare dal drone {A} preme «decollo»: ora vende piadine su Marte e il mantello è la tovaglia."]
      },
      assalto: {
        ok: ["{A} aziona i tergicristalli col sapone: i tirapiedi scivolano giù dal muso come saponette.",
          "{A} tira la leva antigravità: i tirapiedi galleggiano sul parcheggio finché non gli viene fame."],
        perde: ["I tirapiedi strappano il disco orario: arriva il carro attrezzi e si porta via l'astronave di {A}."],
        ferito: ["{A} dà il turbo per scrollarsi i tirapiedi: volano via tutti, ma i capelli restano dritti in su."],
        male: ["I tirapiedi ordinano una pizza da Giove: {A} apre le consegne spaziali, casco sì, mantello no."]
      } },
    "Rifugio nel Ghiacciaio": { tag: "",
      caccia: {
        ok: ["Il drone entra nella grotta di ghiaccio: le pile si congelano e {A} lo usa come vassoio.",
          "Il ghiaccio fa da specchio: il drone vede cento {A}, non sa quale segnare e se ne va col mal di testa."],
        perde: ["{A} accende la stufetta per non gelare: il rifugio si scioglie in un laghetto con le paperelle."],
        ferito: ["{A} si mimetizza da pupazzo di neve: il drone ci casca, il naso resta viola fino a giugno."],
        male: ["{A} aspetta il drone sotto sette coperte con la cioccolata calda: da lì non si esce fino a maggio."]
      },
      assalto: {
        ok: ["I tirapiedi entrano in mocassini sul pavimento di ghiaccio: {A} li spinge e filano fino a valle.",
          "{A} batte le mani, l'eco stacca un mucchio di neve sull'ingresso: i tirapiedi restano fuori a spalare."],
        perde: ["I tirapiedi stipano il rifugio di bibite in fresco: {A} non ci entra più nemmeno di profilo."],
        ferito: ["{A} scappa scivolando di pancia sulla pista: tirapiedi lontani, ombelico ghiacciato."],
        male: ["I tirapiedi accaldati chiedono una granita: {A} apre il chiosco e il mantello fa da tendone."]
      } },
    "Stazione della Metro Abbandonata": { tag: "",
      caccia: {
        ok: ["{A} annuncia «treno in ritardo di novanta minuti»: il drone aspetta sulla banchina e si scarica.",
          "Il drone si blocca al tornello senza biglietto: {A} fa merenda sul binario mentre quello insiste."],
        perde: ["{A} riaccende il tabellone e la città crede alla linea nuova: covo pieno di pendolari."],
        ferito: ["{A} si sdraia tra le rotaie arrugginite: il drone non vede, ma il costume esce color carota."],
        male: ["Aspettando il drone {A} trova fischietto e berretto: ora dà il via a treni che non esistono."]
      },
      assalto: {
        ok: ["{A} manda l'annuncio «allontanarsi dalla linea gialla»: i tirapiedi ubbidiscono e risalgono le scale.",
          "I tirapiedi arrivano di corsa: {A} fa scattare i tornelli e restano infilati a metà. ¦ Biglietto!"],
        perde: ["I tirapiedi scrivono al Comune: la linea riapre domani e il covo di {A} si riempie di studenti."],
        ferito: ["{A} scappa in galleria al buio e centra il distributore di merendine: ginocchio a melanzana."],
        male: ["{A} arreda un vagone per barricarsi, viene un gioiello: ci apre un albergo e cambia mestiere."]
      } },
    "Osservatorio Astronomico": { tag: "",
      caccia: {
        ok: ["{A} punta il telescopio sul drone e gli abbaglia l'obiettivo col faretto: torna indietro a zig zag.",
          "Il drone entra al buio nella cupola: {A} accende il planetario e quello insegue Giove per ore."],
        perde: ["{A} apre la cupola per sbirciare fuori col telescopio: il drone sbircia dentro, e fotografa tutto."],
        ferito: ["{A} si rannicchia dentro il tubo del telescopio: il drone passa, la schiena resta a ferro di cavallo."],
        male: ["Guardando dal telescopio mentre aspetta, {A} scopre una cometa: ora ha una cattedra e niente maschera."]
      },
      assalto: {
        ok: ["I tirapiedi salgono in cupola: {A} la fa girare finché escono storti e scambiano la porta col muro.",
          "{A} annuncia al megafono un meteorite in arrivo: i tirapiedi corrono a casa a salutare la mamma."],
        perde: ["I tirapiedi usano la lente per accendere il barbecue: fuso il telescopio, {A} chiude la cupola."],
        ferito: ["{A} scappa dalla cupola mentre si chiude: tirapiedi dentro, fondo del costume pure."],
        male: ["I tirapiedi chiedono l'oroscopo: {A} inventa, ci azzecca e da domani riceve su appuntamento."]
      } },
    "Faro sulla Scogliera": { tag: "",
      caccia: {
        ok: ["{A} punta il fascio del faro sulla telecamera del drone: abbagliato, sbatte dritto su uno scoglio.",
          "{A} sparge briciole sul tetto: in un attimo il drone ha quaranta gabbiani seduti sopra e crolla."],
        perde: ["{A} passa davanti alla lampada e proietta un'ombra enorme sulle nuvole: il faro è scoperto."],
        ferito: ["{A} sale di corsa i 212 scalini per seminare il drone: ce la fa, ma cammina a gambe larghe."],
        male: ["Il faro è così tranquillo che {A} resta a contare le navi: il mantello sventola sulla ringhiera, per sempre."]
      },
      assalto: {
        ok: ["{A} suona la sirena da nebbia mentre bussano: i tirapiedi saltano in mare tutti insieme. ¦ Splash.",
          "{A} unge la scala a chiocciola: i tirapiedi salgono tre gradini e tornano giù come in giostra."],
        perde: ["I tirapiedi svitano la lampada come una lampadina: il faro di {A} è una torre buia in affitto."],
        ferito: ["{A} rotola un barile giù dalla chiocciola e ci finisce dentro: gira la testa da un'ora."],
        male: ["I tirapiedi in gita chiedono la storia del faro: {A} fa il custode in pantofole e non torna più."]
      } },
    "Dirigibile": { tag: "r",
      caccia: {
        ok: ["{A} sgancia un sacco di zavorra e sale tra le nuvole: il drone, più in basso, cerca ancora la sabbia.",
          "{A} dipinge sulla pancia del dirigibile «Saldi al 70%»: il drone legge e corre al negozio."],
        perde: ["{A} fa silenzio e scorda l'ormeggio: il dirigibile parte vuoto per la Svizzera. ¦ Ciao."],
        ferito: ["{A} porta il dirigibile dentro un temporale per seminare il drone: esce coi capelli a porcospino."],
        male: ["Il drone perde le tracce tra le nuvole, {A} pure: ora vende giri panoramici sopra il lago."]
      },
      assalto: {
        ok: ["I tirapiedi si arrampicano sulla scaletta di corda: {A} decolla e li deposita dolcemente in un pollaio.",
          "{A} pedala all'elica: l'aria spinge i tirapiedi giù dalla pista, uno dopo l'altro come birilli."],
        perde: ["I tirapiedi bucano il pallone con una spilla: {A} atterra piano, ma il dirigibile ora è un telone."],
        ferito: ["{A} si cala fuori dal finestrino per staccare la loro scala: ci riesce, ma la pancia va sottosopra."],
        male: ["I tirapiedi chiedono un passaggio fino al mare: {A} resta là a trainare striscioni sulle spiagge."]
      } },
    "Laboratorio nel Vulcano": { tag: "r",
      caccia: {
        ok: ["{A} butta una provetta nella lava: il vulcano sbuffa e il drone torna a casa nero come una pentola.",
          "Il drone cerca calore umano: dentro un vulcano è tutto bollente, e {A} non risulta."],
        perde: ["{A} versa il liquido rosso nella lava: il vulcano erutta e il laboratorio esce dal cratere a pezzi."],
        ferito: ["{A} si ripara dietro il pentolone di lava: il drone non vede, ma le sopracciglia sono arrostite."],
        male: ["{A} scopre che sulla lava la pizza cuoce in un secondo: forno a legna? Forno a magma. Si cambia vita."]
      },
      assalto: {
        ok: ["{A} indica la leva con scritto «ERUZIONE»: i tirapiedi decidono che oggi è festa. ¦ San Lava.",
          "{A} alza il fornello di un grado: i tirapiedi in tuta sudano, si spogliano e tornano a casa."],
        perde: ["I tirapiedi rovesciano tutti i thermos nel cratere: il vulcano si spegne e {A} chiude il covo."],
        ferito: ["{A} lancia provette fumanti: i tirapiedi scappano, ma il costume esce tutto a buchi."],
        male: ["I tirapiedi adorano il caldo: {A} trasforma il vulcano in sauna e non esce più dall'accappatoio."]
      } },
    "Stanza dietro la Libreria": { tag: "",
      caccia: {
        ok: ["Il drone scansiona i libri: {A} gli lascia aperta l'enciclopedia e quello si mette a leggere la A.",
          "{A} tira il libro giusto, lo scaffale gira e il drone vede solo ricette. ¦ Lasagne, pagina 12."],
        perde: ["{A} starnutisce per la polvere: lo scaffale si spalanca proprio mentre il drone guarda dentro."],
        ferito: ["{A} chiude lo scaffale troppo in fretta: drone fuori, dito dentro, e adesso pare un salame."],
        male: ["Chiuso lì dentro ad aspettare, {A} finisce il primo giallo: restano altri novecento, niente eroismi."]
      },
      assalto: {
        ok: ["I tirapiedi tirano libri a caso per aprire: {A} li fa cadere tutti insieme, sepolti di vocabolari.",
          "I tirapiedi entrano in sala: {A}, da dietro lo scaffale, fa «Ssst!» e quelli escono in punta di piedi."],
        perde: ["I tirapiedi vendono la libreria al mercatino: dietro resta un buco col letto di {A} in vista."],
        ferito: ["{A} tiene fermo lo scaffale con la schiena: i tirapiedi cedono, ma cade il dizionario sul cranio."],
        male: ["Un tirapiede chiede un libro in prestito: {A} apre una biblioteca, timbra schede e mette via la maschera."]
      } },
    "Sottomarino": { tag: "",
      caccia: {
        ok: ["{A} grida «immersione!»: il drone trova in mare solo il periscopio e lo scambia per un tubo rotto.",
          "{A} manda «bip» col sonar a tempo di samba: il drone balla, perde la rotta e centra una gru."],
        perde: ["{A} si immerge col portello aperto: il sottomarino fa il pieno d'acqua e resta sul fondo."],
        ferito: ["{A} si piega in cuccetta finché passa il drone: covo salvo, schiena a punto di domanda."],
        male: ["{A} scende così in fondo che trova le balene: ora le porta in gita e il mantello è la bandiera."]
      },
      assalto: {
        ok: ["I tirapiedi si aggrappano al portello: {A} scende di un metro e loro restano a mollo coi crampi.",
          "{A} spara dal tubo dei siluri un getto di schiuma: i tirapiedi spariscono in una nuvola al muschio."],
        perde: ["I tirapiedi attaccano una calamita al periscopio: il sottomarino di {A} finisce in deposito."],
        ferito: ["{A} vira di colpo e i tirapiedi cadono a mollo: la minestra di bordo, però, va tutta sul costume."],
        male: ["{A} porta i tirapiedi in crociera per calmarli: che pacchia! Berretto bianco e niente mantello."]
      } },
    "Villa col Labirinto": { tag: "",
      caccia: {
        ok: ["{A} si infila nel labirinto: il drone lo segue tra le siepi e sta ancora cercando l'uscita.",
          "{A} si mette tra i nani da giardino con un cappello rosso: il drone ne conta otto e non ci bada."],
        perde: ["{A} pota le siepi per vedere arrivare il drone: ora il labirinto è un prato, e pure il drone vede."],
        ferito: ["{A} si tuffa dentro una siepe di rose: il drone non nota nulla, le spine sì. ¦ Tutte."],
        male: ["Cercando di seminare il drone {A} si perde per tre giorni: esce e giura di fare solo giardinaggio."]
      },
      assalto: {
        ok: ["I tirapiedi entrano nel labirinto col panino: {A} sposta due siepi e alle otto di sera girano ancora.",
          "{A} accende gli irrigatori nei vialetti: i tirapiedi, inzuppati, tornano indietro a cambiarsi."],
        perde: ["I tirapiedi arrivano col tosaerba e tirano dritto: la villa di {A} ha un'autostrada fino al salotto."],
        ferito: ["{A} scappa saltando l'ultima siepe: i tirapiedi restano dentro, il mantello resta sui rami."],
        male: ["I tirapiedi pagano il biglietto per uscire: {A} apre il labirinto alle gite e lascia il mantello."]
      } },
    "Cassaforte Gigante": { tag: "",
      caccia: {
        ok: ["{A} gira la combinazione: il drone ascolta i clic per un'ora e si addormenta sulla maniglia.",
          "{A} si tuffa tra le monete: il metal detector del drone impazzisce e va a cercare la Zecca."],
        perde: ["{A} dimentica la combinazione: la cassaforte non si apre più, con dentro pure le pantofole."],
        ferito: ["{A} si schiaccia tra i lingotti mentre passa il drone: in faccia resta stampato «999 oro»."],
        male: ["{A} per nascondersi nuota nelle monete, ci prende gusto e non esce più: mantello in cassetta."]
      },
      assalto: {
        ok: ["I tirapiedi provano numeri a caso: {A} suggerisce da dentro quelli sbagliati finché cedono al sonno.",
          "{A} fa entrare i tirapiedi e chiude da fuori: la serratura a tempo riapre lunedì. ¦ Buon weekend."],
        perde: ["I tirapiedi arrivano con la fiamma ossidrica: la cassaforte di {A} ora ha un buco grande come una porta."],
        ferito: ["{A} sbatte la porta blindata in faccia ai tirapiedi e ci lascia un dito: gonfio come un cotechino."],
        male: ["Contando lingotti per passare l'assalto, {A} si innamora della ragioneria: fine delle imprese."]
      } },
    "Fabbrica Abbandonata": { tag: "",
      caccia: {
        ok: ["{A} si sdraia sul nastro tra i vecchi biscotti: il drone passa e legge «lotto scaduto». ¦ Scarto.",
          "Il drone entra dalla ciminiera: esce nero di fuliggine, non vede più niente e {A} lo saluta."],
        perde: ["{A} urta la sirena di fine turno: corrono trenta ex operai e si riprendono la fabbrica."],
        ferito: ["{A} si ficca in un bidone di vecchia marmellata: il drone non fiuta nulla, le api invece sì."],
        male: ["{A} accende un forno per passare il tempo: i biscotti vengono divini e la ditta riapre."]
      },
      assalto: {
        ok: ["I tirapiedi salgono sul nastro trasportatore: {A} lo accende e li consegna dritti al cancello.",
          "{A} suona la sirena di fine turno: i tirapiedi, per riflesso, timbrano e vanno a casa."],
        perde: ["I tirapiedi piazzano il cartello «Qui parcheggio»: {A} vede arrivare la ruspa e saluta la fabbrica."],
        ferito: ["{A} rovescia un barile di bulloni: ruzzolano tutti i tirapiedi e, per simpatia, anche chi l'ha fatto."],
        male: ["I tirapiedi chiedono lavoro: {A} li assume ai calzini, fa il capoturno e saluta i tetti."]
      } },
    "Tempio Nascosto": { tag: "",
      caccia: {
        ok: ["{A} siede nella posizione del loto tra le statue: il drone ne conta trenta e non nota niente.",
          "{A} colpisce il gong appena arriva il drone: l'antenna vibra così tanto che torna in fabbrica."],
        perde: ["Il drone manda una foto del tempio a una rivista di viaggi: ora davanti al covo di {A} c'è la coda."],
        ferito: ["{A} si nasconde nel fumo dell'incenso: il drone non vede niente, ma la tosse resta tre giorni."],
        male: ["{A} medita in attesa del drone e raggiunge l'illuminazione: il mantello diventa un cuscino."]
      },
      assalto: {
        ok: ["{A} pesta una piastrella antica: la porta di pietra si chiude e i tirapiedi restano a spolverare.",
          "I tirapiedi rubano l'idolo: {A} li avverte, arriva la palla di roccia e corrono fino in provincia."],
        perde: ["I tirapiedi scambiano il tempio per un parco avventura: la porta segreta di {A} finisce in pezzi."],
        ferito: ["{A} si arrampica sulle liane: i tirapiedi rinunciano, ma le liane erano ortiche antiche."],
        male: ["{A} insegna yoga ai tirapiedi per calmarli: funziona talmente bene che apre una scuola."]
      } },
    "Hangar dell'Aeroporto": { tag: "",
      caccia: {
        ok: ["Il drone entra nell'hangar: {A} accende il motore di un aereo e il vento lo spedisce in Sardegna.",
          "{A} sale sul carrello tra le valigie col cartellino al collo: il drone lo scambia per un bagaglio."],
        perde: ["{A} si nasconde dietro un aereo di linea: quello parte, urta il portone e l'hangar viene giù."],
        ferito: ["{A} si infila sul nastro bagagli: il drone non vede, ma dopo quaranta giri la testa è una trottola."],
        male: ["Aspettando che il drone passi, {A} prova le palette da pista: assunzione lampo e orecchie coperte."]
      },
      assalto: {
        ok: ["{A} annuncia al megafono «Volo cancellato»: i tirapiedi si accampano in pista a protestare.",
          "{A} li mette sul nastro dei bagagli: i tirapiedi girano in tondo finché qualcuno li ritira."],
        perde: ["I tirapiedi chiamano la dogana: l'hangar di {A} viene sigillato con tutto il panino dentro."],
        ferito: ["{A} fila via sul carrello delle valigie: tirapiedi seminati, poi schianto contro i trolley."],
        male: ["I tirapiedi vogliono noccioline: {A} passa al carrello delle bibite e vola ogni giorno, senza mantello."]
      } },
    "La Torre degli Avengers": { tag: "r",
      caccia: {
        ok: ["{A} accende tutte le armature in vetrina: il drone ne conta quaranta identiche e va in tilt.",
          "Il drone bussa alla grande A: {A} risponde «Gli Avengers sono in ferie» e quello se ne va deluso."],
        perde: ["{A} preme il bottone sbagliato e la grande A lampeggia «SONO QUI»: il drone ringrazia."],
        ferito: ["{A} si infila in un'armatura di tre taglie più piccola: il drone passa, il costume esce a righe."],
        male: ["I turisti scambiano {A} per la guida della torre: mance ottime, e il mantello finisce al guardaroba."]
      },
      assalto: {
        ok: ["I tirapiedi prendono l'ascensore: {A} preme tutti gli ottanta piani e loro scendono a ora di cena.",
          "{A} fa parlare la torre: «Intruso, Hulk sta scendendo». I tirapiedi lasciano perfino le scarpe."],
        perde: ["Arriva la bolletta della torre: i tirapiedi scappano e {A} pure, lasciando le chiavi all'amministratore."],
        ferito: ["{A} scappa con gli stivali a razzo, ma ne parte uno solo: si allontana girando e resta col singhiozzo."],
        male: ["I tirapiedi fanno la coda per il tour: {A} scopre che coi biglietti si vive benone e chiude coi tetti."]
      } },
    "Isola Privata": { tag: "",
      caccia: {
        ok: ["Il drone attraversa il mare per cercare {A}: a metà strada finisce le pile e fa un tuffo tra i pesci.",
          "{A} si mette una noce di cocco in testa: il drone inquadra una palma e torna indietro deluso."],
        perde: ["{A} scrive «AIUTO» sulla spiaggia per farsi portare una pizza: il drone legge e segna l'isola."],
        ferito: ["{A} si nasconde nella buca dei granchi, che non gradiscono: costume pieno di buchi, tutti dietro."],
        male: ["Con l'amaca tra due palme e il drone lontano, {A} decide di non rientrare più: eroismi finiti."]
      },
      assalto: {
        ok: ["I tirapiedi arrivano in canotto: {A} tira il tappo e tornano a riva remando con le mani.",
          "{A} scuote la palma più grande: piovono cocchi sulla barca e i tirapiedi girano la prua."],
        perde: ["I tirapiedi scrivono «Spiaggia libera» sul molo: tremila bagnanti sbarcano sul covo di {A}."],
        ferito: ["{A} scappa a nuoto fino alla terraferma: per due giorni dalle orecchie esce acqua. ¦ E un gamberetto."],
        male: ["I tirapiedi prenotano le ferie sull'isola: {A} mette le ciabatte e apre un villaggio turistico."]
      } },
    "Grotta dietro la Cascata": { tag: "",
      caccia: {
        ok: ["Il drone cerca {A} dentro la cascata: esce con le eliche fradicie e precipita tra le trote.",
          "{A} devia un filo d'acqua sul drone curioso: quello starnutisce scintille e torna a casa a zig zag."],
        perde: ["{A} mette ad asciugare il costume su un filo davanti alla cascata: il drone ringrazia del segnale."],
        ferito: ["{A} aspetta il drone tre ore tra gli schizzi: esce coi capelli a cespuglio che nessun pettine apre."],
        male: ["Con la canna da pesca in mano {A} dimentica il drone: tre trote, e da domani niente più maschera."]
      },
      assalto: {
        ok: ["{A} aspetta i tirapiedi dietro l'acqua: passano in tute di lana, pesano il doppio e restano a mollo.",
          "{A} grida «Buuu» dalla grotta: l'eco fa venti mostri e i tirapiedi si buttano nel fiume."],
        perde: ["I tirapiedi mettono una diga a monte: niente cascata, la grotta di {A} è in vetrina per tutti."],
        ferito: ["{A} scappa dal retro sul muschio: scivola fino al paese e il fondo del costume resta verde."],
        male: ["I tirapiedi chiedono di fare la doccia: {A} apre le terme, vende ciabatte e il mantello fa da telo."]
      } },
    "Treno Blindato": { tag: "r",
      caccia: {
        ok: ["{A} fa passare il treno blindato in galleria: il drone si schianta sul cartello «Attenti al treno».",
          "{A} passa col treno al passaggio a livello: la sbarra cala sul muso del drone che insegue."],
        perde: ["Il treno si ferma in ritardo proprio sotto il drone: il capostazione annuncia il nome di {A}."],
        ferito: ["{A} si sporge dal finestrino per guardare il drone: il vento porta le guance fino alle orecchie."],
        male: ["Il controllore va in ferie e {A} prende il fischietto: ora timbra biglietti e niente più tetti."]
      },
      assalto: {
        ok: ["I tirapiedi corrono per salire: {A} accelera e perdono la coincidenza, con tanto di valigie.",
          "{A} chiede il biglietto ai tirapiedi: non ce l'hanno, scendono alla prima stazione con la multa."],
        perde: ["I tirapiedi girano lo scambio: il treno va in deposito, lo smontano vite per vite e {A} resta a piedi."],
        ferito: ["{A} corre di vagone in vagone, il treno frena: sul vetro resta l'impronta del naso, e il naso è piatto."],
        male: ["Per seminare i tirapiedi {A} non scende mai: in fondo alla linea c'è il mare, e il mantello fa da telo."]
      } },
    "Nave da Crociera": { tag: "",
      caccia: {
        ok: ["{A} si mette in accappatoio tra tremila turisti in accappatoio: il drone scarica la batteria a contarli.",
          "{A} passa a un signore il drone come vassoio: quello lo riempie di tartine e se lo porta in cabina."],
        perde: ["{A} vince il karaoke di bordo e la foto col costume finisce sul maxischermo, proprio davanti al drone."],
        ferito: ["{A} si nasconde al buffet dietro i gamberetti: il drone non vede, la pancia invece esplode."],
        male: ["L'animatore trascina {A} nel trenino: il giro finisce ai Caraibi, e il mantello resta in cabina."]
      },
      assalto: {
        ok: ["I tirapiedi bussano a mille cabine uguali: {A} intanto li aspetta a poppa con la sdraio e la granita.",
          "{A} annuncia «Ballo di gruppo sul ponte!»: i tirapiedi si iscrivono e non smettono fino a Malta."],
        perde: ["{A} scende al porto per seminare i tirapiedi e la nave salpa: covo in alto mare, biglietto scaduto."],
        ferito: ["{A} si cala in una scialuppa per seminarli: rema tre ore in tondo e le braccia restano molli."],
        male: ["Nella fuga {A} finisce sul palco del gran finale: applausi in piedi, e da quel palco non scende più."]
      } },
    "Base sulla Luna": { tag: "",
      caccia: {
        ok: ["{A} si finge un cratere: il drone vede polvere grigia dappertutto, si annoia e torna sulla Terra.",
          "{A} saluta dall'oblò col casco al contrario: il drone crede di vedere un alieno e scappa."],
        perde: ["{A} accende la luce del bagno: si vede da tutta la Terra, e il drone mette una X sulla Luna."],
        ferito: ["{A} si nasconde con un salto lento dietro un sasso: atterra tre ore dopo, col mal di spazio."],
        male: ["Arriva la bolletta del razzo: {A} apre un ristorante lunare per pagarla e resta lì a servire."]
      },
      assalto: {
        ok: ["I tirapiedi arrivano coi razzi: {A} li guarda saltellare piano piano e chiude la porta in faccia.",
          "{A} soffia polvere lunare sui caschi dei tirapiedi: non vedono niente e ripartono per la Terra."],
        perde: ["I tirapiedi piantano una bandiera e chiedono l'affitto a {A}: la base ha un nuovo padrone."],
        ferito: ["{A} scappa a saltoni e uno viene troppo lungo: due giri della Luna, costume bucato e mal di spazio."],
        male: ["I tirapiedi non sanno tornare: {A} li riporta col razzo e apre un servizio taxi Luna-Terra."]
      } },
    "Museo dei Dinosauri": { tag: "",
      caccia: {
        ok: ["{A} si mette in posa tra le zampe del T-rex: il drone legge «omino preistorico» e passa oltre.",
          "Il drone volteggia sotto lo scheletro: {A} tira un filo, la mascella si chiude e il drone è la merenda."],
        perde: ["{A} si arrampica sul brontosauro e viene giù tutto lo scheletro: il direttore cambia le serrature."],
        ferito: ["{A} si nasconde in un uovo finto di dinosauro: ne esce col trapano, con la testa a punta."],
        male: ["La maestra in gita chiede a {A} di spiegare il triceratopo: da allora solo scolaresche, niente maschera."]
      },
      assalto: {
        ok: ["I tirapiedi entrano di notte: {A} muove l'ombra del T-rex e quelli scappano chiamando la mamma.",
          "I tirapiedi si fermano al negozio del museo: {A} chiude la porta e restano tra i dinosauri di gomma."],
        perde: ["I tirapiedi prendono gli ossi per il cane del capo: sala vuota, e {A} non ha più dove mettersi."],
        ferito: ["{A} scappa su un raptor a rotelle: frena contro la porta del bagno e il mantello finisce nel water."],
        male: ["{A} scappa in laboratorio, incolla due ossa per calmarsi e si dimentica dei tirapiedi. E del mantello."]
      } },
    "Stadio Vuoto": { tag: "r",
      caccia: {
        ok: ["{A} si siede sul posto 41.207: il drone li controlla uno a uno e al ventesimo si addormenta.",
          "Il drone sorvola il campo: {A} apre gli idranti e quello torna a casa a schizzare acqua."],
        perde: ["{A} si appoggia a un interruttore: il tabellone scrive il suo nome a lettere di tre metri."],
        ferito: ["{A} si nasconde in curva e urla coi cori finti: il drone non nota nulla, la voce resta da rana."],
        male: ["Il custode sente {A} fare la telecronaca per passare il tempo: ora commenta le partite del sabato."]
      },
      assalto: {
        ok: ["{A} fa partire i cori registrati: i tirapiedi credono di avere contro sessantamila tifosi e scappano.",
          "I tirapiedi entrano sul prato: {A} alza il cartellino rosso e quelli vanno negli spogliatoi a testa bassa."],
        perde: ["I tirapiedi affittano lo stadio per un concerto: il palco schiaccia il covo di {A}."],
        ferito: ["{A} scappa a cavallo del tagliaerba: costume verde e una riga rasata in mezzo ai capelli."],
        male: ["I tirapiedi vogliono una partitella: {A} para ogni tiro, firma col club e saluta il mantello."]
      } },
    "Suite del Grand Hotel": { tag: "",
      caccia: {
        ok: ["{A} appende «Non disturbare»: il drone legge, rispetta il riposo e se ne va in punta di elica.",
          "{A} chiama la reception: il portiere chiede al drone la prenotazione e lo accompagna fuori."],
        perde: ["{A} svuota il minibar per ammazzare l'attesa: al conto l'hotel chiude la porta della suite."],
        ferito: ["{A} si chiude nell'armadio delle pantofole: il drone non sente nulla, il singhiozzo dura due giorni."],
        male: ["Tra bagno di schiuma e brioche a letto, {A} decide che il mondo si salva benissimo da solo."]
      },
      assalto: {
        ok: ["I tirapiedi irrompono: {A} si infila l'accappatoio del personale e li manda alla stanza 913.",
          "{A} ordina trenta club sandwich a nome dei tirapiedi: l'hotel li insegue col conto fino al parcheggio."],
        perde: ["I tirapiedi saltano sul letto finché si rompe: l'hotel dà la colpa a {A} e ritira la chiave."],
        ferito: ["{A} scappa nel carrello della biancheria: finisce in lavanderia e il costume esce a misura di bambola."],
        male: ["{A} si barrica in suite con l'idromassaggio: i tirapiedi rinunciano dopo un'ora, la schiuma mai."]
      } },
    "Miniera Abbandonata": { tag: "",
      caccia: {
        ok: ["{A} spegne la torcia e trattiene il fiato: il drone, al buio, sbatte contro ogni trave e si arrende.",
          "Il drone entra in galleria: {A} fa «uuh» e i pipistrelli lo scortano fino all'uscita a sberle d'ala."],
        perde: ["{A} fa uno starnuto e l'eco fa crollare l'ingresso: galleria chiusa, covo sigillato."],
        ferito: ["{A} si rannicchia nel carrello del carbone: la polvere nera non viene via nemmeno col limone."],
        male: ["Al buio {A} trova una pepita vera: apre un negozio di gioielli e dei tetti non ne parla più."]
      },
      assalto: {
        ok: ["{A} lascia cantare i tirapiedi: l'eco li ripete stonati e scappano credendosi fantasmi.",
          "{A} spinge un carrello sulle rotaie: i tirapiedi ci saltano dentro e filano fino a valle."],
        perde: ["I tirapiedi rompono un tubo e allagano le gallerie: il covo di {A} diventa una piscina nera."],
        ferito: ["{A} scappa sul carrello in discesa: lo stomaco resta alla prima curva, la voce alla terza."],
        male: ["In fondo alla galleria {A} trova una montagna di porcini: da oggi il mantello va per funghi, non per tetti."]
      } },
    "Stanza Segreta nel Ponte": { tag: "",
      caccia: {
        ok: ["{A} chiude la porta che pare un mattone: il drone tocca tutto il pilone e litiga con un muretto.",
          "Il drone ispeziona la fessura del ponte: {A} alza il levatoio e lo catapulta nel fiume."],
        perde: ["{A} appende la tendina alla finestrella del pilone: il drone capisce che nei mattoni c'è casa."],
        ferito: ["{A} aspetta sotto mille camion: a forza di vibrare, adesso parla belando come una capra."],
        male: ["Contando le macchine per passare il tempo, {A} si appassiona: ora fa il casellante, e basta eroismi."]
      },
      assalto: {
        ok: ["I tirapiedi arrivano in furgone: {A} alza il ponte e restano a bocca aperta sulla rampa sbagliata.",
          "{A} batte tre colpi dall'interno del pilone: i tirapiedi credono ai fantasmi e tornano indietro."],
        perde: ["I tirapiedi verniciano il ponte: la porta di {A} sparisce sotto tre mani di rosso e non si apre più."],
        ferito: ["{A} scappa dalla botola e resta a penzolare sul fiume fino a sera: braccia lunghe come spaghetti."],
        male: ["I tirapiedi bussano a tutti i mattoni, finché uno si apre: {A} in vestaglia. Dopo questa, basta maschera."]
      } },
    "Galeone dei Pirati": { tag: "",
      caccia: {
        ok: ["{A} si mette la benda da pirata tra i bambini in gita: il drone vede una festa e passa oltre.",
          "{A} insegna al pappagallo «Qui non c'è nessuno!»: il drone lo sente e se ne va convinto."],
        perde: ["Il pappagallo si innamora del drone e ripete il nome di {A} per tutto il pomeriggio."],
        ferito: ["{A} si nasconde nel barile delle aringhe: il costume profuma di porto fino a Natale."],
        male: ["Il capitano dei giri turistici offre un posto a {A}: cappello, gancio finto e niente più mantello."]
      },
      assalto: {
        ok: ["{A} spara i cannoni a coriandoli: i tirapiedi, coperti di stelline, si ritirano per spazzolarsi.",
          "I tirapiedi salgono sulla passerella: {A} la toglie e restano in acqua col pappagallo che ride."],
        perde: ["I bambini prendono il galeone per una giostra: il Comune lo sposta al parco e sfratta {A}."],
        ferito: ["{A} scende dalle vele con una corda e si impiglia: mezzo mantello resta lassù a fare da bandiera."],
        male: ["I tirapiedi tagliano gli ormeggi, il galeone prende il largo e {A} scopre che il mare batte i tetti."]
      } },
    "Casa Intelligente": { tag: "",
      caccia: {
        ok: ["La casa di {A} vede il drone e gli manda la ninna nanna dal citofono: quello si addormenta sul prato.",
          "{A} dice «Casa, fai la vuota»: partono le ragnatele finte e il drone segna «disabitata dal 1950»."],
        perde: ["La casa saluta il drone dal citofono: «Benvenuto! {A} è in cucina». Indirizzo registrato."],
        ferito: ["{A} chiede le luci spente, la casa spegne pure le scale: il drone non vede, il mignolo sì."],
        male: ["La casa prepara la tisana e {A} si gode il divano che si reclina da solo: basta, niente più uscite."]
      },
      assalto: {
        ok: ["{A} sguinzaglia il robot aspirapolvere: insegue le caviglie dei tirapiedi finché escono saltellando.",
          "{A} dice «Casa, accogli gli ospiti»: la casa apre la doccia sopra la porta. ¦ Benvenuti."],
        perde: ["Parte l'aggiornamento: la casa chiude fuori {A}, fa entrare i tirapiedi e chiede una nuova password."],
        ferito: ["La porta automatica scambia {A} per un tirapiedi e si chiude di colpo: il mantello resta a metà."],
        male: ["La casa sfratta i tirapiedi e prepara la vasca: {A} ci entra, e il mantello da oggi è il tappetino."]
      } },
    "Base sotto la Fontana": { tag: "",
      caccia: {
        ok: ["{A} gira la statua e si chiude sotto: il drone guarda, vede solo acqua e una sirena di marmo.",
          "Il drone si affaccia alla vasca: {A} aziona lo spruzzo e lo manda sul balcone del terzo piano."],
        perde: ["Un turista centra la leva segreta con una monetina: la statua gira e il drone vede {A} in pigiama."],
        ferito: ["Mentre {A} aspetta sotto, i turisti lanciano monetine: la testa esce a pois come un salvadanaio."],
        male: ["Con le monetine che piovono, {A} decide di vivere di rendita: mantello nel cassetto."]
      },
      assalto: {
        ok: ["{A} spalanca gli spruzzi mentre i tirapiedi cercano la porta: se ne vanno lavati, asciutti mai.",
          "I tirapiedi provano a girare tutte le statue della piazza: {A} intanto mangia un gelato nel covo."],
        perde: ["I tirapiedi battono i piedi in piazza, il soffitto pieno di crepe cede: il covo di {A} adesso è una vasca."],
        ferito: ["{A} scappa dal tubo della fontana e beve mezzo acquedotto: a ogni parola esce una bolla."],
        male: ["{A} spunta dalla fontana davanti a una scolaresca che ride fino alle lacrime: meglio chiudere qui."]
      } },
    "Piramide Segreta": { tag: "",
      caccia: {
        ok: ["{A} si fascia di carta igienica e sta in piedi nel sarcofago: il drone chiede scusa e richiude.",
          "{A} fa leggere al drone un geroglifico: è la parola «sabbia», e una duna se lo mangia."],
        perde: ["La mummia, offesa perché {A} usa il sarcofago come panca, esce in cima a fare segni al drone."],
        ferito: ["{A} si infila nel corridoio segreto e mangia mezzo chilo di sabbia: ora ogni parola scricchiola."],
        male: ["Nel sarcofago {A} trova un cruciverba egizio: il drone se n'è andato da un pezzo, il 3 verticale no."]
      },
      assalto: {
        ok: ["{A} manda i tirapiedi alla porta della mummia che fa il bagno: urla tanto che filano fino al mare.",
          "{A} tira la leva del corridoio: il pavimento diventa scivolo e i tirapiedi escono dritti su un cammello."],
        perde: ["I tirapiedi smontano la piramide dalla punta per rivenderla a pezzi: a sera resta solo il tappeto di {A}."],
        ferito: ["Scappando, {A} pesta il trabocchetto di casa: un getto di talco antico, e sembra Natale sulla testa."],
        male: ["La mummia vuole la rivincita a briscola con {A}: ha tremila anni di pazienza, e bara pure."]
      } },
    "Palazzo Reale di Wakanda": { tag: "",
      caccia: {
        ok: ["{A} preme un bottone a caso e il palazzo diventa invisibile: il drone ci sbatte contro di muso.",
          "{A} dice «scudo» per sbaglio al posto di «lampada»: il drone rimbalza e torna a casa a fischiare."],
        perde: ["{A} chiede al palazzo di spegnere la luce, e quello spegne l'invisibilità davanti a tutta la città."],
        ferito: ["{A} sale sul treno magnetico senza sapere dov'è il freno: le guance arrivano dopo il resto."],
        male: ["{A} trova il letto che canta la ninna nanna: il palazzo è salvo, la carriera da eroe dorme."]
      },
      assalto: {
        ok: ["{A} preme il tasto rosso: un treno magnetico passa e carica tutti i tirapiedi verso il capolinea.",
          "{A} saluta i tirapiedi da dietro la porta invisibile, e loro ci sbattono il naso uno dopo l'altro."],
        perde: ["I tirapiedi premono «Ripristina dati di fabbrica»: il palazzo torna vuoto e {A} resta sul prato."],
        ferito: ["{A} scappa dal corridoio scanner: il costume esce senza una manica, classificata come arma."],
        male: ["La voce del palazzo dà a {A} la lezione di 800 pagine sui comandi: la finirà in pensione."]
      } },
    "Caverna del Drago": { tag: "",
      caccia: {
        ok: ["{A} solletica il naso del drago: uno starnuto, e il drone torna in città sotto forma di tostapane.",
          "{A} si sdraia sulle monete e russa col drago in coro: il drone registra «due draghi» e scappa."],
        perde: ["Il drago scambia {A} per un soprammobile rubato e butta fuori tutto il covo per contare l'oro."],
        ferito: ["{A} si nasconde dietro la coda, il drago sbadiglia: sopracciglia tostate e odore di grigliata."],
        male: ["Il drago si affeziona, posa la zampa sul mantello di {A} e dorme: di lì non si muove più nessuno."]
      },
      assalto: {
        ok: ["{A} dice ai tirapiedi «parlate piano», loro urlano «COSA?»: il drago apre un occhio e spariscono.",
          "{A} lancia una moneta d'oro fuori dalla grotta: il drago corre a riprenderla e travolge l'intera squadra."],
        perde: ["I tirapiedi cantano una ninna nanna al drago, che dorme mentre portano via oro, letto e covo di {A}."],
        ferito: ["{A} attraversa la nuvola di zolfo per scappare: i capelli restano gialli e profumano di uovo sodo."],
        male: ["Il draghetto si addormenta in braccio a {A}: chi lo sveglia finisce arrosto, quindi basta missioni."]
      } },
    "Isola Volante": { tag: "",
      caccia: {
        ok: ["{A} spinge l'isola dentro un nuvolone: il drone la cerca tra il bianco e finisce in grandine.",
          "Il drone sale fin lassù: {A} apre la cascata, e quello torna giù più in fretta di com'era salito."],
        perde: ["{A} molla l'àncora per la spesa, e il vento porta via il covo fino in un altro continente."],
        ferito: ["{A} sporge la testa per spiare il drone: il vento lassù fa i capelli a ciambella."],
        male: ["{A} si sdraia sul bordo a guardare la città dall'alto, così piccola, e decide che da lì va benissimo."]
      },
      assalto: {
        ok: ["I tirapiedi arrivano in mongolfiera: {A} inclina l'isola e il pallone scivola via come una bolla.",
          "{A} fa ombra con l'isola sul camion dei tirapiedi, che credono sia sera e vanno a dormire."],
        perde: ["I tirapiedi legano l'isola a un camion del mercato: il covo di {A} ora fa da tettoia al fruttivendolo."],
        ferito: ["{A} scappa giù da una liana troppo corta e finisce su un balcone, costume fatto a frange."],
        male: ["I tirapiedi soffiano l'isola sopra un atollo con le palme: {A} scende, si toglie le scarpe e resta."]
      } },
    "Palazzo Reale": { tag: "",
      caccia: {
        ok: ["{A} passa dietro il ritratto del re e mette gli occhi nei due buchi: il drone fa la riverenza e va.",
          "Il drone entra senza inchinarsi: il ciambellano lo caccia a colpi di piumino, e {A} finisce il tè."],
        perde: ["La regina apre il palazzo alle visite guidate: la guida indica il letto di {A} a tre pullman e un drone."],
        ferito: ["{A} scappa sul parquet appena lucidato e scivola per trecento stanze: i pantaloni fumano ancora."],
        male: ["{A} cerca il bagno tra le trecento stanze e, trovandone una col letto a baldacchino, resta lì."]
      },
      assalto: {
        ok: ["{A} annuncia che a corte si entra camminando all'indietro: i tirapiedi ci provano e rotolano giù per le scale.",
          "{A} sta col colbacco tra le guardie che non ridono mai: i tirapiedi fanno le smorfie e perdono la gara."],
        perde: ["I tirapiedi presentano un albero genealogico col Dottor Malumore re: il covo di {A} passa a lui."],
        ferito: ["{A} si infila nel passaggio segreto del camino: esce nel salone delle feste color carbone."],
        male: ["{A} fa mille inchini di fila per confondere i tirapiedi: la schiena resta piegata e il volo è finito."]
      } },
    "Stanza dentro la Diga": { tag: "",
      caccia: {
        ok: ["Il drone si avvicina: {A} apre il rubinetto di servizio e lo spruzzo lo stende sul sasso di fronte.",
          "{A} canta sotto il ronzio delle turbine: il drone sente solo «bzzz», lo scambia per un frigo e va."],
        perde: ["Il guardiano viene a controllare le turbine e chiude la stanza col lucchetto: {A} resta fuori."],
        ferito: ["{A} non muove un dito per tre ore nell'umidità: in testa ora crescono i funghetti."],
        male: ["Il ronzio delle turbine è così dolce che {A} dorme quattro giorni e al risveglio non ricorda i tetti."]
      },
      assalto: {
        ok: ["{A} apre lo scarico piccolo: un muretto d'acqua fa da porta e i tirapiedi non vogliono bagnarsi i calzini.",
          "I tirapiedi provano la scaletta: {A} accende il ventilatore della turbina e il berretto di tutti vola via."],
        perde: ["I tirapiedi fanno un foro per guardare dentro, poi cento: la stanza di {A} è uno scolapasta."],
        ferito: ["{A} scappa dal condotto dell'acqua: quando esce ha i piedi a pinne per l'umidità e scivola sul selciato."],
        male: ["{A} trova le parole crociate del guardiano: il 12 orizzontale non viene, e finché non viene non si esce."]
      } },
    "Box dell'Autodromo": { tag: "r",
      caccia: {
        ok: ["{A} si mette casco e tuta tra venti meccanici identici: il drone li conta due volte e va in tilt.",
          "Il drone si affaccia al box: {A} dà il via con la bandiera a scacchi e la macchina lo porta via sul cofano."],
        perde: ["Il telecronista urla a tutto l'autodromo che {A} ha il mantello sotto la tuta: box bruciato."],
        ferito: ["{A} si nasconde nella pila di gomme, che rotola fino alla curva: la testa gira ancora a ogni rotonda."],
        male: ["Al pit stop {A} cambia quattro gomme in un secondo: la scuderia chiude il cancello e non molla più."]
      },
      assalto: {
        ok: ["{A} abbassa la serranda a metà: il primo tirapiedi ci sbatte il casco, gli altri inciampano su di lui.",
          "{A} regala ai tirapiedi un giro di pista di prova: al terzo tornante chiedono un sacchetto e la mamma."],
        perde: ["I tirapiedi agganciano il box al camion della scuderia: il covo di {A} ora gareggia in un altro paese."],
        ferito: ["{A} scappa sull'auto senza sedile: il fondoschiena racconta ogni sasso della pista."],
        male: ["{A} semina i tirapiedi e non sa più frenare: al giro trecento saluta col mantello dal finestrino. ¦ Ciao."]
      } },
    "Relitto in Fondo al Mare": { tag: "",
      caccia: {
        ok: ["{A} si mette il cappello del comandante e fa il saluto: il drone risponde al saluto e affonda.",
          "Il drone scende nel relitto di {A}: il polpo inquilino lo abbraccia con otto braccia e non lo molla più."],
        perde: ["Una gita di subacquei trova il salone e si fa i selfie col letto di {A}: covo segnato su ogni mappa."],
        ferito: ["{A} trattiene il fiato dietro un baule: le guance restano a palloncino come il pesce palla."],
        male: ["Il drone passa e {A} trova il pianoforte in fondo al salone: suona per le murene, ogni sera."]
      },
      assalto: {
        ok: ["I tirapiedi arrivano con le pinne al contrario: {A} li guarda nuotare all'indietro fino in porto.",
          "{A} apre il forziere: i tirapiedi si azzuffano per i dobloni di cioccolato e il polpo li chiude dentro."],
        perde: ["I tirapiedi tirano su il transatlantico con la gru: il covo di {A} è un museo col biglietto."],
        ferito: ["{A} scappa e il polpo si aggrappa al mantello: restano le impronte a ventosa su tutta la schiena."],
        male: ["Il polpo si convince che {A} sia roba sua: otto braccia intorno alla vita e non si esce più dal salotto."]
      } },
    "Terme Romane Sotterranee": { tag: "",
      caccia: {
        ok: ["{A} alza il vapore: la lente del drone si appanna e quello atterra in vasca come un biscotto.",
          "{A} si mette a torso dritto tra le statue, lenzuolo addosso: il drone legge «senatore» e passa."],
        perde: ["Gli archeologi trovano le terme e mettono il cartello «Ingresso 8 euro»: al covo di {A} fanno la fila."],
        ferito: ["{A} si nasconde sott'acqua calda troppo a lungo: le dita restano raggrinzite come datteri."],
        male: ["Nella vasca tiepida {A} si addormenta e sogna l'impero: ora gira in lenzuolo e pretende l'uva sbucciata."]
      },
      assalto: {
        ok: ["I tirapiedi entrano sudati: {A} offre asciugamani e tra una vasca e l'altra dimenticano perché erano lì.",
          "{A} passa il sapone sul mosaico: i tirapiedi pattinano tra le colonne e finiscono nell'acqua gelata."],
        perde: ["I tirapiedi tolgono il tappo di marmo: le terme si svuotano e crolla il covo di {A}, a secco."],
        ferito: ["{A} scappa dal condotto del vapore ed esce con la pelle rosa gambero e i capelli a nuvola."],
        male: ["Il capo tirapiedi fa a {A} un massaggio così buono che la prossima missione è rimandata al secolo dopo."]
      } },
    "Baita in Cima alla Montagna": { tag: "",
      caccia: {
        ok: ["{A} mette la polenta a bollire: il fumo appanna il drone, che scambia la baita per una nuvola.",
          "{A} grida «non c'è nessuno» e l'eco lo ripete da sette vette: il drone ci crede alla settima."],
        perde: ["{A} accende il camino troppo forte: la neve intorno si scioglie, e la baita scivola fino a valle."],
        ferito: ["{A} aspetta fuori nella neve perché il drone passa: naso rosso semaforo e voce di ghiacciaio."],
        male: ["Il drone se ne va e {A} assaggia la prima forchettata di polenta col gorgonzola: da lì non si scende più."]
      },
      assalto: {
        ok: ["I tirapiedi salgono in seggiovia: {A} spegne il motore e restano a dondolare a metà fino a domani.",
          "{A} fa rotolare una pallina di neve: a valle arriva grande come una casa, coi tirapiedi dentro."],
        perde: ["I tirapiedi mettono su un rifugio con musica: il covo di {A} adesso ha quattrocento sciatori e il karaoke."],
        ferito: ["{A} scende a slitta su una padella della polenta: il fondo del costume resta liscio e bruciato."],
        male: ["{A} offre polenta ai tirapiedi: bis, tris, e il pranzo finisce che è primavera. ¦ Nessuno si alza."]
      } },
    "Stanza nella Torre di Pisa": { tag: "",
      caccia: {
        ok: ["{A} si piega di lato come i turisti in foto: il drone si mette dritto, non capisce più niente e cade.",
          "Il drone entra dalla finestra storta: {A} lascia andare la palla da bowling, che lo trova da sola."],
        perde: ["Gli operai raddrizzano la torre di due gradi: i mobili di {A} ora sono al piano dei turisti."],
        ferito: ["{A} si nasconde nell'armadio, che scivola fino al muro: la spalla pende a sinistra come la torre."],
        male: ["Al centesimo piatto di minestra rovesciato {A} trasloca in pianura e, finalmente a livello, non si muove più."]
      },
      assalto: {
        ok: ["{A} rovescia le biglie in cima alle scale: i tirapiedi scendono tutti i 294 gradini senza toccarli.",
          "I tirapiedi spingono la porta di {A}: la torre scricchiola e scappano per non pagare i danni."],
        perde: ["I tirapiedi mettono una zeppa sotto la torre: la stanza di {A} è dritta, noiosa e nella guida turistica."],
        ferito: ["{A} scivola giù per il corrimano storto: 294 gradini dopo, i pantaloni fumano e il sedere pure."],
        male: ["{A} resta in posa per i turisti che vogliono la foto: la fila è lunga fino a Lucca, addio mantello."]
      } },
    "Colosseo di Notte": { tag: "",
      caccia: {
        ok: ["{A} si mette l'elmo e chiede 5 euro per la foto: il drone non ha il portafoglio e se ne va.",
          "Il drone passa tra gli archi: i gatti del Colosseo saltano tutti insieme e {A} li dirige con un fischio."],
        perde: ["Il custode notturno sente russare {A} nel sotterraneo e chiude il cancello con la chiave nuova."],
        ferito: ["{A} dorme sulla pietra dei leoni per aspettare il drone: al mattino la schiena è un arco romano."],
        male: ["I gatti eleggono {A} capo colonia: ogni notte crocchette, e non c'è missione che valga le fusa."]
      },
      assalto: {
        ok: ["{A} fa «uuh» sotto gli archi: l'eco triplica e i tirapiedi credono in un esercito di fantasmi romani.",
          "I tirapiedi entrano nell'arena: {A} alza il pollice in giù da sopra e loro si sdraiano per la vergogna."],
        perde: ["I tirapiedi prenotano il Colosseo per la loro sagra: i tavoli finiscono sopra il covo di {A}."],
        ferito: ["{A} scappa tra le colonne e inciampa in un gatto che dorme: costume pieno di pelo e orgoglio a pezzi."],
        male: ["Un turista scambia {A} per il figurante dei gladiatori e la mancia è così buona che si cambia lavoro."]
      } },
    "Stazione Radar": { tag: "",
      caccia: {
        ok: ["Il radar fa bip un'ora prima: {A} appende «Torno subito» e il drone aspetta fuori fino a scaricarsi.",
          "{A} manda al radar l'immagine di una pecora gigante: il drone la vede e chiede il trasferimento."],
        perde: ["{A} si addormenta sul tasto «bip»: il suono guida il drone dritto fino alla porta."],
        ferito: ["{A} fissa lo schermo verde tutta la notte per contare i droni: ora vede tutto a pallini che girano."],
        male: ["Sul radar compare uno stormo di rondini: {A} passa ai binocoli e il mantello fa da telo per il birdwatching."]
      },
      assalto: {
        ok: ["{A} li vede sul radar a dieci chilometri: c'è tutto il tempo di scavare una buca proprio sul sentiero.",
          "{A} accende la sirena mentre i tirapiedi salgono sotto l'antenna: scappano convinti che sia l'allarme finale."],
        perde: ["I tirapiedi girano l'antenna verso il satellite delle partite: il covo di {A} è ora un bar sport."],
        ferito: ["{A} scappa tra le pecore del pascolo: il costume si riempie di lana e prude in modo professionale."],
        male: ["Un agnellino del pascolo si affeziona a {A} e non dorme senza: le notti da eroe sono finite."]
      } },
    "Studio di Registrazione": { tag: "r",
      caccia: {
        ok: ["{A} si chiude nella cabina insonorizzata: il drone bussa, non sente niente e conclude che è un armadio.",
          "{A} manda nell'antenna i cori alpini: il drone li capta e va a cercare in montagna."],
        perde: ["Il tasto «REC» era acceso da stamattina: il disco con la voce di {A} esce in radio con indirizzo."],
        ferito: ["{A} si nasconde nella batteria e si addormenta sul microfono: orecchie che rimbombano tutta la notte."],
        male: ["{A} registra uno scherzo per ingannare l'attesa e la canzone vince il disco d'oro dei condomini."]
      },
      assalto: {
        ok: ["I tirapiedi entrano: {A} preme «play» sul coro dei nani e quelli si mettono a cantare e dimenticano tutto.",
          "{A} registra la propria voce e la mette in loop dalla cabina: i tirapiedi sfondano la porta sbagliata."],
        perde: ["I tirapiedi fanno il loro disco di canzoni grigie e occupano lo studio: di covo per {A} non resta un angolo."],
        ferito: ["{A} scappa dalla finestrella insonorizzata: fuori il mondo è così rumoroso che le orecchie fischiano."],
        male: ["I tirapiedi chiedono un'altra canzone, poi un'altra: {A} canta da un anno e non ha ancora finito."]
      } },
    "Stazione Spaziale": { tag: "",
      caccia: {
        ok: ["{A} galleggia dietro l'oblò col panino in mano: il drone vede un formaggio volante e rinuncia.",
          "Quando il drone guarda in su, la stazione è già dall'altra parte del mondo: {A} saluta dopo novanta minuti."],
        perde: ["{A} lascia scappare un minestrone senza gravità: entra nel quadro comandi e la stazione torna giù."],
        ferito: ["{A} si nasconde fluttuando nel ripostiglio e si sveglia a testa in giù: la faccia è un palloncino."],
        male: ["{A} scopre che da lassù il tramonto si vede sedici volte al giorno: nessuna missione vale il diciassettesimo."]
      },
      assalto: {
        ok: ["I tirapiedi bussano dalla capsula: {A} apre lo sportello sbagliato, e loro salutano a ogni giro di Terra.",
          "{A} libera una bolla d'aranciata: i tirapiedi ci si appiccicano dentro e partono verso Marte."],
        perde: ["I tirapiedi tirano la maniglia con su scritto «Sgancio»: il modulo di {A} diventa una stella cadente."],
        ferito: ["{A} scappa a spinta dal soffitto e rimbalza per tutto il corridoio: la schiena sa dove sono i bulloni."],
        male: ["Tornando sulla Terra, {A} non ricorda più come si cammina: dopo il corso di passi, resta tra le aiuole."]
      } },
    "La Fortezza di Ghiaccio di Superman": { tag: "",
      caccia: {
        ok: ["{A} si mette dietro i cristalli: il drone vede mille copie, sceglie la sbagliata e si schianta.",
          "{A} gira l'enorme chiave: porta chiusa, il drone si congela sulla soglia e fa il ghiacciolo."],
        perde: ["{A} accende il riscaldamento per i piedi freddi, e la fortezza torna un laghetto."],
        ferito: ["{A} prova se il ghiaccio è buono con la lingua: il drone va via, la lingua resta fino alle nove."],
        male: ["Tra i cristalli c'è un silenzio così bello che {A} appende il mantello a una stalattite e resta."]
      },
      assalto: {
        ok: ["{A} lascia entrare i tirapiedi: scivolano sul pavimento e fanno curling fino al burrone di neve.",
          "I tirapiedi provano con la chiave, che pesa quanto un camion: {A} li guarda sudare col tè in mano."],
        perde: ["I tirapiedi portano dei phon industriali: la fortezza di {A} diventa la più grande pozzanghera polare."],
        ferito: ["{A} fugge dal foro di aerazione e si gela il mantello, che ora sta dritto come un asse da stiro."],
        male: ["{A} si mette a scolpire statue di ghiaccio mentre i tirapiedi guardano: piacciono a tutti, è arte."]
      } },
    "Soffitta della Nonna": { tag: "",
      caccia: {
        ok: ["{A} si infila nel baule dei maglioni: il drone annusa la naftalina e scappa starnutendo.",
          "{A} mette alla finestra il manichino col velo da sposa: il drone fa gli auguri e se ne va."],
        perde: ["Il drone vede il mantello di {A} steso accanto alle sottovesti: la soffitta è sul giornale."],
        ferito: ["{A} si rintana sotto tre coperte di lana in agosto: il drone va, il costume resta infeltrito."],
        male: ["Nel baule {A} trova i ferri da maglia: un maglione, poi cento. Con gli eroi si chiude qui."]
      },
      assalto: {
        ok: ["{A} rovescia un barattolo di biglie sulla scala a pioli: i tirapiedi scendono in un colpo solo.",
          "Con la vecchia macchina da cucire {A} unisce le tute dei tirapiedi: se ne vanno a trenino."],
        perde: ["I tirapiedi aprono tutti i bauli: la nonna chiude la soffitta a chiave e il covo di {A} è perso."],
        ferito: ["{A} tira cuscini ai tirapiedi: li mette in fuga, ma resta a tossire piume per una settimana."],
        male: ["I tirapiedi sfogliano l'album di famiglia per ore: {A} serve il tè e non smette più. Fine imprese."]
      } },
    "Camper": { tag: "",
      caccia: {
        ok: ["{A} mette in moto e va a fare la spesa col covo addosso: il drone sorveglia un parcheggio vuoto.",
          "Il drone guarda dal finestrino: {A} stende mutande su un filo e quello, per pudore, gira al largo."],
        perde: ["{A} parcheggia in discesa senza freno a mano: il camper va a farsi un bagno nel fiume."],
        ferito: ["{A} chiude il tavolo che diventa letto, con sé dentro: drone beffato, schiena a fisarmonica."],
        male: ["Scappando dal drone {A} arriva in Puglia: trova un campeggio con le orecchiette e non torna più."]
      },
      assalto: {
        ok: ["I tirapiedi bussano alla portiera: {A} parte piano, loro rincorrono per tre chilometri e mollano.",
          "{A} frigge cipolle sul fornellino con la porta aperta: i tirapiedi piangono e non trovano la maniglia."],
        perde: ["I tirapiedi agganciano il camper al carro attrezzi: {A} salta giù in pigiama e lo saluta."],
        ferito: ["{A} sterza di colpo per scrollarli: cadono loro, ma anche la pentola di sugo sul costume."],
        male: ["I tirapiedi vogliono giocare a carte sul tavolino: {A} si unisce, e il torneo d'estate vince sui tetti."]
      } },
    "Retro della Pizzeria": { tag: "",
      caccia: {
        ok: ["{A} si butta nella farina: il drone vede solo un sacco che respira piano e passa oltre.",
          "{A} spalanca il forno a legna: fra quattrocento gradi il drone non distingue più nessuno."],
        perde: ["{A} urta la torre dei cartoni, che crolla in strada: il drone guarda dentro e il covo è andato."],
        ferito: ["{A} si nasconde dietro il forno acceso: il drone tira dritto, la schiena esce ben cotta."],
        male: ["{A} impasta per sembrare del mestiere e l'impasto viene divino: il mantello finisce nella madia."]
      },
      assalto: {
        ok: ["{A} lancia dischi d'impasto: uno a faccia, e i tirapiedi restano lì a lievitare.",
          "I tirapiedi entrano affamati: {A} serve una quattro formaggi e si addormentano sui cartoni."],
        perde: ["I tirapiedi chiamano l'ufficio d'igiene: sigilli sulla porta, e il covo di {A} non c'è più."],
        ferito: ["{A} unge il pavimento, i tirapiedi volano e poi vola anche chi ha unto: mantello mai più pulito."],
        male: ["I tirapiedi chiedono il tris di margherite: {A} scopre la vocazione e passa al grembiule."]
      } },
    "Casa sull'Albero": { tag: "",
      caccia: {
        ok: ["{A} tira su la scala di corda e si copre di foglie: il drone vede un ramo e un nido.",
          "Il drone si avvicina ai rami: {A} gli tira una raffica di ghiande e quello va a sbattere."],
        perde: ["{A} si muove sul pavimento di assi: l'albero scricchiola, la casa scende al piano terra a pezzi."],
        ferito: ["{A} si mimetizza da ramo: il drone ci casca, e ci casca pure un piccione che ci fa il nido."],
        male: ["Mentre il drone gira, {A} prova l'amaca tra i rami: ci sta così bene che ci appende anche il mantello."]
      },
      assalto: {
        ok: ["I tirapiedi arrivano sotto: {A} mostra il cartello «Vietato ai grandi» e se ne vanno delusi.",
          "{A} cala il secchio con la carrucola: dentro c'è una merenda, i tirapiedi litigano e si scordano tutto."],
        perde: ["I tirapiedi segano il ramo giusto: la casetta di {A} atterra in cortile e ora ci tengono le bici."],
        ferito: ["{A} scappa dondolando con la corda: semina i tirapiedi e si fa un bel tuffo tra le ortiche."],
        male: ["I tirapiedi chiedono di entrare nel club: {A} diventa presidente e si occupa solo di tessere."]
      } },
    "Cabina di Proiezione del Cinema": { tag: "",
      caccia: {
        ok: ["{A} proietta sul palazzo di fronte un eroe gigante che corre: il drone lo insegue in tangenziale.",
          "Il drone entra in sala: {A} fa partire un film horror e il coso si spegne sotto una poltrona."],
        perde: ["{A} passa davanti al proiettore: l'ombra del mantello va sullo schermo e il cinema sa tutto."],
        ferito: ["{A} si arrotola nella pellicola come una bobina: il drone ci casca, restano righe su tutta la faccia."],
        male: ["Mentre il drone cerca, {A} guarda un film dopo l'altro: ora scrive recensioni e basta eroismi."]
      },
      assalto: {
        ok: ["{A} punta il proiettore in faccia ai tirapiedi: vedono pallini fino a domani e se ne vanno.",
          "{A} srotola la pellicola per le scale: i tirapiedi si impigliano come in una ragnatela di film muto."],
        perde: ["I tirapiedi rompono il proiettore: il cinema chiude e la cabina di {A} diventa un deposito."],
        ferito: ["{A} fa scivolare i tirapiedi sui popcorn, poi ci scivola anche: gomito blu per due settimane."],
        male: ["{A} mette un film lunghissimo per distrarre i tirapiedi: nasce un cineforum che non finisce più."]
      } },
    "Palestra di Quartiere": { tag: "",
      caccia: {
        ok: ["{A} si mette sulla cyclette con la fascia in fronte: il drone cerca un eroe, non chi suda.",
          "Il drone entra nello spogliatoio: l'aroma dei calzini gli manda in tilt i sensori mentre {A} ride."],
        perde: ["{A} appende il mantello al sacco da boxe: lo nota il drone, e la palestra finisce sulla lista."],
        ferito: ["{A} si chiude dentro il sacco da boxe: il drone non vede, ma il campione si allena proprio ora."],
        male: ["Per fingere normalità {A} fa tre serie di addominali: piacciono troppo, ora insegna il pilates."]
      },
      assalto: {
        ok: ["I tirapiedi aprono la porta: {A} suona il gong e il corso di ginnastica li mette a fare squat.",
          "{A} rotola palle mediche giù per la scala: i tirapiedi vanno giù come birilli e rinunciano."],
        perde: ["I tirapiedi fanno l'abbonamento annuale: la palestra di {A} ora è il loro ritrovo fisso."],
        ferito: ["{A} molla un manubrio per terra per fare paura: scappano tutti tranne il piede che c'era sotto."],
        male: ["I tirapiedi chiedono un allenatore: {A} prende il fischietto e il mantello finisce nel borsone."]
      } },
    "Serra Botanica": { tag: "",
      caccia: {
        ok: ["{A} si veste di foglie in mezzo alle felci: il drone fotografa la più alta e va via.",
          "Il drone si infila dal vetro per spiare {A}: la pianta carnivora se lo pappa come un moscone."],
        perde: ["{A} alza il riscaldamento: la giungla sfonda il tetto e il covo si vede da tutto il quartiere."],
        ferito: ["{A} si rifugia dietro il cactus gigante: il drone passa, le spine restano tutte sul sedere."],
        male: ["Annaffiando nell'attesa, {A} fa fiorire un'orchidea rarissima: da oggi fa mostre, non voli sui tetti."]
      },
      assalto: {
        ok: ["{A} rovescia il concime sui rampicanti: i tirapiedi restano legati ai vasi e fioriscono.",
          "I tirapiedi finiscono tra le ortiche: {A} li guarda scappare grattandosi fino al casello. ¦ Ahi."],
        perde: ["I tirapiedi spruzzano il diserbante: resta un deserto di vasi e il covo di {A} non esiste più."],
        ferito: ["{A} scuote i fiori carichi di polline: tirapiedi in fuga, ma naso a peperone per una settimana."],
        male: ["{A} regala un bonsai a ogni tirapiede: si affezionano, nasce un vivaio e il mantello copre i semi."]
      } },
    "Magazzino del Supermercato": { tag: "",
      caccia: {
        ok: ["{A} si mette in mezzo agli scatoloni con un bollino «3x2»: il drone legge e passa oltre.",
          "{A} alza una torre di carta igienica: il drone non sa guardarci dentro e torna a mani vuote."],
        perde: ["{A} apre un pacco di patatine per l'ansia: lo scricchiolio attira il direttore, che cambia il lucchetto."],
        ferito: ["{A} si chiude nella cella dei surgelati: il drone non sente calore, e nemmeno il naso."],
        male: ["Aspettando il drone {A} riordina gli scaffali per scadenza: il direttore si commuove e assume."]
      },
      assalto: {
        ok: ["I tirapiedi entrano tra i bancali: {A} gira col muletto e li impacchetta nel cellophane.",
          "{A} mette in offerta la merenda all'altoparlante: i tirapiedi corrono alla cassa e restano in coda."],
        perde: ["I tirapiedi fanno l'inventario e trovano il sacco a pelo: il magazzino di {A} chiude per controlli."],
        ferito: ["{A} rovescia una montagna di pelati per fermarli: li ferma, ma uno rimbalza sulla zucca."],
        male: ["I tirapiedi vogliono il turno di notte: {A} si mette a capo della squadra e posa la maschera."]
      } },
    "Sala Giochi": { tag: "r",
      caccia: {
        ok: ["{A} si mette il casco sulla moto finta: il drone vede una gara in corso e non disturba.",
          "{A} accende tutti i flipper insieme: tra luci e campanelle il drone impazzisce e si spegne."],
        perde: ["{A} batte il record del flipper mentre passa il drone: suonano le sirene e il covo è in diretta."],
        ferito: ["{A} si tuffa nella vasca delle palline: il drone non vede, ma una pallina resta nell'orecchio."],
        male: ["Nell'attesa {A} svuota la gru dei peluche: apre un banco premi e saluta i supercattivi per sempre."]
      },
      assalto: {
        ok: ["{A} regala gettoni ai tirapiedi: passano tutto l'assalto al canestro elettronico. ¦ Senza segnare.",
          "{A} accende il tappeto da ballo sotto ai tirapiedi: restano a saltellare fino allo sfinimento."],
        perde: ["I tirapiedi staccano la corrente a tutta la via: la sala fallisce e {A} trova «Affittasi»."],
        ferito: ["{A} dà una manata alla prova di forza: i tirapiedi scappano, ma la mano diventa un guantone."],
        male: ["{A} batte i tirapiedi a calcetto otto volte: chiedono la rivincita ogni sera e l'eroismo salta."]
      } },
    "Teatro Chiuso": { tag: "",
      caccia: {
        ok: ["{A} si infila il costume da albero sul palco: il drone guarda, pensa «scenografia» e se ne va.",
          "Il drone plana in platea: {A} chiude il sipario di velluto e quello si impiglia come un pesce."],
        perde: ["{A} accende il faro sbagliato: esce luce da ogni finestra e il Comune riapre il teatro."],
        ferito: ["{A} salta nella botola del palco: il drone non trova nulla, il sedere trova il fondo."],
        male: ["Per ingannare il drone {A} recita un monologo: il pubblico c'è davvero, ora va in tournée."]
      },
      assalto: {
        ok: ["I tirapiedi irrompono: {A} dal suggeritore detta «Andate a casa» e loro ripetono, ubbidienti.",
          "{A} cala dal soffitto col lenzuolo da fantasma: i tirapiedi scappano urlando dal foyer."],
        perde: ["I tirapiedi vendono poltrone e sipario a un bar: nel teatro spoglio {A} non sa più dove infilarsi."],
        ferito: ["{A} cala il fondale sui tirapiedi: restano sotto in cinque, ma la corda brucia le mani."],
        male: ["I tirapiedi vogliono fare la recita di Natale: {A} dirige, piange di gioia e lascia la maschera."]
      } },
    "Mansarda col Lucernario": { tag: "",
      caccia: {
        ok: ["{A} spegne la luce sotto il lucernario: il drone vede solo il riflesso della luna e prosegue.",
          "Il drone si posa sul vetro: {A} alza il poster di un gatto enorme e il coso decolla terrorizzato."],
        perde: ["{A} apre il lucernario per cambiare aria: il drone entra, fotografa i calzini e tutto è schedato."],
        ferito: ["{A} si alza di scatto per chiudere il vetro: drone fuori, trave in testa. Bernoccolo cosmico."],
        male: ["{A} conta le stelle finché il drone se ne va: si iscrive ad astronomia e il mantello fa da plaid."]
      },
      assalto: {
        ok: ["{A} esce dal lucernario, fa il giro sui tetti e chiude i tirapiedi dentro la mansarda da fuori.",
          "{A} spalanca il lucernario sotto l'acquazzone: i tirapiedi, senza ombrello, se ne vanno."],
        perde: ["I tirapiedi bucano il tetto con la scala: la mansarda diventa un terrazzo e il covo di {A} sfuma."],
        ferito: ["{A} penzola mezz'ora dalle travi finché i tirapiedi vanno via: ora ha braccia da orango."],
        male: ["{A} spiega le costellazioni ai tirapiedi: entusiasmo tale che apre un planetario. Fine missioni."]
      } },
    "Barca sul Fiume": { tag: "",
      caccia: {
        ok: ["{A} infila la barca tra le canne e fa «cra cra»: il drone segna «rane» e torna su.",
          "{A} molla l'ormeggio e scivola via senza rumore: il drone resta a interrogare il molo vuoto."],
        perde: ["{A} leva il tappo sul fondo per cercare il gettone: la barca va a trovare le carpe. ¦ Ciao."],
        ferito: ["{A} si sdraia sotto la rete da pesca: il drone non vede, le zanzare invece fanno festa."],
        male: ["Il drone se ne va, {A} resta sul fiume col cappello di paglia: ormai è troppo bello per scendere."]
      },
      assalto: {
        ok: ["I tirapiedi saltano sul molo: {A} allontana la barca di un metro e fanno tutti il bagno.",
          "{A} agita i remi e schizza acqua gelida: i tirapiedi, col raffreddore già in arrivo, si ritirano."],
        perde: ["I tirapiedi portano la barca in piazza e ci piantano i gerani: {A} può solo annaffiarla."],
        ferito: ["{A} spinge la barca via dalla riva col remo: tirapiedi a terra, spalla bloccata come un'ancora."],
        male: ["I tirapiedi chiedono un giro fino all'altra sponda: {A} fa il traghetto e il mantello diventa vela."]
      } },
    "Campanile": { tag: "r",
      caccia: {
        ok: ["{A} tira la corda appena arriva il drone: la campana lo colpisce e lo manda oltre il fiume.",
          "{A} resta dietro l'orologio: il drone guarda le lancette, si scopre in ritardo e scappa."],
        perde: ["{A} si appende alla corda per nascondersi: scampanio a festa, arriva il paese e il covo è finito."],
        ferito: ["{A} si stringe contro la campana mentre passa il drone: parte il rintocco, le orecchie fischiano."],
        male: ["{A} suona così bene per confondere il drone che il Comune offre il posto fisso. ¦ Domeniche incluse."]
      },
      assalto: {
        ok: ["{A} suona mezzogiorno nelle orecchie dei tirapiedi sulle scale: corrono tutti a pranzo.",
          "{A} si cala con la corda dall'altra parte: i tirapiedi in cima trovano solo rondini offese."],
        perde: ["I tirapiedi portano le campane al ferrovecchio: campanile muto e il covo di {A} sfrattato."],
        ferito: ["{A} tira troppo forte la corda: decolla, centra il soffitto e scende col torcicollo."],
        male: ["I tirapiedi vogliono suonare anche loro: {A} fonda il coro delle campane e lascia il mestiere."]
      } },
    "Autolavaggio": { tag: "",
      caccia: {
        ok: ["Il drone insegue {A} tra i rulli: esce con la cera, lucidissimo e senza memoria.",
          "{A} si copre di schiuma fino al naso: il drone vede una nuvola di sapone e tira dritto."],
        perde: ["{A} usa un gettone e parte tutto il programma: dalle spazzole esce il baccano che il drone cercava."],
        ferito: ["{A} si nasconde tra le spazzole rotanti, che partono: il drone non vede, il costume resta sbiadito."],
        male: ["{A} asciuga un'auto per fingersi addetto: mancia generosa, lavoro fisso e spugna al posto del mantello."]
      },
      assalto: {
        ok: ["I tirapiedi inseguono {A} nel tunnel: parte il lavaggio completo ed escono profumati di limone, arresi.",
          "{A} spara la schiumogena alla porta: i tirapiedi pattinano in cerchio fino a stancarsi."],
        perde: ["I tirapiedi ficcano le chiavi nell'aspiratore: tutto fermo, {A} trova il cartello «Vendesi»."],
        ferito: ["{A} accende l'asciugatore gigante: i tirapiedi volano via, e le guance restano tirate all'indietro."],
        male: ["I tirapiedi portano il furgone da lavare: {A} li serve bene, raddoppiano e nasce un impero del sapone."]
      } },
    "Museo delle Cere": { tag: "",
      caccia: {
        ok: ["{A} si mette in posa tra un pirata e un astronauta: il drone conta le statue e non sospetta.",
          "{A} tiene il braccio alzato tra le statue: il drone lo crede un attaccapanni e se ne va."],
        perde: ["{A} starnutisce in posa davanti a una scolaresca: urla, video e il museo non è più un segreto."],
        ferito: ["{A} resta sotto il faretto caldo senza muoversi: il drone va, la cera cola tutta sui capelli."],
        male: ["{A} fa la statua così bene che il direttore offre un posto d'onore: affare fatto, niente più voli."]
      },
      assalto: {
        ok: ["{A} spegne le luci e fa dondolare un braccio di cera: i tirapiedi scappano gridando «si muove!».",
          "{A} alza il riscaldamento al massimo: la cera si ammorbidisce e i tirapiedi restano appiccicati."],
        perde: ["I tirapiedi accendono le stufe: statue in pozzanghera, e il covo di {A} chiude per colata."],
        ferito: ["{A} si infila nell'armatura del cavaliere: i tirapiedi passano, ma per uscire serve il fabbro."],
        male: ["I turisti pagano per la foto con {A} in posa da pirata: affari d'oro, il mantello va in soffitta."]
      } },
    "Luna Park Chiuso": { tag: "r",
      caccia: {
        ok: ["{A} si mette in mezzo agli specchi deformanti: il drone vede un eroe lungo tre metri e non ci crede.",
          "{A} sale sul cavallino della giostra immobile: il drone guarda e pensa sia un pezzo del carosello."],
        perde: ["{A} tocca il quadro elettrico al buio: si accende la ruota panoramica e il Comune la riapre."],
        ferito: ["{A} si rifugia sul trenino fantasma: il drone non entra, lo scheletro di gomma fa paura a tutti."],
        male: ["Aspettando il drone {A} fa lo zucchero filato: viene perfetto, ora ha un banco alle fiere."]
      },
      assalto: {
        ok: ["I tirapiedi entrano nel tunnel dell'orrore: {A} aziona lo scheletro e scappano senza voltarsi.",
          "{A} accende gli autoscontri e li fa salire: i tirapiedi litigano per un'ora a chi ha dato la botta."],
        perde: ["I tirapiedi si portano via la ruota come souvenir: al suo posto un parcheggio, e {A} trasloca."],
        ferito: ["{A} scappa giù dallo scivolo a spirale: tirapiedi seminati, il fondo dei pantaloni fuma."],
        male: ["I tirapiedi vogliono un giro in giostra: {A} apre il chiosco dei gettoni e la maschera va in soffitta."]
      } },
    "Ufficio Oggetti Smarriti": { tag: "",
      caccia: {
        ok: ["{A} si ficca tra diecimila ombrelli dimenticati: il drone trova solo punte e lascia perdere.",
          "Il drone arriva allo sportello: {A} gli dà il modulo, e lui si scarica al rigo quattro."],
        perde: ["{A} lascia la maschera sul banco: l'impiegato la registra e mezza città viene a reclamarla."],
        ferito: ["{A} si chiude in una valigia smarrita: drone via, ma le ginocchia restano piegate fino a domani."],
        male: ["Frugando nell'attesa {A} scopre l'archivio: etichette, scaffali, timbri. Con i tetti è finita."]
      },
      assalto: {
        ok: ["{A} apre l'armadio degli ombrelli a scatto: si aprono insieme e sparano i tirapiedi in strada.",
          "I tirapiedi reclamano dei guanti persi: {A} consegna moduli, e restano allo sportello fino a chiusura."],
        perde: ["I tirapiedi si portano via tutti gli oggetti: l'ufficio viene soppresso e {A} perde il covo."],
        ferito: ["{A} lancia una dentiera smarrita: i tirapiedi scappano, lei torna indietro e morde un dito."],
        male: ["{A} restituisce un calzino a un tirapiede commosso: che soddisfazione, lo sportello batte il mantello."]
      } },
    "Lavanderia a Gettoni": { tag: "",
      caccia: {
        ok: ["{A} si mette in coda col cesto dei panni: il drone non interrompe chi aspetta l'asciugatrice.",
          "Il drone si infila in un oblò: {A} chiude, parte la centrifuga e quello scorda perfino chi cercava."],
        perde: ["{A} lava il mantello rosso coi bianchi degli altri: tutto rosa, e la padrona vieta l'ingresso a vita."],
        ferito: ["{A} si infila in asciugatrice: il drone passa, e il costume esce taglia da bambola."],
        male: ["Aspettando il drone {A} piega lenzuola come un artista: la lavanderia assume, giù il mantello."]
      },
      assalto: {
        ok: ["I tirapiedi entrano: {A} rovescia l'ammorbidente e scivolano profumati fino al marciapiede.",
          "{A} lancia ai tirapiedi le tute pulite ancora calde: si addormentano tutti sulle sedie di plastica."],
        perde: ["I tirapiedi vuotano la gettoniera e staccano la spina: {A} trova la serranda giù per sempre."],
        ferito: ["{A} si ripara sopra la lavatrice in centrifuga: i tirapiedi mollano, i denti ballano fino a sera."],
        male: ["I tirapiedi chiedono di stirare le tute: {A} apre il servizio a domicilio e col ferro fa meraviglie."]
      } },
    "Garage dello Zio": { tag: "",
      caccia: {
        ok: ["{A} si infila sotto la vecchia utilitaria: il drone vede due scarpe e pensa allo zio. ¦ Come sempre.",
          "{A} accende il trapano arrugginito: il drone lo scambia per un dentista e scappa."],
        perde: ["{A} alza la saracinesca per cercare l'olio: il drone entra, e lo zio per la rabbia affitta tutto."],
        ferito: ["{A} si cala nella buca del meccanico: il drone passa, ma il costume resta nero d'olio."],
        male: ["Smontando un motorino per passare il tempo, {A} si appassiona: apre un'officina e fine dei guai."]
      },
      assalto: {
        ok: ["{A} libera la pila di gomme: rotolano sul vialetto e abbattono i tirapiedi come birilli.",
          "{A} accende la macchina dello zio senza marmitta: i tirapiedi escono dalla nuvola tossendo."],
        perde: ["I tirapiedi smontano il garage vite per vite: il covo di {A} finisce in tre sacchetti."],
        ferito: ["{A} spara il compressore sui tirapiedi: volano via, ma il rinculo gonfia le guance per due giorni."],
        male: ["{A} ripara per cortesia il furgone dei tirapiedi: arrivano clienti e la tuta blu vince sul mantello."]
      } },
    "Archivio del Comune": { tag: "",
      caccia: {
        ok: ["Il drone cerca {A} tra i faldoni: finisce sotto la «Z», dove nessuno ha mai trovato niente.",
          "{A} appende «Torni domani» alla porta: il drone, educatissimo, obbedisce e se ne va."],
        perde: ["{A} sposta un faldone del 1974: crolla tutto a domino e arriva un impiegato vero a controllare."],
        ferito: ["{A} si nasconde tra le carte antiche: il drone non vede, la polvere regala starnuti a mitraglia."],
        male: ["{A} si ambienta tra timbri e faldoni: un posto fisso al Comune non si rifiuta, mantello in cantina."]
      },
      assalto: {
        ok: ["I tirapiedi bussano: {A} chiede il modulo B12 in triplice copia e quelli tornano a casa.",
          "{A} distribuisce numerini: i tirapiedi prendono il 94, lo sportello è al 3 e si arrendono."],
        perde: ["I tirapiedi mandano le carte al macero: in uno stanzone vuoto {A} non ha più dietro cosa sparire."],
        ferito: ["{A} spinge uno scaffale a rotelle contro la porta: tiene, ma il mignolo resta sotto la ruota."],
        male: ["I tirapiedi vogliono un certificato: {A} timbra tutta la mattina, ci prende gusto e lascia la maschera."]
      } },
    "Acquario Comunale": { tag: "",
      caccia: {
        ok: ["{A} si mette la maschera da sub nella vasca dei pesci palla: il drone vede soltanto pesci.",
          "Il drone spia {A} dal vetro: una murena fa un sorrisone da dentista e il coso torna in fabbrica."],
        perde: ["{A} accende i fari delle vasche a mezzanotte: si vede da tutta la piazza, covo bruciato."],
        ferito: ["{A} si ripara tra le meduse: il drone non vede niente, ma il prurito dura una settimana."],
        male: ["{A} dà il secchio di sardine ai pinguini per calmarsi: è il sogno di una vita, mantello riposto."]
      },
      assalto: {
        ok: ["{A} apre il coperchio del polpo: un tentacolo a testa, e i tirapiedi perdono la tuta.",
          "{A} lancia il mangime nel tunnel di vetro: accorrono mille murene e i tirapiedi fanno retromarcia."],
        perde: ["I tirapiedi tolgono il tappo alla vasca grande: acquario chiuso, covo di {A} in fondo al tombino."],
        ferito: ["{A} chiama la foca in soccorso: tirapiedi spazzati via, ma il costume puzza di aringa."],
        male: ["{A} dirige le foche per distrarre i tirapiedi: spettacolo da tutto esaurito, si cambia mestiere."]
      } },
    "Sala da Bowling": { tag: "",
      caccia: {
        ok: ["{A} si mette in fondo alla pista con un cappuccio bianco: il drone conta undici birilli e tira via.",
          "Il drone entra basso sulla corsia: {A} lancia la palla e fa strike sul bersaglio volante."],
        perde: ["{A} appoggia il piede sulla corsia cerata e scivola dentro la macchina dei birilli: si rompe tutto."],
        ferito: ["{A} si nasconde tra le scarpe a noleggio: il drone fugge per la puzza, l'olfatto non torna più."],
        male: ["Mentre il drone cerca, {A} fa tre strike di fila: si iscrive al campionato e saluta il mantello."]
      },
      assalto: {
        ok: ["I tirapiedi avanzano sulla corsia: {A} lancia una palla e li stende tutti, punteggio perfetto.",
          "{A} presta ai tirapiedi le scarpe da bowling: sul cerato partono a pattinare e finiscono in strada."],
        perde: ["I tirapiedi comprano la sala per farci i loro tornei del giovedì: {A} non può più entrare."],
        ferito: ["{A} tira la palla più pesante per fermarli: li ferma, ma il pollice resta nel buco fino a domani."],
        male: ["I tirapiedi vogliono un quarto per la squadra: {A} si unisce, vince la coppa e lascia i tetti."]
      } },
    "Recinto delle Giraffe": { tag: "",
      caccia: {
        ok: ["{A} indica il drone a una giraffa: lo lecca da cima a fondo e l'obiettivo resta appannato.",
          "{A} si mette sotto la pancia di una giraffa: il drone inquadra solo zampe e le conta più volte."],
        perde: ["La giraffa, orgogliosa, abbassa il collo e punta proprio {A} col naso: il drone prende nota."],
        ferito: ["{A} si mimetizza nel fieno: la giraffa fa merenda e si porta via metà del mantello."],
        male: ["La giraffa tira su {A} per il colletto e da lassù la vista è tale che il guardiano assume: basta tetti."]
      },
      assalto: {
        ok: ["{A} mette il fieno sulle teste dei tirapiedi: le giraffe li pettinano a linguate fino alla fuga.",
          "{A} scivola giù dal collo di una giraffa dietro i tirapiedi e chiude il cancello. ¦ Visita guidata."],
        perde: ["I tirapiedi portano le giraffe in un altro zoo: {A} resta in un recinto vuoto, visibile da ogni lato."],
        ferito: ["La giraffa solleva {A} per il costume: la pelle è salva, ma il costume resta appeso lassù."],
        male: ["I tirapiedi si affezionano alla giraffa piccola: {A} insegna a darle il biberon e resta al parco."]
      } },
    "Pista di Pattinaggio": { tag: "",
      caccia: {
        ok: ["{A} pattina in cerchio con la sciarpa in faccia: il drone segue venti giri e si perde.",
          "Il drone scende sulla pista: {A} gli passa sopra la macchina lisciaghiaccio e lo lascia incollato."],
        perde: ["{A} prova una piroetta e la musica si ferma: tutta la pista applaude, e il drone registra."],
        ferito: ["{A} si nasconde sotto la panchina gelata: il drone passa, il sedere resta ghiacciato una settimana."],
        male: ["Il drone se ne va, ma {A} scopre il salto doppio: ora gira il mondo con lo spettacolo sul ghiaccio."]
      },
      assalto: {
        ok: ["I tirapiedi entrano in scarpe da ginnastica: {A} li guarda scivolare uno sull'altro fino al bar.",
          "{A} mette un valzer altissimo: i tirapiedi si abbracciano e volteggiano fino all'uscita."],
        perde: ["I tirapiedi spengono il frigorifero della pista: al mattino il covo di {A} è una pozzanghera."],
        ferito: ["{A} scappa a razzo sui pattini e non trova il freno: le caviglie ballano ancora, anche a letto."],
        male: ["{A} fugge volteggiando tra i tirapiedi e la giuria alza tre dieci: il mantello lascia il posto ai lustrini."]
      } },
    "Set del Film Western": { tag: "",
      caccia: {
        ok: ["{A} si mette un cappellaccio e due baffi tra le comparse: il drone filma e crede sia un film del 1960.",
          "{A} apre la porta finta del saloon: il drone si butta dentro, non trova niente e infilza un cactus."],
        perde: ["La facciata del saloon cade di colpo mentre {A} beve una gassosa: il drone ha tutto in diretta."],
        ferito: ["{A} si nasconde nell'abbeveratoio, che doveva essere finto: tosse da cavallo per una settimana."],
        male: ["Il regista urla «Buona!» vedendo {A} scappare: contratto di dieci film, e la maschera resta in camerino."]
      },
      assalto: {
        ok: ["I tirapiedi arrivano in città: {A} fa cadere la porta del saloon davanti e restano dentro il nulla.",
          "{A} urla «Ciak, si gira!»: i tirapiedi credono di fare le comparse e si danno malati a turno."],
        perde: ["I tirapiedi smontano il paese per farne un garage: {A} si ritrova tra quattro assi e un cavallo finto."],
        ferito: ["{A} scappa sul cavallo a dondolo di scena: dondola tanto che scende col mal di mare."],
        male: ["I tirapiedi propongono un duello a chi mangia più fagioli: {A} vince e apre una trattoria nel saloon."]
      } },
    "Negozio di Materassi": { tag: "",
      caccia: {
        ok: ["{A} si sdraia tra cento letti con la mascherina: il drone segna «cliente che prova» e passa.",
          "{A} salta sul materasso a molle: il drone, curioso, si avvicina e finisce catapultato nel lampadario."],
        perde: ["Il commesso insistente scambia il drone per un cliente e gli dà il nome di {A} per la garanzia."],
        ferito: ["{A} si infila tra due materassi: capelli schiacciati a focaccia ed etichetta stampata in fronte."],
        male: ["{A} prova il materasso ortopedico per attendere il drone: si sveglia in primavera, in pensione."]
      },
      assalto: {
        ok: ["{A} invita i tirapiedi a provare i materassi: cinque minuti e russano tutti in fila.",
          "{A} lascia andare il commesso sui tirapiedi: comprano un materasso a rate e corrono via."],
        perde: ["I tirapiedi fanno la svendita totale: vendono pure il letto sotto cui {A} teneva il covo."],
        ferito: ["{A} scappa rimbalzando di letto in letto e si porta via una molla: per giorni cammina a saltelli."],
        male: ["I tirapiedi ribaltano il negozio, ma {A} dorme così bene che al risveglio gli eroi sembrano un brutto sogno."]
      } },
    "Cabina della Funivia": { tag: "",
      caccia: {
        ok: ["{A} si mette occhiali da sci e berretto: il drone vede la solita settimana bianca e tira dritto.",
          "{A} ferma la cabina in mezzo alla nebbia: il drone gira a vuoto fino a scaricarsi sul prato."],
        perde: ["{A} accende il megafono per chiedere del tempo: il drone sente tutto e segna la cabina numero 4."],
        ferito: ["{A} si appiattisce sotto il sedile mentre la cabina dondola: a terra dondola ancora, e pure al bar."],
        male: ["Dondolando lassù {A} si innamora del silenzio: ora stacca biglietti alla stazione a monte."]
      },
      assalto: {
        ok: ["I tirapiedi aspettano sotto: {A} resta in cabina col panino finché si addormentano sul prato.",
          "I tirapiedi salgono nella cabina di fronte: {A} fa ciao con la mano mentre si allontanano verso valle."],
        perde: ["I tirapiedi appendono «Chiuso fino a primavera»: il gestore stacca la corrente e {A} perde la cabina."],
        ferito: ["{A} scende lungo il cavo appendendosi alla sciarpa: arriva a valle con i guanti che fumano."],
        male: ["I tirapiedi hanno paura del vuoto: {A} tiene loro la mano su e giù, e diventa l'addetto ufficiale."]
      } },
    "Labirinto di Mais": { tag: "",
      caccia: {
        ok: ["Il drone vola basso tra le pannocchie: {A} le scuote, i corvi arrivano e se lo contendono.",
          "{A} si mette il cappello di paglia da spaventapasseri: il drone gira intorno e conta solo corvi."],
        perde: ["Il contadino miete il mais proprio oggi: il labirinto sparisce e {A} resta a braccia aperte."],
        ferito: ["{A} si perde pure e gira due giorni a pannocchie crude: esce con la pancia piena di popcorn."],
        male: ["Cercando l'uscita {A} incontra il contadino, parlano di trattori, e ora ara i campi: basta mantello."]
      },
      assalto: {
        ok: ["I tirapiedi entrano nel mais: si perdono tutti, e {A} li sente gridare «Marco!» «Polo!» per ore.",
          "{A} fischia da tre punti diversi: i tirapiedi corrono in direzioni opposte e si scontrano."],
        perde: ["I tirapiedi chiamano la mietitrebbia: il covo di {A} finisce in farina per la polenta."],
        ferito: ["{A} scappa a testa bassa tra il mais: costume a brandelli e una pannocchia nell'orecchio."],
        male: ["I tirapiedi non trovano l'uscita: {A} li guida, poi a ogni estate vende biglietti per il labirinto."]
      } },
    "Studio del Telegiornale": { tag: "r",
      caccia: {
        ok: ["{A} si mette dietro la scrivania e legge il meteo: il drone si ferma a sentire se deve piovere.",
          "Il drone entra in studio: {A} gli mette davanti la telecamera e quello scappa per timidezza."],
        perde: ["{A} si crede fuori onda e toglie la maschera: tre milioni di spettatori e un drone davanti alla tv."],
        ferito: ["{A} si nasconde dietro lo sfondo finto: crolla la mappa d'Italia e la Sardegna finisce in testa."],
        male: ["Il direttore sente la voce di {A} e offre il telegiornale delle venti: cravatta, e niente più mantello."]
      },
      assalto: {
        ok: ["{A} grida «Siamo in diretta!»: i tirapiedi si pettinano a lungo, sorridono e dimenticano il perché.",
          "{A} annuncia al notiziario uno sconto sulle tute grigie: i tirapiedi corrono a prenderle."],
        perde: ["I tirapiedi prendono il microfono e danno l'indirizzo di {A} in diretta, con la cartina."],
        ferito: ["{A} sguscia sotto il tavolo tra i cavi e prende la scossa: capelli a istrice, anche con la lacca."],
        male: ["{A} scappa in diretta e inciampa nella cartina del meteo: visto da tutti, anche all'estero. Basta tetti."]
      } },
    "Negozio di Strumenti Musicali": { tag: "r",
      caccia: {
        ok: ["{A} si chiude nella custodia del contrabbasso: il drone la scansiona, legge «fragile» e passa.",
          "Il drone si posa sul pianoforte: {A} chiude il coperchio e quello suona una nota triste."],
        perde: ["{A} starnutisce dentro la tromba: il suono arriva fino al drone, che segna numero e via."],
        ferito: ["{A} si nasconde dietro i piatti della batteria: li urta e il fischio nelle orecchie dura due giorni."],
        male: ["Il proprietario sente {A} fare due note al sax per ammazzare il tempo: ora ha una band e una tournée."]
      },
      assalto: {
        ok: ["Ogni passo dei tirapiedi suona un tamburo: {A} li sente arrivare e esce dal retro in punta di piedi.",
          "{A} dirige col mestolo un'orchestra di tromboni: i tirapiedi si tappano le orecchie e spariscono."],
        perde: ["I tirapiedi si portano via tutti gli strumenti per fare una banda: {A} resta in un negozio vuoto."],
        ferito: ["{A} scappa con un tamburo infilato in testa: fino a domenica ogni parola rimbomba."],
        male: ["{A} prende la grancassa per spaventare i tirapiedi e scopre il ritmo: da domani banda del paese."]
      } },
    "Scuola Chiusa per le Vacanze": { tag: "",
      caccia: {
        ok: ["{A} si mette al primo banco col grembiule: il drone segna «ripetente» e va a cercare altrove.",
          "Il drone entra in palestra: {A} gli tira addosso la rete da pallavolo e quello resta lì a fare canestro."],
        perde: ["{A} suona la campanella per prova: il bidello torna dalle ferie e cambia tutti i lucchetti."],
        ferito: ["{A} si chiude in un armadietto della palestra: l'odore di calzini se ne va solo a settembre."],
        male: ["Disegnando sulla lavagna per ingannare l'attesa, {A} scopre la scienza e si iscrive all'università."]
      },
      assalto: {
        ok: ["{A} suona la campanella e dice «Seduti»: i tirapiedi, per riflesso, prendono il quaderno.",
          "{A} scrive sulla lavagna «Domani interrogazione»: i tirapiedi si fingono malati e spariscono."],
        perde: ["I tirapiedi scarabocchiano i muri: il preside dà la colpa a {A} e si riprende la chiave."],
        ferito: ["{A} scappa col materassone da salto: rimbalza oltre il cancello, mantello rimasto sul canestro."],
        male: ["I tirapiedi vogliono finire la terza media: {A} fa da prof, e tra compiti e voti non c'è più tempo."]
      } },
    "Capannone dei Carri di Carnevale": { tag: "",
      caccia: {
        ok: ["{A} si infila nella testa del re di cartapesta: il drone lo guarda negli occhi finti e fa un inchino.",
          "Il drone ispeziona i carri: {A} aziona la leva e la mano gigante lo schiaccia come una mosca."],
        perde: ["Parte la sfilata con il carro di {A} in testa: la maschera cade e il drone ha il video in piazza."],
        ferito: ["{A} si infila nel naso di un carro fresco di colla: il ciuffo resta in piedi fino a primavera."],
        male: ["Il maestro dei carri vede {A} aggiustare un naso di cartapesta: assunzione, e niente più voli."]
      },
      assalto: {
        ok: ["I tirapiedi entrano tra i giganti: {A} fa muovere tutte le bocche e quelli escono urlando.",
          "{A} apre il cannone di coriandoli: i tirapiedi spariscono sotto e si spazzano fino a Pasqua."],
        perde: ["I tirapiedi portano il carro di {A} alla sfilata: vince il primo premio e parte in tournée, col covo dentro."],
        ferito: ["{A} scappa su un carro senza freni e finisce nella colla: naso di cartapesta per una settimana."],
        male: ["Il carro parte con {A} in cima e i tirapiedi dietro: un trionfo. Dopo quegli applausi, i tetti annoiano."]
      } },
    "Cabina della Gru": { tag: "",
      caccia: {
        ok: ["{A} aggancia il drone col gancio della gru e lo appende come un salame: il video mostra solo cielo.",
          "{A} gira il braccio della gru come un ventilatore: il drone prende il volo per la Svizzera."],
        perde: ["{A} muove per sbaglio la leva: la gru posa un bagno chimico in piazza e il cantiere chiude la cabina."],
        ferito: ["{A} aspetta lassù due ore, in mezzo al vento: i capelli restano pettinati verso nord."],
        male: ["Lassù {A} scopre il talento del gruista, posa travi al millimetro e l'impresa assume: basta mantello."]
      },
      assalto: {
        ok: ["{A} saluta dall'alto i tirapiedi sulla scala: al decimo gradino si siedono a riposare e lì restano.",
          "{A} cala il gancio, pesca i tirapiedi per la cintura e li fa girare come panni ad asciugare."],
        perde: ["I tirapiedi smontano la gru per venderla a rate: la cabina di {A} finisce in un cortile, inutile."],
        ferito: ["{A} scappa dondolando dal gancio: fa tre giri di troppo e adesso cammina in cerchio."],
        male: ["I tirapiedi hanno le vertigini e {A} li porta giù in braccio: il Comune assume per recuperare gatti."]
      } },
    "Casa degli Specchi": { tag: "",
      caccia: {
        ok: ["Il drone conta cento riflessi di {A}, segna quello sbagliato e porta al capo la foto di un palo.",
          "{A} si mette davanti allo specchio che allunga: il drone vede uno spilungone e passa oltre."],
        perde: ["{A} alita su uno specchio e ci scrive il nome per noia: il drone lo legge in cento copie."],
        ferito: ["{A} cerca di nascondersi e va dritto contro il vetro: il drone non vede, il naso vede le stelle."],
        male: ["Davanti allo specchio che fa la pancia {A} ride un'ora: apre un cabaret e non torna più."]
      },
      assalto: {
        ok: ["I tirapiedi corrono verso i riflessi di {A} e sbattono nel vetro a turno. ¦ Ding, dong.",
          "{A} manda i tirapiedi allo specchio che rimpicciolisce: si credono all'asilo e chiamano la mamma."],
        perde: ["I tirapiedi rompono tutti gli specchi per stanare {A}: resta un capannone vuoto, senza nascondigli."],
        ferito: ["{A} scappa tra i riflessi e perde il conto: adesso saluta ogni vetrina, e si offende se non risponde."],
        male: ["{A} si vede in cento copie, tutte col costume stropicciato: ne bastava una per decidere di smettere."]
      } },
    "Vecchio Mulino": { tag: "r",
      caccia: {
        ok: ["Il drone si avvicina: {A} molla il freno e la pala lo batte fuori campo come una palla da tennis.",
          "{A} esce bianco di farina e geme «uuuh»: il drone ha un sensore per i fantasmi e se ne vola via."],
        perde: ["Un tornado fa girare le pale così forte che il mulino decolla, col letto di {A} dentro."],
        ferito: ["{A} si nasconde sotto la macina: ne esce con un ciuffo piatto come una piadina."],
        male: ["Il drone se ne va, {A} assaggia il pane appena fatto con la farina di casa e il resto può aspettare."]
      },
      assalto: {
        ok: ["{A} rovescia un sacco dalla finestra: i tirapiedi, bianchi, si scambiano per fantasmi e scappano tra loro.",
          "{A} apre la chiusa: il mulino parte a razzo e le pale caricano i tirapiedi come panni in lavatrice."],
        perde: ["I tirapiedi fanno un fuoco per la merenda con le pale: il covo di {A} resta un muro senza vento."],
        ferito: ["{A} si aggrappa alla pala per fuggire e fa quaranta giri: il pranzo non ha ancora deciso dove stare."],
        male: ["Il fornaio assaggia la farina di {A} e torna ogni alba con la sporta: la macina non si ferma più."]
      } },
    "Negozio di Maschere": { tag: "",
      caccia: {
        ok: ["{A} si appende al muro tra cento facce e non sbatte le ciglia: il drone compra un naso finto e va.",
          "{A} mette ai manichini la propria maschera: il drone ne conta duecento e va in tilt."],
        perde: ["Il proprietario stampa la faccia di {A} come nuovo modello di maschera: la compra pure il drone."],
        ferito: ["{A} prova una maschera da orco con la colla dentro: adesso fa paura al bar, al mattino."],
        male: ["Il drone se ne va, ma con il naso da clown la gente ride: {A} scopre il circo e parte col tendone."]
      },
      assalto: {
        ok: ["{A} mette la maschera del Dottor Malumore e dice «a casa!»: i tirapiedi salutano e vanno.",
          "{A} porge ai tirapiedi le maschere da mostro: si guardano l'un l'altro e scappano urlando."],
        perde: ["I tirapiedi prendono tutte le facce per il loro Carnevale: sugli scaffali vuoti {A} non si mimetizza."],
        ferito: ["{A} scappa con la maschera da maiale che non si toglie: il saluto al portiere è stato un grugnito."],
        male: ["I tirapiedi mettono a {A} una corona di cartone: balli in maschera tutte le sere, fino a primavera."]
      } },
    "Scuola di Ballo": { tag: "",
      caccia: {
        ok: ["{A} balla il tango col manichino: il drone vede solo una coppia felice e per pudore si gira.",
          "{A} accende le luci sugli specchi: il drone vede duecento colleghi e resta a chiacchierare."],
        perde: ["Sul volantino della scuola finisce la faccia di {A}, con la scritta «Guardate chi balla da noi»."],
        ferito: ["{A} si nasconde in spaccata sotto la sbarra: per richiudere le gambe servono due maestre e un cavatappi."],
        male: ["Per confondere il drone {A} fa una piroetta perfetta, e poi cento: non riesce più a smettere di girare."]
      },
      assalto: {
        ok: ["{A} grida «cinque, sei, sette, otto»: i tirapiedi si mettono a tempo e ballano fino a consumarsi le suole.",
          "{A} dà ai tirapiedi il tutù: non riescono a toglierlo e scappano in punta di piedi per la vergogna."],
        perde: ["I tirapiedi provano il tip tap tutti insieme: il pavimento cede, e del covo di {A} resta lo specchio."],
        ferito: ["{A} scappa a passo di valzer e inciampa nella sbarra: il mento ha una riga da un orecchio all'altro."],
        male: ["I tirapiedi litigano per ballare con {A}: il turno dura tutta la notte, poi tutto l'anno."]
      } },
    "Caseificio": { tag: "",
      caccia: {
        ok: ["{A} mette la cuffietta e gira la cagliata: il drone annusa il gorgonzola e si gira dall'altra parte.",
          "Il drone entra: {A} fa rotolare una forma da quaranta chili e lo mette sotto come un tappo."],
        perde: ["Il casaro mette il covo di {A} a stagionare e lo chiude per diciotto mesi."],
        ferito: ["{A} si nasconde nella vasca del siero: il costume odora di ricotta e i gatti fanno la coda."],
        male: ["Assaggiando per passare il tempo, {A} trova il suo grande amore: la mozzarella appena fatta."]
      },
      assalto: {
        ok: ["{A} apre la cantina delle forme stagionate: l'odore stende i tirapiedi, che scappano senza tornare.",
          "{A} rovescia il secchio del siero: i tirapiedi pattinano dritti dentro la forma più grande."],
        perde: ["I tirapiedi mangiano forme intere, e sotto quella più grande c'era il covo di {A}."],
        ferito: ["{A} scappa con un parmigiano sotto braccio e non lo molla più: adesso cammina tutto storto."],
        male: ["I tirapiedi chiedono un panino, {A} lo fa con la scamorza filante: domani si apre la paninoteca."]
      } },
    "Autobus a Due Piani": { tag: "r",
      caccia: {
        ok: ["{A} prende il microfono: «A sinistra, un bellissimo niente». Tutti guardano, drone compreso, e sbatte.",
          "L'autobus passa sotto il ponte basso: {A} si abbassa in tempo, il drone che insegue no."],
        perde: ["Un turista fa il filmino del piano di sopra con {A} in pigiama: il drone lo trova online in un minuto."],
        ferito: ["{A} si alza a guardare se il drone c'è ancora, proprio sotto il ponte: un bernoccolo a due piani."],
        male: ["Al piano di sopra tira un'arietta e si vede tutta la città: {A} fa l'abbonamento annuale, mantello sul sedile."]
      },
      assalto: {
        ok: ["I tirapiedi salgono senza biglietto: {A} chiude le porte e li porta in gita alla discarica.",
          "{A} inchioda all'improvviso: i tirapiedi volano tutti in fondo, tra gli zaini di una gita scolastica."],
        perde: ["I tirapiedi segano il piano di sopra per farne una barca: a {A} rimane la targa dell'autobus."],
        ferito: ["{A} salta dal retro in corsa: le gambe continuano a correre da sole fino all'ora di cena."],
        male: ["I turisti applaudono la fuga e lanciano rose: {A} fa un inchino, poi un altro, e scorda il mantello."]
      } },
    "Gondola": { tag: "",
      caccia: {
        ok: ["{A} si mette il cappello di paglia e canta stonando: il drone chiede il prezzo del giro e scappa.",
          "La gondola passa sotto il ponte basso: {A} si china, il drone no, e fa «ploff» nel canale."],
        perde: ["Due innamorati chiedono il bacio sotto il ponte e il fotografo pubblica tutto, {A} compreso."],
        ferito: ["{A} rema senza fiatare per seminare il drone: le braccia restano a forma di remo."],
        male: ["Il drone se ne va, ma {A} canta al tramonto e un gabbiano si innamora: serenate tutte le sere."]
      },
      assalto: {
        ok: ["{A} dà un colpo di remo e la gondola gira di scatto: i tirapiedi saltano nel vuoto e finiscono a mollo.",
          "I tirapiedi inseguono in pedalò: {A} passa sotto il ponte strettissimo e loro si incastrano a tappo."],
        perde: ["I tirapiedi portano la gondola in piazza per farne una fioriera: il covo di {A} ha le petunie."],
        ferito: ["{A} perde l'equilibrio e finisce a gambe all'aria nel canale: per tre giorni profuma di laguna."],
        male: ["{A} scappa remando fino in mare aperto, e lì il sole, il silenzio e i pesci: non si rema indietro."]
      } },
    "Casetta del Campo da Golf": { tag: "",
      caccia: {
        ok: ["Un vecchietto sussurra «silenzio, prego» e tira: la pallina centra il drone e {A} non ha mosso un dito.",
          "{A} si infila i pantaloni a quadri e finge un putt da tre ore: il drone si annoia a morte e torna a casa."],
        perde: ["La pallina di un principiante sfonda la finestra, poi altre mille: il covo di {A} è una buca."],
        ferito: ["{A} scappa sulla macchinina elettrica in discesa e finisce nel laghetto con le rane in tasca."],
        male: ["Aspettando il drone, {A} fa buca in un colpo: il circolo regala una giacca verde e una tessera a vita."]
      },
      assalto: {
        ok: ["{A} apre il bidone delle palline: i tirapiedi ci pattinano sopra fino al laghetto, a turno.",
          "{A} passa sulla falciatrice a due all'ora: i tirapiedi aspettano educati e scordano perché erano lì."],
        perde: ["I tirapiedi scavano diciotto buche attorno al covo di {A}: la casetta sprofonda nella diciannovesima."],
        ferito: ["{A} si nasconde nella sacca da golf: un socio pesca il ferro 7, e tira la pallina col naso sbagliato."],
        male: ["I tirapiedi propongono di decidere tutto a golf: {A} è ancora alla buca quattro, e il tè è servito."]
      } },
    "Sartoria": { tag: "",
      caccia: {
        ok: ["Sotto la gonna del manichino da sposa c'è {A}: il drone fa gli auguri e se ne va commosso.",
          "Il drone entra: {A} tira il rotolo di stoffa e lo impacchetta come un cappotto da spedire."],
        perde: ["La sarta vende il vestito da sposa con {A} sotto la gonna: il covo va all'altare, coi fiori."],
        ferito: ["{A} si rannicchia tra gli spilli per non fare rumore: per due ore non osa più sedersi."],
        male: ["La sarta usa {A} per provare lo strascico: tre metri di pizzo, e con quello addosso non si vola."]
      },
      assalto: {
        ok: ["{A} lancia un nastro metro sul pavimento: i tirapiedi ci finiscono dentro in fila, uno per taglia.",
          "I tirapiedi restano davanti allo specchio a provarsi le giacche: {A} intanto cuce le tasche insieme."],
        perde: ["I tirapiedi usano il covo di {A} come magazzino di uniformi grigie, fino al soffitto."],
        ferito: ["{A} scappa e la giacca resta cucita al manichino: fugge in canotta e con un solo bottone."],
        male: ["{A} accorcia i pantaloni a un tirapiedi, poi a tutti: tra orli e bottoni non resta un minuto per gli eroi."]
      } },
    "Laboratorio della Pasticceria": { tag: "",
      caccia: {
        ok: ["{A} si fa la barba di panna montata: il drone vede un pasticciere anziano e chiede un cannolo.",
          "{A} lancia farina in aria: il drone non vede niente e finisce a fare da glassa su un bignè."],
        perde: ["La torta a cinque piani con {A} dentro va al matrimonio del capitano dei droni: sorpresa e covo finito."],
        ferito: ["{A} si nasconde nel forno spento, che non era spento: mantello croccante e odore di sfogliatella."],
        male: ["Il profumo di crema vince: {A} assaggia «solo un cannolo», e al centesimo il costume non si chiude più."]
      },
      assalto: {
        ok: ["{A} offre bignè ai tirapiedi: al trentaduesimo si sdraiano sul pavimento e chiedono scusa al mondo.",
          "La porta si apre: {A} attiva la sac à poche e i tirapiedi diventano cannoli che se ne vanno da soli."],
        perde: ["I tirapiedi mangiano il banco, gli scaffali di cioccolato e il covo di {A}: resta una ciliegina."],
        ferito: ["{A} scappa dal retro e scivola sulle uova: ad ogni passo il costume fa la frittata."],
        male: ["{A} sforna una crostata e la mangiano tutti insieme: tre bis dopo, nessuno si ricorda della guerra."]
      } },
    "Ex Caserma dei Pompieri": { tag: "r",
      caccia: {
        ok: ["{A} si infila negli stivali giganti: il drone scansiona due piloni e torna alla base.",
          "{A} aspetta il drone sotto la campana e tira la corda: quello casca giù col suono in testa."],
        perde: ["La sirena parte da sola alle undici: tutta la via si affaccia, e il covo di {A} non è più segreto."],
        ferito: ["{A} scende dal palo troppo in fretta: l'interno delle cosce fuma ancora."],
        male: ["{A} lucida l'autopompa rossa per non pensare al drone: nasce un amore per i tubi che dura una vita."]
      },
      assalto: {
        ok: ["{A} apre l'idrante proprio sull'ingresso: i tirapiedi volano fuori dalla caserma come palline.",
          "I tirapiedi salgono le scale e {A} scende dal palo, poi il contrario: alla decima rampa chiedono l'ascensore."],
        perde: ["I tirapiedi mettono i forni nella caserma: il palo di {A} ora serve a infilzare le pizze."],
        ferito: ["{A} scappa col casco al contrario e inciampa: il mantello resta nel meccanismo del portone."],
        male: ["Tornano i vecchi pompieri, mettono a {A} un piatto davanti e le carte in mano: il torneo dura anni."]
      } },
    "Negozio di Giocattoli": { tag: "",
      caccia: {
        ok: ["{A} si mette tra i peluche con la faccia da orsetto: il drone ne compra uno e non era quello giusto.",
          "{A} accende tutti i robottini: marciano contro il drone e quello si arrende davanti a tanta disciplina."],
        perde: ["Un bambino preme il pancino di {A} credendo fosse un pupazzo: «Ahia!», e il drone sente tutto."],
        ferito: ["{A} si nasconde nella scatola di costruzioni: mille mattoncini stampati sulla schiena."],
        male: ["Il drone passa, ma nel frattempo {A} monta un trenino con tre ponti e non riesce più a lasciarlo."]
      },
      assalto: {
        ok: ["I tirapiedi trovano il trenino elettrico, litigano su chi fa il capostazione e dimenticano {A}.",
          "{A} preme «parla» su trecento bambole insieme: «mamma!» urlano tutte, e i tirapiedi scappano a casa."],
        perde: ["I tirapiedi fanno i saldi: vendono tutto, scaffali e covo di {A} compresi, al bambino più ricco."],
        ferito: ["{A} fugge sui pattini giocattolo, numero 24: le caviglie chiedono il divorzio."],
        male: ["I tirapiedi giocano a cucina con {A}: il tè finto è ottimo, e a questo tavolo non si parla di eroi."]
      } },
    "Radio di Quartiere": { tag: "r",
      caccia: {
        ok: ["{A} legge in onda: «drone avvistato a Milano»: quello si volta e parte per Milano.",
          "{A} dedica al drone la canzone più triste del mondo: si ferma a mezz'aria e piange fino a scaricarsi."],
        perde: ["Il microfono restava aperto: in tutta la città si sente {A} dire «qui sono al sicuro»."],
        ferito: ["{A} parla tre ore di fila per confondere il drone: adesso la voce è quella di una papera."],
        male: ["Gli ascoltatori scrivono a fiumi: {A} ha la voce perfetta per la notte, e la notte si fa radio."]
      },
      assalto: {
        ok: ["{A} annuncia «premio di mille panini a chi corre in piazza»: i tirapiedi si buttano giù per le scale.",
          "I tirapiedi entrano: la spia rossa «IN ONDA» li fa tacere educati, e {A} legge il meteo fino al giorno dopo."],
        perde: ["I tirapiedi vendono il trasmettitore al bar per le partite: nello studio di {A} c'è il calcetto."],
        ferito: ["{A} scappa con le cuffie ancora attaccate, tira il cavo e si porta dietro metà dello studio."],
        male: ["{A} legge la dedica alla mamma di un tirapiedi, piangono tutti e nessuno ricorda più chi inseguiva chi."]
      } },
    "Stalla delle Mucche": { tag: "",
      caccia: {
        ok: ["{A} si mette un campanaccio e dice «muu»: il drone conta una mucca in più e le assegna un fieno.",
          "La mucca Gina lecca il drone da capo a fondo accanto a {A}: sensori spenti, torna a casa a tastoni."],
        perde: ["Il contadino porta le mucche al pascolo e chiude la stalla per restauri: covo dipinto e senza {A}."],
        ferito: ["{A} si nasconde nella mangiatoia: la mucca Gina assaggia il mantello, poi un ciuffo di capelli."],
        male: ["La mucca appoggia il muso sulla spalla di {A} e si addormenta: non si sveglia la mucca, non si parte."]
      },
      assalto: {
        ok: ["{A} apre il cancello: le mucche escono tutte insieme e portano i tirapiedi a spasso sulle corna.",
          "{A} butta il fieno proprio sui piedi dei tirapiedi: dieci mucche affamate arrivano di corsa, e loro via."],
        perde: ["I tirapiedi regalano le chiavi alle mucche: la stalla è loro, e per {A} non c'è più posto."],
        ferito: ["{A} fugge tra le zampe e la mucca decide di sedersi: costume piatto e profumo di campagna vera."],
        male: ["La mucca Gina partorisce in piena battaglia e il vitellino scambia {A} per la mamma. Si resta."]
      } },
    "Negozio di Tappeti": { tag: "",
      caccia: {
        ok: ["{A} si arrotola nel persiano più grande: il drone si infila a cercare e il venditore gli vende un tappetino.",
          "{A} fa sventolare un tappeto da tre metri: la polvere travolge il drone, che starnutisce le viti."],
        perde: ["Il venditore vende a una signora il rotolo con {A} dentro: il covo parte sul tetto di una Panda."],
        ferito: ["{A} passa la sera arrotolato tra lane che pizzicano: la schiena resta a righe persiane."],
        male: ["Il venditore non lascia uscire nessuno senza comprare: {A} tratta ancora il prezzo di un tappetino."]
      },
      assalto: {
        ok: ["{A} presenta i tirapiedi al venditore: finché non comprano tre tappeti a testa non escono.",
          "{A} tira l'angolo del tappeto in fondo: i tirapiedi fanno tutti insieme un salto mortale."],
        perde: ["I tirapiedi ammucchiano tutto e lo regalano ai vicini: il covo di {A} è ora in venti salotti."],
        ferito: ["{A} scappa dal retro sotto una pila che crolla: costume pieno di frange e una nappa nel naso."],
        male: ["{A} si siede sul tappeto per provarlo e si addormenta: sogna di volare e non vuole altro."]
      } },
    "Orologeria": { tag: "",
      caccia: {
        ok: ["{A} respira a tempo con mille pendoli: il drone sente solo tic tac e se ne va col mal di testa.",
          "{A} aspetta mezzogiorno: i cucù escono tutti insieme e il drone, preso a testate, fugge all'indietro."],
        perde: ["{A} prova a zittire i cucù, e quelli si offendono: escono tutti insieme e indicano il covo al drone."],
        ferito: ["{A} si nasconde dentro la pendola: a ogni ora il batacchio dà un colpetto proprio in fronte."],
        male: ["{A} smonta il cucù rotto per passare il tempo e restano in mano trecento viti: ci lavora ancora."]
      },
      assalto: {
        ok: ["{A} mette tutte le sveglie sulle otto: i tirapiedi credono di essere in ritardo al lavoro e corrono via.",
          "{A} fa oscillare un orologio da taschino: «avete sonno», e i tirapiedi russano in coro."],
        perde: ["I tirapiedi vendono gli orologi a peso: nella bottega vuota e muta si sente solo il respiro di {A}."],
        ferito: ["{A} scappa passando tra le catene dei pesi: le orecchie ora sentono tic tac anche in piscina."],
        male: ["Un tirapiedi porta il suo orologio da riparare, poi la zia, poi il paese: {A} ha trovato la sua vocazione."]
      } },
    "Escape Room": { tag: "",
      caccia: {
        ok: ["{A} chiude il drone nella stanza dei pirati: non trova il codice e sta ancora provando.",
          "{A} finge di essere l'enigma: il drone legge il cartello «Non toccare» e non tocca."],
        perde: ["Una squadra in gita preme tutti i lucchetti e scopre il covo di {A} come premio finale."],
        ferito: ["{A} prova a chiudersi nel baule del tesoro e dimentica il codice: un'ora a ginocchia sulle orecchie."],
        male: ["{A} risolve un enigma, poi un altro: ora vuole il record del mese, e gli allarmi in città aspettano."]
      },
      assalto: {
        ok: ["I tirapiedi pagano l'ora, si divertono tanto che rifanno il giro per il record: intanto {A} fa merenda.",
          "{A} gira la chiave da fuori: i tirapiedi restano dentro a cercare il lucchetto numero sette."],
        perde: ["I tirapiedi risolvono tutto in dodici minuti, record: il premio è il covo di {A}."],
        ferito: ["{A} scappa dal passaggio nello scaffale, che si chiude sul mantello: resta a metà dentro il muro."],
        male: ["{A} inventa un enigma per chiudere i tirapiedi, poi non sa più la soluzione: ci pensa ancora oggi."]
      } },
    "Cantina del Condominio": { tag: "",
      caccia: {
        ok: ["{A} si mette tra le damigiane con un imbuto in testa: il drone ne conta una in più e va.",
          "Il drone scende le scale: {A} stacca la luce a tempo e il coso sbatte sulla bici del terzo piano."],
        perde: ["{A} fa saltare un tappo di spumante: accorre tutto il palazzo e la cantina torna condominiale."],
        ferito: ["{A} si acquatta nell'angolo umido: il drone passa, ma l'odore di muffa resta addosso un mese."],
        male: ["Tra le bottiglie {A} scopre l'arte della salsa: conserve per tutto il palazzo, niente più voli."]
      },
      assalto: {
        ok: ["I tirapiedi scendono al buio: {A} lascia andare la porta a molla e li chiude tra le cipolle.",
          "{A} fa rotolare una botte vuota giù per la rampa: i tirapiedi saltano e scappano su per le scale."],
        perde: ["I tirapiedi protestano in assemblea: l'amministratore cambia la serratura e {A} resta fuori."],
        ferito: ["{A} difende la porta con lo scolapasta in testa: tirapiedi via, ma non si toglie più fino a venerdì."],
        male: ["L'assemblea affida la cantina a {A} per i meriti: chiavi, registro e mantello tra i salami."]
      } },
    "Cabina Telefonica": { tag: "",
      caccia: {
        ok: ["{A} si mette l'elenco del telefono davanti alla faccia: il drone vede solo chi cerca un idraulico.",
          "Il drone ascolta dalla porta: {A} telefona alla zia, e dopo venti minuti il drone si addormenta."],
        perde: ["{A} usa l'ultimo gettone: arrivano gli operai a portare via la cabina per un museo."],
        ferito: ["{A} si schiaccia sotto la mensola: il drone non vede, la cornetta cade in testa a ripetizione."],
        male: ["In attesa squilla il telefono: offrono un lavoro al centralino, {A} accetta e riaggancia coi guai."]
      },
      assalto: {
        ok: ["I tirapiedi tirano la porta che si apre solo spingendo: dentro, {A} finisce con calma il panino.",
          "{A} chiama Malumore dalla cabina imitando il suo capo: i tirapiedi ricevono l'ordine di tornare."],
        perde: ["I tirapiedi strappano il telefono: la cabina diventa un portaombrelli e {A} non ci sta più."],
        ferito: ["{A} tiene la porta chiusa coi denti stretti: se ne vanno, ma il cavo arrotola il collo tutta la sera."],
        male: ["I tirapiedi fanno la fila per chiamare casa: {A} vende schede telefoniche e mette via la maschera."]
      } },
    "Ripostiglio delle Scope": { tag: "",
      caccia: {
        ok: ["{A} si mette il mocio in testa tra le scope: il drone vede capelli di cotone e prosegue.",
          "{A} rovescia il secchio sul drone che si affaccia: eliche zuppe, splash sul pianerottolo."],
        perde: ["{A} fa cadere tutte le scope con un fracasso: la vicina spalanca la porta e il covo è pubblico."],
        ferito: ["{A} si chiude tra i detersivi: il drone se ne va, ma i vapori portano via la voce per tre giorni."],
        male: ["Aspettando il drone {A} lucida tutte le scale: il palazzo è in estasi e offre il contratto fisso."]
      },
      assalto: {
        ok: ["I tirapiedi aprono: le scope di {A} cadono a domino e li spazzano fino al portone. ¦ Pulito.",
          "{A} versa il sapone sul pianerottolo: i tirapiedi pattinano fino al piano terra e restano lì."],
        perde: ["I tirapiedi murano la porta: dentro resta il mocio, e il covo di {A} non si raggiunge più."],
        ferito: ["{A} spruzza il lucidamobili a pioggia: tirapiedi in fuga, sopracciglia incollate e lucidissime."],
        male: ["I tirapiedi chiedono come si pulisce così bene: {A} fonda un'impresa di pulizie e molla il resto."]
      } },
    "Tenda in Salotto": { tag: "",
      caccia: {
        ok: ["{A} chiude la cerniera e spegne la torcia: il drone vede un salotto con una tenda, roba da matti.",
          "Il drone si affaccia: {A} fa ombre cinesi di un cane enorme sul telo, e quello scappa."],
        perde: ["{A} pianta un picchetto nel parquet: la padrona di casa butta via la tenda in cinque minuti."],
        ferito: ["{A} si arrotola nel sacco a pelo per sembrare un tappeto: il drone ci crede, il gatto ci salta sopra."],
        male: ["Dentro la tenda con biscotti e torcia {A} ritrova l'infanzia: non esce più per nessun supercattivo."]
      },
      assalto: {
        ok: ["I tirapiedi inciampano nei tiranti della tenda di {A} e finiscono a mucchio sul divano.",
          "{A} chiude la cerniera: i tirapiedi cercano la porta per un'ora, non sanno dove si bussa a una tenda."],
        perde: ["I tirapiedi smontano la tenda e la rimettono nel sacco: nessuno saprà più riaprirla, nemmeno {A}."],
        ferito: ["{A} scappa con la tenda addosso: semina tutti, ma un picchetto nella chiappa si fa ricordare."],
        male: ["I tirapiedi portano i marshmallow: serata di storie, e {A} decide di fare solo la guida scout."]
      } },
    "Cameretta coi Poster": { tag: "",
      caccia: {
        ok: ["{A} incolla al vetro il poster di un rocker urlante: il drone ci litiga un po' e rinuncia.",
          "{A} si butta sotto il piumone tra venti peluche: il drone conta occhi di bottone e se ne va."],
        perde: ["{A} alza la musica al massimo: arrivano mamma, vicini e curiosi, e del covo sanno tutti."],
        ferito: ["{A} si infila sotto il letto: il drone tira dritto, ma si esce con la polvere e venti starnuti."],
        male: ["Sotto il piumone {A} si addormenta fino a sera: troppo comodo, il mantello diventa copertina."]
      },
      assalto: {
        ok: ["I tirapiedi si tolgono le scarpe per educazione: {A} sparge i mattoncini e scappano saltellando.",
          "I tirapiedi vedono il poster gigante di un lottatore: {A} da dietro fa il vocione, chiedono scusa."],
        perde: ["I tirapiedi strappano i poster e ridipingono tutto di beige: {A} non ha più un covo."],
        ferito: ["{A} sventola il cuscino e li mette in fuga, ma resta col segno della cerniera sulla guancia."],
        male: ["I tirapiedi scoprono la console: torneo senza fine, {A} prende il joystick e lascia i supercattivi."]
      } },
    "Ascensore": { tag: "",
      caccia: {
        ok: ["Il drone aspetta al piano terra: {A} schiaccia tutti i tasti e quello perde il conto e la pazienza.",
          "{A} appende «Guasto» alla porta e resta dentro: il drone, come tutti, va per le scale e si stanca."],
        perde: ["{A} preme il campanello d'allarme: arriva il tecnico e l'ascensore va sigillato per sempre."],
        ferito: ["{A} si incolla al soffitto della cabina: il drone non guarda su, ma i crampi durano tutta la sera."],
        male: ["Bloccato tra due piani, il drone molla: {A} chiacchiera col condominio e diventa amministratore."]
      },
      assalto: {
        ok: ["I tirapiedi entrano con {A}: musichetta infinita, sesto piano, poi ritorno, e scendono storditi.",
          "Le porte si aprono, {A} preme «chiudi» a raffica: i tirapiedi restano fuori col naso schiacciato."],
        perde: ["I tirapiedi tranciano i cavi: il condominio mette un montacarichi aperto, addio covo di {A}."],
        ferito: ["{A} si lancia fuori mentre le porte si chiudono: tirapiedi dentro, orlo del mantello pure."],
        male: ["I tirapiedi chiedono un piano: {A} guida l'ascensore con divisa e mance, e niente mantello."]
      } },
    "Bagno dell'Autogrill": { tag: "",
      caccia: {
        ok: ["{A} accende l'asciugamani ad aria: il drone vola fuori dalla finestrella fino al casello.",
          "{A} chiude a chiave: il drone si mette in coda dietro tre pullman di gite e rinuncia."],
        perde: ["{A} lascia la porta aperta: arriva un pullman intero, e un bagno con la fila non è un segreto."],
        ferito: ["{A} si arrampica sulla cassetta per non farsi vedere: un piede finisce giù e la scarpa cigola."],
        male: ["{A} passa la carta sotto la porta ai disperati: mance così buone che il mantello va in deposito."]
      },
      assalto: {
        ok: ["{A} allaga di sapone il pavimento: i tirapiedi pattinano fino al parcheggio dei camion.",
          "I tirapiedi bussano: {A} risponde «occupato», e loro, educati, aspettano fino a Capodanno."],
        perde: ["I tirapiedi appendono il cartello «Guasto»: il bagno chiude e {A} dice addio al covo."],
        ferito: ["{A} tira lo sciacquone a raffica: i tirapiedi fuggono, ma il mantello viene risucchiato a metà."],
        male: ["Al banco del caffè {A} fa amicizia coi tirapiedi: contratto da barista e mantello nel bagagliaio."]
      } },
    "Box Doccia": { tag: "",
      caccia: {
        ok: ["{A} apre l'acqua calda: il vetro si appanna e il drone vede solo una sagoma che canta.",
          "Il drone sbircia dal finestrino: {A} gli spara il soffione e lo riempie di bagnoschiuma al pino."],
        perde: ["{A} si appoggia al vetro per spiare: il box va in mille pezzi e il bagno è rimasto senza pareti."],
        ferito: ["{A} resta immobile sotto l'acqua gelida per non fare vapore: drone ingannato, raffreddore vero."],
        male: ["Sotto l'acqua {A} canta aspettando il drone: lo sente un talent, e da oggi si fanno dischi."]
      },
      assalto: {
        ok: ["I tirapiedi aprono la porta del bagno: {A} lancia la saponetta e fanno il pattinaggio artistico.",
          "{A} chiude il box e urla «Occupato!»: i tirapiedi, ben educati, aspettano fuori fino a stancarsi."],
        perde: ["I tirapiedi aprono tutti i rubinetti: allagata la casa, {A} vede il padrone murare la doccia."],
        ferito: ["{A} si difende col soffione: li manda via fradici, poi scivola sulla saponetta. ¦ Ahi."],
        male: ["I tirapiedi chiedono di lavarsi: {A} gestisce turni e asciugamani, apre un bagno pubblico e basta eroi."]
      } },
    "Armadio della Camera": { tag: "",
      caccia: {
        ok: ["{A} si appende a una gruccia tra i cappotti: il drone vede un soprabito spiegazzato e richiude.",
          "{A} si rannicchia tra le scarpe da ginnastica: il drone annusa, vacilla e se la batte."],
        perde: ["{A} sbatte l'anta troppo forte: l'armadio si smonta in venti pezzi e non nasconde più nessuno."],
        ferito: ["{A} si piega nel cassetto dei calzini finché il drone va: esce con la schiena a fisarmonica."],
        male: ["Nell'attesa {A} riordina i vestiti per colore: viene così bene che apre uno studio di stile."]
      },
      assalto: {
        ok: ["I tirapiedi aprono l'anta: la montagna di maglioni ammucchiati da {A} li travolge in valanga.",
          "{A} esce dal fondo, che dà in cucina: i tirapiedi cercano Narnia tra le camicie per un'ora."],
        perde: ["I tirapiedi vendono l'armadio al mercatino: il covo di {A} se ne va in furgone con due sposini."],
        ferito: ["{A} chiude l'anta sui tirapiedi e ci resta la manica: fuggono, la giacca ora ha un braccio solo."],
        male: ["{A} veste i tirapiedi da gran sera: escono elegantissimi e nasce un negozio. Mantello invenduto."]
      } },
    "Pollaio": { tag: "",
      caccia: {
        ok: ["{A} si accovaccia tra le galline e fa «coccodè»: il drone conta dodici polli e va a cercare altrove.",
          "Il drone si infila nella rete: le galline lo covano tutta la notte e {A} si riposa."],
        perde: ["{A} lascia aperto il cancelletto per sbirciare: le galline emigrano e il contadino mette il lucchetto."],
        ferito: ["{A} si seppellisce nella paglia: il drone non vede, le pulci invece ringraziano."],
        male: ["Il drone se ne va e {A} trova un uovo ancora caldo: apre un agriturismo e si scorda la maschera."]
      },
      assalto: {
        ok: ["Alla vista delle tute grigie il gallo suona la carica: {A} apre la porta e i tirapiedi scappano.",
          "{A} lascia le uova sulla soglia: i tirapiedi avanzano in punta di piedi, si stufano e rinunciano."],
        perde: ["I tirapiedi aprono un allevamento di lumache nel recinto: le galline traslocano, {A} pure."],
        ferito: ["Le galline difendono il pollaio a beccate, tutte: anche il mantello di {A}, ora un colabrodo."],
        male: ["I tirapiedi vogliono la frittata: {A} la fa così buona che apre una trattoria e lascia l'eroismo."]
      } },
    "Gazebo del Parco": { tag: "",
      caccia: {
        ok: ["{A} si avvolge nel telo come un involtino: il drone vede stoffa che sventola e va avanti.",
          "{A} lancia briciole sul tetto del gazebo: cento piccioni coprono tutto e il drone non vede niente."],
        perde: ["Una folata solleva il gazebo con {A} dietro al palo: atterraggio in piazza, covo finito."],
        ferito: ["{A} si stende sull'erba sotto il tavolino: il drone passa, le formiche no. Prurito fino a sera."],
        male: ["{A} si mescola alla banda sotto il gazebo: suona il trombone così bene che parte in tournée."]
      },
      assalto: {
        ok: ["{A} sfila i picchetti: il gazebo si chiude come un ombrellone e incarta i tirapiedi da caramelle.",
          "{A} offre l'anguria del picnic: i tirapiedi si siedono e l'assalto finisce in pisolino."],
        perde: ["I tirapiedi caricano il gazebo per la sagra: il covo di {A} adesso vende salsicce."],
        ferito: ["{A} si aggrappa al palo e fa lo sgambetto a tutti: fuga generale, ma le mani sono piene di schegge."],
        male: ["La torta di {A} conquista i tirapiedi: arriva la proposta di una pasticceria, accettata al volo."]
      } },
    "Bancarella del Mercato": { tag: "",
      caccia: {
        ok: ["{A} urla «Tre angurie cinque euro!» col grembiule: nessun drone cerca gli eroi tra chi strilla.",
          "{A} si accuccia sotto il telo, tra le cassette: il drone tasta un melone e lo trova maturo."],
        perde: ["{A} si sporge troppo e crolla il banco: le angurie rotolano e il mercato toglie la licenza."],
        ferito: ["{A} si infila tra le angurie: il drone passa, un melone da sei chili cade dritto sul piede."],
        male: ["{A} strilla così bene per non dare nell'occhio che le angurie vanno a ruba: ora ha tre banchi."]
      },
      assalto: {
        ok: ["I tirapiedi avanzano tra la gente: {A} fa rotolare le angurie e vanno giù come birilli.",
          "{A} offre ai tirapiedi un assaggio dopo l'altro: con la pancia piena si addormentano sulle cassette."],
        perde: ["I tirapiedi comprano il banco intero, telo compreso: {A} guarda il covo partire sul furgone."],
        ferito: ["{A} lancia bucce e scappa: cadono i tirapiedi, poi ci scivola pure chi le ha lanciate. ¦ Ahi."],
        male: ["I tirapiedi chiedono lo sconto, {A} tratta un'ora e vince: il commercio è la vera vocazione."]
      } },
    "Fermata dell'Autobus": { tag: "",
      caccia: {
        ok: ["{A} sbuffa sulla panchina con gli altri: il drone non riconosce nessuno, sono tutti ugualmente spenti.",
          "{A} prende il 47 al volo: il drone insegue l'autobus fino al deposito e lì si scarica."],
        perde: ["{A} alza la mano per fermare il bus: il drone riconosce il guanto e la pensilina va in tv."],
        ferito: ["{A} si piega dietro il cartello degli orari: drone via, ma il gomito resta piegato tutto il giorno."],
        male: ["Aspettando il bus che non arriva, {A} studia i ritardi: ora dirige l'azienda dei trasporti."]
      },
      assalto: {
        ok: ["Arriva il bus e {A} grida «ultimo posto!»: i tirapiedi si ammassano dentro e finiscono al capolinea.",
          "{A} giura che il bus è in arrivo: i tirapiedi aspettano sulla panchina e sono ancora lì."],
        perde: ["I tirapiedi spostano la pensilina di due isolati: {A} resta con la panchina e senza covo."],
        ferito: ["{A} salta sul bus al volo per seminarli: la porta trattiene il mantello, che diventa un gilet."],
        male: ["{A} scappa col primo autista gentile: ora guida il 47 e il mantello fa da coprisedile."]
      } },
    "Sottoscala": { tag: "",
      caccia: {
        ok: ["{A} si copre con una ragnatela grossa come una coperta: il drone vede roba vecchia e passa.",
          "Il drone apre lo sportello e sbatte sul contatore: salta la luce e {A} resta al sicuro, al buio."],
        perde: ["{A} fa cadere le scope: il condominio scopre il sacco a pelo e affitta il buco a una bici."],
        ferito: ["{A} si piega tra le scope: il drone non vede niente, le ginocchia non si raddrizzano più."],
        male: ["Sotto le scale {A} sente tutti i pettegolezzi del palazzo: apre un giornalino e molla il mantello."]
      },
      assalto: {
        ok: ["I tirapiedi salgono le scale sopra: {A} fa la voce del ragno gigante e scendono di corsa.",
          "Dallo sportello di {A} scatta la scopa con una nuvola di polvere: i tirapiedi filano tossendo."],
        perde: ["I tirapiedi murano lo sportello credendolo un buco: il covo di {A} ora è un muro imbiancato."],
        ferito: ["{A} scatta in piedi per cacciarli via: dimentica i gradini sopra e il bernoccolo suona."],
        male: ["I tirapiedi chiedono di leggere il contatore: {A} scopre che è bello, assunzione e niente maschera."]
      } },
    "Furgone dei Gelati": { tag: "r",
      caccia: {
        ok: ["{A} si infila nel freezer dei ghiaccioli: il drone non sente calore e passa senza un sospetto.",
          "{A} accende la musichetta: il drone si ferma, ricorda l'infanzia e torna dalla mamma."],
        perde: ["{A} fa partire la musichetta per sbaglio: corrono mille golosi e il drone trova il furgone."],
        ferito: ["{A} sta nel freezer un quarto d'ora di troppo: drone via, ma i denti battono fino a sera."],
        male: ["Nell'attesa {A} vende due coni, poi duemila: affari d'oro, e il mantello va in congelatore."]
      },
      assalto: {
        ok: ["{A} spara palline di stracciatella in faccia ai tirapiedi: si fermano a leccare e perdono la voglia.",
          "{A} offre coppette al pistacchio: i tirapiedi si siedono sul marciapiede e chiudono il turno."],
        perde: ["I tirapiedi lasciano aperto il freezer tutta la notte: il furgone di {A} è un lago di vaniglia."],
        ferito: ["{A} parte sgommando coi tirapiedi attaccati: li semina, ma il costume è incollato di amarena."],
        male: ["I tirapiedi vogliono fare i gelatai: {A} li assume, apre tre furgoni e non ha più tempo per i guai."]
      } },
    "Cuccia del Cane": { tag: "",
      caccia: {
        ok: ["{A} si infila nella cuccia e fa «bau» con la voce grossa: il drone legge «Attenti al cane» e fugge.",
          "Il drone si avvicina: il padrone di casa, il cane, lo azzanna e lo porta a {A} in regalo."],
        perde: ["{A} si allarga e sfonda il tettuccio: il cane sfratta l'ospite e non fa più entrare nessuno."],
        ferito: ["{A} divide la cuccia col cane per tutta la sera: il drone non entra, le pulci sì."],
        male: ["Il drone se ne va, il cane resta a leccare l'orecchio di {A}: si apre un asilo per cuccioli."]
      },
      assalto: {
        ok: ["I tirapiedi sbirciano dentro: {A} fa dondolare un osso e il cane li insegue fino in paese.",
          "{A} russa fortissimo nella cuccia: i tirapiedi non osano svegliare il bestione e se ne vanno."],
        perde: ["I tirapiedi regalano al cane una villetta: la cuccia va al rottame e {A} resta in cortile."],
        ferito: ["{A} si incastra nell'uscita mentre scappa: corre via con la cuccia sulla schiena fino a sera."],
        male: ["I tirapiedi vogliono portare il cane al parco: {A} diventa dogsitter e non salta più sui tetti."]
      } },
    "Scatolone del Frigorifero": { tag: "",
      caccia: {
        ok: ["{A} si siede nello scatolone con scritto «FRAGILE»: il drone, prudente, non lo sfiora.",
          "{A} cammina piano nello scatolone coi buchi per gli occhi: il drone vede solo un trasloco."],
        perde: ["Il drone passa sotto la pioggia: lo scatolone si spappola addosso a {A} come un biscotto."],
        ferito: ["{A} si fa minuscolo mentre il drone sosta: un'ora dopo le gambe dormono fino a domani."],
        male: ["{A} dipinge lo scatolone per far passare il tempo: lo compra una galleria e nasce una carriera."]
      },
      assalto: {
        ok: ["I tirapiedi alzano il coperchio: {A} salta fuori urlando «consegnato!» e scappano tutti.",
          "{A} chiude i tirapiedi nello scatolone e ci scrive «RESO»: il corriere se li porta via."],
        perde: ["I tirapiedi buttano lo scatolone nella carta: il camion passa alle sei e {A} resta senza covo."],
        ferito: ["{A} rotola in discesa dentro il cartone: tirapiedi seminati, costume finito al rovescio."],
        male: ["Rotolando tra le bancarelle {A} diventa un'attrazione: apre un negozio di mobili in cartone."]
      } },
    "Spogliatoio della Piscina": { tag: "",
      caccia: {
        ok: ["{A} mette cuffia e occhialini: tra quaranta teste identiche il drone non riconosce nessuno.",
          "Il drone entra tra i phon: {A} mette il gettone e lo spara dritto nella vaschetta dei piedi."],
        perde: ["{A} si chiude nell'armadietto e perde la chiavetta: il bagnino cambia tutte le serrature."],
        ferito: ["{A} si infila nell'armadietto 12: il drone non nota nulla, l'odore di cloro resta per una settimana."],
        male: ["Aspettando il drone {A} fa due vasche: che pace, da domani solo acquagym e nessuna maschera."]
      },
      assalto: {
        ok: ["I tirapiedi entrano con le scarpe: {A} chiama il bagnino, che li caccia a suon di fischietto.",
          "{A} corre in ciabatte sul pavimento liscio, i tirapiedi in scarpe: finiscono in vasca a uno a uno."],
        perde: ["I tirapiedi smontano gli armadietti a caccia di prove: {A} trova lo spogliatoio chiuso per lavori."],
        ferito: ["{A} scappa in costume dalla finestrella: tirapiedi seminati, un raffreddore da campione."],
        male: ["I tirapiedi chiedono un corso di nuoto: {A} fa l'istruttore coi braccioli e saluta il mantello."]
      } },
    "Balcone coi Panni Stesi": { tag: "",
      caccia: {
        ok: ["{A} si infila tra le lenzuola con due mollette in testa: il drone vede bucato e va oltre.",
          "{A} sbatte il tappeto sul drone: il coso, pieno di polvere, torna a casa a starnutire."],
        perde: ["{A} stende il mantello al sole: il drone lo riconosce e il balcone finisce sulle mappe."],
        ferito: ["{A} si appiattisce dietro le lenzuola umide: il drone passa, ma il costume si restringe."],
        male: ["{A} piega i panni per non farsi notare: viene così bene che apre una lavanderia."]
      },
      assalto: {
        ok: ["{A} rovescia lo stendino sui tirapiedi: scappano avvolti nelle lenzuola come fantasmi stirati.",
          "{A} strizza gli asciugamani in testa ai tirapiedi in cortile: se ne vanno grondando. ¦ Lavati."],
        perde: ["I tirapiedi fanno reclamo per le gocce: arriva il regolamento e il balcone di {A} è vietato."],
        ferito: ["{A} bombarda i tirapiedi di mollette: scappano, ma l'ultima rimbalza e si attacca al naso."],
        male: ["{A} fa il bucato delle tute lasciate dai tirapiedi: nasce un servizio di quartiere, e basta così."]
      } },
    "Castello Gonfiabile": { tag: "r",
      caccia: {
        ok: ["{A} si lascia inghiottire dalle torri molli: il drone vede solo plastica colorata e se ne va.",
          "Il drone entra nel castello: {A} fa un salto, quello rimbalza tre volte e finisce in orbita."],
        perde: ["{A} si appoggia al compressore e stacca la spina: il covo diventa una frittata di plastica."],
        ferito: ["{A} resta immobile in una piega mentre il castello si sgonfia: drone via, costume appiccicato."],
        male: ["Saltando per seminare il drone {A} si diverte da matti: ora fa l'animatore alle feste."]
      },
      assalto: {
        ok: ["I tirapiedi salgono con gli stivali: {A} salta forte e li catapulta oltre il cancello.",
          "{A} insapona lo scivolo: i tirapiedi ci provano tutto il pomeriggio e non arrivano mai in cima."],
        perde: ["I tirapiedi ritagliano le torri per farsi i materassini: a {A} resta un telo col tappo."],
        ferito: ["{A} salta per sfuggire ai tirapiedi: scappa lontano, ma atterra in pieno sul naso."],
        male: ["I tirapiedi si tolgono le scarpe e saltano felici: {A} apre il parco gonfiabili e ci resta."]
      } },
    "Castello di Sabbia": { tag: "",
      caccia: {
        ok: ["{A} spunta solo col secchiello in testa tra le torri: il drone lo scambia per una merlatura.",
          "{A} appoggia una fetta di salame sul drone: un gabbiano se lo porta intero sullo scoglio."],
        perde: ["Sale la marea e si porta via torri e mura: {A} resta in mutande da bagno davanti al drone."],
        ferito: ["{A} si fa seppellire fino al naso, sotto il sole: scottatura a forma di conchiglia."],
        male: ["I bambini architetti nominano {A} capo cantiere: tra fossati e palette, il mantello diventa bandiera."]
      },
      assalto: {
        ok: ["{A} copre di alghe il fossato dei bambini: i tirapiedi ci sprofondano fino alle ascelle.",
          "{A} chiama i gabbiani con le patatine: i tirapiedi corrono sotto gli ombrelloni con le mani in testa."],
        perde: ["I tirapiedi giocano a pallone dentro il castello: un tiro e il covo di {A} torna una duna."],
        ferito: ["{A} scappa in acqua col salvagente a papera e finisce tra le meduse: gambe a pois per dieci giorni."],
        male: ["Mentre arrivano i tirapiedi {A} aggiunge una torre, poi un ponte, poi un'ala. È agosto, e gli eroi aspettano."]
      } },
    "Sala d'Attesa del Dentista": { tag: "",
      caccia: {
        ok: ["{A} si nasconde dietro una rivista del 2009: il drone legge la data e scappa per la vergogna.",
          "{A} apre la porta dello studio: il drone sente il trapano e vola via terrorizzato."],
        perde: ["La segretaria chiama forte «{A}, tocca a lei!»: il drone, alla finestra, ha il nome intero."],
        ferito: ["{A} si finge un paziente per ingannare il drone: ci casca pure il dentista, e adesso parla storto."],
        male: ["Aspettando il drone {A} finisce tutte le riviste di cucina: apre una trattoria e posa il mantello."]
      },
      assalto: {
        ok: ["{A} annuncia «Il prossimo!» guardando i tirapiedi: si svuota la sala in due secondi.",
          "{A} annuncia «Pulizia gratis per tutti»: il dentista si affaccia e i tirapiedi saltano dalla finestra."],
        perde: ["I tirapiedi prendono appuntamento tutti insieme: lo studio è pieno e non c'è più posto per {A}."],
        ferito: ["{A} scappa col bavaglino al collo e l'anestesia in bocca: fino a sera parla come un'ostrica."],
        male: ["Per sfuggire ai tirapiedi {A} firma un piano di cure di otto anni: tutte le sere impegnate, addio eroi."]
      } },
    "Cassonetto della Carta": { tag: "",
      caccia: {
        ok: ["{A} si copre di volantini: il drone legge «pizza due per uno», si distrae e se ne va.",
          "Il drone guarda dentro: {A} gli chiude il coperchio sull'elica e quello resta a riciclare."],
        perde: ["{A} dimentica che è martedì: il camion si porta via il cassonetto e il covo va al macero."],
        ferito: ["{A} si tuffa tra i cartoni della pizza: odore di acciuga, e sei gatti dietro fino a casa."],
        male: ["Tra i giornali {A} trova una rivista di bonsai: da stasera pota alberelli e basta con i tetti."]
      },
      assalto: {
        ok: ["I tirapiedi litigano se il cartone unto va nella carta: {A} sguscia fuori mentre votano.",
          "{A} lancia dal coperchio una valanga di vecchie bollette: i tirapiedi scappano dal solo vederle."],
        perde: ["I tirapiedi buttano plastica nella carta: il vigile multa {A} e mette i sigilli al cassonetto."],
        ferito: ["{A} scappa in discesa dentro il cassonetto: fino a domenica il mondo gira, e sa di cartone."],
        male: ["I tirapiedi chiedono il calendario della differenziata: {A} diventa l'assessore del quartiere."]
      } },
    "Pedalò": { tag: "",
      caccia: {
        ok: ["{A} pedala col cigno tra i cigni veri: il drone conta gli uccelli e non si accorge di nulla.",
          "{A} si accuccia sotto il collo del cigno di plastica: il drone vede un pedalò vuoto e se ne va."],
        perde: ["Il noleggiatore grida col megafono «{A}, ora scaduta!»: il drone segna il cigno numero 7."],
        ferito: ["{A} pedala a perdifiato per seminare il drone: ci riesce, ma ora le gambe girano anche a letto."],
        male: ["Dondolando sul lago {A} si addormenta: si sveglia felice e decide di fare solo il pescatore."]
      },
      assalto: {
        ok: ["{A} pedala a due all'ora: i tirapiedi dietro hanno i crampi a metà lago e restano a galleggiare.",
          "{A} lancia molliche sui tirapiedi: le anatre li circondano e li riportano al molo."],
        perde: ["I tirapiedi scappano senza pagare: il noleggio ritira i cigni e {A} resta senza covo."],
        ferito: ["{A} scappa remando col collo del cigno: a riva le braccia sono lunghe quanto i remi."],
        male: ["{A} pedala fino all'altra sponda e trova una trattoria sull'acqua: i tirapiedi rinunciano, il mantello pure."]
      } },
    "Cabina delle Fototessere": { tag: "",
      caccia: {
        ok: ["Il drone infila l'obiettivo sotto la tendina: {A} fa partire il flash e quello resta abbagliato.",
          "{A} si accovaccia sullo sgabello e lascia in vista solo le scarpe: il drone legge «in posa» e aspetta."],
        perde: ["Le quattro foto di {A} escono dalla fessura proprio davanti al drone, con la maschera in mano."],
        ferito: ["{A} gira sullo sgabello per tenere i piedi fuori vista: trenta giri dopo cammina di sbieco."],
        male: ["La foto di {A} viene così bene che un'agenzia chiama: ora fa il sorriso dei dentifrici, e basta."]
      },
      assalto: {
        ok: ["{A} preme il flash in faccia ai tirapiedi: marciano dritti contro il cartello del parcheggio.",
          "I tirapiedi fanno la coda per le foto dei documenti: {A} esce dal retro mentre si litigano la posa."],
        perde: ["I tirapiedi infilano gettoni di cioccolato nella cabina: la portano via guasta, e {A} resta fuori."],
        ferito: ["{A} scappa con la tendina addosso come un mantello: inciampa e il flash resta stampato negli occhi."],
        male: ["{A} scappa e dimentica le quattro foto nella fessura: finiscono sul manifesto della sagra. Carriera chiusa."]
      } },
    "Camerino del Negozio": { tag: "",
      caccia: {
        ok: ["{A} si mette quattro maglioni uno sull'altro: il drone vede una pila di saldi e cerca altrove.",
          "Il drone sbircia sotto la tendina: {A} gli infila un calzettone sull'obiettivo e va a sbattere."],
        perde: ["La commessa spalanca la tendina per chiedere la taglia: il drone vede {A} in mutande e maschera."],
        ferito: ["{A} si nasconde sotto una pila di pantaloni: una cerniera si chiude sui capelli, addio ciuffo."],
        male: ["{A} prova un completo perfetto e decide che sui tetti si rovinerebbe: fine della carriera."]
      },
      assalto: {
        ok: ["{A} scuote la tendina e fa suonare l'antitaccheggio: la sicurezza acchiappa tutti i tirapiedi.",
          "La commessa chiede ai tirapiedi la taglia: provano pantaloni per tre ore e {A} intanto esce."],
        perde: ["I tirapiedi rompono l'asta della tendina: il camerino diventa vetrina, con {A} in mostra."],
        ferito: ["{A} scappa, ma l'antitaccheggio resta sul costume: suona a ogni porta della città."],
        male: ["{A} scappa e lascia il costume nel camerino: la commessa lo vende in saldo, e gli eroismi finiscono lì."]
      } },
    "Trenino del Centro Commerciale": { tag: "",
      caccia: {
        ok: ["{A} si siede tra i bambini col palloncino: il drone segna «giro gratis» e non ci fa caso.",
          "{A} fa sei giri identici col drone dietro: al settimo quello, stordito, atterra in un vaso."],
        perde: ["{A} suona la campanella del trenino per distrarsi: il drone si volta e riconosce il mantello."],
        ferito: ["{A} si piega in due nel vagone minuscolo: per raddrizzarsi servono tre giorni e uno stendino."],
        male: ["Il conducente va in pensione e passa il berretto a {A}: cinquanta giri al giorno, niente maschera."]
      },
      assalto: {
        ok: ["{A} fugge a due all'ora: i tirapiedi rincorrono il trenino e crollano sfiniti alla gelateria.",
          "{A} dà la campanella ai tirapiedi: litigano su chi la suona e il trenino se ne va senza di loro."],
        perde: ["I tirapiedi salgono in dieci sul vagone di {A}: si schiaccia e il direttore lo ritira."],
        ferito: ["{A} salta dal trenino a passo di lumaca e finisce tra i palloncini: capelli elettrici fino a sera."],
        male: ["I tirapiedi vogliono un altro giro, poi un altro: {A} fa il capostazione e il mantello sventola sul tetto."]
      } },
    "Aiuola della Rotonda": { tag: "",
      caccia: {
        ok: ["{A} si mette sotto la scultura brutta con una foglia in testa: il drone crede sia l'opera e passa.",
          "Il drone plana su {A}: partono gli innaffiatoi e quello torna a casa tossendo acqua."],
        perde: ["Un automobilista riconosce {A} tra le ortensie e suona: tutta la rotonda suona, pure il drone."],
        ferito: ["{A} si tuffa tra le ortensie: il drone non vede nulla, le api invece trovano il naso."],
        male: ["Il giardiniere comunale dà a {A} le cesoie per la siepe: piace così tanto che firma il contratto."]
      },
      assalto: {
        ok: ["{A} fa ciao dal centro: i tirapiedi col furgone girano in tondo finché finisce la benzina.",
          "{A} apre l'innaffiatoio proprio sui tirapiedi: scappano fradici in mezzo al traffico, a piedi."],
        perde: ["I tirapiedi fanno asfaltare l'aiuola: {A} vede il covo diventare un parcheggio a pagamento."],
        ferito: ["{A} scappa dopo dodici giri di rotonda: adesso gira in tondo anche per andare a letto."],
        male: ["I tirapiedi non sanno uscire: {A} fa il vigile al centro e scopre che dirigere è la sua strada."]
      } },
    "Piscina di Palline": { tag: "",
      caccia: {
        ok: ["{A} sparisce sotto le palline lasciando fuori un occhio: il drone vede un giocattolo e va oltre.",
          "{A} lancia palline nelle eliche del drone tuffatore: affonda con un ronzio triste."],
        perde: ["{A} tira su la testa per respirare con una pallina sul naso: il drone riconosce e segna il posto."],
        ferito: ["{A} resta sul fondo, vicino a un calzino perso a marzo: naso fuori servizio fino a giovedì."],
        male: ["Un bambino chiede a {A} di fare il coccodrillo: successo enorme, da domani animatore di compleanni."]
      },
      assalto: {
        ok: ["{A} fa sparire i calzini ai tirapiedi tuffati: tornano a casa a piedi nudi, mogi mogi.",
          "{A} spunta dal mezzo mostrando i denti e fa «gnam»: i tirapiedi si arrampicano sullo scivolo."],
        perde: ["I tirapiedi scoppiano tutte le palline: {A} resta in una vasca vuota col cartello «Chiuso»."],
        ferito: ["{A} nuota tra le palline fino all'uscita: tanta elettricità addosso che si porta via sei palloncini."],
        male: ["I tirapiedi non vogliono più uscire: {A} fischia i turni dei tuffi, e il mantello resta nell'armadietto."]
      } },
    "Carrello del Supermercato": { tag: "",
      caccia: {
        ok: ["{A} si copre di offerte due per tre: il drone legge i prezzi, si distrae e va a fare la spesa.",
          "La ruota storta porta il carrello di {A} a sinistra: il drone segue dritto e si infila nel reparto pesce."],
        perde: ["{A} si nasconde nel carrello e la signora alla cassa lo scarica sul nastro: il drone vede tutto."],
        ferito: ["{A} si rannicchia sotto sei casse d'acqua: sulla schiena resta la griglia del carrello."],
        male: ["Cercando la monetina per il carrello {A} fa la spesa, poi la cena, e il mantello resta a casa."]
      },
      assalto: {
        ok: ["{A} si lancia in discesa col carrello: i tirapiedi rincorrono e si fermano col fiatone al reparto bibite.",
          "{A} spinge il carrello pieno di palloni sui tirapiedi: inciampano nei palloni a catena."],
        perde: ["I tirapiedi riportano il carrello in fila per la monetina: il covo di {A} finisce in mezzo agli altri cento."],
        ferito: ["La ruota storta manda {A} contro la piramide dei barattoli: sugo fino ai gomiti, alici nel colletto."],
        male: ["{A} vola in discesa fino alle casse: è il cliente numero un milione, spesa gratis a vita, basta eroismi."]
      } },
    "Sotto il Letto": { tag: "",
      caccia: {
        ok: ["{A} si tira davanti le scatole delle scarpe: il drone scansiona, legge «inverno» e se ne va.",
          "Il drone sbircia sotto il letto: {A} ringhia tra la polvere e quello scappa dalla finestra."],
        perde: ["{A} starnutisce tra la polvere: il letto fa un salto e il drone segna camera, piano e interno."],
        ferito: ["{A} si schiaccia contro le doghe: esce a righe come un materasso, e starnutisce lana."],
        male: ["Al buio sotto il letto {A} trova trenta calzini spaiati, li accoppia tutti e apre una sartoria."]
      },
      assalto: {
        ok: ["Un tirapiedi si china a guardare sotto: {A} fa «buh» e salgono tutti insieme sul comodino.",
          "I tirapiedi frugano sotto il letto: {A} passa loro un calzino usato da mesi e quelli scappano."],
        perde: ["I tirapiedi mettono il letto sul marciapiede: {A} non ha più un sotto dove infilarsi."],
        ferito: ["Il gatto, offeso per il posto occupato, caccia fuori {A} a unghiate: il mantello adesso è a frange."],
        male: ["I tirapiedi hanno paura del mostro: {A} canta loro la ninna nanna e da domani fa solo babysitter."]
      } },
    "Edicola Chiusa": { tag: "",
      caccia: {
        ok: ["{A} abbassa la saracinesca e legge in silenzio: il drone vede «Chiuso per ferie» e va via.",
          "Il drone scruta dalla fessura: {A} mette davanti le parole crociate e quello si mette a risolverle."],
        perde: ["{A} firma le figurine per passare il tempo: il drone legge il nome e segna l'edicola."],
        ferito: ["{A} si nasconde tra riviste del 1987: starnuti a raffica e una pagina di moda incollata in fronte."],
        male: ["Con tutte le figurine davanti {A} finisce l'album: ora fa il collezionista di professione."]
      },
      assalto: {
        ok: ["{A} passa sotto la saracinesca la figurina che manca: i tirapiedi litigano e se ne vanno.",
          "{A} alza di colpo la saracinesca mentre i tirapiedi spingono: ruzzolano tra riviste e bidoni."],
        perde: ["I tirapiedi fanno riaprire l'edicola: arriva il giornalaio e sfratta {A} con la scopa."],
        ferito: ["{A} scappa abbracciando i giornali freschi di stampa: in fronte resta l'oroscopo dei Pesci."],
        male: ["I tirapiedi vogliono scambiare i doppioni: {A} apre il mercatino e fa solo il figurinaio."]
      } },
    "Bagagliaio della Macchina": { tag: "",
      caccia: {
        ok: ["{A} si tira sopra gli ombrelloni di agosto: il drone guarda dentro, vede solo estate e riparte.",
          "Il drone entra nel bagagliaio: {A} abbassa il portellone e lo chiude accanto alla ruota di scorta."],
        perde: ["{A} si addormenta nel bagagliaio e la famiglia parte per il mare: covo a Rimini fino a settembre."],
        ferito: ["{A} si arrotola attorno alla ruota di scorta: per tre giorni riesce a camminare solo in curva."],
        male: ["Il padrone dell'auto offre un passaggio al mare: {A} accetta, e il mantello resta nel baule."]
      },
      assalto: {
        ok: ["{A} gonfia il materassino appena aprono: i tirapiedi volano a terra come birilli.",
          "{A} suona il clacson da dentro col telecomando: i tirapiedi credono all'antifurto e si disperdono."],
        perde: ["I tirapiedi chiamano il carro attrezzi: l'auto va in deposito e {A} saluta il covo."],
        ferito: ["{A} scappa incastrandosi in una sdraio: cammina a zeta per due giorni, col poggiatesta."],
        male: ["I tirapiedi rubano l'auto con {A} nel bagagliaio: arrivano al mare, aprono l'ombrellone e nessuno torna più."]
      } },
    "Sotto il Tavolo del Ristorante": { tag: "",
      caccia: {
        ok: ["{A} si tira giù la tovaglia: il drone vede un tavolo apparecchiato e va a cercare altrove.",
          "{A} passa il drone al cane del tavolo sei: lo scambia per una bistecca e se lo porta a casa."],
        perde: ["Il cameriere si china col conto e chiama forte {A}: il drone segna il tavolo e l'ora."],
        ferito: ["{A} si nasconde tra i piedi dei clienti: un tacco a spillo inchioda il mantello, che ora è un colino."],
        male: ["Tra briciole e tiramisù caduti, {A} trova la pace: apre un ristorante e i tetti li lascia."]
      },
      assalto: {
        ok: ["I tirapiedi entrano: {A} lega tra loro i lacci sotto il tavolo e crollano sul carrello dei dolci.",
          "{A} fa portare ai tirapiedi il conto del tavolo sei: scappano senza nemmeno guardare."],
        perde: ["I tirapiedi prenotano il tavolo per cena: il covo è occupato e il cameriere caccia fuori {A}."],
        ferito: ["{A} scappa gattonando tra le sedie: ginocchia infarinate e una porzione di spaghetti per parrucca."],
        male: ["I tirapiedi chiedono il menù: {A} si inventa piatti così buoni che diventa chef."]
      } },
    "Cesto della Biancheria": { tag: "",
      caccia: {
        ok: ["{A} si copre con i calzini di tre settimane: il drone annusa, va in errore e scappa a lavarsi.",
          "Il drone guarda nel cesto: {A} gli mette in testa le mutande a pois e quello parte alla cieca."],
        perde: ["È lunedì di bucato: il cesto finisce nella lavatrice comune, e il covo di {A} esce in centrifuga."],
        ferito: ["{A} resta sotto il mucchio tutto il pomeriggio: un calzino sconosciuto ora abita nel cappuccio."],
        male: ["La zia trova il mantello di {A} tra i panni e lo stira: troppo bello per rimettersi a volare."]
      },
      assalto: {
        ok: ["Il capo dei tirapiedi scoperchia il cesto di {A}: l'odore lo stende e gli altri lo portano via in braccio.",
          "{A} lancia calzini appallottolati dal cesto: i tirapiedi scambiano l'attacco per un'arma segreta e corrono."],
        perde: ["I tirapiedi giocano a basket col cesto finché il fondo si sfonda: il covo di {A} è un cerchio."],
        ferito: ["{A} scappa con il cesto infilato fino alle ginocchia: rotola per le scale e ci lascia un bottone."],
        male: ["{A} finisce nel bucato a novanta gradi: il costume ora veste bene il gatto, e il gatto non lo rende."]
      } },
    "Cabina dello Stabilimento Balneare": { tag: "",
      caccia: {
        ok: ["{A} si mette l'accappatoio del vicino e il secchiello in testa: il drone legge «bagnante» e va.",
          "{A} spia dal buco della porta e ci spruzza la crema solare: il drone ha la lente tutta bianca."],
        perde: ["Il bagnino chiude la stagione e ritira le chiavi: la cabina di {A} riapre a giugno."],
        ferito: ["{A} aspetta ore nella cabina sotto il sole: esce color peperone, e pure ripieno di sabbia."],
        male: ["{A} esce col costume del vicino, tre taglie in più, che cade davanti a tutta la spiaggia: basta imprese."]
      },
      assalto: {
        ok: ["I tirapiedi aprono le cabine una alla volta: {A} li spedisce nella doccia a gettoni, fredda.",
          "{A} lancia sabbia dalla fessura: i tirapiedi si strofinano gli occhi e finiscono tutti sotto l'ombrellone."],
        perde: ["I tirapiedi portano la cabina in mare per pescare: il covo di {A} galleggia verso la Sardegna."],
        ferito: ["{A} scappa a piedi nudi sulla sabbia bollente: balla il saltarello fino a riva."],
        male: ["Il bagnino vede {A} correre e offre il fischietto: da oggi si salvano solo i palloni finiti al largo."]
      } },
    "Botte Vuota": { tag: "",
      caccia: {
        ok: ["{A} guarda dal buco del tappo: il drone ci infila l'antenna e resta infilzato come un'oliva.",
          "La botte rotola giù per la salita con {A} dentro e il drone, a testa in giù, perde l'orientamento."],
        perde: ["La botte finisce sul camion di un collezionista: il covo di {A} è ora un tavolino in salotto."],
        ferito: ["{A} rotola fino in fondo al paese: per mezz'ora saluta le persone girando come un mappamondo."],
        male: ["Il drone se ne va, ma {A} trova la botte così tonda e calda che ci mette un cuscino: eremita."]
      },
      assalto: {
        ok: ["{A} dà un colpo di reni e la botte parte: i tirapiedi cadono uno dopo l'altro come birilli.",
          "I tirapiedi mettono l'orecchio al legno: {A} urla «BUH» da dentro, e quelli lo sentono fino a casa."],
        perde: ["I tirapiedi segano la botte a metà per farne due fioriere: nel covo di {A} crescono i gerani."],
        ferito: ["I tirapiedi usano la botte come tamburo: quando {A} esce le orecchie suonano «bum» da sole."],
        male: ["La botte arriva in riva al mare e galleggia: {A} decide che il resto della vita si passa lì, a dondolo."]
      } },
    "Cuccetta del Treno di Notte": { tag: "",
      caccia: {
        ok: ["{A} si copre fino al naso e russa più forte del vicino: il drone crede siano in due e rinuncia.",
          "{A} dà un colpetto al russatore: un respiro e il drone viene risucchiato nella sua bocca aperta."],
        perde: ["Il controllore urla nome e cognome di {A} per il biglietto: il drone sale sul treno e trova il letto."],
        ferito: ["{A} si nasconde tra la tendina e il muro e il treno frena: un segno di finestrino in fronte."],
        male: ["{A} si addormenta e si sveglia in un'altra città: c'è il mare, un bar buono, e il treno riparte."]
      },
      assalto: {
        ok: ["I tirapiedi cercano il letto giusto: {A} scambia i cartellini, e quelli si svegliano a Vienna.",
          "{A} tira il calzino del russatore: si sveglia furioso e i tirapiedi scappano dal vagone."],
        perde: ["I tirapiedi prenotano tutte le cuccette fino a Natale: a {A} resta il corridoio, in piedi."],
        ferito: ["{A} scappa saltando dal letto in alto: atterra nella valigia di uno che scende alla prossima."],
        male: ["I tirapiedi tirano fuori la tombola: {A} fa cinquina, il treno riparte e non si scende più."]
      } },
    "Tombino sotto Casa": { tag: "",
      caccia: {
        ok: ["{A} alza il coperchio di due dita: il drone ci guarda e una rana gli salta dentro l'elica.",
          "{A} fa «eco, eco» nel tombino: il drone risponde, parte la chiacchierata e si scarica la batteria."],
        perde: ["Il Comune asfalta la strada stamattina: {A} fa in tempo a uscire, il covo no."],
        ferito: ["{A} aspetta accanto alla colonia di rane: quando esce ha il singhiozzo verde e gracida."],
        male: ["Le rane mettono a {A} una corona di stagnola: ogni sera concerto, e chi regna non può uscire."]
      },
      assalto: {
        ok: ["I tirapiedi camminano distratti sulla strada: {A} alza il coperchio e cadono uno per uno nelle pozze.",
          "{A} apre la valvola dell'odore di cavolfiore: i tirapiedi si mettono i fazzoletti e cambiano quartiere."],
        perde: ["I tirapiedi parcheggiano il camion sul tombino di {A} e buttano le chiavi: covo sigillato."],
        ferito: ["{A} scappa dalle fogne e sbuca nella doccia di un condòmino, costume a righe di melma."],
        male: ["{A} sbuca dal tombino in mezzo a un matrimonio, rana in testa: dopo quelle foto, mai più in maschera."]
      } },
    "Bagno Chimico del Concerto": { tag: "",
      caccia: {
        ok: ["{A} mette il cartellino «OCCUPATO»: il drone aspetta in fila come tutti e si scarica.",
          "{A} fa partire lo sciacquone proprio quando il drone si affaccia: un sensore in meno e tanti saluti."],
        perde: ["Il camion dello spurgo arriva a fine concerto: il covo di {A} se ne va su quattro ruote."],
        ferito: ["{A} aspetta là dentro mentre la banda suona: le orecchie sono un tamburo e il naso un guaio."],
        male: ["{A} esce dal bagno sotto il riflettore, carta igienica al piede, davanti a ventimila persone: basta."]
      },
      assalto: {
        ok: ["I tirapiedi aspettano educati in coda fuori dalla porta: {A} esce dal retro e loro restano in fila.",
          "{A} fa dondolare la cabina: i tirapiedi si allontanano di venti metri e nessuno vuole più avvicinarsi."],
        perde: ["I tirapiedi caricano sul muletto il bagno di {A} e lo portano a un'altra festa."],
        ferito: ["La porta si apre e la folla spinge: {A} esce con un rotolo di carta igienica a fare da sciarpa."],
        male: ["{A} canta là dentro con quell'eco perfetta: la folla chiede il bis e il concerto dura fino all'alba."]
      } },
    "Siepe del Vicino": { tag: "",
      caccia: {
        ok: ["{A} sporge il collo come il cigno potato nella siepe: il drone lo scambia per un'opera d'arte e passa.",
          "Il drone punta {A}: il vicino esce in ciabatte urlando «GIÙ LE MANI DALLA SIEPE» e lo rastrella."],
        perde: ["Il vicino pota la siepe a forma di cubo e il covo di {A} resta un cubo di niente."],
        ferito: ["{A} respira dentro le foglie: una finisce nel naso e a ogni starnuto esce un rametto."],
        male: ["Il vicino insegna a {A} la potatura a tartaruga: tra un colpo di cesoie e l'altro è passata la primavera."]
      },
      assalto: {
        ok: ["{A} strappa un ramo davanti ai tirapiedi: il vicino esce con l'idrante e li lava fino al confine.",
          "{A} scuote la siepe: i calabroni che ci abitano escono in formazione e i tirapiedi battono i record."],
        perde: ["Il vicino chiama il giardiniere per «ripulire tutto»: la siepe e il covo di {A} finiscono nel sacco verde."],
        ferito: ["{A} scappa attraverso i rovi nascosti: il costume diventa uno scolapasta."],
        male: ["Senza più siepe, tutto il condominio vede {A} in mutande dal balcone: il mantello si chiude in un cassetto."]
      } },
    "Capanno degli Attrezzi": { tag: "",
      caccia: {
        ok: ["{A} si copre di ragnatele e tiene in mano una zappa: il drone vede un attrezzo del 1910 e passa oltre.",
          "Il drone entra al buio: pesta il rastrello, che gli torna sul muso: {A} non si è nemmeno mosso."],
        perde: ["Il nonno vende il capanno al vivaio: il covo di {A} diventa la casetta dei bulbi."],
        ferito: ["{A} si rannicchia sotto il vaso in bilico: ne esce con il terriccio fino al collo."],
        male: ["Il drone se ne va, ma {A} trova i semi di zucca: la prima zucca gigante vince la sagra."]
      },
      assalto: {
        ok: ["{A} accende il tosaerba senza guida: i tirapiedi corrono per il giardino col motore alle caviglie.",
          "{A} appoggia tutto in equilibrio sulla porta: cadono secchio, rastrello e annaffiatoio sui tirapiedi."],
        perde: ["I tirapiedi buttano giù il capanno di {A} per farci un orto di cavoli grigi."],
        ferito: ["{A} scappa dalla finestrella e finisce nel concime: porta a spasso un profumo da campo."],
        male: ["I tirapiedi chiedono come si pota la rosa: {A} si mette a spiegare e viene sera tra i vasi."]
      } },
    "Dietro il Divano": { tag: "",
      caccia: {
        ok: ["{A} ritrova il telecomando perso dal 2009 e cambia canale: il drone si ferma a guardare la partita.",
          "{A} si fa una corazza di briciole e monetine: il drone conta 40 centesimi e scrive «nessun eroe»."],
        perde: ["La mamma decide di spostare il divano per pulire: il covo di {A} vede la luce e il drone pure."],
        ferito: ["{A} sta in agguato tra la polvere e il muro: esce con un baffo grigio di batuffoli che non va via."],
        male: ["Da dietro il divano {A} segue tutta la serie in tv e vuole vedere il finale, poi la seconda stagione."]
      },
      assalto: {
        ok: ["I tirapiedi si siedono un attimo: {A} accende la tv sul quiz, e fino a notte non si alza più nessuno.",
          "{A} lancia monetine sotto il mobile: i tirapiedi si chinano a raccoglierle e restano incastrati in fila."],
        perde: ["I tirapiedi rapiscono il divano: dietro resta un muro, e {A} non sa più dove mettersi."],
        ferito: ["Un tirapiedi si siede di botto sul divano e schiaccia tutto: {A} esce a forma di cuscino."],
        male: ["Dietro il divano {A} trova una pizza dimenticata, la fame vince e il resto della carriera si rimanda."]
      } },
    "Fila alle Poste": { tag: "",
      caccia: {
        ok: ["{A} tiene il numerino 87 e fissa il tabellone: il drone non ha il biglietto e viene cacciato fuori.",
          "{A} urla «Quello salta la fila!»: un pensionato stende il drone con il giornale."],
        perde: ["Il tabellone chiama «87, sportello quattro»: l'impiegato legge nome e cognome di {A} ad alta voce."],
        ferito: ["{A} sta in piedi tre ore col numerino: ginocchia bloccate e nel cervello il suono del «din»."],
        male: ["Aspettando il turno {A} fa amicizia con la signora delle bollette, e da allora ci torna per la compagnia."]
      },
      assalto: {
        ok: ["I tirapiedi vogliono entrare: {A} li manda allo sportello tre, chiuso per la pausa fino a giovedì.",
          "{A} indica i tirapiedi: «Hanno saltato la fila!». I pensionati li accerchiano con gli ombrelli."],
        perde: ["I tirapiedi prendono tutti i numerini della macchinetta: nella sala dove stava {A} non entra più nessuno."],
        ferito: ["{A} scappa e la porta girevole fa otto giri: la testa è ancora allo sportello."],
        male: ["I tirapiedi fanno la fila per tre ore: {A} organizza un torneo di carte, e adesso c'è pure il campionato."]
      } },
    "Giostra dei Cavallucci": { tag: "r",
      caccia: {
        ok: ["{A} resta a bocca aperta sul cavalluccio: il drone guarda trenta giri e conta un pupazzo in più.",
          "{A} gira la manovella della musica: il drone insegue la giostra in tondo e si avvita fino a terra."],
        perde: ["Il giostraio riconosce {A} e accende il megafono: «Un gettone omaggio all'eroe!», drone compreso."],
        ferito: ["{A} gira per ore sul cavalluccio senza muovere un muscolo: scende e cammina a mezzaluna."],
        male: ["{A} prende la coda del pupazzo, vince un giro gratis, poi mille: la carriera è a cavalluccio."]
      },
      assalto: {
        ok: ["I tirapiedi inseguono {A} in tondo sulla giostra: dopo dieci giri si rincorrono tra loro.",
          "{A} preme il bottone del galoppo: i cavallucci sgroppano e i tirapiedi volano nel carretto del popcorn."],
        perde: ["I tirapiedi smontano i cavallucci per farne sedie da bar: il covo di {A} è un palo con la tettoia."],
        ferito: ["{A} salta giù in corsa e gira come una trottola fino al banco dei palloncini: nausea di zucchero filato."],
        male: ["La giostra non si ferma più e {A} impara a fare colazione girando: si è sistemato tutto, tranne il freno."]
      } },
    "Casetta delle Bambole": { tag: "",
      caccia: {
        ok: ["{A} si siede a ginocchia in bocca a bere il tè finto: il drone vede una bambola grande e saluta.",
          "{A} fa la spia alla padroncina: il drone, che ha sporcato il vetro, finisce in castigo nella scatola."],
        perde: ["La padroncina cresce e regala la casetta al cuginetto, che la usa come garage: fuori {A}."],
        ferito: ["{A} resta ore piegato in due: esce con le ginocchia che fanno ciao alle orecchie."],
        male: ["La padroncina segna {A} sul calendario del tè: ogni giorno alle cinque, e non si ammettono ritardi."]
      },
      assalto: {
        ok: ["I tirapiedi infilano le teste nelle finestre: {A} mette il tè finto davanti e la bimba li invita alla festa.",
          "{A} tira su il tetto e sbuca come un gigante: i tirapiedi, abituati alle bambole, scappano."],
        perde: ["I tirapiedi giocano a fare i giganti e appiattiscono la casetta: il covo di {A} sta in un foglio."],
        ferito: ["{A} scappa dal camino di plastica, che resta infilato in testa come un cappello stretto."],
        male: ["La padroncina affida a {A} dodici bambole da imboccare: quando è sazia l'ultima, la prima ha già fame."]
      } },
    "Mucchio di Foglie": { tag: "",
      caccia: {
        ok: ["{A} respira da sotto le foglie con una cannuccia: il drone crede di vedere un riccio e lo saluta.",
          "Il drone cerca {A} tra le foglie: un bambino si tuffa in quell'istante e lo appiattisce a braccia aperte."],
        perde: ["Il giardiniere accende il soffiatore: il covo di {A} vola per tutta la città, foglia per foglia."],
        ferito: ["{A} divide il nascondiglio con un riccio, che si gira nel sonno: il sedere è un puntaspilli."],
        male: ["Il drone passa e {A} si addormenta: sveglia a primavera, col riccio in braccio e nessuna voglia di volare."]
      },
      assalto: {
        ok: ["{A} lancia un turbine di foglie: i tirapiedi starnutiscono tanto forte che si spingono via da soli.",
          "I tirapiedi frugano nel mucchio: {A} porge a ognuno un riccio, e se ne vanno succhiandosi le dita."],
        perde: ["I tirapiedi bruciano le foglie per le castagne: del covo di {A} resta un cerchio nero, ma che profumo."],
        ferito: ["{A} scappa nel vento d'autunno e una foglia resta incollata sull'occhio: si gira in tondo."],
        male: ["{A} esce dal mucchio davanti al fotografo della sagra: vince il concorso dello spaventapasseri."]
      } },
    "Retro del Cartellone Pubblicitario": { tag: "",
      caccia: {
        ok: ["{A} si infila tra i denti del sorriso gigante: il drone vede una bocca che gli fa l'occhiolino e va.",
          "{A} stacca un angolo del manifesto: il vento lo gira e dà uno schiaffo gigante al drone."],
        perde: ["Arriva l'attacchino col nuovo manifesto e la scala: il covo di {A} non c'è più, ora c'è un detersivo."],
        ferito: ["{A} passa ore alla scaletta nel vento: il mantello sventola da solo e le dita non si aprono più."],
        male: ["Un fotografo vede {A} spuntare tra i denti del manifesto: contratto con un dentifricio, mantello in soffitta."]
      },
      assalto: {
        ok: ["{A} srotola il manifesto sui tirapiedi: finiscono impacchettati sotto un sorriso di tre metri.",
          "I tirapiedi salgono dalla scaletta: {A} molla giù un dente di cartone da due metri, e li spiana tutti."],
        perde: ["I tirapiedi incollano un manifesto dietro a quello davanti: {A} trova il covo chiuso come una busta."],
        ferito: ["{A} scende dalla scaletta col secchio di colla in testa: capelli a ciuffo di plastica."],
        male: ["L'attacchino divide il panino con {A} seduti sulla scaletta: il tramonto da lì è meglio di qualunque missione."]
      } },
    "Piscina Gonfiabile": { tag: "",
      caccia: {
        ok: ["{A} sta sotto col boccaglio tra le paperelle: il drone conta una papera che respira e la premia.",
          "Il drone si abbassa sull'acqua: {A} schizza col mestolo e il drone torna a casa in cortocircuito."],
        perde: ["Il gatto del cortile pianta un'unghia nella piscina: a {A} resta addosso un telo moscio e un salvagente."],
        ferito: ["{A} sta sotto col boccaglio troppo a lungo: le labbra restano a forma di trombetta."],
        male: ["Il drone se ne va e {A} resta a galleggiare sul materassino a forma di anguria: da lì non si torna."]
      },
      assalto: {
        ok: ["I tirapiedi mettono i piedi a mollo: {A} toglie il tappo e la piscina che si sgonfia li risucchia.",
          "{A} si alza di colpo con la ciambella a forma di drago: i tirapiedi scappano scalzi sull'asfalto bollente."],
        perde: ["I tirapiedi ci fanno il bagno in dodici: la piscina esplode e il covo di {A} innaffia il cortile."],
        ferito: ["{A} scappa bagnando il pavimento e scivola sulla paperella: la paperella ride, il gomito no."],
        male: ["Il condominio vota {A} capo della piscina gonfiabile: fischietto, ombrellone e turni fino a settembre."]
      } },
    "Panchina del Parco": { tag: "",
      caccia: {
        ok: ["{A} tiene il giornale con due buchi: il drone legge la pagina di sport e torna a casa informato.",
          "{A} butta briciole intorno: mille piccioni coprono la panchina e il drone non vede più niente."],
        perde: ["I pensionati riconoscono {A} dietro i buchi del giornale e lo gridano: il drone ringrazia."],
        ferito: ["{A} si siede sulla vernice fresca per fare finta di niente: i pantaloni restano a strisce verdi."],
        male: ["Il drone se ne va, ma i pensionati hanno bisogno di un quarto a scopa: {A} non manca un pomeriggio."]
      },
      assalto: {
        ok: ["{A} invita i tirapiedi sulla panchina: il pensionato racconta il '58 e si addormentano in fila.",
          "{A} arrotola il giornale e indica il cielo: i tirapiedi guardano su e i piccioni li centrano tutti."],
        perde: ["I tirapiedi verniciano di grigio la panchina di {A} e ci appendono il cartello «Riservata»."],
        ferito: ["{A} scappa attraverso l'aiuola e l'irrigatore fa il suo dovere: costume fradicio e un ranuncolo."],
        male: ["Il pensionato insegna a {A} il passo lento con le mani dietro la schiena: è la vita, finalmente."]
      } },

    // ---------------- 🎭 L'IDENTITÀ SEGRETA ----------------
    "Miliardario": { tag: "",
      giornalista: {
        ok: ["{A} stacca un assegno grande come una porta per il canile: la giornalista fotografa solo quello. ¦ Scodinzola anche lei.",
          "La giornalista chiede dov'era {A} stanotte. «All'asta di un cucchiaino d'oro»: sbadiglia e se ne va."],
        perde: ["Dal taschino dello smoking di {A} spunta la maschera in diretta tv: tutti sanno chi salva la città."],
        ferito: ["{A} scappa dalla giornalista tuffandosi nella piscina vuota dello yacht: un bel bernoccolo."],
        male: ["La giornalista propone a {A} un programma sulle case di lusso: orari comodi, basta tetti e mantelli."]
      },
      sospetto: {
        ok: ["Malumore si finge cameriere al galà: {A} lo manda a lucidare trecento forchette e sparisce con calma.",
          "Suona l'allarme: {A} dice «scusate, mi si è arenato lo yacht» e nessuno osa chiedere altro."],
        perde: ["Scatta l'allarme e {A} paga l'elicottero con la carta intestata alla maschera: lo legge tutta la banca."],
        ferito: ["Per fuggire dalla cena di gala {A} si cala dalla tenda di velluto: costume pieno di frange dorate."],
        male: ["{A} scopre che litigare in consiglio d'amministrazione diverte più dei tetti: mantello in cassaforte."]
      } },
    "Giornalista": { tag: "",
      giornalista: {
        ok: ["{A} sventola il tesserino: «Siamo colleghi!». La ficcanaso si sfoga un'ora sul suo caporedattore.",
          "La ficcanaso chiede di Malumore: {A} risponde «fonte riservata» e chiude il taccuino. ¦ Segreto d'ufficio."],
        perde: ["Nel suo articolo sull'eroe {A} scrive «io» invece di «l'eroe»: in edicola non restano dubbi."],
        ferito: ["{A} scappa scrivendo sul taccuino, non guarda avanti e bacia un palo: bernoccolo da prima pagina."],
        male: ["La ficcanaso offre a {A} la rubrica del meteo: si parla solo di nuvole e il mantello resta a casa."]
      },
      sospetto: {
        ok: ["Malumore si finge edicolante: {A} gli fa venti domande col registratore e lui scappa dal chiosco.",
          "All'allarme {A} grida «scoop!» e corre via con la penna in mano: in redazione è normalissimo."],
        perde: ["Per correre all'allarme {A} buca la chiusura del giornale: pagina bianca e tesserino stracciato."],
        ferito: ["{A} mastica la penna davanti a Malumore fingendo di pensare: la penna scoppia, lingua blu."],
        male: ["{A} scopre che il Comune ha perso un'intera rotonda: da oggi solo inchieste, niente più tetti."]
      } },
    "Pizzaiolo": { tag: "",
      giornalista: {
        ok: ["{A} lancia l'impasto così in alto che la giornalista resta col naso in su e dimentica la domanda.",
          "La giornalista ordina una margherita per indagare: {A} gliela fa così buona che lei scrive solo di mozzarella."],
        perde: ["La giornalista nota che {A} inforna le pizze con la maschera addosso: pizzeria assediata, segreto finito."],
        ferito: ["Per evitare le domande {A} si nasconde nel sacco della farina: starnuti a raffica per giorni."],
        male: ["Il pezzo della giornalista rende famosa la pizza di {A}: code fino alla piazza, basta voli sui tetti."]
      },
      sospetto: {
        ok: ["Malumore, coi baffi finti, chiede una pizza: {A} abbonda di peperoncino e lui corre a cercare acqua.",
          "Suona l'allarme: {A} grida «mi scappa la consegna!» e sfreccia via con un cartone vuoto. Nessuno ci bada."],
        perde: ["Scatta l'allarme e {A} vola via col forno acceso: trenta pizze bruciate, posto perso. ¦ Anche la quattro stagioni."],
        ferito: ["Scappando da Malumore, {A} si prende la pala del forno sul naso: rosso e gonfio come un pomodoro."],
        male: ["Il lievito madre va nutrito ogni tre ore: {A} sceglie lui invece dei tetti. ¦ Mantello da canovaccio."]
      } },
    "Attrice di Teatro": { tag: "",
      giornalista: {
        ok: ["La giornalista scova il costume: {A} attacca un monologo di due ore e lei si addormenta. ¦ Era per la prima.",
          "{A} scoppia in un pianto da tragedia greca: la giornalista porge fazzoletti e scorda la domanda."],
        perde: ["In scena {A} sbaglia battuta e tuona «Fermati, Malumore!»: il teatro capisce e va in delirio."],
        ferito: ["Per seminare la giornalista {A} si tuffa dietro il sipario, che cala con l'asta: torcicollo tragico."],
        male: ["La compagnia offre a {A} la parte di un supereroe, con paga e merenda: meglio quello finto."]
      },
      sospetto: {
        ok: ["Malumore, coi baffi finti, entra in camerino: {A} gli mette una parrucca e lo spinge in scena. ¦ Fischi.",
          "All'allarme {A} si porta la mano alla fronte, sviene con classe e «va a prendere aria». Sul tetto."],
        perde: ["{A} vola via all'allarme a metà del secondo atto: la compagnia cambia la serratura del camerino."],
        ferito: ["{A} si strappa di corsa la barba finta per scappare: la colla teneva, mento rosso semaforo."],
        male: ["Dieci minuti di applausi per un monologo: {A} chiude il costume nel baule e tiene solo il palcoscenico."]
      } },
    "Pilota di Linea": { tag: "",
      giornalista: {
        ok: ["{A} risponde con la voce da altoparlante: «Gentili passeggeri…». La giornalista si addormenta.",
          "La giornalista vuole un alibi: {A} mostra la carta d'imbarco per Tokyo. ¦ Il fuso copre tutto."],
        perde: ["La giornalista apre il trolley di {A} e trova il costume piegato: la compagnia ritira la divisa."],
        ferito: ["Per seminare la giornalista {A} salta sul nastro dei bagagli e fa tre giri: capogiro e mantello schiacciato."],
        male: ["La giornalista invita {A} a raccontare i tramonti dall'alto: nasce un libro, e il costume resta in valigia."]
      },
      sospetto: {
        ok: ["Malumore si finge passeggero: {A} annuncia «turbolenze» e lui si tiene al sedile fino a sera.",
          "Scatta l'allarme: {A} dice «mi vuole la torre di controllo», si aggiusta il cappello e va."],
        perde: ["Scatta l'allarme e {A} saluta i passeggeri già in maschera: la divisa da comandante non torna più."],
        ferito: ["Fuggendo da Malumore, {A} si lancia dallo scivolo d'emergenza: fondo del costume che fuma."],
        male: ["{A} scopre che alle Canarie non ci sono supercattivi: chiede solo quella rotta, mantello in valigia."]
      } },
    "Chirurgo": { tag: "",
      giornalista: {
        ok: ["{A} risponde in medichese stretto dietro la mascherina: la giornalista annuisce, ringrazia e va.",
          "Alla parola «appendicite» la giornalista sbianca: {A} le porge l'acqua e la domanda è dimenticata."],
        perde: ["La mascherina di {A} si sposta e sotto c'è un'altra maschera: la foto gira per tutto l'ospedale."],
        ferito: ["Per evitare le domande {A} si lava le mani venti minuti di fila: dita rugose come prugne secche."],
        male: ["Il primario regala a {A} le domeniche libere: con una domenica vera, chi ha voglia di mantelli?"]
      },
      sospetto: {
        ok: ["Malumore si finge paziente: {A} gli prescrive un mese di riposo assoluto, senza piani malvagi.",
          "Suona il cercapersone finto: {A} grida «urgenza!» e corre in camice. Nessuno osa fermare un camice."],
        perde: ["Per rispondere all'allarme {A} salta il turno in sala: il primario ritira camice e armadietto."],
        ferito: ["{A} fugge da Malumore con le soprascarpe di plastica: scivolone in corsia e sedere dolorante."],
        male: ["{A} rammenda il costume con tre punti perfetti, poi apre una sartoria: forbici sì, tetti no."]
      } },
    "Guardia Notturna": { tag: "",
      giornalista: {
        ok: ["{A} punta la torcia in faccia alla giornalista: «Documenti!». Lei scappa lasciando il taccuino.",
          "La giornalista chiede dov'è {A} di notte: «Al lavoro». Firma sul registro dei turni, caso chiuso."],
        perde: ["La giornalista guarda le telecamere: {A} si cambia in guardiola ogni notte. Licenziamento immediato."],
        ferito: ["Per sfuggire alle domande {A} si chiude nel gabbiotto e resta col mazzo di chiavi impigliato nel mantello."],
        male: ["{A} scopre che dormire seduti in guardiola è il lavoro perfetto: il mantello fa da copertina."]
      },
      sospetto: {
        ok: ["Malumore si presenta come idraulico alle tre di notte: {A} gli chiede il permesso scritto. Torna domani.",
          "Suona l'allarme: {A} dice «vado a controllare quel rumore» col thermos in mano. È il mestiere, chi discute?"],
        perde: ["Scatta l'allarme e {A} corre via in maschera lasciando aperto il deposito: la ditta ritira la divisa."],
        ferito: ["Scappando da Malumore con la torcia spenta, {A} centra in pieno il cancello: naso a patata."],
        male: ["{A} ammette che una notte tranquilla con le parole crociate batte qualsiasi inseguimento. Fine carriera."]
      } },
    "Fotoreporter": { tag: "",
      giornalista: {
        ok: ["{A} spara il flash in faccia alla giornalista: lei vede macchie verdi e non riconosce nessuno.",
          "La giornalista vuole le foto dell'eroe: {A} gliene dà dieci, tutte col dito davanti all'obiettivo."],
        perde: ["Nel rullino di {A} c'è un autoscatto in calzamaglia: la giornalista lo stampa grande come un bus."],
        ferito: ["{A} scappa camminando all'indietro per inquadrare la giornalista: tombino e caviglia a melanzana."],
        male: ["La foto di un cigno vince un premio: {A} molla i cattivi e passa le giornate appostandosi al laghetto."]
      },
      sospetto: {
        ok: ["Malumore finto turista vuole un ritratto: {A} dice «un passo indietro» fino a farlo salire sul bus.",
          "All'allarme {A} urla «c'è un arcobaleno!» e corre col treppiede: per chi fa foto è sacro."],
        perde: ["{A} dimentica in giro il giubbotto dalle mille tasche: in una c'è la maschera, e tutti lo sanno."],
        ferito: ["{A} spia Malumore incollando l'occhio al mirino per ore: resta un cerchio nero, da panda."],
        male: ["Un matrimonio paga bene e offre la torta: {A} usa il mantello come fondale per le foto di gruppo."]
      } },
    "Tassista": { tag: "",
      giornalista: {
        ok: ["La giornalista interroga {A} in taxi: il tassametro corre così forte che lei scende al primo semaforo.",
          "{A} parla di calcio, traffico e calli per un'ora: la giornalista non riesce a infilare una domanda."],
        perde: ["La giornalista trova la maschera di {A} sullo specchietto: titoli in prima pagina, licenza ritirata."],
        ferito: ["Per seminare la giornalista {A} passa per il vicolo stretto e ci lascia lo specchietto e il mantello."],
        male: ["La giornalista propone a {A} una rubrica di chiacchiere dal taxi: successone, e basta superpoteri."]
      },
      sospetto: {
        ok: ["Malumore si finge turista: {A} fa il giro largo da quaranta euro e lui ha già perso la voglia di indagare.",
          "Suona l'allarme: {A} dice «ho un cliente in attesa», mette il «fuori servizio» e parte sgommando."],
        perde: ["Scatta l'allarme e {A} si cambia al posteggio dei taxi coi finestrini giù: i colleghi sanno tutto."],
        ferito: ["Per sfuggire a Malumore {A} inchioda: il clacson si incastra nel costume e suona a ogni passo."],
        male: ["Un cliente lascia a {A} una mancia enorme e una vita tranquilla: il mantello diventa coprisedile."]
      } },
    "Avvocata": { tag: "",
      giornalista: {
        ok: ["«Obiezione!» grida {A} a ogni domanda: alla trentesima la giornalista ritira anche il saluto.",
          "{A} porge una liberatoria di quaranta pagine: la giornalista legge la prima e va a stendersi."],
        perde: ["Dalla toga di {A} spunta il mantello in piena udienza: finisce a verbale e la voce corre."],
        ferito: ["{A} fugge dalla giornalista, inciampa nella toga lunga e si schiaccia l'alluce col codice civile."],
        male: ["{A} scopre che con un cavillo si salva un intero palazzo: basta tetti, da oggi carta bollata."]
      },
      sospetto: {
        ok: ["Malumore si finge cliente: {A} gli spiega la parcella a ore, lui guarda l'orologio e scappa.",
          "All'allarme {A} chiede un rinvio dell'udienza ed esce con la toga che svolazza: routine."],
        perde: ["{A} si presenta in aula in calzamaglia dopo l'allarme: il giudice non ride e l'Ordine cancella il nome."],
        ferito: ["Per intontire Malumore {A} parla tre ore senza bere: voce sparita, obiezioni solo a gesti."],
        male: ["Il condominio affida a {A} la causa del gatto del terzo piano: durerà vent'anni, mantello in archivio."]
      } },
    "Rider delle Consegne": { tag: "",
      giornalista: {
        ok: ["{A} si infila nel portone col sacco sulle spalle: la giornalista non distingue un rider dall'altro.",
          "La giornalista chiede di un tipo in maschera: {A} le consegna un sushi a sorpresa e scappa via."],
        perde: ["Dallo zaino termico di {A} esce la maschera invece della pizza: foto, scandalo, account chiuso."],
        ferito: ["Pedalando via dalla giornalista {A} centra un tombino: sedersi è un problema per una settimana."],
        male: ["La giornalista scrive un pezzo sui rider e {A} diventa il loro portavoce: troppo da fare per i tetti."]
      },
      sospetto: {
        ok: ["Malumore si finge cliente in pantofole: {A} chiede il codice, lui non lo trova e la porta si chiude.",
          "Suona l'allarme: {A} guarda il telefono, dice «ordine urgente» e sfreccia via in bici. Normalissimo."],
        perde: ["Scatta l'allarme e {A}, di corsa, lascia a Malumore la borsa sbagliata: dentro c'è il costume."],
        ferito: ["Fuggendo in bici da Malumore, {A} infila la ruota nei binari del tram: gomito grattugiato."],
        male: ["Cinque stelle e venti euro di mancia convincono {A}: la bici è tutto, il mantello fa da coprizaino."]
      } },
    "Investigatore Privato": { tag: "",
      giornalista: {
        ok: ["La giornalista si volta e trova {A}, bavero alzato, che prende appunti su di lei: molla il caso.",
          "{A} consegna un dossier segreto: il vero eroe è il salumiere. La giornalista corre a intervistarlo."],
        perde: ["La giornalista si traveste meglio di {A} e scatta la foto al cambio costume: copertura saltata."],
        ferito: ["{A} fa il vago con la pipa a bolle e aspira al contrario: singhiozzo saponato per giorni."],
        male: ["{A} ritrova il gatto del sindaco e ora ha la fila di clienti col guinzaglio: chi ha tempo per volare?"]
      },
      sospetto: {
        ok: ["Malumore si finge cliente coi baffi finti: {A} glieli stacca con garbo e lui fugge a coprirsi.",
          "All'allarme {A} alza il bavero, mormora «ho un pedinamento» e sparisce. Nessuno osa seguire."],
        perde: ["{A} lascia in vista la lavagna coi fili rossi, con la propria foto accanto alla maschera: caso chiuso."],
        ferito: ["Per tenere d'occhio Malumore {A} passa la notte sotto la pioggia: raffreddore da detective."],
        male: ["Un cliente paga {A} in cannoli per ritrovare un ombrello: lavoro perfetto, niente più mantello."]
      } },
    "Vigile del Fuoco": { tag: "r",
      giornalista: {
        ok: ["{A} scende dal palo proprio davanti alla giornalista, la saluta col casco e sparisce in autopompa.",
          "La giornalista insiste: {A} le mette in braccio un gattino tirato giù dall'albero e lei si scioglie. ¦ Miao."],
        perde: ["La giornalista filma {A} che sale sull'autoscala col mantello sotto la giacca: la caserma lo ritira."],
        ferito: ["Per seminare la giornalista {A} si nasconde nel tubo arrotolato e ne esce a forma di chiocciola."],
        male: ["La giornalista filma {A} con un canarino in mano: la città vuole il calendario, basta maschera."]
      },
      sospetto: {
        ok: ["Malumore, finto ispettore, controlla gli estintori: {A} gliene fa provare uno e lui sparisce in schiuma.",
          "Suona l'allarme: {A} salta sull'autopompa con la sirena accesa. Chi si chiede dove va un pompiere?"],
        perde: ["Scatta l'allarme e {A} si presenta all'incendio col mantello invece che in divisa: via il casco."],
        ferito: ["Scappando da Malumore, {A} si scorda il palo ed esce dalla finestra sull'autopompa: costume in brandelli."],
        male: ["Il turno con grigliata del venerdì conquista {A}: il mantello diventa grembiule da cuoco."]
      } },
    "Archeologa": { tag: "",
      giornalista: {
        ok: ["{A} spolvera col pennellino il naso della giornalista, «è un reperto»: starnuti e intervista finita.",
          "La giornalista fa domande: {A} spiega i cocci uno per uno. Al trentesimo lei chiede pietà."],
        perde: ["Nella cassa dei reperti la giornalista trova la maschera di {A}, con tanto di cartellino col nome."],
        ferito: ["{A} si butta nella buca dello scavo per sparire: terra nelle orecchie e ginocchio viola."],
        male: ["{A} trova un cucchiaio romano e si commuove: da oggi si scava, altro che volare sopra i tetti."]
      },
      sospetto: {
        ok: ["Malumore si finge turista allo scavo: {A} gli mette in mano il pennellino e lui spolvera fino a sera.",
          "All'allarme {A} grida «la mummia!»: lo scavo si svuota e il cambio di costume è comodissimo."],
        perde: ["Per volare via {A} pesta un'anfora di duemila anni: il museo ritira il permesso di scavo."],
        ferito: ["Fuggendo da Malumore {A} si siede su un coccio appuntito: per una settimana si lavora in piedi."],
        male: ["{A} scopre una cantina romana piena di anfore: ci apre un museo e il mantello fa da tenda."]
      } },
    "Postina": { tag: "",
      giornalista: {
        ok: ["{A} porge alla giornalista una raccomandata: «Firmi qui, e qui, e qui». Quando alza gli occhi, sparito tutto.",
          "La giornalista suona il citofono sbagliato: {A} sa tutti i nomi e la spedisce dall'altra parte della città."],
        perde: ["Dalla borsa delle lettere di {A} cade la maschera davanti alla telecamera: fine del giro e del segreto."],
        ferito: ["Fuggendo dalla giornalista {A} finisce in un giardino col mastino: il mantello ha un morso a mezzaluna."],
        male: ["La giornalista racconta le lettere d'amore recapitate da {A}: ne arrivano mille, addio tetti."]
      },
      sospetto: {
        ok: ["Malumore si finge pensionato allo sportello: {A} gli dà un avviso di giacenza e lui va in coda.",
          "Suona l'allarme: {A} infila la borsa a tracolla e dice «c'è un pacco urgente». Nessuno discute un pacco."],
        perde: ["Scatta l'allarme e {A} lancia la borsa di lettere per aria: bollette ovunque, posto perso."],
        ferito: ["Scappando da Malumore col motorino della posta, {A} centra la buca delle lettere: ginocchio gonfio."],
        male: ["{A} scopre quanto è bello il giro col sole e i cani che salutano: il mantello fa da sacco per le lettere."]
      } },
    "Stuntman": { tag: "",
      giornalista: {
        ok: ["La giornalista vede {A} volare e vuole spiegazioni: «Stiamo girando!», e mostra un ciak finto.",
          "{A} rotola giù per le scale, si rialza e saluta: la giornalista sviene e l'intervista salta."],
        perde: ["La giornalista cerca il film che gira {A}: nessuna troupe, nessuna cinepresa, segreto crollato."],
        ferito: ["Per scappare dalla giornalista {A} salta dal muretto senza guardare: atterraggio su un cactus."],
        male: ["Un regista offre a {A} cento cadute a settimana col cestino del pranzo: meglio i nemici finti."]
      },
      sospetto: {
        ok: ["Malumore si finge regista e grida «salta!»: {A} dice «prima lei» e lo manda sul materasso sgonfio.",
          "All'allarme {A} esce rotolando di schiena: la troupe applaude e nessuno si chiede dove va."],
        perde: ["{A} molla la scena a metà per correre via: il regista straccia il contratto davanti alla troupe."],
        ferito: ["{A} fa una caduta finta per imbrogliare Malumore ma manca il materasso: cammina a papera."],
        male: ["Il set offre a {A} la parte del cattivo con pausa merenda: il mantello va a fare il sipario."]
      } },
    "Scrittrice di Gialli": { tag: "",
      giornalista: {
        ok: ["La giornalista trova il costume di {A} e si sente dire: «È per il prossimo libro». Se ne va delusa.",
          "{A} fissa la giornalista e prende appunti: «Che movente interessante…». Lei scappa spaventata."],
        perde: ["La giornalista legge la bozza di {A}: il personaggio mascherato ha le stesse calze bucate. Scoop."],
        ferito: ["Per depistare la giornalista {A} fa la vittima del romanzo: si addormenta a terra, torcicollo."],
        male: ["La giornalista recensisce il nuovo giallo di {A}: è un successo, e il mantello resta appeso al gancio."]
      },
      sospetto: {
        ok: ["Malumore si finge lettore: {A} gli legge tutti i 40 capitoli. Al sesto lui russa sulla scrivania.",
          "Suona l'allarme: {A} esclama «mi è venuto il finale!» e si chiude in bagno. Lì nessuno bussa. ¦ Arte."],
        perde: ["Scatta l'allarme e {A} scappa lasciando il taccuino con gli orari da eroe: la casa editrice sa tutto."],
        ferito: ["Fuggendo da Malumore, {A} si fionda nella macchina da scrivere col mantello: resta stampata una Z."],
        male: ["{A} scopre che i delitti di carta non sporcano il costume: da oggi solo gialli, niente più tetti."]
      } },
    "Ambasciatore": { tag: "",
      giornalista: {
        ok: ["{A} ripete solo «il mio Paese valuterà»: dopo un'ora la giornalista si arrende.",
          "La giornalista insiste: {A} le apre un vassoio di cioccolatini diplomatici e la bocca resta piena."],
        perde: ["La giornalista fotografa {A} che scende in calzamaglia dall'auto con la bandierina: scandalo."],
        ferito: ["{A} scappa tra i camerieri e atterra nel buffet: per giorni si sente profumo di gamberetti."],
        male: ["{A} scopre che la pace si fa con le tartine: niente più tetti, solo ricevimenti e stuzzicadenti."]
      },
      sospetto: {
        ok: ["Malumore si finge console: {A} gli impone l'inchino di protocollo finché gli gira la testa.",
          "All'allarme {A} annuncia «crisi internazionale» e sparisce con la valigetta: domande vietate."],
        perde: ["{A} lascia il vertice in calzamaglia: il Ministero ritira auto, bandierina e passaporto speciale."],
        ferito: ["Per non dare nell'occhio {A} brinda con tutti gli invitati uno per uno: singhiozzo internazionale."],
        male: ["{A} ottiene la sede su un isolotto senza cattivi: il mantello non esce nemmeno dalla valigia."]
      } },
    "Guida Alpina": { tag: "",
      giornalista: {
        ok: ["La giornalista pretende un'intervista: {A} la porta in cima a mille gradini. In vetta le manca il fiato.",
          "La giornalista cerca il segno della mascherina: {A} ha quello degli occhiali da neve, e lei si arrende."],
        perde: ["La giornalista vede {A} calarsi col mantello dal campanile: l'ordine delle guide ritira il tesserino."],
        ferito: ["Per seminare la giornalista {A} scala il lampione e ci lascia il fondo dei pantaloni."],
        male: ["La giornalista chiede di stambecchi e rifugi: {A} apre un rifugio con polenta, il mantello fa da tovaglia."]
      },
      sospetto: {
        ok: ["Malumore si finge escursionista in mocassini: {A} lo lega in cordata e lo porta su finché chiede pietà.",
          "Suona l'allarme: {A} dice «c'è un disperso sul sentiero» e parte con la corda in spalla. Tutti fanno il tifo."],
        perde: ["Scatta l'allarme e {A} si cala dal balcone coi moschettoni e il mantello: tutta la via riconosce il nodo."],
        ferito: ["Scappando da Malumore, {A} scende in cordata troppo in fretta: mani lessate e costume sfilacciato."],
        male: ["L'aria di montagna conquista {A}: niente più città, il mantello diventa sacco a pelo."]
      } },
    "Autista di Ambulanze": { tag: "r",
      giornalista: {
        ok: ["La giornalista apre bocca: {A} accende la sirena, non si sente più niente e l'ambulanza riparte.",
          "{A} offre un passaggio alla giornalista e prende le curve così svelto che lei vuole solo scendere."],
        perde: ["La giornalista sbircia sulla barella e trova il costume di {A}: in ospedale lo sanno tutti."],
        ferito: ["Per seminare la giornalista {A} salta sulla barella, che parte in discesa: capelli dritti per giorni."],
        male: ["Un bimbo nasce in ambulanza e lo chiamano come {A}: dopo un'emozione così, il mantello va in pensione."]
      },
      sospetto: {
        ok: ["Malumore si finge malato per spiare: {A} lo porta in giro a sirene spiegate finché supplica di scendere.",
          "All'allarme {A} grida «codice rosso!», accende il lampeggiante e la strada si apre da sola."],
        perde: ["{A} parcheggia l'ambulanza sul marciapiede per cambiarsi: la centrale vede tutto e vuole le chiavi."],
        ferito: ["Malumore suona il clacson e {A} scatta contro il lampeggiante: bernoccolo blu a intermittenza."],
        male: ["{A} scopre che con la sirena si salta la fila senza maschera: si rimane al volante, niente tetti."]
      } },
    "Astronauta": { tag: "",
      giornalista: {
        ok: ["La giornalista bussa sul casco: {A} risponde col ritardo di Marte, otto minuti a sillaba. Lei molla.",
          "{A} le offre il pranzo di bordo: lasagna in tubetto. La giornalista assaggia e scappa a sciacquarsi."],
        perde: ["{A} si toglie il casco per starnutire davanti alla giornalista: faccia in prima pagina, missione finita."],
        ferito: ["Per sfuggire alle domande {A} si chiude nel casco appannato e centra la vetrina: naso a patata."],
        male: ["La giornalista chiede com'è la Luna: {A} parla tre ore, apre un planetario e il mantello fa da cielo."]
      },
      sospetto: {
        ok: ["Malumore, travestito da marziano, chiede informazioni: {A} lo mette in quarantena dentro la cabina doccia.",
          "All'allarme {A} annuncia «guasto alla stazione spaziale!» e vola via: per chi va in orbita è normale."],
        perde: ["{A} molla il conto alla rovescia per l'allarme: il razzo parte vuoto e l'agenzia ritira la tuta."],
        ferito: ["Fuggendo in tuta da Malumore, {A} si incastra nella porta girevole: un giro dopo l'altro, nausea."],
        male: ["{A} prova l'assenza di peso e decide che è il modo giusto di stare sul divano: mai più eroismi."]
      } },
    "Scienziata": { tag: "",
      giornalista: {
        ok: ["La giornalista chiede dell'eroe: {A} risponde con venti formule, e lei annuisce fino a scappare.",
          "{A} stappa una provetta, esce un fumo viola che sa di uovo sodo, e la giornalista evacua il palazzo."],
        perde: ["{A} lascia sul bancone la provetta con scritto «sudore mio, dopo il volo»: la giornalista sa leggere."],
        ferito: ["Per spaventare la giornalista {A} mescola due liquidi a caso: sopracciglia bruciacchiate."],
        male: ["La giornalista guarda la muffa di {A} e grida al miracolo: ora c'è un premio da ritirare, e una cattedra."]
      },
      sospetto: {
        ok: ["Malumore si finge cavia volontaria: {A} gli dà lo sciroppo della verità e lui scappa tappandosi la bocca.",
          "All'allarme {A} grida «l'esperimento sta lievitando!» ed esce correndo in camice. Nessuno entra."],
        perde: ["{A} fugge all'allarme lasciando il fornello acceso: schiuma fino al soffitto e laboratorio chiuso."],
        ferito: ["Per convincere Malumore di essere al lavoro {A} beve il suo intruglio: lingua fosforescente."],
        male: ["{A} scopre per caso il dentifricio al gusto di lasagna: fila ai cancelli, altro che mantello."]
      } },
    "Stilista": { tag: "",
      giornalista: {
        ok: ["La giornalista nota il mantello: {A} dice «è la nuova collezione» e glielo fa indossare. Lei si adora.",
          "{A} squadra la giornalista: «Quel beige, di lunedì?». Lei corre a cambiarsi e non torna."],
        perde: ["Una modella sfila per sbaglio con la maschera di {A}: la giornalista riconosce la taglia e scrive tutto."],
        ferito: ["Per cambiare discorso {A} cuce mentre parla e si attacca la manica al pantalone: cammina di lato."],
        male: ["La giornalista lancia il costume di {A} come moda dell'anno: ordini a montagne, e chi va più sui tetti?"]
      },
      sospetto: {
        ok: ["Malumore si finge modella: {A} gli appunta addosso un abito con cento spilli. Malumore non osa muoversi.",
          "All'allarme {A} grida «hanno copiato la mia collezione!» e corre via: in atelier nessuno si stupisce."],
        perde: ["{A} lascia la sfilata a metà per l'allarme: le modelle escono coi vestiti imbastiti e crolla il marchio."],
        ferito: ["{A} non toglie gli occhialoni neri per non farsi leggere in faccia da Malumore: in cantina non vede i gradini."],
        male: ["{A} disegna una tuta così comoda che la mette e non riesce più a toglierla: la moda batte il mantello."]
      } },
    "Elicotterista": { tag: "r",
      giornalista: {
        ok: ["La giornalista fa la domanda, {A} accende le pale: lei perde taccuino, parrucca e voglia.",
          "{A} parcheggia l'elicottero in piazza: la giornalista intervista il vigile furioso e lascia perdere."],
        perde: ["{A} decolla in calzamaglia senza chiudere il portellone: la giornalista ha un primo piano."],
        ferito: ["{A} si infila le cuffie per non sentirla e le stringe troppo: orecchie schiacciate a frittella."],
        male: ["La giornalista chiede un giro panoramico e poi tutta la città: {A} apre un taxi volante a tempo pieno."]
      },
      sospetto: {
        ok: ["Malumore si finge passeggero VIP: {A} fa tre giri della morte e lui scende baciando l'asfalto.",
          "All'allarme {A} si alza in volo: un elicottero che passa è normale, nessuno guarda chi guida."],
        perde: ["{A} atterra sul mercato per cambiarsi: bancarelle in aria e patente di volo ritirata."],
        ferito: ["{A} saluta Malumore dal finestrino aperto per non insospettirlo: braccio indolenzito e capelli a cespuglio."],
        male: ["In volo {A} vede una valle piena di mucche e silenzio: atterra lì, spegne tutto e non torna."]
      } },
    "Direttore d'Orchestra": { tag: "",
      giornalista: {
        ok: ["La giornalista apre bocca, {A} alza la bacchetta e partono i tromboni. Si ripete finché lei rinuncia.",
          "{A} la fa sedere in mezzo ai timpani e dà l'attacco: la giornalista esce fischiando, senza appunti."],
        perde: ["Sul podio {A} si inchina e dal frac esce la calzamaglia: la giornalista è in prima fila."],
        ferito: ["{A} scaccia le domande agitando la bacchetta con troppa foga: polso molle come uno spaghetto."],
        male: ["La giornalista scrive che il concerto è stato divino: {A} ci prende gusto e il frac batte il mantello."]
      },
      sospetto: {
        ok: ["Malumore si finge secondo violino: {A} gli chiede un assolo davanti a tutti e lui fugge piangendo.",
          "All'allarme {A} volta le spalle al pubblico e se ne va: gli orchestrali suonano forte e coprono tutto."],
        perde: ["{A} corre via a metà sinfonia: l'orchestra va avanti da sola, meglio di prima, e il posto salta."],
        ferito: ["Per tenere impegnato Malumore {A} dirige il bis per sei ore: braccia bloccate in alto."],
        male: ["Malumore si commuove al valzer e chiede lezioni: {A} insegna solfeggio tutti i giorni, niente più tetti."]
      } },
    "Chef Stellato": { tag: "",
      giornalista: {
        ok: ["La giornalista interroga {A}: la brigata urla «sì chef!» sopra ogni domanda, finché lei esce.",
          "{A} le serve una «nuvola di ceci su ricordo di basilico»: la giornalista la cerca nel piatto per un'ora."],
        perde: ["{A} impiatta in calzamaglia senza accorgersene: la giornalista pubblica foto e ricetta."],
        ferito: ["{A} fa un flambé gigantesco per farla scappare: sopracciglia sparite e ciuffo a candela."],
        male: ["La giornalista assegna a {A} la terza stella: con tre stelle da tenere, niente più mantello."]
      },
      sospetto: {
        ok: ["Malumore si finge commensale: {A} gli porta un solo pisello su un piatto enorme. Se ne va a cercare un panino.",
          "All'allarme {A} urla «il soufflé!» e sparisce in cucina, dalla finestra. La sala resta zitta."],
        perde: ["{A} scappa a metà servizio: i clienti aspettano quattro ore e la guida cancella il ristorante."],
        ferito: ["Sotto gli occhi di Malumore {A} assaggia il peperoncino senza fare una piega: bocca in fiamme."],
        male: ["Malumore piange sulla carbonara di {A} e ne vuole ogni sera: meglio nutrirlo che combatterlo."]
      } },
    "Capitana di Nave": { tag: "",
      giornalista: {
        ok: ["{A} porta la giornalista a fare il giro del porto in gommone: lei diventa verde e rinuncia allo scoop.",
          "La giornalista chiede dove va {A} la notte: sirena di bordo a tutto volume, domanda affondata."],
        perde: ["La giornalista fruga nella stiva e trova il mantello di {A} steso tra le sardine. ¦ Affari in mare, eh."],
        ferito: ["{A} fa un nodo da marinaio per bloccare la porta alla giornalista e ci lascia dentro due dita."],
        male: ["La giornalista propone la diretta dal faro: {A} si innamora del faro e ci va a vivere, senza mantello."]
      },
      sospetto: {
        ok: ["Malumore si finge mozzo: {A} gli fa lavare il ponte con lo spazzolino fino a sera.",
          "All'allarme {A} si aggiusta il cappello: «affari in alto mare», e sparisce. Con quel cappello, ci credono."],
        perde: ["{A} lascia il timone per l'allarme: il traghetto parcheggia in piazza e la licenza va a fondo."],
        ferito: ["{A} scende a terra di corsa per scappare: senza onde sotto i piedi barcolla e bacia un bidone."],
        male: ["In crociera c'è il karaoke e {A} scopre di avere una voce: rotta verso i Caraibi, mantello a riva."]
      } },
    "Collezionista d'Arte": { tag: "",
      giornalista: {
        ok: ["La giornalista trova il costume incorniciato: {A} dice «arte povera» e lei finge di averla capita.",
          "{A} chiede alla giornalista cosa vede nel quadro: lei si incarta per un'ora e se ne va sudata."],
        perde: ["La giornalista legge il cartellino scritto da {A} sotto la cornice: «Il mio mantello da lavoro». Fine."],
        ferito: ["{A} mostra la scultura più fragile per distrarla e la prende al volo di petto: fiato corto e livido."],
        male: ["La giornalista procura a {A} un museo da dirigere: mille quadri storti da raddrizzare e mai più tetti."]
      },
      sospetto: {
        ok: ["Malumore si finge mercante: {A} gli vende per tre tirapiedi un orinatoio firmato. Se lo porta via felice.",
          "All'allarme {A} annuncia «asta segreta a Ginevra!» ed esce di corsa: tra collezionisti è normale."],
        perde: ["Per correre all'allarme {A} rovescia una statua: a cascata crolla la galleria, e l'assicurazione caccia."],
        ferito: ["{A} si finge statua in galleria per sfuggire a Malumore: gambe addormentate fino a sera."],
        male: ["{A} mette all'asta il mantello per scherzo: offrono così tanto da comprarci un'isola."]
      } },
    "Critico Gastronomico": { tag: "",
      giornalista: {
        ok: ["La giornalista cerca l'eroe: {A} mette i baffi finti da lavoro e le chiede pure il menù.",
          "{A} assaggia la domanda: «Insipida, cottura sbagliata, voto quattro». La giornalista va a piangere."],
        perde: ["La giornalista legge il taccuino di {A}: «trippa discreta, poi salvata la città». Segreto servito."],
        ferito: ["Per tenere la bocca piena davanti alle domande {A} ingoia sei cannoli: pancia a mongolfiera."],
        male: ["La giornalista invita {A} a un giro di trattorie lungo un anno: col bis di lasagne non si vola più."]
      },
      sospetto: {
        ok: ["Malumore si finge cuoco: {A} stronca il suo risotto e lui si chiude in cucina a rifarlo da capo.",
          "All'allarme {A} si alza: «Il polpo non perdona», e corre in bagno. Nessuno osa bussare."],
        perde: ["{A} corre via lasciando il piatto a metà: per un critico è la fine, il giornale ritira la rubrica."],
        ferito: ["Malumore porta il suo sformato e {A}, per non farsi scoprire, lo finisce: singhiozzo al cavolo."],
        male: ["{A} assaggia la parmigiana di una trattoria e chiede di restare a impanare: il mantello diventa grembiule."]
      } },
    "Programmatrice da Casa": { tag: "",
      giornalista: {
        ok: ["La giornalista chiama in video: {A} fa la faccia ferma per dieci minuti e lei dà la colpa alla rete.",
          "{A} le apre il codice sullo schermo e spiega un punto e virgola: la giornalista chiude tutto."],
        perde: ["In riunione {A} si alza e sotto la felpa ha la calzamaglia: la giornalista era collegata."],
        ferito: ["{A} si mette a digitare a raffica per sembrare al lavoro: dita indurite come grissini."],
        male: ["La giornalista parla dell'app di {A} al telegiornale: diecimila errori da correggere, addio tetti."]
      },
      sospetto: {
        ok: ["Malumore si finge tecnico del modem: {A} gli chiede di riavviare e lui resta col dito sul tasto.",
          "All'allarme {A} dice «ho una riunione», mette il gatto davanti alla telecamera e va."],
        perde: ["{A} scappa lasciando lo schermo condiviso, con la cartella «costumi»: l'ufficio intero vede."],
        ferito: ["{A} resta a spiare Malumore dallo spioncino in ciabatte, tutta la notte: piedi congelati."],
        male: ["{A} scrive un programma che ordina la pizza da solo: il divano vince, il mantello fa da plaid."]
      } },
    "Paracadutista": { tag: "",
      giornalista: {
        ok: ["La giornalista vede {A} scendere dal cielo in calzamaglia: «Lancio di prova», e le porge il paracadute.",
          "La giornalista insiste: {A} la invita all'intervista a tremila metri. Lei ci ripensa sulla scaletta."],
        perde: ["Il paracadute di {A} si apre con sopra il simbolo dell'eroe: la giornalista ha tre minuti per fotografarlo."],
        ferito: ["{A} si lancia per seminare la giornalista e atterra in un roseto: spine nel sedere, si mangia in piedi."],
        male: ["{A} atterra nel giardino di una sagra, si siede a tavola e scopre che a terra si sta benissimo."]
      },
      sospetto: {
        ok: ["Malumore, finto istruttore, controlla lo zaino di {A}: dentro solo panini. Mangia e se ne va contento.",
          "All'allarme {A} guarda l'orologio: «ho un lancio», e salta dalla finestra. Nessuno alza un sopracciglio."],
        perde: ["Per l'allarme {A} atterra sul tetto del comune in calzamaglia: brevetto ritirato davanti a tutti."],
        ferito: ["Il paracadute di {A} si impiglia in un platano proprio sopra Malumore: un'ora a testa in giù, orecchie viola."],
        male: ["{A} scende piano piano sopra un campeggio, monta la tenda col paracadute e del mantello non si ricorda."]
      } },
    "Contessa": { tag: "",
      giornalista: {
        ok: ["La giornalista suona: {A} fa dire al citofono «il martedì non si riceve». In quella villa è sempre martedì.",
          "{A} versa tè col cerimoniale degli antenati: dopo la quinta riverenza la giornalista ha il crampo e va."],
        perde: ["La giornalista gratta il ritratto di un antenato: sotto la vernice c'è {A} con la maschera."],
        ferito: ["{A} si sventola dietro il ventaglio per nascondersi e si dà un colpo di stecca sul naso: rosso."],
        male: ["La giornalista propone la villa per le visite guidate: {A} fa da cicerone e il mantello va ai tarli."]
      },
      sospetto: {
        ok: ["Malumore si finge barone: {A} gli impone il baciamano a tutta la servitù e lui scappa dal parco.",
          "All'allarme {A} annuncia «l'emicrania» e si ritira nelle sue stanze, che hanno un'uscita sul retro."],
        perde: ["{A} si cala dal balcone in pieno ballo di gala: la nobiltà vede tutto e il titolo va in fumo."],
        ferito: ["Per mantenere il contegno davanti a Malumore {A} beve dodici tazze di tè: pancia che sciaborda."],
        male: ["{A} scopre il piacere di non ricevere nessuno: chiude il cancello, mantello nel baule degli avi."]
      } },
    "Meteorologa": { tag: "",
      giornalista: {
        ok: ["La giornalista chiede dell'eroe: {A} indica il cielo, «nube in arrivo!», e lei corre a ritirare i panni.",
          "{A} spiega isobare sulla cartina per un'ora: la giornalista sbadiglia e se ne va con l'ombrello."],
        perde: ["In diretta il vento solleva la giacca di {A}: sotto c'è il costume, e la giornalista zooma."],
        ferito: ["{A} scappa col naso in su a guardare le nuvole e finisce in una pozzanghera: raffreddore a catinelle."],
        male: ["La giornalista propone a {A} le previsioni in prima serata: col sole da annunciare, niente più tetti."]
      },
      sospetto: {
        ok: ["Malumore si finge agricoltore e chiede il tempo: {A} promette neve e lui va a cercare la sciarpa.",
          "All'allarme {A} grida «perturbazione improvvisa!» ed esce con l'ombrello. Lo studio approva."],
        perde: ["{A} sparisce per l'allarme durante la diretta: la cartina resta sola e il contratto finisce in pioggia."],
        ferito: ["Per convincere Malumore che arriva il caldo {A} resta sul balcone in costume da bagno: brividi per giorni."],
        male: ["{A} azzecca per la prima volta una previsione, si commuove e giura di fare solo quello: niente mantello."]
      } },
    "Sommozzatrice": { tag: "",
      giornalista: {
        ok: ["La giornalista aspetta sul molo: {A} si tuffa e riemerge dall'altra parte del porto. Lei aspetta ancora.",
          "{A} le stringe la mano e dalla manica sguscia una sardina: la giornalista strilla e scorda il resto."],
        perde: ["{A} si toglie la muta in pubblico e sotto c'è il costume da eroe: la giornalista era in barca."],
        ferito: ["{A} scappa dalla giornalista con le pinne ai piedi, sull'asfalto: faccia contro la ringhiera."],
        male: ["La giornalista filma un polpo che abbraccia {A}: è amore, e in fondo al mare il mantello non serve."]
      },
      sospetto: {
        ok: ["Malumore si finge subacqueo: {A} gli gira il boccaglio al contrario e lui torna a riva a sputacchiare.",
          "All'allarme {A} dice «c'è un tesoro!» e sparisce sott'acqua: chi si tuffa col cappotto?"],
        perde: ["Per l'allarme {A} entra in municipio con pinne e maschera e allaga l'archivio: brevetto ritirato."],
        ferito: ["{A} trattiene il fiato nella vasca mentre Malumore cerca: orecchie tappate per una settimana."],
        male: ["Sul fondo {A} trova una nave con una poltrona intatta: ci passa le giornate, a mantello asciutto."]
      } },
    "Vulcanologa": { tag: "",
      giornalista: {
        ok: ["Microfono in faccia, {A} appoggia l'orecchio a un tombino: «Sta per eruttare!». La strada si svuota.",
          "{A} porge alla giornalista un sasso «appena sfornato»: lei se lo passa da una mano all'altra fino a casa. ¦ Era a temperatura ambiente."],
        perde: ["Dallo zaino dei campioni di {A} rotola la maschera, in mezzo alle pietre: la diretta la inquadra bene."],
        ferito: ["Per fare scena {A} soffia sul fornelletto da campo: sopracciglia arrostite, ne resta mezza."],
        male: ["Un vulcano vero borbotta e {A} se ne innamora: seggiolina sul cratere, col mantello come tovaglia."]
      },
      sospetto: {
        ok: ["Finto turista in infradito, Malumore chiede di vedere la lava: {A} gli mostra il sugo che bolle, e sviene.",
          "Suona la sirena: {A} strilla «è attivo, si scappa!» e parte di corsa. Malumore scappa pure, dall'altra parte."],
        perde: ["{A} corre all'allarme e la tuta argento si scioglie a metà strada: sotto c'è il costume, davanti a tutti."],
        ferito: ["Sotto lo sguardo di Malumore {A} raccoglie un sasso bollente senza guanti: dita a würstel."],
        male: ["{A} scopre che un sasso caldo sulla pancia è il paradiso: divano, pennichelle, e il mantello non serve."]
      } },
    "Tennista": { tag: "",
      giornalista: {
        ok: ["A ogni domanda {A} lancia un urlo da finale: il microfono fischia e la cronista molla.",
          "«Ha un'altra identità?» {A} serve una pallina, che torna con scritto «NO». La cronista la archivia."],
        perde: ["Dalla sacca delle racchette di {A} spunta la maschera al posto delle palline: scoop al set point."],
        ferito: ["{A} rovescia il borsone per cercare l'uscita e la racchetta rimbalza in fronte: segno a quadretti."],
        male: ["{A} parte per un torneo ai Tropici, perde subito e resta in spiaggia: il mantello fa da telo."]
      },
      sospetto: {
        ok: ["Malumore, in gonnellina e col polsino sul naso, sfida {A}: una schiacciata e finisce avvolto nella rete.",
          "Suona l'allarme: {A} lancia la pallina lontanissimo e corre a riprenderla. Nessuno aspetta il ritorno."],
        perde: ["{A} parte in mantello dallo stadio: il maxischermo inquadra il polsino col nome, ed è fatta."],
        ferito: ["{A} scambia palline con Malumore per due ore per non destare sospetti: polso di gelatina."],
        male: ["{A} perde al parco contro una bimba di sei anni: da adesso esiste solo la rivincita, ogni pomeriggio."]
      } },
    "Fantino": { tag: "",
      giornalista: {
        ok: ["Alla prima domanda il cavallo di {A} starnutisce sul taccuino e parte al galoppo: intervista allagata.",
          "{A} mette casco e occhiali al cavallo: la giornalista lo intervista per dieci minuti. ¦ Risposte ottime."],
        perde: ["In sella la giubba di {A} si apre e sotto c'è la calzamaglia: la foto va in prima pagina."],
        ferito: ["{A} salta una siepe per seminare la cronista e atterra sulla sella di traverso: cammina a gambe larghe."],
        male: ["Il cavallo si mangia il mantello, ci dorme sopra e non lo molla: {A} resta a fargli compagnia."]
      },
      sospetto: {
        ok: ["Con baffi finti e speroni al contrario, Malumore monta il pony di {A}: viaggio diretto nel letame.",
          "{A} fischia, il cavallo nitrisce come una sirena di stalla, e i due spariscono nella nebbia."],
        perde: ["{A} galoppa via dall'ippodromo in mantello sopra la giubba: diecimila spettatori leggono il numero."],
        ferito: ["Per nascondersi da Malumore {A} si infila nella greppia: il pony fa merenda, e addio ciuffo."],
        male: ["{A} vince il Gran Premio per sbaglio: coppa così grande che ci vuole tutto il mantello per lucidarla."]
      } },
    "Regista di Film": { tag: "r",
      giornalista: {
        ok: ["«Stop! Rifacciamola!» urla {A} dopo ogni domanda: alla dodicesima la cronista ha perso la voce.",
          "{A} assegna alla giornalista il ruolo di albero nel prossimo film: lei resta ferma con due rami in mano."],
        perde: ["La cronista trova uno spezzone dimenticato: {A} in mantello che si dà il ciak. Perfettamente a fuoco."],
        ferito: ["{A} scappa dalla cronista a passi indietro, occhio nel mirino: piomba nel secchio di vernice."],
        male: ["Il film di {A} vince alla sagra un prosciutto intero: si festeggia per mesi, mantello usato da tovagliolo."]
      },
      sospetto: {
        ok: ["Con un baffo posticcio Malumore fa il provino per il cattivo: {A} lo boccia e lui va via in lacrime.",
          "Allarme! {A} grida «scena d'azione!», sale sul carrello della cinepresa e scivola via dal set."],
        perde: ["{A} esce in mantello dal camerino mentre gira la macchina: il making of lo vedono pure le nonne."],
        ferito: ["{A} urla nel megafono per due ore davanti a Malumore: voce raschiata come una grattugia."],
        male: ["{A} scopre che la scena più bella è quella dove non succede niente: divano, popcorn, mantello in costumeria."]
      } },
    "DJ col Casco": { tag: "r",
      giornalista: {
        ok: ["«Chi sei sotto il casco?» {A} alza i bassi: la domanda rimbalza e torna in faccia alla giornalista.",
          "La cronista chiede il nome: {A} le affida le cuffie e una richiesta di liscio. Lei balla fino al mattino."],
        perde: ["In piena serata {A} toglie il casco per il caldo e sotto c'è già la maschera da eroe: maxischermo, fine."],
        ferito: ["Col casco acceso per scappare, {A} non vede il palco finire: tonfo sulle casse, orecchie che fischiano."],
        male: ["Il lento di {A} fa piangere d'amore tutta la pista: richieste fino a Pasqua, e il mantello va alle pulizie."]
      },
      sospetto: {
        ok: ["Dal centro della pista Malumore chiede di abbassare: {A} mette il ballo del qua qua e lui balla suo malgrado.",
          "Allarme! {A} lascia il casco su un manichino col disco in loop: la console lavora e nessuno si accorge."],
        perde: ["{A} fugge all'allarme inciampando nel cavo: musica spenta, casco a terra, faccia davanti a tutta la festa."],
        ferito: ["Per non far parlare Malumore {A} spara il volume al massimo con l'orecchio sulla cassa: sente solo «eh?»."],
        male: ["Col casco in testa nessuno disturba: {A} dorme sul divano tre giorni, col mantello come cuscino."]
      } },
    "Pilota di Moto": { tag: "r",
      giornalista: {
        ok: ["La cronista si aggrappa al serbatoio per intervistare: {A} fa una piega e lei bacia il cordolo.",
          "Ai box {A} indossa il casco con la visiera a specchio: la giornalista parla alla propria faccia."],
        perde: ["La tuta di {A} si strappa sul podio e mostra lo stemma da eroe: nemmeno la coppa basta a coprirlo."],
        ferito: ["{A} scappa dalla cronista senza togliere il cavalletto: capitombolo in pieno paddock, gomiti a fette."],
        male: ["La zia di un meccanico porta le lasagne ai box: {A} fa il tris, poi la siesta. Gli eroi partono senza."]
      },
      sospetto: {
        ok: ["Malumore arriva ai box coi baffi finti: {A} fa rombare la moto, e i baffi volano fino in tribuna.",
          "Allarme! {A} fa rombare il motore e sparisce in una nuvola: chi può dire dove vada un pilota?"],
        perde: ["{A} accorre in mantello sulla moto da gara col numero: la telecronaca fa nome, cognome e classifica."],
        ferito: ["Sotto il sole {A} resta in tuta di pelle per convincere Malumore: cottura da arrosto."],
        male: ["Un bimbo regala a {A} la sua pista di macchinine: ore a fare curve sul tappeto, mantello sotto le ginocchia."]
      } },
    "Esploratrice Polare": { tag: "",
      giornalista: {
        ok: ["La giornalista suona il campanello: {A} apre con la barba di ghiaccio e la congela sull'uscio.",
          "{A} sventola un biglietto per il Polo, «parto per sei mesi»: la cronista rimanda tutto a primavera."],
        perde: ["Ad agosto {A} sviene dal caldo nel giaccone: la soccorrono in tanti, e sotto spunta il costume."],
        ferito: ["Per convincere la cronista {A} morde un ghiacciolo gigante: denti che battono per tutta la sera."],
        male: ["Un pinguino scambia {A} per la mamma e non molla il mantello: si va a covare insieme al fresco."]
      },
      sospetto: {
        ok: ["Malumore, pinguino con lo smoking di un matrimonio, riceve da {A} un merluzzo crudo e scappa.",
          "Scatta l'allarme: {A} scava un igloo nel surgelato del supermercato, ci entra e riesce dall'altro banco."],
        perde: ["{A} si spoglia dei sette strati per correre all'allarme: la cassiera riconosce il costume di sotto."],
        ferito: ["{A} si mimetizza nella cella frigo per sfuggire a Malumore: naso rosso come un semaforo."],
        male: ["{A} parte davvero per il Polo, ad agosto, per non sudare più: il mantello resta sull'attaccapanni."]
      } },
    "Restauratrice": { tag: "",
      giornalista: {
        ok: ["«Non respiri!» intima {A} sull'impalcatura: la cronista diventa viola e scende a prendere aria.",
          "{A} restaura al volo il ritratto della cronista: ora ha i baffi, e lei corre a denunciare l'opera."],
        perde: ["La cronista nota nell'affresco di {A} un angelo col costume da eroe e la stessa faccia: è fatta."],
        ferito: ["{A} si sporge dall'impalcatura per evitare il microfono e finisce nella vasca della calce: capelli di gesso."],
        male: ["Sotto l'intonaco {A} trova un affresco di mille metri. Al ritmo di un angelo al mese, addio imprese."]
      },
      sospetto: {
        ok: ["Vestito da cherubino, con due alucce di cartone, Malumore vuole posare: {A} lo incolla al soffitto.",
          "Allarme! {A} dichiara «la tempera si asciuga!» e sparisce per le scalette. Nessuno osa toccare niente."],
        perde: ["{A} scende dall'impalcatura in mantello davanti alla scolaresca: venti disegni dell'eroe, col nome."],
        ferito: ["Per ignorare Malumore {A} dipinge col collo all'indietro tutta la mattina: cervicale a fisarmonica."],
        male: ["{A} sbaglia un ritocco e il santo diventa un gatto: fila di curiosi, e del mantello si fa un sipario."]
      } },
    "Paleontologa": { tag: "",
      giornalista: {
        ok: ["{A} consegna alla cronista uno spazzolino e un sasso: alle otto di sera lei sta ancora spolverando.",
          "{A} annuncia un T-Rex in cortile: la giornalista corre a fotografare un osso di pollo, felicissima."],
        perde: ["Nello scavo di {A} la troupe tira fuori un fossile con la maschera: è quella di ieri sera."],
        ferito: ["{A} si nasconde dalla cronista nella buca più profonda: calcinacci nelle orecchie e ginocchia di gesso."],
        male: ["Sotto il garage {A} trova una zampa lunga sei metri: c'è da scavare fino alla pensione, e basta mantelli."]
      },
      sospetto: {
        ok: ["Un archeologo coi baffi di stoppa chiede a {A} un reperto e se ne va fiero con una scopa: era Malumore.",
          "Suona l'allarme: «è crollato il dinosauro!» urla {A} e sparisce dietro le costole. Nessuno vuole aiutare."],
        perde: ["{A} corre via trascinando il dinosauro col mantello: trecento ossa a terra, e il museo licenzia."],
        ferito: ["Per fare la parte davanti a Malumore {A} lecca un fossile «per capirne l'età»: lingua impastata di argilla."],
        male: ["{A} monta la testa del dinosauro al posto della coda, ride per un mese e scorda il mantello sul femore."]
      } },
    "Giudice di Tribunale": { tag: "",
      giornalista: {
        ok: ["La cronista domanda: «Obiezione respinta!» tuona {A} col martelletto, e le vieta pure di respirare forte.",
          "{A} condanna la giornalista a leggere per intero il codice stradale: la pena comincia subito."],
        perde: ["La toga di {A} si impiglia nel banco e il costume da eroe brilla davanti all'aula e al cancelliere."],
        ferito: ["{A} picchietta col martelletto per zittirla e centra il proprio dito: nero per l'onore."],
        male: ["In aula c'è un gallo accusato di cantare tardi: {A} si appassiona al processo e scorda la città."]
      },
      sospetto: {
        ok: ["Malumore, con parrucca da avvocato, chiede l'assoluzione: {A} gli ordina un'ora di silenzio. E lui obbedisce.",
          "Scatta l'allarme: {A} batte il martelletto, «udienza sospesa!», e scivola dalla porta dietro il seggio."],
        perde: ["{A} corre via dall'aula con la toga aperta sul costume: il verbale annota nome, ora e colore."],
        ferito: ["{A} batte il martelletto con tanta foga davanti a Malumore che il braccio non risponde più."],
        male: ["{A} assolve un panino rubato con tanto pathos che l'aula applaude: la toga basta, mantello in armadio."]
      } },
    "Fotografa di Animali Selvatici": { tag: "",
      giornalista: {
        ok: ["«Sssh!» sussurra {A} da un cespuglio: la giornalista si appiattisce accanto e sta zitta per tre ore.",
          "La cronista si avvicina: {A} le riempie le tasche di becchime e arrivano dieci piccioni affamati."],
        perde: ["La giornalista sviluppa il rullino di {A}: tra i tassi c'è un autoscatto col costume mezzo infilato."],
        ferito: ["{A} si nasconde dalla cronista tra le ortiche: prurito dalle caviglie al collo."],
        male: ["Una cicogna fa il nido sul mantello di {A}: finché non nascono i piccoli, niente imprese."]
      },
      sospetto: {
        ok: ["Malumore spunta con un ramo sulla testa: {A} gli scatta un flash in faccia e lui sbatte contro un palo.",
          "Arriva l'allarme: {A} si mette la tuta mimetica, si fonde con la siepe e se ne va camminando piano."],
        perde: ["{A} corre all'allarme con la sirena ma si scorda la tuta mimetica: la città vede mantello e teleobiettivo."],
        ferito: ["Immobile sotto lo sguardo di Malumore per due ore: a {A} si addormentano tutte e due le gambe."],
        male: ["Un tasso adotta il mantello di {A} come coperta e ringhia a chi lo tocca: fine delle imprese."]
      } },
    "Fumettista": { tag: "",
      giornalista: {
        ok: ["La cronista trova il costume sulla sedia: {A} disegna la scena in una nuvoletta, «è il numero 4». Ci crede.",
          "La giornalista entra nello studio: {A} la ritrae con un naso enorme, e lei scappa prima della stampa."],
        perde: ["{A} consegna per sbaglio all'editore il diario disegnato con nome e cognome: la città lo legge in edicola."],
        ferito: ["{A} si nasconde dalla cronista sotto il tavolo da disegno: boccetta di china in testa, tutta blu."],
        male: ["La cronista vuole il finale: {A} non lo trova, ci pensa sul divano da mesi, e il mantello prende polvere."]
      },
      sospetto: {
        ok: ["Con orecchie finte da lettore, Malumore cerca indizi: {A} gli mostra una tavola in cui perde. Scappa.",
          "Allarme! {A} annuncia «scadenza stanotte!», chiude la porta e sguscia dalla finestra con la china."],
        perde: ["{A} vola via coi fogli in tasca: piovono tavole con la sua vita segreta, didascalie comprese."],
        ferito: ["{A} disegna a raffica per non alzare gli occhi su Malumore: mano incriccata a forma di matita."],
        male: ["{A} si accorge che l'eroe di carta non suda e non rischia: passa a lui ogni impresa, mantello disegnato."]
      } },
    "Schermitrice": { tag: "",
      giornalista: {
        ok: ["La cronista fa la domanda, {A} le pianta il tappo del fioretto sul microfono: «Touché», e intervista finita.",
          "{A} si muove di lato avanti e indietro senza fermarsi: la giornalista la segue e si annoda col filo."],
        perde: ["{A} sfila la maschera per asciugarsi il sudore: sotto ce n'è un'altra, da supereroe."],
        ferito: ["Per seminare la cronista {A} fa un affondo nella porta girevole: naso gonfio come un peperone."],
        male: ["{A} strappa la penna alla cronista gridando «en garde»: ora si sfidano ogni sera, e il mantello riposa."]
      },
      sospetto: {
        ok: ["Malumore si presenta con uno scolapasta per maschera: {A} gli tocca il naso col tappo, e lui si arrende.",
          "Scatta l'allarme: {A} annuncia «duello d'onore!», saluta con la lama e marcia via. Nessuno osa fermare."],
        perde: ["{A} corre all'allarme e il costume da eroe spunta dalla divisa bianca: in palestra parte un flash, poi cento."],
        ferito: ["{A} tiene la posizione di guardia davanti a Malumore per un'ora: cosce di marmo."],
        male: ["{A} prova il fioretto per arrostire i marshmallow: perfetto. Si va in campeggio, e a oltranza."]
      } },
    "Astronoma": { tag: "",
      giornalista: {
        ok: ["«Ieri c'era qualcosa in cielo!» dice la cronista. «Una cometa» risponde {A}, sbadigliando. Lei segna.",
          "{A} punta il telescopio sulla giornalista: «Che strano, un buco nero sul cappotto». Lei corre a lavarlo."],
        perde: ["La cronista guarda nel telescopio di {A}: c'è una foto dell'eroe, con dedica alla mamma."],
        ferito: ["{A} scappa dalla giornalista sulla scala della cupola al buio: ginocchia a pois."],
        male: ["{A} scopre un pianetino a forma di patata: con una patata tutta sua in cielo, chi vuole più volare?"]
      },
      sospetto: {
        ok: ["Con un elmo di stagnola Malumore si finge alieno: {A} gli chiede il passaporto galattico. Se ne va offeso.",
          "Allarme! {A} strilla «eclissi!», chiude la cupola e sparisce nel buio. Nessuno si fida più dell'orologio."],
        perde: ["{A} si lancia in mantello dal tetto dell'osservatorio proprio mentre gli studenti puntano il cielo."],
        ferito: ["{A} passa la notte con l'occhio incollato all'oculare per depistare Malumore: cerchio stampato in faccia."],
        male: ["Sulla sdraio, con la coperta, {A} guarda le stelle cadenti: il primo desiderio è di non volare più."]
      } },
    "Notaio": { tag: "",
      giornalista: {
        ok: ["La cronista pretende un sì o un no: {A} attacca a leggere il rogito, e a pagina quaranta lei russa.",
          "{A} chiede alla giornalista tre marche da bollo per ogni domanda: lei va in tabaccheria e non torna."],
        perde: ["Sotto il timbro di {A} la cronista trova un autografo da eroe, sul contratto di un garage."],
        ferito: ["Per chiudere il colloquio {A} timbra con foga il proprio pollice: viola, con lo stemma."],
        male: ["Alla cronista {A} legge un testamento che lascia undici gatti al notaio: il mantello ora fa da cuccia."]
      },
      sospetto: {
        ok: ["Con la parrucca da vedova, Malumore chiede un testamento: {A} legge gli articoli finché lui confessa e fugge.",
          "Allarme in città: {A} dichiara «verbale urgente», sigilla la porta con la ceralacca e sguscia dal retro."],
        perde: ["{A} corre via lasciando sul tavolo un atto firmato con lo scudetto da eroe: cliente in posa, scoop fatto."],
        ferito: ["{A} legge ad alta voce per cinque ore per trattenere Malumore: voce ridotta a un cigolio."],
        male: ["Una firma in bella calligrafia rapisce {A}: penna d'oca, calamaio, e il mantello diventa carta assorbente."]
      } },
    "Custode del Faro": { tag: "",
      giornalista: {
        ok: ["La cronista bussa nella nebbia: {A} fa suonare la sirena da nave e lei torna indietro a tastoni.",
          "La giornalista sale trecento gradini per la domanda: {A} ha già sceso l'altra scala. Lei si siede."],
        perde: ["Dalla lanterna del faro di {A} pende il mantello steso: lo vedono tutte le barche e la cronista."],
        ferito: ["{A} fugge dalla cronista giù per la scala a chiocciola e arriva in fondo a rotoloni: mal di mare."],
        male: ["{A} fa amicizia con un gabbiano, che cova tre uova nel mantello. Guai a chi lo tocca."]
      },
      sospetto: {
        ok: ["Vestito da naufrago, con un salvagente a papera, Malumore chiede aiuto: {A} lo abbaglia con il faro.",
          "Allarme! La radio di {A} ripete «qui solo nebbia» mentre il faro si svuota dalla parte degli scogli."],
        perde: ["{A} punta la luce in cielo per chiamare aiuto e c'è la propria sagoma, gigante, col mantello."],
        ferito: ["{A} tiene d'occhio Malumore col faro a giorno per ore: occhi a girandola."],
        male: ["{A} si mette a giocare a carte coi pescatori per la nebbia: la partita dura anni, mantello sul tavolo."]
      } },
    "Bidello": { tag: "",
      giornalista: {
        ok: ["{A} passa lo straccio davanti alla giornalista: «Bagnato!». Lei torna indietro, fine dell'intervista.",
          "La giornalista chiede di un eroe: {A} suona la campanella, la scuola esce e la travolge."],
        perde: ["La giornalista fruga tra le scope e trova il costume di {A}: la preside ritira le chiavi della scuola."],
        ferito: ["Per evitare la giornalista {A} si chiude nell'armadio dei gessi: capelli dritti e bianchi di polvere."],
        male: ["La giornalista scrive che la scuola brilla grazie a {A}: festa grande, e il mantello finisce tra gli stracci."]
      },
      sospetto: {
        ok: ["Malumore si finge supplente di matematica: {A} chiude l'aula con otto mandate e Malumore resta dentro.",
          "Suona l'allarme: {A} dice «si è intasato il bagno» e corre col secchio. Nessuno si offre di seguire."],
        perde: ["Scatta l'allarme e {A} parte in volo col mocio ancora in mano: tutta la scuola alla finestra."],
        ferito: ["Scappando da Malumore sul corridoio appena lavato, {A} fa lo scivolone del secolo: fondoschiena blu."],
        male: ["{A} scopre che la campanella delle quattro è il suono più bello del mondo: il mantello va in soffitta."]
      } },
    "Maestra d'Asilo": { tag: "",
      giornalista: {
        ok: ["{A} intona la canzoncina del silenzio: la giornalista si mette il dito sul naso e tace fino a sera.",
          "{A} dice «nanna!», stende un materassino e rimbocca la giornalista, che russa sulle domande."],
        perde: ["Un bimbo mostra alla giornalista il disegno di {A} col mantello: sotto c'è il nome in stampatello."],
        ferito: ["{A} corre via in calzini sui mattoncini delle costruzioni: per giorni si cammina sulle punte."],
        male: ["Trenta bimbi vogliono {A} nella recita: si resta, e il mantello diventa il cielo di carta."]
      },
      sospetto: {
        ok: ["Malumore si finge alunno coi baffi: {A} gli dà forbici a punta tonda e un'ora di ritagli.",
          "All'allarme {A} dice «vado a cercare la colla coi brillantini»: a una scusa così non si ribatte."],
        perde: ["{A} decolla durante il riposino: uno si sveglia, lo strilla ai genitori e il grembiule torna indietro."],
        ferito: ["{A} si disegna due baffi per ingannare Malumore: era il pennarello indelebile, baffi per un mese."],
        male: ["{A} scopre che un pomeriggio col pongo calma più di mille voli: il mantello fa da bavaglino gigante."]
      } },
    "Barista": { tag: "",
      giornalista: {
        ok: ["{A} fa fischiare la macchina del caffè a ogni domanda: la giornalista si arrende assordata.",
          "La giornalista chiede di un tipo in maschera: {A} disegna un cuore nella schiuma e lei si incanta."],
        perde: ["La giornalista vede la maschera di {A} dietro i cornetti: il bar lo sa e nessuno ordina più il solito."],
        ferito: ["Per sfuggire alle domande {A} si tuffa sotto il bancone e prende in testa il vassoio delle tazzine."],
        male: ["La giornalista loda il cappuccino di {A}: coda fino in strada, il mantello diventa grembiule."]
      },
      sospetto: {
        ok: ["Malumore chiede un caffè travestito da ragioniere: {A} gli serve un decaffeinato e lui si addormenta.",
          "Suona l'allarme: {A} dice «finito il latte!» e scappa al negozio. In un bar è un'emergenza vera."],
        perde: ["Scatta l'allarme e {A} si cambia tra i fusti di spumante con la porta aperta: lo vede tutto il bar."],
        ferito: ["Scappando da Malumore, {A} si rovescia addosso la cioccolata calda: costume color tazza."],
        male: ["{A} scopre che ascoltare i problemi del signore al bancone è già fare l'eroe: basta mantello."]
      } },
    "Idraulico": { tag: "",
      giornalista: {
        ok: ["La giornalista infila la testa sotto il lavandino per spiare: {A} apre il sifone. Intervista finita.",
          "«Torno domani» dice {A} e sparisce: la giornalista aspetta ancora, come tutti i clienti."],
        perde: ["La giornalista rovista tra le guarnizioni di {A} e pesca la maschera: segreto giù per lo scarico."],
        ferito: ["{A} scappa dalla giornalista strisciando sotto il lavello: testata nel tubo, orecchie che fischiano."],
        male: ["Il palazzo allagato paga bene e offre il caffè: {A} lascia il mantello e si tiene la ventosa."]
      },
      sospetto: {
        ok: ["Malumore finto cliente controlla il rubinetto: {A} apre al massimo e lui se ne va gocciolante.",
          "All'allarme {A} grida «si è rotto un tubo!» e corre con la ventosa: scusa a tenuta stagna."],
        perde: ["{A} vola via lasciando il tubo smontato: tre piani allagati e mai più un cliente."],
        ferito: ["{A} si chiude in bagno per sfuggire a Malumore e la maniglia resta in mano: cinque ore a digiuno."],
        male: ["{A} aggiusta la caldaia del palazzo al primo colpo: ora chiamano a tutte le ore e il mantello fa da straccio."]
      } },
    "Bibliotecaria": { tag: "",
      giornalista: {
        ok: ["La giornalista fa la domanda: {A} dice «sssh!» così forte che lei esce in punta di piedi, muta.",
          "{A} porge alla giornalista l'enciclopedia in trenta volumi: «Qui c'è tutto». Sparisce sotto i libri."],
        perde: ["Tra le schede del catalogo la giornalista trova il costume: {A} perde il posto e il timbro."],
        ferito: ["Per fuggire dalla giornalista {A} si arrampica sullo scaffale: crollano i gialli, un occhio nero."],
        male: ["La giornalista dedica un articolo alle favole lette da {A}: la sala è piena, i tetti possono aspettare."]
      },
      sospetto: {
        ok: ["Malumore si finge studioso: {A} gli trova tre libri in ritardo dal 1998 e lui scappa per non pagare.",
          "Suona l'allarme: {A} mette il cartello «inventario», chiude e sparisce. Nessuno osa disturbare un inventario."],
        perde: ["Scatta l'allarme e {A} urla «arrivo!» in sala lettura, in maschera: silenzio rotto, segreto pure."],
        ferito: ["Scappando da Malumore, {A} inciampa nel carrello dei libri e finisce col timbro stampato in fronte."],
        male: ["{A} riordina per colore tutta la biblioteca e scopre la felicità: il mantello fa da segnalibro gigante."]
      } },
    "Parrucchiera": { tag: "",
      giornalista: {
        ok: ["{A} infila la giornalista sotto il casco coi bigodini: due ore di piega e zero domande.",
          "La giornalista si siede per spiare: {A} le serve tanti pettegolezzi che lei cambia articolo."],
        perde: ["Facendo lo shampoo alla giornalista, {A} si vanta a voce alta di aver beffato Malumore: fine segreto."],
        ferito: ["Scappando col phon acceso {A} se lo punta addosso: capelli a scopa di saggina per giorni."],
        male: ["Le spose di giugno vogliono {A} per l'acconciatura, tutte e ventisei: chi ha tempo di fare l'eroe?"]
      },
      sospetto: {
        ok: ["Malumore in parrucca chiede una spuntatina: {A} gli fa la tinta fucsia e lui non esce per un mese.",
          "All'allarme {A} dice «tinta in posa, venti minuti!» e sparisce. Il tempo basta sempre."],
        perde: ["{A} molla una signora con la tinta in testa per volare: esce arancione e il salone chiude."],
        ferito: ["{A} si taglia la frangia da sé per confondere Malumore: cortissima e storta, fino a Pasqua."],
        male: ["{A} scopre che una bella piega rende felici più di un salvataggio: il mantello fa da mantellina."]
      } },
    "Dogsitter": { tag: "",
      giornalista: {
        ok: ["La giornalista si avvicina: {A} molla i nove guinzagli e i cani la riempiono di leccate. Fine indagine.",
          "{A} apre il sacchettino per il bisognino: la giornalista si ricorda di avere un impegno."],
        perde: ["Il bassotto trotta dalla giornalista con la maschera di {A} in bocca: clienti persi e segreto pure."],
        ferito: ["Per seminare la giornalista {A} corre coi nove guinzagli intrecciati: una mummia fino alle spalle."],
        male: ["La giornalista fa un pezzo sull'asilo per cani di {A}: telefono in tilt, il mantello è una cuccia."]
      },
      sospetto: {
        ok: ["Malumore si finge padrone di un barboncino: {A} gli affida l'alano sbagliato e lui vola nel parco.",
          "Suona l'allarme: {A} dice «il carlino ha bisogno, subito!» e corre via. Nessuno trattiene un carlino."],
        perde: ["Scatta l'allarme e {A} decolla coi cani al guinzaglio: un corteo nel cielo che tutti riconoscono."],
        ferito: ["Fuggendo da Malumore, {A} si fa trascinare da un alano per tre isolati: ginocchia verde prato."],
        male: ["{A} si accorge che salvare palline vale più che salvare la città: da oggi solo parco e croccantini."]
      } },
    "Bagnino": { tag: "",
      giornalista: {
        ok: ["{A} fischia e alza la bandiera rossa: la giornalista non può avvicinarsi, il regolamento è chiaro.",
          "La giornalista si avvicina troppo: {A} la spalma di crema fattore cento e lei scivola via."],
        perde: ["La giornalista guarda nel salvagente di {A} e ripesca la maschera: in spiaggia non si parla d'altro."],
        ferito: ["Per scansare le domande {A} resta sulla torretta al sole di mezzogiorno: schiena color aragosta."],
        male: ["{A} scopre che fischiare ai tuffi a bomba è la vera vocazione: il mantello fa da telo mare."]
      },
      sospetto: {
        ok: ["Malumore si finge bagnante col canotto: {A} fischia, lo accusa di panciata e lo caccia dal lido.",
          "All'allarme {A} grida «c'è uno al largo!» e sparisce col pattino: nessuno pensa a un trucco."],
        perde: ["Per correre all'allarme {A} lascia la torretta a Ferragosto: il lido strappa il contratto."],
        ferito: ["{A} scappa da Malumore sulla sabbia rovente senza ciabatte: piedi a brace fino a sera."],
        male: ["La signora del primo ombrellone porta a {A} la parmigiana ogni giorno: i tetti possono aspettare."]
      } },
    "Commessa di Scarpe": { tag: "",
      giornalista: {
        ok: ["La giornalista entra con le domande: {A} le fa provare 30 paia finché va via coi sandali nuovi.",
          "{A} dice «vado a vedere in magazzino» e non torna più. La giornalista aspetta fino alla chiusura."],
        perde: ["La giornalista apre la scatola numero 38 di {A}: dentro c'è il costume, e il negozio non perdona."],
        ferito: ["Per sfuggire alle domande {A} si infila tra le scatole e ne cadono cento: un alluce gonfio."],
        male: ["La giornalista racconta che {A} trova sempre il numero giusto: fila infinita, addio tetti."]
      },
      sospetto: {
        ok: ["Malumore chiede stivali per sembrare alto: {A} glieli dà due misure in meno e lui scappa sulle punte.",
          "Suona l'allarme: {A} dice «manca il destro, controllo il retro» e sparisce tra le scarpiere."],
        perde: ["Scatta l'allarme e {A} decolla in vetrina col calzante in mano: tutte le clienti riconoscono il gesto."],
        ferito: ["Scappando da Malumore con un tacco 12 in mostra, {A} si prende una storta memorabile."],
        male: ["{A} scopre che il piede giusto nella scarpa giusta è un miracolo: il mantello lucida la vetrina."]
      } },
    "Farmacista": { tag: "",
      giornalista: {
        ok: ["La giornalista chiede di stanotte: {A} legge un intero foglietto illustrativo, effetti compresi.",
          "{A} offre alla giornalista la tisana del riposo: uno sbadiglio, poi russa appoggiata al bancone."],
        perde: ["{A} risponde allo sportello notturno col costume ancora addosso: la giornalista fotografa e la licenza salta."],
        ferito: ["{A} si ripara dalle domande tra gli scaffali, che crollano: capelli pieni di pastiglie alla menta."],
        male: ["{A} decifra finalmente la ricetta di un medico: dopo una gloria simile il mantello non serve più."]
      },
      sospetto: {
        ok: ["Malumore si finge raffreddato: {A} gli dà uno sciroppo così amaro che scappa con la faccia storta.",
          "All'allarme {A} appende «Torno subito, turno di notte»: il cartello più creduto d'Italia."],
        perde: ["{A} decolla dal bancone e rovescia lo scaffale degli sciroppi: la farmacia licenzia e chiude."],
        ferito: ["{A} assaggia lo sciroppo sbagliato per distrarre Malumore: lingua verde e smorfia da limone."],
        male: ["La fila dei pensionati per la pressione è un romanzo a puntate: {A} resta al banco, niente tetti."]
      } },
    "Fioraio": { tag: "",
      giornalista: {
        ok: ["{A} mette in braccio alla giornalista un mazzo di ortensie enorme: lei non vede più niente.",
          "La giornalista annusa i gigli di {A}, comincia a starnutire e rimanda l'intervista a primavera."],
        perde: ["La giornalista trova la maschera di {A} tra i ciclamini: la serra chiude per troppi curiosi."],
        ferito: ["Per sfuggire alle domande {A} salta nel secchio delle rose: spine dappertutto e costume a buchi."],
        male: ["La giornalista scrive che {A} fa sbocciare i matrimoni: prenotazioni fino a giugno, addio tetti."]
      },
      sospetto: {
        ok: ["Malumore vuole crisantemi per intristire la piazza: {A} gli annaffia le scarpe finché se ne va offeso.",
          "Suona l'allarme: {A} dice «consegna urgente, c'è un anniversario dimenticato!». Tutti si spostano."],
        perde: ["Scatta l'allarme e {A} vola via con l'innaffiatoio che piove sulla piazza: tutti alzano gli occhi."],
        ferito: ["Fuggendo da Malumore, {A} si ingarbuglia nel nastro dei fiocchi: esce con un bouquet sul naso."],
        male: ["{A} si innamora del profumo del mattino al mercato dei fiori: il mantello copre le piantine dal gelo."]
      } },
    "Istruttrice di Yoga": { tag: "",
      giornalista: {
        ok: ["La giornalista si siede sul tappetino per spiare: {A} le annoda le gambe nel loto fino a notte.",
          "{A} risponde a ogni domanda con «inspira»: al ventesimo respiro la giornalista non sa più chi è."],
        perde: ["Nella posizione del ponte la maschera scivola fuori dalla tasca di {A}, davanti alla giornalista."],
        ferito: ["Per non rispondere {A} si annoda in una posa mai provata: torcicollo che guarda solo a sinistra."],
        male: ["{A} raggiunge la calma totale: i cattivi passeranno da soli, e il mantello diventa un tappetino."]
      },
      sospetto: {
        ok: ["Malumore si finge allievo: {A} lo tiene nella posizione dell'albero finché cade sui cuscini e molla.",
          "All'allarme {A} dice «vado a meditare, non chiamatemi»: il fumo d'incenso copre l'uscita."],
        perde: ["In piena meditazione {A} strilla «i droni!» e salta in piedi: gli allievi capiscono e disdicono."],
        ferito: ["Scappando da Malumore {A} inciampa nel tappetino arrotolato: ginocchio gonfio, niente più loto."],
        male: ["{A} apre un corso all'alba nel parco, coi piccioni che russano: troppa pace per tornare sui tetti."]
      } },
    "Meccanico": { tag: "",
      giornalista: {
        ok: ["{A} resta sotto l'auto sul carrellino: la giornalista interroga due scarponi e se ne va. ¦ Muti.",
          "La giornalista chiede se sa di eroi: {A} risponde «è la frizione, signora, 800 euro» e lei scappa."],
        perde: ["La giornalista trova il mantello di {A} tra gli stracci dell'olio: officina piena di curiosi, finita."],
        ferito: ["Per evitare le domande {A} si tuffa nella buca dell'officina: chiazza nera in faccia per giorni."],
        male: ["La giornalista loda {A} come unico meccanico onesto della zona: fila di auto, addio maschera."]
      },
      sospetto: {
        ok: ["Malumore porta la sua auto rumorosa: {A} gli fa un preventivo così alto che sviene sul cofano.",
          "Suona l'allarme: {A} dice «c'è un carro attrezzi fermo» con la chiave inglese in mano. Si va!"],
        perde: ["Scatta l'allarme e {A} decolla dal ponte sollevatore in maschera: l'officina non ha più segreti."],
        ferito: ["Scappando da Malumore, {A} rotola su una fila di pneumatici: capogiro e tuta strappata."],
        male: ["{A} scopre che far ripartire un vecchio motorino dà una gioia infinita: il mantello fa da straccio."]
      } },
    "Geometra": { tag: "",
      giornalista: {
        ok: ["{A} srotola la piantina del catasto e spiega i millesimi: la giornalista si sveglia a cena.",
          "{A} fa tenere alla giornalista il capo del metro «un attimo» e se ne va col resto del rotolo."],
        perde: ["La giornalista apre un disegno di {A}: c'è il costume visto di fronte, di lato e in pianta."],
        ferito: ["{A} si siede di fretta col compasso nella tasca dietro: per giorni si firma tutto in piedi."],
        male: ["Il catasto affida a {A} le piantine di tutta la città: lavoro eterno, mantello arrotolato nel tubo."]
      },
      sospetto: {
        ok: ["Malumore si finge committente: {A} chiede dodici documenti in triplice copia e lui non torna più.",
          "All'allarme {A} dice «mi è crollata una misura», mette il casco bianco e va: nessuno chiede."],
        perde: ["{A} lascia il cantiere volando e il muro viene storto: l'impresa ritira l'incarico e il timbro."],
        ferito: ["{A} corre via col metro aperto, che si riavvolge di scatto sul naso: rosso semaforo per giorni."],
        male: ["{A} misura un balcone abusivo e il cuore batte più che in volo: da oggi solo metro e righello."]
      } },
    "Cassiera del Supermercato": { tag: "",
      giornalista: {
        ok: ["La giornalista fa una domanda: {A} la passa sul lettore, «bip», e chiede se ha la tessera. Lei si perde.",
          "{A} mette il cartello «cassa chiusa» sotto il naso della giornalista e sparisce. Le regole sono regole."],
        perde: ["Il lettore di cassa legge la maschera di {A} e il display grida il nome: il supermercato licenzia."],
        ferito: ["Per sfuggire alle domande {A} salta sul nastro della cassa e rotola fra i cocomeri: livido tondo."],
        male: ["La giornalista elogia il sorriso di {A} alla cassa: la gente fa apposta la coda, basta tetti."]
      },
      sospetto: {
        ok: ["Malumore si mette in fila con una montagna di spesa: {A} fa il conto monetina per monetina e lui molla.",
          "Suona l'allarme: {A} urla «prezzo alla cassa tre!» e corre via. Nessuno torna mai da un prezzo."],
        perde: ["Scatta l'allarme e {A} grida il proprio nome da eroe nel microfono delle offerte: sentono tutte le corsie."],
        ferito: ["Fuggendo da Malumore su un carrello della spesa senza freni, {A} si schianta nei rotoli di carta."],
        male: ["{A} scopre quanto è comodo lo sconto dipendenti: il mantello diventa borsa della spesa."]
      } },
    "Portiere di Notte": { tag: "",
      giornalista: {
        ok: ["La giornalista arriva alle tre: {A} fa finta di dormire sul registro, come sempre, e lei si stufa.",
          "{A} dà alla giornalista la chiave della stanza 13, che non esiste: la cerca fino all'alba."],
        perde: ["La giornalista guarda la telecamera dell'ingresso: {A} esce ogni notte in calzamaglia."],
        ferito: ["{A} scappa dalla giornalista sul carrello dei bagagli in discesa: schiena a fisarmonica."],
        male: ["{A} scopre che alle quattro le repliche in tv sono uno spettacolo: basta tetti, c'è la portineria."]
      },
      sospetto: {
        ok: ["Malumore si finge cliente senza prenotazione: {A} gli fa compilare moduli finché si arrende.",
          "All'allarme {A} scuote le chiavi e dice «la caldaia!»: in cantina di notte non segue nessuno."],
        perde: ["{A} lascia il bancone e due turisti dormono sul marciapiede: licenziamento in piena notte."],
        ferito: ["Per stordire Malumore {A} suona il campanello del bancone trecento volte: dito a salsiccia."],
        male: ["{A} e Malumore, insonni, fanno il cruciverba insieme ogni notte: il mantello va nell'armadio."]
      } },
    "Musicista di Strada": { tag: "r",
      giornalista: {
        ok: ["{A} canta lo stesso ritornello ogni volta che la giornalista apre bocca: lei corre via disperata.",
          "La giornalista chiede di un eroe: {A} le dedica una ballata così lunga che lei scorda le domande."],
        perde: ["La giornalista apre la custodia di {A} e trova il costume: in piazza nessuno guarda più la musica."],
        ferito: ["Per seminare la giornalista {A} scappa con la chitarra in spalla e sbatte nel semaforo: rimbomba tutto."],
        male: ["La giornalista posta la canzone di {A}: un impresario chiama, il mantello diventa tracolla."]
      },
      sospetto: {
        ok: ["Malumore si ferma a lamentarsi del rumore: {A} attacca un assolo di fisarmonica e lui fugge tappandosi.",
          "Suona l'allarme: {A} dice «mi si è rotta una corda» e sparisce. Tutti tirano un sospiro."],
        perde: ["Scatta l'allarme e {A} si cambia dietro la batteria: parte il piatto, la piazza si gira e scopre tutto."],
        ferito: ["Fuggendo da Malumore, {A} infila il piede nel tamburo: per una settimana fa bum a ogni passo."],
        male: ["{A} riempie il cappello di monete con una canzone sola: meglio questo che i tetti, mantello in custodia."]
      } },
    "Panettiere": { tag: "",
      giornalista: {
        ok: ["La giornalista segue {A} al forno alle quattro: alle cinque dorme già sui sacchi di farina.",
          "{A} infila in bocca alla giornalista una focaccia calda: mastica beata e scorda la domanda."],
        perde: ["La giornalista morde una pagnotta di {A} e ci trova dentro la maschera: segreto sfornato."],
        ferito: ["{A} scappa con la pala del pane sotto il braccio, che gira e colpisce dietro: passo da pinguino."],
        male: ["{A} scopre che il pane delle cinque salva più mattine di un mantello: si resta in bottega."]
      },
      sospetto: {
        ok: ["Malumore si finge cliente schizzinoso: {A} gli rifila un filone duro come il marmo e lui molla.",
          "All'allarme {A} grida «il lievito straborda!» e corre via: a quella scusa credono tutti."],
        perde: ["{A} molla il forno per volare e il quartiere trova solo carbone: saracinesca giù per sempre."],
        ferito: ["{A} sbircia Malumore dallo sportello del forno acceso: sopracciglia arricciate come cornetti."],
        male: ["Un vecchietto piange di gioia per lo sfilatino di {A}: il mantello ora copre l'impasto che lievita."]
      } },
    "Veterinaria": { tag: "",
      giornalista: {
        ok: ["{A} infila alla giornalista il cono da cane per «proteggerla»: lei non sente più niente e se ne va.",
          "La giornalista trova peli sul costume di {A}: «Sono del gatto del numero 4». E chi ne dubita?"],
        perde: ["La giornalista trova la maschera di {A} nel trasportino: l'ambulatorio chiude per ressa di curiosi."],
        ferito: ["Per sfuggire alle domande {A} si chiude nel box del pappagallo, che gli strappa un ciuffo intero."],
        male: ["La giornalista racconta come {A} cura i ricci: fila di padroni alla porta, addio tetti."]
      },
      sospetto: {
        ok: ["Malumore porta il suo gatto permaloso: {A} gli propone il termometro e lui scappa col trasportino.",
          "Suona l'allarme: {A} si infila i guanti e dice «parto per un cavallo!». Nessuno fa domande a un cavallo."],
        perde: ["Scatta l'allarme e {A} vola via con lo stetoscopio e il mantello davanti alla sala d'attesa."],
        ferito: ["Scappando da Malumore, {A} scivola sul pavimento dell'ambulatorio: schiena a fisarmonica."],
        male: ["{A} si commuove per una tartaruga che cammina: da oggi solo zampe, il mantello fa da copertina."]
      } },
    "Elettricista": { tag: "",
      giornalista: {
        ok: ["La giornalista accende il registratore: {A} stacca il contatore, buio pesto, e se ne va con calma.",
          "{A} fa reggere alla giornalista una lampadina «finché si accende». È fulminata da un anno."],
        perde: ["Dalla cassetta di {A} la giornalista sfila la maschera chiusa col nastro isolante: corto circuito."],
        ferito: ["{A} stacca la luce per sparire e al buio centra lo stipite: naso acceso come una spia."],
        male: ["{A} monta le luminarie di Natale a tutta la via: ora le vogliono tutto l'anno e il mantello fascia i cavi."]
      },
      sospetto: {
        ok: ["Malumore si finge tecnico: {A} gli chiede dei tre fili colorati e lui scappa al secondo.",
          "Salta la luce, guarda caso, proprio all'allarme: {A} dice «vado al contatore» e nessuno obietta."],
        perde: ["Per volare via {A} lascia i fili scoperti: mezzo palazzo al buio, ditta chiusa dal Comune."],
        ferito: ["{A} si mette un paralume in testa per fare la lampada davanti a Malumore: collo bloccato."],
        male: ["{A} scopre che il ronzio del contatore rilassa tantissimo: ora ascolta quadri elettrici invece delle sirene."]
      } },
    "Autista di Autobus": { tag: "",
      giornalista: {
        ok: ["La giornalista sale con la domanda: {A} indica il cartello «non parlare al conducente». Silenzio.",
          "{A} non apre le porte alla giornalista fino al capolinea, tra i campi: lei torna a piedi."],
        perde: ["La giornalista trova la maschera di {A} sotto il sedile: l'azienda dei bus ritira il volante."],
        ferito: ["Per sfuggire alle domande {A} chiude le porte pneumatiche e ci resta col mantello in mezzo."],
        male: ["La giornalista elogia l'unico bus puntuale della città: {A} diventa un mito, e basta supereroi."]
      },
      sospetto: {
        ok: ["Malumore sale travestito da pendolare: {A} frena secco e lui rotola fino in fondo, offesissimo.",
          "Suona l'allarme: {A} mette «guasto» sul display, fa scendere tutti e scappa. Come sempre!"],
        perde: ["Scatta l'allarme e {A} lascia l'autobus in mezzo alla piazza e vola: cinquanta passeggeri testimoni."],
        ferito: ["Fuggendo da Malumore, {A} scende dallo scalino sbagliato e cade tra le porte: ginocchio gonfio."],
        male: ["{A} scopre che guidare al tramonto col bus vuoto è pace pura: il mantello va sul sedile."]
      } },
    "Cartolaia": { tag: "",
      giornalista: {
        ok: ["La giornalista vuole un'intervista: {A} la manda in coda per i libri di scuola. Ne esce a Natale.",
          "{A} fotocopia le domande della giornalista cento volte: lei si perde nella carta e rinuncia."],
        perde: ["La fotocopiatrice sputa cento foto di {A} in calzamaglia, a colori: la giornalista ringrazia."],
        ferito: ["{A} si ripara dietro lo scaffale dei raccoglitori, che crolla: alluce viola da ufficio."],
        male: ["{A} apre lo scatolone dei diari profumati e si commuove: basta mantelli, si vive tra le gomme."]
      },
      sospetto: {
        ok: ["Malumore da finto scolaro vuole una penna: {A} gli dà quella che perde e lui scappa con le dita blu.",
          "All'allarme {A} dice «finiti i quaderni a quadretti» e va in magazzino: emergenza vera."],
        perde: ["{A} molla la cassa il primo giorno di scuola: le mamme in coda giurano di non tornare più."],
        ferito: ["Nella fretta di scappare da Malumore {A} si siede sulle puntine: niente sedie fino a martedì."],
        male: ["Esce l'album di figurine nuovo e {A} deve finirlo: coi doppioni da scambiare, addio tetti."]
      } },
    "Arbitro": { tag: "",
      giornalista: {
        ok: ["La giornalista fa una domanda scomoda: {A} fischia, alza il rosso e lei esce a testa bassa.",
          "{A} disegna il rettangolo del VAR in aria: la giornalista aspetta la revisione fino a sera."],
        perde: ["La moviola del tg mostra il mantello sotto la divisa di {A}: la federazione ritira il fischietto."],
        ferito: ["Per sfuggire alle domande {A} corre all'indietro come in campo e finisce contro il palo."],
        male: ["La giornalista scrive che con {A} nessuno protesta: la federazione chiama, addio tetti."]
      },
      sospetto: {
        ok: ["Malumore si finge allenatore scalmanato: {A} lo espelle col cartellino e lui va negli spogliatoi.",
          "Suona l'allarme: {A} fischia tre volte, «partita sospesa», e sparisce. Nessuno discute il triplice fischio."],
        perde: ["Scatta l'allarme e {A} decolla dal dischetto in maschera davanti agli spalti: finita la carriera."],
        ferito: ["Scappando da Malumore, {A} quasi ingoia il fischietto: singhiozzo che fischia per due giorni."],
        male: ["{A} scopre che un campetto di bambini e un fischietto rendono felici: il mantello fa la bandierina."]
      } },
    "Pescivendolo": { tag: "r",
      giornalista: {
        ok: ["{A} urla «cozze freschee!» dentro il microfono: la giornalista resta stordita fino a cena.",
          "{A} fa tenere «un attimo» un polpo alla giornalista: quello si abbraccia al microfono e non molla."],
        perde: ["La giornalista sposta il ghiaccio sul banco di {A} e trova la maschera: lo strilla tutto il mercato."],
        ferito: ["{A} scappa tra i banchi, scivola sul ghiaccio e atterra di schiena: passo da granchio per giorni."],
        male: ["{A} scopre che strillare «alici!» dà più gusto che volare: il mantello copre le cassette."]
      },
      sospetto: {
        ok: ["Malumore chiede se il pesce è fresco: {A} gli sventola un'orata sotto il naso e lui si arrende.",
          "All'allarme {A} grida «si scioglie il ghiaccio!» e via col carretto: al mercato è scusa sacra."],
        perde: ["{A} lascia il banco per l'allarme: i gatti fanno festa e il mercato toglie la licenza."],
        ferito: ["Per mimetizzarsi {A} si stende tra le orate: Malumore passa oltre, ma l'odore resta una settimana."],
        male: ["Il ristorante migliore della città vuole il pesce di {A} ogni mattina: sveglia alle tre, niente tetti."]
      } },
    "Spazzacamino": { tag: "",
      giornalista: {
        ok: ["La giornalista cerca un viso: trova solo fuliggine e due occhi. {A} saluta e risale sul tetto.",
          "{A} scuote la scopa del camino e la giornalista sparisce in una nuvola nera. Intervista annerita."],
        perde: ["La giornalista offre una salvietta: {A} si pulisce la faccia senza pensarci. Scatto perfetto."],
        ferito: ["Per sfuggirle {A} si cala nel camino sbagliato, ancora caldo: fondoschiena arrostito."],
        male: ["La giornalista scrive che {A} porta fortuna: spose che chiamano tutto l'anno, il mantello va in soffitta."]
      },
      sospetto: {
        ok: ["Malumore si finge Babbo Natale: {A} lo aiuta a entrare nel camino a testa in giù e lì lo lascia.",
          "All'allarme {A} va dritto sul tetto: per uno spazzacamino è l'ufficio, nessuno alza gli occhi."],
        perde: ["{A} fugge all'allarme lasciando impronte nere fino al nascondiglio: la maschera è servita."],
        ferito: ["Spiando Malumore dalla canna fumaria {A} respira cenere: voce da caffettiera per giorni."],
        male: ["Dal tetto più alto {A} scopre il tramonto, si porta la sedia a sdraio e da lì non si muove più."]
      } },
    "Lavavetri dei Grattacieli": { tag: "",
      giornalista: {
        ok: ["La giornalista si affaccia al ventesimo piano: {A} le insapona il vetro davanti e sparisce nella schiuma.",
          "La giornalista urla domande dal marciapiede: {A} sente solo il vento e saluta con la spazzola."],
        perde: ["{A} si cambia sull'impalcatura pensando di non avere pubblico: tutti gli uffici sono alla finestra."],
        ferito: ["Per allontanarsi {A} si cala troppo in fretta: l'imbragatura stringe e la voce diventa da soprano."],
        male: ["La giornalista scrive che i vetri di {A} brillano: tutta la città li vuole, e l'agenda non finisce."]
      },
      sospetto: {
        ok: ["Malumore si finge inquilino e apre la finestra: {A} gli spalma la spugna in faccia, «scusi, era aperta».",
          "All'allarme {A} dice «mi aspetta un vetro a Milano» e sale sul cornicione: nessuno va a controllare."],
        perde: ["{A} fugge lasciando il secchio al ventesimo piano: piove sul direttore, contratto lavato via."],
        ferito: ["{A} resta a penzolare un'ora per non farsi notare da Malumore: gambe formicolanti."],
        male: ["Da lassù {A} vede il mare: compra una barchetta e il mantello diventa la vela."]
      } },
    "Guardiano dello Zoo": { tag: "",
      giornalista: {
        ok: ["La giornalista parte con le domande: {A} le mette in braccio un secchio di pesce e arrivano le otarie.",
          "{A} grida «è scappato un pinguino!»: la giornalista molla il caso e insegue lo scoop vero."],
        perde: ["L'elefante sventola con la proboscide il mantello di {A} proprio davanti alla giornalista."],
        ferito: ["Per non rispondere {A} si nasconde dai lama e si prende uno sputo in faccia: occhio chiuso."],
        male: ["La giornalista filma il cucciolo di panda in braccio a {A}: nessuno lascia un panda per fare l'eroe."]
      },
      sospetto: {
        ok: ["Malumore si finge veterinario: {A} gli affida lo spazzolino per i denti dell'ippopotamo. Buon lavoro.",
          "All'allarme {A} esclama «la scimmia ha le chiavi!» e corre via: è successo davvero, ci credono."],
        perde: ["{A} molla il cancello delle capre per l'allarme: invadono il municipio e lo zoo ritira la divisa."],
        ferito: ["{A} si mescola ai fenicotteri per sfuggire a Malumore e sta su una gamba tre ore: anca storta."],
        male: ["Una giraffa si affeziona a {A} e piange quando esce: il mantello diventa la sua sciarpa."]
      } },
    "Tatuatrice": { tag: "",
      giornalista: {
        ok: ["La giornalista vede il costume spuntare: {A} dice «è un tatuaggio» e gliene offre uno uguale. Lei scappa.",
          "{A} le disegna col pennarello un pollo sul braccio: la giornalista corre a strofinarlo, intervista finita."],
        perde: ["La giornalista passa la salvietta sul «tatuaggio» di {A}: non viene via, perché è il costume. Foto."],
        ferito: ["Per non rispondere {A} disegna con la testa altrove e si scrive «CIAO» sulla mano in indelebile."],
        male: ["La giornalista mostra in tv il drago di {A}: prenotazioni fino a Natale, e niente più tetti."]
      },
      sospetto: {
        ok: ["Malumore si finge cliente: {A} accende l'ago e basta il ronzio perché lui salti dalla finestra.",
          "All'allarme {A} dice «finisco l'inchiostro» e va in magazzino. Il cliente ha metà drago e aspetta."],
        perde: ["Fuggendo, {A} lascia un cliente col cigno a metà: sembra un ferro da stiro, lo studio chiude."],
        ferito: ["{A} tatua Malumore di corsa per tenerlo fermo e si punge il pollice: grosso come una prugna."],
        male: ["Malumore vuole un tatuaggio a settimana: {A} fa solo quello, e il mantello raccoglie polvere."]
      } },
    "Netturbino": { tag: "",
      giornalista: {
        ok: ["La giornalista aspetta l'eroe all'alba: {A} accende il camion e il rumore si mangia tutte le domande.",
          "La giornalista butta il taccuino nell'umido: {A} le fa una predica sulla differenziata e lei fugge."],
        perde: ["{A} si cambia dietro il cassonetto proprio quando il camion lo solleva: pubblico e giornalista."],
        ferito: ["Per sfuggire alla giornalista {A} salta nel bidone dell'organico: per giorni si sente di cavolfiore."],
        male: ["La giornalista dà a {A} il premio «Strada più lucida d'Italia»: basta mantelli, c'è un titolo da difendere."]
      },
      sospetto: {
        ok: ["Malumore si finge passante e getta una cartaccia: {A} gliela fa raccogliere tre volte, fino al cestino giusto.",
          "All'allarme {A} attacca il giro del vetro: tra mille bottiglie rotte nessuno sente la fuga."],
        perde: ["Per l'allarme {A} lascia il camion in mezzo al corso: ingorgo di due ore, divisa restituita."],
        ferito: ["{A} si finge sacco nero per spiare Malumore e un collega lo lancia sul camion: schiena a fisarmonica."],
        male: ["In un cassone {A} trova una fisarmonica ancora buona: si mette a suonare e il mantello va nella carta."]
      } },
    "Giostraio": { tag: "r",
      giornalista: {
        ok: ["{A} offre giri gratis: la giornalista scende dal tagadà senza più sapere che giorno è.",
          "La giornalista insegue {A} sulla giostra, su un cavalluccio: gira in tondo e non arriva mai."],
        perde: ["Dalla cabina del disco volante di {A} penzola la calzamaglia: la giornalista la riconosce al primo giro."],
        ferito: ["{A} scappa controsenso sulla giostra in movimento: sbatte di faccia contro un elefantino."],
        male: ["La giornalista fa un servizio sulle luci: la fila fa il giro della città e {A} non molla più i gettoni."]
      },
      sospetto: {
        ok: ["Malumore si finge bambino troppo cresciuto: {A} lo fissa sul cavalluccio e mette la velocità massima.",
          "All'allarme {A} alza la musica a palla e se ne va tra le luci: chi si accorge di una cabina vuota?"],
        perde: ["{A} corre via lasciando la giostra accesa: trenta persone girano fino all'alba e la licenza vola."],
        ferito: ["{A} si nasconde da Malumore nella ruota che gira: un'ora di giri, stomaco a lavatrice."],
        male: ["Una bambina vince il pesce rosso e lo lascia a {A}: serve una vasca, un divano e nessun mantello."]
      } },
    "Contadina": { tag: "",
      giornalista: {
        ok: ["La giornalista entra nel pollaio coi tacchi: le galline di {A} la scortano fuori a beccate.",
          "{A} le mette in mano un secchio e la porta a mungere: la giornalista scorda pure la domanda."],
        perde: ["Sul filo del bucato, tra le mutande, c'è il mantello di {A}: la giornalista lo vede dalla strada."],
        ferito: ["{A} scappa nell'orto con gli stivali, affonda nel fango fino alle ginocchia e ne esce senza calzini."],
        male: ["La giornalista premia la zucca di {A} come più grossa della provincia: ora serve solo annaffiarla."]
      },
      sospetto: {
        ok: ["Malumore si traveste da spaventapasseri: {A} lo pianta più fondo e ci appende i pomodori.",
          "All'allarme {A} salta sul trattore e va: «è scappata la mucca». In campagna è una cosa seria."],
        perde: ["{A} molla la mungitura e vola via davanti al mercato intero: in paese non si parla d'altro."],
        ferito: ["Per non farsi vedere da Malumore {A} striscia tra le ortiche: prurito dappertutto."],
        male: ["La scrofa fa dodici maialini proprio stanotte: {A} usa il mantello come coperta e resta in stalla."]
      } },
    "Bigliettaia del Cinema": { tag: "",
      giornalista: {
        ok: ["La giornalista allunga il microfono: {A} le rivela il finale del film e lei scappa tappandosi le orecchie.",
          "{A} spegne la luce in sala: «lo spettacolo è cominciato». La giornalista intervista un signore di cartone."],
        perde: ["Sul grande schermo parte il filmato della cassa: c'è {A} che si infila la maschera, in formato gigante."],
        ferito: ["{A} scappa al buio dalla giornalista, lungo i gradini della sala: stinchi massacrati dalle poltrone."],
        male: ["La giornalista regala a {A} la tessera della rassegna western: trecento film, e chi si alza più?"]
      },
      sospetto: {
        ok: ["Malumore si finge spettatore: {A} gli rovescia un secchio di popcorn in testa e lui non trova l'uscita.",
          "All'allarme {A} apre l'uscita di sicurezza e sparisce: in sala sono tutti al bacio del film."],
        perde: ["{A} lascia la cassa per l'allarme: entrano in mille senza biglietto e il cinema restituisce la divisa."],
        ferito: ["{A} si infila nella macchina dei popcorn per evitare Malumore: capelli imburrati per giorni."],
        male: ["Il proprietario offre a {A} il cinema intero: film a volontà, e il mantello diventa sipario."]
      } },
    "Massaggiatrice": { tag: "",
      giornalista: {
        ok: ["{A} la stende sul lettino con la musica delle balene: alla seconda domanda la giornalista russa.",
          "La giornalista allunga il microfono: {A} le prende la spalla e schiaccia. Lei ora vuole solo quello."],
        perde: ["La giornalista finge di dormire sul lettino e vede {A} infilarsi la maschera: occhio aperto, fine."],
        ferito: ["{A} scappa sul pavimento pieno d'olio e fa tutto il corridoio a pattinaggio: ginocchia blu."],
        male: ["La giornalista scrive che {A} ha le mani d'oro: agenda piena fino al duemilaquaranta, niente più tetti."]
      },
      sospetto: {
        ok: ["Malumore si presenta teso come una corda: {A} lo scioglie tanto che scorda il piano e va a dormire.",
          "All'allarme {A} dice «resti immobile e respiri» ed esce: il cliente respira beato un'ora."],
        perde: ["{A} fugge all'allarme lasciando il cliente cosparso d'olio: scivola fino in strada e il centro chiude."],
        ferito: ["{A} massaggia Malumore, rigido come un'asse da stiro, per non insospettirlo: pollici gonfi come wurstel."],
        male: ["{A} prova il proprio lettino, parte la musica delle balene e dentro il mantello ci dorme per sempre."]
      } },
    "Casellante dell'Autostrada": { tag: "",
      giornalista: {
        ok: ["La giornalista ferma l'auto per interrogare {A}: la coda dietro strombazza finché lei riparte.",
          "{A} le dà il resto di cinquanta euro in monetine da un centesimo: la giornalista perde il filo e va."],
        perde: ["La giornalista vede {A} in cabina con la maschera e la calzamaglia sotto la divisa: flash e scoop."],
        ferito: ["{A} abbassa la sbarra per fermare la giornalista e se la tira in testa: elmetto consigliato."],
        male: ["La giornalista loda i modi di {A}: i camionisti portano salami ogni giorno, e chi lascia più il casello?"]
      },
      sospetto: {
        ok: ["Malumore arriva al casello: {A} tiene la sbarra giù finché non paga spiccio. Lui fa retromarcia.",
          "All'allarme {A} mette il cartello «torno subito» ed esce dalla cabina: nessuno si stupisce."],
        perde: ["{A} fugge lasciando la sbarra alzata: passano gratis in diecimila e il casello licenzia."],
        ferito: ["{A} si rannicchia sotto la cassa perché Malumore non veda: gambe a fisarmonica."],
        male: ["In cabina {A} scopre la radio, il panino e il tramonto in corsia: di eroismi non se ne parla più."]
      } },
    "Marionettista": { tag: "",
      giornalista: {
        ok: ["La cronista intervista il burattino in mantello: {A} risponde con la vocina, e lei si prende appunti veri.",
          "Il teatrino è pieno di bambini che urlano «è dietro di te!»: la giornalista si gira per un'ora, {A} se ne va."],
        perde: ["{A} fa lo spettacolo col burattino sosia dell'eroe e gli toglie la maschera: sotto, la stessa faccia."],
        ferito: ["{A} si impiglia nei fili per sfuggire alla cronista: braccia legate come un salame."],
        male: ["Il burattino di {A} piace più dell'eroe e si prende il mantello: a chi muove i fili restano gli applausi."]
      },
      sospetto: {
        ok: ["Malumore, bambino col berretto a elica, si becca una legnata di gommapiuma da Pulcinella, mosso da {A}.",
          "Arriva l'allarme: {A} lascia il burattino a parlare col pubblico, con un filo al ventilatore, ed esce."],
        perde: ["{A} parte di corsa coi fili ancora alle dita: il burattino-eroe vola dietro, e tutta la piazza fa due più due."],
        ferito: ["Tre ore di vocine per imbrogliare Malumore: {A} ora parla solo in falsetto."],
        male: ["{A} scopre che un burattino può salvare la città senza rischiare niente: lo spettacolo basta, il mantello no."]
      } },
    "Muratore": { tag: "",
      giornalista: {
        ok: ["«Torno subito» dice {A}, col cappello di carta. La cronista aspetta fino a primavera e rinuncia.",
          "La giornalista si affaccia al cantiere: {A} rovescia il sacco di cemento e la nuvola la porta a casa bianca."],
        perde: ["{A} si toglie i vestiti da lavoro sull'impalcatura: sotto, il costume, in vista a tutto il rione."],
        ferito: ["{A} salta nella betoniera spenta per sfuggire alla cronista: capelli impastati come una torta."],
        male: ["{A} tira su un muretto per gioco, poi un altro, e resta in un salottino senza porta. Si sta benone."]
      },
      sospetto: {
        ok: ["Con un cappello di giornale Malumore si finge geometra: {A} gli mura le scarpe. Resta lì a brontolare.",
          "Allarme! {A} si spolvera addosso la calce bianca, diventa una statua, e al momento buono fila via."],
        perde: ["{A} corre via in mantello sopra la tuta col numero di telefono stampato: chiamano in cento."],
        ferito: ["{A} solleva tre sacchi di seguito per fare scena davanti a Malumore: schiena a gancio."],
        male: ["La pausa panino di {A}, su un muretto al sole, non finisce più: il mantello è la tovaglietta."]
      } },
    "Orologiaio": { tag: "",
      giornalista: {
        ok: ["«Dov'eri alle tre?» chiede la cronista a {A}: risponde il cucù, puntualissimo, direttamente in testa a lei.",
          "Con la lente nell'occhio {A} studia l'orologio della cronista e le annuncia che è indietro di un anno. Scappa."],
        perde: ["Dal cassetto degli ingranaggi di {A} scatta una sveglia che grida il nome da eroe: la cronista annota."],
        ferito: ["{A} si nasconde dalla cronista dentro il pendolo grande: batte la mezza, e la testa pure."],
        male: ["{A} rimette in moto il campanile: il paese si incanta ad ascoltarlo, e del mantello non si parla più."]
      },
      sospetto: {
        ok: ["Con monocolo e barba di spago, Malumore porta un cipollotto: {A} fa suonare cento sveglie insieme e lui fugge.",
          "Allarme! {A} indica l'ora, «devo caricare i pendoli!», e se ne va puntuale. Malumore guarda le lancette."],
        perde: ["{A} fugge tenendo in mano la cassetta del cucù, che apre lo sportello e strilla «supereroe!» in strada."],
        ferito: ["Sotto gli occhi di Malumore {A} molla la molla della pendola: ciuffo arricciato a spirale."],
        male: ["{A} conta il tic tac per addormentarsi e non ricorda più perché avesse tanta fretta: mantello nel cassetto."]
      } },
    "Falegname": { tag: "",
      giornalista: {
        ok: ["La cronista apre l'armadio per cercare il costume: dietro c'è un doppio fondo, e {A} la chiude fuori.",
          "{A} le prende le misure col metro in ogni direzione: la giornalista teme che stia preparando una mensola."],
        perde: ["La cronista tira il cassetto segreto di {A} e il costume salta fuori, a molla, in diretta."],
        ferito: ["{A} si nasconde dalla cronista nel mobile appena incollato e resta con la vernice sui capelli."],
        male: ["{A} costruisce una sedia a dondolo così comoda che ci si siede sopra e il mantello fa da copertina."]
      },
      sospetto: {
        ok: ["Malumore si traveste da comodino col centrino in testa: {A} ci passa sopra la pialla e lui schizza via.",
          "Allarme! {A} strilla «la colla fa presa!», entra nel grande armadio ed esce dalla parte del muro."],
        perde: ["{A} parte in mantello e il grembiule con la scritta «Bottega» resta annodato sopra: ci arrivano tutti."],
        ferito: ["Martellando per finta davanti a Malumore, {A} centra il pollice: gonfio come un pomodoro."],
        male: ["{A} intaglia una paperella, poi un branco intero. Adesso serve uno stagno, e qualcuno che lo sorvegli."]
      } },
    "Pasticciera": { tag: "",
      giornalista: {
        ok: ["Alla prima domanda {A} infila un bignè in bocca alla cronista. Alla seconda, un altro.",
          "La giornalista curiosa dietro il banco: {A} le spara un ciuffo di panna sugli occhiali e sguscia in cucina."],
        perde: ["{A} decora la torta di nozze senza pensare: in cima c'è la propria faccia con la maschera, e la sposa urla."],
        ferito: ["Per tenere a distanza la cronista {A} rovescia il cioccolato fuso: piedi incollati fino a domani."],
        male: ["La crostata di {A} fa sorridere anche il supercattivo: il forno chiama, e il mantello diventa grembiule."]
      },
      sospetto: {
        ok: ["Malumore si finge critico di dolci con un tovagliolo in testa: {A} gli serve una torta a sorpresa di sale.",
          "Allarme! {A} strilla «i soufflé si sgonfiano!», chiude il forno e scappa dalla porta delle farine."],
        perde: ["Fuggendo, {A} lascia una torta col mantello di zucchero identico al proprio: i clienti capiscono tutto."],
        ferito: ["{A} si nasconde da Malumore nel sacco dello zucchero a velo: starnuti a raffica."],
        male: ["{A} assaggia il millefoglie per controllo, poi l'intera vetrina: la pennichella vince, il mantello riposa."]
      } },
    "Capotreno": { tag: "r",
      giornalista: {
        ok: ["La cronista comincia la domanda, {A} fischia «si parte!» e lei resta sul binario col microfono.",
          "La giornalista sale senza biglietto: {A} chiede multa, documenti e nome del nonno. Scende alla prima fermata."],
        perde: ["In corsa la divisa di {A} si apre al vento e mostra il costume a quattro carrozze di pendolari."],
        ferito: ["{A} salta sul treno in movimento per sfuggire alla cronista: dito chiuso nella porta."],
        male: ["Dal finestrino {A} vede il mare e tira il freno: scende, si stende sulla sabbia, mantello per asciugamano."]
      },
      sospetto: {
        ok: ["Con la coppola e i baffi di lana, Malumore si finge pendolare: {A} annuncia «ritardo di sei ore». Sviene.",
          "Allarme! {A} annuncia al microfono «sosta tecnica», chiude le porte e sparisce tra i binari."],
        perde: ["{A} scende dal treno in mantello gridando il numero del convoglio: l'orario tradisce chi c'è sotto."],
        ferito: ["Sotto il naso di Malumore {A} soffia nel fischietto per un'ora di fila: niente fiato, si parla a gesti."],
        male: ["Il capolinea ha una panchina, un bar e un gatto: {A} fischia l'arrivo e di ripartire non se ne parla."]
      } },
    "Allenatrice di Pallavolo": { tag: "r",
      giornalista: {
        ok: ["«Dieci giri di campo!» tuona {A}: la giornalista, per riflesso, parte e al sesto ha già dimenticato tutto.",
          "Alla lavagna {A} disegna uno schema con venti frecce e un gatto: la cronista ringrazia e se ne va confusa."],
        perde: ["{A} schiaccia così forte che salta la tuta: sotto, il costume da eroe davanti a tutta la palestra."],
        ferito: ["{A} si mette a muro davanti al microfono e riceve il pallone sul naso: rosso lampione."],
        male: ["La squadra vince la prima partita di sempre: {A} resta ad allenare, col mantello come sacca dei palloni."]
      },
      sospetto: {
        ok: ["Con un parrucchino e le ginocchiere sulla testa, Malumore vuole giocare: {A} gli serve una palla in faccia.",
          "Sirena! {A} fischia tre volte, ordina «tutti in spogliatoio» e scappa mentre le atlete corrono."],
        perde: ["{A} molla il fischietto e vola al soccorso in mantello sopra la tuta col nome: genitori sbalorditi."],
        ferito: ["Per far credere di essere in allenamento {A} fischia davanti a Malumore fino a restare senza voce."],
        male: ["«Dai che ce la fate!» piace a {A} più del volo: il mantello diventa lo straccio dei palloni."]
      } },
    "Benzinaio": { tag: "",
      giornalista: {
        ok: ["La cronista chiede il nome: «Il pieno?» risponde {A}, e le riempie pure la borsa di gadget.",
          "{A} passa la spugna sul parabrezza della giornalista, e poi sul taccuino: appunti sciolti."],
        perde: ["{A} si sporge dalla pompa col costume sotto la tuta aperta: l'auto della troupe ha i fari accesi."],
        ferito: ["{A} si nasconde dalla cronista nell'autolavaggio: ne esce con la faccia a strisce e i capelli gonfi."],
        male: ["{A} lucida un parabrezza cantando e la fila batte le mani: finiti gli eroismi, comincia lo spettacolo."]
      },
      sospetto: {
        ok: ["Malumore arriva in triciclo coi baffi finti: {A} controlla l'olio e gli ride in faccia finché scappa.",
          "Allarme! {A} scrive «torno tra cinque minuti», parte e nessuno sa leggere l'orologio di un benzinaio."],
        perde: ["{A} parte di corsa in mantello col portachiavi della stazione al collo: la città fa i conti."],
        ferito: ["{A} fa il pieno a venti motorini davanti a Malumore per fare scena: dita intorpidite."],
        male: ["Un camionista racconta a {A} un viaggio a puntate: sedia di plastica, caffè, e le imprese saltano."]
      } },
    "Edicolante": { tag: "",
      giornalista: {
        ok: ["La cronista sventola la foto dell'eroe: {A} gira tutti i giornali e le vende un fumetto al posto suo.",
          "La giornalista interroga {A}: fioccano bustine di figurine gratis, e lei si siede per terra a scambiare."],
        perde: ["{A} si sporge dal chiosco e il titolone «EROE!» sta proprio sotto il mento: la somiglianza è ovvia."],
        ferito: ["{A} abbassa la serranda in faccia alla giornalista e la scarica sul proprio mignolo."],
        male: ["{A} trova la figurina introvabile: ora c'è un album da finire, e il mantello segna la pagina."]
      },
      sospetto: {
        ok: ["Dietro il giornale bucato spunta un occhio di Malumore: {A} gli rifila venti chili di resi e lui barcolla via.",
          "Allarme! {A} annuncia «arrivano le ristampe!», abbassa la tenda e sguscia. Restano i pensionati a sfogliare."],
        perde: ["{A} vola via in mantello lasciando il chiosco aperto: i clienti si servono, e confrontano la foto."],
        ferito: ["{A} si nasconde da Malumore sotto la pila dei giornali: spalla schiacciata dalle enciclopedie."],
        male: ["{A} inciampa in un cruciverba da mille caselle: finché non lo finisce, il mantello resta tra i resi."]
      } },
    "Estetista": { tag: "",
      giornalista: {
        ok: ["La cronista si siede: {A} le mette la maschera al cetriolo su occhi e taccuino. Si addormenta.",
          "{A} avvicina una striscia di ceretta al microfono: la giornalista lascia lì la spugna e scappa."],
        perde: ["La cronista si toglie il cetriolo in anticipo e vede {A} che si infila il costume. Scoop."],
        ferito: ["{A} si spalma l'argilla in faccia per non farsi riconoscere: pelle che tira, sorriso bloccato."],
        male: ["{A} fa le unghie al gatto, una per colore. Lui ne pretende di nuove ogni notte: basta uscite."]
      },
      sospetto: {
        ok: ["Malumore si finge cliente col turbante: {A} parte con la ceretta sul baffo finto e lui scappa urlando.",
          "Allarme! {A} spalma la maschera sul viso di Malumore, «venti minuti, fermo!», e se ne va."],
        perde: ["{A} parte in mantello con lo smalto ancora fresco: le impronte rosa sul costume portano al salone."],
        ferito: ["{A} fa la pedicure a tre tirapiedi per non dare nell'occhio: schiena a uncino."],
        male: ["{A} si concede un bagno di fango alle erbe: tre ore di pace, e il mantello diventa accappatoio."]
      } },
    "Ottico": { tag: "",
      giornalista: {
        ok: ["{A} prova alla giornalista le lenti sbagliate: vede due eroi, sbaglia strada e insegue un idrante.",
          "La cronista mostra la foto dell'eroe: {A} le misura la vista finché lei ammette di non distinguere una zebra."],
        perde: ["La cronista legge il tabellone di {A} dall'alto al basso: le lettere formano il nome dell'eroe."],
        ferito: ["{A} si mette le gocce per fare scena con la cronista, sbaglia boccetta e vede tutto a pallini."],
        male: ["Gli occhiali di {A} fanno vedere il tramonto a tutti: ogni sera si guarda insieme, mantello steso sul prato."]
      },
      sospetto: {
        ok: ["Malumore si presenta con tre paia di occhiali: {A} gliene rifila uno a specchio, e lui si saluta.",
          "Sirena: {A} annuncia «esame al buio», spegne ogni luce e sguscia via mentre il cliente cerca la lettera E."],
        perde: ["{A} fugge all'allarme con gli occhiali sbagliati e saluta il sindaco in costume, a due centimetri."],
        ferito: ["{A} scruta Malumore per un'ora con la lente a mille ingrandimenti: occhio strabuzzato."],
        male: ["{A} si prova gli occhiali buoni, nota quant'è bello il terrazzo e si sdraia: basta imprese."]
      } },
    "Addetta alle Fotocopie": { tag: "",
      giornalista: {
        ok: ["La cronista porta la foto dell'eroe: {A} fa mille copie ingrandite del suo gatto e se le porta via.",
          "Numeretto 214: {A} è al 3. La cronista aspetta in fila per l'intervista fino a chiusura."],
        perde: ["La macchina di {A} si inceppa e sputa a raffica un autoritratto con la maschera: l'ufficio ne è tappezzato."],
        ferito: ["{A} sfugge alla cronista infilando il braccio nel carrello del toner: nero fino al gomito."],
        male: ["{A} fotocopia la propria mano per gioco, poi il gatto, poi il pranzo: una mostra, e degli eroi si scorda."]
      },
      sospetto: {
        ok: ["Coi baffi di spago, Malumore vuole fotocopiare un piano: {A} lo inceppa per bene, baffi compresi.",
          "Allarme! {A} grida «carta finita!», corre in magazzino e nessuno si azzarda a seguire."],
        perde: ["{A} fugge in mantello lasciando la faccia stampata sul vetro della macchina: la copiano tutti."],
        ferito: ["{A} stampa risme intere davanti a Malumore per fare scena: taglio di carta sul dito."],
        male: ["{A} abbraccia una pila di fogli ancora caldi e si addormenta: il primo inverno senza freddo, e senza tetti."]
      } },
    "Insegnante di Guida": { tag: "",
      giornalista: {
        ok: ["{A} mette la cronista al volante: tra frizione e precedenze non le esce più mezza domanda.",
          "Coi doppi pedali {A} inchioda ogni volta che la giornalista apre bocca: lei scende alla seconda curva."],
        perde: ["Sul parabrezza la cronista trova l'adesivo «Mi manda il supereroe»: {A} aveva la maschera sul sedile."],
        ferito: ["Per seminare la giornalista {A} fa un parcheggio a S a manetta: la cintura lascia il segno sul collo."],
        male: ["Dopo il cinquantesimo tentativo l'allievo prende la patente: {A} piange, fa festa e smette di fare l'eroe."]
      },
      sospetto: {
        ok: ["Malumore si iscrive a scuola guida con un baffo di stoppa: {A} gli fa fare la rotonda cento volte.",
          "Allarme! {A} dice all'allievo «ora parcheggia tu», scende al volo e lascia la macchina girare piano."],
        perde: ["{A} si cambia nel bagagliaio, che si apre al primo semaforo: tutta la fila saluta l'eroe."],
        ferito: ["{A} tiene il pedale del freno davanti a Malumore fino al crampo: caviglia rigida come un manico di scopa."],
        male: ["{A} scopre la bicicletta, senza doppi pedali né sirene: pedala verso il fiume, mantello nel cestino."]
      } },
    "Agente Immobiliare": { tag: "",
      giornalista: {
        ok: ["La cronista chiede dove vive l'eroe: {A} le mostra un sottoscala «luminosissimo» e lei lo affitta.",
          "{A} porta la giornalista a visitare sette appartamenti senza uscite: al quinto si perde, al sesto rinuncia."],
        perde: ["In un annuncio di {A} la cronista nota il mantello steso nel salotto: «dotato di supereroe»."],
        ferito: ["{A} scappa dalla giornalista chiudendosi nello sgabuzzino in vendita e prende un armadio in testa."],
        male: ["{A} mostra alla cronista un attico col tramonto. Scende solo lei: da lassù la città si guarda, non si salva."]
      },
      sospetto: {
        ok: ["Malumore si finge acquirente col cappello da pescatore: {A} gli vende un pozzo «con vista» e ci entra.",
          "Allarme! {A} mostra le chiavi, «visita urgente!», e sparisce dietro la prima porta del mazzo."],
        perde: ["{A} parte in mantello dal balcone di un attico in vendita: le foto dell'annuncio fanno il resto."],
        ferito: ["{A} sale sei piani a piedi con Malumore per non tradirsi: fiatone da mantice."],
        male: ["{A} si innamora di un monolocale con divano: lo tiene per sé, e il mantello diventa copridivano."]
      } },
    "Cameriere": { tag: "",
      giornalista: {
        ok: ["«Arrivo subito!» dice {A}. La cronista aspetta ancora con la penna in mano, al terzo cameriere diverso.",
          "La giornalista chiede il nome: {A} recita in un fiato trenta specialità del giorno, e lei prende la lasagna."],
        perde: ["{A} posa il conto e insieme la maschera, che era nel taschino: la cronista lascia la mancia e scrive."],
        ferito: ["Per schivare il microfono {A} fa la piroetta col vassoio: minestrone tutto addosso, scotta."],
        male: ["La giornalista lascia a {A} una mancia da favola: basta per una sdraio al mare, e il mantello resta in cucina."]
      },
      sospetto: {
        ok: ["Con un tovagliolo come baffo, Malumore ordina: {A} porta il conto prima del menù, e lui sviene sulla sedia.",
          "Allarme! {A} annuncia «vado a chiedere in cucina» e scompare per l'ora classica di ogni ristorante."],
        perde: ["{A} parte in mantello col grembiule del locale: la città sa dove pranzare per trovare l'eroe."],
        ferito: ["Per convincere Malumore di essere al lavoro {A} porta dodici piatti in equilibrio: schiena a punto di domanda."],
        male: ["{A} si siede per una volta al tavolo invece di servire e non si alza più: il mantello diventa tovagliolo."]
      } },
    "Fruttivendola": { tag: "r",
      giornalista: {
        ok: ["La cronista domanda, {A} urla più forte «tre chili di pesche a due euro!»: intervista sommersa.",
          "{A} le riempie il sacchetto di omaggi fino a quando la giornalista ha le braccia occupate, addio microfono."],
        perde: ["{A} si china a bussare un cocomero e la calzamaglia spunta dal grembiule: la cronista fa click."],
        ferito: ["{A} si nasconde dalla cronista dietro la piramide di arance, che crolla: faccia a spremuta."],
        male: ["La cronista regala a {A} un cocomero da venti chili: per finirlo ci vuole l'estate, e poi i fichi."]
      },
      sospetto: {
        ok: ["Con la retina per capelli Malumore si finge cliente: {A} gli pesa anche la parrucca e lui si offende.",
          "Allarme! {A} lancia «fragole a metà prezzo!» alla folla e, dietro la calca, sguscia via."],
        perde: ["{A} corre via in mantello col nome del banco cucito sopra: il mercato intero indica."],
        ferito: ["{A} porta dieci casse di meloni per sembrare al lavoro davanti a Malumore: reni di pastafrolla."],
        male: ["{A} assaggia un fico al sole, poi il secondo: pennichella dietro il banco, mantello a fare ombra."]
      } },
    "Statua Vivente": { tag: "",
      giornalista: {
        ok: ["{A} resta immobile tre ore sul piedistallo. La giornalista intervista il lampione accanto.",
          "La giornalista lascia una moneta per vedere l'inchino: {A} non si muove, lei si offende e se ne va."],
        perde: ["La giornalista vede {A} grattarsi sotto il mantello d'argento: la statua è viva e ha pure un nome."],
        ferito: ["Per non farsi notare {A} posa sotto un temporale: starnuti d'argento per una settimana."],
        male: ["La giornalista titola che {A} è arte: un museo offre un piedistallo fisso, fine dei voli."]
      },
      sospetto: {
        ok: ["Malumore fa il solletico a {A} in posa d'argento: niente. Se ne va convinto che sia bronzo.",
          "Suona l'allarme: {A} si muove piano piano, a scatti, e sparisce dietro l'angolo. Era il numero."],
        perde: ["Scatta l'allarme e {A} scappa di corsa dal piedistallo: trenta turisti filmano la statua che vola."],
        ferito: ["Fuggendo da Malumore, {A} si porta via il piedistallo sul piede: zoppica e cigola argentato."],
        male: ["{A} scopre che stare in posa senza pensieri è il massimo: il mantello diventa drappo di scena."]
      } },
    "Mascotte del Supermercato": { tag: "",
      giornalista: {
        ok: ["La giornalista bussa al testone da orso: {A} risponde con un abbraccio e il microfono sparisce nel pelo.",
          "{A} balla il jingle delle offerte: la giornalista si segna il prezzo del prosciutto e se ne va."],
        perde: ["Per il caldo {A} si toglie il testone davanti alla giornalista: sotto c'è la maschera."],
        ferito: ["{A} scappa col testone girato, senza vedere niente, e abbatte la fila dei carrelli: lividi a pois."],
        male: ["I bimbi del parcheggio aspettano {A} ogni sabato: meglio un abbraccio da orso che un volo."]
      },
      sospetto: {
        ok: ["Malumore sbircia nel testone: {A} gli ficca in mano cento volantini e lo manda ai surgelati.",
          "All'allarme {A} ciondola via col testone, lentissimo: chi sospetta di un orso coi saldi?"],
        perde: ["{A} vola col costume da orso ancora addosso: il video spopola e il direttore ritira pelo e turno."],
        ferito: ["{A} aspetta ore nel costume, ad agosto, che Malumore se ne vada: ne esce un'uvetta."],
        male: ["{A} vince il premio «Orso dell'anno» con targa e buono spesa: il mantello non regge il confronto."]
      } },
    "Re del Karaoke": { tag: "r",
      giornalista: {
        ok: ["La giornalista fa la domanda: {A} le mette il microfono in mano e lei canta fino all'alba.",
          "{A} risponde solo leggendo le parole sullo schermo del karaoke: la giornalista si arrende al ritornello."],
        perde: ["La giornalista riconosce il vocione da eroe di {A} mentre stona «Volare»: segreto e locale bruciati."],
        ferito: ["Per evitare le domande {A} urla un acuto da record e resta senza voce per tre giorni."],
        male: ["La giornalista posta l'acuto di {A}: un tour nelle sagre, il mantello diventa abito di scena."]
      },
      sospetto: {
        ok: ["Malumore entra al karaoke in parrucca: {A} attacca una canzone d'amore e lui piange e va via.",
          "Suona l'allarme: {A} dice «tocca a me col pezzo» e nel buio della sala sparisce. Applausi."],
        perde: ["Scatta l'allarme e {A} grida il proprio nome da eroe nel microfono acceso: tutto il bar sa."],
        ferito: ["Scappando da Malumore, {A} inciampa nel cavo del microfono e si fischia nell'orecchio per ore."],
        male: ["{A} vince la serata con un duetto e la coppa vale più di mille salvataggi: si resta a cantare."]
      } },
    "Testimonial del Dentifricio": { tag: "",
      giornalista: {
        ok: ["{A} sorride così forte che il riflesso acceca insieme la giornalista e il fotografo.",
          "La giornalista vuole risposte: {A} ripete solo «menta fresca!» col sorriso finché lei se ne va."],
        perde: ["La giornalista confronta il cartellone di {A} con la foto dell'eroe: stesso molare, tutto chiaro."],
        ferito: ["{A} scappa sorridendo senza guardare e bacia un lampione: sorriso storto per una settimana."],
        male: ["La ditta propone a {A} un cartellone grande come un palazzo: basta risse, il sorriso va protetto."]
      },
      sospetto: {
        ok: ["Malumore si finge dentista: {A} spalanca la bocca, il bagliore lo abbaglia e lui esce a tentoni.",
          "All'allarme {A} dice «ho il bianco da ritoccare» e corre via con lo spazzolino in mano."],
        perde: ["{A} per la fretta di volare si scheggia il dente davanti: cartelloni staccati e contratto finito."],
        ferito: ["Per non farsi riconoscere da Malumore {A} tiene la bocca chiusa tutto il giorno: crampi alle guance."],
        male: ["{A} assaggia una liquirizia gigante e sceglie la vita coi denti neri: niente foto, niente mantello."]
      } },
    "Influencer": { tag: "r",
      giornalista: {
        ok: ["{A} va in diretta con la giornalista e le mette il filtro con le orecchie da coniglio: lei scappa.",
          "La giornalista chiede di un eroe: {A} le offre un codice sconto sulle mascherine, e lei corre a usarlo."],
        perde: ["La giornalista nota il costume dietro {A} in una storia: un milione di persone lo vede prima di pranzo."],
        ferito: ["Per evitare le domande {A} scappa senza spegnere il treppiede e ci finisce in mezzo: livido."],
        male: ["La giornalista invita {A} in tv a parlare di creme: contratto e mantello usato come sfondo."]
      },
      sospetto: {
        ok: ["Malumore si finge follower: {A} gli fa fare 50 selfie in posa finché ha le braccia molli e va via.",
          "Suona l'allarme: {A} dice «la luce è perfetta, vado!» e corre fuori. Tutti capiscono benissimo."],
        perde: ["Scatta l'allarme e {A} si cambia in diretta senza spegnere la telecamera: tutti i follower sanno."],
        ferito: ["Fuggendo da Malumore guardando il telefono, {A} abbraccia un palo: naso schiacciato in diretta."],
        male: ["{A} posta un video del gatto che fa un milione di visite: basta eroismo, il mantello è la sua cuccia."]
      } },
    "Concorrente di Quiz Tv": { tag: "",
      giornalista: {
        ok: ["A ogni domanda {A} schiaccia un pulsante immaginario e chiede l'aiuto del pubblico: lei molla.",
          "Alla domanda sull'eroe {A} risponde «la B, accendiamola!»: la giornalista cerca la B e si perde."],
        perde: ["In diretta {A} risponde a «Chi ha spento i droni?» con dettagli che sa solo chi portava la maschera."],
        ferito: ["{A} suona il pulsante col gomito a raffica per coprire le domande: gomito a melone."],
        male: ["{A} vince una fornitura di tonno per tutta la vita: con la dispensa così piena, chi vola più?"]
      },
      sospetto: {
        ok: ["Malumore si finge autore del quiz: {A} gli chiede la capitale del Perù e lui se ne va offeso.",
          "All'allarme {A} dice «chiamo a casa», prende una cornetta finta ed esce in diretta: è il gioco."],
        perde: ["{A} molla lo studio all'ultima domanda per volare via: squalifica e porte della tv chiuse."],
        ferito: ["Per sembrare innocuo {A} sbaglia apposta «due più due» in diretta: orecchie rosse per una settimana."],
        male: ["{A} azzecca la domanda da un milione di gettoni d'oro: il mantello va in soffitta coi coriandoli."]
      } },
    "Supplente di Ginnastica": { tag: "",
      giornalista: {
        ok: ["La giornalista fa domande: {A} fischia e le assegna venti giri di campo. Al terzo si arrende.",
          "{A} passa alla giornalista il pallone medico: lei crolla a sedere e dimentica la domanda."],
        perde: ["La giornalista vede {A} saltare la cavallina col mantello: il preside non rinnova la supplenza."],
        ferito: ["Per seminare la giornalista {A} si arrampica sulla pertica e scivola giù: mani bollenti."],
        male: ["La giornalista racconta che la squadra di {A} non perde mai: cattedra fissa, fine dei voli."]
      },
      sospetto: {
        ok: ["Malumore si finge genitore in giacca: {A} lo obbliga a dieci flessioni e lui resta a terra.",
          "Suona l'allarme: {A} dice «vado a prendere i coni» e sparisce in tuta. Coni mai ritrovati."],
        perde: ["Scatta l'allarme e {A} si sfila la tuta a metà lezione: sotto c'è la maschera, e la classe filma."],
        ferito: ["Scappando da Malumore, {A} rimbalza sul materasso di palestra contro il canestro: occhio viola."],
        male: ["{A} scopre che un fischietto e un'ora di palla avvelenata bastano: il mantello fa da pettorina."]
      } },
    "Sosia di una Rockstar": { tag: "r",
      giornalista: {
        ok: ["La giornalista chiede di stanotte: {A} le firma l'autografo col nome della rockstar e lei sviene.",
          "{A} parte con un assolo di chitarra senza corde, così intenso che la giornalista scappa."],
        perde: ["La giornalista sfila gli occhiali scuri a {A}: sotto, niente rockstar, solo la maschera."],
        ferito: ["Per fuggire {A} si butta dal palco sulla folla: la folla sono tre persone, e si spostano."],
        male: ["Il karaoke del venerdì vuole il bis di {A} a vita: il mantello diventa giacca di scena."]
      },
      sospetto: {
        ok: ["Malumore si finge impresario: {A} pretende cento asciugamani blu in camerino e lui fugge dai costi.",
          "All'allarme {A} strilla «i fan!», si copre col ciuffo e scappa tra urla immaginarie: credibile."],
        perde: ["{A} pianta il concerto per volare e il playback canta da solo: serata e carriera finite."],
        ferito: ["{A} fa l'acuto della rockstar per convincere Malumore: voce ridotta a un fischietto rotto."],
        male: ["{A} scopre che il ciuffo piace più del mantello: tournée nelle sagre, panino e birra compresi."]
      } },
    "Vincitore della Lotteria": { tag: "",
      giornalista: {
        ok: ["La giornalista cerca un eroe: {A} dice «arrivano i cugini mai visti!» e lei scappa dalla folla.",
          "{A} sventola il biglietto vincente: la giornalista parla solo di soldi e dimentica la maschera."],
        perde: ["La giornalista vede la maschera di {A} accanto all'assegno gigante: ora lo sa anche il bisnonno."],
        ferito: ["Per evitare le domande {A} si nasconde dietro l'assegno di cartone e lo prende sul naso."],
        male: ["La giornalista chiede cosa farà dei soldi: {A} parte per un atollo, mantello come asciugamano."]
      },
      sospetto: {
        ok: ["Malumore si finge banchiere: {A} gli offre un investimento in ombrelli bucati e lui fugge spaventato.",
          "Suona l'allarme: {A} dice «devo controllare i numeri» e sparisce col biglietto in mano."],
        perde: ["Scatta l'allarme e {A} vola via in maschera perdendo il biglietto firmato: lo legge tutta la piazza."],
        ferito: ["Fuggendo da Malumore, {A} inciampa nel tappeto rosso della banca: capelli dritti dallo spavento."],
        male: ["{A} scopre quante cose si fanno in pigiama con tanti soldi: il mantello diventa tendina in veranda."]
      } },
    "Presentatore di Televendite": { tag: "",
      giornalista: {
        ok: ["A ogni domanda {A} risponde «non una, ma due pentole!»: la giornalista ne ordina quattro e va.",
          "{A} fa provare alla giornalista il materasso in offerta: lei sprofonda e dorme fino a sera."],
        perde: ["{A} va in onda con la calzamaglia che spunta dalla giacca: il centralino esplode, segreto venduto."],
        ferito: ["Per non sentire la giornalista {A} si mette una pentola in testa e urta il muro: orecchie a gong."],
        male: ["Le pentole vanno a ruba: {A} ha mille pacchi da spedire e il mantello imbottisce i coperchi."]
      },
      sospetto: {
        ok: ["Malumore si finge cliente: {A} gli magnifica il pelapatate per due ore e lui scappa senza comprare.",
          "All'allarme {A} grida «solo per i primi cento!» e corre al telefono. Cioè sul tetto."],
        perde: ["{A} molla la diretta per volare: il materasso resta invenduto e il canale cancella il programma."],
        ferito: ["{A} dimostra a Malumore la padella antiaderente, ma la frittata vola e si appiccica ai capelli."],
        male: ["{A} scopre che piazzare dodici pentole in un minuto è meglio di un inseguimento: niente più tetti."]
      } },
    "Campione di Scacchi": { tag: "",
      giornalista: {
        ok: ["{A} fa sedere la giornalista alla scacchiera: tre mosse, scacco, e lei esce a studiare l'apertura.",
          "La giornalista chiede se è un eroe: {A} fa partire l'orologio e pensa. Lei aspetta fino a notte."],
        perde: ["La giornalista trova l'alfiere con la mascherina di {A}: il circolo straccia la tessera e tutti sanno."],
        ferito: ["Per evitare le domande {A} fa una mossa a L per scappare e sbatte nel tavolino: dito gonfio."],
        male: ["La giornalista annuncia che {A} sfiderà il campione del mondo: allenamento, niente più tetti."]
      },
      sospetto: {
        ok: ["Malumore travestito da pensionato sfida {A}: perde in quattro mosse e corre via rosso di rabbia.",
          "Suona l'allarme: {A} dice «ho una mossa urgente» e sparisce in bagno: chi osa disturbare?"],
        perde: ["Scatta l'allarme e {A} rovescia la scacchiera in diretta per volare via: squalifica e segreto perso."],
        ferito: ["Scappando da Malumore, {A} calpesta un cavallo di legno e saltella per tutto il torneo."],
        male: ["{A} scopre che pensare sedici mosse avanti batte inseguire i droni: mantello nella scatola dei pezzi."]
      } },
    "Pastore del Presepe Vivente": { tag: "",
      giornalista: {
        ok: ["La giornalista fa domande: {A} le mette in braccio un agnellino e lei fa solo «ohhh» per un'ora.",
          "{A} si infila nel gregge con la mantella di lana: la giornalista intervista la pecora sbagliata."],
        perde: ["La pecora tira fuori la maschera dalla bisaccia di {A} e la mastica davanti alla giornalista."],
        ferito: ["{A} si tuffa nella paglia per sfuggire alla giornalista: starnuti e pagliuzze per giorni."],
        male: ["Il gregge si affeziona a {A} fino in bagno: con venti pecore dietro non si vola."]
      },
      sospetto: {
        ok: ["Malumore con la barba di cotone si finge re: {A} gli presenta la pecora più affamata: addio barba.",
          "All'allarme {A} grida «è scappata la pecora!» e corre col bastone: nessuno ferma chi la insegue."],
        perde: ["{A} vola via e il gregge invade la farmacia: il comitato del presepe ritira bastone e ruolo."],
        ferito: ["Per fare la statuina davanti a Malumore {A} tiene il bastone alzato ore: il braccio non scende più."],
        male: ["{A} scopre un talento per la zampogna: concerti sotto i portoni e il mantello fa da sacca."]
      } },
    "Mimo": { tag: "",
      giornalista: {
        ok: ["La giornalista si avvicina: {A} costruisce un muro invisibile e lei ci sbatte il naso.",
          "Domanda dopo domanda, {A} risponde a gesti: la giornalista annota «niente» e se ne va."],
        perde: ["La giornalista legge il labiale di {A}, che dice il proprio nome da eroe: spettacolo finito."],
        ferito: ["Per sfuggire alle domande {A} tira una corda invisibile troppo forte e si fa uno stiramento."],
        male: ["La giornalista scrive che i muri di {A} sembrano veri: tournée mondiale, maschera nel baule."]
      },
      sospetto: {
        ok: ["Malumore fa il curioso: {A} lo intrappola in una scatola di vetro finta e lui ci crede davvero.",
          "Suona l'allarme: {A} mima di scendere le scale dietro il muretto e non risale più. Magia."],
        perde: ["Scatta l'allarme e {A} urla «arrivo!»: un mimo che parla, e tutta la piazza ascolta il nome."],
        ferito: ["Scappando da Malumore, {A} inciampa in un gradino vero mentre mima quelli finti: sedere dolente."],
        male: ["{A} scopre che senza dire niente si vive benissimo: il mantello fa da sipario in piazza."]
      } },
    "Cantante di Matrimoni": { tag: "r",
      giornalista: {
        ok: ["{A} dedica alla giornalista una serenata di nove strofe: lei scappa alla terza.",
          "La giornalista si imbuca alle nozze: {A} le lancia il bouquet e lei corre a cercarsi un fidanzato."],
        perde: ["Sull'acuto di {A} saltano i bottoni e sotto lo smoking c'è il costume: scoop tra gli sposi."],
        ferito: ["{A} si infila sotto il tavolo per evitare la giornalista: crolla la torta, panna nelle orecchie."],
        male: ["Tre coppie si innamorano grazie alla voce di {A}: agenda piena fino al 2040, niente più mantello."]
      },
      sospetto: {
        ok: ["Malumore da finto zio chiede una canzone: {A} attacca la tarantella finché lui crolla sul divano.",
          "All'allarme {A} dice «gli sposi vogliono il bis in giardino» e svanisce dietro il gazebo."],
        perde: ["{A} pianta a metà il taglio della torta per volare: la sposa lo dice ai cugini, mai più ingaggi."],
        ferito: ["Per non farsi riconoscere da Malumore {A} canta in falsetto tre ore: voce da citofono rotto."],
        male: ["{A} scopre che alle nozze si mangia sette volte: il mantello diventa un tovagliolo gigante."]
      } },
    "Babbo Natale del Centro Commerciale": { tag: "",
      giornalista: {
        ok: ["La giornalista si siede per la foto: {A} dice «Oh oh oh, sei stata buona?» e lei scappa di corsa.",
          "{A} tira la barba finta sugli occhi e regala un pacco vuoto alla giornalista: lei va via commossa."],
        perde: ["La giornalista tira la barba finta di {A}: sotto c'è la maschera, contratto del centro finito."],
        ferito: ["Per seminare la giornalista {A} si infila nel camino di cartone: barba nera di fuliggine per giorni."],
        male: ["La giornalista racconta che i bambini adorano {A}: contratto fino a Pasqua, basta voli."]
      },
      sospetto: {
        ok: ["Malumore si mette in fila per chiedere un regalo: {A} gli dice che è sulla lista dei cattivi e fugge.",
          "Suona l'allarme: {A} dice «le renne sono in doppia fila!» e sparisce. I bambini capiscono subito."],
        perde: ["Scatta l'allarme e {A} decolla dalla slitta di plastica col cappuccio rosso e la maschera: tutti sanno."],
        ferito: ["Fuggendo da Malumore, {A} scivola sul sacco dei regali e si riempie la barba di coriandoli."],
        male: ["{A} scopre che la merenda con gli elfi è la vita migliore: il mantello diventa sacco dei doni."]
      } },
    "Cosplayer di Supereroi": { tag: "",
      giornalista: {
        ok: ["La giornalista scova il costume: {A} spiega per un'ora gommapiuma e colla a caldo, e lei va.",
          "{A} porta la giornalista alla fiera del fumetto: tra duemila maschere non sa più chi cercare."],
        perde: ["La giornalista tira il costume di {A}: niente cerniere né colla, è quello vero. La fiera lo sa."],
        ferito: ["{A} si lancia in posa eroica per depistare la giornalista: la cartapesta si apre sul sedere."],
        male: ["{A} vince la gara di cosplay col costume vero: premio, selfie e mai più voli sul serio."]
      },
      sospetto: {
        ok: ["Malumore si finge fan e chiede un selfie: {A} lo traveste da banana e lo manda in sfilata.",
          "All'allarme {A} dice «mi si scolla l'elmo!» e corre via col tubetto: nessuno fa domande sulla colla."],
        perde: ["{A} vola davvero sopra la fiera: la giuria squalifica e nessuno crede più che sia finto."],
        ferito: ["{A} si incolla la mantella sulle spalle per fare il finto eroe davanti a Malumore: non si stacca."],
        male: ["{A} scopre la macchina da cucire: d'ora in poi i costumi li fa agli altri, seduti in salotto."]
      } },
    "Sindaco del Paesino": { tag: "",
      giornalista: {
        ok: ["La giornalista fa la domanda: {A} attacca un discorso sulla rotonda e lei si addormenta in piedi.",
          "{A} infila alla giornalista le forbici del taglio del nastro e la porta alla sagra: si scorda tutto."],
        perde: ["La giornalista scova il mantello di {A} sotto la fascia tricolore: il consiglio chiede le dimissioni."],
        ferito: ["Per sfuggire alle domande {A} si nasconde nel tamburo della banda e rimbomba per giorni."],
        male: ["La giornalista elogia la sagra di {A}: il paese la vuole ogni domenica, e i voli finiscono."]
      },
      sospetto: {
        ok: ["Malumore si finge assessore: {A} gli fa firmare cento moduli per il permesso di lamentarsi. Molla.",
          "Suona l'allarme: {A} dice «c'è un nastro da tagliare in frazione» e corre. Nessuno lo può contestare."],
        perde: ["Scatta l'allarme e {A} vola dal balcone del municipio con la fascia: la banda suona il suo nome."],
        ferito: ["Scappando da Malumore, {A} inciampa nel tappeto rosso del comune: fascia strappata e naso blu."],
        male: ["{A} scopre che decidere i fiori delle aiuole è un potere immenso: il mantello va in archivio."]
      } },
    "Amministratore di Condominio": { tag: "",
      giornalista: {
        ok: ["La giornalista insiste: {A} la invita all'assemblea di condominio, e alle due di notte scappa.",
          "{A} chiede alla giornalista se è in regola con le rate del portone: lei se la svigna in silenzio."],
        perde: ["Nel verbale {A} scrive per sbaglio «assente perché volavo»: lo leggono tutti i condomini."],
        ferito: ["{A} si chiude in ascensore per evitare la giornalista: si blocca tre ore e viene il singhiozzo."],
        male: ["Il condominio rielegge {A} all'unanimità: con quaranta famiglie litigiose non c'è tempo per volare."]
      },
      sospetto: {
        ok: ["Malumore si finge inquilino del terzo piano: {A} gli presenta la spesa straordinaria e lui sparisce.",
          "All'allarme {A} dice «piove dal tetto» e sale con la torcia: nessuno si offre di accompagnare."],
        perde: ["{A} salta l'assemblea per volare e i condomini votano la revoca: chiavi e registri restituiti."],
        ferito: ["Per stordire Malumore {A} legge il regolamento a voce alta per ore: mascella indolenzita."],
        male: ["{A} fa approvare il colore delle tende con un voto solo: dopo un trionfo così, basta tetti."]
      } },
    "Disoccupato sul Divano": { tag: "",
      giornalista: {
        ok: ["La giornalista cerca un eroe: {A} apre in pigiama con le briciole addosso. Lei rilegge l'indirizzo e va.",
          "{A} le offre il telecomando e il plaid: lei si siede per la terza serie e non ricorda perché è venuta."],
        perde: ["La giornalista solleva il cuscino di {A}: sotto ci sono maschera e briciole. Segreto finito."],
        ferito: ["Per sfuggire alle domande {A} si infila tra i cuscini e resta col telecomando stampato sulla guancia."],
        male: ["La giornalista propone a {A} di recensire serie tv dal divano: lavoro perfetto, basta tetti."]
      },
      sospetto: {
        ok: ["Malumore si finge esattore: {A} dorme con la bocca aperta, lui ci crede e se ne va in punta di piedi.",
          "Suona l'allarme: {A} dice «ho un colloquio!». Tutti restano così stupiti che nessuno lo segue."],
        perde: ["Scatta l'allarme e {A} si alza per la prima volta in un anno in maschera: tutto il condominio guarda."],
        ferito: ["Fuggendo da Malumore, {A} si trascina il divano con la coperta: colpo alla schiena."],
        male: ["{A} rivede il finale della serie preferita e capisce: il mantello è una splendida coperta."]
      } },
    "Apicoltore": { tag: "",
      giornalista: {
        ok: ["La giornalista si avvicina: {A} apre l'arnia e le api la scortano con garbo fino all'autobus.",
          "{A} regala alla giornalista un barattolo di miele: con le dita appiccicate non riesce più a scrivere."],
        perde: ["La giornalista solleva il velo di {A} e sotto c'è la maschera: due veli, zero segreti."],
        ferito: ["{A} scappa dalla giornalista dimenticando l'arnia aperta: le api seguono e il naso si fa peperone."],
        male: ["L'ape regina si affeziona a {A}: il miele batte la gloria, e tanti saluti ai tetti."]
      },
      sospetto: {
        ok: ["Malumore si finge compratore di miele: {A} soffia l'affumicatore e lui se ne va tossendo e confuso.",
          "All'allarme {A} dice «le api sciamano!» e corre in tuta bianca: nessuno va a controllare da vicino."],
        perde: ["{A} vola via lasciando l'arnia aperta in piazza: multa, sequestro delle api e mestiere finito."],
        ferito: ["{A} cala il velo per non farsi riconoscere da Malumore, ma dentro c'è un'ape: orecchio gonfio."],
        male: ["{A} scopre che smielare è il lavoro più dolce del mondo: da oggi il mantello filtra il miele."]
      } },
    "Domatrice di Pulci": { tag: "",
      giornalista: {
        ok: ["La giornalista si avvicina con la lente: le pulci di {A} le saltano sul collo e lei scappa grattandosi.",
          "{A} le fa guardare il triplo salto mortale: un'ora a fissare il nulla, e la domanda evapora."],
        perde: ["Sotto la lente la giornalista vede una pulce che sventola una mascherina di {A} in miniatura."],
        ferito: ["Per non parlare {A} si mette le pulci nel maglione: prurito che non passa nemmeno di notte."],
        male: ["La giornalista porta il circo in televisione: tournée mondiale, {A} riempie la valigia e molla il mantello."]
      },
      sospetto: {
        ok: ["Malumore si siede in prima fila: {A} fa fare alle pulci il salto della morte dritto nei suoi baffi finti.",
          "All'allarme {A} urla «è scappata Ginetta!» e corre fuori a quattro zampe. Nessuno vuole pestarla."],
        perde: ["{A} fugge all'allarme e lascia aperto il circo: le pulci traslocano sul pubblico, spettacolo vietato."],
        ferito: ["{A} spia Malumore da sotto un tendone grande come un fazzoletto: collo storto per giorni."],
        male: ["La pulce più brava si rompe una zampetta: {A} sta al suo capezzale e il mantello diventa lettino."]
      } },
    "Regina del Burraco": { tag: "",
      giornalista: {
        ok: ["La giornalista disturba la mano di {A}: tre signore del circolo la fissano, e lei esce a marcia indietro.",
          "La giornalista chiede di Malumore: {A} dice «sto chiudendo» e nessuno ha più diritto di parlare."],
        perde: ["La giornalista legge il segnapunti: tra le mani di {A} c'è scritto «salvare città, ore 18»."],
        ferito: ["{A} si alza di scatto per evitare la domanda e si ribalta il tavolo sul piede: torneo da zoppi."],
        male: ["La giornalista titola sul torneo: {A} punta al campionato regionale e il mantello fa da tovaglia verde."]
      },
      sospetto: {
        ok: ["Malumore si siede in coppia con {A} e cala la carta sbagliata: le signore lo inseguono fino al parco.",
          "All'allarme {A} dice «vado a incipriarmi il naso» con dodici carte in mano. Nessuna signora obietta."],
        perde: ["{A} molla il torneo a metà per l'allarme: il circolo ritira la tessera e il soprannome."],
        ferito: ["{A} gioca fino all'alba per trattenere Malumore: vista doppia e tutte le donne di cuori uguali."],
        male: ["{A} fa burraco pulito con due jolly: un momento così non ritorna, meglio ritirarsi sul divano."]
      } },
    "Volantinaio Vestito da Hot Dog": { tag: "",
      giornalista: {
        ok: ["La giornalista interroga mezza piazza e salta {A}: chi cerca un eroe non guarda un wurstel di due metri.",
          "{A} le porge un volantino, poi un altro, poi cento: la giornalista sparisce sotto la pila."],
        perde: ["Il panino di {A} si apre sul più bello: tra pane e senape spunta la calzamaglia, e la giornalista scatta."],
        ferito: ["{A} scappa dalla giornalista, e un bassotto affamato insegue: morso al wurstel, proprio dietro."],
        male: ["La giornalista manda in onda il wurstel che balla: {A} diventa la mascotte della città, a tempo pieno."]
      },
      sospetto: {
        ok: ["Malumore vuole un volantino: {A} gli spruzza la senape di gommapiuma sul naso e lui va a lavarsi.",
          "All'allarme {A} dice «finisco i volantini» e scappa saltellando: un hot dog in fuga non fa notizia."],
        perde: ["{A} si sfila il costume per correre e lo abbandona in piazza: tutti riconoscono chi c'era dentro."],
        ferito: ["Per non farsi vedere da Malumore {A} resta nel panino al sole di agosto: cottura al dente."],
        male: ["Il chiosco offre a {A} il turno fisso con bibita gratis: il mantello diventa la tovaglia."]
      } },
    "Animatrice del Villaggio": { tag: "r",
      giornalista: {
        ok: ["La giornalista apre bocca, {A} grida «trenino!» al microfono: la trascinano in tre giri di piscina.",
          "{A} mette la giornalista a fare acquagym col taccuino in mano: esce senza appunti e senza fiato."],
        perde: ["{A} fa il ballo del tricheco e la maglietta sale: sotto c'è il costume, e la giornalista è in prima fila."],
        ferito: ["Per non rispondere {A} fa venti volte il ballo di gruppo di fila: ginocchia cigolanti."],
        male: ["La giornalista elegge il villaggio il migliore d'Italia: stagione estiva infinita, {A} non va più via."]
      },
      sospetto: {
        ok: ["Malumore si finge turista in vestaglia: {A} lo porta a fare il gioco aperitivo e lui si nasconde in camera.",
          "All'allarme {A} annuncia «caccia al tesoro!» e corre: trenta turisti dietro, nessuno capisce niente."],
        perde: ["{A} lascia il ballo per l'allarme: i turisti fanno sciopero sotto il palco e il villaggio caccia."],
        ferito: ["{A} canta al microfono per coprire la fuga e ci mette troppo cuore: voce da raganella."],
        male: ["Un pensionato vince a bocce per la prima volta e abbraccia {A}: questo è eroismo, e si fa senza mantello."]
      } },
    "Giudice di Talent": { tag: "",
      giornalista: {
        ok: ["Alla prima domanda {A} preme il pulsante rosso: «Per me è un no». La giornalista se ne va a testa bassa.",
          "{A} si gira con la poltrona e resta di spalle: la giornalista parla allo schienale fino a sera."],
        perde: ["La truccatrice toglie il cerone a {A} in diretta e spuntano i segni della maschera: tutti capiscono."],
        ferito: ["{A} fa girare la poltrona come una giostra per non rispondere: mal di mare fino a cena."],
        male: ["La giornalista propone tre talent insieme: con tanti no da dire, {A} non ha più una sera libera."]
      },
      sospetto: {
        ok: ["Malumore si presenta come cantante: {A} gli dice «no» e lui scappa in lacrime a studiare canto.",
          "All'allarme {A} annuncia «pubblicità!» e sparisce: la regia manda gli spot per venti minuti."],
        perde: ["{A} lascia la finale per l'allarme: il microfono resta acceso, si sente tutto e la rete taglia il posto."],
        ferito: ["{A} si butta sotto il bancone per sfuggire a Malumore e centra il pulsante con la fronte: stampo rosso."],
        male: ["Un bambino con l'ocarina commuove {A}: da stasera gira le sagre a cercare talenti, senza mantello."]
      } },
    "Wrestler Mascherato": { tag: "",
      giornalista: {
        ok: ["La giornalista vuole smascherare {A}: sotto la maschera da ring c'è un'altra maschera, e lei si arrende.",
          "La giornalista chiede il nome: {A} urla «Il Ciclone del Condominio!» e la folla copre ogni domanda."],
        perde: ["{A} scambia le maschere in spogliatoio e sale sul ring con quella da eroe: il pubblico fa due più due."],
        ferito: ["Per intimidire la giornalista {A} salta dalle corde a mossa finta, ma il tappeto era vero: schiena a tavola."],
        male: ["La giornalista lancia {A} in un tour di trenta palazzetti: applausi ogni sera, e Malumore chi lo vede?"]
      },
      sospetto: {
        ok: ["Malumore si finge arbitro: {A} gli fa una mossa finta e lui, per la paura, si butta a terra e conta da solo.",
          "All'allarme {A} fa il ruggito del personaggio e scappa dal ring: fa parte del copione."],
        perde: ["{A} lascia il match per l'allarme: il pubblico fischia, e la federazione brucia il nome d'arte."],
        ferito: ["{A} si lascia sollevare in aria da un collega per sembrare al lavoro, e poi cade: fondoschiena piatto."],
        male: ["Il palazzetto intero grida il nome d'arte di {A}: con un tifo così, il mantello va in soffitta."]
      } },
    "Gladiatore per Turisti": { tag: "",
      giornalista: {
        ok: ["La giornalista chiede chi sia l'eroe: {A} le mette l'elmo in testa e le fa pagare la foto.",
          "{A} le punta la spada di plastica e parla solo in latino inventato. La giornalista ringrazia e va."],
        perde: ["Una folata alza il gonnellino di {A}: sotto, la calzamaglia da eroe. La giornalista aveva lo zoom."],
        ferito: ["{A} scappa in sandali sui sampietrini con l'elmo che copre gli occhi: fontanella in pieno stomaco."],
        male: ["La giornalista mette {A} in copertina: comitive da tutto il mondo, e il mantello diventa toga."]
      },
      sospetto: {
        ok: ["Malumore si finge turista tedesco: {A} gli fa trenta foto, sempre una ancora, fino a sera.",
          "All'allarme {A} grida «i leoni!» e corre via con lo scudo: i turisti applaudono, era compreso nel prezzo."],
        perde: ["{A} molla un pullman di turisti a metà foto e vola: nel filmino di tutti si vede tutto."],
        ferito: ["In attesa che Malumore se ne vada, {A} sta in gonnellino al gelo: ginocchia viola."],
        male: ["Un turista lascia a {A} la mancia in pizza: meglio un gonnellino a pancia piena che un mantello."]
      } },
    "Studente Fuori Corso": { tag: "",
      giornalista: {
        ok: ["La giornalista fa domande: {A} le mostra il libretto, undicesimo anno, e lei scappa per pietà.",
          "La giornalista cerca un eroe e vede {A} dormire sul vassoio della mensa: passa oltre."],
        perde: ["La giornalista sfoglia gli appunti di {A}: nessuna lezione, solo disegni di sé con la maschera."],
        ferito: ["{A} finge di studiare davanti alla giornalista per sei ore filate: occhi rossi a fanale."],
        male: ["La giornalista scrive l'inchiesta sui fuori corso: {A} diventa testimonial della mensa e si ferma lì."]
      },
      sospetto: {
        ok: ["Malumore si finge professore: {A} gli porta la tesi di cinquecento pagine e lui fugge dall'appello.",
          "All'allarme {A} dice «ho un esame» e corre fuori: nessuno ci crede, e proprio per questo nessuno ferma."],
        perde: ["{A} molla l'esame per l'allarme proprio mentre stava per passarlo: l'ateneo cancella la matricola."],
        ferito: ["{A} si mette nello scaffale della biblioteca per evitare Malumore: polvere e sternuti a raffica."],
        male: ["{A} dà l'ultimo esame per sbaglio e si laurea: la festa dura un mese e il mantello resta appeso."]
      } },
    "Voce degli Annunci in Stazione": { tag: "r",
      giornalista: {
        ok: ["La giornalista chiede dell'eroe: {A} annuncia il suo treno al binario 14 e lei corre via con la valigia.",
          "{A} copre ogni domanda con «allontanarsi dalla linea gialla»: la giornalista obbedisce fino a casa."],
        perde: ["{A} dimentica il microfono acceso mentre infila la maschera: l'intera stazione sente il nome."],
        ferito: ["{A} urla annunci finti per depistare la giornalista finché la voce finisce: ora parla a fischi."],
        male: ["La giornalista scrive che quella voce calma la gente: {A} finisce in radio la notte, senza mantello."]
      },
      sospetto: {
        ok: ["Malumore si finge viaggiatore: {A} annuncia il suo treno per la Siberia e lui sale a controllare.",
          "All'allarme {A} fa partire un annuncio registrato di quaranta minuti e sgattaiola via."],
        perde: ["Malumore chiede un'informazione a {A} e riconosce la voce che gli urlava «fermo!» dai tetti."],
        ferito: ["{A} si nasconde da Malumore dentro un carrello dei bagagli, che parte in discesa: ossa frullate."],
        male: ["{A} annuncia un treno in orario e la folla piange di gioia: un successo così vale più di un mantello."]
      } },
    "Ballerina di Flamenco": { tag: "r",
      giornalista: {
        ok: ["La giornalista fa domande: {A} batte i tacchi a ogni sillaba finché lei grida «basta» e se ne va.",
          "{A} nasconde il costume sotto le balze e la giornalista cerca tra i volant per un'ora, poi rinuncia."],
        perde: ["In una giravolta la gonna di {A} si alza e sotto c'è la calzamaglia: olé, e foto in prima pagina."],
        ferito: ["{A} sbatte i tacchi per coprire le domande fino a sfinimento: piante dei piedi in fiamme."],
        male: ["La giornalista propone un tour in Andalusia: {A} parte col ventaglio e senza il mantello."]
      },
      sospetto: {
        ok: ["Malumore si finge chitarrista stonato: {A} gli dà un colpo di ventaglio sulle corde e lui scappa.",
          "All'allarme {A} fa una giravolta finale dietro le quinte, e nel fruscio delle balze non c'è più."],
        perde: ["{A} fugge dal tablao a metà numero con le nacchere in tasca: la sala è furiosa e il contratto finisce."],
        ferito: ["{A} balla senza sosta per tenere Malumore incollato alla sedia: caviglie a salsiccia."],
        male: ["Malumore grida «olé!» e si innamora del ballo: {A} lo tiene in platea ogni sera, e la città respira."]
      } },
    "Poeta Incompreso": { tag: "",
      giornalista: {
        ok: ["La giornalista fa una domanda: {A} risponde in ottocento rime. Alla terza strofa lei corre via.",
          "{A} le dedica un'ode al suo microfono: la giornalista spegne tutto e finge una telefonata."],
        perde: ["Nel quaderno di {A} la giornalista legge «Io, di notte, mascherina»: per una volta capisce la poesia."],
        ferito: ["{A} declama fuggendo senza guardare, la sciarpa si impiglia in un cancello: collo da tartaruga."],
        male: ["La giornalista pubblica i versi e li comprano in due: per {A} è un trionfo, ora vive di sonetti."]
      },
      sospetto: {
        ok: ["Malumore si finge editore: {A} gli legge il poema intero e lui firma qualsiasi cosa pur di andarsene.",
          "All'allarme {A} grida «l'ispirazione!» ed esce a sciarpa spiegata. Nessuno insegue un'ispirazione."],
        perde: ["{A} fugge a metà reading e dimentica il quaderno: la bozza dice chi c'è sotto la maschera."],
        ferito: ["{A} recita per trattenere Malumore tre ore senza bere: gola che gratta come carta vetrata."],
        male: ["Malumore piange a un sonetto e ne vuole un altro ogni giorno: {A} fa il poeta di corte, basta mantello."]
      } },
    "Inventore di Cose Inutili": { tag: "",
      giornalista: {
        ok: ["La giornalista nota il mantello: {A} dice «è un prototipo di tenda da doccia» e le regala il modello.",
          "{A} accende il cucchiaio con la ventola: la giornalista si prende il brodo in faccia e va a cambiarsi."],
        perde: ["La giornalista legge sul tavolo il brevetto firmato {A}: «cabina per cambiarsi e volare in tre secondi»."],
        ferito: ["{A} fa esplodere i coriandoli per distrarla: ne ha in gola, nelle orecchie, ovunque."],
        male: ["La giornalista presenta in tv l'ombrello che piove: un'azienda lo compra a pallet, {A} è a posto a vita."]
      },
      sospetto: {
        ok: ["Malumore si finge investitore: {A} gli allaccia le scarpe automatiche e lui parte dritto oltre il confine.",
          "All'allarme {A} dice «la macchina delle bolle è impazzita!» ed esce correndo. Nessuno vuole vederla."],
        perde: ["{A} fugge lasciando accesa la macchina delle uova: trecento frittate sul muro e il garage è sfrattato."],
        ferito: ["{A} prova il cappello che dà buffetti, per fingersi al lavoro davanti a Malumore: guance gonfie."],
        male: ["{A} inventa il divano che gratta la schiena da solo: ci si sdraia e il mantello resta dov'è."]
      } },
    "Imbucato ai Matrimoni": { tag: "",
      giornalista: {
        ok: ["La giornalista chiede chi sia: «Parente dello sposo», dice {A}, e la trascina nel trenino.",
          "{A} le mette in mano il microfono per il brindisi: la giornalista deve improvvisare davanti a duecento."],
        perde: ["La giornalista guarda le foto del matrimonio: dietro gli sposi {A} si sta mettendo la maschera."],
        ferito: ["{A} si nasconde dalla giornalista sotto il tavolo della torta: tre piani di panna in testa."],
        male: ["La giornalista presenta a {A} una wedding planner: trecento inviti veri l'anno, chi ha più tempo di volare?"]
      },
      sospetto: {
        ok: ["Malumore si finge cameriere: {A} si alza e brinda a lui, e tutti lo abbracciano fino a soffocarlo.",
          "All'allarme {A} grida «lancio del bouquet!» e nella mischia scivola via senza farsi notare."],
        perde: ["{A} vola via al taglio della torta: lo sposo fa l'appello e nessun tavolo ha mai avuto quel parente."],
        ferito: ["Per non dare nell'occhio a Malumore {A} balla ogni liscio con ogni zia: piedi gonfi come panettoni."],
        male: ["La zia della sposa prende in simpatia {A}: pranzo da lei ogni domenica, mantello usato come tovagliolo."]
      } },
    "Cacciatore di Fantasmi": { tag: "",
      giornalista: {
        ok: ["La giornalista pedina {A} di notte: sente catene, vede un lenzuolo muoversi e scappa senza taccuino.",
          "La giornalista fa domande: {A} le punta la torcia e sussurra «dietro di lei». Non si volta, fugge."],
        perde: ["La giornalista apre lo zaino strano di {A}: dentro niente spettri, solo calzamaglia e maschera."],
        ferito: ["{A} si chiude in soffitta per evitare la giornalista e cammina sul rastrello: manico in faccia."],
        male: ["La giornalista chiede di {A} a un castello infestato: c'è lavoro per trent'anni, mantello in cantina."]
      },
      sospetto: {
        ok: ["Malumore si finge fantasma con un lenzuolo: {A} lo aspira con l'aspirapolvere e gli resta solo la testa.",
          "All'allarme {A} dice «l'ectoplasma!» e corre fuori con lo zaino. Nessuno fa domande a uno così."],
        perde: ["{A} fugge lasciando l'aspirapolvere acceso nella sala del sindaco: aspira la parrucca, contratto finito."],
        ferito: ["{A} si avvolge nelle catene per fingersi spettro davanti a Malumore e non le scioglie più per ore."],
        male: ["{A} incontra un fantasma vero che gioca a carte e si siede: partita infinita, niente più mantello."]
      } },
    "Sonnambulo": { tag: "",
      giornalista: {
        ok: ["La cronista trova {A} sul tetto in costume: braccia tese, occhi chiusi, russa. «Mai svegliare», e se ne va.",
          "La giornalista chiede di ieri notte: {A} le cammina incontro in pigiama, braccia avanti, finché lei arretra."],
        perde: ["La cronista accende la torcia in piena notte: {A} si sveglia di botto col mantello addosso, sul campanile."],
        ferito: ["{A} finge il sonno per non rispondere e va dritto in un palo: fronte a timbro."],
        male: ["{A} recita il sonno così bene che si addormenta davvero: sogni splendidi, e il mantello fa da lenzuolo."]
      },
      sospetto: {
        ok: ["Malumore, col berretto da notte sopra i baffi finti, controlla: {A} gli sbadiglia addosso e lui si assopisce.",
          "Allarme nel cuore della notte: {A} esce a braccia tese, «sto dormendo», e va dritto a salvare la città."],
        perde: ["{A} si alza per l'allarme lasciando il mantello sul cuscino per sbaglio: la zia in visita capisce tutto."],
        ferito: ["Per non tradirsi davanti a Malumore {A} dorme in piedi tutta la notte: collo storto."],
        male: ["{A} scopre che nessuno salva la città meglio dal letto: il mantello diventa copriletto, con orlo."]
      } },
    "Cavia per Creme di Bellezza": { tag: "",
      giornalista: {
        ok: ["La cronista mostra la foto dell'eroe: {A} oggi ha la faccia verde pistacchio, e nessun confronto regge.",
          "{A} si ritrova un brufolo blu sul naso: la giornalista non stacca gli occhi e scorda la domanda."],
        perde: ["La crema verde di {A} si scioglie sotto i riflettori: sotto c'è la faccia vera, e in tasca la maschera."],
        ferito: ["{A} si inventa lì per lì una crema antigiornalista e la prova su di sé: prurito da formicaio."],
        male: ["La crema regala a {A} un viso di velluto: ore allo specchio a salutarsi, e il mantello resta al gancio."]
      },
      sospetto: {
        ok: ["Malumore, finto dermatologo coi baffi di ovatta, becca da {A} la crema arancio e scappa fosforescente.",
          "Allarme! {A} dice «ho il prurito sperimentale», esce saltellando e nessuno vuole avvicinarsi."],
        perde: ["{A} corre all'allarme con la crema fosforescente: una scia luminosa porta dritta dal cielo al laboratorio."],
        ferito: ["{A} prova la lozione nuova davanti a Malumore per fare scena: guance gonfie come focacce."],
        male: ["Una maschera al cetriolo dà a {A} un sonno da ghiro: tre giorni filati, col mantello come coperta."]
      } },
    "Sbandieratore": { tag: "r",
      giornalista: {
        ok: ["Appena la cronista si avvicina, {A} fa girare la bandiera: lei si avvolge dentro come un salame.",
          "{A} chiama i tamburini: a ogni domanda parte un rullo, e la giornalista legge solo il labiale."],
        perde: ["La bandiera di {A} resta sul lampione: nel salire a prenderla la casacca si strappa e spunta il costume."],
        ferito: ["{A} lancia la bandiera in alto per distrarre la cronista e la riprende col naso."],
        male: ["Il corteo vince il Palio grazie a {A}: si festeggia fino a ottobre, e il mantello diventa gonfalone."]
      },
      sospetto: {
        ok: ["Con l'elmo di latta, Malumore vuole sfilare: {A} gli avvolge la bandiera addosso come un involtino.",
          "Allarme! {A} lancia la bandiera in cielo, tutti guardano su, e quando ricade sul selciato la piazza è vuota."],
        perde: ["{A} corre via in mantello col simbolo della contrada: tutta la contrada riconosce la corsa a papera."],
        ferito: ["Davanti a Malumore {A} fa tre giri di bandiera dietro la schiena: braccio a elica tutta la sera."],
        male: ["{A} lancia il mantello al posto della bandiera: un bis dopo l'altro, e ormai è il numero del corteo."]
      } },
    "Tifoso in Prima Fila": { tag: "r",
      giornalista: {
        ok: ["La cronista fa la domanda, {A} attacca il coro col tamburo: la curva canta, lei pure.",
          "Con la faccia a strisce {A} è irriconoscibile: la giornalista passa oltre e intervista la mascotte."],
        perde: ["Il sudore scioglie il colore sul viso di {A} sul maxischermo: sotto c'è la mascherina dell'eroe."],
        ferito: ["{A} urla «forza!» in faccia alla cronista per scacciarla e resta senza un filo di voce."],
        male: ["La squadra del cuore arriva in finale: {A} resta a soffrire in curva, col mantello come bandiera."]
      },
      sospetto: {
        ok: ["Con la sciarpa sbagliata Malumore si finge tifoso: {A} fa un coro contro e la curva lo accompagna fuori.",
          "Allarme! {A} porta sfortuna, lo sanno tutti: annuncia «vado al bar» e la curva applaude."],
        perde: ["{A} scatta in mantello col numero sulla schiena nella ripresa in diretta: la curva canta il nome."],
        ferito: ["{A} batte il tamburo due ore davanti a Malumore: braccia di ricotta."],
        male: ["La squadra vince il derby con {A} in piazza: si festeggia finché il mantello resta appeso a un lampione."]
      } },
    "Imitatore": { tag: "",
      giornalista: {
        ok: ["La cronista fa la domanda, e {A} gliela rifà con la sua stessa voce. Lei risponde a se stessa per un'ora.",
          "Al citofono {A} imita il direttore del giornale: «Basta eroi, vai a intervistare le zucche». Parte."],
        perde: ["A forza di voci {A} non ricorda più la propria e parla con quella dell'eroe: la registrazione fa il giro."],
        ferito: ["{A} prova il verso del gallo per scacciare la cronista: gola raschiata, voce da cancello."],
        male: ["{A} fa dodici voci alla radio e la città ride ogni sera: l'eroe ormai esiste solo nelle imitazioni."]
      },
      sospetto: {
        ok: ["Malumore, con la barba storta, chiede dell'eroe: {A} risponde con la voce della sua mamma, e lui corre a casa.",
          "Allarme! {A} registra «un attimo, sono in bagno», lascia il nastro a ripetersi dietro la porta e vola via."],
        perde: ["{A} corre all'allarme e grida «arrivo!» con la voce sbagliata, quella vera dell'eroe: la riconoscono tutti."],
        ferito: ["{A} fa il verso della sirena per confondere Malumore per mezz'ora: raucedine da foca."],
        male: ["{A} imita così bene l'eroe alle feste, tra torte e applausi, che il mantello vero non lo mette più."]
      } },
    "Campione di Ping Pong": { tag: "",
      giornalista: {
        ok: ["Ogni domanda della cronista {A} la rimanda con un colpo secco: «Lei chi è?», e via. Vince 21 a 0.",
          "La giornalista segue la pallina che {A} fa rimbalzare sul microfono: tic toc, e si addormenta."],
        perde: ["{A} schiaccia così forte che la maglietta sale e scopre il costume: telecamere sul punto decisivo."],
        ferito: ["{A} scappa dalla giornalista saltando il tavolo: rete negli stinchi, ginocchia a righe."],
        male: ["Un nonno imbattuto sfida {A} al circolo: siamo alla rivincita numero 312, la città si arrangi."]
      },
      sospetto: {
        ok: ["Coi pantaloncini sopra la giacca Malumore si finge campione: {A} gli fa raccogliere palline fino a sera.",
          "Allarme! {A} manda la pallina nel cortile, «vado io», e sparisce col passo del tergicristallo."],
        perde: ["{A} corre all'allarme con la paletta infilata nella cintura da eroe: c'è inciso il nome, bello grande."],
        ferito: ["{A} palleggia contro il muro per ore sotto gli occhi di Malumore: spalla in sciopero."],
        male: ["{A} gioca contro il gatto: la pallina va sotto il letto, ci si infila a cercarla e ci si addormenta. Pace."]
      } },
    "Attore di Soap Opera": { tag: "",
      giornalista: {
        ok: ["«Chi sono? Non ricordo!» recita {A} con una pausa di venti secondi: la cronista si commuove e desiste.",
          "La giornalista mostra la foto: {A} annuncia «è il mio gemello segreto!» e lei corre a cercare il secondo."],
        perde: ["{A} si toglie il parrucchino per un colpo di scena: sotto c'è la maschera dell'eroe, in diretta."],
        ferito: ["Per il gran finale {A} sviene davanti al microfono e manca il divano: osso sacro indolenzito."],
        male: ["La giornalista scopre che {A} sa piangere a comando: contratto per mille puntate, e il mantello è finito."]
      },
      sospetto: {
        ok: ["Malumore, baffo da terza puntata, piomba sul set: {A} gli urla «sei mio padre!» e lui sviene.",
          "Sirena! {A} dichiara di avere l'amnesia, si alza ed esce. Nessuno si stupisce: succede ogni martedì."],
        perde: ["{A} fugge in mantello prima del ciak: la scena finisce in onda, e la città fa fermo immagine."],
        ferito: ["Davanti a Malumore {A} si dà uno schiaffo drammatico da copione: guancia da pomodoro."],
        male: ["Il copione manda {A} a letto per tre mesi di convalescenza: lettino così comodo che gli eroi aspettano."]
      } },
    "Modello per Cataloghi di Pigiami": { tag: "",
      giornalista: {
        ok: ["La cronista arriva: {A} posa col cuscino e il sorriso fisso, e lei comincia a sbadigliare.",
          "La giornalista mostra la foto dell'eroe: {A} le sfoglia il catalogo pagina per pagina. Lei russa."],
        perde: ["Sul nuovo catalogo il costume di {A} spunta da sotto il pigiama a orsetti: in edicola lo vedono."],
        ferito: ["{A} fugge dalla giornalista in pantofole di peluche sul marciapiede: scivolata sul sedere."],
        male: ["{A} mostra alla cronista come si sbadiglia in posa e ci casca davvero: sveglia prevista per primavera."]
      },
      sospetto: {
        ok: ["Con un baffo sopra la mascherina da notte Malumore controlla: {A} fa la posa del sonno e lui crolla.",
          "Allarme! {A} annuncia «servizio in pigiama sul tetto» e va. Chi fa domande a un pigiama?"],
        perde: ["{A} corre in mantello sopra il pigiama col codice del catalogo: cercarlo è un attimo."],
        ferito: ["{A} resta in posa col sorriso fisso davanti a Malumore per due ore: guance incantate."],
        male: ["Al servizio fotografico c'è un letto vero, a tre piazze: {A} ci entra, e il mantello diventa federa."]
      } },
    "Uomo Cannone del Circo": { tag: "r",
      giornalista: {
        ok: ["La cronista si sporge nel cannone col microfono: {A} dà fuoco e lei atterra sul tendone. ¦ Che scoop.",
          "Rullo di tamburi! {A} si spara oltre il tendone a metà domanda e atterra nel furgone dei panini."],
        perde: ["{A} atterra di testa nella rete col casco sfilato: la cronista vede la maschera a un palmo."],
        ferito: ["{A} si spara via dalla giornalista con la mira sbagliata: piatto contro il tendone, naso schiacciato."],
        male: ["A forza di lanci perfetti {A} diventa la stella del circo: il mantello va sul tendone, a mo' di bandiera."]
      },
      sospetto: {
        ok: ["Malumore si finge assistente col costume da clown: {A} lo mette nel cannone, puntato verso casa sua.",
          "Allarme! {A} entra nel cannone, botto, sparisce nel cielo: il pubblico applaude e nessuno si insospettisce."],
        perde: ["{A} parte per l'allarme col cannone puntato in piazza: atterra in municipio in tuta, col nome sul petto."],
        ferito: ["Per convincere Malumore di essere al lavoro {A} fa sette lanci: orecchie che fischiano dal botto."],
        male: ["{A} atterra in un pagliaio soffice, c'è profumo di fieno, e non si rialza: il mantello fa da coperta."]
      } },
    "Assaggiatore di Gelati": { tag: "",
      giornalista: {
        ok: ["La cronista chiede, {A} tira fuori la lingua color puffo e risponde solo «fragola». Lei si arrende.",
          "{A} le porge quaranta coppette, «devo finirle, mi aiuta?»: a metà la giornalista ha il freddo alla testa."],
        perde: ["{A} scrive sul taccuino dei gusti «pistacchio e identità segreta»: la cronista legge la riga."],
        ferito: ["Per non rispondere {A} si ficca in bocca un cucchiaio gigante: mal di testa da ghiacciaio."],
        male: ["La giornalista sfida {A} a una coppa di sette piani: al quinto si perde la voglia di volare, e di alzarsi."]
      },
      sospetto: {
        ok: ["Con un naso di cialda Malumore si finge gelataio: {A} gli dice che il suo limone sa di calzino. Piange.",
          "Allarme! {A} annuncia «si sta sciogliendo il pistacchio!» e corre in cella, poi esce sul retro."],
        perde: ["{A} corre all'allarme e lascia il costume nella cella dei gelati: lo servono in vetrina, tra menta e limone."],
        ferito: ["{A} lecca per finta, poi sul serio, una pila di coni davanti a Malumore: lingua di ghiaccio."],
        male: ["Il gusto pane e marmellata strega {A}: un cono dopo l'altro sulla panchina, mantello come tovagliolo."]
      } },
    "Collezionista di Gnomi da Giardino": { tag: "",
      giornalista: {
        ok: ["La giornalista chiede dell'eroe: {A} le presenta lo gnomo numero uno. Al numero cinquanta lei si scusa e va.",
          "In mezzo a trecento gnomi {A} fa la posa col berretto rosso: la cronista scatta, saluta e passa oltre."],
        perde: ["Uno gnomo di {A} porta una piccola maschera identica: la cronista la ingrandisce e confronta."],
        ferito: ["{A} si nasconde dalla cronista tra gli gnomi e si siede su quello con la carriola: fondoschiena dolente."],
        male: ["Arriva lo gnomo trecentouno, col mantellino: {A} gli regala il proprio e si siede a guardarlo."]
      },
      sospetto: {
        ok: ["Malumore si mimetizza col berretto rosso e la barba di cotone: {A} lo innaffia, e lui starnutisce via.",
          "Allarme! {A} lascia al suo posto uno gnomo grande come un bambino, con gli occhiali, ed esce dal cancelletto."],
        perde: ["{A} scavalca la siepe in mantello travolgendo trenta gnomi: il vicinato accorre e vede tutto."],
        ferito: ["{A} resta immobile tra gli gnomi davanti a Malumore tutta la mattina: scottatura a forma di cappuccio."],
        male: ["Uno gnomo in saldo a mille chilometri: {A} parte in roulotte, e l'eroe resta a casa sull'attaccapanni."]
      } },
    "Mago da Crociera": { tag: "",
      giornalista: {
        ok: ["La cronista domanda, {A} le fa uscire un coniglio dal microfono: intervista a una bestiola muta.",
          "«Sparisco!» annuncia {A}, e va dietro il sipario di bordo. La giornalista cerca per tutta la nave."],
        perde: ["{A} si leva il cilindro per un inchino e ne cade la maschera dell'eroe, davanti a trecento turisti."],
        ferito: ["{A} scompare dalla cronista nella cassa a doppio fondo, che si incastra: schiena a fisarmonica."],
        male: ["La nave passa sulle isole: {A} fa giochi di carte al tramonto, e il mantello fa da tovaglia verde."]
      },
      sospetto: {
        ok: ["Con un turbante di asciugamani, Malumore si finge volontario: {A} lo taglia in due coi fazzoletti. Scappa.",
          "Allarme! {A} agita la bacchetta, fumo, «ta-da!», e sul palco resta solo una colomba."],
        perde: ["Per fare in fretta {A} usa la cassa magica: si riapre in mezzo al salone, col costume già addosso."],
        ferito: ["{A} tira fuori mille foulard dalla manica per distrarre Malumore: braccio intrecciato."],
        male: ["Il coniglio di {A} fa dodici piccoli nel mantello: tra carote e biberon non resta tempo per gli eroi."]
      } },
    "Allevatore di Lumache": { tag: "",
      giornalista: {
        ok: ["La cronista chiede il nome: {A} risponde alla velocità delle lumache, e al secondo giorno lei molla.",
          "Le lumache di {A} scalano la giornalista e la riempiono di bava: registratore muto, intervista finita."],
        perde: ["La cronista segue la scia di bava fino al cassetto di {A}: dentro c'è il costume, lucidissimo."],
        ferito: ["{A} scappa dalla giornalista e scivola sulla bava: schiena a terra per la figuraccia."],
        male: ["La lumaca di {A} vince il Gran Premio e si addormenta sul mantello: guai a chi prova a sfilarlo."]
      },
      sospetto: {
        ok: ["Malumore si traveste da lattuga gigante: {A} libera le lumache e lui perde le foglie scappando.",
          "Allarme! {A} annuncia «evasione in serra!», tre metri all'ora, e esce a inseguirle. Ci vorrà molto."],
        perde: ["{A} corre via in mantello e lascia il cancello aperto: le lumache disegnano il nome dell'eroe sul muro."],
        ferito: ["Per annoiare Malumore {A} segue le lumache in ginocchio tutto il pomeriggio: gambe bloccate a squadra."],
        male: ["{A} fissa una lumaca che scala un gambo per tre ore e perde la fretta: le imprese possono aspettare."]
      } },
    "Naufrago di un Reality": { tag: "",
      giornalista: {
        ok: ["La cronista chiede dell'eroe: {A} corre nel confessionale e parla di cocco per tre ore. Lei molla.",
          "{A} nomina la giornalista per l'eliminazione: il pubblico vota, e lei esce dall'isola in gommone."],
        perde: ["Nella notte la telecamera a infrarossi inquadra {A} che si cuce la maschera: tutta l'Italia guarda."],
        ferito: ["{A} si arrampica sulla palma per evitare la cronista e un cocco risponde in testa."],
        male: ["Il pubblico vota {A} al trono dell'isola: foglie di palma, amaca, cocco fresco. Chi torna in città?"]
      },
      sospetto: {
        ok: ["Con una foglia di fico sul naso Malumore si finge concorrente: {A} lo nomina e la tribù lo caccia.",
          "Allarme! {A} annuncia «ho fame, vado a pesca», e la regia non sa più dove inquadrare."],
        perde: ["{A} scappa dal set in mantello: il montaggio lo manda in prima serata col nome sotto."],
        ferito: ["{A} mangia solo cocco per due giorni davanti a Malumore: pancia che fa glu glu."],
        male: ["{A} scopre che l'isola di cartone ha il mare vero a fianco: un'amaca, e del mantello non si parla più."]
      } },
    "Arrotino col Megafono": { tag: "r",
      giornalista: {
        ok: ["La cronista domanda, {A} attacca «Donne, è arrivato l'arrotino!»: resta solo il megafono in onda.",
          "{A} propone alla cronista di affilarle pure le forbici, col megafono: lei firma una liberatoria e fugge."],
        perde: ["{A} dimentica il megafono acceso mentre infila la maschera: tutto il quartiere sente il nome."],
        ferito: ["{A} urla nel megafono per coprire la cronista con la cornetta sull'orecchio: timpani a tamburo."],
        male: ["{A} aggiusta un ombrello alla cronista, poi alla via: ora il mantello serve a lucidare le forbici."]
      },
      sospetto: {
        ok: ["Malumore, in vestaglia e bigodini, porta un mestolo da affilare: {A} alza il megafono e lui scappa.",
          "Allarme! {A} lascia il disco «arrotino» in loop sul furgoncino che va piano da solo e sparisce dal retro."],
        perde: ["Il furgoncino di {A} gira col portellone spalancato, e il costume sventola dal megafono: tutti vedono."],
        ferito: ["Per convincere Malumore {A} arrota lame tre ore di fila: polsi che scattano da soli."],
        male: ["Andare a passo d'uomo col furgone, salutando tutti, piace a {A} più del volo: mantello sul sedile."]
      } },
    "Barzellettiere da Bar": { tag: "",
      giornalista: {
        ok: ["«Sei tu l'eroe?» «Sì» risponde {A}: la cronista ride un quarto d'ora e se ne va convinta di no.",
          "{A} attacca la storia del fantasma formaggino per la settima volta: la giornalista paga il conto e scappa."],
        perde: ["La cronista ride, poi legge il costume che {A} usa come grembiule del bar: fine dello scherzo."],
        ferito: ["{A} ride della propria battuta per seminare la cronista e si strozza con una nocciolina."],
        male: ["La cronista ride così tanto che {A} giura di raccontarle tutte: sono undicimila, addio imprese."]
      },
      sospetto: {
        ok: ["Malumore si finge avventore col naso di gomma: {A} attacca la storia infinita e lui fugge al secondo atto.",
          "Allarme! {A} dice «vado a salvare la città» ridendo: nessuno crede, e la sedia resta lì, tranquilla."],
        perde: ["{A} esce in mantello gridando «stavolta è vero!»: il bar intero va a vedere, ed è vero."],
        ferito: ["{A} racconta venti barzellette di fila a Malumore per trattenerlo: gola di cartavetro."],
        male: ["Il bar dedica a {A} il tavolino in fondo, con tanto di targa: un monumento così non si lascia mai vuoto."]
      } }
  },

  // ---------------- quando il posto è vuoto ----------------
  senza: {
    attacco: {
      ok: ["Malumore attacca e {A} non ha poteri: suona al citofono del suo macchinario. «Pubblicità». Se ne vanno.",
        "Niente poteri: {A} sposta un cartello stradale e i tirapiedi seguono la deviazione fino al mare.",
        "{A} non ha poteri, ma ha un fischietto e la voce da vigile. I tirapiedi accostano e spengono il motore.",
        "Senza poteri, {A} fa solo la domanda giusta: «Avete il permesso?». I tirapiedi tornano a prenderlo."],
      ferito: ["{A} si lancia dal muretto col mantello al vento. Il muretto è alto mezzo metro: caviglia offesa.",
        "Senza poteri, {A} ferma il macchinario coi freni a mano: i propri. Suole finite, dita fumanti.",
        "{A} fa una comparsa da supereroe dalla porta girevole. Tre giri completi: ora cammina in tondo.",
        "{A} strappa la camicia per mostrare la S. Sotto c'è la maglia della salute: raffreddore."]
    },
    robot: {
      ok: ["{A} non ha poteri, ma trova la spina del robot dietro l'edicola. ¦ Era pure in una ciabatta.",
        "Il robot chiede a {A} la strada per il municipio. Senza poteri, ma con molta calma, si sbaglia apposta.",
        "{A} mette un tappetino «Pulirsi i piedi» davanti al robot. Il robot è educato: ci resta due ore.",
        "Senza poteri, {A} attacca al robot un foglio: «Guasto». I tirapiedi leggono e chiamano l'assistenza."],
      ferito: ["{A} si aggrappa al ditone del robot per fermarlo. Fa quattro isolati e perde le suole e un po' di dignità.",
        "{A} urla al robot «Combatti!» con tale impegno che la voce se ne va. Ora comunica a cartelli.",
        "Il robot starnutisce olio su {A}. Il costume adesso scivola giù dalle sedie.",
        "{A} dà un calcio al robot. Il robot non se ne accorge, l'alluce sì. ¦ Per giorni."],
      male: ["Il robot si inchina a {A} e chiede un autografo. Meglio smettere al massimo della gloria: mantello appeso.",
        "{A} guarda il robot, guarda le proprie mani vuote, guarda il bar. Entra al bar: il mantello resta fuori.",
        "{A} scopre che il robot cerca un tecnico: contratto, ferie, buoni pasto. Il mantello diventa un grembiule.",
        "Il robot passa e fa solo ombra a {A}, che si rilassa come mai in vita. Da oggi: sdraio, niente mantello."]
    },
    rapina: {
      ok: ["Nessuno al fianco di {A}, ma il gioielliere ha appena lucidato il pavimento. I tirapiedi escono in scivolata.",
        "{A} si mette in coda dietro ai rapinatori e tossisce. A disagio, i tirapiedi rimettono tutto a posto.",
        "Senza spalla, {A} parla con sé facendo due voci. I tirapiedi credono all'agguato e mollano i sacchi.",
        "{A} chiude la porta della banca e gira il cartello: «Torno subito». I rapinatori aspettano. E aspettano."],
      ferito: ["{A} vuole coprire l'entrata e l'uscita, ma ha due gambe sole: spaccata completa, stiramento completo.",
        "Nessuno avvisa {A} della porta a vetri. Pulitissima. ¦ Naso piatto, applausi.",
        "{A} regge da un capo la rete e dall'altro non c'è nessuno. Nella rete finisce solo il mantello, a brandelli.",
        "{A} rincorre i tirapiedi coi sacchi per tutto il centro. Li raggiunge il fiatone, che poi non passa più."],
      male: ["{A} entra in banca per la rapina e ne esce con un mutuo. Adesso serve uno stipendio: mantello nell'armadio.",
        "Dopo la rapina la pasticceria offre a {A} un posto da assaggiatore. Certe chiamate vengono prima della città.",
        "Nessuno porta il costume di {A} in tintoria: nella rapina si presenta in accappatoio. Carriera finita lì.",
        "{A} chiede aiuto al pubblico, il pubblico chiede il bis: ora fa teatro, tre repliche a sera, senza mantello."]
    },
    trappola: {
      ok: ["{A} è nella gabbia di Malumore e nessuno arriva. Poi prova la porta: si apriva tirando. ¦ E sta benissimo.",
        "La trappola parla: «Dica la parola d'ordine». {A} prova «per favore». Era quella. Fuori, in gran forma.",
        "Nessuno viene a liberare {A}, ma la trappola è a gettone. Scade il tempo e si apre da sola. ¦ Grazie e arrivederci.",
        "{A} si addormenta nella rete di Malumore: era un'amaca perfetta. Al risveglio schiena nuova e nodo sciolto."],
      ferito: ["{A} esce dalla trappola di colla con uno strattone. La colla si tiene mezzo costume. ¦ Quello davanti.",
        "Nella cella c'è solo la musica d'attesa. {A} esce dopo sei ore e ormai parla a tempo di flauto di Pan.",
        "{A} esce dal condotto d'aria. Il costume invece resta impigliato al secondo gomito: arriva a casa in polvere.",
        "La stanza si stringe, {A} esce appena in tempo. Il mantello no: adesso è un fazzoletto da taschino."],
      male: ["La cella di Malumore ha il divano, la coperta e il silenzio. {A} chiede l'affitto: basta tetti, basta vento.",
        "Nessuno arriva, così {A} arreda la trappola: due piante, un tappeto. Ora la affitta ai turisti. ¦ Mantello usato come tenda.",
        "{A} esce dalla trappola facendo la maglia con la rete. Viene benissimo: apre una merceria e saluta la città.",
        "{A} aspetta leggendo il contratto della trappola. Che passione: da oggi studia legge, niente più mantello."]
    },
    caccia: {
      ok: ["I droni cercano {A}, che non ha un covo. Si siede al bar col giornale aperto: nessuno guarda chi legge.",
        "Senza covo, {A} si mette in fila alle poste. I droni aspettano fuori. Si scaricano prima loro.",
        "{A} si infila in un matrimonio e balla con la zia dello sposo. I droni filmano la torta e se ne vanno.",
        "Senza un covo, {A} cammina sotto un ombrello rosso. Dall'alto i droni vedono solo un pomodoro."],
      ferito: ["{A} si nasconde dai droni dentro una siepe. Funziona. Era una rosa: il costume adesso è un colino.",
        "Senza covo, {A} resta dietro un palo per nove ore, di profilo. I droni passano, il torcicollo rimane.",
        "{A} si tuffa nella fontana per sfuggire ai droni. Riemerge con tre monete, un raffreddore e un desiderio.",
        "{A} si finge un manichino in vetrina. I droni ci cascano, la commessa pure: ora il collo è pieno di spilli."],
      male: ["I droni inseguono {A} fino a un paesino senza segnale. Aria buona, polenta: il mantello diventa tovaglia.",
        "Per seminare i droni {A} sale su un autobus a caso. Capolinea: mare. E chi torna più a fare l'eroe?",
        "I droni fotografano {A} mentre dorme su una panchina. La foto fa il giro della città: mantello appeso.",
        "{A} si nasconde in un coro di montagna e scopre di avere una gran voce. Da oggi solo concerti."]
    },
    assalto: {
      ok: ["I tirapiedi vogliono assaltare il covo di {A}, che non esiste. Lo cercano da stamattina, con molto impegno.",
        "{A} non ha un covo e i tirapiedi non hanno un indirizzo. Suonano a tutti: li sistema il terzo piano.",
        "Arrivano i tirapiedi e {A}, senza covo, è già in strada: «È appena passato di là!». Ringraziano e corrono.",
        "Senza un covo, {A} vende ai tirapiedi un biglietto per la visita guidata del covo. ¦ Parte domani."],
      ferito: ["Niente covo, niente porta: {A} fa la porta. I tirapiedi bussano tre volte, sulla fronte.",
        "{A} si barrica dietro un tavolino da campeggio, che si chiude come un libro. ¦ La schiena ha preso la piega.",
        "Senza covo, {A} scappa per i tetti in calzini. I tetti sono caldi, i calzini adesso sono scaldamuscoli.",
        "I tirapiedi circondano {A} in piazza. Fuga riuscita dentro la fontana dei piccioni. ¦ Costume da buttare."],
      male: ["Senza covo, {A} chiede asilo in biblioteca. Silenzio, poltrona, diecimila libri: il mantello fa da segnalibro.",
        "I tirapiedi, commossi, trovano casa a {A}, che non ha un covo. Bilocale luminoso, vita normale, addio tetti.",
        "Per un covo {A} va in agenzia immobiliare. Ci resta a lavorare: vende benissimo, soprattutto le cantine.",
        "{A} difende la sua panchina. Il quartiere si commuove e ci mette una targa: carriera finita, in gloria."]
    },
    giornalista: {
      ok: ["La giornalista chiede a {A} che lavoro fa. «Niente». Non è una notizia: chiude il taccuino.",
        "«Ma lei chi è davvero?» {A} ci pensa su così a lungo che la giornalista perde l'autobus e la pazienza.",
        "{A} non ha un'identità segreta e lo dice subito: «Sono io l'eroe». La giornalista ride e passa oltre.",
        "La giornalista bussa. {A} risponde con la voce della segreteria: «Lasciate un messaggio». Lo lascia."],
      ferito: ["Per sfuggire alla giornalista {A} si toglie la maschera con uno strappo. Era incollata: sopracciglia comprese.",
        "La giornalista fa trecento foto col flash. {A} vede ancora puntini e saluta con affetto un cassonetto.",
        "{A} scappa dalla finestra del bagno, che è a misura di gatto. Fianchi viola, mantello ancora lì.",
        "Intervista di sei ore: {A} non dice niente, ma annuisce per educazione. Ora il collo annuisce da solo."],
      male: ["«Eroe senza lavoro», titola il giornale. A {A} arrivano sedici offerte: accetta la più comoda, addio tetti.",
        "La mamma di {A} legge l'articolo e telefona per quaranta minuti. Il mantello finisce in cantina, piegato.",
        "La giornalista svela che è {A}. In città tutti gentilissimi, ma chiedono traslochi: meglio smettere.",
        "{A} racconta la sua vita alla giornalista: ne esce un libro. Tour di presentazioni infinito: addio tetti."]
    },
    sospetto: {
      ok: ["Malumore, coi baffi finti, chiede documenti a {A}. «Prima lei». I baffi cadono, Malumore pure.",
        "Malumore spia {A} tutto il giorno: spesa, divano, bollette. Alla terza bolletta si commuove e va via.",
        "Malumore cerca un eroe e {A} è in pigiama alle tre del pomeriggio. «No, non può essere». Depenna.",
        "Malumore interroga {A}: «Dov'era ieri notte?». «A dormire». Risposta così banale che ci crede."],
      ferito: ["Malumore sospetta e {A} nasconde il costume sotto i vestiti. È luglio: tre chili in meno e un colore strano.",
        "Senza una scusa pronta, {A} finge il mal di denti davanti a Malumore. Finge tanto bene che adesso ce l'ha.",
        "Per non farsi riconoscere {A} fa la faccia di qualcun altro. Un colpo d'aria, e la faccia resta così.",
        "{A} si nasconde da Malumore in un carrello della spesa. Discesa, curva, cocomeri. ¦ Bernoccolo tondo."],
      male: ["Malumore smaschera {A} al supermercato e chiede consiglio sui meloni. Nasce un'amicizia: mantello appeso.",
        "«So chi sei!» urla Malumore. {A} no: decide di scoprirlo con un viaggio di un anno, senza mantello.",
        "Per depistare Malumore {A} va a un corso di ceramica. Quaranta vasi dopo, il mantello è un grembiule.",
        "Malumore pedina {A}, si annoiano, dormono sulla stessa panchina. Al risveglio il mantello è già in cantina."]
    }
  },

  // ---------------- il finale (alba: è rimasta una persona sola, o senza più il potere; elicottero: più d'una) ----------------
  finale: {
    alba: ["{A} fissa Malumore con le mani sui fianchi, senza dire niente. Lui si arrende per il disagio: città salva!",
      "{A} chiama la mamma del Dottor Malumore. Arriva in ciabatte e lo porta via per un orecchio: la città è salva!",
      "Malumore preme il pulsante finale. {A} aveva tolto le pile, stamattina, facendo finta di niente: città salva!",
      "{A} chiede a Malumore: «Ma come stai?». Mai nessuno gliel'aveva chiesto. Pianto, abbraccio, città salva!",
      "Alla macchina di Malumore manca un minuto. {A} trova lo scontrino e la rende al negozio: città salva!",
      "Dietro a {A} scende in piazza tutta la città, col mantello fatto di tende. Malumore cambia mestiere.",
      "Malumore inciampa nel proprio mantello. {A} gli tende la mano, gli prende il telecomando e salva la città.",
      "I tirapiedi scioperano e passano dalla parte di {A}. Malumore resta col robot spento: la città è salva!"],
    elicottero: ["Malumore si arrende alla prima persona che vede: {A}. Un secondo dopo arriva {B}. ¦ In perfetto ritardo.",
      "Malumore lo bloccano {A} e {B} insieme, ma nella foto una faccia è venuta mossa: la statua va all'altra.",
      "Il sindaco ha una medaglia sola e la dà a {A}. A {B} va la scatola della medaglia, che è molto bella."]
  },

  // ---------------- gli eventi rari: {A} e {B} sono due persone ----------------
  eventi: {
    incontro: {
      intro: ["{A} e {B} arrivano a salvare lo stesso gatto, dallo stesso albero. Il gatto scende da solo. Loro no: litigano.",
        "«Questo quartiere è mio», dice {A}. «C'è il mio nome sul citofono», dice {B}. Si sfidano: chi perde paga pegno.",
        "{A} e {B} hanno il mantello dello stesso colore. Uno dei due deve cambiare: sfida sul tetto, con pegno.",
        "Al bar degli eroi è rimasto un cornetto solo. {A} e {B} si guardano: è sfida, e in palio non c'è solo il cornetto.",
        "La città ringrazia {A} per un salvataggio di {B}. Volano parole grosse e un guanto: si va alla sfida col pegno.",
        "{A} parcheggia sul tetto di {B}. Ne nasce una lite, poi una sfida: chi perde lascia qualcosa sul tavolo.",
        "Foto di gruppo degli eroi: {A} e {B} vogliono stare al centro. Si decide con una sfida, e chi perde paga pegno.",
        "«Il mio salto è più lungo», dice {A}. «Il mio nome è più bello», dice {B}. Sfida ufficiale, con pegno."],
      ruba: {
        potere: ["Braccio di ferro: vince {B}. Pegno: il superpotere. {A} glielo passa con la stretta di mano. ¦ Pizzica un po'.",
          "Sfida a chi ride per ultimo: {A} cede dopo sei secondi. Il pegno è il potere, e adesso ce l'ha {B}.",
          "Gara di sguardi sul tetto: {A} strizza un occhio, {B} no. Il superpotere cambia padrone con un lampo.",
          "Carta, forbice, sasso: {A} fa sasso, {B} fa carta. Il potere era in palio, e passa di mano con una scintilla."],
        spalla: ["{B} vince la sfida di salto e sceglie il pegno: la spalla di {A}, che ha già la valigia pronta. ¦ Prontissima.",
          "La spalla di {A} fa da giuria e vota {B}. Poi, coerente, se ne va con chi ha vinto.",
          "{B} vince a braccio di ferro. {A} cede la spalla per pegno, con un foglietto: «Mangia alle sette».",
          "La sfida la vince {B}, che offre alla spalla di {A} ferie e tredicesima. Mai sentite prima: trasloca subito."],
        covo: ["{B} vince la corsa sui tetti e si prende il covo di {A}. Cambia subito il citofono e lo zerbino.",
          "Sfida a briscola: {A} si gioca il covo e lo perde all'ultima mano. {B} chiede dov'è il contatore.",
          "{B} vince ai rigori col barattolo. {A} consegna le chiavi del covo e spiega il trucco della porta.",
          "{A} perde la sfida a chi sta più in equilibrio. Pegno: il covo. {B} ci appende già i quadri."],
        identita: ["{B} vince la gara di travestimenti e si tiene quello di {A}: da domani va a lavorare al posto suo.",
          "{A} perde a scacchi e cede la sua identità segreta: divisa, tesserino e colleghi. A {B} sta a pennello.",
          "Sfida a chi si cambia più in fretta: vince {B}, e per pegno indossa la vita di {A}, orari compresi.",
          "{B} vince al lancio del cappello. {A} gli passa l'identità segreta e l'elenco dei compleanni in ufficio."]
      },
      guai: {
        potere: ["La spalla di {A} tiene il punteggio e lo tiene al contrario: vince {B}, che si prende il superpotere.",
          "«Il mio capo vince a occhi chiusi!» grida la spalla. {A} deve provarci. {B} vince e ritira il potere."],
        spalla: ["La spalla di {A} sbaglia lato del campo e fa vincere {B}. Per l'imbarazzo cambia pure squadra.",
          "La spalla di {A} tifa così forte da far cadere il suo eroe. Vince {B}, e per pegno se la porta via."],
        covo: ["La spalla di {A} lascia le chiavi del covo sul tavolo della sfida. Vince {B}, che ringrazia per la comodità.",
          "Durante la sfida la spalla fa vedere a {B} il covo di {A}, stanza per stanza. {B} vince e resta lì."],
        identita: ["La spalla chiama {A} per nome, cognome e reparto. {B} vince la sfida e si prende pure il lavoro.",
          "La spalla di {A} usa il tesserino segreto come segnapunti. Vince {B}, e il tesserino va con il premio."]
      },
      difende: {
        potere: ["Al via {A} usa subito il potere, e {B} cambia argomento. Pegno rimandato.",
          "Basta un assaggio del potere di {A}: {B} si ricorda di avere il gas acceso. Sfida vinta, tutto salvo.",
          "{A} scalda il potere. {B} guarda, deglutisce e propone il pari. ¦ Con molta dignità.",
          "Il pubblico vuole vedere il potere di {A}. {B} applaude così forte che si dimentica della sfida."],
        spalla: ["La spalla di {A} ha letto il regolamento: {B} ha pestato la riga. Sfida annullata, pegno niente.",
          "Prima della sfida la spalla di {A} slaccia una scarpa a {B}. ¦ Pareggio per caduta.",
          "La spalla di {A} porta la merenda a metà sfida. {B} accetta il panino, e chi mangia ha finito.",
          "«Il mio eroe ha un'altra sfida alle cinque», dice la spalla di {A}, agenda in mano. {B} rinuncia."],
        fortuna: ["{B} sta per vincere, poi un piccione atterra sul suo cappuccio. {A} vince senza muovere un dito.",
          "La sfida si decide a testa o croce: la moneta resta in piedi. {A} e {B} vanno a casa pari.",
          "{B} prende la rincorsa e il mantello resta nella porta dell'ascensore. {A} vince per mancanza di rivali.",
          "Comincia a piovere. {B} ha il costume che si restringe e scappa. {A} non paga nessun pegno."]
      },
      allea: ["Dopo tre ore di sfida {A} e {B} sono pari, e affamati. Pizza, brindisi, patto: per un po' si lavora in coppia.",
        "{A} chiede scusa, {B} chiede scusa più forte. Quasi ricominciano, poi ridono: alleanza fatta.",
        "Mentre litigano, i tirapiedi passano sotto il naso di {A} e {B}. Meglio guardare in due direzioni: squadra.",
        "{A} e {B} scoprono di avere la stessa sarta e lo stesso conto da pagare. Basta liti: ci si copre a vicenda.",
        "{B} insegna a {A} l'atterraggio col ginocchio, e in cambio impara come ci si rialza. Pace e squadra.",
        "La sfida finisce con {A} e {B} incastrati nello stesso camino. Lì dentro si diventa amici per forza."]
    },
    duello: {
      intro: ["Il Dottor Malumore è in cima al municipio col piano finale. In città restano {A} e {B}, e c'è posto per una statua sola.",
        "Malumore sfida la città in diretta tv: «Mandatemi il migliore». {A} e {B} si alzano dal divano insieme.",
        "Il segnale degli eroi si accende sulle nuvole. Lo vedono {A} e {B}, ognuno sul proprio posto di lavoro.",
        "Malumore è all'angolo, senza robot e senza tirapiedi. Manca solo chi lo ferma: {A} o {B}?",
        "Il sindaco ha una chiave della città e due eroi: {A} e {B}. La prende chi ferma Malumore.",
        "Malumore punta la sua macchina finale sulla piazza. {A} e {B} guardano l'orologio: chi arriva per fermarlo?"],
      corsa: {
        con: ["«Esco cinque minuti», dice {A} al lavoro, e nessuno sospetta. {B} sta ancora cercando una scusa.",
          "Con la sua identità segreta {A} passa tra la folla senza un «mi scusi». {B} firma autografi da mezz'ora.",
          "Sotto i vestiti di tutti i giorni {A} ha già il costume. {B} si cambia in ascensore, tra il terzo e il quarto.",
          "Il mestiere di {A} conosce una scorciatoia. {B}, in mantello, chiede indicazioni a un vigile.",
          "Nessuno nota {A} in abiti da lavoro, fin sotto il municipio. {B} risponde ancora ai giornalisti."],
        senza: ["{A} non ha un'identità da nascondere né un cambio da fare: parte in costume. {B} cerca una cabina.",
          "{A} non deve inventare scuse con nessuno e corre. {B} sta ancora timbrando l'uscita.",
          "Ormai tutti riconoscono {A}, e l'autobus ferma dove serve. {B} recita ancora la parte in ufficio.",
          "{A} esce così com'è, con una ciabatta. Arriva davanti a {B}, che si sta ancora allacciando la maschera."]
      },
      scaletta: {
        prima: {
          con: ["Malumore ride, poi vede il potere di {A} dal vivo e smette. Si consegna. {B} arriva per i saluti.",
            "{A} usa il potere una volta sola, quella giusta: la macchina finale si spegne. {B} tiene il pubblico.",
            "Malumore aveva un piano per ogni potere, tranne quello di {A}. {B} raccoglie il telecomando e lo consegna.",
            "Un colpo di potere di {A}, e a Malumore resta in mano solo la leva. {B} fischia dall'ammirazione."],
          senza: ["{A} non ha più poteri, ma Malumore non lo sa. «Vuoi davvero vedere?» No. {B} arriva a cose fatte.",
            "Senza poteri, {A} stacca la spina della macchina. La spina! {B} aveva preparato un discorso.",
            "{A} arriva davanti a Malumore a mani vuote e gli abbottona il mantello storto. Lui crolla. {B} porta i fazzoletti.",
            "«Hai chiuso il gas?» chiede {A}. Malumore sbianca e corre a casa. {B} spegne la macchina, con calma."]
        },
        dopo: {
          con: ["{B} è già davanti a Malumore, ma si ferma a fare la posa. {A} arriva, usa il potere e chiude la faccenda.",
            "Malumore blocca {B} con un monologo di venti minuti. {A} non ascolta: potere, lampo, macchina spenta.",
            "{B} preme il pulsante sbagliato e parte la musica. {A}, col potere, trova quello giusto a tempo di valzer.",
            "{B} ha quasi vinto, poi Malumore starnutisce fumo. In mezzo alla nebbia, il potere di {A} fa il resto."],
          senza: ["{B} e Malumore si misurano i mantelli col metro. Senza poteri, {A} spegne la macchina dal contatore.",
            "{B} arriva davanti e chiede la foto con Malumore. {A} arriva dietro e chiede il telecomando. Lo ottiene.",
            "{B} tiene Malumore per il mantello, il mantello si sfila. Malumore corre dritto tra le braccia di {A}.",
            "{B} si lancia, Malumore si sposta. Si sposta proprio sul tombino che {A} stava controllando. ¦ Presi!"]
        }
      },
      fine: ["La città è salva e la statua è di {A}! A {B} dedicano la rotatoria accanto. ¦ Molto trafficata.",
        "{A} riceve la chiave della città. {B} tiene l'ombrello durante la cerimonia, e lo tiene benissimo.",
        "Titolo in prima pagina: «{A} salva la città!». {B} è nella foto, sullo sfondo, un po' di profilo.",
        "La piazza canta il nome di {A}. {B} canta più forte di tutti: in fondo era un gran bel finale.",
        "{A} salva la città! {B} appende il mantello accanto a quello di Malumore e offre la pizza a tutti.",
        "Fuochi d'artificio per {A}. {B} si prende il merito dei petardi piccoli, e il cane del sindaco applaude."]
    }
  }
};

window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.superpoteri = {
  id: "superpoteri",
  posti: ["potere", "spalla", "covo", "identita"],   // nell'ordine dei 4 round del tema
  emergenze: {
    attacco: { posto: "potere", nome: "L'attacco alla città", e: "🌆" },
    robot: { posto: "potere", nome: "Il robot gigante", e: "🤖" },
    rapina: { posto: "spalla", nome: "Rapina in centro", e: "💎" },
    trappola: { posto: "spalla", nome: "In trappola", e: "🕳️" },
    caccia: { posto: "covo", nome: "I droni ti cercano", e: "🛸" },
    assalto: { posto: "covo", nome: "Assalto al covo", e: "🚨" },
    giornalista: { posto: "identita", nome: "La giornalista ficcanaso", e: "📰" },
    sospetto: { posto: "identita", nome: "Il cattivo sospetta", e: "🔎" }
  },
  primo: ["attacco"], notte: ["robot", "trappola", "caccia", "giornalista"], giorno: ["rapina", "assalto", "sospetto", "robot"], diNotte: true,
  pesante: "", cura: "trappola",
  finale: "potere",   // chi resta alla fine salva la città grazie al suo potere (le frasi «finale» dell'oggetto)
  inc: { arma: "potere", comp: "spalla" },
  duello: { tipo: "resa", nome: "La resa dei conti", e: "🎬", corsa: "identita", scaletta: "potere" },
  N: {"ok":{"A":0.9,"B":0.62,"C":0.34,"":0.3},"male":{"A":0.02,"B":0.1,"C":0.22,"":0.34},"ferito":0.1,"sale":0.035,"pesante":0.08,"rumore":2,"attSceso":0.5,"pesoBase":0.5,"pesoForza":0.08,"pesoAtt":0.45,"quanti":0.85,"grazia":2,"maledetta":1,"graziaPochi":3,"quantiDopo":0.8,"libero":0.25,"folla":8,"saleFolla":0.047,"chiude":0.65,"peso":{"pochi":{"arma":0.69,"rifugio":1.1,"trasporto":1.47,"compagno":0.9,"potere":0.679,"spalla":1.081,"covo":1.465,"identita":1.016},"medi":{"arma":0.72,"rifugio":1.3,"trasporto":1.08,"compagno":0.99,"potere":0.836,"spalla":1.082,"covo":1.226,"identita":1.096},"tanti":{"arma":0.88,"rifugio":1.01,"trasporto":1.25,"compagno":0.9,"potere":0.861,"spalla":1.075,"covo":1.186,"identita":1.118}},"fasi":10,"eventi":{"incontro":0.34,"incDa":1,"incGiorni":1,"allea":0.2,"ruba":0.7,"difArma":0.06,"difComp":{"A":0.12,"B":0.06,"C":-0.12},"alleaOk":0.15,"alleaMale":0.06,"elicottero":0.4,"elDa":2,"elSpan":4,"vantaggio":1}},
  testi: {
    fasi: ["Episodio 1", "Episodio 2", "Episodio 3", "Episodio 4", "Episodio 5", "Episodio 6", "Episodio 7", "Episodio 8", "Episodio 9", "Episodio 10"], fasiDuello: "L'ultimo episodio", faseIcona: "🦸",
    posto: { potere: "⚡ Potere", spalla: "🐕 Spalla", covo: "🏚️ Covo", identita: "🎭 Identità" },
    spiega: { attacco: "Il Dottor Malumore attacca la città: tocca ai superpoteri.", robot: "Un robot gigante in centro: tocca ai superpoteri.",
      rapina: "I tirapiedi svaligiano il centro: tocca alle spalle.", trappola: "Si finisce in trappola: tocca alle spalle venire a liberarvi.",
      caccia: "I droni cercano gli eroi: tutti nel covo.", assalto: "Il cattivo ha trovato i covi: reggeranno?",
      giornalista: "Una giornalista fa troppe domande: tocca alle identità segrete.", sospetto: "Malumore vuole scoprire chi siete: tocca alle identità segrete.",
      resa: "Malumore è all'angolo, lo ferma uno solo: decidono l'identità e il potere." },
    ok: "✅ {n} se la cava", cura: "💚 {n} torna in forma", male: "🧥 {n} appende il mantello", ferito: "🤕 Una batosta per {n}", scappa: "👋 La spalla se ne va",
    perde: { potere: "❌ {n} senza più il potere", spalla: "❌ {n} senza spalla", covo: "❌ {n} senza covo", identita: "❌ {n} senza identità segreta" },
    fuori: "🧥", feritoIcona: "🤕", vivi: ["🦸", "in azione"], alba: "🌇 La città è salva", vince: "🏆 {n} salva la città!",
    att: "👀 Si fa notare: ", coppia: "🤝 In squadra con ", incontro: "💢 Lite tra eroi", allea: "🤝 Per un episodio fanno squadra",
    sale: "🎬 {n} ferma il supercattivo", senza: { identita: "Senza identità", potere: "Senza potere" },
    classifica: { vince: "🦸 Salva la città", terra: "🥈 A un passo", fuori: "🧥 Mantello appeso · " },
    chi: "🦸 Chi resta in piedi?", aCheSiamo: "🦸 il racconto: chi resta in piedi?",
    maledetta: "attira i droni"
  },
  frasi: window.SG_ASTA_SUPERPOTERI
};
