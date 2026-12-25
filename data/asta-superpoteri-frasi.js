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
  N: {"ok":{"A":0.9,"B":0.62,"C":0.34,"":0.3},"male":{"A":0.02,"B":0.1,"C":0.22,"":0.34},"ferito":0.1,"sale":0.035,"pesante":0.08,"rumore":2,"attSceso":0.5,"pesoBase":0.5,"pesoForza":0.08,"pesoAtt":0.45,"quanti":0.85,"grazia":2,"maledetta":1,"graziaPochi":3,"quantiDopo":0.8,"libero":0.25,"folla":8,"saleFolla":0.047,"chiude":0.65,"peso":{"pochi":{"arma":0.69,"rifugio":1.1,"trasporto":1.47,"compagno":0.9,"potere":0.714,"spalla":1.077,"covo":1.435,"identita":1.015},"medi":{"arma":0.72,"rifugio":1.3,"trasporto":1.08,"compagno":0.99,"potere":0.815,"spalla":1.071,"covo":1.261,"identita":1.093},"tanti":{"arma":0.88,"rifugio":1.01,"trasporto":1.25,"compagno":0.9,"potere":0.818,"spalla":1.02,"covo":1.212,"identita":1.19}},"fasi":10,"eventi":{"incontro":0.34,"incDa":1,"incGiorni":1,"allea":0.2,"ruba":0.7,"difArma":0.06,"difComp":{"A":0.12,"B":0.06,"C":-0.12},"alleaOk":0.15,"alleaMale":0.06,"elicottero":0.4,"elDa":2,"elSpan":4,"vantaggio":1}},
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
