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
    "Invisibilità": { tag: "",
      attacco: {
        ok: ["{A} sparisce e sposta i panini dei tirapiedi: si accusano a vicenda e se ne vanno offesi. ¦ Era tonno.",
          "Invisibile, {A} accompagna un nonno oltre le barricate dei tirapiedi. Il nonno ringrazia l'aria. ¦ E l'aria risponde."],
        perde: ["{A} sparisce accanto alla fontana: gli schizzi svelano tutto e il trucco non riesce più."],
        ferito: ["{A} è così invisibile che un tirapiedi ci si siede sopra col suo zaino. Resta un torcicollo."]
      },
      robot: {
        ok: ["{A}, invisibile, sussurra «sinistra» al robot: quello obbedisce e va dritto nella fontana. ¦ Che educato.",
          "Invisibile, {A} appende al robot il cartello «CHIUSO PER FERIE». Il robot si siede ad aspettare."],
        perde: ["Il robot spruzza vernice gialla ovunque. {A} resta visibile e l'invisibilità non torna più."],
        ferito: ["Il robot non si accorge di niente e pesta il mantello di {A}. ¦ Strappo lungo."],
        male: ["{A} sparisce dalla riunione di condominio e non lo nota nessuno. Tanto vale andare in ferie. ¦ Per sempre."]
      },
      finale: ["Invisibile, {A} entra in casa di Malumore e gli nasconde tutti i telecomandi. Lui si arrende piangendo.",
        "{A} gli fa da voce della coscienza per una settimana. Malumore apre una gelateria e la città è salva."] },
    "Leggere nel Pensiero": { tag: "",
      attacco: {
        ok: ["{A} legge che i tirapiedi vogliono solo la pausa caffè. Gliela offre e l'attacco finisce al bancone.",
          "Un bimbo piange e i droni si avvicinano. {A} capisce che vuole il peluche e glielo rende. Silenzio."],
        perde: ["{A} legge tutti i pensieri del mercato insieme: il cervello fischia, si spegne e non si riaccende."],
        ferito: ["{A} legge il pensiero di un tirapiedi: una canzoncina. Ora ce l'ha in testa e non esce più."]
      },
      robot: {
        ok: ["{A} legge che il robot ha paura del buio. Spegne il lampione e il gigante torna a casa.",
          "Dentro il robot c'è un pilota che pensa alla mamma. {A} gliela passa al telefono e lui scende."],
        perde: ["{A} legge il cervello del robot, pieno di errori di sistema: il dono va in crash per sempre."],
        ferito: ["{A} si concentra talmente sul robot che inciampa nel marciapiede. Bernoccolo, ma di pensiero."],
        male: ["{A} legge cosa pensano davvero i vicini di quel costume e appende il mantello quella sera stessa. ¦ Specie la zia del terzo."]
      },
      finale: ["{A} legge il piano di Malumore prima che lo scriva e glielo corregge in rosso. La città è salva.",
        "{A} legge che Malumore voleva solo essere invitato. Lo invita alla sagra: fine della cattiveria."] },
    "Fermare il Tempo": { tag: "",
      attacco: {
        ok: ["{A} ferma il tempo e annoda tra loro le scarpe dei tirapiedi: al via, domino in piazza.",
          "Tempo fermo: {A} prende al volo la torta della nonna che i droni avevano urtato. ¦ Con la crema."],
        perde: ["{A} lascia il tempo fermo per un pisolino. Si sveglia e il pulsante non funziona più."],
        ferito: ["{A} ferma il tempo, si siede su una panchina verniciata e riparte a strisce. ¦ Verdi."]
      },
      robot: {
        ok: ["Il robot alza il piede sopra il gelataio. {A} ferma il tempo e sposta il carretto con calma.",
          "{A} congela l'attimo e scambia le batterie del robot con due zucchine. ¦ Ricarica impossibile."],
        perde: ["{A} ferma il tempo per due ore davanti al robot: il dono si esaurisce come una pila."],
        ferito: ["{A} ferma il tempo a metà di uno starnuto. Quando riparte, parte tutto insieme: voce persa."],
        male: ["{A} ferma il tempo sul divano la domenica, e non ha più voglia di farlo ripartire per gli eroi."]
      },
      finale: ["{A} ferma il tempo, smonta il piano di Malumore pezzo per pezzo e gli lascia solo un biglietto.",
        "{A} ferma l'ultimo secondo del conto alla rovescia: Malumore invecchia aspettando. La città è salva."] },
    "Comandare i Fulmini": { tag: "r",
      attacco: {
        ok: ["{A} manda un fulmine sul camion dei tirapiedi: si accende la radio con la musica da matrimonio.",
          "Un fulmine piccolo di {A} ricarica il cellulare della vicina, che così chiama i rinforzi."],
        perde: ["{A} fulmina per sbaglio il contatore del quartiere. Arriva il blackout e il potere resta lì."],
        ferito: ["{A} chiama il fulmine con troppo entusiasmo e si ritrova i capelli dritti come una scopa."]
      },
      robot: {
        ok: ["{A} lancia un fulmine sull'antenna del robot, che comincia a ballare la tarantella.",
          "Col temporale di {A} il robot si arrugginisce a metà passo, proprio davanti al panificio."],
        perde: ["{A} scarica tutti i fulmini sul robot, che li assorbe e se ne va ricaricato. Cielo sereno per sempre."],
        ferito: ["Il fulmine rimbalza sul robot: mutande fumanti per {A} e passo da granchio."],
        male: ["{A} scopre che coi fulmini si fanno gli spiedini e apre un chiosco. Il mantello fa da tovaglia."]
      },
      finale: ["{A} scrive «VATTENE» in cielo coi fulmini, a lettere giganti. Malumore fa le valigie per sempre.",
        "{A} fulmina il macchinario di Malumore: resta un tostapane. La città è salva. ¦ Toast per tutti."] },
    "Soffio di Ghiaccio": { tag: "",
      attacco: {
        ok: ["{A} soffia sul selciato e i tirapiedi pattinano fino al capolinea dell'autobus. ¦ Senza biglietto.",
          "Fa un caldo tremendo e il gelataio ha il frigo rotto: {A} soffia e salva duecento gelati ai bambini."],
        perde: ["{A} soffia finché si prende il raffreddore: dopo lo sciroppo, il ghiaccio non torna più."],
        ferito: ["{A} soffia contro vento e il ghiaccio torna in faccia: naso rosso e parlata da raffreddore."]
      },
      robot: {
        ok: ["{A} congela le ginocchia del robot: il gigante resta in piedi a metà di un inchino.",
          "{A} fa una pista di ghiaccio sotto il robot, che scivola piano fino al parcheggio comunale."],
        perde: ["Il robot ha il riscaldamento acceso: il soffio di {A} si scioglie in una nuvoletta e non torna."],
        ferito: ["{A} soffia sul robot e si ghiaccia le labbra al mantello. Ora parla con la sciarpa in bocca."],
        male: ["{A} scopre che il soffio fa granite buonissime e lascia la calzamaglia per il carretto. ¦ Gusto limone."]
      },
      finale: ["{A} congela il razzo di Malumore sul più bello e lo lascia lì come un ghiacciolo. La città è salva.",
        "{A} soffia e la piazza diventa una pista. Malumore ci cade, ride per la prima volta e si ritira."] },
    "Passare Attraverso i Muri": { tag: "",
      attacco: {
        ok: ["I tirapiedi bloccano la porta del forno. {A} passa dal muro e porta il pane fuori alla gente.",
          "Il gatto della portinaia è chiuso in cantina dai droni. {A} attraversa il muro e lo riporta a casa."],
        perde: ["{A} attraversa una parete dopo la parmigiana e si incastra. Ne esce, ma i muri restano muri."],
        ferito: ["{A} attraversa il muro giusto e sbuca nel bagno del vicino. Arriva una ciabatta: bernoccolo. ¦ Numero 45."]
      },
      robot: {
        ok: ["{A} entra nel robot passando dalla lamiera e stacca il cavo con la scritta «NON STACCARE».",
          "Il robot sfonda la strada e {A} passa dai muri in scorciatoia, per spostare la gente in tempo."],
        perde: ["{A} passa dentro il robot, prende la scossa e da quel giorno ogni muro torna duro."],
        ferito: ["{A} passa attraverso il robot, ma il mantello resta agganciato. Mezzo mantello in regalo."],
        male: ["{A} scopre che coi muri si riparano i tubi in due minuti. Appende il mantello e apre partita IVA."]
      },
      finale: ["{A} attraversa la cassaforte di Malumore, prende il piano generale e lo usa per incartare il pesce.",
        "{A} passa da tutti i muri del covo nemico finché Malumore, esasperato, fa le valigie. Città salva."] },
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
        ferito: ["{A} strizza un occhio sul robot e il raggio va storto: ora ha un torcicollo da mira."],
        male: ["Col laser {A} taglia prosciutti sottilissimi: il salumiere offre un posto fisso. Addio mantello."]
      },
      finale: ["{A} disegna col laser un cerchio attorno al covo di Malumore, che sprofonda giù in cantina.",
        "{A} fa un foro nel pallone aerostatico di Malumore: lui torna a terra, sgonfio e sconfitto."] },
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
    "Vedere il Futuro": { tag: "",
      attacco: {
        ok: ["{A} vede che i tirapiedi scivoleranno sulle olive e le sposta dove serve. Caduta perfetta.",
          "{A} vede che pioveranno droni sul mercato e avvisa la fruttivendola: le arance si salvano."],
        perde: ["{A} guarda troppo avanti, fino ai saldi del 2040. La sfera si appanna e non si schiarisce più."],
        ferito: ["{A} vede arrivare il palo, ma cinque secondi tardi. Naso gonfio e orgoglio in ginocchio."]
      },
      robot: {
        ok: ["{A} vede dove metterà il piede il robot e ci piazza una buccia di banana. ¦ Puntuale.",
          "{A} prevede che al robot finirà la benzina alle tre. Si siede con un panino e aspetta."],
        perde: ["{A} vede il futuro e trova solo pubblicità: il dono si rompe e da oggi niente più visioni."],
        ferito: ["{A} vede il colpo del robot a sinistra e scappa a destra: era la destra del robot. Bernoccolo."],
        male: ["{A} vede un futuro con pantofole e balcone fiorito e ci va subito, lasciando il mantello."]
      },
      finale: ["{A} dice a Malumore tutte le sue mosse una per una. Lui si scoraggia e butta via il piano.",
        "{A} vede che Malumore scivolerà sul palco del suo discorso finale. Accade: la città ride ed è salva."] },
    "Sdoppiarsi": { tag: "",
      attacco: {
        ok: ["{A} e la sua copia circondano i tirapiedi da due lati e loro si arrendono per confusione.",
          "Mentre {A} ferma i droni, la sua copia porta in braccio una vecchietta col carrello oltre il fosso."],
        perde: ["{A} si sdoppia e la copia scappa al mare col costume migliore. Non torna, e non ne nascono altre."],
        ferito: ["La copia di {A} dà il cinque troppo forte: due mani gonfie e un polso in bretella."]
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
    "Urlo Supersonico": { tag: "r",
      attacco: {
        ok: ["{A} urla «PRANZO!» e i tirapiedi mollano i macchinari e corrono a tavola. ¦ Era lunedì.",
          "I droni assediano il gattino sul platano: {A} fa un urletto mirato, cadono loro e il micio resta."],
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
    "Corpo di Gomma": { tag: "",
      attacco: {
        ok: ["{A} si tende tra due lampioni e i tirapiedi ci rimbalzano dritti dentro i cassonetti.",
          "Un bambino cade dalla giostra in mezzo al caos: {A} si allarga sotto e lo fa rimbalzare ridendo."],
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
        "{A} fa rimbalzare ogni missile di Malumore dentro il suo garage. Lui getta la spugna."] },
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
    "Calamita Umana": { tag: "",
      attacco: {
        ok: ["{A} attira chiavi, fibbie e macchinari dei tirapiedi, che restano in mutande senza cinture.",
          "Le monete del salvadanaio di un bimbo volano coi droni: {A} le richiama tutte e gliele rende."],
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
    "Fare la Nebbia": { tag: "",
      attacco: {
        ok: ["{A} fa nebbia fitta e i tirapiedi si arrestano da soli, abbracciandosi per sbaglio.",
          "Con la nebbia di {A} i droni perdono la sposa, che arriva in chiesa senza un graffio."],
        perde: ["{A} fa nebbia tutta la mattina: finisce la scorta e non ne esce più neanche uno sbuffo."],
        ferito: ["{A} si perde nella propria nebbia e va a sbattere contro il chiosco dei giornali."]
      },
      robot: {
        ok: ["{A} annebbia gli occhiali del robot, che cerca il panno per pulirli e si siede sul marciapiede.",
          "Nella nebbia di {A} il robot crede di essere a Milano e si ferma a chiedere indicazioni."],
        perde: ["Il robot accende un ventilatore gigante: la nebbia si disperde e {A} non ne fa più."],
        ferito: ["{A} si nasconde nella nebbia ma ha le scarpe bagnate: scivola e si storce la schiena."],
        male: ["{A} scopre che la nebbia fa impazzire le sagre autunnali e diventa effetto speciale da palco."]
      },
      finale: ["{A} avvolge Malumore nella nebbia: lui gira tre giorni e finisce in caserma a chiedere scusa.",
        "Nella nebbia di {A} il robot urta la torre di Malumore, che crolla. In città torna il sole."] },
    "Comandare gli Elettrodomestici": { tag: "r",
      attacco: {
        ok: ["{A} ordina alle lavatrici del palazzo di sputare schiuma: i tirapiedi scivolano via in fila.",
          "La nonna ha il forno spento e i tirapiedi in casa: {A} lo riaccende e la torta è salva."],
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
    "Cambiare i Semafori": { tag: "",
      attacco: {
        ok: ["{A} mette rosso ai tirapiedi e loro, ligi al codice, restano fermi fino al tramonto.",
          "Col verde di {A} l'ambulanza dei gattini passa dritta tra droni e macchinari. Tutti al sicuro."],
        perde: ["{A} fa lampeggiare i semafori per scena: il quadro elettrico fa puff e il dono non torna."],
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
    "Parlare Tutte le Lingue": { tag: "",
      attacco: {
        ok: ["I tirapiedi stranieri non capiscono gli ordini. {A} traduce «andate a casa» in tutte e venti.",
          "Una turista smarrita tra i droni chiede aiuto: {A} le spiega la strada nella sua lingua."],
        perde: ["{A} mescola trenta lingue insieme: la testa fa nodo e da oggi parla solo il dialetto."],
        ferito: ["{A} dice «grazie» in modo sbagliato a un tirapiedi enorme, che risponde con un secchio d'acqua."]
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
    "Pelle di Roccia": { tag: "",
      attacco: {
        ok: ["I tirapiedi lanciano sassi di gommapiuma: {A} li prende sul petto e loro si vergognano.",
          "Un vaso cade dal balcone mentre passa la bimba col gelato: {A} fa da tettoia. Gelato salvo."],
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
    "Far Ballare la Gente": { tag: "r",
      attacco: {
        ok: ["{A} schiocca le dita e i tirapiedi ballano il liscio fino a crollare sulle panchine.",
          "La vecchietta sola ai droni: {A} la fa ballare col vigile e li porta entrambi in salvo col valzer."],
        perde: ["{A} balla troppo col proprio potere e finisce il ritmo: da oggi non balla più nessuno."],
        ferito: ["Il tirapiedi più grosso, obbligato a ballare, pesta il piede di {A}. ¦ Scarpa da buttare."]
      },
      robot: {
        ok: ["{A} fa ballare il robot: il gigante tenta un passo di salsa e si annoda le gambe.",
          "{A} organizza una tarantella di quartiere: la terra trema e il robot perde l'equilibrio."],
        perde: ["Il robot è senza anima e non ha ritmo: {A} si scoraggia e il dono si spegne per sempre."],
        ferito: ["Il robot balla davvero e pesta {A} al terzo passo. Alluce a polpetta."],
        male: ["{A} apre una scuola di ballo per pensionati, con lista d'attesa. Basta con calzamaglie."]
      },
      finale: ["{A} fa ballare Malumore tutta la notte: all'alba firma la pace e chiede il bis.",
        "Tutta la città balla attorno a {A}. Malumore, che odia le piazze piene, scappa per sempre."] },
    "Rimpicciolire le Cose": { tag: "",
      attacco: {
        ok: ["{A} rimpicciolisce i cannoni dei tirapiedi a fischietti: suonano, ma non fanno danni.",
          "Un droide ruba il carretto del gelato: {A} lo riduce in formato tascabile e lo mette al sicuro."],
        perde: ["{A} si distrae e rimpicciolisce il proprio potere fino a non trovarlo più."],
        ferito: ["Il macchinario rimpicciolito casca in testa a {A}: piccolo, sì, ma sempre di ferro."]
      },
      robot: {
        ok: ["{A} riduce il robot a soprammobile e lo mette sul comodino della vicina, accanto al carillon.",
          "{A} rimpicciolisce le scarpe del robot, che non ci entra più e si ferma a lamentarsi."],
        perde: ["{A} punta il robot, sbaglia e rimpicciolisce il proprio dono fino a farlo sparire."],
        ferito: ["{A} rimpicciolisce il mantello invece del robot: ora è un tovagliolo sulle spalle."],
        male: ["{A} scopre che rimpicciolire le valigie per i turisti rende un sacco e chiude con l'eroismo."]
      },
      finale: ["{A} riduce Malumore alla misura di un pupazzetto: fa il cattivo in una palla di vetro.",
        "{A} rimpicciolisce il suo intero esercito a mollette da bucato. La città è salva."] },
    "Parlare coi Piccioni": { tag: "",
      attacco: {
        ok: ["{A} offre briciole ai piccioni, che decorano i tirapiedi dall'alto finché non scappano.",
          "I piccioni portano a {A} le chiavi perse dalla nonna, che così si chiude in casa al sicuro."],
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
    "Volare a Dieci Centimetri da Terra": { tag: "",
      attacco: {
        ok: ["I tirapiedi spargono puntine sul viale: {A} ci passa sopra a dieci centimetri e le raccoglie.",
          "Cacca di cane in mezzo alla fuga: {A} sorvola a dieci centimetri e porta la nonna in braccio."],
        perde: ["{A} sbatte sul marciapiede troppo alto: da quel colpo i dieci centimetri non tornano."],
        ferito: ["{A} plana a dieci centimetri e incontra un gradino di undici. Stinco viola."]
      },
      robot: {
        ok: ["{A} scivola sotto la pianta del robot, a filo di terra, e gli stacca la spina dal tallone.",
          "Il robot fa tremare il suolo e tutti cadono: {A} galleggia a dieci centimetri e rimette in piedi la gente."],
        perde: ["Il robot alza un marciapiede di dodici centimetri e il dono si rassegna: {A} resta a terra."],
        ferito: ["{A} vola basso tra i piedi del robot, che pesta un lembo del mantello. Mantello corto."],
        male: ["{A} fa consegne di pizze senza far rumore per le scale: assunzione fissa, addio mantello."]
      },
      finale: ["{A} passa sotto la porta del covo, a dieci centimetri, e spegne il bottone finale. Città salva.",
        "{A} sorvola la trappola a pressione di Malumore, che ci cade dentro da solo. Fine."] },
    "Scaldare le Minestre": { tag: "",
      attacco: {
        ok: ["{A} intiepidisce la minestra dei tirapiedi a puntino: mangiano e si addormentano col naso nel piatto.",
          "Nonno raffreddato e droni fuori: {A} gli scalda il brodino e lui si rimette subito in forma."],
        perde: ["{A} vuole scaldare la fontana per fare il bagno ai tirapiedi: finisce il calore, per sempre."],
        ferito: ["{A} scalda troppo il cucchiaio e si scotta la lingua: ora parla a metà."]
      },
      robot: {
        ok: ["{A} scalda il brodo nel cestino del pilota: che profumino! Il pilota scende e molla i comandi.",
          "{A} intiepidisce l'olio del robot come una minestra: il motore si addormenta in mezzo alla via."],
        perde: ["{A} scalda l'intero robot come una pentola: il dono evapora e non torna più."],
        ferito: ["Il robot rovescia la pentola addosso a {A}: capelli pieni di pastina."],
        male: ["La trattoria all'angolo assume {A} per le zuppe del lunedì: mantello a fare da grembiule."]
      },
      finale: ["{A} porta a Malumore una minestra a temperatura perfetta. Lui piange e smette di odiare.",
        "{A} scalda il pranzo a tutta la piazza in rivolta: Malumore resta senza pubblico e sparisce."] },
    "Trovare Sempre Parcheggio": { tag: "",
      attacco: {
        ok: ["{A} indica ai tirapiedi un posto libero in divieto: il carro attrezzi porta via tutto. ¦ Perfetto.",
          "La mamma col passeggino cerca un riparo: {A} trova subito un posto libero accanto al portone."],
        perde: ["{A} parcheggia in terza fila per fretta: il dono si offende e non trova più nemmeno un posto."],
        ferito: ["{A} trova il posto perfetto, ma il palo è dentro: botta sul cofano e sul gomito."]
      },
      robot: {
        ok: ["{A} mostra al robot un posto libero in centro: lui non resiste, parcheggia e resta lì.",
          "{A} trova l'unico posto per il furgone dei pompieri proprio davanti al piede del robot."],
        perde: ["Il robot si prende l'ultimo posto di {A} per sempre: da oggi solo giri a vuoto."],
        ferito: ["{A} fa retromarcia davanti al robot e finisce nella fontana. Zuppa di scarpe."],
        male: ["Il centro commerciale offre a {A} un posto: trovare parcheggio il sabato. Addio mantello."]
      },
      finale: ["{A} fa parcheggiare Malumore in una zona da cui non si esce mai: sosta eterna, città salva. ¦ Col disco orario.",
        "{A} infila il robot in un posto strettissimo tra due Panda. Non esce più. Fine."] },
    "Indovinare il Peso delle Cose": { tag: "",
      attacco: {
        ok: ["I tirapiedi offrono un panettone: {A} sente che pesa come un mattone e nessuno ci casca.",
          "{A} pesa a occhio le valigie della zia in fuga e sceglie il carretto che regge. Tutto salvo."],
        perde: ["{A} sbaglia di otto chili davanti a tutti: la fiducia crolla e il peso non si indovina più."],
        ferito: ["{A} dice «due etti» di un macchinario e lo prende al volo: erano duecento chili."]
      },
      robot: {
        ok: ["{A} calcola che il robot pesa troppo per il ponte: lo attira lì e il ponte lo cala nel fiume.",
          "{A} stima il peso del piede del robot e gli prepara un cuscino di pongo giusto giusto. Incollato."],
        perde: ["Il robot è di un materiale impossibile da pesare: {A} resta a bocca aperta e il dono sparisce."],
        ferito: ["{A} sottovaluta il dito del robot di tre chili e finisce sbalzato nella siepe."],
        male: ["Il fruttivendolo offre a {A} lo stipendio per pesare i meloni senza bilancia. Addio mantello."]
      },
      finale: ["{A} indovina quanto pesa la macchina nemica e mette un'anguria dove serve: si ribalta. Città salva.",
        "{A} sfida Malumore a una gara di pesi alla sagra: perde lui, e promette di non tornare."] },
    "Far Starnutire la Gente": { tag: "",
      attacco: {
        ok: ["{A} fa starnutire i tirapiedi a turno: cade tutto quello che hanno in mano. ¦ Salute!",
          "Alla nonna va di traverso un nocciolo: {A} la fa starnutire e il nocciolo vola sui tirapiedi."],
        perde: ["{A} fa starnutire mezza città e si becca il raffreddore: col naso tappato il dono se ne va."],
        ferito: ["{A} si starnutisce addosso per sbaglio e dà una testata al lampione."]
      },
      robot: {
        ok: ["{A} fa starnutire il pilota del robot: tira la leva sbagliata e il gigante si siede in piazza.",
          "{A} fa starnutire tutti i tirapiedi sul telecomando: il robot gira in tondo fino a cadere."],
        perde: ["{A} prova sul robot, che non ha naso. Il dono, umiliato, se ne va per sempre."],
        ferito: ["Il robot risponde con uno starnuto d'aria compressa: {A} vola nel cestino della carta."],
        male: ["{A} starnutisce in diretta col costume allentato: il video fa il giro d'Italia: addio mantello."]
      },
      finale: ["{A} fa starnutire Malumore mentre preme il bottone finale: annulla tutto e si arrende.",
        "Malumore starnutisce senza tregua davanti a {A}, finché giura di lasciare la città. Salva."] },
    "Sapere Sempre che Ore Sono": { tag: "",
      attacco: {
        ok: ["{A} annuncia che è ora di pausa: i tirapiedi sindacalizzati posano tutto e spariscono. ¦ Erano le nove.",
          "{A} sa che il bus della scuola passa alle tre e mette i bambini al sicuro un minuto prima."],
        perde: ["Arriva l'ora legale e l'orologio in testa a {A} va in confusione: non si riprenderà più."],
        ferito: ["{A} conta l'ora giusta guardando il campanile: palo in pieno, bernoccolo delle tre."]
      },
      robot: {
        ok: ["{A} dice al pilota che sono le otto: finito il turno, lui spegne il robot e va a cena.",
          "{A} sa che il treno merci passa alle cinque e porta il robot sui binari giusti in tempo."],
        perde: ["Il robot manda indietro tutti gli orologi e il senso del tempo di {A} si guasta per sempre."],
        ferito: ["{A} dice «è presto» e il robot è già lì. Spinta nella siepe."],
        male: ["La radio locale assume {A} per annunciare l'ora ogni quarto d'ora: mantello in cantina."]
      },
      finale: ["{A} dice a Malumore che il suo piano scadeva ieri. Lui ci crede e va via per sempre.",
        "{A} sa l'attimo esatto in cui il razzo nemico finirà il carburante. Aspetta e la città è salva."] },
    "Non Bagnarsi con la Pioggia": { tag: "",
      attacco: {
        ok: ["I tirapiedi sparano idranti: {A} passa tra gli spruzzi senza una goccia e chiude il rubinetto.",
          "Diluvio e droni: {A} porta a casa il biglietto della lotteria della nonna senza una goccia."],
        perde: ["{A} si tuffa in piscina per scherzo: l'acqua vince, il dono si arrende per sempre."],
        ferito: ["La pioggia non tocca {A}, l'asfalto sì: scivolone e ginocchio a forma di melanzana."]
      },
      robot: {
        ok: ["{A} balla sotto il temporale mentre il robot arrugginisce, cigola e si blocca.",
          "Il diluvio ferma i tirapiedi: {A} passa senza una goccia e spegne il robot dal tallone."],
        perde: ["Il robot spara acqua saponata: non è pioggia! {A} cola schiuma e il dono va in tilt."],
        ferito: ["Il robot scrolla il tetto e {A} si ritrova sotto una valanga di tegole. Testa a bozzi."],
        male: ["{A} scopre che i matrimoni pagano chi accompagna la sposa senza ombrello: nuova carriera."]
      },
      finale: ["Malumore scatena il diluvio finale: {A} ci passa in mezzo senza una goccia e stacca la spina.",
        "Sotto il temporale {A} non ha una goccia addosso. Malumore sì: starnuta, piange e smette."] },
    "Capelli che Crescono in un Attimo": { tag: "",
      attacco: {
        ok: ["{A} fa crescere i capelli come un lazo e lega insieme tre tirapiedi al palo del mercato.",
          "Un bambino è sul ramo alto: {A} lascia cadere una treccia e lui scende come da uno scivolo."],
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
    "Raddrizzare i Quadri": { tag: "",
      attacco: {
        ok: ["{A} raddrizza il ritratto del capo nel camion: i tirapiedi si mettono composti e se ne vanno.",
          "La foto del nonno della portinaia pende tra il caos: {A} la raddrizza e lei corre ad aiutare."],
        perde: ["{A} raddrizza un quadro astratto che era giusto storto: il dono offeso si ritira per sempre."],
        ferito: ["{A} raddrizza un quadro pesante, che cade sul piede. Alluce gonfio."]
      },
      robot: {
        ok: ["{A} raddrizza la targa del robot girando e girando, finché il robot si piega e cade su un fianco.",
          "Il robot porta un quadro storto sul petto: {A} lo raddrizza e lui, commosso, si ferma."],
        perde: ["Il robot è tutto storto, come un Picasso: {A} non regge e perde il tocco per sempre."],
        ferito: ["{A} sale su una sedia per raddrizzare il quadro del robot e cade di schiena."],
        male: ["Il museo civico assume {A} per le cornici: stipendio, silenzio e mai più costume."]
      },
      finale: ["{A} raddrizza il quadro dietro cui Malumore nasconde la leva: scatta la leva e crolla tutto.",
        "{A} raddrizza ogni quadro del covo. Malumore, abituato allo storto, impazzisce e si ritira."] },

    // ---------------- 🐕 LA SPALLA ----------------

    // ---------------- 🏚️ IL COVO SEGRETO ----------------

    // ---------------- 🎭 L'IDENTITÀ SEGRETA ----------------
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
  N: {"ok":{"A":0.9,"B":0.62,"C":0.34,"":0.3},"male":{"A":0.02,"B":0.1,"C":0.22,"":0.34},"ferito":0.1,"sale":0.035,"pesante":0.08,"rumore":2,"attSceso":0.5,"pesoBase":0.5,"pesoForza":0.08,"pesoAtt":0.45,"quanti":0.85,"grazia":2,"maledetta":1,"graziaPochi":3,"quantiDopo":0.8,"libero":0.25,"folla":8,"saleFolla":0.047,"chiude":0.65,"peso":{"pochi":{"arma":0.69,"rifugio":1.1,"trasporto":1.47,"compagno":0.9,"potere":0.669,"spalla":1.078,"covo":1.464,"identita":1.028},"medi":{"arma":0.72,"rifugio":1.3,"trasporto":1.08,"compagno":0.99,"potere":0.813,"spalla":1.085,"covo":1.247,"identita":1.095},"tanti":{"arma":0.88,"rifugio":1.01,"trasporto":1.25,"compagno":0.9,"potere":0.757,"spalla":1.068,"covo":1.244,"identita":1.171}},"fasi":10,"eventi":{"incontro":0.34,"incDa":1,"incGiorni":1,"allea":0.2,"ruba":0.7,"difArma":0.06,"difComp":{"A":0.12,"B":0.06,"C":-0.12},"alleaOk":0.15,"alleaMale":0.06,"elicottero":0.4,"elDa":2,"elSpan":4,"vantaggio":1}},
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
