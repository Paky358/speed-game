/* =========================================================
   🏎️ L'ASTA · LA SCUDERIA · il mondo e le frasi del racconto della gara (24 dic 2026, il proprietario: «sì, facciamo la scuderia»).
   SPENTO: il file non sta in js/elenco-giochi.js finché il proprietario non ha letto le storie. Lo stesso motore e lo stesso disegno dello
   zombie (js/asta-zombie.js, js/asta-zombie-vista.js): qui il MONDO (SG_ASTA_MONDI.scuderia) e le FRASI (SG_ASTA_SCUDERIA). Le carte: data/asta-scuderia.js.
   LA STORIA: scuderie rivali al Gran Premio, la macchina è buona e uguale per tutti; si comprano 🏎️ il pilota, 🔩 l'accessorio, 🧰 chi sta ai box e
   📣 il tifo in tribuna (nei dati il posto si chiama «asso»). Il giro 1 è sempre 🚦 la partenza (il pilota), poi 🏁 sorpasso, 🌧️ acquazzone, 💨 rettilineo, 🛞 pit stop, 🔧 guasto, 🌀 caos in
   pista, 📋 commissari. Si esce col RITIRO; al posto della ferita la MACCHINA AMMACCATA (un buon pit stop la rimette a nuovo). Eventi rari:
   🅿️ nel paddock (chi ha meno prova a portarsi via la cosa migliore; difendono il pilota e i box) e 🏁 l'ultimo giro (corsa = il pilota, l'ultima curva = il tifo).
   LE REGOLE (guida intera: D:\\SG-asta-prove\\scuderia\\frasi\\GUIDA.md; docs/giochi/asta.md): ogni oggetto, anche il più scarso, ha il suo momento bello,
   credibile e buffo, mai un miracolo; nessuno si fa male; niente marche, piloti, scuderie o circuiti veri; {A} mai maschile né femminile.
   tag: r = si fa notare, p = pesante (frena sul rettilineo), s = discreto. Ogni frase è «fatto ¦ battuta».
   ========================================================= */
window.SG_ASTA_SCUDERIA = {
  ogg: {
    // ---------------- 🏎️ IL PILOTA ----------------
    "Campionessa del Mondo in Carica": { tag: "r",
      partenza: {
        ok: ["La campionessa sbadiglia, scatta al verde e in curva ha già sistemato la macchina di {A} davanti. ¦ Che noia.",
          "La campionessa fa partire la macchina di {A} mentre gli altri guardano ancora il suo casco col numero uno."],
        perde: ["La campionessa trova il sedile senza il suo nome ricamato, scende e molla il volante di {A}. ¦ «Così no»."],
        ferito: ["La campionessa parte firmando un autografo dal finestrino: lo specchietto di {A} resta al tifoso."]
      },
      sorpasso: {
        ok: ["La campionessa fa al rivale il segno «prego, guarda come si fa» e passa con la macchina di {A}.",
          "Il rivale riconosce il casco, si emoziona e le fa strada: la macchina di {A} sfila. ¦ Ha il suo poster."],
        perde: ["Chiamano la campionessa per la conferenza stampa: accosta, saluta {A} e va. ¦ Contratto è contratto."],
        ferito: ["La campionessa sorpassa guardandosi sul maxischermo e piega l'ala di {A} contro un cartellone."],
        male: ["La campionessa dà lezioni di sorpasso via radio e infila la macchina di {A} nella ghiaia. ¦ «Ecco, così no»."]
      } },
    "Collaudatore di Auto da Corsa": { tag: "s",
      partenza: {
        ok: ["Il collaudatore conosce quella frizione così bene che la chiama per nome: la macchina di {A} vola.",
          "Al via il collaudatore sente un «tic», stringe un bullone e scatta: la macchina di {A} è in testa. ¦ Era il tic."],
        perde: ["Il collaudatore dichiara il test superato, firma il foglio e scende. A {A} resta la ricevuta."],
        ferito: ["Il collaudatore vuole testare il paraurti, già che c'è: quello di {A} si piega. ¦ Annotato."]
      },
      sorpasso: {
        ok: ["Il collaudatore fa al rivale: «Senti quel rumorino?». Lui spegne la radio per ascoltare e {A} lo saluta.",
          "Il collaudatore frena più tardi del rivale: sa dove tiene la gomma, lì ne ha già rotte tre. {A} passa."],
        perde: ["Arriva una macchina nuova da provare: il collaudatore molla {A}. ¦ Ha ancora la plastica."],
        ferito: ["Il collaudatore vuole vedere se l'ala flette: la appoggia al muretto. L'ala di {A} resta flessa."],
        male: ["«Ora provo la frenata nella ghiaia», dice il collaudatore. Funziona: la gara di {A} si ferma lì."]
      } },
    "Stuntman del Cinema": { tag: "r",
      partenza: {
        ok: ["Lo stuntman sente «via!», crede che sia un ciak e fa la partenza della vita per la macchina di {A}.",
          "Tutti si ammucchiano: lo stuntman passa su due ruote e la macchina di {A} riatterra in testa al gruppo."],
        perde: ["Lo stuntman cerca la cinepresa, non la trova, scende offeso e pianta in asso {A}. ¦ Niente ciak, niente corsa."],
        ferito: ["Lo stuntman parte con un testacoda spettacolare: applausi, e il paraurti di {A} a penzoloni."]
      },
      sorpasso: {
        ok: ["Lo stuntman guarda il cielo con un terrore da Oscar: il rivale guarda su e la macchina di {A} passa.",
          "Lo stuntman passa in un buco largo un capello: l'ha provato in tre film. {A} trattiene ancora il fiato."],
        perde: ["Telefona il regista: serve uno che cada da una scala. Lo stuntman saluta {A} e corre sul set."],
        ferito: ["Lo stuntman passa di traverso per fare scena: la portiera di {A} ora si chiude con lo spago."],
        male: ["Lo stuntman esce di pista rotolando nel fieno e si inchina. La gara di {A} finisce qui. ¦ «Buona!»"]
      } },
    "Rallista dei Ghiacci": { tag: "",
      partenza: {
        ok: ["Il rallista parte di traverso come sul lago gelato, scodinzola nel mucchio: la macchina di {A} ne esce prima.",
          "Il rallista sente l'asfalto e piange di gioia: «Non è ghiaccio!». La macchina di {A} schizza in testa."],
        perde: ["Il rallista suda, sventola la sciarpa, apre i finestrini. Poi molla {A} e cerca un congelatore."],
        ferito: ["Il rallista parte di lato per abitudine e il paraurti di {A} assaggia il muretto."]
      },
      sorpasso: {
        ok: ["Il rallista fa la curva tutto storto, saluta il rivale dal finestrino di lato: sorpasso per {A}.",
          "Il rivale scivola sull'olio, il rallista sul viscido ci è nato: lo infila di traverso davanti a {A}."],
        perde: ["Il rallista aspetta che il navigatore gli legga le curve. Non c'è nessuno: scende e lascia {A}."],
        ferito: ["Il rallista tira il freno a mano a ogni curva: la macchina di {A} colleziona bozzi dietro."],
        male: ["Il rallista cerca un cumulo di neve per appoggiarsi. Trova ghiaia: la gara di {A} finisce lì."]
      } },
    "Ex Campione Tornato dalla Pensione": { tag: "",
      partenza: {
        ok: ["L'ex campione si toglie la dentiera, la mette in tasca e parte come nel '79. {A} ha i brividi.",
          "Il ginocchio dell'ex campione scricchiola al momento giusto: frizione perfetta, {A} è già davanti a tutti."],
        perde: ["L'ex campione fa mezza curva, dice «bello, ho rivissuto» e lascia il volante di {A} per sempre."],
        ferito: ["L'ex campione cerca gli occhiali da vicino proprio al verde: da dietro arrivano e il baule di {A} si ammacca."]
      },
      sorpasso: {
        ok: ["L'ex campione sbuca da un passaggio chiuso nell'83: lui non lo sapeva e va benissimo per {A}. ¦ Nessuno lo avvisi.",
          "L'ex campione saluta il rivale: era suo allievo. Quello si commuove e fa passare la macchina di {A}."],
        perde: ["L'ex campione ha le terme prenotate alle cinque. Saluta {A} con l'accappatoio già addosso."],
        ferito: ["L'ex campione frena dove frenava ai suoi tempi: ora c'è un muretto, e il fondo della macchina di {A} si apre."],
        male: ["L'ex campione racconta del '79, si distrae e parcheggia nella ghiaia la macchina di {A}. ¦ «Che gara!»"]
      } },
    "Prodigio dei Kart": { tag: "",
      partenza: {
        ok: ["Il prodigio dei kart si infila sotto i gomiti di tutti, come la domenica: al muretto {A} salta di gioia.",
          "Con due elenchi del telefono sotto il sedere, il prodigio vede il verde per primo: {A} scatta in piedi."],
        perde: ["Il prodigio si ricorda la verifica di matematica di domani, saluta {A} e va a fare le tabelline."],
        ferito: ["Il prodigio dei kart crede di essere largo un metro: la macchina di {A} no, e si gratta un fianco."]
      },
      sorpasso: {
        ok: ["Il prodigio fa al rivale la linguaccia. Quello si offende e sbaglia curva: {A} non crede ai suoi occhi.",
          "Il prodigio passa rasoterra dove un adulto non oserebbe. Al muretto {A} resta senza fiato. ¦ Davanti!"],
        perde: ["Sono le otto e mezza: il prodigio sbadiglia, abbraccia il suo orsetto e lascia {A} per il letto."],
        ferito: ["Il prodigio soffia la sua gomma da masticare a pallone, non vede nulla e {A} perde uno specchietto."],
        male: ["Il prodigio punta il trofeo al posto della curva, occhi a cuore: ghiaia, e {A} ha finito."]
      } },
    "Campionessa di Motocross": { tag: "",
      partenza: {
        ok: ["La campionessa di motocross parte in piedi sui pedali, urla «hop!» e {A} si ritrova davanti a tutti.",
          "La campionessa di motocross vede il mucchio, salta il cordolo e la macchina di {A} atterra al comando."],
        perde: ["La campionessa cerca il manubrio e non lo trova: «Senza manubrio non guido». E saluta {A}."],
        ferito: ["La campionessa prova a impennare una macchina: non si può, e quella di {A} ricade col naso storto."]
      },
      sorpasso: {
        ok: ["La campionessa strappa la pellicola sporca dalla visiera, vede il varco e porta {A} oltre il rivale.",
          "Il rivale la chiude nella polvere: lei nel fango ci è nata, sbuca davanti e a {A} manda un bacio infangato."],
        perde: ["La campionessa vede una pista di fango fuori dal circuito, scende e molla {A}. ¦ Richiamo di casa."],
        ferito: ["La campionessa salta il cordolo: passa, ma la macchina di {A} si ammacca sotto e suona come una campana."],
        male: ["La campionessa cerca il salto più bello e lo trova in una duna: macchina di {A} insabbiata. ¦ Voto: dieci."]
      } },
    "Pilota di Caccia": { tag: "r",
      partenza: {
        ok: ["Il pilota di caccia dice «torre, chiedo il decollo», si risponde da solo e decolla. Al muretto {A} saluta.",
          "Abituato al decollo dalla portaerei, il pilota non sbatte ciglio e la macchina di {A} vola via."],
        perde: ["Il pilota di caccia cerca il cielo, trova un tettuccio e si intristisce. Lascia {A} per le nuvole."],
        ferito: ["Il pilota di caccia tira il volante per decollare: se ne viene un pezzo di cruscotto di {A}."]
      },
      sorpasso: {
        ok: ["«Bersaglio a ore dodici», dice il pilota, mette gli occhiali a specchio e lo infila. {A} fa il saluto.",
          "Il pilota di caccia saluta il rivale con due dita, al rallentatore, mentre gli passa davanti. {A} si commuove."],
        perde: ["Il pilota di caccia cerca il tasto per lanciarsi col paracadute. Non c'è: scende a piedi e molla {A}."],
        ferito: ["Il pilota fa il giro della morte, o ci prova: la macchina di {A} salta sul cordolo e si incrina."],
        male: ["«Atterraggio di emergenza!», annuncia il pilota, e posa la macchina di {A} nella ghiaia. Fine."]
      } },
    "Regina delle Gare in Salita": { tag: "",
      partenza: {
        ok: ["C'è un dosso di mezzo metro: la regina delle salite si illumina e porta {A} davanti a tutti.",
          "La regina parte col freno a mano tirato, come sul tornante di casa. Lo molla e la macchina di {A} schizza."],
        perde: ["La regina scopre che la pista è quasi tutta piatta: si offende e lascia {A} per una mulattiera."],
        ferito: ["La regina parte ammirando la collina e il parafango di {A} resta appeso a un cartellone."]
      },
      sorpasso: {
        ok: ["La salita è alta un tombino, ma per la regina è lo Stelvio: si gasa, urla e l'auto di {A} vola.",
          "La regina fa «muuu» dal finestrino, il rivale inchioda cercando la mucca e la macchina di {A} passa."],
        perde: ["La regina vede le montagne all'orizzonte, ha nostalgia e scende. {A} la guarda partire in corriera."],
        ferito: ["La regina affronta la curva come un tornante, col freno a mano: la macchina di {A} ammacca il didietro."],
        male: ["In discesa la regina non si fida e chiude gli occhi: nel fieno, gara di {A} finita. ¦ «Io so solo salire!»"]
      } },
    "Campione di Simulatori di Guida": { tag: "s",
      partenza: {
        ok: ["Il campione ha fatto questa partenza diecimila volte in ciabatte: {A} si gode il primo posto. ¦ GG.",
          "Il campione mette le cuffie, dice «ok, difficoltà massima» e la macchina di {A} schizza avanti."],
        perde: ["Il campione non trova il tasto «pausa» per il bagno: scende, va e non torna più. {A} aspetta ancora."],
        ferito: ["Il campione tocca il muretto per vedere se i danni sono attivati. La macchina di {A} dice di sì."]
      },
      sorpasso: {
        ok: ["Il campione cerca il tasto turbo, non c'è, fa il verso con la bocca. Funziona: {A} si ritrova davanti.",
          "Il campione sussurra al rivale «hai il lag»: quello si controlla i riflessi, la macchina di {A} passa."],
        perde: ["Il campione sente per la prima volta il caldo e le curve vere. «Troppo realistico». Molla {A}."],
        ferito: ["Il campione cerca il tasto «riavvolgi» dopo un tocco sul muretto: la fiancata di {A} resta graffiata."],
        male: ["Il campione aspetta che la macchina ricompaia in pista da sola. Non ricompare: {A} torna a casa."]
      } },
    "Veterano delle Ventiquattr'Ore": { tag: "s",
      partenza: {
        ok: ["Il veterano lascia sfogare chi ha fretta, poi raccoglie tre posizioni per {A} masticando un panino.",
          "Il veterano dice «la gara è lunga», evita il mucchio al millimetro e {A} si ritrova davanti. ¦ Zen."],
        perde: ["Il veterano scopre che la gara dura un'oretta: «Per così poco non mi scomodo». E lascia {A}."],
        ferito: ["Il veterano parte con la calma di chi ha tutta la notte: da dietro limano il fanale della macchina di {A}."]
      },
      sorpasso: {
        ok: ["Il veterano aspetta, aspetta, aspetta. Il rivale si stanca, sbadiglia e la macchina di {A} passa.",
          "Il veterano offre al rivale un sorso di caffè dal thermos; quello si distrae a dire grazie, {A} è avanti."],
        perde: ["Scatta l'ora del suo pisolino fisso: il veterano accosta, tira fuori il cuscino e saluta {A}."],
        ferito: ["Il veterano supera mangiando la lasagna: forchetta salva, ma lo specchietto di {A} ora pende."],
        male: ["Il veterano si convince che sia notte fonda, mette il cambio in folle e dorme. Gara di {A} finita."]
      } },
    "Pilota di Accelerazione": { tag: "r",
      partenza: {
        ok: ["Il pilota di accelerazione parte così forte che il cappellino di {A} è ancora per aria. La macchina è già via.",
          "Il pilota di accelerazione chiede: «Dopo il dritto c'è altro?» Intanto la macchina di {A} è in testa."],
        perde: ["Il pilota di accelerazione corre quattro secondi, apre il paracadute e va a casa. A {A} restano le cuffie."],
        ferito: ["Il pilota parte così forte che il baule di {A} si apre e il coperchio resta un po' storto."]
      },
      sorpasso: {
        ok: ["Sul primo pezzo dritto il pilota di accelerazione sfila il rivale: {A} fa appena in tempo a vederlo.",
          "Il pilota aspetta il dritto, lo saluta e via: il rivale controlla se è fermo. {A} è davanti."],
        perde: ["Il pilota scopre che dopo il dritto c'è una curva, e poi un'altra. Si sente tradito e lascia {A}."],
        ferito: ["Il pilota va sempre dritto, anche quando la pista piega: la macchina di {A} lascia un pezzo sul cordolo."],
        male: ["In fondo al rettilineo il pilota cerca il paracadute e non la curva. Ghiaia: {A} ha chiuso."]
      } },
    "Pilota di Gare nel Deserto": { tag: "",
      partenza: {
        ok: ["Il pilota del deserto si tira la sciarpa sul naso, sfreccia nel polverone alla cieca ed esce primo per {A}.",
          "Il pilota legge la bussola, sceglie il lato sporco che nessuno vuole e porta {A} davanti a tutti."],
        perde: ["Il pilota del deserto vede troppa gente, si spaventa e molla {A}. ¦ Lì al massimo un cammello."],
        ferito: ["Il pilota parte col badile legato fuori: si impiglia in un cartellone e riga la macchina di {A}."]
      },
      sorpasso: {
        ok: ["Il pilota frena dopo tutti: dopo un mese di dune l'asfalto gli pare un biliardo. La macchina di {A} passa.",
          "Il pilota alza un nuvolone col bordo della pista; quando si posa, la macchina di {A} è già davanti."],
        perde: ["Finisce l'acqua nella borraccia: il pilota scende a cercare un'oasi e {A} non ha più un pilota."],
        ferito: ["Il pilota taglia sul cordolo come fosse una duna e la coppa dell'olio di {A} prende una botta."],
        male: ["Il pilota segue un miraggio a forma di box e affonda nella ghiaia. Fine della gara per {A}. ¦ Sabbia!"]
      } },
    "Autista di Ambulanza": { tag: "",
      partenza: {
        ok: ["L'autista di ambulanza chiede «permesso» con due lampeggi: il mucchio si apre per la macchina di {A}.",
          "L'autista parte liscio, con un tè caldo sul cruscotto: la macchina di {A} è avanti. ¦ Non una goccia."],
        perde: ["Finisce il turno in pista, comincia quello vero: l'autista saluta {A} e corre al lavoro."],
        ferito: ["L'autista parcheggia di fretta sui marciapiedi, per abitudine: il cordolo ammacca la macchina di {A}."]
      },
      sorpasso: {
        ok: ["Il rivale vede l'ambulanza nello specchietto, è solo l'autista di {A}, ma per riflesso accosta lo stesso.",
          "L'autista schiva buche e rivale come all'ora di punta, morbido morbido: {A} non si accorge di niente."],
        perde: ["L'autista vede il rivale pallido, gli offre il suo plaid e resta a fargli compagnia. Ciao {A}."],
        ferito: ["L'autista passa «in codice rosso», sfiora la barriera e la macchina di {A} perde una maniglia."],
        male: ["L'autista vede il prato, pensa al parcheggio riservato e si ferma lì. La gara di {A} è finita."]
      } },
    "Campione di Motonautica": { tag: "",
      partenza: {
        ok: ["Il campione suona il clacson come una nave in porto: tutti si scostano, via libera per {A}.",
          "Il campione fa la prima curva in piedi, come in barca, e saluta la riva. La macchina di {A} scappa."],
        perde: ["Il campione ha il mal di terra: verde in faccia, scende e torna al largo, senza salutare {A}."],
        ferito: ["Il campione cerca l'ancora, sbaglia leva e la macchina di {A} dà una musata alle gomme."]
      },
      sorpasso: {
        ok: ["Il campione grida «a babordo!» così forte che il rivale scarta a destra. La macchina di {A} passa.",
          "Il campione sente ondeggiare il rivale, aspetta l'onda giusta e scivola avanti: brinda {A}. ¦ Da marinaio."],
        perde: ["Il campione vede una fontana, pensa alla sua barca e scende. {A} resta senza capitano."],
        ferito: ["Il campione vira largo come in mare: finisce il mare, comincia il guardrail e addio vernice di {A}."],
        male: ["Il campione aspetta che la curva si alzi come un'onda. Non si alza: ghiaia e gara di {A} finita."]
      } },
    "Pilota di Elicotteri di Soccorso": { tag: "",
      partenza: {
        ok: ["Il pilota di elicotteri cerca dall'alto il varco, da terra. Lo trova lo stesso: l'auto di {A} è in testa.",
          "«Base, qui tutto bene», dice il pilota al volante, e scavalca il mucchio di lato: per {A} è fatta."],
        perde: ["Il pilota di elicotteri tira la leva per salire: è il freno a mano. Offeso, lascia {A}."],
        ferito: ["Il pilota guarda in alto per cercare le pale: intanto il paraurti di {A} bacia un cartellone."]
      },
      sorpasso: {
        ok: ["Il pilota vede il varco stretto, dice «ci ho posato di peggio» e infila il rivale con l'auto di {A}.",
          "Il pilota fa al rivale il segno di stare giù. Lui obbedisce e rallenta: sorpasso per {A}. ¦ Riflesso."],
        perde: ["Chiamano dalla montagna: un escursionista ha perso il sentiero. Il pilota va e {A} resta a terra."],
        ferito: ["Il pilota prova a passare «da sopra», sul cordolo: sotto la macchina di {A} qualcosa gratta."],
        male: ["Il pilota cerca un bel prato dove atterrare. Lo trova: la gara di {A} finisce tra le margherite."]
      } },
    "Pilota di Bob": { tag: "",
      partenza: {
        ok: ["Il pilota di bob scende, spinge la macchina di {A} a perdifiato e ci salta dentro. ¦ Primi!",
          "Il pilota di bob urla «uno, due, TRE!» all'equipaggio che non c'è: la macchina di {A} schizza in testa."],
        perde: ["Il pilota di bob scende a spingere, ci prende gusto e se ne va spingendo il carretto dei gelati. Ciao {A}."],
        ferito: ["Il pilota di bob spinge troppo, salta dentro dal tetto e la macchina di {A} parte con una gobba."]
      },
      sorpasso: {
        ok: ["Il pilota di bob si piega tutto in curva: si inclina anche la macchina di {A} e passa all'interno.",
          "Il pilota di bob si appiattisce sotto il volante per tagliare l'aria: funziona, e {A} stacca il rivale."],
        perde: ["Il pilota scopre che qui di ghiaccio non ce n'è, fa la faccia lunga e lascia {A} a metà gara."],
        ferito: ["Il pilota di bob si piega con tutto il peso: il volante cede e la macchina di {A} ora tira a sinistra."],
        male: ["Il pilota di bob aspetta il muro di ghiaccio per girare. Non c'è: ghiaia, e {A} si toglie le cuffie."]
      } },
    "Autista del Presidente": { tag: "s",
      partenza: {
        ok: ["L'autista del Presidente si allaccia i guanti bianchi e parte senza muovere un capello: {A} è in testa.",
          "L'autista parla nell'auricolare: «corteo in movimento». Gli altri fanno largo alla macchina di {A}."],
        perde: ["Il Presidente ha un pranzo ufficiale: l'autista si inchina a {A} e va ad aprire un'altra portiera."],
        ferito: ["L'autista scende ad aprire la portiera al via, per galateo: da dietro graffiano la macchina di {A}."]
      },
      sorpasso: {
        ok: ["L'autista fa un cenno solenne al rivale: lui crede che arrivi il Presidente e accosta. {A} si inchina.",
          "Senza rumore l'autista scivola accanto al rivale, poi avvisa il muretto: «Eccellenza {A}, è fatta»."],
        perde: ["L'autista scopre che {A} mangia i panini in macchina. Ripiega i guanti e dà le dimissioni."],
        ferito: ["L'autista resta impeccabile anche quando lo specchietto di {A} finisce in tribuna. ¦ «Sorvoliamo»."],
        male: ["L'autista scambia la ghiaia per un viale d'onore e si ferma. La gara di {A} finisce con un inchino."]
      } },
    "Istruttrice di Guida Sportiva": { tag: "",
      partenza: {
        ok: ["L'istruttrice ferma il mucchio con la paletta, «prima le signore», passa lei: {A} è al comando.",
          "L'istruttrice vede il mucchio, gira larga come tra i birilli e porta {A} fuori dai guai. ¦ Dieci e lode."],
        perde: ["L'istruttrice boccia tutta la partenza, squadra {A} e se ne va: «Con gente così non lavoro»."],
        ferito: ["L'istruttrice tiene le mani alle dieci e dieci, perfette, mentre il cordolo si porta via il paraurti di {A}."]
      },
      sorpasso: {
        ok: ["L'istruttrice mostra al rivale la paletta: «Traiettoria sbagliata». Lui si mortifica: gioisce {A}.",
          "L'istruttrice passa sulla riga ideale, col rivale che prende appunti mentre lo sorpassa la macchina di {A}."],
        perde: ["L'istruttrice ha una lezione alle quattro con un signore che non sa parcheggiare. Ciao {A}."],
        ferito: ["L'istruttrice segnala il sorpasso con la freccia, con calma: intanto il muretto si prende la fiancata di {A}."],
        male: ["L'istruttrice si ferma a mettere il voto al rivale e la gara di {A} finisce in parcheggio. ¦ Sei meno."]
      } },
    "Ex Rivale di Tutti": { tag: "r",
      partenza: {
        ok: ["L'ex rivale saluta in griglia: tutti ripensano a vecchi conti, si distraggono e scatta solo {A}.",
          "L'ex rivale parte dietro a quello che sbaglia sempre a sinistra, gira a destra e {A} è in testa. ¦ Li conosce."],
        perde: ["L'ex rivale riceve un'offerta dalla scuderia accanto, sorride e cambia casacca. {A} resta lì."],
        ferito: ["Al via l'ex rivale ha tre vecchi nemici addosso: la macchina di {A} porta i loro graffi."]
      },
      sorpasso: {
        ok: ["L'ex rivale grida «ti ricordi di me?». Il rivale sbianca e sbaglia marcia: regalo per {A}.",
          "L'ex rivale lampeggia in codice: «So cosa hai fatto a Ferragosto». Il rivale frena di colpo, {A} è davanti."],
        perde: ["L'ex rivale fa pace col suo più grande nemico, piange, lo abbraccia e va a cena. Ciao {A}."],
        ferito: ["L'ex rivale non resiste e fa marameo con tutte e due le mani: la macchina di {A} perde un pezzo d'ala."],
        male: ["L'ex rivale si volta per prendere in giro mezzo gruppo e va a spasso nella ghiaia. Addio gara di {A}."]
      } },
    "Erede di una Famiglia di Piloti": { tag: "",
      partenza: {
        ok: ["L'erede infila i guanti del bisnonno, trova in un dito una mentina, la succhia e porta {A} in testa.",
          "L'erede fa la partenza segreta di famiglia, quella che il nonno non ha mai scritto. {A} è davanti."],
        perde: ["Telefona la mamma: a tavola c'è la famiglia intera. L'erede saluta {A} e va. ¦ Il dovere chiama."],
        ferito: ["L'erede si fa il segno scaramantico del nonno, lascia la frizione tardi e il paraurti di {A} si piega."]
      },
      sorpasso: {
        ok: ["L'erede abbassa il finestrino e dice il cognome: il rivale chiede scusa, si sposta e {A} passa. ¦ Il blasone.",
          "L'erede ricorda il consiglio della nonna: «Controlla lo specchietto». Obbedisce, vede il varco, {A} è avanti."],
        perde: ["L'erede scopre che il babbo tifa per il rivale. Scoppia il dramma, scende e lascia {A}."],
        ferito: ["L'erede imita il nonno, che però aveva una macchina più stretta: quella di {A} si graffia sui fianchi."],
        male: ["L'erede prova la mossa del bisnonno, che sbagliava anche lui. Ghiaia: a casa, saluta {A}."]
      } },
    "Pilota Giramondo": { tag: "",
      partenza: {
        ok: ["Il giramondo ha guidato nel traffico di venti paesi: questo mucchio è una passeggiata. {A} può respirare.",
          "Il giramondo dice «pronti, via» in nove lingue e parte alla prima. La macchina di {A} è in testa."],
        perde: ["Il giramondo trova un volo in offerta per le isole, prende lo zaino e saluta {A}. ¦ Solo andata."],
        ferito: ["Il giramondo parte tenendo la sinistra, come in certi paesi: la fiancata di {A} ci rimette."]
      },
      sorpasso: {
        ok: ["Il giramondo saluta il rivale nella sua lingua: lui si commuove per casa e {A} guadagna il posto.",
          "Il giramondo ha imparato un sorpasso dai guidatori di risciò: nessuno se l'aspetta. {A} nemmeno."],
        perde: ["Il giramondo ha il fuso di un altro continente: scende, cerca un albergo e saluta {A}. ¦ Buonanotte."],
        ferito: ["Il giramondo cerca una cartolina da spedire in piena curva: il muretto firma la macchina di {A}."],
        male: ["Il giramondo segue il cartello per l'aeroporto. La gara di {A} finisce al parcheggio delle partenze."]
      } },
    "Tassista di Città": { tag: "",
      partenza: {
        ok: ["Il tassista ha passato vent'anni ai semafori: appena cambia colore, la macchina di {A} è già via.",
          "Nel mucchio il tassista infila la macchina di {A} come in centro alle otto di mattina. ¦ «Dilettanti»."],
        perde: ["Il tassista riceve una chiamata per l'aeroporto, tariffa doppia: saluta {A} e parte."],
        ferito: ["Il tassista si ferma per un cliente che alzava la mano: dietro ammaccano il baule di {A}."]
      },
      sorpasso: {
        ok: ["Il tassista chiede al rivale «Dove la porto?». Quello ci pensa su e la macchina di {A} passa.",
          "Il tassista sfoga vent'anni di doppie file: un colpo di clacson e il rivale lascia il posto a quello di {A}."],
        perde: ["Il tassista guarda il tassametro fermo, capisce che non lo pagano a tempo e lascia {A} in box."],
        ferito: ["Il tassista passa col gomito fuori dal finestrino: lo specchietto di {A} ora pende come un orecchino."],
        male: ["Il tassista prende «la via più corta»: finisce in un parcheggio e la gara di {A} pure. ¦ Tre euro in più."]
      } },
    "Postina in Motorino": { tag: "",
      partenza: {
        ok: ["La postina parte come quando abbaia il cane del numero sette: la macchina di {A} è già lontana.",
          "La postina si infila nel mucchio come tra i furgoni in centro: la macchina di {A} è fuori dai guai."],
        perde: ["La postina trova una raccomandata urgente in tasca, scende e va a suonare. {A} non firma."],
        ferito: ["Alla partenza la postina mette giù il piede come sul motorino: la portiera di {A} si piega."]
      },
      sorpasso: {
        ok: ["La postina agita una busta verde dal finestrino: il rivale pensa a una multa, rallenta e {A} gode.",
          "La postina si piega tutta di lato, come in motorino sui sampietrini: sorpasso per {A}."],
        perde: ["È il giorno delle pensioni e le signore aspettano la postina al cancello. Lei va: {A} capisce."],
        ferito: ["La postina imbuca la macchina di {A} tra rivale e muretto: ci sta, ma ci lascia la vernice."],
        male: ["La postina si ferma davanti a una cassetta delle lettere in mezzo al prato. Gara di {A} finita."]
      } },
    "Fattorino delle Pizze": { tag: "",
      partenza: {
        ok: ["Il fattorino ha la regola «in ritardo è gratis»: scatta come un razzo e {A} è in testa. ¦ Bollente!",
          "Il fattorino zigzaga nel mucchio tenendo una pizza in equilibrio e la macchina di {A} esce senza un graffio."],
        perde: ["Squilla il forno: dodici margherite per un compleanno. Il fattorino molla {A} e corre."],
        ferito: ["Il fattorino parte con la borsa termica tra i pedali: il paraurti di {A} si accartoccia. ¦ Ma è calda."]
      },
      sorpasso: {
        ok: ["Il fattorino agita un cartone dal finestrino: il rivale sente il profumo, rallenta e {A} esulta.",
          "«Scusi, scala B?» chiede il fattorino al rivale. Lui si gira a indicare e la macchina di {A} è già passata."],
        perde: ["Un rivale ordina una diavola via radio: il fattorino va a consegnarla e molla {A}. ¦ Il lavoro è lavoro."],
        ferito: ["Il fattorino si gira a controllare la mozzarella e l'ala di {A} resta su un paletto."],
        male: ["Il fattorino cerca il numero civico in mezzo alla pista e si infila nella ghiaia. Fine gara per {A}."]
      } },
    "Autista di Scuolabus": { tag: "",
      partenza: {
        ok: ["«TUTTI SEDUTI!», urla l'autista dello scuolabus. I rivali mettono le mani sul banco e {A} è davanti.",
          "Senza trenta bambini che cantano, per l'autista è una pace totale: {A} si ritrova in testa. ¦ Beato."],
        perde: ["Suona la campanella: l'autista guarda l'orologio, va a prendere la quinta B e lascia {A}."],
        ferito: ["L'autista apre le porte per far salire i bambini che non ci sono: da dietro urtano la macchina di {A}."]
      },
      sorpasso: {
        ok: ["L'autista alza la paletta: «Chi ha tirato la gomma?». Il rivale si scusa e lascia passare quello di {A}.",
          "L'autista fa la curva dell'uscita da scuola: larga, lenta il giusto. {A} si ritrova col rivale alle spalle."],
        perde: ["L'autista si accorge di aver dimenticato un bambino al museo. Inversione e addio a {A}."],
        ferito: ["L'autista fa la curva larga da pullman: un cartellone resta infilato nell'ala di {A}."],
        male: ["L'autista annuncia «fermata scuola», accosta nella ghiaia e apre le porte. Gara di {A} finita."]
      } },
    "Camionista di Lungo Corso": { tag: "r",
      partenza: {
        ok: ["Il camionista suona la tromba da bisonte della strada: tutti inchiodano cercando il camion e {A} è in testa.",
          "Il camionista attraversa il mucchio col gomito fuori, mangiando un panino. {A} non respira."],
        perde: ["Il camionista sente al baracchino che c'è porchetta fresca all'autogrill. Addio {A}."],
        ferito: ["Il camionista gira largo per non urtare il rimorchio. Non ha il rimorchio: paraurti di {A} sul cordolo."]
      },
      sorpasso: {
        ok: ["Il camionista lampeggia e saluta da collega: il rivale risponde con due mani e la macchina di {A} passa.",
          "Il camionista guarda il buco, dice «ci passavo col rimorchio» e ci infila la macchina di {A}."],
        perde: ["Il camionista ha finito le ore di guida: la legge è legge. Spegne e lascia {A}. ¦ Riposo!"],
        ferito: ["Il camionista si tiene largo come col rimorchio: la macchina di {A} striscia tutto il guardrail."],
        male: ["Il camionista parcheggia da manuale in una piazzola che era ghiaia. La gara di {A} finisce qui."]
      } },
    "Autista di Autobus Notturni": { tag: "",
      partenza: {
        ok: ["Di solito a quest'ora dorme la città, non l'autista: occhi spalancati al verde e {A} è in testa.",
          "L'autista tratta il mucchio come un passeggero barcollante delle quattro: lo scansa senza svegliare {A}."],
        perde: ["L'autista vede uno che corre per prendere il bus. Lo aspetta, lo fa salire e se ne va. Ciao {A}."],
        ferito: ["L'autista parte piano per non svegliare nessuno: da dietro urtano il baule di {A}."]
      },
      sorpasso: {
        ok: ["L'autista annuncia «prossima fermata: dietro di me». Il rivale si alza per scendere e {A} è già avanti.",
          "Per l'autista è una corsa come le altre: tira dritto davanti al rivale, senza far salire. {A} approva."],
        perde: ["L'autista guarda l'alba: il suo turno è finito. Spegne i fari, timbra e lascia {A}. ¦ Buongiorno."],
        ferito: ["L'autista frena alla fermata che non c'è e il rivale porta via lo specchietto di {A}."],
        male: ["L'autista si ferma al capolinea: è un mucchio di gomme. La gara di {A} finisce in quel punto."]
      } },
    "Istruttore di Scuola Guida": { tag: "",
      partenza: {
        ok: ["L'istruttore dice «specchio, freccia, via»: tutti corrono, lui guarda e la macchina di {A} evita il mucchio.",
          "L'istruttore ha visto mille partenze a singhiozzo: la sua è liscia come l'olio e {A} è davanti."],
        perde: ["L'istruttore scopre che non c'è il doppio pedale: «Così non mi fido di me». Scende e saluta {A}."],
        ferito: ["L'istruttore si ferma a dare la precedenza, per principio: il baule di {A} paga la lezione."]
      },
      sorpasso: {
        ok: ["L'istruttore grida «FRENA!» al rivale, che frena per riflesso da esame. La macchina di {A} passa.",
          "L'istruttore fa il sorpasso da libro di testo, pagina trentadue, e {A} si trova davanti. ¦ Promosso."],
        perde: ["L'istruttore ha l'esame di teoria con diciotto allievi. Saluta {A} e va a bocciarli tutti."],
        ferito: ["L'istruttore insiste: freccia prima di tutto. Il rivale se ne approfitta e gratta la fiancata di {A}."],
        male: ["L'istruttore si boccia da solo per eccesso di velocità e accosta. La gara di {A} finisce in piazzola."]
      } },
    "Motoscafista di Laguna": { tag: "",
      partenza: {
        ok: ["Il motoscafista grida «oèèè!» come all'incrocio dei canali: tutti si scostano, {A} ha via libera.",
          "Il motoscafista è abituato a schivare gondole: passa nel mucchio fischiettando e {A} si rilassa."],
        perde: ["Il motoscafista sente odore di acqua alta, si infila gli stivaloni e torna a casa. Addio {A}."],
        ferito: ["Il motoscafista cerca la cima per salpare, tira la maniglia e si porta via la portiera di {A}."]
      },
      sorpasso: {
        ok: ["Il motoscafista fa il gesto di spingersi via da un palo, scarta e la macchina di {A} passa.",
          "Il motoscafista legge la corrente, gira largo al momento giusto e {A} scivola davanti al rivale."],
        perde: ["Il motoscafista vede la fontana del paddock e si siede sul bordo a fissarla. Non torna da {A}."],
        ferito: ["Il motoscafista accosta al muretto come a un pontile, a botta secca: la fiancata di {A} si ammacca."],
        male: ["Il motoscafista scambia la ghiaia per la spiaggia e ci attracca con cura. La gara di {A} finisce in secca."]
      } },
    "Corriere dei Pacchi": { tag: "",
      partenza: {
        ok: ["Il corriere ha duecento consegne prima di pranzo: per lui il verde è già in ritardo. Vola, per {A}!",
          "Il corriere vede un buco largo come un furgone: per lui è parcheggio di lusso. Ci passa e porta {A} in testa."],
        perde: ["Il corriere trova un pacco «urgentissimo» nel bagagliaio di {A}, lo prende e va a consegnarlo."],
        ferito: ["Il corriere lascia le quattro frecce accese, parte storto e recapita il paraurti di {A} contro un cono."]
      },
      sorpasso: {
        ok: ["Il corriere urla «C'è da firmare!» al rivale, che rallenta per cercare la penna. {A} ride.",
          "Il corriere infila la macchina di {A} tra rivale e muretto, come un pacco nella buca stretta."],
        perde: ["Il corriere lascia sul sedile un avviso di mancato recapito e se ne va. Destinatario: {A}."],
        ferito: ["Il corriere sorpassa come lancia i pacchi fragili, senza guardare: il fanale di {A} va in briciole."],
        male: ["Il corriere suona a un citofono che non c'è e insabbia la macchina di {A}. ¦ «Non c'è nessuno»."]
      } },
    "Meccanico che Sognava di Correre": { tag: "",
      partenza: {
        ok: ["Il meccanico aspetta questo momento da vent'anni: piange, parte perfetto e {A} piange con lui.",
          "Il meccanico ha smontato tante frizioni che ci parla: parte al pelo e la macchina di {A} vola."],
        perde: ["Il meccanico fa un giro, si guarda allo specchio, dice «l'ho fatto!», scende e saluta {A} per sempre."],
        ferito: ["Il meccanico è così emozionato che ingrana la quarta: il motore di {A} fa un rumore nuovo."]
      },
      sorpasso: {
        ok: ["Il meccanico urla «VAI, CAMPIONE!» a sé stesso, come nei sogni, e passa. {A} sente tutto in cuffia.",
          "Dal rumore del motore il meccanico capisce che il rivale cambia marcia, lo anticipa e {A} urla."],
        perde: ["Il meccanico sente uno strano rumore dal rivale, non resiste e va a ripararlo. Addio {A}."],
        ferito: ["Il meccanico passa a occhi chiusi per l'emozione: un'ala della macchina di {A} non torna com'era."],
        male: ["Il meccanico saluta la mamma in tribuna con tutte e due le mani. Ghiaia: la gara di {A} è finita."]
      } },
    "Giornalista di Motori": { tag: "",
      partenza: {
        ok: ["Il giornalista ha recensito mille partenze: stavolta ne fa una da prima pagina e {A} è in testa.",
          "Il giornalista legge sul taccuino chi parte male, li evita uno a uno e {A} tira un sospiro."],
        perde: ["Il giornalista ha lo scoop: un rivale si è messo le calze spaiate. Scende a scriverlo e saluta {A}."],
        ferito: ["Il giornalista detta al telefono «scatto da leggenda» e non vede chi frena: cofano di {A} schiacciato."]
      },
      sorpasso: {
        ok: ["Il giornalista chiede al rivale un'intervista al volo: quello si volta a fare il figo. Grazie, dice {A}.",
          "Il giornalista minaccia una pagella da tre: il rivale, terrorizzato, si scansa per la macchina di {A}."],
        perde: ["La redazione vuole il pezzo entro dieci minuti: il giornalista accosta e molla {A} alla sua sorte."],
        ferito: ["Il giornalista prende appunti a metà sorpasso, gli cade la penna e la macchina di {A} si ammacca."],
        male: ["Il giornalista scrive «uscita spettacolare» e la fa davvero. La gara di {A} finisce in prima pagina."]
      } },
    "Pilota della Domenica": { tag: "s",
      partenza: {
        ok: ["Il pilota della domenica arriva sbarbato come per la messa: al verde è l'unico sveglio e {A} è in testa.",
          "Ha lucidato tanto la macchina che schiva tutti per non graffiarla: {A} ci si può ancora specchiare."],
        perde: ["Il pilota della domenica si ricorda che è giovedì. Imbarazzato, scende e lascia {A}. ¦ Ops."],
        ferito: ["Il pilota parte con la freccia accesa e le paste in mano: la macchina di {A} si stampa sul muretto."]
      },
      sorpasso: {
        ok: ["Il pilota offre al rivale una pastarella dal finestrino. Lui rallenta per scegliere, {A} ringrazia.",
          "Il pilota vede un bel panorama dopo la curva e accelera per vederlo meglio: sorpasso per {A}, per sbaglio."],
        perde: ["Il pilota stende il plaid sul prato dietro i box e apre il cestino. A {A} resta la gara, a lui il salame."],
        ferito: ["Il pilota si gira a indicare una mucca oltre la rete: la macchina di {A} tocca il guardrail."],
        male: ["Il pilota imbocca la stradina per l'agriturismo. La gara di {A} finisce davanti alle tagliatelle."]
      } },
    "Figlia del Proprietario della Pista": { tag: "",
      partenza: {
        ok: ["La figlia del proprietario è cresciuta lì: salta la piastrella che scivola, gli altri no. {A} è avanti.",
          "Qui ha imparato ad andare in bici: la figlia infila la prima curva a memoria e {A} è davanti."],
        perde: ["Papà dal megafono: «A cena!». La figlia scende, sbuffa e lascia {A} senza pilota."],
        ferito: ["La figlia parte salutando il giardiniere con la mano e il cofano di {A} si stampa su un cartellone."]
      },
      sorpasso: {
        ok: ["La figlia sa che a quella curva c'è il tombino che balla: lo lascia al rivale e a {A} fa l'occhiolino.",
          "La figlia sa che alle cinque partono gli irrigatori: sta larga e il rivale si fa la doccia. {A} ride."],
        perde: ["Il papà vede come guida e le ritira le chiavi davanti a tutti. A {A} restano le cuffie."],
        ferito: ["La figlia passa sull'aiuola di mamma per non rovinarla: rovina invece il fondo della macchina di {A}."],
        male: ["La figlia prende il vialetto di casa per abitudine e parcheggia in garage. Gara di {A} finita."]
      } },
    "Ciclista Professionista": { tag: "",
      partenza: {
        ok: ["Il ciclista tira fuori il gomito e urla «OCCHIO!» come in gruppo: tutti si allargano e {A} ha strada libera.",
          "Il ciclista parte con le gambe che mulinano a vuoto sotto il sedile: non serve a niente, ma {A} è in testa."],
        perde: ["Il ciclista scopre che qui non si pedala, ci resta malissimo, scende e pianta {A}."],
        ferito: ["Il ciclista cerca di pedalare col piede sulla frizione: la macchina di {A} saltella e si ammacca."]
      },
      sorpasso: {
        ok: ["Il ciclista si mette in scia al rivale, risparmia fiato e sbuca all'ultimo: {A} esulta. ¦ Volata.",
          "Il ciclista offre al rivale una barretta: mentre la scarta la macchina di {A} è già avanti."],
        perde: ["Il ciclista vede passare il giro ciclistico oltre la rete, prende una bici al volo e molla {A}."],
        ferito: ["Il ciclista fa il segno di svolta con il braccio fuori: {A} perde uno specchietto e lui no."],
        male: ["Il ciclista lancia la borraccia al pubblico, per tradizione, e va nella ghiaia. Gara di {A} finita."]
      } },
    "Fantino": { tag: "s",
      partenza: {
        ok: ["Il fantino si accuccia sul volante, fa «hop!» all'orecchio del cofano e la macchina di {A} galoppa.",
          "Il fantino è così leggero che la macchina di {A} decolla al verde prima di tutte. ¦ Due cuscini."],
        perde: ["Il fantino scopre che la macchina non mangia zuccherini: offeso, scende e lascia {A}."],
        ferito: ["Il fantino tira le redini che non ci sono, strappa il cruscotto e la macchina di {A} parte sbrindellata."]
      },
      sorpasso: {
        ok: ["Il fantino fa «buono, buono» al motore che sbuffa, quello si calma e la macchina di {A} divora il rivale.",
          "Il fantino si alza sul sedile come sulle staffe, vede oltre il rivale, trova il buco e porta avanti {A}."],
        perde: ["Il fantino sente nitrire un cavallo dietro le tribune, ha nostalgia e abbandona {A}."],
        ferito: ["Il fantino dà una pacca al cofano per spronarlo: il cofano di {A} si piega all'insù, come un orecchio."],
        male: ["Il fantino vuole saltare l'ostacolo, che è il muretto: non salta. {A} può riportare tutti a casa."]
      } },
    "Maestra di Sci": { tag: "",
      partenza: {
        ok: ["La maestra conta «ginocchia piegate, sguardo avanti»: parte pulita e {A} si ritrova in testa.",
          "La maestra urla al mucchio «spazzaneve!»: due rivali frenano per istinto e la macchina di {A} va."],
        perde: ["La maestra sente che ha nevicato in montagna, si infila la tuta e saluta {A}. ¦ Polvere fresca."],
        ferito: ["La maestra parte a spazzaneve, coi piedi a punta sui pedali: da dietro ammaccano il baule di {A}."]
      },
      sorpasso: {
        ok: ["La maestra grida al rivale «le ginocchia!». Lui controlla le gambe e la macchina di {A} passa.",
          "La maestra pennella la curva come uno slalom, destra sinistra destra: la macchina di {A} è davanti."],
        perde: ["La maestra ha il corso dei piccolissimi alle tre: saluta {A} e va ad allacciare scarponi."],
        ferito: ["La maestra curva in parallelo col muretto, spalle a valle: la macchina di {A} perde la vernice."],
        male: ["La maestra cerca la pista blu e trova un campo di ghiaia: spazzaneve e fine della gara di {A}."]
      } },
    "Pompiere Fuori Servizio": { tag: "",
      partenza: {
        ok: ["Il pompiere scatta al verde come alla sirena: in sei secondi è già via con la macchina di {A}.",
          "Il pompiere vede il mucchio, dice «tranquilli, ci penso io» e porta fuori la macchina di {A} senza un graffio."],
        perde: ["Un gatto è rimasto su un albero vicino alla pista: il pompiere molla {A} e va a prenderlo."],
        ferito: ["Il pompiere parte come per un'emergenza, ignora il cordolo e la macchina di {A} si graffia sotto."]
      },
      sorpasso: {
        ok: ["Il pompiere fa la sirena con la bocca, fortissima: il rivale accosta per rispetto e {A} ringrazia.",
          "Il pompiere misura il varco con l'occhio di chi salva gatti dai cornicioni e porta {A} oltre."],
        perde: ["Squilla il cercapersone: turno anticipato. Il pompiere si infila il casco e saluta {A}."],
        ferito: ["Il pompiere sorpassa col manicotto che penzola dal finestrino: si impiglia e storce l'ala di {A}."],
        male: ["Il pompiere vede fumo da una griglia di salsicce, inchioda e corre. La gara di {A} finisce lì."]
      } },
    "Autista del Carro Attrezzi": { tag: "",
      partenza: {
        ok: ["L'autista sa dove finisce chi parte male: li evita uno a uno e {A} non ha bisogno del carro.",
          "Tutti partono come matti. L'autista li conta come futuri clienti e tiene l'auto di {A} fuori dal mucchio."],
        perde: ["Un'auto è ferma in mezzo al prato: l'autista si mette il gilet arancione e corre. Addio {A}."],
        ferito: ["L'autista parte pensando di avere il gancio dietro: il paraurti di {A} si impiglia in un cono."]
      },
      sorpasso: {
        ok: ["L'autista dice al rivale dal finestrino: «Ti perde olio». Quello accosta a controllare e saluta {A}.",
          "L'autista conosce ogni fosso e ogni buca della zona: il rivale li prende tutti, {A} nessuno."],
        perde: ["Il cellulare squilla: tariffa festiva, matrimonio in panne. L'autista parte e {A} resta lì."],
        ferito: ["L'autista frena per riflesso davanti a un'auto ferma ai box, sterza tardi: la fiancata di {A} fa scintille."],
        male: ["L'autista si pianta, scende, chiama sé stesso e carica la macchina di {A}. Gara finita."]
      } },
    "Guida Turistica in Pulmino": { tag: "",
      partenza: {
        ok: ["La guida alza l'ombrellino e tutti la seguono in fila indiana: la macchina di {A} è in testa.",
          "La guida annuncia «alla vostra destra un bel mucchio», lo aggira a sinistra e {A} è davanti."],
        perde: ["La guida vede un gruppo di turisti smarriti, scende con l'ombrellino e lascia {A}."],
        ferito: ["La guida parte lenta per far fotografare il paesaggio e da dietro ammaccano il baule di {A}."]
      },
      sorpasso: {
        ok: ["La guida indica al rivale un castello che non c'è: lui si volta e la macchina di {A} passa.",
          "La guida racconta così bene la leggenda della curva che il rivale accosta ad ascoltare. {A} è davanti."],
        perde: ["È l'ora della degustazione del formaggio: la guida non la salta per nessuno. Addio {A}."],
        ferito: ["La guida sorpassa col microfono in mano e una mano sola: la fiancata di {A} assaggia il muretto."],
        male: ["La guida devia per la «sosta panoramica» e la gara di {A} finisce in un campo. ¦ Venti minuti di foto."]
      } },
    "Autista di Matrimoni": { tag: "r",
      partenza: {
        ok: ["L'autista di matrimoni ha il nastro bianco sul cofano: tutti fanno largo alla macchina di {A}.",
          "L'autista suona a festa al verde: gli altri, per riflesso, fanno gli auguri. E {A} è già in testa."],
        perde: ["Una sposa in ritardo sventola il velo dalla tribuna: l'autista la carica e lascia {A}."],
        ferito: ["L'autista parte piano «per non rovinare l'acconciatura»: da dietro stropicciano il baule di {A}."]
      },
      sorpasso: {
        ok: ["L'autista getta una manciata di riso dal finestrino. Il rivale si ripara il casco e {A} festeggia.",
          "L'autista ha l'arte di arrivare in chiesa prima dello sposo: un taglio elegante e {A} è davanti."],
        perde: ["L'autista vede il buffet degli ospiti VIP, riconosce le bomboniere e non torna più da {A}."],
        ferito: ["Le lattine legate dietro si impigliano nel muretto e si portano via il paraurti di {A}."],
        male: ["L'autista si ferma per le foto in mezzo al prato. La gara di {A} finisce col sorriso di gruppo."]
      } },
    "Campione di Macchinine Telecomandate": { tag: "",
      partenza: {
        ok: ["Il campione guida coi pollici come col telecomando: due scatti e {A} è davanti a tutti.",
          "Per girare a sinistra il campione inclina tutto il corpo, come sul divano. Funziona e {A} si inclina con lui."],
        perde: ["Il campione chiede dove si mettono le pile. Nessuno gli risponde: se ne va e lascia {A}."],
        ferito: ["Il campione gira il volante di scatto, come una levetta, e la macchina di {A} piega un parafango."]
      },
      sorpasso: {
        ok: ["Il campione fa il trucco con cui ha battuto il cuginetto: finta a destra e la macchina di {A} va a sinistra.",
          "Il campione sterza a micro scatti dei pollici: il rivale non capisce la mossa e {A} è già avanti."],
        perde: ["La mamma chiama: è pronta la merenda. Il campione smonta e {A} resta col volante caldo."],
        ferito: ["Il campione cerca il tasto turbo senza guardare la strada: la macchina di {A} perde uno specchietto."],
        male: ["Il campione aspetta che qualcuno raccolga la macchina dalla ghiaia. La gara di {A} finisce lì."]
      } },
    "Skipper di Barca a Vela": { tag: "",
      partenza: {
        ok: ["Lo skipper si lecca il dito, lo alza, aspetta la raffica giusta e scatta. Per {A} è magia, per lui è martedì.",
          "Lo skipper urla «tutti a poppa!», si aggiusta il cappellino: la macchina di {A} è fuori dal mucchio."],
        perde: ["Lo skipper vede le bandiere immobili: senza vento non si parte, dice. E lascia {A}."],
        ferito: ["Lo skipper cerca il timone e gira troppo il volante: la macchina di {A} striscia una barriera."]
      },
      sorpasso: {
        ok: ["Lo skipper grida «viro!» con tanta autorità che il rivale si scansa. {A} si inchina. ¦ Capitano.",
          "Lo skipper si mette sopravento, chiude il rivale come in regata e la macchina di {A} è davanti."],
        perde: ["Lo skipper ha il mal di terra: verde in faccia, scende e va a sdraiarsi su un gommone. Ciao {A}."],
        ferito: ["Lo skipper fa un nodo marinaro alla cintura, non riesce a muoversi e il muretto graffia la macchina di {A}."],
        male: ["Lo skipper grida «TERRA!», felice, e ci entra dritto. La gara di {A} finisce sulla ghiaia."]
      } },
    "Venditrice Porta a Porta": { tag: "",
      partenza: {
        ok: ["La venditrice urla «Ultimo giorno di sconti!»: tre piloti frenano per informarsi e la macchina di {A} passa.",
          "La venditrice offre a tutti una batteria di pentole: si girano a guardare il prezzo. {A} esulta."],
        perde: ["Un commissario vuole un frullatore: la venditrice scende a chiudere l'affare. Addio {A}."],
        ferito: ["La venditrice parte col campionario sul sedile: le pentole volano e il cofano di {A} si piega."]
      },
      sorpasso: {
        ok: ["La venditrice chiede al rivale «Ha due minuti?»: lui scappa di lato e la macchina di {A} passa.",
          "La venditrice mette il muso come il piede nella porta: non si schioda e {A} festeggia. ¦ Affare!"],
        perde: ["La venditrice vede un tribunone pieno di clienti e molla {A}. ¦ Mai visto un mercato così."],
        ferito: ["La venditrice gesticola per la dimostrazione e il rivale si porta via un pezzo di paraurti di {A}."],
        male: ["La venditrice vede un cancello, suona il campanello e ci parcheggia contro. Gara di {A} finita."]
      } },
    "Vigilessa in Pensione": { tag: "r",
      partenza: {
        ok: ["La vigilessa fischia al verde e gli altri inchiodano per riflesso: l'auto di {A} passa come sulle strisce.",
          "La vigilessa dirige il mucchio con un braccio solo, passa in mezzo e {A} si ritrova in testa."],
        perde: ["La vigilessa vede una macchina in doppia fila fuori dall'autodromo, prende il blocchetto e molla {A}."],
        ferito: ["La vigilessa si ferma a fare la multa a chi parte troppo presto: intanto ammaccano il baule di {A}."]
      },
      sorpasso: {
        ok: ["La vigilessa abbassa il finestrino: «Patente e libretto!». Il rivale accosta e {A} saluta.",
          "La vigilessa alza la paletta, il rivale inchioda di colpo, e lei sfila con la macchina di {A}. ¦ Circolare!"],
        perde: ["La vigilessa trova il rivale senza triangolo, scende a spiegargli il codice e non risale da {A}."],
        ferito: ["La vigilessa fa multa e sorpasso nello stesso momento: la macchina di {A} si graffia un fianco."],
        male: ["La vigilessa si dà da sola la contravvenzione, si ferma e spegne. La gara di {A} finisce lì."]
      } },
    "La Nonna con la Patente del Sessantadue": { tag: "",
      partenza: {
        ok: ["La nonna si fa il segno della croce, parte in seconda e si lascia il mucchio alle spalle per {A}.",
          "La nonna offre caramelle al limone dal finestrino: i vicini allungano la mano e la macchina di {A} va."],
        perde: ["La nonna si ricorda del sugo sul fuoco, scende, saluta {A} e prende l'autobus. ¦ Venuto buono."],
        ferito: ["La nonna aspetta che il verde sia proprio verde: da dietro spingono e il fanale di {A} si storce."]
      },
      sorpasso: {
        ok: ["La nonna mette la freccia. Il rivale non ne vedeva una da anni, rallenta e {A} esulta. ¦ Che garbo.",
          "La nonna grida al rivale «Ma tua mamma lo sa che corri così?». Lui frena e la chiama. {A} è avanti."],
        perde: ["La nonna scopre che al bingo stasera c'è il prosciutto in palio e abbandona {A}."],
        ferito: ["La nonna sorpassa stringendo la borsetta sulle ginocchia e la macchina di {A} si riga sul muretto."],
        male: ["La nonna cerca gli occhiali, che ha in testa, e finisce nella ghiaia. Fine della gara per {A}."]
      } },
    "Il Neopatentato": { tag: "",
      partenza: {
        ok: ["Il neopatentato ripete «frizione piano, piano»: parte così bene che si applaude, e {A} con lui.",
          "Il neopatentato ha la P sul vetro: tutti gli stanno alla larga. La macchina di {A} passa in pace."],
        perde: ["Il neopatentato riceve un messaggio: «Riporta la macchina a papà». Scende e lascia {A}."],
        ferito: ["Il neopatentato spegne il motore al verde, due volte: da dietro ammaccano il baule di {A}."]
      },
      sorpasso: {
        ok: ["Il neopatentato accende frecce, clacson, tergi: il rivale scappa di lato spaventato. {A} pure trema.",
          "Il neopatentato chiede «scusi, posso?» tre volte. Il rivale, intenerito, fa largo alla macchina di {A}."],
        perde: ["Il neopatentato ha il coprifuoco alle nove: parcheggia, saluta {A} e corre a casa."],
        ferito: ["Il neopatentato sorpassa guardando il cambio per capire che marcia è: {A} perde uno specchietto."],
        male: ["Il neopatentato prova il parcheggio a S in piena curva. Ci riesce nella ghiaia: {A} ha finito."]
      } },
    "Lo Zio delle Scorciatoie": { tag: "",
      partenza: {
        ok: ["Lo zio dice «fidati» e taglia tutto all'interno della curva, dove nessuno ha osato. E {A} è in testa.",
          "Lo zio conosce «la strada dei furbi»: un angolo libero, lo infila e la macchina di {A} è davanti."],
        perde: ["Lo zio conosce una scorciatoia per il bar, la prende subito e non torna. Ciao {A}."],
        ferito: ["Lo zio taglia la curva «come sempre»: il cordolo non era d'accordo e la macchina di {A} si crepa sotto."]
      },
      sorpasso: {
        ok: ["Lo zio passa dal parcheggio dei camper, saluta, accetta un'oliva e rientra davanti a tutti per {A}. ¦ Buona l'oliva.",
          "Lo zio annuncia «di qua si guadagnano dieci minuti» ed è vero: {A} chiede di vederlo su carta bollata."],
        perde: ["Lo zio vede un amico col trattore oltre la rete, scende a salutare e non torna più da {A}."],
        ferito: ["Lo zio prende la scorciatoia tra le gomme di protezione: ne esce con l'ala di {A} per traverso."],
        male: ["Lo zio giura che di là si torna in pista. Di là c'è un frutteto: gara di {A} finita."]
      } },
    "Quello che Guida in Ciabatte": { tag: "",
      partenza: {
        ok: ["La ciabatta sinistra vola, il piede nudo sente la frizione: partenza perfetta. {A} non fa domande.",
          "Quello in ciabatte parte col sacchetto del pane sul sedile: ha fretta, e la macchina di {A} è prima."],
        perde: ["La ciabatta si rompe: scalzo non se la sente. Va a cercarne un paio nuovo e molla {A}."],
        ferito: ["La ciabatta si incastra sotto il pedale: la macchina di {A} fa un balzo e schiaccia il muso."]
      },
      sorpasso: {
        ok: ["La ciabatta sventola dal finestrino: il rivale la prende per una bandiera gialla e rallenta. {A} gode.",
          "Quello in ciabatte si toglie anche i calzini, sente ogni buco dell'asfalto. La macchina di {A} passa."],
        perde: ["Vede un prato, ci stende l'asciugamano e si mette in costume. Di guidare per {A} non se ne parla più."],
        ferito: ["La ciabatta scivola sul freno al momento del sorpasso: un bel graffio lungo la macchina di {A}."],
        male: ["La ciabatta finisce sotto l'acceleratore e non esce più. Ghiaia, piedi nudi e gara di {A} finita."]
      } },
    "Il Cugino Bravo su Gran Turismo": { tag: "",
      partenza: {
        ok: ["Il cugino conta i semafori muovendo i pollici: scatta perfetto e {A} abbraccia le cuffie.",
          "Il mucchio alla prima curva il cugino l'ha già visto mille volte, sul divano: passa largo e porta {A} davanti."],
        perde: ["Il cugino scopre che qui non si può scegliere l'auto rossa. Scende, saluta {A} e torna sul divano."],
        ferito: ["Il cugino si appoggia al muretto «come sul gioco». Qui il muretto è vero: fianco di {A} rigato."]
      },
      sorpasso: {
        ok: ["Il cugino studia il rivale tre curve, tamburella coi pollici e passa all'interno. {A} urla «NUOVO RECORD!». ¦ Stavolta l'ha sentito la mamma.",
          "«Il computer frena sempre qui», dice il cugino. Il rivale, che è una persona, frena lì davvero: {A} passa."],
        perde: ["La mamma chiama: «È pronto, metti in pausa». Il cugino accosta, mette in pausa e lascia {A} senza pilota."],
        ferito: ["Il cugino tenta il sorpasso, sbaglia e cerca il tasto per tornare indietro. L'ala di {A} però resta piegata."],
        male: ["Finito nella ghiaia, il cugino aspetta che la macchina ricompaia in pista. Aspetta ancora: gara di {A} finita."]
      } },
    "Il Vicino col Cappello": { tag: "s",
      partenza: {
        ok: ["Il vicino si sistema il cappello, parte a quaranta: i pazzi si ammucchiano e {A} sfila all'esterno.",
          "Il vicino col cappello tiene il centro della strada da vent'anni: nessuno lo supera. {A} è davanti."],
        perde: ["Alle sette c'è la riunione di condominio: il vicino non se la perde per nessuno. Ciao {A}."],
        ferito: ["Il vicino parte e gli vola il cappello: per riprenderlo striscia la macchina di {A} sul muretto."]
      },
      sorpasso: {
        ok: ["Il vicino ricorda al rivale che la domenica non si fa rumore. Lui si scusa, rallenta e {A} ride.",
          "Il vicino si toglie il cappello per salutare: il rivale si inchina anche lui e {A} sfila davanti."],
        perde: ["Il vicino scorge dalla pista la sua siepe che ha bisogno di una spuntata, e lascia {A}."],
        ferito: ["Il vicino sorpassa con la testa piegata per non schiacciare il cappello: {A} perde un fanale."],
        male: ["Il vicino parcheggia nel suo posto riservato, che qui è ghiaia. La gara di {A} finisce lì."]
      } },
    "La Gattara del Quartiere": { tag: "",
      partenza: {
        ok: ["La gattara fa «pss pss» al motore che fa i capricci: quello fa le fusa e la macchina di {A} scatta.",
          "La gattara ha schivato mille gatti in cortile: nel mucchio è uguale, {A} non perde nemmeno un pelo."],
        perde: ["La gattara sente miagolare sotto il box, scende con la scatoletta e non torna più da {A}."],
        ferito: ["La gattara frena per un gatto che era un sacchetto: da dietro ammaccano il baule di {A}."]
      },
      sorpasso: {
        ok: ["La gattara fa «micio micio» nella radio del rivale: lui si scioglie, rallenta e fa le fusa. {A} è avanti.",
          "La gattara aspetta immobile, come il suo gatto col piccione, poi balza: la macchina di {A} passa."],
        perde: ["È l'ora della pappa dei suoi undici gatti: la gattara molla il volante e {A}. ¦ Loro non aspettano."],
        ferito: ["La gattara sorpassa col trasportino in braccio e la macchina di {A} striscia un muretto."],
        male: ["La gattara vede un micio sul prato, va a salutarlo in macchina e si pianta. Gara di {A} finita."]
      } },
    "Il Bocciato a Sei Esami di Guida": { tag: "",
      partenza: {
        ok: ["Sei bocciature gli hanno insegnato tutto quello che non si fa: parte liscio e {A} non ci crede.",
          "Il bocciato risente l'esaminatore nella testa, per paura fa tutto giusto e {A} si ritrova in testa."],
        perde: ["Gli arriva la data del settimo esame, proprio adesso: il bocciato scappa a ripassare e lascia {A}."],
        ferito: ["Il bocciato confonde freno e frizione, come al terzo esame: la macchina di {A} si ammacca davanti."]
      },
      sorpasso: {
        ok: ["Il bocciato imita l'esaminatore: «Si accosti, prego». Il rivale accosta per istinto e {A} esulta.",
          "Il bocciato conta «specchio, freccia, angolo cieco»: fa il sorpasso perfetto della vita. {A} piange."],
        perde: ["Il bocciato scopre che per questa gara serve la patente. Arrossisce, scende e saluta {A}."],
        ferito: ["Il bocciato sbaglia la precedenza al rivale, come al quarto esame: la fiancata di {A} è rigata."],
        male: ["Il bocciato tira il freno a mano in corsa, come al quinto esame: trottola, ghiaia e addio gara di {A}."]
      } },
    "Il Re degli Autoscontri": { tag: "r",
      partenza: {
        ok: ["Il re vede arrivare l'urto, grida «da dietro non vale!» e scansa tutti: la macchina di {A} è intatta.",
          "Il re gira il volante alla cieca come da bambino: tutti sbandano per evitarlo e la macchina di {A} va."],
        perde: ["Il re sente la sirena del luna park: nuovo giro! Scende, compra un gettone e molla {A}."],
        ferito: ["Il re, per abitudine, al via mette la retromarcia: il baule di {A} si accartoccia sulle gomme."]
      },
      sorpasso: {
        ok: ["Il re guida con una mano sola e con l'altra si pettina: il rivale si incanta e la macchina di {A} sfila.",
          "Il rivale gli si butta addosso: il re sterza come al luna park e quello sbatte nel vuoto, davanti a {A}."],
        perde: ["Il re scopre che qui gli urti non valgono. «Che noia!» Scende e lascia {A}."],
        ferito: ["Il re non sa stare senza urtare: prende un pilone di gomme e piega l'ala della macchina di {A}."],
        male: ["Il re crede che il giro sia finito, si ferma e aspetta la sirena. Passano tutti: gara di {A} finita."]
      } },
    "Il Cliente dell'Autonoleggio": { tag: "",
      partenza: {
        ok: ["Il cliente ha fatto l'assicurazione totale: parte senza paura di un graffio. {A} ha paura per due.",
          "Il cliente tiene sulle ginocchia il libretto del noleggio: segue le istruzioni e {A} si fida."],
        perde: ["Scade l'ora del noleggio: il cliente guarda il telefono, scende e riconsegna le chiavi a {A}."],
        ferito: ["Il cliente cerca il tergicristallo, accende le frecce e sbatte: la macchina di {A} è storta."]
      },
      sorpasso: {
        ok: ["Il cliente grida al rivale «è a noleggio!» e tutti si tengono a distanza. La macchina di {A} passa.",
          "Il cliente fotografa un graffio del rivale, per non doverlo pagare. Lui si blocca e {A} gode."],
        perde: ["Il cliente scopre che deve restituire col pieno. Esce dalla pista per cercarlo e non torna da {A}."],
        ferito: ["Il cliente spinge tutti i tasti per trovare il clima: la macchina di {A} dà una grattata al muretto."],
        male: ["Il cliente cerca l'uscita «riconsegna auto» e trova la ghiaia. La gara di {A} finisce lì."]
      } },
    "La Zia del Sedile di Dietro": { tag: "",
      partenza: {
        ok: ["La zia commenta: «Guarda quello, ora sbanda». Sbanda davvero, lei lo schiva e {A} è davanti.",
          "La zia passa da una vita a dire agli altri come si guida: stavolta lo fa lei e {A} è in testa."],
        perde: ["La zia non ha nessuno davanti da correggere, si annoia e va a sedersi dietro a un altro. Ciao {A}."],
        ferito: ["La zia grida «FRENA!» a se stessa, frena di colpo e da dietro schiacciano il baule di {A}."]
      },
      sorpasso: {
        ok: ["La zia grida: «Hai la freccia rotta, caro!». Il rivale si volta a controllare e {A} se la ride.",
          "La zia vede tutto da sempre, anche quando non guida: intuisce il varco prima del rivale. Brava, fa {A}."],
        perde: ["La zia ha freddo per il finestrino aperto e non si chiude: scende, col golfino, e molla {A}."],
        ferito: ["La zia sorpassa senza smettere di dire «vai piano» e gratta la fiancata di {A} sul muretto."],
        male: ["La zia si offre di spiegare al commissario come si guida; accosta per sempre. Gara di {A} finita."]
      } },
    "Il Papà che Parte per le Vacanze": { tag: "r",
      partenza: {
        ok: ["Il papà ha detto «si parte alle sei in punto»: al verde scatta e porta {A} in testa. ¦ Puntuali.",
          "Il papà conosce le code d'agosto: trova il varco nel mucchio e la macchina di {A} è fuori."],
        perde: ["Il papà si ricorda di aver lasciato il gas acceso a casa. Scende, corre e saluta {A}."],
        ferito: ["Il papà ha caricato i bagagli sul tetto: al verde il canotto scivola e piega lo specchietto di {A}."]
      },
      sorpasso: {
        ok: ["Il papà urla «se non la smettete torno indietro!». Il rivale ammutolisce e rallenta. {A} pure tace.",
          "Il papà sbuffa «questo va piano apposta», si sporge, supera il rivale e {A} festeggia addentando la frittata."],
        perde: ["Il papà deve fare la sosta all'autogrill, adesso e per tutta la famiglia. {A} resta a terra."],
        ferito: ["Il papà sorpassa e intanto distribuisce panini: la fiancata di {A} assaggia il muretto."],
        male: ["Il papà imbocca l'uscita per il mare. La gara di {A} finisce con l'ombrellone piantato in ghiaia."]
      } },
    "La Signora col Navigatore in Dialetto": { tag: "",
      partenza: {
        ok: ["Il navigatore in dialetto urla «Vai, bella de mamma!»: la signora obbedisce e {A} esulta.",
          "Il navigatore avverte «lì ci sta 'nu casino»; la signora gira largo e la macchina di {A} è salva."],
        perde: ["Il navigatore dice «Torna a casa, che è tardi». La signora obbedisce e saluta {A}."],
        ferito: ["La signora aspetta che il navigatore finisca il proverbio: da dietro ammaccano il baule di {A}."]
      },
      sorpasso: {
        ok: ["«Mo' passa a manca!», dice il navigatore. Il rivale non capisce il dialetto. {A} invece sì, e gode.",
          "Il rivale sente il navigatore insultarlo in dialetto stretto, ci resta male e lascia strada a {A}."],
        perde: ["Il navigatore fa «ricalcolo» per mezz'ora: la signora scende a discutere e lascia {A}."],
        ferito: ["«Gira mo'! No, mo'!»: la signora gira a metà strada e la macchina di {A} si sbuccia il fianco."],
        male: ["«Siete arrivati», dice il navigatore in mezzo al prato. La signora spegne. Gara di {A} finita."]
      } },
    "Il Nonno coi Guanti di Pelle": { tag: "",
      partenza: {
        ok: ["Il nonno fa il baciamano alla griglia, si infila i guanti e parte: tutti ancora incantati, {A} è avanti.",
          "Il nonno fa la doppietta col cambio, che nessuno sa più fare: un capolavoro, {A} è in testa."],
        perde: ["Il nonno nota un buco nel guanto: senza guanti buoni non si guida. Scende e lascia {A}."],
        ferito: ["Il nonno si gira per farsi ammirare il profilo: il paraurti di {A} si appoggia a un cartellone."]
      },
      sorpasso: {
        ok: ["Il nonno solleva due dita guantate, da gran signore: il rivale, commosso, cede il passo a quello di {A}.",
          "Il nonno tira fuori una mentina per il rivale: quello stende il braccio, rallenta e {A} è avanti."],
        perde: ["Il nonno vede passare un raduno di auto d'epoca oltre la rete e va a unirsi. Addio {A}."],
        ferito: ["Il nonno lucida il cruscotto in curva col guanto: intanto la fiancata di {A} si graffia."],
        male: ["Il nonno si ferma a controllare i guanti, sfilati, dito per dito. Nella ghiaia: {A} ha finito."]
      } },
    "La Cognata Regina di Mario Kart": { tag: "r",
      partenza: {
        ok: ["La cognata sa il trucco: gas sul secondo semaforo, non sul primo. La macchina di {A} parte come un petardo.",
          "Tutti si agitano, la cognata no: ha giocato con tre figli sulle ginocchia. {A} esce in testa dal mucchio."],
        perde: ["La cognata cerca il pulsante della banana, non c'è: «E allora che gioco è?» Scende e saluta {A}."],
        ferito: ["La cognata parte a saltelli per la derapata: il paraurti di {A} saltella anche lui, poi si stacca a metà."]
      },
      sorpasso: {
        ok: ["«GUSCIO!» urla la cognata dal finestrino. Il rivale, per istinto, si abbassa: {A} è davanti. ¦ Infanzia condivisa.",
          "La cognata prende la scia, si sporge in curva con tutto il corpo e passa. Al muretto si sporge anche {A}."],
        perde: ["Il piccolo ha nascosto il telecomando di casa: la cognata molla {A} e corre a cercarlo. Era nel frigo."],
        ferito: ["La cognata punta una cassa colorata a bordo pista, sicura del premio. Dentro: coni: fanale di {A} rotto."],
        male: ["La cognata taglia sul prato: «C'è sempre la scorciatoia». C'è uno stagno. Gara di {A} finita in ammollo."]
      } },
    "Il Filosofo al Volante": { tag: "s",
      partenza: {
        ok: ["Il filosofo conclude che il verde esiste solo se ci credi. Ci crede: scatta e {A} è davanti.",
          "Gli altri si ammucchiano e il filosofo medita. Quando finisce la strada è libera: {A} non discute."],
        perde: ["Il filosofo si chiede «ma perché correre?». Trova la risposta, scende e lascia {A}."],
        ferito: ["Il filosofo discute con sé stesso se partire: da dietro decidono loro e il baule di {A} si piega."]
      },
      sorpasso: {
        ok: ["Il filosofo chiede al rivale «tu chi sei davvero?». Lui resta a pensarci e la macchina di {A} è già oltre.",
          "Il filosofo dimostra al rivale che non si può sorpassare, e intanto lo sorpassa. {A} esulta. ¦ Teoria."],
        perde: ["Il filosofo ha un'intuizione sul tempo: deve scriverla subito. Accosta e lascia {A} senza tempo."],
        ferito: ["Il filosofo contempla il muretto da molto vicino. La fiancata di {A} contempla con lui."],
        male: ["Il filosofo decide che la meta è il viaggio e sosta nella ghiaia a osservarla. {A} ha chiuso."]
      } },
    "L'Influencer in Diretta": { tag: "",
      partenza: {
        ok: ["L'influencer dice «Ragazzi, guardate che partenza!» e la fa davvero: {A} è in cima ai trend.",
          "In diretta i commenti avvisano «occhio a sinistra!»: l'influencer schiva e la macchina di {A} va."],
        perde: ["La batteria segna il due per cento: l'influencer corre a cercare una presa e molla {A}."],
        ferito: ["L'influencer si sistema il ciuffo proprio al verde: da dietro arrivano e il paraurti di {A} si stacca."]
      },
      sorpasso: {
        ok: ["L'influencer saluta il rivale in diretta: lui si sistema il ciuffo per la telecamera e la macchina di {A} va.",
          "Diecimila cuoricini in un secondo: l'influencer si carica, frena tardi e porta {A} avanti. ¦ Virale."],
        perde: ["Un follower offre una cena in cambio di un video: l'influencer scende e lascia {A}."],
        ferito: ["L'influencer cambia filtro a metà curva e la macchina di {A} assaggia il muretto col muso."],
        male: ["L'influencer cerca l'inquadratura perfetta, la trova: il cofano di {A} nella ghiaia. Gara finita."]
      } },
    "L'Autista del Trenino Turistico": { tag: "r",
      partenza: {
        ok: ["L'autista fa «ciuf ciuf» col clacson: gli altri frenano, pensando ai bambini. {A} fila via.",
          "Per la prima volta senza vagoncini, l'autista del trenino scopre la leggerezza: la macchina di {A} decolla."],
        perde: ["L'autista vede i turisti in fila col biglietto: il dovere chiama. Scende e lascia {A}."],
        ferito: ["L'autista parte largo per i vagoni che non ci sono: la macchina di {A} si stampa sulle gomme."]
      },
      sorpasso: {
        ok: ["L'autista suona la campanella e annuncia «attenti, si passa!». Il rivale saluta e {A} è davanti.",
          "L'autista offre al rivale un biglietto ridotto: quello cerca le monete, rallenta e {A} esulta."],
        perde: ["L'autista sente il fischio del giro delle cinque: corre al suo trenino e {A} resta a piedi."],
        ferito: ["L'autista si sporge a salutare un bimbo in tribuna: la macchina di {A} perde uno specchietto."],
        male: ["L'autista fa la solita sosta alla fontana: che qui è ghiaia. Fine del viaggio e della gara di {A}."]
      } },
    "Quello che Canta al Volante": { tag: "",
      partenza: {
        ok: ["Quello che canta attacca l'acuto sul verde: gli altri si tappano le orecchie, con due mani, e {A} è davanti.",
          "Cambia marcia a tempo col ritornello: quello che canta non sbaglia una battuta e {A} è davanti."],
        perde: ["Sente un karaoke dal prato, molla il volante di {A} e corre al microfono. ¦ Era il suo pezzo."],
        ferito: ["Quello che canta chiude gli occhi sulla nota alta e il paraurti di {A} finisce in una pila di gomme."]
      },
      sorpasso: {
        ok: ["Quello che canta stona così forte accanto al rivale che lui scappa di lato. {A} si toglie le cuffie.",
          "Il ritornello arriva al punto giusto, lui affonda il gas con tutta la voce e {A} è già avanti."],
        perde: ["Quello che canta perde la voce, dice a gesti «non posso più» e lascia {A} in box."],
        ferito: ["Quello che canta tiene il microfono immaginario con due mani e la macchina di {A} striscia sul muro."],
        male: ["Quello che canta finisce la canzone con l'inchino, lasciando il volante. Gara di {A} finita."]
      } },
    "Lo Stagista": { tag: "",
      partenza: {
        ok: ["Lo stagista vuole l'assunzione: parte come se il contratto fosse alla prima curva. {A} prende nota.",
          "Lo stagista non dice mai di no: «Primo posto? Subito!», e la macchina di {A} è già lì."],
        perde: ["Lo stagista finisce lo stage alle cinque in punto. Restituisce il badge a {A} e se ne va."],
        ferito: ["Lo stagista parte reggendo sei caffè per il muretto: un fanale di {A} finisce nel cappuccino."]
      },
      sorpasso: {
        ok: ["Lo stagista chiede al rivale di fargli le fotocopie. Quello resta di sasso, rallenta e {A} gongola.",
          "Lo stagista urla «lo faccio per il curriculum!», si butta nel varco e {A} gli firma già il contratto."],
        perde: ["Lo stagista riceve un'offerta vera, da scrivania con sedia. La accetta e {A} resta senza."],
        ferito: ["Lo stagista chiede scusa al rivale a mani giunte, senza volante: {A} si porta a casa un graffio."],
        male: ["Lo stagista va a fare la spesa per il muretto a metà gara e finisce in ghiaia. {A} si copre gli occhi."]
      } },

    // ---------------- 🔩 L'ACCESSORIO ----------------
    "Gomme Morbide da Qualifica": { tag: "",
      acquazzone: {
        ok: ["Prime gocce, e le gomme bollenti fumano come ferri da stiro: la macchina di {A} si asciuga la strada.",
          "Le gomme cigolano come scarpe nuove in chiesa e in curva tengono. Al muretto di {A} si fa silenzio."],
        ferito: ["Sul bagnato le gomme da asciutto fanno i pattini: la macchina di {A} bacia il muretto col fanale. ¦ Un bacio lungo."],
        perde: ["Le gomme di lusso si sciolgono in pozza come gelati. Al box si montano quelle normali di {A}."],
        male: ["Senza un solco, la macchina di {A} parte a fare sci d'acqua e si parcheggia nella ghiaia per sempre. ¦ Voto: 9 per lo stile."]
      },
      rettilineo: {
        ok: ["Gomme così appiccicose che raccolgono il cappellino di un tifoso, lo ridanno al giro dopo e {A} è in testa.",
          "Le gomme si portano a spasso un bullone senza bucarsi, poi lo sputano via: {A} ricomincia a respirare."],
        ferito: ["La gomma morbida si sbriciola e un pezzo frusta il parafango: la macchina di {A} ora ha un bel bozzo."],
        perde: ["Fatte per un giro solo, al secondo si arrendono: le gomme di lusso di {A} finiscono nel cestino."],
        male: ["La gomma si attacca tanto all'asfalto che ci resta: la macchina di {A}, sui cerchi, si ferma per sempre. ¦ Gran finale in ferro."]
      } },
    "Gomme Scolpite da Pioggia": { tag: "",
      acquazzone: {
        ok: ["Gli altri pattinano, le scolpite di {A} buttano l'acqua ai lati e tirano dritto. ¦ Mosè, ma con le ruote.",
          "Le gomme lasciano due strisce asciutte: una papera le attraversa senza bagnarsi e il pubblico acclama {A}."],
        ferito: ["Le gomme tengono così bene che in curva la macchina di {A} non sbanda: si piega e raschia il fondo."],
        perde: ["Le gomme da pioggia incontrano un pezzo di ferro e si afflosciano. Il box di {A} monta quelle normali."],
        male: ["Tanta presa e tanto entusiasmo: la macchina di {A} scava due solchi nella ghiaia e ci resta dentro."]
      },
      rettilineo: {
        ok: ["Sul dritto i solchi ronzano: il pilota regola il gas a orecchio, come un violinista, e {A} passa.",
          "I solchi trattenevano ancora acqua: la rilasciano a ventaglio, il rivale rallenta e {A} scappa. ¦ Se l'erano tenuta."],
        ferito: ["Sull'asciutto le scolpite ballano il liscio: la macchina di {A} dà una fiancata al muretto."],
        perde: ["I tacchetti si staccano uno a uno come popcorn: le gomme da pioggia di {A} sono da buttare."],
        male: ["Sull'asciutto le gomme si sfaldano a riccioli, la macchina di {A} si siede sui cerchi e addio gara."]
      } },
    "Alettone Regolabile": { tag: "",
      acquazzone: {
        ok: ["«Tutto su!» ordina {A}: l'alettone schiaccia la macchina a terra e sul bagnato non scappa più. ¦ Incollata.",
          "L'alettone si inclina e rovescia un secchio d'acqua sul rivale dietro: la macchina di {A} scappa."],
        ferito: ["Il pilota preme il tasto sbagliato: l'alettone si alza storto e resta così, di sbieco, sulla macchina di {A}."],
        perde: ["Alzato al massimo per la pioggia, l'alettone fa l'ombrello col vento e se ne vola. {A} saluta con la mano."],
        male: ["L'alettone si blocca a freno d'aria: la macchina di {A} rallenta, saluta e si spegne nella ghiaia. ¦ Frenata d'autore."]
      },
      rettilineo: {
        ok: ["Il pilota tocca la levetta, l'alettone si inchina e la macchina di {A} parte come se avesse il gas aperto.",
          "Sul dritto l'alettone si apre e chiude a tempo, i rivali restano a guardare il balletto. {A} passa. ¦ Applausi dal muretto."],
        ferito: ["L'alettone balla sul dritto e sbatte contro il cofano della macchina di {A}, che ora ha un bel bozzo. ¦ Toc, toc, toc."],
        perde: ["L'alettone decide di fare carriera da solo: si stacca e si ritira in un'aiuola. La gara di {A} continua."],
        male: ["L'alettone si pianta dritto come un muro: la macchina di {A} si ferma di botto e non riparte più. ¦ Regolatissimo."]
      } },
    "Freni in Carbonio": { tag: "s",
      acquazzone: {
        ok: ["Freni così precisi che la macchina di {A} si ferma davanti a una rana, la lascia passare e riparte a razzo.",
          "Il pilota inchioda, una famiglia di ricci attraversa sotto la pioggia e il pubblico adotta {A}."],
        ferito: ["Freddi e bagnati, i freni ci pensano un secondo di troppo: la macchina di {A} tocca le gomme col muso."],
        perde: ["I freni fanno «psss» nell'acqua e si crepano come un piatto. Il box di {A} monta quelli in ferro."],
        male: ["I freni mordono tutti da una parte: la macchina di {A} fa la trottola e parcheggia nella ghiaia."]
      },
      rettilineo: {
        ok: ["In fondo al dritto il rivale frena, il pilota conta ancora fino a tre e poi inchioda: {A} è davanti.",
          "I dischi diventano rossi come due pizze nel forno, il rivale li ammira a bocca aperta e {A} se ne va."],
        ferito: ["Frenata da manuale, solo che il resto della macchina di {A} non l'aveva letto: il cofano si piega."],
        perde: ["Un disco incandescente si sbriciola in polvere nera: i freni di lusso di {A} finiscono qui."],
        male: ["Il pilota prova quanto frenano: benissimo. La macchina di {A} si inchioda a metà dritto e non riparte più."]
      } },
    "Radio di Bordo Militare": { tag: "",
      acquazzone: {
        ok: ["La radio militare fiuta il temporale: «Pioggia alla curva tre». Il pilota di {A} rallenta in tempo.",
          "Tra i fischi la radio pesca un pescatore: «Smette tra poco». {A} non cambia gomme e indovina. ¦ Grazie, Capitano."],
        ferito: ["Il pilota urla «passo» alla radio, lascia il volante per fare il saluto e la macchina di {A} tocca il muro. ¦ Signorsì."],
        perde: ["Fatta per il deserto, la radio militare beve un sorso d'acqua e tace per sempre. {A} passa ai gesti."],
        male: ["Dalla radio parte un «Ritirata!» di un'esercitazione: il pilota obbedisce e la gara di {A} finisce in caserma."]
      },
      rettilineo: {
        ok: ["La radio trova la frequenza del rivale: «Ho le gomme finite». {A} ordina di attaccare e la macchina passa.",
          "Sul dritto la radio gracchia «Avanti tutta, soldato!»: il pilota si commuove e la macchina di {A} vola."],
        ferito: ["L'antenna lunghissima si piega col vento e frusta il cofano della macchina di {A}, lasciando una riga. ¦ Frustata d'ordinanza."],
        perde: ["L'antenna fa la canna da pesca nel vento e si porta via tutta la radio. Al muretto di {A} restano le cuffie."],
        male: ["La radio pesa come un baule e si sgancia sotto i pedali: la macchina di {A} finisce la gara contro le gomme."]
      } },
    "Volante Pieno di Pulsanti": { tag: "",
      acquazzone: {
        ok: ["Il pilota trova il tasto con la nuvoletta, la macchina si calma e {A} passa tra le pozze. ¦ Era quello.",
          "Schiaccia un tasto a caso: si accende la luce di cortesia, il rivale crede a un fantasma e {A} passa."],
        ferito: ["Cercando il tasto della pioggia il pilota smette di guardare: la macchina di {A} si riga sul muretto."],
        perde: ["L'acqua entra tra i pulsanti e si accendono tutti insieme. Il box di {A} monta un volante liscio."],
        male: ["Tra quaranta tasti il pilota pigia quello rosso con scritto «OFF»: la gara di {A} finisce lì."]
      },
      rettilineo: {
        ok: ["Il pilota preme il tasto con la lepre, la macchina scatta e {A} urla nelle cuffie. ¦ Era ora!",
          "Con un tasto il pilota suona l'inno della scuderia: si emoziona, spinge di più e la macchina di {A} vola."],
        ferito: ["Un tasto apre lo sportellino della benzina, che al vento si piega: la macchina di {A} ha un'orecchia storta."],
        perde: ["Il volante vibra, i pulsanti saltano come bottoni di una camicia stretta. Il volante di {A} resta calvo."],
        male: ["Il pilota preme «limitatore box» sul dritto: la macchina di {A} va a passeggio finché la tolgono."]
      } },
    "Cambio Elettronico": { tag: "s",
      acquazzone: {
        ok: ["Il cambio è così liscio che il pilota non si accorge del diluvio. La macchina di {A} non fa una piega.",
          "La ruota slitta e il cambio mette da solo una marcia più dolce. {A} gli promette olio nuovo. ¦ Bravo ragazzo."],
        ferito: ["Il cambio si confonde tra terza e quarta e gratta: la macchina di {A} resta con un rumore da macinacaffè."],
        perde: ["L'acqua entra nei contatti e il cambio elettronico va in pensione. Il pilota di {A} torna alla leva. ¦ Come ai bei tempi."],
        male: ["Il cambio bagnato si innamora della retromarcia: la macchina di {A} torna ai box all'indietro e ci resta."]
      },
      rettilineo: {
        ok: ["Clic, clic, clic: marce così veloci che il pilota sbatte le palpebre e la macchina di {A} è già davanti.",
          "Il pilota sta per mettere la retro: il cambio dice no con un «clonk» da mamma. La macchina di {A} vola."],
        ferito: ["Il cambio salta una marcia per la fretta e dà uno strattone: la macchina di {A} perde un pezzo di paraurti."],
        perde: ["Il cambio chiede un aggiornamento a metà dritto e si spegne. Il pilota di {A} va avanti a mano. ¦ Riprova più tardi."],
        male: ["Il cambio dichiara finito il turno: la macchina di {A} si spegne sull'erba e non riparte più. ¦ Ha timbrato."]
      } },
    "Tuta Refrigerata": { tag: "s",
      acquazzone: {
        ok: ["Nell'abitacolo è una sauna e tutti si appannano, tranne il pilota di {A}, fresco come un cetriolo.",
          "Col temporale il pilota non suda e non sbuffa: fischietta, legge ogni pozza e {A} fischietta con lui."],
        ferito: ["Pioggia fuori e gelo dentro: il pilota batte i denti e la macchina di {A} striscia un cartello."],
        perde: ["Un tubicino si stacca e la tuta annaffia l'abitacolo da dentro. Il pilota di {A} se la toglie."],
        male: ["La tuta esagera: il pilota diventa un bastoncino di pesce, non sente i pedali e {A} va a casa."]
      },
      rettilineo: {
        ok: ["Gli altri si sciolgono dal caldo, il pilota di {A} chiede una copertina, poi schiaccia e passa.",
          "Dalla tasca frigo della tuta spunta un ghiacciolo: il pilota lo gusta, sorride e sfila il rivale per {A}."],
        ferito: ["Il tubo della tuta si impiglia nel cambio: uno strattone, e la macchina di {A} gratta il guardrail."],
        perde: ["La tuta finisce il freddo, gorgoglia e diventa un termosifone. Il pilota di {A} la lancia fuori."],
        male: ["La pompa della tuta beve tutta la corrente: il pilota sta freschissimo, la macchina di {A} è ferma."]
      } },
    "Casco con Visore Digitale": { tag: "",
      acquazzone: {
        ok: ["Il visore disegna la pista tra la pioggia come un videogioco: il pilota di {A} è l'unico che vede le curve.",
          "Il visore segnala «pozza a sinistra»: il pilota va a destra e il rivale ci finisce, spruzzando {A}."],
        ferito: ["Il visore si appanna dentro: il pilota sterza a memoria e la macchina di {A} si ammacca uno specchietto."],
        perde: ["Il visore si riempie d'acqua e muore per sempre: sosta al volo e il pilota di {A} infila il casco vecchio."],
        male: ["Il visore si riavvia e mostra la barra di caricamento: al 40 per cento la macchina di {A} è già nella ghiaia."]
      },
      rettilineo: {
        ok: ["Il visore legge sul rivale «sta per starnutire»: il pilota aspetta l'etciù e sfila con l'auto di {A}.",
          "Il visore avvisa: «Stai sbadigliando». Il pilota si sveglia, si raddrizza e la macchina di {A} vola. ¦ Grazie, casco."],
        ferito: ["Sul visore salta fuori la pubblicità di un materasso: la macchina di {A} striscia il muretto."],
        perde: ["Il visore si spegne per sempre nel bel mezzo del dritto: il pilota di {A} lo lancia fuori e guarda la strada."],
        male: ["Il visore si crede un videogioco, il pilota pure: la gara di {A} finisce contro le gomme. ¦ Game over."]
      } },
    "Parabrezza Riscaldato": { tag: "",
      acquazzone: {
        ok: ["Ogni goccia fa «sfrr» come in padella: il pilota di {A} è l'unico con la vista di una giornata di sole.",
          "Sul vetro tiepido si posa una farfalla fradicia, si asciuga e riparte. Il pubblico si scioglie per {A}."],
        ferito: ["Il vetro si scalda troppo, l'acqua gelida lo colpisce e «crac»: la macchina di {A} ha una crepa."],
        perde: ["La resistenza fa una scintillina e si spegne per sempre. Il pilota di {A} si arrangia con la manica."],
        male: ["Tutta l'acqua diventa vapore: il pilota guida in un bagno turco e la gara di {A} finisce nel prato."]
      },
      rettilineo: {
        ok: ["I moscerini atterrano sul vetro caldo e rimbalzano via: la vista resta pulita e {A} tira dritto.",
          "Un volantino si incolla al vetro caldo, diventa cenere e vola via: il pilota di {A} non rallenta nemmeno."],
        ferito: ["Un chewing gum si scioglie sul vetro, il pilota lo gratta con le chiavi: la macchina di {A} ha un bel graffio."],
        perde: ["I fili del riscaldamento saltano uno alla volta come corde di chitarra. {A} saluta il lusso."],
        male: ["Il vetro rovente fa puzza di bruciato, il pilota crede al motore e spegne: {A} è fuori. ¦ Era il vetro."]
      } },
    "Fari da Rally": { tag: "r",
      acquazzone: {
        ok: ["Sei fari da stadio nel diluvio: il rivale, abbagliato, si sposta. La macchina di {A} passa.",
          "I fari scovano nel buio una rana in mezzo alla pista: il pilota la schiva con garbo, il pubblico applaude {A}. ¦ La rana ringrazia."],
        ferito: ["Un faro si riempie d'acqua e diventa un acquario: la macchina di {A} ora guarda storto."],
        perde: ["I fari caldissimi e la pioggia gelata fanno «pof» tutti insieme. La macchina di {A} prosegue al buio, intera."],
        male: ["I fari consumano tutta la corrente: la macchina di {A} illumina benissimo il punto in cui si ferma per sempre. ¦ Si vede tutto."]
      },
      rettilineo: {
        ok: ["Il rivale, abbagliato dai fari nello specchietto, crede sia l'alba, rallenta e la macchina di {A} va.",
          "I fari scovano un paraurti perso da altri in mezzo al dritto: il pilota lo schiva, targa di {A} salva."],
        ferito: ["La barra dei fari si piega al vento e sbatte sul tetto della macchina di {A}, che ora ha la gobba."],
        perde: ["A tutta velocità la barra dei fari vola via come una ciabatta. La gara di {A} continua al naturale."],
        male: ["I fari penzolano davanti al parabrezza: alla cieca, la gara di {A} finisce nella ghiaia."]
      } },
    "Motorino Elettrico Ausiliario": { tag: "s",
      acquazzone: {
        ok: ["Il motore annega nella pozza, il motorino elettrico prende la macchina per mano e {A} ne esce.",
          "Zitto zitto, il motorino spinge dolce sulla pista allagata: le ruote non slittano e {A} passa."],
        ferito: ["Il motorino dà un colpo di reni sul bagnato: la macchina di {A} fa un testacoda e ammacca il baule."],
        perde: ["Il motorino fa un bagno non previsto, frizza e tace per sempre. La macchina di {A} va col motore vero."],
        male: ["L'acqua arriva ai fili, salta ogni fusibile della macchina di {A} e la gara finisce al buio."]
      },
      rettilineo: {
        ok: ["Il motorino non fa rumore: il rivale saluta un moscone, era la macchina di {A} che passava.",
          "Il motore tossisce a metà dritto, il motorino dice «ci penso io» e la macchina di {A} resta davanti."],
        ferito: ["La spinta extra arriva tutta insieme: la macchina di {A} impenna il muso e lo sbatte sull'asfalto."],
        perde: ["Il motorino dà tutto quello che ha, fa un fumetto azzurro e va in pensione. {A} lo ringrazia."],
        male: ["Il motorino spinge avanti, il motore frena: litigano e la macchina di {A} si offende e non riparte più."]
      } },
    "Sospensioni Attive": { tag: "",
      acquazzone: {
        ok: ["Le sospensioni alzano la macchina di {A} e la fanno passare sopra la pozza come una signora col vestito buono.",
          "Sul bagnato le sospensioni tengono la curva così dritta che al pilota di {A} non trema un capello."],
        ferito: ["Le sospensioni si spaventano del tuono e fanno un salto: la macchina di {A} ricade storta sul fondo."],
        perde: ["L'acqua frigge la centralina: le sospensioni di lusso si accasciano per sempre. {A} si tiene quelle normali."],
        male: ["Le sospensioni impazziscono sull'asfalto bagnato e la macchina di {A} balla fino alla ghiaia. ¦ Ha vinto il ballo."]
      },
      rettilineo: {
        ok: ["Tra buche e avvallamenti le sospensioni fanno tutto da sole: il pilota di {A} dice che pare di stare a letto.",
          "Il dritto ha un dosso: le sospensioni fanno un inchino, la macchina di {A} lo accarezza e tira dritta. ¦ Che eleganza."],
        ferito: ["Le sospensioni saltellano allegre e la macchina di {A} gratta il fondo come una grattugia."],
        perde: ["Una molla parte come un tappo di spumante e finisce in un campo. La macchina di {A} continua, più rigida."],
        male: ["Le sospensioni si alzano tutte insieme e la macchina di {A} decolla di un palmo, atterra e non si muove più."]
      } },
    "Sedile su Misura": { tag: "s",
      acquazzone: {
        ok: ["Il sedile stringe il pilota come una zia alle feste: non si muove più di un dito e {A} supera il diluvio.",
          "Il pilota sente la slittata col sedere, grazie al sedile: corregge al volo e la macchina di {A} è in pista."],
        ferito: ["L'acqua si raccoglie nella conca su misura, il pilota sobbalza e la macchina di {A} prende un cordolo."],
        perde: ["L'imbottitura si beve un temporale intero e diventa un budino. Il box di {A} monta una sedia."],
        male: ["Seduto a mollo nella sua conca, il pilota scende a strizzarsi i pantaloni: la gara di {A} è andata."]
      },
      rettilineo: {
        ok: ["Comodo come in poltrona, il pilota non sente nemmeno le vibrazioni e tiene giù il piede: {A} passa.",
          "Su un dosso gli altri battono la testa, il sedile trattiene il pilota per i fianchi e {A} vola avanti."],
        ferito: ["Il sedile è su misura ma i bulloni no: scivola indietro e la macchina di {A} tocca il muretto."],
        perde: ["Il sedile si spacca in due come un guscio d'uovo. Il pilota di {A} continua su un cuscino del box."],
        male: ["È così comodo che il pilota si appisola a occhi aperti: la gara di {A} finisce in un campo di fieno."]
      } },
    "Telecamera Posteriore": { tag: "s",
      acquazzone: {
        ok: ["Sullo schermo il rivale prende la rincorsa: il pilota chiude la porta e {A} resta davanti.",
          "La telecamera inquadra il rivale che scivola e saluta con la mano. Il pilota di {A} saluta anche lui. ¦ Che bella scena."],
        ferito: ["Sullo schermo c'è una macchia grigia. Era il muro: ora la macchina di {A} ha il sedere ammaccato."],
        perde: ["La pioggia entra nella telecamera, che ora riprende solo acquari. Il pilota di {A} la spegne per sempre."],
        male: ["Il pilota guarda tanto lo schermo dietro che dimentica davanti: la gara di {A} finisce nelle gomme."]
      },
      rettilineo: {
        ok: ["Sullo schermo il rivale fa la faccia da sorpasso: il pilota gli chiude la porta prima e {A} ride. ¦ Si vedeva.",
          "La telecamera vede il rivale dietro che si soffia il naso: «Ora!», grida {A}, e il pilota scappa."],
        ferito: ["La telecamera ciondola dal filo e bussa sul baule della macchina di {A} fino a lasciare il segno."],
        perde: ["La telecamera si stacca e rotola via, filmando cielo, asfalto, cielo. La macchina di {A} tira avanti."],
        male: ["Il pilota si vede nello schermo, si sistema il ciuffo troppo a lungo e la gara di {A} finisce in ghiaia."]
      } },
    "Vernice Aerodinamica": { tag: "r",
      acquazzone: {
        ok: ["Le gocce scivolano via come su una papera: la macchina di {A} non si bagna e nemmeno si appesantisce.",
          "La vernice brilla nel grigio: il rivale, incantato, si sposta per farla passare. {A} fa l'inchino."],
        ferito: ["La vernice si gonfia a bolle sotto la pioggia: la macchina di {A} sembra avere il morbillo."],
        perde: ["La vernice cola tutta sull'asfalto e non torna più: la macchina di {A} resta color pentola."],
        male: ["Il parabrezza si riempie di vernice fresca: il pilota va alla cieca e la macchina di {A} finisce in ghiaia."]
      },
      rettilineo: {
        ok: ["La vernice è così liscia che un moscerino ci scivola e ringrazia. La macchina di {A} guadagna un muso.",
          "Il rivale si specchia nella fiancata e si sistema i capelli: quando alza gli occhi, di {A} vede solo la targa."],
        ferito: ["Un sassolino lascia sulla vernice lucida un graffio lungo un braccio: {A} soffre dal muretto."],
        perde: ["La vernice si stacca tutta in un foglio, come la pellicola del telefono nuovo. {A} la guarda volare."],
        male: ["La fiancata lucida abbaglia un commissario, che sventola bandiera rossa: la gara di {A} è finita."]
      } },
    "Marmitta in Titanio": { tag: "r",
      acquazzone: {
        ok: ["La marmitta rovente fa bollire le pozze: la macchina di {A} esce dal vapore come una rockstar.",
          "La marmitta fa «BRAAA», il rivale lo prende per un fulmine e frena: la macchina di {A} passa."],
        ferito: ["La marmitta calda incontra la pozza, fa «psss» e si crepa: ora la macchina di {A} tossisce a ogni curva."],
        perde: ["La marmitta di lusso si stacca e affonda nella pozza più profonda. {A} le dedica un minuto di silenzio."],
        male: ["La marmitta aspira l'acqua come una cannuccia: la macchina di {A} fa un ultimo glu glu e si ferma."]
      },
      rettilineo: {
        ok: ["La marmitta canta così forte che la tribuna si alza e il pilota, gasato, lancia avanti la macchina di {A}.",
          "Dalla marmitta esce una fiammella blu: il rivale in scia sente odore di baffi e si scosta. {A} se ne va."],
        ferito: ["A tutto gas la marmitta vibra fino a sbattere sul fondo: ora la macchina di {A} fa il rumore di una pentola."],
        perde: ["La marmitta si sfila, fa «dlin» sull'asfalto e se ne va. La macchina di {A} ora canta da baritono."],
        male: ["La marmitta fa un botto da capodanno e la macchina di {A} si spegne per la sorpresa, per sempre. ¦ Auguri."]
      } },
    "Stazione Meteo di Bordo": { tag: "",
      acquazzone: {
        ok: ["La stazione fa «bi-bi» prima della prima goccia: il pilota di {A} è già pronto, gli altri no.",
          "Il pluviometro si riempie, il pilota lo legge come un oroscopo: «curva tre asciutta». {A} passa."],
        ferito: ["Il mulinello del vento, fradicio, parte come un frullatore e graffia il tetto della macchina di {A}."],
        perde: ["La stazione dice «pioggia», poi ci affoga dentro. Il muretto di {A} torna a guardare il cielo."],
        male: ["La stazione giura «sole pieno»: il pilota accelera nel lago e la gara di {A} finisce a nuoto."]
      },
      rettilineo: {
        ok: ["La girandola gira all'impazzata: vento alle spalle! Il pilota affonda il piede e l'auto di {A} decolla quasi.",
          "La stazione avvisa di una raffica di lato: il pilota si prepara, il rivale sbanda e {A} passa."],
        ferito: ["L'asta del vento si piega e batte sul cofano a ritmo: la macchina di {A} ora ha un bel bozzo."],
        perde: ["La girandola diventa un'elica, decolla e porta via tutta la stazione. {A} la segue col binocolo."],
        male: ["Allarme «uragano»: il pilota si ferma a cercare riparo. Era una brezza, ma la gara di {A} è chiusa."]
      } },
    "Computer della Telemetria": { tag: "s",
      acquazzone: {
        ok: ["Il computer trova la striscia di asfalto meno bagnata: la macchina di {A} passa di lì, sola.",
          "«Frena adesso» dice il computer, e il muretto di {A} ripete. Il rivale non frena e va a spasso nell'erba."],
        ferito: ["Per il computer la pozza è profonda due millimetri. Erano venti: la macchina di {A} si ammacca il muso."],
        perde: ["Una goccia nella presa e il computer sospira e muore: il muretto di {A} torna a carta e matita."],
        male: ["Il computer sbaglia e ordina «piano, piano»: il pilota obbedisce fino a fermarsi. {A} va a casa."]
      },
      rettilineo: {
        ok: ["Il computer scopre che il pilota solleva il piede per paura. {A} glielo dice nelle cuffie e la macchina vola.",
          "Il computer fa «bip, adesso o mai più»: era la batteria, ma il pilota ci crede, apre il gas e {A} vola."],
        ferito: ["Il computer vibra sul sedile e schiaccia un tasto a caso: la macchina di {A} sbanda e si graffia il fianco."],
        perde: ["Sul dritto il computer si incastra in un aggiornamento eterno: il box di {A} lo stacca e lo mette via."],
        male: ["Il computer chiede «Vuoi spegnere il motore?», il pilota preme «sì» per la fretta e la gara di {A} finisce."]
      } },
    "Serbatoio Supplementare": { tag: "p",
      acquazzone: {
        ok: ["Col serbatoio pieno la macchina di {A} pesa come dopo il pranzo di Natale: le pozze si spostano loro.",
          "Con la pioggia gli altri si fermano a fare benzina, il pilota di {A} tira dritto salutando. ¦ Ho la scorta."],
        ferito: ["Il peso extra porta la macchina di {A} lunga in curva: una bella grattata sulla fiancata."],
        perde: ["Il serbatoio si riempie d'acqua piovana: il box lo stacca e lo lascia lì. {A} risparmierà."],
        male: ["Acqua nel serbatoio di scorta: il motore beve, fa i gargarismi e la gara di {A} finisce."]
      },
      rettilineo: {
        ok: ["A fine dritto gli altri contano le gocce. Il pilota di {A} ha la scorta e accelera cantando. ¦ Pieno, grazie.",
          "Il rivale resta a secco a metà rettilineo: il pilota di {A} gli passa accanto pieno come un uovo e saluta."],
        ferito: ["Il serbatoio sbatte a ogni buca e sfonda il baule: la macchina di {A} ha il sedere a pera."],
        perde: ["Il serbatoio si sgancia e scivola via come una valigia dal nastro. La macchina di {A} va leggera."],
        male: ["Il tappo salta, la benzina se ne va a schizzi e la macchina di {A} si spegne col muso in avanti."]
      } },
    "Tergicristalli Nuovi": { tag: "",
      acquazzone: {
        ok: ["Tergicristalli al massimo: il pilota di {A} è l'unico a vedere la curva, gli altri tirano a indovinare.",
          "Vuuu-ciac! Il tergicristallo lancia una secchiata sul rivale, che molla: la macchina di {A} va."],
        ferito: ["Il tergicristallo va così forte che si incrocia con l'altro e graffia il parabrezza della macchina di {A}."],
        perde: ["Al primo colpo di vento la spazzola nuova saluta e vola via. Il pilota di {A} pulisce col guanto."],
        male: ["I tergicristalli si incastrano a X davanti agli occhi del pilota: la gara di {A} finisce nella ghiaia. ¦ Vietato passare."]
      },
      rettilineo: {
        ok: ["Una nuvola di moscerini sul vetro: due passate, e il pilota di {A} non perde un metro.",
          "Il tergicristallo acchiappa al volo un volantino incollato al vetro e lo butta via. {A} tira il fiato."],
        ferito: ["A quella velocità la spazzola si alza e frusta il cofano: la macchina di {A} porta il segno."],
        perde: ["Il braccio del tergicristallo si piega come un cucchiaino e vola via. «Tanto non piove», dice {A}."],
        male: ["Il tergicristallo spalma un giornale su tutto il vetro: la macchina di {A} finisce nella ghiaia. ¦ Ultim'ora."]
      } },
    "Specchietti Panoramici": { tag: "",
      acquazzone: {
        ok: ["Negli specchietti il pilota vede il rivale arrivare in scivolata, si scansa e la macchina di {A} è intatta.",
          "Nello specchio spunta un arcobaleno: il pilota si commuove, guida come un angelo e {A} passa."],
        ferito: ["Larghi come sono, uno specchietto prende un cartello nella nebbia: ora penzola sulla macchina di {A}."],
        perde: ["Il temporale si porta via gli specchietti, tutti e due. Il pilota di {A}: «Tanto guardavo solo me»."],
        male: ["Gli specchi appannati mostrano un muro di bianco: il pilota svolta a occhi chiusi e {A} è fuori."]
      },
      rettilineo: {
        ok: ["Il rivale prepara il sorpasso: il pilota lo vede pure sbadigliare e gli chiude la porta per {A}.",
          "Il rivale si vede nello specchietto grande, si scopre un brufolo e si ferma a guardare. {A} è via."],
        ferito: ["Gli specchi fanno da vele, vibrano e uno si crepa a ragnatela: sette anni di guai per {A}."],
        perde: ["Uno specchietto decolla, poi l'altro per solidarietà. La macchina di {A} è più filante."],
        male: ["Il pilota si ammira nello specchio grande per tutto il dritto: la gara di {A} finisce nelle gomme."]
      } },
    "Navigatore Satellitare": { tag: "",
      acquazzone: {
        ok: ["Il navigatore avvisa: «Allagamento tra cento metri, gira largo». La macchina di {A} è l'unica asciutta.",
          "Nel diluvio il navigatore ripete calmo «tieni la destra»: il pilota di {A} non sbaglia una curva."],
        ferito: ["Il navigatore propone una scorciatoia che era un marciapiede: la macchina di {A} ci lascia un pezzo di fondo."],
        perde: ["Il navigatore perde il satellite, offeso dalle nuvole, e non lo ritrova più. {A} lo stacca dal vetro."],
        male: ["«Svolta a destra ora»: a destra c'era la ghiaia. Il pilota obbedisce e la gara di {A} finisce. ¦ Destinazione raggiunta."]
      },
      rettilineo: {
        ok: ["Il navigatore annuncia la curva mezzo chilometro prima: il pilota la fa perfetta e la macchina di {A} passa.",
          "Il navigatore fa i complimenti al pilota per la velocità. Lui si gasa e la macchina di {A} vola. ¦ Ricalcolo: sei forte."],
        ferito: ["La ventosa cede e il navigatore rimbalza sul volante: la macchina di {A} sbanda e si ammacca il parafango."],
        perde: ["Dopo troppi «ricalcolo» il pilota lo stacca e lo lancia fuori. La gara di {A} continua in silenzio."],
        male: ["A metà dritto: «Sei arrivato a destinazione». Il pilota ci crede e scende: la gara di {A} finisce."]
      } },
    "Catene da Neve": { tag: "rp",
      acquazzone: {
        ok: ["Cling clang nel diluvio: le catene si aggrappano all'asfalto e la macchina di {A} non sbaglia una curva.",
          "Il rivale sente i sonagli, crede alla slitta di Babbo Natale e si toglie di mezzo commosso: {A} passa."],
        ferito: ["Una maglia delle catene si slega e frusta la carrozzeria: la macchina di {A} ha le strisce."],
        perde: ["Le catene si rompono e restano distese in pista come un braccialetto. {A} non le riprende."],
        male: ["La catena si attorciglia alla ruota come un guinzaglio: la macchina di {A} non fa più un passo."]
      },
      rettilineo: {
        ok: ["Sul dritto le catene fanno scintille da capodanno: la tribuna esulta, il rivale frena e {A} passa.",
          "Un telo di plastica vola sulla pista: le catene lo tritano in coriandoli e la macchina di {A} passa."],
        ferito: ["Sull'asciutto le catene ballano la tarantella e sfondano un parafango della macchina di {A}."],
        perde: ["A gran velocità le catene si sfilano e si attorcigliano a un palo. La macchina di {A} va senza."],
        male: ["Sul dritto le catene fanno da aratro: la macchina di {A} scava, rallenta e si pianta nel solco."]
      } },
    "Borraccia con la Cannuccia": { tag: "",
      acquazzone: {
        ok: ["Il pilota succhia con calma, si rilassa e legge la pioggia come un libro: la macchina di {A} passa indenne.",
          "Si appanna il vetro: due spruzzi dalla cannuccia, una passata di manica e il pilota di {A} torna a vedere."],
        ferito: ["Il pilota cerca la cannuccia con la bocca, la trova nell'orecchio e la macchina di {A} striscia il muro."],
        perde: ["La borraccia rotola tra i pedali: il pilota la prende e la lancia fuori. Addio borraccia di {A}."],
        male: ["La borraccia si rovescia in grembo al pilota, che salta su: la gara di {A} finisce in un prato."]
      },
      rettilineo: {
        ok: ["Un sorso, un «aaah» da pubblicità: il rivale accosta a cercare un bar e l'auto di {A} tira dritto.",
          "Il rivale affianca, il pilota beve e gli fa cin cin: l'altro si distrae e la macchina di {A} se ne va. ¦ Salute."],
        ferito: ["La borraccia schizza fuori dal suo posto e incrina un faro: la macchina di {A} ora ha l'occhio pesto."],
        perde: ["La borraccia salta dal finestrino e rotola fino in tribuna: un tifoso di {A} se la porta a casa."],
        male: ["La cannuccia solletica il naso del pilota: uno starnuto, e la gara di {A} finisce nelle gomme. ¦ Salute."]
      } },
    "Impianto Stereo": { tag: "rp",
      acquazzone: {
        ok: ["Volume al massimo: i bassi scrollano le gocce dal vetro e il pilota di {A} vede benissimo. ¦ Bum bum.",
          "Parte un liscio romagnolo: il pilota curva a tempo di valzer tra le pozze e la macchina di {A} passa."],
        ferito: ["Il pilota canta con gli occhi chiusi sull'acuto: la macchina di {A} dà un bacio al muretto."],
        perde: ["Lo stereo prende acqua, gracchia il ritornello tre volte e tace per sempre. {A} lo piange."],
        male: ["Lo stereo pompa così tanto che svuota la batteria: la macchina di {A} si spegne a ritmo."]
      },
      rettilineo: {
        ok: ["Il rivale sente i bassi nello stomaco, si sposta per lasciare passare la festa e {A} è davanti.",
          "Parte il pezzo preferito del pilota: batte il volante, gli viene il piede pesante e {A} vola."],
        ferito: ["Le casse fanno tremare tutto: un pezzo di paraurti si sfila e la macchina di {A} zoppica."],
        perde: ["Una cassa salta dal portellone e rotola via continuando a suonare. La macchina di {A} viaggia in silenzio."],
        male: ["Il pilota non sente il motore che chiede pietà: la gara di {A} finisce con la musica ancora accesa."]
      } },
    "Clacson a Trombetta": { tag: "r",
      acquazzone: {
        ok: ["«PE-PE-PE» nella pioggia: il rivale che non vede niente si sposta ringraziando e {A} passa.",
          "La trombetta suona la carica, il pubblico sotto gli ombrelli tifa {A} e il pilota si scatena."],
        ferito: ["Il pilota stringe la trombetta, molla il volante e la macchina di {A} si ammacca contro un cartello. ¦ Pe-pe-crac."],
        perde: ["La trombetta si riempie d'acqua, fa «blub» e non suona mai più. La macchina di {A} va in silenzio."],
        male: ["La trombetta non smette più di suonare: i commissari, esasperati, mandano a casa la macchina di {A}."]
      },
      rettilineo: {
        ok: ["Il rivale sente «PE-PE» all'orecchio, crede al camioncino dei gelati e si sposta: {A} passa. ¦ Due gusti.",
          "A metà dritto la trombetta strombazza così allegra che il pilota canta, si gasa e porta {A} avanti."],
        ferito: ["La trombetta si gonfia al vento, si stacca e rimbalza sul cofano della macchina di {A}, che ha un bel bozzo."],
        perde: ["A tutta velocità il vento la suona da sola, poi se la porta via. {A} la sente allontanarsi strombazzando."],
        male: ["Invece della pompetta il pilota tira il freno: la macchina di {A} si ferma suonando e non riparte. ¦ Pe."]
      } },
    "Tappetini di Gomma": { tag: "s",
      acquazzone: {
        ok: ["L'abitacolo si allaga, i tappetini tengono i piedi asciutti e il pilota di {A} frena come si deve.",
          "Il pilota solleva un tappetino e lo usa da paraspruzzi sul finestrino rotto: {A} ringrazia. ¦ Genio."],
        ferito: ["Il tappetino galleggia sotto il freno: il pilota frena tardi e la macchina di {A} si schiaccia il muso."],
        perde: ["Un tappetino carico d'acqua vola fuori come una frittata. La gara di {A} continua sul nudo metallo."],
        male: ["Il tappetino si piega sull'acceleratore e non molla: la gara di {A} finisce in mezzo ai girasoli."]
      },
      rettilineo: {
        ok: ["Niente piede che scivola: il pilota preme il gas bello saldo e la macchina di {A} non molla.",
          "Una vite molla la presa e il tappetino la acchiappa al volo, prima del pedale. {A} lo abbraccia a casa."],
        ferito: ["Il tappetino si arriccia sotto il tallone: uno scatto, e la macchina di {A} striscia il guardrail."],
        perde: ["Il pilota sbuffa per l'odore di gomma calda e lancia il tappetino fuori. {A} lo vede planare."],
        male: ["Il tappetino si arrotola sotto il freno: la macchina di {A} si ferma solo nel fienile, e lì resta."]
      } },
    "Ventola di Riserva": { tag: "s",
      acquazzone: {
        ok: ["La ventola di riserva fa da phon al vetro appannato: il pilota di {A} vede, gli altri indovinano.",
          "La ventola soffia sui fili bagnati e la macchina di {A}, che stava per tossire, riprende subito fiato. ¦ Phon d'emergenza."],
        ferito: ["La ventola risucchia una pozza e la butta sul motore: la macchina di {A} ora tossisce e perde colpi."],
        perde: ["La ventola fa il mulino nel diluvio, poi esala l'ultimo giro. Il box di {A} la saluta col tergicristallo."],
        male: ["La ventola si inzuppa e manda tutto in corto: la macchina di {A} si spegne e non si riaccende più."]
      },
      rettilineo: {
        ok: ["Il motore scotta: parte la ventola di riserva e la macchina di {A} arriva fresca come un sorbetto.",
          "La ventola di riserva soffia via un sacchetto dalla presa d'aria. {A} vuole darle una medaglia."],
        ferito: ["La ventola gira così forte che si mangia un pezzo di cofano: la macchina di {A} continua un po' ventilata."],
        perde: ["La ventola di riserva si stacca e rotola via come un formaggio. La macchina di {A} resta con quella di serie."],
        male: ["Un'elica della ventola parte e buca il radiatore: fumo bianco, e la gara di {A} finisce in una nuvoletta."]
      } },
    "Cassetta degli Attrezzi": { tag: "p",
      acquazzone: {
        ok: ["Piove dentro: il pilota usa la cassetta da secchio, sgotta a una mano e la macchina di {A} va.",
          "Il tergicristallo si pianta: il pilota lo muove a mano con la chiave inglese, a tempo, e salva {A}."],
        ferito: ["La cassetta scivola sul fondo bagnato e sfonda un fianco: la macchina di {A} ha un bernoccolo."],
        perde: ["La cassetta si apre nell'acqua e chiavi e viti vanno a nuoto. {A} resta senza attrezzi."],
        male: ["La chiave inglese si infila dietro il freno: il pilota non frena più e {A} finisce nella ghiaia."]
      },
      rettilineo: {
        ok: ["Un bullone si allenta a tutta velocità: il pilota lo stringe con la chiave giusta e {A} tira dritto.",
          "La cassetta dietro fa da zavorra: la macchina di {A} sta giù e schizza avanti mentre il rivale balla."],
        ferito: ["La cassetta vola in frenata e ammacca il cruscotto: la macchina di {A} non sa più quanto va."],
        perde: ["La cassetta salta dal baule e atterra in un prato con tutti i suoi martelli. {A} non ci fa caso."],
        male: ["Un cacciavite vagante si pianta nel radiatore: fischio, fumo e la macchina di {A} è ferma."]
      } },
    "Estintore": { tag: "",
      acquazzone: {
        ok: ["Fango sul vetro: il pilota lo lava con l'estintore dal finestrino e la macchina di {A} passa.",
          "Un calabrone si ripara dalla pioggia nell'abitacolo: «pfff», se ne va, e il pilota di {A} tiene la curva. ¦ Illeso."],
        ferito: ["L'estintore si apre da solo e riempie di schiuma l'abitacolo: la macchina di {A} striscia un palo."],
        perde: ["L'estintore scivola sul pavimento bagnato e scappa dallo sportello. {A} lo vede galleggiare via."],
        male: ["L'estintore copre il vetro di schiuma: il pilota vede solo panna e la gara di {A} è finita."]
      },
      rettilineo: {
        ok: ["I freni fumano come un arrosto: un colpetto di estintore e la macchina di {A} torna a volare.",
          "Un cestino fuma a bordo pista e copre la vista: uno spruzzo al volo e la macchina di {A} tira dritto. ¦ Che civiltà."],
        ferito: ["L'estintore rotola sotto i pedali e il pilota frena di colpo: la macchina di {A} si ammacca il paraurti."],
        perde: ["Il gancio cede e l'estintore vola come un razzo di schiuma. La macchina di {A} continua senza."],
        male: ["L'estintore si apre in pieno dritto: la macchina di {A} diventa un pupazzo di neve e si ferma lì."]
      } },
    "Occhiali da Sole Sportivi": { tag: "",
      acquazzone: {
        ok: ["Con le lenti speciali il pilota vede le pozze come specchi e le aggira tutte: {A} passa.",
          "Un lampo abbaglia tutti tranne il pilota con gli occhiali: fa un sorpasso e porta {A} davanti. ¦ Stiloso."],
        ferito: ["Occhiali scuri sotto la pioggia scura: la macchina di {A} non vede il cono e ci perde una mascherina."],
        perde: ["Il pilota si sfila gli occhiali per fare il bello col pubblico, gli scivolano: ora sono del pubblico di {A}."],
        male: ["Lenti appannate, buio pesto: il pilota guida verso un campo e la gara di {A} finisce lì."]
      },
      rettilineo: {
        ok: ["Sole basso in faccia: tutti strizzano gli occhi, il pilota di {A} fa il figo e li sfila uno a uno.",
          "Il rivale vede quegli occhiali gelidi nello specchio, pensa sia un controllo e lascia passare {A}."],
        ferito: ["Il vento storce gli occhiali sul naso, il pilota guarda di traverso e la macchina di {A} tocca il muro."],
        perde: ["A tutta velocità il vento glieli strappa: un tifoso li afferra al volo. {A} li saluta."],
        male: ["Il pilota si ferma a lucidare gli occhiali con calma, in mezzo al dritto: {A} è fuori. ¦ Brillano."]
      } },
    "Thermos di Caffè": { tag: "",
      acquazzone: {
        ok: ["Il pilota, infreddolito, beve un sorso caldo, torna un leone e la macchina di {A} taglia le pozze.",
          "Il vapore del caffè profuma l'abitacolo: il pilota si sveglia, vede la pozza in tempo e la schiva per {A}."],
        ferito: ["Il caffè bollente finisce sulle ginocchia: il pilota balla, la macchina di {A} ci lascia uno specchietto."],
        perde: ["Il thermos scappa di mano e rotola fuori in curva. La gara di {A} continua, ma senza caffè. ¦ Lutto al box."],
        male: ["Il pilota si ferma a versare il caffè con calma, sotto la pioggia: i commissari chiudono la gara di {A}."]
      },
      rettilineo: {
        ok: ["Due sorsi e al pilota si aprono gli occhi come fari: la macchina di {A} brucia tutti sul dritto.",
          "Sul dritto il rivale sbadiglia, il pilota gli mostra il thermos e passa. {A} sbadiglia dal muretto."],
        ferito: ["Il thermos pesante parte nella frenata e ammacca il cruscotto: la macchina di {A} ora ha i numeri storti."],
        perde: ["Il tappo salta, il caffè allaga i pedali e il pilota lancia via il thermos. {A} piange il caffè."],
        male: ["Troppo caffè: il pilota non sta più fermo, fa tre giri su se stesso e la gara di {A} finisce in un fosso."]
      } },
    "Portapacchi": { tag: "p",
      acquazzone: {
        ok: ["Sul portapacchi c'era un telo cerato dimenticato: si apre a tettuccio e la macchina di {A} viaggia al coperto.",
          "Il peso in cima tiene la macchina ben calzata sull'asfalto: in curva non scivola e {A} passa."],
        ferito: ["Il portapacchi dondola nel temporale come un'altalena: la macchina di {A} ora ha il tetto a onde."],
        perde: ["Il portapacchi si piega sotto il diluvio e vola nel fossato. La macchina di {A} è più agile."],
        male: ["Il portapacchi raccoglie un lago intero e schiaccia tutto: la macchina di {A} si siede e non parte."]
      },
      rettilineo: {
        ok: ["Il cappello di un tifoso atterra sul portapacchi: fa un giro di pista con {A} e torna a casa da celebrità.",
          "Dal portapacchi si srotola la bandiera della scuderia: la tribuna fa la ola e il pilota di {A} vola."],
        ferito: ["Il portapacchi fa il freno a vela e il gancio cede: la macchina di {A} ha il tetto rigato."],
        perde: ["Il portapacchi decolla come un deltaplano e plana sul laghetto. La macchina di {A} fila meglio."],
        male: ["Il portapacchi fa da paracadute: la macchina di {A} si ferma a metà dritto, spinta dal vento."]
      } },
    "Tettuccio Apribile": { tag: "",
      acquazzone: {
        ok: ["Il pilota sbircia il cielo dal tettuccio e capisce dove smette di piovere: {A} azzecca la traiettoria.",
          "Il tettuccio si apre un filo, il vetro si spanna e il pilota di {A} vede mentre gli altri disegnano col dito."],
        ferito: ["Il tettuccio si apre nel diluvio e si blocca: la macchina di {A} si riempie come una vasca e tira da un lato."],
        perde: ["Il tettuccio non si chiude più e si piega all'indietro fino a staccarsi. La macchina di {A} va da cabrio."],
        male: ["Il tettuccio aperto raccoglie mezzo temporale: la macchina di {A} pesa come una piscina e si pianta. ¦ Tuffi vietati."]
      },
      rettilineo: {
        ok: ["Il pilota saluta dal tettuccio come un imperatore, il rivale si inchina e {A} passa. ¦ Ave.",
          "Sul dritto il motore scotta: dal tettuccio esce tutto il caldo e il pilota di {A} torna lucido."],
        ferito: ["Il tettuccio fa vela e strattona la macchina di {A}, che striscia il guardrail con la fiancata."],
        perde: ["Il vento prende il tettuccio per un coperchio e se lo porta via. {A} guarda volare un quadrato."],
        male: ["Dal tettuccio piove un sacchetto dritto in faccia al pilota: la gara di {A} finisce alla cieca."]
      } },
    "Guanti da Corsa": { tag: "s",
      acquazzone: {
        ok: ["Il volante è una saponetta, ma i guanti lo tengono come una morsa: il pilota di {A} non sbaglia.",
          "Il pilota pulisce il vetro col pollice, disegna la faccia di {A} coi baffi, ride e vede bene la curva."],
        ferito: ["I guanti bagnati si allargano come pinne: il pilota sbaglia leva e la macchina di {A} fa un bozzo."],
        perde: ["I guanti diventano due spugne: il pilota li lancia via per sempre. {A} gli augura di asciugarsi."],
        male: ["Il guanto si incastra nel volante con la mano dentro: il pilota non gira e la macchina di {A} resta nel prato."]
      },
      rettilineo: {
        ok: ["Sul palmo il pilota aveva scritto «non mollare»: lo legge, non molla e la macchina di {A} passa.",
          "Il pilota alza il pollice al rivale, lui si confonde per la gentilezza e rallenta: {A} è davanti."],
        ferito: ["I guanti nuovi scivolano sul volante lucido: la macchina di {A} dà una leccata al muro."],
        perde: ["Un guanto vola fuori a salutare il pubblico, l'altro lo segue per nostalgia: {A} li ha persi tutti e due."],
        male: ["Il pilota infila due dita nello stesso buco del guanto, ci litiga in pieno dritto e {A} finisce in ghiaia."]
      } },
    "Sensori di Parcheggio": { tag: "s",
      acquazzone: {
        ok: ["Nel muro d'acqua i sensori fanno «bip» vicino al rivale: il pilota si scansa in tempo e {A} passa.",
          "Bip bip bip: i sensori trovano il muretto che non si vede. Il pilota gira e la macchina di {A} è salva. ¦ Il bip ha occhi."],
        ferito: ["Per i sensori ogni goccia è un muro: il pilota sterza a caso e la macchina di {A} fa un bozzo."],
        perde: ["I sensori si allagano e fanno «biii...p», l'ultimo respiro. Il muretto di {A} li spegne per sempre."],
        male: ["I sensori fanno «biiip» senza fine, il pilota inchioda e non riparte: {A} ha parcheggiato la gara."]
      },
      rettilineo: {
        ok: ["Bip, bip, bip: c'è qualcuno in coda. Il pilota chiude la porta a tempo e {A} resta davanti.",
          "Con i sensori il pilota passa tra due macchine a un dito di distanza. {A} grida di gioia. ¦ Perfetto come al supermercato."],
        ferito: ["A quella velocità i sensori dicono «bip» solo dopo: la macchina di {A} porta un bel bacio sul paraurti."],
        perde: ["Uno a uno i sensori volano via come bottoni. L'ultimo fa «bip» di saluto a {A}."],
        male: ["I sensori trovano un posto libero nella via di fuga, il pilota ci si parcheggia bene e la gara di {A} finisce."]
      } },
    "Nastro Telato": { tag: "",
      acquazzone: {
        ok: ["Il finestrino perde: tre strisce di nastro, e la macchina di {A} è asciutta come un biscotto. ¦ Scotch? No, telato.",
          "Il pilota tappa col nastro il tettuccio, il faro e pure la sua scarpa: la macchina di {A} è come nuova."],
        ferito: ["Il nastro bagnato molla la presa, un pezzo di carrozzeria sbatte e la macchina di {A} fa flap flap."],
        perde: ["Il rotolo cade in una pozza e si incolla a se stesso in una palla. {A} non lo srotolerà più."],
        male: ["Il nastro si appiccica al vetro tutto a X: il pilota non vede nulla e la gara di {A} finisce."]
      },
      rettilineo: {
        ok: ["La macchina di {A} è fasciata come un pacco regalo: nel vento non si stacca niente e va come un razzo.",
          "Il paraurti balla: un giro di nastro al volo e torna al suo posto. {A} manda un bacio al rotolo."],
        ferito: ["Il vento stacca il nastro che reggeva il cofano: la macchina di {A} viaggia con la bocca aperta."],
        perde: ["Il nastro si srotola fuori dal finestrino come una stella filante: {A} resta col tubo di cartone."],
        male: ["Il pilota si incolla il guanto al cambio, il cambio al ginocchio: la gara di {A} finisce imballata."]
      } },
    "Scarpe da Pilota": { tag: "s",
      acquazzone: {
        ok: ["Le suole grippano sui pedali bagnati e il pilota frena dolce come un bacio: la macchina di {A} resta in pista.",
          "Il pilota sente la pozza nella punta delle dita e solleva il piede un attimo prima: {A} non ci crede."],
        ferito: ["Il laccio si impiglia nel pedale: la macchina di {A} fa mezza giravolta e si gratta il fianco."],
        perde: ["Le scarpe si fanno spugne, il pilota le butta fuori e la gara di {A} continua in calzini. ¦ A pois."],
        male: ["La scarpa zuppa scivola dal freno all'acceleratore: la gara di {A} finisce in fondo al prato."]
      },
      rettilineo: {
        ok: ["Con le scarpe leggerissime il pilota preme l'acceleratore fino in fondo senza un crampo: {A} passa.",
          "Scarpe nuove, voglia di ballare: il pilota fa tip tap sui pedali e la macchina di {A} non sbaglia un passo."],
        ferito: ["La scarpa nuova pizzica il dito, il pilota sobbalza e la macchina di {A} tocca il muretto."],
        perde: ["Le scarpe fanno male da morire: il pilota le lancia dal finestrino e {A} le saluta per sempre."],
        male: ["Il pilota si ferma a metà dritto per allacciarsi le scarpe, con calma: la gara di {A} finisce col doppio nodo."]
      } },
    "Barra di Traino": { tag: "p",
      acquazzone: {
        ok: ["La macchina di sicurezza si impantana, la barra la tira fuori e il commissario grato fa passare {A}.",
          "La barra sfiora l'asfalto e fa da timone: la coda della macchina di {A} non scappa mai."],
        ferito: ["La barra si impiglia in un cordolo bagnato e strappa il paraurti: la macchina di {A} lo trascina."],
        perde: ["Un gancio arrugginito dalla pioggia cede e la barra resta nel lago. {A} non aveva un rimorchio."],
        male: ["La barra aggancia coni e rete: impigliata come un tonno, la macchina di {A} chiude lì la sua gara."]
      },
      rettilineo: {
        ok: ["Il rivale sta per tamponare, vede quell'uncino e frena con molto rispetto: {A} se ne va. ¦ Timore.",
          "Lo striscione dei tifosi vola e si aggancia alla barra: la macchina di {A} passa sventolandolo."],
        ferito: ["La barra raschia a ogni buca e fa scintille: la macchina di {A} ha il fondo graffiato."],
        perde: ["La barra salta via rimbalzando sull'asfalto. La macchina di {A} perde peso e ci guadagna."],
        male: ["La barra si aggancia a un guardrail: tiro alla fune, vince il guardrail e la gara di {A} è chiusa."]
      } },
    "Paraurti Rinforzato": { tag: "p",
      acquazzone: {
        ok: ["Il rivale scivola e rimbalza sul paraurti come su un materasso: la macchina di {A} non fa una piega.",
          "Il paraurti ara la pozza e lava da capo a piedi chi sta dietro: la macchina di {A} se ne va pulita."],
        ferito: ["Il paraurti pesante fa da àncora in curva: la macchina di {A} si appoggia alle gomme e ne esce storta."],
        perde: ["Il paraurti raccoglie fango a chili e si arrende: resta nella pozza. La macchina di {A} va via più leggera."],
        male: ["Il paraurti carico d'acqua tira giù il muso: la macchina di {A} si pianta nella ghiaia come una vanga."]
      },
      rettilineo: {
        ok: ["Vola in pista il cartellone «VACANZE DA SOGNO»: il paraurti lo infilza e l'auto di {A} gira con la palma.",
          "Il rivale vuole stringere, vede quel paraurti da carro armato e ci ripensa: la macchina di {A} passa. ¦ Saggio."],
        ferito: ["Il paraurti è così pesante che un bullone cede: ora ciondola e la macchina di {A} zoppica di muso."],
        perde: ["Il paraurti si stacca con un bel clang e resta indietro: la macchina di {A}, più leggera, accelera."],
        male: ["Il paraurti si sgancia davanti alle ruote e la macchina di {A} ci sale sopra come su uno scivolo: fine gara."]
      } },
    "Portatelefono a Ventosa": { tag: "",
      acquazzone: {
        ok: ["La mamma del pilota chiama: «Ho la TV, dopo la curva c'è un lago!». {A} fa frenare. ¦ Grazie, mamma.",
          "Il radar della pioggia sul telefono mostra dove smette: il pilota di {A} va dritto verso il sereno."],
        ferito: ["La ventosa bagnata molla, il telefono salta tra i piedi e la macchina di {A} striscia il muro."],
        perde: ["Il telefono nella pozza fa «bling» e si spegne per sempre. La ventosa di {A} resta lì a fare niente."],
        male: ["Arriva il gruppo di famiglia: duecento messaggi, il pilota li legge e la gara di {A} finisce."]
      },
      rettilineo: {
        ok: ["Il telefono mostra il distacco in diretta: il pilota vede che il rivale cede, spinge e {A} passa.",
          "In video il cane di casa abbaia alla porta: il pilota di {A} vuole tornare per cena e schiaccia il gas."],
        ferito: ["La ventosa si stacca e il telefono incrina il cruscotto: la macchina di {A} ha una ragnatela."],
        perde: ["La ventosa fa «plop», il telefono esce dal finestrino e {A} saluta tre anni di foto."],
        male: ["Il navigatore del telefono dice «inversione»: il pilota obbedisce, sul dritto, e {A} è fuori."]
      } },
    "Alberello Profumato": { tag: "",
      acquazzone: {
        ok: ["L'alberello copre l'odore del panino scordato da martedì: il pilota riapre gli occhi e {A} ringrazia il pino.",
          "L'alberello si mette a ondeggiare prima di ogni pozza: il pilota lo legge come un barometro e salva {A}. ¦ Meteo al pino."],
        ferito: ["Il profumo di pino fa starnutire il pilota a tutta forza: la macchina di {A} striscia il guardrail."],
        perde: ["L'alberello, zuppo, si scioglie in una pappetta verde. Sa ancora di pino, ma il pilota di {A} lo butta."],
        male: ["L'alberello si spiaccica sul parabrezza come una foglia: il pilota vede solo bosco e la gara di {A} finisce."]
      },
      rettilineo: {
        ok: ["Il pilota segue l'alberello che dondola, si rilassa come in amaca e infila un sorpasso per {A}.",
          "Il pino gli ricorda il Natale dalla nonna, dove chi arriva tardi mangia freddo: il pilota vola. {A} passa."],
        ferito: ["L'elastico dell'alberello si rompe, lui vola sul volante e la macchina di {A} dà un colpetto al muro."],
        perde: ["Il vento strappa l'alberello: nella macchina di {A} torna il profumo di calzini."],
        male: ["Il pilota annusa l'alberello troppo da vicino, chiude gli occhi beato e la gara di {A} finisce tra le gomme."]
      } },
    "Dadi di Peluche": { tag: "",
      acquazzone: {
        ok: ["Il vetro si appanna: il pilota lo strofina con un dado, apre un oblò, vede la curva e {A} esulta. ¦ Sei!",
          "I dadi dondolano in curva e gli dicono quanto sta scivolando: il pilota corregge e salva la gara di {A}."],
        ferito: ["Un dado zuppo schiaffeggia il pilota sull'occhio: la macchina di {A} si ammacca un parafango."],
        perde: ["I dadi si inzuppano, pesano un chilo e si staccano dallo specchietto. {A} li vede rotolare: due."],
        male: ["I dadi gonfi d'acqua coprono la vista: il pilota tira a indovinare e la macchina di {A} si pianta in ghiaia."]
      },
      rettilineo: {
        ok: ["Il pilota scuote i dadi, esce undici, ci crede tantissimo e infila il rivale. {A} chiede di rilanciare.",
          "Un sobbalzo fortissimo: la testa del pilota finisce sul dado morbido, resta lucido e {A} passa."],
        ferito: ["Il cordino si arrotola sul volante, il pilota lo sgroviglia e la macchina di {A} graffia il muro."],
        perde: ["Un dado vola via, il pilota gli lancia dietro l'altro per non separarli: sul cruscotto di {A} resta lo spago."],
        male: ["Il pilota conta i punti sui dadi invece di guardare avanti: la gara di {A} finisce con un tre."]
      } },
    "Cagnolino che Muove la Testa": { tag: "",
      acquazzone: {
        ok: ["Il cagnolino scuote la testa di colpo: il pilota capisce «no, di qua è allagato» e salva la macchina di {A}.",
          "Ai tuoni il pilota trema, il cagnolino fa sì sì, lui si calma e tiene in pista la macchina di {A}. ¦ Bravo cane."],
        ferito: ["Il cagnolino annuisce, il pilota crede sia un sì e sbaglia curva: la macchina di {A} è ammaccata."],
        perde: ["Al tuono il cagnolino si tuffa sotto i sedili e non esce più. Il muretto di {A} lo chiama invano."],
        male: ["La testa del cagnolino si stacca e vola in faccia al pilota: la gara di {A} finisce tra le balle di paglia."]
      },
      rettilineo: {
        ok: ["La testa del cagnolino smette di muoversi: segno che la macchina va liscia. Il pilota spinge e {A} passa.",
          "Il cagnolino guarda a destra con insistenza, il pilota si gira e vede il rivale: chiude la porta per {A}."],
        ferito: ["La testa del cagnolino va così forte che ipnotizza il pilota: la macchina di {A} sfiora il muro e si graffia."],
        perde: ["Il cagnolino fa un sì troppo forte, vola dal finestrino e resta sul prato. {A} lo perde per sempre."],
        male: ["Il pilota conta i sì del cagnolino, arriva a trecento, sbaglia e la gara di {A} finisce nella sabbia."]
      } },
    "Coprisedile a Palline": { tag: "",
      acquazzone: {
        ok: ["L'acqua entra e scorre sotto le palline: il pilota ha il sedere asciutto e la macchina di {A} fila liscia.",
          "Ogni pallina gli massaggia un nodo: il pilota di {A} si scioglie e fa le curve dicendo «sì, lì, lì»."],
        ferito: ["Le palline fradice fanno pattinare il pilota sul sedile: la macchina di {A} striscia la fiancata."],
        perde: ["Il filo marcisce e le palline rotolano per tutto l'abitacolo, poi fuori. {A} ne ha perse mille."],
        male: ["Le palline si sfilano sotto i pedali: il pilota frena su un mare di biglie. La gara di {A} finisce in ghiaia."]
      },
      rettilineo: {
        ok: ["Il pilota conta le palline del sedile per calmarsi: alla numero cento ha già superato tre rivali per {A}.",
          "A tutta velocità il sedile vibra e le palline fanno massaggio: il pilota fa le fusa e {A} è davanti."],
        ferito: ["Un filo del coprisedile si aggancia al freno a mano: testacoda, e la macchina di {A} ha un fanale rotto."],
        perde: ["Il filo si spezza e le palline saltano come popcorn dal finestrino. Il sedile di {A} resta nudo."],
        male: ["Le palline scottanti di sole fanno saltare il pilota a metà dritto: la gara di {A} finisce nel fieno."]
      } },
    "Ballerina da Cruscotto": { tag: "",
      acquazzone: {
        ok: ["La ballerina smette di ancheggiare un attimo prima della pozza: il pilota rallenta e {A} evita la doccia.",
          "Nel grigio del diluvio la ballerina non smette un attimo: il pilota si tira su e la macchina di {A} vola."],
        ferito: ["Il pilota guarda il balletto invece della strada: la macchina di {A} rifila un colpetto al muretto."],
        perde: ["La ventosa bagnata cede e la ballerina fa un tuffo fuori dal finestrino. {A} non rivedrà la sua étoile."],
        male: ["La ballerina salta sul vetro per l'inchino: il pilota non vede più e la gara di {A} è finita."]
      },
      rettilineo: {
        ok: ["La ballerina trema e il suo tremolio dice che le gomme vibrano troppo: il pilota corregge e {A} passa.",
          "Il pilota confida alla ballerina che ha paura. Lei fa sì col bacino: si sente capito, e {A} passa."],
        ferito: ["La ballerina scalcia a tutto gas e rompe lo specchietto della macchina di {A}. ¦ Che gambe."],
        perde: ["La ballerina si tuffa in una bocchetta e non torna più su: {A} sente ancora le scarpette là dentro."],
        male: ["La ballerina balla così bene che il pilota si ferma ad applaudire: la gara di {A} finisce con un bis."]
      } },
    "Adesivo «Bimbo a Bordo»": { tag: "s",
      acquazzone: {
        ok: ["Il rivale vede l'adesivo tra gli spruzzi, rallenta di riflesso e saluta il piccolo. {A} passa.",
          "Il commissario papà vede «Bimbo a Bordo» sotto il diluvio e gli fa strada con l'ombrello. Evviva {A}."],
        ferito: ["L'adesivo si scolla, si incolla sul vetro davanti e la macchina di {A} urta un palo col muso."],
        perde: ["Il temporale gratta via l'adesivo: ora i rivali sanno che non c'è nessun bimbo. Addio trucco di {A}."],
        male: ["I commissari vogliono vedere il seggiolino: il pilota fa vedere un panino e la gara di {A} finisce."]
      },
      rettilineo: {
        ok: ["Il rivale sta per affiancarsi, legge «Bimbo», pensa ai suoi figli e frena con un nodo in gola. {A} va.",
          "Il vento arriccia l'adesivo: ora il bimbo sembra fare ciao e tutta la tribuna tifa per {A}."],
        ferito: ["Il rivale si intenerisce, si distrae a fare ciao e sfiora la macchina di {A}: uno specchietto penzola."],
        perde: ["Il vento stacca l'adesivo, che finisce sulla safety car. La macchina di {A} non ha più tenerezza."],
        male: ["Il pilota ci crede davvero, va piano per non svegliare il bimbo e i commissari mandano a casa {A}."]
      } },
    "Ombrellone da Spiaggia": { tag: "r",
      acquazzone: {
        ok: ["Il pilota apre l'ombrellone a righe e guida all'asciutto mentre gli altri nuotano: {A} esulta. ¦ Manca solo il lettino.",
          "L'ombrellone devia la secchiata di un rivale e la rimanda al mittente. La macchina di {A} passa all'asciutto."],
        ferito: ["Il vento gonfia l'ombrellone e la macchina di {A} fa la barca a vela fino a graffiarsi sul muro."],
        perde: ["Il vento rovescia l'ombrellone come un calzino e se lo porta al mare. La macchina di {A} va avanti."],
        male: ["L'ombrellone si apre davanti al parabrezza: il pilota vede solo strisce e la gara di {A} finisce in un prato."]
      },
      rettilineo: {
        ok: ["Chiuso e puntato come una lancia, l'ombrellone sembra così minaccioso che il rivale si sposta: {A} passa.",
          "Prima della curva il pilota apre l'ombrellone: frena come un paracadute e {A} passa all'interno."],
        ferito: ["L'ombrellone sbatacchia sul cofano: la macchina di {A} continua con un buco a forma di paletto."],
        perde: ["L'ombrellone prende il volo sul dritto e atterra in tribuna, aperto. Lo spettatore ringrazia {A}."],
        male: ["L'ombrellone si spalanca a tutta velocità: la macchina di {A} si blocca come davanti a un muro e non riparte."]
      } },
    "Coprivolante di Pelliccia": { tag: "",
      acquazzone: {
        ok: ["Mani nel pelo calduccio, il pilota crede di accarezzare il suo cane: guida dolcissimo e {A} non ha pensieri.",
          "Il vetro si appanna: il pilota strappa un ciuffo, lo passa sul vetro e {A} vede la curva. ¦ Peluria."],
        ferito: ["La pelliccia fradicia scivola: il pilota gira il pelo e non il volante, e la macchina di {A} si graffia."],
        perde: ["La pelliccia zuppa puzza di cane bagnato: il pilota la sfila e la lancia via. {A} non la reclama."],
        male: ["Il coprivolante gira a vuoto come un mestolo: la macchina di {A} va dritta nella ghiaia e ci resta."]
      },
      rettilineo: {
        ok: ["Le vibrazioni muoiono nel pelo: il pilota tiene il volante come un gattino e la macchina di {A} vola.",
          "Il pilota accarezza il volante e gli parla: «Bravo bello». La macchina di {A} fa le fusa e accelera."],
        ferito: ["Il pelo si impiglia nell'anello del pilota, lo strattone è forte e la macchina di {A} tocca il muro."],
        perde: ["Il vento pettina la pelliccia e poi se la porta via intera. Il volante di {A} resta nudo."],
        male: ["Il pelo al vento fa il solletico al naso: tre starnuti di fila e la gara di {A} è nel prato."]
      } },
    "Tendine Parasole": { tag: "",
      acquazzone: {
        ok: ["Il pilota chiude le tendine, si fa coraggio da solo e le riapre al terzo tuono: la macchina di {A} è prima.",
          "Un rivale accanto fa gestacci, le tendine lo coprono e il pilota guida sereno: la macchina di {A} va avanti."],
        ferito: ["La tendina scatta su come una tapparella in faccia al pilota: la macchina di {A} sfiora un palo e si ammacca."],
        perde: ["Le tendine si inzuppano, pendono come lenzuola e il box di {A} le strappa via per sempre."],
        male: ["La tendina anteriore si srotola tutta sul parabrezza: buio in sala, e la gara di {A} finisce contro le gomme."]
      },
      rettilineo: {
        ok: ["Sole in faccia sul dritto: tutti guidano alla cieca, il pilota di {A} ha la tendina coi paperotti e passa.",
          "Il rivale tenta di leggere le mosse del pilota, ma la tendina è chiusa: resta di stucco e {A} passa. ¦ Privacy."],
        ferito: ["La ventosa cede e la bacchetta della tendina graffia il cruscotto: la macchina di {A} ha una brutta riga."],
        perde: ["La tendina si arrotola con uno schiocco, salta dal finestrino e se ne va. La macchina di {A} prende sole."],
        male: ["Con le tendine tirate il pilota si crede in salotto e si appisola: la gara di {A} finisce in ghiaia."]
      } },
    "Cassetta di Canzoni Estive": { tag: "",
      acquazzone: {
        ok: ["Fuori diluvia, dentro è Ferragosto: il pilota guida rilassato come al mare e {A} balla al muretto.",
          "Il nastro si allunga e canta lento lento: il pilota di {A} rallenta a ritmo, un metro prima del lago."],
        ferito: ["Sul ritornello il pilota alza le mani per il trenino: la macchina di {A} si ammacca il muso."],
        perde: ["L'umido ingarbuglia il nastro in una matassa. La cassetta di {A} finisce nel cestino."],
        male: ["Il nastro esce a chilometri, avvolge i pedali e il pilota: la gara di {A} finisce come un pacco."]
      },
      rettilineo: {
        ok: ["Parte il tormentone: il pilota canta a squarciagola, il piede va da solo e {A} sorpassa. ¦ Olé!",
          "Il rivale sente quel ritornello, non se lo toglie dalla testa, canta e si distrae: {A} passa."],
        ferito: ["Il mangianastri sputa la cassetta come un nocciolo: il contagiri della macchina di {A} ora è incrinato."],
        perde: ["Finito il lato A, il pilota lancia la cassetta dal finestrino. La gara di {A} continua in silenzio."],
        male: ["Il pilota si ferma a riavvolgere il nastro con la matita, con calma: la gara di {A} finisce."]
      } },
    "Plaid della Nonna": { tag: "",
      acquazzone: {
        ok: ["Il pilota trema di freddo, si avvolge nel plaid della nonna e torna caldo e preciso: {A} passa. ¦ La nonna sapeva.",
          "Il tettuccio gocciola: il plaid fa da diga, l'elettronica resta asciutta e la macchina di {A} tiene duro."],
        ferito: ["Il plaid bagnato pesa come una pecora, il pilota non muove il braccio e la macchina di {A} tocca il muretto."],
        perde: ["Il pilota, zuppo, lancia il plaid fuori come uno straccio. La nonna non lo perdonerà a {A}."],
        male: ["Il plaid si arrotola sui pedali come un gatto e la macchina di {A} finisce la gara in un campo di margherite."]
      },
      rettilineo: {
        ok: ["Col plaid piegato dietro la schiena il pilota sta da re e affonda il piede: {A} passa.",
          "Un finestrino si rompe e il vento fischia: il plaid lo tappa a scacchi e la macchina di {A} tira dritto."],
        ferito: ["Il plaid vola sul volante, il pilota lo scosta di colpo e la macchina di {A} si struscia sul guardrail."],
        perde: ["Il plaid esce dal finestrino e sventola come una bandiera, poi se ne va. {A} dovrà spiegarlo alla nonna."],
        male: ["Il plaid si avvolge attorno alla ruota: la macchina di {A} resta a bordo pista come un involtino."]
      } },
    "Ventilatore a Pile": { tag: "",
      acquazzone: {
        ok: ["Il pilota lo punta sulla visiera appannata, con la faccia da spot dello shampoo: ora vede. {A} approva.",
          "Piove dentro: il ventilatore rimanda le gocce fuori, una per una, in faccia al rivale di {A}."],
        ferito: ["Il ventilatore bagnato fa «bzz», il pilota lo scuote con due mani e l'auto di {A} si gratta il fianco."],
        perde: ["Due gocce nelle pile: il ventilatore fa un ultimo giro, lentissimo. {A} si toglie le cuffie."],
        male: ["Il pilota soffia sul ventilatore per asciugarlo, lo guarda troppo e la macchina di {A} finisce nel fosso."]
      },
      rettilineo: {
        ok: ["Un calabrone entra in macchina: il ventilatore lo accompagna fuori con garbo e il pilota di {A} non trema.",
          "Caldo da forno: il ventilatorino rinfresca la fronte del pilota, che torna sveglio e {A} passa."],
        ferito: ["Le pale acchiappano un capello del pilota: ahi, sterzata, e la macchina di {A} graffia il muretto."],
        perde: ["Il vento del dritto lo prende per le pale e lo porta a fare l'elicottero. {A} gli dice ciao."],
        male: ["Il pilota si ferma per cambiare le pile in pieno rettilineo: la gara di {A} finisce con le pile in mano."]
      } },
    "Lattine Legate al Paraurti": { tag: "r",
      acquazzone: {
        ok: ["Le lattine tintinnano nella pioggia, il rivale pensa a un corteo di sposi e si fa da parte: {A} passa. ¦ Viva gli sposi!",
          "Le lattine sollevano spruzzi da motoscafo: il rivale in scia si lava la faccia e {A} vola via."],
        ferito: ["Una lattina si incastra nella ruota e la storce: la macchina di {A} zoppica tintinnando come un salvadanaio."],
        perde: ["Lo spago bagnato si rompe e le lattine vanno a spasso per la pista. La macchina di {A} prosegue muta."],
        male: ["Le lattine piene d'acqua pesano come secchi: la gara di {A} finisce dietro al carro attrezzi."]
      },
      rettilineo: {
        ok: ["Il rivale non sente più il suo motore con tutto quel baccano, sbaglia marcia e {A} lo supera scampanellando.",
          "Lo spago tira le lattine in alto: fanno da scia rumorosa e il pubblico si alza a tifare la macchina di {A}."],
        ferito: ["Le lattine a tutta velocità martellano il fondo: la macchina di {A} è diventata un tamburo ammaccato."],
        perde: ["Una dopo l'altra le lattine saltano come popcorn. Sull'ultima il muretto di {A} si commuove un po'."],
        male: ["Lo spago si attorciglia alla ruota e la macchina di {A} si ferma tirando il guinzaglio. ¦ Dlen."]
      } },
    "Bandierina sull'Antenna": { tag: "r",
      acquazzone: {
        ok: ["Nel muro d'acqua si vede solo la bandierina: i rivali la schivano e la macchina di {A} passa.",
          "Il box perde di vista tutti, ma la bandierina spunta dalla nebbia: «Vai, sei in testa!», grida {A}."],
        ferito: ["La bandiera zuppa pesa, piega l'antenna fino al tetto e la macchina di {A} si riga la capote."],
        perde: ["La pioggia scolora la bandierina e il vento la strappa. L'antenna di {A} resta vedova."],
        male: ["La bandiera zuppa si incolla al parabrezza: il pilota vede solo colori e la macchina di {A} finisce nel prato."]
      },
      rettilineo: {
        ok: ["La bandierina sventola di lato: il pilota capisce da dove viene il vento, si sposta e {A} passa.",
          "La curva vede la bandierina di {A} e parte la ola: il pilota si gasa e sorpassa chiunque."],
        ferito: ["La bandierina frusta il finestrino fino a incrinarlo: la macchina di {A} sventola e scricchiola."],
        perde: ["Il vento sfila la bandierina e la porta in tribuna: un bambino la prende. La gara di {A} continua."],
        male: ["Il commissario la prende per una bandiera rossa e alza la sua: la gara di {A} è finita."]
      } },
    "Ruotino di Scorta": { tag: "s",
      acquazzone: {
        ok: ["Una gomma si buca: il ruotino entra in scena, piccolo e coraggioso, e {A} resta in gara. ¦ Il nano eroe.",
          "Il ruotino, sottile come una fetta di salame, taglia le pozze: la macchina di {A} non galleggia."],
        ferito: ["Il ruotino rotola nel bagagliaio a ogni curva e sfonda la carrozzeria: la macchina di {A} ha una gobba nuova."],
        perde: ["Il ruotino scivola fuori dal baule e se ne va a fare il giro da solo, sotto la pioggia. {A} non lo rivedrà."],
        male: ["Si monta il ruotino e il cartellino dice «massimo ottanta»: i commissari mandano la macchina di {A} a casa."]
      },
      rettilineo: {
        ok: ["Sul dritto si buca una gomma: il box monta il ruotino in un lampo e la macchina di {A} non si arrende.",
          "Il ruotino nel bagagliaio fa da zavorra: la macchina di {A} non saltella più e sfreccia. ¦ Piccolo ma pesa."],
        ferito: ["Il ruotino salta nel baule come un tappo e piega il portellone: la macchina di {A} porta la bocca aperta."],
        perde: ["Il ruotino scappa dal baule, rimbalza via e fa la sua gara. La macchina di {A} resta senza scorta."],
        male: ["Montato il ruotino, la macchina di {A} va piano piano sul dritto finché i commissari non la tolgono di mezzo."]
      } },
    "Targa Personalizzata": { tag: "",
      acquazzone: {
        ok: ["La targa dice «PREGO» in lettere lucide: nella pioggia il rivale fa strada per educazione. {A} passa.",
          "La targa riflette i fari come una lampada: il box vede subito la macchina di {A} tra la nebbia."],
        ferito: ["La targa si piega nella pozza e fa da aratro: la macchina di {A} si ritrova col paraurti storto."],
        perde: ["La pioggia scolla le lettere una per una: resta scritto «PA» e il box di {A} la butta."],
        male: ["Il commissario legge «ARRIVEDERCI», ricambia il saluto e chiude la pista: la gara di {A} finisce."]
      },
      rettilineo: {
        ok: ["Sulla targa c'è scritto «TI VOGLIO BENE»: il rivale si commuove, frena e {A} passa. ¦ Snif.",
          "Il rivale cerca di leggere la targa minuscola, si avvicina, poi si arrende con mal di testa: {A} scappa."],
        ferito: ["La targa vibra e sbatte come un tamburello: la macchina di {A} si ritrova il baule ammaccato."],
        perde: ["La targa vola via e un collezionista se la porta a casa sottobraccio. {A} non la rivedrà."],
        male: ["I commissari leggono «SENZA FRENI», vogliono controllare tutto: la gara di {A} finisce ai controlli."]
      } },
    "Cuscino a Forma di Gatto": { tag: "",
      acquazzone: {
        ok: ["Il vetro si appanna: il pilota lo asciuga col gatto di pezza, vede la curva e la macchina di {A} passa. ¦ Miao.",
          "Ai tuoni il pilota si stringe il gatto di stoffa al mento, si calma e porta al sereno la macchina di {A}."],
        ferito: ["Il pilota parla col cuscino per coccolarlo dai tuoni e la macchina di {A} tocca il muro col muso."],
        perde: ["Il gatto di stoffa è così zuppo che il pilota lo strizza e lo lancia fuori: {A} resta senza micio."],
        male: ["Il gatto di pezza si incastra nel volante e non gira più niente: la gara di {A} è finita."]
      },
      rettilineo: {
        ok: ["Col gatto di pezza dietro la schiena il pilota giura di sentire le fusa, si rilassa e sorpassa per {A}.",
          "Su un sobbalzo il gatto di pezza para la testa del pilota contro il montante: lui resta lucido e {A} passa. ¦ Santo micio."],
        ferito: ["Il gatto salta sul cambio e infila la marcia sbagliata: clonk, e il cambio della macchina di {A} ora gratta."],
        perde: ["Il gatto di pezza vola dal finestrino con la sua faccia tonta: {A} lo guarda diventare un puntino."],
        male: ["Il gatto finisce sui pedali, il pilota non vuole schiacciargli la coda, frena e la gara di {A} finisce lì."]
      } },
    "Cestino da Picnic": { tag: "",
      acquazzone: {
        ok: ["Piove dentro: il pilota stende la tovaglia a quadretti sui fili. Il picnic di {A} è rimandato, la gara no.",
          "Il commissario sotto il diluvio ha fame: riceve un panino al volo e fa strada alla macchina di {A}."],
        ferito: ["Il cestino si ribalta in curva: un barattolo di sugo sfonda il cruscotto della macchina di {A}."],
        perde: ["La tovaglia si fa fradicia, il panino molle: il pilota butta tutto il cestino. {A} avrà fame."],
        male: ["Il pilota scende a fare il picnic sotto un albero in attesa che smetta: la gara di {A} è finita."]
      },
      rettilineo: {
        ok: ["Il pilota addenta un panino al salame, riprende forza come un toro e la macchina di {A} passa.",
          "Il profumo della frittata arriva al rivale, che frena sognando il pranzo: {A} è davanti. ¦ Buona."],
        ferito: ["La forchetta salta dal cestino e graffia la portiera: la macchina di {A} porta quattro righe."],
        perde: ["Il cestino decolla e semina olive in pista. La gara di {A} continua a stomaco vuoto."],
        male: ["La frittata vola sul parabrezza e ci resta: il pilota vede solo uova e la gara di {A} finisce."]
      } },
    "Mappa di Carta Stropicciata": { tag: "",
      acquazzone: {
        ok: ["La mappa segna un sentierino che evita l'allagamento, scritto a matita da uno zio: la macchina di {A} passa.",
          "Il tettuccio perde: il pilota si fa un cappello con la mappa e tiene la macchina di {A} in pista. ¦ Origami."],
        ferito: ["Il pilota legge la mappa al contrario: la macchina di {A} si ritrova un cartello stampato sul muso."],
        perde: ["La mappa si sfalda in coriandoli molli tra le mani del pilota. Al muretto di {A} non ne hanno un'altra."],
        male: ["La mappa bagnata si spalma sul parabrezza: il pilota guida guardando la Sardegna e la gara di {A} finisce."]
      },
      rettilineo: {
        ok: ["La mappa dice che in fondo c'è una curva a gomito che nessuno ricorda: il pilota frena in tempo e {A} passa.",
          "La mappa ha un disegnino: «qui si va forte». Il pilota ci crede, affonda il piede e {A} esulta. ¦ Parola della mappa."],
        ferito: ["La mappa si apre al vento e copre tutto: la macchina di {A} striscia il muretto."],
        perde: ["Il vento si porta via la mappa e la spiega in aria come un aquilone. La macchina di {A} va a naso."],
        male: ["Il pilota prova a ripiegare la mappa in corsa, impresa mai riuscita: la macchina di {A} finisce in ghiaia."]
      } },
    "Campanello da Bicicletta": { tag: "r",
      acquazzone: {
        ok: ["«Drin drin» tra la nebbia: il rivale crede a un ciclista, si butta tutto a lato e {A} passa. ¦ Premura.",
          "Il pilota di {A} suona a una mamma anatra e ai suoi piccoli: si spostano in fila e la curva è libera."],
        ferito: ["Il pilota cerca il campanello nel diluvio, molla il volante e la macchina di {A} urta un cono."],
        perde: ["La ruggine arriva in un attimo e il campanello fa «dr...» per l'ultima volta. {A} lo stacca."],
        male: ["Il pilota si ferma a ogni pozza a suonare, per prudenza: la gara di {A} finisce a notte fonda."]
      },
      rettilineo: {
        ok: ["Il rivale sente «drin drin», si ricorda la bici di quando era piccolo, sorride e rallenta. {A} passa.",
          "Ogni «drin» è un tifo: la tribuna risponde battendo le mani e il pilota di {A} sorpassa a ritmo."],
        ferito: ["Il campanello si svita, rimbalza sul volante e la macchina di {A} graffia il muro col muso."],
        perde: ["Il campanello vola via suonando fino all'ultimo. La gara di {A} continua senza avvisare nessuno."],
        male: ["Il pilota suona tanto che il commissario lo ferma per disturbo: la gara di {A} finisce in silenzio."]
      } },

    // ---------------- 🧰 AI BOX ----------------
    "Capo Meccanica della Nazionale": { tag: "",
      pitstop: {
        ok: ["La capo meccanica canta l'inno: la squadra di {A} corre per finire prima della seconda strofa. ¦ Stonava.",
          "«Qui si suda per la maglia!» La capo meccanica si commuove, gli altri pure: la macchina di {A} esce lucida."],
        scappa: ["Arriva la convocazione: la capo meccanica bacia la tuta azzurra, saluta {A} e va a servire il Paese."],
        ferito: ["Foto ufficiale a metà sosta: tutti in posa, e l'auto di {A} riparte con lo specchietto a penzoloni."],
        male: ["La capo meccanica squalifica per scarso impegno il motore di {A}: tre giornate fuori. La gara finisce qui."]
      },
      guasto: {
        ok: ["«Spia rossa?» La capo meccanica la fissa come un terzino in ritardo: la spia di {A} si spegne dalla vergogna.",
          "Un fischio: la capo meccanica lo riconosce, «Rimettete in riga il tubo!», e il motore di {A} ubbidisce. ¦ Convocato."],
        scappa: ["«Fumo? In Nazionale mai visto!» La capo meccanica lascia le cuffie a {A} e se ne va per sempre."],
        ferito: ["«Stringete i denti!», urla la capo meccanica: l'auto di {A} va avanti, col parafango che sbatte per la patria."],
        male: ["La capo meccanica chiama il fumo «fuorigioco» e pretende il replay: il motore di {A} non aspetta e si spegne."]
      } },
    "Ingegnere di Pista": { tag: "s",
      pitstop: {
        ok: ["L'ingegnere conta alla radio «tre, due, uno» così calmo che nessuno sbaglia: l'auto di {A} riparte liscia.",
          "L'ingegnere dà a ogni meccanico un bullone e un decimo di secondo: l'auto di {A} esce perfetta. ¦ Ne avanza."],
        scappa: ["L'ingegnere dice «copia», posa le cuffie di {A} e va a progettare un tostapane molto veloce."],
        ferito: ["L'ingegnere calcola la sosta ideale senza calcolare il cric: l'auto di {A} riparte col muso graffiato."],
        male: ["L'ingegnere calcola la benzina al millilitro e sbaglia la virgola: l'auto di {A} resta a secco, gara finita."]
      },
      guasto: {
        ok: ["Con voce da aeroporto: «Manopola B, scatto tre. Allacciate le cinture». Spia spenta, l'auto di {A} decolla.",
          "L'ingegnere sente «fa toc toc» e traduce: «Cinghia lenta, vai piano in curva». La macchina di {A} tiene. ¦ Copia."],
        scappa: ["Alla radio qualcuno dice «secondo me»: senza dati l'ingegnere lascia il muretto di {A} per sempre."],
        ferito: ["«Ignora la spia», dice serafico l'ingegnere. La spia aveva ragione: l'auto di {A} ora perde un pannello."],
        male: ["«Entra!», «No, resta!», «Entra!»: l'auto di {A} obbedisce a tutti e si pianta nella ghiaia. ¦ Copia."]
      } },
    "Squadra Cambio Gomme": { tag: "",
      pitstop: {
        ok: ["La squadra balla sincronizzata e cambia quattro ruote: {A} non fa in tempo a sbattere le ciglia.",
          "Uno tiene la ruota, uno il bullone, uno il naso a chi starnutisce: l'auto di {A} è già fuori."],
        scappa: ["La squadra cambia gomme, tute e pure scuderia in tre secondi. Il box di {A} resta vuoto."],
        ferito: ["La squadra litiga su chi alza il cric: l'auto di {A} casca di muso e riparte col musetto ammaccato."],
        male: ["Quattro ruote, zero bulloni stretti: l'auto di {A} esce dai box e si siede per terra. Gara finita. ¦ Ciao ruote."]
      },
      guasto: {
        ok: ["La squadra ascolta il rumore e dice in coro: «Sasso nel cerchio». Lo estraggono e lo regalano a {A}.",
          "Fumo dall'auto di {A}: la squadra si mette in fila e soffia tutta insieme. Passa subito. ¦ Era polvere."],
        scappa: ["Senza gomme da cambiare la squadra si annoia, si inchina in coro a {A} e va a fare un musical."],
        ferito: ["La squadra risolve il rumore alzando il volume della radio di {A}. La marmitta, intanto, striscia per terra."],
        male: ["La squadra diagnostica «gomme» per ogni guasto: cambia le ruote a un motore rotto e la gara di {A} finisce lì."]
      } },
    "Stratega di Gara": { tag: "",
      pitstop: {
        ok: ["Lo stratega richiama l'auto mentre i rivali guardano altrove: box libero, e {A} si ritrova davanti. ¦ Scacco.",
          "Lo stratega schiera i meccanici come pezzi sulla scacchiera: in tre mosse l'auto di {A} è a posto."],
        scappa: ["Lo stratega guarda la classifica, calcola quattordici mosse, abbandona e stringe la mano a {A}. Per sempre."],
        ferito: ["Lo stratega fa la finta sosta per ingannare i rivali, ci casca il box: l'auto di {A} striscia il muretto."],
        male: ["Piano geniale: saltare la sosta. La macchina di {A} resta senza gomme e affonda nella ghiaia."]
      },
      guasto: {
        ok: ["Lo stratega muove il cric «come un pedone», due caselle avanti: i rivali studiano, {A} passa e va.",
          "«Se fuma a sinistra, tu gira a destra». Lo stratega legge il guasto tre curve prima e {A} non ci crede."],
        scappa: ["Il guasto non era previsto in nessuna mossa: lo stratega rovescia il taccuino e lascia {A} per il torneo."],
        ferito: ["Lo stratega pensa la contromossa per sette giri: intanto l'auto di {A} si gioca il parafango."],
        male: ["Lo stratega ordina l'arrocco: nessuno sa cos'è, chi guida prova lo stesso. Fine gara per {A}."]
      } },
    "Orologiaio di Precisione": { tag: "s",
      pitstop: {
        ok: ["L'orologiaio, lente all'occhio, stringe ogni vite: la macchina di {A} riparte precisa come un cronometro.",
          "L'orologiaio stende il panno di velluto, posa ogni pezzo in ordine e rimonta l'auto di {A} meglio di prima. ¦ Ticchetta."],
        scappa: ["Alla terza martellata l'orologiaio si tappa le orecchie, lascia il box di {A} e torna ai suoi cucù."],
        ferito: ["L'orologiaio lucida un bulloncino per un quarto d'ora: l'auto di {A} parte di corsa, con un paraurti storto."],
        male: ["L'orologiaio ha smontato il motore di {A} in millecento pezzettini. Bellissimi, numerati. La gara finisce qui."]
      },
      guasto: {
        ok: ["L'orologiaio incolla l'orecchio alla radio: «Salta il terzo dente». Si sistema e {A} gli dà l'ora giusta.",
          "Con le pinzette e la mano fermissima, l'orologiaio pesca una pagliuzza dal motore di {A}: spia spenta."],
        scappa: ["Il motore di {A} ticchetta fuori tempo: l'orologiaio lo considera un affronto personale e se ne va."],
        ferito: ["L'orologiaio ripara la spia con un ingranaggio di cucù: la macchina di {A} va, ma fa cù cù in curva."],
        male: ["«Riaprire domani, serve un pezzo svizzero», dice l'orologiaio. Il motore di {A} non arriva a stasera."]
      } },
    "Motorista di Astronavi": { tag: "",
      pitstop: {
        ok: ["Il motorista rifà il pieno contando alla rovescia: a «zero» l'auto di {A} schizza via e il box fa il saluto.",
          "Il motorista fa volteggiare i bulloni come in orbita e li riprende al volo: l'auto di {A} non ne perde uno."],
        scappa: ["Chiamano dal centro spaziale: c'è un satellite che tossisce. Il motorista decolla e pianta {A} a terra."],
        ferito: ["Per abitudine il motorista sgancia il «primo stadio»: l'auto di {A} riparte senza paraurti dietro."],
        male: ["Collaudo in assenza di gravità: il motorista appende l'auto di {A} a una gru e va a casa. Gara finita."]
      },
      guasto: {
        ok: ["«Su un razzo sarebbe grave, qui è un tubetto». Il motorista ride, lo fa stringere e {A} torna sulla Terra.",
          "Il motorista fa la procedura da emergenza lunare: calze, nastro, un tappo. Il motore di {A} atterra sano."],
        scappa: ["«Motore a benzina? Che cosa antica». Il motorista, commosso, lo fotografa e lascia {A} per un museo."],
        ferito: ["Il motorista apre il portellone d'emergenza: l'auto di {A} continua, con lo sportello che non chiude più."],
        male: ["«Abbiamo un problema», dice il motorista, e annulla la missione. L'auto di {A} rientra col carro attrezzi."]
      } },
    "Esperta di Telemetria": { tag: "s",
      pitstop: {
        ok: ["L'esperta urla «dietro a sinistra!» senza alzare gli occhi dal portatile. Era vero: l'auto di {A} è a posto.",
          "La sosta esce tutta verde sul computer: l'esperta stampa il grafico, {A} lo incornicia. Auto perfetta."],
        scappa: ["I dati dicono che altrove l'esperta guadagna il 40% in più: saluta {A}, chiude il portatile e va."],
        ferito: ["L'esperta lancia un aggiornamento in piena sosta: l'auto di {A} riparte al 40% e con l'ala penzolante."],
        male: ["Il computer dell'esperta consiglia «non ripartire» e lei si fida: la macchina di {A} rimane ai box per sempre."]
      },
      guasto: {
        ok: ["Prima della spia l'esperta ha già tre grafici e la soluzione: la via radio salva il motore di {A}. ¦ Anche a colori.",
          "«La linea viola sale: è il freno di destra». L'esperta aveva ragione: {A} bacia il grafico."],
        scappa: ["Il fumo non compare nel foglio di calcolo: l'esperta si offende, saluta {A} e va a studiare il meteo."],
        ferito: ["L'esperta chiede di spegnere e riaccendere: la macchina di {A} riparte, ma il cofano sbatte a ogni curva."],
        male: ["L'esperta legge la spia come «tutto ok»: aveva il grafico al contrario. Il motore di {A} fonde. Gara chiusa."]
      } },
    "Chirurgo dei Motori": { tag: "",
      pitstop: {
        ok: ["«Bisturi!» Gli passano la chiave inglese. Il chirurgo opera in sei secondi e l'auto di {A} esce guarita.",
          "Il chirurgo si lava fino ai gomiti e opera senza una macchia d'olio: l'auto di {A} è dimessa in piena salute."],
        scappa: ["Il chirurgo si sfila i guanti: «Paziente troppo rumoroso». Lascia {A} per una clinica di auto elettriche."],
        ferito: ["Il chirurgo conta le garze a fine intervento: ne manca una. Riapre il cofano di {A} e lo lascia storto."],
        male: ["Trapianto di motore a gara in corso: rigetto immediato. L'auto di {A} lascia il box sul carro attrezzi."]
      },
      guasto: {
        ok: ["Il chirurgo opera via radio: «Incida il nastro, sposti il tubo, suturi». Il motore di {A} è salvo.",
          "«Dica trentatré». Il chirurgo ausculta il motore dalla radio, trova il colpevole e {A} tira il fiato."],
        scappa: ["Finisce il turno: il chirurgo lascia il camice sul muretto di {A} e non risponde più al cercapersone."],
        ferito: ["Il chirurgo asporta un pezzo «che non serve a niente». Serviva: l'auto di {A} va, ma col cofano che balla."],
        male: ["«A stomaco vuoto!» Il chirurgo toglie tutta la benzina prima di operare. La gara di {A} finisce qui."]
      } },
    "Ex Meccanico dei Rally": { tag: "r",
      pitstop: {
        ok: ["L'ex dei rally tira fuori nastro, fil di ferro e gomma da masticare: l'auto di {A} regge come una roccia.",
          "«Io lavoravo nel fango, di notte!» All'asciutto l'ex dei rally sistema l'auto di {A} fischiettando."],
        scappa: ["In pista non c'è fango né un bosco: l'ex dei rally sbuffa, saluta {A} e va a cercare una pozzanghera."],
        ferito: ["L'ex dei rally raddrizza il paraurti a calci, come una volta: l'auto di {A} riparte con la punta storta."],
        male: ["«Taglia per il prato, si faceva sempre!» L'auto di {A} si pianta nel fango. L'ex dei rally è commosso."]
      },
      guasto: {
        ok: ["«Puzza di manicotto!» L'ex dei rally detta dove mettere il nastro: il motore di {A} smette di puzzare.",
          "L'ex dei rally chiude gli occhi: «Sassolino nella ventola». Sfilato. {A} gli manda un bacio via radio."],
        scappa: ["Una spia elettronica? Ai suoi tempi c'era solo la puzza. L'ex dei rally lascia {A} e non torna più."],
        ferito: ["L'ex dei rally dice «vai, tiene» e tiene: la macchina di {A} va avanti con il fondo che struscia."],
        male: ["«Dacci dentro, passa da solo!» Non passa: il motore di {A} sputa un bullone e si spegne nella ghiaia."]
      } },
    "Saldatrice Artistica": { tag: "r",
      pitstop: {
        ok: ["La saldatrice salda, lucida e firma sotto il faro: l'auto di {A} esce in perfetto ordine, ed è pure un'opera.",
          "Maschera giù, scintille a fontana: il pubblico fa «oooh» e la macchina di {A} brilla come un lampadario."],
        scappa: ["Una galleria vuole i suoi cancelli storti: la saldatrice alza la maschera, molla {A} e va in mostra."],
        ferito: ["La saldatrice aggiunge un gabbiano di ferro sul cofano di {A}: il gabbiano è bello, il cofano si è piegato."],
        male: ["La saldatrice salda la ruota al telaio «per continuità espressiva». L'auto di {A} non curva mai più."]
      },
      guasto: {
        ok: ["«Ascolta il metallo!» La saldatrice indica via radio la crepa, fa tappare il buco e {A} le bacia la maschera.",
          "Dal colore del fumo la saldatrice capisce la lega, il pezzo e il rimedio: il motore di {A} si riprende. ¦ Grigio perla."],
        scappa: ["La saldatrice dice che quel fumo è la sua prossima scultura, lo mette in un barattolo e lascia {A}."],
        ferito: ["La saldatrice suggerisce di lasciar colare l'olio «in modo libero»: l'auto di {A} ora lo lascia ovunque."],
        male: ["La saldatrice vieta di toccare il motore fumante: è perfetto così. Auto di {A} in mostra, gara finita."]
      } },
    "Fisioterapista dei Campioni": { tag: "",
      pitstop: {
        ok: ["Il fisio spalma la crema al mentolo sul cofano: le pieghe si stendono e l'auto di {A} sa di spogliatoio.",
          "«Inspira e sgonfia». Il fisio fa fare stretching a tutto il box e la macchina di {A} riparte in forma."],
        scappa: ["Il fisio trova la schiena del capo box un disastro: lo porta via a fare cure e non torna da {A}."],
        ferito: ["Il fisio fa scrocchiare lo sportello per «sbloccarlo»: la macchina di {A} riparte con lo sportello storto."],
        male: ["Il fisio prescrive al motore di {A} due settimane di riposo. Il motore si spegne subito: è molto d'accordo."]
      },
      guasto: {
        ok: ["Il fisio sente un cigolio: «Contrattura da sedile». Si allenta la cinghia e l'auto di {A} si rilassa.",
          "La spia lampeggia, il fisio conta i respiri con chi guida: mano ferma, tasto giusto, motore di {A} salvo."],
        scappa: ["Il motore non vuole fare gli esercizi: il fisio si ritiene sprecato e lascia {A} per un nuotatore."],
        ferito: ["Il fisio appoggia il ghiaccio sul radiatore come su una caviglia: l'auto di {A} va, col radiatore ammaccato."],
        male: ["«Ascolta il tuo corpo», dice il fisio alla radio. Il corpo dell'auto di {A} dice basta e si ferma."]
      } },
    "Fabbro con la Fucina": { tag: "r",
      pitstop: {
        ok: ["Incudine in corsia: tre colpi, una tuffata nel secchio, «tsss», e il fabbro rende a {A} un'auto che canta.",
          "Il fabbro raddrizza il paraurti sul ginocchio e forgia il bullone mancante: l'auto di {A} è di ferro."],
        scappa: ["Un cavallo del paese perde un ferro: il fabbro si carica l'incudine in spalla e lascia {A} per sempre."],
        ferito: ["Il fabbro batte il ferro finché è caldo, sportello compreso: l'auto di {A} riparte piena di bozzi."],
        male: ["Il fabbro aggiunge un rinforzo di ghisa: l'auto di {A} pesa come un campanile e non si muove più."]
      },
      guasto: {
        ok: ["Il fabbro fa dare due colpi di martello: «Ora canta». Il motore di {A} canta davvero, da baritono.",
          "Il fabbro dice «dagli una sberla come alla vecchia tivù». Chi guida obbedisce e il motore di {A} si sveglia."],
        scappa: ["La centralina non si piega a martellate: il fabbro si offende, lascia {A} e torna alla fucina."],
        ferito: ["«Un colpo di tacco, lì!» Il motore riparte, ma la macchina di {A} si ritrova il cruscotto sfondato."],
        male: ["«Va temprato!» Chi guida porta il motore di {A} a bagno nella fontana: fine della gara."]
      } },
    "Gommista di Terza Generazione": { tag: "",
      pitstop: {
        ok: ["Il gommista bussa sulla gomma come insegnava il nonno: «Questa è buona». L'auto di {A} fila senza un sussulto.",
          "Il gommista annusa il battistrada, sceglie la gomma giusta al primo colpo e l'auto di {A} fila via perfetta. ¦ Naso di famiglia."],
        scappa: ["Il nonno chiama: c'è una gomma bucata al paese. Il gommista abbraccia {A} e torna in officina per sempre."],
        ferito: ["Il gommista monta una gomma «del nonno» per rispetto: l'auto di {A} va a zig zag e graffia il fianco."],
        male: ["Il gommista monta una gomma da trattore, che gli ricorda il nonno: la macchina di {A} si pianta. Fine."]
      },
      guasto: {
        ok: ["«Lo diceva mio padre: fa così quando è sgonfia». Il padre aveva ragione e {A} lo ringrazia.",
          "Dal «tic tic» il gommista riconosce un chiodo: lo sfila con le pinze del nonno e lo incornicia per {A}."],
        scappa: ["Spia del motore accesa. «Non è una gomma», dice il gommista, e lascia il box di {A} per non tornare più."],
        ferito: ["Il gommista rattoppa tutto col mastice del nonno: la macchina di {A} va, ma fischia come un bollitore."],
        male: ["«Il guasto è nelle gomme», giura il gommista. Era nel motore, che intanto fa puff: {A} torna a casa."]
      } },
    "Direttrice d'Orchestra": { tag: "",
      pitstop: {
        ok: ["La direttrice dirige la sosta: fulmina il gommista stonato, lui rifà e l'auto di {A} è perfetta.",
          "Un gesto ai meccanici, un «piano, piano» al cric, un finale in crescendo: auto di {A} intonata e a posto."],
        scappa: ["Un bullone cade fuori tempo. La direttrice posa la bacchetta, fa l'inchino e lascia {A} per sempre."],
        ferito: ["La direttrice chiude il pezzo con troppo slancio: la bacchetta incastra il cofano di {A}, che si piega."],
        male: ["La direttrice fa ripetere la sosta ventidue volte. I rivali vanno a cena, e la gara di {A} finisce lì."]
      },
      guasto: {
        ok: ["«È calante di mezzo tono, secondo pistone!» La direttrice ha l'orecchio giusto e il motore di {A} si accorda.",
          "La direttrice canta alla radio il ritmo giusto: chi guida cambia marcia a tempo, e {A} scampa il guasto."],
        scappa: ["Il motore stona senza rimedio: la direttrice raccoglie lo spartito e lascia {A} per il teatro."],
        ferito: ["La direttrice chiede al motore un fortissimo: la macchina di {A} lo esegue e sputa la marmitta."],
        male: ["La direttrice fa il gesto del finale e chi guida spegne tutto: inchino, sipario, {A} torna a casa."]
      } },
    "Riparatore di Ascensori": { tag: "",
      pitstop: {
        ok: ["«Signori, calma». Il riparatore alza l'auto al primo piano, sistema tutto e {A} la riprende che è un gioiello.",
          "Il riparatore controlla i cavi e firma il libretto: la macchina di {A} esce collaudata, in perfetto ordine."],
        scappa: ["Squilla: una signora bloccata tra due piani. Il riparatore saluta {A} e corre via con la borsa."],
        ferito: ["Il riparatore mette la macchina di {A} in «fuori servizio» e la toglie di corsa: resta un graffio lungo."],
        male: ["Il riparatore attacca il cartello «guasto» al cofano di {A}, mette il nastro e chiude il piano. Fine gara."]
      },
      guasto: {
        ok: ["«Tasto rosso due volte e aspetti». Si resetta come un ascensore: il motore di {A} riparte.",
          "Un cigolio? «È la puleggia, come in via Roma al terzo piano». Una goccia d'olio e {A} ringrazia."],
        scappa: ["Senza porte automatiche il riparatore si sente inutile: scende dal box di {A}, piano terra, e non risale."],
        ferito: ["Il riparatore abbassa la macchina di {A} di un piano con un colpo secco: ora fa un rumorino da cabina vecchia."],
        male: ["Il riparatore stacca la corrente «per sicurezza»: il motore di {A} si spegne e non si riaccende."]
      } },
    "Meccanico di Sottomarini": { tag: "",
      pitstop: {
        ok: ["«CHIUDERE I PORTELLI!» grida il meccanico, e il box chiude pure il frigo: l'auto di {A} è a tenuta stagna.",
          "Abituato a lavorare in un armadio di ferro, il meccanico si infila sotto l'auto di {A} e la rifà nuova."],
        scappa: ["Troppo cielo aperto: al meccanico gira la testa, molla {A} e torna sott'acqua per sempre."],
        ferito: ["Il meccanico ordina «immersione rapida» al cric: l'auto di {A} piomba giù e spacca il fondo."],
        male: ["Il meccanico prova la tenuta allagando l'abitacolo di {A} col tubo. Tiene benissimo. Non riparte più."]
      },
      guasto: {
        ok: ["«Silenzio a bordo». Il meccanico ascolta come un sonar, trova il gorgoglio e il motore di {A} è salvo.",
          "«Chiudere la valvola tre!» Era il tubo giusto, il fumo si ferma e {A} fa il saluto militare."],
        scappa: ["Il rumore non fa «ping»: il meccanico di sottomarini si sente perso, lascia {A} e torna al porto."],
        ferito: ["Il meccanico fa aprire il finestrino «per compensare la pressione»: l'auto di {A} perde lo specchietto."],
        male: ["«Abbandonare la nave!», urla il meccanico per un filo di vapore. Chi guida scende: {A} è fuori."]
      } },
    "Psicologa dello Sport": { tag: "",
      pitstop: {
        ok: ["«Come ti fa sentire quella gomma?» Il box si sfoga, fa pace e rimette in sesto l'auto di {A} in un lampo.",
          "La psicologa fa visualizzare la sosta perfetta: la squadra la copia e l'auto di {A} va che è una favola."],
        scappa: ["La psicologa scopre che il problema è {A}, con molta delicatezza, poi si dimette per proteggersi."],
        ferito: ["La psicologa apre un cerchio di ascolto in piena sosta: l'auto di {A} riparte con la fiancata strisciata."],
        male: ["La psicologa convince il motore di {A} che può anche smettere di correre. Smette. Gara finita, ma sereno."]
      },
      guasto: {
        ok: ["La spia si accende, la psicologa le chiede da quanto si sente così e la spia di {A} si spegne.",
          "La psicologa ascolta il rumore senza giudicarlo. Il rumore, finalmente capito, smette e {A} prende nota."],
        scappa: ["La psicologa dice che il box di {A} è tossico, raccoglie il taccuino e va a curare una squadra di bocce."],
        ferito: ["La psicologa consiglia di accettare il guasto: la macchina di {A} lo accetta, con la marmitta che pende."],
        male: ["«Lascia andare», suggerisce la psicologa alla radio. Chi guida lascia andare il volante: ghiaia, e {A} a casa."]
      } },
    "Accordatrice di Pianoforti": { tag: "s",
      pitstop: {
        ok: ["L'accordatrice fa «tin» su ogni ruota, le porta tutte al «la» e l'auto di {A} riparte come nuova.",
          "Con la chiavetta del pianoforte l'accordatrice dà un quarto di giro a ogni vite: l'auto di {A} canta, nuova."],
        scappa: ["Il box urla troppo: l'accordatrice si mette i tappi, molla {A} e torna ai salotti silenziosi."],
        ferito: ["L'accordatrice chiede silenzio assoluto e il cric cade senza preavviso: il muso di {A} ora è graffiato."],
        male: ["L'accordatrice vuole finire tutte le ottantotto viti. Alla ventesima la gara di {A} è già finita."]
      },
      guasto: {
        ok: ["«Sento un si bemolle dove non va». L'accordatrice guida il cacciavite e il motore di {A} torna intonato.",
          "L'accordatrice chiede tre colpi di acceleratore, sente la vite molle al secondo e {A} le manda fiori."],
        scappa: ["Il motore di {A} è scordato oltre ogni speranza: l'accordatrice chiude la borsa e non risponde più."],
        ferito: ["L'accordatrice tende un filo come una corda: si spezza, e l'auto di {A} va col faro che ciondola."],
        male: ["L'accordatrice toglie i pezzi stonati, uno alla volta. A {A} rimane in mano il volante: fine."]
      } },
    "Capo Cantiere": { tag: "r",
      pitstop: {
        ok: ["Il capo cantiere arriva con tre pensionati a controllare: nessuno osa sbagliare e l'auto di {A} esce perfetta.",
          "«Cemento!» Il capo cantiere si corregge, «Gomme!», e l'auto di {A} è pronta in orario. ¦ Mai visto."],
        scappa: ["Alle dodici in punto il capo cantiere scarta il panino: la pausa pranzo dura per sempre, lontano da {A}."],
        ferito: ["Il capo cantiere dirige la sosta con la betoniera parcheggiata: l'auto di {A} riparte col muso ammaccato."],
        male: ["Il capo cantiere chiude la corsia box per lavori, consegna a primavera: {A} può andare a casa."]
      },
      guasto: {
        ok: ["Dalla radio il capo cantiere urla: «Si è sfilato il tubo, c'è sempre il tubo!» Era il tubo: {A} festeggia.",
          "La spia rossa? Il capo cantiere la mette in «lavori in corso», dà istruzioni precise e la macchina di {A} va."],
        scappa: ["Il capo cantiere chiede un permesso in triplice copia per guardare il motore di {A} e va in comune per sempre."],
        ferito: ["Il capo cantiere fa puntellare il cofano con un'asse: la macchina di {A} va avanti, ma l'asse sbatte."],
        male: ["«Qui va demolito tutto», sentenzia il capo cantiere, e transenna l'auto di {A}: la gara è finita."]
      } },
    "Meccanico della Metropolitana": { tag: "",
      pitstop: {
        ok: ["«Attenzione, chiusura porte!» In trenta secondi netti, come a ogni fermata, l'auto di {A} riparte in orario.",
          "Il meccanico della metro lavora al buio con la pila in bocca: luce, per lui, è un lusso. Auto di {A} nuova."],
        scappa: ["Sciopero proclamato dalle 14 alle 18: il meccanico posa la chiave, saluta {A} e non rientra più."],
        ferito: ["Il meccanico chiude le porte per abitudine senza guardare: l'auto di {A} riparte con lo sportello storto."],
        male: ["«Treno soppresso», annuncia il meccanico davanti al motore di {A}. Si scende tutti: gara finita."]
      },
      guasto: {
        ok: ["«È il solito guasto di mezzogiorno!» Il meccanico della metro fa staccare e riattaccare: {A} riparte.",
          "Il meccanico annuncia «ci scusiamo per il disagio», poi sistema il guasto davvero. {A} non ci crede."],
        scappa: ["Senza binari il meccanico si agita, chiede dov'è la prossima fermata e scende dalla scuderia di {A}."],
        ferito: ["Il meccanico tira il freno d'emergenza per prudenza: l'auto di {A} si inchioda e si ritrova le gomme quadrate."],
        male: ["«Attendere in galleria», dice il meccanico. Chi guida aspetta nel tunnel: la gara di {A} è passata oltre."]
      } },
    "Restauratore di Auto d'Epoca": { tag: "",
      pitstop: {
        ok: ["Il restauratore, in guanti bianchi, incera e raddrizza: l'auto di {A} esce da sfilata, più bella di prima.",
          "«Niente plastica!» Il restauratore rimonta solo pezzi originali: la macchina di {A} è come appena uscita."],
        scappa: ["Il restauratore vede un adesivo sul cofano, sbianca, si toglie i guanti e lascia {A} senza voltarsi."],
        ferito: ["Il restauratore rifiuta il paraurti moderno: l'auto di {A} riparte senza, con l'aria da convalescente."],
        male: ["Il restauratore smonta il motore di {A} per lucidarlo a mano. Sarà pronto a Pasqua: gara finita."]
      },
      guasto: {
        ok: ["«Il carburatore si ingolfa, succedeva nel '57». Il restauratore detta la manovra e il motore di {A} canta.",
          "Il restauratore riconosce il rumore dall'odore dell'olio e spiega il rimedio con calma: {A} può ripartire."],
        scappa: ["Una spia digitale! Il restauratore si fa il segno della croce e lascia {A} per tornare alle carrozze."],
        ferito: ["Il restauratore tampona la perdita con uno straccio d'epoca: la macchina di {A} va, ma lascia la scia."],
        male: ["«Un pezzo così non si forza», dice il restauratore e fa spegnere il motore per rispetto. Fine gara per {A}."]
      } },
    "Elettricista dei Concerti": { tag: "r",
      pitstop: {
        ok: ["«Uno, due, prova!» L'elettricista accende i riflettori sul box: si vede tutto e l'auto di {A} è in ordine.",
          "L'elettricista arrotola i cavi sul braccio, li attacca al posto giusto e l'auto di {A} si accende da star."],
        scappa: ["Stasera suona un gruppo in piazza: l'elettricista si prende la prolunga e lascia {A} senza voltarsi."],
        ferito: ["L'elettricista accende la macchina del fumo in corsia: nessuno ci vede e l'auto di {A} si ammacca il muso."],
        male: ["L'elettricista attacca l'auto di {A} all'impianto del palco: lampo, coriandoli, buio. Gara finita."]
      },
      guasto: {
        ok: ["«È saltata la spina, succede al secondo ritornello». L'elettricista la fa rimettere: {A} fa il bis.",
          "L'elettricista riconosce il ronzio da cassa mal collegata, sposta un filo e il motore di {A} fila liscio."],
        scappa: ["Per un fusibile non applaude nessuno: l'elettricista saluta {A} e parte in tour col cantante della piazza."],
        ferito: ["L'elettricista alza il volume del motore «per sentirlo meglio»: la marmitta di {A} si spacca."],
        male: ["L'elettricista stacca tutto per evitare il fischio. Il fischio smette, il motore pure: {A} va a casa."]
      } },
    "Cuoco del Box": { tag: "",
      pitstop: {
        ok: ["Il cuoco conta la sosta come la pasta: al dente. La macchina di {A} riparte un attimo prima di scuocere.",
          "Il cuoco fissa un coperchio di pentola al posto dello specchietto: l'auto di {A} ci guadagna pure."],
        scappa: ["Il sugo del cuoco si brucia sul motore di scorta: offeso, si slaccia il grembiule e lascia {A} per sempre."],
        ferito: ["Il cuoco olia i bulloni con l'olio d'oliva: l'auto di {A} riparte, con una portiera che dondola."],
        male: ["Il cuoco travasa il minestrone nel serbatoio per sbaglio: il motore di {A} fa glu glu e la gara è finita."]
      },
      guasto: {
        ok: ["Il cuoco sente il fischio alla radio: «La pentola a pressione! Sfiata!» Il radiatore di {A} è salvo.",
          "«Puzza di bruciato ma non è il mio». Il cuoco indica il filo giusto col mestolo e {A} gli promette il bis."],
        scappa: ["Il fumo dal motore rovina il soffritto del cuoco, che impacchetta le pentole e saluta {A} per sempre."],
        ferito: ["Il cuoco fa versare acqua gelata sul motore bollente: il cofano si imbarca. L'auto di {A} va, storta."],
        male: ["«Manca un po' di sale», dice il cuoco, e lo versa nel serbatoio. La gara di {A} finisce qui."]
      } },
    "Idraulico del Quartiere": { tag: "",
      pitstop: {
        ok: ["L'idraulico si sdraia sotto l'auto come sotto un lavandino, stringe due raccordi: {A} non ha più un problema.",
          "L'idraulico arriva puntuale, mai visto nel quartiere, e l'auto di {A} esce senza una goccia fuori. ¦ Con IVA."],
        scappa: ["Si allaga il bagno della signora del terzo piano: l'idraulico lascia {A} e corre con lo sturalavandini."],
        ferito: ["L'idraulico dice «passo domani» a metà sosta: l'auto di {A} riparte con un parafango appeso."],
        male: ["L'idraulico chiude il rubinetto generale, cioè quello della benzina, e va a pranzo. Gara di {A} finita."]
      },
      guasto: {
        ok: ["«Gocciola? È la guarnizione, lo è sempre». L'idraulico fa mettere la canapa e il motore di {A} è asciutto.",
          "L'idraulico fa sturare il radiatore con la ventosa: fa «glup», sputa un guanto e l'auto di {A} riparte."],
        scappa: ["L'idraulico guarda il fumo: «Questo è lavoro da elettricista». Si lava le mani e lascia {A} per sempre."],
        ferito: ["L'idraulico smonta un tubo per vedere dove va: la macchina di {A} avanza, lasciando una scia per terra."],
        male: ["«Qui bisogna rompere tutto il muro». Non c'è muro, e l'idraulico rompe il motore: {A} è fuori."]
      } },
    "Benzinaio della Statale": { tag: "",
      pitstop: {
        ok: ["«Controllo l'olio?» Lo controlla, pulisce il vetro, gonfia le gomme: il benzinaio lucida l'auto di {A}.",
          "Il benzinaio fa il pieno, regala un alberello profumato e rimette a posto tutto. L'auto di {A} esce e profuma."],
        scappa: ["Al box nessuno vuole lo scontrino: il benzinaio, scandalizzato, saluta {A} e torna alla statale."],
        ferito: ["Il benzinaio parte col tubo ancora dentro: l'auto di {A} si porta via un pezzo di paraurti."],
        male: ["«Verde o diesel?» Il benzinaio non aspetta la risposta. Sbagliata: il motore di {A} tossisce e si spegne."]
      },
      guasto: {
        ok: ["«È il tappo del serbatoio!» Il benzinaio lo fa avvitare e a {A} chiede se vuole anche i bollini.",
          "«Fa così in salita, fallo respirare due curve». Il benzinaio ha ragione e il motore di {A} si riprende."],
        scappa: ["Sente dire che alla statale c'è una coda al distributore: il benzinaio molla {A} e corre alla pompa."],
        ferito: ["Il benzinaio rabbocca dove capita: l'auto di {A} va avanti facendo bolle, col cofano che non si chiude più."],
        male: ["Il benzinaio propone la tessera punti mentre il motore fuma: quando finisce di spiegare, {A} è a piedi."]
      } },
    "Studentessa di Ingegneria": { tag: "",
      pitstop: {
        ok: ["La studentessa applica il capitolo sette, sottolineato in tre colori: l'auto di {A} è da libro di testo.",
          "La studentessa la prende come un esame: risponde a ogni bullone e l'auto di {A} passa a pieni voti. ¦ Trenta."],
        scappa: ["Esce la data dell'esame: la studentessa abbraccia {A} e si chiude in biblioteca. Per sempre."],
        ferito: ["La studentessa monta l'ala secondo la teoria, non secondo l'auto: la macchina di {A} la porta storta."],
        male: ["La studentessa arrotonda per comodità la pressione delle gomme: scoppiano tutte e quattro. {A} è a piedi."]
      },
      guasto: {
        ok: ["La studentessa fa due conti sul tovagliolo, dà la soluzione alla radio e il motore di {A} le dà ragione.",
          "«L'ho studiata ieri!» La studentessa riconosce il guasto dalla figura del libro: {A} le augura un trenta."],
        scappa: ["Il guasto non era nel programma: la studentessa dice che rifiuta il voto e lascia {A} per la sessione dopo."],
        ferito: ["La studentessa propone un esperimento «per la tesi»: l'auto di {A} ne esce col cofano gonfio."],
        male: ["La studentessa ripete la formula a memoria, ma era quella dei ponti. Il motore di {A} crolla."]
      } },
    "Carrozziere di Paese": { tag: "r",
      pitstop: {
        ok: ["Due martellate, una manata di stucco e il carrozziere restituisce a {A} un'auto liscia come un biliardo.",
          "Il carrozziere soffia, passa il pollice e il graffio non c'è più: l'auto di {A} è da matrimonio."],
        scappa: ["Il carrozziere sente di un tamponamento in paese: prende il martello, molla {A} e non torna più."],
        ferito: ["Il carrozziere scrive il preventivo sul cofano col pennarello: la macchina di {A} riparte scarabocchiata."],
        male: ["Il carrozziere smonta tutto per rifarlo color salmone e ripassa lunedì: l'auto di {A} non corre più."]
      },
      guasto: {
        ok: ["«È la lamiera che sbatte». Il carrozziere fa dare una manata dove dice lui: silenzio. A {A} fa il preventivo.",
          "«Il parafango! L'ho montato io ieri». Il carrozziere lo fa raddrizzare con un calcetto e {A} ride."],
        scappa: ["Il carrozziere scopre che il guasto non è di lamiera, si offende e lascia {A} per la fiera del paese."],
        ferito: ["Il carrozziere zittisce il fischio con lo stucco: ora l'auto di {A} ha un bozzo grosso come un'anguria."],
        male: ["«È solo estetica», giura il carrozziere mentre il motore fuma come una grigliata. Addio gara di {A}."]
      } },
    "Riparatrice di Biciclette": { tag: "",
      pitstop: {
        ok: ["La riparatrice immerge la camera d'aria nel catino, trova le bollicine, mette la toppa: auto di {A} nuova.",
          "Un filo d'olio, un giro di brugola e un colpo di campanello: la riparatrice consegna a {A} un'auto che vola."],
        scappa: ["Passa il giro ciclistico del paese: la riparatrice inforca la bici e pianta {A} per inseguire il gruppo."],
        ferito: ["La riparatrice tende i freni come su una bici: l'auto di {A} si inchioda ai box e ci lascia il muso."],
        male: ["La riparatrice mette una catena dove c'era la cinghia. La catena salta e la gara di {A} pure."]
      },
      guasto: {
        ok: ["«Fa clic a ogni giro? Sasso nel copertone!» La riparatrice lo fa togliere e {A} manda un bacio.",
          "«Dai gas come se pedalassi in salita». A ritmo costante il motore di {A} si riprende e ronza."],
        scappa: ["La riparatrice scopre che il motore si muove senza pedalare, lo trova immorale e lascia {A} per sempre."],
        ferito: ["La riparatrice fa legare il paraurti con un elastico da portapacchi: l'auto di {A} va, e il paraurti dondola."],
        male: ["«Scendi e spingi», consiglia la riparatrice. Chi guida spinge fino al parcheggio: per {A} la gara è persa."]
      } },
    "Elettrauto in Pensione": { tag: "",
      pitstop: {
        ok: ["L'elettrauto in pantofole cambia un fusibile, lucida i fari e l'auto di {A} riparte che è una bellezza.",
          "«È un contatto». L'elettrauto stringe un filo, si accende tutto e la macchina di {A} torna in pista pimpante."],
        scappa: ["Alle quattro c'è il suo quiz in tv: l'elettrauto infila le pantofole e lascia {A} senza avviso."],
        ferito: ["L'elettrauto collega i fari alle frecce: la macchina di {A} riparte con un fanale annerito."],
        male: ["L'elettrauto attacca le lucine del presepe: la macchina di {A} luccica, fa «tac» e non riparte più."]
      },
      guasto: {
        ok: ["Il tester in mano anche alla radio: «Fusibile trentadue». Cambiato, la spia di {A} si spegne contenta.",
          "L'elettrauto sa a memoria ogni cavetto: «Muovi quello rosso, due volte». Funziona e {A} ci crede a fatica."],
        scappa: ["Centralina nuova, neanche un filo: l'elettrauto chiede «e io che faccio?», lascia {A} e torna alla panchina."],
        ferito: ["L'elettrauto incrocia due fili al volo: l'auto di {A} va, ma suona il clacson a caso e un faro penzola."],
        male: ["«Ora stacco la batteria e ci penso», dice l'elettrauto. Ci pensa ancora: la gara di {A} finisce qui."]
      } },
    "Montatore di Mobili": { tag: "",
      pitstop: {
        ok: ["Il montatore apre il foglietto e segue le figure passo passo: l'auto di {A} è identica alla foto.",
          "Brugola in mano e viti in fila per misura, il montatore rimette tutto al suo posto: auto di {A} perfetta."],
        scappa: ["Il montatore trova una vite in più, va in crisi, prende il furgone e lascia {A} senza spiegazioni."],
        ferito: ["Il montatore monta il paraurti al contrario e se ne accorge dopo: l'auto di {A} riparte col sorriso storto."],
        male: ["Il montatore smonta l'auto di {A} fino all'ultimo pezzo: «Manca il pacco due». Arriva a febbraio."]
      },
      guasto: {
        ok: ["«Cigola? Hai saltato il passaggio nove». Il montatore detta la vite giusta e il motore di {A} tace.",
          "Il montatore fa infilare un tassello nel punto che balla. Fermo! Avanza solo una vite, e se la tiene {A}."],
        scappa: ["Per il motore non esiste il libretto con le figure: il montatore si arrende e lascia {A} al suo destino."],
        ferito: ["«Stringi finché non fa crac». Fa crac: l'auto di {A} va avanti con il cruscotto spaccato."],
        male: ["Il montatore fa smontare il volante per controllare l'incastro. Chi guida esegue: {A} finisce nella ghiaia."]
      } },
    "Infermiera del Pronto Soccorso": { tag: "",
      pitstop: {
        ok: ["L'infermiera fa il triage: «codice rosso». Due cerotti, tre punti e l'auto di {A} è dimessa senza un graffio.",
          "Turni di notte e tre caffè alle spalle: l'infermiera coordina il box, e la macchina di {A} esce perfetta."],
        scappa: ["Suona la reperibilità: l'infermiera infila il camice e corre in reparto, piantando {A} per sempre."],
        ferito: ["L'infermiera fascia il paraurti con la garza: la macchina di {A} riparte con l'ala a penzoloni, ma fasciata."],
        male: ["«Codice bianco, aspetti il suo turno», dice l'infermiera. Tocca domani: la gara di {A} è finita."]
      },
      guasto: {
        ok: ["L'infermiera chiede i sintomi alla radio: tosse, calore, fumo. «Ha sete!» Acqua al radiatore e {A} sorride.",
          "La spia lampeggia, l'infermiera le dice «fai la brava, una punturina» e la spia di {A} si spegne."],
        scappa: ["Il motore di {A} non firma il consenso informato: l'infermiera alza le mani e torna al pronto soccorso."],
        ferito: ["L'infermiera mette un cerotto sul rumore: la macchina di {A} va, ma zoppica da una ruota."],
        male: ["L'infermiera ordina riposo assoluto e il motore di {A} obbedisce subito. La gara finisce a letto."]
      } },
    "Magazziniere": { tag: "",
      pitstop: {
        ok: ["Il magazziniere sa che il pezzo è nello scaffale C, terzo ripiano: e l'auto di {A} torna in ordine.",
          "Il magazziniere arriva col muletto carico di tutto, anche di ciò che nessuno cercava: auto di {A} nuova."],
        scappa: ["Arriva un camion da scaricare con ottocento scatole: il magazziniere lascia {A} per amore del bancale."],
        ferito: ["Il magazziniere parcheggia il muletto nella fiancata: la macchina di {A} riparte con un bel segno lungo."],
        male: ["«Il pezzo c'è, ma non a sistema». Senza bolla il magazziniere non lo dà: {A} può togliersi le cuffie."]
      },
      guasto: {
        ok: ["Il magazziniere legge la spia come un codice a barre: «Articolo 12, fusibile». E {A} si inchina.",
          "«Ho un fusibile di scorta incollato sotto il sedile dal collaudo». C'era davvero: {A} lo bacia via radio."],
        scappa: ["Il magazziniere scopre che manca l'inventario del motore, si segna le ferie e non torna più da {A}."],
        ferito: ["Il magazziniere fa infilare un pezzo «quasi uguale»: la macchina di {A} va, ma sferraglia da un lato."],
        male: ["«Ordinato, consegna in dieci giorni lavorativi». Il motore di {A} non ha dieci giorni. Fine gara."]
      } },
    "Arbitro di Pallavolo": { tag: "r",
      pitstop: {
        ok: ["L'arbitro fischia il time out, conta tre tocchi per meccanico e la macchina di {A} riparte senza un fallo.",
          "Fischio secco, gesto a T: l'arbitro di pallavolo ordina il cambio gomme e la squadra di {A} non sbaglia."],
        scappa: ["Un meccanico contesta la chiamata: l'arbitro lo ammonisce, si offende e molla la scuderia di {A}."],
        ferito: ["L'arbitro chiama «rete!» e ferma tutti con la ruota a metà: l'auto di {A} riparte col muso ammaccato."],
        male: ["L'arbitro fischia fine set e manda tutti negli spogliatoi, macchina di {A} compresa."]
      },
      guasto: {
        ok: ["L'arbitro sente il rumore e fischia «invasione!»: un volantino nella presa d'aria. Ammonito. {A} annuisce.",
          "«Punto a noi!» L'arbitro legge la spia come un tocco a muro, indica il rimedio e il motore di {A} continua."],
        scappa: ["L'arbitro chiede il video del guasto: non c'è. Si toglie il fischietto e lascia {A} per sempre."],
        ferito: ["L'arbitro fischia «fuori!» al rumore e lo ignora: l'auto di {A} va avanti perdendo un pezzo di fondo."],
        male: ["Doppio cartellino rosso al motore di {A}: espulso dalla gara. Il motore accetta la decisione."]
      } },
    "Marinaio Esperto di Nodi": { tag: "",
      pitstop: {
        ok: ["Il marinaio ferma la carrozzeria con un nodo dal nome lunghissimo: tiene, e l'auto di {A} è salda.",
          "«Cazzare la cinghia!» Nessuno capisce, il marinaio fa da sé, e la macchina di {A} salpa col vento in poppa."],
        scappa: ["Il marinaio sente odore di salsedine, si annoda il fazzoletto al collo, molla {A} e si imbarca."],
        ferito: ["Il marinaio ormeggia l'auto di {A} al muretto e si scorda di slegarla: addio paraurti."],
        male: ["Il marinaio lega il volante con la gassa d'amante, per sicurezza. Nessuno sa scioglierlo. {A} è fuori."]
      },
      guasto: {
        ok: ["«Il tubo? Nodo da marinaio!» Chi guida annoda dettato via radio e la macchina di {A} non perde una goccia.",
          "Il marinaio annusa il vento dalla radio: «Fa fumo a babordo!» Aveva ragione e {A} evita il guaio."],
        scappa: ["Niente corde nel motore: il marinaio si sente naufrago, pianta {A} e torna al molo per sempre."],
        ferito: ["Il marinaio fa gettare la zavorra: chi guida lancia lo specchietto e l'auto di {A} resta guercia."],
        male: ["«Gettare l'ancora!» Chi guida butta fuori il cric con la fune. Tiene benissimo: {A} resta lì."]
      } },
    "Barista della Stazione": { tag: "",
      pitstop: {
        ok: ["Il barista serve un caffè a tutto il box in nove secondi: mani sveglie, auto di {A} rimessa in riga.",
          "«Cornetto caldo e gomme fredde!» Il barista grida le ordinazioni e la macchina di {A} esce senza briciole."],
        scappa: ["Arriva il treno delle sette e il bar è vuoto: il barista pianta {A} e corre in stazione."],
        ferito: ["Il barista parcheggia il vassoio sul cofano: l'auto di {A} riparte con la tazzina incastrata nell'ala."],
        male: ["Il barista fa il pieno col latte del cappuccino: il motore di {A} fa la schiuma e poi basta."]
      },
      guasto: {
        ok: ["Il barista ha sentito mille autisti al banco: «È la cinghia, fidati». La cinghia era: {A} lascia la mancia.",
          "Spia accesa, il barista non fa una piega: «Guarda il tubo dietro». Era il tubo, e {A} gli offre il caffè."],
        scappa: ["Il barista sente dal fumo di {A} odore di caffè bruciato: offesissimo, si toglie il grembiule e se ne va."],
        ferito: ["Il barista butta sul fumo il secchiello del ghiaccio: l'auto di {A} va, ma il cofano ora ha le bozze."],
        male: ["«Un attimo che batto lo scontrino». Il barista finisce, il motore di {A} pure: gara chiusa."]
      } },
    "Sarta di Teatro": { tag: "",
      pitstop: {
        ok: ["La sarta è abituata al cambio d'abito tra due atti: in sei secondi veste a festa l'auto di {A}.",
          "Spilli in bocca e ago svelto, la sarta rammenda il sedile e rimette le gomme: auto di {A} su misura."],
        scappa: ["Il tenore ha strappato i calzoni prima di entrare in scena: la sarta lascia {A} e corre a teatro."],
        ferito: ["La sarta imbastisce il paraurti con due punti lenti, da prova costume: l'auto di {A} lo trascina a terra."],
        male: ["La sarta copre l'auto di {A} col sipario di velluto. Sipario: la gara finisce qui, con applauso."]
      },
      guasto: {
        ok: ["«Infila il filo dove passa l'ago». La sarta detta il rammendo del tubicino e {A} scopre il punto croce.",
          "La cinghia si sfila? La sarta suggerisce l'elastico del tutù: tiene benissimo e il motore di {A} danza."],
        scappa: ["Il fumo le impregna i costumi appena stirati: la sarta raccoglie le grucce e lascia {A} per sempre."],
        ferito: ["La sarta consiglia di «stringere in vita»: chi guida passa tra due paletti e riga le fiancate di {A}."],
        male: ["La sarta taglia il filo in eccesso, come sempre. Era quello dell'accensione: {A} torna a casa."]
      } },
    "Falegname": { tag: "",
      pitstop: {
        ok: ["Il falegname misura due volte, avvita una volta sola e la macchina di {A} esce dalla sosta perfetta.",
          "Matita dietro l'orecchio, il falegname leviga e rifinisce: l'auto di {A} profuma di pino ed è in ordine."],
        scappa: ["Il falegname trova del truciolare nel muretto di {A}, scuote la testa e se ne va in bottega."],
        ferito: ["Il falegname rattoppa la fiancata con una mensola: l'auto di {A} va, ma la mensola sbatte al vento."],
        male: ["Il falegname inchioda il cofano perché non balli: un chiodo buca il radiatore e la gara di {A} finisce."]
      },
      guasto: {
        ok: ["«Balla come un tavolino del bar: piegate un cartoncino e infilatelo sotto». Il rumore di {A} smette.",
          "Il falegname sente il cigolio e riconosce il cassetto duro: un filo di cera e l'auto di {A} scorre liscia."],
        scappa: ["Niente legno da nessuna parte nel motore di {A}: il falegname si sente straniero e torna ai suoi armadi."],
        ferito: ["Il falegname blocca il rumore con un cuneo: la macchina di {A} va, con il cuneo che spunta dal fianco."],
        male: ["«Prima la piallatura», dice il falegname e pialla la cinghia. Il motore di {A} si arrende."]
      } },
    "Giardiniere": { tag: "",
      pitstop: {
        ok: ["Il giardiniere pota la plastica che penzola e innaffia il radiatore: l'auto di {A} è fresca come una rosa.",
          "«Ogni cosa vuole la sua stagione». Il giardiniere non si agita, pota, annaffia: l'auto di {A} rifiorisce."],
        scappa: ["Il giardiniere vede un'aiuola secca oltre la rete, si commuove, scavalca e lascia {A} per sempre."],
        ferito: ["Il giardiniere passa il tagliaerba troppo vicino: la fiancata di {A} ora è rasata a strisce graffiate."],
        male: ["Il giardiniere concima il motore di {A} «per farlo crescere». Non cresce: si spegne, e puzza molto."]
      },
      guasto: {
        ok: ["«Ha sete, poverino». Il giardiniere fa dare acqua al radiatore come a un geranio, e {A} sorride.",
          "C'è un ciuffo d'erba nella presa d'aria. Il giardiniere lo fa togliere con la radice e lo travasa per {A}."],
        scappa: ["Il motore di {A} non dà segni di germogliare: il giardiniere sospira, prende le cesoie e se ne va."],
        ferito: ["Il giardiniere consiglia di potare il cavo secco: l'auto di {A} va, ma il faro ora penzola."],
        male: ["«Lascialo riposare fino a primavera». Il giardiniere copre il motore col telo antigelo: {A} è fuori."]
      } },
    "Veterinario di Campagna": { tag: "",
      pitstop: {
        ok: ["Il veterinario dà due pacche sul cofano, «brava bella», sistema tutto e l'auto di {A} riparte al galoppo.",
          "Stivali nel box e guanti lunghi: il veterinario fa nascere una ruota nuova e la macchina di {A} è a posto."],
        scappa: ["Una mucca sta per partorire a venti chilometri: il veterinario pianta in asso {A} e non torna più."],
        ferito: ["Il veterinario tiene ferma la ruota come un puledro: scalcia lo stesso e l'auto di {A} ha il muso storto."],
        male: ["«Le serve il pascolo». Il veterinario guida l'auto di {A} nel prato dietro i box: da lì non esce più."]
      },
      guasto: {
        ok: ["Con lo stetoscopio sulla radio il veterinario sente: «Tossisce, ha la gola secca». Acqua, e {A} festeggia.",
          "«È spaventata, rallenta e parlale». Il veterinario aveva ragione: il motore di {A} si calma e riprende."],
        scappa: ["Il motore di {A} non muggisce: il veterinario si scusa, non è il suo campo, e se ne va per sempre."],
        ferito: ["Il veterinario fascia il tubo come una zampa: l'auto di {A} zoppica, con la fiancata che pende."],
        male: ["«Ormai è stanca, lasciatela dormire». Il veterinario mette una coperta sul motore di {A}. Fine gara."]
      } },
    "Traslocatore": { tag: "",
      pitstop: {
        ok: ["Il traslocatore solleva l'auto «come un frigo al quinto piano»: senza cric, e {A} ha già le gomme cambiate.",
          "Il traslocatore imballa, gira, sistema e scrive «fragile» sul muso: l'auto di {A} arriva intatta."],
        scappa: ["Il traslocatore viene chiamato per un pianoforte a coda: si lega le cinghie e lascia {A} per sempre."],
        ferito: ["Il traslocatore dice «ci passa, ci passa»: non ci passa, e l'auto di {A} esce con la fiancata rigata."],
        male: ["Il traslocatore carica l'auto di {A} sul furgone per sbaglio e la consegna in un bilocale. Gara finita."]
      },
      guasto: {
        ok: ["«Qualcosa rotola nel bagagliaio». Il traslocatore lo lega con la coperta da pianoforte: l'auto di {A} fila.",
          "«Tutto il peso è a destra!» Il traslocatore fa spostare la cassetta e la macchina di {A} fila dritta."],
        scappa: ["Il traslocatore guarda il motore: «Questo non si porta a mano». E lascia {A} senza altri traslochi."],
        ferito: ["Il traslocatore consiglia di buttare il superfluo: l'auto di {A} va, ma senza il cofano dietro."],
        male: ["«Alle cinque stacco, finiamo lunedì». Il traslocatore molla l'auto di {A} lì dov'è: gara finita."]
      } },
    "Tecnico delle Lavatrici": { tag: "",
      pitstop: {
        ok: ["Il tecnico pulisce il filtro e ci trova un calzino spaiato: l'auto di {A} scorre che è un piacere.",
          "«Programma rapido!» Il tecnico delle lavatrici fa girare tutto e la macchina di {A} esce pulita e perfetta."],
        scappa: ["Una lavatrice allaga un condominio: il tecnico afferra la borsa e molla {A} per chiudere l'acqua."],
        ferito: ["Il tecnico mette l'auto di {A} in centrifuga con i cric: riparte, con uno specchietto che penzola."],
        male: ["Il tecnico smonta il motore e dice «il pezzo arriva tra tre settimane»: per {A} il Gran Premio è andato."]
      },
      guasto: {
        ok: ["Il tecnico riconosce il rumore: «È la moneta nel cestello!» C'era davvero, tra le pale: e {A} salva il motore.",
          "«È il calcare!» Il tecnico lo dice di tutto, ma stavolta è vero: pulito il tubo, la spia di {A} si spegne."],
        scappa: ["Il tecnico presenta il conto della chiamata a {A}, incassa lo sdegno e non risponde più."],
        ferito: ["«Stacchi e riattacchi la spina». L'auto di {A} si ferma di colpo, riparte e lascia indietro il paraurti."],
        male: ["Il tecnico gira la manopola sbagliata sul cruscotto: l'auto di {A} fa la centrifuga e finisce nella ghiaia."]
      } },
    "Addetta alla Lavagna dei Tempi": { tag: "",
      pitstop: {
        ok: ["L'addetta scrive sulla lavagna «FRETTA!» a caratteri enormi: il box vola e l'auto di {A} è già fuori.",
          "L'addetta segna ogni secondo col gesso e nessuno osa sprecarne uno: l'auto di {A} esce in tempo record."],
        scappa: ["L'addetta finisce i gessetti, va in cartoleria e non torna. Il tempo di {A} non lo segna più nessuno."],
        ferito: ["L'addetta sporge la lavagna un po' troppo: l'auto di {A} riparte con lo specchietto a penzoloni."],
        male: ["L'addetta scrive per sbaglio «FERMATI, HAI FINITO». Chi guida si ferma, festeggia e {A} perde."]
      },
      guasto: {
        ok: ["L'addetta disegna il guasto sulla lavagna, con una faccina che piange: chi guida capisce e consola {A}.",
          "Radio muta: l'addetta scrive «TASTO BLU» coi cuoricini. Chi guida preme e l'auto di {A} si riprende."],
        scappa: ["Il fumo cancella la lavagna: l'addetta la prende sul personale, se ne va e non segna più nulla a {A}."],
        ferito: ["L'addetta sventola la lavagna per scacciare il fumo e rompe il parabrezza della macchina di {A}."],
        male: ["L'addetta scrive il rimedio al contrario, allo specchio. Chi guida fa l'opposto: {A} è a piedi."]
      } },
    "Lavavetri": { tag: "",
      pitstop: {
        ok: ["Il lavavetri lava il parabrezza con tale amore che il pilota vede il futuro. L'auto di {A} riparte.",
          "Una passata al parabrezza, una al faro, due bulloni per cortesia: la macchina di {A} riparte perfetta."],
        scappa: ["Il semaforo lì fuori diventa rosso: il lavavetri molla {A} e corre a lavare un camion. Per sempre."],
        ferito: ["Il lavavetri appoggia il secchio sull'ala: la macchina di {A} parte e l'ala resta piegata."],
        male: ["Il lavavetri lava anche l'interno del motore, con molto sapone: la macchina di {A} non riparte."]
      },
      guasto: {
        ok: ["Il lavavetri urla «Lì, l'alone! Anzi, è un tubo che perde!». Lo stringono e {A} gli regala una pelle di daino.",
          "«Non è fumo, è il vetro appannato!» Il lavavetri fa aprire il finestrino e chiede a {A} una monetina."],
        scappa: ["Niente vetri nel motore di {A}: il lavavetri, deluso, va a lavare le vetrine del centro. Per sempre."],
        ferito: ["Il lavavetri butta un secchio d'acqua sulla spia: l'auto di {A} va, ma ha il cofano ondulato."],
        male: ["«Aspetta che insapono». Il lavavetri insapona il motore in fumo: la gara di {A} finisce in una nuvola."]
      } },
    "Radiotecnico": { tag: "",
      pitstop: {
        ok: ["Il radiotecnico parla in cuffia a tutto il box, uno per uno, in ordine: l'auto di {A} non ha più un difetto.",
          "Il radiotecnico intercetta il gommista che borbotta «quella è lenta» e lo avvisa: l'auto di {A} è salva."],
        scappa: ["Il radiotecnico capta un radioamatore dall'altra parte del mondo, si emoziona e lascia {A} per sempre."],
        ferito: ["Il radiotecnico stende l'antenna di traverso in corsia: la macchina di {A} riparte graffiata."],
        male: ["Il radiotecnico sintonizza la radio di bordo sulla partita. Chi guida accosta per ascoltare: {A} è fuori."]
      },
      guasto: {
        ok: ["Tra i fruscii il radiotecnico pulisce il segnale, sente il battito del motore e detta il rimedio a {A}.",
          "«Ripeto: vite rossa, mezzo giro, passo». Il radiotecnico guida chi è al volante e {A} passa il guaio."],
        scappa: ["La radio gracchia senza rimedio: il radiotecnico, umiliato, stacca le cuffie e pianta {A}."],
        ferito: ["Il radiotecnico dice «passo» e chi guida capisce «sorpasso»: l'auto di {A} rimedia una portiera storta."],
        male: ["Il radiotecnico dice «chiudo»: chi guida chiude davvero tutto, motore compreso. Gara di {A} finita."]
      } },
    "Parrucchiera": { tag: "",
      pitstop: {
        ok: ["La parrucchiera spunta il paraurti, piega a phon l'ala e l'auto di {A} esce con una messa in piega perfetta.",
          "Forbici in tasca e mollette in bocca, la parrucchiera sistema tutto: la macchina di {A} riparte in piega."],
        scappa: ["La parrucchiera sente di una sposa in ritardo: raccoglie il phon, bacia {A} e non torna."],
        ferito: ["La parrucchiera chiacchiera col gommista: l'auto di {A} riparte con la fiancata strisciata e le mèche."],
        male: ["La parrucchiera dà la lacca al motore «per la tenuta»: si blocca tutto e la gara di {A} finisce qui."]
      },
      guasto: {
        ok: ["La parrucchiera sente il fischio: «È il mio phon quando è intasato!» Pulita la presa d'aria, {A} ringrazia.",
          "La parrucchiera sente il fischio: «Come il mio phon intasato!» Pulita la presa d'aria, a {A} offre la piega."],
        scappa: ["Il fumo le rovina la messa in piega: la parrucchiera si mette la cuffia e lascia la scuderia di {A}."],
        ferito: ["La parrucchiera soffia sul motore col phon: ora è caldo il doppio e il cofano di {A} si è imbarcato."],
        male: ["«Il tuo motore ha le doppie punte», dice la parrucchiera e taglia un cavo. Gara di {A} finita."]
      } },
    "Pasticciere": { tag: "",
      pitstop: {
        ok: ["Il pasticciere dosa il grasso con la sac à poche, preciso al grammo: l'auto di {A} scorre come crema.",
          "Il pasticciere non sa cambiare le gomme: le glassa. Girano benissimo e l'auto di {A} esce da vetrina."],
        scappa: ["Ha lasciato i bignè in forno: il pasticciere si toglie il cappello, urla e lascia {A} per sempre."],
        ferito: ["Il pasticciere incolla il paraurti col caramello: al primo caldo cola e l'auto di {A} lo perde a metà."],
        male: ["Il pasticciere mette lo zucchero a velo nel serbatoio «per bellezza». Il motore di {A} si caramella."]
      },
      guasto: {
        ok: ["«Se fuma, abbassa il forno!» Il pasticciere fa rallentare al punto giusto e il motore di {A} non si brucia.",
          "Il pasticciere annusa dalla radio: «Gomma, non caramello: tubo di destra». Era lui, e {A} chiede il bis."],
        scappa: ["Il fumo gli ricorda la torta bruciata del 2003: il pasticciere scoppia a piangere e abbandona {A}."],
        ferito: ["Il pasticciere consiglia di montare a neve l'olio: l'auto di {A} va, ma fa schiuma e ha il cofano gonfio."],
        male: ["«Ora deve riposare un'ora in frigo». Il pasticciere non transige: per {A} niente traguardo."]
      } },
    "Il Cugino Tuttofare": { tag: "",
      pitstop: {
        ok: ["«Ci penso io!» Stavolta il cugino ci pensa sul serio: fascette ovunque e l'auto di {A} tiene benissimo.",
          "Il cugino tira fuori il nastro da pacchi: l'auto di {A} riparte con la scritta «FRAGILE», e fila."],
        scappa: ["Il cugino deve montare la cucina alla zia: prende il trapano, pianta {A} e non torna più."],
        ferito: ["Al cugino avanzano tre viti: «Di troppo!» L'auto di {A} riparte con lo sportello che sbatte."],
        male: ["Il cugino ha rimontato il motore di {A} al contrario: la macchina va solo in retro, poi niente."]
      },
      guasto: {
        ok: ["Il cugino ha rifatto il bagno a mezzo paese: «È una guarnizione!» Era proprio quella, e {A} lo abbraccia.",
          "«Si fa come col frigo»: il cugino dà una botta al cruscotto, la spia si spegne e {A} applaude il frigo."],
        scappa: ["Il cugino promette «torno subito con l'attrezzo giusto». {A} aspetta ancora: non torna più."],
        ferito: ["Il cugino dice «dai un pugnetto al volante e passa»: non passa, e il volante di {A} rimane storto."],
        male: ["«Ma sì, è un filo, staccalo». Era il filo che teneva acceso tutto: la gara di {A} finisce qui."]
      } },
    "Quello con la Vite in Tasca": { tag: "",
      pitstop: {
        ok: ["Manca una vite. Lui fruga tra monete e scontrini e tira fuori la sua: entra giusta, {A} è a posto. ¦ Era ora.",
          "Dopo anni di attesa la vite in tasca trova il suo buco: lui si commuove e la macchina di {A} è intera."],
        scappa: ["Si buca la tasca di quello con la vite: senza, non è più nessuno. Molla {A} e va a cercarla per strada."],
        ferito: ["Vuole usare la sua vite a ogni costo, anche dove non va: l'auto di {A} riparte col cofano forato."],
        male: ["Toglie una vite buona per metterci la sua, che è da armadio. La ruota se ne va: {A} è fuori."]
      },
      guasto: {
        ok: ["«Ce l'ho!» La vite persa dal motore è identica alla sua: chi guida la avvita e {A} scoppia a ridere.",
          "Quello della vite si fa descrivere il pezzo che balla, lo confronta con la sua e indovina: {A} resta di sasso."],
        scappa: ["Serve un bullone. Un bullone! Quello con la vite si sente tradito e molla {A} per il ferramenta."],
        ferito: ["Dice di tappare il buco con la vite: la macchina di {A} va, ma con un fischio e il cofano rovinato."],
        male: ["La vite gli cade nel motore mentre la mostra orgoglioso. Il motore la mastica: gara di {A} finita."]
      } },
    "Il Pensionato dei Cantieri": { tag: "",
      pitstop: {
        ok: ["Mani dietro la schiena, il pensionato dice «non così!», poi fa vedere lui: l'auto di {A} è un capolavoro.",
          "Il pensionato critica ogni bullone: per farlo zittire i meccanici di {A} fanno una sosta da manuale."],
        scappa: ["Aprono uno scavo in centro: il pensionato lascia il box di {A} e va a controllare gli operai. Per sempre."],
        ferito: ["Il pensionato dirige la retromarcia a gesti: «Vieni, vieni...» Tonk: l'auto di {A} ha il paraurti storto."],
        male: ["Il pensionato si siede sul cofano di {A} a raccontare i bei tempi e non si alza più. Gara finita."]
      },
      guasto: {
        ok: ["«Quel rumore l'ho sentito dal '74, è il bullone del carter». Aveva ragione: il motore di {A} è salvo.",
          "Il pensionato legge la spia con la lente del giornale e sbuffa: «Il tappo!» {A} gli regala una transenna."],
        scappa: ["Il pensionato dice che così non si lavora, raccoglie il giornale e lascia {A} per la panchina."],
        ferito: ["«Ai miei tempi si andava lo stesso!» La macchina di {A} va lo stesso, con la marmitta che tocca."],
        male: ["Il pensionato consiglia di spegnere e aspettare che si raffreddi fino a sera: la gara di {A} è persa."]
      } },
    "La Mamma con le Lasagne": { tag: "r",
      pitstop: {
        ok: ["«Prima si lavora, poi si mangia». Con la teglia in vista il box corre come mai: {A} riparte al volo.",
          "La mamma ferma tutti, li sfama in quattro bocconi e li rimanda al lavoro: l'auto di {A} è un bijou."],
        scappa: ["Il box di {A} rifiuta il secondo giro di lasagne. La mamma copre la teglia e se ne va per sempre."],
        ferito: ["La mamma posa la teglia rovente sul cofano: l'auto di {A} riparte con un rettangolo bruciato nella vernice."],
        male: ["La mamma obbliga chi guida a fermarsi per un piatto seduto, con tovaglia. La gara di {A} finisce qui."]
      },
      guasto: {
        ok: ["«Metti la carta d'argento!» La mamma fa avvolgere il tubo come una teglia: niente fumo, e {A} fa la scarpetta.",
          "La mamma sente la voce tirata alla radio: «Non hai mangiato e schiacci troppo». Vero: {A} si salva."],
        scappa: ["Il motore puzza di bruciato, lei giura che non è il suo forno, si offende e lascia {A} per sempre."],
        ferito: ["La mamma fa mettere una maglia al motore contro il freddo: scalda troppo e l'auto di {A} si gonfia."],
        male: ["«Spegni, che consuma», dice la mamma, la stessa delle luci di casa. Chi guida spegne: {A} è fuori."]
      } },
    "Quello che ha Visto un Tutorial": { tag: "",
      pitstop: {
        ok: ["Video a velocità doppia in una mano, chiave nell'altra: segue il tutorial e l'auto di {A} riparte liscia.",
          "«Ciao ragazzi, oggi cambiamo una gomma». La cambia davvero, benissimo, e l'auto di {A} è a posto."],
        scappa: ["Il tutorial finisce con «e ora aprite un canale»: apre il canale e lascia {A} per sempre."],
        ferito: ["Il tutorial si blocca a metà sulla pubblicità: l'auto di {A} riparte con lo specchietto a penzoloni."],
        male: ["Il video era per un tosaerba: l'ha capito dopo. Il motore di {A} fa puff e la gara finisce qui."]
      },
      guasto: {
        ok: ["Trova il video al primo colpo: «Spia arancione, tappo lento». Stretto il tappo, {A} mette mi piace.",
          "Quello del tutorial legge a voce alta il commento di un certo Gigi92: funziona, e il motore di {A} riparte."],
        scappa: ["La rete non prende nel box: senza video si sente nudo, molla {A} e va a cercare il segnale."],
        ferito: ["Metà tutorial in russo: segue a occhio e la macchina di {A} va, ma il cofano non chiude più."],
        male: ["«Il video dice di spegnere e aspettare un'ora». Quando riaccende, per {A} il Gran Premio è già finito."]
      } },
    "L'Amico che Regge la Torcia": { tag: "s",
      pitstop: {
        ok: ["Per una volta punta la torcia dove serve e non in faccia: tutti vedono il bullone, l'auto di {A} è a posto.",
          "Regge la torcia col braccio teso per tutta la sosta, senza un tremito: l'auto di {A} esce perfetta. ¦ Poi piange."],
        scappa: ["Gli si scarica la pila, e con lei il senso della vita: l'amico pianta {A} e non si fa più vedere."],
        ferito: ["L'amico punta la torcia sul proprio telefono: il box lavora al buio e l'auto di {A} riparte storta."],
        male: ["Abbaglia chi guida per augurargli buon viaggio. Chi guida non vede niente, e {A} finisce nella ghiaia."]
      },
      guasto: {
        ok: ["Punta la torcia sotto il cofano e grida «là!»: un filo staccato. Poi la punta su {A}, per l'applauso.",
          "Radio muta: l'amico fa tre lampi con la torcia. Chi guida capisce «frena piano», {A} capisce «pizza»."],
        scappa: ["Il fumo si mangia il fascio di luce: l'amico si sente inutile, spegne e abbandona {A} per sempre."],
        ferito: ["L'amico lascia la torcia accesa dentro il cofano: balla a ogni curva e la macchina di {A} si ammacca."],
        male: ["L'amico punta la torcia negli occhi di chi guida per «controllare i riflessi». Muretto: gara di {A} finita."]
      } },
    "Il Bambino dei Mattoncini": { tag: "",
      pitstop: {
        ok: ["Il bambino guarda il disegno delle istruzioni, indica il pezzo giusto e l'auto di {A} è come sulla scatola.",
          "Il bambino incastra il suo mattoncino rosso nel buco giusto e l'auto di {A} riparte senza un traballio."],
        scappa: ["È l'ora della merenda: il bambino raccoglie i mattoncini e torna dalla mamma. Il box di {A} non lo vede più."],
        ferito: ["Il bambino dice che l'ala sta meglio di lato, come le orecchie: l'auto di {A} riparte con l'ala di traverso."],
        male: ["Il bambino ha rimesso il motore di {A} «come il castello»: bellissimo, con le torri. Non si accende."]
      },
      guasto: {
        ok: ["«È caduto un pezzo piccolo!» Il bambino lo indica sul monitor, lo rimettono e {A} gli regala un mattoncino.",
          "La spia lampeggia e il bambino conta con le dita: «Il tubo blu!» Era il tubo blu: {A} non ci crede."],
        scappa: ["Il bambino scopre che il motore di {A} non è smontabile con le mani, si annoia e torna ai cartoni."],
        ferito: ["Il bambino suggerisce di attaccare tutto con la plastilina: l'auto di {A} va, ma il paraurti cola."],
        male: ["«Premi il bottone rosso, è il mio preferito!» Era lo spegnimento: la gara di {A} finisce qui."]
      } },
    "Il Tuttologo del Bar": { tag: "",
      pitstop: {
        ok: ["«Lo so io!» Il tuttologo spiega la sosta a tutti: per farlo tacere finiscono subito. {A} riparte al volo.",
          "Ha sentito al banco uno che ha un cugino gommista: stavolta era vero, e l'auto di {A} fila."],
        scappa: ["Al bar si discute di un fuorigioco: il tuttologo non può mancare. Lascia {A} e ordina un caffè."],
        ferito: ["Il tuttologo dimostra come si faceva una volta appoggiandosi all'ala: l'auto di {A} riparte senza punta."],
        male: ["«Il pieno si fa col gasolio, rende di più, fidati». Il motore di {A} non si fida. Gara finita."]
      },
      guasto: {
        ok: ["Ha un'opinione su tutto, anche sulle spie: tra venti teorie una è giusta e il motore di {A} riparte.",
          "«È la testata, è sempre la testata». Per la prima volta nella storia è la testata, e {A} ci crede."],
        scappa: ["Qualcuno gli dimostra che ha torto: il tuttologo si offende a morte e lascia {A} senza salutare."],
        ferito: ["«Dai gas e non pensarci!» Il motore di {A} ci pensa eccome: sputa un pezzo di marmitta."],
        male: ["Il tuttologo spiega via radio per undici minuti senza respirare. Chi guida esce di pista: {A} è fuori."]
      } },
    "Il Portiere di Calcetto": { tag: "",
      pitstop: {
        ok: ["Il portiere si tuffa su ogni bullone che scappa e poi chiede il voto al box: l'auto di {A} è a posto.",
          "«Mia!» Il portiere si tuffa sulla ruota che rotola: la squadra la monta e l'auto di {A} schizza fuori dal box."],
        scappa: ["C'è la partita del martedì: il portiere mette i guantoni nello zaino e lascia il box di {A} per sempre."],
        ferito: ["Il portiere rinvia la gomma di piede: rimbalza sull'ala di {A} e l'ala resta piegata."],
        male: ["Il portiere si butta sulla macchina di {A} gridando «mia!» e non la lascia più. Gara finita."]
      },
      guasto: {
        ok: ["Il portiere vede l'ala che vibra e urla «MIA!». Il pilota si ferma, la stringono: l'auto di {A} è a posto.",
          "«Calma, è come un rigore». Il portiere respira, indovina il lato del guasto e {A} esulta."],
        scappa: ["Il fumo gli ricorda il campo dopo il temporale: il portiere, malinconico, lascia {A} per il calcetto."],
        ferito: ["Il portiere dà una manata di guantone sul cruscotto: la spia si offende e la fiancata di {A} si piega."],
        male: ["Il portiere aveva detto «lasciala, va fuori». Era il guasto: e la macchina di {A} non va più."]
      } },
    "Il Suocero col Metro": { tag: "",
      pitstop: {
        ok: ["Il suocero misura ogni ruota: «Questa è storta di un dito». La rimettono e l'auto di {A} è in squadra.",
          "Il suocero misura l'auto, annuisce e dice «brava gente». In famiglia non succedeva da anni: {A} piange."],
        scappa: ["Il suocero misura il box, dice che è piccolo e che da {A} non si aspettava altro. E se ne va."],
        ferito: ["Il suocero tiene il metro teso in mezzo alla corsia: l'auto di {A} ci passa sopra e si riga il fianco."],
        male: ["Manca mezzo centimetro: il suocero non autorizza la ripartenza. L'auto di {A} resta lì: gara finita."]
      },
      guasto: {
        ok: ["«Quel tubo avanza di quattro centimetri, si piega». L'aveva misurato ieri: {A} gli dà del genio.",
          "Dal suono il suocero misura il guasto col pollice e il metro: ci becca, e adesso {A} dovrà dargli ragione."],
        scappa: ["Un rumore non si misura col metro: il suocero lo riavvolge con uno scatto, offeso, e lascia {A}."],
        ferito: ["Il suocero vuole una misura a motore acceso: il metro si riavvolge, frusta il faro di {A} e lo crepa."],
        male: ["«Te l'avevo detto di comprarne una più grande». Il suocero spegne il motore: {A} si ritira per principio."]
      } },
    "La Tirocinante al Primo Giorno": { tag: "s",
      pitstop: {
        ok: ["La tirocinante legge il manuale ad alta voce, pagina giusta: la squadra sistema a puntino l'auto di {A}.",
          "La tirocinante passa il cacciavite giusto per sbaglio, mentre cercava la penna: l'auto di {A} è pronta."],
        scappa: ["Il primo giorno finisce alle cinque: la tirocinante timbra e non si presenta mai più al box di {A}."],
        ferito: ["La tirocinante chiede «questo dove va?» troppo tardi: l'auto di {A} riparte senza mezzo paraurti."],
        male: ["La tirocinante chiude le gomme nell'armadietto e scorda la combinazione: la gara di {A} finisce lì."]
      },
      guasto: {
        ok: ["«Al corso dicevano: prima il fusibile». Cambiato: va tutto, e la tirocinante chiede a {A} un voto.",
          "La tirocinante sfoglia il taccuino: «Rumore numero tre!». Lo sistema, e a {A} fa vedere il disegnino."],
        scappa: ["La tirocinante vede il fumo, ricorda che deve chiamare la mamma e lascia il badge sul muretto di {A}."],
        ferito: ["La tirocinante punta l'estintore sulla spia, le scappa di mano e l'auto di {A} va avanti col fanale crepato."],
        male: ["«Posso provare io?» La tirocinante tira la leva sbagliata: il motore di {A} si spegne e addio gara."]
      } },
    "L'Apprendista di Novant'Anni": { tag: "",
      pitstop: {
        ok: ["«Sì, maestro!», dice al diciottenne. Esegue lento ma senza un errore: l'auto di {A} è a puntino.",
          "Primo mese di lavoro a novant'anni: annota tutto, stringe l'ultima vite e l'auto di {A} è perfetta."],
        scappa: ["L'apprendista scopre il ballo del giovedì: mette le scarpe lucide, molla {A} e non torna."],
        ferito: ["L'apprendista parcheggia il deambulatore in corsia: l'auto di {A} lo scansa e si gratta il fianco."],
        male: ["Il riposino delle tre non si salta: l'apprendista si addormenta sulle gomme e la gara di {A} finisce."]
      },
      guasto: {
        ok: ["Alza l'apparecchio acustico, sente un fischio che i giovani non sentono e {A} gli porta una sedia d'onore.",
          "«Me l'hanno spiegato stamattina!» È l'unica cosa che ricorda, ed è quella giusta: {A} gli dà un bacio."],
        scappa: ["L'apprendista dice che questo mestiere non fa per lui: vuole provare il surf. E lascia {A}."],
        ferito: ["L'apprendista capisce «aglio» invece di «olio»: l'auto di {A} va, profuma e sputa un pezzo di fondo."],
        male: ["«Cosa?», «Cosa?», «Cosa?» Alla decima domanda il motore di {A} si è già spento."]
      } },
    "Il Poeta di Officina": { tag: "",
      pitstop: {
        ok: ["Il poeta declama un'ode al bullone: i meccanici piangono, lavorano meglio e l'auto di {A} fila che è poesia.",
          "Il poeta cerca una rima con «bullone»: il box, per non sentirla, finisce tutto. L'auto di {A} riparte."],
        scappa: ["Il poeta vede un tramonto sul parcheggio: lo segue a piedi e del box di {A} non si ricorda più."],
        ferito: ["Il poeta si incanta davanti a una ruota lucida: l'auto di {A} riparte col musetto ammaccato."],
        male: ["Il poeta scrive l'elegia del motore di {A}, che ascolta, si commuove e si spegne per sempre."]
      },
      guasto: {
        ok: ["«Il tuo pistone sospira in do minore». Pare niente, è la diagnosi giusta, e {A} si commuove pure.",
          "Il poeta sente una rima stonata nel motore, fa stringere la vite giusta e il motore di {A} fa rima."],
        scappa: ["Il poeta dice che il fumo è un addio. Poi saluta la scuderia di {A} e fa davvero l'addio."],
        ferito: ["Il poeta consiglia di amare il rumore: la macchina di {A} lo ama, ma ha il fondo che gratta."],
        male: ["«Ogni motore ha il suo tramonto», sussurra il poeta alla radio. Quello di {A} è adesso."]
      } },
    "La Signora delle Pulizie": { tag: "",
      pitstop: {
        ok: ["Straccio e spray: la signora fa brillare tutto, trova il bullone sotto il tappetino e {A} è a posto.",
          "«Alzate i piedi!» La signora passa tra i meccanici, che corrono per non bagnarsi: {A} riparte in un lampo."],
        scappa: ["Il box entra con le scarpe sporche sul pavimento bagnato. La signora molla il mocio e lascia {A}."],
        ferito: ["La signora passa la paglietta su «una macchia»: la carrozzeria di {A} ne esce a righe."],
        male: ["La signora mette l'auto di {A} a scolare capovolta, come i secchi. Si asciuga benissimo, ma non corre."]
      },
      guasto: {
        ok: ["«L'ho visto spolverando: quel cavetto ballava». Nessuno spolvera come lei, e {A} la bacia.",
          "La signora consiglia bicarbonato sulla spia incrostata: frizza, brilla e {A} deve togliersi le scarpe."],
        scappa: ["Il fumo le annerisce le tende del box appena lavate: la signora riconsegna le chiavi e lascia {A}."],
        ferito: ["La signora dice di dare aria: chi guida apre tutto in corsa e la macchina di {A} perde uno sportello."],
        male: ["«Ho staccato quella spina per attaccare l'aspirapolvere». Era il motore: la gara di {A} finisce qui."]
      } },
    "Il Fratellino Curioso": { tag: "r",
      pitstop: {
        ok: ["«Perché quella vite penzola?» Se ne accorge solo il fratellino: la stringono e l'auto di {A} è a posto.",
          "Il fratellino passa gli attrezzi giusti perché ha chiesto di ognuno a che serve: la sosta di {A} è perfetta."],
        scappa: ["Il fratellino chiede perché si corre in tondo, non ottiene risposta e se ne va per sempre da {A}."],
        ferito: ["Il fratellino preme il tasto del cric per vedere: l'auto di {A} cade di colpo e il fondo si graffia."],
        male: ["«E questo cosa fa?» Il fratellino tira la leva: il cofano di {A} vola via e i commissari fermano l'auto."]
      },
      guasto: {
        ok: ["«Perché lì c'è una lucina e lì no?» Il fratellino ha trovato il filo staccato: {A} gli promette un gelato.",
          "Il fratellino ripete il rumore con la bocca, identico: il box lo riconosce e il motore di {A} è salvo."],
        scappa: ["Il fratellino domanda a {A} cento volte «quando torniamo a casa?», poi va a casa da solo."],
        ferito: ["Il fratellino clicca tutti i pulsanti della radio: la macchina di {A} va, ma lo specchietto ora penzola."],
        male: ["«Che succede se spengo?» Succede che la gara di {A} finisce, e il fratellino è molto soddisfatto."]
      } },
    "Quello del Condominio": { tag: "r",
      pitstop: {
        ok: ["Convoca il box in assemblea lampo e vota la sosta per millesimi: unanimità, l'auto di {A} è approvata.",
          "«C'è un regolamento!» Ognuno al suo posto, niente rumori inutili: l'auto di {A} esce a norma e lucida."],
        scappa: ["Qualcuno ha lasciato la bici nell'androne: quello del condominio abbandona {A} e corre col cartello."],
        ferito: ["Affigge un avviso col chiodo sul cofano: l'auto di {A} riparte con un buco e il foglio che sventola."],
        male: ["La delibera per ripartire non ha il numero legale. Si rinvia a giovedì: l'auto di {A} non si muove."]
      },
      guasto: {
        ok: ["«Rumore molesto!» Lo riconosce subito, fa stringere il colpevole e il motore di {A} rispetta l'orario.",
          "Ha l'orecchio di chi sente le ciabatte di sopra: becca il cigolio al volo e {A} lo nomina amministratore."],
        scappa: ["Il guasto non è di competenza condominiale: chiude la cartellina e lascia {A} senza diritto di replica."],
        ferito: ["Scrive una diffida al motore e la infila nella griglia: l'auto di {A} si surriscalda e deforma il cofano."],
        male: ["Sono le due, ora di silenzio: fa spegnere il motore e chiama l'amministratore. Gara di {A} sospesa per sempre."]
      } },
    "Il Collezionista di Bulloni": { tag: "s",
      pitstop: {
        ok: ["Il collezionista apre la cassettina e sceglie il bullone esatto, etichettato: l'auto di {A} non fa una piega.",
          "Ogni bullone etichettato e in ordine: il collezionista dà quello giusto e la macchina di {A} riparte perfetta."],
        scappa: ["Il collezionista scopre un bullone raro nel box rivale, lo insegue con la lente e lascia {A}."],
        ferito: ["Il collezionista rifiuta di cedere il pezzo buono: l'auto di {A} riparte con il paraurti che dondola."],
        male: ["Il collezionista toglie un bullone dal motore di {A} «solo per catalogarlo». Era quello che teneva tutto."]
      },
      guasto: {
        ok: ["Il collezionista chiude gli occhi: «È Gastone, il bullone numero 42». Era Gastone: il motore di {A} va.",
          "Dal fumo il collezionista riconosce una rondella mancante, ne ha la copia in tasca: {A} lo ringrazia."],
        scappa: ["Nel motore di {A} non c'è nessun pezzo d'epoca: il collezionista chiude la cassettina e se ne va."],
        ferito: ["Il collezionista mette un bullone più bello ma più corto: la macchina di {A} va, ma l'ala vibra."],
        male: ["«Quel bullone non si tocca, è unico». E il motore di {A} fuma finché non si arrende."]
      } },
    "Lo Zio che Dice «Ci Penso Io»": { tag: "r",
      pitstop: {
        ok: ["«Ci penso io!» Lo zio si rimbocca le maniche e, per miracolo di famiglia, l'auto di {A} è in ordine.",
          "Lo zio attacca la storia del militare: per scappare i meccanici volano, e {A} riparte subito."],
        scappa: ["Lo zio ricorda di aver lasciato l'arrosto acceso: «Ci pensi tu», dice a {A}, e non torna più."],
        ferito: ["Lo zio usa il cric della sua macchina del '90: cede a metà e l'auto di {A} si schiaccia il musetto."],
        male: ["Lo zio sale per «far vedere una cosa» e parcheggia in retromarcia: la gara di {A} è finita."]
      },
      guasto: {
        ok: ["«Ci penso io, lo fa anche la mia utilitaria!» Era proprio quello: il motore di {A} si riprende.",
          "«Soffiaci dentro, come alle cassette dei videogiochi». Funziona, e {A} non ha parole."],
        scappa: ["Lo zio guarda il fumo, dice «ci penso io domani» e lascia la scuderia di {A} per sempre."],
        ferito: ["Lo zio consiglia un colpo di freno a mano in curva: la macchina di {A} gira su sé e sbriciola un faro."],
        male: ["«Stacca quel filo, ci penso io». Quale? Lui li stacca tutti: la gara di {A} finisce qui."]
      } },
    "Il Mago dei Palloncini": { tag: "r",
      pitstop: {
        ok: ["Il mago infila un palloncino sotto il paraurti, lo gonfia e la piega se ne va: l'auto di {A} è liscia.",
          "Il mago distrae tutti con un cagnolino di palloncino e la squadra di {A} lavora in pace: auto perfetta."],
        scappa: ["C'è un compleanno alle quattro: il mago fa l'inchino a {A} e va a gonfiare giraffe. Per sempre."],
        ferito: ["Il mago lega lo specchietto con un palloncino a forma di spada: l'auto di {A} riparte, lo specchio no."],
        male: ["«Abracadabra!» Il mago fa volare la chiave d'accensione chissà dove: la gara di {A} finisce qui."]
      },
      guasto: {
        ok: ["Il mago infila un palloncino sul tubo: si gonfia, quindi perde da lì. Tappato, e il motore di {A} va.",
          "Il mago sente il sibilo: «Io i buchi li trovo a orecchio». Tappato il tubo, a {A} regala un bassotto di gomma."],
        scappa: ["Il mago scambia il fumo per il suo gran finale: fa l'inchino, lascia {A} e se ne va tra gli applausi."],
        ferito: ["Il mago attorciglia il tubo come un barboncino: il motore di {A} va, ma il cofano resta gonfio."],
        male: ["Il mago taglia il cavo a metà, come nel numero, poi scopre di non saperlo riattaccare. {A} a piedi."]
      } },
    "Quello in Pausa Pranzo": { tag: "",
      pitstop: {
        ok: ["Panino in una mano e chiave nell'altra, sbriga tutto per tornare a mangiare: l'auto di {A} è a posto.",
          "La pausa finisce proprio adesso: lui scatta sazio e pimpante, e {A} ha le gomme fresche in un lampo."],
        scappa: ["La pausa è sacra e il box lo interrompe: chiude il panino nella carta, si alza e lascia {A} per sempre."],
        ferito: ["Stringe i bulloni senza posare la piadina: l'auto di {A} riparte con lo squacquerone e un'ala storta."],
        male: ["«Dopo il caffè», risponde a ogni domanda. Il caffè dura fino a sera: la gara di {A} finisce qui."]
      },
      guasto: {
        ok: ["A bocca piena alza un dito: «Il tappo!» Lo aveva visto tra un morso e l'altro. {A} gli lascia il dolce.",
          "Riconosce il fumo perché sa di salame abbrustolito: il panino sul motore! Tolto, e {A} respira."],
        scappa: ["Gli si fredda il pranzo mentre parlano di spie: offesissimo, prende la gavetta e abbandona {A}."],
        ferito: ["Consiglia di aspettare e intanto appoggia la pentola sul radiatore: l'auto di {A} va, col cofano ovale."],
        male: ["«Ne parliamo dopo il dolce». È un pranzo di tre portate: la gara di {A} finisce al primo."]
      } },

    // ---------------- 📣 IL TIFO IN TRIBUNA ----------------
    "La Curva dei Tifosi": { tag: "r",
      caos: {
        ok: ["Nebbia fitta: la curva accende i telefonini in fila e disegna la strada al pilota di {A}. ¦ Altro che fari.",
          "La radio salta, ma la curva urla in coro «Frena! Ora!» e la macchina di {A} passa in mezzo al caos."],
        perde: ["La curva scopre il chiosco dei panini e se ne va in massa. Del tifo di {A} rimane una bandierina per terra."],
        ferito: ["La curva saltella così forte che cade un bandierone e strappa l'antenna alla macchina di {A}."],
        male: ["La curva invade la pista per abbracciare il pilota di {A}: bandiera rossa, gara finita. ¦ Amore."]
      },
      reclamo: {
        ok: ["La curva intona «Commissario, sei bellissimo». Lui arrossisce, saluta la tribuna e archivia il caso di {A}.",
          "I commissari entrano, la curva fa la ola e li coinvolge. Dopo sei giri di ola, {A} è a posto."],
        perde: ["La curva si offende per l'indagine, ripiega le bandiere e va a tifare un'altra scuderia. Addio, {A}."],
        ferito: ["Per festeggiare la curva lancia rotoli di carta: uno pieno centra la macchina di {A} e ammacca il muso."],
        male: ["La curva fischia il commissario per quaranta secondi. Lui sorride, firma la squalifica di {A}."]
      } },
    "La Banda del Paese": { tag: "r",
      caos: {
        ok: ["La banda marcia dritta nel caos e apre un varco tra coriandoli e ombrelloni: la macchina di {A} dietro.",
          "Radio muta: la banda suona due colpi di grancassa per «sorpassa». Il pilota di {A} capisce al volo."],
        perde: ["Comincia la processione del santo patrono: la banda deve suonare, saluta {A} e se ne va."],
        ferito: ["Il trombone sfugge di mano al maestro e ammacca il cofano della macchina di {A} su un do basso."],
        male: ["La banda suona la marcia funebre per prova: il pilota di {A} si commuove e parcheggia. Gara finita."]
      },
      reclamo: {
        ok: ["La banda suona l'inno: i commissari scattano in piedi e, quando finisce, di {A} non ricordano più nulla.",
          "Il vecchio clarinettista suona la canzone del commissario di quando era piccolo. Lui piange e assolve {A}."],
        perde: ["I commissari vietano la banda per rumore: la banda parte offesa e non tornerà più con {A}."],
        ferito: ["Per convincerli la banda batte i piatti sul tetto della macchina di {A}: due bozzi a tempo."],
        male: ["La banda stecca l'inno e il commissario è un maestro di musica: squalifica {A}. ¦ «Che orrore»."]
      } },
    "Il Telecronista Amico": { tag: "r",
      caos: {
        ok: ["Radio muta: il telecronista urla la strategia in diretta e il pilota di {A} la sente dagli altoparlanti.",
          "«Coriandoli a sinistra!», canta il telecronista, prima di chiunque. L'auto di {A} va a destra e passa."],
        perde: ["Il telecronista grida così forte che perde la voce e passa a fare il mimo in piazza. {A} applaude."],
        ferito: ["Il telecronista annuncia «via libera!» per tifo, non per vista: l'auto di {A} si riga sul muro."],
        male: ["«Che sorpasso leggendario!», urla. Il pilota di {A} spegne il motore per godersi i complimenti. Gara finita."]
      },
      reclamo: {
        ok: ["Il telecronista racconta l'episodio come un'epopea: i commissari piangono e archiviano il caso di {A}.",
          "«E il commissario sta per perdonare, incredibile!» Lui sente gli applausi e non ha cuore di deludere {A}."],
        perde: ["Il telecronista, per difendere {A}, dice «il mio migliore amico». Viene sospeso dal microfono per sempre."],
        ferito: ["Il telecronista salta sul cofano di {A} per spiegare il contatto al pubblico: restano due belle ammaccature."],
        male: ["Il telecronista, in diretta: «E certo che era irregolare, che genio!» Bandiera nera per {A}. ¦ Grazie."]
      } },
    "La Vicina che Vede Tutto": { tag: "s",
      caos: {
        ok: ["La vicina, dalla tapparella: «Il cane è del fornaio, chiamate Biscotto!» Il cane accorre e {A} passa.",
          "Nella nebbia la vicina vede tutto lo stesso, per vizio. «Ora a destra, cocco!» L'auto di {A} fila via."],
        perde: ["La vicina vede un camion dei traslochi sotto casa sua: molla la scuderia di {A} e corre alla finestra."],
        ferito: ["La vicina urla «attento allo scalino!» in piena curva: il pilota di {A} si volta e ammacca il muso."],
        male: ["La vicina racconta via radio chi si è lasciato col farmacista. Il pilota di {A} si ferma ad ascoltare. Fine."]
      },
      reclamo: {
        ok: ["La vicina sa che il commissario è in divieto di sosta. Lui arrossisce e il caso di {A} evapora.",
          "La vicina elenca ora, minuto e calzini di tutti: l'indagine si chiude e {A} esulta. ¦ Pure quelli spaiati."],
        perde: ["La vicina racconta ai commissari pure i loro segreti: fuori dal circuito a vita. {A} sospira."],
        ferito: ["La vicina mostra col mattarello dove c'è stato il contatto, a colpetti: l'auto di {A} ha un bozzo."],
        male: ["La vicina dice sempre la verità: «Ho visto {A} che rideva mentre il pilota tagliava». Gara finita."]
      } },
    "Il Pullman dei Tifosi": { tag: "r",
      caos: {
        ok: ["Nebbia fitta: l'autista punta tutti i fari del pullman sulla curva e il pilota di {A} la trova. ¦ Faro di Alessandria, ma con le ruote.",
          "Radio muta: il pullman intero grida in coro «Ai box, ora!» e la macchina di {A} entra al momento giusto."],
        perde: ["L'autista guarda l'ora: il noleggio scade alle cinque. Il pullman di {A} riparte con tutti sopra."],
        ferito: ["Il clacson del pullman suona a tradimento, il pilota di {A} sobbalza e striscia il muretto."],
        male: ["Il pullman strombazza la marcia nuziale: il pilota di {A} si ferma a fare gli auguri. Gara finita."]
      },
      reclamo: {
        ok: ["Cinquantadue testimoni per {A} scendono alla rete. Al nono racconto i commissari si arrendono.",
          "L'autista mostra dodici foto ai commissari: il suo pollice copre sempre il punto sospetto di {A}. Caso chiuso. ¦ Pollice d'oro."],
        perde: ["Un commissario multa il pullman per sosta vietata: i tifosi di {A} se ne vanno offesi al santuario."],
        ferito: ["Il pullman in coro fa la ola davanti ai commissari: un cartello vola e graffia il cofano di {A}."],
        male: ["Testimone dopo testimone, il pullman di {A} si contraddice cinquanta volte. Bandiera nera."]
      } },
    "La Mamma del Pilota": { tag: "",
      caos: {
        ok: ["Nebbia fitta. La mamma urla «A tavola!» e il pilota di {A} trova la tribuna a occhi chiusi. ¦ Riflesso.",
          "Radio muta. La mamma detta «piano in curva e copriti» a tutta voce: l'auto di {A} passa il caos asciutta."],
        perde: ["La mamma vede quanto corrono là dentro, si spaventa e va a stirare. {A} resta lì con la merendina in mano."],
        ferito: ["La mamma sventola la maglia di lana nella nebbia: il pilota di {A} guarda lei e struscia il muretto."],
        male: ["«Vieni che hai la fronte calda!» Il pilota obbedisce, parcheggia e la gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["La mamma mostra al commissario la pagella di seconda elementare: «Mai barato». La scuderia di {A} è salva.",
          "«Lei mangia abbastanza?» La mamma passa una parmigiana oltre la rete: il caso di {A} si chiude al bis."],
        perde: ["La mamma dà dello screanzato al commissario capo: fuori dagli spalti a vita. {A} raccoglie la borsetta."],
        ferito: ["La mamma dimostra con l'ombrello com'è andata davvero e lascia un solco sul cofano di {A}."],
        male: ["«Gliel'avevo detto di non tagliare quella curva!», confida la mamma. Squalifica per {A}. ¦ Sincera."]
      } },
    "La Fidanzata del Pilota": { tag: "",
      caos: {
        ok: ["La radio salta: lei mima dalla rete «piove, rallenta, ti amo». Il pilota di {A} capisce i primi due. ¦ Basta così.",
          "Nebbia totale, ma la fidanzata sventola la sciarpa del primo appuntamento: il pilota di {A} ritrova la curva."],
        perde: ["La fidanzata scopre che il pilota di {A} firma autografi col cuoricino. Si alza e va via per sempre."],
        ferito: ["Il pilota di {A} si volta per mandarle un bacio e la macchina si mangia un cartello col musetto."],
        male: ["Lei alza il cartello «Dobbiamo parlare». Il pilota di {A} accosta subito e la gara finisce lì."]
      },
      reclamo: {
        ok: ["La fidanzata: «Se mente, arrossisce». Il pilota dice tutto il verbale restando pallido: {A} è a posto.",
          "La fidanzata piange sulla rete, il commissario tira fuori il fazzoletto e dimentica il verbale di {A}."],
        perde: ["Il commissario chiede se il pilota di {A} è sincero. Lei ci pensa, scuote la testa e torna a casa."],
        ferito: ["Lei abbraccia il commissario per ringraziarlo: lui perde il timbro, che ammacca il cofano di {A}."],
        male: ["«Il trucco? Certo, me l'ha detto a cena!» La fidanzata confida tutto e la gara di {A} finisce qui."]
      } },
    "Il Presidente del Fan Club": { tag: "",
      caos: {
        ok: ["Bandiere confuse. Il presidente alza l'unico cartello del fan club, «DRITTO», e l'auto di {A} esce dal caos.",
          "Il presidente fa l'appello: i tre soci indicano ciascuno un pericolo e il pilota di {A} li schiva tutti."],
        perde: ["Nel caos i soci votano un nuovo idolo, due a uno. Il presidente accetta il verdetto e trasloca. Addio, {A}."],
        ferito: ["Al presidente vola il timbro del fan club: sul parabrezza di {A} ora c'è una crepa con la data."],
        male: ["Il presidente chiede l'autografo col cartello «FERMATI». Il pilota di {A} si ferma davvero: gara finita."]
      },
      reclamo: {
        ok: ["Il presidente nomina il commissario socio onorario, con spilla. Lui si commuove e la scuderia di {A} è salva.",
          "Il presidente apre l'archivio: 400 foto dell'auto di {A}, tutte in regola. ¦ Ne ha altre 900."],
        perde: ["Al commissario offrono un fan club tutto suo: il presidente molla {A} e va a fargli la tessera numero uno."],
        ferito: ["Per mostrare le prove il presidente stende sull'auto di {A} l'album rilegato in ferro: vernice rigata."],
        male: ["«Tutto regolare, anche il serbatoio segreto!», giura il presidente. Scuderia di {A} fuori. ¦ Troppo fan."]
      } },
    "Lo Speaker del Circuito": { tag: "r",
      caos: {
        ok: ["Radio saltata: lo speaker legge dagli altoparlanti «Box, {A} chiama!» e il pilota rientra preciso.",
          "Semaforo in tilt: lo speaker urla «Verde!» con voce da ascensore. La macchina di {A} è la prima a fidarsi."],
        perde: ["Lo speaker tifa {A} a microfono acceso, il direttore gli stacca la spina e lo manda a fare il bingo."],
        ferito: ["Lo speaker annuncia «Pericolo, palloncino!»: il pilota di {A} sterza e la fiancata tocca il muro."],
        male: ["Lo speaker proclama la vittoria di {A} con due giri d'anticipo: il pilota parcheggia a fare le foto. Fine."]
      },
      reclamo: {
        ok: ["Davanti ai commissari lo speaker rifà la cronaca con il pathos di un'opera: {A} ne esce a testa alta.",
          "Lo speaker annuncia sul circuito «I commissari sono bravissimi!». Arrossiscono e chiudono il fascicolo di {A}."],
        perde: ["Lo speaker difende {A} così a lungo che perde la voce. Lascia la tribuna e va a fare il mimo in piazza."],
        ferito: ["Lo speaker dice «controllate l'alettone»: un commissario lo tira troppo e sulla macchina di {A} si piega."],
        male: ["Al microfono scappa allo speaker: «Che furbata, {A}!». I commissari sentono e sventolano la nera."]
      } },
    "Le Majorette": { tag: "r",
      caos: {
        ok: ["Semaforo in tilt: le majorette fanno i vigili coi bastoni e l'auto di {A} infila il varco giusto.",
          "Nella nebbia le majorette lanciano i bastoni luccicanti in alto: il pilota di {A} segue il faro umano."],
        perde: ["Parte per sbaglio l'inno: le majorette escono in parata dal cancello e non tornano più da {A}."],
        ferito: ["Un bastone sfugge alla capofila e piega l'antenna dell'auto di {A} come un cucchiaino."],
        male: ["Le majorette sbagliano il segnale e il pilota di {A} gira a tempo di marcia fino alla ghiaia: finita."]
      },
      reclamo: {
        ok: ["Le majorette spiegano l'accaduto con una coreografia. I commissari applaudono in piedi: {A} è fuori dai guai.",
          "Il commissario prova a far girare il bastone, ci riesce al primo colpo e perdona tutto alla scuderia di {A}."],
        perde: ["La banda del paese vicino offre stivali nuovi: le majorette marciano via e {A} resta senza parata."],
        ferito: ["Per spiegare la manovra, la spaccata finale atterra sul cofano di {A}: due belle impronte."],
        male: ["Il bastone della capofila porta via il parrucchino del commissario capo. Bandiera nera per {A}."]
      } },
    "La Squadra di Rugby": { tag: "",
      caos: {
        ok: ["Coriandoli ovunque: il rugby in fila si passa di mano in mano il cartello «CURVA» e il pilota di {A} la trova.",
          "Vola un pallone in pista: il capitano urla «Placcalo a destra!» e la macchina di {A} lo schiva a sinistra. ¦ Meta!"],
        perde: ["Il rugby scopre che nel parcheggio c'è un campo fangoso. Addio tribuna di {A}: si gioca."],
        ferito: ["I rugbisti fanno mischia alla rete per esultare: la rete si piega e graffia la fiancata di {A}."],
        male: ["La squadra intona il grido di guerra: il pilota di {A} si ferma per rispondere. Fine gara."]
      },
      reclamo: {
        ok: ["Quindici omoni sorridono ai commissari e dicono «Buongiorno». Il caso di {A} si chiude per educazione.",
          "Il capitano spiega che nel rugby l'arbitro ha sempre ragione. Il commissario piange e porta il tè a {A}."],
        perde: ["Il capitano dà per sbaglio una pacca al commissario: fuori dagli spalti tutto il rugby di {A}."],
        ferito: ["Il rugby solleva il commissario in trionfo: lui atterra sull'ala della macchina di {A}. Crac."],
        male: ["Il capitano placca il tavolo dei commissari per affetto. Verbali in aria, bandiera nera per {A}."]
      } },
    "Il Sindaco con la Fascia": { tag: "",
      caos: {
        ok: ["Semaforo guasto: il sindaco taglia un nastro per dare il via e la macchina di {A} parte sulle forbici.",
          "Salta la radio: il sindaco prende il megafono dei comizi e detta la strada al pilota di {A}. ¦ Senza pause."],
        perde: ["Gli dicono che in paese si è rotta la fontana: il sindaco si sistema la fascia e lascia {A} per sempre."],
        ferito: ["Per esultare il sindaco lancia in aria le forbici giganti: ricadono sul muso dell'auto di {A} e la rigano."],
        male: ["Il sindaco sventola un nastro da tagliare. Il pilota di {A} inchioda per educazione: motore spento, fine."]
      },
      reclamo: {
        ok: ["Il sindaco intitola una rotonda al commissario, seduta stante. Lui piange e la scuderia di {A} è assolta.",
          "Il sindaco indossa la fascia e dichiara quella curva «zona festiva»: nessuna multa, {A} brinda ad aranciata."],
        perde: ["Il commissario chiede quando asfaltano sotto casa sua. Il sindaco scappa dagli spalti e {A} resta lì."],
        ferito: ["Il sindaco appoggia la targa di marmo sul cofano di {A} per leggere il decreto. Il cofano cede."],
        male: ["Il discorso del sindaco dura tanto che il commissario, per dispetto, squalifica la scuderia di {A}."]
      } },
    "Il Vecchio Campione in Tribuna": { tag: "s",
      caos: {
        ok: ["Nella nebbia il vecchio campione annusa l'aria: «Destra, l'ho fatta nel '71». {A} lo ripete al pilota.",
          "Macchina di sicurezza: lui alza due dita dalla rete. Il pilota di {A} riconosce il segnale dei vecchi."],
        perde: ["Il vecchio campione si commuove per la sua epoca, saluta la tribuna di {A} e va al museo a viverci."],
        ferito: ["Il campione mima la sua manovra leggendaria: il pilota di {A} la copia e raschia il fondo."],
        male: ["Lui grida «Ai miei tempi si frenava dopo!». Il pilota di {A} frena dopo: ghiaia fino ai finestrini."]
      },
      reclamo: {
        ok: ["I commissari chiedono un autografo al campione: lui firma sul verbale di {A}, proprio sopra l'accusa.",
          "Il vecchio campione cita il regolamento del '64. Nessuno osa contraddire quei baffi: {A} passa liscio."],
        perde: ["Il campione racconta la sua vita a un commissario: escono a braccetto e {A} non lo rivede più."],
        ferito: ["Il campione mostra sul cofano di {A} «come si faceva»: ci appoggia il trofeo e lascia un solco."],
        male: ["Il campione ricorda fiero: «Lo facevo anch'io, ed era vietato!». Gara di {A} finita."]
      } },
    "La Nonna in Prima Fila": { tag: "",
      caos: {
        ok: ["Vola un ombrellone in pista. La nonna, che l'aveva visto muoversi, urla «Destra!» e l'auto di {A} lo evita.",
          "Coriandoli ovunque: la nonna sventola la sciarpa rossa di tre metri e il pilota di {A} la usa da faro."],
        perde: ["Comincia a piovigginare: la nonna ha i panni stesi, saluta {A} e non si vedrà mai più in tribuna."],
        ferito: ["La nonna tira una caramella al pilota di {A} per la gola: dura com'è, incrina il faro."],
        male: ["«Fermati che sei sudato!», ordina la nonna. Il pilota si ferma a cambiarsi: finita la gara di {A}."]
      },
      reclamo: {
        ok: ["La nonna fissa il commissario: «Tu sei il figlio della Pina». Lui arrossisce e la scuderia di {A} è salva.",
          "Tre polpette nel tovagliolo passano oltre la rete. Il commissario mastica, chiude il fascicolo e {A} esulta."],
        perde: ["La nonna sbaglia commissario, gli pizzica la guancia e finisce in tribuna d'onore con lui. Ciao, {A}."],
        ferito: ["La nonna batte la borsetta sul cofano di {A} per giurare: dentro c'è il ferro da stiro."],
        male: ["«Sì, ha tagliato la curva, ma per fare prima a cena», spiega la nonna. Gara di {A} finita."]
      } },
    "La Sezione dei Tamburi": { tag: "r",
      caos: {
        ok: ["Radio muta: un colpo di tamburo vuol dire freno, due vuol dire gas. Il pilota di {A} va a tempo.",
          "Nella nebbia il pilota di {A} segue il rullo dei tamburi fino al rettilineo. ¦ Meglio di un navigatore."],
        perde: ["Si rompe l'ultima pelle di tamburo: la sezione di {A} carica il furgone e va alla sagra del paese."],
        ferito: ["Il rullo è così forte che alla macchina di {A} si stacca uno specchietto e penzola a tempo."],
        male: ["I tamburi battono il ritmo lento della processione: il pilota di {A} rallenta, poi si ferma."]
      },
      reclamo: {
        ok: ["Appena il commissario apre bocca, parte il rullo. Dopo venti tentativi il caso di {A} è archiviato.",
          "I tamburi fanno il «ta-dà» alla difesa di {A} e i commissari, per non rovinare il momento, assolvono."],
        perde: ["I commissari sequestrano le bacchette: la sezione di {A}, offesa, esce dalla tribuna in silenzio."],
        ferito: ["Un tamburo scappa di mano, rotola davanti ai commissari e bozza il paraurti della macchina di {A}."],
        male: ["Coi tamburi il commissario capisce «ho barato» invece di «ho frenato»: bandiera nera per {A}."]
      } },
    "I Pompieri in Ferie": { tag: "",
      caos: {
        ok: ["Fumo di salsicce sulla pista: i pompieri in ciabatte spengono la griglia e la strada di {A} torna pulita.",
          "I pompieri riconoscono il cartellone pericolante, urlano «Cade a sinistra!» e l'auto di {A} va a destra."],
        perde: ["Suona il cercapersone: un gatto sul tetto. I pompieri lasciano gli spalti e {A} perde il coro più grosso."],
        ferito: ["Per abitudine i pompieri lanciano una coperta antincendio dagli spalti: porta via uno specchietto a {A}."],
        male: ["I pompieri suonano la sirena portatile. Il pilota di {A} accosta per farli passare: ghiaia, gara finita."]
      },
      reclamo: {
        ok: ["I pompieri mostrano il calendario autografato. La commissaria si distrae fino a sera: {A} è fuori dai guai.",
          "Il commissario ha il dito incastrato nella rete. I pompieri lo liberano, lui ringrazia e grazia {A}."],
        perde: ["I pompieri parlano di sicurezza coi commissari e scoprono gli estintori scaduti: partono subito. {A} saluta."],
        ferito: ["Per recuperare il verbale volato via i pompieri appoggiano la scala sull'auto di {A}: tettuccio segnato."],
        male: ["I pompieri, per onestà, dicono che dall'auto di {A} usciva fumo di costine. Esclusione. ¦ Erano squisite."]
      } },
    "La Maestra con Tutta la Classe": { tag: "",
      caos: {
        ok: ["La maestra batte le mani: ventidue bambini indicano in coro la curva. Il pilota di {A} non sbaglia.",
          "Semaforo impazzito: i bambini alzano le palette verdi fatte in classe e il pilota di {A} parte."],
        perde: ["Suona la campanella dal cellulare della maestra: la classe saluta {A} in fila per due e va via."],
        ferito: ["La classe fa volare aeroplanini fatti coi compiti: il pilota di {A} ne corregge uno e sfiora il guardrail."],
        male: ["La maestra grida «Fermi e seduti!». Il pilota di {A} obbedisce fino a sera: gara finita."]
      },
      reclamo: {
        ok: ["La maestra chiede ai commissari chi ha studiato il regolamento. Silenzio. Caso di {A} rinviato a mai.",
          "Un bambino regala al commissario un disegno con lui in trionfo. Il verbale di {A} finisce nel cestino."],
        perde: ["La maestra sorprende un commissario a masticare la gomma, sgrida tutti e porta la classe di {A} via."],
        ferito: ["Il lavoretto di colla e brillantini cade sul cofano di {A}: per staccarlo viene via la vernice."],
        male: ["Un bimbo confessa felice: «{A} ci ha detto di non dire il trucco!». Gara finita all'istante."]
      } },
    "Il Capo della Curva": { tag: "r",
      caos: {
        ok: ["Nel caos il capo della curva zittisce tutti: nel silenzio il pilota di {A} sente la radio e passa.",
          "Nebbia: il capo fa cantare «si-ni-stra» a tremila persone e l'auto di {A} infila la curva giusta."],
        perde: ["Il capo perde la voce per sempre, consegna il tamburo al nipote e si ritira in montagna. {A} si inchina."],
        ferito: ["Il capo lancia il rotolo di coriandoli gigante senza srotolarlo: ammacca il muso di {A}."],
        male: ["Il capo ordina la «ola»: il pilota di {A} stacca le mani dal volante per farla. Ghiaia, fine."]
      },
      reclamo: {
        ok: ["Tremila persone cantano il nome del commissario. Lui fa il giro d'onore e si scorda di {A}.",
          "Mille tifosi mimano la manovra al rallentatore, diretti dal capo. I commissari si convincono: {A} passa."],
        perde: ["Il commissario offre: caso chiuso se il capo tace per sempre. Lui fa sì con la testa e lascia {A}."],
        ferito: ["Il capo si arrampica sulla rete per protestare e il tamburo rotola sul cofano di {A}."],
        male: ["Il coro del capo ha una parola di troppo sui baffi del commissario. Bandiera nera per {A}."]
      } },
    "La Cantante Lirica": { tag: "r",
      caos: {
        ok: ["La radio tace: la soprano canta «Cooorri ai boooox» e il pilota di {A} la sente anche col casco.",
          "Anatre in fila sulla pista: la cantante intona una ninna nanna, le anatre escono ordinate e {A} passa."],
        perde: ["La soprano sente un do stonato dall'altoparlante, si ritira indignata e lascia la tribuna di {A}."],
        ferito: ["Sul do di petto si incrina il parabrezza di {A}. ¦ Lei si inchina."],
        male: ["La cantante attacca l'aria finale e il pilota di {A} parcheggia in lacrime ad ascoltarla."]
      },
      reclamo: {
        ok: ["La soprano canta la difesa di {A} in tre atti. Al secondo il commissario piange e firma l'assoluzione.",
          "Il commissario sta per dire «squalifica»: la soprano lo copre con un acuto e lui firma l'ok per {A}."],
        perde: ["Il commissario la interrompe a metà aria: la soprano giura di non cantare mai più per {A}."],
        ferito: ["Sull'acuto il commissario fa cadere il cronometro sul cofano di {A}: resta una bella conca."],
        male: ["La soprano improvvisa la difesa e, per far rima con «beato», canta che {A} ha barato. Bandiera nera."]
      } },
    "Il Gruppo Scout": { tag: "",
      caos: {
        ok: ["Bandiere confuse: gli scout rifanno il segnale coi fazzolettoni e il pilota di {A}, ex lupetto, lo legge.",
          "Nebbia e radio muta: gli scout accendono venti torce in fila sugli spalti e l'auto di {A} fila dritta."],
        perde: ["Il caposcout vede scendere il sole: tende, marcia, bosco. Il gruppo lascia la tribuna e {A} per sempre."],
        ferito: ["Il nodo dello striscione cede, il primo in vent'anni: il palo cade sul tettuccio dell'auto di {A}."],
        male: ["Gli scout fanno il segnale «campo qui». Il pilota di {A} si accampa nella ghiaia: gara finita."]
      },
      reclamo: {
        ok: ["Uno scout ha disegnato la mappa esatta dell'incidente, con le distanze in passi. La scuderia di {A} è salva.",
          "Gli scout portano il commissario al di là della strada, anche se non voleva: {A} si ritrova senza indagine."],
        perde: ["Il commissario si innamora dei nodi e porta gli scout al suo paese. A {A} restano le corde."],
        ferito: ["Gli scout piantano la tenda per fare ombra ai commissari: un picchetto schizza e riga l'auto di {A}."],
        male: ["Lo scout non dice bugie: «Sì, è passato sull'erba». La gara di {A} finisce qui. ¦ Parola d'onore."]
      } },
    "La Famiglia al Completo": { tag: "",
      caos: {
        ok: ["Il nonno, il cugino, la zia e il neonato puntano insieme: «Di là!». {A} si fida della famiglia e ha ragione.",
          "Radio rotta: la famiglia litiga così forte su quando rientrare che {A} sente la risposta giusta."],
        perde: ["Scoppia la lite per l'ultima fetta di torta: la famiglia di {A} si divide in due e lascia la pista."],
        ferito: ["La zia apre l'ombrellone per la merenda, vola in pista e riga il tettuccio della macchina di {A}."],
        male: ["La nonna urla «Si mangia!» a tutto il circuito: il pilota di {A}, di famiglia, frena e va a tavola."]
      },
      reclamo: {
        ok: ["La famiglia offre lasagne ai commissari. Al terzo piatto il verbale di {A} serve da sottopentola.",
          "Dal bisnonno al neonato, sono tutti testimoni: i commissari contano le firme e assolvono {A}."],
        perde: ["Il commissario è un lontano cugino: la famiglia di {A} molla gli spalti e se lo porta a pranzo per sempre."],
        ferito: ["Il nonno spiega il sorpasso col bastone e lascia una bella riga sulla portiera della macchina di {A}."],
        male: ["La zia difende {A} raccontando ogni cosa, compresa quella da tacere. Bandiera nera."]
      } },
    "I Gemelli col Binocolo": { tag: "",
      caos: {
        ok: ["Un gemello guarda avanti, l'altro dietro: «libero!» dicono in coro, e l'auto di {A} attraversa la nebbia.",
          "Un pallone rimbalza in pista: i gemelli ne calcolano il salto e il pilota di {A} ci passa sotto."],
        perde: ["I gemelli litigano per l'unico binocolo e la mamma li riporta a casa per sempre. {A} resta alla cieca."],
        ferito: ["I gemelli urlano insieme «destra» e «sinistra»: il pilota di {A} va in mezzo e graffia il fondo."],
        male: ["Col binocolo al contrario il muro sembra lontanissimo, dicono i gemelli. Auto di {A} piantata: fine."]
      },
      reclamo: {
        ok: ["I gemelli raccontano la scena una parola a testa: dopo tre minuti il commissario implora pietà e assolve {A}.",
          "Il commissario vede doppio, pensa di aver preso troppo sole, va a sdraiarsi e il caso di {A} evapora."],
        perde: ["La commissaria capo scopre di essere zia dei gemelli e se li porta a merenda per sempre. {A} li saluta."],
        ferito: ["Un gemello appoggia il binocolo sul cofano di {A} per indicare il punto, l'altro ci si siede: che bozzo."],
        male: ["«Lui ha visto tutto!» «No, lui!» Alla fine confessano entrambi: la gara di {A} finisce qui."]
      } },
    "Il Cugino che Fa il Tifo": { tag: "r",
      caos: {
        ok: ["La radio salta: il cugino corre alla rete e urla «A destraaaa!» con la voce da mercato. {A} lo benedice.",
          "Un ombrellone volato in pista: il cugino scavalca, lo raccatta urlando «È mio!» e {A} passa."],
        perde: ["Il cugino incontra la sua ex in tribuna, diventa rosso e se ne va. {A} perde il suo ultrà."],
        ferito: ["Il cugino lancia la sciarpa per incitare: si aggancia allo specchietto di {A} e se lo porta via."],
        male: ["Il cugino scavalca per abbracciare il pilota: bandiera rossa. La gara di {A} finisce in famiglia."]
      },
      reclamo: {
        ok: ["Il cugino racconta ai commissari di quando {A} salvò un riccio. Pianto generale, fascicolo chiuso.",
          "Il cugino scopre che il commissario è del suo stesso paese: baci, abbracci, e {A} è a posto."],
        perde: ["Il cugino dà del «cecato» al commissario e viene accompagnato fuori. Per sempre. {A} sospira."],
        ferito: ["Il cugino giura con una manata sul cofano di {A}: ci lascia un'impronta profonda come un cratere."],
        male: ["Il cugino giura che {A} è innocente e «anche l'altra volta». Quale altra volta? Squalifica."]
      } },
    "La Mascotte Gigante": { tag: "r",
      caos: {
        ok: ["Il dinosauro fa attraversare la pista a una fila di anatre, con la coda alzata: {A} passa senza un graffio.",
          "Nella nebbia il dinosauro gigante sventola la coda verde come un faro: l'auto di {A} sa dove andare."],
        perde: ["Il dinosauro si gonfia troppo nel vento, si alza e vola oltre le tribune. {A} saluta la coda."],
        ferito: ["La mascotte fa la ola per tifare {A} e con la coda enorme spazza via lo specchietto dell'auto."],
        male: ["Il dinosauro firma autografi in pista: l'auto di {A} lo scansa e si pianta nella ghiaia. Gara finita."]
      },
      reclamo: {
        ok: ["La mascotte abbraccia il commissario per tre minuti. Lui, soffocato ma felice, archivia il caso di {A}.",
          "Il dinosauro fa gli occhioni e si mette in ginocchio: il commissario non sa dire di no a {A}."],
        perde: ["Il ragazzo dentro il costume sbuffa dal caldo, sfila la testa, la consegna a {A} e se ne va per sempre."],
        ferito: ["Il dinosauro si appoggia al cofano di {A} per fare la difesa: il cofano è diventato una conca."],
        male: ["La mascotte pesta per sbaglio il piede al commissario capo. «Fuori!» E fuori va anche {A}."]
      } },
    "Il Coro del Paese": { tag: "r",
      caos: {
        ok: ["Nella nebbia il coro canta dalla curva tre: il pilota di {A} si orienta col soprano e passa.",
          "Il coro intona una ninna nanna: il commissario che sbandierava a caso si appisola, e {A} sfreccia."],
        perde: ["Il parroco chiama: c'è un matrimonio. Il coro in tunica lascia {A} e sale sul pullman."],
        ferito: ["Il coro attacca un acuto così alto che il finestrino dell'auto di {A} si riempie di crepe."],
        male: ["Il coro canta «rallenta, rallenta» a canone. Il pilota di {A} obbedisce fino a fermarsi. Fine."]
      },
      reclamo: {
        ok: ["Il coro canta la canzone del paese sotto l'ufficio. Il commissario, nato lì, piange e assolve {A}.",
          "Trenta coristi ripetono in armonia: «Non è stato niente». Al quinto giro il commissario ci crede: {A} esulta."],
        perde: ["Il coro stecca davanti al commissario, litiga sul solista e si scioglie. {A} ascolta il silenzio."],
        ferito: ["Il coro sale in piedi sull'auto di {A} per farsi vedere dai commissari: il tettuccio si incurva."],
        male: ["Il coro canta a quattro voci la confessione completa di {A}: squalifica. ¦ Bellissima, però."]
      } },
    "Il Gemellaggio col Paese Vicino": { tag: "",
      caos: {
        ok: ["Il sindaco gemellato, con la fascia, ferma il traffico: passano le anatre, poi solo la macchina di {A}.",
          "Nel caos i gemellati stendono uno striscione a freccia: l'auto di {A} lo segue e sbuca in testa."],
        perde: ["Durante il brindisi con la gazzosa si litiga su chi fa la pasta migliore. Gemellaggio rotto, addio {A}."],
        ferito: ["La delegazione gemellata sventola gli stendardi: un'asta incoccia l'ala dell'auto di {A}."],
        male: ["La banda del paese vicino sfila in pista: l'auto di {A} resta in coda alle majorette. Gara finita."]
      },
      reclamo: {
        ok: ["Il commissario è del paese vicino: «Siamo gemelli!» Abbraccia la bandiera e la scuderia di {A} è assolta.",
          "Arriva il sindaco gemellato con la torta. I commissari mangiano, sorridono, e {A} è a posto."],
        perde: ["Il commissario è di un terzo paese, mai invitato: scioglie il gemellaggio per dispetto. {A} resta senza."],
        ferito: ["Per la foto ricordo dodici gemellati si appoggiano all'auto di {A}: la portiera non chiude più."],
        male: ["La torta del gemellaggio finisce sul cofano di {A} e nel radiatore: fumo, e la gara finisce qui."]
      } },
    "Lo Striscione da Venti Metri": { tag: "r",
      caos: {
        ok: ["Nel polverone lo striscione «FORZA {A}» è l'unica cosa visibile: il pilota lo usa come bussola.",
          "Lo striscione ripara la macchina di {A} da una pioggia di coriandoli: gli altri non vedono più niente."],
        perde: ["Una folata porta lo striscione sul tetto del parcheggio. Venti metri di «{A}» addio, per sempre."],
        ferito: ["Lo striscione si stacca e si avvolge sul muso della macchina di {A}: l'ala ne esce storta."],
        male: ["Lo striscione cade in pista come un lenzuolo: la macchina di {A} ci si avvolge e la gara finisce."]
      },
      reclamo: {
        ok: ["Lo striscione dice «COMMISSARI SIETE I MIGLIORI». Loro si fanno il selfie e assolvono {A}.",
          "I commissari cercano il verbale: è finito sotto lo striscione da venti metri. {A} ringrazia il vento."],
        perde: ["Lo striscione copre la tribuna dei commissari: lo ripiegano loro, a casa loro. {A} non lo rivede."],
        ferito: ["Per tirare giù lo striscione i commissari ci usano la macchina di {A} come scala. Tetto ammaccato."],
        male: ["Sullo striscione c'è un errore: «COMMISARI». Loro si offendono. La gara di {A} finisce per ortografia."]
      } },
    "Il Megafono": { tag: "r",
      caos: {
        ok: ["La radio salta: {A} urla nel megafono «SINISTRA!» e il pilota sente anche in mezzo al rombo.",
          "Al megafono {A} fa il verso del capo commissario: la macchina di sicurezza si sposta e la strada è libera."],
        perde: ["{A} urla così forte che il megafono fischia, gracchia e tace per sempre."],
        ferito: ["{A} urla «GIRA!» troppo tardi e troppo forte: il pilota si spaventa e striscia la fiancata."],
        male: ["{A} urla «fermati» per scherzo: il pilota si ferma in mezzo alla pista e la gara finisce lì."]
      },
      reclamo: {
        ok: ["{A} legge la difesa al megafono: tutta la tribuna applaude e i commissari non osano dire di no.",
          "{A} canta al megafono la canzone preferita del commissario. Lui la finisce, piange e archivia."],
        perde: ["Il commissario ha mal di testa: confisca il megafono di {A} e lo chiude in un cassetto a chiave."],
        ferito: ["Durante l'arringa, {A} appoggia il megafono sul cofano: vibra e lascia un bel segno tondo."],
        male: ["{A} urla al megafono una cosa sul commissario, pensando fosse spento. Non lo era. Fuori."]
      } },
    "La Mamma col Panino": { tag: "",
      caos: {
        ok: ["Nel caos la mamma alza il panino proprio dove si passa: il pilota di {A} ci punta dritto, per fame.",
          "Nella nebbia il pilota di {A} si orienta con l'odore di mortadella. ¦ La mamma l'ha incartata apposta male."],
        perde: ["La mamma nota che {A} ha mangiato poco, prende il cesto e va a casa a cucinare. Per sempre."],
        ferito: ["La mamma lancia il tovagliolo al pilota: finisce sul muso e la macchina di {A} tocca il cordolo."],
        male: ["La mamma ordina «Ferma, che si raffredda!». Il pilota di {A} si siede a mangiare: gara finita."]
      },
      reclamo: {
        ok: ["La mamma dà un panino al commissario «che è magro»: lui, a bocca piena, fa segno che {A} è a posto.",
          "«Chi fa un panino così non bara!», dice la mamma. I commissari assaggiano: la scuderia di {A} è salva."],
        perde: ["Il commissario rifiuta il panino. La mamma offesa lascia la tribuna di {A} e non tornerà mai più."],
        ferito: ["La mamma appoggia il termos di brodo bollente sul tettuccio di {A}: resta un cerchio nella vernice."],
        male: ["Per scaldare il commissario la mamma racconta che {A} alle elementari barava a tombola. Fine gara."]
      } },
    "Il Nonno col Cannocchiale": { tag: "",
      caos: {
        ok: ["Il nonno punta il cannocchiale da marinaio e grida «Anatre a tribordo!»: l'auto di {A} vira in tempo.",
          "Nessuno vede il semaforo rotto, il nonno sì: legge il labbro dello starter e avvisa la scuderia di {A}."],
        perde: ["Il nonno avvista il mare, si ricorda di avere una barchetta e salpa per sempre. {A} agita le cuffie."],
        ferito: ["Il nonno allunga il cannocchiale di colpo oltre la rete: un tocco secco e il faro di {A} si crepa."],
        male: ["Il nonno segnala un iceberg. Era la tettoia del bar: il pilota di {A} scarta nella ghiaia. Finita."]
      },
      reclamo: {
        ok: ["Il nonno ha il diario di bordo: ora, vento e posizione dell'auto di {A}. Il commissario si mette sull'attenti.",
          "Il nonno racconta della tempesta del '68 finché il commissario, stremato, firma l'assoluzione di {A}."],
        perde: ["Il commissario era il suo mozzo di una volta: partono a braccetto per l'osteria. {A} agita la mano."],
        ferito: ["Il nonno mostra la rotta con l'ancora portachiavi e la trascina per tutta la fiancata di {A}."],
        male: ["Col cannocchiale il nonno giura di aver visto tutto: anche il trucco. La scuderia di {A} va a casa."]
      } },
    "La Suocera in Tribuna": { tag: "",
      caos: {
        ok: ["La suocera grida «Così non si guida!» nel momento esatto: il pilota di {A} scarta un cartellone caduto.",
          "Nel caos la suocera non stacca gli occhi dal pilota di {A}: con quello sguardo addosso non sbaglia niente."],
        perde: ["«Qui non si vince», sentenzia la suocera di {A}, prende la borsetta e va via per sempre. ¦ Finalmente."],
        ferito: ["La suocera commenta la guida così forte che il pilota di {A} si volta e sbatte lo specchietto."],
        male: ["La suocera chiama il pilota col suo nome intero. Lui si ferma, scende: la gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["La suocera fissa il commissario da sopra gli occhiali. Lui balbetta, chiude la cartella e assolve {A}.",
          "«Me ne intendo di colpevoli, ne ho uno in famiglia: {A} no.» I commissari si fidano."],
        perde: ["La suocera difende il commissario contro {A}. Poi lo sposa e se ne va in viaggio di nozze."],
        ferito: ["La suocera batte l'ombrellino sul cofano di {A} per farsi ascoltare: restano sei bei bozzi."],
        male: ["La suocera, pur di avere ragione, giura: «Quel trucco l'ho visto io». Bandiera nera a {A}."]
      } },
    "Il Barista del Paese": { tag: "",
      caos: {
        ok: ["Salta la radio: il barista ripete i messaggi a voce, come le ordinazioni, e il pilota di {A} non sbaglia.",
          "Nel caos il barista batte il cucchiaino sulla tazza, tre colpi: il pilota di {A}, cliente fisso, frena."],
        perde: ["Il barista si ricorda la macchina del caffè rimasta accesa e corre in paese per sempre. {A} sospira."],
        ferito: ["Il barista agita il vassoio per avvisare: parte un bicchiere d'acqua che scheggia il parabrezza di {A}."],
        male: ["«Il solito è pronto!» Il pilota di {A} accosta per abitudine, spegne il motore e non riparte più."]
      },
      reclamo: {
        ok: ["Il barista fa al commissario un cappuccino col cuore nella schiuma. Lui si scioglie e {A} è fuori dai guai.",
          "Il barista conosce tutti: «Vuole che dica a sua moglie dei tre cornetti?» Indagine su {A} chiusa."],
        perde: ["Il commissario gli offre il bar della direzione gara: il barista accetta e molla la tribuna di {A}."],
        ferito: ["Il barista serve l'aranciata ai commissari sul tettuccio di {A}: cerchi appiccicosi e un bel graffio."],
        male: ["Il barista riporta per filo e segno le chiacchiere sul trucco sentite al banco. {A} torna a casa."]
      } },
    "La Comitiva in Gita": { tag: "",
      caos: {
        ok: ["La guida alza l'ombrellino giallo in tribuna: il pilota di {A} lo segue nella nebbia come un turista.",
          "La comitiva scatta flash tutta insieme e il pilota di {A} vede il cartello giusto nel buio della nebbia."],
        perde: ["La guida annuncia «Alle tre si va alle grotte!». La comitiva di {A} risale in pullman e riparte."],
        ferito: ["Un turista sventola la cartina al vento: vola sul parabrezza di {A}, che striscia il guardrail."],
        male: ["La guida indica «a sinistra il monumento». Il pilota di {A} va a vederlo: piantato nella ghiaia, fine."]
      },
      reclamo: {
        ok: ["I turisti mostrano mille foto ai commissari: in nessuna si capisce niente. Caso di {A} chiuso.",
          "La comitiva chiede ai commissari se possono fare una foto insieme. Dopo cento scatti {A} è fuori guai."],
        perde: ["La comitiva invita i commissari alla visita guidata, poi se li porta via e non torna più a tifare {A}."],
        ferito: ["Un turista fa posare il commissario sul cofano di {A}: la foto viene benissimo, il cofano meno."],
        male: ["Nel filmino delle vacanze c'è il trucco di {A}, con la musica di sottofondo. Bandiera nera."]
      } },
    "Il Venditore di Bandierine": { tag: "",
      caos: {
        ok: ["Ai commissari manca la bandiera blu: il venditore ne ha duemila, i doppiati si spostano e passa {A}.",
          "Nella nebbia il venditore distribuisce bandierine fosforescenti: la tribuna diventa un sentiero per {A}."],
        perde: ["Nel caos vende tutte le bandierine in un colpo, si sente ricco e va in pensione. {A} lo saluta."],
        ferito: ["Il vento ribalta il banchetto: cento bastoncini piovono sull'auto di {A} e la vernice pare grattugiata."],
        male: ["Ha finito le verdi e sventola quella a scacchi: il pilota di {A} crede di aver vinto e spegne. Fine."]
      },
      reclamo: {
        ok: ["Il venditore regala al commissario una bandierina col suo nome. Lui la sventola felice e perdona {A}.",
          "«Era bandiera verde, l'ho venduta io!» Mostra lo scontrino e la scuderia di {A} ne esce pulita."],
        perde: ["Il commissario scopre il banchetto senza permesso: il venditore scappa col sacco in spalla e {A} lo saluta."],
        ferito: ["Come prova pianta una bandierina sul cofano di {A}. Era di quelle con la punta di ferro."],
        male: ["Il venditore ammette di aver venduto a {A} una bandierina verde da sventolare a comando. Bandiera nera."]
      } },
    "Il Compagno di Banco": { tag: "",
      caos: {
        ok: ["Radio rotta: il compagno di banco passa al pilota un bigliettino sulla rete, «gira a destra». {A} approva.",
          "Semaforo guasto: lui copia il via dal muretto accanto e lo passa sottobanco a {A}. ¦ Scuola di vita."],
        perde: ["Il compagno di banco si ricorda di avere un'interrogazione. Saluta {A} e va a studiare per sempre."],
        ferito: ["Il compagno tira una gomma da cancellare: il pilota di {A} la schiva e graffia la portiera."],
        male: ["Il compagno alza il cartello «Il prof sta arrivando!». Il pilota di {A} nasconde l'auto nella ghiaia."]
      },
      reclamo: {
        ok: ["Il compagno giura di aver visto tutto: «{A} non copia mai, semmai faceva copiare me». Assoluzione.",
          "«Non è stato nessuno», ripete il compagno per venti minuti. I commissari si arrendono e scagionano {A}."],
        perde: ["Il compagno di banco fa la spia su un commissario, finisce in punizione e lascia la tribuna di {A}."],
        ferito: ["Il compagno di banco fa la verticale contro l'auto di {A}: due impronte di scarpa nella portiera."],
        male: ["Il compagno crolla: «Ha copiato dal rivale!». Note sul diario e gara di {A} finita."]
      } },
    "Il Vicino di Ombrellone": { tag: "",
      caos: {
        ok: ["Vento matto: il vicino sa dove volano gli ombrelloni, urla «Sta' largo!» e l'auto di {A} si salva.",
          "Sole contro, non si vede niente: il vicino apre l'ombrellone a fare ombra sulla curva e {A} passa. ¦ Niente supplemento."],
        perde: ["Il vicino si ricorda il lettino lasciato senza asciugamano e torna in spiaggia per sempre. Ciao, {A}."],
        ferito: ["Il vicino scuote il telo per farsi vedere: la sabbia di agosto gratta il parabrezza di {A}."],
        male: ["«Posso dirti una cosa?», urla il vicino. Il pilota di {A} si ferma a sentirla: dura fino a ottobre."]
      },
      reclamo: {
        ok: ["Il vicino attacca bottone col commissario su creme solari e mutuo. Pur di fuggire, lui assolve {A}.",
          "Il vicino presta al commissario scottato la protezione cinquanta: eterna gratitudine e caso di {A} chiuso."],
        perde: ["Il commissario ha casa al mare accanto alla sua: se ne vanno insieme a parlare di zanzare. Addio, {A}."],
        ferito: ["Il vicino pianta l'ombrellone per fare ombra ai giudici e centra il passaruota di {A}."],
        male: ["«Me l'ha raccontato ieri {A}, il trucchetto!», dice il vicino, tutto contento. Squalifica."]
      } },
    "Il Dentista di Famiglia": { tag: "s",
      caos: {
        ok: ["Nebbia: il dentista accende la sua lampada e il pilota di {A} vede perfino le carie dell'asfalto.",
          "La radio salta: il dentista mima «spalanca» e «chiudi», e il pilota di {A} capisce gas e freno."],
        perde: ["Il dentista riceve una telefonata urgente per un molare. Lascia la tribuna di {A} e non torna."],
        ferito: ["Il dentista grida «Sputa!» per abitudine: il pilota di {A} si volta e sfiora il muretto."],
        male: ["Il dentista mostra il trapano dalla rete: il pilota di {A} scappa a casa. Gara finita."]
      },
      reclamo: {
        ok: ["Il dentista invita il commissario a dire «aaa» e intanto parla a favore di {A}. Lui non può ribattere.",
          "«Ha un dente che soffre, la visito gratis.» Il commissario spalanca la bocca e di {A} non parla più."],
        perde: ["Il dentista propone al commissario un'otturazione: escono insieme, e {A} non rivede più il dottore."],
        ferito: ["Il dentista appoggia la sua poltrona pieghevole al cofano di {A}: resta un solco lungo così."],
        male: ["Il dentista di {A} racconta cosa gli ha detto un paziente sotto anestesia: il trucco. Bandiera nera."]
      } },
    "La Signora con l'Ombrello": { tag: "",
      caos: {
        ok: ["La signora punta l'ombrello come un vigile: il pilota di {A}, per puro rispetto, imbocca la via libera.",
          "Coriandoli a tempesta: la signora apre l'ombrello giallo sopra la curva e il pilota di {A} si orienta."],
        perde: ["Una raffica rovescia l'ombrello: la signora dice che è un segno e lascia la tribuna di {A} per sempre."],
        ferito: ["La signora apre di scatto l'ombrello per esultare: il puntale vola e buca il faro di {A}."],
        male: ["La signora chiude gli occhi e indica a caso con l'ombrello. Il pilota di {A} si fida: ghiaia, fine."]
      },
      reclamo: {
        ok: ["Pioviggina sul fascicolo: la signora ripara il commissario e lui, galante, strappa il verbale di {A}.",
          "La signora dà un colpetto d'ombrello sul tavolo: «Si vergogni!». Il commissario si vergogna: {A} è a posto."],
        perde: ["Il commissario non le restituisce l'ombrello: lei lo insegue fino in città e lascia la tribuna di {A}."],
        ferito: ["La signora disegna la traiettoria col puntale direttamente sul cofano di {A}. In scala."],
        male: ["La signora, convinta di difendere la scuderia, confessa la scorciatoia. La gara di {A} finisce qui."]
      } },
    "Il Gruppo di Famiglia in Chat": { tag: "",
      caos: {
        ok: ["Radio muta: la zia in tribuna legge il gruppo: «Box subito!» in maiuscolo. {A} richiama il pilota.",
          "Nella nebbia il cugino posta la mappa col pallino rosso: il pilota di {A} ci arriva dritto."],
        perde: ["Lo zio scrive un messaggio di politica: tutti abbandonano il gruppo e la tribuna di {A} si svuota."],
        ferito: ["Cinquecento notifiche insieme: il telefono della zia vibra giù dagli spalti e graffia il muso di {A}."],
        male: ["La zia invia al pilota un audio di quattro minuti: lui accosta per ascoltarlo tutto. Gara di {A} finita."]
      },
      reclamo: {
        ok: ["Il gruppo manda ai commissari centoventi buongiorni con le rose. Stremati, assolvono {A} in blocco.",
          "La cugina trova in chat la foto del mezzo regolare di {A}, sfocata ma sacra. I commissari approvano."],
        perde: ["Qualcuno aggiunge i commissari al gruppo: la zia abbandona chat e tribuna. {A} resta senza tifo."],
        ferito: ["Il nonno mostra il telefono al commissario e lo fa cadere sul cofano di {A}: un bel segno."],
        male: ["Lo zio posta in chat «Il trucco ha funzionato!». Il commissario è nel gruppo: {A} è fuori gara."]
      } },
    "La Pescivendola del Mercato": { tag: "r",
      caos: {
        ok: ["Radio muta: la pescivendola grida «Frena, bello!» più forte dei motori e il pilota di {A} frena in tempo.",
          "Un pallone in pista: la pescivendola lo annuncia come un tonno appena arrivato e l'auto di {A} lo scansa."],
        perde: ["Arriva il carico di vongole: la pescivendola molla gli spalti e {A} per sempre. Gli affari sono affari."],
        ferito: ["La pescivendola sbatte la cassetta sulla rete: una grandinata di ghiaccio tritato bozza il cofano di {A}."],
        male: ["«Tutto al fresco, subito!», strilla la pescivendola. Il pilota di {A} va all'ombra e la gara finisce lì."]
      },
      reclamo: {
        ok: ["La pescivendola regala al commissario due orate già pulite: lui pensa alla cena e la scuderia di {A} è salva.",
          "«A me non la racconti!» Il commissario, sgridato come al mercato, chiede scusa e assolve {A}."],
        perde: ["Il commissario contesta la freschezza del pesce: lei se ne va sdegnata dal Gran Premio. {A} annusa e tace."],
        ferito: ["Per spiegare la sbandata lancia un'anguilla sul cofano di {A} e la riprende con l'uncino: che righe."],
        male: ["La pescivendola strilla indicando la macchina: «Trucco fresco di stamattina!». Bandiera nera per {A}."]
      } },
    "La Scuola di Ballo": { tag: "",
      caos: {
        ok: ["Nebbia: il trenino della scuola di ballo indica la curva col bacino: il pilota di {A} la imbocca.",
          "Parte l'inno per sbaglio: i ballerini danzano a tempo il verde e il pilota di {A} scatta sul tre."],
        perde: ["In tribuna parte un liscio dalla balera vicina. La scuola di ballo di {A} ci va e non torna più."],
        ferito: ["Il casqué finale alla rete fa volare una scarpetta che scheggia il fanale della macchina di {A}."],
        male: ["I ballerini chiamano «un passo indietro». Il pilota di {A} fa retromarcia fino ai box. Fine gara."]
      },
      reclamo: {
        ok: ["La maestra di ballo invita il commissario a un valzer: al terzo giro di pista lui ha dimenticato {A}.",
          "Venti ballerini fanno la riverenza insieme. Il commissario si sente re e concede la grazia a {A}."],
        perde: ["Il commissario pesta un piede alla ballerina. La scuola di {A} si ritira per motivi di callo."],
        ferito: ["Un salto di prova davanti ai commissari: un tacco atterra sulla portiera di {A} e lascia il timbro."],
        male: ["La scuola rifà in coreografia la mossa vietata di {A}, passo per passo. Il commissario applaude e squalifica."]
      } },
    "Il Fotografo delle Cerimonie": { tag: "",
      caos: {
        ok: ["Nel caos il fotografo alza il cartello «SORRIDI QUI» sul lato libero: il pilota di {A} ci va, in posa.",
          "Dal teleobiettivo il fotografo scorge la fila di anatre dietro la curva e fa segno al pilota di {A}."],
        perde: ["Il fotografo ha un battesimo col pranzo pagato: smonta il cavalletto e saluta {A} per sempre."],
        ferito: ["Il cavalletto si ribalta dalla tribuna sul cofano di {A}. La foto, però, è venuta benissimo."],
        male: ["«Più indietro, ancora più indietro!», chiede il fotografo. L'auto di {A} finisce nel fosso: fine."]
      },
      reclamo: {
        ok: ["Il fotografo ha lo scatto preciso: l'auto di {A} in regola, col commissario pure bello. Lui ne vuole copia.",
          "Il fotografo ritocca la foto del commissario e gli ridà i capelli. Lui, commosso, archivia tutto per {A}."],
        perde: ["La commissaria lo ingaggia per le sue terze nozze: partono per i sopralluoghi. {A} resta senza foto."],
        ferito: ["Per la foto di gruppo coi commissari, tutti si siedono sull'auto di {A}: il cofano si imbarca."],
        male: ["Il fotografo consegna l'album completo: a pagina tre si vede il trucco di {A}. Squalifica."]
      } },
    "La Cassiera del Supermercato": { tag: "",
      caos: {
        ok: ["La radio salta: la cassiera chiama «{A} alla cassa tre!» dal megafono e il pilota rientra di corsa.",
          "Coriandoli e confusione: la cassiera fa «bip» a ogni curva giusta e il pilota di {A} va sicuro."],
        perde: ["Il direttore la richiama: «Serve un cambio in cassa!». Addio tribuna di {A}, per sempre."],
        ferito: ["La cassiera lancia al pilota un resto in monete: crepano il parabrezza della macchina di {A}."],
        male: ["La cassiera annuncia «La cassa chiude!». Il pilota di {A}, obbediente, si ferma e fa la fila."]
      },
      reclamo: {
        ok: ["«Ha lo scontrino? Senza non accetto reclami», dice la cassiera. I commissari non ce l'hanno: {A} passa.",
          "La cassiera dà al commissario i bollini per la padella. Lui, felice, strappa il verbale di {A}."],
        perde: ["Il commissario chiede due buste, non le paga: la cassiera se ne va infuriata e molla {A}."],
        ferito: ["La cassiera sbatte il timbro «scaduto» sul cofano di {A} per far vedere come si fa."],
        male: ["La cassiera passa al lettore il pezzo di {A}: «bip», risulta contraffatto. La gara finisce qui."]
      } },
    "Il Bagnino in Trasferta": { tag: "",
      caos: {
        ok: ["Il bagnino fischia dagli spalti e segnala l'olio come fosse uno squalo: il pilota di {A} lo schiva.",
          "Nebbia: dal trespolo il bagnino scruta come al largo, grida «Boa a sinistra!» e l'auto di {A} ci gira attorno."],
        perde: ["Il bagnino si accorge che è alta marea, infila le infradito e torna al mare per sempre. Addio, {A}."],
        ferito: ["Il bagnino lancia il salvagente per indicare la direzione e porta via lo specchietto di {A}."],
        male: ["Fischietto e bandiera rossa: vietato proseguire. Il pilota di {A} obbedisce e la gara finisce lì."]
      },
      reclamo: {
        ok: ["Il bagnino si presenta abbronzato e solenne: «Ero di vedetta». Gli credono tutti e la scuderia di {A} è salva.",
          "Il commissario ha paura dell'acqua: il bagnino gli promette lezioni di nuoto e {A} ne esce a galla."],
        perde: ["La commissaria gli chiede di spalmarle la crema e lo assume nella sua piscina. {A} resta senza bagnino."],
        ferito: ["Il bagnino salta giù dalla rete con le pinne, atterra male e la pinna graffia tutta la fiancata di {A}."],
        male: ["«Ho visto bene: andava dove non si tocca», depone il bagnino. La scuderia di {A} è squalificata."]
      } },
    "La Squadra di Bocce": { tag: "",
      caos: {
        ok: ["Un pallone rotola sulla pista: il pensionato delle bocce avvisa «Si ferma a due metri». {A} passa.",
          "La nebbia non conta: i vecchi delle bocce misurano la curva a occhio e la gridano al pilota di {A}."],
        perde: ["Al bar del circuito c'è un campo da bocce libero. La squadra di {A} se ne va e non torna."],
        ferito: ["Una boccia scappa dal sacchetto, rotola giù dagli spalti e bozza la portiera della macchina di {A}."],
        male: ["I bocciofili gridano «Fermi, si misura!». Il pilota di {A} resta immobile fino a sera. Fine."]
      },
      reclamo: {
        ok: ["La squadra tira fuori il metro a nastro e misura la distanza: {A} è in regola di un dito.",
          "Il capitano delle bocce discute due ore il punto. I commissari, esausti, danno ragione a {A}."],
        perde: ["Il commissario chiama il pallino «biglia»: la squadra di bocce si offende e lascia {A} per sempre."],
        ferito: ["Il capitano appoggia il sacchetto di bocce sul cofano di {A}: resta una fila di tre conche."],
        male: ["Il capitano ammette che {A} ha spostato la boccia. Nel senso di tutta la macchina. Bandiera nera."]
      } },
    "Il Prof di Ginnastica": { tag: "",
      caos: {
        ok: ["Caos totale. Il prof fischia e urla «In fila per altezza!»: perfino le anatre obbediscono e {A} passa.",
          "Il pilota di {A} si appisola dietro la macchina di sicurezza: il prof fischia e lui scatta in tempo."],
        perde: ["Il prof si ricorda che oggi è il suo giorno libero: intasca il fischietto e da {A} non torna più."],
        ferito: ["Il prof lancia la palla medica per svegliare tutti: atterra sul cofano di {A} e ci resta il calco."],
        male: ["«Dieci giri di corsa a piedi!», urla il prof. Il pilota scende a farli e la gara di {A} finisce."]
      },
      reclamo: {
        ok: ["Il prof fischia e il commissario scatta sull'attenti come a scuola. Alla nota sul registro, assolve {A}.",
          "Il prof fa toccare le punte dei piedi ai commissari. Restano piegati e firmano tutto ciò che vuole {A}."],
        perde: ["Il commissario saltava sempre ginnastica: il prof lo porta a correre fino in montagna. Ciao, {A}."],
        ferito: ["Il prof mostra la derapata facendo la ruota sul cofano di {A}. Voto dieci, cofano quattro."],
        male: ["Il prof mette il voto anche alla manovra: «Fallosa, da squalifica». E i commissari copiano: {A} fuori."]
      } },
    "Il Fischio della Zia": { tag: "r",
      caos: {
        ok: ["La zia infila due dita in bocca: pubblico, anatre e rivali si immobilizzano. {A} passa. ¦ Zia.",
          "Radio muta: la zia fischia tre volte dal tetto del box e il pilota di {A} capisce «rientra ora»."],
        perde: ["La zia fischia troppo forte, resta senza fiato e giura: mai più corse. {A} le manda un bacio."],
        ferito: ["Il fischio della zia incrina lo specchietto dell'auto di {A} da parte a parte. La zia dice: era vecchio."],
        male: ["Il pilota di {A} riconosce il fischio della cena di quand'era piccolo e torna a casa. Gara finita."]
      },
      reclamo: {
        ok: ["Al fischio della zia il commissario scatta in piedi, per abitudine da bambino, e assolve {A}.",
          "La zia fischia ogni volta che il commissario apre bocca. Lui rinuncia e {A} vince il caso."],
        perde: ["La zia viene bandita dal circuito per disturbo alla quiete. Fischia ancora dal parcheggio. Addio, {A}."],
        ferito: ["La zia fischia dal cofano di {A}, per farsi sentire meglio: restano i segni dei tacchi."],
        male: ["La zia fischia in faccia al commissario capo: lui, con le orecchie che ronzano, squalifica {A}."]
      } },
    "Il Bambino sulle Spalle": { tag: "",
      caos: {
        ok: ["Dalle spalle del papà il bimbo vede oltre la nebbia: «Curva! E c'è il gelataio!» {A} si fida di tutte e due.",
          "Il bambino punta il palloncino rosso come un faro: il pilota di {A} lo segue fuori dalla confusione."],
        perde: ["Il bambino ha sonno. Il papà lo porta via dalla tribuna e {A} perde il suo tifoso per sempre."],
        ferito: ["Il bambino lascia cadere lo zucchero filato, che si incolla al fanale della macchina di {A}."],
        male: ["Il bambino strilla «Pipì!». Il pilota di {A} crede a un guasto, accosta e spegne il motore."]
      },
      reclamo: {
        ok: ["Il bambino offre al commissario mezzo lecca-lecca e gli dice «fai pace». Grazia subito per {A}.",
          "Sulle spalle, il bambino domanda al commissario «Perché?» trentasette volte. Lui si arrende e assolve {A}."],
        perde: ["Il commissario fa le boccacce al bambino, che scoppia in pianto. Famiglia via, niente tifo per {A}."],
        ferito: ["Il bambino attacca un adesivo gigante del dinosauro sul cofano di {A} e tira via la vernice."],
        male: ["Il bambino dice sincero: «L'ha fatto apposta, ho visto!». La gara di {A} finisce qui, tra i pianti di tutti."]
      } },
    "Il Tifoso di un Altro Sport": { tag: "",
      caos: {
        ok: ["Pallone in pista: il tifoso urla «Passa, passa!», un meccanico lo calcia via e l'auto di {A} è libera.",
          "Il tifoso urla «Fuorigioco!» vedendo un ingorgo: il pilota di {A}, per scrupolo, gira largo e lo evita."],
        perde: ["Il tifoso scopre che da qualche parte gioca la sua squadra di bocce, saluta {A} e se ne va per sempre."],
        ferito: ["Il tifoso esulta per un canestro alla radiolina e scaglia il dito di gommapiuma sul tergicristallo di {A}."],
        male: ["Il tifoso grida «Tempo!» con le mani a T. Il pilota di {A} crede sia vero, si ferma e spegne. Fine."]
      },
      reclamo: {
        ok: ["Il tifoso spiega ai commissari che a pallanuoto quella è regolarissima. Ne discutono un'ora e scordano {A}.",
          "Il commissario tifa la sua stessa squadra di curling: abbraccio tra le scope e scuderia di {A} salva."],
        perde: ["Il commissario chiama il badminton «palla con le piume»: il tifoso se ne va offeso, e {A} lo saluta."],
        ferito: ["Il tifoso mima l'azione con la mazza da golf che ha nello zaino e lascia una buca sul cofano di {A}."],
        male: ["«Secondo me era fallo», dichiara convinto il tifoso, senza sapere di che. Gara di {A} finita."]
      } },
    "La Signora col Ventaglio": { tag: "s",
      caos: {
        ok: ["Nella nebbia si vede solo il ventaglio rosso che sbatte davanti alla curva: il pilota di {A} la prende bene.",
          "Radio guasta: la signora dà gli ordini a colpi di ventaglio e il pilota di {A} li capisce al volo."],
        perde: ["Il ventaglio si sfascia: la signora, senza aria, lascia la tribuna di {A} e va al mare."],
        ferito: ["Il ventaglio le scappa di mano, vola in pista come un piccione e riga il tettuccio di {A}."],
        male: ["La signora chiude il ventaglio di scatto: il pilota di {A} lo prende per bandiera rossa. Fine."]
      },
      reclamo: {
        ok: ["La signora fa aria al commissario accaldato. Lui, grato, soffia via il verbale di {A} con un sorriso.",
          "La signora bisbiglia dietro il ventaglio un pettegolezzo così bello che il commissario scorda il caso di {A}."],
        perde: ["Il commissario le chiede di chiudere il ventaglio: offesa mortale, addio per sempre alla tribuna di {A}."],
        ferito: ["Per protesta la signora dà una ventagliata all'ala di {A}: adesso pende come un ventaglio rotto."],
        male: ["La signora, per difendere {A}, sventola il regolamento proprio alla pagina che condanna. Squalifica."]
      } },
    "Il Signore col Giornale": { tag: "s",
      caos: {
        ok: ["Coriandoli e sole negli occhi: il signore alza il titolone «CURVA CHIUSA» e il pilota di {A} frena in tempo.",
          "Telone volato in pista: il signore l'aveva letto nel meteo, indica il lato libero e l'auto di {A} passa."],
        perde: ["Finito il cruciverba, il signore non ha altri motivi per restare: piega il giornale e lascia {A}."],
        ferito: ["Il giornale vola via e si spalma sul parabrezza di {A}: il pilota strofina il muro alla cieca."],
        male: ["Il signore legge forte l'oroscopo: «Oggi meglio fermarsi». Il pilota di {A} ci crede e va a casa. Fine."]
      },
      reclamo: {
        ok: ["Il commissario è fermo sul tre verticale: il signore gli soffia la parola e la scuderia di {A} è salva.",
          "Abbassa il giornale, dice «Non è successo niente», lo rialza. Tanta calma convince tutti: {A} è a posto."],
        perde: ["Il commissario gli sporca la pagina sportiva di caffè: lui si alza offeso e abbandona {A} per sempre."],
        ferito: ["Per prendere appunti il signore usa il cofano di {A} come tavolino e calca la penna fino al ferro."],
        male: ["Il signore ritaglia la foto di oggi per il commissario: il trucco di {A} è in prima pagina. Fuori."]
      } },
    "Quello col Biglietto Omaggio": { tag: "",
      caos: {
        ok: ["Quello dell'omaggio non doveva esserci: grida «È a destra!» perché cerca il bagno, e la macchina di {A} passa.",
          "Quello dell'omaggio fissa il maxischermo: «C'è olio in curva!». {A} avverte il pilota in tempo."],
        perde: ["Quello dell'omaggio scopre che al circuito accanto regalano il buffet. Saluta {A} e non torna più. ¦ Gratis è gratis."],
        ferito: ["Per acchiappare un gadget si sporge e gli cade la borraccia omaggio: bozza il paraurti di {A}."],
        male: ["«Omaggio!» grida, indicando l'uscita: il pilota di {A}, curioso, entra nel parcheggio e resta lì."]
      },
      reclamo: {
        ok: ["Quello dell'omaggio ha visto la gara gratis, non ha motivo di mentire: il commissario gli crede e libera {A}.",
          "Quello dell'omaggio regala un biglietto al commissario, che molla tutto per andare a sedersi. {A} è a posto."],
        perde: ["Il commissario gli fa pagare la multa del parcheggio: se ne va per sempre, lasciando la tribuna di {A}."],
        ferito: ["Quello dell'omaggio fa il buffet gratis sulla macchina di {A}: tre teglie roventi, tre aloni sul cofano."],
        male: ["Pur di farsi notare racconta il trucco di {A}, e i dettagli li aggiunge in omaggio. Bandiera nera."]
      } },
    "Il Ragazzo delle Bibite": { tag: "",
      caos: {
        ok: ["Radio rotta: il ragazzo strilla il messaggio come fosse «aranciata!» e il pilota di {A} lo sente benissimo.",
          "Nebbia: il ragazzo conosce ogni gradino, corre in cima e urla al pilota di {A} dov'è la curva."],
        perde: ["Finite le bibite, finito il turno: il ragazzo conta gli spicci e lascia la tribuna di {A} per sempre."],
        ferito: ["Il ragazzo inciampa e una lattina agitata decolla: centra il faro di {A} e lo innaffia."],
        male: ["«Gratis!», grida per sbaglio. Il pilota di {A} si ferma per l'aranciata e non riparte più: finita."]
      },
      reclamo: {
        ok: ["Fa caldo: il ragazzo offre al commissario l'ultima granita. Con la lingua blu, lui assolve {A}.",
          "Il ragazzo giura: «Alle tre e cinque erano in regola, mi hanno dato pure il resto». {A} è fuori guai."],
        perde: ["Il commissario gli chiede la licenza: il ragazzo schizza via con la cassetta. {A} resta a bocca asciutta."],
        ferito: ["Il ragazzo posa la cassetta di bottiglie sul cofano di {A} per testimoniare a due mani. La lamiera non regge."],
        male: ["La gazzosa agitata esplode sul verbale e sui baffi del commissario capo: {A} va a casa."]
      } },
    "La Coppia in Viaggio di Nozze": { tag: "",
      caos: {
        ok: ["Nebbia: la sposa lancia il riso avanzato solo in curva e il pilota di {A} segue la scia bianca.",
          "Radio muta: i due gridano insieme «Sì, lo voglio!» e la macchina di {A} rientra ai box al volo."],
        perde: ["Gli sposi ricordano che il volo per le Maldive parte fra un'ora. Ciao tribuna di {A}, per sempre."],
        ferito: ["I barattoli della luna di miele, lanciati per festa, volano sul cofano di {A}: che bozzi."],
        male: ["Gli sposi lanciano il bouquet: il pilota di {A} lo vuole prendere, molla il volante e finisce nel prato."]
      },
      reclamo: {
        ok: ["Gli sposi si guardano così innamorati che il commissario ripensa a sua moglie e perdona {A}.",
          "La coppia regala al commissario le bomboniere. Lui conta i confetti, perde il filo e {A} è fuori guai."],
        perde: ["Gli sposi litigano su chi tifa di più {A}: lui parte per i monti, lei per il mare. Tribuna vuota."],
        ferito: ["La coppia scrive «Viva gli sposi» sul cofano di {A} col rossetto: non va più via."],
        male: ["La sposa giura solennemente la verità, tutta: il trucco di {A} compreso. Gara finita."]
      } },
    "Il Turista con la Cartina": { tag: "",
      caos: {
        ok: ["Il turista legge la cartina al contrario e urla «Chiuso di là!»: il pilota di {A} gira e schiva il mucchio.",
          "Il turista chiede la strada agitando la mappa rossa: nella nebbia è l'unico segno, e {A} trova la curva."],
        perde: ["Il turista scopre che il museo è in un'altra città, piega la cartina e parte. {A} non lo rivedrà."],
        ferito: ["La cartina gigante si apre al vento e frusta l'auto di {A}: l'antenna resta a zigzag."],
        male: ["Il turista indica «di là» col tono sicuro. Il pilota di {A} va di là: era il parcheggio. Fine."]
      },
      reclamo: {
        ok: ["Il turista non capisce le domande e sorride: «Molto bello, bravo!». Lusingati, i commissari assolvono {A}.",
          "Il turista ha filmato tutto per sbaglio mentre cercava il bagno: l'auto di {A} è in regola. ¦ Il bagno mai trovato."],
        perde: ["Il commissario si offre di fargli da guida e partono a vedere le fontane. {A} resta senza tifoso."],
        ferito: ["Il turista apre la cartina sul cofano di {A} e cerchia il punto col pennarello, calcando parecchio."],
        male: ["Nel filmino delle vacanze si vede benissimo la scorciatoia. Il turista lo mostra fiero: {A} fuori."]
      } },
    "Il Cognato col Cappellino": { tag: "",
      caos: {
        ok: ["Il cognato, convinto di sapere tutto, dice «passa a sinistra». Per una volta ha ragione: {A} non ci crede.",
          "Al cognato vola il cappellino in pista: il pilota di {A} lo evita di un filo e trova il varco. ¦ Grazie, cognato."],
        perde: ["Il cognato trova lì un venditore di cappellini migliori, se ne va e lascia la tribuna di {A}."],
        ferito: ["Il cognato spiega dalla rete «come si fa», il pilota di {A} si gira e striscia la fiancata."],
        male: ["Il cognato giura che c'è una scorciatoia. Il pilota di {A} la prende: finisce nel campo di zucchine."]
      },
      reclamo: {
        ok: ["Il cognato parla ai commissari di calcio, meteo e tasse: per non ascoltarlo assolvono {A}.",
          "«Conosco uno che conosce uno», dice il cognato. Nessuno sa chi, ma i commissari lasciano stare {A}."],
        perde: ["Il cognato scommette di stare zitto un anno: per riuscirci lascia la tribuna di {A} e si chiude in garage."],
        ferito: ["Il cognato si siede sul cofano di {A} per «ragionare con calma»: sfondato il centro."],
        male: ["Il cognato vuole fare lo spiritoso: «Tranquilli, barava meglio l'anno scorso!». Bandiera nera a {A}."]
      } },
    "La Bisnonna con l'Uncinetto": { tag: "s",
      caos: {
        ok: ["Un cane corre in pista: la bisnonna fa dondolare il gomitolo alla rete, lui accorre e {A} passa.",
          "Nella nebbia la bisnonna stende la coperta a quadri fucsia sulla rete: il pilota di {A} ci si orienta."],
        perde: ["La bisnonna finisce il centrino: missione compiuta, si fa portare a casa e da {A} non torna più."],
        ferito: ["Il gomitolo scappa dagli spalti e il filo si porta via lo specchietto di {A}. Punto tirato."],
        male: ["Il gomitolo rotola in pista, il filo si avvolge alla ruota e l'auto di {A} resta un centrino. Fine."]
      },
      reclamo: {
        ok: ["La bisnonna regala al commissario un copriorecchie di lana. Lui non sente più accuse e {A} è a posto.",
          "La bisnonna: «Ho contato i punti, dodici a giro, sempre uguali». La scuderia di {A} è in regola."],
        perde: ["La bisnonna si addormenta mentre testimonia: i nipoti la portano a casa e non torna più. {A} saluta."],
        ferito: ["La bisnonna punta l'uncinetto sul cofano di {A} per mostrare dov'era: resta un bel ricamo."],
        male: ["«Il pezzo truccato? L'ho fasciato io di lana», si vanta la bisnonna. {A} va a casa."]
      } },
    "Il Pensionato con la Radiolina": { tag: "",
      caos: {
        ok: ["La radio della squadra muore: il pensionato presta a {A} la sua, con la molletta sull'antenna. Va meglio.",
          "La radiolina gracchia «pioggia in curva tre»: il pensionato lo ripete e la macchina di {A} rallenta in tempo."],
        perde: ["Finiscono le pile. Il pensionato va a comprarle al paese e la tribuna di {A} non lo rivede più."],
        ferito: ["Il pensionato lascia la radiolina a tutto volume: il pilota di {A} sbanda e tocca il guardrail."],
        male: ["La radiolina trasmette «rientrare subito»: era la partita. Il pilota di {A} va ai box e accende il televisore."]
      },
      reclamo: {
        ok: ["Il pensionato accende la partita davanti al commissario: rigore, gol, abbracci, caso di {A} dimenticato.",
          "Il pensionato: «Dal 1983 mai un trucco». Il commissario, nato nell'83, crede a {A} come a un nonno."],
        perde: ["Il commissario gli spegne la radio nell'ultimo minuto: il pensionato si ritira per sempre da {A}."],
        ferito: ["Il pensionato batte il bastone sul cofano di {A} a tempo di liscio: restano le tacche."],
        male: ["Il pensionato alza la radiolina: c'è il cugino in diretta che racconta il trucco di {A}. Bandiera nera."]
      } },
    "Quello che Dorme in Tribuna": { tag: "s",
      caos: {
        ok: ["Il dormiglione urla «Attenzione!», ma sognava. Il pilota di {A} frena e schiva il cartellone vero.",
          "Nel caos il dormiglione russa a ritmo regolare: il pilota di {A} si calma e ne esce senza errori."],
        perde: ["Il dormiglione si sveglia, chiede che sport sia, ci pensa e va a dormire a casa sua. {A} non lo rivedrà."],
        ferito: ["Il dormiglione si gira e il termos rotola giù dagli spalti: bella botta sul parafango di {A}."],
        male: ["Il dormiglione parla nel sonno: «Spegni, è domenica». Il pilota di {A} spegne e si appisola nella ghiaia."]
      },
      reclamo: {
        ok: ["Il commissario scuote il dormiglione: «Visto niente?». «Niente di niente.» Unico testimone: {A} è a posto.",
          "Il dormiglione sbadiglia ai commissari, che crollano uno dopo l'altro. La scuderia di {A} l'ha scampata."],
        perde: ["Il commissario urla «Sveglia!»: il dormiglione si offende, prende il cuscino e lascia {A} per sempre."],
        ferito: ["Durante l'interrogatorio il dormiglione si sdraia sul cofano di {A}. Resta la sagoma."],
        male: ["Mezzo addormentato risponde «sì, sì» a ogni domanda, anche «avete barato?». {A} torna a casa."]
      } },
    "Il Cane del Vicino": { tag: "",
      caos: {
        ok: ["Radio muta: il cane del vicino abbaia due volte dalla rete e il pilota di {A} capisce «rientra».",
          "Nella nebbia il cane ulula sempre in curva: il pilota di {A} gira a orecchio e la fa perfetta."],
        perde: ["Il cane sente la voce del padrone che apre una scatoletta e scappa a casa. Non tornerà da {A}."],
        ferito: ["Il cane abbaia a tutto fiato dalla rete: il pilota di {A} si volta e ci lascia uno specchietto."],
        male: ["Il cane si addormenta col muso sul cartello «STOP». Il pilota di {A} obbedisce: gara finita."]
      },
      reclamo: {
        ok: ["Il cane porta al commissario la sua stessa ciabatta. Lui è così felice che assolve {A} scodinzolando.",
          "Il cane si butta a pancia in su: il commissario lo gratta per dieci minuti e scorda il verbale di {A}."],
        perde: ["Il commissario gli dà un biscotto e il cane cambia padrone. Addio al tifoso a quattro zampe di {A}."],
        ferito: ["Il cane salta sul cofano di {A} per salutare il commissario: restano graffi a forma di unghie."],
        male: ["Il cane scava davanti a tutti e disseppellisce il pezzo irregolare di {A}. Bandiera nera."]
      } },
    "La Bimba col Disegno": { tag: "",
      caos: {
        ok: ["La bimba alza il disegno: un'anatra enorme. Il pilota di {A} rallenta, ed ecco le anatre dietro la curva.",
          "Nella nebbia il suo sole giallo fosforescente brilla sugli spalti e l'auto di {A} punta dritta lì."],
        perde: ["La bimba scopre i cavalli, strappa il poster e passa all'ippica per sempre. {A} ci resta male."],
        ferito: ["La bimba lancia il barattolo dei pennarelli per la gioia: il parabrezza di {A} è scheggiato."],
        male: ["La bimba saluta col suo «STOP» a cuoricini. Il pilota di {A} non sa dirle di no e resta fermo."]
      },
      reclamo: {
        ok: ["La bimba regala al commissario un ritratto con la corona. Lui si scioglie: la scuderia di {A} è salva.",
          "Nel disegno l'auto di {A} è dentro la riga e ha pure le ali. Il commissario lo appende e chiude tutto."],
        perde: ["La mamma vede l'ora del bagnetto: la bimba lascia gli spalti e non torna. {A} appende il disegno."],
        ferito: ["La bimba firma l'auto di {A} per farla riconoscere ai giudici. Con un sasso appuntito."],
        male: ["La bimba disegna tutto quello che vede: anche il trucco. Il commissario guarda e squalifica {A}."]
      } },
    "Il Cantautore di Paese": { tag: "",
      caos: {
        ok: ["La radio tace: il cantautore canta «frena a centooo» in rima baciata e il pilota di {A} obbedisce.",
          "Il cantautore intona la sagra del carciofo: per scappare il pilota di {A} trova un varco che non c'era."],
        perde: ["Lo ingaggiano per la sagra della castagna. Il cantautore saluta {A} con un accordo e parte."],
        ferito: ["Si rompe la corda del mi e schizza sul fanale di {A}: scheggiato, ma con un bel suono."],
        male: ["Il cantautore attacca un pezzo tristissimo: il pilota di {A} si ferma a piangere sul volante. Fine."]
      },
      reclamo: {
        ok: ["Il cantautore compone sul momento «Il commissario dal cuore d'oro». Lui non può più smentire e assolve {A}.",
          "Canta la difesa di {A} in 14 strofe. Alla terza il commissario firma pur di non sentire la quarta."],
        perde: ["Il commissario gli sequestra la chitarra: il cantautore va a scriverci un disco triste e molla {A}."],
        ferito: ["Il cantautore appoggia la chitarra sul cofano di {A} per accordarla: la fibbia scrive un lungo graffio."],
        male: ["La sua canzone s'intitola «Il trucco di {A}». Il commissario chiede il bis, poi la bandiera nera."]
      } },
    "Il Venditore di Cocco": { tag: "",
      caos: {
        ok: ["Il venditore grida «Cocco bello, a destra!» con la sua voce da spiaggia e l'auto di {A} schiva il mucchio.",
          "Radio muta: il venditore batte due gusci di cocco, uno per destra e due per sinistra. {A} passa."],
        perde: ["In tribuna nessuno compra: il venditore si carica il secchio e torna in spiaggia per sempre. Ciao, {A}."],
        ferito: ["Un cocco intero rotola giù dalla tribuna e prende in pieno il muso di {A}."],
        male: ["Il secchio si rovescia, l'acqua del cocco cola in pista: l'auto di {A} pattina fino alla ghiaia. Fine."]
      },
      reclamo: {
        ok: ["Una fetta di cocco al commissario accaldato: lui rinasce, dice che va tutto bene e {A} esulta.",
          "Il venditore conta il tempo a fette: «tre cocchi a giro, sempre». La scuderia di {A} risulta in regola."],
        perde: ["Il commissario non paga il cocco: il venditore lo insegue fino al parcheggio e lascia {A} per sempre."],
        ferito: ["Il venditore spacca il cocco sul cofano di {A} per offrirne a tutti. Il cocco resiste, il cofano no."],
        male: ["Nel secchio del cocco i commissari trovano il pezzo irregolare di {A}, tenuto al fresco. Fuori."]
      } },
    "Quello col Cappello da Cowboy": { tag: "",
      caos: {
        ok: ["Anatre in pista: il cowboy fischia dalla rete, le anatre si spostano come mucche e {A} passa.",
          "Nella nebbia il suo cappellone bianco si vede a un chilometro: il pilota di {A} lo usa come bussola."],
        perde: ["Il cowboy sente nitrire al maneggio vicino, monta a cavallo e lascia la tribuna di {A}. ¦ Yee-haw."],
        ferito: ["Il cowboy rotea un lazo di festa, aggancia l'antenna di {A} e se la porta via."],
        male: ["Il cowboy grida «Whoooa!»: il pilota di {A} tira le redini, cioè il freno a mano, e non riparte. Fine."]
      },
      reclamo: {
        ok: ["Il cowboy entra lento alla rete, si toglie il cappello e dice «Signori». I commissari lasciano {A} in pace.",
          "Il cowboy mostra il distintivo di carnevale: il commissario dice «agli ordini, sceriffo» e lascia {A}."],
        perde: ["Il commissario gli dice che il cappello è finto. Il cowboy, ferito nell'orgoglio, lascia {A}."],
        ferito: ["Il cowboy appoggia lo stivale con lo sperone sul cofano di {A}: un solco a stella."],
        male: ["Il cowboy giura da uomo d'onore di dire il vero, e il vero è che {A} ha barato. Gara finita."]
      } },
    "Il Collega d'Ufficio": { tag: "",
      caos: {
        ok: ["Caos in pista: il collega scrive «URGENTE, GIRA A SINISTRA» su un foglio grande e l'auto di {A} esegue.",
          "Parte l'inno per sbaglio: il collega continua a parlare di bilanci e il pilota di {A}, per scappare, vola."],
        perde: ["Gli arriva una mail del capo: corre in ufficio di domenica e in tribuna non torna mai più. {A} capisce."],
        ferito: ["Il collega agita il portatile per farsi notare: gli sfugge e riga il parabrezza di {A}."],
        male: ["«Ricordati la scadenza di lunedì!», urla il collega. Il pilota si blocca dall'ansia: {A} saluta la gara."]
      },
      reclamo: {
        ok: ["Il collega tira fuori un grafico a torta sull'innocenza della scuderia. Nessuno lo capisce: {A} passa.",
          "Il collega convoca i commissari in riunione. Dopo due ore firmano qualsiasi cosa pur di uscire: {A} è a posto."],
        perde: ["Il commissario è il suo capo in persona: il collega, in teoria malato, fugge e molla {A}."],
        ferito: ["Il collega proietta le prove sul cofano di {A} e fissa il telo col nastro da pacchi: via la vernice."],
        male: ["«Bara anche alle pause caffè», depone il collega per farsi una risata. Nessuno ride: {A} fuori."]
      } },
    "Il Vicino del Piano di Sopra": { tag: "",
      caos: {
        ok: ["Il vicino batte la scopa sulla ringhiera, come a casa: il pilota di {A} si riscuote e schiva l'ombrellone.",
          "Il vicino riconosce il motore di {A} come le lavatrici di notte: «Eccolo, sta passando a sinistra!»"],
        perde: ["Il vicino si lamenta del frastuono, va a casa a mettere i tappi e per {A} non tifa mai più."],
        ferito: ["Il vicino scuote la tovaglia dagli spalti: briciole sul parabrezza e la macchina di {A} tocca il muro."],
        male: ["Il vicino urla «Silenzio, si dorme!». Il pilota di {A} spegne il motore e va a letto: gara finita."]
      },
      reclamo: {
        ok: ["Il vicino porta il verbale del condominio: il commissario lo legge, si appisola e {A} la fa franca.",
          "«Conosco i rumori di {A}: mai un trucco, solo musica alta.» Il commissario ha di peggio di sopra e ci crede."],
        perde: ["Il commissario parcheggia nel posto del vicino, che va a fare ricorso e non torna più da {A}."],
        ferito: ["Il vicino fa cadere il vaso di gerani dalla tribuna sul cofano di {A}: ammaccato e profumato."],
        male: ["Il vicino aspettava da anni: racconta il trucco di {A}, e pure chi lascia la bici sulle scale. Fine gara."]
      } }
  },

  // ---------------- quando il posto è vuoto (senza pilota al volante sale un volontario della tribuna) ----------------
  senza: {
    partenza: {
      ok: ["Manca il pilota: al volante sale un volontario della tribuna. Chiude gli occhi, e {A} è già oltre la curva. ¦ Meglio non chiedere come.",
        "Il volontario parte come al parcheggio del supermercato: piano, a finestrino giù. A {A} va benissimo.",
        "Il volontario cerca la prima per tre secondi. Davanti si aggrovigliano tutti e {A} ringrazia la lentezza.",
        "Guida chi vendeva le bibite: va piano per non rovesciarle e {A} passa la mischia senza un graffio.",
        "Il volontario insegna a scuola guida: frena col suo piede immaginario e {A} schiva tutto il mucchio."],
      ferito: ["Il volontario confonde la freccia col tergicristallo e saluta un cartellone: ora l'ala di {A} pende. ¦ Il cartellone sta bene.",
        "Il volontario parte in terza. La macchina di {A} si offende, perde un pezzo di fianco e continua.",
        "Il volontario trova il freno a mano alla prima curva: la macchina di {A} si gira e il paraurti resta storto.",
        "Il volontario parte in retromarcia, bacia il muretto e poi va: {A} corre col paraurti a penzoloni.",
        "Al verde il volontario sta ancora regolando il sedile: da dietro spingono e a {A} salta un fanale."]
    },
    sorpasso: {
      ok: ["Al volante c'è un volontario della tribuna: lampeggia, saluta, ringrazia. Il rivale si sposta e {A} esulta.",
        "Il volontario sbaglia strada, prende la curva larga e la macchina di {A} si ritrova davanti al rivale. ¦ «Tutto calcolato.»",
        "Il volontario canta a squarciagola con la radio aperta: il rivale ride, lascia un varco e {A} fa il coro.",
        "Il volontario scambia il rivale per suo cugino, accelera per salutarlo e {A} è davanti. ¦ Non era il cugino.",
        "Il volontario chiude gli occhi, dice «permesso» e li riapre davanti al rivale. {A} non fa domande."],
      ferito: ["Il volontario sorpassa guardando lo specchietto. Adesso quello di {A} è rimasto a un cartello.",
        "Il volontario passa il rivale e anche il prato: la macchina di {A} ora ha una siepe sotto e un fianco rigato.",
        "Nel sorpasso il volontario dà un bacetto al muretto: la macchina di {A} va avanti con l'ala di traverso.",
        "Il volontario sorpassa come col carrello della spesa: di spigolo. La fiancata di {A} ora ha una riga.",
        "Il volontario mette la freccia con tanta foga che la leva gli resta in mano: {A} avanza, ma a pezzi."],
      male: ["Il volontario scala tre marce insieme e il cambio dice basta. La gara di {A} finisce qui.",
        "Il volontario si volta a salutare la moglie in tribuna: ghiaia fino alle portiere. Fine della gara per {A}. ¦ La moglie ha salutato.",
        "Il volontario passa all'esterno e trova il parcheggio. La gara di {A} si chiude in doppia fila.",
        "In pieno sorpasso il volontario riconosce casa sua: esce dalla pista e va a pranzo. Gara di {A} finita.",
        "Il volontario chiude il sorpasso con un testacoda: ghiaia, silenzio, carro attrezzi. Fine per {A}. ¦ Voto: otto."]
    },
    acquazzone: {
      ok: ["Piove e {A} non ha niente di speciale montato: presta il suo impermeabile alla macchina. Basta quello.",
        "Diluvia. {A} dice via radio «vai piano e guarda bene»: per una volta è il consiglio giusto.",
        "Sotto l'acquazzone la macchina di {A} è nuda e cruda, ma pesa meno di tutte e galleggia via.",
        "Piove forte: {A} apre un ombrello sul muretto e grida «coraggio!». La macchina, commossa, tiene la strada.",
        "Diluvia. La macchina di {A} non ha nulla che si inzuppi: passa tra gli spruzzi come un'anatra."],
      ferito: ["Piove a catini: la macchina di {A} pattina, bacia un cartellone e riparte col muso storto.",
        "{A} non ha niente contro la pioggia: una pozzanghera si tiene un pezzo di fondo della macchina.",
        "La macchina di {A} entra in una pozza da pesca e ne esce con un faro che guarda in alto.",
        "La macchina di {A} fa pattinaggio artistico, chiude con un inchino e ci lascia il paraurti. ¦ Sei e mezzo.",
        "Grandina: la macchina di {A} va avanti, ma adesso ha il cofano a buchini come una pallina da golf."],
      male: ["L'acqua entra dappertutto e il motore di {A} tossisce, sospira e si spegne. Gara finita. ¦ Dentro nuotava un girino.",
        "{A} aspetta sotto un ponte che spiova. Quando esce, stanno già smontando il podio. ¦ Però asciutti.",
        "La macchina di {A} scivola lentissima fino alla ghiaia, con tutto il tempo di salutare. Finita qui.",
        "La macchina di {A} si ferma in una pozza così larga che arrivano le papere. Gara finita: zona protetta.",
        "Il volante galleggia, il motore fa le bollicine: {A} chiude il Gran Premio con un asciugamano in testa."]
    },
    rettilineo: {
      ok: ["Niente accessori sulla macchina di {A}: niente che vibra, niente che vola via. Sul dritto fila liscia.",
        "{A} non ha niente di montato e tiene il fiato per tutto il rettilineo, come se servisse. Forse serve.",
        "Sul dritto la macchina di {A} si mette in scia a un rivale e si fa portare, come sul motorino dell'amico.",
        "{A} urla alla radio «più dritto di così!». Il dritto è dritto, la macchina ubbidisce e guadagna strada.",
        "La macchina di {A} non ha fronzoli: l'aria non trova niente a cui attaccarsi e la lascia andare."],
      ferito: ["A tutta velocità si stacca un pannello dalla macchina di {A}: si continua, ma fischia come una pentola.",
        "Sul rettilineo la macchina di {A} semina bulloni come briciole. Tiene, ma il cofano balla.",
        "Un sacchetto di patatine entra nella presa d'aria di {A}: adesso il motore sgranocchia e scalda.",
        "Un piccione attraversa senza guardare: salvo lui, non il faro di {A}, che ora penzola come un orecchino.",
        "La macchina di {A} va così forte che la targa vola via, e il paraurti la segue per affetto."],
      male: ["In fondo al dritto il motore di {A} fa «puf», una nuvoletta sola, educata. E la gara finisce lì.",
        "{A} dà del lei alla macchina e chiede uno sforzo. La macchina declina e si ferma sul prato per sempre.",
        "La macchina di {A} perde il cofano sul rettilineo e i commissari la fermano: bandiera nera. ¦ Il cofano ha vinto il giro veloce.",
        "A metà dritto finisce la benzina: {A} aveva fatto il pieno «a occhio». Gara finita sull'erba.",
        "La macchina di {A} tira dritto anche dove il dritto finisce: covone di paglia, e gara finita."]
    },
    pitstop: {
      ok: ["Ai box non c'è nessuno: {A} cambia le gomme in ciabatte, contando ad alta voce. Tutto a posto.",
        "{A} fa la sosta senza aiuto: quattro gomme, un pieno, una lucidata. La macchina torna nuova. ¦ E due giorni di mal di schiena.",
        "{A} chiede una mano alla scuderia accanto. Per pietà arrivano in sei e fanno un lavoro splendido.",
        "{A} recluta due passanti e un bambino: il bambino dirige, i grandi eseguono. Macchina come nuova.",
        "Sosta senza squadra: {A} fa tutto cantando la tabellina del sette. Al quarantanove la macchina è nuova."],
      ferito: ["{A} avvita ogni bullone a mano: una ruota sta più storta delle altre e la macchina ora zoppica.",
        "Senza nessuno ai box {A} riparte col cric ancora sotto: il fondo della macchina si riga per bene.",
        "{A} chiude il cofano con dentro la chiave inglese. Si riparte, con un rumorino.",
        "{A} monta la ruota al contrario, poi giusta, poi quasi: si riparte con la macchina che saltella.",
        "{A} fa il pieno, riparte di slancio e si porta dietro la pompa: ora la macchina ha un buco nel fianco."],
      male: ["{A} fa la sosta senza aiuto e monta tre gomme. La quarta rotola via, e la gara con lei.",
        "{A} cerca il tappo del serbatoio per dieci minuti. Quando lo trova hanno già smontato i semafori: gara finita.",
        "Nessuno ai box: {A} alza la macchina col cric e non sa più farla scendere. Gara finita a ruote in aria.",
        "{A} svita tutti i bulloni insieme, per fare prima. La macchina si siede per terra e la gara finisce lì.",
        "{A} legge le istruzioni del cric in tutte le lingue. Alla settima smontano le tribune: gara finita."]
    },
    guasto: {
      ok: ["Si accende una spia e {A} ci mette sopra un adesivo. La macchina, rassicurata, continua.",
        "Un rumore strano. {A} alza il volume della radio e il rumore non si sente più. ¦ Tecnica di famiglia.",
        "Fumo dal cofano: {A} apre, trova un panino dimenticato sul motore, lo toglie e si riparte.",
        "Spia rossa: {A} ordina via radio «spegni e riaccendi». La spia, confusa, sparisce. ¦ Studi informatici.",
        "Rumore misterioso: {A} chiama la mamma via radio. «È lo sportello chiuso male». Era lo sportello."],
      ferito: ["{A} stringe la vite sbagliata: la spia si spegne, ma adesso la macchina gira meglio a sinistra che a destra.",
        "Il motore batte in testa e {A} non sa a chi chiedere: si va avanti, con un «toc toc» fisso.",
        "{A} spegne la spia con un pugnetto al cruscotto. La macchina va, ma uno sportello non si chiude più.",
        "{A} ripara il tubo col nastro da pacchi: regge, ma ora il cofano resta aperto di due dita e sventola.",
        "«Sarà una cosa da niente», dice {A}. La cosa da niente fa «crac» e la macchina resta storta da un lato."],
      male: ["Il libretto dice «rivolgersi a un esperto». {A} si guarda intorno: nessuno. La gara finisce a pagina uno.",
        "{A} smonta il motore per capire. Capisce tutto, ma gli avanzano sei pezzi e la gara finisce qui.",
        "Fumo, spie, un miagolio. {A} non trova il guasto e il motore si spegne: si torna a casa a spinta.",
        "{A} ordina il pezzo di ricambio. Consegna prevista: giovedì. La gara non può aspettare: finita qui.",
        "{A} chiede al guasto di passare da solo. Il guasto non passa, il motore sì: tossisce e addio gara."]
    },
    caos: {
      ok: ["Bandiere ovunque, nessuno capisce niente. {A} nemmeno, ma sorride: e la sua macchina passa.",
        "Un cane si siede in pista davanti alla macchina di {A}. Si aspetta. Gli altri hanno sbagliato curva.",
        "La nebbia copre tutto. In tribuna nessuno chiama {A}, ma la macchina è già rivolta dalla parte giusta.",
        "Cade un divano da un camion, gli altri si fermano a provarlo: la macchina di {A} passa di lato. ¦ Comodo.",
        "La banda attraversa la pista per sbaglio. La macchina di {A} si accoda al trombone ed esce davanti a tutti."],
      ferito: ["Nella confusione la macchina di {A} infila una pila di coni: ne porta ancora uno sul muso ammaccato.",
        "Una mucca in pista! La macchina di {A} la evita e tocca la staccionata: fianco rigato, mucca serena.",
        "Salta la radio e {A} fa segnali con le braccia. Chi guida capisce «prato»: ora il fondo è graffiato.",
        "Coriandoli ovunque: la macchina di {A} non vede niente e centra una fioriera. Ora ha i gerani sul muso.",
        "Un ombrellone volante si infila nell'ala di {A}: si corre lo stesso, un po' storti e in versione spiaggia."],
      male: ["Nel caos la macchina di {A} segue quella dei gelati fuori dal cancello. La gara finisce lì, al pistacchio.",
        "Tutti fermi, tutti ripartiti. La macchina di {A} no: si è spenta e non ne vuole sapere. Gara finita.",
        "Nella nebbia la macchina di {A} imbocca l'uscita del parcheggio, paga il biglietto e saluta la gara. ¦ Due euro e cinquanta.",
        "Nel caos la macchina di {A} segue un corteo di nozze fino al ristorante. Gara finita all'antipasto.",
        "Semaforo impazzito: la macchina di {A} aspetta il verde con gran rispetto. Il verde non torna: gara finita."]
    },
    reclamo: {
      ok: ["I commissari convocano {A}, che non ha scuse pronte e dice la verità. Nessuno era preparato: caso chiuso.",
        "{A} ascolta tutte le accuse annuendo. Alla fine i commissari ringraziano per la compagnia e se ne vanno.",
        "I commissari controllano ogni bullone della macchina di {A}. Tutto in regola: ci scappa pure un timbro.",
        "I commissari cercano il trucco nella macchina di {A} per un'ora e trovano solo briciole. Caso chiuso.",
        "{A} porta ai commissari scontrino, garanzia e foto del battesimo. «Per carità, basta»: caso chiuso."],
      ferito: ["I commissari smontano mezza macchina a {A} per controllare e la rimontano come viene: ora tira a destra.",
        "{A} non sa difendersi: la macchina resta in gara, ma i commissari si tengono un pezzo di ala. ¦ «Per le indagini.»",
        "Per misurare tutto i commissari salgono sul cofano di {A}. In regola, sì. Ma col cofano a conca.",
        "I commissari bussano sulla macchina di {A} come sui meloni. Tutto regolare, ma ora è piena di bozzi.",
        "I commissari tirano forte gli specchietti di {A} per misurarli: uno è regolare, l'altro resta a loro."],
      male: ["I commissari chiedono il modulo rosa. {A} ha quello azzurro: bandiera nera, la gara finisce qui.",
        "{A} si difende imitando la voce di un avvocato. I commissari applaudono, poi sventolano la bandiera nera.",
        "«Articolo quarantadue», dicono i commissari. {A} chiede cosa dice il quarantuno: bandiera nera, si va a casa.",
        "I commissari chiedono di chi è la macchina. {A}, per modestia, risponde «mah». Bandiera nera, si va a casa.",
        "{A} espone la difesa tutta in rima. Il verdetto arriva in rima pure lui: squalifica, e addio gara."]
    }
  },

  // ---------------- il finale (alba: è rimasta una macchina sola; elicottero: più d'una, si decide in volata) ----------------
  finale: {
    alba: ["Bandiera a scacchi! In pista è rimasta solo la macchina di {A}, che festeggia con un giro d'onore lunghissimo. ¦ Nessuno la ferma più.",
      "La macchina di {A} taglia il traguardo. Il pubblico invade la pista e qualcuno abbraccia il palo sbagliato.",
      "{A} vince il Gran Premio! La coppa è enorme e non passa dalla porta del box. ¦ Resterà fuori.",
      "Traguardo! {A} alza la coppa, la banda sbaglia inno e nessuno se ne accorge.",
      "La macchina di {A} passa sotto la bandiera a scacchi. Chi la sventola si commuove e non smette fino a sera.",
      "Trionfo per {A}! La folla vuole portare tutto in spalla: {A}, il muretto, la sedia e pure il frigorifero.",
      "Vince {A}! A casa la zia ha già appeso al balcone il lenzuolo «LO SAPEVO». ¦ Stirato da martedì.",
      "{A} vince il Gran Premio e piange nelle cuffie: via radio si sente solo «sniff» per cinque minuti buoni.",
      "Vince {A}! Il sindaco arriva di corsa con la fascia e promette una rotonda alla scuderia. ¦ Coi fiori.",
      "{A} ha vinto e non ci crede: chiede il replay tre volte. Alla terza il maxischermo scrive «SÌ, GIURO».",
      "Coppa a {A}, che la riempie di gelato e distribuisce cucchiaini a tutti i box. ¦ Gusto vittoria.",
      "Bandiera a scacchi per {A}! Il telecronista urla così a lungo che gli portano sedia e camomilla.",
      "Al giro d'onore la macchina di {A} raccoglie fiori, sciarpe e una teglia di lasagne. Vittoria completa!",
      "{A} vince! Dal muretto parte un balletto mai provato, e le altre scuderie lo stanno già copiando."],
    elicottero: ["Volata finale! {A} passa sul traguardo per un soffio, davanti a {B}. ¦ Un soffio e un paraurti.",
      "All'ultimo metro spunta il muso della macchina di {A}: dietro resta {B}, a guardare la foto. ¦ Nella foto {B} ha gli occhi chiusi.",
      "Le due macchine arrivano appaiate: la foto premia {A} per un adesivo. {B} chiede di misurare l'adesivo.",
      "Sul traguardo {A} e {B} suonano il clacson insieme. Ma il muso di {A} è passato un dito prima."]
  },

  // ---------------- gli eventi rari: {A} e {B} sono due persone ----------------
  eventi: {
    incontro: {
      intro: ["Rallentano le macchine. Al box di {A} si affaccia {B} con un caffè in mano e gli occhi curiosi.",
        "Durante la sosta {B} passa a salutare {A}: «Bella roba, qui». E non guarda la macchina.",
        "Il muretto di {A} è accanto a quello di {B}. Qualcuno allunga il collo, qualcuno allunga le mani.",
        "{B} bussa al box di {A} per chiedere un po' di zucchero. Ha portato un sacco molto grande.",
        "Gara rallentata: nel corridoio dei box {A} incrocia {B}, che chiede dove tenete le chiavi. Così, per curiosità.",
        "{B} si presenta al muretto di {A} con due sedie pieghevoli e l'aria di chi ha tanto tempo.",
        "Un rotolo di nastro finisce al box di {A}. Dietro arriva {B}, che cerca il nastro guardando tutto il resto.",
        "Bandiera gialla, tutti piano: {B} ne approfitta per andare da {A} «a sgranchirsi le gambe».",
        "{A} apre le noccioline al muretto e si trova accanto {B}, con la mano già nel sacchetto.",
        "{B} arriva da {A} con un metro da sarta: «Non badare a me, misuro e basta»."],
      ruba: {
        pilota: ["{B} offre al pilota di {A} il sedile accanto al finestrino e la merenda. Si cambia squadra a gara in corso!",
          "«Da noi si parcheggia all'ombra», sussurra {B}. E chi guidava per {A} trasloca col casco sotto il braccio.",
          "{B} fa due complimenti in più di {A}. Bastano: il pilota cambia macchina e si porta il cuscino. ¦ Due. Li hanno contati.",
          "{B} fa provare al pilota di {A} un sedile massaggiante. Si sente «aaah», poi la portiera: cambio squadra."],
        accessorio: ["{B} chiede in prestito a {A} l'accessorio «solo per vedere». Un minuto dopo è già montato sull'altra macchina.",
          "{B} indica il cielo: «Un aereo!». {A} guarda su. Quando guarda giù, l'accessorio non c'è più.",
          "{B} sfida {A} a chi fischia più forte, in palio l'accessorio. Parte un fischio da pecoraio: {B} se lo porta via.",
          "{B} sfida {A} a braccio di ferro, in palio l'accessorio. Tre secondi dopo l'accessorio ha un'altra targa."],
        box: ["{B} apre un vassoio di pasticcini davanti al box di {A}. Chi ci lavorava segue il vassoio.",
          "«Da noi c'è la sedia», dice {B}. Al box di {A} si stava in piedi: trasloco immediato.",
          "{B} si complimenta per la tuta pulita e chi lavorava per {A} si commuove e cambia garage. ¦ Era ora che qualcuno lo notasse.",
          "{B} mostra a chi lavora per {A} un box con la macchinetta del caffè vera. Dimissioni in piedi."],
        asso: ["{B} sale in tribuna con un vassoio di frittelle. Chi tifava per {A} cambia posto, bandiera e coro.",
          "{B} passa sotto la tribuna e saluta tutti per nome. Chi tifava per {A} si scioglie: adesso urla dall'altra parte.",
          "Dal lato di {B} c'è l'ombra. Chi tifava per {A} trasloca col cuscino, e anche il coro cambia nome.",
          "{B} lancia magliette in tribuna, e a chi tifava per {A} ne arriva una della taglia giusta. Si cambia coro."]
      },
      guai: {
        pilota: ["Chi sta ai box di {A} racconta a {B} che il pilota ama la crostata. {B} torna con una crostata e se lo porta via.",
          "Ai box di {A} presentano il pilota a {B}: «Pensi che è pure in cerca di lavoro». Non lo era. Adesso guida di là."],
        accessorio: ["Ai box di {A} smontano l'accessorio per pulirlo e lo appoggiano da {B}. «Grazie!», dice {B}, e lo monta.",
          "Chi sta ai box di {A} presta l'accessorio a {B} in cambio di un «poi te lo riporto». ¦ Poi non è mai arrivato."],
        box: ["Chi sta ai box di {A} sbaglia porta, si trova bene e resta a lavorare per {B}.",
          "Un meccanico di {A} va da {B} a chiedere un cacciavite. Bello il cacciavite, buono il caffè: resta a lavorare lì."],
        asso: ["Ai box di {A} sbagliano a distribuire le magliette: chi era in tribuna adesso tifa per {B}, e con convinzione.",
          "Chi sta ai box di {A} manda i suoi tifosi «dove si vede meglio». Si vede meglio da {B}: restano lì."]
      },
      difende: {
        pilota: ["{B} fa la corte al pilota di {A}, che abbassa la visiera e alza il volume. Trattativa finita.",
          "«Quanto vuoi per passare da me?» chiede {B}. Il pilota di {A} risponde col clacson.",
          "{B} allunga la mano nel box di {A}, ma il pilota mette in moto: {B} fa un salto e torna a casa.",
          "{B} offre un contratto d'oro al pilota di {A}, che sta mangiando e fa segno «dopo». Il dopo non arriva.",
          "{B} bussa al finestrino, il pilota di {A} pensa sia il casello e gli dà due monete. Trattativa chiusa."],
        box: ["{B} entra nel box di {A} fischiettando. Gli mettono in mano una scopa: esce dopo aver spazzato tutto.",
          "Ai box di {A} contano gli attrezzi ad alta voce, fissando {B}. Alla seconda conta {B} ha capito l'aria e gira i tacchi.",
          "{B} prova a distrarre i box di {A} parlando del tempo. Rispondono con le previsioni di tutta la settimana. ¦ Fino a domenica.",
          "{B} sussurra offerte nel box di {A}, ma col trapano acceso nessuno sente. Se ne va senza voce.",
          "Al box di {A} scambiano {B} per chi porta le pizze: «E le margherite?». {B}, per la vergogna, va a prenderle."],
        fortuna: ["{B} si infila nel box di {A}, inciampa in una gomma e fa cadere tutti i secchi. Addio discrezione.",
          "{B} prende dal box di {A} la scatola sbagliata: dentro ci sono i panini. ¦ Al tonno.",
          "Proprio mentre {B} allunga la mano, {A} si gira per offrire una caramella. {B} prende la caramella e basta.",
          "{B} allunga le dita nel box di {A} e finisce nel barattolo del grasso. Impronte ovunque, bottino zero.",
          "Al box di {A} si scatta la foto di gruppo proprio ora: {B} si mette in posa e se ne va col sorriso."]
      },
      allea: ["{A} e {B} si guardano, si stringono la mano e per un po' si danno la scia a turno.",
        "{A} ha il pane, {B} ha il salame. La merenda finisce in un patto: ci si copre le spalle.",
        "{B} presta il cric, {A} presta l'ombrello. Nasce la squadra più strana della corsia dei box.",
        "{A} e {B} scoprono di avere lo stesso nemico: quello che fa squillare la trombetta. Patto fatto!",
        "«Tu copri me, io copro te», dice {A}. {B} apre subito l'ombrello: ha capito alla lettera.",
        "{A} ha le gomme da masticare, {B} le figurine doppie. Scambio equo e patto di non darsi fastidio.",
        "{A} e {B} si ritrovano fuori dai box chiusi. Cinque minuti a parlare di suocere e nasce l'alleanza.",
        "{B} regge il cartello ai box di {A}, {A} ricambia con un massaggio alle spalle. Patto sul tovagliolo."]
    },
    duello: {
      intro: ["Ultimo giro! In pista restano {A} e {B}, muso contro muso. Il telecronista si è alzato in piedi.",
        "Ne restano due: {A} e {B}. Sugli spalti nessuno mastica più. ¦ Tranne uno.",
        "La campana suona l'ultimo giro: {A} e {B} si guardano dal muretto e nessuno vuole abbassare gli occhi.",
        "Due macchine, un giro, una coppa sola. {A} e {B} incrociano le dita, quelle delle mani e quelle dei piedi.",
        "Ultimo giro per {A} e {B}. Chi vende le bibite smette di vendere e si siede: questa la vuole vedere.",
        "{A} e {B} alla radio, nello stesso istante: «Adesso o mai più». Poi si guardano male per la frase uguale.",
        "Restano {A} e {B}: in tribuna c'è chi si copre gli occhi e poi sbircia tra le dita.",
        "Comincia l'ultimo giro: {A} si toglie le scarpe, {B} morde il cappellino. Non vola una mosca."],
      corsa: {
        con: ["Il pilota di {A} vede un varco largo come una porta di casa e ci si infila: {B} insegue.",
          "Chi guida per {A} frena un attimo dopo {B}, con la lingua fuori per la concentrazione. È davanti!",
          "«Adesso!», grida {A} alla radio. Il pilota aveva già capito e lascia {B} un metro dietro.",
          "Chi guida per {A} dice «reggetevi», anche se in macchina non c'è nessun altro. {B} resta indietro.",
          "{A} promette al pilota pizza pagata a vita. La macchina vola e {B} non capisce da dove venga la fretta.",
          "Il pilota di {A} disegna la curva come col compasso. {B} quasi si ferma ad applaudire, ed è dietro.",
          "Il pilota di {A} fa il giro della vita col gomito fuori. {B} vede solo il gomito che si allontana."],
        senza: ["Al volante c'è il volontario della tribuna: taglia largo, stringe i denti e porta {A} davanti a {B}. ¦ Non ci crede nemmeno lui.",
          "Il volontario di {A} guida senza un piano. {B} aspetta la mossa furba, che non arriva, e resta dietro.",
          "{B} studia la traiettoria perfetta. Il volontario di {A} no: guida, urla e passa avanti.",
          "Il volontario di {A} ha il parcheggio in scadenza: guida come mai in vita sua e lascia {B} alle spalle.",
          "Il volontario di {A} crede che al traguardo ci sia il buffet. Nessuno lo corregge, e {B} resta dietro."]
      },
      scaletta: {
        prima: {
          con: ["Ultima curva: dalla tribuna si alza un urlo per {A} che spettina i cartelloni. {B} non passa più.",
            "{B} si affianca, ma dagli spalti gridano a {A} «ADESSO!». Era proprio adesso. Traguardo! ¦ Da raccontare ai nipoti.",
            "{A} sente il proprio nome dalla tribuna e il pilota pure: ultimo metro, {B} vede solo il paraurti che scappa.",
            "In tribuna spunta lo striscione «{A}, È PRONTA LA PASTA». La macchina vola e {B} resta dietro.",
            "{B} si affianca, ma per {A} parte la ola: il pilota si gasa, chiude il varco e taglia il traguardo."],
          senza: ["In tribuna nessuno fa il tifo per {A}, solo un gran batticuore. Basta quello: muso davanti a {B} per un dito.",
            "{B} rimonta, rimonta, rimonta. Poi la pista finisce, e davanti c'è ancora {A}.",
            "{B} prende la scia, prepara il sorpasso… e starnutisce. Quando riapre gli occhi, ha vinto {A}.",
            "{B} le prova tutte: dentro, fuori, sopra il cordolo. La macchina di {A} è larga quanto basta, fino in fondo."]
        },
        dopo: {
          con: ["{B} è davanti e già saluta il pubblico. Il pubblico però urla per {A}: sorpasso sulla linea!",
            "Tutto perso? In tribuna non ci credono e saltano. Ci crede anche {A}: {B} viene superato a mano alzata.",
            "{B} vede il traguardo e sente un boato: che bello, pensa. Il boato era per {A}. ¦ Dall'altro lato.",
            "{B} è davanti, ma dalla tribuna gridano a {A}: «Se vinci offro io!». Mai visto un sorpasso così.",
            "{B} saluta già la folla, ma in tribuna il tamburo accelera e la macchina di {A} gli va dietro. Sorpasso!"],
          senza: ["{B} alza le braccia un metro troppo presto. {A} non ha tifosi, ma ha un metro: basta e avanza.",
            "{B} rallenta per farsi bello nella foto. Nella foto, davanti, c'è {A}.",
            "{B} conduce e cerca {A} con lo sguardo dal lato sbagliato. Dall'altro lato {A} sta già vincendo.",
            "{B} ha la vittoria in mano e la usa per sistemarsi i capelli. La macchina di {A} passa e ringrazia."]
        }
      },
      fine: ["{A} vince il Gran Premio all'ultimo respiro! {B} applaude con una mano sola: l'altra è sulla faccia.",
        "Coppa a {A}! A {B} resta un secondo posto da raccontare sempre più vicino al primo. ¦ Tra un anno: «avevo vinto io».",
        "{A} spruzza la gazzosa sul podio, {B} ne beve un po' al volo. Pace fatta, fino al prossimo Gran Premio.",
        "Vince {A}! {B} stringe la mano, dice «bravi tutti» e va a prendere a calci un cartellone di gommapiuma.",
        "Vittoria di {A}! {B} chiede subito la rivincita, a piedi, fino al parcheggio. Perde pure quella.",
        "{A} alza la coppa e {B} la regge da sotto «solo per aiutare». Nelle foto sembra di {B}. ¦ Quasi.",
        "Il Gran Premio va a {A}. A {B} tocca il premio simpatia: un prosciutto, che non è affatto male.",
        "{A} vince e urla «sììì!» per un minuto. {B} aspetta il turno per fare i complimenti, e si fa sera.",
        "Trionfo per {A}! {B} dà la colpa al vento, poi al sole, poi all'oroscopo. ¦ Luna storta."]
    }
  }
};

window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.scuderia = {
  id: "scuderia",
  posti: ["pilota", "accessorio", "box", "asso"],   // nell'ordine dei 4 round del tema
  emergenze: {
    partenza: { posto: "pilota", nome: "La partenza", e: "🚦" },
    sorpasso: { posto: "pilota", nome: "Il sorpasso", e: "🏎️" },
    acquazzone: { posto: "accessorio", nome: "L'acquazzone", e: "🌧️" },
    rettilineo: { posto: "accessorio", nome: "Il rettilineo", e: "💨" },
    pitstop: { posto: "box", nome: "Il pit stop", e: "⏱️" },
    guasto: { posto: "box", nome: "Il guasto", e: "🔧" },
    caos: { posto: "asso", nome: "Caos in pista", e: "🌀" },
    reclamo: { posto: "asso", nome: "I commissari", e: "📋" }
  },
  primo: ["partenza"], notte: ["sorpasso", "rettilineo", "guasto", "caos"], giorno: ["acquazzone", "pitstop", "reclamo", "sorpasso"], diNotte: true,
  pesante: "rettilineo", cura: "pitstop",
  inc: { arma: "pilota", comp: "box" },
  duello: { tipo: "volata", nome: "La volata", e: "🏁", corsa: "pilota", scaletta: "asso" },
  N: {"ok":{"A":0.9,"B":0.62,"C":0.34,"":0.3},"male":{"A":0.02,"B":0.1,"C":0.22,"":0.34},"ferito":0.1,"sale":0.035,"pesante":0.08,"rumore":2,"attSceso":0.5,"pesoBase":0.5,"pesoForza":0.08,"pesoAtt":0.45,"quanti":0.85,"grazia":2,"maledetta":1,"graziaPochi":3,"quantiDopo":0.8,"libero":0.25,"folla":8,"saleFolla":0.047,"chiude":0.65,"peso":{"pochi":{"arma":0.69,"rifugio":1.1,"trasporto":1.47,"compagno":0.9,"pilota":1.208,"accessorio":1.261,"box":1.041,"asso":0.73},"medi":{"arma":0.72,"rifugio":1.3,"trasporto":1.08,"compagno":0.99,"pilota":1.111,"accessorio":1.222,"box":1.055,"asso":0.852},"tanti":{"arma":0.88,"rifugio":1.01,"trasporto":1.25,"compagno":0.9,"pilota":0.992,"accessorio":1.277,"box":1.092,"asso":0.879}},"fasi":10,"eventi":{"incontro":0.34,"incDa":1,"incGiorni":1,"allea":0.2,"ruba":0.7,"difArma":0.06,"difComp":{"A":0.12,"B":0.06,"C":-0.12},"alleaOk":0.15,"alleaMale":0.06,"elicottero":0.4,"elDa":2,"elSpan":4,"vantaggio":1}},
  testi: {
    fasi: ["Giro 1", "Giro 8", "Giro 15", "Giro 22", "Giro 29", "Giro 36", "Giro 43", "Giro 50", "Giro 56", "Giro 60"], fasiDuello: "Ultimo giro",
    posto: { pilota: "🏎️ Pilota", accessorio: "🔩 Accessorio", box: "🧰 Ai box", asso: "📣 Tifo" },
    spiega: { partenza: "Si spengono i semafori: tocca ai piloti.", sorpasso: "Ruota a ruota con un rivale: tocca ai piloti.",
      acquazzone: "Piove di colpo: tocca agli accessori.", rettilineo: "Il lungo rettilineo a tutta velocità: tocca agli accessori.",
      pitstop: "Tutti dentro per la sosta: tocca a chi sta ai box.", guasto: "Si accende una spia: tocca a chi sta ai box.",
      caos: "In pista succede di tutto: tocca al tifo in tribuna.", reclamo: "I commissari vogliono vederci chiaro: tocca al tifo in tribuna.",
      volata: "Due macchine e una coppa: decidono il pilota e il tifo." },
    ok: "✅ {n} fila via", cura: "⏱️ La macchina di {n} torna nuova", male: "🏳️ {n} si ritira", ferito: "💥 Macchina ammaccata per {n}", scappa: "🏃 Ai box non c'è più nessuno",
    perde: { pilota: "❌ {n} senza pilota: guida un volontario", accessorio: "❌ {n} resta senza accessorio", box: "❌ {n} resta senza nessuno ai box", asso: "❌ In tribuna nessuno tifa più per {n}" },
    fuori: "🏳️", feritoIcona: "💥", vivi: ["🏎️", "in gara"], alba: "🏁 Il traguardo", vince: "🏆 {n} vince il Gran Premio!",
    att: "👀 Si fa notare: ", coppia: "🤝 Si danno la scia: con ", incontro: "🅿️ Nel paddock", allea: "🤝 Patto ai box: ci si copre le spalle",
    sale: "🏁 {n} passa per il traguardo", senza: { pilota: "Senza pilota", asso: "Senza tifo" },
    classifica: { vince: "🏆 Vince il Gran Premio", terra: "🥈 Per un soffio", fuori: "🏳️ Ritiro · " },
    chi: "🏁 Chi taglia il traguardo?", aCheSiamo: "🏁 la gara: chi taglia il traguardo?",
    maledetta: "attira i commissari"
  },
  frasi: window.SG_ASTA_SCUDERIA
};
