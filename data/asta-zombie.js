/* =========================================================
   🧟 L'ASTA · SOPRAVVIVENZA ZOMBIE · le frasi del racconto finale (3 dic 2026)
   Ogni oggetto, per ogni emergenza che può incontrare, ha tre esiti:
     ok     = l'oggetto ti salva
     male   = sei fuori
     perde / ferito / scappa = te la cavi, ma perdi l'oggetto, resti ferito, il compagno scappa
   Le frasi sono «fatto ¦ battuta»: il fatto esce sempre, la battuta ogni tanto. {A} = chi gioca (mai aggettivi
   maschili o femminili su {A}: può essere chiunque). Gli oggetti C si salvano solo con un trucco credibile
   (fortuna, distrazione, passare inosservati), mai con la forza.
   tag: r = fa rumore (attira gli zombie), p = pesante (rallenta nelle fughe), s = silenzioso.
   Le emergenze: orda (arma) · notte, assedio (rifugio) · fuga (trasporto) · fame, ferita, panico (compagno).
   ========================================================= */
window.SG_ASTA_ZOMBIE = {
  ogg: {
    // ---------------- 🔪 L'ARMA ----------------
    "Machete da Giungla": { orda: {
      ok: ["Tre zombie sbucano dal vicolo: {A} li sistema col machete senza nemmeno rallentare. ¦ Giardinaggio estremo.",
        "{A} si apre la strada nell'orda col machete, un colpo per ogni passo."],
      perde: ["{A} pianta il machete in testa a uno zombie e non riesce più a tirarlo fuori. Si scappa a mani vuote."],
      ferito: ["Il machete fa il suo lavoro, ma uno zombie fa in tempo ad azzannare {A} al braccio, di striscio."],
      male: ["Sono troppi anche per un machete: l'orda travolge {A}, e la sua corsa finisce qui."] } },
    "Balestra Silenziosa con Dardi Infiniti": { tag: "s", orda: {
      ok: ["{A} abbatte gli zombie uno alla volta dal tetto, in silenzio: gli altri non capiscono da dove arrivano. ¦ Ninja di quartiere.",
        "Un dardo, uno zombie. Un dardo, uno zombie. {A} non fa un rumore e l'orda si sfoltisce da sola."],
      perde: ["Un dardo si incastra e la balestra si inceppa: {A} la tira in testa all'ultimo zombie e scappa."],
      ferito: ["{A} ricarica troppo piano: uno zombie arriva a graffiare la spalla prima del colpo buono."],
      male: ["Dardi infiniti, ma le mani sono due: l'orda arriva addosso a {A} prima della ricarica. ¦ Fuori."] } },
    "Fucile a Pompa che Fa Troppo Rumore": { tag: "r", orda: {
      ok: ["BOOM. Lo zombie davanti a {A} non c'è più. ¦ Adesso lo sanno anche i suoi amici.",
        "{A} spara due colpi e il vicolo si svuota. L'eco si sente fino in periferia."],
      perde: ["{A} spara finché il fucile fa click: niente più colpi. Lo usa come una mazza, poi lo molla per correre."],
      ferito: ["Il rinculo manda {A} lungo per terra: ne esce con un morso di striscio sulla caviglia."],
      male: ["Il primo colpo ne stende uno, il rumore ne chiama cinquanta: {A} resta senza cartucce e senza vie di fuga."] } },
    "Piede di Porco": { orda: {
      ok: ["{A} apre una porta col piede di porco e la richiude sul muso dell'orda. ¦ Doppio uso, zero spese.",
        "Col piede di porco {A} tiene lontani i primi zombie e intanto forza il cancello per scappare."],
      perde: ["{A} colpisce così forte che il piede di porco resta incastrato nella grata. Pazienza: si scappa."],
      ferito: ["Il piede di porco pesa: {A} si gira tardi e uno zombie morde la manica, e un po' il braccio."],
      male: ["{A} mena colpi a destra e a sinistra, ma l'orda chiude il cerchio: è finita."] } },
    "Katana Affilata a Mano": { tag: "s", orda: {
      ok: ["{A} affronta l'orda con la katana: un passo, un taglio, un passo, un taglio. ¦ Non si sporca nemmeno le scarpe.",
        "Cinque zombie in fila nel corridoio: {A} sguaina la katana e il corridoio torna libero."],
      perde: ["La katana si spezza contro un cancello di ferro: {A} resta con l'elsa in mano e scappa."],
      ferito: ["{A} gira la katana troppo largo e uno zombie si infila sotto il colpo: un morso di striscio sul fianco."],
      male: ["La katana taglia, ma l'orda non finisce mai: {A} si ferma per riprendere fiato, ed è un respiro di troppo."] } },
    "Cucchiaio da Minestra": { orda: {
      ok: ["{A} batte il cucchiaio su un bidone dall'altra parte della strada e scivola via mentre l'orda va a vedere. ¦ La minestra si mangia fredda.",
        "Contro l'orda il cucchiaio non serve: {A} si sdraia tra le macchine e trattiene il respiro finché non passano."],
      perde: ["{A} lancia il cucchiaio lontano per distrarli: funziona, ma adesso non ha più nemmeno quello."],
      ferito: ["{A} prova a difendersi col cucchiaio. Lo zombie non è impressionato: si scappa con un graffio sulla guancia."],
      male: ["{A} alza il cucchiaio, l'orda alza le braccia. ¦ Non è finita in parità."] } },

    // ---------------- 🏠 IL RIFUGIO ----------------
    "Bunker Anti-Atomico Sotterraneo": {
      notte: {
        ok: ["Nel bunker si dorme otto ore filate. {A} si sveglia solo per lamentarsi del cuscino.",
          "{A} conta le scatolette del bunker per addormentarsi: ne ha per due anni. ¦ Si addormenta a metà."],
        perde: ["Alle tre il generatore del bunker si spegne: nel buio totale {A} trova l'uscita e lascia il bunker per sempre."],
        ferito: ["{A} cade dalle scale del bunker al buio: una caviglia gonfia, ma la porta ha tenuto."],
        male: ["La porta del bunker tiene. È il condotto dell'aria che non tiene: {A} non vede l'alba."] },
      assedio: {
        ok: ["Cento zombie bussano al portellone d'acciaio. {A} accende la musica per non sentirli. ¦ Volume alto, pensieri bassi.",
          "L'orda graffia il portellone del bunker tutta la notte. {A} fa un solitario dopo l'altro. ¦ E perde lo stesso."],
        perde: ["Gli zombie non entrano, ma non se ne vanno: all'alba {A} esce dal retro e il bunker resta a loro."],
        ferito: ["Uno zombie si infila mentre {A} chiude il portellone: lo ricaccia fuori, ma con un morso sul polso."],
        male: ["{A} apre il portellone per vedere se se ne sono andati. ¦ Non se ne erano andati."] } },
    "Castello Medievale con Mura Alte": { tag: "p",
      notte: {
        ok: ["Dalle mura del castello {A} guarda la città al buio e dorme sonni tranquilli.",
          "{A} alza il ponte levatoio e passa la notte nella torre più alta. Di sotto, solo vento."],
        perde: ["Di notte il ponte levatoio cede cigolando: {A} scappa dalla torre con una corda fatta di lenzuola."],
        ferito: ["{A} fa la ronda sulle mura e scivola sul muschio: una brutta storta, ma le mura reggono."],
        male: ["Le mura sono altissime, ma qualcuno ha lasciato aperta la porticina delle cucine: per {A} è finita. ¦ Nei castelli c'è sempre una porticina."] },
      assedio: {
        ok: ["L'orda si ammassa sotto le mura e {A} le versa addosso l'olio della dispensa. ¦ Medioevo 1, zombie 0.",
          "Gli zombie cadono nel fossato del castello uno dopo l'altro. {A} li conta dai merli."],
        perde: ["Gli zombie salgono uno sull'altro fino ai merli: {A} lascia il castello dal passaggio segreto."],
        ferito: ["Uno zombie arriva in cima alle mura: {A} lo butta giù, ma ci rimette un morso sulla mano."],
        male: ["La montagna di zombie arriva ai merli prima dell'alba: per {A} è finita."] } },
    "Centro Commerciale": {
      notte: {
        ok: ["{A} passa la notte nel reparto materassi del centro commerciale. ¦ Ne prova sette prima di scegliere.",
          "{A} si chiude nel negozio di elettronica e abbassa la saracinesca. Fuori passano, dentro nessuno."],
        perde: ["Alle due scatta l'allarme antifurto: {A} lascia il centro commerciale prima che arrivi tutta la città."],
        ferito: ["Al buio {A} va a sbattere contro la scala mobile ferma: fronte aperta, ma niente zombie."],
        male: ["Il centro commerciale ha venti ingressi e {A} ne ha chiusi diciannove."] },
      assedio: {
        ok: ["{A} spinge cinquanta carrelli contro le porte a vetri: l'orda si ferma lì.",
          "{A} accende la musica ad alto volume dall'altra parte del centro commerciale: l'orda va lì a cercare."],
        perde: ["Le vetrate cedono una dopo l'altra: {A} scappa dall'uscita dei fornitori e il centro commerciale è perso."],
        ferito: ["Una vetrina esplode accanto a {A}: tagli dappertutto, ma l'orda si perde tra i negozi."],
        male: ["Le porte automatiche si aprono per l'orda come per i clienti di un sabato pomeriggio: {A} è fuori. ¦ Benvenuti."] } },
    "Baita in Montagna": {
      notte: {
        ok: ["Fuoco nel camino, porta sprangata, neve fuori: per {A} è la notte più tranquilla dell'apocalisse.",
          "Fuori nevica e cancella ogni traccia: nessuno zombie trova la strada della baita di {A}."],
        perde: ["Il camino fa troppo fumo e si vede da lontano: {A} lascia la baita prima che salgano."],
        ferito: ["{A} esce a prendere la legna e torna con una caviglia slogata sul ghiaccio."],
        male: ["Nella baita fa caldo, troppo: {A} si addormenta davanti al fuoco e non sente la porta che cede."] },
      assedio: {
        ok: ["Gli zombie salgono il sentiero gelato e scivolano giù uno dopo l'altro. {A} li guarda dalla finestra. ¦ Pista nera.",
          "{A} spranga la porta della baita col tavolo di quercia. Gli zombie spingono fino all'alba, poi si stancano."],
        perde: ["La porta di legno non regge: {A} scappa dalla finestra sul retro e scende a valle."],
        ferito: ["{A} tiene chiusa la porta con la schiena tutta la notte: la porta regge, la spalla un po' meno."],
        male: ["La baita è di legno, gli zombie sono tanti: prima dell'alba la porta va giù, e {A} con lei."] } },
    "Caserma dei Pompieri": {
      notte: {
        ok: ["{A} dorme nella caserma dei pompieri, con un orecchio sulla sirena e un piede sul palo per scendere. ¦ Allenamento.",
          "{A} passa la notte sull'autoscala alzata della caserma, a venti metri da terra. ¦ Panorama compreso."],
        perde: ["Un'auto in fiamme sfonda il portone della caserma: {A} scivola giù dal palo e scappa dal cortile."],
        ferito: ["{A} scende dal palo al buio troppo in fretta: le mani bruciate, ma la caserma tiene."],
        male: ["La caserma ha un portone enorme, e di notte {A} non l'ha chiuso del tutto. ¦ Un errore da pompiere."] },
      assedio: {
        ok: ["L'orda circonda la caserma: {A} apre l'idrante e li spazza via fino in fondo alla strada.",
          "{A} chiude i portoni della caserma e accende la sirena dal tetto: l'orda gira a vuoto per tutta la notte."],
        perde: ["Gli zombie entrano dal garage: {A} sale sull'autoscala e scappa sui tetti, la caserma è persa."],
        ferito: ["Il getto della manichetta è così forte che sbatte {A} contro un muro. ¦ Gli zombie se ne vanno, la schiena no."],
        male: ["L'idrante resta senz'acqua proprio quando serve: l'orda entra, e per {A} è finita."] } },
    "Stanza di Cartone": {
      notte: {
        ok: ["La stanza di cartone di {A} non sembra un rifugio, e infatti nessuno ci guarda dentro. ¦ Si dorme come un pacco in attesa di consegna.",
          "Un'orda passa accanto alla stanza di cartone: per loro è spazzatura. {A} trattiene il respiro."],
        perde: ["Comincia a piovere: la stanza di cartone si affloscia addosso a {A}, che se ne va gocciolando."],
        ferito: ["{A} si gira nel sonno e la stanza di cartone crolla: notte da incubo e schiena a pezzi."],
        male: ["Uno zombie inciampa nella stanza di cartone di {A}. Poi guarda dentro."] },
      assedio: {
        ok: ["L'orda annusa la stanza di cartone e se ne va: sa solo di cartone bagnato. {A} ringrazia la pioggia.",
          "Gli zombie inciampano nella stanza di cartone di {A}, si rialzano e tirano dritto. Dentro, nessuno respira."],
        perde: ["Uno zombie si appoggia alla stanza di cartone e la schiaccia: {A} rotola fuori e scappa a gambe levate."],
        ferito: ["Gli zombie prendono a calci la stanza di cartone per sbaglio: {A} ne esce pieno di lividi, ma ancora in gioco."],
        male: ["Il cartone non ferma neanche la pioggia. Figurarsi l'orda: {A} è fuori."] } },

    // ---------------- 🚗 IL TRASPORTO ----------------
    "Jeep 4x4 con Mitragliatrice": { tag: "r", fuga: {
      ok: ["{A} esce dalla città sulla jeep, la mitragliatrice che canta. ¦ Si sente fino al mare.",
        "La jeep di {A} salta il guard-rail e lascia l'orda nella polvere. ¦ E mezza città a chiedersi chi è."],
      perde: ["La jeep sfonda tre barricate e alla quarta resta incastrata: {A} prosegue a piedi."],
      ferito: ["La jeep si ribalta in curva: {A} esce strisciando dal finestrino con una costola incrinata."],
      male: ["La mitragliatrice fa un rumore d'inferno: davanti alla jeep di {A} si para un muro di zombie."] } },
    "Moto da Enduro": { tag: "r", fuga: {
      ok: ["{A} taglia per i campi in moto, salta un fosso e lascia l'orda nella polvere.",
          "{A} prende la moto e sale su per i sentieri di montagna: dove passa la moto, l'orda non arriva."],
      perde: ["La moto resta senza benzina in mezzo al ponte: {A} la spinge per un po', poi la lascia lì."],
      ferito: ["{A} prende una buca a tutta velocità: un volo, un gomito sbucciato, ma la moto è ancora in piedi."],
      male: ["Una curva, una macchia d'olio, la moto scivola: l'orda arriva prima che {A} si rialzi."] } },
    "Cavallo Docile": { fuga: {
      ok: ["Il cavallo non si spaventa nemmeno davanti all'orda: {A} ci passa in mezzo al trotto. ¦ Docile, ma con coraggio.",
          "{A} esce dalla città al galoppo per i campi: niente benzina, niente rumore, niente zombie. ¦ Old style."],
      perde: ["Il cavallo sente l'odore degli zombie, si impenna e sparisce al galoppo. Senza {A}."],
      ferito: ["Il cavallo salta una macchina, {A} no: caduta dura, ma il cavallo aspetta che risalga."],
      male: ["Il cavallo disarciona {A} proprio davanti all'orda, poi se ne va. ¦ Docile con tutti, ma non con l'orda."] } },
    "Auto Ibrida Silenziosa ma Bassa": { tag: "s", fuga: {
      ok: ["L'auto ibrida scivola via in elettrico, senza un rumore: l'orda non si accorge nemmeno della fuga di {A}.",
          "{A} spegne i fari e scivola via in elettrico, a passo d'uomo: l'orda non sente arrivare niente."],
      perde: ["L'auto è bassa e il primo marciapiede le strappa via la coppa dell'olio: {A} scende e corre."],
      ferito: ["{A} non vede la buca e l'auto bassa ci finisce dentro: testa contro il volante, ma si riparte."],
      male: ["L'auto di {A} è silenziosa, ma bassa: si incaglia su un mucchio di zombie e non va più né avanti né indietro."] } },
    "Carrello della Spesa": { fuga: {
      ok: ["{A} si lancia in discesa sul carrello della spesa: l'orda non tiene il passo. ¦ Il freno non c'è, ma non serve.",
        "{A} lancia giù per la rampa un carrello pieno di lattine: l'orda segue il rumore, e la strada si libera."],
      perde: ["Una ruota del carrello si blocca: {A} lo spinge addosso agli zombie e scappa a piedi."],
      ferito: ["Il carrello sbanda e si ribalta: {A} rotola sull'asfalto e si rialza zoppicando."],
      male: ["Il carrello della spesa di {A} va dritto, la strada no: finisce in mezzo all'orda. ¦ Corsia sbagliata."] } },

    "Monopattino Scarico": { fuga: {
      ok: ["Il monopattino è scarico, ma la strada è in discesa: {A} scende a tutta velocità senza fare un rumore. ¦ Ecologico.",
        "{A} spinge piano il monopattino scarico, come un passante qualunque: nessuno zombie si gira."],
      perde: ["In salita il monopattino scarico è un peso: {A} lo molla sul marciapiede e prosegue a piedi."],
      ferito: ["La ruotina del monopattino si infila in un tombino: {A} vola oltre il manubrio e atterra sulle ginocchia."],
      male: ["Il monopattino di {A} si ferma del tutto in mezzo all'incrocio, con l'orda da tutte e due le parti."] } },

    // ---------------- 🤝 IL COMPAGNO ----------------
    "Il Bambino Piccolo che Piange Sempre": { tag: "r",
      fame: {
        ok: ["Il bambino piange davanti a un furgone abbandonato: {A} lo apre e dentro ci sono merendine per un mese. ¦ Aveva ragione lui.",
          "Il bambino smette di piangere solo davanti alle caramelle: {A} ne trova un sacchetto e mangiano tutti e due."],
        scappa: ["Il bambino corre dietro a un cagnolino e sparisce: lo troverà un'altra famiglia. {A} resta senza."],
        ferito: ["Il bambino vuole solo biscotti al cioccolato: {A} gira tre supermercati e torna con una caviglia storta."],
        male: ["Il bambino ha fame e piange. Forte. L'orda arriva a sentire, e {A} non fa in tempo a scappare."] },
      ferita: {
        ok: ["Il bambino ha uno zainetto con dentro cerotti dei cartoni animati: la ferita di {A} si chiude. ¦ Con un cerotto coi dinosauri.",
          "Il bambino tiene premuta la garza sulla ferita di {A} come gli hanno insegnato all'asilo. Funziona."],
        scappa: ["Il bambino si spaventa vedendo la ferita di {A} e scappa piangendo. Lo raccoglie un'altra famiglia."],
        ferito: ["Il bambino piange per la ferita di {A} e l'orda si avvicina: si scappa con la ferita ancora aperta."],
        male: ["{A} sanguina, il bambino piange, l'orda arriva. ¦ Nell'ordine."] },
      panico: {
        ok: ["{A} dà al bambino il telefono con un cartone animato: smette di piangere e l'orda passa oltre. ¦ Il primo tablet che salva una vita.",
          "Il bambino si addormenta proprio nel momento giusto: {A} lo tiene in braccio e scivola via in silenzio."],
        scappa: ["Nel panico il bambino lascia la mano di {A} e sparisce in mezzo a un gruppo di sopravvissuti."],
        ferito: ["Il bambino piange, {A} lo prende in braccio e scappa: inciampa, e la caviglia fa crack."],
        male: ["Il bambino piange, il panico sale, l'orda arriva prima del silenzio: {A} è fuori."] } },
    // ---------------- (gli altri compagni) ----------------
    "Medico Chirurgo": {
      fame: {
        ok: ["Il medico sa quali bacche si mangiano e quali no: {A} cena senza sorprese.",
          "Il medico di {A} trasforma due patate e un barattolo di fagioli in una cena vera. ¦ Precisione chirurgica."],
        scappa: ["Il medico va a cercare cibo da solo e non torna più: {A} lo aspetta fino a sera."],
        ferito: ["Il medico divide l'ultima scatoletta in parti uguali: {A} resiste, ma è debole."],
        male: ["Il medico dice che senza cibo si resiste settimane. {A} esce a cercarlo prima, e nel posto sbagliato."] },
      ferita: {
        ok: ["Un graffio si infetta: il medico lo pulisce e lo ricuce in dieci minuti. {A} torna in pista. ¦ Senza nemmeno il ticket.",
          "Il medico ricuce la gamba di {A} a lume di candela con ago e filo da cucito. ¦ Punti perfetti."],
        scappa: ["Il medico ricuce {A}, poi decide che qui è troppo pericoloso e se ne va con la sua borsa."],
        ferito: ["Senza attrezzi il medico fa quello che può: {A} resta con una brutta ferita alla gamba."],
        male: ["Il medico arriva tardi: la ferita di {A} era più profonda di quanto sembrava."] },
      panico: {
        ok: ["Mentre tutti urlano, il medico parla piano e fa respirare {A}. ¦ Gratis, senza appuntamento.",
          "Il medico dà a {A} una pastiglia e un ordine: respira. Il panico passa, l'orda pure."],
        scappa: ["Nel panico generale il medico prende la porta e sparisce: {A} resta senza nessuno."],
        ferito: ["Nel caos {A} si taglia con un vetro: il medico fascia, ma la mano resta messa male."],
        male: ["Il panico è contagioso: {A} scappa alla cieca e finisce dritto in un vicolo pieno di zombie."] } },
    "Ex Ranger Forestale": {
      fame: {
        ok: ["Il ranger mette tre trappole e all'alba ci sono due conigli. {A} non fa domande.",
          "Il ranger insegna a {A} quali funghi si mangiano. Funziona: si mangia."],
        scappa: ["Il ranger va a caccia nel bosco e ritrova la strada di casa sua: {A} non lo rivede più."],
        ferito: ["Il ranger trova solo radici amare: {A} mangia lo stesso, e passa la notte col mal di pancia."],
        male: ["Il ranger caccia benissimo, ma l'orda caccia meglio: arriva prima della preda e {A} non fa in tempo."] },
      ferita: {
        ok: ["Il ranger steccava le zampe ai cervi: con la caviglia di {A} è uguale. ¦ Solo più lamentele.",
          "Il ranger trova le erbe giuste nel bosco e fa un impacco sulla ferita di {A}. Al mattino si cammina."],
        scappa: ["Il ranger fascia {A}, dice che va a cercare aiuto e non si vede più."],
        ferito: ["Il ranger fa una stecca coi rami: {A} riesce a camminare, ma piano."],
        male: ["La ferita si infetta e nel bosco non c'è niente per curarla: per {A} è finita."] },
      panico: {
        ok: ["Il ranger fa segno di stare zitti e fermi: l'orda passa a un metro e {A} non respira nemmeno.",
          "Il ranger porta {A} su un albero in dieci secondi: l'orda passa sotto senza alzare la testa."],
        scappa: ["Il ranger perde la pazienza col panico di {A} e sparisce tra gli alberi. Non torna."],
        ferito: ["Nella fuga {A} cade in un fosso: il ranger aiuta a uscire, ma il polso è slogato."],
        male: ["Nel panico {A} corre dalla parte sbagliata: il ranger grida, ma è troppo tardi."] } },
    "Cane Addestrato ma che Abbaia": { tag: "r",
      fame: {
        ok: ["Il cane fiuta una dispensa piena sotto un pavimento: {A} lo riempirebbe di baci.",
          "Il cane porta a {A} un salame intero, rubato chissà dove. ¦ Meglio non chiedere."],
        scappa: ["Il cane di {A} sente un odore di salsicce lontano e parte di corsa. Non torna."],
        ferito: ["Il cane trova del cibo, ma è scaduto da mesi: {A} lo mangia lo stesso, e lo paga."],
        male: ["Il cane abbaia a una lattina e gli rispondono tutti gli zombie della zona: {A} non ha dove scappare."] },
      ferita: {
        ok: ["Il cane lecca la ferita di {A} e poi guida tutti fino a una farmacia. ¦ Addestrato, appunto.",
          "Il cane fa la guardia accanto a {A} tutta la notte, mentre la ferita si chiude. Abbaia solo una volta."],
        scappa: ["Il cane resta accanto a {A} finché sente qualcosa nel buio: parte di corsa e non torna più."],
        ferito: ["Il cane abbaia per chiamare aiuto: arriva aiuto, ma arrivano anche due zombie. {A} ne esce con un altro morso."],
        male: ["Il cane abbaia per chiamare aiuto. Arrivano gli zombie, non i soccorsi: per {A} è finita."] },
      panico: {
        ok: ["Il cane ringhia contro l'orda e la tiene lontana mentre {A} si mette al sicuro.",
          "Il cane tira {A} per la manica nella direzione giusta. ¦ Addestrato, appunto."],
        scappa: ["Il panico di {A} contagia anche il cane: abbaia, gira su se stesso e scappa via."],
        ferito: ["Il cane abbaia, {A} scappa e prende in pieno un cartello stradale."],
        male: ["Il cane abbaia, abbaia, abbaia. Gli zombie arrivano, arrivano, arrivano. E {A} è fuori."] } },
    "Amico Silenzioso": { tag: "s",
      fame: {
        ok: ["L'amico silenzioso di {A} sparisce per un'ora e torna con due scatolette. Non dice dove le ha prese.",
          "L'amico silenzioso indica a {A} un tombino: sotto c'è la dispensa di un ristorante. Sempre senza una parola."],
        scappa: ["L'amico silenzioso se ne va senza una parola: {A} se ne accorge solo la sera."],
        ferito: ["L'amico silenzioso divide il cibo con {A}: è poco, ma a gesti è difficile chiederne di più."],
        male: ["L'amico silenzioso sa dove c'è da mangiare, ma non dice che lì ci sono anche gli zombie. {A} lo scopre da sé."] },
      ferita: {
        ok: ["L'amico silenzioso ricuce la ferita di {A} senza dire una parola. ¦ Neanche ahi.",
          "L'amico silenzioso porta {A} in spalla per due chilometri fino a una farmacia. Senza fiatare."],
        scappa: ["L'amico silenzioso fascia {A}, poi esce senza dire niente. Non torna."],
        ferito: ["L'amico silenzioso fa quello che può: la ferita di {A} resta, il silenzio pure."],
        male: ["La ferita di {A} peggiora e l'amico silenzioso non chiama aiuto. ¦ Coerente fino alla fine."] },
      panico: {
        ok: ["Tutti urlano, l'amico silenzioso no: prende {A} per mano e trova l'uscita.",
          "L'amico silenzioso mette una mano sulla spalla di {A}. Basta quella: l'orda passa senza vederli."],
        scappa: ["Nel caos l'amico silenzioso molla {A} e sparisce. Che è un po' il suo stile."],
        ferito: ["L'amico silenzioso indica un'uscita, {A} non capisce e va a sbattere contro una porta a vetri."],
        male: ["L'amico silenzioso vede gli zombie per primo, e non dice niente: per {A} è finita."] } },
    "Quello che Urla Quando Vede uno Zombie": { tag: "r",
      fame: {
        ok: ["Il compagno urla da un balcone e l'orda corre lì sotto: intanto {A} svuota il bar di fronte. ¦ Utile, per una volta.",
          "Il compagno urla davanti alla pizzeria, gli zombie escono a cercarlo e {A} entra dal retro a fare scorta."],
        scappa: ["Il compagno di {A} vede uno zombie e scappa via urlando. Non smette per tutta la strada, e non torna."],
        ferito: ["{A} trova del cibo, il compagno vede un'ombra e urla: si scappa a mani quasi vuote, con una caviglia storta."],
        male: ["{A} entra in un supermercato. Il compagno vede uno zombie e urla. Ne arrivano trecento."] },
      ferita: {
        ok: ["Il compagno urla così forte per la ferita di {A} che un medico si affaccia e scende ad aiutare.",
          "Il compagno urla alla vista della ferita, l'orda corre verso di lui e {A} si medica in pace dietro un muro."],
        scappa: ["Il compagno vede la ferita di {A}, urla e scappa. Dal ferito, non dagli zombie."],
        ferito: ["Il compagno urla per la ferita di {A}: arrivano due zombie, e un'altra ferita."],
        male: ["La ferita di {A} si poteva curare. Le urla del compagno no: l'orda arriva in cinque minuti."] },
      panico: {
        ok: ["Il compagno urla dal terzo piano: l'orda si ammassa sotto il palazzo e {A} esce dal retro.",
          "Il compagno urla, l'orda si gira verso di lui e {A} lo trascina dentro un ascensore appena in tempo."],
        scappa: ["Il compagno urla, urla e scappa: {A} lo sente urlare per un altro chilometro."],
        ferito: ["Il compagno urla nell'orecchio di {A}, che per lo spavento cade dalle scale."],
        male: ["Il compagno vede uno zombie e urla. L'orda arriva al rifugio, {A} scappa, ma non abbastanza."] } }
  },

  // ---------------- quando il posto è vuoto (l'oggetto perso, il compagno scappato) ----------------
  senza: {
    orda: { ok: ["{A} non ha più un'arma: si arrampica su un lampione e aspetta che l'orda si annoi.",
        "{A} si chiude in una macchina con le sicure abbassate e aspetta che l'orda passi. ¦ La radio non va, ma va bene così."],
      ferito: ["A mani nude contro l'orda: {A} ne esce, ma con un morso di striscio.",
        "{A} si difende con un cartello stradale strappato al volo: ne esce, ma con una mano graffiata."],
      male: ["Senza un'arma {A} può solo correre. Non basta.",
        "{A} prova a scavalcare un cancello senza un'arma per tenerli lontani. Il cancello è troppo alto."] },
    notte: { ok: ["Senza un rifugio, {A} passa la notte dentro un cassonetto. ¦ Nessuno ci guarda, nessuno vuole guardarci.",
        "{A} passa la notte sul tetto di un autobus, con la scaletta tirata su. ¦ Vista sulle stelle compresa."],
      ferito: ["{A} dorme all'aperto, al freddo: all'alba trema dalla testa ai piedi.",
        "{A} dorme in una cantina allagata: all'alba ha la febbre e le ossa a pezzi."],
      male: ["Senza un tetto la notte è lunga: {A} non la vede finire.",
        "{A} sceglie un portone qualunque per dormire. Era il portone sbagliato."] },
    assedio: { ok: ["L'orda trova {A} allo scoperto, ma {A} si infila sotto una macchina e aspetta che passino.",
        "L'orda arriva, {A} sale su un traliccio e aspetta. ¦ Gli zombie non sanno arrampicarsi, per fortuna."],
      ferito: ["Senza muri intorno, {A} scappa tra le macchine e ne esce con un graffio sulla schiena.",
        "L'orda trova {A} in mezzo alla strada: si scappa saltando da un'auto all'altra, e un salto va storto."],
      male: ["Senza un rifugio e con l'orda intorno, {A} non ha dove andare.",
        "Senza un posto dove chiudersi, l'orda circonda {A} in mezzo alla piazza."] },
    fuga: { ok: ["Senza mezzi {A} corre a piedi, e corre bene: l'orda resta indietro.",
        "{A} scappa saltando da un tetto all'altro: l'orda resta giù a guardare."],
      ferito: ["A piedi {A} scappa, ma salta un muretto e atterra male su un ginocchio.",
        "{A} scappa a piedi attraverso un cantiere e si taglia una gamba su una lamiera."],
      male: ["A piedi non si scappa a un'orda intera: {A} è fuori.",
        "{A} corre, corre, ma l'orda non si stanca mai. {A} sì."] },
    fame: { ok: ["Senza nessuno accanto, {A} trova una scatoletta di tonno in un'auto abbandonata. ¦ Cena di gala.",
        "{A} trova un distributore automatico ancora pieno, lo apre con un sasso. ¦ Pranzo a base di cracker e cioccolata."],
      ferito: ["Senza nessuno con cui dividere la ricerca, {A} mangia quel che trova: poco e niente.",
        "{A} mangia una scatoletta gonfia. Non era una buona idea, e la pancia lo ricorderà a lungo."],
      male: ["Senza nessuno, con la fame che morde, {A} entra nel posto sbagliato per un pacco di cracker.",
        "{A} esce a cercare da mangiare troppo lontano, e non trova la strada del ritorno."] },
    ferita: { ok: ["Senza nessuno accanto, {A} si disinfetta la ferita con la grappa di un bar e stringe i denti. ¦ Salute.",
        "{A} trova una cassetta del pronto soccorso in un'auto della polizia e si medica da sé."],
      ferito: ["Nessuno a curare {A}: la ferita resta, e brucia.",
        "{A} si fascia la ferita con una maglietta. Tiene, più o meno."],
      male: ["Senza nessuno a dare una mano, la ferita di {A} peggiora fino alla fine.",
        "La ferita di {A} si infetta, e senza nessuno ad aiutare non c'è niente da fare."] },
    panico: { ok: ["Senza nessuno accanto, {A} si chiude in un armadio e conta fino a mille. Funziona.",
        "{A} si nasconde in una lavatrice di una lavanderia a gettoni. Nessuno ci guarda. ¦ Centrifuga evitata."],
      ferito: ["Senza nessuno accanto, nel panico, {A} scappa giù per le scale e ne fa metà rotolando.",
        "Nel panico {A} sfonda una porta a spallate: si passa, ma la spalla fa un rumore strano."],
      male: ["Nel panico, senza nessuno a dire «fermati», {A} corre dritto in mezzo all'orda.",
        "Nel panico {A} apre la porta sbagliata. Dall'altra parte c'è l'orda."] }
  },

  // ---------------- il finale ----------------
  finale: {
    alba: ["All'alba arrivano i soccorsi e trovano {A}, ancora in piedi in mezzo alle macerie. ¦ Con la faccia di chi non ci crede neanche un po'.",
      "Il sole sorge su una città vuota. Le sirene si avvicinano: {A} ce l'ha fatta. ¦ Prima doccia da una settimana."],
    elicottero: ["All'alba arriva l'elicottero dei soccorsi, ma c'è posto per uno solo: sale {A}. {B} resta a terra a salutare. ¦ Con poco entusiasmo."]
  }
};
