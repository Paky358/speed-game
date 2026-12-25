/* =========================================================
   🏎️ L'ASTA · LA SCUDERIA · il mondo e le frasi del racconto della gara (24 dic 2026, il proprietario: «sì, facciamo la scuderia»).
   SPENTO: il file non sta in js/elenco-giochi.js finché il proprietario non ha letto le storie. Lo stesso motore e lo stesso disegno dello
   zombie (js/asta-zombie.js, js/asta-zombie-vista.js): qui il MONDO (SG_ASTA_MONDI.scuderia) e le FRASI (SG_ASTA_SCUDERIA). Le carte: data/asta-scuderia.js.
   LA STORIA: scuderie rivali al Gran Premio, la macchina è buona e uguale per tutti; si comprano 🏎️ il pilota, 🔩 l'accessorio, 🧰 chi sta ai box e
   💰 lo sponsor (dal 25 dic 2026, al posto del tifo in tribuna: docs/giochi/asta.md) (nei dati il posto si chiama «asso»). Il giro 1 è sempre 🚦 la partenza (il pilota), poi 🏁 sorpasso, 🌧️ acquazzone, 💨 rettilineo, 🛞 pit stop, 🔧 guasto, 💸 il conto da pagare,
   📋 la multa. Si esce col RITIRO; al posto della ferita la MACCHINA AMMACCATA (un buon pit stop la rimette a nuovo). Eventi rari:
   🅿️ nel paddock (chi ha meno prova a portarsi via la cosa migliore; difendono il pilota e i box) e 🏁 l'ultimo giro (corsa = il pilota, l'ultima curva = lo sponsor).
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
    "Campione di Derapate": { tag: "r",
      partenza: {
        ok: ["Verde! Il derapatore parte di traverso, fa un muro di fumo e dalla nuvola sbuca prima l'auto di {A}. ¦ Scusate il fumo.",
          "Alla prima curva sono in sei affiancati: il derapatore scivola di lato nell'unico spazio e {A} è in testa."],
        perde: ["Al via il derapatore fa otto giri su se stesso, va a prendersi l'applauso in tribuna e {A} non lo rivede."],
        ferito: ["Il derapatore parte con la coda larga e pizzica il muretto: il paraurti di {A} si apre come un cassetto."]
      },
      sorpasso: {
        ok: ["Il rivale chiude la porta, il derapatore gli gira intorno di fianco, fa ciao e {A} si ritrova davanti.",
          "Curva stretta, ruota a ruota: il derapatore la prende tutta storta e la macchina di {A} passa. ¦ Storto è meglio."],
        perde: ["A furia di fare fumo le gomme sono finite: il derapatore si annoia, scende e {A} resta senza pilota."],
        ferito: ["Il derapatore passa di traverso, ma troppo: lo specchietto di {A} resta appeso per un filo."],
        male: ["Il derapatore vuole il testacoda perfetto, gli viene benissimo e finisce nella ghiaia: {A} va a casa."]
      } },
    "Pilota di Formula Elettrica": { tag: "s",
      partenza: {
        ok: ["Gli altri sgasano e rombano, l'elettrico parte zitto e scatta: {A} è davanti prima che se ne accorgano. ¦ Sssh.",
          "Il pilota elettrico non spreca un grammo di energia, prende la traiettoria giusta e {A} guadagna il comando."],
        perde: ["Appena sente puzza di benzina il pilota elettrico si tappa il naso, scende e {A} lo vede andare via."],
        ferito: ["Il pilota elettrico cerca il tasto della partenza silenziosa, non lo trova e il fanale di {A} sbatte."]
      },
      sorpasso: {
        ok: ["Il rivale non sente arrivare niente: l'elettrico gli compare di fianco senza rumore e {A} è già oltre.",
          "L'elettrico lascia sfogare il rivale, poi lo passa con la batteria ancora piena: {A} sale di un posto."],
        perde: ["Il pilota elettrico ha il telefono scarico: va al bar a cercare una presa e {A} non lo vede tornare."],
        ferito: ["Il pilota elettrico frena presto per recuperare energia, si fa urtare e il cofano di {A} si riga."],
        male: ["L'elettrico per risparmiare corrente spegne pure il motore e a bordo pista finisce la corsa di {A}."]
      } },
    "Campionessa di Gare di Camion": { tag: "r",
      partenza: {
        ok: ["La camionista suona al via un clacson da autostrada, i rivali si scansano e l'auto di {A} fila via.",
          "La camionista prende la prima curva larghissima, da autotreno: nessuno osa infilarsi e {A} resta davanti."],
        perde: ["Senza cuccetta la camionista in quell'abitacolo non resiste: scende indolenzita e {A} le fa ciao con la mano."],
        ferito: ["La camionista sterza come col rimorchio e alla prima curva il parafango di {A} saluta il cordolo."]
      },
      sorpasso: {
        ok: ["La camionista lampeggia, il rivale si fa da parte per educazione e {A} si prende il posto. ¦ Grazie, collega.",
          "Ruota a ruota, la camionista lo fissa come dalla cabina di un tir: lui molla e l'auto di {A} sfila."],
        perde: ["La chiamano via radio per un carico urgente di cipolle: la camionista accosta, saluta e {A} resta lì."],
        ferito: ["La camionista si affianca credendo di avere dieci metri di lato e riga la fiancata dell'auto di {A}."],
        male: ["La camionista fa retromarcia per sorpassare meglio e parcheggia nella ghiaia: {A} chiama il carro attrezzi."]
      } },
    "Istruttore della Polizia Stradale": { tag: "",
      partenza: {
        ok: ["L'istruttore controlla specchietti, frizione e semaforo in un secondo, e a {A} regala la partenza perfetta.",
          "Nel mucchio l'istruttore tiene la distanza di sicurezza al millimetro: l'auto di {A} ne esce intera."],
        perde: ["L'istruttore vede uno senza cintura in tribuna, scende a fargli la lezione e {A} lo aspetta invano."],
        ferito: ["L'istruttore mette la freccia prima della curva, nessuno se l'aspetta e il baule di {A} prende una botta."]
      },
      sorpasso: {
        ok: ["Il rivale va largo da solo, l'istruttore mette la freccia, lo sorpassa da manuale e {A} applaude.",
          "Il rivale stringe, ma l'istruttore conosce le misure al centimetro, passa pulito e {A} tira il fiato."],
        perde: ["Superare a quella velocità è vietato: l'istruttore si fa la multa, scende e abbandona la squadra di {A}."],
        ferito: ["L'istruttore guarda lo specchietto come da manuale, non vede il cartello e l'ala di {A} si storce."],
        male: ["L'istruttore prova la frenata d'emergenza, lezione numero tre, nell'erba alta: {A} può andare a casa."]
      } },
    "Pilota di Motoslitte": { tag: "",
      partenza: {
        ok: ["Il motoslittista si piega di lato con tutto il corpo, anche se non serve, e l'auto di {A} schizza avanti.",
          "Alla prima curva tutti frenano, lui sulla neve non frena mai: trova il varco e {A} passa in testa."],
        perde: ["Fa troppo caldo: il motoslittista si toglie tre giacche, cerca la neve e {A} lo perde."],
        ferito: ["Il motoslittista si sporge dal finestrino per fare la curva e la portiera di {A} sbatte sul muretto."]
      },
      sorpasso: {
        ok: ["Il rivale scivola sulla chiazza d'olio, il motoslittista ci surfa sopra come niente: {A} è davanti a lui.",
          "Il motoslittista taglia la curva precisa come tra gli abeti e l'auto di {A} guadagna un posto."],
        perde: ["Col caldo il motoslittista non regge più: scende, si infila nel furgone frigo e {A} non lo tira fuori."],
        ferito: ["Il motoslittista salta il cordolo come un dosso di neve e graffia la pancia della macchina di {A}."],
        male: ["Il motoslittista scambia la ghiaia per neve fresca e ci si tuffa felice: la corsa di {A} resta lì dentro."]
      } },
    "Astronauta": { tag: "",
      partenza: {
        ok: ["L'astronauta conta alla rovescia insieme ai semafori, allo zero decolla e {A} vola in testa in un attimo.",
          "La spinta del via fa tremare tutti, ma lui ne ha viste di peggio: sbadiglia e {A} guadagna posizioni."],
        perde: ["L'astronauta guarda il cielo, dice «lassù mi aspettano», scende al via e {A} resta senza pilota."],
        ferito: ["L'astronauta aspetta l'ok della torre di controllo, da dietro lo urtano e storcono il paraurti di {A}."]
      },
      sorpasso: {
        ok: ["L'astronauta si aggancia al rivale come a una stazione spaziale, poi lo scavalca e {A} è avanti a tutti.",
          "Il rivale zigzaga, l'astronauta resta calmo come in orbita, aspetta il momento e {A} si trova davanti."],
        perde: ["Arriva la chiamata per la missione: l'astronauta infila il casco spaziale e {A} lo vede partire."],
        ferito: ["Abituato a galleggiare, l'astronauta molla il volante un attimo: l'ala di {A} bacia le barriere."],
        male: ["L'astronauta cerca il tasto per staccare i razzi, spegne il motore e la gara di {A} finisce lì."]
      } },
    "Pilota di Aerei Acrobatici": { tag: "r",
      partenza: {
        ok: ["Il pilota acrobatico fa una virata da spettacolo in mezzo al mucchio e {A} si ritrova in testa.",
          "Al verde l'acrobata non batte ciglio, quella spinta la prende a colazione: l'auto di {A} scatta via."],
        perde: ["Al pilota acrobatico correre senza volare mette tristezza: torna al suo aereo e {A} resta senza pilota."],
        ferito: ["Il pilota acrobatico tenta un avvitamento, che in macchina non esiste, e bozza il cofano di {A}."]
      },
      sorpasso: {
        ok: ["L'acrobata saluta il rivale con un'ala immaginaria, lo passa sul filo e {A} vola in classifica.",
          "Ruota a ruota in curva, l'acrobata misura lo spazio come in volo e porta davanti l'auto di {A}."],
        perde: ["Sopra la pista passa la sua pattuglia: l'acrobata riconosce gli amici, scende e {A} lo perde di vista."],
        ferito: ["Il pilota acrobatico guarda l'orizzonte invece del muretto: l'alettone di {A} si spacca in due."],
        male: ["L'acrobata chiude il sorpasso con una vite, la macchina fa la trottola nell'erba e {A} ha finito."]
      } },
    "Regina dei Circuiti Cittadini": { tag: "",
      partenza: {
        ok: ["La regina scatta come al semaforo sotto casa, che conosce a memoria: {A} si trova al comando.",
          "Barriere strette per tutti, non per la regina, che ci passa come nei vicoli del centro: {A} comanda."],
        perde: ["La regina vede un parcheggio libero, ci si infila e se ne torna a casa: {A} parla nel vuoto in cuffia."],
        ferito: ["La regina sfiora le barriere per abitudine, una di troppo: la fiancata di {A} resta segnata."]
      },
      sorpasso: {
        ok: ["La regina frena all'angolo come davanti al suo panettiere, il rivale va lungo da solo e {A} passa.",
          "Il rivale lascia un buco da motorino: per la regina è un'autostrada e {A} si ritrova davanti."],
        perde: ["La mamma chiama, c'è la spesa da portare su: la regina corre da lei e {A} resta senza pilota."],
        ferito: ["La regina passa rasente al cartellone, come agli angoli di casa: lo specchietto di {A} vola via."],
        male: ["La regina imbocca la sua scorciatoia di sempre, ma qui non c'è: ghiaia, e {A} è fuori gara."]
      } },
    "Navigatrice di Rally": { tag: "",
      partenza: {
        ok: ["La navigatrice si detta le curve da sola, «destra tre», esegue alla lettera e {A} è davanti.",
          "Al verde la navigatrice ha già in testa la prima curva: la fa senza un'esitazione e {A} è al comando."],
        perde: ["La navigatrice non sa guidare senza dettare curve a qualcuno: scende a cercarsi un pilota e {A} la perde."],
        ferito: ["La navigatrice legge il quaderno invece di guardare la pista: il muso di {A} finisce nelle gomme."]
      },
      sorpasso: {
        ok: ["La navigatrice sa che lì il rivale allarga sempre: lo aspetta, gli passa dentro e {A} gongola.",
          "La navigatrice conta i metri e sorpassa al centimetro, proprio nel punto segnato: {A} ringrazia il quaderno."],
        perde: ["La navigatrice scopre che il quaderno è di un altro rally, scende offesa e {A} resta al palo."],
        ferito: ["La navigatrice detta «sinistra» e gira a destra: la portiera di {A} porta i segni del muretto."],
        male: ["La navigatrice salta una pagina e annuncia un rettilineo che è una curva: {A} finisce la gara in ghiaia."]
      } },
    "Campione di Quad": { tag: "r",
      partenza: {
        ok: ["Il quadista si alza sul sedile per vedere sopra il mucchio, trova il buco e {A} ci si infila.",
          "Al verde gira il polso per dare gas, poi si ricorda del pedale: la macchina di {A} vola comunque."],
        perde: ["Il quadista vede la sabbia oltre la curva, gli brillano gli occhi e {A} lo vede andare a fare dune."],
        ferito: ["Il quadista prova a impennare una macchina: si alza mezza ruota e il fondo di {A} raschia forte."]
      },
      sorpasso: {
        ok: ["Il rivale evita il cordolo, il quadista ci salta sopra come su un sasso di campagna e {A} guadagna il posto.",
          "Il quadista mette due ruote sul cordolo, dove il rivale non osa, lo passa e {A} lancia il cappellino."],
        perde: ["Senza il vento in faccia non vale la pena: il quadista scende, torna al fango e {A} non lo riavrà."],
        ferito: ["Il quadista prende il cordolo come un dosso nel bosco: il paraurti di {A} resta a penzoloni."],
        male: ["Il quadista taglia per il prato per fare prima, la macchina affonda e {A} spegne la radio: è finita."]
      } },
    "Pilota di Auto Solari": { tag: "s",
      partenza: {
        ok: ["Il pilota solare ha la pazienza di chi aspetta il sole: gli altri sbagliano e {A} si trova davanti.",
          "Il sole spunta proprio al via, il pilota solare sorride, scatta calmissimo e {A} brinda col succo."],
        perde: ["Il cielo si copre: senza sole il pilota non corre per principio, scende e {A} resta col sedile vuoto."],
        ferito: ["Il pilota solare risparmia troppo sul gas, il gruppo lo travolge e l'auto di {A} resta con un bozzo."]
      },
      sorpasso: {
        ok: ["Il rivale sgasa a tutta, il pilota solare va liscio come un pannello al sole e {A} se lo lascia dietro.",
          "Il pilota solare tiene da parte la spinta per la curva giusta, poi scatta e {A} passa davanti."],
        perde: ["Il pilota solare trova il tetto perfetto per prendere il sole, ci si stende e {A} non lo smuove più."],
        ferito: ["Il pilota solare controlla le nuvole invece della strada e l'ala di {A} si storce sul muretto."],
        male: ["Passa una nuvola e il pilota solare, per coerenza, spegne il motore: {A} finisce la gara all'ombra."]
      } },
    "Pilota di Monoposto Storiche": { tag: "",
      partenza: {
        ok: ["Il pilota d'epoca parte come nelle gare di una volta: un colpo di frizione e la macchina di {A} è prima.",
          "Gli altri pasticciano coi tasti del volante, lui usa solo piedi e mani: l'auto di {A} è già in testa. ¦ Che tasti?"],
        perde: ["Il pilota d'epoca vede che manca la leva del cambio, si offende e se ne va: {A} resta senza pilota."],
        ferito: ["Il pilota d'epoca cerca la manovella per l'avvio, parte tardi e il paraurti di {A} si prende un urto."]
      },
      sorpasso: {
        ok: ["Il rivale frena tardi, il pilota d'epoca frena come si deve, gli gira sotto e {A} guadagna un posto.",
          "Il pilota storico alza due dita per salutare, il rivale ricambia incantato e l'auto di {A} gli passa davanti."],
        perde: ["Un collezionista gli offre un giro su un'auto del 1935: il pilota d'epoca scende al volo e lascia {A} lì."],
        ferito: ["Il pilota d'epoca sporge il braccio per segnalare il sorpasso e lo specchietto di {A} si piega."],
        male: ["Il pilota d'epoca si ferma a dare l'olio come ai suoi tempi, il motore tace e {A} torna a casa."]
      } },
    "Campionessa di Rally Notturni": { tag: "",
      partenza: {
        ok: ["Per chi vince di notte il semaforo è un faro nel buio: scatta per prima e {A} è al comando.",
          "La campionessa vede il varco prima che si apra, ci si infila e la macchina di {A} lascia il gruppo dietro."],
        perde: ["Col sole in faccia la campionessa non resiste: vuole la notte, scende e {A} resta senza pilota."],
        ferito: ["La campionessa parte di traverso come sugli sterrati, sfiora il muretto e il parafango di {A} si graffia."]
      },
      sorpasso: {
        ok: ["Il rivale alza un polverone e rallenta: lei ci vede benissimo, passa in mezzo e {A} sale di posizione.",
          "La rallista mette il rivale nel mirino come un cartello di notte e, alla curva, l'auto di {A} va avanti."],
        perde: ["La campionessa sbadiglia: di giorno lei dorme. Parcheggia ai box, va a letto e {A} perde il pilota."],
        ferito: ["La rallista taglia la curva sull'erba come fosse un sentiero e sotto la macchina di {A} qualcosa gratta."],
        male: ["La rallista segue per abitudine le frecce di un sentiero, finisce nel bosco e la gara di {A} finisce lì."]
      } },
    "Pilota di Hovercraft": { tag: "",
      partenza: {
        ok: ["L'asfalto è pieno d'acqua e gli altri slittano: per l'uomo dell'hovercraft è casa e {A} vola in testa.",
          "Il pilota di hovercraft parte morbido, scivola tra due macchine che pattinano e {A} arriva davanti al curvone."],
        perde: ["Il pilota di hovercraft cerca il cuscino d'aria, trova solo quattro gomme e se ne va: {A} resta a piedi."],
        ferito: ["Il pilota di hovercraft frena pensando di galleggiare e il muso della macchina di {A} bacia le gomme."]
      },
      sorpasso: {
        ok: ["Il rivale evita la pozzanghera, il pilota di hovercraft ci passa dentro felice e {A} lo supera.",
          "In curva il pilota di hovercraft si lascia scivolare di fianco, preciso, e l'auto di {A} si ritrova davanti."],
        perde: ["Vede il laghetto in mezzo al circuito, tira fuori un gommone e saluta: {A} non ha più un pilota."],
        ferito: ["Il pilota di hovercraft sterza largo come sull'acqua e la portiera di {A} struscia lungo il muretto."],
        male: ["Il pilota di hovercraft punta dritto nel laghetto del circuito, l'auto affonda e {A} chiama il carro attrezzi."]
      } },
    "Collaudatrice di Razzi": { tag: "r",
      partenza: {
        ok: ["La collaudatrice conta «tre, due, uno» e al via parte come un razzo: la macchina di {A} è davanti a tutti.",
          "La spinta schiaccia tutti sul sedile, lei invece ride: ne ha provate di peggio e {A} prende il comando."],
        perde: ["Arriva un messaggio: c'è un razzo nuovo da provare. La collaudatrice molla il volante e saluta {A}."],
        ferito: ["La collaudatrice schiaccia tutto, le gomme fischiano e il paraurti di {A} si stacca da un lato."]
      },
      sorpasso: {
        ok: ["La collaudatrice calcola la traiettoria come per la Luna, passa al millimetro e {A} è davanti.",
          "Il rivale accelera, lei accelera di più e senza un brivido: la macchina di {A} lo lascia indietro."],
        perde: ["«Troppo lenta, mi addormento»: la collaudatrice accosta, scende e {A} resta senza pilota."],
        ferito: ["La collaudatrice prende il curvone a velocità da razzo e l'alettone di {A} rimane appeso di traverso."],
        male: ["La collaudatrice cerca il tasto dell'espulsione, tira il freno a mano in piena curva e {A} è fuori."]
      } },
    "Campione di Sidecar": { tag: "",
      partenza: {
        ok: ["Il campione di sidecar si butta tutto da un lato, la macchina curva meglio e {A} esce in testa.",
          "Senza il passeggero si sente leggerissimo, scatta al verde e la macchina di {A} brucia tutti."],
        perde: ["Il campione di sidecar non trova il suo compagno di carrozzino: scende a cercarlo e non torna più da {A}."],
        ferito: ["Il campione si sporge dal finestrino per bilanciare la curva e lo specchietto di {A} urta un cono."]
      },
      sorpasso: {
        ok: ["Il campione si piega tutto verso l'interno, l'auto lo segue e la macchina di {A} infila il rivale.",
          "Abituato a tre ruote, ne ha quattro e si sente un re: passa il rivale all'esterno e {A} è avanti."],
        perde: ["Il suo vecchio compagno di sidecar lo invita a una gara: lui accosta, scende e pianta in asso {A}."],
        ferito: ["Il campione si piega troppo, la macchina sobbalza sul cordolo e il fondo dell'auto di {A} si graffia."],
        male: ["Il campione aspetta che il passeggero si sporga in curva, ma non c'è nessuno: l'auto di {A} esce di pista."]
      } },
    "Pilota di Idrovolanti": { tag: "",
      partenza: {
        ok: ["Il pilota di idrovolanti dà gas come per decollare: resta a terra, ma la macchina di {A} è prima.",
          "Sulla pista bagnata lui si sente sul lago: scivola avanti pulito e {A} si ritrova in testa."],
        perde: ["Il pilota di idrovolanti vede un laghetto vicino, ci pensa su, scende e lascia {A} senza pilota."],
        ferito: ["Il pilota tira il volante per alzarsi in volo, la macchina sbanda e il cofano di {A} si ammacca."]
      },
      sorpasso: {
        ok: ["Il pilota legge il vento sulle bandiere, sceglie il lato giusto e la macchina di {A} vola oltre.",
          "Il rivale traballa per una folata, lui l'aveva vista arrivare: tiene la linea e {A} lo supera."],
        perde: ["Si alza il vento perfetto per volare: il pilota scende, corre al suo aereo e {A} resta a terra."],
        ferito: ["Il pilota di idrovolanti atterra da un cordolo alto, la macchina rimbalza e la marmitta di {A} si piega."],
        male: ["Il pilota cerca un lago per l'ammaraggio e trova la fontana del paddock: la gara di {A} finisce a mollo."]
      } },
    "Autista dei Pompieri": { tag: "r",
      partenza: {
        ok: ["L'autista dei pompieri parte come al suono dell'allarme, in mezzo secondo, e {A} è al comando.",
          "Al verde lancia un fischio da sirena, i rivali si spostano per riflesso e la macchina di {A} passa. ¦ Permesso!"],
        perde: ["Sente odore di bruciato in tribuna, scende a controllare i panini e {A} non lo rivede più."],
        ferito: ["L'autista cerca il tasto della sirena, non c'è, si distrae e il paraurti di {A} tampona un cono."]
      },
      sorpasso: {
        ok: ["Il pompiere passa nel buco più stretto, come tra le auto in doppia fila, e {A} sale in classifica.",
          "L'autista dei pompieri lampeggia a raffica, il rivale si accosta per educazione e l'auto di {A} fila via."],
        perde: ["La radio dice che c'è un gatto su un albero: il pompiere scende di corsa e {A} rimane senza pilota."],
        ferito: ["L'autista si tiene largo come col camion dei pompieri e striscia la fiancata di {A} sul muretto."],
        male: ["Il pompiere vede fumo nel motore, spruzza l'estintore su tutto, il motore annega e {A} torna a casa."]
      } },
    "Guidatrice di Monster Truck": { tag: "r",
      partenza: {
        ok: ["La guidatrice del mostro fa rombare il motore, i rivali si scansano e la macchina di {A} esce prima.",
          "Abituata a ruote giganti, parte sicura e fa rombare il motore: nessuno si avvicina e {A} è al comando."],
        perde: ["La guidatrice si sente minuscola in quell'abitacolo, scende e torna dal suo camion: {A} resta senza pilota."],
        ferito: ["La guidatrice sale sul cordolo come su una pila di rottami e il fondo dell'auto di {A} si graffia."]
      },
      sorpasso: {
        ok: ["La guidatrice taglia il cordolo alto senza paura, dove il rivale gira largo, e {A} è avanti.",
          "Il rivale stringe, lei non batte ciglio: ha parcheggiato mostri peggiori, e la macchina di {A} passa."],
        perde: ["Vede un mucchio di auto vecchie nel piazzale, non resiste, scende e va a saltarci sopra: {A} resta a piedi."],
        ferito: ["La guidatrice prova a saltare il dosso, la macchina atterra pesante e l'ala di {A} si spezza."],
        male: ["La guidatrice tenta di passare sopra il rivale, per abitudine, si incaglia sul cordolo e {A} è fuori."]
      } },
    "Pilota dell'Auto di Sicurezza": { tag: "",
      partenza: {
        ok: ["Il pilota dell'auto di sicurezza sa a memoria ogni buca della prima curva, le evita e {A} è davanti.",
          "Lui parte calmo mentre gli altri si buttano, poi scivola nel buco lasciato libero e {A} prende la testa."],
        perde: ["Vede detriti in pista, mette il lampeggiante sul casco e va a guidare l'auto di sicurezza: ciao {A}."],
        ferito: ["Abituato a guidare davanti a tutti, rallenta troppo, qualcuno lo tampona e il baule di {A} ha un bel bozzo."]
      },
      sorpasso: {
        ok: ["Conosce la pista meglio dei commissari: alla curva sporca passa dal lato pulito e {A} è avanti.",
          "Il rivale va largo sulla ghiaia, lui lo aveva previsto, gli passa dentro e la macchina di {A} è davanti."],
        perde: ["Gli tocca uscire con l'auto di sicurezza: il pilota lascia il volante di {A} e va al suo lampeggiante."],
        ferito: ["Fa segno di stare tranquilli con la mano fuori, sbanda e lo specchietto di {A} prende un colpo."],
        male: ["Per abitudine rallenta, fa rientrare tutti in fila, si ferma ai box e la gara di {A} finisce così."]
      } },
    "Campione di Gimcane": { tag: "",
      partenza: {
        ok: ["La prima curva è un caos di macchine di traverso: per lui sono birilli, le schiva tutte e {A} parte benissimo.",
          "Il campione di gimcane zigzaga tra chi slitta, senza sfiorare nessuno, e l'auto di {A} esce in testa."],
        perde: ["Senza coni da girare il campione si annoia, scende e va a cercare un parcheggio: {A} resta senza pilota."],
        ferito: ["Il campione fa uno slalom di troppo, abbatte un cartello e il paraurti di {A} penzola da un lato."]
      },
      sorpasso: {
        ok: ["Il rivale zigzaga per chiudere la strada, lui conta i tempi come coi birilli e passa: {A} è avanti.",
          "In una strettoia il campione infila la macchina di {A} dove ci passerebbe solo una bicicletta."],
        perde: ["Vede i coni dei lavori vicino ai box, scende a farci la gimcana a piedi e {A} resta senza pilota."],
        ferito: ["Il campione sterza a destra e sinistra per abitudine e la ruota di {A} striscia sul cordolo."],
        male: ["Il campione fa il giro intorno a un cono, poi a un altro, finisce nella ghiaia e {A} va a casa."]
      } },
    "Pilota di Aerei Postali": { tag: "",
      partenza: {
        ok: ["Il postino dei cieli ha la consegna urgente: al verde schizza via e l'auto di {A} è davanti a tutti. ¦ Espresso!",
          "Alla prima curva c'è la nebbia delle gomme: abituato alle nuvole, ci passa in mezzo e {A} è al comando."],
        perde: ["Il pilota postale trova una lettera urgente in tasca, corre a consegnarla e il volante di {A} rimane vuoto."],
        ferito: ["Il pilota postale lancia un finto pacco dal finestrino per abitudine e lo specchietto di {A} si piega."]
      },
      sorpasso: {
        ok: ["Il postino legge la curva come un indirizzo scritto male: capisce al volo, passa dentro e {A} è avanti.",
          "«Consegna in ritardo!» urla il pilota, spinge sul gas e la macchina di {A} supera il rivale."],
        perde: ["Vede il suo vecchio aereo passare sopra la pista, scende per salutarlo e non torna più nel box di {A}."],
        ferito: ["Il pilota postale prende il cordolo come una pista di terra e la sospensione di {A} fa cric."],
        male: ["Il pilota postale cerca l'ufficio postale in mezzo al circuito, esce dalla pista e {A} torna a casa."]
      } },
    "Campionessa di Slitte coi Cani": { tag: "",
      partenza: {
        ok: ["La campionessa grida «via!» come ai suoi cani, scatta per prima e l'auto di {A} è in testa.",
          "Sulla pista umida lei sente la neve sotto le ruote: non slitta di un dito e {A} passa al comando."],
        perde: ["La campionessa sente abbaiare in tribuna: sono i suoi cani. Scende ad abbracciarli e {A} perde il pilota."],
        ferito: ["La campionessa tira il volante come le redini, l'auto scarta e il paraurti di {A} tocca le gomme."]
      },
      sorpasso: {
        ok: ["La campionessa fischia, il rivale si gira a cercare il cane e la macchina di {A} gli scivola accanto.",
          "In curva lei sposta il peso come sulla slitta, l'auto tiene stretta la linea e {A} guadagna un posto."],
        perde: ["In pieno giro pensa che è l'ora della pappa: la campionessa parcheggia ai box e lascia {A} lì."],
        ferito: ["Abituata alla neve, frena tardi sull'asfalto, va lunga e la fiancata di {A} struscia sulle gomme."],
        male: ["La campionessa urla «a sinistra!» come ai cani, ma non gira il volante: l'auto di {A} finisce nel fosso."]
      } },
    "Ingegnera che si è Costruita l'Auto": { tag: "",
      partenza: {
        ok: ["L'ingegnera conosce ogni bullone: sa quando dare gas, parte perfetta e la macchina di {A} è prima.",
          "Mentre gli altri sgommano a caso, lei ha calcolato la frizione al grammo: l'auto di {A} scatta avanti."],
        perde: ["L'ingegnera dice che quest'auto l'avrebbe fatta meglio, scende a disegnarne un'altra e saluta {A}."],
        ferito: ["L'ingegnera cerca un tasto che c'era solo sulla sua auto, si distrae e il paraurti di {A} tocca il muro."]
      },
      sorpasso: {
        ok: ["Il rivale frena a caso, lei fa due conti a voce alta, frena un metro dopo e {A} è davanti.",
          "L'ingegnera sente dal rumore che il rivale cambia tardi: aspetta, lo infila e {A} sale di posizione."],
        perde: ["Si accorge che il sedile è montato storto, lo smonta ai box e se lo porta via: {A} non ha più pilota."],
        ferito: ["L'ingegnera regola lo specchietto in piena curva, si distrae e la portiera di {A} sfiora il muretto."],
        male: ["L'ingegnera vuole migliorare il motore mentre gira, stacca il filo sbagliato e la gara di {A} si spegne."]
      } },
    "Istruttore di Corsi Antisbandata": { tag: "",
      partenza: {
        ok: ["Tutti slittano alla prima curva: l'istruttore dice «controsterzo», lo fa e porta {A} al comando.",
          "Una macchina di traverso davanti: l'istruttore la schiva come nella lezione tre e l'auto di {A} è prima."],
        perde: ["L'istruttore vede tutti sbandare, si indigna, scende a dare lezione e il volante di {A} resta vuoto."],
        ferito: ["L'istruttore fa vedere come si esce da una sbandata, con la sbandata vera, e il baule di {A} fa crac."]
      },
      sorpasso: {
        ok: ["Il rivale sbanda, l'istruttore lo aveva previsto da un pezzo, gli passa dentro e {A} sale di un posto.",
          "Curva bagnata: l'istruttore tiene il volante con due dita, l'auto non si muove di un dito e {A} supera."],
        perde: ["Il rivale lo riconosce e chiede una lezione: l'istruttore scende, accetta e lascia {A} senza pilota."],
        ferito: ["«Guardate bene», dice l'istruttore: fa un testacoda da manuale e il paraurti di {A} centra un cono."],
        male: ["L'istruttore dimostra la frenata d'emergenza nel momento peggiore, l'auto si spegne e {A} è fuori."]
      } },
    "Maestro dei Sorpassi": { tag: "",
      partenza: {
        ok: ["Il maestro dei sorpassi non aspetta nemmeno la curva: ne passa tre in fila e nessuno riprende più {A}.",
          "Il maestro finta a destra, tutti si chiudono a destra, lui passa a sinistra e l'auto di {A} è prima."],
        perde: ["Partire in mezzo agli altri lo offende: il maestro vuole partire ultimo, scende e {A} perde il pilota."],
        ferito: ["Il maestro infila un buco stretto quanto una porta di casa e lo specchietto di {A} ci rimane dentro."]
      },
      sorpasso: {
        ok: ["Il maestro finta, rifinta e finta la finta: il rivale non ci capisce niente e la macchina di {A} lo supera.",
          "Il maestro indica a sinistra con il dito, il rivale guarda a sinistra, lui passa a destra con {A} in testa."],
        perde: ["Superato il rivale, il maestro dice che la sua opera è compiuta, scende e saluta la squadra di {A}."],
        ferito: ["Il maestro vuole un sorpasso da applausi, stringe troppo e la fiancata di {A} si riga da capo a fondo."],
        male: ["Il maestro supera il rivale, poi per bellezza supera anche la curva: {A} finisce nella ghiaia."]
      } },
    "Regina delle Partenze": { tag: "r",
      partenza: {
        ok: ["La regina vede il rosso spegnersi prima ancora che succeda: scatta e {A} ha già dieci metri.",
          "La regina delle partenze parte, gli altri stanno ancora leggendo il semaforo e {A} comincia in testa. ¦ Inchino."],
        perde: ["La regina fa la sua partenza perfetta, dice che il resto non le interessa e scende: {A} perde il pilota."],
        ferito: ["La regina parte così forte che la macchina si impenna e, ricadendo, il fondo di {A} prende un colpo."]
      },
      sorpasso: {
        ok: ["Dietro a una bandiera gialla si riparte: la regina scatta per prima e l'auto di {A} lascia il rivale.",
          "Alla ripartenza dopo la curva lenta, la regina preme il gas un secondo prima e il sorpasso di {A} è fatto."],
        perde: ["Senza semafori davanti la regina si annoia, torna alla griglia di partenza e lascia {A} a piedi."],
        ferito: ["La regina schiaccia a fondo, le ruote girano a vuoto, la coda scappa e il muretto graffia {A}."],
        male: ["In mezzo alla curva la regina si ferma ad aspettare il verde di un semaforo che non c'è: {A} si ritira."]
      } },
    "Pilota di Motoscafi d'Altura": { tag: "",
      partenza: {
        ok: ["Il marinaio dà tutto gas come in mare aperto: la macchina di {A} taglia il gruppo come un'onda.",
          "Alla prima curva tutti si urtano: lui fa lo slalom come tra gli scogli e l'auto di {A} guida il gruppo."],
        perde: ["Il pilota di motoscafi si lamenta che non c'è nemmeno un'onda, scende e va al porto: addio {A}."],
        ferito: ["Il marinaio aspetta un'onda per girare, l'onda non arriva e il muso di {A} bacia le barriere."]
      },
      sorpasso: {
        ok: ["Si mette nella scia del rivale come dietro a un traghetto, poi salta fuori e il rivale resta dietro a {A}.",
          "Il pilota d'altura grida «virata!», gira stretto come attorno a una boa e l'auto di {A} passa."],
        perde: ["Gli manca l'odore del mare: il pilota accosta, chiama un taxi per il porto e saluta {A}."],
        ferito: ["Il pilota tira il freno a mano come se gettasse l'ancora: l'auto gira e il paraurti di {A} si stacca."],
        male: ["Il pilota d'altura vede il laghetto del circuito, ci entra a tutto gas e la gara di {A} finisce a mollo."]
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
    "Trattorista": { tag: "",
      partenza: {
        ok: ["Il trattorista guarda il cielo, poi il semaforo, e parte solido come in un campo: {A} esce davanti.",
          "Nel mucchio il trattorista tiene la riga dritta dell'aratura, nessuno lo sposta e {A} ne esce bene."],
        perde: ["Chiama il cugino: piove sul fieno. Il trattorista scende di corsa e {A} guarda il casco sul sedile."],
        ferito: ["Il trattorista parte in prima ridotta, gli arrivano addosso: il paraurti di {A} ne esce schiacciato."]
      },
      sorpasso: {
        ok: ["Il trattorista segue il rivale con la calma dei campi e al primo errore di quello mette davanti {A}.",
          "Il rivale si fa grosso, ma chi schiva oche da trent'anni non si scompone: la macchina di {A} lo supera."],
        perde: ["Il trattorista vede un terreno da arare oltre la rete, si toglie il casco e {A} lo vede correre tra le zolle."],
        ferito: ["Il trattorista allarga come alla fine del solco: la fiancata di {A} finisce contro le gomme."],
        male: ["Il trattorista torna indietro a ripassare il solco, si pianta nel prato e {A} posa le cuffie: è finita."]
      } },
    "Gondoliere": { tag: "",
      partenza: {
        ok: ["Il gondoliere grida «oè!» come a un incrocio di canali, si spostano tutti e {A} sfila alla prima curva.",
          "Il gondoliere ondeggia a ogni colpo di volante, nessuno capisce dove va e {A} scivola davanti a tutti."],
        perde: ["Il gondoliere si ricorda dei turisti in attesa, fa un inchino, scende e lascia a {A} solo il cappello."],
        ferito: ["Il gondoliere si abbassa come sotto un ponte, ma l'ala di {A} no: si piega contro il cartellone."]
      },
      sorpasso: {
        ok: ["Il gondoliere canta a squarciagola, il rivale si commuove, rallenta e gli cede il posto: {A} ha i brividi.",
          "Il gondoliere passa a filo come fra due barche in un canale: la squadra di {A} sale di un posto."],
        perde: ["Il gondoliere cerca il remo, non lo trova, scende offeso e la squadra di {A} resta orfana."],
        ferito: ["Il gondoliere accosta di fianco come a un pontile: il parafango di {A} si accartoccia."],
        male: ["Il gondoliere si alza in piedi per spingere meglio, lascia i pedali e {A} finisce la gara in ghiaia."]
      } },
    "Cocchiera di Carrozze": { tag: "",
      partenza: {
        ok: ["La cocchiera schiocca la lingua al motore come ai cavalli, lui parte al galoppo e {A} è già in curva.",
          "La cocchiera dice «buoni, buoni» ai rivali che spingono, quelli si calmano e {A} trova la strada libera."],
        perde: ["Fuori dai box si sente nitrire: è il suo cavallo che si annoia, e la cocchiera lascia la squadra di {A}."],
        ferito: ["La cocchiera frena secco come con le redini: chi segue la urta e il retro dell'auto di {A} si sfonda."]
      },
      sorpasso: {
        ok: ["La cocchiera alza il cappellino per salutare, il rivale ricambia, si distrae e {A} gli soffia il posto.",
          "La cocchiera gira stretta, a passo di carrozza, proprio dove il rivale sbanda: {A} le manda un bacio."],
        perde: ["È l'ora della biada: la cocchiera accosta, scende e va dai cavalli, mentre {A} fissa il sedile."],
        ferito: ["La cocchiera cede il passo come a un corteo di nozze e il rivale graffia tutto il fianco di {A}."],
        male: ["La cocchiera grida «ooh» a un cavallo che non c'è e spegne il motore: {A} torna a casa a piedi."]
      } },
    "Macchinista di Treni": { tag: "",
      partenza: {
        ok: ["Il macchinista parte al secondo esatto, mentre gli altri dormono ancora: {A} è già davanti.",
          "Il macchinista segue la traiettoria come un binario, nessuno osa attraversarla e {A} passa il mucchio."],
        perde: ["Senza il capostazione che gli dà il via il macchinista non ci sta: va a cercarlo e {A} lo aspetta."],
        ferito: ["Il macchinista non sa sterzare di colpo, lui ha le rotaie: il fanale di {A} va in frantumi."]
      },
      sorpasso: {
        ok: ["Il macchinista annuncia «prossima fermata davanti» e ci arriva davvero: la squadra di {A} sale in classifica.",
          "Il macchinista va dritto come un espresso, il rivale si scansa per rispetto e {A} sale di un posto."],
        perde: ["È il suo turno di pausa: il macchinista scende, si siede al bar col panino e {A} non lo smuove."],
        ferito: ["In curva il macchinista aspetta uno scambio che non c'è, va dritto e storce l'ala di {A}."],
        male: ["Il macchinista si ferma al cartello come in stazione ad aspettare i passeggeri: la gara di {A} finisce lì."]
      } },
    "Autista del Camion dei Gelati": { tag: "r",
      partenza: {
        ok: ["Parte col suo jingle a tutto volume, i rivali sorridono ripensando all'infanzia e {A} li brucia al via.",
          "Chi porta la crema non si ostacola: i rivali fanno largo e {A} si ritrova al comando."],
        perde: ["Si accorge che i gelati nel suo camion si stanno sciogliendo: scappa a salvarli e {A} resta senza pilota."],
        ferito: ["L'autista parte pianissimo per non far cadere i coni, lo urtano e il paraurti di {A} si crepa."]
      },
      sorpasso: {
        ok: ["Curva lenta e calma, come davanti alle scuole: il rivale va lungo da solo e {A} passa avanti.",
          "L'autista guida stretto come tra i bambini col gelato, il rivale va largo e {A} è davanti."],
        perde: ["Vede una spiaggia oltre la rete, dice che lì i coni vanno a ruba e {A} non lo vede più."],
        ferito: ["L'autista frena dolce come al semaforo del lungomare e il rivale dietro ammacca il baule di {A}."],
        male: ["L'autista si ferma per la merenda con tanto di campanella, spegne il motore e {A} ha finito la corsa."]
      } },
    "Pattinatrice sul Ghiaccio": { tag: "s",
      partenza: {
        ok: ["Un colpo di pattino sull'acceleratore, secco ed elegante, e l'auto di {A} parte prima di tutti.",
          "Alla prima curva la pattinatrice fa una piroetta col volante e {A} esce dal mucchio senza un graffio."],
        perde: ["Senza musica non ci si esibisce: la pattinatrice scende, va a cercare il giradischi e {A} la perde."],
        ferito: ["La pattinatrice fa le curve a otto come sul ghiaccio: la seconda finisce sul muretto, e {A} ha un bozzo."]
      },
      sorpasso: {
        ok: ["La pattinatrice passa il rivale con la grazia di un doppio salto: lui applaude e {A} è davanti.",
          "L'asfalto è viscido per tutti, per lei è casa: la pattinatrice scivola via e {A} batte le mani."],
        perde: ["La pattinatrice vede un voto basso dai tifosi: va a protestare in tribuna e {A} non la rivede più."],
        ferito: ["La pattinatrice chiude il sorpasso con un inchino, molla il volante e l'alettone di {A} si storce."],
        male: ["La pattinatrice tenta il salto triplo con la macchina, atterra di muso nella ghiaia e {A} è fuori."]
      } },
    "Parcheggiatore d'Albergo": { tag: "s",
      partenza: {
        ok: ["Il parcheggiatore sfila tra due rivali con un millimetro per lato, {A} si copre gli occhi ed è fatta.",
          "Il parcheggiatore tocca il berretto e parte liscio come per un cliente ricco: {A} gli dà già la mancia."],
        perde: ["Un signore con due valigie fatica in tribuna: il parcheggiatore scende ad aiutarlo e non torna da {A}."],
        ferito: ["Il parcheggiatore per abitudine innesta la retro e chi sta dietro ammacca il baule di {A}."]
      },
      sorpasso: {
        ok: ["Il rivale lascia uno spazio da utilitaria, il parcheggiatore ci si infila al primo colpo e {A} fischia.",
          "Tra il rivale e le barriere passa a malapena una moneta: il parcheggiatore fischietta e {A} è davanti."],
        perde: ["Un cliente gli lancia le chiavi da parcheggiare: il parcheggiatore scende, corre via e {A} lo perde."],
        ferito: ["Il parcheggiatore per una volta sbaglia la distanza: lo specchietto di {A} vola via."],
        male: ["Il parcheggiatore vede un posto libero perfetto nella ghiaia, ci parcheggia bene e {A} va a casa."]
      } },
    "Campione di Skateboard": { tag: "r",
      partenza: {
        ok: ["Lo skater dà per abitudine una spinta col piede, poi pesta il gas: l'auto di {A} schizza via.",
          "Per lo skater il mucchio è una rampa piena di principianti: li scansa tutti e a {A} brillano gli occhi."],
        perde: ["Una ringhiera perfetta accanto alla pista: lo skater scende a provarla e {A} non lo recupera più."],
        ferito: ["Lo skater prova un trucco sul cordolo, atterra male e il fondo dell'auto di {A} si graffia."]
      },
      sorpasso: {
        ok: ["Lo skater sale sul cordolo come su una rampa, ci scivola sopra e {A} si ritrova davanti.",
          "Lo skater fa un saluto col pollice e il mignolo, il rivale ricambia, va largo e {A} ci guadagna."],
        perde: ["Si rompe il laccio della sua scarpa fortunata: oggi non è giornata, se ne va e {A} resta a piedi."],
        ferito: ["Lo skater chiude il sorpasso con un giro completo, riuscito a metà: il paraurti di {A} si stacca."],
        male: ["Lo skater salta il cordolo come un bidone, resta a cavallo e {A} rientra col carro attrezzi."]
      } },
    "Pilota di Droni": { tag: "s",
      partenza: {
        ok: ["Il pilota di droni si immagina tutto dall'alto, al via vede il buco e {A} ci si trova dentro.",
          "Ha i pollici più veloci del semaforo: la macchina di {A} arriva alla prima curva prima di tutti."],
        perde: ["Cerca il joystick, non lo trova, dice che così non si guida e scende: a {A} resta un sedile vuoto."],
        ferito: ["Il pilota di droni frena col pollice invece che col piede, lo tamponano e {A} ha un bozzo dietro."]
      },
      sorpasso: {
        ok: ["Passa il drone delle riprese, il rivale si distrae a salutarlo, il pilota lo supera e {A} ringrazia.",
          "Il pilota di droni immagina la curva vista da sopra, taglia nel punto esatto e {A} passa davanti."],
        perde: ["Il suo drone vola via col vento: il pilota scende a rincorrerlo e {A} rimane in cuffia a chiamarlo."],
        ferito: ["Il pilota di droni cerca il tasto «torna a casa», preme altro e l'ala di {A} si spacca."],
        male: ["Il pilota di droni vuole fare il reset in piena curva, spegne tutto e {A} ha chiuso la giornata."]
      } },
    "Carrellista del Magazzino": { tag: "",
      partenza: {
        ok: ["Anni tra gli scaffali stretti: il carrellista passa tra le macchine senza toccarle e {A} respira.",
          "Il carrellista suona il suo «bip bip» di retromarcia al verde, i rivali si bloccano confusi e {A} va via."],
        perde: ["Suona la sirena di fine turno: il carrellista timbra un cartellino immaginario e {A} lo vede uscire."],
        ferito: ["Il carrellista gira il volante col pomello, come sul muletto: il paraurti di {A} si accartoccia."]
      },
      sorpasso: {
        ok: ["Il rivale ha un punto cieco, di quelli che il carrellista conosce bene: da lì sbuca {A} in un lampo.",
          "Il carrellista infila la curva stretta come fra due bancali e {A} sfila sotto il naso del rivale."],
        perde: ["Gomme accatastate storte: il carrellista scende a sistemarle e {A} non lo rivede al volante."],
        ferito: ["Il carrellista cerca la leva delle forche, pesta il pedale sbagliato e stampa l'ala di {A} sul cartello."],
        male: ["Il carrellista crede di dover scaricare, parcheggia nella ghiaia e ci resta: {A} è fuori gara."]
      } },
    "Pilota di Mongolfiere": { tag: "",
      partenza: {
        ok: ["Gli altri si buttano tutti insieme, lui parte calmo dall'esterno, dove c'è aria, e {A} lascia tutti dietro.",
          "Il pilota di mongolfiere guarda da che parte va il fumo delle gomme, va dall'altra e {A} parte benissimo."],
        perde: ["Vede passare una mongolfiera sopra la pista, scende per rincorrerla e il sedile di {A} resta vuoto."],
        ferito: ["Il pilota cerca la corda per salire, tira la cintura, sterza male e il paraurti di {A} urta un cono."]
      },
      sorpasso: {
        ok: ["Il rivale corre a testa bassa, lui aspetta il vento giusto, cioè la scia, e l'auto di {A} lo passa.",
          "Con la calma di chi vola da anni, sceglie la curva larga e libera: la macchina di {A} sorpassa."],
        perde: ["Il pilota dice che qui si va troppo veloci per guardare il panorama, scende e {A} cerca un altro pilota."],
        ferito: ["Il pilota butta fuori un sacchetto di sabbia per alleggerire: il sacchetto si impiglia e piega l'ala di {A}."],
        male: ["Il pilota di mongolfiere lascia il volante aspettando che l'auto salga: va nel prato e {A} si ritira."]
      } },
    "Autista del Camion della Nettezza": { tag: "",
      partenza: {
        ok: ["L'autista parte alle cinque di ogni mattina: sveglio più di tutti, scatta e nessuno riprende più {A}.",
          "Alla prima curva tutto si ingorga: lui passa come tra i cassonetti in doppia fila e {A} comincia in testa."],
        perde: ["L'autista vede i cestini traboccare in tribuna, non resiste, scende a svuotarli e {A} cerca un altro pilota."],
        ferito: ["L'autista fa la retromarcia per abitudine, col bip, e il paraurti posteriore di {A} si ammacca."]
      },
      sorpasso: {
        ok: ["Il rivale lascia un buco piccolissimo, ma lui ci passa come nei vicoli del centro e {A} sale in classifica.",
          "L'autista suona come al ritiro dei sacchi: il rivale si fa da parte e {A} gli passa davanti."],
        perde: ["Scatta l'ora del turno: l'autista timbra, scende e va dal suo camion. Il volante di {A} è libero."],
        ferito: ["L'autista si accosta al muretto come a un cassonetto e lo specchietto di {A} si stacca di netto."],
        male: ["L'autista si ferma in pista a raccogliere una lattina, l'auto si spegne e {A} chiama il carro attrezzi."]
      } },
    "Lattaia all'Alba": { tag: "",
      partenza: {
        ok: ["La lattaia guida al buio tra le curve da una vita, senza rompere una bottiglia: {A} parte in testa.",
          "La lattaia parte liscia come il suo furgone pieno di latte, senza uno scossone, e l'auto di {A} è prima."],
        perde: ["La lattaia si ricorda del latte lasciato al sole: scende di corsa e {A} non ha più chi guida."],
        ferito: ["La lattaia frena piano per non rovesciare niente, la tamponano e il baule di {A} si ammacca."]
      },
      sorpasso: {
        ok: ["La lattaia conosce tutte le scorciatoie di paese: taglia la curva al punto giusto e {A} guadagna un posto.",
          "Lei sorride al rivale e gli allunga il saluto del mattino, poi accelera e la macchina di {A} è avanti."],
        perde: ["È l'ora del giro di consegne: la lattaia accosta, scende con la cassetta e lascia {A} a piedi."],
        ferito: ["La lattaia mette fuori il braccio per lasciare una bottiglia, e lo specchietto di {A} prende un colpo."],
        male: ["La lattaia vede una porta, si ferma a lasciare il latte e spegne il motore: non riparte, e {A} si ritira."]
      } },
    "Surfista": { tag: "",
      partenza: {
        ok: ["Il surfista aspetta l'onda giusta: il gruppo si apre, lui ci si infila e porta {A} in testa.",
          "Alla prima curva tutti slittano: il surfista resta in equilibrio, li evita e mette {A} davanti."],
        perde: ["Il surfista sente che in spiaggia c'è l'onda dell'anno, scende con la tavola e non torna più da {A}."],
        ferito: ["Il surfista si alza sul sedile come sulla tavola, perde l'equilibrio e la portiera di {A} ci rimette."]
      },
      sorpasso: {
        ok: ["Il surfista legge la curva come un'onda, ci scivola dentro morbido e la macchina di {A} passa.",
          "«Tranquillo, fratello», dice al rivale, lo affianca senza fatica e l'auto di {A} va in testa."],
        perde: ["Il surfista guarda la pista: nemmeno un'onda. Scende con la tavola e lascia {A} senza pilota."],
        ferito: ["Il surfista sbuca largo sul cordolo come su un frangente e il fondo della macchina di {A} gratta."],
        male: ["Il surfista insegue l'aria che trema sull'asfalto caldo, esce di pista e per {A} la gara è finita."]
      } },
    "Cowgirl": { tag: "",
      partenza: {
        ok: ["La cowgirl grida «yee-haa», scatta come un cavallo alla porta del rodeo e l'auto di {A} guida il gruppo.",
          "La macchina scalpita, lei la tiene a freno come un puledro e la lascia andare: {A} è in testa."],
        perde: ["La cowgirl vede un cavallo dietro le tribune, scende, ci salta sopra e il box di {A} perde il pilota."],
        ferito: ["La cowgirl parte come al rodeo: la macchina fa un salto e il cofano di {A} si apre a metà."]
      },
      sorpasso: {
        ok: ["La cowgirl fa roteare il braccio come col lazo, il rivale si sposta incuriosito e l'auto di {A} se ne va.",
          "In curva lei resta in sella anche col sedile che salta, tiene la linea e l'auto di {A} supera."],
        perde: ["Sente in radio che c'è un rodeo in paese: la cowgirl accosta, scende e saluta col cappello {A}."],
        ferito: ["La cowgirl sporge il cappello dal finestrino per festeggiare, sbanda e la fiancata di {A} si riga."],
        male: ["La cowgirl tira le redini per fermare la macchina, cioè il freno a mano, e la gara di {A} finisce."]
      } },
    "Direttore d'Orchestra": { tag: "",
      partenza: {
        ok: ["Il direttore batte il tempo col dito: al verde parte esatto, sulla nota giusta, e la macchina di {A} vola via.",
          "Il verde è come l'inizio di un concerto: il direttore fa un gesto secco, dà gas e {A} lascia tutti dietro."],
        perde: ["Il direttore sente la banda stonare in tribuna, scende a dirigerla e il posto guida di {A} resta vuoto."],
        ferito: ["Il direttore dirige con tutte e due le mani, il volante gira da solo e il paraurti di {A} prende una botta."]
      },
      sorpasso: {
        ok: ["Il direttore ascolta il motore del rivale, sente la nota stonata, lo supera e {A} guadagna un posto.",
          "Curva lenta, curva veloce: guida come un valzer, senza uno strappo, e l'auto di {A} passa."],
        perde: ["Un'orchestra famosa cerca un direttore in mattinata: lui scende in frac e l'auto di {A} resta senza pilota."],
        ferito: ["Il direttore segna il fortissimo col braccio fuori, sbanda e lo specchietto di {A} ha un bel bozzo."],
        male: ["Il direttore dirige la curva con le mani in aria, nessuno tiene il volante e {A} finisce nel prato."]
      } },
    "Ballerina di Tango": { tag: "",
      partenza: {
        ok: ["La ballerina parte con un passo secco, punta il buco tra due auto, ci entra e la squadra di {A} è al comando.",
          "Frizione, gas, freno: i piedi della ballerina ballano sui pedali e la macchina di {A} è in testa."],
        perde: ["In tribuna parte un tango: la ballerina non resiste, scende, balla e il volante di {A} resta vuoto."],
        ferito: ["La ballerina pesta sul pedale coi tacchi, ci si impiglia e il muso di {A} tocca le gomme."]
      },
      sorpasso: {
        ok: ["La ballerina gira l'auto in curva come un partner, stretta e decisa, e {A} passa il rivale.",
          "La ballerina fa una giravolta stretta attorno al rivale e, finita la curva, la macchina di {A} è davanti."],
        perde: ["Il suo cavaliere la aspetta ai box con la rosa: la ballerina scende, va a ballare e non torna più da {A}."],
        ferito: ["La ballerina fa la sua giravolta preferita, l'auto la segue e il paraurti di {A} si stacca."],
        male: ["La ballerina fa un passo indietro con troppa passione: infila la retromarcia, rompe il cambio e {A} si ritira."]
      } },
    "Guardia Forestale": { tag: "",
      partenza: {
        ok: ["La guardia forestale sente il verde come un ramo che si spezza: scatta per prima e {A} è in testa.",
          "Alla prima curva c'è un polverone: la guardia, abituata alla nebbia dei boschi, passa e {A} parte benissimo."],
        perde: ["La guardia vede un alberello piantato storto a bordo pista, scende a raddrizzarlo e pianta in asso {A}."],
        ferito: ["La guardia sterza per non calpestare una lumaca e il paraurti di {A} si ammacca contro le gomme."]
      },
      sorpasso: {
        ok: ["La guardia segue le tracce delle gomme del rivale, capisce dove sbaglia, lo infila e {A} sale di un posto.",
          "Il rivale taglia sull'erba, lei fischia, lui torna indietro per scusarsi e l'auto di {A} passa."],
        perde: ["La guardia sente odore di grigliata nel bosco vicino, scende a controllare il fuoco e pianta in asso {A}."],
        ferito: ["La guardia si sporge a controllare un nido, tocca un cartello e lo specchietto di {A} penzola."],
        male: ["La guardia multa il rivale finito sull'erba: si ferma a scrivere dieci pagine di verbale e {A} perde la gara."]
      } },
    "Scacchista": { tag: "s",
      partenza: {
        ok: ["Lo scacchista ha studiato la prima curva come un'apertura: fa la sua mossa e nessuno riprende più {A}.",
          "Gli altri si buttano, lui aspetta mezzo secondo, sfila nel varco lasciato e {A} dà scacco a tutti."],
        perde: ["Lo scacchista sta ancora pensando alla prima mossa, scende per riflettere meglio e {A} non ha più chi guida."],
        ferito: ["Lo scacchista muove a L come il cavallo, proprio con la macchina, e il paraurti di {A} ha un bel bozzo."]
      },
      sorpasso: {
        ok: ["Lo scacchista vede tre curve in anticipo, invita il rivale all'esterno, lo infila e {A} sale in classifica.",
          "«Scacco», sussurra, chiude la traiettoria al momento giusto e l'auto di {A} si ritrova davanti."],
        perde: ["Trova ai box un tavolo con la scacchiera e un avversario: si siede e il volante di {A} è libero."],
        ferito: ["Lo scacchista calcola la curva troppo a lungo, sterza in ritardo e la fiancata di {A} striscia."],
        male: ["Lo scacchista ferma l'auto in pista per studiare la posizione, scade il suo tempo e {A} torna a casa."]
      } },
    "Autista del Circo": { tag: "r",
      partenza: {
        ok: ["L'autista del circo parte a sorpresa, col botto di coriandoli: tutti ridono e {A} è già in testa.",
          "Ha guidato con un leone nel rimorchio: un semaforo non gli fa paura, scatta e {A} comincia in testa."],
        perde: ["Dalla strada accanto passa la carovana del circo: l'autista la segue a piedi e {A} cerca un altro pilota."],
        ferito: ["L'autista fa una curva da numero del circo, su due ruote, e il fianco di {A} si gratta."]
      },
      sorpasso: {
        ok: ["L'autista del circo passa in un buco dove entrerebbe solo un nano da giardino, e {A} sale di un posto.",
          "Il rivale lo guarda suonare la trombetta del clown, ride, gli lascia spazio e {A} passa."],
        perde: ["Lo chiamano dal circo: l'elefante vuole solo lui. Scende, corre al tendone e {A} non ha più chi guida."],
        ferito: ["L'autista mostra il numero senza mani al pubblico, urta un cono e il paraurti di {A} penzola."],
        male: ["L'autista vede un tendone colorato, lo scambia per casa, ci parcheggia dentro e la gara di {A} finisce qui."]
      } },
    "Bagnina": { tag: "",
      partenza: {
        ok: ["La bagnina fischia: tutti si fermano un attimo, come in piscina, e {A} è già in testa.",
          "Al fischio la bagnina scatta come verso il mare: al verde fa lo stesso e la macchina di {A} è prima."],
        perde: ["Uno del paddock si bagna alla fontanella: la bagnina scende a salvarlo e {A} non ha più chi guida."],
        ferito: ["La bagnina controlla col binocolo se qualcuno affoga, non guarda la curva e il muso di {A} fa crac."]
      },
      sorpasso: {
        ok: ["La bagnina fischia forte, il rivale alza il piede convinto di aver sbagliato e {A} gli passa davanti.",
          "Abituata a tenere d'occhio venti bambini, vede il varco del rivale, ci entra e l'auto di {A} se ne va."],
        perde: ["Sente che in piscina manca la sorveglianza, accosta, infila la canottiera rossa e {A} cerca un altro pilota."],
        ferito: ["La bagnina fa segno al rivale di uscire dall'acqua, lascia il volante e la fiancata di {A} tocca il muretto."],
        male: ["La bagnina butta il salvagente a un piccione, lascia il volante e la macchina di {A} finisce nel prato."]
      } },
    "Giocatore di Freccette": { tag: "",
      partenza: {
        ok: ["Il campione di freccette mira il buco fra due macchine, lo centra al primo colpo e {A} lascia tutti dietro.",
          "Ha la mano ferma da tanti bar: punta il centro della curva, parte preciso e la squadra di {A} è al comando."],
        perde: ["Vede il tabellone delle freccette al bar della tribuna, scende a fare un tiro e non torna più da {A}."],
        ferito: ["Il giocatore mira alla curva chiudendo un occhio, ci va troppo vicino e il paraurti di {A} prende un colpo."]
      },
      sorpasso: {
        ok: ["Il giocatore prende la mira sul cordolo, ci passa a filo, preciso, e {A} supera il rivale.",
          "Il rivale stringe, lui infila la macchina di {A} in un varco da centro del bersaglio. ¦ Cinquanta!"],
        perde: ["Comincia il torneo del circolo: il giocatore scende con le sue frecce e il sedile di {A} resta vuoto."],
        ferito: ["Il giocatore lancia una freccetta di stoffa al cartello, stacca le mani e {A} perde lo specchietto."],
        male: ["Il giocatore punta il centro, cioè il mucchio di gomme, lo centra in pieno e la gara di {A} finisce."]
      } },
    "Autista del Bibliobus": { tag: "s",
      partenza: {
        ok: ["L'autista del bibliobus parte zitto e pulito, come in sala lettura, e {A} è davanti senza rumore.",
          "Ha letto il manuale della partenza tre volte: frizione giusta, gas giusto, la macchina di {A} è prima."],
        perde: ["Trova un libro senza il timbro di restituzione, scende a cercare il colpevole e il volante di {A} resta vuoto."],
        ferito: ["L'autista guarda nello specchietto i libri che cadono, e il paraurti di {A} urta le gomme."]
      },
      sorpasso: {
        ok: ["L'autista conosce ogni curva come ogni scaffale: entra al punto giusto e {A} ha un rivale in meno davanti.",
          "Sussurra «shh» dal finestrino, il rivale abbassa il piede per educazione e {A} passa."],
        perde: ["Deve riportare un libro in ritardo di dodici anni: accosta, scende e lascia {A} a piedi."],
        ferito: ["L'autista sterza largo come il suo bibliobus e la fiancata di {A} sfiora il muretto."],
        male: ["L'autista si ferma a leggere l'ultima pagina del suo giallo: scopre il colpevole, ma {A} ha perso la gara."]
      } },
    "Campione di Bocce": { tag: "",
      partenza: {
        ok: ["Il campione di bocce parte al millimetro, scivola tra gli altri come al pallino e {A} è in testa.",
          "Alla prima curva due auto si toccano: lui calcola il rimbalzo, come a bocce, e {A} sbuca davanti a tutti."],
        perde: ["Il campione vede il campo di bocce dietro i box, ci va col suo sacchetto e {A} non lo rivede più."],
        ferito: ["Il campione tira il volante come una boccia, troppa spinta, e il paraurti di {A} ci rimette."]
      },
      sorpasso: {
        ok: ["Il campione sfiora il rivale senza toccarlo, come fa con il pallino, e l'auto di {A} va avanti.",
          "Guarda il rivale come una boccia troppo corta, gli passa accanto pacifico e {A} guadagna un posto."],
        perde: ["Il circolo chiama: manca il quarto per la partita a bocce. Il campione scende e pianta in asso {A}."],
        ferito: ["Il campione prende il cordolo come il bordo del campo, ci rimbalza e la ruota di {A} si storce."],
        male: ["Il campione ferma la macchina per misurare chi è più vicino al pallino: intanto {A} perde la gara."]
      } },
    "Fioraia col Furgoncino": { tag: "",
      partenza: {
        ok: ["La fioraia consegna i bouquet prima del sì degli sposi: vola via in un lampo e {A} è al comando.",
          "La fioraia parte morbida, come coi vasi pieni: le gomme non slittano e l'auto di {A} è in testa."],
        perde: ["La fioraia sente le campane: c'è un matrimonio senza fiori. Scende e il box di {A} perde il pilota."],
        ferito: ["La fioraia si gira a tenere su un vaso, l'auto sbanda e lo specchietto di {A} prende una botta."]
      },
      sorpasso: {
        ok: ["La fioraia passa al rivale una rosa dal finestrino, lui si commuove, lascia spazio e {A} sale di un posto.",
          "Ha parcheggiato davanti a cento chiese: in quel buchetto ci entra ridendo e il sorpasso di {A} è fatto."],
        perde: ["La fioraia si ricorda dei gerani da annaffiare in negozio: accosta, scende e non torna più da {A}."],
        ferito: ["La fioraia ha un annaffiatoio tra i piedi: frena in ritardo e il muso di {A} prende un colpo."],
        male: ["La fioraia vede un'aiuola perfetta, si ferma a piantarci i bulbi e la gara di {A} finisce nel terriccio."]
      } },
    "Paracadutista": { tag: "",
      partenza: {
        ok: ["Il paracadutista conta «uno, due, tre» come prima di saltare, si butta e nessuno riprende più {A}.",
          "Niente gli fa più paura: si lancia nella prima curva senza esitare e {A} comincia in testa."],
        perde: ["Sente un aereo che sale: il paracadutista scende, corre a imbarcarsi e il volante di {A} è libero."],
        ferito: ["Il paracadutista apre il paracadute alla partenza: si impiglia nell'ala della macchina di {A} e la strappa."]
      },
      sorpasso: {
        ok: ["Il paracadutista tamburella sul tetto come prima del lancio, si butta nel varco e {A} supera il rivale.",
          "Frena all'ultimo metro, come chi apre il paracadute all'ultimo secondo, e l'auto di {A} è avanti."],
        perde: ["«Qui si sta troppo in basso», dice, scende e va a cercare un tetto da cui saltare: addio {A}."],
        ferito: ["Per frenare il paracadutista apre il paracadute: l'auto va di traverso e la fiancata di {A} striscia."],
        male: ["Il paracadutista tira la leva per lanciarsi, ma è quella del cofano: non vede più niente e {A} si ritira."]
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
    "Il Turista con la Guida a Sinistra": { tag: "",
      partenza: {
        ok: ["Il turista si butta a sinistra al via, come a casa sua: lì non c'è nessuno e {A} passa il mucchio.",
          "Il turista parte piano, legge la guida tenendola al contrario, e intanto davanti si urtano: {A} li sorpassa."],
        perde: ["Il turista scopre che questa non è la gita prenotata, saluta, scende e {A} resta a bocca aperta."],
        ferito: ["Il turista cerca il volante dal lato passeggero, la macchina scatta di traverso e sfregia l'auto di {A}."]
      },
      sorpasso: {
        ok: ["Il turista passa da sinistra, dove nessuno guarda, chiede scusa col cappello e {A} non sa che dire.",
          "Il turista chiede scusa in tre lingue, il rivale si fa da parte per gentilezza e {A} non ci crede."],
        perde: ["Il turista vede un bar con le cartoline, scende a scriverne una alla zia e {A} aspetta per ore."],
        ferito: ["Il turista tiene la sinistra in una curva a destra: la fiancata di {A} striscia sul muretto."],
        male: ["Il turista segue la mappa di un altro paese, imbocca la ghiaia e {A} può andare a casa."]
      } },
    "La Signora col Cagnolino in Braccio": { tag: "s",
      partenza: {
        ok: ["La signora parte piano per non svegliare il cagnolino, gli altri si urtano tra loro e {A} li scavalca.",
          "Il cagnolino abbaia al verde prima che lei lo veda: la signora scatta e {A} gli lancia un biscotto."],
        perde: ["Il cagnolino deve fare i bisogni: la signora accosta, lo porta al prato e {A} li aspetta invano."],
        ferito: ["La signora cambia marcia con la mano che tiene il cane, sbanda e spacca il fanale di {A}."]
      },
      sorpasso: {
        ok: ["Il cagnolino fa gli occhi dolci al rivale, lui si scioglie, rallenta e {A} lo supera.",
          "La signora dice «permesso» sventolando la zampa del cane, il rivale si scansa e {A} si commuove."],
        perde: ["Al cagnolino viene il mal di macchina: la signora scende offesa per lui e {A} resta col sedile vuoto."],
        ferito: ["Il cagnolino si mette sul volante in piena curva: lo specchietto di {A} resta sul cartellone."],
        male: ["Il cagnolino spegne il motore col naso, la signora applaude e la corsa di {A} è finita."]
      } },
    "Quello del Trattorino Tagliaerba": { tag: "",
      partenza: {
        ok: ["Parte regolare come sul prato di casa, davanti si scontrano in tre e {A} ci passa in mezzo.",
          "Ha rasato aiuole per anni: resta al centro della striscia, lontano dal mucchio, e {A} si salva."],
        perde: ["Vede l'erba alta vicino ai box, scende a controllarla col pollice e {A} lo richiama a vuoto."],
        ferito: ["Parte in retromarcia, convinto di finire il giro del prato: il baule di {A} sbatte sulle gomme."]
      },
      sorpasso: {
        ok: ["Il rivale scivola sull'erba, ma lui l'erba la conosce bene: gira largo e {A} passa davanti.",
          "Si affianca e chiede al rivale se ha le talpe nel prato, quello ci pensa su e {A} lo sorpassa."],
        perde: ["Telefona il vicino: il cane gli scava in giardino. Lui scende di corsa e {A} resta a bocca aperta."],
        ferito: ["Per salvare un ciuffo d'erba scarta all'ultimo: la fiancata di {A} striscia il muretto."],
        male: ["Vede un prato magnifico fuori pista, va a rifinirlo, la macchina affonda e {A} chiama il carro attrezzi."]
      } },
    "L'Autostoppista": { tag: "",
      partenza: {
        ok: ["Al via l'autostoppista si accoda al più svelto come a un passaggio gratis, e {A} sale al secondo posto.",
          "Ha visto guidare mille persone e copia la partenza migliore: {A} non sapeva di averne una così."],
        perde: ["Passa un camion diretto al mare: l'autostoppista alza il pollice, sale su e il sedile di {A} resta vuoto."],
        ferito: ["L'autostoppista chiede la strada a un commissario mentre parte, sbanda e il paraurti di {A} si sfonda."]
      },
      sorpasso: {
        ok: ["L'autostoppista chiede un passaggio davanti, il rivale lo accontenta per cortesia e {A} ringrazia.",
          "Racconta al rivale tutta la sua vita dal finestrino, quello si incanta e {A} scivola oltre."],
        perde: ["Dice che qui nessuno va dalla sua parte, scende, si mette sul ciglio e {A} lo vede salutare."],
        ferito: ["L'autostoppista guida come ha visto fare agli altri, cioè male: il fanale di {A} va in pezzi."],
        male: ["L'autostoppista accosta per dare un passaggio a un collega, si pianta in ghiaia e {A} è fuori gara."]
      } },
    "Il Papà della Fila Davanti a Scuola": { tag: "",
      partenza: {
        ok: ["Il papà ha vinto mille ingorghi davanti a scuola: si infila nel varco giusto e {A} passa avanti.",
          "Il papà dice «allacciati» al sedile vuoto, controlla lo specchietto e parte secco: {A} applaude."],
        perde: ["Squilla il telefono: merenda dimenticata. Il papà scende, corre a casa e {A} si tiene il casco in mano."],
        ferito: ["Il papà si gira per passare un succo al sedile vuoto, sbanda e il muretto lascia un segno sull'auto di {A}."]
      },
      sorpasso: {
        ok: ["Il papà fa al rivale lo sguardo di chi aspetta in doppia fila: lui cede e {A} salta sullo sgabello.",
          "Il papà mette la freccia, si sporge col busto, ringrazia e la mossa porta {A} un posto più su."],
        perde: ["Si ricorda della recita delle quattro, saluta la squadra, se ne va e {A} non lo trattiene."],
        ferito: ["Il papà cerca uno zaino caduto sotto il sedile: la portiera di {A} si graffia sul muretto."],
        male: ["Il papà accende le quattro frecce in piena curva, «solo un secondo»: la gara di {A} finisce lì."]
      } },
    "La Coppia che Litiga sulla Strada": { tag: "r",
      partenza: {
        ok: ["Litigano su chi guida, premono il gas in due e la macchina di {A} parte come un razzo.",
          "Lei grida «destra!», lui va a sinistra per dispetto, e lì non c'è mucchio: {A} è fuori dai guai."],
        perde: ["Al semaforo lui sbaglia tono: lei scende, lui la insegue e {A} non rivede nessuno dei due."],
        ferito: ["Lei indica la curva, lui guarda lei: il paraurti di {A} finisce nelle barriere."]
      },
      sorpasso: {
        ok: ["Urlano così forte che il rivale si gira a vedere chi ha ragione, va largo e {A} lo supera.",
          "Per una volta sono d'accordo: «quello lo superiamo!». Lo superano e {A} non crede alle sue orecchie."],
        perde: ["Lui dice «fai tu», lei dice «no, fai tu»: scendono in coppia e il volante di {A} non ha padroni."],
        ferito: ["Litigano sul freno e lo pestano in due: il rivale dietro li urta e ammacca il cofano di {A}."],
        male: ["Lei vuole uscire ai box, lui no: girano il volante in due, finiscono in ghiaia e {A} è fuori gara."]
      } },
    "Il Cameriere con Tre Piatti": { tag: "",
      partenza: {
        ok: ["Piatti in equilibrio e piede sul gas: il cameriere schiva tutti e {A} applaude dal muretto.",
          "Nel mucchio il cameriere passa come fra i tavoli a ferragosto, senza urtare niente, e {A} sale in classifica."],
        perde: ["Il tavolo sette chiama il conto: il cameriere scende coi piatti e {A} resta senza pilota."],
        ferito: ["Il cameriere salva il terzo piatto, non il volante: il paraurti di {A} striscia contro le gomme."]
      },
      sorpasso: {
        ok: ["Il rivale sbanda da solo, il cameriere lo schiva come una sedia tirata indietro e {A} applaude forte.",
          "Il cameriere serve al rivale un sorriso da mancia, quello si confonde e {A} si prende il posto."],
        perde: ["Si ricorda di avere il turno in sala, fa un inchino, scende e {A} resta col grembiule in mano."],
        ferito: ["Il cameriere si piega per non versare il brodo e il fianco dell'auto di {A} gratta il muretto."],
        male: ["Cade il primo piatto, poi il secondo: il cameriere frena nella ghiaia per raccoglierli e {A} è fuori."]
      } },
    "Il Golfista col Carrellino": { tag: "",
      partenza: {
        ok: ["Il golfista chiede silenzio, studia il semaforo, colpisce il gas al millimetro e {A} apre gli occhi: in testa!",
          "Il golfista grida «palla!» alla prima curva, i rivali si coprono la testa e {A} li lascia indietro."],
        perde: ["Oltre i box c'è un prato perfetto: il golfista prende la mazza, scende e {A} non lo riavrà."],
        ferito: ["Il golfista cambia marcia con lo slancio di un colpo lungo: il fanale di {A} va in pezzi."]
      },
      sorpasso: {
        ok: ["Il golfista legge il vento e la pendenza della curva, passa il rivale piano piano e {A} si leva il cappello.",
          "Il rivale accelera a caso, il golfista calcola la curva come un colpo da maestro e {A} sale di un posto."],
        perde: ["Decide che quella curva è la buca numero quattro, scende a piantare la bandierina e {A} lo perde."],
        ferito: ["Il golfista gira lento come sul green, il rivale lo urta e segna la fiancata dell'auto di {A}."],
        male: ["Il golfista finisce nella sabbia, la scambia per un bunker e ci resta a studiarla: {A} torna a casa."]
      } },
    "Il Re del Carrello della Spesa": { tag: "",
      partenza: {
        ok: ["Il re del carrello sa trovare sempre la cassa più veloce: imbocca la corsia libera e {A} va in testa.",
          "Spinge il volante con due mani come il carrello del sabato e la macchina di {A} parte davanti."],
        perde: ["Sente annunciare le offerte al microfono, scende, corre a fare la fila e {A} resta a guardare."],
        ferito: ["Il re del carrello va storto, come con la rotella rotta: il paraurti di {A} assaggia il muretto."]
      },
      sorpasso: {
        ok: ["Si incolla al rivale come in coda alla cassa e al primo spiraglio gli passa davanti: {A} esulta.",
          "Il rivale tentenna, lui sceglie la corsia veloce come alla cassa e {A} salta un posto in su."],
        perde: ["Gli manca la moneta per il carrello: va a cercarla in tasca, poi a casa, e {A} non ha più un pilota."],
        ferito: ["Calcola la larghezza di un carrello, ma la macchina è più larga: la fiancata di {A} si riga."],
        male: ["Lascia l'auto di traverso nella ghiaia, come un carrello nel parcheggio: {A} non riparte più."]
      } },
    "La Sposa in Ritardo": { tag: "r",
      partenza: {
        ok: ["La sposa ha già un'ora di ritardo: al verde schizza via e {A} ringrazia lo sposo.",
          "I rivali vedono il velo, pensano a un corteo di nozze, si fanno da parte e {A} passa in testa."],
        perde: ["Lo sposo l'aspetta in tribuna coi fiori: la sposa scende e {A} resta a fare il testimone."],
        ferito: ["Il velo si impiglia nel cambio: la macchina di {A} sbanda e striscia sul muretto."]
      },
      sorpasso: {
        ok: ["«Ho un matrimonio!» urla la sposa: il rivale si commuove, accosta e {A} ne approfitta.",
          "La sposa lancia il bouquet, il rivale lo prende d'istinto e {A} gli sfila accanto."],
        perde: ["Si accorge di avere le fedi in tasca, scende di corsa e il sedile di {A} resta pieno di riso."],
        ferito: ["La sposa si ritocca il trucco mentre supera e lo specchietto di {A} le resta in mano."],
        male: ["La sposa gira verso la chiesa, che non è in pista, finisce in ghiaia e {A} ha finito la gara."]
      } },
    "Il Cavaliere della Festa Medievale": { tag: "r",
      partenza: {
        ok: ["Il cavaliere urla «all'attacco!», i rivali si spaventano, fanno largo e {A} gli manda un applauso.",
          "Lo urtano da dietro, ma con la corazza il cavaliere non sente, tira dritto e {A} ci guadagna."],
        perde: ["Suonano le trombe del torneo: il cavaliere corre a salvare la dama delle frittelle e {A} lo vede galoppare."],
        ferito: ["La lancia di cartapesta spunta dal finestrino, si impiglia e il paraurti di {A} si stacca."]
      },
      sorpasso: {
        ok: ["Il cavaliere saluta con la spada di legno, il rivale applaude, rallenta e {A} passa davanti.",
          "Il rivale vede l'elmo col pennacchio, scoppia a ridere, sbaglia curva e {A} gli va davanti."],
        perde: ["Sotto l'armatura fa troppo caldo: scende, si leva i pezzi uno a uno e {A} li raccoglie."],
        ferito: ["Dalla fessura dell'elmo il cavaliere non vede niente: l'auto di {A} rimbalza sulle gomme."],
        male: ["Il cavaliere scende a inginocchiarsi davanti alla curva, lascia il motore spento e {A} è fuori."]
      } },
    "Quello del Risciò": { tag: "",
      partenza: {
        ok: ["Quello del risciò ha gambe d'acciaio: pesta il gas così forte che a {A} volano le cuffie.",
          "Schiva la mischia come i pedoni in centro, suonando il suo campanello, e {A} non ci crede."],
        perde: ["Un turista gli fa segno dalla tribuna: lui scende per la corsa e {A} lo aspetta ancora."],
        ferito: ["Pedala sulla frizione per abitudine, la macchina singhiozza e da dietro segnano il portellone di {A}."]
      },
      sorpasso: {
        ok: ["Dove il rivale frena in salita, lui spinge come con due clienti a bordo e {A} guadagna la posizione.",
          "Il rivale ansima in curva, lui è allenato alle salite con due passeggeri e {A} va avanti."],
        perde: ["Gli vengono i crampi a forza di spingere il pedale, va a farsi massaggiare e {A} perde l'autista."],
        ferito: ["Allarga come per far salire un passeggero: la portiera di {A} sbatte sul cartellone."],
        male: ["Si ferma in curva a contrattare il prezzo della corsa, spegne il motore e {A} ha chiuso."]
      } },
    "Il Babbo Natale del Centro Commerciale": { tag: "r",
      partenza: {
        ok: ["Babbo Natale fa «oh oh oh» al via, i rivali si voltano a salutarlo e {A} va in testa.",
          "Con la barba sugli occhi va a naso, proprio nel varco giusto: {A} pensa di aver avuto un regalo."],
        perde: ["Finisce il suo turno al centro commerciale: si toglie la barba, scende e {A} resta con la slitta vuota."],
        ferito: ["La pancia finta spinge il volante di lato: il paraurti di {A} sbatte sul muretto."]
      },
      sorpasso: {
        ok: ["Babbo Natale chiede al rivale se è stato buono, lui ci pensa su, rallenta e {A} lo supera.",
          "Babbo Natale soffia un bacio attraverso la barba, il rivale resta a bocca aperta e {A} passa."],
        perde: ["Sente le renne di plastica che lo aspettano alla vetrina, saluta e la squadra di {A} resta orfana."],
        ferito: ["La giacca rossa si impiglia nel freno a mano: l'auto di {A} fa una piroetta e piega l'alettone."],
        male: ["Cerca il camino per scendere, spegne il motore nella ghiaia e la gara di {A} finisce lì."]
      } },
    "Il Sonnambulo": { tag: "s",
      partenza: {
        ok: ["Il sonnambulo dorme, sogna di essere un campione, schiaccia il gas giusto e l'auto di {A} guida il gruppo.",
          "Al verde il sonnambulo russa forte, si sveglia di soprassalto col piede giù e {A} schizza in testa."],
        perde: ["Il sonnambulo si alza nel sonno, scende e va a letto: svegliarlo non si può e {A} cerca un altro pilota."],
        ferito: ["Il sonnambulo sogna di parcheggiare, fa una manovra e il paraurti di {A} tocca le gomme."]
      },
      sorpasso: {
        ok: ["Il rivale prova a spaventarlo col clacson: il sonnambulo dorme, tira dritto e {A} sale di un posto.",
          "Il sonnambulo sogna proprio questa curva: gira il volante al momento giusto e {A} supera il rivale."],
        perde: ["Il sonnambulo dice «è tardi», scende in pigiama, va a casa e non torna più da {A}."],
        ferito: ["Il sonnambulo abbraccia il volante come un cuscino, l'auto sbanda e la portiera di {A} fa crac."],
        male: ["Il sonnambulo si gira sul fianco per dormire meglio, gira anche il volante e {A} finisce nel prato."]
      } },
    "Quello che Frena per i Piccioni": { tag: "",
      partenza: {
        ok: ["Un piccione attraversa: lui l'aveva visto, parte dal lato libero e {A} è già in testa.",
          "Gli altri frenano per un piccione in pista, lui lo saluta per nome e passa: {A} è al comando."],
        perde: ["Vede un piccione con l'aria smarrita, scende per accompagnarlo al parco e {A} non ha più chi guida."],
        ferito: ["Frena di colpo per un piccione, chi sta dietro non se l'aspetta e il baule di {A} ha un bel bozzo."]
      },
      sorpasso: {
        ok: ["Il rivale frena per uno stormo in pista: lui sa che i piccioni volano via, tira dritto e {A} lo supera.",
          "Lancia una briciola dal finestrino, i piccioni si spostano in fila e la macchina di {A} passa davanti."],
        perde: ["Un piccione si posa sul volante: lui dice che non può disturbarlo, scende e lascia {A} lì."],
        ferito: ["Sterza per salutare un piccione sul cordolo, e lo specchietto di {A} sbatte contro un cartello."],
        male: ["Si ferma a far attraversare una famiglia di piccioni: sono ottanta, uno alla volta, e {A} perde la gara."]
      } },
    "Il Mago Distratto": { tag: "",
      partenza: {
        ok: ["Il mago agita la bacchetta, sbaglia formula, ma la frizione prende benissimo e la macchina di {A} vola via.",
          "Il mago cerca la bacchetta, trova il pedale del gas: magia riuscita, e l'auto di {A} è in testa."],
        perde: ["Il mago fa il numero del «puf, non ci sono più»: gli riesce così bene che {A} non trova più il pilota."],
        ferito: ["Il mago tira fuori un coniglio per sbaglio, il coniglio tocca il volante e il muso di {A} fa crac."]
      },
      sorpasso: {
        ok: ["Il mago mostra una carta al rivale, lui la guarda, perde tempo e {A} lo supera.",
          "«Guarda qui», dice il mago mostrando il cilindro vuoto: il rivale guarda, e {A} gli è già davanti."],
        perde: ["Il mago si ricorda di aver chiuso il coniglio in ascensore: scende di corsa e non torna più da {A}."],
        ferito: ["Il mago cerca la bacchetta sotto il sedile, guida col ginocchio e la fiancata di {A} striscia."],
        male: ["Il mago trasforma la chiave dell'auto in un mazzo di fiori: il motore si spegne e {A} si ritira."]
      } },
    "La Signora che si Trucca al Semaforo": { tag: "",
      partenza: {
        ok: ["La signora finisce il rossetto proprio sul verde, butta giù il piede felice e {A} lascia tutti dietro.",
          "Per lei il semaforo è la sua specialità: chiude il mascara, parte al secondo giusto e {A} è in testa."],
        perde: ["La signora si guarda nello specchietto, scopre una sbavatura, scende a cercare un bagno e pianta in asso {A}."],
        ferito: ["La signora si mette l'ombretto al verde, sterza con il gomito e il paraurti di {A} prende un colpo."]
      },
      sorpasso: {
        ok: ["Il rivale accelera, lei si ripassa il rossetto in rettilineo, poi lo supera con {A} in testa.",
          "Il rivale le fa i complimenti per il trucco, lei ringrazia, passa e la macchina di {A} è avanti."],
        perde: ["Ha finito la cipria: la signora accosta, scende per andare in profumeria e il volante di {A} resta vuoto."],
        ferito: ["La signora usa lo specchietto di {A} per il trucco, lo gira troppo e lo stacca."],
        male: ["La signora si mette le ciglia finte in piena curva, non vede più nulla e la gara di {A} finisce."]
      } },
    "Il Collezionista di Multe": { tag: "r",
      partenza: {
        ok: ["Il collezionista parte fortissimo sperando in una multa: non arriva, ma {A} si consola col primo posto.",
          "Sa dove sono tutti gli autovelox: qui non ce n'è nemmeno uno, affonda il gas e nessuno riprende più {A}."],
        perde: ["Vede un vigile fuori dal circuito, scende a chiedergli una multa per la collezione e {A} non ha più chi guida."],
        ferito: ["Parcheggia in doppia fila anche al via, per abitudine, e qualcuno tampona il baule di {A}."]
      },
      sorpasso: {
        ok: ["Il collezionista passa dove gli altri non osano: di guai con le strisce se ne intende, e {A} sale di un posto.",
          "Sventola il suo blocco di multe, il rivale si spaventa, frena per prudenza e {A} passa."],
        perde: ["Gli arriva il messaggio di un'asta di multe rare: scende, corre all'asta e {A} non lo rivede più."],
        ferito: ["Si mette una multa vecchia davanti agli occhi per leggerla e la portiera di {A} urta un cono."],
        male: ["Cerca il posto in divieto più bello del circuito, ci parcheggia felice e la gara di {A} finisce lì."]
      } },
    "Il Fanatico dei Limiti di Velocità": { tag: "s",
      partenza: {
        ok: ["Il limite in pista non c'è: il fanatico lo scopre adesso, urla di gioia, schiaccia e {A} comincia in testa.",
          "Parte a cinquanta esatti mentre gli altri si intrecciano: passa in mezzo al caos e {A} lascia tutti dietro."],
        perde: ["Vede tutti correre troppo, scende a denunciarli ai commissari e il volante di {A} resta vuoto."],
        ferito: ["Frena di colpo davanti a un cartello del trenta, e il baule di {A} prende una bella botta."]
      },
      sorpasso: {
        ok: ["Il rivale corre troppo e sbaglia curva: lui va preciso al suo passo, passa dentro e {A} sale in classifica.",
          "Calcola la velocità al chilometro, entra in curva perfetto, senza sbavature, e {A} supera il rivale."],
        perde: ["Un rivale lo supera a tutta velocità: lui si indigna, accosta e se ne va in autobus. {A} non ha più chi guida."],
        ferito: ["Rallenta per leggere un cartello che non c'è, lo tamponano e il paraurti di {A} prende un colpo."],
        male: ["Il fanatico mette la freccia, accosta per rispetto del limite e non riparte più: {A} è fuori."]
      } },
    "Il Fantasma della Galleria": { tag: "r",
      partenza: {
        ok: ["Il fantasma ulula al verde, gli altri sobbalzano e restano un attimo fermi: {A} è già in testa.",
          "Il fantasma parte leggero, pesa zero, e la macchina di {A} schizza davanti a tutti. ¦ Buuu!"],
        perde: ["Il sole batte sulla griglia, il fantasma si scolorisce e torna nella sua galleria: {A} resta senza pilota."],
        ferito: ["Il fantasma prende il volante, ma le mani ci passano attraverso: il muso di {A} ci rimette."]
      },
      sorpasso: {
        ok: ["Nel tunnel il fantasma è a casa sua: vede benissimo al buio, passa il rivale e l'auto di {A} se ne va.",
          "Il fantasma saluta il rivale dal finestrino: quello sbianca, si fa da parte e {A} guadagna un posto."],
        perde: ["Il fantasma trova una galleria più buia, lascia il lenzuolo sul sedile e {A} cerca un altro pilota."],
        ferito: ["Il fantasma guida col lenzuolo sugli occhi, prende il cordolo e il fondo di {A} ci rimette."],
        male: ["Il fantasma vuole stare al buio: chiude l'auto in un magazzino, perde la chiave e {A} si ritira."]
      } },
    "Quello che Cerca Parcheggio": { tag: "",
      partenza: {
        ok: ["Vede un posto libero laggiù in fondo, scatta come un fulmine per prenderlo e la squadra di {A} è al comando.",
          "Ha girato vent'anni per un posto: conosce ogni buco, ci si infila al via e {A} parte benissimo."],
        perde: ["Trova un parcheggio libero ai box: non gli capita da anni. Spegne, scende e {A} cerca un altro pilota."],
        ferito: ["Fa manovra per un posto appena visto, inserisce la retro e il paraurti di {A} prende una botta."]
      },
      sorpasso: {
        ok: ["Il rivale occupa la traiettoria, lui ci passa come tra due auto parcheggiate strette e {A} sale di un posto.",
          "Il rivale rallenta: lui crede che stia liberando un posto, gli sfreccia accanto e il sorpasso di {A} è fatto."],
        perde: ["Sente che in centro si è liberato un posto, scende e corre a piedi a occuparlo: addio {A}."],
        ferito: ["Si accosta al muretto per misurare se ci sta, ci sta a malapena e la fiancata di {A} si riga."],
        male: ["Trova il posto perfetto fra due pile di gomme, parcheggia e si addormenta: per {A} la gara è finita."]
      } },
    "Il Poeta Romantico": { tag: "",
      partenza: {
        ok: ["Il poeta dedica il semaforo verde alla luna, parte col cuore in gola e {A} è in testa.",
          "Sull'onda di una rima il poeta affonda il piede, e la macchina di {A} vola in testa. ¦ Che verso!"],
        perde: ["Il poeta vede una nuvola a forma di cuore, scende per scriverle una poesia e l'auto di {A} resta senza pilota."],
        ferito: ["Il poeta scrive una rima sul volante, gira con la penna in mano e il muso di {A} ha un bel bozzo."]
      },
      sorpasso: {
        ok: ["Il poeta recita dal finestrino, il rivale si commuove, si asciuga gli occhi e {A} guadagna un posto.",
          "In curva il poeta cerca la rima con «destra», la trova, sterza a destra e l'auto di {A} è avanti."],
        perde: ["Gli torna in mente un amore del liceo: il poeta scende, va a cercare un francobollo e addio {A}."],
        ferito: ["Il poeta guarda il tramonto invece della curva, e lo specchietto di {A} urta un cartello."],
        male: ["Il poeta si ferma ad ammirare un papavero tra le gomme, l'auto resta lì e la gara di {A} appassisce."]
      } },
    "La Comitiva in Pulmino": { tag: "r",
      partenza: {
        ok: ["La comitiva conta «uno, due, tre!» tutta insieme, il guidatore parte a tempo e {A} è al comando.",
          "Dodici voci gridano «vai!», l'autista si spaventa, schiaccia il gas e {A} è davanti a tutti."],
        perde: ["La comitiva vede la sagra di paese oltre la rete, scende tutta a mangiare e non torna più da {A}."],
        ferito: ["Tutta la comitiva si affaccia da un lato per la foto, l'auto si inclina e la portiera di {A} gratta."]
      },
      sorpasso: {
        ok: ["La comitiva canta in coro, il rivale si mette a cantare anche lui, sbaglia la frenata e {A} lo supera.",
          "La comitiva indica tutta insieme il varco giusto, l'autista ci entra e la macchina di {A} è avanti."],
        perde: ["Qualcuno deve andare in bagno: scendono tutti, anche l'autista, e il box di {A} resta senza guida."],
        ferito: ["La comitiva tira fuori le valigie in curva per cercare i panini, e {A} perde il paraurti."],
        male: ["La comitiva vota per fare una sosta panoramica, l'autista obbedisce e la gara di {A} finisce là."]
      } },
    "Il Signore col Triciclo": { tag: "",
      partenza: {
        ok: ["Il signore del triciclo ha le gambe allenate: al verde pesta il gas come un pedale e {A} comincia in testa.",
          "Al verde suona il campanello, gli altri si voltano a cercare la bici e {A} è già davanti."],
        perde: ["Il signore vede una bella discesa per il suo triciclo: scende, va a pedalare e pianta in asso {A}."],
        ferito: ["Cerca i pedali che non ci sono, scivola col piede e il muso della macchina di {A} fa crac."]
      },
      sorpasso: {
        ok: ["Il signore suona il campanello, il rivale si scansa per non investire un ciclista e {A} sale in classifica.",
          "Abituato a curve strettissime con tre ruote, prende la corda che nessuno osa e l'auto di {A} se ne va."],
        perde: ["Il signore si accorge di aver lasciato il triciclo senza lucchetto: corre via e {A} non ha più chi guida."],
        ferito: ["Il signore sporge la mano per segnalare la svolta, l'auto sbanda e lo specchietto di {A} prende una botta."],
        male: ["Il signore si ferma a controllare la catena: la cerca per mezz'ora, ma l'auto non ce l'ha. {A} perde la gara."]
      } },
    "Il Vampiro della Festa in Maschera": { tag: "",
      partenza: {
        ok: ["Il vampiro della festa parte come se dovesse scappare dall'alba, sfreccia e l'auto di {A} guida il gruppo.",
          "Il vampiro spalanca il mantello, gli altri rallentano per guardarlo e {A} si ritrova al comando."],
        perde: ["Spunta il sole sulla griglia, il vampiro si copre col mantello, scappa in cantina e {A} non lo rivede più."],
        ferito: ["Il mantello del vampiro finisce nel volante, l'auto sbanda e il paraurti di {A} prende un colpo."]
      },
      sorpasso: {
        ok: ["Il vampiro sorride al rivale coi canini di plastica, lui si scosta, ride e {A} ha un rivale in meno davanti.",
          "Nel tunnel il vampiro è a suo agio, ci vede al buio e l'auto di {A} sfreccia davanti."],
        perde: ["Al veglione premiano la maschera più bella: il vampiro scende, corre là e pianta in asso {A}."],
        ferito: ["Il vampiro si copre gli occhi per il sole, prende il cordolo e il fondo di {A} ha un bel bozzo."],
        male: ["Il vampiro scambia un furgone frigo per la sua bara, ci parcheggia dentro e per {A} la gara è finita."]
      } },
    "Quello con le Dita Unte di Patatine": { tag: "",
      partenza: {
        ok: ["Il volante gli scivola tra le dita unte e gira proprio verso il varco libero: {A} è davanti per caso.",
          "Finisce l'ultima patatina proprio al verde, si scatena dalla gioia, schiaccia e la macchina di {A} vola via."],
        perde: ["Finite le patatine, scende a prenderne altre: c'è coda al chiosco e {A} non ha più chi guida."],
        ferito: ["Si lecca le dita proprio al via, il volante scappa e la portiera di {A} ci rimette."]
      },
      sorpasso: {
        ok: ["Il volante scivola in curva come sul burro, lui asseconda, passa dentro e {A} guadagna un posto.",
          "Offre il sacchetto dal finestrino, il rivale allunga la mano, rallenta un attimo e {A} sale di un posto."],
        perde: ["La macchina non ha il portabibite: lui si offende, scende, va al cinema e {A} non ha più chi guida."],
        ferito: ["Si pulisce la mano sullo specchietto, lo spinge troppo e lo specchietto di {A} penzola."],
        male: ["Prende la curva a mani unte, il volante gli scivola e la macchina di {A} finisce nella ghiaia."]
      } },
    "Il Supereroe di Carnevale": { tag: "r",
      partenza: {
        ok: ["Il supereroe grida «all'attacco!», gli altri si voltano a guardare il mantello e {A} lascia tutti dietro.",
          "Per lui è la sua missione: stringe la cintura di gommapiuma, schiaccia e la squadra di {A} è al comando."],
        perde: ["Sente un bambino piangere in tribuna, scende a salvarlo col mantello e {A} non ha più chi guida."],
        ferito: ["I muscoli di gommapiuma si incastrano nel volante, l'auto va dritta e il muso di {A} tocca le gomme."]
      },
      sorpasso: {
        ok: ["Il mantello sventola fuori, il rivale si sposta per non pestare un eroe e la macchina di {A} lo supera.",
          "Il supereroe indica il cielo urlando «è un uccello?», il rivale guarda in su e il sorpasso di {A} è fatto."],
        perde: ["Si accorge che è ora della sfilata di Carnevale, scende col mantello e il box di {A} lo saluta."],
        ferito: ["La maschera gli gira sugli occhi in curva, e la fiancata di {A} striscia sul muretto."],
        male: ["Il supereroe apre lo sportello per volare via: si impiglia col mantello, l'auto si spegne e {A} si ritira."]
      } },
    "Lo Sciatore Fuori Stagione": { tag: "",
      partenza: {
        ok: ["Lo sciatore crede di stare al cancelletto, scatta al bip con tutta la forza e {A} parte benissimo.",
          "Con gli scarponi da sci pesta il pedale fino in fondo: nessuno parte più forte e {A} è in testa."],
        perde: ["Lo sciatore sente che in montagna nevica, carica gli sci in spalla e {A} cerca un altro pilota."],
        ferito: ["Gli sci legati sul tetto si girano, l'auto si sbilancia e il paraurti di {A} prende una botta."]
      },
      sorpasso: {
        ok: ["Lo sciatore fa lo slalom tra il rivale e il cordolo, come tra i paletti, e {A} è avanti.",
          "Si piega sulle ginocchia in posizione a uovo, l'auto guadagna velocità e {A} supera il rivale."],
        perde: ["Lo sciatore suda nella tuta invernale, scende, va a cercare un freezer e {A} non ha più chi guida."],
        ferito: ["Gli occhiali da neve si appannano, non vede il cono e lo specchietto di {A} fa crac."],
        male: ["Lo sciatore frena a spazzaneve: schiaccia tutti i pedali insieme, il motore si rompe e {A} si ritira."]
      } },
    "Il Pirata del Ristorante a Tema": { tag: "r",
      partenza: {
        ok: ["Il pirata urla «all'arrembaggio!» al verde, gli altri sobbalzano e {A} comincia in testa.",
          "Il pirata sventola il menù come una bandiera, parte come una nave col vento e l'auto di {A} guida il gruppo."],
        perde: ["Il ristorante ha una tavolata di trenta: il pirata scende, corre a servire e l'auto di {A} resta senza pilota."],
        ferito: ["La benda sull'occhio gli copre proprio la curva, e il paraurti di {A} urta le gomme."]
      },
      sorpasso: {
        ok: ["Il pirata agita l'uncino di plastica, il rivale si scosta ridendo e {A} sale in classifica.",
          "Offre al rivale uno sconto sul fritto misto, lui ci pensa, rallenta e l'auto di {A} è avanti."],
        perde: ["Il pappagallo di pezza cade dal finestrino: il pirata scende a cercarlo e {A} cerca un altro pilota."],
        ferito: ["La gamba di legno finta si incastra sul freno, l'auto sbanda e il fianco di {A} striscia."],
        male: ["Il pirata segue la mappa del tesoro disegnata sul menù, esce di pista e {A} è fuori gara."]
      } },
    "La Zia con la Cartina al Contrario": { tag: "",
      partenza: {
        ok: ["La zia legge la cartina al contrario, va dove non va nessuno, trova la pista libera e {A} lascia tutti dietro.",
          "Per una volta la zia chiude la cartina, guarda la strada, parte dritta e la macchina di {A} è davanti."],
        perde: ["La zia scopre dalla cartina che sua sorella abita lì vicino: scende per un caffè e addio {A}."],
        ferito: ["La zia gira la cartina davanti al vetro, non vede niente e il muso di {A} ha un bel bozzo."]
      },
      sorpasso: {
        ok: ["La zia sbaglia direzione, prende una scorciatoia che nessuno conosce, sbuca avanti con {A} in testa.",
          "La zia apre la cartina enorme, il rivale si scosta per la sorpresa e {A} supera."],
        perde: ["La zia chiede indicazioni a un passante, si mettono a chiacchierare e il box di {A} non la rivede."],
        ferito: ["La zia gira dove la cartina dice «parco», che è il muretto, e la fiancata di {A} si riga."],
        male: ["La zia segue la cartina al contrario, fa il giro al rovescio e i commissari mandano a casa {A}."]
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
    "Cinture a Sei Punti": { tag: "s",
      acquazzone: {
        ok: ["La pioggia fa girare la macchina come una trottola, ma il pilota di {A} resta incollato al sedile e riparte.",
          "Sul bagnato il sedile diventa una saponetta, ma il pilota di {A} legato stretto non si sposta di un dito."],
        ferito: ["Il pilota stringe tanto le cinture che non arriva alla leva: l'auto di {A} si riga contro un cartello."],
        perde: ["Una fibbia bagnata scatta e si spacca in due: al box di {A} restano le cinture normali."],
        male: ["La fibbia si inceppa: il pilota resta un salame nel sedile e la gara di {A} finisce lì."]
      },
      rettilineo: {
        ok: ["La macchina sobbalza come un toro da rodeo, il pilota di {A} resta in sella col gas a tavoletta.",
          "Con sei cinghie addosso il pilota non rimbalza più: il volante di {A} resta saldo sulle buche."],
        ferito: ["Un laccio libero esce dal finestrino e frusta la carrozzeria: la macchina di {A} porta un bel graffio."],
        perde: ["Per respirare, il pilota allenta le cinture e una fibbia parte come un tappo. {A} le saluta."],
        male: ["Il pilota allaccia la sesta cinghia in corsa, la cerca tra le gambe e la macchina di {A} resta in ghiaia."]
      } },
    "Assetto Ribassato": { tag: "p",
      acquazzone: {
        ok: ["Bassa come un gatto in agguato, la macchina di {A} non si fa sollevare dal vento e tiene la curva allagata.",
          "La pozza si apre davanti al muso piatto, che la taglia come il pane: {A} passa senza uno spruzzo sul vetro."],
        ferito: ["La pozza è più alta del fondo: la macchina di {A} ci pattina sopra e si ammacca il paraurti su un cordolo."],
        perde: ["L'acqua entra nelle molle accorciate e le spezza: il box di {A} rimonta l'assetto di serie."],
        male: ["Così bassa che la pozza arriva al motore: la macchina di {A} si spegne a mollo e non riparte. ¦ Coi pesci."]
      },
      rettilineo: {
        ok: ["Rasoterra, il vento non trova dove infilarsi sotto: la macchina di {A} fila come un ferro da stiro.",
          "Rasoterra com'è, sul dritto la macchina di {A} prende meno vento del rivale e lo supera."],
        ferito: ["Il fondo trova un sassolino e fa una scia di scintille: la macchina di {A} ha la pancia graffiata."],
        perde: ["Il vento del dritto strappa le molle ribassate, una per una. {A} torna all'assetto alto."],
        male: ["Un dosso alto come un biscotto e la macchina di {A} resta in bilico sulla pancia, con le ruote in aria."]
      } },
    "Turbina Supplementare": { tag: "r",
      acquazzone: {
        ok: ["La turbina dà una spinta dolce in uscita di curva e la macchina di {A} lascia la pozza dietro di sé.",
          "Il motore tossisce per l'umido, la turbina lo aiuta a respirare: la macchina di {A} non perde un colpo."],
        ferito: ["La spinta arriva tutta insieme sul bagnato: la macchina di {A} fa mezzo giro e si ammacca la coda."],
        perde: ["La turbina beve un secchio di pioggia, gorgoglia come un lavandino e si spegne. {A} va senza."],
        male: ["Tutta la spinta arriva sopra una pozza: la macchina di {A} gira come una giostra e resta nella ghiaia."]
      },
      rettilineo: {
        ok: ["La turbina ruggisce come un leone affamato e la macchina di {A} divora il rettilineo.",
          "Con un fischio da teiera la turbina si sveglia: la macchina di {A} si mangia il rettilineo."],
        ferito: ["La turbina trema tanto che stacca un pezzo di carrozzeria: la macchina di {A} ha un buco sul fianco."],
        perde: ["La turbina si stacca dal cofano e vola nel prato a pascolare. La macchina di {A} va col motore normale."],
        male: ["La turbina aspira un sacchetto di patatine, tossisce, sputa fumo blu e {A} torna a casa col carro attrezzi."]
      } },
    "Visiera Idrorepellente": { tag: "s",
      acquazzone: {
        ok: ["Le gocce rimbalzano via dalla visiera: il pilota di {A} vede la curva mentre gli altri vedono una lavatrice.",
          "Arriva una secchiata d'acqua in pieno casco e scivola via: chi guida per {A} non batte ciglio."],
        ferito: ["La visiera è così liscia che gli occhiali scivolano giù sul naso: la macchina di {A} ammacca il muso."],
        perde: ["Il pilota pulisce la visiera col guanto pieno di sabbia e la riga tutta: al muretto di {A} la buttano."],
        male: ["La visiera si stacca in curva, il pilota accosta a cercarla nel diluvio e la gara di {A} è finita."]
      },
      rettilineo: {
        ok: ["Un moscerino enorme si spalma sulla visiera e scivola via: chi corre per {A} non perde la curva.",
          "Visiera lucida anche controsole: il pilota di {A} vede la frenata un attimo prima."],
        ferito: ["Il sole rimbalza sulla visiera e acceca un attimo: la macchina di {A} si graffia sul guardrail."],
        perde: ["La visiera si sgancia e fa il frisbee fino in tribuna. Al muretto di {A} contano i danni."],
        male: ["La visiera si scurisce da sola: il pilota crede sia notte, parcheggia e la gara di {A} finisce lì."]
      } },
    "Sterzo di Precisione": { tag: "s",
      acquazzone: {
        ok: ["Il pilota passa tra due pozze per un dito, correggendo di un capello: la macchina di {A} non si bagna.",
          "Arriva una lumaca in traiettoria sotto il diluvio: chi guida per {A} la sfiora senza toccarle il guscio."],
        ferito: ["Un tuono, un sobbalzo del polso: con uno sterzo così pronto la macchina di {A} si ammacca sul muretto."],
        perde: ["L'acqua entra nello sterzo di lusso, che diventa duro come una pentola vecchia. {A} lo cambia."],
        male: ["Il pilota starnutisce e il volante obbedisce al millimetro: la macchina di {A} entra in ghiaia precisissima."]
      },
      rettilineo: {
        ok: ["C'è un guanto perso in mezzo al dritto: un colpetto di sterzo e la macchina di {A} lo schiva.",
          "Un'ape attraversa la pista: lo sterzo si scosta di un soffio, il pilota di {A} non perde un metro."],
        ferito: ["Un prurito al naso, lo sterzo obbedisce pure a quello: la macchina di {A} urta un cono e si incrina."],
        perde: ["Un bullone dello sterzo di precisione si sfila e balla: al box di {A} si rimette quello grezzo."],
        male: ["Il volante si sfila in mano al pilota, che lo guarda con affetto: la corsa di {A} finisce nelle gomme."]
      } },
    "Termocoperte per le Gomme": { tag: "",
      acquazzone: {
        ok: ["Gomme calde di forno, e l'acqua fuma via al primo giro: la macchina di {A} frena dove le altre pattinano.",
          "Con le gomme tiepide la macchina di {A} morde la curva allagata come se piovesse da un'altra parte."],
        ferito: ["Troppo caldo e troppa acqua: una gomma fa la bolla e la macchina di {A} sbatte e perde lo specchietto."],
        perde: ["Le coperte zuppe diventano due quintali: il box di {A} le lascia in un angolo e se ne dimentica."],
        male: ["Una coperta resta attaccata alla ruota e si avvolge tutta: la macchina di {A} si impacchetta e si spegne."]
      },
      rettilineo: {
        ok: ["Niente zigzag per scaldare le gomme: partono già tiepide e la macchina di {A} va subito.",
          "Le gomme di {A} partono calde come un toast: sul dritto spingono subito e il rivale resta indietro."],
        ferito: ["La coperta strappata si impiglia e frusta il parafango: la macchina di {A} ha un nuovo segno."],
        perde: ["Una coperta vola in tribuna e uno spettatore se la mette sulle ginocchia: non torna più al box di {A}."],
        male: ["La spina della coperta era ancora infilata: la macchina di {A} si tira dietro mezzo box e si arrende."]
      } },
    "Carburante da Gara": { tag: "",
      acquazzone: {
        ok: ["La benzina speciale profuma di fragola e brucia anche sotto il diluvio: il motore di {A} non perde un colpo.",
          "Gli altri motori tossiscono per l'umido, quello di {A} canta come in doccia e passa. ¦ Stonato ma vivo."],
        ferito: ["Con tanta spinta le ruote pattinano sul bagnato: la macchina di {A} si sbuccia il paraurti."],
        perde: ["Il tappo resta aperto e la pioggia annacqua il carburante speciale: al box di {A} si travasa quello normale."],
        male: ["Il motore si ubriaca di benzina speciale, va fuori giri e si spegne: {A} resta a piedi."]
      },
      rettilineo: {
        ok: ["Il motore fa un verso da drago, il pilota ride e la macchina di {A} brucia l'asfalto.",
          "Dal tubo esce una fiammella azzurra e la macchina di {A} allunga come se avesse fretta."],
        ferito: ["La marmitta si scalda troppo e scotta la carrozzeria: la macchina di {A} porta un baffo nero."],
        perde: ["Un sobbalzo apre il serbatoio e il carburante speciale resta in pista. {A} fa benzina normale."],
        male: ["La miscela è così forte che il motore va in ferie in un botto di fumo: {A} torna a piedi."]
      } },
    "Sistema Antislittamento": { tag: "s",
      acquazzone: {
        ok: ["Le ruote pensano di scivolare, il sistema le corregge zitto zitto e la macchina di {A} esce pulita.",
          "Sulle pozze il sistema tiene le ruote in riga: la macchina di {A} pare su un tappeto."],
        ferito: ["Il sistema si confonde tra due pozze e frena di colpo: la macchina di {A} si ammacca il baule."],
        perde: ["L'acqua entra nella scatolina dell'antislittamento, che si spegne: il box di {A} la toglie."],
        male: ["Il sistema giudica tutto troppo bagnato, spegne il motore e non lo riaccende: la gara di {A} è finita."]
      },
      rettilineo: {
        ok: ["Una macchia d'olio in mezzo al dritto: il sistema frena una ruota, la macchina di {A} non si scompone.",
          "Polvere sul dritto: il sistema corregge una ruota e la macchina di {A} tiene la riga."],
        ferito: ["Il sistema interviene al momento sbagliato e dà uno scossone: la macchina di {A} perde un fregio."],
        perde: ["La centralina dell'antislittamento si brucia con un odore di popcorn. {A} la butta via."],
        male: ["Il sistema crede di scivolare anche da fermo e blocca le ruote: la macchina di {A} diventa un soprammobile."]
      } },
    "Luce Posteriore da Pioggia": { tag: "",
      acquazzone: {
        ok: ["Nel muro d'acqua la lucina rossa si vede da lontano: nessuno tampona la macchina di {A}.",
          "La lucina lampeggia tra la nebbia e il commissario sventola la bandiera giusta: strada libera per {A}."],
        ferito: ["Qualcuno scambia la lucina per un faro e la segue troppo da vicino: il paraurti di {A} si ammacca."],
        perde: ["La lampadina si riempie d'acqua, fa da acquario e si spegne. Al box di {A} non ce n'è un'altra."],
        male: ["La lucina piena d'acqua fa corto e spegne pure il motore: la gara di {A} finisce nel buio pesto."]
      },
      rettilineo: {
        ok: ["La polvere copre tutto, la lucina la buca: il commissario vede la macchina di {A} e libera la corsia.",
          "La lucina lampeggia come un occhiolino, il rivale si distrae a ricambiare e la macchina di {A} scappa."],
        ferito: ["La lucina si stacca e penzola dal filo, sbattendo sul paraurti: la macchina di {A} ha un bozzo."],
        perde: ["La luce rossa parte come un bottone di cappotto e finisce in un cespuglio. {A} va senza."],
        male: ["Il commissario vede un lampeggio strano, teme un guasto e fa fermare la macchina di {A}: fine corsa."]
      } },
    "Raffreddamento ad Acqua": { tag: "",
      acquazzone: {
        ok: ["La pioggia sul radiatore lo rinfresca gratis: il motore di {A} è contento come una granita.",
          "Gli altri motori si ingolfano, quello di {A} beve fresco e canta. ¦ Ha sete da un mese."],
        ferito: ["Il serbatoio trabocca e lancia uno spruzzo sul parabrezza: la macchina di {A} striscia un cono."],
        perde: ["Il tubo gonfio d'acqua scoppia con un «ploc»: il box di {A} torna al vecchio radiatore."],
        male: ["Il tubo si stacca nella pozza, il motore sbuffa e si spegne: la macchina di {A} torna col carro attrezzi."]
      },
      rettilineo: {
        ok: ["I motori degli altri bollono e rallentano; al fresco del radiatore, la macchina di {A} allunga.",
          "Dal radiatore esce un filo di vapore e la lancetta scende: il motore di {A} può spingere ancora."],
        ferito: ["Una fascetta cede e l'acqua calda lava il cofano: la macchina di {A} ha il paraurti che penzola."],
        perde: ["Il radiatore a liquido si buca su un sassolino e lascia una scia. {A} rimane col ventilatore."],
        male: ["L'ultima goccia evapora: il motore diventa una teiera fischiante e la corsa di {A} finisce con il tè."]
      } },
    "Cerchi Leggeri": { tag: "s",
      acquazzone: {
        ok: ["Le ruote sono così leggere che sul bagnato rispondono al pensiero: la macchina di {A} schiva ogni pozza.",
          "Sull'asfalto allagato la macchina di {A} cambia direzione al volo e schiva la pozzanghera."],
        ferito: ["Un cerchio urta un cordolo sott'acqua e si piega: la macchina di {A} ora zoppica."],
        perde: ["Un cerchio si crepa come un biscotto nell'acqua: il box di {A} monta quelli di ferro."],
        male: ["Le ruote leggere slittano sulla pozza come saponette: la macchina di {A} finisce in un prato e ci resta."]
      },
      rettilineo: {
        ok: ["Con quattro ruote da piuma la macchina di {A} schizza avanti appena si sfiora il gas.",
          "Il pilota tocca appena il gas, i cerchi girano come piatti al circo e {A} guadagna mezzo giro."],
        ferito: ["Un bullone leggero se ne va e il cerchio balla: la macchina di {A} graffia il parafango."],
        perde: ["Un cerchio rotola via da solo, sereno, verso il parcheggio. Il box di {A} rimette quelli di ferro."],
        male: ["Un sasso piega il cerchio come una stagnola: la macchina di {A} si accascia e non riparte più."]
      } },
    "Sensori della Pressione delle Gomme": { tag: "s",
      acquazzone: {
        ok: ["Il sensore avvisa che una gomma è fredda: il pilota va piano nella curva bagnata e {A} non sbanda.",
          "Bip! Il sensore scopre un chiodo nella gomma, il box la cambia in un lampo e {A} non perde posizioni."],
        ferito: ["Il sensore urla per una goccia, il pilota frena di botto: la macchina di {A} si ammacca il baule."],
        perde: ["L'acqua entra nei sensori, che segnano 300 atmosfere. Il box di {A} li stacca per sempre."],
        male: ["I sensori giurano che le gomme sono vuote, il pilota si arrende e la macchina di {A} non riparte."]
      },
      rettilineo: {
        ok: ["Il sensore fa «pi-pi»: gomma morbida. Il box la gonfia in un lampo e la macchina di {A} resta davanti.",
          "Il sensore segna tutto a posto: il pilota smette di pensarci e la macchina di {A} spinge."],
        ferito: ["Il sensore si stacca dalla ruota e sbatte come un sonaglio: il cerchio di {A} si ammacca."],
        perde: ["Un sensore salta via da una ruota e nessuno lo cerca. La macchina di {A} va a occhio."],
        male: ["Il sensore suona così forte che il pilota va a cercare il guasto a piedi: la gara di {A} è finita."]
      } },
    "Scudo Termico sul Motore": { tag: "p",
      acquazzone: {
        ok: ["Il temporale manda grandine e lo scudo suona come una padella: il motore di {A} non sente nemmeno un chicco.",
          "Sotto il diluvio lo scudo tiene asciutto il motore: gli altri tossiscono, quello di {A} è a posto."],
        ferito: ["Lo scudo si solleva col vento bagnato e sbatte sul cofano: la macchina di {A} ha un bozzo."],
        perde: ["La pioggia scolla lo scudo, che scivola giù come una sogliola. {A} continua senza."],
        male: ["Lo scudo fa da grondaia e versa tutta l'acqua nel motore: la macchina di {A} si spegne gorgogliando."]
      },
      rettilineo: {
        ok: ["Sul dritto il motore scotta ma lo scudo fa il suo: {A} può chiedere ancora gas al pilota.",
          "Il meccanico al muretto tocca lo scudo tiepido, annuisce e la macchina di {A} spinge senza paura."],
        ferito: ["Un pezzo di lamina si piega al vento e gratta: la macchina di {A} fa un rumore da grattugia."],
        perde: ["Lo scudo si stacca e plana come un aquilone di stagnola. {A} lo saluta."],
        male: ["Lo scudo trattiene il calore come un thermos: il motore di {A} bolle, si spegne e finisce lì."]
      } },
    "Radar Anticollisione": { tag: "",
      acquazzone: {
        ok: ["Diluvio e zero visibilità: il radar fa «bip» e il pilota di {A} scansa un rivale piantato in curva.",
          "Sotto la pioggia il radar suona: è una papera in pista. La macchina di {A} rallenta, lei passa e ringrazia."],
        perde: ["L'acqua entra nel radar, che comincia a suonare per ogni goccia: il pilota di {A} lo stacca e lo butta."],
        ferito: ["Il radar vede la pioggia come un muro: frenata secca, e da dietro arriva la botta sul paraurti di {A}."],
        male: ["Piove e il radar segnala ostacoli ovunque: il pilota di {A} non osa più muoversi e la gara finisce lì."]
      },
      rettilineo: {
        ok: ["A tutta velocità il radar fa «bip bip»: un telone vola in pista e la macchina di {A} lo schiva per un soffio.",
          "Sul dritto il radar dice che il rivale sta per spostarsi: il pilota di {A} va dall'altra parte e passa."],
        perde: ["Il vento del dritto strappa il radar dal muso della macchina di {A}: rimbalza due volte e va in pezzi."],
        ferito: ["Il radar urla per un moscerino: il pilota sterza di colpo e la fiancata di {A} striscia sul muretto."],
        male: ["Il radar prende l'ombra di un ponte per un muro: frenata, testacoda, e la macchina di {A} è nella ghiaia."]
      } },
    "Gomme Autoriparanti": { tag: "s",
      acquazzone: {
        ok: ["Con la pioggia arriva un chiodo: la gomma di {A} lo ingoia, si richiude e la corsa continua.",
          "Un rametto portato dal temporale buca la gomma: fa «psst», si tappa, e al muretto di {A} si respira."],
        perde: ["Sotto il diluvio la colla delle gomme si lava via: al box di {A} si montano quattro gomme qualsiasi."],
        ferito: ["Le gomme si riparano inglobando un sasso: ora battono sul parafango di {A} e lo ammaccano."],
        male: ["La gomma si ripara così bene che si incolla all'asfalto bagnato: la macchina di {A} non si stacca più."]
      },
      rettilineo: {
        ok: ["Sul dritto c'è un bullone: la gomma lo infilza, si richiude in un attimo e la macchina di {A} non rallenta.",
          "La gomma perde aria in piena velocità, poi si tappa da sola: {A} in cuffia sente solo il motore."],
        perde: ["Troppi buchi sul dritto: le gomme di {A} finiscono la colla, sbuffano e vanno cambiate con quelle normali."],
        ferito: ["Una gomma si ripara ma resta col bernoccolo: a ogni giro gratta il fondo della macchina di {A}."],
        male: ["La gomma, nel ripararsi, continua a gonfiarsi: diventa un canotto e la gara di {A} finisce fuori pista."]
      } },
    "Paratie Laterali": { tag: "p",
      acquazzone: {
        ok: ["Il rivale davanti alza un muro d'acqua: le paratie lo rimbalzano via e il pilota di {A} continua a vedere.",
          "Pioggia di traverso: le paratie fanno da ombrello, il motore resta asciutto e {A} non perde posizioni."],
        perde: ["Le paratie si riempiono d'acqua come due vasche: il pilota le sgancia per non affondare e {A} le saluta."],
        ferito: ["Il vento del temporale prende le paratie come vele: la macchina di {A} va a graffiarsi contro il muro."],
        male: ["Le paratie trattengono tanta acqua che la macchina di {A} pesa come una piscina e si spegne in curva."]
      },
      rettilineo: {
        ok: ["Sul dritto un rivale sbanda addosso: le paratie fanno da sponda, niente graffi e la corsa di {A} continua.",
          "Vola di tutto sul dritto: cartacce e sassolini sbattono sulle paratie e la carrozzeria di {A} resta lucida."],
        perde: ["Le paratie sbattono come persiane, poi salutano: la macchina di {A} le lascia sull'asfalto."],
        ferito: ["Le paratie pesano: sul dritto la macchina di {A} si siede e gratta il fondo. ¦ Effetto festa."],
        male: ["Una paratia si apre come un portellone e fa da vela: la macchina di {A} gira e finisce nella ghiaia."]
      } },
    "Telaio Superleggero": { tag: "",
      acquazzone: {
        ok: ["Sul bagnato le macchine pesanti affondano nelle pozze: quella di {A} ci saltella sopra e va avanti.",
          "La macchina di {A} è così leggera che scivola sulla pozza come un sasso piatto ed esce davanti al rivale."],
        perde: ["Il telaio leggerissimo si piega sotto l'acqua: al box di {A} lo cambiano con uno vecchio e pesante."],
        ferito: ["La macchina di {A} galleggia sulla pozza come una barchetta e va a sbattere il muso."],
        male: ["Arriva una folata di temporale e la macchina di {A}, leggera com'è, si posa sul prato e non riparte."]
      },
      rettilineo: {
        ok: ["Sul dritto il telaio non pesa niente: la macchina di {A} scatta e il rivale la guarda allontanarsi.",
          "Con un telaio così, il pilota preme appena e vola: al muretto di {A} il cronometro fa i salti."],
        perde: ["Il telaio leggerissimo si crepa a tutta velocità: al box di {A} lo cambiano con uno pesante di seconda mano."],
        ferito: ["Sul dritto il cofano, troppo sottile, si solleva e si accartoccia: la macchina di {A} ha la fronte rugosa."],
        male: ["A velocità massima la macchina di {A} decolla di un palmo, ricade di traverso e si spegne in ghiaia."]
      } },
    "Differenziale da Corsa": { tag: "s",
      acquazzone: {
        ok: ["Una ruota slitta nella pozza: il differenziale passa la forza all'altra e {A} non perde un metro.",
          "Sulla curva allagata tutti fanno la trottola: la macchina di {A} gira pulita, come su un binario."],
        perde: ["L'acqua entra nel differenziale, che comincia a macinare sassi: al box di {A} lo smontano e lo buttano."],
        ferito: ["Il differenziale spinge la ruota sbagliata sul bagnato: mezzo giro su sé stessa e {A} perde lo specchietto."],
        male: ["Il differenziale si blocca nella curva bagnata: {A} vede la macchina tirare avanti fino alla ghiaia."]
      },
      rettilineo: {
        ok: ["Il dritto finisce con un curvone: il differenziale tiene le ruote d'accordo e {A} guadagna un posto.",
          "Sul dritto un tombino fa saltare una ruota: il differenziale compensa e la macchina di {A} non sbanda."],
        perde: ["Il differenziale fa «clac» in pieno dritto e sparge ingranaggi: la squadra di {A} dovrà farne a meno."],
        ferito: ["Il differenziale dà uno strattone in pieno rettilineo: la macchina di {A} striscia la portiera sul muro."],
        male: ["Il differenziale decide che gira solo una ruota: la macchina di {A} fa cerchietti finché si spegne."]
      } },
    "Frizione da Gara": { tag: "",
      acquazzone: {
        ok: ["Ripartendo dal bagnato la frizione attacca morbida: nessuna ruota pattina e la macchina di {A} se ne va.",
          "Il rivale spegne il motore in una pozza: la frizione di {A} cambia marcia in un soffio e lo supera."],
        perde: ["Pioggia e fango: la frizione sbuffa vapore come una moka e muore. Al box di {A} ne montano una usata."],
        ferito: ["La frizione attacca di colpo sul bagnato: la macchina di {A} fa un balzo e tocca le gomme col muso."],
        male: ["La frizione, inzuppata, non stacca più: la macchina di {A} va avanti solo di spinta e la gara è finita."]
      },
      rettilineo: {
        ok: ["Ogni cambio di marcia è un battito di ciglia: sul dritto la macchina di {A} mangia metri a tutti.",
          "La frizione infila la marcia giusta un attimo prima del rivale e il muretto di {A} salta in piedi."],
        perde: ["Troppe marce a tutto gas: la frizione esala una nuvoletta, e la scuderia di {A} ne resta senza."],
        ferito: ["Il cambio è così brusco che il portellone della macchina di {A} si apre e sbatte a ogni curva."],
        male: ["La frizione si rompe a metà dritto: il motore urla, le ruote no, e la macchina di {A} rotola fino al prato."]
      } },
    "Pompa della Benzina Potenziata": { tag: "",
      acquazzone: {
        ok: ["Il motore tossisce sotto la pioggia: la pompa gli dà una sorsata extra e la macchina di {A} non si spegne.",
          "Per uscire dalla pozza serve una spinta: la pompa manda benzina a fiumi e {A} supera due rivali."],
        perde: ["La pompa beve acqua invece di benzina e schiatta: il box di {A} rimette quella di serie."],
        ferito: ["La pompa esagera sul bagnato: la macchina di {A} scappa di traverso e si gratta il parafango."],
        male: ["La pompa succhia acqua dal cielo e la manda al motore: la macchina di {A} fa «glu glu» e si arrende."]
      },
      rettilineo: {
        ok: ["Sul dritto la pompa dà tutto: il motore ruggisce, la macchina di {A} vola e il rivale resta indietro.",
          "Gli altri hanno il fiato corto, la pompa di {A} no: benzina a volontà fino alla curva e sorpasso fatto."],
        perde: ["La pompa, troppo entusiasta, salta fuori dal suo posto e rotola via: quella di {A} era una sola."],
        ferito: ["Tanta benzina, una fiammata dallo scarico e il paraurti di {A} diventa nero come un biscotto bruciato."],
        male: ["La pompa beve tutto il serbatoio in un solo giro: la macchina di {A} resta a secco sull'erba."]
      } },
    "Batteria a Lunga Durata": { tag: "",
      acquazzone: {
        ok: ["Col temporale tutti accendono i tergicristalli e restano a terra: la batteria di {A} regge senza fiatare.",
          "La macchina di {A} si spegne in una pozza, ma la batteria la riaccende al primo colpo e riparte."],
        perde: ["Un'onda da pozzanghera fa cortocircuito: la batteria fuma e al box di {A} ne trovano una da motorino."],
        ferito: ["La batteria dà una scossa di troppo: i tergicristalli impazziscono e graffiano il parabrezza di {A}."],
        male: ["La pioggia entra nella batteria, che fa «puf»: la macchina di {A} si spegne e finisce sul carro attrezzi."]
      },
      rettilineo: {
        ok: ["A metà dritto i rivali calano di corrente, la macchina di {A} è fresca come al via e li infila tutti.",
          "Il pilota tiene tutto acceso, radio compresa: la batteria non molla e {A} lo guida verso il sorpasso."],
        perde: ["La batteria salta fuori dai ganci a una cunetta e va per la sua strada: la scuderia di {A} non ne ha altre."],
        ferito: ["La batteria, pesante, si stacca e sbatte in giro nel cofano: la macchina di {A} ha un bozzo da dentro."],
        male: ["La batteria è carica, i cavi no: si staccano sul dritto e la corsa di {A} muore in silenzio."]
      } },
    "Partenza Automatica": { tag: "",
      acquazzone: {
        ok: ["Il motore si spegne nell'acqua: la partenza automatica lo riaccende prima che {A} possa urlare.",
          "Tutti fermi a una curva allagata: la partenza automatica scatta per prima e {A} guadagna due posti."],
        perde: ["La partenza automatica vede piovere, si mette in ferie e va in tilt: il box di {A} la stacca."],
        ferito: ["Ruote nell'acqua e la partenza automatica scatta: la macchina di {A} colpisce una balla di paglia."],
        male: ["Nel temporale la partenza automatica accende e spegne a caso: {A} vede la macchina arrendersi lì."]
      },
      rettilineo: {
        ok: ["Motore ingolfato in pieno rettilineo: la partenza automatica lo risveglia al volo e {A} resta in corsa.",
          "Dopo una frenata la macchina di {A} riparte in un lampo e il rivale rimane di sasso."],
        perde: ["La partenza automatica si accende a caso: il pilota di {A} la strappa e la lascia sull'asfalto."],
        ferito: ["La partenza automatica dà un colpo di gas di troppo: la macchina di {A} salta sul cordolo e storce l'ala."],
        male: ["A tutto gas la partenza automatica crede di essere ai box e spegne tutto: {A} chiama il carro attrezzi."]
      } },
    "Ammortizzatori da Rally": { tag: "",
      acquazzone: {
        ok: ["La pioggia ha portato sassi in pista: la macchina di {A} ci balla sopra mentre gli altri frenano.",
          "Il rivale evita la pozza, la macchina di {A} ci salta sopra come una rana e atterra davanti."],
        perde: ["Gli ammortizzatori si riempiono di fango e restano duri come paletti: il box di {A} li sostituisce."],
        ferito: ["Un salto sulla pozza, atterraggio di faccia: il muso della macchina di {A} si schiaccia un pochino."],
        male: ["La macchina di {A} rimbalza come una palla sulle pozze e finisce nel laghetto a bordo pista."]
      },
      rettilineo: {
        ok: ["Il dritto è pieno di buche: gli altri saltellano, la macchina di {A} sembra su un divano e passa.",
          "Il pilota taglia sul cordolo come in campagna: gli ammortizzatori assorbono tutto e {A} è in testa."],
        perde: ["Un ammortizzatore di {A} si sfila e salta via come un tappo di spumante: seguono gli altri tre."],
        ferito: ["Tanto morbidi che a tutto gas la macchina di {A} dondola e tocca il muretto con la fiancata."],
        male: ["Una cunetta, gli ammortizzatori fanno da molla e la macchina di {A} atterra sul tetto. Gara chiusa."]
      } },
    "Casco con la Radio": { tag: "",
      acquazzone: {
        ok: ["Col diluvio non si sente niente, tranne la voce di {A} nel casco: «Pozza a destra!». Il pilota la evita.",
          "Nel casco {A} sussurra: «Alla tre è asciutto». Il pilota ci si fionda e lascia il rivale a sguazzare."],
        perde: ["L'acqua entra nella radio del casco, che ora trasmette solo gorgoglii: il box di {A} la butta."],
        ferito: ["{A} starnutisce nel casco proprio in curva: il pilota si spaventa e graffia la fiancata sul muretto."],
        male: ["La radio del casco prende un canale di cucina: il pilota di {A} segue la ricetta e finisce in ghiaia."]
      },
      rettilineo: {
        ok: ["Sul dritto {A} urla «Adesso!» nel casco: il pilota scarta di lato proprio in tempo e passa.",
          "Il pilota si annoia sul dritto, {A} gli racconta una barzelletta in cuffia e lui spinge ridendo."],
        perde: ["Sul dritto il microfono del casco vola via e la radio muore: la scuderia di {A} passa ai cartelli."],
        ferito: ["La voce di {A} esplode nel casco a volume massimo: il pilota sobbalza e striscia il muso."],
        male: ["{A} dice nel casco «rientra» per sbaglio: il pilota obbedisce, parcheggia ai box e la gara finisce."]
      } },
    "Ala Posteriore Gigante": { tag: "r",
      acquazzone: {
        ok: ["L'ala è così grande che fa da tettoia: il pilota di {A} vede asciutto mentre gli altri nuotano.",
          "La pioggia preme sull'ala gigante e schiaccia la macchina di {A} a terra: in curva non scivola mai."],
        perde: ["L'ala si riempie di pioggia come un vassoio, pesa un quintale e il box di {A} la smonta."],
        ferito: ["Il vento del temporale afferra l'ala e gira la macchina di {A}: la fiancata si gratta sulle gomme."],
        male: ["L'ala fa da aquilone nel temporale: la macchina di {A} si alza di dietro e atterra di muso, finita."]
      },
      rettilineo: {
        ok: ["Il rivale cerca la scia, ma dietro l'ala di {A} non si vede più nulla: rallenta e lascia fare.",
          "L'ala enorme tiene la macchina di {A} incollata anche a velocità folle: il pilota non alza il piede."],
        perde: ["Una raffica stacca l'ala, che plana fino in tribuna: un tifoso la porta a casa e {A} resta senza."],
        ferito: ["Sul dritto l'ala vibra come un tamburo e si spezza a metà: la macchina di {A} sembra un gabbiano."],
        male: ["L'ala frena come un paracadute: la macchina di {A} rallenta, si spegne e la gara finisce tra gli applausi."]
      } },
    "Olio Motore Speciale": { tag: "s",
      acquazzone: {
        ok: ["Il motore si raffredda di colpo sotto l'acqua, ma l'olio di {A} scorre lo stesso: nessun sussulto.",
          "Gli altri motori si ingolfano con l'umidità: quello di {A} canta, unto a dovere, e passa."],
        perde: ["L'acqua si mischia all'olio e fa la maionese: al box di {A} passano alla bottiglia di riserva."],
        ferito: ["Una goccia d'olio scappa sul cofano bagnato e fuma: la vernice della macchina di {A} si macchia."],
        male: ["L'olio speciale diventa schiuma sotto la pioggia: il motore di {A} si blocca e la gara è finita."]
      },
      rettilineo: {
        ok: ["Sul dritto il motore gira a mille senza scaldarsi: la macchina di {A} allunga e il rivale arranca.",
          "Con l'olio speciale il motore di {A} fa le fusa: sul dritto prende velocità e il rivale resta indietro."],
        perde: ["A tutto gas l'olio speciale esce tutto da un tappino: il box di {A} rimette quello del supermercato."],
        ferito: ["Un velo d'olio sporca il parabrezza: il pilota di {A} pulisce col guanto e striscia sul muretto."],
        male: ["L'olio sul dritto va in ebollizione: un gran fumo bianco e la macchina di {A} si spegne a metà pista."]
      } },
    "Martinetti Automatici": { tag: "",
      acquazzone: {
        ok: ["La macchina di {A} affonda nel fango a bordo pista: il martinetto automatico la solleva e riparte.",
          "Una pozza profonda, i martinetti alzano la macchina di {A} di un palmo e passa come su trampoli."],
        perde: ["I martinetti si arrugginiscono sotto l'acqua in diretta e cigolano: al box di {A} li buttano."],
        ferito: ["Un martinetto scatta da solo in una pozza: la macchina di {A} saltella e si ammacca il muso."],
        male: ["I martinetti si aprono in curva sotto la pioggia e la macchina di {A} non va più avanti."]
      },
      rettilineo: {
        ok: ["Sul dritto si buca una gomma: il martinetto alza il lato, la macchina di {A} va su tre ruote e passa.",
          "Una cassetta caduta blocca il dritto: il martinetto fa saltare la macchina di {A} di lato e la schiva."],
        perde: ["A tavoletta un martinetto si stacca e saltella come un canguro: {A} decide di togliere anche gli altri."],
        ferito: ["Il martinetto sporge troppo e gratta l'asfalto: la macchina di {A} lascia una striscia di scintille."],
        male: ["I martinetti scattano a tutto gas: la macchina di {A} si alza, le ruote girano in aria e non va più."]
      } },
    "Filtro dell'Aria da Corsa": { tag: "",
      acquazzone: {
        ok: ["L'aria è piena di spruzzi: il filtro tiene l'acqua fuori e il motore di {A} continua a respirare.",
          "Nel temporale volano foglie dappertutto: il filtro le ferma e la macchina di {A} tossisce zero volte."],
        perde: ["Il filtro si inzuppa come una spugna da cucina: al box di {A} lo levano e girano senza."],
        ferito: ["Una foglia fradicia tappa il filtro: la macchina di {A} singhiozza e tampona la barriera di gomme."],
        male: ["Il filtro aspira una pozzanghera intera: il motore di {A} fa le bolle e resta spento in mezzo alla pista."]
      },
      rettilineo: {
        ok: ["Il filtro respira a pieni polmoni: sul dritto la macchina di {A} ha più fiato di tutte e passa.",
          "Sul dritto c'è una nuvola di polvere: gli altri tossiscono, il motore di {A} ride e accelera."],
        perde: ["A velocità massima il filtro si sfila come un cappello col vento: {A} non lo vede più."],
        ferito: ["Il filtro aspira il guanto di un meccanico: il motore di {A} perde un colpo e la fiancata tocca il muro."],
        male: ["Il filtro aspira un sacchetto di plastica e il motore di {A} soffoca: la gara si ferma sul ciglio."]
      } },
    "Luci di Frenata Intelligenti": { tag: "r",
      acquazzone: {
        ok: ["Nella pioggia fitta si vede solo il rosso delle luci di {A}: il rivale dietro frena e sta a distanza.",
          "Le luci avvisano chi segue prima di ogni curva allagata: la macchina di {A} non viene tamponata."],
        perde: ["L'acqua manda in tilt le luci, che ora lampeggiano come un albero di Natale: il box di {A} le stacca."],
        ferito: ["Le luci si accendono da sole: chi segue inchioda, slitta sul bagnato e tampona il paraurti di {A}."],
        male: ["Cortocircuito sotto il diluvio: le luci si spengono e il motore con loro. La gara di {A} finisce lì."]
      },
      rettilineo: {
        ok: ["Il pilota sfiora il freno: le luci si accendono, il rivale si spaventa, rallenta e {A} scatta davanti.",
          "Le luci si accendono un attimo prima del freno: il rivale rallenta troppo presto e {A} se ne va."],
        perde: ["Sul dritto le luci tremano, saltano via dai ganci e finiscono nell'erba: {A} le perde."],
        ferito: ["Le luci pesanti penzolano e battono sul didietro: la macchina di {A} si riempie di bozzi."],
        male: ["Le luci intelligenti decidono che bisogna frenare sempre: a metà dritto la gara di {A} finisce lì."]
      } },
    "Mappa Digitale della Pista": { tag: "s",
      acquazzone: {
        ok: ["La mappa segna in blu le pozze: il pilota di {A} fa lo slalom e non si bagna neanche una ruota.",
          "Non si vede a due metri, ma la mappa sì: il pilota di {A} sa che dopo il muro si gira a sinistra."],
        perde: ["La mappa digitale si appanna, poi lo schermo diventa nero: al box di {A} si torna a quella di carta."],
        ferito: ["La mappa è in ritardo di un secondo: il pilota di {A} gira tardi e la ruota gratta il cordolo."],
        male: ["La mappa impazzisce con la pioggia e indica la via del parcheggio: la macchina di {A} ci finisce davvero."]
      },
      rettilineo: {
        ok: ["La mappa segnala la curva in arrivo: il pilota di {A} frena un attimo dopo gli altri e li passa.",
          "La mappa segna un punto dove la pista è più larga: il pilota passa proprio lì e {A} guadagna un posto."],
        perde: ["La mappa digitale si stacca dal supporto a tutto gas e il pilota di {A} la lancia fuori per vederci."],
        ferito: ["Il pilota guarda la mappa invece del dritto: piccolo urto alle gomme e il parafango di {A} si piega."],
        male: ["La mappa annuncia «destinazione raggiunta» a metà pista, il pilota spegne e la gara di {A} finisce."]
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
    "Antifurto con la Sirena": { tag: "r",
      acquazzone: {
        ok: ["Un tuono fa scattare la sirena: nel diluvio il commissario sente dov'è la macchina di {A} e la aiuta.",
          "La sirena suona a ogni botta di tuono e tiene sveglio il pilota di {A}, che non sbaglia una curva."],
        ferito: ["La sirena parte dentro l'abitacolo, il pilota sobbalza e la macchina di {A} si riga sul muretto."],
        perde: ["L'acqua fa gorgogliare la sirena, che canta un ultimo «uiiiu» e tace. Il box di {A} la stacca."],
        male: ["L'antifurto crede che il pilota sia un ladro e blocca il motore: la gara di {A} finisce nel fango."]
      },
      rettilineo: {
        ok: ["Il rivale sente la sirena, pensa alla multa e frena a metà dritto: la macchina di {A} vola via. ¦ Onesto.",
          "Un gabbiano si posa sul cofano, scatta l'allarme e vola via: la macchina di {A} ha la visuale sgombra."],
        ferito: ["Il vento stacca la sirena, che dondola e sbatte sul vetro: la macchina di {A} ha una crepa."],
        perde: ["La sirena strilla, si stacca e continua a suonare nel prato. Sulla macchina di {A} torna il silenzio."],
        male: ["La sirena non smette più: il commissario ferma la macchina di {A} per sentire di che si tratta. Fine."]
      } },
    "Frigobar": { tag: "p",
      acquazzone: {
        ok: ["Sotto il diluvio il pilota di {A} si gusta un ghiacciolo, si calma e prende la curva come si deve.",
          "Sotto il diluvio il frigo offre una gassosa: il pilota si rinfresca le idee e la macchina di {A} va."],
        ferito: ["Sulla curva bagnata il frigo scivola di lato e sfonda il sedile: la macchina di {A} è ammaccata."],
        perde: ["Il frigo si riempie di pioggia fino all'orlo e diventa una piscina. Il box di {A} lo butta via."],
        male: ["Le lattine di gassosa esplodono e riempiono l'abitacolo di schiuma: la corsa di {A} finisce appiccicosa."]
      },
      rettilineo: {
        ok: ["Il pilota stappa un succo ghiacciato e riprende vita: la macchina di {A} torna a spingere.",
          "Il frigo pesa dietro e tiene giù la coda: la macchina di {A} è un treno sul binario."],
        ferito: ["Il frigo si apre e una lattina ghiacciata fa un bozzo dentro al cruscotto della macchina di {A}."],
        perde: ["Il frigo si sgancia, saluta e apre una festa nel prato. {A} resta a bocca asciutta."],
        male: ["La spina del frigo succhia tutta la batteria: bibite gelate e la corsa di {A} è finita."]
      } },
    "Triangolo di Emergenza": { tag: "",
      acquazzone: {
        ok: ["Il triangolo riflettente spicca nella pioggia: nessuno tampona la macchina di {A}.",
          "Il pilota usa il triangolo da paletta e raschia l'acqua dal parabrezza: la macchina di {A} ci vede."],
        ferito: ["Il triangolo sbatte sotto il diluvio come una bandiera e rompe un fanale della macchina di {A}."],
        perde: ["Il vento della bufera si porta via il triangolo, che vola a segnalare un ombrello. {A} non ne ha altri."],
        male: ["Il pilota scende a piazzare il triangolo come da regolamento: tutti passano e la gara di {A} è finita."]
      },
      rettilineo: {
        ok: ["Il triangolo legato dietro brilla al sole e il commissario tiene libera la strada di {A}.",
          "Una balla di paglia rotola sul dritto: il triangolo avvisa il commissario e la macchina di {A} la schiva."],
        ferito: ["Il triangolo si stacca, rimbalza sul tetto e lascia un solco sulla macchina di {A}."],
        perde: ["Il triangolo decolla in tribuna e un bimbo se lo mette al collo. {A} lo regala a malincuore."],
        male: ["Il triangolo scivola sotto le ruote e le inchioda: la gara di {A} finisce in pista, ben segnalata."]
      } },
    "Crick": { tag: "p",
      acquazzone: {
        ok: ["La macchina è incagliata in una pozza: il crick la solleva un palmo e {A} riparte a secco.",
          "Il crick caduto di traverso blocca lo sportello che sbatteva: la macchina di {A} fila senza intoppi."],
        ferito: ["Il crick scivola nella curva allagata e ammacca il fondo: la macchina di {A} ne esce col bernoccolo."],
        perde: ["Il crick scivola nel fosso pieno d'acqua e non torna su. Il box di {A} si accontenta delle braccia."],
        male: ["Il pilota monta il crick nella pozza, il crick affonda nel fango: la gara di {A} finisce a mollo."]
      },
      rettilineo: {
        ok: ["Un cartello caduto sbarra la corsia: il commissario lo solleva col crick e la macchina di {A} passa.",
          "Il crick pesa dietro al punto giusto: la coda non balla più e la macchina di {A} tiene la linea."],
        ferito: ["Il crick si sposta nel baule, batte e ribatte, e lascia un bozzo sulla macchina di {A}."],
        perde: ["Il crick salta fuori dal baule, rimbalza tre volte e finisce in un campo. {A} lo perde."],
        male: ["Il crick rotola sotto le ruote, la macchina di {A} ci sale sopra e resta in bilico: gara finita."]
      } },
    "Telo Copriauto": { tag: "",
      acquazzone: {
        ok: ["Sotto il telo steso sul muretto le gomme di scorta di {A} restano asciutte e il pilota le monta al volo.",
          "Alla sosta il telo fa da tetto ai meccanici: le gomme di {A} si cambiano all'asciutto, in un lampo."],
        ferito: ["Un lembo del telo si impiglia nel paraurti e tira: la macchina di {A} perde un pezzo di lamiera."],
        perde: ["Il vento gonfia il telo come una vela e se lo porta verso il mare. {A} lo guarda navigare."],
        male: ["Il telo scivola sul muso e si avvolge alle ruote: la macchina di {A} si impacchetta e resta lì."]
      },
      rettilineo: {
        ok: ["Il telo legato dietro para una raffica di sassolini: la carrozzeria di {A} non ha nemmeno un graffio.",
          "Il telo legato sul retro sventola come un mantello: la tribuna si alza e il pilota di {A} si gasa."],
        ferito: ["Il telo si gonfia di vento e strappa lo specchietto: la macchina di {A} ora ne ha uno solo."],
        perde: ["Il telo si sfila e atterra sul furgone dei panini. {A} non ha il coraggio di reclamarlo."],
        male: ["Il telo si apre a ventaglio e copre il parabrezza: la macchina di {A} va a nanna nelle gomme."]
      } },
    "Luci al Neon": { tag: "r",
      acquazzone: {
        ok: ["La pioggia riflette il verde e il viola: il box vede la macchina di {A} a un chilometro.",
          "Un temporale spegne le luci della pista, i neon illuminano la curva e il pilota di {A} la prende bene."],
        ferito: ["Il tubo al neon si incrina nell'acqua, frigge e lascia un segno nero sul fianco della macchina di {A}."],
        perde: ["I neon si spengono con un «bzzz» da zanzariera. La macchina di {A} torna di un colore solo."],
        male: ["I neon fanno saltare ogni fusibile sotto l'acqua: la macchina di {A} si spegne come un albero di Natale."]
      },
      rettilineo: {
        ok: ["Sotto il ponte è buio pesto, ma i neon illuminano l'asfalto e la macchina di {A} non sbaglia linea.",
          "I neon pulsano a ritmo di marcia, il pilota si carica come in discoteca e la macchina di {A} decolla."],
        ferito: ["Un tubo al neon si sgancia e striscia sull'asfalto: la macchina di {A} ha il fianco graffiato."],
        perde: ["I neon si staccano e volano via come stelle filanti. La macchina di {A} resta senza luci."],
        male: ["I neon prosciugano la batteria a metà dritto: la macchina di {A} si spegne in una bellissima luce viola."]
      } },
    "Vetri Oscurati": { tag: "",
      acquazzone: {
        ok: ["Dietro i vetri scuri nessuno vede il pilota di {A} tremare, e piano piano si calma e guida bene.",
          "Dietro i vetri scuri i rivali non vedono che il pilota di {A} ha paura, non lo attaccano e lui passa."],
        ferito: ["Tra pioggia e vetri neri il pilota di {A} non vede il cordolo: la macchina ci sbatte col muso."],
        perde: ["La pioggia stacca a strisce la pellicola scura, che vola via: alla macchina di {A} restano i vetri nudi."],
        male: ["Con la pioggia e i vetri neri il pilota crede che sia notte, parcheggia e dorme: la gara di {A} finisce."]
      },
      rettilineo: {
        ok: ["Il sole acceca i rivali, ma il pilota di {A} sta all'ombra dietro i vetri scuri e li supera.",
          "Il sole sul dritto acceca il mondo, ma dietro il vetro scuro il pilota di {A} vede benissimo."],
        ferito: ["Con quei vetri scuri il pilota stringe troppo al sorpasso: la macchina di {A} perde uno specchietto."],
        perde: ["Il vento strappa la pellicola dal finestrino e se la porta via: addio vetri scuri sull'auto di {A}."],
        male: ["I commissari, non vedendo chi c'è al volante, fermano la macchina di {A} per controllo: ciao Gran Premio."]
      } },
    "Poggiatesta Imbottito": { tag: "s",
      acquazzone: {
        ok: ["Uno scivolone sull'acqua butta indietro il collo del pilota; il cuscino lo para e {A} resta in gara.",
          "Il pilota appoggia la testa morbida, respira piano in mezzo al diluvio e porta a casa la curva per {A}."],
        ferito: ["Il cuscino è così soffice che il pilota socchiude gli occhi un attimo: la macchina di {A} urta un palo."],
        perde: ["L'imbottitura fa da spugna e pesa come un cocker bagnato. Il box di {A} lo lancia via."],
        male: ["Il pilota si addormenta sul poggiatesta col rumore della pioggia: la gara di {A} finisce con un russare."]
      },
      rettilineo: {
        ok: ["Il vento fa dondolare tutte le teste tranne quella del pilota di {A}, che vede bene e passa.",
          "Alla ripartenza il collo del pilota scatta indietro, ma il cuscino lo para: {A} non perde un metro."],
        ferito: ["Il poggiatesta si sfila e batte sul vetro dietro: la macchina di {A} ha una ragnatela sul lunotto."],
        perde: ["Il cuscino si sgonfia in un soffio e diventa una frittella. {A} lo butta dal finestrino."],
        male: ["La testa è così comoda che il pilota frena per godersi il momento: la macchina di {A} resta lì."]
      } },
    "Cavi per la Batteria": { tag: "",
      acquazzone: {
        ok: ["La batteria fa i capricci sotto l'acqua: i cavi in fretta dal muretto e la macchina di {A} riparte.",
          "I cavi arrotolati tengono chiuso il cofano che si apriva al vento: il motore di {A} resta asciutto."],
        ferito: ["I cavi penzolano nelle pozze e si impigliano: la macchina di {A} si tira via il paraurti."],
        perde: ["I cavi finiscono nel tombino del box e la pioggia se li porta via. Il muretto di {A} resta senza."],
        male: ["Il pilota attacca i cavi al contrario sotto il diluvio: fumo, puzza di toast e {A} è fuori."]
      },
      rettilineo: {
        ok: ["Il motore si spegne sul dritto: il commissario porge la sua batteria, i cavi fanno il resto e {A} riparte.",
          "Il portellone sbatte e frena l'auto: un cavo lo lega stretto e la macchina di {A} torna a volare."],
        ferito: ["Un morsetto si stacca e sbatte sulla carrozzeria: la macchina di {A} si ritrova con un bel bozzo."],
        perde: ["I cavi scivolano fuori dal baule e un commissario se li porta a casa. {A} resta senza cavi."],
        male: ["I cavi si attorcigliano attorno alla ruota dietro e la legano: la corsa di {A} finisce in un gomitolo."]
      } },
    "Cuffie Antirumore": { tag: "s",
      acquazzone: {
        ok: ["Il tuono fa sobbalzare tutti, tranne il pilota di {A}: con le cuffie pensa sia un moscone e va.",
          "Grandine sul tetto, un baccano infernale: con le cuffie il pilota di {A} resta calmissimo."],
        ferito: ["Le cuffie coprono anche l'avviso «pozza a sinistra»: la macchina di {A} ci finisce dentro col muso."],
        perde: ["Le cuffie si riempiono d'acqua e fanno gorgoglii da acquario. Il pilota di {A} le lancia via."],
        male: ["Il pilota non sente nemmeno il motore che muore: se ne accorge al tramonto. {A} è fuori."]
      },
      rettilineo: {
        ok: ["Il motore urla, il vento urla: il pilota di {A} non sente niente, pensa solo alla pista e sorpassa.",
          "Nel silenzio delle cuffie il pilota sente un ticchettio, avvisa {A} e il box stringe il bullone in tempo."],
        ferito: ["Il pilota non sente lo specchietto che si stacca: la macchina di {A} lo strascica per un giro."],
        perde: ["Il vento strappa le cuffie, che volano via come un uccello nero. {A} le saluta dal muretto."],
        male: ["«Frena!» urla {A} alla radio. Con le cuffie il pilota non sente e la corsa finisce nel fieno."]
      } },
    "Bussola": { tag: "",
      acquazzone: {
        ok: ["Nella nebbia d'acqua tutti girano a caso: la bussola segna il box e la macchina di {A} trova la strada.",
          "Il pilota guarda la bussola, capisce da che parte gira il circuito nella nebbia e {A} passa."],
        ferito: ["Il pilota fissa l'ago che gira sotto la pioggia: la macchina di {A} dà un colpo al cartello."],
        perde: ["L'acqua entra nella bussola, che ora indica sempre il pranzo. Il pilota di {A} la lancia via."],
        male: ["La bussola, impazzita, indica il lato opposto: la macchina di {A} esce dal circuito e va in campagna."]
      },
      rettilineo: {
        ok: ["Un cartellone caduto copre la curva: la bussola segnala la svolta a nord e il pilota di {A} non sbaglia.",
          "Nel polverone la bussola dice dove va il dritto: il pilota di {A} non perde un metro."],
        ferito: ["La bussola si stacca dal cruscotto e rimbalza sul vetro: la macchina di {A} ha una stella di crepe."],
        perde: ["Un sobbalzo e la bussola vola dal finestrino, ancora puntata a nord. {A} si arrangia col sole."],
        male: ["Il pilota legge la bussola a testa bassa per tutto il dritto: la macchina di {A} finisce in ghiaia."]
      } },
    "Panno Antiappannante": { tag: "",
      acquazzone: {
        ok: ["Un colpo di panno e il vetro torna trasparente: il pilota di {A} vede la curva e gli altri no. ¦ Pulitissimo.",
          "Il pilota passa il panno anche sulla visiera del commissario fradicio, che lo ringrazia e fa strada a {A}."],
        ferito: ["Il pilota strofina il vetro con due mani e lascia il volante: la macchina di {A} si sbuccia il fianco."],
        perde: ["Il panno zuppo fa solo schiuma e non asciuga più niente. Il box di {A} lo butta nel cestino."],
        male: ["Il panno lascia un alone unto che copre tutto: il pilota guida alla cieca e {A} finisce in un fosso."]
      },
      rettilineo: {
        ok: ["Un moscerone si spiaccica sul vetro, il panno lo cancella in un lampo e la macchina di {A} non rallenta.",
          "Il vetro si sporca di fango, un colpo di panno e la macchina di {A} torna a vedere la strada."],
        ferito: ["Il panno vola sul cambio, il pilota lo cerca e la macchina di {A} striscia il guardrail."],
        perde: ["Il panno scappa dal finestrino e si posa sul naso di un tifoso. {A} lo lascia lì."],
        male: ["Il panno si incastra nel pedale del gas, che resta giù fino alla ghiaia: corsa di {A} chiusa."]
      } },
    "Cronometro da Polso": { tag: "s",
      acquazzone: {
        ok: ["Il cronometro dice che la pista si allaga tra un minuto: il pilota monta le gomme da pioggia e {A} va avanti.",
          "Il cronometro da polso suona, è il momento di rallentare: il pilota di {A} lo ascolta e salta la pozza."],
        perde: ["Sotto l'acqua il cronometro si riempie come un acquario: il pilota di {A} lo sfila e lo lancia via."],
        ferito: ["Il pilota guarda l'ora invece della curva bagnata: la macchina di {A} tocca il muro col muso."],
        male: ["Il cronometro suona per la pausa caffè: il pilota di {A} parcheggia sotto la pioggia e non riparte."]
      },
      rettilineo: {
        ok: ["Il pilota misura col cronometro il distacco, stringe i denti sul dritto e porta {A} un posto più su.",
          "Il cronometro dice che manca poco alla curva: il pilota frena all'ultimo istante e {A} è davanti."],
        perde: ["Il cinturino si rompe in pieno dritto e il cronometro vola dal finestrino: {A} ne resta senza."],
        ferito: ["Il pilota alza il polso per leggere il tempo, sterza per sbaglio e il parafango di {A} striscia."],
        male: ["Il pilota vede che il tempo è ottimo, si mette a festeggiare e la macchina di {A} finisce nella ghiaia."]
      } },
    "Borsa Frigo": { tag: "p",
      acquazzone: {
        ok: ["L'acqua gocciola nell'abitacolo: il pilota tappa il buco con la borsa frigo e {A} resta in corsa.",
          "La borsa frigo aperta raccoglie la pioggia che gocciola dentro: il sedile di {A} resta asciutto."],
        perde: ["La borsa frigo galleggia ed esce dal finestrino come un canotto: la merenda di {A} se ne va."],
        ferito: ["La borsa frigo scivola sotto il freno: la macchina di {A} prende una botta contro le gomme."],
        male: ["La borsa frigo si incastra sotto il freno in una pozza: la macchina di {A} resta lì, coi ghiaccioli intatti."]
      },
      rettilineo: {
        ok: ["Il pilota si scioglie dal caldo: un ghiacciolo dalla borsa frigo, torna fresco e {A} riprende il rivale.",
          "La borsa pesa nel punto giusto: sul dritto la macchina di {A} tiene meglio la strada e supera."],
        perde: ["Alla prima cunetta la borsa frigo si apre, i panini volano e la borsa dietro: {A} resta senza pranzo."],
        ferito: ["La borsa frigo scorre nell'abitacolo e sbatte di lato: la portiera di {A} si ammacca."],
        male: ["Il ghiaccio si scioglie, l'acqua finisce nei fili e {A} chiama il carro attrezzi."]
      } },
    "Kit di Fusibili": { tag: "",
      acquazzone: {
        ok: ["La pioggia fa saltare i tergicristalli: il pilota di {A} cambia un fusibile al volo e ci vede ancora.",
          "Luci spente nel temporale: un fusibile nuovo e la macchina di {A} si riaccende come un lampadario."],
        perde: ["La cassetta dei fusibili si riempie d'acqua e diventa una zuppa di plastica: il box di {A} la butta."],
        ferito: ["Il pilota infila il fusibile sbagliato: i tergi impazziscono e rigano il vetro della macchina di {A}."],
        male: ["Il pilota toglie il fusibile sbagliato: si spegne tutto sotto l'acqua e la gara di {A} finisce qui."]
      },
      rettilineo: {
        ok: ["Salta un fusibile del motore in corsa: il pilota lo cambia con una mano e {A} non perde un posto.",
          "I fusibili di scorta sono in tasca: quando ne salta uno c'è quello giusto e la macchina di {A} va."],
        perde: ["La scatola dei fusibili si apre a una cunetta e li semina per tutto il dritto: {A} ne conta zero."],
        ferito: ["Un fusibile troppo forte fa bruciare i fari: la macchina di {A} arriva alla curva col muso nero."],
        male: ["I fusibili di scorta sono bruciati: la macchina di {A} si spegne e il commissario la fa spingere via."]
      } },
    "Ganci Elastici": { tag: "",
      acquazzone: {
        ok: ["Il cofano si apre nel temporale: un gancio elastico lo richiude e la macchina di {A} non imbarca acqua.",
          "La portiera sbatte sotto la pioggia, il pilota la lega con un gancio e {A} ringrazia in cuffia."],
        perde: ["I ganci bagnati scivolano di mano e volano via come fionde: il box di {A} non ne ha altri."],
        ferito: ["Un gancio si stacca e frusta il vetro: sulla macchina di {A} resta una crepa a forma di fulmine."],
        male: ["Un gancio resta attaccato a un palo dei box: la macchina di {A} torna indietro come un elastico e si rompe."]
      },
      rettilineo: {
        ok: ["Il paraurti penzola in pieno rettilineo, ma i ganci elastici lo tengono: la macchina di {A} non rallenta.",
          "La ruota di scorta vuole scappare sul dritto: i ganci la tengono e {A} non perde nulla."],
        perde: ["Il vento tende i ganci come corde di violino: fanno «ping» e {A} li vede volare via."],
        ferito: ["Un gancio tira troppo e piega il cofano: la macchina di {A} viaggia con una gobba."],
        male: ["I ganci si impigliano al cordolo: la macchina di {A} gira su se stessa e la gara finisce lì."]
      } },
    "Imbuto per la Benzina": { tag: "s",
      acquazzone: {
        ok: ["L'imbuto in testa al serbatoio tiene la pioggia fuori dalla benzina: il motore di {A} non si strozza.",
          "L'abitacolo si riempie d'acqua: il pilota la fa uscire con l'imbuto e la macchina di {A} torna leggera."],
        perde: ["L'imbuto si riempie di pioggia, vola e rimbalza in pista: la squadra di {A} dovrà travasare a mano."],
        ferito: ["L'imbuto resta aperto, entra acqua nel serbatoio e il motore di {A} comincia a singhiozzare."],
        male: ["Più acqua che benzina: il motore di {A} si beve il temporale dall'imbuto e tace."]
      },
      rettilineo: {
        ok: ["Serve la benzina della tanica: con l'imbuto il pilota di {A} non ne spreca una goccia e va fino in fondo.",
          "Il pilota fischia nell'imbuto dal finestrino, il rivale si distrae a ridere e la macchina di {A} passa."],
        perde: ["L'imbuto di {A} decolla dal sedile, atterra tra il pubblico e un bambino se lo mette in testa."],
        ferito: ["L'imbuto si incastra sotto il pedale: la macchina di {A} dà una botta leggera alle gomme."],
        male: ["L'imbuto rotola sotto il freno proprio sul dritto: la gara di {A} finisce in mezzo al prato."]
      } },
    "Spazzola per i Vetri": { tag: "",
      acquazzone: {
        ok: ["Il tergicristallo si blocca: il pilota di {A} pulisce il vetro dal finestrino con la spazzola e vede.",
          "Una palata di fango copre il parabrezza, la spazzola lo libera e la macchina di {A} non esce di strada."],
        perde: ["La spazzola sfugge di mano al pilota sotto la pioggia e galleggia via: il box di {A} non ne ha altre."],
        ferito: ["Il pilota spazzola con troppa foga: il vetro della macchina di {A} resta rigato come un disco."],
        male: ["Mentre spazzola il vetro il pilota dimentica la curva: la macchina di {A} finisce nella siepe e basta."]
      },
      rettilineo: {
        ok: ["Uno sciame di moscerini imbratta il vetro: la spazzola lo pulisce al volo e {A} continua a vedere il rivale.",
          "Un foglio di giornale si appiccica al parabrezza, la spazzola lo acchiappa e {A} non rallenta."],
        perde: ["Il vento del dritto strappa la spazzola dalla mano: vola indietro e il box di {A} la dimentica."],
        ferito: ["La spazzola si incastra nel tergicristallo e lo piega: la macchina di {A} ha un braccio di traverso."],
        male: ["La spazzola copre il parabrezza proprio sul dritto: {A} vede la sua macchina finire nel parcheggio."]
      } },
    "Pompa per le Gomme": { tag: "",
      acquazzone: {
        ok: ["La gomma si sgonfia sotto la pioggia: il pilota di {A} la gonfia con la pompa in mezzo minuto.",
          "La pompa soffia via l'acqua dal parabrezza come un ventilatore: il pilota di {A} vede il curvone."],
        perde: ["La pompa piena d'acqua spruzza come una fontana e si rompe: al box di {A} si soffia a bocca."],
        ferito: ["Il pilota gonfia troppo nella pioggia: la gomma fa il botto e il cerchio di {A} si piega."],
        male: ["La pompa risucchia la pozza e la soffia nella gomma: la macchina di {A} galleggia e non corre più."]
      },
      rettilineo: {
        ok: ["Una gomma molle sul dritto: la pompa a bordo la rimette in forma al volo e {A} supera il rivale.",
          "La pompa gonfia la gomma di un soffio in più: la macchina di {A} scorre meglio e passa."],
        perde: ["La pompa salta fuori dal bagagliaio e rimbalza sull'asfalto: nel box di {A} non ne avanzano."],
        ferito: ["La pompa si aggancia al volante e il pilota di {A} sbanda: paraurti ammaccato."],
        male: ["La pompa parte da sola e gonfia la gomma finché scoppia: {A} chiama il carro attrezzi."]
      } },
    "Cassetta del Pronto Soccorso": { tag: "",
      acquazzone: {
        ok: ["Il pilota starnutisce a raffica: una pastiglia dalla cassetta, naso libero e la corsa di {A} prosegue.",
          "La cassetta ha una coperta asciutta: il pilota di {A} si scalda, smette di tremare e tiene la linea."],
        perde: ["La cassetta si apre sotto la pioggia e i cerotti galleggiano: al box di {A} la buttano via."],
        ferito: ["La cassetta cade sul pedale mentre il pilota cerca un cerotto: la macchina di {A} dà un colpo al muro."],
        male: ["Il pilota si fascia un dito sotto la pioggia e non vede la curva: la gara di {A} finisce in ghiaia."]
      },
      rettilineo: {
        ok: ["Il pilota ha un moscerino nell'occhio: il collirio della cassetta lo salva e {A} resta davanti.",
          "Il pilota si scotta una mano sul rettilineo: la cassetta ha la pomata e {A} lo vede ripartire."],
        perde: ["La cassetta vola dal finestrino e semina cerotti come coriandoli: a {A} restano solo quelli."],
        ferito: ["La cassetta scorre sul sedile e sbatte sul cruscotto: la macchina di {A} ora ha una crepa lì."],
        male: ["Il pilota si mette il cerotto sugli occhi per sbaglio: la macchina di {A} finisce contro le balle di paglia."]
      } },
    "Coperta Isotermica": { tag: "r",
      acquazzone: {
        ok: ["Il pilota trema dal freddo: si avvolge nella coperta, le mani si scaldano e {A} non perde terreno.",
          "La coperta dorata sopra il cofano tiene la pioggia lontana dal motore, che gira caldo per {A}."],
        perde: ["Il temporale si porta via la coperta, che vola sopra la tribuna come un aquilone: {A} la guarda andare."],
        ferito: ["La coperta si aggancia allo specchietto e lo strappa: la macchina di {A} finisce la gara con uno solo."],
        male: ["La coperta copre il parabrezza mentre piove: la macchina di {A} finisce nel fossato e lì resta."]
      },
      rettilineo: {
        ok: ["La coperta luccica al sole: il rivale ci si specchia, si sistema i capelli e {A} lo supera.",
          "La coperta chiude una fessura della portiera: meno vento dentro, la macchina di {A} fila più liscia."],
        perde: ["La coperta si gonfia a tutta velocità, esce dal finestrino e sale in cielo: {A} saluta l'oro che vola."],
        ferito: ["La coperta si impiglia nella ruota: la macchina di {A} dà uno strappo e la fiancata si graffia."],
        male: ["La coperta finisce in bocca al motore e la gara di {A} muore in una nuvola di lustrini."]
      } },
    "Vaschetta dell'Acqua per i Vetri": { tag: "",
      acquazzone: {
        ok: ["Fango sul vetro e la pioggia non lo lava: uno spruzzo della vaschetta e il pilota di {A} vede la curva.",
          "La vaschetta è piena fino all'orlo: il pilota lava il parabrezza e {A} vede la macchina tenere la strada."],
        perde: ["Con tutta quest'acqua la vaschetta si riempie, gonfia e scoppia: il box di {A} non la sostituisce."],
        ferito: ["La vaschetta si rompe e l'acqua col sapone va sotto le ruote: la macchina di {A} striscia il muro."],
        male: ["Il pilota spruzza, ma dalla vaschetta esce schiuma: nessuno vede nulla e la gara di {A} finisce nel prato."]
      },
      rettilineo: {
        ok: ["Uno stormo lascia un ricordo sul vetro: la vaschetta spruzza e il pilota di {A} riprende l'attacco.",
          "Un insetto enorme si spalma sul vetro: uno schizzo lo lava e la macchina di {A} continua l'attacco."],
        perde: ["La vaschetta si stacca dal cofano e rotola in pista come un barattolo: la scuderia di {A} la lascia."],
        ferito: ["Il coperchio salta e l'acqua bagna il cablaggio: la macchina di {A} perde un faro."],
        male: ["La vaschetta trabocca nei fili: {A} sente solo un «zzz» in cuffia e la macchina non va più."]
      } },
    "Rete Portaoggetti": { tag: "",
      acquazzone: {
        ok: ["Con la curva allagata tutto scivola, ma la rete tiene il telefono al suo posto: {A} non perde il contatto.",
          "Volano bottiglie e panini nell'abitacolo, la rete li acchiappa: il pilota di {A} non si distrae."],
        perde: ["La rete inzuppata si rompe e lascia cadere tutto nell'acqua: al box di {A} non ne serve un'altra."],
        ferito: ["La rete cede sul bagnato, un thermos cade sul cambio e la macchina di {A} tocca le gomme."],
        male: ["La rete si impiglia al volante mentre piove: la macchina di {A} gira in tondo e finisce nel fango."]
      },
      rettilineo: {
        ok: ["Il pilota allunga la mano nella rete, trova una bibita e si rinfresca: sul dritto {A} lo sente ripartire.",
          "La rete trattiene il thermos che voleva andare sotto il pedale: la macchina di {A} non rallenta."],
        perde: ["La rete si sgancia in piena velocità: panini e cartine prendono il volo e {A} li vede dal muretto."],
        ferito: ["La rete si strappa e la chiave inglese rimbalza nell'abitacolo: il cruscotto della macchina di {A} si ammacca."],
        male: ["La rete cade sulla testa del pilota: vede solo maglie, la gara di {A} finisce contro le barriere."]
      } },
    "Paraspruzzi": { tag: "",
      acquazzone: {
        ok: ["Il paraspruzzi ferma l'ondata dietro la ruota: il motore di {A} resta asciutto e continua la corsa.",
          "Pista allagata: i paraspruzzi spingono via l'acqua e la macchina di {A} non slitta nemmeno in curva."],
        perde: ["Il paraspruzzi affonda in una pozza, si stacca e resta lì a sventolare: {A} lo saluta."],
        ferito: ["Il paraspruzzi si piega sotto la ruota e la raschia: la macchina di {A} perde un pezzo di gomma."],
        male: ["Il paraspruzzi fa da vanga nel fango: la macchina di {A} si pianta e non esce più."]
      },
      rettilineo: {
        ok: ["I sassolini schizzano in pieno rettilineo: il paraspruzzi li ferma e la carrozzeria di {A} è salva.",
          "Il paraspruzzi sventola come una bandiera, il pubblico risponde agitando le sciarpe: {A} passa."],
        perde: ["A forza di toccare l'asfalto il paraspruzzi si consuma fino al nulla: al box di {A} resta un bullone."],
        ferito: ["Il paraspruzzi strisciando lancia scintille e brucia la vernice: la macchina di {A} è annerita."],
        male: ["Il paraspruzzi si aggancia al cordolo: la macchina di {A} fa una giravolta e la gara è chiusa."]
      } },
    "Fascia Tergisudore": { tag: "",
      acquazzone: {
        ok: ["Acqua sulla fronte e sugli occhi: la fascia la beve tutta e il pilota di {A} vede la curva.",
          "Al pilota cola l'acqua negli occhi: la fascia la ferma e la macchina di {A} tiene la strada."],
        perde: ["La fascia si inzuppa e scivola sul naso: il pilota la butta dal finestrino e {A} non ne ha un'altra."],
        ferito: ["La fascia bagnata cola sugli occhi proprio in curva: la macchina di {A} sfiora le gomme col muso."],
        male: ["La fascia scende sugli occhi nel temporale: il pilota di {A} guida al buio e finisce in ghiaia."]
      },
      rettilineo: {
        ok: ["Il caldo del rettilineo cuoce il casco: la fascia tiene il sudore via dagli occhi e {A} lo vede volare.",
          "Il pilota si sistema la fascia come un campione, si gasa e la macchina di {A} mette il turbo."],
        perde: ["Il vento del dritto strappa la fascia dalla testa e la porta a una tifosa: {A} non la riavrà."],
        ferito: ["La fascia stretta dà prurito: il pilota si gratta, sterza e il parafango di {A} striscia."],
        male: ["La fascia copre tutti e due gli occhi a tutto gas: la macchina di {A} va a riposare tra le balle."]
      } },
    "Chiavi di Ricambio": { tag: "",
      acquazzone: {
        ok: ["Sotto la pioggia la chiave d'accensione scivola nella pozza: il pilota di {A} usa il doppione e riparte.",
          "Al pit stop la portiera si chiude da sola: con la copia il pilota di {A} la riapre e riparte subito."],
        perde: ["Il mazzo di ricambio scivola in un tombino allagato: {A} guarda l'acqua portarselo via."],
        ferito: ["Il pilota gira la chiave sbagliata nel diluvio: scatta l'antifurto e la macchina di {A} urta il muro."],
        male: ["Al pit stop il pilota sbaglia chiave, la spezza nella serratura e la macchina di {A} non riparte più."]
      },
      rettilineo: {
        ok: ["Alla massima andatura il quadro si spegne: il pilota infila il doppione al volo e la corsa di {A} continua.",
          "La chiave salta via dal quadro in una cunetta: il doppione è pronto e il motore di {A} canta ancora."],
        perde: ["Le chiavi tintinnano, danno fastidio al pilota e finiscono fuori dal finestrino: {A} resta senza doppione."],
        ferito: ["Il mazzo pesante sbatte sul cruscotto a ogni cunetta: la macchina di {A} ha il quadro rotto."],
        male: ["Il pilota preme per sbaglio il tasto del portachiavi: l'antifurto blocca il motore e {A} si ritira."]
      } },
    "Altoparlante sul Tetto": { tag: "r",
      acquazzone: {
        ok: ["Il pilota di {A} grida nell'altoparlante «Attenzione, pozza!»: la famiglia di oche si sposta in fila.",
          "Non si vede niente: dall'altoparlante il pilota chiede dov'è la curva, la tribuna risponde e {A} non sbaglia."],
        perde: ["L'altoparlante si riempie d'acqua e gorgoglia come un lavandino: il box di {A} lo smonta."],
        ferito: ["Il vento del temporale scardina l'altoparlante, che sbatte sul tetto della macchina di {A} e lo incava."],
        male: ["Il pilota grida troppo forte nella pioggia, si distrae e la macchina di {A} finisce contro le balle."]
      },
      rettilineo: {
        ok: ["Il pilota grida «Permesso!» nell'altoparlante: il rivale, educato, si sposta e {A} ringrazia.",
          "Parte la sigla della scuderia a tutto volume: il pilota si carica, spinge a fondo e {A} supera il rivale."],
        perde: ["Lanciati sul rettilineo, l'altoparlante si stacca e continua a parlare dal prato: {A} ne resta senza."],
        ferito: ["L'altoparlante fa da paracadute: il tetto della macchina di {A} si piega come una lattina."],
        male: ["Il volume al massimo fa tremare i bulloni: la macchina di {A} si smonta pezzo per pezzo e addio."]
      } },
    "Calzini Termici": { tag: "s",
      acquazzone: {
        ok: ["Il pilota ha i piedi nell'acqua: i calzini termici li tengono caldi e il pedale di {A} non trema.",
          "Scende il freddo col temporale, ma i calzini scaldano: il pilota di {A} preme il gas con grinta."],
        perde: ["I calzini diventano due spugne fradicie e il pilota li butta: al box di {A} non c'è un paio di scorta."],
        ferito: ["Il calzino bagnato scivola sul pedale: la macchina di {A} dà un colpetto di muso alle gomme."],
        male: ["Un calzino si sfila e si incastra sotto il freno: la gara di {A} finisce nella sabbia."]
      },
      rettilineo: {
        ok: ["Il rettilineo è lungo e i piedi del pilota sono caldi e comodi: la macchina di {A} non molla un metro.",
          "Il pilota sente i piedi al caldo, gonfia il petto, preme fino in fondo e {A} guadagna un posto."],
        perde: ["Troppo caldo nel rettilineo: il pilota si toglie i calzini, li lancia fuori e {A} non li rivede."],
        ferito: ["I calzini pizzicano, il pilota si agita e la macchina di {A} graffia la fiancata sul muretto."],
        male: ["Il pilota si ferma sul ciglio per cambiarsi i calzini: {A} lo vede ancora lì all'arrivo degli altri."]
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
    "Fiocco Gigante sul Cofano": { tag: "r",
      acquazzone: {
        ok: ["Il fiocco fa da grondaia: l'acqua scorre di lato e il parabrezza della macchina di {A} resta limpido.",
          "Nella nebbia si vede solo il fiocco rosso: il box di {A} riconosce la macchina e prepara le gomme giuste."],
        ferito: ["Il fiocco zuppo pesa come un materasso e schiaccia il cofano: la macchina di {A} ha una conca."],
        perde: ["Il fiocco si disfa in una pozza e diventa una tagliatella rossa. {A} lo stacca e lo butta."],
        male: ["Il fiocco bagnato si incolla al parabrezza: la macchina di {A} si pianta nella ghiaia, impacchettata."]
      },
      rettilineo: {
        ok: ["Il rivale vede il fiocco, si ricorda del regalo per la moglie e accosta: la macchina di {A} passa.",
          "Il fiocco sventola come un saluto, la tribuna fa il tifo e la macchina di {A} accelera."],
        ferito: ["Un capo del fiocco si attorciglia allo specchietto e lo strappa: la macchina di {A} ne ha uno solo."],
        perde: ["Il fiocco parte a tutta velocità e finisce sulla testa di un commissario. {A} glielo lascia."],
        male: ["Il fiocco si gonfia come un paracadute e la macchina di {A} rallenta fino a sedersi in mezzo alla pista."]
      } },
    "Zerbino «Benvenuti»": { tag: "",
      acquazzone: {
        ok: ["La ruota pattina nel fango: lo zerbino infilato sotto fa presa e la macchina di {A} esce. ¦ Benvenuti.",
          "Con le scarpe asciugate sullo zerbino il piede non scivola sul freno: la frenata di {A} riesce."],
        ferito: ["Lo zerbino zuppo si ripiega sotto il freno: la macchina di {A} tocca il muro col paraurti."],
        perde: ["Lo zerbino galleggia via in una pozza come una zattera. Il box di {A} non lo ripesca."],
        male: ["Lo zerbino finisce sul gas e lo tiene giù: la macchina di {A} dà il benvenuto alla ghiaia."]
      },
      rettilineo: {
        ok: ["Il rivale legge «BENVENUTI» sul baule, rallenta educato e la macchina di {A} gli sfila accanto.",
          "Lo zerbino sul sedile tappa lo spiffero che gelava il pilota: la macchina di {A} torna in scia."],
        ferito: ["Lo zerbino si solleva e spazzola la vernice del tetto: la macchina di {A} resta rigata."],
        perde: ["Lo zerbino vola in tribuna e una signora lo mette davanti alla sua tenda. {A} non ha cuore di chiederlo."],
        male: ["Lo zerbino si attorciglia al volante e lo blocca: la corsa di {A} finisce con tanti saluti."]
      } },
    "Paperella di Gomma": { tag: "",
      acquazzone: {
        ok: ["L'abitacolo si allaga e la paperella galleggia sempre più su: il pilota di {A} apre in tempo lo scarico.",
          "Il pilota stringe la paperella che fa «squick»: ride, si rilassa e tiene la macchina di {A} sulla pista."],
        ferito: ["La paperella scivola sotto il piede del freno, «squick», e la macchina di {A} urta un cono."],
        perde: ["La paperella nuota fuori dal finestrino e se ne va col torrente. {A} saluta la mascotte."],
        male: ["La paperella tappa la presa d'aria e il motore soffoca con un lungo «squiiick»: {A} a casa."]
      },
      rettilineo: {
        ok: ["Il pilota strizza la paperella dal finestrino: il rivale scoppia a ridere e la macchina di {A} lo infila.",
          "La paperella trema quando il motore scotta: {A} fa alzare il piede e il motore si salva."],
        ferito: ["La paperella si incastra nel volante, il pilota strattona e la macchina di {A} striscia il muretto."],
        perde: ["La paperella spicca il volo, fa «squick» e atterra nel secchio di un altro box. {A} la lascia lì."],
        male: ["Il pilota insegue la paperella sotto il sedile: la macchina di {A} va a pascolare nel prato."]
      } },
    "Fiamme Adesive": { tag: "r",
      acquazzone: {
        ok: ["Nella pioggia grigia le fiamme si vedono da lontano: il box di {A} trova la macchina in un secondo.",
          "Gli adesivi tengono insieme un graffio che faceva entrare acqua: la macchina di {A} resta asciutta."],
        ferito: ["Un adesivo si scolla, finisce sul parabrezza e copre mezza curva: la macchina di {A} striscia."],
        perde: ["La pioggia scioglie le fiamme in una macchia arancione sulla pista. {A} resta col cofano liscio."],
        male: ["Il commissario scambia gli adesivi per un incendio e blocca la macchina di {A} con l'estintore: addio."]
      },
      rettilineo: {
        ok: ["Il pilota guarda le fiamme nello specchietto, si sente un razzo e la macchina di {A} allunga.",
          "Le fiamme adesive coprono un buco nel paraurti: non entra aria e la macchina di {A} fila."],
        ferito: ["Gli adesivi si staccano sventolando e tirano via la vernice: la macchina di {A} è a chiazze."],
        perde: ["Le fiamme volano via una a una e un bambino le attacca al triciclo. {A} le regala."],
        male: ["Un adesivo gigante si gira e tappa il radiatore: il motore di {A} fuma vero, stavolta. Si torna a casa."]
      } },
    "Festone di Compleanno": { tag: "r",
      acquazzone: {
        ok: ["Il festone si arrotola attorno al tergicristallo lento e lo aiuta: il vetro di {A} torna limpido.",
          "Il festone luccica nella nebbia e il box di {A} prepara le gomme appena lo vede spuntare."],
        ferito: ["La carta bagnata si aggroviglia alla ruota e strappa un pezzo del parafango di {A}."],
        perde: ["Il festone si scioglie in coriandoli molli. La macchina di {A} smette di festeggiare."],
        male: ["La carta colorata intasa il motore sotto l'acqua: la macchina di {A} si spegne a fine festa."]
      },
      rettilineo: {
        ok: ["Il festone si attorciglia al paraurti che ballava e lo lega: la macchina di {A} non perde nulla.",
          "Il festone sventola allegro, il pilota si sente alla festa e la macchina di {A} mette il turbo."],
        ferito: ["Un filo del festone si impiglia al fanale e lo sradica: la macchina di {A} fa l'occhiolino."],
        perde: ["Il festone vola sopra la tribuna, tutti cantano gli auguri a un signore. {A} lo lascia a lui."],
        male: ["Il festone si avvolge sul volante, il pilota si impacchetta e la gara di {A} si spegne con le candeline."]
      } },
    "Vasetto di Basilico": { tag: "",
      acquazzone: {
        ok: ["Il basilico beve la pioggia che cola dal tetto: il pilota di {A} resta asciutto e la pianta è felice.",
          "Il pilota annusa il basilico, pensa alla pasta di casa, si calma e porta a casa la curva per {A}."],
        ferito: ["Il vaso si rovescia e il terriccio bagnato finisce sul vetro: la macchina di {A} striscia il guardrail."],
        perde: ["Il basilico annegato si affloscia come un calzino. {A} porge le condoglianze e butta il vaso."],
        male: ["Il fango del vaso si infila nei pedali: la macchina di {A} non frena più e finisce in un orto."]
      },
      rettilineo: {
        ok: ["Il profumo di basilico arriva al rivale, che sogna il pesto mentre la macchina di {A} allunga.",
          "Il vaso legato accanto al sedile assorbe le vibrazioni: il pilota di {A} tiene il volante senza tremare."],
        ferito: ["Il coccio si spacca contro il montante e riga il finestrino: la macchina di {A} è sfregiata."],
        perde: ["Il vaso vola dal finestrino e atterra intero su un balcone: la signora se lo tiene e {A} lo perde."],
        male: ["Il pilota accosta a raccogliere le foglioline cadute: la corsa di {A} finisce in pesto."]
      } },
    "Girandola di Carta": { tag: "",
      acquazzone: {
        ok: ["La girandola gira col vento prima che piova: il pilota di {A} capisce il diluvio e frena in anticipo.",
          "La girandola sul cofano spruzza l'acqua ai lati girando e il parabrezza di {A} resta più pulito."],
        ferito: ["La girandola rotta finisce nel tergicristallo: la macchina di {A} ha un vetro rigato."],
        perde: ["La carta si ammolla e la girandola diventa un fazzoletto. {A} la lascia sul muretto."],
        male: ["Il pilota scende a raddrizzare la girandola nel diluvio, passa tutto il gruppo e la gara di {A} è andata."]
      },
      rettilineo: {
        ok: ["La girandola frulla a mille e il pilota capisce che il vento è in coda: {A} ordina di spingere.",
          "La girandola rallenta: il pilota capisce che il motore tira poco, cambia marcia e {A} recupera."],
        ferito: ["Il bastoncino si spezza e graffia il cofano: la macchina di {A} porta un segno sottile."],
        perde: ["La girandola si stacca e vola sopra la pista come un fiore matto. {A} la saluta."],
        male: ["Il pilota insegue la girandola con lo sguardo fino in tribuna: la macchina di {A} finisce in ghiaia."]
      } },
    "Corna da Toro sul Cofano": { tag: "r",
      acquazzone: {
        ok: ["Le corna spaccano in due la pioggia: sul parabrezza di {A} ne arriva molto meno. ¦ Olé.",
          "Il pilota di {A} mira l'acqua con le corna, vede dove tagliano le pozze e passa nel punto giusto."],
        ferito: ["Le corna si impigliano in una rete di recinzione: la macchina di {A} si porta via il paraurti."],
        perde: ["Vento e acqua staccano un corno, poi l'altro. La macchina di {A} torna senza corna."],
        male: ["Le corna agganciano un gazebo volato in pista: la macchina di {A} finisce in campeggio, addio gara."]
      },
      rettilineo: {
        ok: ["Le corna si vedono a un chilometro: il box riconosce la macchina di {A} e prepara la sosta in tempo.",
          "Le corna prendono il vento in faccia e schiacciano il muso: la macchina di {A} non decolla mai."],
        ferito: ["Il vento fa da leva sulle corna e strappa la vernice: la macchina di {A} ha due buchi nel cofano."],
        perde: ["Un corno vola in tribuna e un tifoso ci soffia come in una tromba. All'auto di {A} ne resta uno."],
        male: ["Le corna tirano su il cofano come un sipario: il pilota non vede nulla e {A} va in ghiaia."]
      } },
    "Carillon": { tag: "",
      acquazzone: {
        ok: ["Il carillon suona una ninna nanna, il pilota smette di tremare ai tuoni e la macchina di {A} va liscia.",
          "Il commissario zuppo sente il carillon, si commuove e sposta il cono davanti alla macchina di {A}."],
        ferito: ["Il pilota carica il carillon con due mani in mezzo alla pozza: la macchina di {A} tocca il muro."],
        perde: ["Il carillon bagnato fa un'ultima nota stonata e si rompe. {A} lo deve buttare."],
        male: ["La musica è così dolce che il pilota si appisola: la gara di {A} finisce in pantofole tra le gomme."]
      },
      rettilineo: {
        ok: ["Il pilota segue il ritmo del carillon per cambiare marcia al momento giusto, e la macchina di {A} passa.",
          "La melodia esce dal finestrino: il rivale rallenta per sentirla e {A} ringrazia. ¦ Romantico."],
        ferito: ["La scatolina si apre e la molla parte sul cruscotto: la macchina di {A} ha il vetro scheggiato."],
        perde: ["Il carillon salta dal sedile, vola e atterra ancora suonando nel prato. {A} non torna a prenderlo."],
        male: ["La molla del carillon si infila nello sterzo e lo blocca con un «plin»: corsa di {A} finita."]
      } },
    "Piumino per la Polvere": { tag: "",
      acquazzone: {
        ok: ["Il piumino asciuga il vetro da dentro a grandi colpi: la macchina di {A} trova la curva.",
          "L'aletta della presa d'aria vibra nel temporale: il piumino incastrato la tiene zitta e {A} gongola."],
        ferito: ["Il piumino zuppo sbatte sullo specchietto e lo piega: sulla macchina di {A} ora guarda il cielo."],
        perde: ["Il piumino si fa una matassa di piume bagnate e scivola in un tombino. {A} lo piange."],
        male: ["Le piume bagnate volano nell'abitacolo, il pilota starnutisce a raffica e {A} finisce fuori."]
      },
      rettilineo: {
        ok: ["Il piumino toglie la polvere dalla visiera appena prima della curva: il pilota di {A} non sbaglia.",
          "Un piumino sul tetto fa da banderuola: il pilota capisce il vento e la macchina di {A} non sbanda."],
        ferito: ["Il manico del piumino si incastra nello sterzo: la macchina di {A} dà una strisciata al muretto."],
        perde: ["Il piumino vola via come un uccellino e va a posarsi su un palo. {A} gli fa ciao con la mano."],
        male: ["Il piumino solletica il naso al pilota, che ride per un giro intero: la macchina di {A} finisce nel fieno."]
      } },
    "Naso Rosso sul Paraurti": { tag: "",
      acquazzone: {
        ok: ["Il naso rosso si vede in mezzo alla pioggia: nessuno tampona la macchina di {A}.",
          "Il commissario zuppo vede il nasone, scoppia a ridere e apre la corsia asciutta a {A}."],
        ferito: ["La pioggia gonfia il naso di gommapiuma, che si stacca portandosi via il paraurti di {A}."],
        perde: ["Il naso rosso galleggia via in una pozza, con l'aria di un clown in gita. {A} non lo recupera."],
        male: ["Il naso si infila nella presa d'aria come un tappo: il motore di {A} starnutisce e si spegne."]
      },
      rettilineo: {
        ok: ["Il naso para un moscone gigante che puntava alla presa d'aria: il motore di {A} respira e tira.",
          "Il naso copre un buco nel paraurti: l'aria non ci entra più e la macchina di {A} fila liscia."],
        ferito: ["Il nasone si schiaccia contro il vento e spezza il supporto: il paraurti di {A} penzola."],
        perde: ["Il naso rosso parte come una palla e uno spettatore se lo mette in faccia. {A} glielo lascia."],
        male: ["Il naso rotola sotto la ruota davanti, la macchina di {A} salta di lato e finisce la gara nella sabbia."]
      } },
    "Ciglia Finte sui Fari": { tag: "r",
      acquazzone: {
        ok: ["Le ciglia parano le gocce dai fari e la luce resta chiara: il pilota di {A} vede il cordolo in tempo.",
          "La macchina di {A} sbatte le ciglia al commissario zuppo, che arrossisce e le fa largo sulla pozza."],
        ferito: ["Le ciglia bagnate si incollano sul faro, che vede storto: la macchina di {A} tocca le gomme."],
        perde: ["La colla si scioglie e le ciglia volano via come due bruchi. I fari di {A} tornano normali."],
        male: ["Le ciglia coprono del tutto i fari nel temporale: la macchina di {A} va a tentoni e finisce in un fosso."]
      },
      rettilineo: {
        ok: ["Le ciglia al vento parano i moscerini dai fari: la luce di {A} resta pulita nel tunnel.",
          "Le ciglia al vento fanno da alette e tengono giù il muso: la macchina di {A} non sbanda mai."],
        ferito: ["Un ciglio si gira e gratta la lente del faro: la macchina di {A} ha l'occhio pesto."],
        perde: ["Un ciglio parte, poi l'altro, e la macchina di {A} resta con lo sguardo da pesce."],
        male: ["Un ciglio gigante si stacca e copre il parabrezza: la macchina di {A} frena tra i peli e lì resta."]
      } },
    "Sacchetto di Caramelle": { tag: "s",
      acquazzone: {
        ok: ["Il pilota trema per i tuoni: una caramella alla menta, torna il coraggio e la macchina di {A} passa.",
          "Il pilota allunga una caramella al commissario fradicio, che sorride e toglie il cono per {A}."],
        ferito: ["Il pilota scarta la caramella con due mani nella pozza: la macchina di {A} striscia un palo."],
        perde: ["L'acqua entra nel sacchetto e le caramelle diventano un mattone. {A} le butta con un sospiro."],
        male: ["Il pilota mastica una mou così dura che non riesce a dire «frena»: la corsa di {A} è in ghiaia."]
      },
      rettilineo: {
        ok: ["La caramella frizzante scoppietta in bocca, il pilota si sveglia di colpo e la macchina di {A} vola.",
          "Il pilota offre caramelle dal finestrino: il rivale si allunga per una e la macchina di {A} scappa."],
        ferito: ["Una caramella finisce sul pedale e lo fa scivolare: la macchina di {A} porta un graffio sul muso."],
        perde: ["Il sacchetto si apre e le caramelle piovono sulla tribuna. I bambini festeggiano, {A} resta a secco."],
        male: ["Il pilota accosta per contare le caramelle rimaste e non riparte più: la gara di {A} finisce lì."]
      } },
    "Pupazzo di Neve Gonfiabile": { tag: "rp",
      acquazzone: {
        ok: ["Il pupazzo gonfiabile si riempie di pioggia in cima al tetto e fa da ombrello: il motore di {A} è salvo.",
          "Il rivale vede un pupazzo di neve in mezzo al temporale, si stropiccia gli occhi e {A} lo passa."],
        perde: ["Il vento del temporale stacca il pupazzo, che fluttua oltre la tribuna col naso a carota: {A} lo saluta."],
        ferito: ["Il pupazzo gonfio d'acqua pesa e schiaccia il tetto: la macchina di {A} ha una bella conca."],
        male: ["Il pupazzo si sgonfia sul parabrezza mentre piove: la macchina di {A} finisce nella ghiaia, incappucciata."]
      },
      rettilineo: {
        ok: ["Il pupazzo saluta col braccio: il rivale risponde al saluto, si distrae e {A} gli passa davanti.",
          "Il rivale prova a passare, ma il pupazzo ondeggia di qua e di là: non trova il varco e {A} resta davanti."],
        perde: ["Il pupazzo si stacca in piena corsa, fa tre capriole e va a sedersi in tribuna: {A} lo perde."],
        ferito: ["Il pupazzo fa da freno a vela: il tettuccio si strappa e la macchina di {A} perde pezzi."],
        male: ["Il pupazzo scoppia, il pilota si spaventa, inchioda e il motore di {A} non riparte."]
      } },
    "Specchietto da Borsetta": { tag: "s",
      acquazzone: {
        ok: ["Il retrovisore è coperto di pioggia: con lo specchietto il pilota di {A} controlla chi arriva dietro.",
          "Con lo specchietto il pilota si toglie una ciglia dall'occhio e torna a vedere: {A} tira il fiato."],
        perde: ["Lo specchietto si appanna, scivola dalle dita e cade in pozza: {A} non lo recupera."],
        ferito: ["Il pilota si rifà il trucco sotto il temporale: la macchina di {A} striscia la fiancata."],
        male: ["Il pilota si ammira nello specchietto mentre piove: la gara di {A} finisce contro la ringhiera."]
      },
      rettilineo: {
        ok: ["Il pilota controlla nello specchietto chi arriva: vede il rivale lontano, si rilassa e {A} tiene il posto.",
          "Il pilota si sistema il ciuffo nello specchietto, si piace e spinge: la macchina di {A} guadagna."],
        perde: ["Una folata porta via lo specchietto di mano: rimbalza, si rompe e {A} lo lascia lì."],
        ferito: ["Il pilota guarda dietro con lo specchietto e tocca il cordolo: la macchina di {A} storce il muso."],
        male: ["Il pilota si fissa sul brufolo nello specchietto: la macchina di {A} esce al curvone e non rientra."]
      } },
    "Gnomo Portafortuna": { tag: "",
      acquazzone: {
        ok: ["Lo gnomo sul cruscotto ha il cappello rosso asciutto: il pilota di {A} si fida e azzecca la traiettoria.",
          "Lo gnomo cade sul pilota che stava per frenare tardi: lui si sveglia e la macchina di {A} è salva."],
        perde: ["Lo gnomo si bagna, il colore cola e il pilota lo lascia sul muretto: {A} rimane senza mascotte."],
        ferito: ["Lo gnomo rotola sotto il freno: la macchina di {A} tocca con la ruota il muretto e si storce."],
        male: ["Il pilota parla con lo gnomo mentre diluvia: non vede la curva e la macchina di {A} finisce nel fango."]
      },
      rettilineo: {
        ok: ["Lo gnomo si sbraccia sul cruscotto, il pilota legge la curva in anticipo e la corsa di {A} va liscia.",
          "Il pilota accarezza la barba dello gnomo, si calma e nel rettilineo infila il rivale per {A}."],
        perde: ["A tutta velocità lo gnomo vola dal finestrino e atterra in tribuna: un bambino non lo restituisce a {A}."],
        ferito: ["Lo gnomo di coccio sbatte contro il parabrezza e lo crepa: la macchina di {A} ha il vetro rotto."],
        male: ["Lo gnomo cade sull'acceleratore: la macchina di {A} parte come un razzo e resta nel prato."]
      } },
    "Ferro di Cavallo": { tag: "p",
      acquazzone: {
        ok: ["Il ferro dondola a sinistra: il pilota ci crede, va a sinistra e lì l'asfalto è asciutto. {A} ringrazia.",
          "Smette di piovere quando arriva la macchina di {A}: il box giura che è il ferro di cavallo."],
        perde: ["Il ferro si arrugginisce a vista d'occhio e cade nella pozza: {A} non va a cercarlo."],
        ferito: ["Il ferro di cavallo dondola troppo e crepa il vetro: nella macchina di {A} ora piove dentro."],
        male: ["Il ferro cade sul piede del pilota che frena a metà: la macchina di {A} scivola nel fosso e basta."]
      },
      rettilineo: {
        ok: ["Il ferro dondola e brilla, il rivale lo guarda incantato e si sposta: la macchina di {A} passa.",
          "Il ferro tintinna in rettilineo, il pilota lo prende per la carica e la macchina di {A} allunga."],
        perde: ["Il ferro si sgancia a tutto gas e rotola nell'erba alta: la fortuna di {A} resta lì."],
        ferito: ["Il ferro sbatte contro il paraurti a ogni cunetta: la coda di {A} ha una bella serie di bozzi."],
        male: ["Il ferro, pesante, buca il pianale e si pianta nell'asfalto: la macchina di {A} fa da ancora."]
      } },
    "Lampadario di Cristallo": { tag: "rp",
      acquazzone: {
        ok: ["Nel buio del temporale il lampadario si accende: il pilota di {A} vede la curva come in un salone.",
          "Le gocce del lampadario tintinnano prima della pozza: il pilota rallenta e la macchina di {A} è salva."],
        perde: ["Il lampadario va in corto sotto l'acqua e il box di {A} lo smonta: al muretto resta un interruttore."],
        ferito: ["Un cristallo si stacca, rimbalza e riga il parabrezza: la macchina di {A} ha un bel graffio."],
        male: ["Il lampadario dondola sul bagnato, tira di lato e la macchina di {A} si corica sull'erba: finita."]
      },
      rettilineo: {
        ok: ["Il lampadario manda mille riflessi: il rivale rallenta per ammirarlo e la macchina di {A} passa.",
          "I cristalli suonano a ritmo, il pilota di {A} trova il tempo giusto e cambia marcia da musicista."],
        perde: ["Il lampadario perde un cristallo a ogni cunetta: a fine dritto a {A} resta il gancio."],
        ferito: ["Il lampadario è così alto che urta un cartello: il tetto della macchina di {A} si ammacca."],
        male: ["Il lampadario si sfonda nel tetto: il pilota non vede più e la gara di {A} finisce nella ghiaia."]
      } },
    "Baffi Finti sulla Griglia": { tag: "r",
      acquazzone: {
        ok: ["I baffi fradici penzolano come alghe e spazzano l'acqua dal radiatore: il motore di {A} respira.",
          "I baffi gocciolanti fanno ridere il pilota: passa la paura del temporale e {A} guadagna un posto."],
        perde: ["I baffi si scollano col diluvio e nuotano fino al fosso: {A} non li ripesca."],
        ferito: ["I baffi inzuppati tappano la griglia: il motore scalda e la macchina di {A} fuma dal cofano."],
        male: ["Un baffo vola sul parabrezza mentre piove: il pilota di {A} non vede la curva e resta nel fango."]
      },
      rettilineo: {
        ok: ["I baffi vibrano al vento: un rivale ride, perde il filo e {A} gli sfila accanto con la macchina.",
          "I baffi fanno da spoiler buffo sul muso: la macchina di {A} tiene la linea e il pubblico applaude."],
        perde: ["In pieno rettilineo i baffi si staccano e volano sul viso di un fotografo: {A} non li riprende."],
        ferito: ["Il vento tira i baffi e con loro la griglia: la macchina di {A} viaggia a bocca spalancata."],
        male: ["I baffi vengono risucchiati dal motore: un sussulto, un colpo di tosse e la corsa di {A} è chiusa."]
      } },
    "Album di Figurine": { tag: "s",
      acquazzone: {
        ok: ["L'acqua entra dal finestrino: il pilota tappa il buco con l'album delle figurine e {A} resta in gara.",
          "Il pilota ha paura dei tuoni: conta le figurine dell'album, si calma e porta {A} fuori dal temporale."],
        perde: ["L'album si ammolla in una pozza e le figurine galleggiano: {A} ne salva zero."],
        ferito: ["L'album fradicio si incolla al volante: il pilota di {A} non gira in tempo e tocca le gomme."],
        male: ["Il pilota sfoglia l'album cercando la figurina mancante e la gara di {A} finisce sul ciglio."]
      },
      rettilineo: {
        ok: ["Il rivale riconosce la figurina rara che gli manca, si incanta a guardarla e {A} gli passa davanti.",
          "Il pilota ripensa all'album pieno di campioni, si gasa e lancia la macchina di {A} in attacco."],
        perde: ["Sul dritto le pagine si aprono e l'album decolla dal finestrino: la squadra di {A} non lo ritrova."],
        ferito: ["Le figurine volano dappertutto e coprono il contachilometri: la macchina di {A} urta una balla."],
        male: ["Il pilota si china per raccogliere una figurina rara: la macchina di {A} esce di pista e addio."]
      } },
    "Acquario Portatile": { tag: "p",
      acquazzone: {
        ok: ["Con la pioggia il pesciolino è felice: il pilota lo guarda, si calma e la macchina di {A} va liscia.",
          "Il pesce si agita a sinistra prima della pozza: il pilota di {A} gli dà retta e la scansa."],
        perde: ["L'acquario trabocca nel temporale e il pilota libera il pesce nel fosso: {A} lo saluta."],
        ferito: ["L'acqua dell'acquario schizza sui pedali: la macchina di {A} fa un salto e si schiaccia il muso."],
        male: ["Il pesce vola via, il pilota scende a cercarlo nel fosso e la gara di {A} finisce."]
      },
      rettilineo: {
        ok: ["Il pesciolino nuota dritto davanti a sé, il pilota lo imita e porta {A} fino alla curva senza scosse.",
          "Un rivale curioso si sporge a guardare il pesce, gli sfugge la frenata buona e {A} lo sorpassa."],
        perde: ["A tavoletta l'acquario si rovescia: il pilota regala il pesce a un bambino e {A} resta senza."],
        ferito: ["L'acquario pesante scivola e sfonda lo schienale: la macchina di {A} ha l'interno allagato."],
        male: ["L'acqua finisce sui cavi: la macchina di {A} si spegne e il pesce guarda tutti con aria innocente."]
      } },
    "Sombrero sul Tetto": { tag: "r",
      acquazzone: {
        ok: ["Il sombrero fa da grondaia gigante: l'acqua cola ai lati e il parabrezza di {A} resta pulito.",
          "Nella nebbia di pioggia il sombrero si vede da lontano: nessuno tampona la macchina di {A}."],
        perde: ["Il sombrero si riempie di pioggia, pesa come un tavolo e il box di {A} lo butta."],
        ferito: ["Il sombrero fradicio si affloscia sul parabrezza: la macchina di {A} sfiora il muretto col muso."],
        male: ["Il sombrero cala sugli occhi del pilota in curva: la gara di {A} finisce tra le balle di paglia."]
      },
      rettilineo: {
        ok: ["Il sombrero prende il vento e tira come una vela: sul lungo rettilineo {A} guadagna tre metri.",
          "La tribuna impazzisce per il sombrero e scandisce olé: il pilota di {A} si gasa e passa."],
        perde: ["Una raffica porta via il sombrero, che plana su un commissario addormentato: {A} rinuncia al recupero."],
        ferito: ["Il sombrero fa da paracadute e strappa il portapacchi: la macchina di {A} perde un pezzo di tetto."],
        male: ["Il sombrero scivola sul parabrezza a tutto gas: la macchina di {A} va a fare un giro fra i campi."]
      } },
    "Quadrifoglio Secco": { tag: "s",
      acquazzone: {
        ok: ["Il pilota vuole fermarsi, poi vede il quadrifoglio tornato verde con la pioggia: ci crede e {A} va avanti.",
          "Il quadrifoglio cade sul tergi bloccato, il pilota lo sposta e il tergi riparte: {A} respira."],
        perde: ["Il quadrifoglio si scioglie in una poltiglia verde e finisce nella pozza: {A} non ne ha un altro."],
        ferito: ["Il pilota raccoglie il quadrifoglio caduto proprio in curva: la macchina di {A} si riga sulle gomme."],
        male: ["Il quadrifoglio vola sul parabrezza durante il temporale e la macchina di {A} finisce nel fango."]
      },
      rettilineo: {
        ok: ["Il quadrifoglio trema, il pilota capisce che è il momento, spinge e la macchina di {A} passa il rivale.",
          "Il pilota bacia il quadrifoglio, prende coraggio e infila il rivale: {A} applaude in cuffia."],
        perde: ["Un colpo di vento porta via il quadrifoglio: la fortuna di {A} passa dal finestrino."],
        ferito: ["Il quadrifoglio fa il solletico al naso: il pilota starnutisce, sterza e la portiera di {A} si graffia."],
        male: ["Il quadrifoglio si sbriciola negli occhi del pilota: la macchina di {A} finisce nella sabbia."]
      } },
    "Armonica a Bocca": { tag: "r",
      acquazzone: {
        ok: ["Sotto il temporale il pilota suona una ninna nanna, si calma e {A} lo vede tenere la strada.",
          "Uno squillo di armonica fa spostare un'oca dalla pozza: la macchina di {A} può filare via."],
        perde: ["L'armonica si riempie d'acqua, fa «blub» e il pilota la regala a un tifoso: {A} non la sente più."],
        ferito: ["Il pilota suona con due mani in curva: la macchina di {A} dà una sfregata al muretto."],
        male: ["Il pilota parte con un assolo nella pioggia, chiude gli occhi e la gara di {A} finisce in un prato."]
      },
      rettilineo: {
        ok: ["Il pilota suona la carica: il pubblico batte le mani a tempo e la macchina di {A} scatta.",
          "Un rivale sente il blues dell'armonica, si emoziona e rallenta: la macchina di {A} gli va davanti."],
        perde: ["Alla massima andatura l'armonica scivola tra i sedili e non si ritrova più: {A} ne resta senza."],
        ferito: ["Il pilota stona, si scuote, dà una gomitata al volante e la macchina di {A} striscia."],
        male: ["Il pilota suona a occhi chiusi per tutto il rettilineo: {A} lo vede entrare nel parcheggio dei camper."]
      } },
    "Centrino all'Uncinetto": { tag: "s",
      acquazzone: {
        ok: ["Il centrino asciuga il vetro appannato meglio di qualsiasi straccio: il pilota di {A} vede la curva.",
          "Il centrino tappa uno spiffero del cruscotto: niente gocce sui fili e il motore di {A} continua."],
        perde: ["Il centrino si inzuppa, si sfila a nodi e finisce nella pozza: {A} lo lascia andare."],
        ferito: ["Il centrino fradicio scivola sotto il pedale: la macchina di {A} urta una balla col muso."],
        male: ["Il pilota stende il centrino ad asciugare sul parabrezza: la macchina di {A} finisce nella siepe."]
      },
      rettilineo: {
        ok: ["Il centrino fa da cuscino sotto il gomito del pilota, che guida comodo e porta {A} al sorpasso.",
          "Il rivale vede il centrino, ripensa a sua mamma, si intenerisce e lascia passare {A}."],
        perde: ["In pieno rettilineo il centrino vola via come un fiocco di neve: {A} lo guarda salire in cielo."],
        ferito: ["Il centrino si incastra nel cambio: la macchina di {A} sbuffa e si riga la fiancata."],
        male: ["Il centrino si avvolge attorno al volante: {A} guarda la macchina fare cerchi fino a spegnersi."]
      } },
    "Telecomando del Cancello": { tag: "s",
      acquazzone: {
        ok: ["Il telecomando apre il cancello del parcheggio coperto: il pilota di {A} cambia le gomme all'asciutto.",
          "Sotto il diluvio il telecomando alza la sbarra di una tettoia: il pilota di {A} cambia casco all'asciutto."],
        perde: ["Il telecomando beve la pioggia, apre tutti i cancelli del paese e muore: {A} lo butta."],
        ferito: ["Il cancello si apre in faccia alla macchina di {A} mentre piove: paraurti strappato."],
        male: ["Il telecomando apre un cancello, il pilota lo scambia per l'uscita dei box: {A} si ritrova in una villa."]
      },
      rettilineo: {
        ok: ["La sbarra in fondo al rettilineo sta calando: il telecomando la riapre e la macchina di {A} passa.",
          "Il telecomando apre il cancello di servizio: escono tre oche, il rivale le fa passare e {A} va avanti."],
        perde: ["Lanciati sul rettilineo, il telecomando vola via e rimbalza nel prato: la scuderia di {A} ne resta priva."],
        ferito: ["Il pilota cerca il telecomando sotto il sedile: la macchina di {A} striscia la portiera."],
        male: ["La sbarra, chiamata dal telecomando, si abbassa sul cofano: la corsa di {A} è finita lì."]
      } },
    "Coda di Volpe Finta sull'Antenna": { tag: "r",
      acquazzone: {
        ok: ["La coda indica da dove viene il vento: il pilota di {A} corregge la curva e la prende pulita.",
          "La coda fradicia sventola nel temporale: il muretto la vede da lontano e {A} chiama in tempo il box."],
        perde: ["La coda si inzuppa, si stacca e scivola nel tombino: {A} saluta il portafortuna."],
        ferito: ["La coda pesante di pioggia piega l'antenna sul parabrezza: la macchina di {A} ha un bel graffio."],
        male: ["La coda finisce sul tergicristallo, il vetro resta coperto e la macchina di {A} va nel fosso."]
      },
      rettilineo: {
        ok: ["La coda rossa frusta l'aria, i bambini in tribuna urlano «volpe!» e il pilota di {A} fila come una volpe.",
          "Il rivale guarda la coda ballare e perde il ritmo: la macchina di {A} gli sfila accanto."],
        perde: ["A tutta velocità la coda si sfila dall'antenna e finisce al collo di un commissario: {A} la lascia."],
        ferito: ["La coda si avvolge sull'antenna, che si spezza: la macchina di {A} perde la radio dell'auto."],
        male: ["La coda finta si infila nella presa d'aria: il motore di {A} starnutisce e si spegne sul posto."]
      } },
    "Lavagnetta dei Punti": { tag: "",
      acquazzone: {
        ok: ["Sulla lavagnetta {A} scrive «POZZA A SINISTRA» e la sporge dal muretto: il pilota la legge e passa.",
          "Il box di {A} alza la lavagnetta con «gomme da pioggia ora!»: il pilota entra al momento giusto."],
        perde: ["Il gesso si scioglie e la lavagnetta diventa una poltiglia bianca: il box di {A} la butta."],
        ferito: ["La lavagnetta scappa di mano col vento e lascia un graffio lungo sul cofano di {A}."],
        male: ["La pioggia cancella «a destra» e resta «a des…»: il pilota di {A} indovina male e va nella ghiaia."]
      },
      rettilineo: {
        ok: ["{A} scrive sulla lavagnetta «Il rivale ha fame!»: il pilota ride, spinge a fondo e lo supera.",
          "La lavagnetta dice «Vai, è lento»: il pilota di {A} si fida e infila la macchina davanti."],
        perde: ["Il pilota passa troppo vicino e la lavagnetta finisce in pista: ora {A} comunica a gesti."],
        ferito: ["La lavagnetta sporge troppo e il pilota di {A} la sfiora: lo specchietto se ne va."],
        male: ["Il pilota si blocca a leggere la lavagnetta, scritta minuscola: la gara di {A} si chiude lì."]
      } },
    "Cuscino Rumoroso": { tag: "r",
      acquazzone: {
        ok: ["Il cuscino fa «prrr» a ogni pozza: il pilota le impara tutte a orecchio e al giro dopo {A} non slitta più.",
          "Il pilota ha paura del temporale: il cuscino fa «prrr», lui scoppia a ridere e {A} riprende velocità."],
        perde: ["Il cuscino si riempie d'acqua e non suona più: il box di {A} lo appende ad asciugare e lo dimentica."],
        ferito: ["Il cuscino scoppia proprio in curva: il pilota di {A} sobbalza e la fiancata si gratta."],
        male: ["Il pilota si siede storto sul cuscino allagato, scivola sul volante e la gara di {A} finisce lì."]
      },
      rettilineo: {
        ok: ["Il cuscino fa «prrr» così forte che il rivale si gira a cercare chi è stato: {A} lo passa.",
          "A ogni cunetta il cuscino fa «prrr», il pilota resta sveglio e la macchina di {A} non perde un colpo."],
        perde: ["Il cuscino vola dal finestrino, fa «prrr» in aria e atterra nell'erba alta: {A} lo dà per perso."],
        ferito: ["Il cuscino si gonfia sotto il pilota, che sbatte il casco sul tetto: la macchina di {A} si ammacca."],
        male: ["Il cuscino finisce sotto il pedale del gas: la macchina di {A} non frena e va nel parcheggio."]
      } },
    "Orologio a Cucù": { tag: "rp",
      acquazzone: {
        ok: ["Il cucù esce a ogni pozza profonda, il pilota di {A} impara il segnale e frena al momento giusto.",
          "A metà temporale il cucù canta l'ora della pappa: il pilota ride, si rilassa e {A} tiene la posizione."],
        perde: ["L'acqua entra negli ingranaggi e il cucù si blocca a metà «cu»: il box di {A} lo leva."],
        ferito: ["Il cucù sbuca all'improvviso e pizzica il pilota in curva: la macchina di {A} tocca il muro col muso."],
        male: ["L'uccellino esce, si bagna e si rifiuta di rientrare: il pilota di {A} lo insegue fino in fondo al prato."]
      },
      rettilineo: {
        ok: ["Il cucù canta in rettilineo, il rivale si gira stupito e la macchina di {A} gli passa avanti.",
          "Il cucù batte il tempo, il pilota cambia marcia sul rintocco e {A} vede i tempi scendere."],
        perde: ["Una cunetta sfascia l'orologio e il cucù vola libero nel cielo: {A} non lo rivedrà."],
        ferito: ["L'orologio pesante si stacca e sfonda il sedile: la macchina di {A} si siede di traverso."],
        male: ["Il cucù canta così forte che il pilota lo scambia per la fine della gara: parcheggia, e {A} perde la gara."]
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
    "Specialista dei Freni": { tag: "",
      pitstop: {
        ok: ["Dischi roventi ai box: lo specialista ci soffia come sulla minestra e l'auto di {A} riparte sana.",
          "Lo specialista dei freni ferma l'auto di {A} sul segno al millimetro: ruote cambiate senza fare un passo. ¦ Mira."],
        scappa: ["Il box dice «oggi si va senza frenare»: lo specialista si offende, saluta {A} e torna alle funivie."],
        ferito: ["Lo specialista prova i freni nuovi così bene che il cric salta: l'auto di {A} riparte col fondo graffiato."],
        male: ["Lo specialista monta i freni al contrario: l'auto di {A} non si stacca più dal box. La gara finisce lì."]
      },
      guasto: {
        ok: ["Fischio in curva: dal tono lo specialista capisce che è un sassolino nel disco. L'auto di {A} canta giusto.",
          "Spia dei freni: «Pompa tre volte», dice lo specialista. Si spegne, e al muretto {A} conta. ¦ Uno, due, tre."],
        scappa: ["«Frenate troppo forte, guarda che fumo!», sbuffa lo specialista, e lascia {A} per andare dai camion."],
        ferito: ["Pedale molle: lo specialista dice di frenare strisciando sul muretto. L'auto di {A} perde uno specchietto."],
        male: ["Per sicurezza lo specialista stringe tutto: ai box le ruote di {A} non girano più. Fine gara."]
      } },
    "Esperta di Aerodinamica": { tag: "",
      pitstop: {
        ok: ["Sosta col vento contro: l'esperta si bagna il dito, ritocca l'ala e l'auto di {A} fila via come nuova.",
          "L'esperta dice ai meccanici di accucciarsi a freccia: l'aria li scavalca e la sosta di {A} è un soffio. ¦ Fisica."],
        scappa: ["L'esperta vede passare un aquilone perfetto, lascia la sosta di {A} e lo segue finché sta in cielo."],
        ferito: ["L'esperta aggiunge un'aletta all'ultimo secondo: si stacca, e l'auto di {A} riparte con l'ala che sventola."],
        male: ["«Senza cofano è più filante!» L'esperta lo toglie, il motore si riempie di foglie e la gara di {A} finisce."]
      },
      guasto: {
        ok: ["Sibilo in macchina: l'esperta capisce che è una busta impigliata nell'ala. Tolta, l'auto di {A} vola.",
          "La macchina di {A} vibra: l'esperta disegna due frecce, sposta un peso e la vibrazione smette."],
        scappa: ["Il rumore non c'entra con l'aria: l'esperta sbadiglia, molla il box di {A} e va a studiare i gabbiani."],
        ferito: ["Per l'esperta il fumo fa «una bellissima scia»: intanto si scrosta mezzo cofano dell'auto di {A}."],
        male: ["L'esperta apre tutte le alette per «dare aria» al motore: l'auto di {A} si impenna sul cordolo e si pianta."]
      } },
    "Controllore di Volo": { tag: "",
      pitstop: {
        ok: ["Con due palette arancioni il controllore parcheggia l'auto di {A} al centimetro: sosta liscia, tutto a posto.",
          "«Autorizzati al decollo!» Il controllore aspetta il varco nel traffico ai box e l'auto di {A} esce davanti. ¦ Roger."],
        scappa: ["Sente un aereo sopra la pista, il controllore non resiste e va ad accompagnarlo: il box di {A} resta senza."],
        ferito: ["Il controllore agita le palette per scacciare una mosca: l'auto di {A} obbedisce e gratta il muretto."],
        male: ["«Nebbia, si resta a terra», decide il controllore sotto il sole: l'auto di {A} non esce più dai box."]
      },
      guasto: {
        ok: ["Spia accesa: con voce calmissima il controllore detta cosa premere, e la macchina di {A} è salva.",
          "Ronzio in radio: è il microfono che sfrega sul casco. Il controllore lo sposta e {A} ci sente."],
        scappa: ["«Fumo a bordo? Emergenza vera!» Il controllore chiama la torre e abbandona {A} per l'aeroporto."],
        ferito: ["Il controllore ordina atterraggio d'emergenza sull'erba: l'auto di {A} rientra col musetto ammaccato."],
        male: ["Il controllore mette l'auto di {A} in attesa e la fa girare in tondo: la benzina finisce al nono giro."]
      } },
    "Artificiere": { tag: "r",
      pitstop: {
        ok: ["Il dado non viene: l'artificiere suda, taglia il filo giusto e la ruota salta via. L'auto di {A} è pronta.",
          "L'artificiere rifornisce col respiro trattenuto, neanche una goccia fuori: l'auto di {A} riparte perfetta. ¦ Disinnescata."],
        scappa: ["Uno stappa una bibita accanto a lui: l'artificiere si butta a terra, poi lascia {A} per un lavoro più calmo."],
        ferito: ["«Tutti giù!» L'artificiere fa saltare il tappo della benzina: ammaccato il fianco dell'auto di {A}."],
        male: ["Nastro giallo attorno all'auto di {A}: l'artificiere non fa avvicinare nessuno e la gara è finita."]
      },
      guasto: {
        ok: ["«Tic tac» dal cofano: l'artificiere sfila una sveglia dimenticata, e al muretto {A} riprende fiato.",
          "Fumo dal motore: «Filo rosso! No, blu!», dice l'artificiere. La spia si spegne e al muretto {A} sorride."],
        scappa: ["«Qui non esplode niente», sbuffa l'artificiere davanti al fumo, e si congeda da {A} per noia."],
        ferito: ["Rumore ai box: l'artificiere lo zittisce con un petardo, e parte un pezzo di fiancata dell'auto di {A}."],
        male: ["Per stare tranquilli l'artificiere taglia ogni filo: l'auto di {A} diventa un soprammobile."]
      } },
    "Meccanica dei Traghetti": { tag: "",
      pitstop: {
        ok: ["La meccanica dei traghetti lancia una cima, fa attraccare l'auto di {A} e cambia tutto in un batter d'occhio.",
          "Abituata alle onde, la meccanica stringe i bulloni di {A} senza tremare: la macchina salpa come nuova. ¦ Buon viaggio."],
        scappa: ["Sirena del porto: la meccanica saluta col fazzoletto il box di {A} e corre al traghetto delle cinque."],
        ferito: ["La meccanica getta l'ancora per tenere ferma l'auto: quella di {A} riparte trascinando un pezzo di fondo."],
        male: ["La meccanica ci mette olio da nave, denso come miele: il motore di {A} ci affoga dentro e la gara finisce."]
      },
      guasto: {
        ok: ["Fumo nero: «È una tenuta, l'ho fatto col mare forza nove». Un panno, una fascetta, e l'auto di {A} fila.",
          "Gorgoglio nel motore: «Svuotate la sentina!» Era acqua nel filtro, e la macchina di {A} torna in rotta."],
        scappa: ["«Così piccolo il motore? Non mi ci diverto». La meccanica riprende la cassetta e lascia {A} per le navi."],
        ferito: ["Spia accesa: la meccanica la martella come un bullone arrugginito e buca il cruscotto dell'auto di {A}."],
        male: ["La meccanica ordina «macchine indietro tutta»: l'auto di {A} esce di pista in retromarcia e si incaglia."]
      } },
    "Tecnico delle Montagne Russe": { tag: "",
      pitstop: {
        ok: ["Il tecnico attacca il cric a una catena da giostra: l'auto di {A} sale in un attimo e le gomme son nuove.",
          "«Sbarre abbassate?» Il tecnico controlla la cintura di chi guida, poi via: l'auto di {A} esce a posto. ¦ Si parte."],
        scappa: ["Niente giro della morte in pista: il tecnico ci resta male e pianta la sosta di {A} per il luna park."],
        ferito: ["Il tecnico spinge fuori l'auto di {A} come un vagoncino: salta sul dosso e perde un pezzo di muso."],
        male: ["Il tecnico vuole il brivido e spinge la macchina vuota di {A} giù per la discesa: siepe, e addio gara."]
      },
      guasto: {
        ok: ["Scricchiolio: il tecnico riconosce il bullone lento delle giostre, lo stringe e l'auto di {A} tace.",
          "Il tecnico sente «cla-cla-cla» e riconosce la catena: la tende, la macchina di {A} tace e va liscia. ¦ Come in salita."],
        scappa: ["«Fumo così solo nel castello degli orrori!» Il tecnico ci va a lavorare e il box di {A} resta orfano."],
        ferito: ["Il tecnico dice solo «tenete le mani dentro»: in curva l'auto di {A} perde un pezzo di fiancata."],
        male: ["Il tecnico prova sull'auto di {A} il freno d'emergenza delle giostre: resta inchiodata, gara finita."]
      } },
    "Programmatrice": { tag: "",
      pitstop: {
        ok: ["La programmatrice ha scritto la sosta in dieci righe: ognuno legge la sua e l'auto di {A} esce perfetta.",
          "Il computer della pompa si impalla: la programmatrice lo spegne, lo riaccende e il pieno di {A} arriva. ¦ Classico."],
        scappa: ["La programmatrice riceve un messaggio: c'è un bug in una lavatrice. Saluta {A} col portatile e va."],
        ferito: ["La programmatrice prova «la sosta automatica»: il cric scende a metà, e {A} riparte col fondo grattato."],
        male: ["La programmatrice aggiorna il software dell'auto di {A}: fermo al due per cento, la gara finisce prima."]
      },
      guasto: {
        ok: ["Spia gialla: la programmatrice cerca il codice d'errore, digita tre parole e il motore di {A} fa le fusa.",
          "«Spento e riacceso?» Alla sosta la programmatrice lo fa fare e la spia tace: {A} ringrazia. ¦ Sempre."],
        scappa: ["Il rumore è di ferro, niente da programmare: lei posa il portatile, saluta {A} e va a fare videogiochi."],
        ferito: ["La programmatrice sistema un errore e ne crea tre: l'auto di {A} va avanti coi tergicristalli impazziti."],
        male: ["La programmatrice cancella una riga «inutile»: era quella che faceva andare il motore di {A}. Fine gara."]
      } },
    "Inventrice con Trenta Brevetti": { tag: "",
      pitstop: {
        ok: ["Col brevetto dodici, un braccio a quattro chiavi, l'inventrice cambia le gomme di {A} in un soffio.",
          "Con il suo imbuto a molla l'inventrice versa la benzina di {A} in un istante e non ne perde una goccia. ¦ Brevetto 7."],
        scappa: ["All'inventrice viene l'idea del secolo: un tostapane a pedali. Molla la sosta di {A} e corre a brevettarlo."],
        ferito: ["L'inventrice prova il suo lava-casco a motore proprio in sosta: parte e riga la fiancata di {A}."],
        male: ["L'inventrice collauda il sollevatore a razzo: l'auto di {A} finisce sul tetto dei box e ci resta."]
      },
      guasto: {
        ok: ["Fumo dal cofano: l'inventrice apre il ventaglio a manovella, lo caccia via e l'auto di {A} va.",
          "La portiera cigola: l'inventrice ci mette l'olio in penna brevettato, e sull'auto di {A} torna la pace."],
        scappa: ["Davanti alla spia l'inventrice sospira: «Non c'è niente da inventare». Lascia {A} e va a fare un ombrello."],
        ferito: ["L'inventrice monta il suo fischietto anti-guasto: fa paura agli uccelli e scolla il paraurti di {A}."],
        male: ["L'inventrice monta un tubo ancora in prova: il motore di {A} fa solo bolle di sapone. Gara finita."]
      } },
    "Gruista del Porto": { tag: "",
      pitstop: {
        ok: ["Il gruista alza l'auto di {A} con un dito sulla leva, i meccanici passano sotto: gomme nuove in un lampo.",
          "Con la gru il gruista posa le gomme giuste davanti a ognuno, senza sbagliare: la sosta di {A} è pulita. ¦ Container."],
        scappa: ["Arriva una nave piena di banane: il gruista saluta il box di {A} e torna al molo, che non aspetta."],
        ferito: ["Il gruista aggancia l'alettone per sollevare l'auto di {A}: l'ala si piega a metà."],
        male: ["Il gruista deposita l'auto di {A} in mezzo ai container del porto, per errore. La gara finisce al molo."]
      },
      guasto: {
        ok: ["Dalla gru il gruista vede quale tubo fuma e lo urla alla radio: la macchina di {A} è fuori dai guai.",
          "Qualcosa sbatte sotto la macchina di {A}: il gruista la alza piano, sfila un cono arancione e la rimette giù."],
        scappa: ["Il guasto è piccolo e il gruista non lo vede neanche: «Chiamatemi per cose grosse». Lascia {A} per il porto."],
        ferito: ["Il gruista usa il gancio per tastare il motore: trova il rumore e strappa mezzo cofano all'auto di {A}."],
        male: ["Il gruista appende in aria l'auto di {A} per guardarla e va in pausa pranzo. La gara è andata."]
      } },
    "Ex Capo dei Box": { tag: "",
      pitstop: {
        ok: ["L'ex capo alza un sopracciglio: i meccanici di {A} scattano tutti insieme, come ai vecchi tempi. Sosta d'oro.",
          "L'ex capo dei box ha già pronte le gomme giuste: «Ho guardato il cielo». L'auto di {A} riparte liscia."],
        scappa: ["L'ex capo ricorda perché aveva smesso: troppo stress. Posa le cuffie di {A} e torna alle sue rose."],
        ferito: ["«Ai miei tempi si faceva così», e l'ex capo toglie il cric troppo presto: graffiato il fondo di {A}."],
        male: ["L'ex capo chiama i meccanici coi nomi di dieci anni fa: nessuno risponde e l'auto di {A} non riparte."]
      },
      guasto: {
        ok: ["Spia rossa: l'ex capo non guarda neanche i dati, dà un colpetto al cruscotto e il problema di {A} passa.",
          "L'ex capo annusa l'aria: «Plastica». Un sacchetto sul radiatore, lo tolgono, e il motore di {A} respira. ¦ Naso."],
        scappa: ["«Questo rumore mi fa venire i brividi», dice l'ex capo, e lascia {A} per andare a pescare."],
        ferito: ["L'ex capo dice di ignorare il rumore: aveva ragione a metà, e l'auto di {A} arriva senza uno specchietto."],
        male: ["Nessuno dà retta all'ex capo sul fumo: offeso spegne tutto, e la corsa di {A} finisce ai box."]
      } },
    "Liutaio": { tag: "s",
      pitstop: {
        ok: ["Il liutaio rimette l'ala con pennellino e colla da violino: l'auto di {A} riparte come nuova.",
          "Il liutaio tende i bulloni uno per uno e ascolta: tutti in tono. La macchina di {A} esce accordata. ¦ Un la."],
        scappa: ["Lo chiamano per un violoncello del Settecento: il liutaio si inchina al box di {A} e corre via."],
        ferito: ["Il liutaio lucida la fiancata a occhi chiusi e scolla il paraurti: l'auto di {A} riparte senza."],
        male: ["Il liutaio vuole far stagionare la benzina di {A} sei mesi, «come il legno». La gara non aspetta."]
      },
      guasto: {
        ok: ["«Vite in si bemolle», dice il liutaio al motore stonato. La stringono e {A} batte il tempo.",
          "Cruscotto che trema: il liutaio ci infila un pezzetto di sughero e la macchina di {A} smette di vibrare."],
        scappa: ["Il liutaio ascolta il rumore: «Irrecuperabile, è stonato dalla nascita». Saluta {A} e va via."],
        ferito: ["Il liutaio incolla il tubo col mastice da mandolino: tiene il motore ma l'auto di {A} perde un pannello."],
        male: ["Il liutaio smonta il motore per lucidare ogni pezzo come un archetto: l'auto di {A} resta un puzzle."]
      } },
    "Esperta di Sospensioni": { tag: "",
      pitstop: {
        ok: ["L'esperta spinge giù un angolo dell'auto, conta i rimbalzi, gira una vite: {A} vede ripartire un gioiello.",
          "L'esperta saltella sul muso dell'auto di {A}, sente la molla pigra e la sveglia con mezzo giro di chiave."],
        scappa: ["Un rivenditore di materassi la chiama per testare le molle: l'esperta saluta {A} e va a saltare sui letti."],
        ferito: ["Per provare le molle l'esperta abbassa troppo l'auto di {A}: al primo dosso il fondo si gratta tutto."],
        male: ["L'esperta monta molle da canguro: la macchina di {A} rimbalza fuori pista e atterra nella ghiaia. ¦ Boing."]
      },
      guasto: {
        ok: ["«Sento un cigolio dietro a destra», dice l'esperta: un dado stretto in tempo e {A} continua senza intoppi.",
          "La macchina di {A} saltella in rettilineo: l'esperta fa abbassare una leva e i balzi finiscono."],
        scappa: ["Il rumore è la sedia del muretto, non l'auto: l'esperta, offesa, lascia la scuderia di {A} col suo metro."],
        ferito: ["L'esperta manda l'auto di {A} sul cordolo per sbloccare la molla: la molla si sblocca, l'ala si spezza."],
        male: ["Una molla salta come un tappo: l'esperta allarga le braccia, l'auto di {A} si siede a terra e non riparte."]
      } },
    "Cronometrista Olimpico": { tag: "",
      pitstop: {
        ok: ["Il cronometrista urla i decimi uno per uno: i meccanici di {A} accelerano e chiudono la sosta in un lampo.",
          "Il cronometrista nota che il cric perde tempo da sempre: lo cambia al volo e {A} guadagna due posizioni."],
        scappa: ["Arriva la finale dei cento metri: il cronometrista chiude il cronometro e lascia il muretto di {A} di corsa."],
        ferito: ["«Falsa partenza!», grida il cronometrista: chi guida inchioda e l'auto di {A} si graffia contro il muretto."],
        male: ["Il cronometrista pretende di rifare la sosta per un centesimo: l'auto di {A} non esce più dal box."]
      },
      guasto: {
        ok: ["Col cronometro in mano sente che il motore batte in ritardo: una candela nuova e {A} rimonta subito.",
          "«Il rumore torna ogni due secondi e mezzo: è la ruota.» Un sasso tolto, e il motore di {A} canta."],
        scappa: ["Il guasto dura più di una maratona: il cronometrista restituisce le cuffie a {A} e va in pensione."],
        ferito: ["Il cronometrista misura il fumo invece di spegnerlo: a {A} resta un cofano annerito come una padella."],
        male: ["«Voglio altri dati», dice calmo: il motore di {A} muore in rettilineo mentre lui prende nota."]
      } },
    "Meccanico di Aerei": { tag: "",
      pitstop: {
        ok: ["Il meccanico di aerei ispeziona l'auto di {A} con la torcia, come prima di un volo: scova un bullone molle.",
          "«Cabina pronta al decollo!» Il meccanico alza il pollice, le ruote sono nuove e {A} parte come un jet."],
        scappa: ["Sente un rombo nel cielo, si commuove e va all'aeroporto: la squadra di {A} perde il suo meccanico."],
        ferito: ["Il meccanico monta un'ala da aeroplano al posto di quella vera: l'auto di {A} perde mezzo pezzo in curva."],
        male: ["«Senza tutti i controlli non si decolla!» Compila moduli per un'ora e la gara di {A} finisce in officina."]
      },
      guasto: {
        ok: ["«È il carrello!» Voleva dire una ruota lenta: la stringono in tempo e la macchina di {A} resta intera.",
          "Si accende una spia: il meccanico la legge come il cruscotto di un aereo, spegne un interruttore e {A} vola."],
        scappa: ["Il motore di {A} fuma e il meccanico, per abitudine, indica le uscite di sicurezza e se ne va."],
        ferito: ["Sgancia peso come su un aereo: il parafango di {A} finisce nell'erba."],
        male: ["«Atterraggio di emergenza!», ordina: la macchina di {A} frena nel prato e non riparte mai più."]
      } },
    "Tecnica delle Turbine": { tag: "",
      pitstop: {
        ok: ["La tecnica soffia via la polvere dal radiatore col suo ventilatore gigante e {A} riparte col motore fresco.",
          "La tecnica gira ogni ruota nuova con un dito per controllarla: perfette come pale, e {A} torna in pista."],
        scappa: ["Fuori c'è una pala eolica che gira male: la tecnica molla il box di {A} e ci si arrampica."],
        ferito: ["Il suo soffiatore gigante parte a tutta: l'ala della macchina di {A} vola in tribuna."],
        male: ["La tecnica attacca una ventola gigante al motore: l'auto di {A} si scoperchia in pieno rettilineo."]
      },
      guasto: {
        ok: ["«Il sibilo viene dal turbo!» Infila la mano, stringe una fascetta e {A} torna a fischiare di velocità.",
          "Il fumo non la spaventa: la tecnica indica un tubo staccato, lo rimettono e {A} riprende il passo."],
        scappa: ["La turbina è una sola e piccola: la tecnica si annoia e lascia {A} per una diga piena di pale."],
        ferito: ["Fa girare il motore al massimo per capire il guasto: il tubo di scarico di {A} si stacca e striscia."],
        male: ["«Spingete, è la turbina che si sveglia!» Scoppia invece: la gara di {A} si chiude tra i coriandoli neri."]
      } },
    "Capitana dei Vigili del Fuoco": { tag: "r",
      pitstop: {
        ok: ["«Uno, due, fuori!» La capitana organizza la sosta come un'evacuazione: la squadra di {A} vola.",
          "Il cric si incastra: la capitana alza l'auto a braccia con due colleghi. La macchina di {A} riparte."],
        scappa: ["Suona la sirena in paese: la capitana si cala dal palo, sale sull'autobotte e molla il box di {A} vuoto."],
        ferito: ["La capitana annaffia i freni caldi con l'idrante: il getto piega l'ala dell'auto di {A} in due."],
        male: ["Vede un filo di fumo dal cofano e riempie di schiuma il motore: la macchina di {A} resta lì, bianca."]
      },
      guasto: {
        ok: ["Fiammella dietro il cofano: la capitana la spegne con un panno bagnato prima che {A} finisca di urlare.",
          "«Calma! È solo vapore.» La capitana fa rabboccare l'acqua, chiude il tappo e {A} torna in corsa."],
        scappa: ["Un gatto è salito su un albero: la capitana prende la scala, saluta {A} e non si volta più."],
        ferito: ["Per arrivare al motore la capitana usa l'ascia: la macchina di {A} perde mezzo cofano."],
        male: ["«Evacuare il veicolo!», tuona: chi guida scende, e la gara di {A} finisce in piazzola."]
      } },
    "Ingegnere dei Ponti": { tag: "s",
      pitstop: {
        ok: ["L'ingegnere dei ponti piazza il cric al millimetro: le ruote nuove di {A} salgono tutte insieme.",
          "Il telaio di {A} pende di un soffio: lui aggiunge un rinforzo da viadotto e la macchina va come un treno."],
        scappa: ["L'ingegnere molla il muretto di {A}: in città si apre il cantiere del ponte nuovo e lui ha i disegni."],
        ferito: ["Aggiunge un rinforzo così pesante che la macchina di {A} tocca terra e perde un pezzo di fondo."],
        male: ["«Prima il collaudo!» L'ingegnere vieta di ripartire senza firma e la gara di {A} si chiude nel box."]
      },
      guasto: {
        ok: ["«Vibra come un ponte col vento.» Un peso sulla ruota e la macchina di {A} smette di tremare.",
          "L'ingegnere disegna il guasto su un tovagliolo e trova il pezzo allentato: lo stringono e {A} va avanti."],
        scappa: ["Il motore non ha campate né piloni: l'ingegnere dice che non è il suo campo e pianta {A} lì."],
        ferito: ["Puntella lo scarico con una trave di legno, che a metà curva vola via con lo specchietto di {A}."],
        male: ["Fa i calcoli di carico per venti minuti mentre il motore di {A} fuma: quando finisce, è spento da un pezzo."]
      } },
    "Meccanica di Moto da Gara": { tag: "",
      pitstop: {
        ok: ["Per la meccanica di moto due ruote sono un attimo: quattro sono due attimi, e {A} schizza fuori dal box.",
          "Si piega sotto l'auto come in curva, sistema il freno col gomito a terra e {A} riparte di slancio."],
        scappa: ["Un campione in moto le strizza l'occhio dal box accanto: la meccanica saluta {A} e sale in sella."],
        ferito: ["Abituata a due ruote, stringe solo quelle davanti: una dietro balla e gratta la fiancata di {A} in curva."],
        male: ["«Impennata in uscita!», consiglia: chi guida ci prova in macchina e l'auto di {A} finisce a ruote all'aria."]
      },
      guasto: {
        ok: ["Sente il motore un istante: «Candela!». La sostituisce a occhi chiusi e {A} torna a ruggire.",
          "Catena no, qui c'è la cinghia: ride, la tende con un colpo di chiave e l'auto di {A} ringrazia."],
        scappa: ["«Quattro ruote? Che noia.» La meccanica si mette il casco e abbandona la scuderia di {A} in moto."],
        ferito: ["Fa piegare la macchina in curva per scrollare il guasto: l'auto di {A} lascia uno specchietto sull'asfalto."],
        male: ["Regola il motore da moto: gira così alto che scoppia un pistone e {A} saluta il Gran Premio."]
      } },
    "Esperto di Carburanti": { tag: "",
      pitstop: {
        ok: ["L'esperto dosa la benzina al cucchiaino: la macchina di {A} riparte leggera, con la scorta giusta.",
          "«Questa miscela è la mia ricetta segreta!» La versa con l'imbuto e la macchina di {A} scatta avanti."],
        scappa: ["C'è il pieno scontato oltre la curva: l'esperto va a studiarlo e il box di {A} non lo vede più."],
        ferito: ["Mette una benzina così potente che dallo scarico esce una fiammata: il paraurti di {A} si scioglie."],
        male: ["Riempie il serbatoio di un carburante sperimentale alla fragola: il motore di {A} si ingolfa e muore."]
      },
      guasto: {
        ok: ["«Tossisce? Ha sete di benzina buona.» Un cambio di mappa alla radio e {A} torna a tirare.",
          "L'esperto annusa il serbatoio e capisce che dentro c'è acqua: filtro nuovo, e {A} riparte."],
        scappa: ["Il guasto è elettrico e non c'entra la benzina: l'esperto si offende e lascia {A} al suo destino."],
        ferito: ["Per la spia consiglia di correre in folle: il motore raschia e la marmitta di {A} si spacca."],
        male: ["Ordina di risparmiare benzina: chi guida va così piano che per {A} arriva la bandiera nera."]
      } },
    "Neurochirurga": { tag: "s",
      pitstop: {
        ok: ["La neurochirurga avvita il bullone con la mano più ferma del mondo: {A} esce senza un secondo perso.",
          "Cambia un filo sottile come un capello mentre gli altri cambiano le gomme: la macchina di {A} è perfetta."],
        scappa: ["Il cercapersone suona: la neurochirurga si toglie la tuta, saluta {A} e torna in sala operatoria."],
        ferito: ["La neurochirurga opera un bullone con tanta calma che il cric si stanca e cede: {A} ha il muso ammaccato."],
        male: ["«Bisturi!», chiede, e nessuno l'ha: aspetta che arrivi dall'ospedale mentre per {A} arriva la squalifica."]
      },
      guasto: {
        ok: ["La neurochirurga apre il cruscotto, ricuce il filo e sulla macchina di {A} le luci tornano tutte.",
          "Alla radio fa domande da visita medica: «Dove fa male?». Scova il freno bloccato e {A} respira."],
        scappa: ["«Questo motore non ha un cervello», sospira, e lascia il muretto di {A} per cercarne uno."],
        ferito: ["Fa un'incisione precisa sul cofano per guardare dentro: l'auto di {A} resta con un bel taglio."],
        male: ["«Intervento di quattro ore.» Addormenta il motore con la chiave inglese e {A} non lo sveglia più."]
      } },
    "Costruttrice di Robot": { tag: "r",
      pitstop: {
        ok: ["Il suo robot alza l'auto, cambia quattro ruote e fa pure il saluto: {A} esce tra gli applausi.",
          "La costruttrice preme un bottone e un braccio di metallo pulisce il parabrezza a {A} in mezzo secondo."],
        scappa: ["Il robot scappa verso il paddock e lei gli corre dietro: a {A} non resta più nessuno ai box."],
        ferito: ["Il robot scambia l'ala per un coperchio e la svita: l'auto di {A} riparte sbilenca."],
        male: ["Il robot impazzisce e smonta l'auto di {A} pezzo per pezzo, in ordine alfabetico. Si va a casa."]
      },
      guasto: {
        ok: ["Un robottino grande come un topo entra nel motore, riattacca il tubo e {A} non crede ai suoi occhi.",
          "Il computer della costruttrice legge la spia e detta la soluzione in tempo: {A} continua a correre."],
        scappa: ["Il robot chiede le ferie e lei lo accompagna al mare: {A} resta a guardare il cofano fumante."],
        ferito: ["Il robot dà una martellata alla spia rossa: si spegne, ma l'auto di {A} ha il cruscotto a pezzi."],
        male: ["Il robot stacca la batteria «per riavviare» e la inghiotte: il motore di {A} non si accende più."]
      } },
    "Capo dell'Elisoccorso": { tag: "r",
      pitstop: {
        ok: ["Il capo dell'elisoccorso urla «Tre minuti? Tre secondi!»: i meccanici di {A} si muovono come in volo.",
          "L'elicottero sventola il box e asciuga l'asfalto: le gomme nuove di {A} fanno presa subito."],
        scappa: ["C'è un escursionista bloccato in cima: il capo sale sull'elicottero e il muretto di {A} resta vuoto."],
        ferito: ["L'elicottero scende troppo basso sui box: il vento strappa uno sportello dell'auto di {A} e se lo porta."],
        male: ["Imbraga la macchina di {A} e la porta in cielo per precauzione: squalifica, e addio gara."]
      },
      guasto: {
        ok: ["Dall'alto vede una fascetta penzolare: la indica col megafono, la stringono e {A} non perde un metro.",
          "«Respirate tutti!» Il capo calma il muretto, ragiona e trova il fusibile: il motore di {A} riparte."],
        scappa: ["Il guasto non è un'emergenza vera: il capo sbuffa, riprende il casco e saluta {A} dal cielo."],
        ferito: ["Cala una fune per sollevare il cofano fumante e si porta via anche l'antenna di {A}."],
        male: ["Fa sdraiare chi guida sulla barella per sicurezza: la macchina di {A} resta a motore spento in pista."]
      } },
    "Vecchia Volpe dei Box": { tag: "",
      pitstop: {
        ok: ["La volpe mastica lo stuzzicadenti, guarda il cielo e sceglie le gomme giuste: {A} indovina il meteo.",
          "«Ragazzi, si fa come nel '78.» Nessuno sa cosa sia, ma la sosta di {A} fila via come l'olio."],
        scappa: ["La vecchia volpe sente profumo di lasagne e va a pranzo: a {A} restano i cric."],
        ferito: ["Fissa l'ala col nastro «come una volta»: alla prima curva si scolla e graffia il muso di {A}."],
        male: ["«Il trucco del vecchio dritto»: toglie i freni per alleggerire e l'auto di {A} si spalma nella ghiaia."]
      },
      guasto: {
        ok: ["La volpe fa solo «mmh», dà un calcio al punto giusto e il motore di {A} smette di lamentarsi.",
          "Al rumore strano si mette l'orecchio sul cofano: «È la marmitta, stringi lì». {A} non perde un colpo."],
        scappa: ["«Ai miei tempi le spie non c'erano», brontola la volpe, che torna in pensione senza dire ciao a {A}."],
        ferito: ["Tappa il buco del radiatore con la gomma da masticare: l'auto di {A} va, ma il muso si fonde un po'."],
        male: ["«Spingi, che si riprende!», dice sicuro. Non si riprende: {A} va a casa col carro attrezzi."]
      } },
    "Meccanico dei Trattori": { tag: "",
      pitstop: {
        ok: ["Alza l'auto a mano come una balla di fieno mentre gli altri montano le gomme: {A} guadagna secondi.",
          "Unge le ruote con il grasso del trattore e quelle girano così bene che {A} scappa via."],
        scappa: ["Comincia la mietitura: il meccanico mette il cappello di paglia, saluta {A} e torna ai campi."],
        ferito: ["Stringe i bulloni con la chiave da aratro: un cerchione si crepa e l'auto di {A} va zoppa."],
        male: ["Monta le ruote del trattore sulla macchina di {A}: bellissime, altissime, vietate. Bandiera nera."]
      },
      guasto: {
        ok: ["«Sputacchia come la mia mietitrebbia!» Un colpo di fiato sul filtro e la macchina di {A} canta.",
          "Lega il tubo ballerino col fil di ferro, come sul trattore: regge fino al traguardo e {A} resta in gara."],
        scappa: ["Il suo trattore ha parcheggiato in divieto: corre a spostarlo e {A} non lo rivede."],
        ferito: ["Per sbloccare il cambio dà un colpo di mazza: la fiancata dell'auto di {A} si piega."],
        male: ["Aggancia la macchina al trattore per farla partire: la tira così forte che {A} resta col solo muso."]
      } },
    "Esperta di Pneumatici": { tag: "",
      pitstop: {
        ok: ["L'esperta di pneumatici accarezza le gomme, ne scarta una bucata e {A} si salva da una figuraccia.",
          "Sceglie le gomme giuste annusando l'asfalto: la macchina di {A} incolla le curve come una ventosa."],
        scappa: ["Un bambino in tribuna ha la bici a terra: l'esperta corre ad aiutarlo e a {A} non torna più."],
        ferito: ["Vuole gomme così calde che una si scolla in pista e sbatte contro il parafango di {A}, che si piega."],
        male: ["Rimanda indietro tutte le gomme per un graffietto: l'auto di {A} riparte sui cerchi, o meglio non riparte."]
      },
      guasto: {
        ok: ["«Il rumore è una vite nel battistrada.» La toglie con le unghie, gonfia e la macchina di {A} fila sicura.",
          "L'esperta guarda il consumo, sgonfia un filo le gomme e la macchina di {A} smette di sculettare."],
        scappa: ["«Non è la gomma? Non mi riguarda!» L'esperta offesa molla il muretto di {A} con la borsa in spalla."],
        ferito: ["Gonfia troppo la ruota, che scoppia: il copricerchio vola via e il parafango di {A} si ammacca."],
        male: ["Cambia le gomme anche se brucia il motore: a gomme nuove, la macchina di {A} non si accende."]
      } },
    "Regista Televisivo": { tag: "r",
      pitstop: {
        ok: ["«Azione!» Il regista dirige i meccanici come attori: tutti al loro posto e {A} esce in una sola ripresa.",
          "Sui monitor il regista vede un bullone molle che nessuno aveva notato: lo stringono e {A} riparte."],
        scappa: ["Gli propongono un programma di cucina: il regista si toglie le cuffie e lascia {A} in diretta."],
        ferito: ["Fa rifare la partenza dal box per una luce migliore: l'auto di {A} si graffia facendo retromarcia."],
        male: ["«Stop! Si ripete!» Fa tornare indietro l'auto di {A} tre volte: scade il tempo e la gara è chiusa."]
      },
      guasto: {
        ok: ["Rivede il fumo al replay, scopre un cartone sul radiatore: tolto quello, {A} torna a correre.",
          "Il regista zooma con la telecamera sulla ruota: c'è un sacchetto impigliato. Via, e {A} accelera."],
        scappa: ["Il guasto non fa ascolti: il regista si gira verso un altro box e {A} rimane senza regia."],
        ferito: ["Chiede fumo più scenico e tiene l'auto in moto col cofano aperto: il cofano di {A} vola via."],
        male: ["Vuole un finale drammatico e consiglia di spegnere il motore: non riparte più e {A} va a casa."]
      } },
    "Tecnica delle Dighe": { tag: "s",
      pitstop: {
        ok: ["La tecnica rabbocca senza perdere una goccia e la macchina di {A} riparte col pieno.",
          "Controlla la tenuta di ogni tappo come una paratia: nessuna perdita e la macchina di {A} tira."],
        scappa: ["Fuori piove a catinelle: la tecnica pensa alla sua diga, saluta {A} e corre al bacino."],
        ferito: ["Apre il tappo del radiatore di colpo, come una paratoia: il getto piega il cofano di {A} a metà."],
        male: ["Sigilla ogni buco, anche lo scarico: il motore di {A} non respira più e si spegne."]
      },
      guasto: {
        ok: ["«C'è una perdita!» La tecnica tappa la crepa del tubo con un dito e nastro: {A} tiene il ritmo.",
          "Legge le gocce sull'asfalto, risale al manicotto allentato e la macchina di {A} non si scalda più."],
        scappa: ["Un'auto che fuma è troppo piccola per lei: la tecnica torna alle sue dighe e a {A} resta il fumo."],
        ferito: ["Butta un secchio d'acqua sul motore rovente: il vetro dell'auto di {A} si crepa."],
        male: ["Apre il serbatoio per svuotare la pressione: la benzina scorre via e {A} resta a secco in pista."]
      } },
    "Fonica dal Grande Orecchio": { tag: "s",
      pitstop: {
        ok: ["Tra le urla la fonica sente un fischio: una ruota di {A} non è chiusa, la stringono in tempo.",
          "La fonica dà il tempo col battito delle mani e la squadra di {A} chiude la sosta a tempo di musica."],
        scappa: ["Un cantante famoso cerca una fonica: lei prende le cuffie, parte in tournée e {A} resta senza."],
        ferito: ["Chiede silenzio assoluto, il cric cade per lo spavento e l'auto di {A} si ammacca sotto."],
        male: ["Vuole sentire il motore senza rumori: fa spegnere tutto e la macchina di {A} non riparte."]
      },
      guasto: {
        ok: ["Alla radio capisce che il rumore è un tappo che balla: un giro e {A} torna a sentire solo il rombo.",
          "Riconosce il «tic» della cinghia a occhi chiusi: la cambiano e il motore di {A} fa solo rombo."],
        scappa: ["Il motore stona e lei non lo regge: si mette i tappi, saluta {A} e se ne va a teatro."],
        ferito: ["Alza il volume in cuffia per sentire meglio: chi guida sobbalza e struscia l'auto di {A} sul muro."],
        male: ["«È solo un do stonato», rassicura. Era il motore rotto: {A} chiama il carro attrezzi."]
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
    "Calzolaio": { tag: "s",
      pitstop: {
        ok: ["Il calzolaio ripara al volo la cintura di chi guida con lesina e spago: l'auto di {A} riparte sicura.",
          "Con la sua spazzola il calzolaio lucida casco e parabrezza: chi guida per {A} ci vede benissimo."],
        scappa: ["Il calzolaio vede le scarpe consumate dei meccanici, ci perde la testa e abbandona la sosta di {A}."],
        ferito: ["Il calzolaio batte un chiodo nel fondo per fissarlo: l'auto di {A} riparte con un buco sotto."],
        male: ["Il calzolaio si porta la ruota sul banchetto per risuolarla: «Torni giovedì». L'auto di {A} resta su tre."]
      },
      guasto: {
        ok: ["Il sedile balla: il calzolaio gli pianta sotto un tacco, e sull'auto di {A} non si muove più niente.",
          "Perde un tubicino: il calzolaio lo cuce con lo spago incerato e il motore di {A} smette di gocciolare. ¦ Punto doppio."],
        scappa: ["«Se non è di cuoio non lo tocco». Il calzolaio riprende il suo sgabello e saluta il box di {A}."],
        ferito: ["Lo specchietto trema: il calzolaio lo incolla con la colla da suole, ma ora quello di {A} guarda il cielo."],
        male: ["Il calzolaio tappa con la colla da scarpe anche il tubo della benzina: il motore di {A} non parte più."]
      } },
    "Vetraio": { tag: "",
      pitstop: {
        ok: ["Il parabrezza è pieno di moscerini: il vetraio lo rifà lucido in tre passate e l'auto di {A} riparte chiara.",
          "Il vetraio porta le gomme con le sue ventose, senza un graffio: sosta perfetta per la squadra di {A}. ¦ Fragile."],
        scappa: ["Si sente un pallone rompere una finestra là fuori: il vetraio afferra il diamante e lascia {A} per il cliente."],
        ferito: ["Il vetraio appoggia la lastra di ricambio sul cofano e scivola: l'auto di {A} riparte con un bel graffio."],
        male: ["Il vetraio monta uno specchio al posto del parabrezza: ai box chi guida si pettina e la gara di {A} muore."]
      },
      guasto: {
        ok: ["Un fischio in cabina: il vetraio riconosce lo spiffero, un filo di mastice e l'auto di {A} tace.",
          "Specchietto appannato: col trucco della saponetta il vetraio lo rende limpido, e {A} applaude dal muretto."],
        scappa: ["Fumo, niente vetri coinvolti: il vetraio alza le spalle, saluta {A} e torna alle vetrine del centro."],
        ferito: ["Il vetraio, cercando il rumore, stacca lo specchietto per guardare meglio: l'auto di {A} va senza."],
        male: ["Il vetraio soffia nel radiatore come in una bolla di vetro: scoppia, e l'auto di {A} non va più."]
      } },
    "Imbianchino": { tag: "",
      pitstop: {
        ok: ["Con due rulli l'imbianchino copre i graffi in pochi secondi: l'auto di {A} esce lucida, come appena comprata.",
          "L'imbianchino segna col gesso dove va ogni gomma, nessuno sbaglia: la sosta di {A} fila. ¦ Misure prese."],
        scappa: ["L'imbianchino nota il muro scrostato dei box e ci si butta: delle gomme di {A} non sa più nulla."],
        ferito: ["Il pennello dell'imbianchino scappa: l'auto di {A} riparte con una gran pennellata bianca sul cofano."],
        male: ["Ai box l'imbianchino ridipinge l'auto di {A}, vetri compresi: finché non asciuga non parte. Gara andata."]
      },
      guasto: {
        ok: ["Puzza dal cofano: per l'imbianchino è vernice su un tubo caldo. La raschia via e il motore di {A} sta bene.",
          "Rumore di latta: l'imbianchino trova un barattolo dimenticato sotto il sedile, lo leva e {A} riparte."],
        scappa: ["Spia rossa: «Quel colore stona», dice l'imbianchino. Raccoglie i pennelli e saluta {A} per un cantiere."],
        ferito: ["Spia accesa: l'imbianchino la copre di bianco, il guasto continua e il cofano di {A} si scrosta."],
        male: ["Ai box l'imbianchino allunga l'olio col solvente: il motore di {A} starnutisce e non si accende più."]
      } },
    "Cassiera del Supermercato": { tag: "",
      pitstop: {
        ok: ["La cassiera passa le gomme una dopo l'altra come i barattoli, bip bip bip: l'auto di {A} esce in un lampo.",
          "«Vuole una busta?» La cassiera infila bulloni e attrezzi in ordine perfetto e la sosta di {A} è pulita."],
        scappa: ["Suona il campanello del cambio turno: la cassiera chiude la cassa, saluta {A} e va a timbrare al supermercato."],
        ferito: ["La cassiera pesa la ruota sulla bilancia: rotola giù e ammacca il cerchio dell'auto di {A}."],
        male: ["La cassiera chiede alla radio il codice della ruota, nessuno lo sa: «Cassa chiusa». Fine gara per {A}."]
      },
      guasto: {
        ok: ["Spia accesa: la cassiera la spegne coi due tasti che usa quando la cassa si impunta, e {A} applaude.",
          "«Bip bip» dal cruscotto: la cassiera sa che è la cintura slacciata. Chiusa, e al muretto {A} ride."],
        scappa: ["«Il fumo non ha un codice a barre». La cassiera si toglie il grembiule e lascia {A} per il banco frigo."],
        ferito: ["La cassiera apre il cofano come il cassetto dei resti: non si richiude più sull'auto di {A}."],
        male: ["La cassiera mette il cartello «Cassa chiusa» sul cruscotto: chi guida obbedisce e spegne. Gara finita per {A}."]
      } },
    "Casellante": { tag: "",
      pitstop: {
        ok: ["Il casellante alza la sbarra ai box al momento giusto: l'auto di {A} esce senza aspettare un secondo.",
          "«Buon viaggio», dice il casellante, e porge gomme e benzina a finestrino: la sosta di {A} è servita."],
        scappa: ["Ai box nessuno paga il pedaggio: indignato, il casellante lascia {A} e torna alla sua sbarra."],
        ferito: ["Il casellante abbassa la sbarra mentre l'auto di {A} parte: striscia il tettuccio e va avanti segnata."],
        male: ["Senza biglietto non si passa: il casellante tiene giù la sbarra e la corsa di {A} muore ai box."]
      },
      guasto: {
        ok: ["Il casellante, che di motori in coda ne sente tanti, scopre la marmitta lenta. La stringe: l'auto di {A} va.",
          "Spia accesa: il casellante dice di rallentare al minimo, il motore si raffredda e la corsa di {A} è salva."],
        scappa: ["«Qui non si paga il pedaggio e c'è pure rumore!» Il casellante lascia {A} e torna al casello."],
        ferito: ["«Corsia d'emergenza!», dice il casellante: c'è un cordolo, e l'auto di {A} si ammacca un fianco."],
        male: ["Il casellante manda l'auto di {A} all'uscita obbligatoria: il casello è chiuso e lì resta fino a domani."]
      } },
    "Dentista": { tag: "",
      pitstop: {
        ok: ["«Apra bene», dice il dentista al serbatoio: fa il pieno senza una goccia fuori e l'auto di {A} è a posto.",
          "Il dentista conta i bulloni come i denti, trenta su trenta: la macchina di {A} esce con un sorriso. ¦ Sciacqui."],
        scappa: ["Suona il cellulare: c'è un dente del giudizio in attesa, e il dentista posa il camice e saluta {A}."],
        ferito: ["Il dentista toglie il paraurti «perché era guasto, come un molare»: l'auto di {A} riparte senza."],
        male: ["Il dentista addormenta tutta la macchina di {A} con la puntura: il motore non si risveglia più. Gara chiusa."]
      },
      guasto: {
        ok: ["Ronzio nel cofano: per il dentista è un trapano grosso. Stringe la vite e il motore di {A} si calma.",
          "Fumo: col suo specchietto il dentista trova la fascetta lenta, la stringe e la macchina di {A} è sana."],
        scappa: ["«Fumo? Non è un caso da poltrona». Il dentista ripone gli attrezzi e molla il box di {A}."],
        ferito: ["Il dentista trapana la spia per curarla: ci fa un buco, e il cruscotto di {A} resta con la carie."],
        male: ["Il dentista estrae un pezzo «cariato» dal motore: era il pistone. L'auto di {A} si spegne sorridendo."]
      } },
    "Tecnico delle Caldaie": { tag: "",
      pitstop: {
        ok: ["Il tecnico fa la manutenzione annuale in sei secondi, sfiata il radiatore e l'auto di {A} riparte fresca.",
          "La macchina di {A} è bollente: il tecnico delle caldaie abbassa la temperatura come a casa. Tutto liscio."],
        scappa: ["Il tecnico riceve la chiamata di una signora senza acqua calda: lascia {A} e corre, ha il cuore tenero."],
        ferito: ["Il tecnico sfiata il tubo sbagliato: lo spruzzo lava il box e il cofano di {A} si scrosta."],
        male: ["«Passo martedì tra le otto e le tredici», e il tecnico va via col pezzo in tasca: {A} chiama il taxi."]
      },
      guasto: {
        ok: ["Il motore borbotta: «È aria nell'impianto», dice il tecnico, lo fa sfiatare e la corsa di {A} continua.",
          "Spia accesa: il tecnico trova il codice sul libretto, preme «reset» e la macchina di {A} è serena. ¦ E14."],
        scappa: ["Il tecnico sente il fumo, dice «questa è fiamma, non è di mia competenza» e lascia {A} per i termosifoni."],
        ferito: ["Il tecnico gira la manopola a tutto caldo: la macchina di {A} va, con il paraurti che si deforma."],
        male: ["Il tecnico chiude il gas «per sicurezza», cioè la benzina: l'auto di {A} si spegne sul rettilineo."]
      } },
    "Riparatore di Telefoni": { tag: "",
      pitstop: {
        ok: ["Il riparatore cambia le gomme come fa coi vetri rotti, viti minuscole in bocca: l'auto di {A} esce nuova.",
          "Il riparatore ricarica la batteria con il suo caricatore da banco: l'auto di {A} riparte al cento per cento."],
        scappa: ["Il riparatore conta tre schermi rotti tra il pubblico: fiuta l'affare, saluta {A} e apre bottega in tribuna."],
        ferito: ["Il riparatore usa la spatolina per aprire il cofano: lo piega, e {A} riparte con un angolo alzato."],
        male: ["Il riparatore dice che conviene comprare un'auto nuova e si rifiuta: quella di {A} resta ai box, gara finita."]
      },
      guasto: {
        ok: ["Radio che gracchia: il riparatore fa soffiare nella presa, esce la polvere e la voce di {A} torna chiara.",
          "Spia accesa: il riparatore si fa mandare la foto, indica il fusibile giusto e per {A} è fatta."],
        scappa: ["Il rumore viene da un motore vero, troppo grosso per le sue pinzette: il riparatore lascia {A} e va."],
        ferito: ["Motore bagnato: il riparatore ci versa il riso, come coi telefoni. I chicchi graffiano il cofano di {A}."],
        male: ["Il riparatore resetta la macchina alle impostazioni di fabbrica: di fabbrica non parte. Fine gara per {A}."]
      } },
    "Allenatrice di Basket": { tag: "",
      pitstop: {
        ok: ["L'allenatrice chiama il time-out: tre schemi alla lavagnetta, gomme cambiate e l'auto di {A} è come nuova.",
          "«Passa! Passa!» Le gomme volano di mano in mano in un contropiede perfetto: la sosta di {A} è un canestro."],
        scappa: ["Stasera c'è la finale delle ragazze: l'allenatrice saluta {A}, raccoglie il fischietto e corre in palestra."],
        ferito: ["L'allenatrice tira il dado della ruota a canestro: manca il cesto e ammacca il parafango di {A}."],
        male: ["Per punizione l'allenatrice manda i meccanici a fare venti giri di campo: l'auto di {A} aspetta invano."]
      },
      guasto: {
        ok: ["Fumo dal motore: «Difesa! Chi copre il radiatore?» C'era una foglia: {A} dà il cinque all'allenatrice.",
          "Spia accesa: l'allenatrice fischia, fa controllare il tappo della benzina ed era aperto. {A} applaude."],
        scappa: ["«Senza palla non ci capisco niente», dice l'allenatrice, lascia il box di {A} e torna in palestra."],
        ferito: ["L'allenatrice dice «pressing!» e chi guida preme tutto: l'auto di {A} si trascina un parafango rotto."],
        male: ["L'allenatrice decide la sostituzione del motore a partita in corso: non ha panchina. La gara di {A} finisce."]
      } },
    "Spazzacamino": { tag: "",
      pitstop: {
        ok: ["Lo spazzacamino ripassa lo scarico: esce una nuvola nera e la macchina di {A} riparte che vola.",
          "Lo spazzacamino stringe il bullone col manico del suo scopone, preciso: la sosta di {A} riesce. ¦ Porta fortuna."],
        scappa: ["Matrimonio oltre la rete: lo spazzacamino porta fortuna per mestiere e molla la sosta di {A} per gli sposi."],
        ferito: ["Lo spazzacamino pulisce il cofano con la scopa fuligginosa: sull'auto di {A} restano righe nere."],
        male: ["Lo spazzacamino infila il riccio nello scarico e ci resta incastrato: l'auto di {A} non si accende più."]
      },
      guasto: {
        ok: ["Fumo nero dal tubo: «Roba mia!» Lo spazzacamino tira fuori un nido di carta e il motore di {A} canta.",
          "Il motore tossisce: lo spazzacamino soffia nel condotto come in un flauto, esce la foglia e {A} ringrazia."],
        scappa: ["Il fumo esce dal cofano, non dallo scarico: «Fuori zona», dice lo spazzacamino, e il box di {A} lo perde."],
        ferito: ["Lo spazzacamino entra a spazzolare il motore: trova il rumore e si porta via la marmitta di {A}."],
        male: ["Lo spazzacamino riempie il cofano di fuliggine, in pochi secondi: l'auto di {A} fa l'ultimo colpo di tosse."]
      } },
    "Fioraia": { tag: "",
      pitstop: {
        ok: ["La fioraia infila un garofano nella presa d'aria: i meccanici sorridono e la sosta di {A} fila liscia.",
          "Taglia una fascetta penzolante con le cesoie in un colpo secco e la macchina di {A} riparte pulita."],
        scappa: ["Passa un corteo di sposi senza bouquet: la fioraia prende i secchi e {A} resta senza di lei."],
        ferito: ["Lascia un vaso sull'ala: alla ripartenza il coccio va in pezzi e riga la macchina di {A} dal muso alla coda."],
        male: ["Riempie il serbatoio con l'acqua dei fiori, per errore: l'auto di {A} fa tre metri e muore."]
      },
      guasto: {
        ok: ["«Il radiatore ha sete.» La fioraia lo innaffia col suo annaffiatoio e {A} si ritrova al fresco.",
          "Lega il tubo che perde con lo spago dei mazzi: nodo stretto, fiocco compreso, e {A} continua a correre."],
        scappa: ["La puzza di bruciato rovina le rose: la fioraia le raccoglie e non torna mai più da {A}."],
        ferito: ["Pota con le cesoie il cavo sbagliato: il faro della macchina di {A} resta spento e penzola."],
        male: ["Copre il motore bollente di petali per profumarlo: si incendiano e la gara di {A} va in fumo."]
      } },
    "Postino": { tag: "",
      pitstop: {
        ok: ["Il postino consegna le quattro gomme giuste al giusto meccanico senza un errore: {A} riparte al volo.",
          "Scatta tra box e magazzino come in bici nel traffico, porta il pezzo mancante e {A} resta in corsa."],
        scappa: ["Il postino ha un pacco da consegnare entro le dodici: salta sul motorino e il box di {A} non lo ha più."],
        ferito: ["Il postino consegna la gomma nuova al box sbagliato: {A} riparte con quella vecchia, che riga il parafango."],
        male: ["Appiccica un avviso di giacenza sul parabrezza e porta via il volante: {A} si ritira."]
      },
      guasto: {
        ok: ["Nella borsa ha di tutto: tira fuori il fusibile giusto, perso da un pacco, e il motore di {A} si sveglia.",
          "Chiede indicazioni al vecchio meccanico che conosce e porta la soluzione a voce: il motore di {A} si riprende."],
        scappa: ["Suona due volte, nessuno gli apre il cofano: il postino se ne va e {A} non lo ritrova."],
        ferito: ["Timbra «urgente» sul cofano con troppa foga: sulla macchina di {A} resta un bozzo rettangolare."],
        male: ["«La soluzione arriva con raccomandata, tre giorni.» Il motore di {A} spira prima."]
      } },
    "Muratore": { tag: "",
      pitstop: {
        ok: ["Il muratore tiene l'auto alzata con una mano e due mattoni: le ruote di {A} cambiano in un amen.",
          "Controlla l'ala di {A} con la livella, la raddrizza con due colpi di mestiere e quella vola."],
        scappa: ["È mezzogiorno: il muratore scarta il panino, torna al suo cantiere e {A} non lo vede più."],
        ferito: ["Tappa il buco con la malta, che pesa un quintale e scrosta la vernice della macchina di {A} a pezzi."],
        male: ["Blocca le ruote con due mattoni e se li scorda: l'auto di {A} si pianta e il motore si spegne."]
      },
      guasto: {
        ok: ["Il muratore bussa col martello sul cofano, sente il vuoto, trova il bullone molle: {A} non rallenta.",
          "Il tubo perde? Due giri di nastro da cantiere, stretto come un muro, e la corsa di {A} continua."],
        scappa: ["«Qui non c'è niente da intonacare.» Il muratore si asciuga le mani e lascia il box di {A} agli altri."],
        ferito: ["Raschia il guasto con la cazzuola: sul cofano dell'auto di {A} compaiono lunghe righe."],
        male: ["Cementa il tubo rotto: il cemento si secca nel motore e {A} resta di pietra, in mezzo alla pista."]
      } },
    "Maestra Elementare": { tag: "",
      pitstop: {
        ok: ["«In fila per uno!» I meccanici obbediscono in silenzio e la sosta di {A} è la più ordinata del giorno.",
          "La maestra corregge l'ordine delle gomme in rosso: due erano invertite. {A} riparte col voto pieno."],
        scappa: ["Suona la campanella del doposcuola: la maestra afferra la borsa e il box di {A} perde la sua guida."],
        ferito: ["«Nessuno ha alzato la mano!» Fa rifare la sosta, il cric cade e il muso di {A} si ammacca."],
        male: ["Mette tutti in castigo nell'angolo: l'auto di {A} resta senza ruote per tutta la ricreazione."]
      },
      guasto: {
        ok: ["«Chi è stato?», chiede la maestra al motore: trova un fazzoletto nel tubo dell'aria, lo toglie e {A} riparte.",
          "Spiega la spia passo passo come una tabellina: chi guida segue e la macchina di {A} torna a posto."],
        scappa: ["Il motore fa uno scoppio e la maestra si offende: «Così non si risponde!» Esce, e {A} resta senza di lei."],
        ferito: ["Tira per un orecchio la marmitta di {A}, che si stacca e striscia facendo scintille."],
        male: ["«Ripetiamo la lezione da capo»: chi guida spegne e riaccende, ma il motore di {A} è muto."]
      } },
    "Pescivendolo": { tag: "",
      pitstop: {
        ok: ["«Freschissime!», grida delle gomme: le monta più in fretta di come pulisce un'orata e {A} riparte.",
          "Butta un secchio di ghiaccio sui freni di {A} che fumano: si raffreddano di colpo e tengono."],
        scappa: ["Al mercato c'è il pesce spada in offerta: il pescivendolo getta il grembiule e saluta {A} di corsa."],
        ferito: ["Posa la cassetta del pesce sul cofano, chi guida parte: cassetta per terra e macchina di {A} rigata."],
        male: ["Infila nel serbatoio una seppia per scommessa: il motore di {A} sputa inchiostro e si arrende."]
      },
      guasto: {
        ok: ["Sente puzza di bruciato col suo naso da banco, indica il punto esatto e {A} evita il guaio.",
          "Con la pinza del pesce estrae un sasso dal freno e la corsa di {A} torna a filare liscia."],
        scappa: ["«Questa puzza non è del mio pesce!», si offende lui, e il box di {A} resta col grembiule per terra."],
        ferito: ["Raschia il guasto con lo squamapesce: sulla fiancata di {A} resta un solco lungo un metro."],
        male: ["«Si mangia fritto!», dice, e rovescia olio sul motore. Fumo nero, gara di {A} chiusa."]
      } },
    "Archeologa": { tag: "s",
      pitstop: {
        ok: ["Col pennellino spazzola i freni e trova un sassolino: la ruota di {A} smette di strisciare.",
          "Cataloga ogni bullone con un numerino: non ne manca uno e l'auto di {A} riparte intera."],
        scappa: ["Sotto il box spunta un coccio antico: l'archeologa comincia a scavare e {A} la perde per sempre."],
        ferito: ["Gratta via la vernice per vedere lo strato sotto: la macchina di {A} resta con un quadrato nudo."],
        male: ["Vuole conservare il motore com'è, intatto: vieta di toccarlo e la gara di {A} va al museo."]
      },
      guasto: {
        ok: ["«Guasto di epoca recente.» Scava tra i cavi, trova il morsetto staccato e {A} torna a correre.",
          "L'archeologa decifra la spia come un geroglifico, spiega il da farsi e la macchina di {A} guarisce."],
        scappa: ["Il motore ha meno di cent'anni: l'archeologa sbadiglia, molla {A} e parte per l'Egitto."],
        ferito: ["Scava col piccone intorno alla spia: il cruscotto di {A} si apre in due."],
        male: ["Mette il motore sotto una teca per proteggerlo: chi guida non può più accenderlo e {A} si ritira."]
      } },
    "Fotografo Sportivo": { tag: "r",
      pitstop: {
        ok: ["«Sorridete!» I meccanici si mettono in posa e lavorano il doppio: la sosta di {A} è da copertina.",
          "In una foto ingrandita spunta un chiodo nella gomma di {A}: il fotografo lo segnala subito."],
        scappa: ["Un campione sbadiglia al box di fronte: il fotografo corre a immortalarlo e {A} lo perde."],
        ferito: ["Si sdraia per lo scatto davanti all'auto, chi guida frena e il muso di {A} va contro il cric."],
        male: ["Il flash abbaglia i meccanici, che perdono i bulloni e li cercano a tentoni: {A} non riparte più."]
      },
      guasto: {
        ok: ["Scorre gli scatti e vede un pezzo di plastica nella presa d'aria: lo tolgono e il motore di {A} respira.",
          "Con il teleobiettivo vede il fumo dall'altro lato della pista e avvisa in tempo: {A} rallenta e si salva."],
        scappa: ["Il fumo viene male in foto: il fotografo chiude l'obiettivo, saluta {A} e va allo stadio."],
        ferito: ["Chiede di accelerare col motore guasto per un bel fumo bianco: la marmitta di {A} scoppia."],
        male: ["«Una foto ricordo col motore spento!», dice. Lo spegne lui e {A} non riesce più a riaccenderlo."]
      } },
    "Bagnino": { tag: "r",
      pitstop: {
        ok: ["Il bagnino fischia forte: tutti scattano in riga e la macchina di {A} esce dai box in un attimo.",
          "Il bagnino pulisce il parabrezza col telo da spiaggia: chi guida ci vede benissimo e {A} recupera terreno."],
        scappa: ["Una signora grida dalla piscina accanto: il bagnino si tuffa e {A} non ha più nessuno al cric."],
        ferito: ["Lancia il salvagente al posto della ruota: finisce sotto l'auto di {A} e gratta tutto il fondo."],
        male: ["«Bandiera rossa, mare mosso!» Il bagnino vieta di uscire dal box finché non si calma: {A} perde la gara."]
      },
      guasto: {
        ok: ["Il bagnino scorge dalla torretta il filo di fumo, fischia e {A} rientra in tempo per non fondere.",
          "Butta acqua fresca sul radiatore col secchiello dei bambini: la temperatura di {A} scende subito."],
        scappa: ["Il mare è calmo: il bagnino infila le ciabatte, saluta {A} e va in spiaggia a fare il suo mestiere."],
        ferito: ["Tira il tubo come una cima di salvataggio e si porta via il paraurti di {A}."],
        male: ["Il bagnino tratta il motore come uno appena ripescato: lo stende, lo copre, e {A} non lo riaccende più."]
      } },
    "Apicoltrice": { tag: "",
      pitstop: {
        ok: ["L'apicoltrice lavora con calma da alveare: niente scatti a vuoto e la sosta di {A} fila perfetta.",
          "Unge i bulloni duri con la cera d'api: girano come burro e le gomme di {A} si cambiano in un istante."],
        scappa: ["Lo sciame di casa sua è volato via: l'apicoltrice indossa il velo e lascia {A} per inseguirlo."],
        ferito: ["Posa il miele sul cric, tutto si appiccica: l'auto di {A} riparte strappando il paraurti."],
        male: ["Arriva la sua ape regina in visita: un nuvolone di api invade il box e la gara di {A} finisce lì."]
      },
      guasto: {
        ok: ["«Il motore ronza: c'è una vite che balla.» L'apicoltrice la fissa con la cera e {A} continua a correre.",
          "Il suo fumino calma tutti i meccanici: ragionano, trovano il fusibile e {A} torna a correre."],
        scappa: ["Il motore ronza peggio delle sue api: l'apicoltrice toglie i guanti e il box di {A} non la rivede."],
        ferito: ["Sigilla il buco con la cera: al caldo si scioglie e cola sul parabrezza di {A}, che si appanna."],
        male: ["Soffia il fumino dentro il motore per calmarlo: il motore di {A} si addormenta e non si sveglia."]
      } },
    "Ferroviere": { tag: "",
      pitstop: {
        ok: ["Il ferroviere agita la paletta: ruote su, ruote giù, via! La macchina di {A} parte in orario spaccato.",
          "Col martelletto da vagoni batte le ruote di {A}: una suona male, la cambiano appena in tempo."],
        scappa: ["Il suo treno delle tre è in partenza: il ferroviere mette il cappello e pianta il box di {A}."],
        ferito: ["Fischia troppo presto: chi guida parte col cric sotto e la macchina di {A} si striscia."],
        male: ["«Sciopero!», annuncia il ferroviere, e il box si ferma: {A} non riparte fino al tramonto."]
      },
      guasto: {
        ok: ["Ascolta il battito come quello delle rotaie, trova la ruota che fa «tu-tum» e la stringe: {A} fila.",
          "Il ferroviere usa l'olio dei binari sul cambio duro: scorre, e la corsa di {A} va avanti."],
        scappa: ["«Annunciamo ritardo per guasto», dice col megafono, poi torna in stazione: {A} resta senza ferroviere."],
        ferito: ["Prova il freno di emergenza mentre si va: la macchina di {A} gira su sé stessa e perde lo specchietto."],
        male: ["«Si cambia convoglio», dice, e stacca la batteria: l'auto di {A} non si sposta più."]
      } },
    "Pizzaiolo": { tag: "",
      pitstop: {
        ok: ["Il pizzaiolo fa roteare la ruota in aria come una pasta e la infila al volo: {A} riparte tra i «bravo».",
          "Porta margherite calde ai meccanici: con la pancia piena lavorano da razzi e {A} è fuori subito."],
        scappa: ["Gli suona il telefono: trenta pizze per un compleanno. Lui lascia {A} e corre al forno."],
        ferito: ["Posa la teglia rovente sull'alettone, che si scioglie: l'auto di {A} riparte con l'ala molle."],
        male: ["Passa la mozzarella filante sotto la ruota: l'auto di {A} si incolla all'asfalto e non si muove."]
      },
      guasto: {
        ok: ["«Puzza di bruciato, e non è la crosta.» Indica il filo e il motore di {A} non va arrosto.",
          "Impasta una pallina nel tubo che perde: il caldo la cuoce, il buco si chiude e {A} continua."],
        scappa: ["Il motore ha la febbre, il forno pure: il pizzaiolo sceglie il forno e saluta {A} con la pala."],
        ferito: ["Sventola il motore con la pala della pizza: la infila nella ventola e il radiatore di {A} si buca."],
        male: ["Versa passata di pomodoro nell'olio: «È rosso uguale». Il motore di {A} si rifiuta di ripartire."]
      } },
    "Guida Alpina": { tag: "",
      pitstop: {
        ok: ["La guida alpina lega i meccanici in cordata: nessuno si perde e la sosta di {A} è liscia come un sentiero.",
          "Controlla le nuvole e dice «Arriva l'acqua»: si montano le gomme giuste e {A} brinda all'intuito."],
        scappa: ["Allarme valanga in quota: la guida si carica la piccozza e il box di {A} rimane senza capocordata."],
        ferito: ["Aggancia la macchina di {A} con il moschettone e tira: si piega la carrozzeria."],
        male: ["«Meglio bivaccare e ripartire domani»: monta la tenda nel box e la gara di {A} è andata."]
      },
      guasto: {
        ok: ["Il suo fiuto da montagna scova la perdita di benzina: la chiude e {A} tiene la corsa.",
          "La guida dice alla radio «respira e conta tre»: chi guida si calma e l'auto di {A} fila liscia."],
        scappa: ["Niente neve e niente rocce: la guida alpina annuncia che si annoia e molla {A} per una vetta."],
        ferito: ["Per tenere su il paraurti usa la corda da roccia: lo strappa del tutto e l'auto di {A} corre senza."],
        male: ["Ordina di spegnere per non consumare le scorte: il motore di {A} si raffredda e non si sveglia."]
      } },
    "Bibliotecaria": { tag: "s",
      pitstop: {
        ok: ["La bibliotecaria fa «ssst» e i meccanici smettono di litigare: in silenzio la sosta di {A} è un lampo.",
          "Cataloga gli attrezzi in ordine alfabetico: nessuno cerca più niente e {A} riparte in anticipo."],
        scappa: ["Scade il prestito di un libro raro: la bibliotecaria prende il timbro e {A} non la ritrova."],
        ferito: ["Scorda una pila di manuali sul tettuccio: volano in curva e ammaccano la macchina di {A} dietro."],
        male: ["Chiude il box «per orario di chiusura»: con la saracinesca giù la macchina di {A} non esce più."]
      },
      guasto: {
        ok: ["In un vecchio manuale trova la pagina giusta: il fusibile è il quarto a sinistra. {A} riparte.",
          "Riconosce la spia da un libro letto mille volte, detta la procedura piano e {A} non perde un metro."],
        scappa: ["Il guasto non è in nessun indice: la bibliotecaria chiude il volume e saluta {A} per sempre."],
        ferito: ["Blocca il cofano col dizionario, che scivola e sfonda il lunotto di {A} in mille pezzi."],
        male: ["«Prima leggo tutto il manuale.» Al capitolo tre il motore di {A} è già spento e freddo."]
      } },
    "Tecnico dei Condizionatori": { tag: "",
      pitstop: {
        ok: ["Il tecnico punta un ventilatore sui freni mentre si cambiano le ruote: i freni di {A} tornano freschi.",
          "Installa in un minuto un getto d'aria nell'abitacolo: chi guida sorride e la macchina di {A} vola."],
        scappa: ["È Ferragosto, mezza città chiama per il caldo: il tecnico chiude la cassetta e {A} non lo ha più."],
        ferito: ["Avvita un condizionatore sul tetto: troppo peso, si stacca in curva e ammacca la carrozzeria di {A}."],
        male: ["Regola il freddo a meno dieci: il motore di {A} congela e non si accende più."]
      },
      guasto: {
        ok: ["«È il gas che scappa.» Il tecnico richiude la valvola del raffreddamento e la temperatura di {A} cala.",
          "Pulisce il filtro pieno di coriandoli: l'aria passa, e il motore di {A} smette di ansimare."],
        scappa: ["Nel box fanno quaranta gradi: il tecnico dice che così non si lavora e lascia {A} col telecomando in mano."],
        ferito: ["Smonta la griglia del radiatore di {A} e non la rimette: i sassi ci fanno un bel buco."],
        male: ["Cambia il liquido con acqua e ghiaccio: scoppia il tubo e la gara di {A} naufraga."]
      } },
    "Edicolante": { tag: "",
      pitstop: {
        ok: ["L'edicolante ordina le gomme come i giornali, ognuna nel suo scaffale: si trovano subito e {A} riparte.",
          "Il suo «ultime notizie!» sveglia il meccanico assopito e la sosta di {A} scatta come un titolo."],
        scappa: ["Sono arrivate le figurine nuove: l'edicolante vola al chiosco e il box di {A} resta senza."],
        ferito: ["Fodera la fiancata di {A} di giornali contro gli schizzi: il vento li strappa e porta via la vernice."],
        male: ["Legge l'oroscopo a chi guida: «Meglio non muoversi». Chi guida obbedisce e {A} si ritira."]
      },
      guasto: {
        ok: ["Sfoglia la rivista di motori del mese scorso, trova lo stesso guasto e la soluzione: {A} respira.",
          "Arrotola un quotidiano, lo infila sotto il tubo che dondola e la corsa di {A} continua liscia."],
        scappa: ["Le notizie del guasto le ha già lette ieri: annoiato, l'edicolante abbandona {A} e va a pranzo."],
        ferito: ["Copre la spia con una figurina: nessuno vede l'allarme e un faro della macchina di {A} si brucia."],
        male: ["Asciuga l'olio col supplemento della domenica: va a fuoco e il motore di {A} è cenere."]
      } },
    "Estetista": { tag: "",
      pitstop: {
        ok: ["L'estetista chiude la crepa del parabrezza con lo smalto trasparente: chi guida ci vede e {A} riparte.",
          "Toglie con le pinzette un capello dal filtro mentre gli altri cambiano le gomme: {A} fila."],
        scappa: ["Una sposa piange per un'unghia rotta: l'estetista afferra la valigetta e molla {A} sul più bello."],
        ferito: ["Fa la ceretta al paraurti di {A} per lucidarlo e se ne viene via un pezzo intero."],
        male: ["Mette al motore una maschera al cetriolo «per rilassarlo»: si rilassa, si spegne e {A} si ritira."]
      },
      guasto: {
        ok: ["Con la limetta pulisce il contatto della candela: scintilla perfetta e il motore di {A} si accende.",
          "Lega il cavo ballerino con un elastico per capelli, stretto come una coda: la macchina di {A} regge."],
        scappa: ["La benzina rovina il rossetto: l'estetista si specchia, fa il broncio e saluta {A} per la profumeria."],
        ferito: ["Spruzza lacca sul fumo per fermarlo: si appiccica tutto e il tergicristallo di {A} si strappa."],
        male: ["Toglie il tappo col solvente per unghie: scioglie la guarnizione e {A} resta senza olio."]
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
    "La Nonna con l'Uncinetto": { tag: "s",
      pitstop: {
        ok: ["Durante il cambio gomme la nonna rammenda la cintura sfilacciata: l'auto di {A} riparte sicura.",
          "La nonna mette sul volante un copri-volante di lana: le mani non sudano più e {A} ringrazia. ¦ Punto basso."],
        scappa: ["La nonna sente la sigla del suo quiz: infila il gomitolo in borsa, bacia {A} sulla fronte e va a casa."],
        ferito: ["La lana della nonna si aggancia allo specchietto e lo strappa via: l'auto di {A} riparte senza."],
        male: ["La nonna lavora una sciarpa attorno alla ruota, «ché ha freddo»: l'auto di {A} non fa un metro. Fine."]
      },
      guasto: {
        ok: ["Il tubo di scarico penzola: la nonna lo tiene su col cotone doppio, e al muretto {A} tira il fiato.",
          "Il sedile strappato fischia al vento: la nonna lo cuce in dieci punti e la macchina di {A} tace."],
        scappa: ["«Con tutto questo fumo mi puzza la lana», sbuffa la nonna, e lascia {A} per il circolo del ricamo."],
        ferito: ["La nonna riannoda un filo elettrico a catenella: scintilla, e l'auto di {A} perde un faro."],
        male: ["Motore fumante? La nonna lo copre con lo scialle, che non prenda freddo: la gara di {A} si spegne lì."]
      } },
    "Il Vicino col Trapano": { tag: "r",
      pitstop: {
        ok: ["Col trapano della domenica il vicino svita e avvita quattro ruote in un lampo: l'auto di {A} è pronta.",
          "Il vicino ha il tassello giusto in tasca: sistema il sedile che ballava e l'auto di {A} riparte solida."],
        scappa: ["C'è una mensola da appendere a casa: il vicino rimette il trapano in valigetta e pianta il box di {A}."],
        ferito: ["Il vicino sbaglia il senso di rotazione: il bullone resta, il cerchio si riga e l'auto di {A} va graffiata."],
        male: ["Il vicino fora il serbatoio «per fargli prendere aria»: benzina a terra, {A} chiama il carro attrezzi."]
      },
      guasto: {
        ok: ["Qualcosa vibra: il vicino conosce bene le vibrazioni, mette due viti e la macchina di {A} tace.",
          "Il paraurti dondola: il vicino ci fa due fori, lo fissa al volo e la macchina di {A} è a posto."],
        scappa: ["Il fumo non si può forare: deluso, il vicino torna al suo appartamento e il box di {A} ha finalmente pace."],
        ferito: ["Il vicino tasta col trapano dove fa rumore: buca il cofano tre volte, ma l'auto di {A} va lo stesso."],
        male: ["«Ora lo faccio tacere io!» Il vicino trapana dritto nel motore. Silenzio: la gara di {A} è finita."]
      } },
    "Il Nipote Bravo col Computer": { tag: "",
      pitstop: {
        ok: ["Il nipote guarda il tutorial a velocità doppia e detta i passi: gomme cambiate, l'auto di {A} è a posto.",
          "Il nipote fa partire la canzone giusta: i meccanici vanno a tempo e la sosta di {A} è un balletto perfetto."],
        scappa: ["Arriva l'invito alla partita online degli amici: il nipote chiude il portatile e molla {A} ai box."],
        ferito: ["Il nipote clicca il video sbagliato su come alzare un'auto: il cric cede e il muso di {A} si striscia."],
        male: ["Il nipote vuole fare la sosta col visore del videogioco: mette la benzina nel vuoto e {A} resta a secco."]
      },
      guasto: {
        ok: ["La spia lampeggia: il nipote la cerca in rete, scopre il tappo allentato e al muretto {A} respira.",
          "«È un aggiornamento in attesa», dice il nipote, preme «più tardi» e la spia di {A} si zittisce. ¦ Domani."],
        scappa: ["Su internet quel rumore non c'è: il nipote sbuffa, dice che ha un esame e se ne va. {A} non lo rivedrà."],
        ferito: ["Il nipote legge su un forum di dare un calcio al parafango: il rumore resta e l'ala di {A} si piega."],
        male: ["Il nipote scarica un programma gratis per il motore: arriva solo pubblicità e la gara di {A} finisce."]
      } },
    "Il Ragazzo delle Fotocopie": { tag: "",
      pitstop: {
        ok: ["Il ragazzo fotocopia i passi della sosta, uno a testa: ognuno fa il suo e l'auto di {A} esce liscia.",
          "Il ragazzo porta un foglio piegato in due e lo incastra sotto il cric traballante: la sosta di {A} riesce."],
        scappa: ["In ufficio si è inceppata la macchina grande: il ragazzo lascia {A} e corre a salvare la carta."],
        ferito: ["Il ragazzo passa la copia in formato minuscolo: un meccanico legge male e il parafango di {A} balla."],
        male: ["Il ragazzo fotocopia le istruzioni, ma a tutta riduzione: nessuno le legge e l'auto di {A} non riparte."]
      },
      guasto: {
        ok: ["Fischio dal motore: il ragazzo lo conosce, è il rullo che slitta. Fa stringere la cinghia, {A} applaude.",
          "Fumo dal cofano: il ragazzo sventola cento pagine, vede il nastro bruciato e salva la corsa di {A}."],
        scappa: ["«Questo non è un inceppamento», dice il ragazzo davanti alla spia, e lascia {A} per tornare allo sportello."],
        ferito: ["Il ragazzo dice di aprire il cofano «come il coperchio dello scanner»: si stacca e {A} va senza."],
        male: ["Il ragazzo preme «annulla stampa» sul cruscotto: era il tasto d'accensione. La corsa di {A} finisce qui."]
      } },
    "L'Astrologa": { tag: "",
      pitstop: {
        ok: ["L'astrologa prevede «la sinistra posteriore è nervosa»: controllano, era un chiodo, e l'auto di {A} è salva.",
          "L'astrologa fa partire la sosta quando Marte è favorevole: il box è libero e l'auto di {A} schizza via."],
        scappa: ["L'oroscopo dice di cambiare aria: l'astrologa rimette le carte in borsa e saluta il muretto di {A}."],
        ferito: ["L'astrologa fa aspettare la luna giusta, il cric si stanca e cede: graffiato il musetto dell'auto di {A}."],
        male: ["«Oggi non si parte, lo dice Saturno». L'astrologa si siede sul cofano e l'auto di {A} resta ai box."]
      },
      guasto: {
        ok: ["Toc toc dalla ruota: «Segno di terra», dice l'astrologa. Era un sasso, tolto, e la macchina di {A} fila.",
          "Spia accesa: «È Venere, manca benzina», dice l'astrologa. Era vero, e {A} ordina il pieno."],
        scappa: ["Il fumo copre le stelle: l'astrologa si offende col cielo, saluta {A} e va a leggere in piazza."],
        ferito: ["L'astrologa consiglia di virare verso est: c'è il muretto, e la macchina di {A} perde lo specchietto."],
        male: ["«È un segno d'aria», dice l'astrologa e tappa il motore col foulard: l'auto di {A} si spegne per sempre."]
      } },
    "L'Amico Appena Svegliato": { tag: "",
      pitstop: {
        ok: ["L'amico in pigiama sbadiglia appoggiato alla chiave: il dado si stringe da solo sull'auto di {A}.",
          "Con gli occhi chiusi l'amico passa la ruota giusta al primo colpo: l'auto di {A} riparte. ¦ Sognava."],
        scappa: ["Il rumore dei motori non lo lascia dormire: l'amico prende il cuscino, saluta {A} e torna a letto."],
        ferito: ["L'amico confonde il cric col cuscino e ci si appoggia sopra: l'auto di {A} riparte col fondo grattato."],
        male: ["L'amico si addormenta abbracciato alla ruota di scorta e non la molla più: la gara di {A} finisce ai box."]
      },
      guasto: {
        ok: ["Fumo: l'amico mezzo sveglio versa la borraccia sul radiatore nel punto giusto, e la macchina di {A} è salva.",
          "Il motore russa: l'amico riconosce il verso, è il filtro intasato. Cambiato, e {A} tira il fiato."],
        scappa: ["«Fate voi», mormora l'amico davanti alla spia, e lascia {A} per andare a dormire sul divano di casa."],
        ferito: ["Spia accesa: l'amico urla in radio da un brutto sogno, chi guida sobbalza e graffia l'auto di {A}."],
        male: ["L'amico spegne il motore di {A} pensando fosse la sveglia, poi si gira dall'altra parte. Gara finita."]
      } },
    "La Zia dei Rimedi Naturali": { tag: "",
      pitstop: {
        ok: ["La zia strofina il parabrezza con aceto e giornale: chi guida torna a vedere bene e {A} ne approfitta.",
          "La zia sparge un goccio di olio d'oliva sui bulloni duri: girano subito e l'auto di {A} è pronta. ¦ Extravergine."],
        scappa: ["La zia trova nell'aiuola dei box un'ortica rarissima: la raccoglie e lascia {A} per farne un decotto."],
        ferito: ["La zia lucida la carrozzeria col limone: la vernice si scrosta, e l'auto di {A} ha una chiazza bianca."],
        male: ["La zia versa camomilla nel serbatoio «per calmarlo»: il motore di {A} si appisola e non riparte."]
      },
      guasto: {
        ok: ["Motore bollente: la zia ci mette accanto il ghiaccio che usa per le gambe, e la macchina di {A} si riprende.",
          "Cigolio sospetto: la zia passa la cera di candela sulla portiera e l'auto di {A} non fiata più."],
        scappa: ["La zia annusa il fumo, dichiara che «è aria cattiva» e lascia {A} per andare in montagna."],
        ferito: ["La zia cura la spia con un impacco di patate: la spia resta accesa e il cruscotto di {A} si scolla."],
        male: ["La zia copre il motore con foglie di cavolo, che vanno nei tubi: la corsa di {A} finisce in minestrone."]
      } },
    "Quello con le Istruzioni in Svedese": { tag: "",
      pitstop: {
        ok: ["Delle istruzioni in svedese guarda solo i disegni: copia tutto giusto e la ruota di {A} è montata.",
          "Lui conta le viti del sacchetto: ce n'è una in più, la infila dov'è lenta e l'auto di {A} regge benissimo."],
        scappa: ["Arriva la sua libreria da montare: «hej då», chiude il libretto e pianta {A} a metà cambio gomme."],
        ferito: ["Gira il disegno al contrario: il paraurti finisce capovolto sul muso dell'auto di {A}."],
        male: ["Cerca il pezzo «GLÖD numero 7» per la ruota: non esiste, l'auto di {A} resta su tre. Gara finita."]
      },
      guasto: {
        ok: ["Rumore di ferraglia: nel libretto c'è la brugola in omaggio, stringe la vite e l'auto di {A} tace.",
          "Spia accesa: il libretto ha il disegno di un tasto col punto esclamativo. Lo preme e {A} è a posto."],
        scappa: ["Il fumo non è nei disegni: lui scuote la testa, ripone il catalogo e lascia {A} con la spia."],
        ferito: ["Smonta mezzo cruscotto seguendo il disegno: avanza un pezzo e l'auto di {A} va con un buco."],
        male: ["Il libretto dice «attendere 24 ore che la colla asciughi»: lui obbedisce e la gara di {A} si chiude."]
      } },
    "Il Campione di Briscola": { tag: "",
      pitstop: {
        ok: ["Il campione fa l'occhiolino: il meccanico capisce «gomma dietro» e l'auto di {A} riparte perfetta. ¦ Carico.",
          "Il campione tiene il conto delle gomme come le carte: sa quale manca e l'auto di {A} esce completa."],
        scappa: ["Al bar manca il quarto per la briscola: il campione mescola il mazzo e lascia il box di {A}."],
        ferito: ["Il campione mescola sul cofano, una carta finisce nel radiatore: l'auto di {A} adesso scalda."],
        male: ["Il campione dice «aspetto il mio turno»: ai box non si gioca a turni e la corsa di {A} finisce lì."]
      },
      guasto: {
        ok: ["Il campione legge il segno di chi guida, la spalla alzata: è la gomma. La cambiano e {A} fa l'occhiolino.",
          "Fumo dal cofano: il campione ricorda quale tubo hanno toccato in sosta, lo stringono e {A} respira."],
        scappa: ["Davanti al fumo il campione dichiara «passo», raccoglie il mazzo e lascia {A} al suo destino."],
        ferito: ["Il campione bluffa: «Va tutto bene». Non andava bene, e l'auto di {A} si ritrova uno spoiler penzolante."],
        male: ["«Vado liscio!» Il campione fa proseguire con la spia rossa: il motore di {A} si fonde al primo giro."]
      } },
    "Il Critico d'Arte": { tag: "",
      pitstop: {
        ok: ["Il critico trova una gomma «fuori armonia»: era un bullone lento. L'auto di {A} è un capolavoro.",
          "Il critico chiede «una posa plastica»: i meccanici si muovono piano e la sosta di {A} non sbaglia nulla."],
        scappa: ["Il critico trova la sosta «priva di tensione», se ne va a una mostra di sedie e lascia {A} ai box."],
        ferito: ["Il critico vuole lasciare una pennellata d'autore sul cofano: la vernice di {A} si rovina a righe."],
        male: ["Il critico transenna l'auto di {A}: è un'opera, non si tocca e non si muove. La gara si chiude al museo."]
      },
      guasto: {
        ok: ["Spia rossa: «Scelta audace», dice il critico, poi nota la leva a metà. La alzano e per {A} è fatta.",
          "Rumore ritmico: è una lattina sotto il sedile di {A}. «Arte povera», dice il critico, e la toglie."],
        scappa: ["Il fumo è «già visto in tre gallerie»: il critico annoiato lascia {A} con un gesto della sciarpa."],
        ferito: ["Crepa nella fiancata: il critico la trova espressiva. Si allarga, e {A} corre con uno squarcio."],
        male: ["«Non aprite il cofano, perde l'aura», dice il critico. Il motore fuma fino a spegnersi: {A} è fuori."]
      } },
    "Il Maestro di Yoga": { tag: "s",
      pitstop: {
        ok: ["Il maestro fa respirare i meccanici tre volte: mani ferme e quattro gomme perfette sull'auto di {A}.",
          "Il maestro fa il ponte sotto la macchina di {A} e sfila un ramo incastrato. ¦ Namasté."],
        scappa: ["Il maestro trova il box troppo rumoroso per il suo chakra: arrotola il tappetino e lascia {A}."],
        ferito: ["Il maestro si mette in equilibrio sul cofano di {A} per la posa dell'albero: resta un'ammaccatura."],
        male: ["Il maestro insegna ai meccanici l'immobilità: imparano subito, e le gomme di {A} non arrivano mai."]
      },
      guasto: {
        ok: ["Il motore sbuffa: il maestro fa mollare un attimo il gas a chi guida e la macchina di {A} si calma.",
          "Il maestro, in posizione del loto, sente il tappo lento nel cofano: lo chiudono e {A} fa l'inchino."],
        scappa: ["«Lascia andare», dice il maestro davanti al fumo: arrotola il tappetino e saluta {A} senza rimpianti."],
        ferito: ["Il maestro consiglia di «accogliere il rumore»: intanto il paraurti di {A} si stacca e resta per strada."],
        male: ["«Spegni tutto e medita», dice il maestro alla radio. Chi guida lo fa: per {A} la corsa è finita."]
      } },
    "Il Cowboy del Luna Park": { tag: "r",
      pitstop: {
        ok: ["Il cowboy lancia il lazo, aggancia la gomma che rotolava via e la riporta: la sosta di {A} è salva.",
          "Col fischio che usa per il toro meccanico il cowboy ferma l'auto di {A} sul segno. ¦ Yeee-ha."],
        scappa: ["Il toro meccanico è rimasto senza cavaliere: il cowboy si tocca il cappello e lascia {A} per la giostra."],
        ferito: ["Il cowboy fa roteare il lazo per festeggiare e acchiappa lo specchietto di {A}: se lo porta via."],
        male: ["Il cowboy lega l'auto di {A} al palo «così non scappa» e va a mangiare lo zucchero filato. Gara finita."]
      },
      guasto: {
        ok: ["Fumo: il cowboy lo scaccia col cappellone, vede il tubo staccato e al muretto {A} lo fa rimettere.",
          "Paraurti che sbatte: il cowboy lo lega con un nodo da mandriano e la macchina di {A} galoppa."],
        scappa: ["«Questo ronzino è malato, non lo cavalco più». Il cowboy lascia {A} e torna a tirare ai barattoli."],
        ferito: ["Un colpo di stivale del cowboy sul cofano: il motore riparte, ma sull'auto di {A} resta l'impronta."],
        male: ["Il cowboy consiglia di saltare la siepe come fa il suo cavallo: l'auto di {A} ci resta dentro."]
      } },
    "Il Giocoliere": { tag: "",
      pitstop: {
        ok: ["Il giocoliere fa volare i bulloni e li consegna uno per mano: la sosta di {A} non ha un secondo vuoto.",
          "Quattro gomme in aria, poi quattro al posto giusto: il giocoliere si inchina e l'auto di {A} è già lontana."],
        scappa: ["Il semaforo dell'incrocio lo aspetta: il giocoliere raccoglie le clave e lascia {A} per le monetine."],
        ferito: ["Il giocoliere si distrae a metà numero: un bullone cade sul parabrezza di {A} e lo scheggia."],
        male: ["Il giocoliere non si decide a chiudere il numero: la ruota gira in aria e l'auto di {A} aspetta invano."]
      },
      guasto: {
        ok: ["Tonfi sotto il sedile: il giocoliere riconosce tre sue palline, le ripesca e l'auto di {A} tace.",
          "Il tappo della benzina salta: il giocoliere lo prende al volo e lo riavvita. La corsa di {A} continua."],
        scappa: ["Il fumo gli brucia gli occhi: il giocoliere lascia il box di {A} e torna a lanciare birilli in piazza."],
        ferito: ["Il giocoliere palleggia con i fusibili per scegliere quello giusto: uno cade e {A} perde un fanale."],
        male: ["Il giocoliere fa volare i pezzi del motore di {A}: ne riprende due su venti. La gara finisce a terra."]
      } },
    "Il Signore col Metal Detector": { tag: "",
      pitstop: {
        ok: ["Col metal detector sotto l'auto di {A} fa «bip»: ecco il bullone che mancava alla ruota.",
          "Spazza il box col cerchio che fa «bip» e raccoglie tre chiodi: la macchina di {A} parte con gomme intere."],
        scappa: ["Oltre il recinto suona un «bip» fortissimo: il signore ci corre dietro e il box di {A} resta orfano."],
        ferito: ["Il cerchio del metal detector resta incastrato nell'ala: alla ripartenza l'auto di {A} ne perde un pezzo."],
        male: ["Il rilevatore suona sull'auto intera: lui la scava tutta e a {A} restano solo i sedili in mezzo al box."]
      },
      guasto: {
        ok: ["Passa il cerchio sul cofano: «bip!» Dentro c'è una moneta che batte, la tolgono e {A} non sente più nulla.",
          "Il suo apparecchio pesca un cacciavite dimenticato nel motore: l'auto di {A} smette di tossire."],
        scappa: ["«Qui c'è più plastica che metallo.» Il signore ripiega l'apparecchio e pianta {A} per la spiaggia."],
        ferito: ["Scava col paletto dentro il radiatore in cerca di metallo: l'auto di {A} ci rimette un buco."],
        male: ["Il «bip» parte ovunque: smonta il motore di {A} per cercare un tesoro e nessuno sa rimontarlo."]
      } },
    "Quello del Tè delle Cinque": { tag: "",
      pitstop: {
        ok: ["Versa il tè a tutti i meccanici con calma, loro si rilassano e la sosta di {A} scorre senza un errore.",
          "Col cucchiaino d'argento fa leva, senza volere, su una clip incastrata: {A} esce dal box."],
        scappa: ["Sono le cinque e il bollitore è a casa: il signore si inchina a {A}, prende il cappotto e va."],
        ferito: ["Posa la teiera calda sul paraurti: la plastica si affloscia e l'auto di {A} riparte col muso molle."],
        male: ["«Alle cinque non si lavora.» Posa il cric per il tè e l'auto di {A} resta sollevata fino a sera."]
      },
      guasto: {
        ok: ["«Il motore è caldo, serve pazienza.» Offre un tè, aspettano un minuto e {A} riprende la pista.",
          "La bustina del tè tampona il tubo che perde: tiene quanto basta e per {A} è ancora gara."],
        scappa: ["Il rumore gli rovina l'infusione: raccoglie le tazzine, saluta {A} con un inchino e non torna."],
        ferito: ["Lava il motore con acqua bollente: il faro della macchina di {A} si spacca."],
        male: ["Riempie il radiatore di tè alla menta: profuma, ma il motore di {A} si siede e non si rialza."]
      } },
    "La Vicina Pettegola": { tag: "r",
      pitstop: {
        ok: ["La vicina racconta un pettegolezzo al meccanico lento, lui sbriga tutto per sentire il resto: {A} vola.",
          "Dal suo sgabello vede un bullone per terra e lo strilla a tutti: la ruota di {A} viene stretta."],
        scappa: ["Di fronte c'è una lite da origliare: la vicina scavalca il muretto e a {A} non tornerà."],
        ferito: ["Distrae il meccanico col gossip e il cric cade: la macchina di {A} si piega il fondo."],
        male: ["Intervista chi guida sul suo fidanzamento: parla un'ora e il tempo di {A} è scaduto."]
      },
      guasto: {
        ok: ["«So io chi ha toccato il motore!» Indica il tappo aperto, lo chiudono e {A} torna in pista.",
          "«Il fumo usciva da sinistra, l'ho visto io!»: guardano lì, trovano il tubo rotto e {A} torna in pista."],
        scappa: ["Il motore non le dà niente da raccontare: la vicina sbadiglia e il box di {A} si ritrova in silenzio."],
        ferito: ["Sbircia nel cofano e ci perde il ferro da maglia: il radiatore di {A} si buca e sibila."],
        male: ["Consiglia di spegnere tutto, l'ha sentito dire: si spegne il motore di {A} e non si riaccende."]
      } },
    "Il Mimo": { tag: "",
      pitstop: {
        ok: ["Il mimo fa il gesto del cric: i meccanici lo imitano a tempo e la sosta di {A} diventa una danza veloce.",
          "Senza una parola indica la gomma a terra di {A}: tutti capiscono e la cambiano al volo."],
        scappa: ["In piazza lo aspetta il pubblico: il mimo disegna una porta, la attraversa e a {A} fa ciao con la mano."],
        ferito: ["Stringe un bullone per finta: la ruota balla e l'auto di {A} si graffia la fiancata intera."],
        male: ["Finge di rimontare le ruote con gesti bellissimi, ma le ruote sono a terra: {A} non riparte."]
      },
      guasto: {
        ok: ["Mima un tubo che soffia, i meccanici capiscono al primo colpo e l'auto di {A} è riparata.",
          "Il mimo imita il rumore del motore con la faccia: l'ingegnere riconosce il guasto e {A} continua."],
        scappa: ["Il rumore rovina la sua arte: il mimo si tappa le orecchie, fa ciao a {A} e se ne va."],
        ferito: ["Spinge un muro invisibile e inciampa sul cofano: l'auto di {A} si ritrova con un'ammaccatura."],
        male: ["Alla radio spiega il guasto solo a gesti: chi guida non vede niente e il motore di {A} fonde."]
      } },
    "Il Campione di Parole Crociate": { tag: "s",
      pitstop: {
        ok: ["«Bullone, sette lettere...» Gli viene un dubbio, controlla quello di {A}: era molle, lo stringono.",
          "Ordina le gomme come le definizioni, orizzontali e verticali: nessuna confusione e {A} esce subito."],
        scappa: ["Ha scovato la parola finale sul giornale e vola a imbucare il concorso: {A} non lo rivede."],
        ferito: ["Scrive la soluzione sul parafango con la penna appuntita: la vernice dell'auto di {A} è graffiata."],
        male: ["«Un attimo, sette verticale!» L'attimo dura venti minuti e la corsa di {A} è finita."]
      },
      guasto: {
        ok: ["«Guasto di sette lettere: candela!» Ha ragione, e il motore di {A} scatta di gran carriera.",
          "Legge la sigla come un rebus, è l'olio: un rabbocco e il motore di {A} torna tondo."],
        scappa: ["Ha finito lo schema e gli serve la rivista nuova: va in edicola e non lavora più per {A}."],
        ferito: ["Infila la matita nella ventola per fermarla: il radiatore di {A} si ritrova con un foro."],
        male: ["Cerca la soluzione nell'ultima pagina, che è strappata: il motore di {A} intanto si spegne."]
      } },
    "La Bambina delle Perline": { tag: "",
      pitstop: {
        ok: ["Su ogni bullone stretto infila una perlina: ne avanza una, se ne accorge e la ruota di {A} è al sicuro.",
          "Le sue manine arrivano dove i grandi non arrivano: toglie un sassolino dal freno di {A}."],
        scappa: ["La mamma la chiama per la merenda: la bambina raccoglie le perline e saluta {A} per sempre."],
        ferito: ["Rovescia la scatola di perline: il meccanico scivola col cric e il muso di {A} si ammacca."],
        male: ["Ha legato le ruote con il filo delle collane, per farle belle: l'auto di {A} perde tutto in curva."]
      },
      guasto: {
        ok: ["Con il filo delle perline lega il cavo che penzolava: sembra una collana e la macchina di {A} va.",
          "Scorge il fumo per prima e tira la manica al capo meccanico: {A} evita di restare a piedi."],
        scappa: ["«Che motore brutto, senza colori!» La bambina fa il broncio e va a infilare collane lontano da {A}."],
        ferito: ["Copre la spia con perline rosse, nessuno vede l'allarme e l'ala di {A} si piega in curva."],
        male: ["Versa perline nel serbatoio perché brilli: l'auto di {A} si strozza in curva e non riparte."]
      } },
    "Il Ragazzo dei Volantini": { tag: "",
      pitstop: {
        ok: ["I meccanici sono distratti: il ragazzo dà a ognuno un foglio col suo compito e la sosta di {A} fila.",
          "Con un volantino arrotolato toglie un grumo di gomma dal radiatore: la macchina di {A} respira."],
        scappa: ["Ha ancora cinquemila volantini da dare in centro: corre via e il box di {A} non lo vede più."],
        ferito: ["I volantini si infilano nella ruota di {A} e trascinano via un pezzo di paraurti."],
        male: ["Tappezza di volantini il parabrezza: chi guida non vede niente e la gara di {A} finisce al muretto."]
      },
      guasto: {
        ok: ["Sul volantino c'è l'officina che ripara quel guasto: la chiamano e {A} riparte di slancio.",
          "Un volantino ripiegato fa da guarnizione al tubo che perde: regge e {A} continua a correre."],
        scappa: ["Lo richiamano in centro: il ragazzo lascia il pacco a terra e {A} resta senza meccanico."],
        ferito: ["Sventola i volantini sul fumo: prendono fuoco e il cofano di {A} diventa nero."],
        male: ["Tappa lo scarico con un pacco di volantini: il motore di {A} soffoca e tossisce l'ultima volta."]
      } },
    "La Signora dei Piccioni": { tag: "r",
      pitstop: {
        ok: ["La signora butta briciole fuori dal box, i piccioni liberano la corsia e la macchina di {A} passa.",
          "Il suo piccione ammaestrato porta in volo il dado mancante sul box: {A} riparte con tutte le ruote."],
        scappa: ["Al parco nessuno sfama i piccioni: la signora prende il sacco e {A} la perde di vista."],
        ferito: ["Rovescia il mangime sul cofano: i piccioni beccano la vernice e sull'auto di {A} restano buchini."],
        male: ["Cento piccioni invadono il box e si sdraiano sulle gomme nuove: la corsa di {A} è chiusa."]
      },
      guasto: {
        ok: ["C'era un piccione nel radiatore di {A}: la signora lo chiama per nome e lui esce.",
          "La signora sente il «pio» sbagliato tra il rombo e capisce dove perde aria: la tappano e {A} fila via."],
        scappa: ["Il motore spaventa i piccioni: la signora li raccoglie tutti e se ne va, salutando {A} con la mano."],
        ferito: ["Un piccione curioso si infila nel motore: per uscire svolazza e rompe una presa d'aria di {A}."],
        male: ["Versa mais nel serbatoio «per sbaglio di sacco»: il motore di {A} fa popcorn e muore."]
      } },
    "Il Tifoso con la Bandiera": { tag: "r",
      pitstop: {
        ok: ["Sventola la bandiera così forte che asciuga l'asfalto davanti al box: {A} riparte senza slittare.",
          "Il tifoso usa la bandiera per indicare dove fermarsi: chi guida ci arriva al millimetro e {A} esce prima."],
        scappa: ["Stasera gioca la sua squadra: il tifoso arrotola la bandiera e {A} non lo vede più."],
        ferito: ["Infilza per sbaglio l'ala con l'asta della bandiera: la macchina di {A} riparte con un buco."],
        male: ["La bandiera si avvolge intorno al volante prima che chi guida parta: {A} non va da nessuna parte."]
      },
      guasto: {
        ok: ["Il tifoso vede il fumo e urla «Il tubo!»: lo stringono al volo e la corsa di {A} continua.",
          "Toglie la polvere dai contatti con la punta della bandiera: la spia si spegne e {A} sorride."],
        scappa: ["«Questo motore non tifa!», fischia il signore della bandiera, e molla {A} per lo stadio."],
        ferito: ["Soffoca il fumo col drappo, che si appiccica e si porta via lo specchietto di {A}."],
        male: ["Ficca l'asta nel motore per trovare il rumore: qualcosa fa crac e la macchina di {A} non riparte."]
      } },
    "Il Detective della Domenica": { tag: "",
      pitstop: {
        ok: ["Con la lente il detective scova il bullone non stretto: la ruota di {A} smette di ballare.",
          "Nota un meccanico con le scarpe unte: c'è una perdita, la tappano e {A} schizza via."],
        scappa: ["Un panino scompare dal box accanto: il detective apre l'indagine e di {A} si scorda."],
        ferito: ["Spolvera l'auto in cerca di impronte col pennello duro: la vernice di {A} si riempie di righe."],
        male: ["Sigilla la macchina con il nastro come prova: nessuno può toccarla e {A} si ritira."]
      },
      guasto: {
        ok: ["«Il colpevole è il tubicino di destra!» Ha ragione: lo riattaccano e il motore di {A} canta.",
          "Segue la scia di gocce fino al tappo allentato, lo avvita e {A} non perde più niente."],
        scappa: ["Il colpevole era un tappo: caso troppo facile. Il detective si offende e abbandona la scuderia di {A}."],
        ferito: ["Interroga il paraurti strattonandolo: si stacca e l'auto di {A} gira senza."],
        male: ["Arresta il motore e lo spegne: nessuno riesce a liberarlo in tempo e la gara di {A} è andata."]
      } },
    "Il Cugino del Cugino": { tag: "",
      pitstop: {
        ok: ["Nessuno sa chi sia, ma ha un cric: quello del box è rotto e per {A} è la salvezza.",
          "«Ho fatto il gommista due settimane!» Per una volta basta: la ruota di {A} si monta bene."],
        scappa: ["Il cugino vero lo chiama per un trasloco: salta sul furgone e il box di {A} lo cerca invano."],
        ferito: ["Alza l'auto dal paraurti, «come fa suo cugino»: il paraurti gli resta in mano e l'auto di {A} va senza."],
        male: ["Monta le ruote con la colla perché «dura di più»: in curva si staccano tutte e {A} è fuori."]
      },
      guasto: {
        ok: ["Chiama il cugino del cugino del cugino, elettrauto: detta il rimedio e il motore di {A} rinasce.",
          "«L'auto di mio zio faceva lo stesso verso!» Era una fascetta: la stringono e {A} non ha più problemi."],
        scappa: ["Scopre che a cena c'è il pollo dalla zia: il cugino si dilegua e {A} non sa come si chiama."],
        ferito: ["«So io!», e tira un filo a caso: si spegne il faro e il vetro dell'auto di {A} si crepa."],
        male: ["Svuota l'olio per «pulire meglio»: il motore di {A} stride e si blocca."]
      } },
    "Lo Zio Barzellettiere": { tag: "r",
      pitstop: {
        ok: ["Lo zio attacca una barzelletta, i meccanici vogliono il finale e sbrigano tutto: {A} riparte subito.",
          "«La sai quella del cric?» Tutti si voltano, lo trovano e la sosta di {A} può cominciare."],
        scappa: ["C'è un matrimonio col microfono libero: lo zio si precipita a fare il brindisi e molla {A}."],
        ferito: ["Fa ridere il meccanico mentre alza l'auto: il cric trema e la macchina di {A} si ammacca sotto."],
        male: ["La barzelletta dello zio dura mezz'ora, nessuno lo ferma: il tempo di {A} è scaduto."]
      },
      guasto: {
        ok: ["Il motore scotta: lo zio fa ridere chi guida, che alza il piede dal gas, e la macchina di {A} si raffredda.",
          "Imita il motore guasto per scherzo, il meccanico riconosce il suono e la cinghia di {A} è salva."],
        scappa: ["Il guasto non ride alle sue battute: lo zio si offende, si mette la giacca e abbandona {A}."],
        ferito: ["Sul finale della battuta dà una manata al cofano: l'auto di {A} si porta l'impronta."],
        male: ["Prova la battuta del petardo vicino al serbatoio: fumo, spavento e {A} chiama il carro attrezzi."]
      } },
    "Quello che ha Perso le Chiavi": { tag: "",
      pitstop: {
        ok: ["Cerca le chiavi sotto l'auto, per caso, e trova un bullone caduto: la ruota di {A} è al sicuro.",
          "Nelle tasche ha pure la chiave inglese che mancava: con quella {A} esce dal box in un lampo."],
        scappa: ["Ricorda le chiavi lasciate sul treno: corre in stazione e il box di {A} non lo rivede."],
        ferito: ["Cerca le chiavi nel cofano, poi lo chiude con la torcia dentro: la macchina di {A} ha un bozzo in più."],
        male: ["Ha in tasca anche la chiave di avviamento, ma la tasca è bucata: la macchina di {A} non parte più."]
      },
      guasto: {
        ok: ["Il tintinnio nel motore erano le sue chiavi! Le riprende felice e {A} non sente più nulla.",
          "Abituato a cercare ovunque, guarda nell'angolo più strano e trova il tubo staccato di {A}."],
        scappa: ["La portinaia ha le sue chiavi: lui corre a casa e a {A} non resta che aspettare invano."],
        ferito: ["Pensa che le chiavi siano dietro il cruscotto e lo smonta: a {A} restano pezzi che penzolano."],
        male: ["Toglie la batteria per cercarci sotto e la dimentica nel prato: il motore di {A} tace."]
      } },
    "Il Nonno con la Radiolina": { tag: "",
      pitstop: {
        ok: ["Il nonno sente alla radiolina che sta per piovere, si montano le gomme giuste e {A} ci guadagna.",
          "Alla radio danno una marcetta: il nonno batte il tempo col bastone e la sosta di {A} vola."],
        scappa: ["C'è la finale di bocce alla radio: il nonno si siede in disparte e il box di {A} lo ha perso."],
        ferito: ["Il nonno appoggia l'antenna sulla ruota per il segnale: alla partenza riga tutta la fiancata di {A}."],
        male: ["Si addormenta appoggiato al tasto che spegne l'auto: nessuno osa svegliarlo e {A} perde la gara."]
      },
      guasto: {
        ok: ["«Il motore gracchia come la mia radio: è un filo.» Lo stringe piano piano e {A} torna in onda.",
          "Spegne la radiolina e sente un sibilo: la gomma si sgonfia, la cambiano e la corsa di {A} continua."],
        scappa: ["La radiolina ha finito le pile: il nonno parte a comprarle e {A} non lo rivede."],
        ferito: ["Il nonno solleva il cofano col bastone per ascoltare meglio: lo piega, e {A} riparte con una gobba sul muso."],
        male: ["Collega la radiolina alla batteria dell'auto: si scarica tutta e {A} resta al buio."]
      } },
    "La Cantante di Matrimoni": { tag: "r",
      pitstop: {
        ok: ["Attacca un ritornello da matrimonio: i meccanici si muovono a ritmo e la sosta di {A} dura un attimo.",
          "Un acuto fa cadere il dado incastrato nel cerchio: la ruota esce da sola e {A} ringrazia."],
        scappa: ["Un matrimonio a sorpresa la chiama di corsa: la cantante si sistema i capelli e saluta {A} cantando."],
        ferito: ["Sul finale dell'acuto il vetro dell'abitacolo si incrina e l'auto di {A} riparte crepata."],
        male: ["Il microfono si impiglia nel serbatoio e lo stacca: la macchina di {A} resta senza benzina."]
      },
      guasto: {
        ok: ["Riconosce la nota stonata del motore: è la marmitta, stretta lì, e l'auto di {A} canta intonata.",
          "Canta piano per calmare chi guida in panico: cambia marcia bene e la corsa di {A} continua."],
        scappa: ["Il motore le copre la voce: offesa, stacca il microfono e se ne va, con un inchino a {A}."],
        ferito: ["Dà un «do» così alto che scoppia un faro davanti, e {A} vede i pezzi per terra."],
        male: ["Attacca l'amplificatore alla batteria per la canzone finale: tutto spento, {A} a piedi."]
      } },
    "Il Pupazzo Mascotte": { tag: "r",
      pitstop: {
        ok: ["La mascotte balla davanti al box: i meccanici, di buonumore, lavorano a ritmo e {A} esce in un attimo.",
          "Una ruota rotola via: la mascotte la ferma con la pancia morbida e la sosta di {A} continua."],
        scappa: ["Un bambino vuole la mascotte al compleanno: il pupazzo ci va saltellando e {A} resta senza."],
        ferito: ["La testona del pupazzo urta lo specchietto, che si stacca: la macchina di {A} riparte mezza cieca."],
        male: ["Il pupazzo si siede sull'auto per una foto e non riesce più ad alzarsi: {A} non riparte."]
      },
      guasto: {
        ok: ["Con la zampona il pupazzo abbassa il cofano che vibrava: il rumore cessa e {A} continua.",
          "La mascotte sventaglia il motore fumante con le orecchie: si raffredda e {A} respira."],
        scappa: ["Dentro il costume fa troppo caldo: il ragazzo se lo toglie, va al mare e molla {A}."],
        ferito: ["La coda della mascotte si infila nella ventola e strappa la griglia anteriore di {A}."],
        male: ["Il pelo del pupazzo vola nel motore e lo intasa: la gara di {A} si spegne tra i fiocchi."]
      } },
    "Quello Allergico a Tutto": { tag: "",
      pitstop: {
        ok: ["Starnutisce così forte che il sassolino schizza via dal freno: la macchina di {A} riparte pulita.",
          "Gli pizzica il naso: controlla, trova una perdita di benzina e la chiudono prima che {A} resti a secco."],
        scappa: ["Il lubrificante gli fa venire le bolle: si gratta, chiede scusa a {A} e corre in farmacia."],
        ferito: ["Uno starnuto mentre tiene l'ala la spedisce contro il muro: l'auto di {A} riparte sbeccata."],
        male: ["È allergico alla gomma: starnutisce quaranta volte col cric in mano e {A} non riparte in tempo."]
      },
      guasto: {
        ok: ["Un colpo di tosse gli dice che c'è fumo d'olio: lo indica prima degli altri e {A} evita il guaio.",
          "Allergico al polline, scopre che il filtro è pieno di fiori: lo pulisce e {A} respira."],
        scappa: ["Il motore è pieno di polvere: tra uno starnuto e l'altro si scusa, va all'aria aperta e lascia {A}."],
        ferito: ["Starnutisce con la chiave in mano: colpisce il cofano e l'auto di {A} si ammacca."],
        male: ["Spruzza il suo spray antiacari nel motore: si spegne di colpo e {A} resta lì."]
      } },

    // ---------------- 💰 LO SPONSOR ----------------
    "La Banca della Città": { tag: "",
      caos: {
        ok: ["Ala spaccata: la banca apre la cassaforte, conta le banconote due volte e {A} ha l'ala nuova.",
          "Serve un treno di gomme: il direttore rompe il suo salvadanaio a porcellino e le paga a {A}. ¦ Ci metteva i soldi dalla prima comunione."],
        perde: ["Cuffie rotte al muretto: la banca le ricompra a {A}, legge il saldo e chiude il conto per sempre."],
        ferito: ["Manca un cofano: la banca ne paga uno usato a rate. La macchina di {A} gira con un cofano verde pisello."],
        male: ["Finita la benzina: in banca dicono di prendere il numerino. {A} ha il 94 e la gara finisce qui. ¦ Servono il 12."]
      },
      reclamo: {
        ok: ["Multa per scritta troppo grande: la banca la rifà piccola come le clausole dei suoi contratti. {A} esulta. ¦ Quelle non le legge nessuno.",
          "Multa per rumore: il cassiere la paga in monetine da un centesimo. I commissari si arrendono a {A}. ¦ Contano ancora adesso."],
        perde: ["Multa per box in disordine: la banca la paga, scrive «cliente a rischio» e toglie i soldi a {A}. ¦ Con la penna con la catenella."],
        ferito: ["Multa per specchietto irregolare: il direttore lo pignora. La macchina di {A} corre con uno solo. ¦ Lo mette nel caveau."],
        male: ["Multa da saldare subito, ma lo sportello della banca chiude a mezzogiorno. La gara di {A} finisce qui. ¦ Riapre lunedì."]
      } },
    "La Fabbrica di Gomme": { tag: "",
      caos: {
        ok: ["Gomma a terra: la fabbrica ne sforna una ancora tiepida col nome di {A} stampato sul fianco.",
          "Si stacca l'ala: il gommista la riattacca con la mescola da corsa e {A} ha un'ala che rimbalza. ¦ Boing."],
        perde: ["Gomme finite: la fabbrica ne regala quattro a {A}, poi passa a sponsorizzare i carrelli della spesa."],
        ferito: ["Manca il paraurti: la fabbrica ci lega quattro copertoni. La macchina di {A} sembra un molo del porto."],
        male: ["Il conto delle gomme va saldato subito e la fabbrica si riprende le quattro ruote. {A} resta a piedi."]
      },
      reclamo: {
        ok: ["Multa per le sgommate in corsia: il gommista le cancella con la sua gomma gigante e {A} passa.",
          "Indagine sulle gomme troppo calde di {A}: la fabbrica ci cuoce sopra due uova e sono appena tiepide. ¦ Sode."],
        perde: ["Multa per stridio delle gomme: la fabbrica la paga a {A}, poi giura di produrre solo pantofole."],
        ferito: ["Multa per gomme irregolari: la fabbrica presta quelle di un trattore. La macchina di {A} pende avanti."],
        male: ["Multa per gomme senza timbro: il timbro è chiuso in fabbrica, che è in ferie. La gara di {A} finisce qui."]
      } },
    "La Compagnia Aerea": { tag: "r",
      caos: {
        ok: ["Si spacca l'alettone: la compagnia aerea ne manda uno per posta aerea e {A} lo monta caldo di stiva. ¦ Ha fatto scalo solo due volte.",
          "Mancano le gomme: le hostess le portano sul carrello delle bibite e {A} le ha in un attimo. ¦ «Lisce o gassate?»"],
        perde: ["Finita la benzina: la compagnia fa il pieno a {A}, annuncia che la rotta è soppressa e non torna più."],
        ferito: ["Serve un'ala: la compagnia la spedisce in stiva. Arriva ammaccata come una valigia sulla macchina di {A}. ¦ Come tutte."],
        male: ["Si spezza il volante: quello nuovo la compagnia l'ha spedito a Oslo. La gara di {A} finisce qui. ¦ Sta benissimo."]
      },
      reclamo: {
        ok: ["Multa per macchina troppo pesante: la compagnia toglie un bagaglio a mano e {A} passa la pesa. ¦ Dentro c'erano solo mutande.",
          "Multa per sosta troppo veloce: la compagnia segna tre ore di ritardo sul tabellone e {A} è in regola."],
        perde: ["Multa per clacson: la compagnia la paga a {A} in punti miglia e poi cancella la sponsorizzazione."],
        ferito: ["Multa per portiera che sbatte: la compagnia la sigilla col nastro dei bagagli. {A} corre col «fragile». ¦ Ora sì che la trattano bene."],
        male: ["Multa non pagata: l'ufficio rimborsi della compagnia risponde fra sei mesi. La gara di {A} finisce qui. ¦ Il numero verde suona a vuoto."]
      } },
    "Il Gigante dei Computer": { tag: "",
      caos: {
        ok: ["Volante rotto: il gigante manda un joystick e la macchina di {A} guadagna due posti. ¦ Turbo sulla X.",
          "Radio bruciata: l'informatico la spegne e la riaccende. Funziona, e il muretto di {A} applaude commosso."],
        perde: ["Cuffie rotte: il gigante le ricompra a {A}, chiede di accettare i termini e, al «no», si disconnette."],
        ferito: ["Specchietto rotto: ci montano un tablet. La macchina di {A} vede dietro con dieci secondi di ritardo."],
        male: ["Serve benzina: il computer che la paga avvia un aggiornamento di tre ore. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per numero illeggibile: il gigante lo proietta sul fumo dello scarico. I commissari applaudono {A}.",
          "Indagine sul limite in corsia: l'informatico stampa trecento pagine di dati e {A} ne esce a testa alta."],
        perde: ["Multa per antenna troppo lunga: il gigante la paga a {A} e poi annuncia che la scuderia non è più supportata."],
        ferito: ["Multa per scarico rumoroso: ci infilano dentro un mouse col filo. La macchina di {A} ha la coda."],
        male: ["Multa per antenna: il sito per pagarla chiede di riconoscere i semafori, all'infinito. {A} va a casa."]
      } },
    "La Catena di Supermercati": { tag: "",
      caos: {
        ok: ["Bulloni finiti: il supermercato li ha in offerta tre per due e la macchina di {A} è come nuova. ¦ Il terzo è in omaggio.",
          "Gomme lisce: la cassiera le passa sul nastro, usa i suoi punti spesa e le regala a {A}. ¦ Addio servizio di pentole."],
        perde: ["Si rompe un'ala: il supermercato la ricompra a {A} e poi toglie la scuderia dal volantino per sempre."],
        ferito: ["Manca il musetto: il supermercato ci monta il davanti di un carrello. La macchina di {A} tira a sinistra. ¦ Ha pure la monetina."],
        male: ["Serve benzina: il supermercato la dà solo con la tessera, e {A} l'ha lasciata a casa. La gara finisce qui."]
      },
      reclamo: {
        ok: ["Multa per scritta troppo grande: il supermercato ci incolla sopra il bollino «meno 50%» e {A} passa. ¦ I commissari vogliono comprarla.",
          "Multa per meccanici in ciabatte: il supermercato presta le scarpe del magazzino e la multa di {A} salta."],
        perde: ["Multa per rumore: il supermercato la paga a {A}, ma stacca l'adesivo: cerca scuderie più silenziose."],
        ferito: ["Fanale non a norma: il supermercato ci fissa una torcia da un reparto. La macchina di {A} è strabica."],
        male: ["Multa altissima: la cassiera del supermercato mette il cartello «cassa chiusa». La gara di {A} finisce qui. ¦ Si accomodi alla due."]
      } },
    "L'Acciaieria": { tag: "p",
      caos: {
        ok: ["Ala spezzata: l'acciaieria ne cola una nuova, la soffia per raffreddarla e la macchina di {A} è a posto.",
          "Bulloni finiti: gli operai ne battono dodici sull'incudine, cantando, e {A} li incassa ancora caldi."],
        perde: ["Si piega l'alettone: l'acciaieria lo raddrizza a {A}, poi sposta i soldi su un ponte, che rende di più."],
        ferito: ["Si stacca un cofano: saldano su un tombino. La macchina di {A} ha scritto «fognature» in fronte."],
        male: ["Portiera rotta: ne montano una di ghisa da due quintali. La macchina di {A} si inclina e resta lì."]
      },
      reclamo: {
        ok: ["Multa per carrozzeria fragile: il fabbro ci batte col martello, suona come una campana e {A} esulta.",
          "Multa per peso sotto il minimo: l'operaio presta a {A} il suo portachiavi d'acciaio. Ora va benissimo. ¦ Due chili."],
        perde: ["Multa per scintille sull'asfalto: l'acciaieria la paga a {A} in lingotti e spegne per sempre i forni."],
        ferito: ["Multa per spigoli taglienti: l'operaio li smussa con la mola. La macchina di {A} è corta di mezzo muso."],
        male: ["Multa sul peso: l'acciaieria insiste che la sua incudine nel baule non conta. La gara di {A} finisce qui."]
      } },
    "Il Pastificio": { tag: "",
      caos: {
        ok: ["Ala rotta: il pastificio vende un camion di rigatoni e la macchina di {A} ne ha una nuova.",
          "Si allenta un bullone: il pastificio presta la sfoglina, che chiude il pezzo di {A} come un raviolo. ¦ Non si apre più."],
        perde: ["Gomma bucata: il pastificio la paga a {A}, poi passa a sponsorizzare la gara di bocce e saluta."],
        ferito: ["Si stacca un parafango: il pastificio lo rifà in pasta all'uovo. {A} corre col pezzo che si ammoscia. ¦ È cotto al dente, per ora."],
        male: ["Finiti i soldi per la benzina: il pastificio offre solo farfalle. La gara di {A} finisce qui. ¦ Non volano."]
      },
      reclamo: {
        ok: ["Multa per fumo dal motore: il pastificio solleva il coperchio e mostra che è vapore di pasta. {A} passa. ¦ Manca il sale.",
          "Multa per sosta lunga: il pastificio prova che è il tempo di cottura giusto, undici minuti. {A} vince."],
        perde: ["Multa per rumore: il pastificio la paga a {A}, conta quanti spaghetti erano e chiude la dispensa. ¦ Mancavano tre."],
        ferito: ["Scarico fuori norma: il pastificio lo tappa con un maccherone. La macchina di {A} fischia a ogni curva. ¦ Fischia in do."],
        male: ["Multa da pagare: il pastificio propone mille chili di stelline. I commissari fermano la gara di {A}."]
      } },
    "La Fabbrica di Cioccolato": { tag: "",
      caos: {
        ok: ["Crepa nell'ala: il cioccolatiere la stucca col fondente, che al vento si indurisce. {A} esulta.",
          "Benzina da pagare: la fabbrica la baratta con una fontana di cioccolato e la macchina di {A} profuma."],
        perde: ["Manca un bullone: la fabbrica lo compra a {A} e poi passa a sponsorizzare le uova di Pasqua."],
        ferito: ["Specchietto perso: ne incollano uno di stagnola da uovo. La macchina di {A} luccica e non riflette nulla."],
        male: ["Ala da rifare: la fabbrica la modella in cioccolato al latte. C'è il sole, e la gara di {A} si scioglie qui."]
      },
      reclamo: {
        ok: ["Multa per macchie sul casco: il cioccolatiere spiega che è lo stemma e {A} la scampa. ¦ Sa di nocciola.",
          "Multa per macchina troppo leggera: la fabbrica la zavorra con tavolette da un chilo e {A} esulta."],
        perde: ["Multa per carta di cioccolatini in pista: la fabbrica la paga a {A}, si offende e torna ai budini."],
        ferito: ["Multa per tubo che gocciola: lo tappano con un cremino. La macchina di {A} lascia una striscia marrone."],
        male: ["Indagine sul serbatoio: dentro c'è cioccolata calda, errore del fattorino. La gara di {A} finisce qui."]
      } },
    "La Compagnia di Assicurazioni": { tag: "s",
      caos: {
        ok: ["Ala distrutta: il perito dell'assicurazione la guarda, piange e paga tutto. {A} esulta. ¦ Evento storico.",
          "Benzina rovesciata ai box: a pagina 80 la polizza di {A} copre proprio quello e il pieno è gratis."],
        perde: ["Cuffie in frantumi: l'assicurazione le rimborsa a {A} e disdice il contratto: troppi guai."],
        ferito: ["Portiera persa: c'è la franchigia, l'assicurazione ne paga mezza. {A} corre con mezza portiera. ¦ Mezza sicurezza."],
        male: ["Gomme finite: l'assicurazione manda il modulo, venti pagine da compilare. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per musetto troppo lungo: l'assicuratore lo misura con la sua clausola e risulta corto. {A} passa.",
          "Indagine sul serbatoio di {A}: l'assicuratore legge la polizza ad alta voce e i commissari si addormentano. ¦ Era solo a pagina 3."],
        perde: ["Multa per guida spericolata: l'assicurazione paga, cambia la classe di {A} e scappa a gambe levate. ¦ Ora è in quattordicesima."],
        ferito: ["Multa per paraurti che penzola: il perito lo toglie per prudenza. {A} corre senza paraurti."],
        male: ["Multa salata: la polizza copre tutto tranne le multe di {A}. Lo dice in piccolo, e la gara finisce qui."]
      } },
    "Il Corriere Espresso": { tag: "",
      caos: {
        ok: ["Volante rotto: il corriere suona, fa firmare e consegna il nuovo a {A} in trenta secondi netti.",
          "Ala volata via: il fattorino la raccoglie, la imballa e la recapita a {A} con il suo scotch marrone."],
        perde: ["Gomme finite: il corriere le porta a {A}, legge «consegna gratuita» e disdice il contratto per sempre."],
        ferito: ["Serve un muso nuovo: arriva nel pacco, schiacciato nell'angolo. La macchina di {A} ha il naso storto."],
        male: ["Il serbatoio di ricambio va ritirato in deposito, orario nove-dodici. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per box senza estintore, da pagare subito: il fattorino, sempre di corsa, ne recapita uno a {A}.",
          "Multa per targa mancante: il corriere appiccica un'etichetta di spedizione. {A} viaggia come «fragile»."],
        perde: ["Multa per scatole ai box: il corriere la paga a {A}, le carica sul furgone e non torna più."],
        ferito: ["Multa per portiera aperta: il fattorino la chiude con tre giri di scotch. La macchina di {A} è imballata."],
        male: ["La multa per rumore arriva al vicino di casa: il corriere sbaglia citofono e la gara di {A} finisce qui."]
      } },
    "I Distributori di Benzina": { tag: "",
      caos: {
        ok: ["Serbatoio a secco: il benzinaio arriva con due taniche, fa il pieno a {A} e pulisce pure il vetro. ¦ Senza mancia non se ne va.",
          "Gomma sgonfia e niente compressore: il distributore presta il suo, a monetine, e {A} riparte liscio."],
        perde: ["Si rompe il bocchettone: il distributore lo ricompra a {A}, chiude per turno e non riapre più."],
        ferito: ["Manca il tappo del serbatoio: il benzinaio ci infila uno straccio. {A} corre con lo straccio al vento. ¦ Il benzinaio lo vuole indietro."],
        male: ["Finita la benzina: il distributore è in sciopero, con tanto di cartello. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per carburante strano: il benzinaio fa annusare la tanica ai commissari, è regolare. {A} passa.",
          "Multa per macchina sporca di fango: il distributore la passa sotto i suoi rulloni e {A} splende. ¦ Con la cera."],
        perde: ["Multa per odore di benzina: il distributore la paga a {A} e ritira i soldi, offeso a morte."],
        ferito: ["Multa per vetro sporco: il benzinaio lo sfrega così forte che si porta via il tergicristallo di {A}."],
        male: ["Multa da pagare: il self-service del distributore si mangia la banconota di {A}. La gara finisce qui."]
      } },
    "La Casa di Moda": { tag: "r",
      caos: {
        ok: ["Strappo nel telone del cofano: la sarta lo cuce al volo, a punto croce, e la macchina di {A} sfila.",
          "Portiera staccata: lo stilista la appunta con due spilloni e la dichiara tendenza. {A} applaude."],
        perde: ["Gomme da comprare: lo stilista le paga a {A}, poi decide che le ruote sono passate di moda."],
        ferito: ["Si rompe l'ala: la sostituiscono con un fiocco gigante di taffetà. La macchina di {A} sembra un pacco regalo."],
        male: ["Ala da pagare: la casa di moda ha speso tutto in piume di struzzo. La gara di {A} finisce qui. ¦ Favolose."]
      },
      reclamo: {
        ok: ["Multa per meccanici in ciabatte: lo stilista le presenta come la nuova collezione e {A} ne esce da icona.",
          "Multa per colori troppo accesi: la sarta spegne tutto con un velo di tulle. {A} passa l'esame."],
        perde: ["Multa per tute non a norma: la casa di moda la paga a {A}, ma trova la scuderia «così scorsa stagione»."],
        ferito: ["Multa per vernice scrostata: la coprono con toppe leopardate. La macchina di {A} è maculata."],
        male: ["Multa per lo strascico sulla macchina: lo stilista rifiuta di tagliarlo. Bandiera nera, {A} va a casa."]
      } },
    "La Compagnia di Crociere": { tag: "r",
      caos: {
        ok: ["Si buca il serbatoio: la crociera manda il suo saldatore di scialuppe e {A} non perde più una goccia.",
          "Senza cuffie al muretto: la crociera presta la sirena della nave e il pilota sente {A} benissimo. ¦ Anche in Grecia."],
        perde: ["Ala spezzata: la crociera la paga a {A}, poi suona due volte e salpa coi soldi per i Caraibi."],
        ferito: ["Finestrino rotto: la crociera monta un oblò. La macchina di {A} ha un buco tondo che fischia. ¦ Vista pista."],
        male: ["Il camion dei ricambi è salito per errore sulla nave: la gara di {A} finisce qui. ¦ Rientra domenica."]
      },
      reclamo: {
        ok: ["Multa per troppa gente al muretto: la crociera li dichiara animatori in servizio e {A} la scampa.",
          "Multa per rumore: la crociera invita i commissari al ballo di gruppo, e non sentono più niente. {A} passa."],
        perde: ["Multa per bandiera irregolare: la crociera la paga, ammaina la sua e salpa senza {A}."],
        ferito: ["Multa per paraurti basso: la crociera ci lega un salvagente. La macchina di {A} corre con la ciambella. ¦ Non si sa mai."],
        male: ["Multa enorme: il capitano dice che prima si salva la cassa e cala la scialuppa. La gara di {A} finisce qui."]
      } },
    "La Gioielleria del Corso": { tag: "",
      caos: {
        ok: ["Bullone perso: il gioielliere lo rifà con la lente all'occhio, al millimetro. {A} applaude.",
          "Serve benzina: la gioielliera impegna un collier col benzinaio e il serbatoio di {A} è pieno."],
        perde: ["Ala rotta: il gioielliere la paga a {A} in contanti, guarda i graffi e chiude la vetrina per sempre."],
        ferito: ["Fanale rotto: ci incastonano un diamante finto. La macchina di {A} ha un occhio solo che brilla."],
        male: ["Volante da ricomprare: la cassaforte della gioielleria si apre domattina alle nove. {A} torna a casa."]
      },
      reclamo: {
        ok: ["Indagine sul peso: il gioielliere usa la bilancia da brillanti, dimostra tre grammi in regola e {A} esulta.",
          "Multa per vernice opaca: la gioielliera lucida col panno finché il commissario si specchia. {A} passa."],
        perde: ["Multa per polvere sul cofano: la gioielleria la paga a {A}, ma non può mettere il nome su una cosa così."],
        ferito: ["Multa per targa piccola: l'orefice ne incide una d'argento, pesantissima. La macchina di {A} pende."],
        male: ["Multa per clacson: in gioielleria accettano solo oro e i commissari solo soldi. {A} va a casa."]
      } },
    "Il Mobilificio": { tag: "",
      caos: {
        ok: ["Si smonta l'alettone: il mobilificio manda il montatore con la brugola e {A} lo riha in un minuto.",
          "Si rompe il sedile: il mobilificio scarica una poltrona su misura e il pilota di {A} sta come un re."],
        perde: ["Viti finite: il mobilificio le porta a {A}, presenta il conto e si ritira dalle corse per sempre."],
        ferito: ["Ala nuova in scatola di montaggio: avanzano tre viti e sulla macchina di {A} l'ala balla. ¦ Non si sa a cosa servano."],
        male: ["Serve un ricambio: il mobilificio consegna in otto settimane. La gara di {A} finisce qui. ¦ Salvo ritardi."]
      },
      reclamo: {
        ok: ["Multa per alettone troppo alto: il montatore gli accorcia le gambe, come a un tavolino, e {A} è in regola.",
          "Multa per officina senza sedie per i commissari: il mobilificio scarica tre divani e {A} ottiene il perdono. ¦ I commissari sono ancora lì."],
        perde: ["Multa per volume della radio: il mobilificio la paga a {A}, carica il divano omaggio e se ne va."],
        ferito: ["Multa per specchietto piccolo: il mobilificio monta uno specchio da armadio. La macchina di {A} pende."],
        male: ["Indagine sul fondo della macchina: il montatore la smonta e perde le istruzioni. La gara di {A} finisce qui."]
      } },
    "La Fabbrica di Motorini": { tag: "",
      caos: {
        ok: ["Volante rotto: montano un manubrio da motorino e la macchina di {A} impenna dalla gioia.",
          "Finita la benzina: il collaudatore arriva in sella con due taniche, a zig zag, e la macchina di {A} riparte."],
        perde: ["Faro rotto: la fabbrica lo cambia a {A}, poi annuncia che sponsorizzerà solo mezzi a due ruote."],
        ferito: ["Gomma a terra: c'è solo il ruotino di uno scooter. La macchina di {A} zoppica a destra."],
        male: ["Motore da ricomprare: la fabbrica ne porta uno da cinquanta centimetri cubi. La gara di {A} si spegne qui."]
      },
      reclamo: {
        ok: ["Multa per troppo rumore: il meccanico, che smarmitta da quando ha quindici anni, zittisce lo scarico di {A}.",
          "Multa per sosta in doppia fila ai box: il collaudatore la sposta a spinta, come un motorino, e {A} passa."],
        perde: ["Multa per impennata ai box: la fabbrica la paga a {A}, sequestra il casco e ritira il nome."],
        ferito: ["Multa per specchietti mancanti: ne avvitano due da scooter. La macchina di {A} ha le orecchie."],
        male: ["Multa per il bauletto sul tetto: la fabbrica non vuole toglierlo. La macchina di {A} è fuori gara."]
      } },
    "Lo Studio Legale": { tag: "s",
      caos: {
        ok: ["Ala schiacciata da un camion della pista: l'avvocato scrive due righe e la pista la ripaga a {A}.",
          "Gomme consegnate sbagliate: lo studio legale minaccia causa al gommista e {A} ha quelle giuste, gratis."],
        perde: ["Si spezza il volante: lo studio lo paga a {A}, manda la parcella e rescinde il contratto. ¦ La parcella è più lunga del volante."],
        ferito: ["Faro rotto: l'avvocato vieta di toccarlo, è una prova. La macchina di {A} corre col faro penzoloni. ¦ È il reperto A."],
        male: ["Manca la benzina: l'avvocato chiede un rinvio al mese prossimo. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per scarico rumoroso: l'avvocato cita pagina 300 del regolamento e i commissari chiedono scusa a {A}. ¦ Nessuno era arrivato oltre la 4.",
          "Indagine per meccanici in pigiama: l'avvocato arriva in vestaglia e sostiene che è moda. {A} vince."],
        perde: ["Multa per numero storto: l'avvocato la fa annullare, poi chiede a {A} il saldo e chiude il fascicolo."],
        ferito: ["Multa per alettone largo: l'avvocato patteggia, se ne sega un pezzo. {A} corre con l'ala zoppa."],
        male: ["Multa da poco, ma l'avvocato grida «obiezione» ai commissari: squalifica, e la gara di {A} finisce qui."]
      } },
    "Il Canale Televisivo": { tag: "r",
      caos: {
        ok: ["Gomme finite: parte una televendita in diretta, chiamano in tremila e {A} ha quattro gomme nuove.",
          "Ala rotta: il regista la fa rifare dallo scenografo, in cartone dorato, e la macchina di {A} buca lo schermo."],
        perde: ["Radio guasta: il canale la ricompra a {A}, guarda gli ascolti e cambia programma senza salutare."],
        ferito: ["Paraurti perso: mettono un pezzo di scenografia. La macchina di {A} ha davanti mezza finta cucina."],
        male: ["Serve benzina: il canale manda la pubblicità proprio al pieno e non torna più in onda. {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per taglio di curva: il canale manda la moviola, rallenta, ingrandisce e {A} ne esce alla grande.",
          "Multa per parolacce via radio: il regista ci mette sopra il «bip» in diretta. Indagine chiusa per {A}. ¦ Bip."],
        perde: ["Multa per box noioso: il canale la paga a {A}, ma preferisce seguire una gara di lumache."],
        ferito: ["Multa per scritta spenta: ci avvitano un riflettore da studio. La macchina di {A} ha il cofano fuso."],
        male: ["Multa per telecamere abusive sul casco: ne trovano diciannove, tutte del canale. {A} va fuori gara."]
      } },
    "La Torrefazione del Caffè": { tag: "",
      caos: {
        ok: ["Meccanici addormentati e gomma a terra: la torrefazione serve un giro di espresso e {A} riparte in un lampo.",
          "Ala rotta: la torrefazione ne paga una nuova coi soldi delle cialde, e la macchina di {A} è perfetta."],
        perde: ["Cuffie annegate nel cappuccino: la torrefazione le ricompra a {A} e va a sponsorizzare il tè."],
        ferito: ["Si buca il radiatore: il barista lo tappa coi fondi di caffè. La macchina di {A} fuma come una moka. ¦ Ci legge pure il futuro."],
        male: ["Soldi della benzina spesi in macinini: il serbatoio di {A} è vuoto e la gara finisce qui."]
      },
      reclamo: {
        ok: ["Multa per odore strano: la torrefazione rovescia un sacco di chicchi e si sente solo caffè. {A} passa.",
          "Multa per sosta irregolare: il barista l'ha vista e la racconta per un'ora. I commissari mollano {A}."],
        perde: ["Multa per fumo nero: la torrefazione la paga a {A} in contanti e si porta via soldi e moka."],
        ferito: ["Scarico troppo corto: il barista ci avvita una caffettiera. La macchina di {A} borbotta e sputa."],
        male: ["Multa da pagare: la torrefazione ha solo buoni colazione. I commissari bloccano la gara di {A}. ¦ Cornetto escluso."]
      } },
    "Il Parco Acquatico": { tag: "r",
      caos: {
        ok: ["Radiatore a secco: il bagnino lo riempie col tubo dello scivolo. La macchina di {A} riparte fresca.",
          "Alettone rotto: montano una tavola da surf del parco e la macchina di {A} cavalca il rettilineo."],
        perde: ["Gomme da pagare: il parco le salda a {A} in monete da armadietto, chiude per fine stagione e saluta."],
        ferito: ["Portiera persa: la sostituiscono con un salvagente a papera. La macchina di {A} starnazza in curva."],
        male: ["Serbatoio rotto: il parco manda un canotto gonfiabile. Perde benzina e la gara di {A} finisce in pozza."]
      },
      reclamo: {
        ok: ["Multa per tute inzuppate: il bagnino fischia, spiega che è il regolamento piscina e {A} è in regola.",
          "Indagine sul casco del pilota di {A}: è la cuffia da piscina a fiori, e il bagnino la fa passare."],
        perde: ["Multa per schizzi ai commissari: il parco la paga a {A}, asciuga il nome dalla macchina e se ne va."],
        ferito: ["Multa per scarico bollente: ci infilano un tubo dello scivolo. La macchina di {A} fa le bolle."],
        male: ["Multa per onda nella corsia box: il parco ha aperto la piscina lì. Il motore beve e {A} torna a casa."]
      } },
    "La Fabbrica di Occhiali": { tag: "",
      caos: {
        ok: ["Si crepa il parabrezza: la fabbrica di occhiali monta una lente gigante e {A} vede pure le formiche.",
          "Vite persa nello specchietto: l'ottico la rimette col cacciavitino degli occhiali e {A} non perde un secondo."],
        perde: ["Faro rotto: la fabbrica di occhiali lo rifà a {A}, poi dice che non vede un futuro e se ne va."],
        ferito: ["Manca il parabrezza: l'ottico monta due lenti rotonde. La macchina di {A} ha un buco sul naso. ¦ Sembra un professore."],
        male: ["Parabrezza nuovo graduato per miopi: il pilota vede due piste e sceglie il prato. La gara di {A} finisce qui. ¦ Ha scelto quella finta."]
      },
      reclamo: {
        ok: ["Multa per scritta invisibile: la fabbrica presta gli occhiali al commissario, che la legge. {A} passa.",
          "Multa per bandiera ignorata: l'ottico fa la prova della vista al commissario: sbaglia le lettere. {A} esulta."],
        perde: ["Multa per luci accese: la fabbrica di occhiali la paga a {A} e ritira i soldi: troppi riflettori."],
        ferito: ["Vetro fuori norma: l'ottico lo leviga con la mola delle lenti. La macchina di {A} ha il parabrezza a onde."],
        male: ["Multa da pagare: l'ottico legge la cifra senza occhiali e versa un euro. La gara di {A} finisce qui."]
      } },
    "L'Impresa di Costruzioni": { tag: "r",
      caos: {
        ok: ["Ala crollata: il muratore la rimette su a filo di piombo e la macchina di {A} è più dritta di prima.",
          "Serve un cric: l'impresa alza la macchina con la gru, cambiano le ruote e {A} esulta dal basso."],
        perde: ["Cofano volato via: l'impresa lo ripaga a {A}, poi lascia i lavori a metà e va in un altro cantiere."],
        ferito: ["Si rompe il paraurti: ci montano una transenna. La macchina di {A} ha i nastri bianchi e rossi."],
        male: ["Ruota da ricomprare: l'impresa promette «lunedì». Lunedì di quale mese non si sa, e {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per polvere in pista: il capocantiere mostra il permesso di scavo, col timbro, e {A} passa.",
          "Multa per meccanici senza casco: l'impresa ne ha duecento gialli e li distribuisce. {A} è in regola."],
        perde: ["Multa per betoniera parcheggiata ai box: l'impresa la paga, carica la betoniera e lascia {A}."],
        ferito: ["Multa per altezza irregolare: il muratore spiana il tetto col frattazzo. La macchina di {A} è liscia e bassa."],
        male: ["Multa per il muretto in mattoni costruito attorno alla macchina: non si esce più. La gara di {A} finisce qui."]
      } },
    "Il Marchio di Orologi": { tag: "",
      caos: {
        ok: ["Volante rotto: l'orologiaio lo rimonta con la lente, vite per vite, in tre secondi esatti. {A} esulta.",
          "Macchina di sicurezza lentissima: il marchio la cronometra, lei si vergogna, esce e {A} riparte. ¦ Tic."],
        perde: ["Ala rotta: il marchio la paga a {A}, ma per un secondo di ritardo si offende e ritira il nome."],
        ferito: ["Manca un bullone: ci avvitano una corona da orologio. La macchina di {A} va ricaricata a mano."],
        male: ["Serve benzina: l'orologiaio dice «torno tra un attimo», e il suo attimo dura un'ora. {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per sosta troppo veloce: il marchio mostra il suo cronometro d'oro, era regolare e {A} esulta.",
          "Multa per ritardo ai box: l'orologiaio mostra che il commissario va avanti di un'ora e {A} passa."],
        perde: ["Multa per lancette sul cofano: il marchio la paga a {A}, ma segnavano l'ora sbagliata. Addio."],
        ferito: ["Multa per numero poco leggibile: ci montano un quadrante enorme. La macchina di {A} fa da campanile."],
        male: ["Multa per il ticchettio troppo forte dal box: il marchio non ferma i suoi orologi. La gara di {A} finisce qui."]
      } },
    "La Casa Cinematografica": { tag: "r",
      caos: {
        ok: ["Ala spaccata: lo scenografo della casa di cinema ne dipinge una che pare vera. Regge, e {A} esulta.",
          "Fanale in frantumi: la casa di cinema monta un suo riflettore da set e {A} illumina tutta la pista. ¦ Ciak, si corre."],
        perde: ["Gomma bucata: la casa di cinema la paga a {A}, poi grida «stop, buona!» e porta via i soldi."],
        ferito: ["Portiera persa: arriva quella di un film catastrofico. {A} corre con una portiera finta bruciacchiata. ¦ Effetto speciale."],
        male: ["Serve benzina: la casa di cinema ha taniche di scena, piene d'acqua colorata. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per rumore: il fonico del film dimostra ai commissari che il rombo è aggiunto dopo. {A} passa. ¦ Parola di Oscar.",
          "Multa per meccanici in ciabatte: la casa di cinema li veste da antichi romani, coi sandali, e {A} passa."],
        perde: ["Multa per scritta troppo grande: la casa di cinema la paga a {A} e taglia la scuderia al montaggio."],
        ferito: ["Multa per paraurti storto: il truccatore lo stucca col cerone. {A} corre col muso rosa. ¦ Viene bene in primo piano."],
        male: ["Multa per sosta lunga: la casa di cinema paga in banconote di scena. La gara di {A} finisce qui."]
      } },
    "La Fabbrica di Elicotteri": { tag: "r",
      caos: {
        ok: ["Ala rotta: l'elicottero ne cala una nuova col verricello, dritta al suo posto. {A} applaude.",
          "Coriandoli ovunque sulla pista: l'elicottero abbassa le pale, spazza via e {A} ci vede benissimo."],
        perde: ["Gomme finite: la fabbrica le paracaduta a {A}, poi vola via a sponsorizzare un'isola."],
        ferito: ["Si stacca il cofano: ci avvitano il portellone di un elicottero. La macchina di {A} ha un oblò davanti."],
        male: ["Motore da ricomprare: l'elicottero porta quello nuovo, sbaglia tetto e atterra altrove. {A} torna a casa."]
      },
      reclamo: {
        ok: ["Multa per curva tagliata: il pilota dell'elicottero mostra le foto dall'alto e {A} era in pista.",
          "Multa per polvere ai box: le pale la soffiano via in un colpo, il commissario si ricrede e {A} passa."],
        perde: ["Multa per rumore: la fabbrica la paga a {A}, ma dichiara la macchina troppo bassa per i suoi gusti e decolla."],
        ferito: ["Multa per antenna troppo corta: ci piantano una pala di rotore. La macchina di {A} fa vento ai vicini."],
        male: ["Multa per elicottero parcheggiato sulla corsia box: nessuno sa spostarlo. La gara di {A} finisce qui."]
      } },
    "La Catena di Hamburger": { tag: "r",
      caos: {
        ok: ["Serve un bullone introvabile: il fattorino degli hamburger lo porta nel sacchetto, con le patatine, a {A}.",
          "Radio rotta al muretto: la catena di hamburger presta il microfono degli ordini e {A} si fa sentire forte. ¦ «E da bere?»"],
        perde: ["Gomme finite: la catena di hamburger le paga a {A}, poi toglie la scuderia dal menù per sempre."],
        ferito: ["Specchietto staccato: gli hamburger mandano un vassoio lucido. {A} corre col vassoio che traballa. ¦ C'è ancora il ketchup."],
        male: ["Finita la benzina: alla catena di hamburger hanno solo olio delle patatine. La gara di {A} finisce qui. ¦ Profumava."]
      },
      reclamo: {
        ok: ["Multa per gomme sporche: la catena di hamburger svuota le casse in monetine e {A} salda il conto. ¦ Qualcuna è unta.",
          "Multa per cofano aperto: il cuoco degli hamburger lo chiude e lo schiaccia sulla piastra. {A} passa."],
        perde: ["Multa per box sporco: la catena di hamburger la paga a {A} e scappa: ci tiene all'igiene."],
        ferito: ["Multa per scritta piccola: gli hamburger piazzano sul tetto il loro panino gigante. La macchina di {A} sbanda."],
        male: ["Multa per olio in pista: alla cassa degli hamburger c'è la fila fino in strada. La gara di {A} finisce qui. ¦ Numero 212."]
      } },
    "La Fabbrica di Giocattoli": { tag: "",
      caos: {
        ok: ["Volante rotto: la fabbrica presta quello di un'auto a pedali, col clacson che fa «pì». {A} esulta.",
          "Bulloni finiti: il giocattolaio apre la scatola delle costruzioni e monta tutto a pezzetti. {A} applaude."],
        perde: ["Ruota rotta: la fabbrica la paga a {A}, poi decide che da domani sponsorizza solo monopattini."],
        ferito: ["Si stacca l'ala: ne incastrano una fatta di mattoncini gialli. La macchina di {A} perde un pezzo a curva."],
        male: ["Serve un motore: arriva quello a molla, si scarica dopo tre metri. La gara di {A} finisce qui. ¦ Carica!"]
      },
      reclamo: {
        ok: ["Multa per meccanici tristi: il giocattolaio dà loro un pupazzo che ride, ridono tutti e {A} passa.",
          "Multa per scritta enorme: la fabbrica la copre di figurine, il commissario le colleziona e {A} passa."],
        perde: ["Multa per biglie ai box: la fabbrica la paga a {A}, raccoglie le biglie e chiude il rubinetto."],
        ferito: ["Multa per fanale spento: ci incollano la lucina di un robot giocattolo. La macchina di {A} lampeggia rosa."],
        male: ["Multa per dadi in corsia: la fabbrica manda soldi del gioco da tavolo e la macchina di {A} va fuori gara."]
      } },
    "La Casa Editrice": { tag: "s",
      caos: {
        ok: ["Volante rotto: la casa editrice manda il rilegatore, che lo ricuce col filo dei libri e {A} riparte. ¦ Edizione rivista.",
          "Si rompe un pezzo del motore: l'editore trova il manuale in magazzino e {A} ha la riparazione al primo colpo."],
        perde: ["Ala spezzata: la casa editrice la paga a {A}, poi dice che la scuderia non vende e chiude la collana."],
        ferito: ["Finestrino in frantumi: l'editore manda la copertina di un libro. {A} corre col finestrino di cartone. ¦ È un giallo."],
        male: ["Serve un ricambio: la casa editrice promette che esce in primavera. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per numero illeggibile: il correttore di bozze lo sistema con la penna rossa e {A} è in regola.",
          "Indagine sul serbatoio: l'editore legge il regolamento facendo le voci. I commissari, rapiti, assolvono {A}."],
        perde: ["Multa per linguaggio alla radio: la casa editrice la paga a {A}, poi manda al macero il contratto."],
        ferito: ["Multa per alettone alto: l'editore taglia le parti di troppo, come fa coi romanzi. {A} corre con mezza ala."],
        male: ["Multa per sosta lunga: l'editore offre diecimila copie invendute. La gara di {A} finisce qui. ¦ Sono poesie."]
      } },
    "La Società Elettrica": { tag: "",
      caos: {
        ok: ["Fari spenti nella nebbia: l'elettricista attacca una prolunga e la macchina di {A} brilla come un faro.",
          "Semaforo rotto in pista: l'elettricista sale sulla scala, lo aggiusta e {A} riparte col verde."],
        perde: ["Batteria scarica: la società la ricompra a {A}, poi manda la bolletta e se ne va con la luce."],
        ferito: ["Cavo bruciato: ne tirano uno con un nastro rosso da cantiere. La macchina di {A} trascina una coda."],
        male: ["Serve ricaricare: la società stacca tutto per lavori programmati dalle otto a sera. {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per box al buio: l'elettricista accende mille lampadine, il commissario applaude e {A} passa.",
          "Multa per scintille sotto la macchina: l'elettricista mette il salvavita e {A} ne esce in regola. ¦ Clic."],
        perde: ["Multa per prolunga in corsia: la società la paga a {A}, stacca la spina e ritira il nome."],
        ferito: ["Multa per luce posteriore rotta: ci avvitano una lampada da comodino. La macchina di {A} ha il paralume."],
        male: ["Multa per consumo esagerato: salta il contatore, si spegne anche il motore. La gara di {A} finisce qui."]
      } },
    "La Marca di Scarpe Sportive": { tag: "",
      caos: {
        ok: ["Gomme consumate: la marca di scarpe ci incolla le sue suole migliori e {A} tiene la curva come un velocista.",
          "Cavo del cofano spezzato: la marca di scarpe lo chiude coi lacci, doppio nodo, e {A} non ci pensa più."],
        perde: ["Ala rotta: la marca di scarpe la paga a {A}, poi corre a sponsorizzare un maratoneta e non si volta."],
        ferito: ["Paraurti perso: le scarpe mandano una suola gigante da vetrina. {A} corre con la suola sul muso. ¦ Numero 98."],
        male: ["Finita la benzina: le scarpe mandano un paio da corsa e consigliano di spingere. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per meccanici scalzi: la marca di scarpe li calza tutti in trenta secondi e la multa a {A} salta. ¦ Pure i calzini.",
          "Multa per sosta troppo veloce: il campione delle scarpe mostra che correre è regolare, e {A} passa."],
        perde: ["Multa per box in disordine: le scarpe la pagano a {A}, rimettono i soldi nella scatola e se ne vanno."],
        ferito: ["Multa per fondo rumoroso: le scarpe lo foderano di gommapiuma. La macchina di {A} struscia e molleggia."],
        male: ["Multa per rumore: la marca offre buoni per scarpe, numero 36. I commissari fermano la gara di {A}."]
      } },
    "La Compagnia Telefonica": { tag: "",
      caos: {
        ok: ["Radio muta: la compagnia mette tre tacche al muretto e {A} detta le curve chiare come in cucina.",
          "Si buca il serbatoio: il centralino chiama mille clienti, uno ha il pezzo e {A} riparte."],
        perde: ["Cuffie rotte: la compagnia le ricompra a {A}, offre un abbonamento e, al secondo «no», riattacca."],
        ferito: ["Antenna spezzata: ne montano una di una cabina. La macchina di {A} sembra un ripetitore."],
        male: ["Serve un volante: il numero verde risponde «resti in linea» per tutta la gara. {A} va a casa. ¦ Bip."]
      },
      reclamo: {
        ok: ["Multa per radio rumorosa: la compagnia attiva il silenzioso su tutto il box. Indagine chiusa per {A}.",
          "Multa per foto mancante sul casco: il tecnico scatta, stampa e incolla al volo. {A} passa il controllo."],
        perde: ["Multa per chiamate dal muretto: la compagnia la paga a {A}, ma cambia piano tariffario e saluta."],
        ferito: ["Multa per specchietto mancante: ci incollano un vecchio telefono. La macchina di {A} squilla in curva."],
        male: ["Multa per sosta lunga, si paga online: nel box di {A} non c'è campo neppure sul tetto. Bandiera nera. ¦ Zero tacche."]
      } },
    "La Casa di Profumi": { tag: "",
      caos: {
        ok: ["Tubo della benzina bucato: i profumi mandano il loro tubetto d'oro dei flaconi e {A} non perde una goccia.",
          "Vetro incrinato e opaco: il mastro profumiere lo lucida come una boccetta di lusso e {A} vede benissimo."],
        perde: ["Gomma a terra: la casa di profumi la paga a {A}, annusa l'aria del box e scappa per sempre. ¦ «Che odore!»"],
        ferito: ["Si stacca lo specchietto: ci mettono un portacipria. La macchina di {A} corre con uno specchio minuscolo."],
        male: ["Serbatoio a secco: la casa di profumi fa il pieno di acqua di rose. La gara di {A} finisce qui. ¦ Che profumo."]
      },
      reclamo: {
        ok: ["Multa per puzza di bruciato: la casa di profumi spruzza lavanda sul motore e i commissari assolvono {A}.",
          "Multa per scritta troppo grande: la casa di profumi la riduce in corsivo da boccetta e {A} è a norma. ¦ Serve la lente."],
        perde: ["Multa per fumo nero: la casa di profumi la paga a {A}, ma ritira il suo nome: stona con la fragranza."],
        ferito: ["Multa per cofano graffiato: ci incollano sopra un flacone da esposizione. La macchina di {A} ha la gobba."],
        male: ["Multa per sosta lunga: i soldi dei profumi sono in francese, a Parigi, con calma. La gara di {A} finisce qui."]
      } },
    "La Ditta di Videogiochi": { tag: "",
      caos: {
        ok: ["Volante rotto: il programmatore attacca il joystick della sala e la macchina di {A} sorpassa. ¦ Combo!",
          "Nebbia fitta: la ditta carica la mappa della pista sul tablet e {A} guida il pilota curva dopo curva."],
        perde: ["Ala rotta: la ditta la paga a {A}, poi passa a sponsorizzare un campionato di draghi."],
        ferito: ["Manca il cofano: ne montano uno di cartone da fiera. La macchina di {A} ha un mostro disegnato."],
        male: ["Serve benzina: il pagamento aspetta un aggiornamento da novanta giga. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per taglio di curva: la ditta fa rivedere tutto al simulatore, i commissari si convincono e {A} passa.",
          "Multa per clacson da videogioco: il programmatore lo abbassa di un livello. Indagine chiusa per {A}."],
        perde: ["Multa per musichetta ai box: la ditta la paga a {A}, dice «game over» e spegne il contratto."],
        ferito: ["Multa per targa mancante: ne stampano una con il punteggio record. La macchina di {A} è piena di zeri."],
        male: ["Multa per mascotte a pixel sul tetto: per toglierla serve il livello cinquanta. {A} va fuori gara."]
      } },
    "Il Porto Commerciale": { tag: "",
      caos: {
        ok: ["Ala volata in mare: il porto cala la gru, la ripesca e la posa sulla macchina di {A}. ¦ Sa solo un po' di cozze.",
          "Benzina finita: il porto rimanda la partenza di una nave e gira il pieno alla macchina di {A}."],
        perde: ["Cofano ammaccato: il porto lo ripaga a {A}, poi sposta tutti i soldi su una flotta di pedalò."],
        ferito: ["Manca un paraurti: il porto appende un parabordo da nave. La macchina di {A} avanza gonfia davanti."],
        male: ["Le gomme nuove sono in uno dei mille container del porto. La corsa di {A} muore sul molo."]
      },
      reclamo: {
        ok: ["Multa per fanale storto: il capitano del porto lo raddrizza col sestante, preciso al millimetro, per {A}.",
          "Multa per troppo peso: il porto pesa la macchina sulla bilancia delle navi e scagiona {A}. ¦ È una piuma."],
        perde: ["Multa per sirena al muretto: il porto la paga a {A}, poi salpa con i suoi soldi verso altri lidi."],
        ferito: ["Targa staccata: il porto la fissa con una cima da marinaio. La macchina di {A} ha un nodo sul sedere."],
        male: ["Multa per l'ancora al muretto: cade sul motore e la macchina di {A} non si muove più."]
      } },
    "La Fabbrica di Frigoriferi": { tag: "",
      caos: {
        ok: ["Motore che bolle: la fabbrica ci monta attorno un frigo e la macchina di {A} riparte fresca fresca.",
          "Gomme che si sciolgono dal caldo: la fabbrica le raffredda in cella e la macchina di {A} le monta belle sode."],
        perde: ["Finestrino rotto: la fabbrica lo paga a {A}, poi congela il contratto e non lo scongela più."],
        ferito: ["Si stacca una portiera: la fabbrica ne monta una di frigo. La macchina di {A} si apre con la lucina."],
        male: ["Motore fuso e soldi chiusi nel freezer, sotto il ghiaccio. Nessuno paga e {A} saluta la corsa."]
      },
      reclamo: {
        ok: ["Multa per fumo dal cofano: la fabbrica dimostra che è vapore del ghiaccio sul motore e {A} non paga.",
          "Multa per motore troppo caldo: la fabbrica ci appoggia il ghiaccio, la temperatura scende e {A} è in regola."],
        perde: ["Multa per ronzio: la fabbrica la paga a {A}, poi dice che i suoi frigo sono muti e stacca la spina."],
        ferito: ["Multa per gocce sull'asfalto: le tappano con una calamita da frigo. La macchina di {A} porta scritto «Saluti»."],
        male: ["Multa per un frigo legato sul tetto: toglierlo richiede tre ore. Il Gran Premio di {A} è bello che andato."]
      } },
    "L'Azienda dei Trattori": { tag: "r",
      caos: {
        ok: ["Macchina nella ghiaia: l'azienda manda un trattore che la tira fuori e {A} torna in pista in un attimo.",
          "Cerchione piegato: il trattorista lo rimette tondo col martellone del campo e la ruota di {A} fila liscia."],
        perde: ["Frizione rotta: l'azienda la paga a {A}, poi torna ai campi perché è ora della mietitura."],
        ferito: ["Manca una ruota: montano una ruota di trattore. La macchina di {A} viaggia tutta inclinata."],
        male: ["Serve carburante: l'azienda porta quello agricolo. Il motore di {A} tossisce, sbuffa e si spegne."]
      },
      reclamo: {
        ok: ["Multa per fango in corsia: il trattore passa con lo spazzolone e il muretto di {A} brilla come una cucina.",
          "Multa per clacson rotto: l'azienda presta il muggito registrato della stalla, regolare per {A}. ¦ Muuu."],
        perde: ["Multa per odore di stalla: l'azienda la paga a {A}, si offende per le mucche e ritira i soldi."],
        ferito: ["Multa per parafango mancante: ci mettono un copriruota da trattore. La macchina di {A} sembra un fungo."],
        male: ["Multa per letame in pista: il padrone è sul trattore e non sente. La gara di {A} finisce tra il fieno."]
      } },
    "La Catena di Cinema": { tag: "",
      caos: {
        ok: ["Fari rotti: la catena di cinema monta due proiettori e la macchina di {A} illumina mezza pista.",
          "Il monitor del muretto si spegne: la catena tira su il maxischermo e {A} segue la gara in prima fila."],
        perde: ["Antenna spezzata: il cinema la ripaga a {A}, poi annuncia che finanzierà solo film di pinguini."],
        ferito: ["Parabrezza crepato: ci mettono un pezzo di schermo del cinema. Sul muso della macchina di {A} si legge «Fine»."],
        male: ["Per pagare le gomme il cinema aspetta l'incasso di stasera. Non arriva nessuno e {A} resta senza gomme."]
      },
      reclamo: {
        ok: ["Multa per chiasso: il cinema mostra ai commissari il filmato muto del muretto di {A}. Tutto in silenzio.",
          "Indagine su un sorpasso dubbio: il proiezionista lo rallenta in sala e si vede che {A} è nel giusto."],
        perde: ["Multa per popcorn sull'asfalto: il cinema la paga a {A} e chiude il contratto con la parola «Fine»."],
        ferito: ["Multa per vetro sporco: il cinema lo oscura con un tendone rosso. La macchina di {A} ha il sipario."],
        male: ["Multa per film proiettato sull'asfalto: il pilota si incanta a guardarlo e la corsa di {A} è persa."]
      } },
    "La Compagnia dei Treni": { tag: "",
      caos: {
        ok: ["Scarico staccato: la compagnia manda il saldatore dei binari e la macchina di {A} è più robusta di prima.",
          "Manca un bullone: il capotreno ne porta uno dalle rotaie, con il timbro, e la ruota di {A} tiene."],
        perde: ["Sedile rotto: la compagnia lo paga a {A}, poi sopprime la sponsorizzazione per lavori sulla linea."],
        ferito: ["Si spacca il musetto: ci montano il respingente di un vagone. La macchina di {A} è lunga un metro in più."],
        male: ["Motore rotto, e i soldi per quello nuovo sono su un treno in ritardo di ore. La gara di {A} salta."]
      },
      reclamo: {
        ok: ["Multa per fischietto al muretto: il capostazione mostra che è quello regolamentare e {A} non paga.",
          "Multa per sosta in doppia fila: il capotreno mostra l'orario al secondo e il furgone di {A} risulta in regola."],
        perde: ["Multa per macchina in ritardo al via: la compagnia la paga a {A} e scende alla prossima stazione."],
        ferito: ["Multa per portiera che sbatte: la chiudono col blocco dei vagoni. La macchina di {A} non si apre più."],
        male: ["Multa per vagone fermo davanti ai box: il treno riparte solo stasera. La macchina di {A} resta chiusa dentro."]
      } },
    "L'Osservatorio Spaziale": { tag: "s",
      caos: {
        ok: ["Radio muta: gli scienziati rimbalzano il segnale sul loro satellite e {A} sente il pilota benissimo.",
          "Cade una vite in corsia: il telescopio la trova a cinquanta metri e la ruota di {A} è salva."],
        perde: ["Antenna rotta: l'osservatorio la paga a {A}, poi vede una cometa e scappa a studiarla."],
        ferito: ["Tetto rotto: ci montano mezza cupola d'argento. La macchina di {A} sembra un disco volante col mal di testa."],
        male: ["Le gomme le ordina l'astronomo, ma su Marte: arrivano fra sette mesi. {A} chiude la corsa oggi."]
      },
      reclamo: {
        ok: ["Multa per velocità in corsia: l'astronomo rifà il calcolo col telescopio e scagiona {A}.",
          "Multa per luce abbagliante: l'osservatorio dimostra che era una stella, e {A} non paga niente."],
        perde: ["Multa per occhiali da eclissi al muretto: l'osservatorio la paga a {A} e torna a guardare in su."],
        ferito: ["Multa per fari puntati in alto: li coprono con una lente del telescopio. La macchina di {A} vede la Luna."],
        male: ["Indagine sul peso: gli scienziati lasciano un meteorite nel baule. Troppo peso: {A} è fuori gara."]
      } },
    "La Fabbrica di Vernici": { tag: "r",
      caos: {
        ok: ["Fiancata graffiata: la fabbrica spruzza una mano di rosso e la macchina di {A} sembra appena uscita.",
          "Buco nel radiatore: il verniciatore lo sigilla con tre mani di smalto e l'acqua di {A} non scappa più."],
        perde: ["Fanale rotto: la fabbrica lo paga a {A}, poi litiga sul colore della macchina e se ne va."],
        ferito: ["Cofano mancante: ne verniciano uno di cartone. La macchina di {A} è bellissima e molle."],
        male: ["Il serbatoio nuovo è pieno di vernice gialla, per sbaglio. Il motore di {A} fa una bolla e tace."]
      },
      reclamo: {
        ok: ["Multa per colore non dichiarato: la fabbrica ridipinge in un minuto e i commissari danno il via libera a {A}.",
          "Multa per numero illeggibile: il pittore della fabbrica lo rifà gigante, a mano libera, per {A}."],
        perde: ["Multa per barattoli sparsi nei box: la fabbrica la paga a {A}, poi cancella il suo nome con l'acquaragia."],
        ferito: ["Multa per vetro opaco: grattano la vernice col raschietto. La macchina di {A} è a chiazze."],
        male: ["Multa per vernice fresca sull'asfalto: la pista va chiusa dietro di voi. La gara di {A} si incolla lì."]
      } },
    "L'Industria del Vetro": { tag: "s",
      caos: {
        ok: ["Parabrezza in frantumi: l'industria ne soffia uno su misura e il pilota di {A} vede meglio di prima.",
          "Lampeggiante rotto: il mastro vetraio ne fa uno a forma di stella e la macchina di {A} brilla."],
        perde: ["Specchietto in briciole: l'industria lo paga a {A}, conta sette anni di guai e scappa via."],
        ferito: ["Manca il lunotto: montano il fondo di una damigiana. La macchina di {A} vede il mondo verde."],
        male: ["I soldi per le gomme sono nel salvadanaio di vetro: cade, si rompe e {A} li perde nel tombino."]
      },
      reclamo: {
        ok: ["Multa per vetri appannati: il vetraio monta il suo cristallo anti nebbia e i commissari salutano {A}.",
          "Indagine sul casco di {A}: l'industria mostra che la visiera è di ottimo vetro. Tutto regolare."],
        perde: ["Multa per cocci ai box: l'industria la paga a {A}, poi torna a produrre bicchieri da aranciata."],
        ferito: ["Multa per finestrino aperto: il vetraio lo incolla storto. La macchina di {A} ha il vetro di traverso."],
        male: ["Multa per cocci in pista: per pagarla c'è solo un vaso di vetro, rifiutato. {A} fa i bagagli."]
      } },
    "La Fabbrica di Pentole": { tag: "",
      caos: {
        ok: ["Serbatoio che perde: la fabbrica ci salda il fondo di una pentola a pressione e {A} non spreca una goccia.",
          "Manca un coprimozzo: la fabbrica ci avvita un coperchio d'acciaio e la macchina di {A} brilla da lontano."],
        perde: ["Radiatore bucato: la fabbrica lo paga a {A}, poi mette i soldi su una nuova linea di padelle antiaderenti."],
        ferito: ["Serve un cofano: ne montano il coperchio gigante da minestrone. La macchina di {A} ha il pomello sul muso."],
        male: ["Pilota affamato: la fabbrica gli cuoce un risotto sul motore. Si brucia tutto e {A} si ritira."]
      },
      reclamo: {
        ok: ["Multa per trombetta al muretto: la fabbrica la sostituisce con un coperchio, suona piano e {A} è a posto.",
          "Multa per griglia accesa ai box: la fabbrica la copre col suo coperchio, niente fumo e niente multa per {A}."],
        perde: ["Multa per odore di soffritto: la fabbrica la paga a {A}, poi torna in cucina e chiude il portafoglio."],
        ferito: ["Multa per scarico che sporge: ci infilano sopra un mestolo. La macchina di {A} pare una pignatta."],
        male: ["Multa per mestolo agitato contro i commissari: bandiera nera e la scuderia di {A} chiude bottega."]
      } },
    "La Società delle Autostrade": { tag: "",
      caos: {
        ok: ["Macchina in mezzo alla pista: arriva il carro autostradale, la spinge ai box e {A} non perde il giro.",
          "Gomma forata: arriva la squadra stradale, che ne cambia mille al mese, e il pilota di {A} riparte."],
        perde: ["Fanale a pezzi: le autostrade lo pagano a {A}, poi piazzano un cartello «fine sponsorizzazione» e via."],
        ferito: ["Manca il paraurti: lo sostituiscono con un pezzo di guard-rail. La macchina di {A} è larga il doppio."],
        male: ["Il pezzo arriva da nord, ma l'autostrada dello sponsor è chiusa per lavori. La corsa di {A} è finita."]
      },
      reclamo: {
        ok: ["Multa per velocità ai box: le autostrade prestano il loro radar, che dice che {A} era sotto il limite.",
          "Multa per cono investito: la società ne manda cento nuovi, e i commissari chiudono il caso di {A}."],
        perde: ["Multa per pedaggio non pagato: le autostrade la pagano a {A}, poi abbassano la sbarra e se ne vanno."],
        ferito: ["Multa per targa coperta di polvere: la spazzano con la macchina spazzastrade. La targa di {A} vola via."],
        male: ["Multa da pagare al casello dello sponsor: c'è la coda delle vacanze. La gara di {A} finisce prima della fila."]
      } },
    "Il Grande Magazzino": { tag: "",
      caos: {
        ok: ["Volante crepato: il magazzino ha il reparto ricambi, ne prende uno in prova e {A} lo monta subito.",
          "Cuffie scariche: il commesso apre il reparto elettronica e consegna a {A} le migliori in vetrina."],
        perde: ["Pedale rotto: il magazzino lo paga a {A}, poi a gara in corso fa i saldi e licenzia la scuderia."],
        ferito: ["Fiancata sfondata: ci mettono una tenda da bagno in offerta. La macchina di {A} sventola a paperelle."],
        male: ["Gomme da comprare, ma il magazzino fa l'inventario e non vende niente. La gara di {A} termina qui."]
      },
      reclamo: {
        ok: ["Multa per tuta stropicciata: il reparto abbigliamento la stira in un lampo e i commissari lodano {A}.",
          "Multa per casco senza etichetta: il commesso ritrova lo scontrino e {A} dimostra che è nuovo di zecca."],
        perde: ["Multa per carrello abbandonato in corsia: il magazzino la paga a {A} e passa a finanziare la spesa a casa."],
        ferito: ["Multa per retrovisore storto: ci attaccano uno specchio da camerino. La macchina di {A} si guarda."],
        male: ["Multa per un cartellone enorme che copre la pista: il magazzino non lo sposta e i commissari fermano {A}."]
      } },
    "La Fabbrica di Lampadine": { tag: "r",
      caos: {
        ok: ["Fanali fulminati: la fabbrica ne avvita di nuovi e la macchina di {A} abbaglia la notte come un faro.",
          "Si spegne il monitor del muretto: l'elettricista ci infila una lampadina e {A} ritrova le immagini."],
        perde: ["Batteria scarica: la fabbrica la ripaga a {A}, poi spegne la luce e se ne va in silenzio."],
        ferito: ["Specchietto rotto: ci mettono una lampadina gigante. La macchina di {A} ha un'idea dal lato destro."],
        male: ["Corto circuito: l'impianto nuovo della fabbrica fuma e si spegne. La macchina di {A} non riparte."]
      },
      reclamo: {
        ok: ["Multa per luce intermittente: la fabbrica cambia il filo in un attimo e il fanale di {A} non lampeggia più.",
          "Indagine su una manovra al buio: la fabbrica accende un faro e il video mostra che {A} è in regola."],
        perde: ["Multa per insegna troppo luminosa: la fabbrica la paga a {A}, poi torna a illuminare il casinò."],
        ferito: ["Multa per fanale sporco: lo svitano e lo lasciano svitato. La macchina di {A} ha un occhio chiuso."],
        male: ["Multa per abbagliare gli spettatori: la fabbrica rifiuta di abbassare i fari. La gara di {A} salta."]
      } },
    "La Fabbrica di Batterie": { tag: "",
      caos: {
        ok: ["Batteria a terra: la fabbrica ne porta una carica a mano, gli operai la agganciano e {A} schizza via.",
          "Cronometro spento al muretto: la fabbrica ci mette pile nuove e {A} torna a contare i secondi."],
        perde: ["Motorino d'avviamento rotto: lo ripagano a {A}, poi si sentono scarichi e tornano a ricaricarsi a casa."],
        ferito: ["Si stacca il portellone: lo richiudono con pile incollate. La macchina di {A} sembra un telecomando."],
        male: ["La batteria nuova è al contrario: parte una scintilla e il motore tace. La gara di {A} è chiusa."]
      },
      reclamo: {
        ok: ["Multa per radio accesa a tutto volume: la fabbrica mette pile deboli e la radio di {A} sussurra.",
          "Indagine sul motore di {A}, troppo silenzioso: la fabbrica mostra la batteria, tutta regolare. Caso chiuso."],
        perde: ["Multa per pile buttate a terra: la fabbrica le paga a {A}, poi stacca la corrente al contratto."],
        ferito: ["Multa per cavo penzolante: lo legano con nastro elettrico giallo. La macchina di {A} è a strisce."],
        male: ["Multa per cavi in pista: il telefono per pagarla è scarico. La macchina di {A} viene sequestrata."]
      } },
    "L'Azienda dell'Acqua Minerale": { tag: "",
      caos: {
        ok: ["Motore in ebollizione: l'azienda versa dentro l'intera cisterna di acqua fresca e {A} torna in pista.",
          "Vetro sporco di fango: l'autista dell'acqua frizzante lo lava col getto e il pilota di {A} vede la pista."],
        perde: ["Tubo dell'acqua rotto: l'azienda lo ripaga a {A}, poi porta i suoi soldi in montagna, alla sorgente."],
        ferito: ["Manca il radiatore: legano davanti una cassa di bottiglie. La macchina di {A} tintinna a ogni curva."],
        male: ["Nel serbatoio di {A} l'aiutante ha versato acqua frizzante. Il motore rutta e la corsa è andata."]
      },
      reclamo: {
        ok: ["Multa per asfalto sporco: l'azienda annaffia la corsia e l'asfalto splende. {A} non paga nulla.",
          "Indagine sulla borraccia del pilota di {A}: l'azienda porta le analisi, è acqua e basta. Caso chiuso."],
        perde: ["Multa per bottiglie vuote ai box: l'azienda le paga a {A}, raccoglie il vuoto a rendere e se ne va."],
        ferito: ["Multa per perdita d'acqua: tappano il buco con un tappo blu. La macchina di {A} fa «pop» nei dossi."],
        male: ["Multa per muretto allagato: l'azienda offre di pagare in bottiglie, rifiutate. Muretto di {A} chiuso."]
      } },
    "Il Parco dei Divertimenti": { tag: "r",
      caos: {
        ok: ["Il pilota è demoralizzato: il parco manda la mascotte a fare le capriole e {A} lo vede ripartire ridendo.",
          "Manca una ruota: il parco prende quella della giostra, la adatta al volo e la macchina di {A} gira."],
        perde: ["Ala rotta: il parco la paga a {A}, poi inaugura le montagne russe e dimentica la corsa."],
        ferito: ["Sedile strappato: ci montano il sedile della giostra cavalli. La macchina di {A} ha un pomello d'oro."],
        male: ["La macchina di {A} va in prestito al parco come attrazione, in cambio del conto. Fine della gara."]
      },
      reclamo: {
        ok: ["Multa per musica da giostra ai box: il parco stacca la spina, torna il silenzio e {A} non paga.",
          "Multa per costume al muretto: il parco mostra che è la divisa dei dipendenti: {A} si salva."],
        perde: ["Multa per coriandoli in pista: il parco la paga a {A}, poi va a lanciarne altri a un matrimonio."],
        ferito: ["Multa per numero di gara mancante: ci incollano «altezza minima». La macchina di {A} pare una giostra."],
        male: ["Multa sul peso: il parco ha lasciato un cavallo di giostra sul tetto. La gara di {A} si chiude a dondolo."]
      } },
    "La Catena di Alberghi": { tag: "",
      caos: {
        ok: ["Il pilota ha le gambe molli: l'albergo manda l'accappatoio e un caffè, e {A} lo vede tornare in forma.",
          "Si rompe il sedile: il portiere porta una poltrona dalla suite e il pilota di {A} guida comodo."],
        perde: ["Volante spezzato: l'albergo lo ripaga a {A}, poi mette fuori il cartello «al completo» e saluta."],
        ferito: ["Manca il tetto: ci montano un ombrellone della piscina. La macchina di {A} viaggia in vacanza."],
        male: ["Il ricambio è in cassaforte, ma il portiere di notte ha la chiave in ferie. La corsa di {A} è saltata."]
      },
      reclamo: {
        ok: ["Multa per motorista in pigiama: l'albergo presta una divisa stirata e la squadra di {A} fa un figurone.",
          "Multa per rumore dopo pranzo: il direttore dell'albergo mette «non disturbare» al muretto di {A}."],
        perde: ["Multa per tappeto rosso in corsia: l'albergo la paga a {A}, poi riavvolge il tappeto e va via."],
        ferito: ["Multa per numero mancante: ci appendono il cartellino di una stanza. La macchina di {A} è la 302."],
        male: ["Multa per minibar a bordo: il conto delle noccioline è più caro del motore. La gara di {A} finisce lì."]
      } },
    "La Fabbrica di Valigie": { tag: "",
      caos: {
        ok: ["Portiera persa: la fabbrica aggancia il coperchio di un baule, gira perfetto, e la macchina di {A} corre.",
          "Mancano le chiavi inglesi: arriva la valigia con tutti gli attrezzi e i meccanici di {A} ripartono."],
        perde: ["Baule sfondato: la fabbrica lo paga a {A}, poi prende la sua valigia più grande e parte in ferie."],
        ferito: ["Si spezza un parafango: ci legano una cinghia da bagaglio. La macchina di {A} ha l'etichetta «Roma»."],
        male: ["I soldi per il motore sono nella valigia persa all'aeroporto. La corsa di {A} rimane senza bagaglio."]
      },
      reclamo: {
        ok: ["Multa per oggetti sparsi ai box: la fabbrica mette tutto in valigie ordinate e {A} passa il controllo.",
          "Indagine sul peso: la fabbrica mostra il bilancino da bagaglio, che dà ragione a {A}."],
        perde: ["Multa per rotelle che stridono: la fabbrica la paga a {A}, chiude la zip del portafoglio e saluta."],
        ferito: ["Multa per portellone aperto: lo chiudono con un lucchetto. La macchina di {A} si apre col codice."],
        male: ["Multa per bagagli in pista: i soldi sono in una valigia col codice scordato. {A} si ritira."]
      } },
    "Il Salumificio del Paese": { tag: "",
      caos: {
        ok: ["Si stacca l'alettone: il salumificio vende tre prosciutti al pubblico e {A} ne compra uno nuovo.",
          "Si rompe la cinghia: il norcino la rifà con lo spago dei salami, a doppio nodo, e {A} riparte. ¦ Tiene da anni."],
        perde: ["Bucata la gomma: il salumificio la paga a {A}, si riprende i salami omaggio e saluta per sempre."],
        ferito: ["Cade lo specchietto: al suo posto il norcino lega un salame. La macchina di {A} dondola a ogni curva. ¦ Guai a chi lo tocca."],
        male: ["Serve benzina, ma il salumificio paga solo in cotechini. Il distributore rifiuta: la gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per odore di stalla: il salumificio mostra il suo salame d'annata, con tanto di timbro. {A} passa.",
          "Multa per scritta troppo lunga: il norcino la affetta con l'affettatrice alla misura giusta. {A} è a posto."],
        perde: ["Multa per fumo: il salumificio la paga a {A} e dice che il fumo serve a lui, per la pancetta. Via."],
        ferito: ["Multa per paraurti che striscia: il norcino lo insacca nella rete del cotechino. {A} corre con l'arrosto."],
        male: ["Multa per meccanici senza tuta: il salumificio li veste da salame, con lo spago. Gara di {A} finita."]
      } },
    "Il Bar Sport": { tag: "",
      caos: {
        ok: ["Benzina finita: al Bar Sport fanno il giro col cappello tra i vecchietti e {A} ha il pieno.",
          "Manca l'alettone: il barista avvita dietro il tavolino da briscola e la macchina di {A} vola."],
        perde: ["Ala rotta: il bar la paga a {A}, poi scopre che stasera c'è la partita e toglie i soldi per il maxischermo."],
        ferito: ["Si perde una portiera: montano quella del frigo dei gelati. La macchina di {A} ha il cartello dei ghiaccioli."],
        male: ["Ala rotta: il bar vuole metterla sul «segno», il ricambista no. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per sorpasso dubbio: dieci esperti del bar lo spiegano per tre ore e {A} la scampa.",
          "Multa per sosta lenta: il barista offre il caffè e al bar il tempo non conta mai. {A} passa."],
        perde: ["Multa per trombetta al muretto: il bar la paga a {A}, litiga sul fuorigioco e sponsorizza le freccette."],
        ferito: ["Multa per fanale rotto: il barista ci avvita l'insegna al neon. La macchina di {A} lampeggia «GELATI»."],
        male: ["Multa per tifo in corsia: in cassa al bar c'è solo il biglietto «torno subito». {A} va fuori gara."]
      } },
    "La Pizzeria da Asporto": { tag: "",
      caos: {
        ok: ["Manca un pezzo di ala: il fattorino la porta in venti minuti, calda nel cartone, e {A} è a posto.",
          "Vetro appannato e straccio perso: il pizzaiolo lo ripulisce col suo grembiule infarinato e {A} vede benissimo."],
        perde: ["Finite le gomme: la pizzeria le paga a {A}, annuncia che il forno è rotto e chiude per ferie."],
        ferito: ["Crepa nella fiancata: il pizzaiolo la sigilla con la mozzarella. La macchina di {A} fila come una margherita. ¦ Con il basilico sul cofano."],
        male: ["Il fattorino con la tanica sbaglia citofono e gira mezz'ora: la gara di {A} finisce qui. ¦ Via Roma 8 o 18?"]
      },
      reclamo: {
        ok: ["Multa per odore di cipolla: il fattorino mostra che è la cena del meccanico e la finisce. {A} passa.",
          "Sosta lenta, c'è la multa: il fattorino spiega che dopo trenta minuti è gratis. Vale anche per {A}."],
        perde: ["Multa per parcheggio storto: la pizzeria la paga a {A} come ultima mancia e ritira i soldi."],
        ferito: ["Tetto irregolare: il pizzaiolo lo spiana con la pala del forno. {A} corre col tetto a fisarmonica."],
        male: ["Multa da saldare: la pizzeria la paga in buoni pizza. I commissari, a dieta, fermano la gara di {A}."]
      } },
    "La Concessionaria dell'Usato": { tag: "",
      caos: {
        ok: ["Ala rotta: il venditore la stacca da un'auto in esposizione, lucida e giura «mai usata». {A} riparte.",
          "Serve un motorino d'avviamento: ne ha uno di un'unica proprietaria, una signora, e {A} riaccende subito."],
        perde: ["Gomme da pagare: il venditore le salda a {A}, stima la macchina trecento euro e scappa a cercare di meglio."],
        ferito: ["Cofano volato: ne montano uno di un furgone del gelato. La macchina di {A} ha il cofano rosa."],
        male: ["Il pezzo di ricambio «come nuovo» si sbriciola in mano: il venditore non fa resi. {A} chiama il carro."]
      },
      reclamo: {
        ok: ["Multa per macchina troppo vecchia: il venditore gira il contachilometri a parole e convince tutti. {A} esulta.",
          "Indagine sui documenti: il venditore ne ha un cassetto pieno e ne trova uno giusto per la macchina di {A}."],
        perde: ["Multa per scarico nero: la concessionaria la paga a {A}, ritira il cartello «in vendita» e se ne va."],
        ferito: ["Multa per specchietto mancante: ne montano uno da bagno rosa. La macchina di {A} ha l'armadietto."],
        male: ["Indagine sul telaio: la macchina di {A} è due auto saldate, merce della concessionaria. Gara finita."]
      } },
    "L'Autoscuola": { tag: "",
      caos: {
        ok: ["Si rompe il freno: l'autoscuola monta i suoi doppi comandi e il pilota di {A} frena alla perfezione.",
          "Paraurti a pezzi: l'istruttore ne smonta uno dalla sua vettura con la P e lo monta a {A}. ¦ Promosso."],
        perde: ["Specchietto perso: l'autoscuola ne paga uno a {A}, poi boccia la scuderia e non torna più."],
        ferito: ["Ala rotta: l'istruttore la rifà coi coni del parcheggio. La macchina di {A} gira con due punte arancioni. ¦ Bocciato, ma carino."],
        male: ["Cambio rotto: l'autoscuola dice che prima servono venti lezioni di guida. La gara di {A} finisce qui. ¦ La prima è lunedì."]
      },
      reclamo: {
        ok: ["Multa per precedenza mancata: l'istruttore fa il quiz ai commissari, sbagliano tutti e {A} passa.",
          "Indagine per sorpasso strano: l'istruttore lo ridisegna coi gessetti, è da manuale. {A} esulta."],
        perde: ["Multa per clacson: l'istruttore la paga a {A}, straccia il contratto e torna ai neopatentati."],
        ferito: ["Numero non visibile: l'istruttore ci pianta la sua P gigante. La macchina di {A} corre col cartellone."],
        male: ["Multa per patente scaduta: l'istruttore rispedisce il pilota di {A} a fare i quiz. La gara finisce qui."]
      } },
    "La Palestra": { tag: "",
      caos: {
        ok: ["Si rompe il cric: l'istruttore solleva di peso la macchina di {A} contando «otto, nove, dieci».",
          "Finita la benzina: tutta la classe di spinning spinge la macchina di {A} a tempo di musica."],
        perde: ["Cuffie rotte: la palestra le ricompra a {A}, poi vede la sua merendina e rescinde per motivi etici."],
        ferito: ["Ala persa: ci montano il bilanciere. La macchina di {A} ha un disco da venti che striscia a sinistra."],
        male: ["Serve un pezzo di ricambio: l'abbonamento della palestra è scaduto, niente soldi. {A} va negli spogliatoi."]
      },
      reclamo: {
        ok: ["Multa per peso in eccesso: il personal trainer mette la macchina a dieta, toglie il posacenere e {A} passa.",
          "Indagine sulla sosta fiacca: l'istruttrice fa fare venti piegamenti ai commissari, e {A} è a posto."],
        perde: ["Multa per urla ai box: la palestra la paga a {A}, dice che la scuderia non si impegna e chiude il rubinetto."],
        ferito: ["Multa per portiera che sbatte: il trainer la lega con un elastico. La macchina di {A} rimbalza."],
        male: ["Multa per meccanici scalzi: il trainer vuole pagarla in flessioni, i commissari no. Gara finita per {A}."]
      } },
    "Il Ferramenta": { tag: "",
      caos: {
        ok: ["Bulloni persi in pista: il ferramenta apre il suo cassettino numero 8 e {A} li ha tutti, precisi.",
          "Si stacca il cofano: il ferramenta lo fissa con fascette e nastro argentato. {A} riparte più forte."],
        perde: ["Finite le candele: il ferramenta le vende a {A} a prezzo pieno, poi chiude la saracinesca per sempre."],
        ferito: ["Manca il tappo dell'olio: il ferramenta mette un tappo da lavandino con la catenella. {A} corre così."],
        male: ["Serve una vite speciale: il ferramenta la ordina per giovedì. La gara di {A} finisce qui. ¦ Ripassi."]
      },
      reclamo: {
        ok: ["Multa per alettone allentato: il ferramenta lo stringe con la sua chiave gigante e {A} supera l'ispezione.",
          "Multa per motore senza sigillo: il ferramenta mostra la ricevuta del lucchetto, datata. {A} è in regola."],
        perde: ["Multa per ruggine: il ferramenta la paga a {A}, si offende per la sua vernice e ritira i soldi."],
        ferito: ["Specchietto irregolare: il ferramenta lo rimpiazza con un catarifrangente. {A} corre guardando il nulla."],
        male: ["Multa sulle luci: il ferramenta le collega alla spina da muro. Il filo finisce e la gara di {A} pure."]
      } },
    "Il Panificio": { tag: "",
      caos: {
        ok: ["Crepa nel paraurti: il fornaio la chiude con l'impasto, lo passa al cannello e {A} ha la crosta antiurto.",
          "Manca benzina: il panettiere, sveglio dalle tre, baratta un sacco di focaccia col pieno per {A}."],
        perde: ["Si rompe un'ala: il panificio la paga a {A}, poi il lievito scade e i soldi vanno tutti lì. ¦ Addio."],
        ferito: ["Si stacca il volante: il fornaio ne impasta uno a ciambella. La macchina di {A} sterza a morsi."],
        male: ["Il motore va ricomprato ma il fornaio dorme fino a mezzogiorno. La gara di {A} finisce qui. ¦ Zzz."]
      },
      reclamo: {
        ok: ["Multa per odore di bruciato: il fornaio spiega che sono solo i panini sul motore e {A} passa.",
          "Indagine sull'alettone irregolare: era la pala del pane. La tolgono, infornano due pizze e {A} è in regola."],
        perde: ["Multa per farina sulla pista: il panificio la paga a {A}, ma non vuole più il suo nome tra le ruote."],
        ferito: ["Multa per faro rotto: ci incastrano una pagnotta. La macchina di {A} guarda la pista con un occhio di pane."],
        male: ["Multa per tettuccio di lamiera: nella cassa del forno ci sono solo briciole. {A} resta ai box."]
      } },
    "La Farmacia": { tag: "",
      caos: {
        ok: ["Radiatore che perde: il farmacista ci mette il cerotto impermeabile e la macchina di {A} tiene.",
          "Gomma bucata e cassa vuota: la farmacia rompe il barattolo delle caramelle per la tosse e paga a {A}."],
        perde: ["Ala crepata: la farmacia la paga a {A}, poi appende «chiuso per inventario» e non riapre più."],
        ferito: ["Si stacca un parafango: il farmacista lo fascia con tre rotoli di garza. {A} corre con la mummia. ¦ Fa paura ai rivali per simpatia."],
        male: ["Serve la benzina: il farmacista vuole la ricetta del medico. Nessuna ricetta, e la gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per fumo dal motore: il farmacista spiega che è un suffumigio per il pilota raffreddato. {A} passa.",
          "Multa per peso in eccesso: il farmacista pesa la macchina sulla sua bilancia, e {A} rientra al grammo."],
        perde: ["Multa per pilota agitato: la farmacia la paga a {A}, consiglia la camomilla e ritira i soldi."],
        ferito: ["Faro rotto: il farmacista ci mette la sua croce verde. {A} corre lampeggiando verde da un lato solo."],
        male: ["Multa da pagare: il farmacista scrive l'assegno a modo suo, illeggibile. Respinto, e {A} va a casa."]
      } },
    "L'Agenzia di Viaggi": { tag: "",
      caos: {
        ok: ["Ala rotta: l'agente prenota un ricambio «tutto compreso», con colazione inclusa, e {A} esulta.",
          "Finita la benzina: l'agenzia vende a {A} un pacchetto last minute col pieno incluso. ¦ Sola andata."],
        perde: ["Cuffie rotte: l'agenzia le ricompra a {A} e poi la titolare parte per le Maldive senza biglietto di ritorno."],
        ferito: ["Si stacca il cofano: ci legano sopra una valigia rigida. La macchina di {A} sembra in vacanza."],
        male: ["Il pezzo di ricambio c'è, ma l'agenzia l'ha mandato a Tenerife in pensione completa. {A} torna a casa."]
      },
      reclamo: {
        ok: ["Multa per scorciatoia sull'erba: l'agente la chiama «escursione facoltativa», col dépliant, e {A} passa.",
          "Multa per ritardo alla ripartenza: l'agenzia mostra la clausola «salvo imprevisti» e {A} si salva."],
        perde: ["Multa per rumore: l'agenzia la paga a {A}, poi scopre che le vacanze in montagna rendono di più."],
        ferito: ["Multa per targa coperta: ci appiccicano un adesivo «I love Rimini». La macchina di {A} è una cartolina."],
        male: ["Multa per bagagli sul tetto: l'agenzia ha solo buoni crociera per pagarla. La gara di {A} finisce qui."]
      } },
    "Il Vivaio": { tag: "",
      caos: {
        ok: ["Si sgancia il cofano: il vivaista lo lega col filo da innesto, ben stretto, e la macchina di {A} vola.",
          "Motore che scotta e niente acqua: il vivaio arriva con l'annaffiatoio e {A} riparte fresco come un basilico."],
        perde: ["Ala spezzata: il vivaio la ricompra a {A}, poi decide di puntare sui nani da giardino e saluta."],
        ferito: ["Buco nella fiancata: il vivaista ci pianta un cespuglio. La macchina di {A} corre con la siepe. ¦ Fiorisce al terzo giro."],
        male: ["Soldi delle gomme spesi in concime: il vivaio manda un sacco al posto del treno di gomme. Gara di {A} finita."]
      },
      reclamo: {
        ok: ["Multa per scritta troppo vistosa: il vivaista la copre di edera finta, discretissima, e {A} passa.",
          "Multa per box senza verde: il vivaio ci porta una foresta di cactus e {A} è in regola."],
        perde: ["Multa per olio in pista: il vivaio la paga a {A}, si porta via le sue piantine e i soldi."],
        ferito: ["Specchietto mancante: il vivaista ci attacca un sottovaso lucido. {A} corre riflettendo il cielo."],
        male: ["Indagine per lumache sull'asfalto: erano nei vasi del vivaio. I commissari chiudono la gara di {A}."]
      } },
    "La Lavanderia": { tag: "",
      caos: {
        ok: ["Olio sul parabrezza: la lavandaia lo smacchia in un colpo e la macchina di {A} vede il mondo.",
          "Telone strappato: la signora della lavanderia lo rammenda e lo stira col vapore. {A} è impeccabile."],
        perde: ["Gomme da pagare: la lavanderia salda a {A}, poi trova i suoi calzini e rompe il contratto."],
        ferito: ["Ala persa: montano l'asse da stiro. La macchina di {A} corre con due gambe di ferro che penzolano."],
        male: ["Il serbatoio di ricambio è finito in lavatrice a novanta gradi: ora è da bambola. {A} è fuori gara."]
      },
      reclamo: {
        ok: ["Multa per numero sporco: la lavandaia lo sbianca e il commissario si mette gli occhiali da sole. {A} esulta.",
          "Indagine sui calzini stesi al muretto: la lavanderia prova che erano bandiere pulite. {A} è a posto."],
        perde: ["Multa per tute macchiate: la lavanderia la paga a {A}, si arrende e torna alle tovaglie."],
        ferito: ["Multa per scarico che sporca: ci legano un sacco di bucato. La macchina di {A} ha la pancia."],
        male: ["Multa per schiuma in pista: la lavatrice del muretto ha traboccato. Sbanda tutto e {A} finisce fuori."]
      } },
    "La Gelateria": { tag: "",
      caos: {
        ok: ["Motore in ebollizione: la gelateria rovescia la vaschetta del ghiaccio e {A} riparte freddo come un sorbetto.",
          "Gomma da pagare: il gelataio vende mille coni agli spalti e {A} ha il treno nuovo. ¦ Pistacchio a ruba."],
        perde: ["Cuffie nella panna: la gelateria le ricompra a {A}, mette «chiuso per inverno» e se ne va."],
        ferito: ["Serve un bullone: il gelataio usa la sua paletta come leva. La macchina di {A} ha un parafango a cucchiaio."],
        male: ["Il gelataio porta al posto della benzina un secchio di limone. La gara di {A} finisce qui. ¦ Rinfrescante."]
      },
      reclamo: {
        ok: ["Multa per carrozzeria appiccicosa: il gelataio assaggia il cofano, è nocciola e non colla. {A} passa.",
          "Multa per sosta lenta: il gelataio dimostra che con quel caldo si scioglie pure la fretta. {A} passa."],
        perde: ["Multa per musica ai box: la gelateria la paga a {A} e si porta via il carretto coi soldi."],
        ferito: ["Fanale rotto: il gelataio ci incastra un cono di cialda. La macchina di {A} perde briciole."],
        male: ["Multa da pagare in agosto: il gelataio offre coni, che si sciolgono in mano. La gara di {A} finisce qui."]
      } },
    "Il Caseificio": { tag: "",
      caos: {
        ok: ["Gomma persa: il casaro monta una forma di stagionato e la macchina di {A} rotola che è un piacere.",
          "Cavo rotto: il casaro tira la mozzarella, lega tutto con un filo lungo un metro e la macchina di {A} riparte."],
        perde: ["Ala spaccata: il caseificio la ripaga a {A}, poi le mucche si mettono in ferie e i soldi finiscono."],
        ferito: ["Sportello volato: ci mettono l'asse di legno per stagionare. La macchina di {A} porta due caciotte."],
        male: ["Ricambi da pagare: il casaro offre solo ricotta fresca e il magazzino dice no. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Indagine sulla puzza del box: il casaro fa assaggiare la causa ai commissari, che capiscono e {A} passa.",
          "Multa per liquido sospetto in pista: è siero di latte, innocuo. Il casaro lo dimostra bevendolo. {A} esulta."],
        perde: ["Multa per forme di formaggio ai box: il caseificio la paga a {A}, ricarica le forme e se ne va."],
        ferito: ["Multa per paraurti allentato: il casaro lo cinge con lo spago da provolone. La macchina di {A} sembra appesa."],
        male: ["Indagine sul serbatoio: dentro c'è il latte del mattino. Il motore fa il burro e {A} si ritira."]
      } },
    "La Cantina Sociale": { tag: "",
      caos: {
        ok: ["Si rompe l'alettone: i soci votano, vendono una damigiana e {A} ne compra uno nuovo.",
          "Tappo del serbatoio perso: la cantina ci infila un sughero perfetto e {A} non perde una goccia."],
        perde: ["Gomme finite: i soci della cantina le pagano a {A}, litigano sul conto e tolgono i soldi."],
        ferito: ["Buco nella marmitta: la cantina la rifà con un imbuto. La macchina di {A} suona come un trombone. ¦ La banda lo vuole alla festa."],
        male: ["Il trattore della cantina coi ricambi si mette di traverso in vendemmia. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per pilota che odora di mosto: la cantina prova che è solo succo d'uva e {A} esulta.",
          "Multa sulle misure dell'ala: il cantiniere la misura a damigiane, i commissari rinunciano e {A} passa."],
        perde: ["Multa per chiasso: la cantina la paga a {A}, convoca i soci e delibera di andarsene."],
        ferito: ["Paraurti staccato: il cantiniere lo regge con un cerchio da tino. La macchina di {A} pare una damigiana."],
        male: ["La multa va approvata dall'assemblea dei soci, che si riunisce a marzo. La gara di {A} finisce qui. ¦ Manca il numero legale."]
      } },
    "La Falegnameria": { tag: "",
      caos: {
        ok: ["Ala rotta: il falegname ne pialla una di noce, la leviga a mano e la macchina di {A} profuma di bosco.",
          "Volante perso: il falegname ne tornisce uno di ciliegio in un minuto. Il pilota di {A} non lo molla più."],
        perde: ["Gomme da pagare: il falegname le salda a {A}, gli cade la matita dall'orecchio e va in pensione."],
        ferito: ["Portiera staccata: ci avvitano l'anta di un armadio. La macchina di {A} si apre col pomello."],
        male: ["Serve un motore: il falegname ne scolpisce uno in legno, bellissimo. Non parte, e {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per alettone troppo alto: il falegname lo accorcia di due dita, a occhio, preciso. {A} è in regola.",
          "Indagine sul fondo storto: il falegname ci passa la livella, la bolla è al centro e {A} passa."],
        perde: ["Multa per trucioli in corsia: la falegnameria la paga a {A} e torna a fare sedie per le sagre."],
        ferito: ["Multa per paraurti pericoloso: il falegname lo rifà di sughero. La macchina di {A} perde i pezzi a pizzichi."],
        male: ["Multa per chiodi sporgenti: il falegname insiste che è a incastro, ma si smonta tutto. {A} è fuori."]
      } },
    "L'Impresa di Pulizie": { tag: "",
      caos: {
        ok: ["Vetro coperto di fango: la squadra delle pulizie lo lucida in un lampo e il pilota di {A} vede benissimo.",
          "Olio sul sedile e tuta rovinata: la ditta delle pulizie smacchia, paga la tuta nuova e {A} brilla."],
        perde: ["Si rompe un'ala: l'impresa la ricompra a {A}, pianta il cartello «pericolo» ai box e non torna più."],
        ferito: ["Manca il parafango: la squadra lo rattoppa con un secchio rosso. La macchina di {A} corre col secchio."],
        male: ["Pavimento del box lucidato a specchio: i meccanici di {A} pattinano e non montano le gomme. Gara finita."]
      },
      reclamo: {
        ok: ["Multa per box sporco: la squadra lucida pure le scarpe del commissario, che ci si specchia. {A} passa.",
          "Multa per carrozzeria opaca: passa la lucidatrice, il commissario si pettina nel riflesso e libera {A}."],
        perde: ["Multa per rumore: la ditta delle pulizie la paga a {A}, ripiega il mocio e ritira i soldi."],
        ferito: ["Adesivo abusivo: la squadra lo raschia così forte che la macchina di {A} resta senza vernice. ¦ Ora è tutta argento."],
        male: ["Multa per schiuma in pista: la squadra aveva lavato la macchina di {A} in griglia. La gara finisce qui."]
      } },
    "Il Negozio di Animali": { tag: "",
      caos: {
        ok: ["Bullone caduto nella ghiaia: il criceto del negozio lo trova e lo porta in guancia a {A}. ¦ Bravo criceto.",
          "Cavo rotto: la negoziante usa un guinzaglio allungabile, lo annoda e la macchina di {A} è come nuova."],
        perde: ["Gomme da pagare: il negozio salda a {A}, poi un pappagallo grida «basta soldi» e il padrone ubbidisce."],
        ferito: ["Finestrino rotto: ci montano il vetro di un acquario. La macchina di {A} ha un pesce disegnato."],
        male: ["Serve un radiatore: i soldi sono andati in crocchette per un cucciolo goloso. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per tartaruga ai box: il negoziante la dichiara meccanico lento, con tanto di casco. {A} passa.",
          "Indagine sul rumore: il pappagallo imita il motore davanti ai giudici. Colpevole lui, {A} passa."],
        perde: ["Multa per peli di coniglio in pista: il negozio la paga a {A}, riprende il coniglio e se ne va."],
        ferito: ["Multa per specchietto pendente: lo legano con un collare antipulci. La macchina di {A} profuma di cane."],
        male: ["Indagine sul cofano: dentro dorme un gatto del negozio e non si sveglia nessuno. {A} resta ai box."]
      } },
    "L'Hotel sul Mare": { tag: "",
      caos: {
        ok: ["Ala rotta: l'hotel affitta una camera in più vista mare e coi soldi {A} ne monta una nuova.",
          "Il pilota di {A} crolla dal sonno: l'hotel gli porta la colazione al volante e torna pimpante. ¦ Cornetto!"],
        perde: ["Gomma a terra: l'hotel la paga a {A}, appende «completo» e chiude fino a primavera."],
        ferito: ["Sedile sfondato: il portiere ci piazza una sdraio. La macchina di {A} corre con lo schienale a righe. ¦ Manca solo l'ombrellone."],
        male: ["Il conto della benzina arriva al portiere di notte, che dorme: serbatoio vuoto, gara di {A} finita."]
      },
      reclamo: {
        ok: ["Multa per asciugamani sul cofano: l'hotel giura che è la divisa balneare, e {A} la spunta.",
          "Multa per parcheggio abusivo: il portiere mostra il cartello «riservato ai clienti» e {A} non paga."],
        perde: ["Multa per rumore dopo le due: l'hotel la paga a {A} e disdice: i clienti volevano dormire."],
        ferito: ["Numero illeggibile: il portiere ci attacca il portachiavi della stanza 12. {A} corre con la zavorra."],
        male: ["Multa sul peso: l'hotel ha lasciato il minibar a bordo. I commissari chiudono la gara di {A}."]
      } },
    "La Tipografia": { tag: "",
      caos: {
        ok: ["Numero strappato: il tipografo lo ristampa a tre colori, ancora fresco d'inchiostro, sulla macchina di {A}.",
          "Ala rotta: in tipografia incollano cento volantini pressati e la macchina di {A} è più dura di prima."],
        perde: ["Cuffie rotte: la tipografia le ricompra a {A}, ma finisce il toner e il contratto finisce con lui."],
        ferito: ["Si stacca il cofano: ne fanno uno in cartoncino patinato. La macchina di {A} si piega al vento."],
        male: ["Ricambio da pagare: il tipografo ha stampato i soldi solo per finta, sul volantino. {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per scritta troppo grande: il tipografo la ristampa in corpo otto, col righello, e {A} passa.",
          "Indagine sull'ala troppo larga: il tipografo, che ha stampato il regolamento, trova un refuso. {A} passa."],
        perde: ["Multa per volantini in pista: la tipografia la paga a {A} e riporta le bozze a casa per sempre."],
        ferito: ["Multa per targa illeggibile: ci incollano un biglietto da visita. La macchina di {A} lo perde a metà."],
        male: ["Multa per volantini: la tipografia stampa la ricevuta con la data sbagliata, scade tutto. {A} va fuori."]
      } },
    "La Fabbrica di Materassi": { tag: "",
      caos: {
        ok: ["Sedile rotto: la fabbrica di materassi ne taglia uno di memory su misura e il pilota di {A} è comodo.",
          "Sospensione andata: l'operaio ci infila una molla da materasso e la macchina di {A} salta i cordoli."],
        perde: ["Ala spaccata: la fabbrica la paga a {A}, poi dice che ha perso il sonno e ritira i soldi."],
        ferito: ["Paraurti perso: l'operaio ci lega un cuscino. La macchina di {A} corre col guanciale a penzoloni."],
        male: ["I meccanici provano il materasso omaggio, cento notti gratis, e non si svegliano: gara di {A} finita. ¦ Sognano la vittoria."]
      },
      reclamo: {
        ok: ["Multa per rimbalzo pericoloso: la fabbrica fa provare le molle al commissario, che dorme, e {A} passa.",
          "Multa per urti alle barriere: il materassaio dimostra che le barriere erano sue, e {A} non paga."],
        perde: ["Multa per chiasso: la fabbrica di materassi la paga a {A} e va a sponsorizzare il silenzio."],
        ferito: ["Alettone duro: il materassaio lo imbottisce di lana. La macchina di {A} corre gonfia da un lato."],
        male: ["Multa da pagare: la fabbrica offre dodici comode rate di doghe. I commissari stoppano la gara di {A}."]
      } },
    "La Scuola di Ballo": { tag: "r",
      caos: {
        ok: ["Gomme da cambiare: le ballerine lo fanno a ritmo di mazurka, un due tre, e {A} batte il tempo.",
          "Ala rotta: il maestro la solleva come una dama, la riattacca col casqué e la macchina di {A} vola."],
        perde: ["Cofano perso: la scuola lo ripaga a {A}, poi il maestro si offende per i passi dei meccanici e va."],
        ferito: ["Sportello andato: ci appendono uno specchio della sala prove. La macchina di {A} si guarda ballare."],
        male: ["Serve un motore: la scuola ha investito tutto in scarpette lucide. La gara di {A} finisce in un inchino."]
      },
      reclamo: {
        ok: ["Multa per zig zag: il maestro dimostra che era un tango, con la rosa in bocca. {A} passa.",
          "Indagine per urla al muretto: la maestra spiega che contava il tempo. Archiviato, e {A} batte le mani."],
        perde: ["Multa per danze in corsia box: la scuola la paga a {A}, fa la riverenza e se ne va per sempre."],
        ferito: ["Multa per musica alta: il maestro infila il tutù nello scarico. La macchina di {A} tossisce rosa."],
        male: ["Multa per trenino ai box: sono in quaranta e non si fermano più. Bandiera nera e {A} va a casa."]
      } },
    "La Discoteca": { tag: "r",
      caos: {
        ok: ["Fari spenti di colpo: la discoteca presta il faro della pista da ballo e la macchina di {A} brilla.",
          "Cuffie rotte al muretto: il deejay parla nel microfono, tutta la pista sente e {A} detta gli ordini."],
        perde: ["Gomma bucata: la discoteca la paga a {A}, si accorge che è lunedì e se la svigna."],
        ferito: ["Manca lo specchietto: ci attaccano un pezzo della palla a specchi. {A} corre lanciando lampi. ¦ Un faro d'autore."],
        male: ["Motore da ricomprare, soldi nel privé: il buttafuori non fa entrare {A}. La gara finisce qui."]
      },
      reclamo: {
        ok: ["Multa per volume: il deejay mette un lento, i commissari ballano abbracciati e {A} esulta.",
          "Multa per troppa gente ai box: il buttafuori ne lascia solo tre, con timbro sulla mano. {A} passa."],
        perde: ["Multa per fumo finto: la discoteca la paga a {A}, spegne le luci e chiude i conti."],
        ferito: ["Numero poco leggibile: il deejay ci incolla un neon rosa. La macchina di {A} ha un tubo che pende."],
        male: ["Multa per lucine abusive: la discoteca accende anche il fumo, il pilota di {A} non vede e va nella ghiaia."]
      } },
    "Lo Studio Dentistico": { tag: "",
      caos: {
        ok: ["Buco nel paraurti: il dentista lo ottura col trapano e la macchina di {A} non sente più niente. ¦ Sciacqui.",
          "Bullone storto: il dentista lo estrae con la pinza, senza far male, e la macchina di {A} riparte."],
        perde: ["Ala rotta: lo studio la paga a {A}, poi il dentista vede il conto e non manda più fattura né soldi."],
        ferito: ["Manca il muso: ci montano una dentiera gigante da esposizione. La macchina di {A} sorride storta."],
        male: ["Ricambio da pagare: lo studio propone il pagamento in venti rate, il magazzino no. {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per linguaccia del pilota: il dentista giura che mostrava un molare cariato. {A} passa.",
          "Indagine sul disegno di denti sul casco: il dentista dice che è prevenzione e {A} è in regola."],
        perde: ["Multa per trapano ai box: lo studio la paga a {A}, poi annuncia che torna alle carie, più tranquille."],
        ferito: ["Multa per cofano che balla: lo fissano con l'apparecchio. La macchina di {A} ha i ferretti."],
        male: ["Multa per gas di scarico: il dentista ha provato l'anestesia e dorme sulla poltrona. {A} va fuori gara."]
      } },
    "Il Negozio di Biciclette": { tag: "",
      caos: {
        ok: ["Gomma a terra: il ciclista tira fuori la toppa e il mastice, la gonfia a pompa e {A} riparte.",
          "Catena del cancello box incastrata: il meccanico di bici la sblocca con l'olio e {A} può uscire."],
        perde: ["Cuffie rotte: il negozio le ricompra a {A}, poi torna a sponsorizzare le gare in salita."],
        ferito: ["Fanale rotto: ci montano quello di bicicletta con la dinamo. La macchina di {A} fa luce solo in corsa."],
        male: ["Ruota da rifare: in negozio ci sono solo ruote da bambino, con le rotelle. {A} torna a casa. ¦ Din."]
      },
      reclamo: {
        ok: ["Multa per frenata lunga: il ciclista regola i freni col cacciavite, li prova e {A} ne esce in regola.",
          "Multa per assenza di campanello: il negoziante avvita il suo, lo suona al commissario e {A} passa."],
        perde: ["Multa per manubrio al muretto: il negozio la paga a {A}, ma chiude per la pausa pranzo, per sempre."],
        ferito: ["Multa per specchietto rotto: avvitano uno da bici, tondo. La macchina di {A} guarda indietro da un bottone."],
        male: ["Multa per il portapacchi sul tetto: è fissato con la brugola che non si trova. La gara di {A} finisce qui."]
      } },
    "Il Negozio di Dischi": { tag: "r",
      caos: {
        ok: ["Coprimozzo volato via: il negozio di dischi ci avvita un quarantacinque giri e la macchina di {A} fa scena.",
          "Cuffie rotte al muretto: il negoziante presta quelle della cabina d'ascolto e {A} sente persino il respiro. ¦ Che bassi."],
        perde: ["Ala spezzata: il negozio di dischi la paga a {A}, poi cambia lato e passa a una banda di paese."],
        ferito: ["Fanale rotto: il negoziante ci mette la palla a specchi. {A} corre con un occhio da discoteca. ¦ Sabato sera."],
        male: ["Serve benzina: il negozio di dischi ha l'incasso del mese, quattro euro. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per motore rumoroso: il negoziante prova che è in perfetto si bemolle e i commissari applaudono {A}.",
          "Multa per olio in pista: il negozio di dischi vende un vinile rarissimo e {A} paga il conto."],
        perde: ["Multa per radio troppo alta: il negozio di dischi la paga a {A}, poi dice che il rock è finito e saluta."],
        ferito: ["Multa per alettone tagliente: lo coprono con le custodie dei dischi. La macchina di {A} sbatacchia."],
        male: ["Indagine per musica ai box: il negoziante mette il disco a tutto volume. La gara di {A} finisce qui. ¦ Era il suo preferito."]
      } },
    "La Ditta di Fuochi d'Artificio": { tag: "r",
      caos: {
        ok: ["Nebbia sulla pista: il fochista lancia tre razzi colorati, si vede tutto e {A} applaude.",
          "Ala rotta: la ditta paga il pezzo nuovo con l'incasso del Capodanno e la macchina di {A} è a posto."],
        perde: ["Gomme finite: la ditta le paga a {A}, poi se ne va a una sagra che paga di più. ¦ Col botto."],
        ferito: ["Si stacca l'ala: ci fissano il telaio di una girandola. La macchina di {A} gira la testa a tutti."],
        male: ["Serve benzina: la ditta ha speso tutto nel gran finale di Capodanno. {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per box grigio e triste: la ditta lancia stelle d'oro, il commissario sorride e {A} passa.",
          "Multa per scarico fumoso: il fochista mostra che il suo fumo è rosa e profumato. {A} passa l'esame."],
        perde: ["Multa per scintille ai box: la ditta la paga a {A} e giura di lavorare solo ai matrimoni."],
        ferito: ["Multa per numero sbiadito: lo ridipingono con vernice da festa. La macchina di {A} brilla di viola."],
        male: ["Multa per un razzo partito dal muretto: i commissari sequestrano tutto. La gara di {A} finisce qui."]
      } },
    "Il Fioraio": { tag: "",
      caos: {
        ok: ["Ala che balla: il fioraio la fissa col filo di ferro delle corone, stretta stretta, e {A} non la perde più.",
          "Radiatore a secco: il fioraio arriva con l'annaffiatoio, lo riempie fino all'orlo e {A} non fuma più. ¦ Ora fiorisce."],
        perde: ["Gomma bucata: il fioraio la paga a {A}, sfoglia una margherita, esce «non ti finanzio» e se ne va."],
        ferito: ["Manca il cofano: il fioraio lo copre con una composizione. {A} corre con un'aiuola sul muso. ¦ Arrivano le api."],
        male: ["Finita la benzina: il fioraio ha speso tutto in tulipani. La gara di {A} finisce qui. ¦ Bellissimi, però."]
      },
      reclamo: {
        ok: ["Multa per puzza di gomma: il fioraio riempie il box di gelsomini, i commissari annusano e assolvono {A}.",
          "Multa per scritta troppo grande: il fioraio la copre con un'edera finta, quanto basta, e {A} è a norma."],
        perde: ["Multa per rumore: il fioraio la paga a {A}, ma le sue orchidee sono sotto shock e lui si ritira."],
        ferito: ["Multa per specchietto mancante: il fioraio ci mette un sottovaso lucido. {A} corre col sottovaso che gocciola."],
        male: ["Multa per foglie in pista: il fioraio paga con un mazzo di cardi. La gara di {A} finisce qui. ¦ Pungevano."]
      } },
    "L'Apicoltura": { tag: "",
      caos: {
        ok: ["Crepa nell'ala: l'apicoltore la sigilla con la cera d'api, liscia come nuova. {A} esulta.",
          "Visiera appannata dalla pioggia: l'apicoltrice presta il suo velo e la cera antigoccia. {A} applaude."],
        perde: ["Serve un fanale: l'apicoltura lo paga a {A}, poi le api sciamano e lo sponsor le insegue lontano."],
        ferito: ["Si stacca lo specchietto: lo incollano col miele. La macchina di {A} ha uno specchio appiccicoso e storto."],
        male: ["Serve benzina: lo sponsor paga in barattoli di miele, il benzinaio è a dieta. {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per meccanici assonnati: l'apicoltore offre cucchiaini di miele, si svegliano tutti e {A} passa.",
          "Multa per fumo al box: l'apicoltore spiega che è il suo affumicatore, innocuo. {A} ne esce in regola."],
        perde: ["Multa per ape in corsia box: l'apicoltura la paga a {A} e porta via l'ape, offesa, per sempre."],
        ferito: ["Multa per vernice scrostata: la coprono a cera gialla. La macchina di {A} profuma di candela e cola."],
        male: ["Multa per uno sciame sul cofano: il commissario non si avvicina e sventola bandiera nera per {A}."]
      } },
    "Il Ristorante di Sushi": { tag: "",
      caos: {
        ok: ["Bullone caduto in un buco stretto: il maestro del sushi lo pesca con le bacchette e {A} riparte subito.",
          "Cavo della radio tranciato: il cuoco del sushi lo avvolge con l'alga, preciso, e {A} torna a farsi sentire. ¦ Tiene il mare."],
        perde: ["Ala rotta: il sushi la paga a {A}, poi si inchina tre volte e chiude il conto per sempre."],
        ferito: ["Paraurti perso: il sushi monta la sua barca da portata. La macchina di {A} ha una prua di legno sul muso."],
        male: ["Serve benzina: il ristorante di sushi manda salsa di soia. La gara di {A} finisce qui. ¦ Era pure quella salata."]
      },
      reclamo: {
        ok: ["Multa per box sporco: lo chef del sushi lo pulisce così bene che ci si potrebbe servire il pesce. {A} passa.",
          "Multa per peso eccessivo: lo chef affetta il sedile come un sashimi e la macchina di {A} rientra nel peso."],
        perde: ["Multa per odore di fritto: il sushi la paga a {A} e si offende: loro servono solo pesce crudo."],
        ferito: ["Multa per vetro rotto: lo chiudono con la stuoia per arrotolare. {A} corre sbirciando tra le stecche."],
        male: ["Multa per sosta lunga: il sushi offre abbonamenti a pranzo. I commissari fermano la gara di {A}."]
      } },
    "Il Campeggio": { tag: "",
      caos: {
        ok: ["Ala rotta: il campeggiatore la rimette con i picchetti della tenda, tirati bene. {A} esulta.",
          "Pioggia sul muretto: il campeggio monta una veranda in un attimo e {A} salva radio e cuffie."],
        perde: ["Gomme da comprare: il campeggio le paga a {A}, poi piega le tende e va al mare. ¦ Ferie."],
        ferito: ["Si rompe il parabrezza: ci tendono la zanzariera di una tenda. La macchina di {A} ha la cerniera."],
        male: ["Serve un motore: in campeggio c'è solo il fornelletto, che scalda il caffè. {A} torna a casa."]
      },
      reclamo: {
        ok: ["Multa per box senza estintore: il campeggio porta il suo, da roulotte, col timbro. {A} passa.",
          "Multa per rumore nell'ora del riposo: il direttore del campeggio impone silenzio e {A} ne esce bene."],
        perde: ["Multa per salsicce arrosto ai box: il campeggio la paga a {A}, spegne la brace e smonta le tende."],
        ferito: ["Multa per targa mancante: ne fanno una con un tagliere da pic-nic. La macchina di {A} sa di salame."],
        male: ["Multa per roulotte in corsia box: non parte e non si sposta. La gara di {A} finisce qui."]
      } },
    "Il Centro Estetico": { tag: "",
      caos: {
        ok: ["Carrozzeria scrostata a chiazze: l'estetista la ripassa con lo smalto rosso e {A} splende come nuova.",
          "Bullone piccino nel motore: l'estetista lo pesca con la pinzetta delle sopracciglia e {A} riparte."],
        perde: ["Ala spezzata: il centro estetico la paga a {A}, poi prende appuntamento altrove e non richiama."],
        ferito: ["Manca il parafango: l'estetista lo rifà con unghie finte incollate. {A} corre col parafango che perde pezzi."],
        male: ["Finita la benzina: al centro estetico c'è solo acetone e tanta buona volontà. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per macchina sporca: il centro estetico le fa uno scrub completo, con cetrioli sui fari, e {A} passa.",
          "Multa per rumore: l'estetista mette musica zen e una candela, i commissari si rilassano e archiviano {A}. ¦ Dormono."],
        perde: ["Multa per box disordinato: il centro estetico la paga a {A} e toglie il nome: gli fa venire le rughe."],
        ferito: ["Multa per spigolo sporgente: l'estetista lo leviga con la lima finché resta un buco nel cofano di {A}."],
        male: ["Multa per box in ritardo: la titolare ha la maschera sul viso e non sente. La gara di {A} finisce qui."]
      } },
    "L'Agriturismo": { tag: "",
      caos: {
        ok: ["Volante rotto: il contadino porta quello del trattore, grande e comodo, e {A} esulta.",
          "Anatre in fila in pista: la contadina le richiama col secchio del mangime e {A} riparte."],
        perde: ["Faro rotto: l'agriturismo lo paga a {A}, poi torna ai matrimoni con la tavolata lunga."],
        ferito: ["Manca il paraurti: ci legano uno steccato. La macchina di {A} porta davanti il recinto dei polli."],
        male: ["Serve benzina: l'agriturismo offre il suo olio buono, il motore non gradisce. {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per meccanici a digiuno: la cuoca porta lasagne per tutti, mangiano ai box e {A} passa.",
          "Multa per fango sulla macchina: il contadino la lava col getto dell'orto, lucida. {A} passa l'esame."],
        perde: ["Multa per gallina al muretto: l'agriturismo la paga a {A}, si riprende la gallina e se ne va."],
        ferito: ["Multa per tubo di scarico rotto: ne infilano uno di stufa a legna. La macchina di {A} fuma come un camino."],
        male: ["Multa per il pagliaio nel box: per toglierlo serve tutta la mietitura. La gara di {A} finisce qui."]
      } },
    "Il Teatro Comunale": { tag: "r",
      caos: {
        ok: ["Alettone distrutto: il macchinista del teatro ne lega uno nuovo con le corde del sipario e {A} riparte.",
          "Cuffie mute al muretto: il suggeritore del teatro si mette nella buca e sussurra le curve per {A}. ¦ Mai una battuta persa."],
        perde: ["Gomme finite: il teatro le paga a {A}, poi cala il sipario sulla sponsorizzazione, con inchino."],
        ferito: ["Sedile rotto: il teatro porta un trono da tragedia. La macchina di {A} corre con lo schienale fuori."],
        male: ["Serve benzina: il teatro aspetta i fondi del Comune, forse l'anno prossimo. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per meccanici in pigiama: il regista giura che sono costumi di scena e i commissari si scusano con {A}.",
          "Multa per box sporco: il teatro replica in piazza, passa col cappello tra il pubblico e {A} salda il conto. ¦ Tre chiamate in scena."],
        perde: ["Multa per rumore: il teatro la paga a {A}, ma il tenore si sente coperto e pretende che si ritirino."],
        ferito: ["Multa per numero storto: lo scenografo inchioda un cartello di cartapesta. La macchina di {A} sventola."],
        male: ["Indagine per trucco al motore: l'attore confessa tutto perché è una bella parte. La gara di {A} finisce qui."]
      } },
    "Il Negozio di Strumenti Musicali": { tag: "r",
      caos: {
        ok: ["Molla dello sterzo rotta: il negoziante la cambia con una corda di chitarra e {A} non perde una curva.",
          "Motore che perde colpi: il padrone del negozio lo accorda a orecchio e la macchina di {A} canta."],
        perde: ["Cuffie rotte: il negozio le ripaga a {A}, poi parte in tournée con la banda e non torna in pista."],
        ferito: ["Si stacca il cofano: ci montano il piatto di una batteria. La macchina di {A} fa «tsss» a ogni buca."],
        male: ["Il conto del carburante lo paga il trombettista, se suona. Ha il raffreddore e {A} resta fuori gara."]
      },
      reclamo: {
        ok: ["Multa per chiasso: il negoziante abbassa il volume e suona il violino, e i commissari perdonano {A}.",
          "Multa per scarico che strombetta: il liutaio ci infila una sordina e la multa di {A} è annullata."],
        perde: ["Multa per grancassa ai box: il negozio la paga a {A}, si rimette la grancassa in spalla e va."],
        ferito: ["Multa per antenna lunga: la sostituiscono con un archetto. La macchina di {A} è più stonata di prima."],
        male: ["Multa per tamburi in corsia: il negoziante non smette e i commissari fermano la gara di {A}."]
      } },
    "La Piscina Comunale": { tag: "",
      caos: {
        ok: ["Freni roventi: i bagnini li spruzzano col getto dell'idromassaggio e il pilota di {A} frena come si deve.",
          "Gomma a terra: la piscina tira fuori il compressore dei materassini e la ruota di {A} è gonfia in un attimo."],
        perde: ["Serbatoio bucato: la piscina lo paga a {A}, poi chiude per la pulizia delle vasche e la scorda."],
        ferito: ["Manca il musetto: montano un salvagente a papera. La macchina di {A} galleggia sui dossi."],
        male: ["La macchina di {A} finisce nella vasca dei tuffi durante la consegna. Addio motore e addio gara."]
      },
      reclamo: {
        ok: ["Multa per acqua sull'asfalto: i bagnini la asciugano con gli accappatoi e {A} non paga.",
          "Multa per pilota senza cuffia: la piscina ne presta una di gomma e il pilota di {A} è regolare."],
        perde: ["Multa per odore di cloro: la piscina la paga a {A}, poi torna alle sue vasche con la scusa del turno."],
        ferito: ["Multa per vetro sporco: lo puliscono con lo spazzolone da fondo. La macchina di {A} mostra mille righe."],
        male: ["Multa per tuffo abusivo dal muretto: la cassa è presa dalla festa di fine corso. La corsa di {A} è perduta."]
      } },
    "Il Centro Commerciale": { tag: "",
      caos: {
        ok: ["Manca il portellone: il centro stacca l'insegna di un negozio, la adatta e la macchina di {A} è riparata.",
          "Scarico rotto: l'idraulico del centro lo sostituisce con un tubo del reparto bagni e {A} riparte."],
        perde: ["Ala crepata: il centro la paga a {A}, poi mette in affitto il posto sulla macchina a un gelataio."],
        ferito: ["Si spezza il sedile: ci mettono una poltrona massaggiante a gettoni. La macchina di {A} vibra a caso."],
        male: ["Per il motore nuovo servono punti fedeltà, ma ne mancano tre. La corsa di {A} è finita."]
      },
      reclamo: {
        ok: ["Multa per volantini in pista: la sicurezza del centro li raccoglie e la multa di {A} viene stracciata.",
          "Multa per altoparlante ai box: il centro lo sostituisce con un avviso scritto e la scuderia di {A} si salva."],
        perde: ["Multa per carrelli in corsia: il centro la paga a {A}, poi sposta i soldi sul reparto casalinghi."],
        ferito: ["Multa per fanale a intermittenza: lo coprono col cartello «sconti». La macchina di {A} è in saldo."],
        male: ["Multa per carrelli in pista: la cassa è in pausa pranzo e la macchina di {A} resta sotto sequestro."]
      } },
    "Il Maneggio": { tag: "",
      caos: {
        ok: ["Macchina ferma in pista: lo stalliere manda due cavalli, la trainano ai box e {A} la rimette in moto.",
          "Si stacca il cofano: lo stalliere lo fissa con le redini strette e la macchina di {A} corre tranquilla."],
        perde: ["Freni rotti: il maneggio li paga a {A}, poi porta i soldi a comprare fieno e non si fa più vedere."],
        ferito: ["Manca il paraurti: inchiodano un'asse di staccionata. La macchina di {A} sembra un recinto."],
        male: ["Il meccanico del maneggio è il maniscalco: mette un ferro di cavallo nel motore. {A} saluta."]
      },
      reclamo: {
        ok: ["Multa per letame in corsia: il maneggio lo raccoglie per l'orto e l'asfalto di {A} torna pulito.",
          "Multa per sosta troppo veloce: lo stalliere mostra il suo cronometro da corse e {A} risulta in regola."],
        perde: ["Multa per nitrito troppo forte: il maneggio la paga a {A}, poi torna in stalla con l'aria risentita."],
        ferito: ["Multa per specchietto mancante: ne appendono uno da sella. La macchina di {A} ha il riflesso piccolo."],
        male: ["Multa per pony nei box: il pony si sdraia davanti alla macchina e {A} non parte più."]
      } },
    "La Vetreria Artistica": { tag: "s",
      caos: {
        ok: ["Fanale a pezzi: il maestro vetraio ne soffia uno rosso e la macchina di {A} fa il suo bel figurone.",
          "Tergicristallo perso: la vetreria tratta il vetro, la pioggia scivola via e il pilota di {A} ci vede."],
        perde: ["Coppa dell'olio rotta: la vetreria la paga a {A}, poi torna ai suoi vasi che si vendono di più."],
        ferito: ["Manca un finestrino: ne montano uno a mosaico. La macchina di {A} è bellissima e non si vede fuori."],
        male: ["Il ricambio di vetro arriva in un pacco senza imbottitura: in mille pezzi. La gara di {A} è chiusa."]
      },
      reclamo: {
        ok: ["Multa per riflesso fastidioso: il vetraio opacizza il vetro, niente più lampi e {A} respira.",
          "Indagine sul peso: il maestro mostra che i vetri della macchina di {A} sono quelli giusti. Tutto regolare."],
        perde: ["Multa per vetrata appesa al muretto: la vetreria la paga a {A}, poi riporta la vetrata in chiesa."],
        ferito: ["Multa per numero poco leggibile: lo rifanno in vetro colorato. Quello di {A} si legge solo col sole dietro."],
        male: ["Multa per perline di vetro in pista: sono diecimila, da raccogliere a mano. {A} finisce la gara con la scopa."]
      } },
    "La Rimessa dei Pullman": { tag: "p",
      caos: {
        ok: ["Manca l'olio: l'autista della rimessa porta la tanica del pullman e il motore di {A} torna a ronzare.",
          "Gomma a terra: arriva il cric da pullman, solleva tutto in due secondi e {A} non perde tempo."],
        perde: ["Sospensione rotta: la rimessa la paga a {A}, poi parte per la gita delle pensionate e non torna."],
        ferito: ["Si stacca la portiera: ci attaccano la porta a soffietto del pullman. La macchina di {A} fa «pssst»."],
        male: ["I soldi stanno sul pullman della gita, partito per il lago. La gara di {A} si chiude senza benzina."]
      },
      reclamo: {
        ok: ["Multa per parcheggio in corsia: l'autista sposta il pullman in una manovra: {A} non paga nulla.",
          "Multa per sosta lunga: l'autista mostra il suo tachigrafo al secondo e prova che la sosta di {A} era regolare."],
        perde: ["Multa per clacson da pullman: la rimessa la paga a {A}, poi mette il clacson in deposito e saluta."],
        ferito: ["Multa per marmitta rotta: la legano con un corrimano da pullman. La macchina di {A} ha posti in piedi."],
        male: ["Multa da pagare subito: l'autista ha solo biglietti del pullman, non validi. La corsa di {A} è al capolinea."]
      } },
    "L'Orto Botanico": { tag: "",
      caos: {
        ok: ["Radiatore bucato: il giardiniere lo tura con la resina del suo albero più raro, e {A} non perde acqua.",
          "Manca il parasole del muretto: l'orto porta una foglia gigante e {A} sta all'ombra a dirigere."],
        perde: ["Gomma strappata: l'orto la paga a {A}, poi tutti i soldi vanno a una pianta che fiorisce ogni dieci anni."],
        ferito: ["Si spezza il tergicristallo: ci legano un ramo di salice. La macchina di {A} si pulisce a frustate."],
        male: ["Dall'orto arriva un ricambio con dentro un nido di api: il pilota scappa e la gara di {A} finisce."]
      },
      reclamo: {
        ok: ["Multa per foglie in pista: il giardiniere le raccoglie una a una e l'indagine su {A} finisce in niente.",
          "Indagine su una strana polverina: l'esperto dell'orto dice che è polline, e la scuderia di {A} la scampa."],
        perde: ["Multa per vaso sul muretto: l'orto la paga a {A}, poi va a trapiantare il vaso e non ritorna."],
        ferito: ["Multa per antenna fuorilegge: al suo posto mettono un girasole. La macchina di {A} guarda sempre il cielo."],
        male: ["Multa per liane sul rettilineo: il ramo dell'orto si è allungato. La gara di {A} viene sospesa."]
      } },
    "Il Birrificio": { tag: "",
      caos: {
        ok: ["Manca il tappo del serbatoio: il mastro del birrificio ne mette uno a corona, e {A} non perde benzina.",
          "Pompa della benzina rotta: il birrificio presta la sua, quella dei fusti, e il pieno di {A} è fatto."],
        perde: ["Freni consumati: il birrificio li paga a {A}, poi preferisce sponsorizzare la festa del malto."],
        ferito: ["Manca il muso: ci avvitano mezzo barile. La macchina di {A} pare una cantina con le ruote."],
        male: ["Il birrificio paga in boccali, ma chi vende i ricambi è astemio. {A} resta senza motore nuovo."]
      },
      reclamo: {
        ok: ["Multa per schiuma in corsia: il mastro birraio la assorbe con i sottobicchieri e la multa di {A} cade.",
          "Multa per odore strano ai box: il birraio mostra che è solo pane appena sfornato, e {A} non paga."],
        perde: ["Multa per bottiglie vuote: il birrificio la paga a {A}, poi mette il tappo al portafoglio."],
        ferito: ["Multa per tappo mancante: ci infilano un sottobicchiere. La macchina di {A} perde schiuma."],
        male: ["Multa per tifoseria rumorosa dello sponsor: il birraio non smette e i commissari chiudono il muretto di {A}."]
      } },
    "La Pista di Pattinaggio": { tag: "",
      caos: {
        ok: ["Motore che scotta: la pista manda un sacco di ghiaccio e il motore di {A} torna fresco in un minuto.",
          "Carrozzeria graffiata: la macchina rasaghiaccio passa la cera sui fianchi e la macchina di {A} brilla."],
        perde: ["Antenna spezzata: la pista la ripaga a {A}, poi scivola via a sponsorizzare la squadra di hockey."],
        ferito: ["Si stacca il fondo: ci avvitano le lame di due pattini. La macchina di {A} stride sui cordoli."],
        male: ["La pista di pattinaggio manda il camion dei ricambi sul ghiaccio. Si gira e {A} resta senza pezzi."]
      },
      reclamo: {
        ok: ["Multa per ghiaccio in corsia: l'addetto lo scioglie col phon gigante, e la corsia di {A} è asciutta.",
          "Multa per meccanico che pattina in box: la pista mostra il permesso ai commissari, e {A} non paga."],
        perde: ["Multa per musica da pista: la pista la paga a {A}, mette su l'ultimo valzer e chiude l'impianto."],
        ferito: ["Multa per fumo dallo scarico: ci infilano un pupazzo di neve. La macchina di {A} gocciola e gronda."],
        male: ["Multa per pattini in corsia: l'incasso è un blocco di monete gelate. I commissari cacciano la scuderia di {A}."]
      } },
    "Il Negozio di Tende da Sole": { tag: "",
      caos: {
        ok: ["Si rompe il tetto: il tendaggista cuce un telo su misura e la macchina di {A} ha il suo tettuccio.",
          "Piove sui computer del muretto: il negozio apre una tenda automatica e {A} continua a seguire la gara."],
        perde: ["Ala spaccata: il negozio la paga a {A}, poi chiude la tenda e torna ai balconi del centro."],
        ferito: ["Manca il cofano: ci tendono una tenda a righe. La macchina di {A} ha il balconcino a sbalzo."],
        male: ["La tenda del muretto si gonfia col vento e si porta via il monitor. La corsa di {A} è al buio."]
      },
      reclamo: {
        ok: ["Multa per vetri che abbagliano: la tenda nuova copre il riflesso e la multa di {A} viene ritirata.",
          "Multa per striscione abusivo: il negoziante lo trasforma in tendina a norma e la multa di {A} sfuma."],
        perde: ["Multa per pali nel terreno: il negozio la paga a {A}, poi smonta i pali e se li riporta a casa."],
        ferito: ["Multa per parabrezza sporco: ci abbassano una veneziana. La macchina di {A} vede a strisce."],
        male: ["Multa per tendone piazzato sulla corsia: pesa una tonnellata, non si sposta, e {A} non esce più."]
      } },
    "Lo Studio di Architettura": { tag: "s",
      caos: {
        ok: ["Ala storta: l'architetto la ridisegna con squadra e compasso e {A} ne ha una più bella di prima.",
          "Cronometro in tilt al muretto: lo studio calcola i tempi sul regolo e {A} non ne perde nessuno."],
        perde: ["Volante spezzato: lo studio lo paga a {A}, poi molla la corsa per disegnare un ponte sul fiume."],
        ferito: ["Manca la portiera: l'architetto ne monta una a soffitto. La macchina di {A} è di design e non chiude."],
        male: ["Lo studio consegna solo il disegno del motore nuovo, niente motore vero. La macchina di {A} resta lì."]
      },
      reclamo: {
        ok: ["Multa per misura sbagliata dell'ala: l'architetto misura col suo metro d'oro e {A} è dentro il limite.",
          "Indagine sul box troppo largo: lo studio mostra la piantina timbrata e i commissari ringraziano {A}."],
        perde: ["Multa per plastico sul muretto: lo studio la paga a {A}, rimette il plastico in scatola e va."],
        ferito: ["Multa per colore troppo acceso: l'architetto passa il beige. La macchina di {A} è tristissima."],
        male: ["Multa perché il muretto ha le colonne greche: demolizione subito. Il muretto di {A} chiude."]
      } },
    "La Clinica Veterinaria": { tag: "",
      caos: {
        ok: ["Il motore rantola: la veterinaria lo ausculta, trova il tubo staccato e {A} lo fa riattaccare.",
          "Cane in pista, fermi tutti: la clinica lo chiama per nome, gli dà un biscotto e la corsa di {A} riparte."],
        perde: ["Sedile rosicchiato: la clinica lo paga a {A}, poi preferisce spendere i soldi per i gattini."],
        ferito: ["Si spezza il paraurti: lo fasciano con tre bende. La macchina di {A} ha il muso ingessato."],
        male: ["Il furgone dei ricambi si ferma per curare un istrice. Arriva a sera e la gara di {A} è già andata."]
      },
      reclamo: {
        ok: ["Multa per lo scarico che abbaia: la veterinaria certifica che è un problema di valvola, e {A} non paga.",
          "Multa per gatto ai box: la clinica mostra il libretto, è il gatto dei commissari. Caso chiuso per {A}."],
        perde: ["Multa per odore di disinfettante: la clinica la paga a {A}, poi torna dai suoi pazienti a quattro zampe."],
        ferito: ["Multa per clacson muto: mettono un collare con campanella. La macchina di {A} risponde a «Fido»."],
        male: ["Multa per cani ai box: il pappagallo della clinica scappa con i soldi per pagarla. La scuderia di {A} chiude."]
      } },
    "La Scuola di Cucina": { tag: "",
      caos: {
        ok: ["Carburante finito: la scuola ha una tanica per le emergenze accanto ai fornelli e {A} la versa subito.",
          "Bulloni persi: la chef li pesca con la schiumarola tra i tombini e la ruota di {A} torna ben stretta."],
        perde: ["Ala ammaccata: la scuola la paga a {A}, poi preferisce finanziare un corso di torte nuziali."],
        ferito: ["Manca il lunotto: ci incollano un tagliere di legno. La macchina di {A} non vede più indietro."],
        male: ["Gli allievi hanno messo farina nel serbatoio per sbaglio. Il motore si impasta e {A} è fuori."]
      },
      reclamo: {
        ok: ["Multa per fumo sospetto: la chef apre il forno da campo, è solo una torta, e {A} non paga niente.",
          "Multa per meccanico senza guanti: la scuola presta presine da forno e {A} ha tutto in ordine."],
        perde: ["Multa per farina sull'asfalto: la scuola la paga a {A} e poi abbandona il circuito per la sagra."],
        ferito: ["Multa per olio in pista: la chef ci mette sotto un imbuto. La macchina di {A} gira con la proboscide."],
        male: ["Multa per forno acceso ai box: la chef non lo spegne per via del soufflé. La gara di {A} non aspetta."]
      } },
    "Il Museo Civico": { tag: "s",
      caos: {
        ok: ["Manca una ruota: il museo presta quella di una carrozza del Settecento, che gira benissimo, e {A} riparte.",
          "Sterzo duro: il restauratore lo pulisce col pennellino e il pilota di {A} gira con un dito."],
        perde: ["Ala spezzata: il museo la paga a {A}, poi compra un'anfora antica e finisce i soldi."],
        ferito: ["Manca il musetto: ci montano l'elmo di un cavaliere. La macchina di {A} fa paura e scricchiola."],
        male: ["Il custode chiude il museo con dentro le chiavi della macchina di {A}. Riapre martedì."]
      },
      reclamo: {
        ok: ["Multa per macchina antica: il direttore mostra il cartellino di restauro e {A} è nelle regole.",
          "Multa per rumore: il custode fa «sssh» da museo, il muretto tace di colpo e la multa di {A} salta."],
        perde: ["Multa per vaso di terracotta ai box: il museo la paga a {A} e riporta il vaso in vetrina."],
        ferito: ["Multa per vetro graffiato: ci mettono quello di una teca. Sulla macchina di {A} c'è scritto «non toccare»."],
        male: ["Multa per bandiera storica al muretto: il direttore non la toglie. La corsa di {A} salta."]
      } },
    "L'Acquario Cittadino": { tag: "",
      caos: {
        ok: ["Radiatore che fuma: l'acquario manda l'acqua fredda dei pinguini e il motore di {A} respira.",
          "Vetro incrinato: il tecnico usa la colla delle vasche degli squali, tiene benissimo e {A} riparte."],
        perde: ["Motorino rotto: l'acquario lo paga a {A}, poi spende i soldi per un polpo giocoliere."],
        ferito: ["Manca il lunotto: montano la vetrata di un piccolo acquario. La macchina di {A} porta un pesce rosso."],
        male: ["Nel serbatoio il tecnico ha messo acqua di mare per sbaglio. Il motore di {A} fa glu e muore lì."]
      },
      reclamo: {
        ok: ["Multa per pozzanghera in corsia: il tecnico porta il retino e il secchio, asciutta in un attimo per {A}.",
          "Multa per foca al muretto: l'acquario mostra il permesso, e la foca applaude. {A} è a posto."],
        perde: ["Multa per odore di pesce: l'acquario la paga a {A}, poi torna dai delfini e chiude i conti."],
        ferito: ["Multa per luci di posizione spente: ci incollano una stella marina. La macchina di {A} gocciola di sale."],
        male: ["Multa per tubo che spruzza il pubblico: l'acquario non lo chiude. La gara di {A} viene interrotta."]
      } },
    "La Libreria del Centro": { tag: "s",
      caos: {
        ok: ["Il meccanico non capisce il rumore: la libraia apre il manuale giusto a pagina 40 e {A} trova il guasto.",
          "Ala storta: il libraio la raddrizza col peso di tre enciclopedie e l'ala di {A} non pende più."],
        perde: ["Freno rotto: la libreria lo paga a {A}, poi mette i soldi su un autografo di un poeta."],
        ferito: ["Si stacca il paraurti: lo legano con nastro da pacchi. La macchina di {A} pare un pacco di Natale."],
        male: ["Il libraio cerca i soldi tra le pagine dei libri. Cento libri dopo, la gara di {A} è passata."]
      },
      reclamo: {
        ok: ["Multa per manovra strana: la libraia cita il regolamento a memoria, pagina e riga, e {A} la scampa.",
          "Multa per striscione storto: il libraio lo sistema con i segnalibri e i commissari salutano {A}."],
        perde: ["Multa per volantini di poesia: la libreria la paga a {A} e torna a vendere silenzio."],
        ferito: ["Multa per nome illeggibile: lo riscrivono a macchina da scrivere. La macchina di {A} è piena di refusi."],
        male: ["Multa per leggere ad alta voce al muretto: nessuno smette. I commissari mandano a casa {A}."]
      } },
    "La Macelleria che Paga in Salsicce": { tag: "",
      caos: {
        ok: ["Gomma a terra: il macellaio baratta due chili di salsicce col gommista e {A} riparte col treno nuovo.",
          "Si spezza il paraurti: il macellaio lo lega con lo spago degli arrosti, e a {A} tiene meglio di prima."],
        perde: ["Ala rotta: il macellaio la paga a {A} con l'ultimo salame e dichiara la carne troppo cara per correre."],
        ferito: ["Manca il cofano: il macellaio copre il motore con la carta oleata. La macchina di {A} crepita. ¦ Si sente il profumo da lontano."],
        male: ["Il benzinaio non accetta salsicce, nemmeno di prima scelta. Serbatoio vuoto: la gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per fumo sospetto: il macellaio mette le salsicce sul cofano, è grigliata autorizzata. {A} passa.",
          "Multa per macchina pesante: il macellaio scarica la paga in salsicce dal baule e {A} rientra nel peso."],
        perde: ["Multa per odore di griglia: il macellaio la paga a {A}, offeso, e si riprende le salsicce."],
        ferito: ["Fanale rotto: il macellaio ci appende un festone di salsicce. La macchina di {A} dondola."],
        male: ["Multa da pagare in euro: il macellaio conta salsicce. I commissari vegetariani fermano la gara di {A}."]
      } },
    "La Merceria": { tag: "",
      caos: {
        ok: ["Ala penzolante: la merciaia la ricuce col filo doppio e il ditale, e la macchina di {A} tiene.",
          "Manca un bullone: la merciaia trova il bottone giusto nella scatola di latta e la macchina di {A} riparte. ¦ Era di un cappotto."],
        perde: ["Cuffie rotte: la merciaia le paga a {A} coi centesimini, poi i soldi finiscono e chiude bottega."],
        ferito: ["Sportello staccato: lo appuntano con trenta spille da balia. La macchina di {A} tintinna."],
        male: ["Serve benzina e in merceria pagano in bottoni: il distributore non li prende. {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per tuta strappata: la merciaia ci cuce una toppa a cuore in tre secondi e {A} è a posto.",
          "Multa per numero storto: la merciaia lo raddrizza col metro da sarta, al millimetro. {A} esulta."],
        perde: ["Multa per gomitoli in pista: la merceria la paga a {A}, raccoglie la lana e non si fa più viva."],
        ferito: ["Multa per paraurti allentato: lo legano con un metro di elastico. La macchina di {A} lo tira e molla."],
        male: ["Multa per nastri sull'alettone: la merciaia conta i centesimi fino a sera. {A} è fuori gara."]
      } },
    "Il Chiosco delle Angurie": { tag: "",
      caos: {
        ok: ["Gomma da pagare: il chiosco vende cento fette agli assetati e {A} ha gomme nuove di zecca.",
          "Il pilota di {A} si scioglie dal caldo: il chiosco gli passa una fetta ghiacciata e torna un leone."],
        perde: ["Ala rotta: l'anguriaio la paga a {A}, dice che è finita la stagione e smonta il chiosco."],
        ferito: ["Si buca il serbatoio: l'anguriaio ci incolla una buccia. La macchina di {A} ha la toppa a strisce."],
        male: ["Motore fuso e nella cassa del chiosco ci sono solo semi: la gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per bucce in pista: l'anguriaio le raccoglie una a una, a specchio, e il commissario assolve {A}.",
          "Multa per motore truccato: l'anguriaio fa il tassello, come coi clienti: dentro è regolare. {A} esulta."],
        perde: ["Multa per chiasso: l'anguriaio la paga a {A}, poi copre il banco col telo e non torna più."],
        ferito: ["Tettuccio volato: l'anguriaio monta mezza anguria svuotata. La macchina di {A} pare un cocomero. ¦ Fresco assicurato."],
        male: ["Multa per semi in pista: l'anguriaio non la paga, e i commissari sventolano il nero a {A}."]
      } },
    "L'Edicola": { tag: "",
      caos: {
        ok: ["Parabrezza incrinato: l'edicolante lo ripara con un adesivo da figurine e il pilota di {A} ci vede.",
          "Manca l'ala: l'edicolante arrotola venti riviste patinate, le lega e la macchina di {A} è a posto."],
        perde: ["Gomma bucata: l'edicola la paga a {A} coi resti, poi diventa una pizzeria al taglio e saluta."],
        ferito: ["Si rompe un faro: ci infilano un fumetto arrotolato con la torcia. La macchina di {A} legge la notte."],
        male: ["Volante nuovo da pagare: l'edicolante ha solo bustine di figurine, nessuno le accetta. {A} va fuori."]
      },
      reclamo: {
        ok: ["Indagine per curva tagliata: l'edicolante ha il giornale con la foto giusta, e {A} passa.",
          "Multa per specchietto piegato: l'edicolante scambia figurine col commissario, che si incanta. {A} passa."],
        perde: ["Multa per giornali volati in pista: l'edicola la paga a {A}, abbassa la serranda e basta."],
        ferito: ["Multa per targa mancante: ci attaccano la locandina del giorno. La macchina di {A} annuncia «pioggia»."],
        male: ["Multa per scarico: va pagata alle tredici, ma l'edicola chiude a mezzogiorno. La gara di {A} finisce qui."]
      } },
    "La Pro Loco": { tag: "",
      caos: {
        ok: ["Ala spaccata: i pensionati della Pro Loco fanno il giro col cappello e {A} ne compra una nuova.",
          "Si rompe il tettuccio: la Pro Loco monta il telo del suo gazebo, tirato benissimo, e {A} è all'asciutto."],
        perde: ["Gomma bucata: la Pro Loco la paga a {A}, poi il presidente sposta i fondi sulla festa del patrono."],
        ferito: ["Fiancata squarciata: i volontari la tappano coi manifesti della festa. {A} corre con «ballo liscio»."],
        male: ["Serve un motore nuovo, ma i soldi della Pro Loco li ha il segretario, alle terme. Gara di {A} finita."]
      },
      reclamo: {
        ok: ["Multa per mancanza di permesso: la Pro Loco sfodera il timbro tondo del paese e {A} è in regola.",
          "Multa per panche in corsia: i volontari ci fanno sedere i commissari, che dimenticano {A}."],
        perde: ["Multa per volantini abusivi: la Pro Loco la paga a {A}, verbalizza il distacco e se ne va."],
        ferito: ["Targa fuori misura: la Pro Loco la rifà in cartone dipinto. La macchina di {A} perde i numeri. ¦ Il nove pare una virgola."],
        male: ["La multa va deliberata in riunione, ma nessuno ha portato le chiavi. La gara di {A} finisce qui."]
      } },
    "Il Barbiere": { tag: "",
      caos: {
        ok: ["Tergicristallo rotto: il barbiere monta il pettine grande e la macchina di {A} vede con la riga in mezzo.",
          "Gomme lisce: il barbiere ci incide i solchi col rasoio, con sfumatura, e la macchina di {A} tiene."],
        perde: ["Cuffie rotte: il barbiere le ripaga a {A}, chiacchiera di calcio e si fa assumere da un'altra squadra."],
        ferito: ["Si spacca il muso: ci montano il palo a strisce della bottega. La macchina di {A} gira e rigira."],
        male: ["Frizione rotta: il barbiere ha in cassa solo caramelle di mancia. La macchina di {A} resta lì per sempre."]
      },
      reclamo: {
        ok: ["Multa per meccanico spettinato: il barbiere lo rade, lo pettina e profuma i commissari. {A} passa.",
          "Indagine sull'alettone storto: il barbiere racconta un pettegolezzo ai commissari e {A} passa."],
        perde: ["Multa per capelli in pista: il barbiere la paga a {A}, spazza per bene e torna in bottega per sempre."],
        ferito: ["Multa per alettone sporgente: il barbiere lo spunta con le forbici. La macchina di {A} ha la frangetta storta."],
        male: ["Multa per schiuma sul parabrezza: non si vede più. La macchina di {A} infila la ghiaia, fine."]
      } },
    "La Sala Bingo": { tag: "",
      caos: {
        ok: ["Si rompe il motorino: la signora del bingo fa tombola, dona il premio e {A} lo compra nuovo.",
          "Vite persa sull'asfalto: le signore del bingo, occhi allenati, la trovano in un secondo e {A} riparte."],
        perde: ["Gomma sgonfia: la sala bingo la paga a {A}, estrae il 17 e, per scaramanzia, si ritira."],
        ferito: ["Specchietto rotto: la sala ci attacca un tabellone coi numeri. {A} corre con il novanta penzolante. ¦ La paura fa novanta."],
        male: ["Motore da ricomprare: la sala gioca i soldi sulla cinquina e manca il 33. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per numero di gara storto: il banditore del bingo lo grida così bene che è valido. {A} passa.",
          "Multa per scritte sul casco: le signore le coprono coi fagioli delle cartelle, e {A} passa."],
        perde: ["Multa per chiasso: la sala bingo la paga a {A} e torna al silenzio delle sue cartelle."],
        ferito: ["Paraurti staccato: la sala lo riattacca con lo scotch delle cartelle. La macchina di {A} striscia a tratti."],
        male: ["Multa da pagare: le signore gridano «ambo!» e non cacciano un euro. La gara di {A} finisce qui."]
      } },
    "Il Circolo delle Bocce": { tag: "",
      caos: {
        ok: ["Ruota persa: il presidente delle bocce la fa rotolare al centimetro fino ai piedi di {A}. ¦ Pallino!",
          "Serve benzina: i soci mettono insieme le vincite delle ultime gare a bocce e il pieno di {A} è fatto."],
        perde: ["Ala rotta: il circolo la paga a {A}, poi litiga sul metro e sponsorizza il torneo di scopone."],
        ferito: ["Si stacca il paraurti: ci legano il listello del campo. La macchina di {A} porta segnato «punto 12»."],
        male: ["Motore da ricomprare: il cassiere del circolo sta giocando a bocce e non risponde. {A} va a casa."]
      },
      reclamo: {
        ok: ["Indagine sull'ala larga un millimetro: un socio la misura col metro da bocce, tre volte, e {A} passa.",
          "Multa per urla: i pensionati spiegano che dal campo si grida sempre così. I commissari si arrendono a {A}."],
        perde: ["Multa per bocce in corsia: il circolo la paga a {A}, raccoglie le sue bocce e torna al campo."],
        ferito: ["Multa per portiera fuori sagoma: un socio la centra con una boccia e rientra. La macchina di {A} ha il bozzo."],
        male: ["Indagine sul box: ci hanno steso il campo da bocce e la macchina non passa. La gara di {A} finisce qui."]
      } },
    "La Sagra della Cipolla": { tag: "r",
      caos: {
        ok: ["Gomma bucata: lo stand vende frittate di cipolla fino a sera e {A} compra il treno nuovo.",
          "Vetro appannato: la nonna della sagra lo strofina con mezza cipolla e il pilota di {A} ci vede."],
        perde: ["Ala rotta: la sagra la paga a {A} e poi annuncia che quest'anno si fa quella del fagiolo."],
        ferito: ["Manca il paraurti: la sagra ci lega la treccia di cipolle più lunga. {A} corre a penzoloni. ¦ Piangono tutti i rivali."],
        male: ["La cassiera della sagra piange sulle cipolle, non legge il conto e non paga: gara di {A} finita."]
      },
      reclamo: {
        ok: ["Multa per occhi rossi del pilota: la sagra prova che sono le sue cipolle e {A} esulta.",
          "Multa per traffico ai box: l'orchestra della sagra attacca il liscio, i commissari ballano e {A} passa."],
        perde: ["Multa per puzza: la sagra la paga a {A}, si offende per le sue cipolle e leva le tende."],
        ferito: ["Fanale spento: la sagra ci appende le lampadine dello stand. La macchina di {A} ha i fili fuori."],
        male: ["Indagine per lacrime collettive in corsia: nessuno vede più niente e la gara di {A} finisce qui."]
      } },
    "La Ditta di Traslochi": { tag: "",
      caos: {
        ok: ["Motore fuori posto: due facchini lo sollevano con le cinghie, lo sistemano e la macchina di {A} riparte.",
          "Ruota finita nella ghiaia: i traslocatori la recuperano col montacarichi e {A} fila."],
        perde: ["Gomme da pagare: la ditta salda a {A}, carica il furgone e trasloca da un'altra scuderia."],
        ferito: ["Volata una portiera: ci montano l'anta di una cucina a muro. La macchina di {A} ha un cassetto."],
        male: ["La ruota di scorta è nello scatolone «varie», tra quaranta uguali: la gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per macchina in divieto: i facchini la sollevano di peso e la spostano di due metri. {A} passa.",
          "Indagine sul peso: la ditta toglie il divano dimenticato nel baule di {A} e i commissari chiudono il caso."],
        perde: ["Multa per scatoloni ai box: la ditta la paga a {A}, imballa anche l'adesivo e parte."],
        ferito: ["Multa per alettone instabile: lo fissano con le coperte da trasloco. La macchina di {A} ha il poncho."],
        male: ["Multa per trasloco in corsia box: il pianoforte blocca l'uscita. La macchina di {A} resta dietro."]
      } },
    "Il Banco del Pesce": { tag: "",
      caos: {
        ok: ["Freni che scottano: il pescivendolo ci rovescia il ghiaccio del banco e {A} frena come un campione.",
          "Gomme da pagare: il pescivendolo vende all'asta un tonno intero e {A} le compra, lucide."],
        perde: ["Ala spaccata: il banco la paga a {A}, poi dice che domani è lunedì e il pesce non c'è. Addio."],
        ferito: ["Buco nel cofano: il pescivendolo lo copre con una cassetta di polistirolo. {A} corre in confezione."],
        male: ["Finita la benzina: i soldi del banco sanno di baccalà e il benzinaio li rifiuta. Gara di {A} finita."]
      },
      reclamo: {
        ok: ["Multa per odore forte: il pescivendolo grida «freschissimo!», il commissario ci crede e {A} passa.",
          "Multa per peso: il pescivendolo ripesa tutto sulla bilancia del banco, al netto, e {A} è in regola."],
        perde: ["Multa per gatti in pista: il pescivendolo la paga a {A}, ritira le sarde e i soldi. ¦ I gatti la seguono."],
        ferito: ["Specchietto perso: il pescivendolo fissa il piatto della bilancia. La macchina di {A} brilla storta."],
        male: ["Multa da pagare: trenta gatti inseguono il furgone col cassetto dei soldi. La gara di {A} finisce qui."]
      } },
    "Il Negozio di Cappelli": { tag: "",
      caos: {
        ok: ["Ala volata: il cappellaio monta un cilindro di feltro e la macchina di {A} saluta tutti. ¦ Chapeau.",
          "Olio che perde dal tappo: il cappellaio lo chiude con un basco, ben calzato, e la macchina di {A} è salva."],
        perde: ["Gomme lisce: il negozio le paga a {A}, poi si offende perché nessuno si toglie il cappello e se ne va."],
        ferito: ["Faro rotto: ci incastrano una paglietta. La macchina di {A} ha un occhio col cappello sopra."],
        male: ["Serve un motore: in cassa ci sono solo nastri e piume. La gara di {A} finisce sotto il cappello."]
      },
      reclamo: {
        ok: ["Multa per casco non in regola: il cappellaio misura la testa col nastro, il casco è perfetto e {A} passa.",
          "Indagine per finestrino aperto: il cappellaio regala panama ai commissari, che si distraggono. {A} passa."],
        perde: ["Multa per cappelli in pista: il negozio la paga a {A}, raccoglie le bombette e si ritira."],
        ferito: ["Multa per tetto fuori misura: il cappellaio lo stira col vapore. La macchina di {A} è bombata."],
        male: ["Multa per sombrero sull'abitacolo: non si vede la pista. Ghiaia, motore spento e {A} va a casa."]
      } },
    "La Rosticceria": { tag: "",
      caos: {
        ok: ["Motore che non parte per il freddo: la rosticceria presta il girarrosto caldo e {A} riparte.",
          "Ala rotta e tasche vuote: la rosticceria vende polli a tutta la tribuna e {A} ne compra una nuova."],
        perde: ["Si buca la gomma: la rosticceria la paga a {A} con l'incasso dei supplì e va in ferie per sempre."],
        ferito: ["Manca il tetto: il rosticciere lo copre di vaschette d'alluminio. La macchina di {A} sfrigola. ¦ Con le patatine di contorno."],
        male: ["Il rosticciere porta una tanica d'olio delle patatine invece della benzina: gara di {A} finita."]
      },
      reclamo: {
        ok: ["Multa per fumo dal box: il rosticciere apre il girarrosto, era il pollo. {A} passa.",
          "Multa per unto sul volante: il rosticciere lo passa con lo sgrassatore del forno. {A} se la cava."],
        perde: ["Multa per odore di fritto: la rosticceria la paga a {A}, poi chiude la cassa e i soldi."],
        ferito: ["Scarico rotto: il rosticciere ci infila uno spiedo. La macchina di {A} gira col ferro fuori."],
        male: ["Multa per meccanici senza divisa: il rosticciere li veste di vaschette. Squalifica, gara di {A} finita."]
      } },
    "Il Fotografo delle Cerimonie": { tag: "r",
      caos: {
        ok: ["Alettone rotto: il fotografo ci monta il suo cavalletto, grida «fermi così» e la macchina di {A} tiene.",
          "Radio guasta: il fotografo urla i comandi come agli sposi, «un passo a sinistra!», e {A} esulta."],
        perde: ["Gomme da pagare: il fotografo salda a {A}, poi trova un matrimonio di sabato e non torna più."],
        ferito: ["Sportello volato: ci appendono il pannello riflettente dorato. La macchina di {A} abbaglia di giallo."],
        male: ["Serve un motore: il fotografo si fa pagare a confetti e l'officina rifiuta. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Indagine sul sorpasso: il fotografo ha lo scatto col rivale che saluta. {A} passa. ¦ «Cheese!»",
          "Multa per meccanici in disordine: li mette in posa come parenti allo sposalizio e {A} passa l'ispezione."],
        perde: ["Multa per flash ai box: il fotografo la paga a {A}, smonta le luci e torna ai battesimi."],
        ferito: ["Multa per targa sporca: ci incolla la foto ricordo di un matrimonio. La macchina di {A} ha gli sposi."],
        male: ["Multa per box disordinato: il fotografo mette in posa i commissari, l'ora passa e {A} è fuori gara."]
      } },
    "L'Allevamento di Lumache": { tag: "s",
      caos: {
        ok: ["Si stacca il parafango: l'allevatore lo incolla con la bava delle sue lumache. Tiene, e {A} esulta.",
          "Niente soldi per l'ala: l'allevatore vende tre chili di lumache allo chef e {A} ne monta una nuova."],
        perde: ["Gomma bucata: l'allevatore la paga a {A}, piano piano, poi striscia via coi soldi."],
        ferito: ["Specchietto perso: l'allevatore ci incolla un guscio gigante. La macchina di {A} corre col bozzo. ¦ La casa se la porta dietro."],
        male: ["Il pagamento dell'allevatore arriva alla velocità delle lumache: il serbatoio di {A} resta a secco."]
      },
      reclamo: {
        ok: ["Multa per fretta ai box: l'allevatore ci mette i suoi aiutanti, lenti come lumache, e {A} passa. ¦ I commissari si sono arresi.",
          "Multa per vernice scrostata: le lumache la lucidano con la scia, in fila, e il commissario premia {A}."],
        perde: ["Multa per scie viscide: l'allevatore la paga a {A}, si offende e riporta a casa le bestiole."],
        ferito: ["Targa storta: l'allevatore la fissa con la bava. La macchina di {A} la perde un po' alla volta."],
        male: ["Indagine per lumache in griglia: finché non attraversano tutte si sta fermi. La gara di {A} finisce qui."]
      } },
    "Il Venditore di Ombrelli": { tag: "",
      caos: {
        ok: ["Alettone perso: l'ombrellaio apre un ombrellone a spicchi, lo fissa dietro e la macchina di {A} plana.",
          "Telone strappato: l'ombrellaio lo rattoppa con la tela di dieci ombrelli e {A} non teme più niente."],
        perde: ["Gomme finite: l'ombrellaio le paga a {A}, poi vede il sole, chiude il banco e va al mare."],
        ferito: ["Manca il cofano: ne aprono sopra un ombrello fucsia. La macchina di {A} fischia in curva."],
        male: ["Serve un radiatore: oggi non piove, l'ombrellaio non ha venduto niente e {A} resta senza. Fine."]
      },
      reclamo: {
        ok: ["Multa per meccanici senza riparo: l'ombrellaio apre venti ombrelli in coro e {A} passa.",
          "Indagine sulle gomme: l'ombrellaio ripara i commissari dalla pioggia e loro chiudono un occhio su {A}."],
        perde: ["Multa per ombrelli in pista: la paga a {A}, poi richiude il banco e non si vede più."],
        ferito: ["Multa per specchietto rotto: ci infilano un manico curvo di bambù. La macchina di {A} ha il bastone."],
        male: ["Multa per scarico: un colpo di vento porta via i soldi dell'ombrellaio. {A} finisce fuori gara."]
      } },
    "Il Negozio Tutto a Un Euro": { tag: "",
      caos: {
        ok: ["Ala spaccata: il negozio porta colla e bacinella, spende un euro e {A} ha un'ala perfetta.",
          "Fari scarichi: il negoziante apre dieci pacchi di pile a un euro e {A} li accende come a Natale."],
        perde: ["Gomma a terra: il negozio la paga a {A}, scopre che costa più di un euro e scappa."],
        ferito: ["Buco nella fiancata: il negoziante ci appiccica un tappetino da bagno. {A} corre con le ventose. ¦ Con scritto «benvenuti»."],
        male: ["Lo scotch del negozio a un euro molla al primo giro: l'ala vola, e la gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per targa mancante: il negoziante ne trova una a un euro, con lo stesso numero di {A}.",
          "Multa per meccanici senza tuta: il negozio veste tutti a un euro l'uno e {A} è in regola."],
        perde: ["Multa da cento euro: il negoziante la paga a {A}, ci resta malissimo e ritira i soldi."],
        ferito: ["Specchietto rotto: il negozio ne dà uno da borsetta. La macchina di {A} non vede più dietro."],
        male: ["Multa da pagare: il negoziante offre una moneta, è tutto quello che ha. La gara di {A} finisce qui."]
      } },
    "La Cartoleria": { tag: "",
      caos: {
        ok: ["Ala spezzata: la cartolaia la incolla con la colla a stick e un righello di rinforzo. {A} riparte.",
          "Numero caduto: la cartolaia lo ridisegna con i pennarelli profumati e la macchina di {A} sa di fragola."],
        perde: ["Cuffie rotte: la cartoleria le paga a {A}, poi comincia la scuola e non ha più tempo per le gare."],
        ferito: ["Si perde un fanale: ci mettono un temperino d'argento. La macchina di {A} strizza un occhio."],
        male: ["Ricambio da pagare: la cartolaia offre un astuccio pieno di gomme, ma per cancellare. {A} va a casa."]
      },
      reclamo: {
        ok: ["Indagine sulle misure: la cartolaia tira fuori squadra e compasso, fa il disegnino e {A} è in regola.",
          "Multa per assenza alle verifiche: la cartolaia scrive la giustificazione in penna rossa e {A} passa."],
        perde: ["Multa per coriandoli di carta in pista: la cartoleria la paga a {A} e torna ai quaderni."],
        ferito: ["Multa per sportello aperto: lo chiudono con lo scotch trasparente. La macchina di {A} è plastificata."],
        male: ["Multa sul modulo: il commissario lo vuole in penna blu, c'è solo il verde glitter. {A} è fuori."]
      } },
    "Il Luna Park di Paese": { tag: "r",
      caos: {
        ok: ["Manca il paraurti: il luna park lo smonta da un autoscontro e la macchina di {A} è a posto.",
          "Gomme da comprare: il giostraio mette all'asta il pupazzo gigante e {A} le ha nuove. ¦ Era l'orso."],
        perde: ["Ala rotta: il luna park la paga a {A}, smonta le giostre nella notte e parte per un altro paese."],
        ferito: ["Si stacca il tettuccio: il giostraio mette la cupola di una giostra. {A} corre col cappello rosa."],
        male: ["Il giostraio paga il conto in gettoni degli autoscontri. Nessuno li accetta: gara di {A} finita. ¦ Vale un giro, però."]
      },
      reclamo: {
        ok: ["Multa per musica da giostra: il giostraio prova che è quella del patrono, intoccabile. {A} passa.",
          "Multa per urto in pista: il giostraio spiega che è normale negli autoscontri, e {A} non paga."],
        perde: ["Multa per lucine abusive: il luna park la paga a {A}, spegne la ruota e se ne va."],
        ferito: ["Fanale rotto: il giostraio monta una lampadina colorata. La macchina di {A} ha un occhio rosso."],
        male: ["Indagine per zucchero nel motore: era il carretto del giostraio. Motore caramellato, gara di {A} finita."]
      } },
    "La Zia col Salvadanaio": { tag: "",
      caos: {
        ok: ["Ala rotta: la zia spacca il salvadanaio col mattarello, conta le monete e {A} ha l'ala nuova. ¦ Mangia.",
          "Finita la benzina: la zia paga il pieno coi soldi nascosti nella zuccheriera e dà a {A} due panini."],
        perde: ["Gomme da pagare: la zia paga a {A}, poi conta cosa resta, pensa alle vacanze e chiude il porcellino."],
        ferito: ["Sportello andato: la zia ci lega la sua coperta all'uncinetto. La macchina di {A} è a quadratini."],
        male: ["Serve un motore: il salvadanaio contiene solo bottoni e un gettone. La zia abbraccia {A}: gara finita."]
      },
      reclamo: {
        ok: ["Multa per sorpasso brusco: la zia mostra al commissario la foto di {A} a tre anni. Lui si scioglie.",
          "Multa per bandiera troppo grande: la zia la paga in monetine e offre la torta. {A} passa."],
        perde: ["Multa per urla al muretto: la zia la paga a {A}, poi si offende e lascia i soldi a un altro nipote."],
        ferito: ["Multa per specchietto rotto: la zia ci mette il suo da trucco. La macchina di {A} ha uno specchietto rosa."],
        male: ["Multa per parcheggio: la zia ha lasciato il salvadanaio a casa, a due ore di corriera. {A} va fuori."]
      } },
    "La Bancarella dei Calzini": { tag: "",
      caos: {
        ok: ["Si buca un tubo: il calzettaio lo fascia con un calzettone di lana, stretto. {A} esulta.",
          "Visiera sporca di fango: la bancarella regala il calzino più morbido e {A} vede il pilota sorridere."],
        perde: ["Ala rotta: la bancarella la paga a {A} a monetine, chiude il banco e va al mercato del venerdì."],
        ferito: ["Manca uno specchietto: ne infilano uno dentro un calzino a righe. La macchina di {A} porta la pantofola."],
        male: ["Motore da pagare: la bancarella offre tre paia a cinque euro. Il meccanico rifiuta, {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per meccanici senza calzini: la bancarella ne veste dodici piedi in un lampo e {A} esulta.",
          "Multa per bulloni rumorosi: il calzettaio li imbottisce di lana, silenzio perfetto. {A} passa."],
        perde: ["Multa per bucato steso ai box: la bancarella la paga a {A}, raccoglie i calzini e non torna."],
        ferito: ["Multa per tubo che scotta: ci infilano calzini spaiati. La macchina di {A} ora ha i pois."],
        male: ["Multa per calzini spaiati ai meccanici: la bancarella non ha il secondo, da nessuna parte. {A} va a casa."]
      } },
    "Il Banchetto delle Limonate": { tag: "",
      caos: {
        ok: ["Batteria scarica: il bambino delle limonate ci prova con trenta limoni e due fili. Si riaccende, e {A} parte.",
          "Ala rotta: il banchetto presta il suo cartello «limonata», largo e robusto, e {A} vola in curva. ¦ Cinquanta centesimi."],
        perde: ["Gomma bucata: il banchetto la paga a {A} col salvadanaio, poi è ora di merenda e chiude per sempre."],
        ferito: ["Faro rotto: il banchetto ci infila un bicchiere di carta. La macchina di {A} corre col bicchiere sul muso."],
        male: ["Finita la benzina: il banchetto versa nel serbatoio una caraffa di limonata. La gara di {A} finisce qui. ¦ Zuccherata."]
      },
      reclamo: {
        ok: ["Multa per bulloni in corsia: il banchetto vende limonate a tutta la tribuna e {A} salda in monetine.",
          "Multa per radio volgare: il bimbo delle limonate fa gli occhioni e spiega che {A} stava cantando. Archiviata."],
        perde: ["Multa per parcheggio storto: il banchetto la paga a {A}, ma la mamma vieta altre spese. Ciao sponsor."],
        ferito: ["Multa per specchietto rotto: ci mettono il coperchio della caraffa. La macchina di {A} si specchia in giallo."],
        male: ["Multa per macchina sporca: il banchetto ha due euro e un limone. La gara di {A} finisce qui. ¦ Il limone lo tiene."]
      } },
    "Il Venditore di Castagne": { tag: "",
      caos: {
        ok: ["Gomme fredde e rigide: il caldarrostaio le scalda col braciere e la macchina di {A} vola.",
          "Radio gelata: il venditore la tiene nel cartoccio caldo e {A} torna a sentire il pilota."],
        perde: ["Volante rotto: il venditore lo paga a {A} in spiccioli, poi insegue l'inverno altrove."],
        ferito: ["Fanale rotto: ci infilano un cartoccio di carta. La macchina di {A} ha un faro a forma di cono."],
        male: ["Serve un pezzo di motore: l'incasso è di tre euro e mezzo. La gara di {A} finisce qui. ¦ Caldarroste?"]
      },
      reclamo: {
        ok: ["Multa per box gelato: il venditore accende il braciere, i commissari si scaldano le mani e {A} passa.",
          "Multa per fumo sospetto: il caldarrostaio spiega che è il suo braciere, profumo di ottobre. {A} passa."],
        perde: ["Multa per bucce in corsia box: il venditore la paga a {A}, spazza per terra e sposta il carretto."],
        ferito: ["Multa per pinze arrugginite: ne usano una delle castagne, annerita. La macchina di {A} ha il muso affumicato."],
        male: ["Multa per braciere sotto la macchina: i commissari fermano tutto per raffreddarla. {A} va a casa."]
      } },
    "Il Carretto dei Popcorn": { tag: "",
      caos: {
        ok: ["Serve grasso per il cambio: il carretto dei popcorn dona il burro fuso e la macchina di {A} scivola liscia.",
          "Portiera staccata: il venditore di popcorn la fissa col manico del suo mestolo, uno scatto, e {A} riparte."],
        perde: ["Ala rotta: il carretto dei popcorn la paga a {A}, poi va dietro al circo appena arrivato."],
        ferito: ["Cofano volato: il carretto presta il tettuccio a righe. {A} corre col cofano a tendina che sbatte."],
        male: ["Finita la benzina: il carretto dei popcorn ha solo sacchi di mais. La gara di {A} finisce qui. ¦ Scoppiettante."]
      },
      reclamo: {
        ok: ["Multa per sosta lunga: il carretto vende popcorn a tutta la tribuna e {A} salda il conto.",
          "Multa per fumo dal motore: il venditore apre la pentola e dice che sono popcorn. Il profumo c'è: {A} passa."],
        perde: ["Multa per rumore: il carretto la paga a {A}, poi conta i chicchi rimasti e molla la scuderia."],
        ferito: ["Multa per scarico rotto: ci infilano il camino del carretto. La macchina di {A} corre col fumaiolo."],
        male: ["Multa per box sporco: il carretto pulisce e scoppia altri popcorn. La gara di {A} finisce qui."]
      } },
    "La Banda del Paese": { tag: "r",
      caos: {
        ok: ["Ala rotta: la banda fa una colletta col cappello al suono della marcia e {A} ha l'ala nuova.",
          "Inno partito per sbaglio: la banda lo suona meglio, tutti in piedi rallentano e {A} recupera."],
        perde: ["Gomme finite: la banda le paga a {A}, poi parte in corteo per la festa del patrono e non torna."],
        ferito: ["Si stacca il cofano: ci appoggiano i piatti della banda. La macchina di {A} fa «dzing» a ogni buca."],
        male: ["Serve benzina: la tromba ha già speso tutto in spartiti nuovi. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per rumore: la banda suona pianissimo una ninna nanna, il commissario si scioglie e {A} passa.",
          "Multa per divisa fuori regola: la banda presta le sue, coi bottoni d'oro. {A} fa un figurone."],
        perde: ["Multa per tamburo in corsia: la banda la paga a {A}, poi marcia via dietro il suo tamburo."],
        ferito: ["Multa per clacson muto: ci legano la tromba del più anziano. La macchina di {A} stona in ogni curva."],
        male: ["Multa per il bombardino nel motore: nessuno riesce a sfilarlo. Bandiera nera, {A} va a casa."]
      } },
    "Il Rifugio dei Gatti": { tag: "",
      caos: {
        ok: ["Bullone rotolato sotto il box: il gatto più piccolo del rifugio lo spinge fuori con la zampa e {A} riparte.",
          "Sedile strappato: le volontarie del rifugio portano la coperta delle fusa e il pilota di {A} non si muove più."],
        perde: ["Ala rotta: il rifugio la paga a {A}, poi arrivano sette cuccioli e i soldi vanno tutti in pappa."],
        ferito: ["Specchietto perso: il rifugio dona uno specchio graffiatissimo. La macchina di {A} vede il mondo a righe."],
        male: ["Serve benzina: i fondi del rifugio sono finiti in scatolette. La gara di {A} finisce qui. ¦ Gusto tonno."]
      },
      reclamo: {
        ok: ["Multa per box sporco: un micio si addormenta sul verbale di {A} e nessuno osa sfilarlo. Caso chiuso.",
          "Multa per meccanici in ciabatte: la gattara mostra le sue, i commissari si inteneriscono e perdonano {A}."],
        perde: ["Multa per rumore: il rifugio la paga a {A}, ma i gatti si sono spaventati e la scuderia è bocciata."],
        ferito: ["Multa per paraurti che pende: ci mettono il tiragraffi. La macchina di {A} corre col palo di corda sul muso."],
        male: ["Indagine sul motore: dentro dorme un gatto del rifugio e guai a chi accende. La gara di {A} finisce qui."]
      } },
    "Il Mago delle Feste": { tag: "",
      caos: {
        ok: ["Bullone perso: il mago lo ritrova dietro l'orecchio del meccanico e {A} applaude. ¦ Ta-dà.",
          "Cartellone caduto sulla corsia: il mago lo copre col mantello, lo fa sollevare in due e {A} passa."],
        perde: ["Ala rotta: il mago la paga a {A} con monete vere, poi si chiude nel baule e non esce più."],
        ferito: ["Specchietto perso: ne tira fuori uno dal cappello, piccolissimo. La macchina di {A} ha un occhio da mosca."],
        male: ["Serve un volante: il mago estrae un coniglio, poi un altro, mai un volante. {A} va a casa."]
      },
      reclamo: {
        ok: ["Multa per numero sbagliato: il mago scambia il cartello sotto il naso di tutti con quello giusto. {A} passa.",
          "Multa per sosta lunga: il mago paga in monete che gli escono dalle maniche, contate. {A} esulta."],
        perde: ["Multa per coniglio ai box: il mago la paga a {A}, entra nel suo cappello e saluta per sempre."],
        ferito: ["Multa per targa mancante: lega al paraurti i foulard del trucco. La macchina di {A} è un arcobaleno."],
        male: ["Multa per fango sulla targa: il mago agita la bacchetta e la macchina diventa una colomba. {A} va a casa."]
      } },
    "La Chiromante": { tag: "s",
      caos: {
        ok: ["Chiave del box introvabile: la chiromante guarda nella sfera, indica il cestino e {A} la trova al primo colpo.",
          "Vetro appannato: la chiromante lo lucida col suo scialle di velluto e {A} vede perfino il futuro."],
        perde: ["Gomma bucata: la chiromante la paga a {A}, poi le carte dicono «scappa» e lei obbedisce."],
        ferito: ["Faro rotto: la chiromante ci incastra la sfera di cristallo. La macchina di {A} ha l'occhio veggente."],
        male: ["Finita la benzina: la chiromante lo sapeva da lunedì e non ha detto niente. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per sosta veloce: la chiromante legge la mano al commissario, gli predice le ferie e lui archivia {A}. ¦ Parte sorridendo.",
          "Indagine sul serbatoio: la chiromante anticipa ogni domanda dei commissari, che si spaventano e assolvono {A}."],
        perde: ["Multa per rumore: la chiromante la paga a {A}, ma vede nelle carte solo guai e ritira il suo nome."],
        ferito: ["Multa per numero sbiadito: lei lo ridipinge coi segni zodiacali. {A} corre col Capricorno che cola."],
        male: ["Multa per box storto: la chiromante dice che con la luna si raddrizza. La gara di {A} finisce qui."]
      } },
    "Il Pollaio del Vicino": { tag: "",
      caos: {
        ok: ["Serve un fanale: il vicino vende cento uova fresche al pubblico, compra il faro e {A} esulta.",
          "Visiera sporca: le galline del vicino beccano le briciole una a una e la visiera di {A} brilla."],
        perde: ["Gomme da comprare: il vicino le paga a {A}, poi le galline non fanno uova e chiude il conto."],
        ferito: ["Si rompe il cofano: ci inchiodano il tetto del pollaio. La macchina di {A} ha le piume al vento."],
        male: ["Serve benzina: le galline sono in sciopero e le uova zero. La gara di {A} finisce qui. ¦ Coccodè."]
      },
      reclamo: {
        ok: ["Multa per meccanici in ciabatte: il vicino presta gli stivali del pollaio, taglie varie. {A} passa.",
          "Multa per fango in corsia: il vicino vende una frittata enorme al bar e salda tutto. {A} esulta."],
        perde: ["Multa per piume sulla pista: il vicino la paga a {A}, ma richiama le galline e ritira il nome."],
        ferito: ["Multa per scarico rumoroso: ci mettono paglia del pollaio. La macchina di {A} semina fieno."],
        male: ["Multa per gallina che cova nell'abitacolo: nessuno osa spostarla. La gara di {A} finisce qui."]
      } },
    "Il Corso di Uncinetto": { tag: "s",
      caos: {
        ok: ["Ala che traballa: le signore dell'uncinetto la fasciano a punto fitto, dura come il marmo, e {A} riparte.",
          "Cuffie spaccate al muretto: il corso di uncinetto ne fa due con la lana, calde e morbide, e {A} sente benone."],
        perde: ["Gomma bucata: il corso di uncinetto la paga a {A}, ma la lana è rincarata e i soldi finiscono lì."],
        ferito: ["Portiera persa: ne sferruzzano una a quadretti. La macchina di {A} corre con la copertina al vento."],
        male: ["Serve benzina: le signore offrono presine da vendere, ne servono mille. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per scritta troppo grande: la maestra di uncinetto ci cuce sopra un centrino su misura e {A} è a norma.",
          "Multa per rumore: il corso avvolge lo scarico in una sciarpa di sei metri e {A} passa sussurrando. ¦ Fatta in una sera."],
        perde: ["Multa per box disordinato: l'uncinetto la paga a {A}, raccoglie i gomitoli e non torna più."],
        ferito: ["Multa per spigoli vivi: le signore imbottiscono il muso con un puf. La macchina di {A} è un divano che corre."],
        male: ["Indagine per un filo che pende: la maestra lo tira e si disfa il cofano di {A}. Gara finita."]
      } },
    "La Colletta della Classe": { tag: "",
      caos: {
        ok: ["Ala rotta: i compagni di classe rompono i salvadanai, conta la rappresentante e {A} ha l'ala nuova.",
          "Bulloni persi: la classe ne trova sei sotto il banco e la macchina di {A} è a posto."],
        perde: ["Gomme da comprare: la classe le paga a {A}, ma poi arriva la gita e i soldi vanno tutti lì."],
        ferito: ["Manca il paraurti: lo rifanno col cartellone di geografia. La macchina di {A} porta davanti l'Africa."],
        male: ["Serve benzina: nel barattolo ci sono quattro bottoni e una caramella. {A} torna a casa."]
      },
      reclamo: {
        ok: ["Multa per scritta storta: il primo della classe la misura col righello, era dritta. {A} passa.",
          "Multa per gomme sporche: la classe la paga in monetine, contate tre volte, e {A} ne esce a testa alta."],
        perde: ["Multa per aeroplanini di carta: la classe la paga a {A}, suona la campanella e tutti a casa."],
        ferito: ["Multa per specchietto rotto: ne incollano uno da astuccio. Chi guida per {A} ci vede solo il naso."],
        male: ["Multa per merenda ai box: la cassiera della colletta è in punizione fino a lunedì. La gara di {A} finisce qui."]
      } },
    "Il Circolo degli Scacchi": { tag: "s",
      caos: {
        ok: ["Perde olio da un punto misterioso: lo scacchista studia mezzo minuto, mette il dito sul buco e {A} riparte.",
          "Leva del cambio spezzata: il circolo ci avvita la sua regina di legno e {A} cambia marcia da sovrani."],
        perde: ["Ala rotta: il circolo la paga a {A}, poi dichiara patta, stringe la mano e se ne va per sempre."],
        ferito: ["Fanale rotto: il circolo lo copre con un pezzo di scacchiera. La macchina di {A} guarda a quadretti."],
        male: ["Finita la benzina: lo scacchista pensa a chi pagarla per quaranta minuti. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per curva tagliata: lo scacchista anticipa sei mosse dei commissari e {A} li vede arrendersi alla terza.",
          "Multa per sosta irregolare: il circolo ha l'orologio da torneo e dimostra che {A} ha ragione al secondo."],
        perde: ["Multa per tifo rumoroso: il circolo la paga a {A}, ma esige silenzio assoluto e abbandona la partita."],
        ferito: ["Multa per alettone alto: il circolo lo abbassa a colpi di alfiere, tutto di sbieco. {A} corre in diagonale."],
        male: ["Multa per sosta lunga: il circolo ha in cassa due pedoni e una torre. La gara di {A} finisce qui."]
      } },
    "Il Venditore di Cocco": { tag: "",
      caos: {
        ok: ["Visiera incrostata di fango: il venditore la lava con acqua di cocco fresca. {A} esulta.",
          "Caldo da sciogliere le gomme: il venditore le bagna col suo secchio gelato e la macchina di {A} tiene."],
        perde: ["Volante rotto: il venditore lo paga a {A}, poi torna in spiaggia perché «là si vende di più»."],
        ferito: ["Si rompe lo specchietto: ci montano mezzo guscio di cocco. La macchina di {A} ha l'orecchio peloso."],
        male: ["Serve un pezzo di motore: l'incasso è finito in un'onda col secchio. La gara di {A} finisce qui."]
      },
      reclamo: {
        ok: ["Multa per box bollente: il venditore porta fette fresche a tutti i meccanici, rinascono e {A} passa.",
          "Multa per grida ai box: il cocco-man dimostra che è il suo richiamo di lavoro, regolare. {A} passa."],
        perde: ["Multa per gusci in corsia: il venditore la paga a {A}, raccoglie i gusci e prende il treno per il mare."],
        ferito: ["Multa per ala troppo appuntita: la coprono con gusci di cocco. La macchina di {A} sembra un'isola."],
        male: ["Multa per carretto del cocco dentro il box: è bloccato davanti alla macchina. {A} va a casa."]
      } },
    "Il Chiosco delle Granite": { tag: "",
      caos: {
        ok: ["Il motore bolle: il chiosco ci mette sopra un carico di ghiaccio tritato e il motore di {A} si calma.",
          "Il pilota non ci vede dal caldo: la granita al limone lo rimette in forma e {A} guarda il sorpasso."],
        perde: ["Gomma bucata: il chiosco la paga a {A} con le mance, poi deve chiudere perché piove."],
        ferito: ["Si rompe il parafango: ci inchiodano il coperchio del congelatore. La macchina di {A} pare un gelato."],
        male: ["La granita si rovescia nel motore, che diventa un ghiacciolo alla menta. {A} si ritira."]
      },
      reclamo: {
        ok: ["Multa per asfalto appiccicoso: il granitaro passa la paletta e lava tutto con acqua, pulito per {A}.",
          "Multa per campanello del chiosco: lo fascia in uno strofinaccio e il suono si smorza: niente multa per {A}."],
        perde: ["Multa per carretto in corsia: il chiosco la paga a {A}, poi spinge il carretto al mare."],
        ferito: ["Multa per fanale rotto: ci mettono una cannuccia gigante col ghiaccio. La macchina di {A} luccica di menta."],
        male: ["Multa per granite rovesciate in pista: il barattolo delle mance non basta. La corsa di {A} si scioglie."]
      } },
    "Il Calzolaio dell'Angolo": { tag: "s",
      caos: {
        ok: ["Gomma squarciata: il calzolaio la cuce col filo cerato come una scarpa, e {A} fa un altro giro.",
          "Pedale che scivola: il calzolaio ci incolla una suola nuova e il pilota di {A} non sbaglia più un colpo."],
        perde: ["Cofano rotto: il calzolaio lo paga a {A} con i risparmi, e non gli resta più niente per la corsa."],
        ferito: ["Si spacca una portiera: ci inchiodano un pezzo di cuoio. La macchina di {A} odora di scarpa nuova."],
        male: ["Il calzolaio ripara il motore a colpi di martelletto, come una suola. Il motore si rompe e {A} si ritira."]
      },
      reclamo: {
        ok: ["Multa per tuta scucita: il calzolaio la rattoppa mentre aspetta e {A} passa il controllo.",
          "Multa per gomma troppo consumata: il calzolaio la misura col righello, è ancora buona, e {A} non paga."],
        perde: ["Multa per chiodi sull'asfalto: il calzolaio la paga a {A}, poi raccoglie i chiodi e torna in bottega."],
        ferito: ["Multa per leva del cambio irregolare: ci mettono un calzascarpe. La macchina di {A} cambia a fatica."],
        male: ["Multa per martellare ai box: il calzolaio non smette. Il commissario spedisce {A} a casa in ciabatte."]
      } },
    "La Bancarella dei Libri Usati": { tag: "s",
      caos: {
        ok: ["Il filtro dell'aria si intasa: il libraio di strada ci mette pagine di un giallo e {A} torna a correre.",
          "Il muretto di {A} ha un tavolo zoppo: il bancarellaro ci infila un romanzo grosso e tutto sta fermo."],
        perde: ["Candele bruciate: la bancarella le paga a {A} coi suoi spiccioli, poi il banco resta vuoto e chiude."],
        ferito: ["Manca un tergicristallo: ne fanno uno con un segnalibro. La macchina di {A} pulisce una riga alla volta."],
        male: ["Piove sui libri: il bancarellaro salva le sue pagine e lascia le gomme di {A} nel fango."]
      },
      reclamo: {
        ok: ["Multa per volume della radio: il libraio tira fuori un vecchio manuale che dà ragione a {A}.",
          "Multa per banco in mezzo al passaggio: il libraio lo chiude in due valigie, e la multa di {A} cade."],
        perde: ["Multa per carta in pista: la bancarella la paga a {A}, poi torna sul marciapiede di sempre."],
        ferito: ["Multa per lunotto aperto: ci incollano la copertina di un atlante. La macchina di {A} mostra l'Africa."],
        male: ["Multa per libri caduti in pista: il libraio si ferma a leggerli e la corsa di {A} viene sospesa."]
      } },
    "Il Coro degli Stonati": { tag: "r",
      caos: {
        ok: ["Marmitta staccata: il coro raccoglie le offerte per smettere di cantare e ne compra una nuova a {A}.",
          "Il pilota si addormenta ai box: il coro attacca un acuto tremendo e {A} lo vede saltare al volante."],
        perde: ["Volante storto: il coro lo paga a {A} a rate di canzoncine, poi va a cantare a un matrimonio."],
        ferito: ["Si spacca un fanale: il tenore ci mette il suo diapason. La macchina di {A} fa «la» a ogni curva."],
        male: ["Il coro fa una colletta per il motore cantando: la gente scappa e {A} non raccoglie un centesimo."]
      },
      reclamo: {
        ok: ["Multa per rumore: si scopre che non era il motore, era il coro. Smettono, e {A} non paga niente.",
          "Multa per coriste in mezzo ai box: si mettono in fila perfetta, e {A} la passa liscia."],
        perde: ["Multa per stonature: il coro la paga a {A}, poi cambia città per cercare un pubblico migliore."],
        ferito: ["Multa per antenna mancante: ci infilano la bacchetta del maestro. La macchina di {A} sembra dirigere."],
        male: ["Multa per canto non autorizzato: il coro fa il bis. Il commissario capo ritira la scuderia di {A}."]
      } },
    "Il Mercatino delle Pulci": { tag: "",
      caos: {
        ok: ["Manca un coprimozzo: al mercatino ne scovano uno uguale fra le pentole e la ruota di {A} è salva.",
          "Cronometro rotto: il rigattiere offre un orologio a cucù e {A} conta i giri a ogni cucù."],
        perde: ["Fanale spaccato: il mercatino lo paga a {A}, poi vende tutto il resto e smonta le bancarelle."],
        ferito: ["Serve un sedile: montano una sedia a dondolo. La macchina di {A} dondola a ogni frenata."],
        male: ["Dal mercatino arriva un motore del 1931. Si accende una volta, fa una nuvola e {A} saluta la gara."]
      },
      reclamo: {
        ok: ["Multa per box disordinato: il rigattiere espone tutto su un lenzuolo, sembra un museo: {A} è a norma.",
          "Indagine sul casco vecchio: il rigattiere trova lo scontrino di quando era nuovo e {A} è a norma."],
        perde: ["Multa per trombone al muretto: il mercatino la paga a {A}, poi rivende il trombone e va."],
        ferito: ["Multa per paraurti mancante: ci legano un manico di scopa. La macchina di {A} pare una strega."],
        male: ["Multa per bancarella ai box: il rigattiere offre un vaso. I commissari dicono no e la gara di {A} si chiude."]
      } },
    "La Lotteria di Paese": { tag: "",
      caos: {
        ok: ["Manca la benzina: la lotteria vende venti biglietti in un minuto e {A} riempie il serbatoio.",
          "Ala rotta: la lotteria mette in palio un prosciutto, vende tutti i biglietti e compra l'ala nuova a {A}."],
        perde: ["Ruota ammaccata: la lotteria la paga a {A}, poi qualcuno vince il montepremi e la cassa è vuota."],
        ferito: ["Manca il cofano: ci mettono il cartellone dei premi. La macchina di {A} ha «1° premio: un prosciutto»."],
        male: ["Il biglietto che doveva pagare il motore perde: il numero è il 17. La gara di {A} finisce in fumo."]
      },
      reclamo: {
        ok: ["Multa per megafono acceso: la lotteria lo chiude nel sacchetto dei numeri, e il muretto di {A} tace.",
          "Multa per scritta abusiva: la lotteria la copre coi biglietti invenduti, e {A} se la cava."],
        perde: ["Multa per urla dell'estrazione: la lotteria la paga a {A} e sposta i soldi sulla sagra di agosto."],
        ferito: ["Multa per numero sbiadito: ci attaccano un biglietto della lotteria. La macchina di {A} è il 58."],
        male: ["Per pagare la multa la lotteria aspetta che esca il 90. Esce l'89, e la gara di {A} finisce."]
      } },
    "Il Carretto dello Zucchero Filato": { tag: "",
      caos: {
        ok: ["Il serbatoio gocciola: il carretto tappa il buco con una nuvola di zucchero che si indurisce, per {A}.",
          "Il motore si ferma: l'uomo del carretto gira la sua dinamo, dà la scossa e {A} lo sente ripartire."],
        perde: ["Ala storta: il carretto la paga a {A} coi soldi della festa, poi va a un compleanno."],
        ferito: ["Manca il musetto: ci avvolgono un nuvolone rosa. La macchina di {A} è soffice davanti."],
        male: ["Lo zucchero filato finisce nel motore e si caramella. Niente corsa per {A}, solo un odore buono."]
      },
      reclamo: {
        ok: ["Multa per appiccicaticcio in pista: l'uomo del carretto pulisce con acqua calda, e {A} passa.",
          "Multa per bambini nei box: il carretto li porta fuori con lo zucchero filato e {A} non paga niente."],
        perde: ["Multa per carretto in corsia: la paga a {A} coi soldini, poi pedala verso il luna park."],
        ferito: ["Multa per vetro appiccicoso: lo grattano con uno stecchino. La macchina di {A} ora è opaca."],
        male: ["Multa per caramelle gettate: la si paga in caramelle, rifiutate. La corsa di {A} si spegne come una candela."]
      } },
    "La Squadra di Calcetto dei Papà": { tag: "r",
      caos: {
        ok: ["Macchina nella sabbia: sette papà in calzoncini la tirano su come al campetto e il pilota di {A} ringrazia.",
          "Gomme finite: il portiere dei papà para quelle che rotolano dal camion e le porta di corsa a {A}."],
        perde: ["Specchio rotto: i papà fanno la colletta per {A}, poi le mogli scoprono la spesa e i papà si ritirano."],
        ferito: ["Si spezza l'ala: ci legano una traversa da porta. La macchina di {A} ha la rete dietro."],
        male: ["I papà giocano la finale di campionato e portano via il camion dei ricambi. {A} chiude senza gomme."]
      },
      reclamo: {
        ok: ["Multa per urla al muretto: uno dei papà è arbitro, fischia, tutti zitti, e {A} non paga niente.",
          "Multa per scarpini in box: i papà si mettono in calzini e i commissari chiudono la pratica di {A}."],
        perde: ["Multa per pallone in pista: i papà la pagano a {A}, poi tornano al campo perché manca il portiere."],
        ferito: ["Multa per bandierine illegali: ci appendono un calzettone. La macchina di {A} sventola a strisce."],
        male: ["Multa per discussione ai box: i papà litigano sul rigore di sabato, non smettono e la gara di {A} finisce."]
      } },
    "L'Arrotino col Furgone": { tag: "r",
      caos: {
        ok: ["Vite spanata nella ruota: l'arrotino la rifila con la sua mola e la ruota di {A} torna ben salda.",
          "Freni che stridono: l'arrotino affila i dischi in un minuto e il pilota di {A} frena a filo."],
        perde: ["Alettone storto: l'arrotino lo paga a {A}, poi grida «arrotino!» e parte per un altro quartiere."],
        ferito: ["Si spacca il muso: l'arrotino ci salda il coperchio di un bidone. La macchina di {A} fa «dong»."],
        male: ["L'arrotino affila la chiave inglese fino a ridurla a uno stuzzicadenti. Nessun attrezzo: {A} lascia la corsa."]
      },
      reclamo: {
        ok: ["Multa per altoparlante: l'arrotino abbassa il volume a un sussurro e la multa di {A} viene tolta.",
          "Multa per spigoli vivi: l'arrotino li smussa sulla sua ruota in un lampo e la multa di {A} è cancellata."],
        perde: ["Multa per scintille ai box: l'arrotino la paga a {A}, poi mette via la mola e prende la via di casa."],
        ferito: ["Multa per parafango tagliente: l'arrotino lo passa sotto la mola. La macchina di {A} è senza un baffo."],
        male: ["Multa per forbici al muretto: l'arrotino non ha contanti per pagarla. {A} saluta il Gran Premio."]
      } },
    "Il Gruppo di Cammino dei Nonni": { tag: "",
      caos: {
        ok: ["Un bullone è caduto in pista: dieci nonni lo vedono subito con gli occhiali e la ruota di {A} è salva.",
          "La radio di {A} non prende: i nonni si mettono in fila e passano il messaggio a voce fino al pilota."],
        perde: ["Sedile sfondato: i nonni lo pagano a {A} coi risparmi, poi partono per la passeggiata al lago."],
        ferito: ["Si rompe un parafango: ci legano un bastone da trekking. La macchina di {A} cammina un po' zoppa."],
        male: ["I nonni vanno a prendere il ricambio a piedi: dieci chilometri andata e dieci ritorno. {A} è fuori."]
      },
      reclamo: {
        ok: ["Multa per bastoni in corsia: i nonni li ritirano tutti in un attimo, corsia libera, e {A} non paga.",
          "Indagine sul peso: il nonno capo pesa tutto con la bilancia delle medicine e {A} è nel limite."],
        perde: ["Multa per thermos in corsia: i nonni la pagano a {A}, poi si siedono sul prato e non vanno oltre."],
        ferito: ["Multa per fanalino spento: lo sostituiscono con un catarifrangente. La macchina di {A} lampeggia."],
        male: ["Multa per nonni che attraversano in fila indiana: la corsa si blocca, e il commissario squalifica {A}."]
      } },
    "Il Noleggio di Risciò": { tag: "",
      caos: {
        ok: ["Catena rotta: l'uomo dei risciò ne ha dieci di scorta, la monta e {A} vede la macchina ripartire.",
          "Il motore si spegne in corsia: due pedalatori dei risciò la spingono pedalando e {A} si rimette in gara."],
        perde: ["Ruota piegata: il noleggio la paga a {A}, poi torna al lungomare per la stagione turistica."],
        ferito: ["Manca il tetto: ci montano la capottina a frange. La macchina di {A} ha l'aria da vacanza."],
        male: ["Il ricambio viaggia in risciò contro vento. Arriva domani mattina, quando per {A} è già tardi."]
      },
      reclamo: {
        ok: ["Multa per campanello molesto: lo tolgono dal risciò al muretto e {A} risulta silenziosissimo.",
          "Multa per parcheggio in corsia: i pedalatori spostano il furgone a spalla, e la scuderia di {A} passa."],
        perde: ["Multa per risciò contromano: il noleggio la paga a {A}, poi riporta i risciò al deposito."],
        ferito: ["Multa per fanale fioco: ci attaccano la dinamo del pedale. La macchina di {A} brilla solo se va forte."],
        male: ["Multa per risciò in pista: il noleggio non vuole pagarla e i commissari fermano la gara di {A}."]
      } },
    "Il Banchetto delle Torte Fatte in Casa": { tag: "",
      caos: {
        ok: ["Bulloni persi: la signora delle torte vende tre crostate e compra bulloni nuovi a {A}.",
          "Il motorista di {A} è giù di morale: una fetta di torta di mele e la riparazione riparte di slancio."],
        perde: ["Portiera persa: il banchetto la paga a {A} con l'incasso, poi resta senza farina e si chiude."],
        ferito: ["Si spezza il paraurti: ci fissano una teglia da forno. La macchina di {A} profuma di cannella."],
        male: ["La torta di prugne cade nel serbatoio. Il motore borbotta, tace e la gara di {A} va in fumo."]
      },
      reclamo: {
        ok: ["Multa per teglie sul muretto: la signora le impila in ordine perfetto e il controllo di {A} finisce lì.",
          "Multa per fumo dai box: la signora apre il forno, era solo una crostata, e {A} non paga niente."],
        perde: ["Multa per briciole sull'asfalto: il banchetto la paga a {A}, poi preferisce la sagra del sabato."],
        ferito: ["Multa per scarico bucato: lo tappano con un biscotto duro. La macchina di {A} fischietta."],
        male: ["Multa per torte al muretto: si fa merenda invece di correre e la scuderia di {A} viene esclusa."]
      } },
    "Il Venditore di Palloncini": { tag: "r",
      caos: {
        ok: ["Gomma sgonfia: il venditore attacca la bombola dei palloncini e la ruota di {A} torna gonfia al volo.",
          "Radio rotta e nebbia al muretto: il venditore alza un palloncino rosso e il pilota capisce {A} da lontano."],
        perde: ["Faro rotto: il venditore lo paga a {A} a monetine, poi il vento gli porta via tutti i palloncini."],
        ferito: ["Si spezza l'antenna: ci legano un filo con un palloncino. La macchina di {A} ha una nuvola in testa."],
        male: ["Il venditore appende l'intero mazzo al paraurti. La macchina di {A} si alza da terra e la gara è finita."]
      },
      reclamo: {
        ok: ["Multa per palloncini in pista: il venditore li recupera tutti con la canna da pesca e {A} respira.",
          "Multa per bandiera troppo pesante: la cambiano con un palloncino a norma e {A} è in regola."],
        perde: ["Multa per scoppi ai box: il venditore la paga a {A}, poi porta la bombola a un battesimo."],
        ferito: ["Multa per tergicristallo mancante: ci mettono un palloncino a elica. La macchina di {A} vibra tanto."],
        male: ["Multa per bombola non autorizzata: per portarla via serve un camion, che arriva domani. {A} perde la gara."]
      } },
    "Il Club dei Collezionisti di Tappi": { tag: "s",
      caos: {
        ok: ["Manca il tappo dell'olio: il club ne ha quattromila, trova quello giusto e il motore di {A} è salvo.",
          "Il cric non regge: i soci impilano cassette di tappi sotto la scocca e la gomma di {A} si cambia."],
        perde: ["Lunotto rotto: il club lo paga a {A} vendendo un tappo raro, poi piange e lascia la scuderia."],
        ferito: ["Si stacca un parafango: ci incollano una fila di tappi. La macchina di {A} tintinna a ogni curva."],
        male: ["Il tesoriere paga il ricambio in tappi d'oro finto. Il fornitore ride e la gara di {A} finisce in niente."]
      },
      reclamo: {
        ok: ["Multa per numero sbiadito: il club lo rifà con i tappi colorati, leggibile da lontano, e {A} passa.",
          "Indagine sul peso: il presidente del club pesa i tappi a bordo, uno per uno, e {A} è in regola."],
        perde: ["Multa per tappo lanciato in pista: il club la paga a {A}, poi torna a caccia di tappi al bar."],
        ferito: ["Multa per cavo scoperto: lo coprono con un collare di tappi. La macchina di {A} è un po' ridicola."],
        male: ["Multa per tappi sparsi sull'asfalto: la corsa si ferma a raccoglierli. La scuderia di {A} viene esclusa."]
      } },
    "Il Vicino che Vende Zucchine": { tag: "",
      caos: {
        ok: ["Scarico che pende: il vicino lo regge con uno spago da orto e la macchina di {A} fa tutto il giro.",
          "Il motorista di {A} è crollato di fame: il vicino arriva con la frittata di zucchine e lo rimette in piedi."],
        perde: ["Ala storta: il vicino la paga a {A} vendendo trenta chili di zucchine, poi ha finito il raccolto."],
        ferito: ["Manca un fanale: ci avvitano una zucchina gialla. La macchina di {A} guarda la strada con la verdura."],
        male: ["Le zucchine del vicino crescono troppo nel baule e schiacciano il motore. La corsa di {A} è andata."]
      },
      reclamo: {
        ok: ["Multa per acqua che perde: il vicino mette la guarnizione del suo annaffiatoio e {A} non paga niente.",
          "Multa per box sporco di terra: il vicino scopa con la sua ramazza da orto e il muretto di {A} splende."],
        perde: ["Multa per cassette in corsia: il vicino la paga a {A}, poi torna al suo orto a innaffiare."],
        ferito: ["Multa per antenna storta: la raddrizzano con un tutore da pomodoro. La macchina di {A} fa l'orto."],
        male: ["Multa per cassette in pista: il vicino paga solo in zucchine, rifiutate. {A} saluta il Gran Premio."]
      } },
    "La Compagnia Teatrale dei Dilettanti": { tag: "r",
      caos: {
        ok: ["La radio è muta: gli attori urlano i comandi da un palco, a voce da teatro, e il pilota di {A} li segue.",
          "Il cofano si apre in corsa: il trovarobe porta la chiusura del sipario e il cofano di {A} non si apre più."],
        perde: ["Volante in mano: la compagnia lo paga a {A} coi biglietti, poi parte in tournée con un altro copione."],
        ferito: ["Manca una portiera: ne montano una di cartapesta dipinta. La macchina di {A} è scenografica."],
        male: ["Gli attori prendono il ricambio per un oggetto di scena e lo nascondono. La gara di {A} si chiude."]
      },
      reclamo: {
        ok: ["Multa per chiasso ai box: la compagnia recita in pantomima, senza una parola, e {A} se la cava.",
          "Multa per pilota vestito da pirata: il costumista gli ridà la tuta giusta in un minuto e {A} è in regola."],
        perde: ["Multa per armatura in corsia: la compagnia la paga a {A}, poi torna alle prove di Amleto."],
        ferito: ["Multa per targa coperta dal sipario: la dipingono a mano sul muso. La macchina di {A} è un quadro."],
        male: ["Multa per l'attore che recita in mezzo alla pista: i commissari chiudono il sipario sulla gara di {A}."]
      } },
    "Il Negozio di Souvenir": { tag: "s",
      caos: {
        ok: ["Il parabrezza è sporco di insetti: il negozio porta lo strofinaccio della Torre di Pisa e {A} ci vede.",
          "Il pilota ha paura: il negoziante gli attacca al volante una calamita portafortuna e {A} lo vede ripartire."],
        perde: ["Sedile rotto: il negozio lo paga a {A}, poi le gite di pullman arrivano e lui torna alla cassa."],
        ferito: ["Si rompe l'ala: ci montano un grande ventaglio di Spagna. La macchina di {A} ha l'ala a fiori."],
        male: ["La palla di vetro con la neve si rompe sul motore e gela tutto. Per {A} il Gran Premio è surgelato."]
      },
      reclamo: {
        ok: ["Multa per decorazioni: il negoziante toglie tutte le calamite in un minuto e il controllo di {A} finisce.",
          "Multa per souvenir sul volante: il negoziante stacca la gondoletta e {A} torna in regola."],
        perde: ["Multa per bandierine sul muretto: il negozio la paga a {A}, poi riporta le bandierine in vetrina."],
        ferito: ["Multa per targa rovinata: ci mettono quella col nome «Giovanni». La macchina di {A} ha cambiato nome."],
        male: ["Multa per calamite sul motore: tirano così forte che non si staccano più. La gara di {A} finisce lì."]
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
      ok: ["Si stacca uno specchietto e {A} non ha uno sponsor: monta quello del bagno di casa. Si vede pure meglio.",
        "Finisce la benzina e nessuno la paga: {A} svuota il barattolo delle monete. Ventidue litri, giusti giusti.",
        "Si rompe l'ala e non c'è uno sponsor: {A} vende limonata al muretto. Alla terza caraffa, ala nuova.",
        "Manca una gomma e mancano i soldi: {A} fa una colletta col cappello. ¦ Dentro c'era pure un bottone.",
        "Si buca il radiatore e nessuno paga il ricambio: {A} lo tappa con la gomma da masticare. Tiene benissimo."],
      ferito: ["Vola via il cofano e senza sponsor non si ricompra: {A} ci lega sopra una tovaglia. La macchina sventola.",
        "Si rompe un faro e nessuno lo paga: {A} attacca una torcia col nastro. Illumina soprattutto il cielo.",
        "Salta il paraurti e non ci sono soldi: la macchina di {A} riparte con un cuscino legato davanti.",
        "Si piega l'ala e il ricambio costa troppo: {A} la raddrizza sul ginocchio. Ora è storta dall'altra parte.",
        "Cade la marmitta e senza sponsor resta a terra: la macchina di {A} continua, rumorosa come un trattore."],
      male: ["Finisce la benzina e nessuno la paga: la macchina di {A} si ferma davanti al distributore. Gara finita.",
        "Si rompe il cambio: un ricambio costa come una casa. {A} chiede se si può a rate. Non si può: gara finita.",
        "Quattro gomme a terra e nessuno sponsor: {A} fa il preventivo, si siede, chiude il box. Gara finita.",
        "Si fonde il motore e in cassa restano sei euro. {A} ci compra due gelati: la gara finisce lì, al limone.",
        "Si spezza lo sterzo e senza soldi non si cambia. {A} torna a casa col pullman, sterzo in borsa."]
    },
    reclamo: {
      ok: ["Multa per troppo rumore, e nessuno la paga: {A} offre di lavare la macchina dei commissari. Affare fatto.",
        "Multa per la fiancata senza sponsor: «troppo vuota». {A} ci scrive «torno subito» e la multa sparisce.",
        "Multa per sosta troppo lunga: {A} mostra le tasche vuote. Ai commissari fa pena la fodera: annullata.",
        "Multa per il casco non a norma. {A} legge il regolamento fino in fondo: era a norma. ¦ Pagina trecentodue.",
        "Multa di cento euro, nessuno sponsor: {A} paga in monetine. Alla ventesima i commissari dicono «basta»."],
      ferito: ["Multa per l'ala troppo larga e niente soldi: i commissari ne segano un pezzo. La macchina di {A} pende.",
        "Multa non pagata per il troppo rumore: a {A} sequestrano uno specchietto finché non salda.",
        "Multa per eccesso di adesivi: senza sponsor {A} li gratta via con le chiavi. Fiancata tutta righe.",
        "Multa per una vite fuori posto. {A} non può pagare e la toglie: ora lo sportello saluta a ogni curva.",
        "Multa per il numero scolorito: {A} non ha i soldi per rifarlo e usa la vernice del cancello. Cola ancora."],
      male: ["Multa per partenza anticipata: senza uno sponsor {A} non può pagarla. Bandiera nera, gara finita.",
        "I commissari chiedono la tassa d'iscrizione. {A} credeva fosse gratis: la gara finisce qui.",
        "Multa per gomme vietate: {A} non ha i soldi e lascia la macchina in pegno. Si torna a casa in autobus.",
        "Multa per benzina sbagliata, da saldare subito. {A} propone venerdì. Bandiera nera, gara finita.",
        "Multa per troppe multe. Senza uno sponsor {A} restituisce il pettorale e saluta il Gran Premio."]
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
        asso: ["{B} offre un caffè allo sponsor di {A} e gli mostra una fiancata più grande. La firma cambia scuderia.",
          "Lo sponsor di {A} vede il suo nome scritto male sulla macchina. {B} lo scrive giusto, e se lo porta via.",
          "{B} promette allo sponsor di {A} il nome sul casco, sull'ala e sul panino. Contratto nuovo, seduta stante.",
          "Lo sponsor di {A} chiede un posto all'ombra. {B} ce l'ha, col cuscino: i soldi cambiano muretto."]
      },
      guai: {
        pilota: ["Chi sta ai box di {A} racconta a {B} che il pilota ama la crostata. {B} torna con una crostata e se lo porta via.",
          "Ai box di {A} presentano il pilota a {B}: «Pensi che è pure in cerca di lavoro». Non lo era. Adesso guida di là."],
        accessorio: ["Ai box di {A} smontano l'accessorio per pulirlo e lo appoggiano da {B}. «Grazie!», dice {B}, e lo monta.",
          "Chi sta ai box di {A} presta l'accessorio a {B} in cambio di un «poi te lo riporto». ¦ Poi non è mai arrivato."],
        box: ["Chi sta ai box di {A} sbaglia porta, si trova bene e resta a lavorare per {B}.",
          "Un meccanico di {A} va da {B} a chiedere un cacciavite. Bello il cacciavite, buono il caffè: resta a lavorare lì."],
        asso: ["Ai box di {A} chiamano lo sponsor col nome del concorrente. {B} lo consola, e ci firma un contratto.",
          "Chi sta ai box di {A} poggia le gomme sporche sulla giacca dello sponsor. {B} offre la tintoria e lo conquista."]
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
          con: ["Ultima curva: lo sponsor di {A} aveva pagato le gomme buone. Tengono, e {B} scivola largo.",
            "{B} si affianca, ma lo sponsor di {A} ha pagato il pieno fino all'orlo. A {B} manca l'ultimo goccio.",
            "Lo sponsor promette via radio il doppio del premio: il pilota di {A} chiude ogni varco e {B} resta dietro.",
            "{B} ci prova all'esterno: l'ala nuova, regalo dello sponsor di {A}, tiene la curva. Traguardo!",
            "Al muretto di {A} lo sponsor sventola il contratto dell'anno prossimo. Mai vista una difesa così: {B} non passa."],
          senza: ["{A} non ha uno sponsor, solo gomme vecchie e molta testardaggine. Bastano: muso davanti a {B} per un dito.",
            "{B} rimonta, rimonta, rimonta. Poi la pista finisce, e davanti c'è ancora {A}.",
            "{B} prende la scia, prepara il sorpasso… e starnutisce. Quando riapre gli occhi, ha vinto {A}.",
            "{B} le prova tutte: dentro, fuori, sopra il cordolo. La macchina di {A} è larga quanto basta, fino in fondo."]
        },
        dopo: {
          con: ["{B} è davanti, ma con le gomme finite. {A} ha quelle nuove, pagate dallo sponsor: sorpasso sulla linea!",
            "{B} rallenta per risparmiare benzina. Lo sponsor di {A} ha pagato il pieno: si passa a tutto gas!",
            "«Se vinci, raddoppio!» urla lo sponsor a {A}. {B} vede passare una macchina e una calcolatrice.",
            "{B} guida la gara, poi il suo motore vecchio tossisce. Quello di {A}, offerto dallo sponsor, canta: sorpasso!",
            "Ultimo metro: l'ala nuova dello sponsor sporge di un dito. Con quel dito {A} batte {B}."],
          senza: ["{B} alza le braccia un metro troppo presto. {A} non ha soldi né sponsor, ma ha un metro: basta e avanza.",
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
    caos: { posto: "asso", nome: "Il conto da pagare", e: "💸" },
    reclamo: { posto: "asso", nome: "La multa", e: "📋" }
  },
  primo: ["partenza"], notte: ["sorpasso", "rettilineo", "guasto", "caos"], giorno: ["acquazzone", "pitstop", "reclamo", "sorpasso"], diNotte: true,
  pesante: "rettilineo", cura: "pitstop",
  inc: { arma: "pilota", comp: "box" },
  duello: { tipo: "volata", nome: "La volata", e: "🏁", corsa: "pilota", scaletta: "asso" },
  N: {"ok":{"A":0.9,"B":0.62,"C":0.34,"":0.3},"male":{"A":0.02,"B":0.1,"C":0.22,"":0.34},"ferito":0.1,"sale":0.035,"pesante":0.08,"rumore":2,"attSceso":0.5,"pesoBase":0.5,"pesoForza":0.08,"pesoAtt":0.45,"quanti":0.85,"grazia":2,"maledetta":1,"graziaPochi":3,"quantiDopo":0.8,"libero":0.25,"folla":8,"saleFolla":0.047,"chiude":0.65,"peso":{"pochi":{"arma":0.69,"rifugio":1.1,"trasporto":1.47,"compagno":0.9,"pilota":1.178,"accessorio":1.22,"box":1.048,"asso":0.795},"medi":{"arma":0.72,"rifugio":1.3,"trasporto":1.08,"compagno":0.99,"pilota":1.147,"accessorio":1.171,"box":1.087,"asso":0.835},"tanti":{"arma":0.88,"rifugio":1.01,"trasporto":1.25,"compagno":0.9,"pilota":1,"accessorio":1.2,"box":1.033,"asso":1.007}},"fasi":10,"eventi":{"incontro":0.34,"incDa":1,"incGiorni":1,"allea":0.2,"ruba":0.7,"difArma":0.06,"difComp":{"A":0.12,"B":0.06,"C":-0.12},"alleaOk":0.15,"alleaMale":0.06,"elicottero":0.4,"elDa":2,"elSpan":4,"vantaggio":1}},
  testi: {
    fasi: ["Giro 1", "Giro 8", "Giro 15", "Giro 22", "Giro 29", "Giro 36", "Giro 43", "Giro 50", "Giro 56", "Giro 60"], fasiDuello: "Ultimo giro",
    posto: { pilota: "🏎️ Pilota", accessorio: "🔩 Accessorio", box: "🧰 Ai box", asso: "💰 Sponsor" },
    spiega: { partenza: "Si spengono i semafori: tocca ai piloti.", sorpasso: "Ruota a ruota con un rivale: tocca ai piloti.",
      acquazzone: "Piove di colpo: tocca agli accessori.", rettilineo: "Il lungo rettilineo a tutta velocità: tocca agli accessori.",
      pitstop: "Tutti dentro per la sosta: tocca a chi sta ai box.", guasto: "Si accende una spia: tocca a chi sta ai box.",
      caos: "Si rompe qualcosa e bisogna ricomprarlo: tocca allo sponsor.", reclamo: "Arriva una multa dai commissari: tocca allo sponsor.",
      volata: "Due macchine e una coppa: decidono il pilota e lo sponsor." },
    ok: "✅ {n} fila via", cura: "⏱️ La macchina di {n} torna nuova", male: "🏳️ {n} si ritira", ferito: "💥 Macchina ammaccata per {n}", scappa: "🏃 Ai box non c'è più nessuno",
    perde: { pilota: "❌ {n} senza pilota: guida un volontario", accessorio: "❌ {n} resta senza accessorio", box: "❌ {n} resta senza nessuno ai box", asso: "❌ {n} resta senza sponsor" },
    fuori: "🏳️", feritoIcona: "💥", vivi: ["🏎️", "in gara"], alba: "🏁 Il traguardo", vince: "🏆 {n} vince il Gran Premio!",
    att: "👀 Si fa notare: ", coppia: "🤝 Si danno la scia: con ", incontro: "🅿️ Nel paddock", allea: "🤝 Patto ai box: ci si copre le spalle",
    sale: "🏁 {n} passa per il traguardo", senza: { pilota: "Senza pilota", asso: "Senza sponsor" },
    classifica: { vince: "🏆 Vince la gara", terra: "🥈 Per un soffio", fuori: "🏳️ Ritiro · " },
    chi: "🏁 Chi taglia il traguardo?", aCheSiamo: "🏁 la gara: chi taglia il traguardo?",
    maledetta: "attira i commissari"
  },
  frasi: window.SG_ASTA_SCUDERIA
};
