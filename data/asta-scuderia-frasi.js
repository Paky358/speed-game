/* =========================================================
   🏎️ L'ASTA · LA SCUDERIA · il mondo e le frasi del racconto della gara (24 dic 2026, il proprietario: «sì, facciamo la scuderia»).
   SPENTO: il file non sta in js/elenco-giochi.js finché il proprietario non ha letto le storie. Lo stesso motore e lo stesso disegno dello
   zombie (js/asta-zombie.js, js/asta-zombie-vista.js): qui il MONDO (SG_ASTA_MONDI.scuderia) e le FRASI (SG_ASTA_SCUDERIA). Le carte: data/asta-scuderia.js.
   LA STORIA: scuderie rivali al Gran Premio, la macchina è buona e uguale per tutti; si comprano 🏎️ il pilota, 🔩 l'accessorio, 🧰 chi sta ai box e
   🃏 l'asso nella manica. Il giro 1 è sempre 🚦 la partenza (il pilota), poi 🏁 sorpasso, 🌧️ acquazzone, 💨 rettilineo, 🛞 pit stop, 🔧 guasto, 🌀 caos in
   pista, 📋 commissari. Si esce col RITIRO; al posto della ferita la MACCHINA AMMACCATA (un buon pit stop la rimette a nuovo). Eventi rari:
   🅿️ nel paddock (chi ha meno prova a portarsi via la cosa migliore; difendono il pilota e i box) e 🏁 l'ultimo giro (corsa = il pilota, l'ultima curva = l'asso).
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
        ok: ["Il collaudatore ha provato quella frizione mille volte: la molla al millimetro e la macchina di {A} vola.",
          "Al via il collaudatore sente un «tic», stringe un bullone e scatta: la macchina di {A} è in testa. ¦ Era il tic."],
        perde: ["Il collaudatore dichiara il test superato, firma il foglio e scende. A {A} resta la ricevuta."],
        ferito: ["Il collaudatore vuole testare il paraurti, già che c'è: quello di {A} si piega. ¦ Annotato."]
      },
      sorpasso: {
        ok: ["Il collaudatore segnala al rivale un rumorino dietro. Lui rallenta ad ascoltarlo: {A} ringrazia e passa.",
          "Il collaudatore sa fin dove tiene la gomma, frena un dito dopo il rivale: sorpasso per {A}. ¦ Testato."],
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
          "Per il rallista l'asfalto asciutto è una pacchia: «Si aggrappa!». E la macchina di {A} schizza in testa."],
        perde: ["Il rallista suda, sventola la sciarpa, apre i finestrini. Poi molla {A} e cerca un congelatore."],
        ferito: ["Il rallista parte di lato per abitudine e il paraurti di {A} assaggia il muretto."]
      },
      sorpasso: {
        ok: ["Il rallista fa la curva tutto storto, saluta il rivale dal finestrino di lato: sorpasso per {A}.",
          "Il rivale scivola sull'olio, il rallista sul viscido ci è nato: lo infila e al muretto {A} esulta."],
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
        ok: ["L'ex campione tira fuori una mossa vecchia di trent'anni: nessuno la conosce, {A} gongola. ¦ Antica.",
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
          "Alla prima curva c'è mucchio: lei salta il cordolo e la macchina di {A} atterra al comando."],
        perde: ["La campionessa cerca il manubrio e non lo trova: «Senza manubrio non guido». E saluta {A}."],
        ferito: ["La campionessa prova a impennare una macchina: non si può, e quella di {A} ricade col naso storto."]
      },
      sorpasso: {
        ok: ["La campionessa strappa la pellicola sporca dalla visiera, vede il varco e porta {A} oltre il rivale.",
          "Il rivale la chiude nella polvere: lei nel fango ci è nata, non batte ciglio e passa. {A} esulta."],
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
          "La regina tira il freno a mano come sul tornante di casa e sfila l'ammucchiata. {A} applaude."],
        perde: ["La regina scopre che la pista è quasi tutta piatta: si offende e lascia {A} per una mulattiera."],
        ferito: ["La regina parte ammirando la collina e il parafango di {A} resta appeso a un cartellone."]
      },
      sorpasso: {
        ok: ["La pista sale di un niente e la regina lo sente nelle ossa: la macchina di {A} vola. ¦ Profumo di monti.",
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
        ok: ["Il campione conosce la curva pixel per pixel: stacca al cartello, non un metro dopo, e {A} esulta.",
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
        ok: ["Il pilota di accelerazione fa fumare le gomme e parte come un tappo di spumante: {A} brinda.",
          "Quattrocento metri dritti sono il suo mestiere: prima della curva la macchina di {A} è già in testa."],
        perde: ["Il pilota di accelerazione corre quattro secondi, apre il paracadute e va a casa. A {A} restano le cuffie."],
        ferito: ["Il pilota parte così forte che il baule di {A} si apre e il coperchio resta un po' storto."]
      },
      sorpasso: {
        ok: ["Sul primo pezzo dritto il pilota di accelerazione sfila il rivale come un cartello fermo. {A} esulta.",
          "Il pilota aspetta il dritto, strizza l'occhio al rivale e gli porta via il posto con la macchina di {A}."],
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
        ok: ["Il rivale vede l'autista di ambulanza nello specchietto e accosta per riflesso. {A} ringrazia.",
          "L'autista schiva buche e rivale come all'ora di punta, morbido morbido: {A} non si accorge di niente."],
        perde: ["L'autista vede il rivale pallido, gli offre il suo plaid e resta a fargli compagnia. Ciao {A}."],
        ferito: ["L'autista passa «in codice rosso», sfiora la barriera e la macchina di {A} perde una maniglia."],
        male: ["L'autista vede il prato, pensa al parcheggio riservato e si ferma lì. La gara di {A} è finita."]
      } },
    "Campione di Motonautica": { tag: "",
      partenza: {
        ok: ["Il campione suona il clacson come una nave in porto: tutti si scostano, via libera per {A}.",
          "Il campione gira la prima curva come una boa e la macchina di {A} si lascia dietro mezzo gruppo."],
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
        ok: ["Il pilota di elicotteri sente il vento, legge il polverone e sceglie il varco: la macchina di {A} è in testa.",
          "«Base, qui tutto bene», dice il pilota al volante, e scavalca il mucchio di lato: per {A} è fatta."],
        perde: ["Il pilota di elicotteri tira la leva per salire: è il freno a mano. Offeso, lascia {A}."],
        ferito: ["Il pilota guarda in alto per cercare le pale: intanto il paraurti di {A} bacia un cartellone."]
      },
      sorpasso: {
        ok: ["Il pilota calcola il varco al millimetro, come per atterrare su un tetto: la macchina di {A} passa.",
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
        ok: ["L'istruttrice conta «frizione, gas, pazienza»: un manuale vivente porta {A} al comando.",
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
          "L'ex rivale sa come partono tutti, uno per uno, e va dove non c'è nessuno. {A} applaude."],
        perde: ["L'ex rivale riceve un'offerta dalla scuderia accanto, sorride e cambia casacca. {A} resta lì."],
        ferito: ["Al via l'ex rivale ha tre vecchi nemici addosso: la macchina di {A} porta i loro graffi."]
      },
      sorpasso: {
        ok: ["L'ex rivale grida «ti ricordi di me?». Il rivale sbianca e sbaglia marcia: regalo per {A}.",
          "L'ex rivale conosce il punto debole di tutti: un lampeggio e quello sbaglia curva. {A} gongola."],
        perde: ["L'ex rivale fa pace col suo più grande nemico, piange, lo abbraccia e va a cena. Ciao {A}."],
        ferito: ["L'ex rivale non resiste e fa marameo con tutte e due le mani: la macchina di {A} perde un pezzo d'ala."],
        male: ["L'ex rivale si volta per prendere in giro mezzo gruppo e va a spasso nella ghiaia. Addio gara di {A}."]
      } },
    "Erede di una Famiglia di Piloti": { tag: "",
      partenza: {
        ok: ["L'erede infila i guanti del bisnonno, sente la famiglia intera nelle mani e porta {A} in testa.",
          "L'erede fa la partenza segreta di famiglia, quella che il nonno non ha mai scritto. {A} è davanti."],
        perde: ["Telefona la mamma: a tavola c'è la famiglia intera. L'erede saluta {A} e va. ¦ Il dovere chiama."],
        ferito: ["L'erede si fa il segno scaramantico del nonno, lascia la frizione tardi e il paraurti di {A} si piega."]
      },
      sorpasso: {
        ok: ["L'erede dice il cognome alla radio: il rivale si fa piccolo e la macchina di {A} passa. ¦ Il blasone.",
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
          "Il tassista sfoga vent'anni di doppie file: un colpo di clacson, il rivale si scansa e {A} ringrazia."],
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
          "Il fattorino sa leggere le curve come i citofoni: sceglie il lato giusto al volo e {A} va avanti."],
        perde: ["Un rivale ordina una diavola via radio: il fattorino va a consegnarla e molla {A}. ¦ Il lavoro è lavoro."],
        ferito: ["Il fattorino si gira a controllare la mozzarella e l'ala di {A} resta su un paletto."],
        male: ["Il fattorino cerca il numero civico in mezzo alla pista e si infila nella ghiaia. Fine gara per {A}."]
      } },
    "Autista di Scuolabus": { tag: "",
      partenza: {
        ok: ["L'autista dello scuolabus urla «TUTTI SEDUTI!»: i rivali si bloccano per riflesso. {A} ride.",
          "Senza trenta bambini che cantano, per l'autista è una pace totale: {A} si ritrova in testa. ¦ Beato."],
        perde: ["Suona la campanella: l'autista guarda l'orologio, va a prendere la quinta B e lascia {A}."],
        ferito: ["L'autista apre le porte per far salire i bambini che non ci sono: da dietro urtano la macchina di {A}."]
      },
      sorpasso: {
        ok: ["L'autista alza la paletta: «Chi ha tirato la gomma?». Il rivale si scusa e rallenta: {A} ringrazia.",
          "L'autista fa la curva dell'uscita da scuola: larga, lenta il giusto. {A} si ritrova col rivale alle spalle."],
        perde: ["L'autista si accorge di aver dimenticato un bambino al museo. Inversione e addio a {A}."],
        ferito: ["L'autista fa la curva larga da pullman: un cartellone resta infilato nell'ala di {A}."],
        male: ["L'autista annuncia «fermata scuola», accosta nella ghiaia e apre le porte. Gara di {A} finita."]
      } },
    "Camionista di Lungo Corso": { tag: "r",
      partenza: {
        ok: ["Il camionista tira la corda del clacson a tromba: tutti saltano sul sedile, tranne quello di {A}.",
          "Il camionista passa nel mucchio con la calma di chi parcheggia un bilico. {A} non crede agli occhi."],
        perde: ["Il camionista sente al baracchino che c'è porchetta fresca all'autogrill. Addio {A}."],
        ferito: ["Il camionista fa la partenza larga da rimorchio che non c'è e il paraurti di {A} resta sul cordolo."]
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
          "L'autista tratta il mucchio come un passeggero che barcolla alle quattro: lo scansa, e al muretto {A} respira."],
        perde: ["L'autista vede uno che corre per prendere il bus. Lo aspetta, lo fa salire e se ne va. Ciao {A}."],
        ferito: ["L'autista parte piano per non svegliare nessuno: da dietro urtano il baule di {A}."]
      },
      sorpasso: {
        ok: ["L'autista annuncia «prossima fermata: dietro di me». Il rivale si distrae a pensarci e {A} gongola.",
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
        ferito: ["Il motoscafista parte cercando la cima da sciogliere: tira una maniglia e {A} la perde."]
      },
      sorpasso: {
        ok: ["Il motoscafista fa il gesto di spingersi via da un palo, scarta e la macchina di {A} passa.",
          "Il motoscafista legge la corrente, gira largo al momento giusto e {A} scivola davanti al rivale."],
        perde: ["Il motoscafista vede la fontana del paddock e si siede sul bordo a fissarla. Non torna da {A}."],
        ferito: ["Il motoscafista accosta al muretto come a un pontile, a botta secca: la fiancata di {A} si ammacca."],
        male: ["Il motoscafista cerca di attraccare in ghiaia. La macchina di {A} resta ormeggiata, gara finita."]
      } },
    "Corriere dei Pacchi": { tag: "",
      partenza: {
        ok: ["Il corriere ha duecento consegne prima di pranzo: per lui il verde è già in ritardo. Vola, per {A}!",
          "Il corriere vive in doppia fila: nel mucchio trova posto subito e la macchina di {A} passa in testa."],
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
        ok: ["Il meccanico si grida «VAI CHE SEI FORTE!» come nei sogni e, incredibile, passa: {A} esulta.",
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
        ferito: ["Il giornalista parte dettando «Scatto da leggenda» al telefono e il cofano di {A} si schiaccia."]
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
        ok: ["Il pilota della domenica è riposato come pochi: parte fresco di doccia, e la macchina di {A} brilla davanti.",
          "Ha lucidato tanto la macchina che non vuole un graffio: schiva ogni rivale e {A} ringrazia la domenica."],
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
        ok: ["La figlia del proprietario sa quale piastrella scivola: la scarta, scivolano gli altri, gode {A}.",
          "Qui ha imparato ad andare in bici: la figlia infila la prima curva a memoria e {A} è davanti."],
        perde: ["Papà dal megafono: «A cena!». La figlia scende, sbuffa e lascia {A} senza pilota."],
        ferito: ["La figlia parte salutando il giardiniere con la mano e il cofano di {A} si stampa su un cartellone."]
      },
      sorpasso: {
        ok: ["La figlia sa che a quella curva c'è il tombino che balla: lo lascia al rivale. {A} applaude.",
          "La figlia sa che alle cinque partono gli irrigatori: sta larga e il rivale si fa la doccia. {A} ride."],
        perde: ["Il papà vede come guida e le ritira le chiavi davanti a tutti. A {A} restano le cuffie."],
        ferito: ["La figlia passa sull'aiuola di mamma per non rovinarla: rovina invece il fondo della macchina di {A}."],
        male: ["La figlia prende il vialetto di casa per abitudine e parcheggia in garage. Gara di {A} finita."]
      } },
    "Ciclista Professionista": { tag: "",
      partenza: {
        ok: ["Il ciclista è abituato a sgomitare in duecento: nel mucchio si fa largo per la macchina di {A}.",
          "Il ciclista si alza sul sedile come in volata, urla e la macchina di {A} schizza in testa."],
        perde: ["Il ciclista si accorge che le gambe non servono a niente, se la prende e scende. {A} resta lì."],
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
          "La maestra ha visto trenta principianti venirle addosso: il mucchio lo schiva a occhi chiusi. {A} applaude."],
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
          "Il pompiere vede il caos davanti, resta calmo, passa in mezzo dicendo «tranquilli» e {A} respira."],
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
          "Partono tutti come matti; lui li guarda già da futuri clienti, resta pulito e al muretto {A} fa festa."],
        perde: ["Un'auto è ferma in mezzo al prato: l'autista si mette il gilet arancione e corre. Addio {A}."],
        ferito: ["L'autista parte pensando di avere il gancio dietro: il paraurti di {A} si impiglia in un cono."]
      },
      sorpasso: {
        ok: ["L'autista dice al rivale dal finestrino: «Ti perde olio». Lui accosta subito e {A} gongola.",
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
          "La guida racconta la storia della curva così bene che il rivale rallenta per ascoltare. {A} applaude."],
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
          "Il campione immagina la pista vista dall'alto, come in salotto, e porta {A} fuori dal mucchio."],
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
        ok: ["Lo skipper si lecca il dito, sente il vento e parte dal lato giusto: {A} fiuta il colpaccio.",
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
        ok: ["La venditrice ha una vita di porte sbattute: ci vuol altro. Infila il mucchio e porta {A} in testa.",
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
        ok: ["La vigilessa soffia il fischietto al verde: gli altri inchiodano per riflesso. {A} applaude.",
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
          "La nonna grida al rivale «Ma tua mamma lo sa che corri così?». Lui frena mortificato. {A} applaude."],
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
        ok: ["Lo zio apre la cartina dell'85, trova una riga di pista che nessuno usa e porta {A} avanti.",
          "Lo zio annuncia «di qua si guadagnano dieci minuti» e per una volta è vero: {A} sviene di gioia."],
        perde: ["Lo zio vede un amico col trattore oltre la rete, scende a salutare e non torna più da {A}."],
        ferito: ["Lo zio prende la scorciatoia tra le gomme di protezione: ne esce con l'ala di {A} per traverso."],
        male: ["Lo zio giura che di là si torna in pista. Di là c'è un frutteto: gara di {A} finita."]
      } },
    "Quello che Guida in Ciabatte": { tag: "",
      partenza: {
        ok: ["La ciabatta sinistra vola, il piede nudo sente la frizione: partenza perfetta. {A} non fa domande.",
          "Comodo come sul divano, quello in ciabatte parte sereno: la macchina di {A} è prima."],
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
    "La Cugina col Paraurti Rigato": { tag: "",
      partenza: {
        ok: ["La cugina parte a orecchio, come quando parcheggia: senti «toc» e la macchina di {A} è fuori dal mucchio.",
          "Gli altri temono i graffi, lei ha già il paraurti a strisce: passa in mezzo e {A} brinda."],
        perde: ["La cugina si guarda il paraurti nuovo di zecca della macchina, si sente a disagio e scende. Ciao {A}."],
        ferito: ["La cugina parte in retromarcia per abitudine e aggiunge una riga sul retro della macchina di {A}."]
      },
      sorpasso: {
        ok: ["La cugina si avvicina al rivale coi graffi in bella vista: lui trema per la vernice. {A} ringrazia.",
          "La cugina ha preso tutti i pali della città, sa quanto spazio resta: un dito. La macchina di {A} passa."],
        perde: ["La cugina vede un parcheggio libero davanti alle tribune: non resiste e lascia {A}."],
        ferito: ["La cugina dice «ci sto larga» e non ci sta: un nuovo sbrego lungo tutta la fiancata di {A}."],
        male: ["La cugina centra l'unico palo del circuito, proprio quello. {A} ripone le cuffie. ¦ Lo sapevo."]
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
        ok: ["La gattara fa «micio micio» al rivale in radio: lui si scioglie e rallenta. {A} gongola.",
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
        ok: ["Il re degli autoscontri vede arrivare ogni urto e li schiva tutti: la macchina di {A} è senza un graffio.",
          "Il re gira il volante tutto a sinistra, tutto a destra: un ballo perfetto che fa sognare {A}."],
        perde: ["Il re sente la sirena del luna park: nuovo giro! Scende, compra un gettone e molla {A}."],
        ferito: ["Il re, per abitudine, al via mette la retromarcia: il baule di {A} si accartoccia sulle gomme."]
      },
      sorpasso: {
        ok: ["Il re saluta il rivale col braccio fuori, da vero principe della giostra, e gli sfila davanti per {A}.",
          "Il rivale gli si butta addosso: il re lo evita all'ultimo, quello va largo e {A} esulta. ¦ Mestiere."],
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
        ok: ["Il nonno allaccia i guanti col bottone, sente la frizione come ai bei tempi e porta {A} davanti.",
          "Il nonno fa la doppietta col cambio, che nessuno sa più fare: un capolavoro, {A} è in testa."],
        perde: ["Il nonno nota un buco nel guanto: senza guanti buoni non si guida. Scende e lascia {A}."],
        ferito: ["Il nonno si gira per farsi ammirare il profilo: il paraurti di {A} si appoggia a un cartellone."]
      },
      sorpasso: {
        ok: ["Il nonno solleva un dito dal volante, da gran signore: il rivale ricambia, rallenta e {A} ringrazia.",
          "Il nonno tira fuori una mentina per il rivale: quello stende il braccio, rallenta e {A} è avanti."],
        perde: ["Il nonno vede passare un raduno di auto d'epoca oltre la rete e va a unirsi. Addio {A}."],
        ferito: ["Il nonno lucida il cruscotto in curva col guanto: intanto la fiancata di {A} si graffia."],
        male: ["Il nonno si ferma a controllare i guanti, sfilati, dito per dito. Nella ghiaia: {A} ha finito."]
      } },
    "Il Portiere di Notte": { tag: "s",
      partenza: {
        ok: ["Il semaforo fa «din»: il portiere crede sia il campanello, scatta in piedi e porta {A} davanti a tutti.",
          "Il portiere, abituato a gente che rientra barcollando, schiva tutti: la macchina di {A} è intera."],
        perde: ["Finisce il turno: il portiere si toglie le ciabatte dal cruscotto, saluta {A} e va a dormire."],
        ferito: ["Il portiere russa al semaforo e lo svegliano con un colpo: il paraurti di {A} è piegato."]
      },
      sorpasso: {
        ok: ["Il portiere chiede al rivale «La chiave della sua camera?»: lui si fruga le tasche e {A} festeggia.",
          "Il portiere guarda l'orologio: per lui è l'ora migliore. Sveglissimo, porta {A} oltre il rivale."],
        perde: ["Il portiere non ha finito il cruciverba: accosta, si mette gli occhiali e non risale. Addio {A}."],
        ferito: ["Il portiere sbadiglia a metà sorpasso, chiude gli occhi un secondo e riga la fiancata di {A}."],
        male: ["Il portiere entra in un sottopasso, trova buio e silenzio, si appisola. La gara di {A} finisce sul muretto."]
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
        ok: ["L'influencer saluta il rivale in diretta: lui si sistema i capelli per la telecamera. {A} ringrazia.",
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
        ok: ["Quello che canta attacca l'acuto sul verde: gli altri si tappano le orecchie e {A} applaude.",
          "Cambia marcia a tempo col ritornello: quello che canta non sbaglia una battuta e {A} è davanti."],
        perde: ["Sente un karaoke dal prato, molla il volante di {A} e corre al microfono. ¦ Era il suo pezzo."],
        ferito: ["Quello che canta chiude gli occhi sulla nota alta e il paraurti di {A} finisce in una pila di gomme."]
      },
      sorpasso: {
        ok: ["Quello che canta stona così forte accanto al rivale che lui scappa di lato. {A} applaude. ¦ Grazie.",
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
          "Le gomme cigolano come scarpe nuove in chiesa e, contro ogni previsione, in curva tengono: {A} esulta."],
        ferito: ["Sul bagnato le gomme da asciutto fanno i pattini: la macchina di {A} bacia il muretto col fanale. ¦ Un bacio lungo."],
        perde: ["Le gomme di lusso si sciolgono in pozza come gelati. Al box si montano quelle normali di {A}."],
        male: ["Senza un solco, la macchina di {A} parte a fare sci d'acqua e si parcheggia nella ghiaia per sempre. ¦ Voto: 9 per lo stile."]
      },
      rettilineo: {
        ok: ["Appiccicose come gomma da masticare: la macchina di {A} non sbanda di un dito e vola sul dritto.",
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
        ok: ["Il pilota abbassa l'alettone come si abbassa la testa sotto una porta: la macchina di {A} schizza avanti.",
          "Sul dritto l'alettone si apre e chiude a tempo, i rivali restano a guardare il balletto. {A} passa. ¦ Applausi dal muretto."],
        ferito: ["L'alettone balla sul dritto e sbatte contro il cofano della macchina di {A}, che ora ha un bel bozzo. ¦ Toc, toc, toc."],
        perde: ["L'alettone decide di fare carriera da solo: si stacca e si ritira in un'aiuola. La gara di {A} continua."],
        male: ["L'alettone si pianta dritto come un muro: la macchina di {A} si ferma di botto e non riparte più. ¦ Regolatissimo."]
      } },
    "Freni in Carbonio": { tag: "s",
      acquazzone: {
        ok: ["Frenata così precisa che la macchina di {A} si ferma a un dito dalla pozza e ci gira intorno. ¦ Galateo.",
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
        ok: ["Il cambio passa le marce senza un sobbalzo, sul bagnato come sulla seta: la macchina di {A} non fa una piega.",
          "La ruota slitta e il cambio mette da solo una marcia più dolce: il muretto di {A} applaude. ¦ Bravo ragazzo."],
        ferito: ["Il cambio si confonde tra terza e quarta e gratta: la macchina di {A} resta con un rumore da macinacaffè."],
        perde: ["L'acqua entra nei contatti e il cambio elettronico va in pensione. Il pilota di {A} torna alla leva. ¦ Come ai bei tempi."],
        male: ["Il cambio bagnato si innamora della retromarcia: la macchina di {A} torna ai box all'indietro e ci resta."]
      },
      rettilineo: {
        ok: ["Clic, clic, clic: marce così veloci che il pilota sbatte le palpebre e la macchina di {A} è già davanti.",
          "Il cambio si accorge che il pilota sta per sbagliare marcia e dice no. La macchina di {A} ringrazia e vola."],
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
        ok: ["Gli altri boccheggiano dal caldo, il pilota ha i brividi di piacere e schiaccia: {A} passa.",
          "Dalla tasca frigo della tuta spunta un ghiacciolo: il pilota lo gusta, sorride e sfila il rivale per {A}."],
        ferito: ["Il tubo della tuta si impiglia nel cambio: uno strattone, e la macchina di {A} gratta il guardrail."],
        perde: ["La tuta finisce il freddo, gorgoglia e diventa un termosifone. Il pilota di {A} la lancia fuori."],
        male: ["La pompa della tuta beve tutta la corrente: il pilota sta freschissimo, la macchina di {A} è ferma."]
      } },
    "Casco con Visore Digitale": { tag: "",
      acquazzone: {
        ok: ["Il visore disegna la pista tra la pioggia come un videogioco: il pilota di {A} è l'unico che vede le curve.",
          "Il visore segnala «pozza a sinistra»: il pilota va a destra e il rivale ci finisce. {A} esulta."],
        ferito: ["Il visore si appanna dentro: il pilota sterza a memoria e la macchina di {A} si ammacca uno specchietto."],
        perde: ["Il visore si riempie d'acqua e muore per sempre: sosta al volo e il pilota di {A} infila il casco vecchio."],
        male: ["Il visore si riavvia e mostra la barra di caricamento: al 40 per cento la macchina di {A} è già nella ghiaia."]
      },
      rettilineo: {
        ok: ["Il casco segna la velocità del rivale davanti, il pilota aspetta il momento giusto e sfila: {A} esulta.",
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
          "Un volantino si incolla al vetro, si abbrustolisce e si sbriciola: il muretto di {A} respira."],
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
        ok: ["Due lampi di abbaglianti e il rivale davanti si sposta per educazione. La macchina di {A} ringrazia e va.",
          "I fari scovano in fondo al dritto un paraurti perso da altri: il pilota lo schiva e {A} respira."],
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
        ok: ["Il rivale non sente arrivare niente: il motorino soffia, la macchina di {A} è già passata. ¦ Fantasma.",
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
        ok: ["Il sedile abbraccia il pilota come una mamma: non si muove di un millimetro e {A} supera il diluvio.",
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
        ok: ["La telecamera vede il rivale preparare il sorpasso a destra: il pilota si sposta un filo e {A} resta davanti.",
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
        ok: ["L'aria ci scivola sopra che è un piacere: la macchina di {A} guadagna un muso alla volta. ¦ Seta.",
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
          "Dalla marmitta esce una fiammella blu: il rivale in scia si sposta per prudenza. La macchina di {A} se ne va. ¦ Fuochi d'artificio."],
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
        ok: ["La girandola annuncia vento alle spalle: il pilota affonda il piede al momento giusto e {A} esulta.",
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
          "Il computer annuncia un vento a favore tra due secondi: il pilota aspetta, apre il gas e {A} esulta. ¦ Due, uno, via."],
        ferito: ["Il computer vibra sul sedile e schiaccia un tasto a caso: la macchina di {A} sbanda e si graffia il fianco."],
        perde: ["Sul dritto il computer si incastra in un aggiornamento eterno: il box di {A} lo stacca e lo mette via."],
        male: ["Il computer chiede «Vuoi spegnere il motore?», il pilota preme «sì» per la fretta e la gara di {A} finisce."]
      } },
    "Serbatoio Supplementare": { tag: "p",
      acquazzone: {
        ok: ["Il serbatoio pieno tiene il sedere ben piantato a terra: la macchina di {A} non galleggia mai.",
          "Con la pioggia gli altri si fermano a fare benzina, il pilota di {A} tira dritto salutando. ¦ Ho la scorta."],
        ferito: ["Il peso extra porta la macchina di {A} lunga in curva: una bella grattata sulla fiancata."],
        perde: ["Il serbatoio si riempie d'acqua piovana: il box lo stacca e lo lascia lì. {A} risparmierà."],
        male: ["Acqua nel serbatoio di scorta: il motore beve, fa i gargarismi e la gara di {A} finisce."]
      },
      rettilineo: {
        ok: ["A fine dritto gli altri alzano il piede per risparmiare, il pilota di {A} no. ¦ Pieno, grazie.",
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
        perde: ["Il vento del temporale se li porta via entrambi. Il pilota di {A} da oggi guarda solo avanti."],
        male: ["Gli specchi appannati mostrano un muro di bianco: il pilota svolta a occhi chiusi e {A} è fuori."]
      },
      rettilineo: {
        ok: ["Il rivale prepara il sorpasso: il pilota lo vede pure sbadigliare e gli chiude la porta per {A}.",
          "Il sole nello specchio grande gioca da faro: il rivale strizza gli occhi, molla e {A} se ne va."],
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
        ok: ["Un sorso e il pilota, fresco come una rosa, tira dritto mentre gli altri boccheggiano: {A} esulta.",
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
          "Una vite molla la presa e il tappetino la acchiappa prima che finisca sotto il pedale: {A} respira."],
        ferito: ["Il tappetino si arriccia sotto il tallone: uno scatto, e la macchina di {A} striscia il guardrail."],
        perde: ["Il pilota sbuffa per l'odore di gomma calda e lancia il tappetino fuori. {A} lo vede planare."],
        male: ["Il tappetino si arrotola sotto il freno: la macchina di {A} si ferma solo nel fienile, e lì resta."]
      } },
    "Ventola di Riserva": { tag: "s",
      acquazzone: {
        ok: ["La ventola di riserva fa da phon al vetro appannato: il pilota di {A} vede, gli altri indovinano.",
          "La ventola soffia sui fili bagnati e la macchina di {A}, che stava per tossire, riprende subito fiato. ¦ Phon d'emergenza."],
        ferito: ["La ventola risucchia una pozza e la butta sul motore: la macchina di {A} ora tossisce e perde colpi."],
        perde: ["La ventola fa da mulino nel diluvio, poi si ferma per sempre. Il box di {A} la butta."],
        male: ["La ventola si inzuppa e manda tutto in corto: la macchina di {A} si spegne e non si riaccende più."]
      },
      rettilineo: {
        ok: ["Il motore scotta: parte la ventola di riserva e la macchina di {A} arriva fresca come un sorbetto.",
          "La ventola di riserva soffia via un sacchetto finito sulla presa d'aria: {A} applaude l'unico eroe silenzioso."],
        ferito: ["La ventola gira così forte che si mangia un pezzo di cofano: la macchina di {A} continua un po' ventilata."],
        perde: ["La ventola di riserva si stacca e rotola via come un formaggio. La macchina di {A} resta con quella di serie."],
        male: ["Un'elica della ventola parte e buca il radiatore: fumo bianco, e la gara di {A} finisce in una nuvoletta."]
      } },
    "Cassetta degli Attrezzi": { tag: "p",
      acquazzone: {
        ok: ["Piove dentro: il pilota usa la cassetta da secchio, sgotta a una mano e la macchina di {A} va.",
          "Il tergicristallo si ferma: il pilota lo sblocca con un cacciavite al volo. {A} esulta. ¦ Idraulico."],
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
        perde: ["Il pilota si pulisce le lenti, gli scivolano e finiscono sotto le ruote. {A} non li rivedrà."],
        male: ["Lenti appannate, buio pesto: il pilota guida verso un campo e la gara di {A} finisce lì."]
      },
      rettilineo: {
        ok: ["Sole basso in faccia: tutti strizzano gli occhi, il pilota di {A} fa il figo e li sfila uno a uno.",
          "Il rivale vede quegli occhiali gelidi nello specchio, si spaventa e si sposta: {A} ringrazia."],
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
        perde: ["Il tappo salta, il thermos si vuota e il pilota lo lancia via offeso. {A} lo compenserà con una tisana."],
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
        ok: ["Il cappello di un tifoso vola sul portapacchi: il pilota lo restituisce e la curva si alza per {A}.",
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
          "Il pilota pulisce il vetro col pollice del guanto, disegna un sorriso, ride e vede la curva: {A} esulta."],
        ferito: ["I guanti bagnati si allargano come pinne: il pilota sbaglia leva e la macchina di {A} fa un bozzo."],
        perde: ["I guanti diventano due spugne: il pilota li lancia via per sempre. {A} gli augura di asciugarsi."],
        male: ["Il guanto si incastra nel volante con la mano dentro: il pilota non gira e la macchina di {A} resta nel prato."]
      },
      rettilineo: {
        ok: ["Sul palmo il pilota aveva scritto «non mollare»: lo legge, non molla e la macchina di {A} passa.",
          "Il pilota alza il pollice al rivale, lui si confonde per la gentilezza e rallenta: {A} è davanti."],
        ferito: ["I guanti nuovi scivolano sul volante lucido: la macchina di {A} dà una leccata al muro."],
        perde: ["Un guanto vola fuori a salutare il pubblico, l'altro lo segue per nostalgia: {A} li ha persi tutti e due."],
        male: ["Il pilota si infila i guanti al contrario, sterza al contrario e la macchina di {A} si pianta nella ghiaia."]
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
        ok: ["Un cartellone vola in pista: il paraurti lo prende di petto e la macchina di {A} non lo nota nemmeno.",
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
          "In video il cane di casa abbaia: il pilota vuole tornare presto e schiaccia il gas. {A} ringrazia il cane."],
        ferito: ["La ventosa si stacca e il telefono incrina il cruscotto: la macchina di {A} ha una ragnatela."],
        perde: ["La ventosa fa «plop», il telefono esce dal finestrino e {A} saluta tre anni di foto."],
        male: ["Il navigatore del telefono dice «inversione»: il pilota obbedisce, sul dritto, e {A} è fuori."]
      } },
    "Alberello Profumato": { tag: "",
      acquazzone: {
        ok: ["Vetri chiusi e odore di calzini bagnati: l'alberello profuma di pino e il pilota di {A} torna a respirare.",
          "L'alberello si mette a ondeggiare prima di ogni pozza: il pilota lo legge come un barometro e salva {A}. ¦ Meteo al pino."],
        ferito: ["Il profumo di pino fa starnutire il pilota a tutta forza: la macchina di {A} striscia il guardrail."],
        perde: ["L'alberello, zuppo, sbiadisce e cade nel bagnato dell'abitacolo. {A} ne aveva uno solo."],
        male: ["L'alberello si spiaccica sul parabrezza come una foglia: il pilota vede solo bosco e la gara di {A} finisce."]
      },
      rettilineo: {
        ok: ["Il pilota segue l'alberello che dondola, si rilassa come in amaca e infila un sorpasso per {A}.",
          "Col profumo di pino il pilota si crede in montagna, sorride e scende la curva come sugli sci: {A} passa."],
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
        ok: ["Il pilota sfiora i dadi per scaramanzia, fanno undici, ci crede e sorpassa: {A} esulta. ¦ Fortuna!",
          "Un sobbalzo fortissimo: la testa del pilota finisce sul dado morbido, resta lucido e {A} passa."],
        ferito: ["Il cordino si arrotola sul volante, il pilota lo sgroviglia e la macchina di {A} graffia il muro."],
        perde: ["Un dado vola dal finestrino e il pilota gli lancia dietro l'altro, per non dividerli. {A} applaude."],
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
          "Ogni pallina gli massaggia un nodo: il pilota si scioglie, gira morbido e la macchina di {A} passa."],
        ferito: ["Le palline fradice fanno pattinare il pilota sul sedile: la macchina di {A} striscia la fiancata."],
        perde: ["Il filo marcisce e le palline rotolano per tutto l'abitacolo, poi fuori. {A} ne ha perse mille."],
        male: ["Le palline finiscono sotto i pedali: il pilota schiaccia il nulla e la gara di {A} è nella ghiaia."]
      },
      rettilineo: {
        ok: ["Il pilota conta le palline come un pallottoliere, resta calmo e al cento ne sorpassa uno per {A}.",
          "A tutta velocità il sedile vibra e le palline fanno massaggio: il pilota fa le fusa e {A} è davanti."],
        ferito: ["Il filo si aggancia alla leva del freno a mano: un testacoda, e la macchina di {A} ha un fanale rotto."],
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
          "A tutta velocità la ballerina fa la spaccata, il pilota ride, si scioglie e sorpassa: {A} esulta. ¦ Bis!"],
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
        ok: ["Il pilota si scalda le dita nel pelo, le mani tornano sveglie e la macchina di {A} non fa una sbavatura.",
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
        ok: ["Il pilota tira le tendine e non vede più i fulmini: concentratissimo, porta fuori la macchina di {A}.",
          "Un rivale accanto fa gestacci, le tendine lo coprono e il pilota guida sereno: la macchina di {A} va avanti."],
        ferito: ["La tendina scatta su come una tapparella in faccia al pilota: la macchina di {A} sfiora un palo e si ammacca."],
        perde: ["Le tendine si inzuppano, pendono come lenzuola e il box di {A} le strappa via per sempre."],
        male: ["La tendina anteriore si srotola tutta sul parabrezza: buio in sala, e la gara di {A} finisce contro le gomme."]
      },
      rettilineo: {
        ok: ["Sole in faccia sul dritto: tutti strizzano gli occhi, ma il pilota di {A} ha le tendine e passa.",
          "Il rivale tenta di leggere le mosse del pilota, ma la tendina è chiusa: resta di stucco e {A} passa. ¦ Privacy."],
        ferito: ["La ventosa cede e la bacchetta della tendina graffia il cruscotto: la macchina di {A} ha una brutta riga."],
        perde: ["La tendina si arrotola con uno schiocco, salta dal finestrino e se ne va. La macchina di {A} prende sole."],
        male: ["Con le tendine tirate il pilota si crede in salotto e si appisola: la gara di {A} finisce in ghiaia."]
      } },
    "Cassetta di Canzoni Estive": { tag: "",
      acquazzone: {
        ok: ["Fuori diluvia, dentro è Ferragosto: il pilota guida rilassato come al mare e {A} balla al muretto.",
          "Il nastro si allunga e canta lento lento: il pilota rallenta a ritmo, giusto prima del lago. {A} applaude."],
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
        ok: ["Il pilota lo punta sulla visiera appannata: torna limpida, la curva spunta e {A} respira. ¦ Brezza.",
          "La pioggia entra dal finestrino: il ventilatore ricaccia le gocce fuori come un vigile. {A} applaude."],
        ferito: ["Il ventilatore si bagna, si inceppa e il pilota lo scuote: la macchina di {A} si ammacca il fianco."],
        perde: ["Due gocce nelle pile e il ventilatore fa l'ultimo giro di pale. {A} gli dà l'addio."],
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
          "Il ruotino saltella nel bagagliaio e fa da zavorra: la macchina di {A} resta piantata a terra e sfreccia. ¦ Piccolo ma pesa."],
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
        ok: ["Il cuscino sostiene la schiena del pilota: seduto comodo come sul divano, spinge il dritto e {A} passa.",
          "Su un sobbalzo il gatto di pezza para la testa del pilota contro il montante: lui resta lucido e {A} passa. ¦ Santo micio."],
        ferito: ["Il gatto salta sul cambio e infila la marcia sbagliata: clonk, e il cambio della macchina di {A} ora gratta."],
        perde: ["Il gatto di pezza vola dal finestrino con la sua faccia tonta: {A} lo guarda diventare un puntino."],
        male: ["Il gatto finisce sui pedali, il pilota non vuole schiacciargli la coda, frena e la gara di {A} finisce lì."]
      } },
    "Cestino da Picnic": { tag: "",
      acquazzone: {
        ok: ["Piove dentro: il pilota stende la tovaglia a quadretti sulle ginocchia e salva i fili. {A} applaude.",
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
        ok: ["Voce da aeroporto: «Manopola B, scatto tre, respira». Spia spenta, e {A} respira insieme a chi guida.",
          "L'ingegnere sente «fa toc toc» e traduce: «Cinghia lenta, vai piano in curva». La macchina di {A} tiene. ¦ Copia."],
        scappa: ["Alla radio qualcuno dice «secondo me»: senza dati l'ingegnere lascia il muretto di {A} per sempre."],
        ferito: ["«Ignora la spia», dice serafico l'ingegnere. La spia aveva ragione: l'auto di {A} ora perde un pannello."],
        male: ["«Entra!», «No, resta!», «Entra!»: l'auto di {A} obbedisce a tutti e si pianta nella ghiaia. ¦ Copia."]
      } },
    "Squadra Cambio Gomme": { tag: "",
      pitstop: {
        ok: ["La squadra balla sincronizzata e cambia quattro ruote: {A} non fa in tempo a sbattere le ciglia.",
          "Uno tiene la ruota, uno il bullone, uno il fiato: l'auto di {A} è già fuori, liscia come l'olio."],
        scappa: ["La squadra cambia gomme, tute e pure scuderia in tre secondi. Il box di {A} resta vuoto."],
        ferito: ["La squadra litiga su chi alza il cric: l'auto di {A} casca di muso e riparte col musetto ammaccato."],
        male: ["Quattro ruote, zero bulloni stretti: l'auto di {A} esce dai box e si siede per terra. Gara finita. ¦ Ciao ruote."]
      },
      guasto: {
        ok: ["La squadra sente il rumore, si guarda e dice in coro: «Sasso nel cerchio». Via il sasso, {A} respira.",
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
        ok: ["L'orologiaio incolla l'orecchio alla radio: «Salta il terzo dente». Aveva ragione, e {A} respira.",
          "Con le pinzette e la mano fermissima, l'orologiaio pesca una pagliuzza dal motore di {A}: spia spenta."],
        scappa: ["Il motore di {A} ticchetta fuori tempo: l'orologiaio lo considera un affronto personale e se ne va."],
        ferito: ["L'orologiaio ripara la spia con un ingranaggio di cucù: la macchina di {A} va, ma fa cù cù in curva."],
        male: ["«Riaprire domani, serve un pezzo svizzero», dice l'orologiaio. Il motore di {A} non arriva a stasera."]
      } },
    "Motorista di Astronavi": { tag: "",
      pitstop: {
        ok: ["Il motorista rifà il pieno contando alla rovescia: a «zero» l'auto di {A} decolla in perfetto ordine.",
          "Il motorista fa volteggiare i bulloni come in orbita e li riprende al volo: l'auto di {A} non ne perde uno."],
        scappa: ["Chiamano dal centro spaziale: c'è un satellite che tossisce. Il motorista decolla e pianta {A} a terra."],
        ferito: ["Per abitudine il motorista sgancia il «primo stadio»: l'auto di {A} riparte senza paraurti dietro."],
        male: ["Collaudo in assenza di gravità: il motorista appende l'auto di {A} a una gru e va a casa. Gara finita."]
      },
      guasto: {
        ok: ["«Su un razzo sarebbe grave, qui è un tubetto». Il motorista ride, lo fa stringere e {A} respira.",
          "Il motorista fa la procedura da emergenza lunare: calze, nastro, un tappo. Il motore di {A} atterra sano."],
        scappa: ["«Motore a benzina? Che cosa antica». Il motorista, commosso, lo fotografa e lascia {A} per un museo."],
        ferito: ["Il motorista apre il portellone d'emergenza: l'auto di {A} continua, con lo sportello che non chiude più."],
        male: ["«Abbiamo un problema», dice il motorista, e annulla la missione. L'auto di {A} rientra col carro attrezzi."]
      } },
    "Esperta di Telemetria": { tag: "s",
      pitstop: {
        ok: ["L'esperta punta il dito sul grafico: «Dietro a sinistra!» Era quella: l'auto di {A} riparte senza un difetto.",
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
        scappa: ["Il chirurgo si sfila i guanti, dice che il paziente è rumoroso e lascia {A} per un motore privato."],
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
        ok: ["«Puzza di manicotto!» L'ex dei rally detta dove mettere il nastro e il motore di {A} ringrazia.",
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
        ok: ["Il fisio massaggia il cofano con la crema al mentolo: le pieghe si distendono e l'auto di {A} respira.",
          "«Inspira e sgonfia». Il fisio fa fare stretching a tutto il box e la macchina di {A} riparte in forma."],
        scappa: ["Il fisio trova la schiena del capo box un disastro: lo porta via a fare cure e non torna da {A}."],
        ferito: ["Il fisio fa scrocchiare lo sportello per «sbloccarlo»: la macchina di {A} riparte con lo sportello storto."],
        male: ["Il fisio prescrive al motore di {A} due settimane di riposo. Il motore si spegne subito: è molto d'accordo."]
      },
      guasto: {
        ok: ["Dalla radio il fisio sente lo scricchiolio: «È contrattura da sedile, allenta la cinghia». E {A} esulta.",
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
        ok: ["«Se canta è sano, se stride è il perno». Il fabbro ascolta, fa battere due colpi e {A} respira.",
          "Il fabbro dice «un colpo secco, qui, col cric». Chi guida esegue, il motore di {A} si sveglia felice."],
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
          "Dal «tic tic» il gommista riconosce un chiodo: lo sfila con le pinze di famiglia e {A} esulta."],
        scappa: ["Spia del motore accesa. «Non è una gomma», dice il gommista, e lascia il box di {A} per non tornare più."],
        ferito: ["Il gommista rattoppa tutto col mastice del nonno: la macchina di {A} va, ma fischia come un bollitore."],
        male: ["«Il guasto è nelle gomme», giura il gommista. Era nel motore, che intanto fa puff: {A} torna a casa."]
      } },
    "Direttrice d'Orchestra": { tag: "",
      pitstop: {
        ok: ["La direttrice alza la bacchetta: quattro avvitatori in do, poi silenzio. L'auto di {A} è perfetta.",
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
        ok: ["«Chiudere i portelli!» Il meccanico di sottomarini sigilla ogni fessura: l'auto di {A} è a tenuta stagna.",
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
        ok: ["La spia si accende e la psicologa calma chi guida: «Respira e leggimi la sigla». Problema trovato, {A} esulta.",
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
        ok: ["Il capo cantiere mette i coni, fischia e nessuno sgarra: la macchina di {A} esce rifatta a regola d'arte.",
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
        scappa: ["Niente palco, niente pubblico, niente applausi per un fusibile: l'elettricista saluta {A} e va in tour."],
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
        ferito: ["Il cuoco versa acqua fredda sul motore come sugli spaghetti: l'auto di {A} va, col cofano deformato."],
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
          "L'idraulico fa sturare il tubo del radiatore con un colpo di ventosa: sbuffo, silenzio, {A} esulta."],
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
        ok: ["Il benzinaio ne sente di rumori sulla statale: «È il tappo del serbatoio allentato». Un giro e {A} respira.",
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
        ok: ["«È la lamiera che sbatte». Il carrozziere detta dove piegarla con la mano: silenzio, e {A} esulta.",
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
        scappa: ["Centralina nuova, roba da ragazzi: l'elettrauto si sente vecchio, lascia {A} e torna alla panchina."],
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
          "Il montatore suggerisce un tassello di legno nel punto che balla: balla finito, {A} esulta."],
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
          "La spia lampeggia e l'infermiera non perde la calma: «Ho visto di peggio». Guida la manovra e {A} si salva."],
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
        ok: ["L'arbitro sente il rumore, fischia «invasione!»: era un foglio nella presa d'aria. Via il foglio, {A} esulta.",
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
        ok: ["«Il tubo penzola? Due mezzi colli». Chi guida annoda seguendo il marinaio e {A} naviga tranquillo.",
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
          "Il giardiniere riconosce l'erba nella presa d'aria, la fa strappare con la radice: il motore di {A} respira."],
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
        ok: ["«Qualcosa rotola nel bagagliaio». Il traslocatore lo sa a orecchio, fa fissare la cassetta e {A} respira.",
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
        ok: ["L'addetta nota che il tempo cala sempre in curva tre: lì c'è il guaio, chi guida lo evita e {A} la abbraccia.",
          "Alla radio saltata, l'addetta scrive «TASTO BLU» sulla lavagna: chi guida legge e {A} esulta."],
        scappa: ["Il fumo cancella la lavagna: l'addetta la prende sul personale, se ne va e non segna più nulla a {A}."],
        ferito: ["L'addetta sventola la lavagna per scacciare il fumo e rompe il parabrezza della macchina di {A}."],
        male: ["L'addetta scrive il rimedio al contrario, allo specchio. Chi guida fa l'opposto: {A} è a piedi."]
      } },
    "Lavavetri": { tag: "",
      pitstop: {
        ok: ["Il lavavetri tira la spatola, il box ci vede finalmente benissimo e l'auto di {A} esce in perfetto ordine.",
          "Una passata al parabrezza, una al faro, due bulloni per cortesia: la macchina di {A} riparte perfetta."],
        scappa: ["Il semaforo lì fuori diventa rosso: il lavavetri molla {A} e corre a lavare un camion. Per sempre."],
        ferito: ["Il lavavetri appoggia il secchio sull'ala: la macchina di {A} parte e l'ala resta piegata."],
        male: ["Il lavavetri lava anche l'interno del motore, con molto sapone: la macchina di {A} non riparte."]
      },
      guasto: {
        ok: ["Il lavavetri vede dal vetro il tubo che gocciola: «Lì, sotto!» Lo stringe il box e {A} batte le mani.",
          "«Non è fumo, è il vetro appannato». Il lavavetri suggerisce di aprire il finestrino e {A} ringrazia."],
        scappa: ["Niente vetri nel motore di {A}: il lavavetri, deluso, va a lavare le vetrine del centro. Per sempre."],
        ferito: ["Il lavavetri butta un secchio d'acqua sulla spia: l'auto di {A} va, ma ha il cofano ondulato."],
        male: ["«Aspetta che insapono». Il lavavetri insapona il motore in fumo: la gara di {A} finisce in una nuvola."]
      } },
    "Radiotecnico": { tag: "",
      pitstop: {
        ok: ["Il radiotecnico parla in cuffia a tutto il box, uno per uno, in ordine: l'auto di {A} non ha più un difetto.",
          "Il radiotecnico sente il gommista mugugnare «è lenta» e gliela fa stringere: l'auto di {A} è a posto."],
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
          "Con una forcina infilata al posto giusto la parrucchiera ferma la spia: {A} applaude la forcina."],
        scappa: ["Il fumo le rovina la messa in piega: la parrucchiera si mette la cuffia e lascia la scuderia di {A}."],
        ferito: ["La parrucchiera soffia sul motore col phon: ora è caldo il doppio e il cofano di {A} si è imbarcato."],
        male: ["«Il tuo motore ha le doppie punte», dice la parrucchiera e taglia un cavo. Gara di {A} finita."]
      } },
    "Pasticciere": { tag: "",
      pitstop: {
        ok: ["Il pasticciere dosa il grasso con la sac à poche, preciso al grammo: l'auto di {A} scorre come crema.",
          "Il pasticciere decora i cerchioni, stende la vernice come glassa e l'auto di {A} è da vetrina."],
        scappa: ["Ha lasciato i bignè in forno: il pasticciere si toglie il cappello, urla e lascia {A} per sempre."],
        ferito: ["Il pasticciere incolla il paraurti col caramello: al primo caldo cola e l'auto di {A} lo perde a metà."],
        male: ["Il pasticciere mette lo zucchero a velo nel serbatoio «per bellezza». Il motore di {A} si caramella."]
      },
      guasto: {
        ok: ["«Se fuma, abbassa il forno!» Il pasticciere fa rallentare al punto giusto e il motore di {A} non si brucia.",
          "Il pasticciere annusa dalla radio: «Gomma, non caramello, il tubo di destra». Era lui: {A} respira."],
        scappa: ["Il fumo gli ricorda la torta bruciata del 2003: il pasticciere scoppia a piangere e abbandona {A}."],
        ferito: ["Il pasticciere consiglia di montare a neve l'olio: l'auto di {A} va, ma fa schiuma e ha il cofano gonfio."],
        male: ["«Ora deve riposare un'ora in frigo». Il pasticciere non transige: per {A} niente traguardo."]
      } },
    "Il Cugino Tuttofare": { tag: "",
      pitstop: {
        ok: ["«Ci penso io!» Stavolta il cugino ci pensa sul serio: fascette ovunque e l'auto di {A} tiene benissimo.",
          "Il cugino tira fuori il nastro da pacchi, tappa, stringe, rinforza: l'auto di {A} è pronta per la spedizione."],
        scappa: ["Il cugino deve montare la cucina alla zia: prende il trapano, pianta {A} e non torna più."],
        ferito: ["Al cugino avanzano tre viti: «Di troppo!» L'auto di {A} riparte con lo sportello che sbatte."],
        male: ["Il cugino ha rimontato il motore di {A} al contrario: la macchina va solo in retro, poi niente."]
      },
      guasto: {
        ok: ["Il cugino ha rifatto il bagno a mezzo paese: «È una guarnizione!» Era proprio quella, e {A} lo abbraccia.",
          "Il cugino dice «dai un colpetto sul cruscotto», la spia si spegne e il muretto di {A} resta a bocca aperta."],
        scappa: ["Il cugino promette «torno subito con l'attrezzo giusto». {A} aspetta ancora: non torna più."],
        ferito: ["Il cugino dice «dai un pugnetto al volante e passa»: non passa, e il volante di {A} rimane storto."],
        male: ["«Ma sì, è un filo, staccalo». Era il filo che teneva acceso tutto: la gara di {A} finisce qui."]
      } },
    "Quello con la Vite in Tasca": { tag: "",
      pitstop: {
        ok: ["Manca una vite. Lui fruga tra monete e scontrini e tira fuori la sua: entra giusta, {A} è a posto. ¦ Era ora.",
          "Dopo anni di attesa la vite in tasca trova il suo buco: lui si commuove e la macchina di {A} è intera."],
        scappa: ["Gli si buca la tasca: senza vite non è più nessuno. Molla {A} e va per strada a cercarla."],
        ferito: ["Vuole usare la sua vite a ogni costo, anche dove non va: l'auto di {A} riparte col cofano forato."],
        male: ["Toglie una vite buona per metterci la sua, che è da armadio. La ruota se ne va: {A} è fuori."]
      },
      guasto: {
        ok: ["«Ce l'ho!» La vite persa dal motore è identica alla sua: chi guida la avvita e {A} scoppia a ridere.",
          "Si fa descrivere alla radio il pezzo che balla, lo confronta con la sua vite e indovina: {A} resta di sasso."],
        scappa: ["Il guasto richiede un bullone. Un bullone! Lui si sente tradito e lascia {A} per la ferramenta."],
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
          "Il pensionato legge la spia con la lente del giornale e detta la soluzione lentamente: {A} passa la curva."],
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
        ok: ["«Metti la carta d'argento!» La mamma fa avvolgere il tubo come una teglia: il fumo smette e {A} applaude.",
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
          "Ripete a voce alta il commento sotto il video, scritto da un tizio: funziona, e il motore di {A} riparte."],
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
        ok: ["Punta la torcia sotto il cofano e grida «là!»: c'è un filo staccato che nessuno vedeva. {A} esulta.",
          "La radio salta: l'amico fa tre lampi con la torcia, chi guida capisce «frena piano» e {A} respira."],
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
        ok: ["Il portiere para il bullone che scappa, poi la gomma, poi il cric: l'auto di {A} riparte senza un graffio.",
          "«Mia!» Il portiere si tuffa sulla ruota che rotola: la squadra la monta e l'auto di {A} schizza fuori dal box."],
        scappa: ["C'è la partita del martedì: il portiere mette i guantoni nello zaino e lascia il box di {A} per sempre."],
        ferito: ["Il portiere rinvia la gomma di piede: rimbalza sull'ala di {A} e l'ala resta piegata."],
        male: ["Il portiere si butta sulla macchina di {A} gridando «mia!» e non la lascia più. Gara finita."]
      },
      guasto: {
        ok: ["Il portiere vede l'ala che vibra e urla «occhio!»: il pilota rallenta, la stringono e {A} respira.",
          "«Calma, è come un rigore». Il portiere respira, indovina il lato del guasto e {A} esulta."],
        scappa: ["Il fumo gli ricorda il campo dopo il temporale: il portiere, malinconico, lascia {A} per il calcetto."],
        ferito: ["Il portiere dà una manata di guantone sul cruscotto: la spia si offende e la fiancata di {A} si piega."],
        male: ["Il portiere aveva detto «lasciala, va fuori». Era il guasto: e la macchina di {A} non va più."]
      } },
    "Il Suocero col Metro": { tag: "",
      pitstop: {
        ok: ["Il suocero misura ogni ruota: «Questa è storta di un dito». La rimettono e l'auto di {A} è in squadra.",
          "Il suocero sfodera il metro, controlla tutto due volte e per la prima volta annuisce: auto di {A} perfetta."],
        scappa: ["Il suocero misura il box, dice che è piccolo e che da {A} non si aspettava altro. E se ne va."],
        ferito: ["Il suocero tiene il metro teso in mezzo alla corsia: l'auto di {A} ci passa sopra e si riga il fianco."],
        male: ["Manca mezzo centimetro: il suocero non autorizza la ripartenza. L'auto di {A} resta lì: gara finita."]
      },
      guasto: {
        ok: ["«Quel tubo avanza di quattro centimetri, si piega». L'aveva misurato ieri: {A} gli dà del genio.",
          "Dal suono il suocero calcola la distanza del guasto col pollice e il metro: ci becca, e {A} esulta."],
        scappa: ["Un rumore non si misura col metro: il suocero lo riavvolge con uno scatto, offeso, e lascia {A}."],
        ferito: ["Il suocero vuole una misura a motore acceso: il metro si riavvolge, frusta il faro di {A} e lo crepa."],
        male: ["«Te l'avevo detto di comprarne una più grande». Il suocero spegne il motore: {A} si ritira per principio."]
      } },
    "La Tirocinante al Primo Giorno": { tag: "s",
      pitstop: {
        ok: ["La tirocinante legge il manuale ad alta voce, pagina giusta: la squadra sistema a puntino l'auto di {A}.",
          "La tirocinante arriva con il cacciavite giusto prima ancora che lo chiedano: la sosta di {A} è perfetta."],
        scappa: ["Il primo giorno finisce alle cinque: la tirocinante timbra e non si presenta mai più al box di {A}."],
        ferito: ["La tirocinante chiede «questo dove va?» troppo tardi: l'auto di {A} riparte senza mezzo paraurti."],
        male: ["La tirocinante chiude le gomme nell'armadietto e scorda la combinazione: la gara di {A} finisce lì."]
      },
      guasto: {
        ok: ["«Al corso dicevano: prima il fusibile». È l'unica che ha studiato: aveva ragione e {A} esulta.",
          "La tirocinante ha annotato tutti i rumori sul taccuino: trova il suo numero tre, lo sistema e {A} esulta."],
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
        ok: ["Alza l'apparecchio acustico, sente un fischio che i giovani non sentono e indica il tubo: {A} esulta.",
          "«Me l'hanno spiegato stamattina!» È l'unica cosa che ricorda, ed è quella giusta: {A} gli dà un bacio."],
        scappa: ["L'apprendista dice che questo mestiere non fa per lui: vuole provare il surf. E lascia {A}."],
        ferito: ["L'apprendista capisce «aglio» invece di «olio»: l'auto di {A} va, profuma e sputa un pezzo di fondo."],
        male: ["«Cosa?», «Cosa?», «Cosa?» Alla decima domanda il motore di {A} si è già spento."]
      } },
    "Il Poeta di Officina": { tag: "",
      pitstop: {
        ok: ["Il poeta declama un'ode al bullone: i meccanici piangono, lavorano meglio e l'auto di {A} fila che è poesia.",
          "Il poeta conta le sillabe e la squadra lavora a ritmo, ogni verso una gomma: auto di {A} in perfetta rima."],
        scappa: ["Il poeta vede un tramonto sul parcheggio: lo segue a piedi e del box di {A} non si ricorda più."],
        ferito: ["Il poeta si incanta davanti a una ruota lucida: l'auto di {A} riparte col musetto ammaccato."],
        male: ["Il poeta scrive l'elegia del motore di {A}, che ascolta, si commuove e si spegne per sempre."]
      },
      guasto: {
        ok: ["«Il tuo pistone sospira in do minore». Detto così pare niente, ma è la diagnosi giusta: {A} ringrazia.",
          "Il poeta riconosce la rima stonata del motore, fa stringere la vite giusta e il verso di {A} torna."],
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
          "La signora consiglia bicarbonato e aceto sulla spia incrostata: frizza, si pulisce e {A} respira."],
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
          "Ha l'orecchio di chi sente le ciabatte di sopra: becca il cigolio al primo colpo e {A} gli offre le scale."],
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
        ok: ["«Il rumore è un M8 allentato, serie del '92». Il collezionista lo detta al box e il motore di {A} è salvo.",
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
          "Il mago sente il sibilo: «Io i buchi li trovo a orecchio». Trova quello nel tubo e {A} applaude."],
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

    // ---------------- 🃏 L'ASSO NELLA MANICA ----------------
    "Lo Sponsor di Materassi": { tag: "",
      caos: {
        ok: ["Cane in pista, tutti inchiodano: lo sponsor apre un materasso, il cane ci crolla sopra e {A} esulta.",
          "Nebbia fitta: lo sponsor allinea i materassi bianchi lungo il bordo e l'auto di {A} trova la strada."],
        perde: ["Nel caos {A} sbadiglia in diretta. Lo sponsor si offende a morte, straccia il contratto e se ne va."],
        ferito: ["Lo sponsor lancia un materasso per proteggere l'auto di {A}: centra in pieno lo specchietto e lo stacca."],
        male: ["Un matrimoniale plana in pista e si infila sotto l'auto di {A}: ruote per aria, gara finita. ¦ A molle."]
      },
      reclamo: {
        ok: ["Lo sponsor offre ai commissari cinque minuti di prova materasso. Si svegliano la sera: {A} è fuori dai guai.",
          "«La scuderia di {A} dorme tranquilla», giura lo sponsor in pigiama. I commissari sbadigliano e archiviano."],
        perde: ["Lo sponsor scopre che {A} dorme su un materasso della concorrenza. Si offende e porta via tutto."],
        ferito: ["Lo sponsor lancia una rete a molle per mostrare quant'è elastica: sull'auto di {A} resta un bel graffio."],
        male: ["Lo sponsor regala un materasso al commissario capo: «Corruzione!» Scuderia di {A} esclusa. ¦ Era in prova."]
      } },
    "Il Regolamento Imparato a Memoria": { tag: "s",
      caos: {
        ok: ["Semaforo rotto, nessuno sa che fare. {A} cita il comma 12: «Si passa a passo d'uomo», e sfila davanti.",
          "Nella nebbia {A} recita a memoria pagina 84: fari gialli permessi. Gli altri cercano ancora l'interruttore."],
        perde: ["{A} cita un comma che non esiste, se ne accorge in diretta e da lì non ne ricorda più nemmeno uno."],
        ferito: ["{A} cita la regola sulle bandiere ma salta una riga: il pilota frena tardi e storce il musetto."],
        male: ["{A} detta la regola 7, vecchissima: «Fermarsi a far bere i cavalli». Il pilota esegue: gara finita."]
      },
      reclamo: {
        ok: ["{A} recita l'articolo 40 a occhi chiusi. Il commissario apre il libro, controlla, si leva il cappello.",
          "«Comma 3, nota in piccolo, pagina 211!» {A} non sbaglia una virgola e i commissari chiedono un autografo."],
        perde: ["{A} corregge il commissario tre volte: quello sequestra il regolamento. ¦ «Lo studio io, adesso»."],
        ferito: ["{A} detta il comma sugli specchietti: il commissario lo verifica tirando, e uno gli resta in mano."],
        male: ["{A} trova l'articolo che dà ragione ai commissari e lo legge ad alta voce. Bandiera nera. ¦ Onestà."]
      } },
    "La Meteorologa in Contatto Diretto": { tag: "",
      caos: {
        ok: ["«Tra dieci secondi si vede tutto», sussurra la meteorologa. L'auto di {A} parte in anticipo e passa.",
          "La meteorologa chiede alla nebbia di spostarsi un po' a sinistra. La nebbia obbedisce e {A} passa."],
        perde: ["La meteorologa sbaglia una previsione, chiede scusa al cielo e parte in pellegrinaggio. {A} la saluta."],
        ferito: ["«Vento a favore, fidatevi!» Era contrario: l'auto di {A} si prende un cartellone e piega l'ala."],
        male: ["«Sole pieno», dice. L'auto di {A} affoga nell'unica pozzanghera del mondo: gara finita. ¦ Errore del cielo."]
      },
      reclamo: {
        ok: ["«Commissario, ha il bucato fuori e piove tra un minuto!» Lui corre a casa e il caso di {A} si chiude.",
          "«Commissario, quel ginocchio domani passa». Lui prova a piegarlo, esulta e si scorda del caso di {A}."],
        perde: ["La meteorologa annuncia grandine sul capo commissario: bandita per sempre dal circuito. {A} la saluta."],
        ferito: ["La meteorologa giura che è stata la grandine e la imita a sassate di ghiaia: il cofano di {A} è una grattugia."],
        male: ["La meteorologa dice ai commissari che {A} le ha chiesto di far piovere sui rivali. La gara finisce qui."]
      } },
    "Il Dossier sui Rivali": { tag: "s",
      caos: {
        ok: ["Dal dossier: «Il rivale ha paura dei cani». C'è un cane in pista, lui si blocca, e {A} passa di lato.",
          "Il dossier dice che il rivale va in tilt senza radio. La radio salta: {A} sfoglia, sorride e aspetta."],
        perde: ["Il vento spalanca il dossier: centotré pagine volano sul rettilineo e {A} non le rivede più."],
        ferito: ["{A} legge la pagina sbagliata: il pilota schiva un nemico inesistente e rompe l'ala sul cordolo."],
        male: ["Il dossier consiglia «seguilo, sa dove va». Il rivale va ai box: {A} ci va dietro e finisce la gara lì."]
      },
      reclamo: {
        ok: ["{A} appoggia il dossier sul tavolo: «E loro, allora?» I commissari leggono fino a sera e si dimenticano.",
          "Il dossier contiene la foto di un rivale con lo stesso pezzo. {A} la mostra: «Regolare». Caso chiuso."],
        perde: ["I commissari sfogliano il dossier di {A}, trovano le proprie pagine e se lo tengono. ¦ Per sempre."],
        ferito: ["Controllo per il dossier: un commissario si appoggia sull'ala della macchina di {A} a leggerlo. Crac."],
        male: ["Nel dossier c'è anche la scheda del commissario, con voto 4. Lui la legge. {A} torna a casa a piedi."]
      } },
    "L'Avvocata di Fiducia": { tag: "",
      caos: {
        ok: ["Il cane in pista abbaia, l'avvocata gli legge i suoi diritti: lui se ne va offeso e l'auto di {A} passa.",
          "Radio muta: l'avvocata scrive «sorpassare» su carta da bollo e la sventola dal muretto di {A}. Funziona."],
        perde: ["L'avvocata vede il caos, fiuta mille cause e corre a dare biglietti da visita. Non torna più da {A}."],
        ferito: ["L'avvocata sventola il codice per fermare la macchina di sicurezza: le vola di mano e ammacca il muso di {A}."],
        male: ["L'avvocata dà trenta giorni alla nebbia per andarsene. L'auto di {A} non aspetta: ghiaia e gara finita."]
      },
      reclamo: {
        ok: ["«Obiezione!» L'avvocata trova al comma sette che il fatto è troppo buffo per essere punito. {A} è a posto.",
          "L'avvocata parla due ore senza respirare. I commissari firmano qualunque cosa e {A} esulta. ¦ Anche il conto."],
        perde: ["L'avvocata vince il caso, presenta a {A} una parcella lunga come un rotolo e va dal cliente successivo."],
        ferito: ["L'avvocata chiede il sopralluogo: trenta persone si appoggiano all'auto di {A} e la portiera si piega."],
        male: ["L'avvocata, per sbaglio, difende benissimo la scuderia rivale. Bandiera nera per {A}. ¦ Lei si inchina."]
      } },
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
    "Il Motore di Riserva": { tag: "",
      caos: {
        ok: ["Con la macchina di sicurezza c'è tempo per un caffè: {A} fa montare il motore di riserva, fresco di riposo.",
          "Salta la corrente: il motore di riserva fa andare la radio di {A} e pure la macchina del caffè. ¦ Ristretto."],
        perde: ["Il motore di riserva rotola giù dal carrello, infila il cancello e se ne va. {A} lo saluta. ¦ Libero."],
        ferito: ["Il carrello col motore di riserva si mette in moto nel caos e tampona l'auto di {A}: paraurti storto."],
        male: ["Nel trambusto rimontano il motore di riserva al contrario: l'auto di {A} va solo indietro. Gara finita."]
      },
      reclamo: {
        ok: ["Sotto il telo il motore di riserva dorme in copertina. I commissari escono in punta di piedi: {A} esulta.",
          "I commissari contano i motori, arrivano a due e si confondono: «Qual è quello vero?» Per {A} finisce bene."],
        perde: ["I commissari sequestrano il motore di riserva come «prova» e lo portano via in carriola. {A} agita la mano."],
        ferito: ["Per pesare il motore di riserva i commissari lo poggiano sul cofano di {A}. Ora il cofano è concavo."],
        male: ["I commissari scoprono che il motore di riserva è di una falciatrice. Esclusione per {A}. ¦ Taglia bene."]
      } },
    "L'Amico in Direzione Gara": { tag: "s",
      caos: {
        ok: ["L'amico in direzione gara sventola la bandiera giusta un attimo prima: {A} ha già capito, gli altri no.",
          "L'amico dice: «Fossi in te, metterei le gomme da pioggia». {A} obbedisce. Un minuto dopo, il diluvio."],
        perde: ["L'amico di {A} si vergogna di aver suggerito troppo e chiede il trasferimento ai parcheggi."],
        ferito: ["L'amico manda la macchina di sicurezza troppo presto: il pilota di {A} inchioda e si graffia il fondo."],
        male: ["Per non sembrare di parte, l'amico punisce solo {A}: bandiera nera. ¦ «Niente di personale»."]
      },
      reclamo: {
        ok: ["L'amico ricorda che da bambini {A} gli prestò la merendina. «Il fascicolo lo perdo un attimo», dice.",
          "L'amico legge l'accusa, trova una virgola fuori posto e rimanda tutto al mittente. {A} respira."],
        perde: ["L'amico difende {A} con troppa passione: lo trasferiscono al campionato delle carriole."],
        ferito: ["L'amico prova di persona il pezzo sospetto della macchina di {A} e lo richiude con la scocca storta."],
        male: ["L'amico scopre che {A} non l'ha invitato al compleanno e sventola la bandiera nera. ¦ Nemmeno la torta."]
      } },
    "Il Drone in Ricognizione": { tag: "s",
      caos: {
        ok: ["Nella nebbia il drone accende la lucina e vola basso: l'auto di {A} lo segue come un'oca la mamma.",
          "Il drone vede un materassino volato oltre la curva. {A} urla «Frena!»: il pilota lo schiva, gli altri no."],
        perde: ["Il drone segue un gabbiano, fa amicizia e parte con lo stormo verso il mare. {A} resta a guardare il cielo."],
        ferito: ["Il drone atterra sull'antenna dell'auto di {A} per riposarsi e la piega a novanta gradi."],
        male: ["Il pilota di {A} vede il drone, saluta in posa a due mani e si pianta nella ghiaia. Gara finita."]
      },
      reclamo: {
        ok: ["Il drone mostra il filmato ai commissari: si vedono pure loro col gelato. Indagine chiusa, {A} ringrazia.",
          "Il drone ronza sopra il tavolo dei commissari finché volano tutte le carte. Senza fascicolo, {A} è a posto."],
        perde: ["Il drone spia dalla finestra: il commissario lo acchiappa col retino da farfalle. {A} non lo rivede più."],
        ferito: ["Il drone porta le prove appese a un gancio, le molla dall'alto e la cartellina sfonda il faro di {A}."],
        male: ["Il video del drone mostra benissimo la scorciatoia di {A} tra le bancarelle: bandiera nera. ¦ Che qualità."]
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
    "L'Accordo coi Doppiati": { tag: "s",
      caos: {
        ok: ["Il doppiato mantiene la promessa: si fa da parte, saluta con la mano e fa passare l'auto di {A}. ¦ Lasagne.",
          "Tre doppiati in fila fanno da apripista nella nebbia: l'auto di {A} li segue e sbuca davanti a tutti."],
        perde: ["Il doppiato scopre che le lasagne promesse erano surgelate: l'accordo è rotto per sempre, {A} sospira."],
        ferito: ["Il doppiato si scansa con troppa cortesia, dal lato sbagliato: la fiancata di {A} si riga fino in fondo."],
        male: ["Tutti i doppiati si scansano insieme: l'auto di {A} li schiva, si pianta nella ghiaia e la gara finisce."]
      },
      reclamo: {
        ok: ["I doppiati arrivano in delegazione: «{A} ci saluta sempre!» Il commissario si commuove e strappa il verbale.",
          "Un doppiato giura che si è fatto superare di sua volontà, perché andava a fare pipì. {A} esce dai guai."],
        perde: ["Interrogato, un doppiato spiffera tutto, anche le lasagne. L'accordo è sciolto e {A} se la cava per un pelo."],
        ferito: ["Per rifare la scena ai commissari, il doppiato tampona con garbo l'auto di {A}: fanale in pezzi."],
        male: ["Il doppiato porta ai commissari il contratto firmato col sugo. «Accordo vietato»: fuori la scuderia di {A}."]
      } },
    "Il Tunnel del Vento in Garage": { tag: "",
      caos: {
        ok: ["Nebbia in pista: {A} accende il ventolone di casa, la soffia in tribuna e il pilota rivede la curva.",
          "Arriva il ventaccio, ma {A} l'ha già provato col ventolone in garage: «Tieni la destra!». E passa."],
        perde: ["{A} accende il ventolone al massimo per il caos: decolla il ventilatore stesso. Addio tunnel."],
        ferito: ["Il ventolone soffia una sedia del garage sulla macchina di {A} in uscita: fiancata graffiata."],
        male: ["Provata col ventolone al rovescio, la macchina di {A} fa una giravolta e si pianta nella ghiaia. Fine."]
      },
      reclamo: {
        ok: ["{A} mette i commissari davanti al ventolone: parrucche al vento, risate, e l'indagine vola via con loro.",
          "{A} mostra il pezzo sospetto nel tunnel col fumo rosa: è così bello che il commissario lo approva."],
        perde: ["I commissari si portano il tunnel del vento in ufficio per l'afa: {A} non lo rivedrà. ¦ Fresco gratis."],
        ferito: ["Nel test il ventolone strappa lo specchietto della macchina di {A}. I commissari prendono nota."],
        male: ["Il commissario prova il tunnel e il parrucchino finisce nell'elica. Offesissimo, squalifica {A}."]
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
    "La Miscela Segreta": { tag: "",
      caos: {
        ok: ["Dietro la macchina di sicurezza gli altri si raffreddano, {A} no: la miscela bolle e il pilota schizza via.",
          "La miscela profuma di torta: i rivali rallentano ad annusare e la macchina di {A} li infila tutti."],
        perde: ["Un meccanico scambia la miscela per zuppa e la offre a tutti. A {A} non resta nemmeno una goccia."],
        ferito: ["La miscela borbotta nel serbatoio: il motore di {A} fa un singhiozzo e ora ha un rumorino fisso."],
        male: ["La miscela aveva un ingrediente di troppo: il motore di {A} fa una bolla enorme e si addormenta. Fine gara."]
      },
      reclamo: {
        ok: ["I commissari annusano la miscela: sa di nonna e di limone. «Questa è cucina», dicono, e assolvono {A}.",
          "{A} dichiara gli ingredienti: acqua, amore, un pizzico di sale. Il commissario la assaggia e approva."],
        perde: ["I commissari sequestrano la miscela come «prova». La tengono in frigo: {A} non la vedrà più."],
        ferito: ["Il commissario versa la miscela sul cofano per annusarla meglio: la vernice di {A} fa le bollicine."],
        male: ["Il commissario riconosce il profumo: è il suo pranzo di ieri, mai più visto. «Siete stati voi!» Fuori {A}."]
      } },
    "Il Vecchio Diario di Gara": { tag: "s",
      caos: {
        ok: ["Pagina dodici, a matita: «Nella nebbia segui l'odore della porchetta». La macchina di {A} passa. ¦ Grazie, nonno.",
          "Il diario dice: «Semaforo matto? Guarda il barista, parte prima lui». {A} avvisa e il pilota scatta primo."],
        perde: ["Il vento sfoglia il diario e porta le pagine in cielo, una per una. {A} acchiappa solo la copertina."],
        ferito: ["Il diario consiglia: «Sali sul cordolo, è basso». L'hanno alzato: l'auto di {A} ha il fondo graffiato."],
        male: ["Il diario dice «a sinistra c'è la scorciatoia». Nel 1961. Oggi c'è il chiosco: gara di {A} finita."]
      },
      reclamo: {
        ok: ["Tra le pagine c'è la foto del commissario capo da bambino che fa lo stesso trucco. {A} è fuori dai guai.",
          "I commissari leggono il diario, scoprono una storia d'amore a pagina 40 e dimenticano il caso di {A}."],
        perde: ["Un commissario si porta il diario a casa «per finire il capitolo». {A} non lo rivedrà."],
        ferito: ["Il commissario posa il diario, rilegato in ferro, sul parabrezza dell'auto di {A}: crepa da angolo a angolo."],
        male: ["Sul diario, sottolineato: «Fatto apposta, nessuno se n'è accorto». I commissari sì: {A} va a casa."]
      } },
    "L'Ufficio Stampa": { tag: "r",
      caos: {
        ok: ["L'ufficio stampa dichiara in diretta: «La nebbia l'abbiamo voluta noi». I rivali rallentano: {A} passa.",
          "Radio saltata: l'ufficio stampa scrive «GIRA!» su uno schermo da conferenza. Il pilota di {A} obbedisce."],
        perde: ["L'ufficio stampa trova un cliente più fotogenico e, a metà caos, smette di parlare di {A}."],
        ferito: ["Per la foto perfetta l'ufficio stampa fa rallentare il pilota di {A}: da dietro ammaccano il paraurti."],
        male: ["L'ufficio stampa annuncia il ritiro di {A} per errore. Il pilota lo legge, sospira e si ritira davvero."]
      },
      reclamo: {
        ok: ["L'ufficio stampa scrive: «{A} indaga sui commissari». Loro si spaventano e chiudono il caso di corsa.",
          "Comunicato strappalacrime sul pilota e il suo pesce rosso: il commissario singhiozza e archivia {A}."],
        perde: ["L'ufficio stampa si dimette con un comunicato bellissimo. {A} lo legge tre volte, poi piange."],
        ferito: ["Conferenza stampa sul cofano della macchina di {A}: sei giornalisti seduti, e il cofano è una conca."],
        male: ["L'ufficio stampa nega tutto, anche di avere una macchina. I commissari prendono nota: fuori {A}."]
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
    "Il Trucco al Limite del Regolamento": { tag: "s",
      caos: {
        ok: ["Nel caos {A} tira fuori il trucco: passare dal prato si può, «se serve». E serve moltissimo.",
          "La radio salta: il trucco è un fazzoletto rosso dal muretto. Il pilota di {A} legge e schiva il caos."],
        perde: ["Il trucco funziona una volta sola: nel caos lo vede tutta la pista e {A} non lo userà mai più."],
        ferito: ["Il trucco era passare rasente al cordolo: rasente sì, ma la macchina di {A} ci lascia il fondo."],
        male: ["Il trucco era al limite: il limite si è spostato di un metro. Bandiera nera per la macchina di {A}."]
      },
      reclamo: {
        ok: ["Il commissario misura il trucco col righello: ci sta per un capello. «Bravissimi», borbotta a {A}.",
          "Tre ore a discutere se il trucco è vietato: il regolamento non ha la parola. {A} esulta."],
        perde: ["I commissari graziano {A}, ma scrivono subito il divieto nuovo: il trucco muore lì, con un timbro."],
        ferito: ["Per cercare il trucco i commissari smontano il cofano di {A} e lo rimettono storto."],
        male: ["Il commissario conosce il trucco: l'aveva inventato lui nel '92. Bandiera nera per {A}, col sorriso."]
      } },
    "Il Contratto con una Clausola": { tag: "s",
      caos: {
        ok: ["Clausola in piccolo: «Se suona la banda, la scuderia passa». {A} fischietta una marcia e il rivale obbedisce.",
          "Clausola 8: «In caso di nebbia, il rivale dà la precedenza». Lui legge, sbuffa e lascia passare {A}."],
        perde: ["Nella confusione una capra si mangia il contratto, clausola compresa. {A} le augura buona digestione."],
        ferito: ["{A} legge le note in piccolo invece di guardare la pista e non avvisa: l'auto striscia il muro."],
        male: ["Ultima riga in piccolo: «In caso di caos ci si ritira». {A} ha firmato senza occhiali. ¦ Ahi."]
      },
      reclamo: {
        ok: ["I commissari cercano la clausola con la lente, si addormentano a pagina 80 e la scuderia di {A} è salva.",
          "La clausola dice che il reclamo vale solo il 30 febbraio. I commissari controllano il calendario: {A} a posto."],
        perde: ["Il commissario capo chiede in prestito il contratto per copiarselo e non lo restituisce più a {A}."],
        ferito: ["La clausola impone un'ispezione «col peso di tre commissari sul cofano»: {A} trova l'ala a terra."],
        male: ["La clausola, letta con gli occhiali, dice l'esatto contrario. Il commissario sorride: {A} va a casa."]
      } },
    "Il Generatore di Emergenza": { tag: "r",
      caos: {
        ok: ["Salta la corrente e i maxischermi: il generatore di {A} ruggisce, il muretto resta acceso, gli altri no.",
          "Nebbia: il generatore accende un faro da stadio sul box di {A}. Il pilota lo vede da un chilometro."],
        perde: ["Il generatore starnutisce tre volte, fa una nuvola nera e si spegne per l'eternità. {A} lo saluta."],
        ferito: ["Il cavo del generatore attraversa la corsia: la macchina di {A} ci inciampa e perde un pezzo di ala."],
        male: ["Il generatore dà una scossa così allegra che la macchina di {A} si spegne per simpatia. Fine."]
      },
      reclamo: {
        ok: ["Salta la luce in direzione gara: {A} presta il generatore e i commissari, rinfrescati, chiudono un occhio.",
          "Il generatore alimenta il ventilatore dei commissari, sudatissimi. Riconoscenti, assolvono {A}."],
        perde: ["I commissari attaccano al generatore di {A} la loro macchina del caffè e se lo portano via."],
        ferito: ["Il generatore vibra così tanto durante l'ispezione che la portiera della macchina di {A} si storce."],
        male: ["Il generatore copre le parole di {A}: i commissari capiscono «colpevole» e sventolano la bandiera nera."]
      } },
    "La Controfigura": { tag: "",
      caos: {
        ok: ["La controfigura finge un tuffo scenico nell'erba: tutti si voltano a guardare e l'auto di {A} sfila.",
          "La controfigura si tuffa dietro un ombrellone volato e lo placca con capriola. La strada di {A} è libera."],
        perde: ["La controfigura fa una caduta così bella che un regista se la porta via al cinema. {A} applaude."],
        ferito: ["La controfigura salta sull'auto di {A} in corsa lenta, come nei film: il tettuccio si piega."],
        male: ["La controfigura, per scena, sventola bandiera rossa. Il pilota di {A} si ferma, spegne e va a casa."]
      },
      reclamo: {
        ok: ["La controfigura si presenta vestita da {A} e si scusa con tanto pianto che i commissari la consolano.",
          "La controfigura rifà il contatto al rallentatore, con le braccia. Applausi: il caso di {A} è archiviato."],
        perde: ["La controfigura si prende la colpa, viene bandita dal circuito e saluta {A} con un inchino."],
        ferito: ["La controfigura mostra ai commissari come è andata, usando la vera auto: specchietto di {A} a penzoloni."],
        male: ["I commissari vedono {A} in doppia copia: «Sostituzione non ammessa!» Scuderia esclusa."]
      } },
    "Il Falco Addestrato": { tag: "r",
      caos: {
        ok: ["Il falco piomba sul cappellino dimenticato in pista e lo porta via: la macchina di {A} passa pulita.",
          "Nebbia: il falco vola sopra la macchina di {A} e il pilota lo segue come un faro con le ali."],
        perde: ["Il falco vede una piccioncina oltre la tribuna, lascia il guanto e non torna mai più da {A}."],
        ferito: ["Il falco si posa sull'antenna per riposare: l'antenna della macchina di {A} si piega a gancio."],
        male: ["Il falco scambia lo specchietto per un topo e tira così forte che la macchina di {A} va in ghiaia. Fine."]
      },
      reclamo: {
        ok: ["Il falco si posa sul fascicolo di {A} e fissa il commissario. Nessuno osa toglierlo: caso rinviato.",
          "Il commissario voleva un falco da bambino: lo tiene sul braccio per un'ora e firma «tutto a posto» a {A}."],
        perde: ["Il falco di {A} ruba il panino al commissario capo: bandito a vita dalla pista. Resta il guanto vuoto."],
        ferito: ["Il falco controlla il pezzo sospetto al posto dei commissari e ci lascia un graffio. Sulla macchina di {A}."],
        male: ["Il falco ruba la penna al commissario e la lascia cadere sul bottone «squalifica». Di {A}."]
      } },
    "Il Portafortuna di Famiglia": { tag: "",
      caos: {
        ok: ["{A} stringe l'amuleto della bisnonna: un colpo di vento porta via la nebbia davanti, solo davanti.",
          "Il portafortuna scivola di tasca, {A} si china a raccoglierlo e lì sotto trova il cavo della radio staccato."],
        perde: ["L'amuleto di {A} finisce in un tombino con un plin. La bisnonna lo diceva: non portarlo alle corse."],
        ferito: ["{A} agita l'amuleto per scacciare la sfortuna, il filo si rompe e la pietra crepa il faro dell'auto."],
        male: ["L'amuleto protegge dal malocchio, non dalle buche: l'auto di {A} ne prende una enorme. Fine."]
      },
      reclamo: {
        ok: ["Il commissario vede l'amuleto: «Ce l'aveva mia nonna!» Va a telefonarle e il verbale di {A} resta lì.",
          "Il portafortuna ondeggia davanti al commissario, che perde il filo e conclude: «Ma sì, va bene, {A}»."],
        perde: ["Il commissario chiede di tenerlo «solo un attimo». È passato un quarto d'ora: {A} non lo rivedrà."],
        ferito: ["{A} batte l'amuleto sul tavolo per scongiuro: rimbalza fuori dalla finestra e ammacca il cofano."],
        male: ["Il commissario è superstizioso: «Amuleto? Aiuto proibito!» Fuori la scuderia di {A}. ¦ Toccando ferro."]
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
    "Il Furgone delle Piadine": { tag: "r",
      caos: {
        ok: ["Il profumo di piadina arriva in pista: il commissario molla le bandiere confuse e {A} trova strada libera.",
          "Radio muta: il furgone suona il clacson a tempo, un colpo vuol dire «spingi». Il pilota di {A} spinge."],
        perde: ["Il furgone finisce la farina e torna al paese per sempre. Il muretto di {A} resta a digiuno."],
        ferito: ["Un foglio unto si stampa sul parabrezza di {A}: il pilota va alla cieca e gratta la fiancata sul muro."],
        male: ["Il furgone si piazza in pista a servire: il pilota di {A} si mette in fila e la gara finisce lì."]
      },
      reclamo: {
        ok: ["Il commissario voleva squalificare {A}, poi assaggia la piadina con la rucola. «Caso non sussiste».",
          "Il piadinaro giura che il pezzo sospetto è la sua teglia. È vero! I commissari ridono e assolvono {A}."],
        perde: ["I commissari multano il furgone per parcheggio: se ne va coi fornelli e non torna più da {A}."],
        ferito: ["Il furgone fa manovra per servire i commissari e tocca l'ala della macchina di {A}. Piega al formaggio."],
        male: ["La piadina del commissario era fredda. Lui non perdona: bandiera nera per la macchina di {A}."]
      } },
    "Il Cane del Paddock": { tag: "",
      caos: {
        ok: ["Il cane del paddock trova la salsiccia che bloccava la corsia e se la porta via: la macchina di {A} passa.",
          "Radio saltata: il cane porta in bocca il bigliettino di {A} fino ai box, scodinzolando. ¦ Posta a zampe."],
        perde: ["Il cane trova una cagnolina nella scuderia rivale e si trasferisce. {A} gli lascia la ciotola."],
        ferito: ["Il cane, felice del caos, salta sul cofano di {A} per guardare: lascia graffi a forma di unghie."],
        male: ["Il cane si addormenta sui cavi e stacca la radio: il pilota di {A} si perde nel prato. Gara finita."]
      },
      reclamo: {
        ok: ["Il cane porta al commissario una ciabatta ritrovata: era la sua, persa da un anno. {A} è fuori guai.",
          "Il cane posa il muso sulla scarpa del commissario e sospira: nessuno osa punire la scuderia di {A}."],
        perde: ["Il cane segue il commissario fino a casa e lì rimane, sul divano. {A} manda la sua cuccia."],
        ferito: ["Il cane rosicchia le prove, poi passa al paraurti di {A}: restano i denti stampati."],
        male: ["Il cane ritrova sotto il sedile una scatola di pezzi vietati e la porta al commissario. Fine per {A}."]
      } },
    "La Previsione della Nonna": { tag: "s",
      caos: {
        ok: ["La nonna dice «mi fa male il ginocchio, arriva la nebbia». Arriva. {A} aveva già acceso i fari.",
          "La nonna aveva detto «oggi vedi le anatre». {A} avvisa: il pilota frena prima di tutti e le saluta."],
        perde: ["La nonna annuncia «oggi non ne azzecco una». Azzecca solo quella: {A} non le chiederà mai più niente."],
        ferito: ["La nonna prevede sole: piove. Il pilota di {A} scivola e ci rimette il paraurti."],
        male: ["La nonna sente che la gara finisce presto. {A} le dà retta e la macchina si spegne per obbedire."]
      },
      reclamo: {
        ok: ["La nonna aveva avvertito: «Domani ti chiamano i commissari, porta i biscotti». {A} li ha. Assoluzione.",
          "La nonna guarda il commissario: «Lei tossisce, ha preso freddo». Gli dà la sciarpa e lui assolve {A}."],
        perde: ["La nonna viene chiamata a testimoniare, si offende e giura che non prevederà più niente per {A}."],
        ferito: ["La nonna aveva detto «troveranno un graffio». Per non smentirla, il commissario ne fa uno all'auto di {A}."],
        male: ["La nonna dice al commissario: «Oggi lei squalifica qualcuno, lo sento». Lui non la delude: fuori {A}."]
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
    "La Sfera di Cristallo": { tag: "",
      caos: {
        ok: ["La sfera si appanna prima della nebbia vera: {A} fa accendere i fari un minuto in anticipo. ¦ Magia.",
          "{A} vede un pallone nella sfera: era il riflesso di quello vero. Avvisato per primo, il pilota lo schiva."],
        perde: ["La sfera scivola dal muretto, rotola nel tombino e non dà più segni. {A} dice addio al futuro."],
        ferito: ["La sfera di {A} riflette il sole in faccia al pilota: un attimo alla cieca e la fiancata si graffia."],
        male: ["La sfera si fa nera e {A} ferma il pilota: era un dito sul vetro. La macchina non riparte."]
      },
      reclamo: {
        ok: ["{A} fa guardare la sfera al commissario: lui ci vede la pensione, sorride e firma l'assoluzione.",
          "La sfera dice «il commissario perderà le chiavi». Le perde. Spaventato, lascia in pace {A}."],
        perde: ["Il commissario sequestra la sfera come «dispositivo non omologato». {A} non la vedrà mai più."],
        ferito: ["Il commissario guarda la sfera, si spaventa e la lascia cadere sulla macchina di {A}: cofano ammaccato."],
        male: ["Nella sfera compare chiaro «squalifica». Il commissario la legge a voce alta. La gara di {A} finisce."]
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
    "Il Nipote del Custode": { tag: "s",
      caos: {
        ok: ["Il nipote del custode conosce il quadro dei semafori impazziti: gira la chiavetta, verde per {A}.",
          "Salta la corrente: il nipote sa dov'è il quadro, gira la levetta e le radio di {A} tornano vive."],
        perde: ["Lo zio custode scopre che il nipote gira con le chiavi: lo riporta a casa per l'orecchio. {A} sospira."],
        ferito: ["Il nipote apre la sbarra con un attimo di ritardo: l'auto di {A} ci passa sotto e perde l'antenna."],
        male: ["Il nipote apre il cancello sbagliato: l'auto di {A} finisce nel parcheggio del supermercato. Gara finita."]
      },
      reclamo: {
        ok: ["Il nipote ha le chiavi dell'ufficio: ritrova il verbale a favore di {A}, caduto dietro l'armadio.",
          "Il nipote apre ai commissari la saletta col divano. Si addormentano e il caso di {A} va in prescrizione."],
        perde: ["Il nipote perde il mazzo di chiavi nel parcheggio. Lo zio lo mette in punizione e {A} non lo vede più."],
        ferito: ["Per mostrare la telecamera giusta il nipote cala la sbarra sul cofano di {A}: che bozzo."],
        male: ["Il nipote, fiero, mostra ai commissari la porta segreta di {A}: squalifica. ¦ Oh, bravo."]
      } },
    "I Biscotti per la Giuria": { tag: "s",
      caos: {
        ok: ["Semaforo impazzito: {A} scuote la scatola di latta, il commissario accorre e gli dà il verde per primo.",
          "Con la macchina di sicurezza in pista {A} offre i biscotti al suo autista: rientra ai box. Via libera!"],
        perde: ["Nel trambusto la scatola finisce al pubblico: di biscotti, per {A}, nemmeno le briciole."],
        ferito: ["Un meccanico mangia un biscotto durissimo, lo sputa per sbaglio e scheggia il parabrezza di {A}."],
        male: ["La scatola si rovescia in corsia: la macchina di {A} scivola sui biscotti e finisce nella ghiaia. ¦ Friabile."]
      },
      reclamo: {
        ok: ["La commissaria assaggia un biscotto uguale a quello di sua zia: occhi lucidi e «reclamo respinto» a {A}.",
          "La scatola di {A} passa di mano in mano: la giuria litiga sull'ultimo biscotto e si scorda l'indagine."],
        perde: ["«Regalo non ammesso», dice la giuria, confisca la scatola e la finisce tutta lì. Addio biscotti, {A}."],
        ferito: ["Il capo giuria si siede a sgranocchiare sul cofano di {A}: ora c'è la forma del suo sedere."],
        male: ["C'era l'uvetta. La giuria odia l'uvetta. Bandiera nera per la macchina di {A}. ¦ Errore grave."]
      } },
    "L'Album delle Figurine": { tag: "",
      caos: {
        ok: ["Il cane si ferma ad annusare la figurina col suo muso stampato: fiero, esce di pista. {A} passa.",
          "Al commissario di curva manca la numero sette: {A} gliela passa e la bandiera sventola dalla parte giusta."],
        perde: ["Il vento porta via l'album: le figurine piovono sulle tribune e {A} rimane con la colla in mano."],
        ferito: ["{A} si distrae a incollare il portiere raro e non avvisa della buca: l'auto rompe un fanale."],
        male: ["Il pilota di {A} inchioda: ha visto in tribuna la figurina che gli manca. Non riparte più. ¦ Ce l'ho!"]
      },
      reclamo: {
        ok: ["Al commissario manca solo la 147. {A} ce l'ha doppia. L'indagine si chiude con una stretta di mano.",
          "I commissari sfogliano l'album, litigano per uno scambio e dimenticano il fascicolo di {A}."],
        perde: ["Il commissario sfoglia l'album, lo infila sotto la giacca e se ne va fischiettando. {A} lo saluta."],
        ferito: ["Due commissari si contendono l'album sul cofano di {A}, ci salgono in ginocchio e lo ammaccano."],
        male: ["Nell'album c'è la figurina col commissario coi capelli, scarabocchiata coi baffi. Fuori {A}."]
      } },
    "Il Quadrifoglio Secco": { tag: "s",
      caos: {
        ok: ["{A} si china sul quadrifoglio e, da laggiù, vede il bullone in pista: «Occhio in curva!». Schivato.",
          "Nel caos tutti si urtano. {A} stringe il quadrifoglio così forte che la sua macchina passa senza un segno."],
        perde: ["Uno starnuto e il quadrifoglio secco diventa polvere. {A} raccoglie tre foglie su quattro."],
        ferito: ["{A} porta via il quadrifoglio dalla macchina per guardarlo meglio: subito un sasso scheggia il faro."],
        male: ["Era un trifoglio con una foglia incollata. La fortuna se ne accorge e spegne il motore di {A}."]
      },
      reclamo: {
        ok: ["Il commissario apre il fascicolo, ci trova il quadrifoglio di {A} e sorride: «Oggi non punisco nessuno».",
          "Il commissario da piccolo cercava quadrifogli: ne parla con {A} per un'ora e l'indagine evapora."],
        perde: ["Il commissario chiude il fascicolo con il quadrifoglio dentro e lo archivia. {A} non lo vede più."],
        ferito: ["Cercando il quadrifoglio caduto, il commissario si rialza sotto lo specchietto di {A} e lo stacca."],
        male: ["Il commissario è allergico ai trifogli: starnutisce sul timbro «squalifica». La gara di {A} finisce."]
      } },
    "L'Abbonamento al Meteo": { tag: "s",
      caos: {
        ok: ["Bip: «Nebbia alla curva quattro tra un minuto». {A} avvisa il pilota, che passa prima degli altri.",
          "Il telefono vibra: «Raffica in arrivo». La raffica porta via il cartone dalla pista davanti a {A}."],
        perde: ["L'abbonamento scade in piena gara: «Rinnova per sapere se piove». {A} non rinnova, mai più."],
        ferito: ["Bip continui di offerte: {A} le legge tutte, scorda di avvisare del muretto e l'ala si piega. ¦ Sconto 10%."],
        male: ["Il meteo segna «sereno» per un altro paese: l'auto di {A} pattina sulla grandine fino al prato. Gara finita."]
      },
      reclamo: {
        ok: ["{A} mostra l'avviso: «Vento a 90». I commissari annuiscono: non è colpa vostra, è colpa del vento.",
          "Il commissario capo vuole sapere se domani può grigliare: {A} controlla, sì, e il caso è chiuso."],
        perde: ["Il commissario si fa dare la password «per il weekend», poi la cambia. {A} dice addio al meteo per sempre."],
        ferito: ["Il commissario agita il telefono di {A} per trovare il segnale e lo lancia sul parabrezza: crepa."],
        male: ["Dallo storico risulta che {A} sapeva della pioggia e ha montato le gomme lisce. Esclusione. ¦ Beh."]
      } },
    "Il Fischietto da Arbitro": { tag: "r",
      caos: {
        ok: ["{A} fischia forte: il cane in pista si siede immediatamente e la macchina passa. ¦ Cartellino al cane.",
          "Nebbia e radio muta: {A} fischia due volte, il pilota capisce «frena» e schiva il groviglio."],
        perde: ["{A} fischia nella confusione: un commissario pensa che comandi la corsa e sequestra il fischietto."],
        ferito: ["{A} fischia per scherzo: il pilota crede sia un fallo, inchioda e graffia il fondo."],
        male: ["{A} fischia tre volte: fine partita. Il pilota obbedisce, scende e va sotto la doccia. Fine gara."]
      },
      reclamo: {
        ok: ["{A} fischia in faccia ai commissari: scattano tutti sull'attenti, per riflesso, e annullano l'indagine.",
          "{A} mostra il cartellino rosso al reclamo: il commissario ride così tanto che lo strappa."],
        perde: ["{A} fischia al commissario capo: lui prende il fischietto e se lo mette in tasca. Per sempre."],
        ferito: ["Il commissario si spaventa al fischio di {A}, inciampa e si appoggia sull'ala: piegata."],
        male: ["{A} fischia il fuorigioco a un commissario. Non è piaciuto: bandiera nera, a casa."]
      } },
    "La Macchina del Fumo": { tag: "r",
      caos: {
        ok: ["La macchina del fumo fa nuvole da discoteca: i rivali si fermano a ballare e la macchina di {A} passa.",
          "Il fumo color rosa indica la strada ai meccanici di {A} persi nella nebbia. Arrivano in tempo."],
        perde: ["La macchina del fumo fa puff, puff, fiiii e muore. {A} le rende onore con un minuto di silenzio."],
        ferito: ["Il fumo copre tutto, pure il box: l'auto di {A} urta il cartello e si piega il paraurti."],
        male: ["Il fumo si scarica nell'abitacolo: il pilota di {A} scende a tentoni e non ritrova la macchina. Gara finita."]
      },
      reclamo: {
        ok: ["La macchina del fumo avvolge l'ufficio: i commissari non trovano il verbale e perdonano {A} per la nebbia.",
          "Luci, fumo e musica: {A} entra come in un concerto. Il commissario chiede il bis e archivia."],
        perde: ["Scatta l'allarme antincendio. La macchina del fumo viene sequestrata a vita. {A} agita le mani."],
        ferito: ["Per nascondere un graffio, {A} fa altro fumo: il pilota riparte alla cieca e graffia pure l'altro lato."],
        male: ["Il fumo si dirada e si vede {A} che sposta un cono in pista, davanti a tutti. Bandiera nera."]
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
    "La Lettera di Raccomandazione": { tag: "s",
      caos: {
        ok: ["Il commissario in bici legge «persona tanto a modo», si toglie il casco e ferma il traffico per {A}.",
          "Con la nebbia il doppiato trova la lettera e, per educazione, si fa da parte per la macchina di {A}."],
        perde: ["La lettera finisce nel secchio dell'olio. Era l'unica copia firmata: {A} le dice addio."],
        ferito: ["{A} agita la lettera, che vola sul parabrezza del pilota: l'auto struscia il muretto e si riga tutta."],
        male: ["La lettera, a metà, dice: «però arriva sempre tardi». Commissari d'accordo: la gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["La lettera è del maestro delle elementari del commissario. Lui si alza in piedi e assolve {A}.",
          "«Ha sempre ridato le penne». Davanti a una simile virtù, i commissari archiviano tutto su {A}."],
        perde: ["Il commissario tiene la lettera per raccomandarsi anche lui al parroco. {A} resta senza."],
        ferito: ["Il vento ruba la lettera, il pilota di {A} fa retromarcia per riprenderla: fanale posteriore in pezzi."],
        male: ["La lettera è firmata «la mamma di {A}». Il commissario la rilegge, poi squalifica con tenerezza."]
      } },
    "Il Pallone Aerostatico": { tag: "r",
      caos: {
        ok: ["Dal pallone {A} avvista le anatre dietro la curva: «Piano!». Il pilota rallenta e gli gira attorno.",
          "Il pallone di {A} galleggia sopra la nebbia: con la bandierina indica la strada e il pilota la segue."],
        perde: ["Il pallone si gonfia troppo e porta il cesto verso il mare. {A} scende al volo. Il pallone no."],
        ferito: ["Il sacco di sabbia del pallone di {A} cade e centra il tettuccio della sua stessa macchina."],
        male: ["Il pallone atterra in pista con {A} dentro e copre la propria macchina come una tenda. Gara finita."]
      },
      reclamo: {
        ok: ["I commissari salgono a fare un giro: a cento metri il reclamo sembra piccolissimo. Archiviano {A}.",
          "{A} mostra dal cesto la traiettoria regolare: il commissario, sporgendosi, ammette che ha ragione."],
        perde: ["«Velivolo non dichiarato»: i commissari trascinano via il pallone di {A}, che saluta col fazzoletto."],
        ferito: ["L'àncora del pallone si aggancia all'ala della macchina di {A} e la piega all'insù."],
        male: ["Il pallone si sgonfia sul tavolo dei commissari e copre tutti: offesi, squalificano {A}."]
      } },
    "L'Orologio del Campanile": { tag: "r",
      caos: {
        ok: ["Il campanile suona mezzogiorno: tutti i commissari posano le bandiere confuse e la pista di {A} è chiara.",
          "Nella nebbia il pilota di {A} conta i rintocchi e capisce dov'è la curva. Il campanile non mente."],
        perde: ["L'orologio si ferma per sempre proprio ora. Il parroco vieta di usarlo e {A} guarda le lancette."],
        ferito: ["Il campanile suona le dodici in piena curva: il pilota di {A} sobbalza e ci lascia mezza fiancata."],
        male: ["L'orologio è indietro di sette minuti: {A} sbaglia i conti della benzina e l'auto si ferma a secco. ¦ Din."]
      },
      reclamo: {
        ok: ["Il campanile va indietro di sette minuti: per la legge il fatto non è ancora successo. {A} è a posto.",
          "Il rintocco sveglia il commissario capo, che firma l'assoluzione di {A} senza leggere, per la pennica."],
        perde: ["Il sindaco vieta di far suonare il campanile per le corse: staccano la corda, e {A} saluta il rintocco."],
        ferito: ["La campana vibra così forte che dal tetto casca un tegolone sul cofano di {A}."],
        male: ["Il commissario si fida solo del campanile, che dice che la scuderia di {A} era fuori orario. Fuori."]
      } },
    "La Cassa di Limonata": { tag: "",
      caos: {
        ok: ["Macchina di sicurezza in pista: {A} passa al pilota una limonata gelata. Si sveglia e riparte a razzo.",
          "Nebbia: {A} allinea le bottiglie di limonata lungo il muretto, luccicano e il pilota ritrova la curva."],
        perde: ["Fa un caldo matto: la tribuna scopre la cassa e la svuota in tre minuti. A {A} restano i vuoti."],
        ferito: ["Una bottiglia scoppia al muretto: il pilota di {A} si spaventa e lascia uno specchietto sul guardrail."],
        male: ["La limonata allaga l'abitacolo: il pilota di {A} resta incollato al sedile ai box. Gara finita."]
      },
      reclamo: {
        ok: ["Il commissario ha 40 gradi addosso: {A} gli dà un bicchiere gelato e lui dimentica il perché era lì.",
          "Limonata per tutti: i commissari fanno il bis, si rilassano sulla sdraio e il reclamo di {A} evapora."],
        perde: ["I commissari prendono la cassa «per controllo» e la finiscono. A {A} restano i tappi."],
        ferito: ["Il commissario rovescia la limonata nel volante di {A}: i tasti si incollano e il clacson suona da solo."],
        male: ["La limonata era senza zucchero. Il commissario fa una faccia tremenda e squalifica {A}."]
      } },
    "Il Travestimento da Commissario": { tag: "",
      caos: {
        ok: ["Baffi finti e paletta: il meccanico di {A} ferma tutti, l'auto passa e nessuno discute. ¦ Autorità.",
          "Il finto commissario di {A} zittisce l'inno partito per sbaglio: tutti sull'attenti, la macchina passa."],
        perde: ["Un colpo di vento porta nel bosco berretto e baffi finti. {A} scrive sul muretto: addio."],
        ferito: ["Il finto commissario di {A} sventola la bandiera alla sua stessa auto, che frena storta e si ammacca."],
        male: ["Il finto commissario di {A} è così bravo che ritira per errore la propria macchina. ¦ Integerrimo."]
      },
      reclamo: {
        ok: ["Il finto commissario di {A} entra, annuncia «caso chiuso!» e i veri annuiscono per non fare brutta figura.",
          "I commissari chiedono un collega in più: il travestito di {A} vota a favore e vince la maggioranza."],
        perde: ["Un baffo cade nel caffè del commissario capo. Sequestrano berretto e paletta: {A} li saluta."],
        ferito: ["Il travestito di {A} finge un'ispezione col martelletto e dà troppo forte: cofano ammaccato."],
        male: ["Il travestimento si scolla davanti a tutti, rivelando il cuoco di {A}. Bandiera nera immediata."]
      } },
    "La Troupe del Documentario": { tag: "r",
      caos: {
        ok: ["La troupe filma il caos dall'alto: il regista urla «A destra è libero!» e {A} passa il consiglio.",
          "Il cane in pista vuole fare l'attore: corre dal microfonista e lascia la strada a {A}. ¦ Che star."],
        perde: ["La troupe trova le anatre in pista più interessanti di {A} e le segue fino al fiume. Addio."],
        ferito: ["La giraffa del microfono si protende troppo e urta lo specchietto della macchina di {A}."],
        male: ["Il regista chiede a {A} di rifare l'entrata ai box dall'inizio. La macchina non riparte più."]
      },
      reclamo: {
        ok: ["La troupe accende la telecamera: il commissario si pettina, diventa gentilissimo e assolve {A}.",
          "La troupe rivede le immagini al rallentatore: {A} era in regola. ¦ Grazie, cinema."],
        perde: ["La troupe filma il commissario col dito nel naso: fuggono con le riprese e {A} non li vede più."],
        ferito: ["Il cameraman indietreggia per l'inquadratura e sfonda col sedere il cofano della macchina di {A}."],
        male: ["La troupe proietta il fuori onda in cui {A} imita il commissario. Perfetto, purtroppo: bandiera nera."]
      } },
    "Il Calzino Spaiato": { tag: "",
      caos: {
        ok: ["Il cane in pista fiuta il calzino di {A}, lo rincorre felice dall'altra parte e la via si libera.",
          "Nebbia! {A} appende il calzino rosso a un bastone: il pilota lo vede e sa dove girare. ¦ Faro."],
        perde: ["Il calzino vola via, atterra in una scuderia rivale e lo lavano. Fine della magia per {A}."],
        ferito: ["Il calzino si infila nella presa d'aria: il motore tossisce e l'auto di {A} finisce di muso sul cartello."],
        male: ["Il calzino, mai lavato, finisce sul casco del pilota di {A}: scende, spegne e corre a respirare. Fine."]
      },
      reclamo: {
        ok: ["Il commissario capo mostra il suo calzino spaiato: stesso colore! Fa coppia e perdona {A}.",
          "{A} appoggia il calzino sul tavolo dei commissari: per non toccarlo, firmano l'assoluzione subito."],
        perde: ["I commissari lo infilano in un sacchetto sigillato come materiale pericoloso. {A} non lo rivede."],
        ferito: ["{A} lancia il calzino per protesta, ma dentro c'è il mazzo delle chiavi: faro dell'auto rotto."],
        male: ["Dal calzino casca una chiave inglese smarrita a un commissario. Era sua: scuderia di {A} esclusa."]
      } },
    "Il Gatto dell'Officina": { tag: "",
      caos: {
        ok: ["Cane in pista! Il gatto soffia dal muretto, il cane scappa fuori con la coda bassa e {A} passa.",
          "Il gatto si gratta nervoso prima della pioggia: {A} capisce e richiama il pilota un minuto prima."],
        perde: ["Il gatto vede un passero oltre la rete, parte e non torna più. {A} lascia la ciotola piena."],
        ferito: ["Il gatto rovescia dal muretto un barattolo di bulloni: la macchina di {A} li prende e si ammacca il muso."],
        male: ["Il gatto dorme sul bottone di spegnimento e non si sposta: la gara di {A} finisce con le fusa."]
      },
      reclamo: {
        ok: ["Il gatto si addormenta sul verbale e il commissario non ha cuore di spostarlo. Caso {A} rimandato a vita.",
          "Il gatto porta al commissario il suo regalo migliore: una lucertola finta. Commosso, lui assolve {A}."],
        perde: ["Il commissario è un gattaro: se lo porta a casa con cuccia e ciotola. {A} lo saluta."],
        ferito: ["Il gatto aiuta l'ispezione: si fa le unghie sul sedile della macchina di {A}. Due strisce da record."],
        male: ["Il gatto rovescia il caffè sul fascicolo, poi sul commissario. La macchina di {A} è squalificata."]
      } },
    "Il Biglietto della Lotteria": { tag: "s",
      caos: {
        ok: ["{A} legge i numeri a voce alta: il commissario si ferma a controllare i suoi e la pista si libera.",
          "Il biglietto vola sul casco del commissario confuso, che legge i numeri e abbassa la bandiera per {A}."],
        perde: ["Il biglietto finisce in pasto al ventilatore del box, a coriandoli. {A} non saprà mai."],
        ferito: ["Estrazione in diretta: {A} urla «ho vinto!» nella radio, il pilota si spaventa e striscia il muretto."],
        male: ["«Ho vinto il primo premio!» urla {A} in cuffia. Il pilota scende per festeggiare. Gara finita."]
      },
      reclamo: {
        ok: ["Il commissario riconosce la sua data di nascita nei numeri, sogna la barca e firma per {A} senza leggere.",
          "{A} porge il biglietto: «Grattatelo voi». I commissari litigano sulla moneta e l'indagine finisce lì."],
        perde: ["Il commissario legge i numeri, sbianca, butta il berretto e scappa col biglietto di {A}. ¦ Auguri."],
        ferito: ["{A} gratta il biglietto sul cofano per scaramanzia, con la moneta: riga lunga mezzo metro."],
        male: ["Sul retro del biglietto {A} aveva scritto il piano per tagliare la curva. Commissari: esclusione."]
      } },
    "La Papera di Gomma": { tag: "",
      caos: {
        ok: ["{A} strizza la papera: il cane in pista sente lo squittio, corre a cercarla e libera la corsia.",
          "Radio muta: uno squittio vuol dire «ora!». La papera di {A} è l'unica radio rimasta, e il pilota capisce."],
        perde: ["La papera cade nel secchio dell'acqua, galleggia via nel canale di scolo e saluta {A} per sempre."],
        ferito: ["La papera scivola sotto il pedale: il pilota squittisce, frena storto e la macchina di {A} gratta."],
        male: ["La papera si incastra tra i pedali: la macchina di {A} squittisce e si ferma a bordo pista. Fine."]
      },
      reclamo: {
        ok: ["Il commissario la strizza per controllare: squitta. Ride come un bambino, poi assolve {A}.",
          "La giuria vuole la scatola nera. {A} porge la papera: «Ecco il testimone». Risate, caso chiuso."],
        perde: ["Il commissario la mette nella sua vasca da bagno come «reperto». {A} non la rivedrà."],
        ferito: ["Il commissario lancia la papera in aria e sbaglia mira: colpisce il faro della macchina di {A}."],
        male: ["La papera squitta mentre il commissario parla. Lui non ha umorismo: fuori la macchina di {A}."]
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
    "Il Piccione Viaggiatore": { tag: "",
      caos: {
        ok: ["Radio muta: il piccione vola dal muretto col biglietto «ACQUA IN CURVA» e il pilota di {A} legge in tempo.",
          "Nebbia: il piccione conosce la strada di casa, che passa di lì. {A} fa seguire le ali al pilota."],
        perde: ["Il piccione trova le briciole del furgone e si mette in proprio. {A} resta senza posta."],
        ferito: ["Il piccione atterra sul parabrezza mentre corre: il pilota non vede e la macchina di {A} striscia."],
        male: ["Il piccione porta per errore il biglietto «FERMATI». Il pilota di {A} si ferma per davvero. Fine."]
      },
      reclamo: {
        ok: ["Il piccione consegna ai commissari la lettera di scuse di {A}, profumata. Si sciolgono: tutto perdonato.",
          "Il piccione porta la foto che scagiona tutto: {A} la sventola sotto il naso dei commissari. ¦ Espresso."],
        perde: ["Il commissario gli sfila il biglietto: il piccione, finalmente libero, vola al paese suo. {A} lo saluta."],
        ferito: ["Il piccione si spaventa dei commissari e lascia un ricordino che corrode la vernice di {A}."],
        male: ["Il piccione porta ai commissari il biglietto destinato al pilota: «Fai finta di niente». Fuori {A}."]
      } },
    "La Candelina di Compleanno": { tag: "",
      caos: {
        ok: ["Luce saltata nel box: {A} accende la candelina e i meccanici ritrovano il bullone. Auguri.",
          "{A} soffia e desidera «via la nebbia!». La nebbia ci pensa un momento, poi se ne va con comodo."],
        perde: ["La candelina si consuma fino all'ultima goccia. Il desiderio era uno solo: {A} l'ha finito."],
        ferito: ["La candelina cola sul volante, che si appiccica: il pilota di {A} gira tardi e piega il paraurti."],
        male: ["Tutti cantano «tanti auguri» via radio, il pilota di {A} si gira a ringraziare: ghiaia, gara finita."]
      },
      reclamo: {
        ok: ["{A} porge la candelina al commissario: è il suo compleanno e nessuno se n'era ricordato. Assoluzione.",
          "La scuderia di {A} canta auguri al commissario capo, che si asciuga una lacrima e chiude il fascicolo."],
        perde: ["Il commissario soffia la candelina di {A} e desidera non vederla più. Accontentato."],
        ferito: ["Per accenderla al vento i commissari si appoggiano al cofano di {A}: cera e vernice saltata."],
        male: ["La candelina brucia il verbale proprio dove c'era scritto «innocenti». La scuderia di {A} va a casa."]
      } },
    "La Scommessa Persa al Bar": { tag: "r",
      caos: {
        ok: ["Il barista entra urlando «Paga!»: i rivali in debito frenano e si nascondono. Via libera a {A}.",
          "Per la scommessa {A} deve gridare «COCCODÈ» nella radio muta. Il pilota lo sente e schiva il guaio."],
        perde: ["Gli amici del bar riscuotono in anticipo, con cartello e coro: la scommessa di {A} è saldata, finita."],
        ferito: ["Il pegno è guidare col cappello da pollo: la cresta copre tutto e la macchina di {A} perde lo specchietto."],
        male: ["Pegno: fare il giro d'onore all'indietro. Il commissario non ride. La gara di {A} finisce lì."]
      },
      reclamo: {
        ok: ["{A} confessa: «Ho il costume da pollo per scommessa». Il commissario ne perse una uguale: tutto a posto.",
          "Il commissario era il terzo testimone al bar: ride, ammette la sua quota e chiude il fascicolo di {A}."],
        perde: ["Il commissario sente la storia e paga lui la scommessa: a {A} non resta più nulla da raccontare."],
        ferito: ["Il pegno: attaccare sulla fiancata «PAGO IO». La colla porta via la vernice alla macchina di {A}."],
        male: ["La scommessa prevedeva di baciare il commissario sulla pelata. {A} esegue. La gara è finita."]
      } },
    "Il Diploma di Nuoto": { tag: "s",
      caos: {
        ok: ["Pista allagata: {A} legge il diploma in radio, «tu sai galleggiare». Il pilota si fida e passa.",
          "Un commissario ex bagnino vede il diploma, scatta sull'attenti e ferma tutti: l'auto di {A} passa."],
        perde: ["Il diploma di nuoto finisce in una pozzanghera e non sa nuotare: si scioglie. {A} è senza parole."],
        ferito: ["Il diploma vola di mano a {A} e si incolla sulla visiera del pilota: cordolo in pieno, ala storta."],
        male: ["Forte del diploma, il pilota di {A} guada il laghetto. La macchina va a fondo: gara finita."]
      },
      reclamo: {
        ok: ["Il commissario non sa nuotare: davanti a tanto diploma si toglie il cappello e lascia andare {A}.",
          "{A} appoggia il diploma sul tavolo: «Sappiamo stare a galla». Nessuno sa replicare: caso chiuso."],
        perde: ["Si scopre che il diploma è scritto «dorsino, corso pulcini». Sequestrato per imbarazzo. {A} tace."],
        ferito: ["{A} incornicia il diploma e lo appende allo specchietto per i commissari: lo specchietto si stacca."],
        male: ["Il commissario era l'istruttore: «Falso! Non sa nemmeno stare a galla». La scuderia di {A} è fuori."]
      } },
    "L'Oroscopo del Giorno": { tag: "s",
      caos: {
        ok: ["L'oroscopo di {A} diceva «nebbia per il Toro». Fari accesi in anticipo: il pilota passa per primo.",
          "«Occhio alle cose che volano», dice l'oroscopo. {A} guarda in su: ombrellone! Il pilota lo schiva."],
        perde: ["L'oroscopo di {A} si strappa nel vento, proprio sul finale di «giornata fortunata». Peccato."],
        ferito: ["«Oggi osa», diceva. Il pilota di {A} osa troppo e lascia lo specchietto in curva."],
        male: ["«Oggi resta a casa», dice l'oroscopo di {A}. Il pilota obbedisce, parcheggia e saluta: gara finita."]
      },
      reclamo: {
        ok: ["{A} legge l'oroscopo del commissario: «Oggi sii clemente». Lui è Bilancia, ci crede e lo fa.",
          "L'oroscopo diceva «parla col cuore». {A} parla col cuore, il commissario si scioglie: reclamo chiuso."],
        perde: ["Il commissario si tiene la pagina per leggerla in ufficio. {A} non saprà mai com'è andata."],
        ferito: ["«Sorprese in vista»: il commissario entra in macchina di {A} e rompe il sedile."],
        male: ["L'oroscopo di {A} diceva «giornata no». Aveva ragione fino alla virgola: squalifica."]
      } },
    "Il Cartonato a Grandezza Naturale": { tag: "",
      caos: {
        ok: ["Il cartonato di {A} col pollice alzato, in mezzo alla nebbia: il pilota lo vede e sa dov'è il box.",
          "Le anatre in fila scambiano il cartonato di {A} per il padrone e lo seguono fuori pista: strada libera."],
        perde: ["Una raffica porta via il cartonato: vola sopra le tribune a braccia aperte. {A} lo saluta."],
        ferito: ["Il cartonato cade dal muretto sul parabrezza di {A}: una crepa a forma di sorriso."],
        male: ["Il pilota crede vero il cartonato di {A} in mezzo alla pista, sterza e si pianta nella ghiaia. Fine."]
      },
      reclamo: {
        ok: ["I commissari interrogano il cartonato di {A}: non ribatte mai, sorride sempre. Indagine chiusa.",
          "Il cartonato di {A} ha la faccia così innocente che il commissario capo si scusa e se ne va."],
        perde: ["Il commissario si porta il cartonato a casa e lo mette in finestra contro i ladri. {A} non lo riavrà."],
        ferito: ["I commissari appoggiano il cartonato al cofano di {A}: ha il piede di legno e lo riga tutto."],
        male: ["Al posto di {A} i commissari trovano il cartonato: «Non risponde? Assente». Scuderia esclusa."]
      } },
    "La Scusa Pronta": { tag: "",
      caos: {
        ok: ["{A} urla ai rivali «vernice fresca!». Frenano tutti per non macchiarsi, il pilota passa.",
          "La radio salta e {A} mostra il cartello «È colpa del Wi-Fi». Il pilota, sollevato, guida calmo e passa."],
        perde: ["{A} dà la colpa alla radio, poi alla nebbia, poi alla pioggia: alla terza la scusa è bruciata per sempre."],
        ferito: ["{A} dice al pilota che il graffio c'era già: il pilota, distratto, ne aggiunge uno vero."],
        male: ["La scusa «ho dimenticato il forno acceso» regge: il pilota corre a casa e la gara di {A} finisce."]
      },
      reclamo: {
        ok: ["{A} dice che il pezzo sospetto è un ricordo di famiglia. Il commissario pensa al suo e assolve.",
          "«Il pezzo stava solo prendendo aria», spiega {A}. È primavera, il commissario annuisce: «Comprensibile»."],
        perde: ["Il commissario annota la scusa di {A} e la usa subito con sua moglie. Ora è sua, non si può più dire."],
        ferito: ["{A} mima la scusa con grandi gesti e colpisce lo specchietto della propria macchina."],
        male: ["«La capra mi ha mangiato il regolamento», dice {A}. Il commissario ha una capra: sa che mente. Fuori."]
      } },
    "Il Buono Sconto Scaduto": { tag: "s",
      caos: {
        ok: ["Il doppiato si ferma a contestare la data del buono di {A}: intanto l'auto passa. ¦ Scadeva nel '98.",
          "{A} piega il buono a barchetta e lo vara nel canale: il commissario tifa e dimentica la bandiera rossa."],
        perde: ["Il vento prende il buono e lo porta al supermercato dove nacque. {A} non lo insegue."],
        ferito: ["{A} si distrae a leggere le clausole del buono e non dice «buca!»: paraurti staccato."],
        male: ["Il pilota di {A} vede il cartello «-20%» del supermercato e ci va. Con il buono scaduto. Fine."]
      },
      reclamo: {
        ok: ["Il commissario colleziona buoni scaduti da vent'anni. Questo gli mancava: lo scambia col fascicolo di {A}.",
          "«Anche il vostro reclamo è scaduto», dice {A} col buono in mano. I commissari controllano e è vero."],
        perde: ["Il commissario annulla il buono con un timbrone enorme, per principio. {A} lo butta."],
        ferito: ["{A} gratta col buono un'etichetta sull'auto per mostrare il numero: via mezza verniciatura."],
        male: ["Il commissario confonde il buono scaduto con una patente scaduta: la scuderia di {A} va a casa."]
      } },
    "Il Coriandolo Avanzato": { tag: "",
      caos: {
        ok: ["Il coriandolo finisce sul naso del rivale, che starnutisce in curva: la macchina di {A} passa di lato.",
          "Nella nebbia il pilota di {A} segue il coriandolo rosso che gli svolazza davanti: era la strada giusta."],
        perde: ["Una folata porta via il coriandolo. Era l'ultimo avanzo del carnevale. {A} fa un minuto di silenzio."],
        ferito: ["Il coriandolo finisce sull'occhio del pilota: un battito, un cordolo, e la macchina di {A} gratta."],
        male: ["Il coriandolo si infila nel bocchettone e la macchina di {A} tossisce festosa, poi si spegne."]
      },
      reclamo: {
        ok: ["Il coriandolo si posa sul naso del commissario: scoppia a ridere, fa il carnevale e assolve {A}.",
          "{A} posa il coriandolo sul pezzo sospetto: il commissario dice «è festa» e chiude il verbale."],
        perde: ["Il commissario cerca il coriandolo sotto il cofano della macchina di {A} e lo richiude storto."],
        ferito: ["Il commissario cerca il coriandolo sotto il cofano e lo richiude male sulla macchina di {A}."],
        male: ["Il commissario odia il carnevale da sempre: un coriandolo ed è squalifica per la macchina di {A}."]
      } },
    "Il Gallo del Contadino": { tag: "r",
      caos: {
        ok: ["Il gallo canta nella nebbia: il pilota di {A} capisce che a sinistra c'è la fattoria e gira a destra.",
          "Il gallo gonfia il petto e affronta il cane in pista. Il cane scappa, il gallo fa l'inchino a {A}."],
        perde: ["Il contadino arriva in trattore: è ora del pollaio. Il gallo sale e saluta {A} dal rimorchio."],
        ferito: ["Il gallo salta sul cofano di {A} a cantare la vittoria in anticipo: graffi a forma di zampa."],
        male: ["Il gallo entra nell'abitacolo e becca il tasto del motore. Gara di {A} finita. ¦ Chicchirichì."]
      },
      reclamo: {
        ok: ["Il gallo becca il verbale fino all'ultima riga. Senza carta non c'è accusa: {A} è a posto.",
          "Il gallo canta a ogni parola del commissario. Sfinito, il commissario assolve {A} per un po' di pace."],
        perde: ["Il gallo lascia un ricordino sulle scarpe del commissario e viene rispedito in fattoria. Addio, {A}."],
        ferito: ["Il gallo, in aula, combatte col suo riflesso nel fanale di {A}: fanale rotto, gallo vincitore."],
        male: ["I commissari trovano il gallo seduto al volante dell'auto di {A}: «Pilota non iscritto!» Fine."]
      } },
    "La Foto di Classe": { tag: "",
      caos: {
        ok: ["Il rivale in coda scopre nella foto il suo compagno di banco: {A}! Si commuove e gli fa strada.",
          "Nella foto c'è pure il commissario che sbandiera a caso: {A} lo chiama per nome, lui si ricompone."],
        perde: ["La foto vola via col vento sul tetto del box: {A} saluta la terza B, per sempre."],
        ferito: ["{A} mostra la foto al pilota in corsa: «Guarda che faccia!». Lui guarda, e addio fiancata."],
        male: ["La foto si appiccica al vetro: l'auto di {A} finisce fra le gomme, con trenta bambini che sorridono."]
      },
      reclamo: {
        ok: ["Il commissario è quello con gli occhiali in terza fila. {A} lo indica: lacrime, abbracci, reclamo chiuso.",
          "{A} mostra la foto: il commissario si riconosce con l'apparecchio e, per pietà, non fa domande."],
        perde: ["Il commissario chiede di tenerla: manca la sua unica copia. La foto di {A} va in cornice da lui."],
        ferito: ["Il commissario sventola la foto e stacca lo specchietto di {A}. Ride ancora del taglio a scodella."],
        male: ["Nella foto {A} fa le corna al futuro commissario. Lui ricorda benissimo. La gara finisce qui."]
      } },
    "Il Discorso della Vittoria": { tag: "",
      caos: {
        ok: ["Il discorso di {A} va per sbaglio agli altoparlanti: alla parte sulla nonna il rivale piange e rallenta.",
          "Nella nebbia il pilota di {A} segue la voce che ringrazia «tutti quanti» e trova l'uscita."],
        perde: ["I fogli del discorso finiscono nel secchio dell'olio. {A} non ricorda nemmeno la prima riga."],
        ferito: ["{A} legge il discorso troppo presto: il pilota si inchina al volante e l'auto si ammacca sul muretto."],
        male: ["{A} legge il punto «e ora fermiamoci a festeggiare». Il pilota obbedisce alla lettera. Gara finita."]
      },
      reclamo: {
        ok: ["{A} legge il discorso ai commissari, con ringraziamenti a loro per nome. Commossi, chiudono il caso.",
          "Il discorso è così lungo che al foglio sette i commissari firmano l'assoluzione di {A} per uscire."],
        perde: ["Il commissario si tiene i fogli per il compleanno di sua suocera. {A} resta a bocca aperta."],
        ferito: ["{A} recita il discorso in piedi sull'auto, col gesto finale: stivale sul cofano, ammaccatura."],
        male: ["{A} ha scritto nel discorso «grazie alla curva tagliata». I commissari ringraziano anche loro: fuori."]
      } },
    "La Danza della Pioggia": { tag: "r",
      caos: {
        ok: ["{A} balla sul muretto col mestolo e piove davvero: l'unico con le gomme da bagnato è il suo pilota.",
          "La danza contagia il commissario confuso: balla con le bandiere giù e la strada di {A} è libera."],
        perde: ["{A} balla con tanta foga che perde il ritmo e non lo ritrova: la danza è persa per sempre."],
        ferito: ["Danzando, {A} scalcia un cono sulla corsia: la macchina ci passa sopra e si piega l'ala."],
        male: ["La danza funziona troppo: diluvio universale, pista chiusa e la gara di {A} finisce a mollo."]
      },
      reclamo: {
        ok: ["{A} danza davanti al commissario: piove sui suoi fogli, il verbale si scioglie, niente più indagine.",
          "Il commissario ricorda la nonna ballerina, si unisce alla danza di {A} e il verbale finisce in pozzanghera."],
        perde: ["Il commissario vieta la danza per regolamento e la scrive: {A} non potrà più farla."],
        ferito: ["In piena piroetta {A} appoggia il piede sul cofano della macchina: impronta perfetta."],
        male: ["La danza di {A} fa grandinare sulla tenda dei commissari. Bagnati e furibondi: squalifica."]
      } },
    "Il Panino col Salame": { tag: "",
      caos: {
        ok: ["{A} sventola il panino dal muretto: il pilota vede il segnale nella nebbia e ritrova la curva. ¦ Fame.",
          "Radio muta: un meccanico porta il panino col messaggio dentro. {A} manda la strategia tra le fette."],
        perde: ["Un gabbiano piomba giù e si porta via il panino intero. {A} resta col tovagliolo."],
        ferito: ["Il panino vola di mano, si spiaccica sul parabrezza e il pilota sfiora il muro: fiancata di {A} rigata."],
        male: ["Il pilota di {A} sente il profumo, parcheggia sul prato e pranza con calma. Gara finita."]
      },
      reclamo: {
        ok: ["Il commissario capo salta il pranzo da due ore: {A} divide il panino e torna il buonumore. Caso chiuso.",
          "Una fetta di salame cade sul verbale proprio su «squalifica», che diventa illeggibile. {A} esulta."],
        perde: ["I commissari sequestrano il panino per «analisi» e le analisi durano tre morsi. {A} li guarda."],
        ferito: ["Il commissario mangia il panino seduto sul cofano di {A} e lascia una bella conca."],
        male: ["Il commissario è vegetariano e il panino lo offende profondamente. Bandiera nera per {A}."]
      } },
    "Il Gomitolo di Lana": { tag: "",
      caos: {
        ok: ["{A} lancia il gomitolo: il cane in pista gli corre dietro fin fuori e la macchina passa.",
          "Nebbia: {A} srotola il filo rosso dal muretto fino ai box e il pilota lo segue senza sbagliare."],
        perde: ["Il gomitolo rotola giù per il pendio, sempre più piccolo, finché {A} ne perde anche il filo."],
        ferito: ["Il filo si arrotola intorno allo specchietto: la macchina di {A} parte e lo strappa via."],
        male: ["La macchina di {A} passa nel filo, lo arrotola sulle ruote e si ferma come un salame: gara finita."]
      },
      reclamo: {
        ok: ["La commissaria fa la maglia: prende il gomitolo di {A}, fa due dritti e un rovescio, e archivia.",
          "{A} porge al commissario un capo del filo: lui resta a fare il gomitolo fino a sera e scorda l'indagine."],
        perde: ["La nonna del commissario ha freddo: lui si prende il gomitolo di {A} per farle i calzini."],
        ferito: ["Il commissario inciampa nel filo teso e si aggrappa all'antenna della macchina di {A}: piegata."],
        male: ["Il filo lega insieme le caviglie dei commissari. Cadono, si offendono, squalificano {A}."]
      } }
  },

  // ---------------- quando il posto è vuoto (senza pilota al volante sale un volontario della tribuna) ----------------
  senza: {
    partenza: {
      ok: ["Manca il pilota: al volante sale un volontario della tribuna. Chiude gli occhi, e {A} è già oltre la curva. ¦ Meglio non chiedere come.",
        "Il volontario parte come al parcheggio del supermercato: piano, a finestrino giù. A {A} va benissimo.",
        "Il volontario cerca la prima per tre secondi. Davanti si aggrovigliano tutti e {A} ringrazia la lentezza."],
      ferito: ["Il volontario confonde la freccia col tergicristallo e saluta un cartellone: ora l'ala di {A} pende. ¦ Il cartellone sta bene.",
        "Il volontario parte in terza. La macchina di {A} si offende, perde un pezzo di fianco e continua.",
        "Il volontario trova il freno a mano alla prima curva: la macchina di {A} si gira e il paraurti resta storto."]
    },
    sorpasso: {
      ok: ["Al volante c'è un volontario della tribuna: lampeggia, saluta, ringrazia. Il rivale si sposta e {A} esulta.",
        "Il volontario sbaglia strada, prende la curva larga e la macchina di {A} si ritrova davanti al rivale. ¦ «Tutto calcolato.»",
        "Il volontario canta a squarciagola con la radio aperta: il rivale ride, lascia un varco e {A} fa il coro."],
      ferito: ["Il volontario sorpassa guardando lo specchietto. Adesso quello di {A} è rimasto a un cartello.",
        "Il volontario passa il rivale e anche il prato: la macchina di {A} ora ha una siepe sotto e un fianco rigato.",
        "Nel sorpasso il volontario dà un bacetto al muretto: la macchina di {A} va avanti con l'ala di traverso."],
      male: ["Il volontario scala tre marce insieme e il cambio dice basta. La gara di {A} finisce qui.",
        "Il volontario si volta a salutare la moglie in tribuna: ghiaia fino alle portiere. Fine della gara per {A}. ¦ La moglie ha salutato.",
        "Il volontario passa all'esterno e trova il parcheggio. La gara di {A} si chiude in doppia fila."]
    },
    acquazzone: {
      ok: ["Piove e {A} non ha niente di speciale montato: presta il suo impermeabile alla macchina. Basta quello.",
        "Diluvia. {A} dice via radio «vai piano e guarda bene»: per una volta è il consiglio giusto.",
        "Sotto l'acquazzone la macchina di {A} è nuda e cruda, ma pesa meno di tutte e galleggia via."],
      ferito: ["Piove a catini: la macchina di {A} pattina, bacia un cartellone e riparte col muso storto.",
        "{A} non ha niente contro la pioggia: una pozzanghera si tiene un pezzo di fondo della macchina.",
        "La macchina di {A} entra in una pozza da pesca e ne esce con un faro che guarda in alto."],
      male: ["L'acqua entra dappertutto e il motore di {A} tossisce, sospira e si spegne. Gara finita. ¦ Dentro nuotava un girino.",
        "{A} aspetta sotto un ponte che spiova. Quando esce, stanno già smontando il podio. ¦ Però asciutti.",
        "La macchina di {A} scivola lentissima fino alla ghiaia, con tutto il tempo di salutare. Finita qui."]
    },
    rettilineo: {
      ok: ["Niente accessori sulla macchina di {A}: niente che vibra, niente che vola via. Sul dritto fila liscia.",
        "{A} non ha niente di montato e tiene il fiato per tutto il rettilineo, come se servisse. Forse serve.",
        "Sul dritto la macchina di {A} si mette in scia a un rivale e si fa portare, come sul motorino dell'amico."],
      ferito: ["A tutta velocità si stacca un pannello dalla macchina di {A}: si continua, ma fischia come una pentola.",
        "Sul rettilineo la macchina di {A} semina bulloni come briciole. Tiene, ma il cofano balla.",
        "Un sacchetto di patatine entra nella presa d'aria di {A}: adesso il motore sgranocchia e scalda."],
      male: ["In fondo al dritto il motore di {A} fa «puf», una nuvoletta sola, educata. E la gara finisce lì.",
        "{A} dà del lei alla macchina e chiede uno sforzo. La macchina declina e si ferma sul prato per sempre.",
        "La macchina di {A} perde il cofano sul rettilineo e i commissari la fermano: bandiera nera. ¦ Il cofano ha vinto il giro veloce."]
    },
    pitstop: {
      ok: ["Ai box non c'è nessuno: {A} cambia le gomme in ciabatte, contando ad alta voce. Tutto a posto.",
        "{A} fa la sosta senza aiuto: quattro gomme, un pieno, una lucidata. La macchina torna nuova. ¦ E due giorni di mal di schiena.",
        "{A} chiede una mano alla scuderia accanto. Per pietà arrivano in sei e fanno un lavoro splendido."],
      ferito: ["{A} avvita ogni bullone a mano: una ruota sta più storta delle altre e la macchina ora zoppica.",
        "Senza nessuno ai box {A} riparte col cric ancora sotto: il fondo della macchina si riga per bene.",
        "{A} chiude il cofano con dentro la chiave inglese. Si riparte, con un rumorino."],
      male: ["{A} fa la sosta senza aiuto e monta tre gomme. La quarta rotola via, e la gara con lei.",
        "{A} cerca il tappo del serbatoio per dieci minuti. Quando lo trova hanno già smontato i semafori: gara finita.",
        "Nessuno ai box: {A} alza la macchina col cric e non sa più farla scendere. Gara finita a ruote in aria."]
    },
    guasto: {
      ok: ["Si accende una spia e {A} ci mette sopra un adesivo. La macchina, rassicurata, continua.",
        "Un rumore strano. {A} alza il volume della radio e il rumore non si sente più. ¦ Tecnica di famiglia.",
        "Fumo dal cofano: {A} apre, trova un panino dimenticato sul motore, lo toglie e si riparte."],
      ferito: ["{A} stringe la vite sbagliata: la spia si spegne, ma adesso la macchina gira meglio a sinistra che a destra.",
        "Il motore batte in testa e {A} non sa a chi chiedere: si va avanti, con un «toc toc» fisso.",
        "{A} spegne la spia con un pugnetto al cruscotto. La macchina va, ma uno sportello non si chiude più."],
      male: ["Il libretto dice «rivolgersi a un esperto». {A} si guarda intorno: nessuno. La gara finisce a pagina uno.",
        "{A} smonta il motore per capire. Capisce tutto, ma gli avanzano sei pezzi e la gara finisce qui.",
        "Fumo, spie, un miagolio. {A} non trova il guasto e il motore si spegne: si torna a casa a spinta."]
    },
    caos: {
      ok: ["Bandiere ovunque, nessuno capisce niente. {A} nemmeno, ma sorride: e la sua macchina passa.",
        "Un cane si siede in pista davanti alla macchina di {A}. Si aspetta. Gli altri hanno sbagliato curva.",
        "La nebbia copre tutto. {A} non ha assi nella manica, ma ha la macchina già rivolta dalla parte giusta."],
      ferito: ["Nella confusione la macchina di {A} infila una pila di coni: ne porta ancora uno sul muso ammaccato.",
        "Una mucca in pista! La macchina di {A} la evita e tocca la staccionata: fianco rigato, mucca serena.",
        "Salta la radio e {A} fa segnali con le braccia. Chi guida capisce «prato»: ora il fondo è graffiato."],
      male: ["Nel caos la macchina di {A} segue quella dei gelati fuori dal cancello. La gara finisce lì, al pistacchio.",
        "Tutti fermi, tutti ripartiti. La macchina di {A} no: si è spenta e non ne vuole sapere. Gara finita.",
        "Nella nebbia la macchina di {A} imbocca l'uscita del parcheggio, paga il biglietto e saluta la gara. ¦ Due euro e cinquanta."]
    },
    reclamo: {
      ok: ["I commissari convocano {A}, che non ha scuse pronte e dice la verità. Nessuno era preparato: caso chiuso.",
        "{A} ascolta tutte le accuse annuendo. Alla fine i commissari ringraziano per la compagnia e se ne vanno.",
        "I commissari controllano ogni bullone della macchina di {A}. Tutto in regola: ci scappa pure un timbro."],
      ferito: ["I commissari smontano mezza macchina a {A} per controllare e la rimontano come viene: ora tira a destra.",
        "{A} non sa difendersi: la macchina resta in gara, ma i commissari si tengono un pezzo di ala. ¦ «Per le indagini.»",
        "Per misurare tutto i commissari salgono sul cofano di {A}. In regola, sì. Ma col cofano a conca."],
      male: ["I commissari chiedono il modulo rosa. {A} ha quello azzurro: bandiera nera, la gara finisce qui.",
        "{A} si difende imitando la voce di un avvocato. I commissari applaudono, poi sventolano la bandiera nera.",
        "«Articolo quarantadue», dicono i commissari. {A} chiede cosa dice il quarantuno: bandiera nera, si va a casa."]
    }
  },

  // ---------------- il finale (alba: è rimasta una macchina sola; elicottero: più d'una, si decide in volata) ----------------
  finale: {
    alba: ["Bandiera a scacchi! In pista è rimasta solo la macchina di {A}, che festeggia con un giro d'onore lunghissimo. ¦ Nessuno la ferma più.",
      "La macchina di {A} taglia il traguardo. Il pubblico invade la pista e qualcuno abbraccia il palo sbagliato.",
      "{A} vince il Gran Premio! La coppa è enorme e non passa dalla porta del box. ¦ Resterà fuori.",
      "Traguardo! {A} alza la coppa, la banda sbaglia inno e nessuno se ne accorge."],
    elicottero: ["Volata finale! {A} passa sul traguardo per un soffio, davanti a {B}. ¦ Un soffio e un paraurti.",
      "All'ultimo metro spunta il muso della macchina di {A}: dietro resta {B}, a guardare la foto. ¦ Nella foto {B} ha gli occhi chiusi."]
  },

  // ---------------- gli eventi rari: {A} e {B} sono due persone ----------------
  eventi: {
    incontro: {
      intro: ["Rallentano le macchine. Al box di {A} si affaccia {B} con un caffè in mano e gli occhi curiosi.",
        "Durante la sosta {B} passa a salutare {A}: «Bella roba, qui». E non guarda la macchina.",
        "Il muretto di {A} è accanto a quello di {B}. Qualcuno allunga il collo, qualcuno allunga le mani.",
        "{B} bussa al box di {A} per chiedere un po' di zucchero. Ha portato un sacco molto grande.",
        "Gara rallentata: nel corridoio dei box {A} incrocia {B}, che sorride troppo."],
      ruba: {
        pilota: ["{B} offre al pilota di {A} il sedile accanto al finestrino e la merenda. Si cambia squadra a gara in corso!",
          "«Da noi si parcheggia all'ombra», sussurra {B}. E chi guidava per {A} trasloca col casco sotto il braccio.",
          "{B} fa due complimenti in più di {A}. Bastano: il pilota cambia macchina e si porta il cuscino. ¦ Due. Li hanno contati."],
        accessorio: ["{B} chiede in prestito a {A} l'accessorio «solo per vedere». Un minuto dopo è già montato sull'altra macchina.",
          "{A} si gira a guardare un aereo. {B} ha indicato l'aereo. L'accessorio non c'è più. ¦ Non c'era nessun aereo.",
          "{B} sfida {A} a chi fischia più forte, in palio l'accessorio. Parte un fischio da pecoraio: {B} se lo porta via."],
        box: ["{B} apre un vassoio di pasticcini davanti al box di {A}. Chi ci lavorava segue il vassoio.",
          "«Da noi c'è la sedia», dice {B}. Al box di {A} si stava in piedi: trasloco immediato.",
          "{B} si complimenta per la tuta pulita e chi lavorava per {A} si commuove e cambia garage. ¦ Era ora che qualcuno lo notasse."],
        asso: ["{A} racconta a {B} il suo asso nella manica, con ogni dettaglio. Troppi dettagli: adesso ce l'ha {B}.",
          "{B} scambia l'asso di {A} con una penna che scrive in quattro colori. ¦ Il verde non va.",
          "{A} appoggia l'asso sul muretto, {B} ci appoggia la giacca. La giacca va via, l'asso pure."]
      },
      guai: {
        pilota: ["Chi sta ai box di {A} racconta a {B} che il pilota ama la crostata. {B} torna con una crostata e se lo porta via.",
          "Ai box di {A} presentano il pilota a {B}: «Pensi che è pure in cerca di lavoro». Non lo era. Adesso guida di là."],
        accessorio: ["Ai box di {A} smontano l'accessorio per pulirlo e lo appoggiano da {B}. «Grazie!», dice {B}, e lo monta.",
          "Chi sta ai box di {A} presta l'accessorio a {B} in cambio di un «poi te lo riporto». ¦ Poi non è mai arrivato."],
        box: ["Chi sta ai box di {A} sbaglia porta, si trova bene e resta a lavorare per {B}.",
          "Un meccanico di {A} va da {B} a chiedere un cacciavite. Bello il cacciavite, buono il caffè: resta a lavorare lì."],
        asso: ["Ai box di {A} qualcuno si vanta dell'asso nella manica con {B}, e glielo fa pure provare. Non torna indietro.",
          "Chi sta ai box di {A} regala l'asso a {B} scambiandolo per un portachiavi. ¦ «Era così carino!»"]
      },
      difende: {
        pilota: ["{B} fa la corte al pilota di {A}, che abbassa la visiera e alza il volume. Trattativa finita.",
          "«Quanto vuoi per passare da me?» chiede {B}. Il pilota di {A} risponde col clacson.",
          "{B} allunga la mano nel box di {A}, ma il pilota mette in moto: {B} fa un salto e torna a casa."],
        box: ["{B} entra nel box di {A} fischiettando. Gli mettono in mano una scopa: esce dopo aver spazzato tutto.",
          "Ai box di {A} contano gli attrezzi ad alta voce, fissando {B}. Alla seconda conta {B} ha capito l'aria e gira i tacchi.",
          "{B} prova a distrarre i box di {A} parlando del tempo. Rispondono con le previsioni di tutta la settimana. ¦ Fino a domenica."],
        fortuna: ["{B} si infila nel box di {A}, inciampa in una gomma e fa cadere tutti i secchi. Addio discrezione.",
          "{B} prende dal box di {A} la scatola sbagliata: dentro ci sono i panini. ¦ Al tonno.",
          "Proprio mentre {B} allunga la mano, {A} si gira per offrire una caramella. {B} prende la caramella e basta."]
      },
      allea: ["{A} e {B} si guardano, si stringono la mano e per un po' si danno la scia a turno.",
        "{A} ha il pane, {B} ha il salame. La merenda finisce in un patto: ci si copre le spalle.",
        "{B} presta il cric, {A} presta l'ombrello. Nasce la squadra più strana della corsia dei box.",
        "{A} e {B} scoprono di avere lo stesso nemico: quello che fa squillare la trombetta. Patto fatto!",
        "«Tu copri me, io copro te», dice {A}. {B} chiede se vale anche per la pioggia. Vale."]
    },
    duello: {
      intro: ["Ultimo giro! In pista restano {A} e {B}, muso contro muso. Il telecronista si è alzato in piedi.",
        "Ne restano due: {A} e {B}. Sugli spalti nessuno mastica più. ¦ Tranne uno.",
        "La campana suona l'ultimo giro: {A} e {B} si guardano dal muretto e nessuno vuole abbassare gli occhi.",
        "Due macchine, un giro, una coppa sola. {A} e {B} incrociano le dita, quelle delle mani e quelle dei piedi."],
      corsa: {
        con: ["Il pilota di {A} vede un varco largo come una porta di casa e ci si infila: {B} insegue.",
          "Chi guida per {A} frena un attimo dopo {B}, con la lingua fuori per la concentrazione. È davanti!",
          "«Adesso!», grida {A} alla radio. Il pilota aveva già capito e lascia {B} un metro dietro."],
        senza: ["Al volante c'è il volontario della tribuna: taglia largo, stringe i denti e porta {A} davanti a {B}. ¦ Non ci crede nemmeno lui.",
          "Il volontario di {A} guida senza un piano. {B} aspetta la mossa furba, che non arriva, e resta dietro.",
          "{B} studia la traiettoria perfetta. Il volontario di {A} no: guida, urla e passa avanti."]
      },
      scaletta: {
        prima: {
          con: ["Ultima curva: {A} gioca l'asso nella manica al momento giusto e {B} non riesce più a rispondere.",
            "{B} si affianca, ma {A} ha ancora l'asso da giocare. Lo gioca. Traguardo! ¦ Da raccontare ai nipoti.",
            "{A} teneva l'asso per l'ultimo metro, e l'ultimo metro è questo: {B} vede solo il paraurti che scappa."],
          senza: ["{A} non ha più assi, solo un gran batticuore. Basta quello: il muso resta davanti a {B} per un dito.",
            "{B} rimonta, rimonta, rimonta. Poi la pista finisce, e davanti c'è ancora {A}."]
        },
        dopo: {
          con: ["{B} è davanti e già saluta il pubblico. {A} gioca l'asso nella manica proprio adesso: sorpasso sulla linea!",
            "Tutto perso? {A} gioca l'asso all'ultima curva: {B} sta ancora salutando il pubblico e viene superato a mano alzata.",
            "{B} vede il traguardo. Non vede {A}, che col suo asso arriva dall'altra parte. ¦ Quella giusta."],
          senza: ["{B} alza le braccia un metro troppo presto. {A} non ha assi, ma ha un metro: basta e avanza.",
            "{B} rallenta per farsi bello nella foto. Nella foto, davanti, c'è {A}."]
        }
      },
      fine: ["{A} vince il Gran Premio all'ultimo respiro! {B} applaude con una mano sola: l'altra è sulla faccia.",
        "Coppa a {A}! A {B} resta un secondo posto da raccontare sempre più vicino al primo. ¦ Tra un anno: «avevo vinto io».",
        "{A} spruzza la gazzosa sul podio, {B} ne beve un po' al volo. Pace fatta, fino al prossimo Gran Premio."]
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
    pitstop: { posto: "box", nome: "Il pit stop", e: "🛞" },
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
    posto: { pilota: "🏎️ Pilota", accessorio: "🔩 Accessorio", box: "🧰 Ai box", asso: "🃏 Asso nella manica" },
    spiega: { partenza: "Si spengono i semafori: tocca ai piloti.", sorpasso: "Ruota a ruota con un rivale: tocca ai piloti.",
      acquazzone: "Piove di colpo: tocca agli accessori.", rettilineo: "Il lungo rettilineo a tutta velocità: tocca agli accessori.",
      pitstop: "Tutti dentro per la sosta: tocca a chi sta ai box.", guasto: "Si accende una spia: tocca a chi sta ai box.",
      caos: "In pista succede di tutto: tocca all'asso nella manica.", reclamo: "I commissari vogliono vederci chiaro: tocca all'asso nella manica.",
      volata: "Due macchine e una coppa: decidono il pilota e l'asso nella manica." },
    ok: "✅ {n} fila via", cura: "🛞 La macchina di {n} torna nuova", male: "🏳️ {n} si ritira", ferito: "💥 Macchina ammaccata per {n}", scappa: "🏃 Ai box non c'è più nessuno",
    perde: { pilota: "❌ {n} senza pilota: guida un volontario", accessorio: "❌ {n} resta senza accessorio", box: "❌ {n} resta senza nessuno ai box", asso: "❌ {n} resta senza asso" },
    fuori: "🏳️", feritoIcona: "💥", vivi: ["🏎️", "in gara"], alba: "🏁 Il traguardo", vince: "🏆 {n} vince il Gran Premio!",
    att: "👀 Si fa notare: ", coppia: "🤝 Si danno la scia: con ", incontro: "🅿️ Nel paddock", allea: "🤝 Patto ai box: ci si copre le spalle",
    sale: "🏁 {n} passa per il traguardo", senza: { pilota: "Senza pilota", asso: "Senza asso" },
    classifica: { vince: "🏆 Vince il Gran Premio", terra: "🥈 Per un soffio", fuori: "🏳️ Ritiro · " },
    chi: "🏁 Chi taglia il traguardo?", aCheSiamo: "🏁 la gara: chi taglia il traguardo?",
    maledetta: "attira i commissari"
  },
  frasi: window.SG_ASTA_SCUDERIA
};
