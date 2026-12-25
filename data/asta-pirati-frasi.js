/* =========================================================
   🏴‍☠️ L'ASTA · PIRATI: CACCIA AL TESORO · il mondo e le frasi del racconto (25 dic 2026, il proprietario col Cervello).
   IN PROVA: lo vede solo IL PAPPONE (TEMI_IN_PROVA in js/games/asta.js) finché non l'ha guardato. Lo stesso motore e lo stesso disegno dello
   zombie (js/asta-zombie.js, js/asta-zombie-vista.js): qui il MONDO (SG_ASTA_MONDI.pirati) e le FRASI (SG_ASTA_PIRATI). Le carte: data/asta-pirati.js.
   LA STORIA: ciurme rivali a caccia dello stesso tesoro; 🚢 la nave, 🦜 la ciurma, ⚔️ l'arma, 🗺️ la mappa. La tappa 1 è sempre ⛵ si salpa (la nave), poi 🌩️ tempesta,
   😴 niente vento, 😤 ammutinamento, 🏴 arrembaggio, 🐙 mostro marino, 🚨 la Marina, 🌫️ nebbia. Nessuno muore: chi esce finisce a mollo (e lo ripescano)
   o resta su un'isoletta. Al posto della ferita un ACCIACCO buffo, che passa riposando quando manca il vento. Chi vince trova il tesoro GRAZIE ALLA SUA
   MAPPA: ogni mappa ha il suo «finale». Eventi rari: ⚓ due capitani si sfidano (chi perde paga pegno) e 🏝️ il duello dei capitani (la nave per arrivare, poi l'arma).
   LE REGOLE (guida intera: D:\\SG-asta-prove\\pirati\\frasi\\GUIDA.md; docs/giochi/asta.md): si capisce in un secondo; anche il più scarso ha il suo momento
   bello e credibile; {A} mai maschile né femminile.
   tag: r = si fa notare. Ogni frase è «fatto ¦ battuta».
   ========================================================= */
window.SG_ASTA_PIRATI = {
  ogg: {
    // ---------------- 🚢 LA NAVE ----------------
    "Galeone con Cento Cannoni": { tag: "r",
      partenza: {
        ok: ["Il porto è intasato: {A} fa tossire un cannone e le barchette si spostano in fila, educatissime.",
          "Il molo vuole un saluto: {A} spara coriandoli da cento cannoni e il porto applaude. ¦ Spazzino a parte."],
        perde: ["Cento cannoni, cento palle, troppo peso: {A} molla l'ormeggio e il galeone si siede sul fondale."],
        ferito: ["Per salutare il molo parte una raffica da cento cannoni: {A} ha le orecchie che fischiano ancora."]
      },
      tempesta: {
        ok: ["L'onda è alta come un palazzo: cento palle di ferro nella stiva tengono dritto il galeone di {A}.",
          "Fulmini e gelo: {A} dà un colpo a salve e si scalda i piedi sul cannone tiepido, mentre il galeone fila."],
        perde: ["I cannoni rotolano tutti da un lato: il galeone si capovolge e {A} salta sulla scialuppa."],
        ferito: ["Una palla di cannone rotola sul ponte e {A} la salta male: ora zoppica a ritmo di polka."],
        male: ["Il vento stacca il ponte coi cannoni e {A} resta a lucidarli tutti su uno scoglio. ¦ Ne ha 99."]
      } },
    "La Perla Nera": { tag: "",
      partenza: {
        ok: ["Sul molo cercano l'autografo di Jack: {A} firma camminando storto e la Perla Nera salpa tra gli urli.",
          "Un mercantile taglia la strada: la Perla Nera è così veloce che {A} lo aggira e gli frega il posto."],
        perde: ["Jack Sparrow spunta sul molo e rivuole la Perla: {A} finisce su un canotto, mentre lui barcolla via."],
        ferito: ["{A} prova la camminata di Jack sul ponte e inciampa: ora cammina storto davvero."]
      },
      tempesta: {
        ok: ["La Perla Nera attraversa il temporale senza rallentare: {A} fa un inchino ai fulmini, alla Jack.",
          "Onde altissime: la Perla è così cupa che le onde fanno marcia indietro, e {A} le saluta."],
        perde: ["Un vortice inghiotte la Perla Nera: {A} resta su una botte con il cappello in mano."],
        ferito: ["Il vento sbatte le treccine di un pirata sulla faccia di {A}, che ora ha le guance a righine."],
        male: ["La Perla si incaglia sull'isola di Jack: {A} impara la camminata e apre una scuola. ¦ Iscrivetevi."]
      } },
    "Nave Fantasma": { tag: "",
      partenza: {
        ok: ["La folla blocca il molo: {A} fa «buuu» dall'oblò e il passaggio si libera in un lampo.",
          "La catena dell'ancora è annodata: la nave fantasma ci passa attraverso e {A} salpa senza sciogliere."],
        perde: ["Suona la campana di mezzogiorno: la nave fantasma sbiadisce e {A} si ritrova a sedere sul molo."],
        ferito: ["{A} si appoggia al parapetto, che oggi è trasparente, e fa un tuffo: in testa ha un'alga."]
      },
      tempesta: {
        ok: ["Un fulmine punta l'albero, ci passa attraverso e finisce in mare: {A} non alza neanche gli occhi.",
          "Buio pesto: le vele fantasma si accendono di verde e {A} vede le onde come di giorno."],
        perde: ["La burrasca soffia così forte che la nave si sfilaccia come nebbia: {A} finisce su una boa."],
        ferito: ["Il fantasma del cuoco si spaventa per un tuono e passa attraverso {A}: brividi a ripetizione."],
        male: ["La nave fantasma a mezzanotte torna al suo castello: {A} ci va insieme e ottiene la camera con vista."]
      } },
    "Vascello dell'Ammiraglio": { tag: "r",
      partenza: {
        ok: ["Il porto è pieno: {A} alza la bandiera dell'Ammiraglio e tutte le barche si mettono sull'attenti.",
          "La banda attacca l'inno: {A} fa il saluto militare e i marinai in uniforme mollano gli ormeggi."],
        perde: ["L'Ammiraglio torna dalle ferie e rivuole il vascello: {A} scende con la divisa presa in prestito."],
        ferito: ["Ventun colpi a salve di saluto, tutti lì accanto: {A} ha le orecchie che suonano come campanelli."]
      },
      tempesta: {
        ok: ["L'onda si presenta a prua: {A} mette la feluca dell'Ammiraglio e lei si inchina e passa sotto.",
          "Buio e fulmini: {A} suona il fischietto d'ordinanza e marinai e vele si mettono in riga."],
        perde: ["Il vascello ha tante medaglie appese che pende da un lato: ribaltone, e {A} galleggia su una bandiera."],
        ferito: ["Le spalline d'oro dell'Ammiraglio scivolano sugli occhi di {A}, che sbatte contro l'albero."],
        male: ["La burrasca spinge il vascello al circolo degli ammiragli: a {A} danno un ufficio, un timbro e una pianta."]
      } },
    "Fregata da Corsa": { tag: "",
      partenza: {
        ok: ["I saluti dal molo partono tardi: la fregata di {A} è già al largo, col fazzoletto in scia.",
          "Un pescatore taglia la strada: {A} gira la fregata su una moneta e lo schiva, senza rovesciare la cesta."],
        perde: ["La fregata parte a razzo con l'ancora giù: si spacca in due e {A} prosegue sulla scialuppa."],
        ferito: ["La fregata scatta di colpo e {A} finisce a sedere sulle assi: il fondoschiena brucia ancora."]
      },
      tempesta: {
        ok: ["Un'onda enorme rincorre la fregata: {A} molla tutta la vela e l'onda resta indietro col fiatone.",
          "Un fulmine punta l'albero: la fregata sterza di colpo e {A} gli fa marameo da venti metri più in là."],
        perde: ["La fregata usa l'onda come trampolino e atterra su uno scoglio, in due pezzi: {A} scende sulla scialuppa."],
        ferito: ["La fregata vola sulle onde e il vento pettina {A} così forte che ora ha il ciuffo sulla nuca."],
        male: ["La burrasca lancia la fregata dall'altra parte del mondo: {A} apre l'ombrellone. ¦ Lì è già martedì."]
      } },
    "Nave Vichinga": { tag: "r",
      partenza: {
        ok: ["Il porto è intasato: {A} soffia nel corno da vichingo e tutti scansano le barche in un lampo.",
          "La mamma chiama per la cena: {A} batte sugli scudi, non si sente più niente e si salpa."],
        perde: ["{A} chiude gli occhi per sentirsi un guerriero del nord: la nave centra il molo e si spacca."],
        ferito: ["{A} mette l'elmo con le corna troppo stretto per la partenza e resta con due bozzi."]
      },
      tempesta: {
        ok: ["Il tuono rimbomba e {A} risponde col corno: il tuono accetta il duetto e si scorda della nave.",
          "Onde enormi: il drago di prua le guarda così male che si abbassano, e {A} rema fischiettando."],
        perde: ["Un fulmine colpisce il drago di prua, che ne ha abbastanza e nuota via: {A} resta su uno scudo."],
        ferito: ["Uno scudo si stacca e rimbalza in testa a {A}: ora sente il gong per ogni cosa."],
        male: ["La tempesta porta la nave in un museo del mare: a {A} danno un elmo e il posto di guida."]
      } },
    "Il Sottomarino del Capitano Nemo": { tag: "",
      partenza: {
        ok: ["Il porto è un ingorgo di barche: {A} chiude il portello e passa sotto, salutando col periscopio.",
          "La banda suona stonata: {A} si immerge e ascolta solo le bollicine fino al largo."],
        perde: ["{A} si immerge col portello aperto: il sottomarino si riempie e va a riposare sul fondo."],
        ferito: ["Il periscopio scende di colpo sul naso di {A}, che parte con una patata in mezzo alla faccia."]
      },
      tempesta: {
        ok: ["Sopra infuria il finimondo: {A} scende di venti metri e suona l'organo di bordo senza una piega.",
          "Onde come palazzi: {A} le guarda dall'oblò, da sotto, con una tisana in mano."],
        perde: ["Un'onda capovolge il sottomarino contro uno scoglio: l'elica si stacca e {A} sale a galla."],
        ferito: ["Il rollio sbatte {A} contro l'organo: ora ha nelle orecchie un «poooo» che non finisce più."],
        male: ["{A} scende sotto la burrasca, trova un giardino di coralli e decide che l'oro può cercarlo un altro."]
      } },
    "Nave Rompighiaccio": { tag: "r",
      partenza: {
        ok: ["Il porto è intasato di barche: {A} avanza piano col muso di ferro e le sposta come cubetti di ghiaccio.",
          "Gli ormeggi sono congelati: {A} dà un colpetto col naso della nave, il ghiaccio crepa e si va."],
        perde: ["Nel mare tropicale il rompighiaccio si annoia e va a cercare il Polo: {A} scende al primo porto."],
        ferito: ["Il motore rompighiaccio vibra così tanto che {A} parla a singhiozzo come un trapano."]
      },
      tempesta: {
        ok: ["L'onda è dura come un muro: la prua che spacca i ghiacci la taglia a fette e {A} non si muove.",
          "Grandine a chicchi grossi: {A} li spazza con la prua e ne avanzano abbastanza per le granite."],
        perde: ["Il rompighiaccio è così pesante che l'onda non lo alza: passa sopra, e {A} nuota via."],
        ferito: ["Il riscaldamento polare parte al massimo in pieno mare caldo: {A} ha la faccia color aragosta."],
        male: ["La burrasca porta la nave fino al Polo: {A} trova i pinguini simpatici e ci mette su casa."]
      } },
    "Brigantino dalle Vele Nere": { tag: "",
      partenza: {
        ok: ["{A} salpa di notte a vele nere: il guardiano della tassa non vede niente e continua a russare.",
          "Le vele nere fanno scendere il silenzio: {A} esce dal porto come in passerella. ¦ Che stile."],
        perde: ["Al porto scambiano le vele nere per un lutto e bloccano il brigantino: {A} parte col canotto."],
        ferito: ["Le vele nere al sole diventano un forno: {A} ci si appoggia e ora ha la schiena alla griglia."]
      },
      tempesta: {
        ok: ["Il vento urla nel buio: le vele nere si confondono con le nuvole, la tempesta cerca e {A} passa.",
          "Freddo e pioggia: le vele nere sono ancora calde di sole e {A} ci si avvolge come in un piumone."],
        perde: ["Nel buio pesto il brigantino nero si infila sotto un'onda, e {A} rimane sulla scialuppa."],
        ferito: ["La vela nera stinge sotto l'acquazzone e {A} si ritrova in faccia un trucco da procione."],
        male: ["Il vento spinge il brigantino a una festa di Halloween: con quelle vele {A} vince il primo premio e balla."]
      } },
    "Nave Corazzata di Ferro": { tag: "",
      partenza: {
        ok: ["La corazzata è così pesante che salpa portandosi via il molo, ormeggi compresi: {A} saluta.",
          "Le barchette non si spostano: {A} batte sul ferro, fa un frastuono di pentole e sgombrano."],
        perde: ["{A} lucida troppo il ferro e la corazzata scivola dall'ormeggio dritta su uno scoglio."],
        ferito: ["Il ferro è rovente per il sole: {A} ci appoggia le mani e ora agita le dita come un pianista."]
      },
      tempesta: {
        ok: ["L'onda sbatte sul ferro e si fa male lei: {A} si affaccia e le chiede se vuole un cerotto.",
          "Grandine a sassate: sotto il ferro {A} sente solo un allegro tic tic e fa un sonnellino."],
        perde: ["Il ferro è pesante, l'onda di più: la corazzata scende sul fondo e {A} galleggia su un barile."],
        ferito: ["Un fulmine scalda tutta la corazzata: {A} salta sul ponte come popcorn, coi piedi rossi."],
        male: ["La corazzata si arrugginisce sotto la pioggia: {A} passa la gara a oliarla, felice."]
      } },
    "La Nave di Ulisse": { tag: "",
      partenza: {
        ok: ["Sul molo cantano per trattenere la ciurma: {A} distribuisce cera per le orecchie e si salpa.",
          "Il porto è chiuso da una barriera di barche: {A} si nasconde sotto una pecora gigante e passa."],
        perde: ["Un ciclope offeso dal porto lancia un masso: la nave va a picco e {A} nuota fino al pontile."],
        ferito: ["Per non sentire le Sirene, {A} si fa legare all'albero: ora ha i segni della corda sulla pancia."]
      },
      tempesta: {
        ok: ["Il dio del mare sbuffa: {A} dice che si chiama Nessuno e la burrasca va a cercare un altro.",
          "Il vento scappa da tutte le parti: {A} lo rimette nel sacco di pelle e annoda bene il laccio."],
        perde: ["Un marinaio curioso apre il sacco dei venti: la nave si sfascia e {A} galleggia sull'albero."],
        ferito: ["Due mostri sullo stretto starnutiscono insieme: {A} si ritrova coi capelli a cresta."],
        male: ["La nave si perde tra le isole come Ulisse: {A} dice a casa che torna fra vent'anni, e nessuno discute."]
      } },
    "Trireme con Duecento Rematori": { tag: "r",
      partenza: {
        ok: ["Il molo è fermo senza vento: {A} batte le mani, duecento remi partono insieme e sono già fuori.",
          "Il porto è affollato: {A} ordina «remi su!» e la trireme passa sotto il ponte, stretta stretta."],
        perde: ["Suona mezzogiorno: duecento rematori vanno a pranzo tutti, la nave resta lì e {A} continua a piedi."],
        ferito: ["I duecento rematori gridano «oh issa» in faccia a {A}: ora ha i capelli tutti all'indietro."]
      },
      tempesta: {
        ok: ["L'onda arriva: duecento remi spingono tutti insieme e la trireme di {A} la scavalca con un salto.",
          "Il vento va contro: {A} fa cantare i rematori e, a forza di ritornello, si passa lo stesso."],
        perde: ["I remi di {A} fanno un gomitolo solo: la trireme gira in tondo e affonda con calma."],
        ferito: ["Un remo su duecento sbaglia tempo e pizzica il fianco di {A}: ora cammina di traverso."],
        male: ["La burrasca porta la trireme a una gara di canoe: i rematori si iscrivono e {A} li allena."]
      } },
    "Veliero a Cinque Alberi": { tag: "",
      partenza: {
        ok: ["Il porto è fermo senza un filo di vento: {A} alza cinque vele e acchiappa l'unico soffio di tutta la baia.",
          "Gli ormeggi si aggrovigliano: {A} dal quinto albero vede il nodo giusto, lo scioglie e si salpa."],
        perde: ["Il ponte di pietra è basso e il veliero ha cinque alberi: si incastra, e {A} scende in barchetta."],
        ferito: ["{A} sale sul quinto albero per salutare la folla e scende col singhiozzo da vertigini."]
      },
      tempesta: {
        ok: ["Il vento strappa una vela, poi due: il veliero ne ha così tante che {A} nemmeno se ne accorge.",
          "Fulmini in arrivo: {A} appende i calzini bagnati ai cinque alberi e il temporale se ne va indignato."],
        perde: ["Cinque alberi fanno da calamita ai fulmini: il veliero va in fumo e {A} rema via su una botte."],
        ferito: ["Una vela fradicia cade addosso a {A}, che esce con la forma della cucitura sulla fronte."],
        male: ["Il veliero si impiglia con tutti e cinque gli alberi in una nuvola bassa: {A} ci mette su casa."]
      } },
    "Nave da Guerra del Re": { tag: "",
      partenza: {
        ok: ["La banda del Re suona sul ponte: {A} saluta col guanto e il porto si apre con la riverenza.",
          "Una barca di cavoli ostruisce: {A} sventola lo stendardo del Re e quella si inchina e si sposta."],
        perde: ["Il Re vuole la nave per la gita della suocera: {A} la restituisce e parte su una barchetta."],
        ferito: ["{A} si mette la parrucca d'ordinanza per partire e ora ha un prurito reale."]
      },
      tempesta: {
        ok: ["Onde alte, ma il ponte ha la cera reale: l'acqua scivola via e {A} ha i piedi asciutti.",
          "Il vento alza la bandiera del Re: la tempesta si mette sull'attenti e {A} passa in pompa magna."],
        perde: ["Il timone d'oro si stacca nel vento e la nave finisce sugli scogli: {A} scappa con la corona."],
        ferito: ["Il cannone reale spara per sbaglio nel vento: {A} ha le orecchie che suonano l'inno."],
        male: ["La tempesta porta la nave a palazzo: il Re offre a {A} il posto di assaggiatore di torte. ¦ Accettato."]
      } },
    "Caravella dell'Esploratore": { tag: "",
      partenza: {
        ok: ["Sul molo dicono che oltre il porto si cade: {A} parte lo stesso, col mappamondo sotto il braccio.",
          "Un doganiere ferma tutti: la caravella ha un permesso reale lungo due metri e {A} passa."],
        perde: ["{A} punta verso «le Indie» senza guardare: la caravella si infila in una secca e non si muove più."],
        ferito: ["{A} grida «Terra!» dalla coffa così forte che ora ha la voce da papera. ¦ Era il molo."]
      },
      tempesta: {
        ok: ["Il mare ruggisce: {A} disegna l'onda sul taccuino e quella, lusingata, resta ferma in posa.",
          "Vento da tutte le parti: {A} apre la vela con la croce e la caravella fila dritta come sulla rotaia."],
        perde: ["Un'ondata strappa il timone alla vecchia caravella: {A} la lascia andare e salta in un cesto."],
        ferito: ["Il diario di bordo vola in faccia a {A}: sulla guancia è stampata la data di oggi."],
        male: ["La tempesta porta la caravella su una terra che non c'è sulle carte: {A} le dà il nome e ci si ferma."]
      } },
    "Goletta dei Contrabbandieri": { tag: "",
      partenza: {
        ok: ["Il guardiano vuole aprire il carico: {A} spinge una leva e le casse spariscono nel doppio fondo.",
          "La folla guarda curiosa: {A} spegne le lanterne e la goletta esce dal porto in punta di piedi."],
        perde: ["Il doppio fondo si spalanca: escono mille calzini e la goletta di {A} va giù."],
        ferito: ["{A} si infila nel nascondiglio segreto per evitare il saluto e ne esce con la schiena a gomitolo."]
      },
      tempesta: {
        ok: ["La goletta conosce le cale nascoste: {A} si infila dietro uno scoglio e il temporale passa oltre.",
          "Tuoni e buio pesto: la goletta è abituata a navigare di notte a luci spente, e {A} fila tra le onde."],
        perde: ["Il carico segreto di formaggio scivola tutto a sinistra: la goletta si corica e {A} ne salva solo uno."],
        ferito: ["Una botola a sorpresa si apre nel rollio: {A} finisce sotto e risale con la ragnatela sul naso."],
        male: ["La tempesta trascina la goletta in una cala con un mercatino: {A} ci vende calzini e non riparte."]
      } },
    "Nave Grande come un Quartiere": { tag: "",
      partenza: {
        ok: ["Il molo è pieno di gente: {A} fa salire tutti a bordo, tanto ci stanno, e la nave esce in festa.",
          "L'ormeggio è storto: il barbiere, il fornaio e la signora del terzo piano tirano la fune per {A}."],
        perde: ["La nave è più larga del porto: {A} dà gas e il quartiere si incastra tra i due moli."],
        ferito: ["{A} attraversa la nave per arrivare al timone: tre chilometri di corsa e due vesciche."]
      },
      tempesta: {
        ok: ["L'onda arriva a prua: la nave è così lunga che a poppa, dove sta {A}, giocano ancora a carte.",
          "Piove forte: {A} convoca l'assemblea di condominio e la tempesta, sentendo i litigi, se ne va."],
        perde: ["La tempesta spacca la nave in tanti isolati: {A} galleggia via sul balcone di una signora."],
        ferito: ["Un'ondata chiude l'ascensore di bordo con {A} dentro: ne esce col mal di mare verticale."],
        male: ["Scoppia il temporale e {A} si ripara dal fornaio di poppa: si trova così bene che ci va a vivere."]
      } },
    "Galeone Pieno d'Oro": { tag: "",
      partenza: {
        ok: ["Dal galeone {A} lancia monete di cioccolato: la folla si tuffa a raccoglierle e il molo si libera.",
          "Il galeone è così carico che spinge via l'acqua: le barchette si scansano da sole e {A} passa."],
        perde: ["{A} carica un ultimo sacco d'oro, piccolino: il galeone affonda al molo con un «glu»."],
        ferito: ["{A} si tuffa nel mucchio d'oro per festeggiare la partenza: l'oro è durissimo, ahi la pancia."]
      },
      tempesta: {
        ok: ["Il peso dell'oro tiene il galeone fermo come un armadio: {A} fa la doccia sotto la pioggia.",
          "{A} lancia una moneta d'oro all'onda gigante: l'onda si ferma a guardarla e il galeone passa."],
        perde: ["Il galeone è troppo pesante per salire sull'onda: ci passa sotto e {A} resta su un baule vuoto."],
        ferito: ["Una pioggia di monete cade addosso a {A}, che ora ha l'impronta di un doblone sul naso."],
        male: ["Il galeone si arena su una spiaggia: {A} ha già tutto quest'oro, e rinuncia al tesoro per l'ombrellone."]
      } },
    "Il Veliero più Veloce del Mondo": { tag: "",
      partenza: {
        ok: ["La mamma corre sul molo col panino: {A} passa così veloce che lo afferra al volo ed è già al largo.",
          "Il porto è intasato: il veliero schizza tra le barche e {A} le saluta prima che si voltino."],
        perde: ["{A} molla la vela senza frenare: il veliero salta il porto intero e si pianta in cima al faro."],
        ferito: ["Lo scatto di partenza appiccica le guance di {A} alle orecchie: ci restano fino alla prima tappa."]
      },
      tempesta: {
        ok: ["Il temporale parte all'inseguimento: {A} alza un'altra vela e le nuvole restano indietro col fiatone.",
          "Un'onda enorme sta per cadere: il veliero è già sotto, passa e {A} la sente schiantarsi lontano."],
        perde: ["Il veliero va più veloce del vento, decolla sull'onda e atterra in pezzi: {A} galleggia su un remo."],
        ferito: ["Il veliero sbanda a tutta velocità: {A} fa tre giri sul ponte e ha la testa che gira ancora."],
        male: ["La burrasca spinge il veliero in giro per il mondo: in dieci minuti {A} arriva a casa, in pantofole."]
      } },
    "Vascello con la Prua d'Oro": { tag: "",
      partenza: {
        ok: ["La folla si avvicina per toccare l'oro: {A} fa brillare la prua al sole e tutti si coprono gli occhi.",
          "Il guardiano vede la prua d'oro di {A}, pensa a un re e alza la sbarra con un inchino."],
        perde: ["Un gabbiano collezionista si porta via la prua d'oro: il vascello di {A} si impenna e affonda."],
        ferito: ["{A} scivola lucidando la prua e ci batte contro: ora ha il naso gonfio e tutto dorato."]
      },
      tempesta: {
        ok: ["Il fulmine vede l'oro lucidissimo, ci si specchia e torna in cielo a pettinarsi: {A} fila dritto.",
          "Buio totale: {A} dà una lucidata alla prua, che riflette l'unica stella e illumina le onde."],
        perde: ["La prua d'oro pesa troppo sulle onde: il vascello fa la capriola e {A} resta a mollo col panno."],
        ferito: ["Un'ondata stacca un ricciolo d'oro che rimbalza sul mento di {A}: ora è un mento a punta."],
        male: ["La tempesta porta il vascello alla mostra del paese: {A} si mette a lucidare la prua per i visitatori."]
      } },
    "Battello a Vapore con Due Ruote": { tag: "r",
      partenza: {
        ok: ["Il battello fischia così forte che il molo si svuota e {A} parte senza graffiare nessuno.",
          "Caldo sul molo: {A} tiene fermo il battello, gira le ruote e rinfresca tutti di spruzzi. ¦ Bis!"],
        perde: ["Una ruota gira avanti e l'altra indietro: il battello fa la trottola e {A} scende sulla scialuppa."],
        ferito: ["{A} si sporge a salutare vicino alla ruota e si prende venti secchiate in faccia di fila."]
      },
      tempesta: {
        ok: ["Il vento strappa tutto, ma le ruote non hanno bisogno di vele: {A} mette carbone e va dritto nell'onda.",
          "Il mare allaga il ponte: la ruota lo raccoglie a palate e lo ributta fuori, mentre {A} fischia."],
        perde: ["Un fulmine gonfia la caldaia come un palloncino: il battello salta in pezzi e {A} atterra su una tavola."],
        ferito: ["La caldaia sbuffa dritto addosso a {A}: faccia da aragosta e riccioli mai avuti."],
        male: ["Le ruote girano così forte che il battello risale un fiume: {A} si sveglia in montagna e affitta gli sci."]
      } },
    "Giunca dalle Vele Rosse": { tag: "",
      partenza: {
        ok: ["Le vele rosse pieghevoli si aprono a ventaglio: {A} rinfresca la folla e parte tra gli «ooh».",
          "Due barche litigano per il posto: {A} chiude una vela, fa passare la giunca in mezzo e la riapre."],
        perde: ["Le vele rosse piacciono troppo: il teatro del porto le prende per il sipario, e {A} parte in canotto."],
        ferito: ["Una stecca di bambù della vela si chiude sul dito di {A}, che ora ce l'ha a salsicciotto."]
      },
      tempesta: {
        ok: ["Le vele si piegano come fisarmoniche: {A} ne toglie un pezzo alla volta e il vento non ha più presa.",
          "Pioggia e buio: una nave enorme sta per venirle addosso, vede il rosso della giunca di {A} e frena."],
        perde: ["Il vento scambia la vela per un aquilone e se la porta: {A} resta su una tavola di bambù."],
        ferito: ["La tinta delle vele cola con la pioggia: {A} ha la faccia color peperone."],
        male: ["La giunca atterra in un mercato notturno di lanterne: {A} vende ravioli e non riparte più."]
      } },
    "Nave Scuola con Cento Cadetti": { tag: "r",
      partenza: {
        ok: ["Il molo è intasato: {A} fischia e cento cadetti spostano le barche, una a una, in fila per due.",
          "I cadetti salutano tutti insieme: la folla si incanta e {A} molla gli ormeggi senza fretta."],
        perde: ["Cento cadetti vogliono tirare per primi la fune: la nave si spacca e {A} resta a terra col registro."],
        ferito: ["Cento cadetti fanno il saluto insieme: {A}, lì accanto, prende una manata sulla visiera."]
      },
      tempesta: {
        ok: ["L'onda arriva: cento cadetti si mettono al lato alto, la nave si raddrizza e {A} tiene il timone.",
          "La nave si riempie: cento secchi passano di mano in mano e in un minuto il ponte di {A} brilla."],
        perde: ["Tutti i cadetti corrono insieme a vomitare dallo stesso lato: ribaltone, e {A} finisce in mare."],
        ferito: ["Un cadetto lega male la fune alla caviglia di {A}, che ora vede il mondo a testa in giù."],
        male: ["La burrasca riporta la nave davanti alla scuola: suona la campanella, e {A} si siede al primo banco."]
      } },
    "Nave Foderata di Rame": { tag: "",
      partenza: {
        ok: ["Il molo è stretto: la nave liscia di rame scivola tra le barche e {A} non lascia un graffio.",
          "I granchi del porto vogliono salire: sul rame scivolano tutti e {A} salpa senza passeggeri."],
        perde: ["Il calderaio del porto reclama il rame per le pentole: smonta la nave e {A} resta con un coperchio."],
        ferito: ["Il sole scalda il rame: {A} si appoggia e salta, col fondoschiena che frigge."]
      },
      tempesta: {
        ok: ["Le onde graffiano le fiancate, il rame fa dlin e non si buca: {A} beve la sua tisana.",
          "Un mostro di alghe si aggrappa allo scafo: il rame è così liscio che scivola via e {A} passa."],
        perde: ["Il mare salato fa diventare verde tutto il rame: la nave si ferma offesa e {A} continua su un barile."],
        ferito: ["Il fulmine gioca col rame: {A} ha i capelli dritti come spazzole."],
        male: ["Le onde suonano la nave come una campana: un paesino la vuole per la chiesetta, e {A} tira la corda."]
      } },
    "Nave che si Ripara da Sola": { tag: "",
      partenza: {
        ok: ["L'ancora strappa mezzo molo: la nave lo riattacca da sola e {A} parte senza pagare i danni.",
          "Il gabbiano buca la vela: un ago cuce da solo il rammendo e {A} parte a cuor leggero."],
        perde: ["La nave ricuce l'ormeggio ogni volta che {A} lo taglia: tocca partire con una barchetta."],
        ferito: ["Il martello di bordo, che lavora da solo, scambia un dito per un chiodo: {A} ha il pollice viola."]
      },
      tempesta: {
        ok: ["Un'onda stacca un'asse e ne spunta un'altra: {A} intanto si mangia un panino al timone.",
          "Il vento porta via l'albero: la nave ne fa ricrescere uno, con un'amaca appesa per {A}."],
        perde: ["La nave si ripara così tanto che si chiude ogni porta: {A} resta fuori e la vede andare via."],
        ferito: ["La nave si rattoppa in fretta e cuce {A} all'albero per la camicia: tempesta vista tutta da lì."],
        male: ["La nave decide che il guasto è chi comanda: {A} finisce su un'isola con l'amaca e ci sta benone. ¦ Riparata."]
      } },
    "Nave Trainata dai Delfini": { tag: "",
      partenza: {
        ok: ["I delfini fanno le capriole davanti al molo: la folla applaude, si sposta e {A} passa come in parata.",
          "Un nodo blocca la cima: un delfino lo scioglie col muso e {A} gli lancia una sardina."],
        perde: ["I delfini vedono un banco di acciughe e tirano da un'altra parte: {A} lascia la nave e va in barchetta."],
        ferito: ["Il delfino più vivace spruzza {A} dritto nel naso per salutare: starnuti senza fine."]
      },
      tempesta: {
        ok: ["I delfini saltano le onde in fila: {A} li imita e la nave rimbalza come un sasso piatto.",
          "Buio e vento: i delfini fischiano la strada e {A} li segue dritto fuori dalla burrasca."],
        perde: ["I delfini si tuffano sul fondo per stare al fresco, giù anche la nave: {A} resta su un salvagente."],
        ferito: ["Uno strattone dei delfini manda {A} contro il parapetto: ora ha la ringhiera stampata sulla pancia."],
        male: ["I delfini portano la nave in un parco acquatico: {A} resta a giocare a palla con loro."]
      } },
    "Nave Nuova di Cantiere": { tag: "",
      partenza: {
        ok: ["Il molo ammira la nave ancora col fiocco: tutti si scansano per non graffiarla e {A} passa.",
          "Il varo va benissimo: {A} rompe la bottiglia di aranciata e la nave scivola in mare, lucidissima."],
        perde: ["Il cantiere manda il conto e si riprende la nave: {A} scende con in mano solo la ricevuta."],
        ferito: ["La vernice è ancora fresca: {A} si appoggia al timone e ha le strisce blu sul didietro."]
      },
      tempesta: {
        ok: ["Il mare tira schiaffi: le assi nuove non scricchiolano e {A} ha il tempo di scartare il timone.",
          "Arriva il diluvio: {A} apre il manuale di istruzioni, trova il tasto «tettoia» e si mette al riparo."],
        perde: ["Si scopre che mancavano tre viti in una busta: la nave si smonta e {A} galleggia sul tavolo."],
        ferito: ["L'odore di colla nuova, a porte chiuse per il temporale, dà a {A} un capogiro da luna park."],
        male: ["La nave è in garanzia: alla prima onda torna in cantiere, e {A} aspetta il pezzo di ricambio. ¦ Tre anni."]
      } },
    "Motoscafo da Contrabbando": { tag: "r",
      partenza: {
        ok: ["Il porto è intasato: {A} accende il motore, un rombo, e le barchette si aprono a ventaglio.",
          "Il guardiano fischia: {A} è già fuori dal porto col motoscafo e gli fa ciao dalla scia."],
        perde: ["Il serbatoio è vuoto: il motoscafo fa prrr al molo e {A} lo lascia al benzinaio come pegno."],
        ferito: ["Il motoscafo parte a razzo senza preavviso: {A} si ritrova coi capelli in piega fino alla prossima tappa."]
      },
      tempesta: {
        ok: ["L'onda fa da rampa: {A} dà gas, salta il temporale e atterra dalla parte del sole.",
          "Il temporale insegue: {A} zigzaga tra i fulmini come tra i birilli e li lascia indietro."],
        perde: ["Un'ondata riempie il motore: l'elica fa bolle, il motoscafo affonda e {A} galleggia su un sedile."],
        ferito: ["Il motoscafo salta sulle onde e {A} batte il sedere venti volte: ora resta in piedi volentieri."],
        male: ["Il motoscafo vola sopra lo scoglio e atterra in una pista di go-kart: {A} si iscrive e vince."]
      } },
    "Portaerei Senza Aerei": { tag: "",
      partenza: {
        ok: ["Il mercato del sabato non sa dove mettersi: {A} presta il ponte vuoto e poi tutti salutano.",
          "La barchetta del guardiano blocca l'uscita: {A} la carica sul ponte vuoto ed esce lo stesso."],
        perde: ["Il ponte vuoto sembra un parcheggio: arrivano cento auto e {A} deve partire col pedalò."],
        ferito: ["{A} corre sul ponte vuoto per salutare la folla, inciampa nell'unica cicca e si sbuccia il mento."]
      },
      tempesta: {
        ok: ["L'onda sale sul ponte, così largo e piatto che lei scivola giù dall'altra parte: {A} la saluta.",
          "Fulmini e vento: {A} si mette in mezzo al ponte e dirige il traffico delle onde col fischietto."],
        perde: ["Il vento prende il ponte piatto come un aquilone: la portaerei vola via e {A} resta sul gommone."],
        ferito: ["Un colpo di vento fa scivolare {A} per tutta la pista: fondoschiena a strisce bianche."],
        male: ["La tempesta usa il ponte come pista e lancia {A} fino a un campo di bocce. ¦ E lì si gioca."]
      } },
    "Rimorchiatore d'Acciaio": { tag: "",
      partenza: {
        ok: ["Il porto è un tappo di barche: {A} le spinge col rimorchiatore una a una e le parcheggia in fila.",
          "Una nave enorme si è arenata all'uscita: {A} la tira via col gancio e tutti ringraziano."],
        perde: ["{A} aggancia per sbaglio il molo: tira, il molo non si muove, e il motore salta via con un «ciao»."],
        ferito: ["La fune da rimorchio scatta in partenza e frusta i pantaloni di {A}: ora hanno le frange."]
      },
      tempesta: {
        ok: ["Vento e onde: il rimorchiatore è basso, largo e testardo, e {A} lo porta avanti a spallate.",
          "La tempesta spinge indietro, {A} dà gas: l'acciaio vince la gara di braccio di ferro."],
        perde: ["{A} aggancia uno scoglio per stare al sicuro: lo scoglio resta lì, il rimorchiatore si spezza."],
        ferito: ["L'acqua salata fa ruggine sul berretto di {A}, che ora ha la testa color carota."],
        male: ["Il rimorchiatore va ad aiutare una nave da crociera: {A} scopre il buffet e non torna."]
      } },
    "Transatlantico di Lusso": { tag: "",
      partenza: {
        ok: ["La sirena del transatlantico copre ogni lamentela: le barchette si scansano e {A} saluta col guanto.",
          "Sul molo c'è ressa di bagagli: cento facchini li caricano in un attimo e {A} salpa in orario."],
        perde: ["Il transatlantico è troppo grande per il porto e resta incastrato tra i moli: {A} parte in scialuppa."],
        ferito: ["Il buffet della partenza è enorme: {A} fa il bis di dodici dolci e ha il mal di pancia al cioccolato."]
      },
      tempesta: {
        ok: ["Fuori è burrasca, dentro suona il violino: la nave è così grande che {A} non rovescia neppure il tè.",
          "Il salone ondeggia: {A} invita la ciurma a ballare il valzer e il rollio fa da orchestra."],
        perde: ["Il transatlantico incontra un blocco di ghiaccio, come quello famoso: {A} scende su una sedia sdraio."],
        ferito: ["Il pianoforte del salone insegue {A} avanti e indietro: ora cammina di lato come un granchio."],
        male: ["Il transatlantico fa rotta per la crociera intorno al mondo: {A} ha già la cabina e non scende più."]
      } },
    "Catamarano da Regata": { tag: "",
      partenza: {
        ok: ["Il molo ha un pontile di mezzo: il catamarano gli passa sopra a gambe aperte e {A} saluta.",
          "La folla vuole la gara: {A} fischia il via da sé e il catamarano è già al largo."],
        perde: ["I due scafi litigano su quale andare a destra: il catamarano si divide e {A} sceglie male."],
        ferito: ["{A} mette un piede su ogni scafo e quelli si allargano: spaccata involontaria."]
      },
      tempesta: {
        ok: ["Due scafi sono meglio di uno: l'onda passa in mezzo e {A} sta sul ponte senza neanche un goccio.",
          "Il vento vuole ribaltare: {A} si sporge dallo scafo alto e il catamarano torna giù obbediente."],
        perde: ["Il vento si infila sotto e il catamarano si solleva come una farfalla: {A} scende in un canotto."],
        ferito: ["La rete tra i due scafi fa da trampolino: {A} rimbalza e ha i segni a quadretti."],
        male: ["La tempesta lascia il catamarano al villaggio velico: {A} dà lezioni di vela e gli allievi applaudono."]
      } },
    "La Nave di Capitan Uncino": { tag: "",
      partenza: {
        ok: ["Il molo è pieno, poi si sente tic tac: tutti scappano dal coccodrillo di Uncino e {A} parte.",
          "Gli ormeggi sono annodati: {A} trova un uncino in cabina e li scioglie con un gesto solo."],
        perde: ["Il coccodrillo scambia la nave per quella di Uncino e la rosicchia: {A} scappa sulla scialuppa."],
        ferito: ["{A} prova l'uncino rimasto in cabina per grattarsi il naso: ora ha un graffio a punto di domanda."]
      },
      tempesta: {
        ok: ["Tempesta fitta: {A} dà le manovre sul tic tac del coccodrillo e la nave non sbaglia un'onda.",
          "Onde enormi: {A} pianta un uncino nel timone, ci si appende e tiene la rotta col mare in faccia."],
        perde: ["Il coccodrillo ha paura dei tuoni e salta a bordo: la nave affonda per il peso e {A} resta a galla."],
        ferito: ["La sveglia del coccodrillo suona in piena burrasca: {A} salta, e ha il singhiozzo a tic tac."],
        male: ["La tempesta porta la nave all'Isola che non c'è: {A} ci trova merende e non torna più."]
      } },
    "Nave Drago che Sputa Fuoco": { tag: "r",
      partenza: {
        ok: ["Il molo è gremito di barche: il drago fa un ruttino di fumo, tutte si scansano e {A} passa. ¦ Permesso.",
          "L'ormeggio non si slega: il drago fa una fiammella, la corda si brucia e {A} salpa col fumo al naso."],
        perde: ["Il drago starnutisce sugli ormeggi e prende fuoco pure l'albero: {A} finisce su una scialuppa."],
        ferito: ["Il drago tossisce in faccia a {A} mentre si salpa: ora ha le sopracciglia a riccioli."]
      },
      tempesta: {
        ok: ["Piove a secchiate: il drago soffia in alto, la pioggia evapora e {A} guida dentro una sauna.",
          "Il freddo gela le dita a tutti: {A} infilza le salsicce e il drago le arrostisce tra un'onda e l'altra."],
        perde: ["L'onda entra in gola al drago, che si spegne con un sospiro e va giù: {A} galleggia su un barile."],
        ferito: ["Il vento rimanda indietro la fiammata: {A} ha il naso color peperone arrosto."],
        male: ["Il drago bagnato prende il raffreddore: {A} lo porta alle terme e non escono più dall'accappatoio."]
      } },
    "Nave a Razzo": { tag: "r",
      partenza: {
        ok: ["La folla blocca il molo: la nave a razzo fa il conto alla rovescia e {A} parte tra due ali di curiosi.",
          "La mamma corre sul molo col pranzo: {A} fa un giretto col razzo, afferra il panino al volo e salpa."],
        perde: ["Il razzo si accende prima di slegare la nave: parte solo il motore, e {A} prosegue su una zattera."],
        ferito: ["La nave a razzo scatta di colpo: a {A} la faccia rimane tirata indietro, con le guance a bandiera."]
      },
      tempesta: {
        ok: ["Un'onda alta come un palazzo: {A} accende il razzo, la nave la scavalca e atterra dall'altra parte.",
          "La pioggia inzuppa tutta la ciurma: la fiamma del razzo fa da stufa e {A} stende i calzini."],
        perde: ["Un fulmine accende il razzo a sorpresa: la nave parte per la Luna, {A} si butta giù con un ombrello."],
        ferito: ["Il razzo fa una sbuffata controvento: {A} ha le sopracciglia bruciacchiate a puntini."],
        male: ["Il razzo parte dritto in su: {A} finisce in una stazione spaziale e ci prende casa. ¦ Che vista."]
      } },
    "Nave Trainata da una Balena": { tag: "",
      partenza: {
        ok: ["Il molo è intasato: la balena fa uno spruzzo gigante, tutti aprono l'ombrello e {A} passa in mezzo.",
          "{A} saluta il paese con la mano e la balena risponde con la coda: l'onda porta la nave fuori dal porto."],
        perde: ["La balena parte senza aspettare gli ormeggi: la nave resta legata al molo, {A} prende un canotto."],
        ferito: ["La balena saluta con lo sfiato proprio addosso a {A}: ora ha i capelli a fontana."]
      },
      tempesta: {
        ok: ["Il mare si gonfia: la balena scende sotto le onde a tirare piano, e la nave di {A} scivola liscia.",
          "Fulmini e paura: la balena canta bassa e calma, le onde si addormentano e {A} passa in mezzo."],
        perde: ["La balena vede un banco di gamberetti e tira di lato: la corda strappa la prua e {A} galleggia su un'asse."],
        ferito: ["La corda della balena dà uno strattone e {A} fa tre capriole: ora il mondo non smette di girare."],
        male: ["La balena decide di fare la migrazione: {A} saluta la gara e va al Polo con una coperta e il tè."]
      } },
    "Veliero che Vola": { tag: "",
      partenza: {
        ok: ["La banchina è piena: il veliero si alza di due metri e {A} passa sopra i cappelli, chiedendo scusa.",
          "Il guardiano chiude la catena del porto: il veliero fa un saltino, la scavalca e {A} saluta dall'alto."],
        perde: ["Il veliero decolla con la corda ancora legata: resta appeso come un aquilone, e {A} scende in barchetta."],
        ferito: ["Il decollo è brusco: {A} ha le orecchie tappate come in montagna e risponde «cosa?» a tutti."]
      },
      tempesta: {
        ok: ["Le onde si alzano: il veliero sale sopra le nuvole e {A} beve una tisana al sole.",
          "Il vento tira di lato: {A} apre le vele come ali e il veliero plana sopra la burrasca."],
        perde: ["Un fulmine buca le vele volanti: il veliero cade in mare come una frittella, {A} galleggia su un baule."],
        ferito: ["In volo dentro la nuvola, {A} si riempie di elettricità: i capelli stanno dritti come spaghetti crudi."],
        male: ["Il vento porta il veliero su un paese di montagna: {A} ci prende casa e al mare non torna più."]
      } },
    "Nave a Forma di Squalo": { tag: "",
      partenza: {
        ok: ["La folla vede la pinna e scappa dal molo: {A} ha il passaggio libero e fa ciao dalla bocca dello squalo.",
          "Una barchetta blocca l'uscita: {A} apre le mandibole di legno e il padrone si sposta di corsa. ¦ Grazie!"],
        perde: ["La guardia costiera crede che sia uno squalo vero e porta la nave all'acquario: {A} va avanti a remi."],
        ferito: ["{A} si appoggia ai denti di prua per salutare: ora ha il segno di un morso sul fondoschiena."]
      },
      tempesta: {
        ok: ["Le onde sono montagne: il muso a punta le taglia come un coltello e {A} non si bagna nemmeno.",
          "Il vento spinge tutti fuori rotta: {A} si attacca alla pinna, la gira come un timone e la rotta torna."],
        perde: ["Lo squalo di legno apre la bocca e beve mezza tempesta: va a fondo, {A} resta su un dente galleggiante."],
        ferito: ["La pinna si piega al vento e schiaffeggia {A} a ogni raffica: ora ha le guance come due pomodori."],
        male: ["L'onda lancia lo squalo in un parco acquatico: {A} fa lo scivolo tutto il giorno e non esce più."]
      } },
    "Carro di Nettuno": { tag: "r",
      partenza: {
        ok: ["La folla fa muro: i cavalli marini sbuffano schiuma, tutti si scansano e {A} passa.",
          "Il porto è in secca: il carro chiama un'ondina, {A} ci sale sopra e scivola fuori."],
        perde: ["Nettuno passa a riprendersi il carro col libretto in mano: {A} continua su una botte."],
        ferito: ["Un cavalluccio del carro scodinzola e {A} si prende la sabbia in faccia: starnuti a raffica."]
      },
      tempesta: {
        ok: ["Il mare è furioso: le ruote del carro battono l'acqua e le onde si spostano davanti a {A}.",
          "Vento e fulmini: {A} impugna le redini d'oro, i cavalli marini galoppano e la burrasca resta indietro."],
        perde: ["I cavalli marini si spaventano al tuono e scappano: il carro affonda come un sasso, {A} prende un canotto."],
        ferito: ["Il carro sobbalza sulle onde: {A} scende con le gambe a ciambella, come dopo una giornata a cavallo."],
        male: ["I cavalli tornano alla stalla in fondo al mare: {A} va ad abitare con loro, con sofà e termosifone."]
      } },
    "L'Arca di Noè": { tag: "r",
      partenza: {
        ok: ["La folla vuole un saluto: {A} apre la porta e due giraffe fanno l'inchino dal ponte. ¦ Applausi.",
          "Il molo è pieno di casse: l'elefante le sposta con la proboscide e {A} salpa a passo di parata."],
        perde: ["Sale un'ultima coppia di ippopotami e l'arca si siede sul fondo del porto: {A} parte su un tronco."],
        ferito: ["Alla partenza la mucca pesta un piede a {A}: ora cammina sulle punte."]
      },
      tempesta: {
        ok: ["Diluvio: l'arca è fatta apposta, {A} distribuisce le cuccette e aspetta l'arcobaleno.",
          "Ondate da ogni parte: gli animali vanno tutti dall'altro lato e {A} raddrizza la nave."],
        perde: ["I due picchi bucano il fondo dalla noia: l'arca va giù e {A} galleggia con una papera per salvagente."],
        ferito: ["Il pinguino spaventato si siede sulla testa di {A}: ora ha le orecchie gelate."],
        male: ["La colomba torna con un volantino di una fattoria: {A} scende a fare il formaggio e non riparte."]
      } },
    "Nave Invisibile": { tag: "",
      partenza: {
        ok: ["La folla non vede niente e si sposta per paura di inciampare: {A} salpa in mezzo al molo vuoto.",
          "La zia col fazzoletto cerca di baciare tutti: {A} si nasconde nella nave invisibile e se la svigna."],
        perde: ["Una barca parcheggia proprio sopra la nave invisibile e la sfascia: {A} va a remi."],
        ferito: ["Alla partenza {A} inciampa in un gradino invisibile: ora ha una riga sulla fronte."]
      },
      tempesta: {
        ok: ["La tempesta non trova la nave, si stufa e va a piovere altrove: {A} stende i calzini al sole.",
          "Le onde cercano una nave da colpire: quella di {A} non si vede, e loro si rompono sullo scoglio."],
        perde: ["Un'ondata sposta la nave invisibile e {A} non la trova più: si continua in zattera."],
        ferito: ["Nella tempesta {A} non vede l'albero della nave invisibile e ci sbatte: naso a patata."],
        male: ["La nave invisibile si perde in un porto di città: {A} si trasferisce lì, con il cinema sotto casa."]
      } },
    "Fortezza Galleggiante": { tag: "",
      partenza: {
        ok: ["La folla vuole salire: {A} alza il ponte levatoio e sventola il fazzoletto da una torre, come in cartolina.",
          "La bocca del porto è stretta: {A} ritira il ponte levatoio e la fortezza passa di misura."],
        perde: ["La fortezza è troppo pesante e sprofonda nel fango del porto: {A} parte in barchetta."],
        ferito: ["Il ponte levatoio si chiude sul piede di {A}, che da ora cammina sul tallone."]
      },
      tempesta: {
        ok: ["L'onda si schianta sulle mura e torna indietro: {A} continua a bere la tisana sul bastione.",
          "Il vento urla: {A} chiude la saracinesca, abbassa le tapparelle delle feritoie e aspetta al caldo."],
        perde: ["L'acqua riempie il fossato, poi il cortile, poi le torri: {A} galleggia via su una porta."],
        ferito: ["Il tuono rimbomba nella torre: {A} sente tre volte ogni parola e si tappa le orecchie."],
        male: ["La tempesta incastra la fortezza su una spiaggia: {A} ne fa un albergo e non riparte più."]
      } },
    "Galea dell'Imperatore": { tag: "r",
      partenza: {
        ok: ["Folla sul molo: dalla galea suonano le trombe d'oro, tutti si inchinano e {A} passa sul velluto.",
          "Il guardiano vuole il biglietto: {A} indica il trono di bordo e lui apre il porto con la riverenza."],
        perde: ["L'imperatore si affaccia al molo in pigiama e rivuole la galea: {A} prosegue su una panca."],
        ferito: ["Le trombe imperiali suonano in faccia a {A} per salutare la partenza: orecchie che ronzano fino al largo."]
      },
      tempesta: {
        ok: ["I rematori si spaventano per l'onda: {A} batte il tamburo d'oro, i remi vanno a tempo e la galea passa.",
          "La pioggia riempie il ponte: {A} apre il baldacchino di seta e governa senza una goccia addosso."],
        perde: ["Il peso di tutto l'oro fa abbassare la galea sotto le onde: {A} galleggia su un cuscino di broccato."],
        ferito: ["La corona imperiale scivola in testa a {A} fino al naso: ha il segno rosso come un paio di occhiali."],
        male: ["La tempesta spinge la galea in un regno senza re: {A} si prende il trono e il tesoro lo cerchino altri."]
      } },
    "Nave Costruita dalle Sirene": { tag: "",
      partenza: {
        ok: ["La folla sbarra il molo: {A} soffia nella conchiglia delle sirene e tutti si scansano incantati.",
          "Gli ormeggi sono annodati: la nave di madreperla canta la nota giusta e {A} vede i nodi sciogliersi."],
        perde: ["Le sirene mandano il conto dei lavori e si riprendono la nave: {A} parte su un tronco."],
        ferito: ["Il canto della nave è troppo bello: {A} canta in coro fino a perdere la voce."]
      },
      tempesta: {
        ok: ["Onde furiose: la nave di perle intona un motivetto, il mare si mette a dondolare e {A} fila via.",
          "Il vento strappa di qua e di là: {A} liscia la vela col pettine delle sirene e quella torna a tirare."],
        perde: ["Le sirene chiamano la nave a casa per cena: si immerge e {A} resta a galla su un'ostrica."],
        ferito: ["Il vento scrolla le perle dall'albero: piovono biglie e {A} ha la testa piena di bozzi."],
        male: ["La nave porta {A} a un concorso di canto in fondo alla baia: entra in giuria e non riparte."]
      } },
    "Nave Guidata da un Robot": { tag: "",
      partenza: {
        ok: ["La folla è un muro: il robot al timone dice «permesso» con la voce da stazione e {A} passa in mezzo.",
          "Un ormeggio non si slega: il robot allunga il braccio, lo scioglie e riceve da {A} una goccia d'olio."],
        perde: ["Il robot inserisce la retromarcia e sfonda il molo: la nave si apre, {A} parte su una cassetta."],
        ferito: ["Il robot fa il saluto militare senza guardare e dà una gomitata a {A}: ora ha la spalla storta."]
      },
      tempesta: {
        ok: ["Onde e fulmini: il robot calcola ogni ondata, gira il timone e {A} continua a fare colazione.",
          "Il freddo gela le mani: il robot accende la testa come un termosifone e {A} ci appoggia i guanti."],
        perde: ["L'acqua entra nei circuiti: il robot si mette a cantare, la nave va giù e {A} galleggia sulla sua testa."],
        ferito: ["Il robot, confuso dai fulmini, abbraccia {A} così forte che le costole fanno la fisarmonica."],
        male: ["Il robot imposta «casa» e la nave torna in porto: {A} trova la cena calda e non riparte."]
      } },
    "Vascello con Cento Vele": { tag: "",
      partenza: {
        ok: ["La folla chiude il passaggio: {A} stende le vele come lenzuola, tutti si scansano e si salpa.",
          "Non tira un filo di vento: con cento vele, {A} ne raccoglie un soffio per una e sguscia via."],
        perde: ["Le cento vele si gonfiano insieme e il vascello vola via: {A} fa in tempo a saltare su un gommone."],
        ferito: ["{A} aiuta a slegare tutte le vele, una a una: alla fine le braccia pendono come spaghetti."]
      },
      tempesta: {
        ok: ["Un fulmine brucia una vela: ce ne sono altre novantanove, {A} fischietta e la nave non se ne accorge.",
          "Vento pazzo: {A} apre solo la vela numero sette, piccola e furba, e la nave va dritta fino al sereno."],
        perde: ["Le cento vele si attorcigliano in un solo enorme nodo: il vascello si piega e {A} scende in barchetta."],
        ferito: ["Una vela bagnata avvolge {A} come una piadina: ne esce con le pieghe dappertutto."],
        male: ["Il vento porta il vascello a un festival di aquiloni: {A} vince il primo premio e resta lì."]
      } },
    "Nave Campione del Mondo": { tag: "",
      partenza: {
        ok: ["La folla chiede autografi: la nave campione lancia coriandoli da una coppa e {A} sfreccia via.",
          "Sul molo tutti vogliono sfidarla: la nave fa lo scatto da finale e {A} è già fuori dal porto."],
        perde: ["La nave parte troppo forte e finisce sullo scoglio del faro: {A} continua in barchetta."],
        ferito: ["{A} si mette la medaglia d'oro della nave al collo: pesa tanto che ora cammina a testa bassa."]
      },
      tempesta: {
        ok: ["Le onde sono alte: la nave che ha vinto ogni regata le prende di taglio e {A} fa il giro d'onore.",
          "Il vento prova a sorpassarla: la nave si offende, accelera e in un lampo {A} vede il sereno."],
        perde: ["La coppa d'oro gigante a prua si riempie di pioggia e tira giù la nave: {A} galleggia su un remo."],
        ferito: ["Sul podio a poppa arriva un'onda: {A} scivola e si fa un livido a forma di numero uno."],
        male: ["La tempesta spinge la nave in un'altra regata: {A} la vince, brinda con la limonata e cambia sport."]
      } },
    "Nave Illuminata a Giorno": { tag: "r",
      partenza: {
        ok: ["Nebbia di primo mattino al molo: {A} accende tutte le lampadine e le barche si fanno da parte.",
          "La banchina vuole una festa: {A} fa lampeggiare le luci a ritmo e il paese balla mentre si salpa."],
        perde: ["La nave è ancora attaccata alla presa del porto: la spina strappa la poppa e {A} prende un canotto."],
        ferito: ["{A} guarda dritto nel faro di prua e per mezz'ora vede palline verdi ovunque."]
      },
      tempesta: {
        ok: ["Buio di tempesta: {A} accende ogni lampadina, i fulmini si vergognano di fare così poca luce e vanno a casa.",
          "Mare nero: le luci chiamano i pesci lucenti, che fanno da corsia, e {A} li segue fino al sereno."],
        perde: ["La pioggia fa saltare il contatore: la nave si spegne, va giù al buio e {A} resta su una boa."],
        ferito: ["Una lampadina scoppia sopra {A} per il freddo: ora ha il ciuffo riccio da elettricità."],
        male: ["La tempesta scambia la nave per un luna park e la porta in fiera: {A} vende biglietti e non riparte."]
      } },
    "Nave col Kraken Ammaestrato": { tag: "r",
      partenza: {
        ok: ["La folla non si sposta: il kraken saluta con otto braccia, il molo si svuota e {A} salpa.",
          "Sul molo ci sono bagagli dimenticati: il kraken li riconsegna uno a uno e {A} salpa senza intralci."],
        perde: ["Il kraken vede una pescheria sul molo e ci si fionda, tirando giù la nave: {A} va a remi."],
        ferito: ["Il kraken dà a {A} un bacino d'addio al paese: ora ha la faccia piena di bolli rossi."]
      },
      tempesta: {
        ok: ["Il mare si gonfia: il kraken allarga i tentacoli sotto la chiglia e {A} naviga su un materasso.",
          "Un'onda enorme arriva di fianco: il kraken la prende con due braccia e {A} la vede tornare indietro."],
        perde: ["Il kraken si spaventa dei tuoni e si aggrappa così forte che la nave si spezza: {A} prende un'asse."],
        ferito: ["Il kraken, impaurito, stringe {A} come un peluche: ne esce con la faccia stropicciata."],
        male: ["Il kraken porta {A} in una laguna calda con le sdraio: ci si sta così bene che non si riparte."]
      } },
    "Nave Tutta a Ingranaggi": { tag: "",
      partenza: {
        ok: ["{A} gira la chiave gigante, il cucù canta a squarciagola, la folla si scansa e si salpa.",
          "Il porto è stretto: {A} tira una leva, la prua si piega di lato e la nave sguscia fuori."],
        perde: ["Un'aragosta si infila tra gli ingranaggi e li blocca: la nave resta al molo, {A} parte a remi."],
        ferito: ["La manica di {A} entra in una ruota dentata che gira: ora ha un braccio nudo e un po' di tremarella."]
      },
      tempesta: {
        ok: ["Tempesta: {A} carica la molla, il timone scatta a tempo e la nave scansa un'onda dopo l'altra.",
          "Il timone si inceppa: {A} versa l'olio delle sardine sugli ingranaggi e la nave torna a filare."],
        perde: ["La salsedine arrugginisce tutto: le ruote si fermano, la nave va giù e {A} si aggrappa a una molla."],
        ferito: ["Una molla scatta e catapulta {A} in alto: atterra col singhiozzo a cucù."],
        male: ["La tempesta porta la nave in un paese con l'orologio fermo: {A} apre bottega e resta a caricarlo."]
      } },
    "Peschereccio del Porto": { tag: "",
      partenza: {
        ok: ["I gatti del porto assediano la banchina: {A} lancia un'alice lontano e la via è libera.",
          "Il pescatore anziano urla i consigli dal molo: {A} li segue a caso ed esce senza un graffio."],
        perde: ["I gatti salgono tutti sul peschereccio, che odora troppo: affonda per le fusa e {A} va in canotto."],
        ferito: ["Un granchio rimasto nella rete saluta la partenza pizzicando il naso di {A}."]
      },
      tempesta: {
        ok: ["La rete piena di pesce fa da ancora: {A} la tiene in mare e il peschereccio non si sposta.",
          "Il vento urla: l'odore di pesce è così forte che la tempesta gira al largo e {A} sorride."],
        perde: ["Un gabbiano scippa il timone di mano a {A}: il peschereccio finisce dritto sugli scogli."],
        ferito: ["Un'acciuga volante si infila nel colletto di {A}, che ora profuma di mercato."],
        male: ["Il peschereccio porta {A} dritto al mercato del pesce: urla i prezzi e non smette più."]
      } },
    "Traghetto delle Otto e Mezza": { tag: "r",
      partenza: {
        ok: ["Sono le otto e mezza: {A} suona, chi è in ritardo corre e il traghetto parte al minuto giusto.",
          "Il molo è un ingorgo di pendolari: {A} chiede i biglietti e la folla si mette subito in fila."],
        perde: ["{A} sbaglia orario: il capitano vero arriva alle otto e mezza e si riprende il traghetto."],
        ferito: ["La rampa si chiude mentre {A} fa ciao: ora ha un piede lungo il doppio."]
      },
      tempesta: {
        ok: ["Il mare si gonfia, ma il traghetto passa di lì ogni mattina: {A} conosce ogni buca e la scansa.",
          "Burrasca: l'altoparlante dice di reggersi ai corrimano, {A} si regge e l'onda passa sotto."],
        perde: ["Il traghetto sciopera per maltempo: si ferma in mezzo al mare e {A} continua su un gommone."],
        ferito: ["La macchinetta del caffè sputa tutto addosso a {A}: ora ha baffi marroni e il singhiozzo."],
        male: ["La burrasca fa saltare l'orario: il traghetto riporta {A} a casa per cena. ¦ Pantofole e addio gara."]
      } },
    "Nave da Crociera con gli Animatori": { tag: "r",
      partenza: {
        ok: ["Il molo è immobile: gli animatori lanciano il ballo di gruppo, tutti si spostano a tempo e {A} passa.",
          "Il guardiano vuole i documenti: un animatore lo coinvolge nella tombola e {A} salpa al secondo numero."],
        perde: ["Gli animatori fanno il tiro alla fune con l'ancora e vincono: {A} non parte più dal porto."],
        ferito: ["{A} finisce nel trenino di bordo per venti giri: ora ha il fiatone e le orecchie rosse."]
      },
      tempesta: {
        ok: ["La nave balla: gli animatori la chiamano «lezione di limbo» e {A} passa sotto l'onda ridendo.",
          "La ciurma ha paura: l'animatore urla «mani in alto!», tutti alzano le mani e {A} fa la ola."],
        perde: ["L'onda entra in piscina e la piscina entra ovunque: la nave si corica e {A} galleggia su un materassino."],
        ferito: ["L'acquagym in piena burrasca: {A} segue l'animatore e si stira il polpaccio."],
        male: ["La nave arriva in un villaggio turistico: {A} si iscrive a tutti i corsi e non ha più un minuto per partire."]
      } },
    "Chiatta del Carbone": { tag: "",
      partenza: {
        ok: ["Il molo è pieno di vestiti eleganti: {A} scrolla il carbone, sale una nuvola nera e tutti scappano.",
          "Ispezione del carico: {A} apre la stiva e il guardiano, in giacca bianca, preferisce di no."],
        perde: ["{A} carica un sacco di troppo: la chiatta sprofonda al molo e spunta solo la bandierina."],
        ferito: ["{A} inciampa nel carbone salpando e ha la faccia così nera che non si riconosce."]
      },
      tempesta: {
        ok: ["Il mare è furioso, ma la chiatta è pesante e piatta: {A} siede sul carbone e nemmeno si muove.",
          "Gelo e buio: {A} accende un mucchietto di carbone sul ponte e la ciurma balla attorno al fuoco."],
        perde: ["La pioggia bagna il carbone, che pesa il doppio: la chiatta va giù e {A} resta su una tavola."],
        ferito: ["La polvere di carbone si mischia alla pioggia: {A} si ritrova le sopracciglia a pennarello."],
        male: ["Un'ondata spinge la chiatta a una grande grigliata: {A} apre il banco del carbone e resta lì."]
      } },
    "Barcone dei Fuochi d'Artificio": { tag: "r",
      partenza: {
        ok: ["{A} accende un razzetto di prova: il porto crede sia festa, fa largo e il barcone esce da star.",
          "Un capitano rivale taglia la strada: {A} gli fa scoppiare una girandola sotto il naso e lui frena."],
        perde: ["Un mozzicone di stoppino va sulla cassa sbagliata: il barcone parte per il cielo, {A} per il mare."],
        ferito: ["{A} accende la miccia troppo vicino: ora ha le sopracciglia a punto interrogativo."]
      },
      tempesta: {
        ok: ["Buio totale: {A} spara un razzo verde, vede lo scoglio e sterza in tempo.",
          "Il temporale tuona: {A} risponde con i fuochi più grossi e il cielo, ammutolito, smette."],
        perde: ["Un fulmine accende tutti i razzi insieme: il barcone decolla a festa e {A} finisce a mollo."],
        ferito: ["Un petardo bagnato scoppia in ritardo dietro {A}, che ora salta a ogni tuono."],
        male: ["Un fulmine accende i fuochi e un paese intero applaude: {A} firma per la festa del patrono e lascia la gara."]
      } },
    "Nave del Circo": { tag: "r",
      partenza: {
        ok: ["La nave è bloccata dalla folla: {A} fa uscire il cannone umano e tutti corrono a guardare di là.",
          "Gli ormeggi sono annodati: la trapezista li scioglie in volo e {A} saluta col cappello a cilindro."],
        perde: ["Il tendone si gonfia come una mongolfiera e porta via il ponte: {A} scende sul molo coi clown."],
        ferito: ["La torta del clown era per la folla e finisce in faccia a {A}: panna nelle orecchie."]
      },
      tempesta: {
        ok: ["La nave si inclina: l'equilibrista cammina col bastone, {A} copia i passi e il ponte torna dritto.",
          "Il vento tira via la vela: l'elefante soffia dalla proboscide e {A} fila fuori dal temporale."],
        perde: ["L'elefante ha paura dei tuoni e si siede a prua: la nave va sotto e {A} sale su un pallone."],
        ferito: ["Un'ondata lancia {A} nella rete dei trapezisti: ci rimbalza venti volte e ha la nausea."],
        male: ["La burrasca porta il circo in una piazza: {A} fa un numero coi gabbiani, piace e si ferma lì."]
      } },
    "Nave dei Formaggi": { tag: "",
      partenza: {
        ok: ["La folla blocca il molo: {A} apre la stiva, l'odore di gorgonzola fa il vuoto e si salpa.",
          "Il guardiano dei moli ha fame: {A} gli regala una scaglia di parmigiano e lui alza la sbarra."],
        perde: ["I topi del porto rosicchiano il carico e pure la nave: {A} la vede andar giù a forma di gruviera."],
        ferito: ["Una forma rotola giù per il ponte sul piede di {A}, che ora zoppica a passo di mozzarella."]
      },
      tempesta: {
        ok: ["L'acqua entra da un buco: {A} ci infila una fetta di pecorino stagionato, che tiene come un tappo di ferro.",
          "Il temporale si avvicina: {A} accende una fonduta calda e la ciurma mangia finché torna il sereno."],
        perde: ["Le forme di formaggio rotolano tutte a sinistra: ribaltone, e {A} naviga su mezza forma."],
        ferito: ["La burrasca stappa un vaso di stracchino in faccia a {A}: occhiali di crema."],
        male: ["La tempesta porta la nave a una sagra: {A} vince il premio della forma più grossa e apre il banco."]
      } },
    "Battello Turistico con la Guida": { tag: "r",
      partenza: {
        ok: ["La guida dice «alla vostra destra i gelati»: il molo si svuota e {A} salpa.",
          "Uno scoglio in vista: la guida lo annuncia nelle cuffie e {A} gira il timone in tempo. ¦ Foto!"],
        perde: ["Il biglietto era andata e ritorno: la guida riporta il battello al porto e {A} scende a piedi."],
        ferito: ["La guida urla nel microfono accanto a {A}, che ora sente solo «alla vostra sinistra»."]
      },
      tempesta: {
        ok: ["Arriva l'onda: la guida racconta che è del Settecento, l'onda si mette in posa e {A} passa di lato.",
          "Turisti in panico: {A} annuncia al microfono «effetto incluso nel prezzo», e tutti applaudono."],
        perde: ["Tutti i turisti corrono a fotografare il fulmine da un lato: ribaltone, e {A} finisce in scialuppa."],
        ferito: ["La guida spiega le nuvole per due ore e {A} ha la testa che gira come un ventilatore."],
        male: ["Diluvia e il giro turistico finisce al museo: {A} si addormenta su una poltrona e ora è in mostra."]
      } },
    "Vaporetto di Venezia": { tag: "",
      partenza: {
        ok: ["Turisti ovunque: {A} grida «si scende, c'è il gelato!» e il molo si libera in un attimo.",
          "Una barca blocca l'uscita: {A} grida «permesso, c'è gente che lavora!» e il vaporetto passa."],
        perde: ["{A} si attiene all'orario e fa tutte le fermate: benzina finita in pieno porto."],
        ferito: ["Un piccione salito a bordo lascia un ricordino sul cappello di {A}."]
      },
      tempesta: {
        ok: ["L'acqua alta non fa paura: {A} tira fuori gli stivaloni e guida il vaporetto come a San Marco.",
          "Onde grosse: il vaporetto è basso e paziente, si ferma a ogni onda e {A} riparte dopo."],
        perde: ["Il vaporetto aspetta la coincidenza in piena burrasca: un'onda lo porta giù e {A} resta su una boa."],
        ferito: ["Una folata incolla il biglietto sul viso di {A}, che resta col timbro sulla fronte."],
        male: ["La corrente riporta il vaporetto a Venezia: {A} vede piazza San Marco e scende. ¦ Fine corsa."]
      } },
    "Barca a Vela del Nonno": { tag: "",
      partenza: {
        ok: ["Il porto è pieno di barchette nuove: {A} suona la campanella del nonno e tutti fanno largo.",
          "La vela si inceppa: il nonno ha lasciato un biglietto sull'albero, {A} legge «tira piano» e parte."],
        perde: ["Il nonno arriva sul molo in vestaglia e rivuole la barca: {A} non ha il coraggio di dire di no."],
        ferito: ["Il nonno fa partire la barca col suo vecchio trucco: il boma sbatte sulla fronte di {A}."]
      },
      tempesta: {
        ok: ["Nel cassetto c'è la cerata del nonno, con le caramelle in tasca: {A} si sente a casa e tiene la rotta.",
          "La burrasca fa la voce grossa, ma il vecchio legno ne ha viste cento: {A} si lascia portare."],
        perde: ["Un'onda spacca in due la barca del nonno: {A} riesce a salvare solo il cappello di paglia."],
        ferito: ["La pipa del nonno vola dal cassetto e finisce in bocca a {A}: tossisce a sbuffi di vapore."],
        male: ["La barca del nonno gira da sola verso il suo bar preferito: {A} si ferma a giocare a carte coi vecchi."]
      } },
    "Nave delle Banane": { tag: "",
      partenza: {
        ok: ["Il molo è pieno: {A} lancia banane di qua e di là, la folla si butta a prenderle e il passaggio è libero.",
          "Una scimmia intralcia l'ormeggio: {A} le dà un casco intero e lei scioglie il nodo da sola."],
        perde: ["Le scimmie del porto salgono tutte per la merenda: la nave affonda col peso e {A} scende a terra."],
        ferito: ["{A} scivola sulla prima buccia: ora ha un livido a forma di banana sul sedere."]
      },
      tempesta: {
        ok: ["La burrasca sbatte la nave: {A} mette le bucce in fila sul ponte e le onde scivolano giù senza entrare.",
          "La ciurma ha finito le forze: {A} distribuisce banane, tutti riprendono i remi e si passa il temporale."],
        perde: ["Le banane maturano tutte insieme: la nave si ammorbidisce, va giù e {A} galleggia su un casco."],
        ferito: ["Il vento tira banane mature in faccia a {A}: ora ha un baffo di poltiglia che non va via."],
        male: ["L'onda porta la nave sull'isola delle scimmie: vedono le banane e danno a {A} un trono di foglie."]
      } },
    "Nave Ristorante": { tag: "",
      partenza: {
        ok: ["È ora di pranzo: {A} suona la campana, tutti a tavola e la nave salpa senza nessuno sul molo.",
          "Arriva l'ispettore: {A} gli porta le lasagne e lui firma il permesso con la forchetta."],
        perde: ["Un cliente non vuole alzarsi e lega il tavolo al molo: la nave resta lì e {A} parte a remi."],
        ferito: ["Un cameriere inciampa e lancia la zuppa: {A} ha il basilico in testa e odora di minestrone."]
      },
      tempesta: {
        ok: ["La nave balla e i piatti volano: {A} li prende al volo, i camerieri applaudono e si mangia lo stesso.",
          "L'onda entra in cucina: {A} ci butta la pasta, ed è già salata al punto giusto. ¦ Si cena."],
        perde: ["Mille piatti scivolano tutti a poppa: la nave affonda col menù e {A} si salva su un vassoio."],
        ferito: ["Il carrello dei dolci travolge {A}, che per il resto del viaggio porta la panna sulle sopracciglia."],
        male: ["L'onda porta la cucina su una spiaggia piena di clienti: {A} resta a fare le pizze. ¦ Coperto incluso."]
      } },
    "Nave Teatro": { tag: "r",
      partenza: {
        ok: ["Il porto protesta per il ritardo: {A} apre il sipario, recita un monologo e tutti si siedono incantati.",
          "Il capitano del porto chiede il biglietto: {A} gli offre il posto in prima fila e lui fa passare."],
        perde: ["{A} concede il bis: tutto il pubblico sale a bordo e la nave teatro affonda tra gli applausi."],
        ferito: ["Il sipario si chiude in faccia a {A} durante il saluto: ora ha la riga del velluto sul naso."]
      },
      tempesta: {
        ok: ["Onde e lampi: {A} li dirige come effetti speciali e la tempesta, che vuole la parte, si calma.",
          "Il vento urla: {A} issa il fondale col cielo azzurro davanti alla prua e la nave ci entra dentro."],
        perde: ["Il vento gonfia il sipario e la nave decolla: {A} atterra su una botte, il palco no."],
        ferito: ["Un riflettore oscilla e abbaglia {A}, che ora vede pallini viola."],
        male: ["La tempesta porta la nave a un festival: {A} vince il premio e va in tournée per sempre."]
      } },
    "Nave Carica di Materassi": { tag: "",
      partenza: {
        ok: ["La nave va dritta sul molo: i materassi fanno boing, niente danni, e {A} rimbalza fuori dal porto.",
          "La folla vuole un saluto: {A} fa una capriola sui materassi e il molo applaude."],
        perde: ["{A} si addormenta durante la manovra: la nave va in secca e il mercato se la porta via coi materassi."],
        ferito: ["{A} salta sui materassi per festeggiare la partenza e trova una molla: fondoschiena a spirale."]
      },
      tempesta: {
        ok: ["L'onda scaraventa {A} da un lato all'altro: ogni volta c'è un materasso e nemmeno un livido.",
          "Fulmini e vento: {A} si tira un materasso sopra la testa, come sotto il piumone, e dorme fino al sole."],
        perde: ["I materassi si inzuppano e pesano come il piombo: la nave va giù e {A} galleggia su un cuscino."],
        ferito: ["Una federa si apre nel vento: {A} si ritrova con le piume in bocca e tossisce come un pollo."],
        male: ["La nave si incaglia davanti a un albergo: {A} consegna i materassi, ne tiene uno e non si alza più."]
      } },
    "Nave Verniciata a Metà": { tag: "",
      partenza: {
        ok: ["I curiosi si chiedono di che colore è: mentre girano attorno per guardare, {A} esce dal porto.",
          "Il guardiano cerca una nave rossa: {A} gli mostra il lato blu e passa senza storie."],
        perde: ["Il pittore torna a finire il lavoro, si porta via la nave in cantiere e {A} resta col secchio."],
        ferito: ["{A} si appoggia al lato fresco di vernice: metà faccia rossa e metà pulita."]
      },
      tempesta: {
        ok: ["{A} gira la nave mostrando all'onda il lato verniciato, che non lascia entrare una goccia.",
          "Il lampo non capisce se la nave va o viene: mira il lato sbagliato e {A} si fa una risata."],
        perde: ["L'acqua entra dal lato senza vernice: la nave beve a sorsate e {A} galleggia sul barattolo."],
        ferito: ["La pioggia scioglie la vernice sul capo di {A}: capelli blu, di quelli che durano."],
        male: ["La burrasca porta la nave nel cortile di un imbianchino: {A} lo aiuta a finire e si ferma a lavorare."]
      } },
    "Barca da Canottaggio": { tag: "",
      partenza: {
        ok: ["Il porto è pieno: la barca è lunga e sottile, {A} grida «op!» e si infila tra due mercantili.",
          "Dal molo urlano «forza!»: i remi vanno a tempo col coro e {A} esce prima che finisca la canzone."],
        perde: ["La barca è lunghissima e il porto ha una curva: si spezza a metà e {A} continua su un gozzo."],
        ferito: ["{A} urla «op» per tutta la partenza e ora ha la voce di un palloncino sgonfio."]
      },
      tempesta: {
        ok: ["Il vento ruggisce: {A} dà il ritmo, i remi battono insieme e la barca taglia l'onda come un coltello.",
          "La pioggia allaga la barca: {A} trasforma i remi in cucchiaioni e la svuota a ritmo di marcetta."],
        perde: ["L'onda prende i remi uno per uno, come stuzzicadenti: {A} lascia la barca e sale su una boa."],
        ferito: ["Un remo scatta nel vento e becca {A}: ora ha il naso rosso come un pomodoro."],
        male: ["La barca prende la corrente e porta {A} alle Olimpiadi, dritto sul podio. ¦ Non torna."]
      } },
    "Nave col Timone al Contrario": { tag: "",
      partenza: {
        ok: ["Gira a destra, va a sinistra: {A} mira dritto contro il molo e la nave esce perfetta dal porto.",
          "Il porto è affollato: {A} urla «a destra!», sterza a sinistra e tutti si spostano dal lato giusto."],
        perde: ["{A} sbaglia un comando al contrario del contrario: la nave va dritta nel faro e resta lì."],
        ferito: ["A forza di ragionare al rovescio, {A} si infila le scarpe al contrario e cammina come un papero."]
      },
      tempesta: {
        ok: ["Il vento spinge a est: {A} sterza verso est, la nave va a ovest e la burrasca resta indietro.",
          "L'onda arriva: {A} le va addosso col timone, la nave scappa all'opposto e la schiva."],
        perde: ["{A} sterza per evitare lo scoglio e la nave, fedele, ci va dritta: si spezza in due."],
        ferito: ["Il timone gira all'indietro e rotea {A} come una girandola: giramento di testa doppio."],
        male: ["Il timone capisce tutto a rovescio e riporta {A} a casa: la mamma ha già apparecchiato."]
      } },
    "Nave con Una Vela Sola": { tag: "",
      partenza: {
        ok: ["Il porto è un labirinto di alberi: con una vela sola {A} gira stretto e passa dove gli altri no.",
          "La banda saluta: {A} dipinge un faccione sulla vela, che sorride e trascina la nave fuori dal porto."],
        perde: ["{A} usa l'unica vela come tovaglia per salutare la folla: vola via e la nave torna in porto."],
        ferito: ["L'unica vela si apre di colpo e schiaffeggia {A}: una guancia rossa e l'altra no."]
      },
      tempesta: {
        ok: ["Il vento strappa le vele degli altri: {A} ne ha una sola, la tiene stretta e va avanti dritto.",
          "Quando il temporale gira, {A} gira l'unica vela in due mosse e la burrasca resta alle spalle."],
        perde: ["L'unica vela vola in cielo col vento: la nave si ferma e {A} rema via su una botte."],
        ferito: ["La corda dell'unica vela scappa di mano: le dita di {A} restano rosse come würstel."],
        male: ["La vela si apre come un paracadute e posa {A} in un prato con le pecore: e chi riparte più?"]
      } },
    "Nave Fatta di Barili": { tag: "",
      partenza: {
        ok: ["Il molo è un muro di barche: i barili rotolano di fianco, spingono e {A} passa come su un tapis roulant.",
          "Il guardiano bussa su un barile per controllare il carico: è vuoto, fa toc, e {A} passa."],
        perde: ["Si slega la corda: i barili rotolano ognuno per conto suo e {A} corre sopra fino al molo."],
        ferito: ["{A} batte la testa su un barile salendo e ha l'eco nelle orecchie."]
      },
      tempesta: {
        ok: ["I barili pieni d'aria rimbalzano sulle onde: {A} fa le capriole in cima e non scende mai.",
          "L'onda arriva di lato: la nave di barili si piega a fisarmonica, la lascia passare e {A} ride."],
        perde: ["Un barile salta come un tappo, poi un altro: la nave si sfa e {A} resta su quello di limonata."],
        ferito: ["Un barile di succo si stappa nel rollio: {A} esce con le sopracciglia appiccicose di limone."],
        male: ["La tempesta porta i barili a una festa di paese: {A} vende limonata al banco e non riparte."]
      } },
    "Zattera con la Vela": { tag: "",
      partenza: {
        ok: ["Qualcuno ride della zattera: {A} issa il lenzuolo, un soffio la spinge fuori e chi ride resta a terra.",
          "L'uscita del porto è stretta: {A} stacca un tronco, passa di taglio e lo riaggancia dopo."],
        perde: ["{A} slega la corda sbagliata, quella che tiene i tronchi: la zattera si apre come un ventaglio."],
        ferito: ["{A} stringe il nodo dei tronchi e ci annoda anche il pollice: ora saluta con un pezzo di legno."]
      },
      tempesta: {
        ok: ["La zattera non ha fianchi: l'onda passa sopra e sotto, e {A} la attraversa abbracciando l'albero.",
          "Il vento vuole la vela: {A} la usa da tenda, ci si ripara sotto e la zattera scivola sulla cresta."],
        perde: ["Le corde si sciolgono e ogni tronco va per la sua strada: {A} sceglie il più simpatico."],
        ferito: ["Un tronco si stacca e rimbalza sul piede di {A}, che ora cammina come un pinguino."],
        male: ["La vela fa da paracadute e porta {A} su un atollo con amaca: non si muove più da lì."]
      } },
    "Barca col Fondo di Vetro": { tag: "",
      partenza: {
        ok: ["{A} vede sotto il vetro un'ancora dimenticata sul fondo: la schiva e le altre barche no.",
          "La folla sul molo vuole guardare i pesci: {A} fa salire tutti, poi li scarica al largo, felici."],
        perde: ["{A} lascia cadere il binocolo sul vetro: crack, e la barca si riempie tra le risate dei pesci."],
        ferito: ["{A} si sdraia a guardare una medusa dal vetro e si prende il torcicollo."]
      },
      tempesta: {
        ok: ["Sotto il vetro {A} vede un banco di pesci che fugge dalle onde: gli va dietro, fino al sereno.",
          "La burrasca è sopra, ma sotto è tutto calmo: {A} guida guardando gli scogli e li evita uno per uno."],
        perde: ["Un fulmine fa la crepa e il vetro si apre come una finestra: {A} galleggia sul bordo."],
        ferito: ["L'onda spiaccica {A} contro il vetro: ora ha il naso a ventosa."],
        male: ["La barca si ferma sopra una barriera piena di colori: {A} resta a guardare i pesci, altro che gara."]
      } },
    "Nave Postale": { tag: "",
      partenza: {
        ok: ["La folla sul molo litiga: {A} annuncia la posta, tutti cercano la propria lettera e il passaggio è libero.",
          "Un guardiano chiede i documenti: {A} mette un francobollo sul parapetto e la nave passa come pacco."],
        perde: ["La nave postale parte senza timbro: l'ufficio la richiama in porto e {A} scende in fila allo sportello."],
        ferito: ["{A} timbra l'ultima cartolina senza guardare: adesso in fronte c'è scritto «URGENTE»."]
      },
      tempesta: {
        ok: ["La posta arriva con ogni tempo: {A} legge l'indirizzo, punta la prua e il mare si fa da parte.",
          "La barca fa acqua: {A} tappa le fessure coi francobolli e le cartoline della zia fanno il resto."],
        perde: ["I sacchi di posta rotolano tutti a poppa: la nave affonda e {A} galleggia su un pacco."],
        ferito: ["Il vento sparpaglia le lettere: una bolletta si incolla sul naso di {A} e non si stacca."],
        male: ["La burrasca porta la nave in un paese senza posta: {A} prende la borsa e comincia il giro delle case."]
      } },
    "Barca dei Pompieri": { tag: "r",
      partenza: {
        ok: ["Il molo è intasato: {A} accende la sirena e il porto si apre come davanti a un incendio.",
          "Le barchette non si muovono: {A} le spinge via con un getto leggero, a mo' di idrante da giardino."],
        perde: ["Suona l'allarme: un gatto su un albero! I pompieri veri si riprendono la barca e lasciano {A} a terra."],
        ferito: ["{A} apre l'idrante per salutare, il getto torna indietro: ora ha il naso rosso e le ciabatte piene."]
      },
      tempesta: {
        ok: ["La barca fa acqua: {A} gira la pompa al contrario e la butta fuori più veloce di quanto entri.",
          "L'onda arriva: {A} spara il getto dell'idrante e l'onda si ferma, offesa, a pettinarsi."],
        perde: ["Un fulmine accende sirena e idrante: la barca di {A} gira come una girandola e va a fondo."],
        ferito: ["La manichetta si ribella e frusta {A} sul fondoschiena: segno a serpente."],
        male: ["La tempesta riporta la barca in caserma: {A} si arruola nei pompieri, casco compreso."]
      } },
    "Barca Drago coi Tamburi": { tag: "r",
      partenza: {
        ok: ["{A} fa rullare i tamburi: la banchina si mette a marciare a tempo e il passaggio si apre.",
          "Una boa intralcia: la testa di drago la prende col muso a ritmo, e {A} la vede volare via."],
        perde: ["I tamburi svegliano il capo del porto, che confisca la barca drago: {A} prende un canotto."],
        ferito: ["{A} si siede troppo vicino ai tamburi e da allora fa «bum bum» ogni volta che parla."]
      },
      tempesta: {
        ok: ["I tuoni coprono tutto: {A} batte il tamburo più forte, i tuoni si offendono e restano indietro.",
          "Onde a raffica: ai colpi di tamburo {A} rema a tempo e la barca drago le salta come ostacoli."],
        perde: ["La testa di drago sfida l'onda più grossa e sparisce sotto: {A} galleggia su un tamburo."],
        ferito: ["Il tamburo rimbalza sull'onda e ricade sul berretto di {A}: ora è a forma di frittella."],
        male: ["I tamburi portano la barca a una sagra: {A} resta a suonare coi percussionisti del paese."]
      } },
    "Nave Ospedale in Pensione": { tag: "",
      partenza: {
        ok: ["Un marinaio sul molo si sente male per la commozione: {A} gli porta un brodino e lui fa strada.",
          "Il porto è pieno: {A} suona la sirena di quando lavorava e tutti si scansano senza fare domande."],
        perde: ["La guardia medica del porto vuole la nave per i turni: se la tiene e {A} va su una zattera."],
        ferito: ["{A} prova il lettino con le ruote sul ponte in discesa: arriva a prua prima della nave, col naso."]
      },
      tempesta: {
        ok: ["La nave ne ha viste di peggio: {A} trova la coperta calda nell'armadietto e la ciurma non trema.",
          "Mal di mare a tutti: {A} distribuisce le caramelle allo zenzero della corsia e tutti si rialzano."],
        perde: ["La nave è anziana: al primo fulmine si spegne e va giù piano, mentre {A} galleggia su una barella."],
        ferito: ["{A} scivola sul pavimento lucido in pieno rollio e batte il mento sull'asta della flebo."],
        male: ["La tempesta porta la nave alle terme: {A} prova i fanghi e disdice la caccia al tesoro."]
      } },
    "Barca del Mercato Galleggiante": { tag: "",
      partenza: {
        ok: ["Il porto è fermo: {A} urla «tre meloni, un prezzo!», le barche corrono al banco e si passa.",
          "Un gabbiano ruba l'insalata: tutto il molo lo insegue a mestolate e {A} salpa in santa pace."],
        perde: ["Le massaie comprano tutto, anche le assi della barca: {A} si ritrova a mollo con lo scontrino."],
        ferito: ["Un'anguria rotola dal banco sul piede di {A}, che da lì in poi saltella."]
      },
      tempesta: {
        ok: ["Il mare sballotta la barca: {A} mette le angurie da un lato, le zucche dall'altro, e resta in pari.",
          "La ciurma trema: {A} taglia meloni per tutti e, a bocca piena, la paura passa prima del temporale."],
        perde: ["Un'ondata capovolge il banco intero: la barca va giù e {A} naviga su una cassetta di limoni."],
        ferito: ["Il vento tira in faccia a {A} un cavolfiore intero: ora ha il naso a forma di cavolfiore."],
        male: ["La tempesta spinge la barca fino a una piazza di paese: {A} apre il banco del sabato e si ferma lì."]
      } },
    "Nave Comprata all'Asta": { tag: "",
      partenza: {
        ok: ["La folla vuole rilanciare sulla nave: {A} batte il martelletto e grida «venduto!», poi scappa al largo.",
          "Il guardiano chiede i documenti: {A} mostra la ricevuta dell'asta, col timbro, e passa."],
        perde: ["Alla partenza salta fuori il vecchio padrone: la nave non era in vendita. {A} riparte su un canotto."],
        ferito: ["In una cassa del vecchio padrone c'è una molla a sorpresa: colpisce {A} sul mento."]
      },
      tempesta: {
        ok: ["Nella stiva c'è il lotto 14, cento ombrelli: {A} li apre tutti e la pioggia resta fuori.",
          "La nave ha un baule di «oggetti vari»: {A} trova un parafulmine e lo pianta in cima."],
        perde: ["Il contratto diceva «solo bel tempo»: al primo tuono la nave si apre in due e {A} resta col foglio."],
        ferito: ["Un busto di marmo comprato insieme alla nave rotola sul piede di {A}: dito gonfio."],
        male: ["La tempesta porta la nave dove c'è un'altra asta: {A} si mette a battere il martelletto e non smette."]
      } },
    "Nave con Tre Buchi Tappati": { tag: "",
      partenza: {
        ok: ["La folla si aspetta di vederla affondare: {A} pigia i tre tappi e la nave esce fischiettando.",
          "La nave va storta: {A} stura un buco a destra e lo spruzzo la raddrizza fuori dal porto."],
        perde: ["{A} dà un colpetto d'affetto al tappo più grosso: salta, e la nave va giù davanti a tutti."],
        ferito: ["{A} tappa un buco col naso durante la partenza e ora ha il naso a forma di sughero."]
      },
      tempesta: {
        ok: ["Saltano due tappi: {A} ci ficca due focacce rafferme, che gonfiandosi chiudono meglio di prima.",
          "L'onda entra da un buco: la forza dell'acqua la butta fuori dall'altro, e {A} si gode la fontana."],
        perde: ["Saltano tutti e tre i tappi insieme e {A} non ha abbastanza mani: la nave va sotto."],
        ferito: ["Un tappo salta come da una bottiglia e colpisce la fronte di {A}: ora c'è un bernoccolo tondo."],
        male: ["In piena burrasca {A} si siede sul buco: è un idromassaggio, e da lì non si alza più."]
      } },
    "Faro Galleggiante": { tag: "",
      partenza: {
        ok: ["Il faro si accende in pieno giorno: le barchette, abbagliate, si fanno da parte e {A} salpa.",
          "Il porto è un groviglio di barche: {A} guarda dall'alto della lanterna e sceglie la corsia libera."],
        perde: ["Il guardiano del porto rivuole il suo faro: {A} scende e continua su un remo e una tinozza."],
        ferito: ["{A} sale i duecento gradini per salutare tutti e arriva in cima col fiatone e le ginocchia molli."]
      },
      tempesta: {
        ok: ["Buio pesto: {A} accende la lampada, vede gli scogli uno a uno e sfila in mezzo.",
          "Onde alte: il faro non si piega, {A} sta in cima alla lanterna e le guarda passare sotto."],
        perde: ["Il faro pencola troppo e finisce disteso in mare: {A} si salva sulla lampadina."],
        ferito: ["{A} guarda la lampada del faro e ci vede a chiazze: ora saluta le boe credendole amiche."],
        male: ["Il faro si pianta in mezzo al mare: {A} resta a badare alla luce, ed è la vita che voleva."]
      } },
    "Nave Rubata Stamattina": { tag: "",
      partenza: {
        ok: ["Il vero padrone arriva sul molo urlando: {A} si mette a lavare i vetri e salpa fischiettando.",
          "Il guardiano chiede di chi è la nave: {A} risponde «di un amico» e taglia l'ormeggio."],
        perde: ["Il padrone arriva col portachiavi, fa bip e le vele si chiudono: {A} scende con la faccia innocente."],
        ferito: ["{A} scappa dal molo senza guardare le corde: inciampa e si sbuccia tutti e due i gomiti."]
      },
      tempesta: {
        ok: ["Arriva la burrasca: {A} trova nel cassetto le istruzioni del vero padrone e le segue alla lettera.",
          "Fulmini: {A} scopre che il padrone ha un parafulmine di lusso e ringrazia a voce alta."],
        perde: ["Il vento spinge la nave proprio nel porto del vero padrone, che ringrazia: {A} riparte a remi."],
        ferito: ["{A} cerca le luci e accende l'allarme antifurto: le orecchie fischiano fino a domani."],
        male: ["La tempesta riporta la nave dal padrone: {A} chiede scusa, lava il ponte e resta a cena. Caccia finita."]
      } },
    "Barca della Regata Storica": { tag: "r",
      partenza: {
        ok: ["La folla in costume applaude: {A} saluta col cappello piumato e si apre il corteo fino al mare.",
          "Il guardiano è vestito da doge: {A} fa un inchino, lui fa un inchino, e nel frattempo la barca passa."],
        perde: ["La sfilata è finita: il museo si riprende la barca storica e {A} scende con la piuma in mano."],
        ferito: ["La gorgiera del costume di {A} si impiglia in un remo: parte col collo stretto e la voce da topo."]
      },
      tempesta: {
        ok: ["I rematori in costume vogano come nel Seicento: {A} dà il ritmo col tamburello e l'onda li rispetta.",
          "Il vento vuole il cappello: {A} lo tiene, vira di colpo e il mantello rosso fa da vela."],
        perde: ["Gli intagli dorati si riempiono d'acqua come vasche: la barca va giù e {A} si salva sul gonfalone."],
        ferito: ["La pioggia stinge il costume: {A} ora ha il viso rosso, verde e giallo."],
        male: ["La tempesta spinge la barca a un corteo di carnevale: {A} sfila sul carro principale e non scende."]
      } },
    "Barca dei Gelati": { tag: "",
      partenza: {
        ok: ["{A} suona la campanella: la ressa si mette in fila ordinata al banco e libera il passaggio.",
          "Controllo al molo: {A} offre un doppio pistacchio e il guardiano saluta con la bocca piena."],
        perde: ["Tutto il paese sale per la promozione: la barca affonda e {A} galleggia su un cono di plastica."],
        ferito: ["{A} assaggia ogni gusto prima di salpare: mal di pancia alla stracciatella."]
      },
      tempesta: {
        ok: ["Il mare scuote il freezer: {A} lo usa da zavorra di ghiaccio e la barca non si ribalta più.",
          "La ciurma trema di paura: {A} distribuisce coni tra un'onda e l'altra, e tutti remano sorridendo."],
        perde: ["Un fulmine stacca la spina del freezer: la barca naufraga in un mare di crema e {A} nuota via."],
        ferito: ["Una pallina di fragola vola col vento e si piazza sull'occhio di {A}: vede tutto rosa."],
        male: ["L'onda porta la barca su una spiaggia affollatissima: {A} fa affari d'oro e non riparte."]
      } },
    "Piroscafo che Fischia": { tag: "r",
      partenza: {
        ok: ["Il piroscafo lancia un fischio tremendo: il molo salta di lato e {A} passa nel mezzo.",
          "La mamma chiama dalla banchina: {A} fischia più forte e non sente niente, che peccato."],
        perde: ["Il fischio sveglia il guardiano: per multa si tiene il piroscafo e {A} parte su una barca a remi."],
        ferito: ["{A} è accanto al fischietto quando suona: ora sente solo «fiuuu»."]
      },
      tempesta: {
        ok: ["Il vento ulula, {A} fa fischiare il piroscafo più forte: la tempesta si offende e va via.",
          "Nel buio {A} fischia: l'eco rimbalza sugli scogli e il piroscafo li evita tutti."],
        perde: ["{A} tira il fischio per un'ora: finisce tutto il vapore e il piroscafo scende sul fondo."],
        ferito: ["Il vapore bollente investe {A}, che esce con la faccia rosa e liscia come un confetto."],
        male: ["Il fischio attira le balene: {A} si mette a dirigere il traffico in mare e non riparte più."]
      } },
    "Nave Piena di Gatti": { tag: "",
      partenza: {
        ok: ["Il molo è pieno di curiosi: {A} scuote i croccantini, cento gatti accorrono e la folla fa spazio.",
          "La cima è troppo dura da slegare: i gatti la graffiano tutti insieme e {A} si ritrova al largo."],
        perde: ["Sul molo passa il carretto del pesce: i gatti scendono, portano via la nave a zampate e {A} resta lì."],
        ferito: ["In partenza si pesta una coda: il gatto scala la schiena di {A} e lascia tante righe."]
      },
      tempesta: {
        ok: ["Il mare allaga il ponte: cento gatti che odiano l'acqua lo svuotano a codate mentre {A} applaude.",
          "Il vento ulula: i gatti si ammucchiano addosso a {A}, calducci, e nessun ventaccio passa la pelliccia."],
        perde: ["Al primo tuono cento gatti saltano tutti a poppa: la nave si ribalta e {A} galleggia su una cuccia."],
        ferito: ["Un gatto spaventato si infila sul capo di {A} e non scende più: cappello di pelo con le unghie."],
        male: ["La nave approda nell'isola dei pescatori: i gatti eleggono {A} capo delle scatolette, e non si discute."]
      } },
    "Nave Tirata da un Trattore": { tag: "",
      partenza: {
        ok: ["La folla non si sposta: il trattore suona il clacson da fiera e {A} passa con la nave al traino.",
          "La nave è ferma nel fango del porto: il trattore tira, fa «brum» e {A} salpa salutando."],
        perde: ["Il contadino rivuole il trattore per la semina e si porta via pure la fune: {A} va a remi."],
        ferito: ["Il trattore sputa fumo proprio in faccia a {A}: ora ha il naso nero come una marmitta."]
      },
      tempesta: {
        ok: ["Le onde spingono indietro: il trattore mette la marcia ridotta e tira la nave di {A} come un aratro.",
          "Buio e burrasca: {A} accende i fari del trattore, trova un varco tra le onde e la nave passa."],
        perde: ["Il trattore scende in mare e affonda con le ruote grandi, tirandosi la nave: {A} resta su un sacco."],
        ferito: ["Il trattore dà uno strappo: {A} fa un volo, ricade sul ponte e attacca un singhiozzo da trattore."],
        male: ["Il trattore porta nave e {A} in campagna: si piantano zucche, e al mare non si torna più."]
      } },
    "Nave Carica di Pecore": { tag: "r",
      partenza: {
        ok: ["Folla al porto: {A} apre il recinto e il gregge passa in mezzo, lasciando un corridoio perfetto.",
          "I saluti non finiscono mai: le pecore fanno «beee» tutte insieme e {A} parte senza farsi sentire piangere."],
        perde: ["Le pecore mangiano la corda, poi la vela, poi il ponte di paglia: {A} va via su una botte."],
        ferito: ["Un montone saluta il molo con una testata al fondoschiena di {A}: da qui in poi si viaggia in piedi."]
      },
      tempesta: {
        ok: ["Freddo polare: {A} si tuffa in mezzo al gregge e governa al caldo, col naso fuori dalla lana.",
          "La nave sbanda: {A} fischia, le pecore corrono dall'altra parte e la nave si raddrizza da sola."],
        perde: ["Piove a dirotto: la lana si gonfia d'acqua, la nave va giù e {A} galleggia su un gomitolo gigante."],
        ferito: ["{A} conta le pecore nella burrasca, si addormenta sul timone e si sveglia con un solco sul mento."],
        male: ["L'onda posa la nave su una collina verdissima: {A} fa un pisolino col gregge e saluta la gara."]
      } },
    "Biblioteca Galleggiante": { tag: "",
      partenza: {
        ok: ["La folla urla sul molo: {A} alza il cartello «silenzio», tutti tacciono e si scansano in punta di piedi.",
          "Gli ormeggi sono un nodo impossibile: {A} apre il manuale dei nodi a pagina otto e salpa."],
        perde: ["Tornano trent'anni di libri in prestito: la biblioteca va a picco e {A} galleggia su un atlante."],
        ferito: ["Un'enciclopedia cade dallo scaffale in testa a {A}: ora dice le parole in ordine alfabetico."]
      },
      tempesta: {
        ok: ["L'onda bussa agli scaffali: {A} mette i dizionari più grossi da un lato e la nave sta dritta.",
          "La ciurma trema al tuono: {A} legge una fiaba col tono giusto e tutti dimenticano la burrasca."],
        perde: ["La pioggia gonfia tutti i libri come spugne: la biblioteca va giù, {A} galleggia su un romanzo grosso."],
        ferito: ["Il vento sfoglia un atlante in faccia a {A}: a furia di schiaffi di carta, ha il naso rosso."],
        male: ["La tempesta lascia la biblioteca su un faro: {A} trova una poltrona, mille gialli e ci va a vivere."]
      } },
    "Barca Pizzeria col Forno": { tag: "",
      partenza: {
        ok: ["Profumo di margherita sul molo: la folla si mette in fila per le fette e {A} salpa dal lato sgombro.",
          "Il guardiano vuole controllare: {A} gli mette in mano una pizza calda e lui dice «tutto in regola»."],
        perde: ["Il cliente ha ordinato a domicilio: la barca va da lui per consegnare e {A} continua su un gommone."],
        ferito: ["{A} si scotta il pollice tirando fuori la prima pizza: ora saluta tutti col dito in bocca."]
      },
      tempesta: {
        ok: ["Freddo e vento: {A} apre il forno, tutta la ciurma si stringe attorno e l'onda passa senza fare paura.",
          "La barca si inclina: {A} rotola la forma di parmigiano dall'altro lato e la raddrizza."],
        perde: ["L'onda entra nel forno, che sbuffa vapore e si apre: la barca va giù e {A} galleggia su una pala."],
        ferito: ["La farina vola nella burrasca: {A} ha la faccia bianca e starnutisce mozzarella."],
        male: ["La tempesta sbarca la pizzeria in un paese senza forno: {A} ci apre il locale e non riparte."]
      } },
    "Nave dell'Orchestra": { tag: "r",
      partenza: {
        ok: ["La folla è un muro: l'orchestra attacca un valzer, il molo si mette a ballare e {A} passa tra le coppie.",
          "Una barchetta dorme davanti all'uscita: {A} dà il via ai piatti, il padrone salta e si sposta."],
        perde: ["Il direttore si sbraccia troppo e ordina un fortissimo: la chiglia si crepa, {A} parte su un contrabbasso."],
        ferito: ["La tromba di bordo suona il «la» dentro l'orecchio di {A}: ora sente fischi da tutte le parti."]
      },
      tempesta: {
        ok: ["Le onde sbattono: l'orchestra suona un adagio, il mare si calma a tempo e {A} chiede il bis.",
          "I tuoni fanno i prepotenti: {A} fa rispondere dai timpani, e il temporale ammutolisce."],
        perde: ["Il pianoforte rotola a poppa e sfonda lo scafo: la nave va giù, {A} galleggia su un tamburo."],
        ferito: ["Il violinista, spinto dall'onda, pizzica il naso di {A} con l'archetto: ora è rosso a pois."],
        male: ["La burrasca porta la nave sotto un teatro: {A} dirige il concerto, poi un altro, e la gara va avanti senza."]
      } },
    "Nave Lavanderia": { tag: "",
      partenza: {
        ok: ["La folla è sudata: {A} fa partire una centrifuga gigante e il vento fresco sgombra il molo.",
          "Il molo sventola fazzoletti bagnati: {A} li raccoglie, li asciuga e li restituisce stirati. ¦ Salpiamo!"],
        perde: ["Le lavatrici partono tutte in centrifuga, la nave si scuote e si apre: {A} scappa in canotto."],
        ferito: ["{A} si siede sul ferro da stiro ancora caldo: il resto del viaggio si fa in piedi, a gambe larghe."]
      },
      tempesta: {
        ok: ["Le onde salgono: {A} versa il detersivo, il mare si riempie di schiuma e la nave ci scivola sopra.",
          "Fulmini e vento: {A} mette il programma «delicati», la nave dondola piano e il temporale si addormenta."],
        perde: ["L'oblò salta, l'acqua entra e la nave si riempie: {A} galleggia su un cesto della biancheria."],
        ferito: ["{A} finisce in centrifuga per recuperare un calzino e ne esce col mal di mare doppio."],
        male: ["La tempesta porta la nave in un paese pieno di panni sporchi: {A} apre una tintoria e resta."]
      } },
    "Barca degli Sposi": { tag: "",
      partenza: {
        ok: ["La folla lancia il riso: {A} parte sotto la pioggia bianca, con le lattine che fanno largo al molo.",
          "Una zia vuole la foto di gruppo: {A} lancia il bouquet dalla parte opposta e tutti corrono là."],
        perde: ["Gli sposi arrivano sul molo in ritardo e rivogliono la barca per il viaggio di nozze: {A} va a remi."],
        ferito: ["La torta a tre piani scivola in faccia a {A} durante la manovra: panna fin dentro le orecchie."]
      },
      tempesta: {
        ok: ["Piove sui fiori d'arancio: {A} stende il velo della sposa come tetto e non piove più su nessuno.",
          "Onde di lato: {A} stappa la gazzosa, il tappo colpisce il timone e la barca si raddrizza."],
        perde: ["La barca imbarca acqua sotto il peso dei regali: venti tostapane la portano giù, {A} galleggia su uno."],
        ferito: ["{A} pesta il velo lungo nella burrasca, ruzzola e si ritrova con un fiocco di tulle sul bernoccolo."],
        male: ["La tempesta porta la barca a un pranzo di nozze senza fine: {A} si siede e non torna più in mare."]
      } },
    "Barca della Gita Scolastica": { tag: "r",
      partenza: {
        ok: ["La banchina è affollata: {A} fa l'appello e tutti si mettono in fila per due, compresi i curiosi.",
          "Un ormeggio incastrato: trenta bambini tirano cantando e {A} non deve fare neanche uno sforzo."],
        perde: ["Un bambino ha dimenticato il panino a casa: la barca torna indietro a prenderlo, {A} parte a remi."],
        ferito: ["{A} canta a squarciagola il coro della gita venti volte: ora ha la voce da paperella."]
      },
      tempesta: {
        ok: ["Onde paurose: i bambini urlano «ancora!» e {A} si convince che è solo una giostra, e governa bene.",
          "Tuona: {A} fa giocare tutti a indovinare l'animale e, a turni finiti, è tornato il sole."],
        perde: ["Tutti si buttano da un lato a vedere il fulmine: la barca si rovescia e {A} galleggia su uno zainetto."],
        ferito: ["La maestra, in preda al panico, abbraccia {A} così forte che ora ha la schiena a fisarmonica."],
        male: ["La gita finisce al porto: {A} sale sul pullman con la classe e torna a casa, felice."]
      } },
    "Barca del Fioraio": { tag: "",
      partenza: {
        ok: ["La folla spinge: {A} regala una margherita a ciascuno e il molo si apre tra i sorrisi.",
          "La doganiera sbuffa: {A} le mette in mano un mazzo di girasoli, e il cancello si alza da solo."],
        perde: ["L'ape regina scopre i vasi: lo sciame occupa la barca e {A} scappa in canotto."],
        ferito: ["{A} annusa un fiore per salutare il molo: etciù, etciù, etciù fino al faro."]
      },
      tempesta: {
        ok: ["Le onde si alzano: {A} butta in mare le ninfee, il mare diventa uno stagno e la barca passa.",
          "La pioggia fa crescere le edere, che legano stretta la vela: {A} passa la burrasca senza uno strappo."],
        perde: ["L'acqua riempie tutti i vasi: la barca pesa come un giardino e va giù, {A} sta su un annaffiatoio."],
        ferito: ["Un cactus vola nel vento e finisce proprio sotto {A} che si siede: ora ha il sedere pieno di spine."],
        male: ["La burrasca porta la barca in un paese senza fiori: {A} apre un vivaio in piazza e saluta il mare."]
      } },
    "Nave Carica di Miele": { tag: "",
      partenza: {
        ok: ["La folla cerca di salire: {A} apre un barile e tutti fanno la fila con il cucchiaino, lontani dall'ancora.",
          "Il guardiano del porto ferma tutti: {A} gli regala un vasetto di miele e lui alza la sbarra."],
        perde: ["Arriva uno sciame al porto e prende la nave per un alveare: {A} si sposta su un canotto."],
        ferito: ["Un'ape punge {A} proprio sul naso: ora c'è un pomodorino in mezzo alla faccia."]
      },
      tempesta: {
        ok: ["Vento forte: il miele incolla la ciurma al ponte e {A} non perde nemmeno un marinaio. ¦ Dolcissimo.",
          "Onda alta: {A} si aggrappa al timone con le mani piene di miele e non lo molla fino al sereno."],
        perde: ["I barili rotolano tutti da un lato: la nave si sdraia e {A} galleggia via su un coperchio."],
        ferito: ["{A} finisce dentro un barile: ora ha il miele nei capelli e le mosche intorno."],
        male: ["Un'isola di orsi golosi chiama la nave: {A} ci apre un chiosco del miele e non riparte più."]
      } },
    "Nave con la Pista da Bowling": { tag: "r",
      partenza: {
        ok: ["La folla fa muro: {A} lancia una palla lungo il molo e tutti saltano di lato, poi applaudono lo strike.",
          "Dieci barchette in fila chiudono l'uscita: {A} le sposta gentilmente con la boccia più grossa. ¦ Strike."],
        perde: ["La palla da quindici chili scappa dalla pista e buca lo scafo in porto: {A} prosegue su un birillo."],
        ferito: ["{A} tira la boccia per salutare il paese con le dita ancora nei buchi: ora ha il braccio lungo lungo."]
      },
      tempesta: {
        ok: ["L'onda inclina la nave: {A} fa rotolare le bocce dall'altra parte e lo scafo torna in pari.",
          "La pioggia allaga la pista: {A} ci scivola sopra di pancia fino al timone, giusto in tempo per virare."],
        perde: ["Tutte le palle corrono a prua: la nave si tuffa di naso e {A} nuota via tra i birilli."],
        ferito: ["Un birillo vola nella burrasca e colpisce {A} in fronte: bernoccolo a forma di birillo."],
        male: ["La tempesta spinge la pista fino a un paese: {A} entra nella squadra del sindaco e resta a terra."]
      } },
    "Nave Palestra": { tag: "",
      partenza: {
        ok: ["Folla al molo: {A} fa partire la ginnastica, tutti saltellano di lato e la nave passa.",
          "Gli ormeggi sono pesanti: {A} li tira come una fune da allenamento e la palestra applaude."],
        perde: ["{A} mette un bilanciere in più a prua: la nave si tuffa di punta e non torna su, si va in barchetta."],
        ferito: ["{A} solleva un peso per salutare la folla: il braccio si blocca in alto e non scende più."]
      },
      tempesta: {
        ok: ["Vento di uragano: {A} mette tutti sul tapis roulant, che fa girare l'elica, e la nave vola via.",
          "Onde come palazzi: {A} appende un peso al fondo, la nave si fa stabile come un comò."],
        perde: ["Un bilanciere rotola a poppa e sfonda il pavimento: la palestra va giù e {A} galleggia su un tappetino."],
        ferito: ["{A} si allena col temporale: ha i polpacci duri come pietra e non riesce a sedersi."],
        male: ["La tempesta porta la nave a una gara di sollevamento pesi: {A} vince la coppa e resta ad allenare."]
      } },
    "Nave dei Giocattoli": { tag: "",
      partenza: {
        ok: ["I bambini bloccano il molo: {A} mette in acqua cento paperelle a molla e loro corrono a guardarle.",
          "Il porto è pieno di barche: il trenino di bordo fischia e tutti danno la precedenza a {A}."],
        perde: ["I bambini riprendono i loro giochi uno a uno: la nave si smonta e {A} parte su un materassino."],
        ferito: ["{A} mette il piede su un mattoncino mentre salpa: saltella fino al faro tenendosi l'alluce."]
      },
      tempesta: {
        ok: ["Le onde sbattono: l'orsacchiotto gigante fa da paraurti a prua e la nave di {A} rimbalza avanti.",
          "Il vento fischia: {A} lancia l'aquilone rosso, che tira la nave fuori dalle nuvole nere."],
        perde: ["La pioggia scarica tutte le pile: la nave si ferma, l'onda la porta giù e {A} galleggia sul cavalluccio."],
        ferito: ["La palla rimbalzina impazzisce nel vento e centra {A}: ora il naso è tondo e rosso come lei."],
        male: ["La tempesta porta la nave in un asilo sul mare: c'è il riposino, la merenda e {A} non riparte."]
      } },
    "Nave Finta di un Film": { tag: "",
      partenza: {
        ok: ["La folla aspetta un grande addio: {A} fa partire la colonna sonora e tutti piangono al momento giusto.",
          "Il molo è bloccato: {A} urla «azione!» col megafono del regista e le barche si spostano da sole."],
        perde: ["Un soffio di vento ribalta la facciata di cartone: dietro c'è solo un materassino, {A} parte con quello."],
        ferito: ["{A} si appoggia alla parete dipinta, che cede: capitombolo con la porta finta al collo."]
      },
      tempesta: {
        ok: ["La macchina delle onde finte va al contrario di quelle vere e le spiana: {A} naviga sul liscio.",
          "Fulmini e tuoni: {A} dà lo stop, e il temporale, che credeva di stare in un film, si ferma."],
        perde: ["La pioggia scioglie la cartapesta pezzo dopo pezzo: {A} resta a galla su un fondale col tramonto."],
        ferito: ["Il ventilatore gigante del set si gira contro {A}: ora ha i capelli sparati in avanti."],
        male: ["La tempesta porta la nave a Cinecittà: {A} firma per un film a puntate e al mare non torna più."]
      } },
    "Nave Ancora in Costruzione": { tag: "",
      partenza: {
        ok: ["La folla si accalca: {A} fa girare la scala lunga del cantiere, tutti si chinano e si passa.",
          "Il molo è intasato: {A} mette il casco giallo, dice «lavori in corso» e la gente gira al largo."],
        perde: ["Gli operai arrivano sul molo: mancava il fondo. La nave va giù in porto e {A} prende un canotto."],
        ferito: ["{A} parte appoggiandosi alla ringhiera appena verniciata: mani e sedere color rosso fuoco."]
      },
      tempesta: {
        ok: ["L'acqua entra da un buco del cantiere ed esce da un altro: {A} saluta l'onda che se ne va.",
          "La vela non è ancora pronta e il vento incalza: {A} stende il telone dei muratori, e si fila."],
        perde: ["Un colpo di vento porta via le impalcature che tenevano insieme tutto: {A} galleggia su un'asse."],
        ferito: ["Il secchio di calce si rovescia sulla testa di {A}: i capelli stanno duri come un muro."],
        male: ["La tempesta porta il cantiere su una spiaggia: {A} finisce la nave come casa e aggiunge la veranda."]
      } },
    "Nave con Due Prue": { tag: "",
      partenza: {
        ok: ["La folla applaude davanti e dietro: {A} fa ciao su entrambe le punte, senza voltarsi mai.",
          "Una barchetta blocca l'uscita: la nave ha una prua anche dietro, {A} parte da lì e saluta."],
        perde: ["{A} dà ordini a due timonieri insieme: le due prue vanno di qua e di là e la nave si spacca."],
        ferito: ["{A} corre avanti e indietro per capire dove sia la poppa: ora ha il fiatone e il capogiro."]
      },
      tempesta: {
        ok: ["Onde davanti e dietro: la nave ne taglia una per punta e {A} si beve la tisana nel mezzo.",
          "Il vento cambia all'improvviso: {A} si sposta al timone opposto, ed è già in rotta."],
        perde: ["Le due punte prendono due onde diverse: la nave si apre in mezzo, {A} sale su una metà e saluta l'altra."],
        ferito: ["{A} guarda dove va una prua, poi l'altra, poi indietro: ora ha il collo bloccato a metà."],
        male: ["Una prua porta {A} in un paese col mercato più bello del mondo: ci apre un banco e non riparte."]
      } },
    "Pedalò a Forma di Cigno": { tag: "",
      partenza: {
        ok: ["I cigni veri del porto fanno ala al loro cugino gigante e {A} passa pedalando tra gli inchini.",
          "La folla si commuove: il cigno di plastica scuote il collo e {A} pedala fuori tra gli applausi."],
        perde: ["L'ora di noleggio scade in partenza: il bagnino fischia e {A} riporta il cigno a riva."],
        ferito: ["{A} pedala troppo forte per farsi notare: ora ha due spaghetti al posto delle gambe."]
      },
      tempesta: {
        ok: ["Il collo del cigno fa da vedetta: {A} ci sale, vede l'onda arrivare e pedala via in tempo.",
          "Il cigno galleggia come un tappo: {A} pedala così forte che la burrasca si ritira schizzata."],
        perde: ["Un'onda stacca il collo del cigno: il pedalò si riempie dal buco e {A} nuota fino a un pontile."],
        ferito: ["Il becco del cigno si piega nel vento e picchietta la fronte di {A}: un bozzo tondo."],
        male: ["La burrasca porta il cigno in un laghetto del parco: {A} affitta le barche ai bambini e si ferma."]
      } },
    "Vasca da Bagno": { tag: "",
      partenza: {
        ok: ["Risate dal molo: {A} fa schiuma fino al cielo e la vasca esce dal porto dentro una nuvola.",
          "Un molo pieno di ostacoli: {A} apre il rubinetto dietro e il getto spinge la vasca fuori."],
        perde: ["{A} tira la catenella credendo sia l'ormeggio: era il tappo, e la vasca va giù."],
        ferito: ["{A} scivola sulla saponetta in partenza e prende il rubinetto sul gomito: ahi, proprio lì."]
      },
      tempesta: {
        ok: ["L'onda solleva la vasca: {A} si regge al rubinetto, scivola giù dall'altra parte con la schiuma.",
          "Il vento è gelido: la vasca ha l'acqua calda, {A} si infila fino al mento e aspetta che passi."],
        perde: ["L'onda riempie la vasca fino all'orlo e la porta giù: {A} resta a galla abbracciando la paperella."],
        ferito: ["La schiuma vola negli occhi di {A}, che per tutta la traversata piange col sapone."],
        male: ["L'onda porta la vasca in un albergo di lusso: {A} riceve l'accappatoio e non riparte più."]
      } },
    "Materassino Gonfiabile": { tag: "",
      partenza: {
        ok: ["{A} sguscia sul materassino sotto le gambe del molo, dove nessun galeone può passare.",
          "Sul materassino {A} fa un saluto pigro con la mano: al molo tutti schiattano d'invidia."],
        perde: ["Un bambino si siede sul materassino per provarlo: scoppia, e {A} prosegue su una ciambella."],
        ferito: ["{A} si addormenta appena salpa e si sveglia con la pancia color aragosta."]
      },
      tempesta: {
        ok: ["L'onda solleva il materassino come un tappeto volante: {A} si aggrappa agli angoli e atterra al sole.",
          "Il vento soffia forte: {A} si stende a pancia sotto, il materassino fa da vela e fila via."],
        perde: ["Il materassino si sfiata con un pernacchione e {A} galleggia sul cuscino."],
        ferito: ["La burrasca rigira {A} e il materassino venti volte: ha la nausea da lavatrice."],
        male: ["L'onda lascia il materassino in una piscina d'albergo: {A} ordina una limonata e non esce."]
      } },
    "Canotto dei Bambini": { tag: "",
      partenza: {
        ok: ["Il porto è affollato: le mamme vedono il canotto coi pesciolini e fanno largo a {A} con premura.",
          "Un pirata ride del canotto: {A} suona la trombetta di plastica e lui cade in acqua dallo spavento."],
        perde: ["I bambini tornano dal gelato e rivogliono il canotto: {A} cede al primo broncio."],
        ferito: ["{A} si infila nel canottino troppo stretto e parte coi segni della ciambella sui fianchi."]
      },
      tempesta: {
        ok: ["L'onda è enorme, il canotto è leggero come un palloncino: {A} sale in cima e scende come sullo scivolo.",
          "Il vento urla: {A} si accuccia sul fondo morbido e conta le paperelle stampate finché non smette."],
        perde: ["La valvola del canotto si apre nel vento: fa pernacchie, vola via e {A} galleggia coi braccioli."],
        ferito: ["Il canotto si piega in due come un toast con {A} in mezzo: ora ha la schiena a fisarmonica."],
        male: ["L'onda porta il canotto in una piscina comunale: {A} fa la merenda coi bambini e resta."]
      } },
    "Barchetta di Carta": { tag: "",
      partenza: {
        ok: ["La barchetta è così leggera che basta uno starnuto: {A} fa etciù ed è già al largo.",
          "Il porto è pieno di grandi navi: {A} passa nelle fessure tra gli scafi senza che nessuno la veda."],
        perde: ["Il proprietario del foglio riconosce la sua lista della spesa e la rivuole: {A} resta al molo."],
        ferito: ["{A} si piega troppo dentro la barchetta e prende la forma di un origami: schiena a zigzag."]
      },
      tempesta: {
        ok: ["La carta è cerata: ogni goccia scivola via e {A} legge l'oroscopo stampato sul bordo.",
          "Il vento solleva la barchetta come un aeroplanino: {A} plana sopra le onde fino al cielo azzurro."],
        perde: ["Comincia a piovere: la barchetta si ammorbidisce, diventa poltiglia e {A} nuota."],
        ferito: ["La carta fradicia si attacca alla faccia di {A}: sulla fronte ora c'è il titolo del giornale."],
        male: ["Il vento posa la barchetta in una scuola: i bambini ne vogliono una a testa, e {A} piega carta fino a giugno."]
      } },
    "Tavolo Rovesciato": { tag: "",
      partenza: {
        ok: ["Piovono fiori dal molo: {A} stende la tovaglia tra due gambe del tavolo e la usa da vela.",
          "Gli ormeggi sono incastrati: {A} li gira attorno a una gamba del tavolo e vince il tiro alla fune."],
        perde: ["La padrona di casa arriva al molo e rivuole il tavolo per cena: {A} continua sul tagliere."],
        ferito: ["{A} inciampa nel cassetto del tavolo salpando e si ritrova un cucchiaino stampato sul ginocchio."]
      },
      tempesta: {
        ok: ["Il tavolo gira nel vortice: {A} si tiene alle quattro gambe e la tempesta si stanca prima.",
          "Il vento urla: {A} apre il cassetto, trova il pane di ieri e calma la ciurma fino al sereno."],
        perde: ["Il tavolo si piega in due, come fanno i tavoli da campeggio: {A} resta a galla su una sedia."],
        ferito: ["Una gamba del tavolo si svita e fa il solletico sotto le ascelle di {A}: ride fino a sera."],
        male: ["L'onda deposita il tavolo in un pranzo di matrimonio: {A} si siede con gli sposi. ¦ Siamo al terzo primo."]
      } },
    "Cassapanca della Nonna": { tag: "",
      partenza: {
        ok: ["La nonna saluta dal molo: {A} apre la cassapanca, c'è la merenda, e la folla fa strada per assaggiare.",
          "Il coperchio fa da vela e {A} soffia la lavanda sui gabbiani, che scappano starnutendo."],
        perde: ["La nonna rivuole la cassapanca per le coperte: {A} scende e parte su un mastello."],
        ferito: ["Il coperchio si chiude di colpo mentre {A} fruga, e restano i segni del legno sulle dita."]
      },
      tempesta: {
        ok: ["Vento gelido: {A} tira fuori dalla cassapanca la maglia di lana della nonna e non sente niente.",
          "La pioggia batte: {A} si chiude dentro, al profumo di lavanda, e la cassapanca galleggia serena."],
        perde: ["{A} alza il coperchio per cercare il pane in piena burrasca: entra l'acqua e la cassapanca va giù."],
        ferito: ["{A} si rifugia tra le naftaline della nonna e adesso starnutisce come un trombone."],
        male: ["L'onda riporta la cassapanca dalla nonna: a {A} tocca il pranzo, poi il bis, poi il divano."]
      } },
    "Mezza Botte": { tag: "",
      partenza: {
        ok: ["Il porto è strettissimo: {A} rotola di fianco nella mezza botte e passa dove non passa nessuno.",
          "Il guardiano scambia la mezza botte per un vaso di gerani: {A} esce dal porto senza controllo."],
        perde: ["Il bottaio trova l'altra metà e si riprende anche questa: {A} va avanti sul coperchio."],
        ferito: ["{A} salta dentro la mezza botte troppo di slancio e ha un cerchio di ferro stampato sul mento."]
      },
      tempesta: {
        ok: ["L'onda fa girare la mezza botte come un valzer: {A} si tiene ai bordi e arriva al sereno ridendo.",
          "La pioggia riempie la botte: {A} usa il tappo come mestolo, la svuota e intanto canta."],
        perde: ["Saltano i cerchi di ferro: le doghe vanno ognuna per conto suo e {A} ne abbraccia una."],
        ferito: ["La botte rotola di lato e {A} esce con l'odore di mosto e il naso viola."],
        male: ["La mezza botte finisce in una vigna dopo la tempesta: {A} pigia l'uva coi piedi e non se ne va più."]
      } },
    "Porta di Casa": { tag: "",
      partenza: {
        ok: ["Il molo è pieno di curiosi: {A} bussa sulla porta, tutti gridano «chi è?» e si voltano: via libera.",
          "Il guardiano chiede «chi è?»: {A} guarda dallo spioncino, non apre e intanto scivola via."],
        perde: ["La padrona di casa chiude a chiave da lontano e rivuole la porta: {A} va avanti su uno zerbino."],
        ferito: ["{A} inciampa nel pomello salendo e ha il segno della maniglia sul ginocchio."]
      },
      tempesta: {
        ok: ["La porta è piatta e robusta: l'onda arriva e {A} ci surfa sopra, a braccia larghe.",
          "Il vento ringhia: {A} infila la chiave nella serratura, dà due mandate e il temporale resta fuori."],
        perde: ["L'onda stacca i cardini e il pannello si gonfia come un biscotto: la porta va giù, {A} nuota."],
        ferito: ["La fessura della posta si chiude sul dito di {A} durante un'ondata: dito a salsiccia."],
        male: ["La porta approda in un paese dove ne manca una: {A} la monta al municipio e apre a chi bussa."]
      } },
    "Ciambella a Fenicottero": { tag: "",
      partenza: {
        ok: ["Il collo rosa fa gli inchini: {A} salpa tra applausi, lacrimucce e fotografie.",
          "Una barca grossa taglia la strada: il fenicottero è così leggero che {A} rimbalza e va oltre."],
        perde: ["Il becco del fenicottero buca la ciambella, che si affloscia: {A} passa a un canotto."],
        ferito: ["{A} si incastra nella ciambella salendo: ora ha un anello rosa stampato sulla pancia."]
      },
      tempesta: {
        ok: ["L'onda è enorme, ma il fenicottero galleggia come un tappo: {A} ci balla sopra senza bagnarsi.",
          "Il vento gonfia il collo rosa come una vela: {A} si aggrappa al becco e la ciambella vola oltre."],
        perde: ["Un fulmine buca il fenicottero, che vola via a zig zag: {A} resta su un salvagente."],
        ferito: ["La pioggia rende il fenicottero scivoloso e {A} si spella i gomiti a stare su."],
        male: ["Il temporale soffia la ciambella nella piscina di un campeggio: c'è la gara di tuffi e {A} resta."]
      } },
    "Tavola da Surf": { tag: "",
      partenza: {
        ok: ["Il porto è chiuso da una catena: {A} prende l'onda di una nave e ci salta sopra con la tavola.",
          "I bagnini gridano dal molo: {A} fa una posa da campione e tutti si spostano per fotografare."],
        perde: ["Un granchio di passaggio crede che la tavola sia un tagliere e la spezza: {A} va su un remo."],
        ferito: ["{A} cade dalla tavola alla prima onda e risale con un'alga a parrucca."]
      },
      tempesta: {
        ok: ["L'onda alta come un palazzo è il sogno di ogni surfista: {A} la cavalca fino al sereno.",
          "Vento fortissimo: {A} tira su la felpa come vela e la tavola scappa davanti al temporale."],
        perde: ["L'onda sbatte via la tavola come un tovagliolo e {A} resta a galla abbracciando una noce di cocco."],
        ferito: ["La tavola torna indietro come un boomerang: {A} ora ha il fondoschiena a strisce."],
        male: ["L'onda perfetta porta {A} alla finale mondiale di surf: ora ha la coppa e altri impegni."]
      } },
    "Zucca Gigante Svuotata": { tag: "",
      partenza: {
        ok: ["Il molo ride della zucca, poi arriva l'odore di minestra: tutti a casa a mangiare e {A} salpa.",
          "Gli ormeggi scivolano: {A} li infila nella faccia intagliata della zucca, che morde e tiene."],
        perde: ["Un cuoco sul molo vede la zucca di {A}, piange di gioia e la porta via per il risotto."],
        ferito: ["{A} scivola sui semi dentro la zucca e parte con un seme dentro l'orecchio."]
      },
      tempesta: {
        ok: ["La buccia è spessa come un muro: l'onda ci sbatte, fa toc e {A}, dentro, si gira dall'altra parte.",
          "Fa buio: {A} accende una candela nella zucca, fa un faccione luminoso e il temporale scappa."],
        perde: ["L'acqua salata la ammolla: la zucca diventa purè e {A} galleggia sul picciolo."],
        ferito: ["La polpa di zucca scende dal soffitto sul capo di {A}: ora ha i capelli arancioni a fili."],
        male: ["La tempesta posa la zucca in mezzo a una festa d'ottobre: {A} vince il premio e apre un orto."]
      } },
    "Mezza Noce di Cocco Gigante": { tag: "",
      partenza: {
        ok: ["Il porto è affollato: {A} fa dondolare il guscio, la gente lo scambia per una merenda e fa largo.",
          "Una scimmia vuole la noce: {A} remando con le mani scappa al largo più in fretta di lei."],
        perde: ["Il venditore di cocco riconosce la sua noce: la grattugia per le granite e {A} resta a terra."],
        ferito: ["{A} si incastra nel guscio e parte con la forma del cocco sulla schiena."]
      },
      tempesta: {
        ok: ["Il guscio è durissimo: l'onda ci batte, fa toc e {A}, dentro, schiaccia un pisolino.",
          "La pioggia riempie il guscio: {A} la svuota con una conchiglia a ritmo, e si fa pure lo shampoo."],
        perde: ["Un'ondata spacca il guscio in due: ogni metà parte per conto suo, e {A} galleggia sulla fibra."],
        ferito: ["La fibra del cocco si appiccica ai capelli di {A}, che ora sembra una palma."],
        male: ["La burrasca porta il guscio davanti a un chiosco di granite: {A} si mette a servirle e non riparte."]
      } },
    "Pallet del Supermercato": { tag: "",
      partenza: {
        ok: ["La folla copre il molo: {A} spinge il pallet gridando «scarico merci!», e tutti si spostano.",
          "Il guardiano chiede i documenti: {A} mostra il codice a barre, lui fa bip e saluta."],
        perde: ["Arriva il magazziniere col carrello elevatore e si riprende il pallet: {A} continua su una cassetta."],
        ferito: ["{A} si siede sul pallet e si prende una scheggia: da qui in poi la gara si fa in piedi."]
      },
      tempesta: {
        ok: ["L'acqua passa dalle fessure del pallet, che non si riempie mai: {A} fa pure il bucato in mare.",
          "Onde alte: {A} si lega al pallet col nastro da pacchi e scivola giù come su uno slittino."],
        perde: ["Il pallet si schioda asse dopo asse e {A} resta a galla su un cartone di biscotti."],
        ferito: ["Le fessure del pallet pizzicano il piede di {A} a ogni onda: ora saltella."],
        male: ["La tempesta rispedisce il pallet al magazzino, con {A} sopra e l'etichetta «consegnato»."]
      } },
    "Canoa con un Buco": { tag: "",
      partenza: {
        ok: ["La canoa imbarca acqua, {A} la butta fuori col cappello addosso alla folla, che si toglie di mezzo.",
          "Il buco fa da fontanella: {A} lo usa per annaffiare i fiori del guardiano e lui apre la sbarra."],
        perde: ["{A} fa un secondo buco per far uscire l'acqua dal primo: la canoa non gradisce e affonda."],
        ferito: ["{A} tappa il buco col tallone e rimane col piede rugoso come una prugna."]
      },
      tempesta: {
        ok: ["La pioggia entra da sopra e {A} la fa uscire dal buco di sotto: il conto torna.",
          "La canoa è sottile: {A} si infila fra due onde alte come in un corridoio e passa senza bagnarsi."],
        perde: ["Il buco si allarga fino a diventare tutta la canoa: {A} resta con la pagaia in mano."],
        ferito: ["La pagaia scappa nel vento e schiaffeggia la guancia di {A}: ora ha la faccia gonfia a metà."],
        male: ["La burrasca porta la canoa su un isolotto: {A} ci pianta i pomodori e resta. ¦ Niente più buchi."]
      } },
    "Zattera di Bottiglie Vuote": { tag: "",
      partenza: {
        ok: ["Il vento soffia nelle bottiglie e fa un concerto: il molo batte le mani e {A} scivola via.",
          "Il guardiano vuole multare: {A} promette di portare il vetro al riciclo e passa."],
        perde: ["Passa la raccolta del vetro: la zattera finisce sul camion e {A} scende al semaforo."],
        ferito: ["{A} cammina a piedi nudi sui colli delle bottiglie: ora ha dieci tondi stampati sotto i piedi."]
      },
      tempesta: {
        ok: ["Ogni bottiglia è piena d'aria: l'onda la spinge sotto, la zattera rispunta e {A} fa una riverenza.",
          "Il vento ulula: {A} suona le bottiglie col cucchiaio così forte che la burrasca scappa."],
        perde: ["Saltano i tappi uno dopo l'altro: la zattera beve e {A} si aggrappa a un fiasco solitario."],
        ferito: ["Il vento soffia forte nelle bottiglie accanto a {A}: per un po' sente solo un fischio da flauto."],
        male: ["In una bottiglia della zattera c'è l'invito a una grigliata: {A} segue il profumo e lascia la gara."]
      } },
    "Divano Galleggiante": { tag: "",
      partenza: {
        ok: ["Il molo è intasato: {A} si sdraia sul divano con aria annoiata, la folla si imbarazza e si sposta.",
          "Il guardiano vuole controllare: {A} gli offre un posto comodo sui cuscini e lui si addormenta."],
        perde: ["La zia torna dalla spesa e rivuole il divano: {A} lo cede e continua con la sola fodera."],
        ferito: ["{A} si sprofonda tra i cuscini per salutare e ne riemerge con un telecomando stampato in fronte."]
      },
      tempesta: {
        ok: ["L'onda sbatte il divano: {A} ci affonda dentro, si tiene al bracciolo e nemmeno rotola.",
          "La pioggia cade a catinelle: {A} si infila sotto la coperta del divano e aspetta che passi."],
        perde: ["I cuscini si inzuppano come spugne: il divano sprofonda e {A} galleggia su un poggiapiedi."],
        ferito: ["Una molla del divano scatta nella burrasca e sbalza {A}: fondoschiena a chiocciola."],
        male: ["La tempesta posa il divano davanti a un televisore nel bar del porto: {A} non si alza più."]
      } },
    "Secchiello da Spiaggia": { tag: "",
      partenza: {
        ok: ["Il porto è pieno, ma il secchiello è minuscolo: {A} sguscia tra i galeoni salutando dal manico.",
          "Un bambino si china e soffia forte sul secchiello: {A} è già al largo."],
        perde: ["Il bambino rivuole il secchiello per fare il castello di sabbia: {A} riparte su una paletta."],
        ferito: ["{A} si infila nel secchiello in partenza e ora ha il sedere a forma di castello."]
      },
      tempesta: {
        ok: ["L'onda gigante non nota un secchiello così piccolo: sparisce nella schiuma e riemerge con {A} dentro.",
          "Piove a dirotto: {A} rema con la paletta e fa girare il secchiello come una trottola fino al sereno."],
        perde: ["Il secchiello si riempie d'acqua e diventa una pietra: {A} si aggrappa a un ombrellone che passa."],
        ferito: ["Il manico del secchiello scatta col vento e pizzica {A}: ora ha il naso rosso e gonfio."],
        male: ["L'onda posa il secchiello su una spiaggia e {A} inizia un castello di sabbia che non finisce più."]
      } },
    "Tinozza del Bucato": { tag: "",
      partenza: {
        ok: ["{A} lava i calzini sporchi di tutto il porto nella tinozza: in cambio le barche fanno strada.",
          "Un lenzuolo steso al molo fa da vela: {A} lo raccoglie al volo e la tinozza parte col profumo di pulito."],
        perde: ["La lavandaia rivuole la tinozza per il bucato di martedì: {A} continua su una cassetta di sapone."],
        ferito: ["Nella tinozza c'era ancora il sapone: {A} scivola tre volte salendo, e adesso fa le bolle parlando."]
      },
      tempesta: {
        ok: ["La tinozza è tonda: l'onda la fa ruotare come una centrifuga e {A} esce dalla burrasca.",
          "Piove a secchiate: {A} fa il bucato gratis, stende sul parapetto e il vento asciuga tutto."],
        perde: ["Un'onda strizza la tinozza come un panno: le doghe saltano e {A} galleggia con l'ultima."],
        ferito: ["La centrifuga della tempesta fa girare {A}, che da allora cammina a zig zag."],
        male: ["La tinozza finisce in una lavanderia sul mare: {A} resta a piegare asciugamani felicemente."]
      } },
    "Letto a Castello": { tag: "",
      partenza: {
        ok: ["La folla blocca il molo: {A} dal letto di sopra urla «si dorme!» e tutti se ne vanno in punta di piedi.",
          "Il porto è stretto: {A} leva la scaletta, la usa come pertica e spinge il letto al largo."],
        perde: ["La mamma arriva al molo e rivuole il letto rifatto: {A} lo rende e prosegue su un comodino."],
        ferito: ["{A} si alza di colpo per salutare e dà una testata al letto di sopra: stelline."]
      },
      tempesta: {
        ok: ["L'onda bagna il letto di sotto, quello di sopra no: {A} è in alto, tira la coperta e fischietta.",
          "Il vento soffia: {A} alza il lenzuolo tra le quattro colonne e il letto fa vela fino al sereno."],
        perde: ["Saltano le viti e il letto a castello si smonta: {A} resta a galla su un materasso."],
        ferito: ["La scaletta si stacca e {A} si fa tutti i gradini col sedere: tac, tac, tac."],
        male: ["La tempesta porta il letto in un ostello sul mare: {A} prende il posto di sopra e si addormenta."]
      } },
    "Modellino di Nave": { tag: "",
      partenza: {
        ok: ["Il modellino è lungo un palmo: {A} ci mette un piede, fa surf tra le barche e nessuno lo vede.",
          "Il molo applaude al modellino in scala: {A} lo spinge avanti e lo segue a nuoto."],
        perde: ["Il collezionista arriva con la bacheca e rivuole il modellino: {A} torna al molo a nuoto."],
        ferito: ["{A} si siede sul modellino per salire e si ritrova gli alberi stampati sul didietro."]
      },
      tempesta: {
        ok: ["L'onda è un palazzo: il modellino è minuscolo, passa tra le gocce e {A} si fa trainare col filo.",
          "Il temporale non vede una cosa così piccola: {A} la mette in tasca, nuota di lato e passa."],
        perde: ["Si stacca un pezzo alla volta, come nei modellini veri: {A} si ritrova tra le dita solo la vela."],
        ferito: ["Un alberello del modellino si pianta nel naso di {A} durante l'ondata: naso bandiera."],
        male: ["La burrasca porta il modellino in un negozio di giocattoli: {A} si ferma a incollarne altri."]
      } },
    "Gommone Mezzo Sgonfio": { tag: "",
      partenza: {
        ok: ["Il molo bisbiglia: {A} pompa a ritmo di banda e il gommone si raddrizza tra gli applausi.",
          "Il molo è affollato: {A} piega il gommone floscio a banana e gira l'angolo più stretto."],
        perde: ["Un chiodo sul molo dà il colpo finale: il gommone fa pffff e {A} sale su una scialuppa."],
        ferito: ["{A} gonfia il gommone a polmoni prima di salpare e ha il capogiro per mezz'ora."]
      },
      tempesta: {
        ok: ["L'onda colpisce e il gommone si piega, ma non si rompe: {A} rimbalza in cima come sul letto.",
          "Vento forte: {A} stappa la valvola, il gommone fa un soffio da razzo e scappa dal temporale."],
        perde: ["L'ultimo soffio di aria se ne va con un fischio lunghissimo: {A} resta a galla sul tappetino."],
        ferito: ["Il gommone floscio si richiude a panino su {A}, che ne esce con le pieghe sulle guance."],
        male: ["Il gommone si affloscia su un banco di sabbia: {A} stende l'asciugamano e resta lì ad abbronzarsi."]
      } },
    "Tronco con la Bandierina": { tag: "",
      partenza: {
        ok: ["{A} issa la bandierina sul tronco: i marinai la scambiano per quella del Re e aprono il passaggio.",
          "Il porto è stretto: il tronco passa tra le barche come una matita e {A} ne esce sventolando."],
        perde: ["Un castoro di passaggio decide che il tronco gli serve per la casa: {A} nuota fino a una botte."],
        ferito: ["{A} si mette a cavallo del tronco per salpare e ora ha le gambe a parentesi."]
      },
      tempesta: {
        ok: ["Il tronco rotola nell'onda e {A} ci corre sopra come un boscaiolo, sventolando la bandierina.",
          "La bandierina è piccola e testarda: indica la rotta e {A} la segue fino al sereno."],
        perde: ["Un fulmine spacca il tronco in due stuzzicadenti e {A} si aggrappa alla bandierina galleggiante."],
        ferito: ["La corteccia ruvida gratta il pancino di {A}, che ora ha il disegno di un albero."],
        male: ["Il tronco si arena tra le mangrovie: {A} ci pianta la bandierina e dichiara suo tutto il bosco."]
      } },
    "Pianoforte a Coda": { tag: "r",
      partenza: {
        ok: ["{A} suona una marcetta: la folla sul molo si mette a ballare e lascia libero il passaggio.",
          "Gli ormeggi non mollano: {A} dà un accordo così forte che i nodi saltano da soli."],
        perde: ["Arrivano i facchini col carrello a ritirare il pianoforte: {A} scende con solo lo sgabello."],
        ferito: ["Il coperchio si chiude sulle dita di {A} durante il saluto: ora suona con i gomiti."]
      },
      tempesta: {
        ok: ["Il coperchio alzato fa da vela: {A} suona, il vento gonfia e il pianoforte fila sulle note.",
          "Fulmini e tuoni: {A} li accompagna al piano e il temporale, emozionato, rallenta per ascoltare."],
        perde: ["L'acqua salata entra nei tasti: il piano fa «glu glu», va giù e {A} galleggia sullo sgabello."],
        ferito: ["Una corda del piano scatta nel vento e rade a zero un sopracciglio di {A}."],
        male: ["L'onda deposita il pianoforte nella sala di un hotel: {A} ha un ingaggio per tutte le sere."]
      } },
    "Gondola Senza Remo": { tag: "",
      partenza: {
        ok: ["Il molo ride della gondola senza remo: {A} canta a squarciagola e i gondolieri corrono a trainarla fuori.",
          "La folla vuole un giro romantico: {A} fa salire due sposini, che remano con le mani fino al largo."],
        perde: ["{A} prende l'ombrello per remo e buca il fondo: la gondola beve e scende nel canale."],
        ferito: ["Il ferro di prua a pettine si impiglia nei capelli di {A}: piega a onde per tutta la traversata."]
      },
      tempesta: {
        ok: ["Senza remo, {A} usa il cappello di paglia a pagaia: la gondola lunga e sottile infila le onde.",
          "Il vento ulula: {A} canta più forte di lui, lui si offende e va a cercare un pubblico."],
        perde: ["Un'ondata piega la lunga gondola a banana: si spezza e {A} galleggia sul sedile di velluto."],
        ferito: ["A forza di cantare nella burrasca, a {A} esce una voce da gabbiano col raffreddore."],
        male: ["La corrente porta la gondola in una Venezia di cartapesta per turisti: {A} fa il giro cantando e resta."]
      } },
    "Automobile che Galleggia Poco": { tag: "",
      partenza: {
        ok: ["{A} suona il clacson, mette la freccia ed entra in mare con classe: i passanti si spostano.",
          "Il guardiano chiede il permesso di navigazione: {A} mostra la patente e lui resta senza parole."],
        perde: ["{A} apre lo sportello per salutare la mamma: l'auto si riempie e scende sul fondo del porto."],
        ferito: ["La cintura di sicurezza blocca {A} di colpo in partenza: ora ha una fascia rossa sul petto."]
      },
      tempesta: {
        ok: ["Il diluvio non fa paura: {A} accende i tergicristalli, vede l'onda e sterza in tempo.",
          "Freddo terribile: {A} tira su i finestrini, accende il riscaldamento e la tempesta resta fuori."],
        perde: ["L'acqua sale dal pavimento fino al volante: {A} esce dal tettuccio e rema su un sedile."],
        ferito: ["Il tettuccio si apre nel mezzo della burrasca e {A} prende una secchiata con un pesce in testa."],
        male: ["L'onda porta l'auto su una strada asfaltata: {A} mette la quarta e va a fare un picnic in collina."]
      } },
    "Bagno Chimico": { tag: "",
      partenza: {
        ok: ["Un bagno chimico in mare: il molo si scansa e {A} passa con tutti gli onori.",
          "Una coda di pirati preme sul molo: {A} gira il cartellino su «occupato» e salpa in pace."],
        perde: ["Gli organizzatori della sagra rivogliono il bagno: se lo riportano a terra e {A} va su una cassa."],
        ferito: ["La porta sbatte sul naso di {A} al momento di salpare: ora è rosso e a patata."]
      },
      tempesta: {
        ok: ["Fuori piovono fulmini: {A} chiude la porta, si legge il giornale e la tempesta passa.",
          "L'onda travolge il bagno chimico, che è a tenuta stagna: {A} riemerge senza una goccia."],
        perde: ["La tempesta apre la porta e riempie tutto: il bagno chimico affonda e {A} resta a galla."],
        ferito: ["Il rotolo di carta si srotola nel vento e fascia {A} come una mummia."],
        male: ["La corrente porta il bagno a un grande concerto: {A} resta a incassare le monetine della fila."]
      } },
    "Barca di Cartone": { tag: "",
      partenza: {
        ok: ["La folla aspetta che si sciolga: {A} ha dato la cera al cartone e la barca passa liscia.",
          "Il cartone pesa niente: {A} prende la barca sotto il braccio, salta la catena del porto e la rimette giù."],
        perde: ["In pieno porto si stacca il nastro adesivo: la barca di {A} si apre come una scatola di scarpe."],
        ferito: ["{A} piega il cartone per far la prua e si taglia il dito con il bordo: ahi, che bruciore."]
      },
      tempesta: {
        ok: ["La barca di cartone si piega, ma {A} apre lo scatolone interno e ne ha un'altra di ricambio.",
          "Il vento soffia forte: {A} chiude il coperchio con lo scotch e sta al riparo come una merendina."],
        perde: ["Al primo schizzo il cartone si ammoscia come un biscotto nel latte: {A} scende a nuotare."],
        ferito: ["Il cartone fradicio si appiccica alla faccia di {A}: ora porta scritto «FRAGILE» sulla guancia."],
        male: ["L'onda porta la scatola sul furgone di un corriere: {A} parte come pacco per un'altra città."]
      } },
    "Tartaruga Molto Lenta": { tag: "",
      partenza: {
        ok: ["Porto in subbuglio: la tartaruga va così piano che nessuno nota la partenza di {A}.",
          "La folla blocca il molo: {A} agita una foglia di lattuga e la tartaruga apre un varco tra le gambe."],
        perde: ["La tartaruga si ferma a fare un pisolino sul molo e si nasconde nel guscio: {A} parte senza di lei."],
        ferito: ["{A} scivola dal guscio della tartaruga partendo e si sbuccia un ginocchio."]
      },
      tempesta: {
        ok: ["La tartaruga ha visto mille burrasche: tira la testa nel guscio, {A} si aggrappa al bordo e passano.",
          "L'onda arriva veloce, ma la tartaruga è così lenta che sbaglia mira: {A} passa con calma."],
        perde: ["La tartaruga preferisce il mare profondo al brutto tempo e si immerge: {A} resta a galla."],
        ferito: ["La tartaruga starnutisce in faccia a {A}: occhiali di bava e salsedine."],
        male: ["Al primo tuono la tartaruga torna alla spiaggia dov'è nata: {A} si gode la sabbia e ci resta."]
      } },
    "Ombrello Aperto al Contrario": { tag: "",
      partenza: {
        ok: ["Un soffio di vento prende l'ombrello capovolto: {A} esce dal porto dentro una grande coppa.",
          "Le barche si ammassano: l'ombrello è tondo, gira su se stesso e {A} passa tra tutte come una trottola."],
        perde: ["La zia arriva al molo, sotto la pioggia, e si riprende l'ombrello: {A} continua su una botte."],
        ferito: ["Una stecca dell'ombrello scatta salpando e solletica il naso di {A}: starnuti a raffica."]
      },
      tempesta: {
        ok: ["Il vento rivolta tutto, ma l'ombrello è già al contrario: si raddrizza e fa da tetto a {A}.",
          "L'onda solleva l'ombrello, {A} tiene il manico e fa un salto in aria fino al mare calmo."],
        perde: ["Una raffica porta l'ombrello in cielo e {A} molla il manico giusto in tempo, su una boa."],
        ferito: ["Il manico curvo aggancia {A} per il colletto: ora ha il collo lungo da giraffa."],
        male: ["Il vento porta l'ombrello fino a Londra, dove piove sempre: {A} prende casa con vista pozzanghera."]
      } },
    "Slitta di Babbo Natale": { tag: "",
      partenza: {
        ok: ["Il porto è pieno: {A} scuote i campanellini, le renne saltano e la slitta vola sopra tutti.",
          "Gli ufficiali del porto chiedono il permesso: {A} tira un pacco regalo a testa e loro applaudono."],
        perde: ["Babbo Natale passa a riprendersi la slitta per l'inventario: {A} va con un gommone."],
        ferito: ["Una renna sbadiglia in faccia a {A}, che parte con un cerchio di bava sulla guancia."]
      },
      tempesta: {
        ok: ["Nella bufera la renna col naso rosso fa da fanale: {A} la segue e passa tra le onde.",
          "Freddo e vento: per la slitta è tutto normale, {A} si avvolge nel sacco e sbuca al sole."],
        perde: ["Le renne non amano il mare salato: tirano via la slitta e {A} galleggia su un sacco vuoto."],
        ferito: ["Un pacco di Natale sbatte sulla testa di {A}, che ora canticchia i campanelli senza volere."],
        male: ["La tempesta porta la slitta al Polo Nord: c'è posto tra gli elfi e {A} accetta subito."]
      } },
    "Cuccia del Cane": { tag: "",
      partenza: {
        ok: ["Il molo è pieno: {A} abbaia dalla cuccia, la folla pensa a un mastino e si scansa.",
          "Il guardiano porge un biscotto alla cuccia senza guardare: {A} lo prende e passa senza controllo."],
        perde: ["Il cane torna dalla passeggiata e rivuole casa: trascina la cuccia a riva e {A} resta a mollo."],
        ferito: ["{A} infila la testa nella porticina e non esce più: parte con la cuccia a mo' di cappello."]
      },
      tempesta: {
        ok: ["Il tetto a punta manda via la pioggia: {A} si accuccia sulla coperta di lana e aspetta il sole.",
          "Burrasca nera: {A} si accuccia a rosicchiare un osso e il temporale si stanca prima."],
        perde: ["L'onda porta via il tetto, poi le pareti: {A} rimane a galla sulla ciotola rovesciata."],
        ferito: ["Il vecchio osso di plastica vola nella burrasca e fischia nell'orecchio di {A}."],
        male: ["L'onda porta la cuccia in un canile felice: {A} si prende coccole tre volte al giorno e non torna."]
      } },
    "Barca Affittata per un'Ora": { tag: "",
      partenza: {
        ok: ["Il noleggiatore urla «un'ora sola!»: {A} rema a razzo e il porto si apre davanti a tanta fretta.",
          "Il guardiano vuole una firma: {A} mostra il biglietto del noleggio, col cronometro che corre, e passa."],
        perde: ["L'ora è finita prima di uscire dal porto: il noleggiatore tira la barca con la corda, e {A} scende."],
        ferito: ["{A} guarda l'orologio mentre parte e prende il palo del molo col naso: rosso fuoco."]
      },
      tempesta: {
        ok: ["L'ora sta finendo: {A} attraversa il temporale a rotta di collo per non pagare il supplemento.",
          "Arriva la burrasca: {A} usa salvagente e impermeabile del noleggio e passa senza un graffio."],
        perde: ["La barchetta a noleggio non regge il temporale: {A} galleggia sul contratto plastificato. ¦ Addio cauzione."],
        ferito: ["La sveglia del noleggio suona in mezzo ai tuoni: {A} fa un salto e prende un singhiozzo a intervalli."],
        male: ["Scade l'ora: un motoscafo del noleggio recupera {A}, a metà del temporale, e tanti saluti alla gara."]
      } },
    "Spugna Gigante": { tag: "",
      partenza: {
        ok: ["La folla è sudata: {A} strizza la spugna su tutti, loro scappano ridendo e il molo è libero.",
          "Una macchia di olio blocca il porto: la spugna la beve tutta e {A} esce su un'acqua pulita."],
        perde: ["La spugna si imbeve di tutto il porto e resta incollata al fondo, pesante: {A} prosegue su una tinozza."],
        ferito: ["{A} salta sulla spugna per salutare e rimbalza contro l'albero: il mento fa toc."]
      },
      tempesta: {
        ok: ["L'onda arriva: la spugna la beve intera, {A} la strizza da dietro e il getto spinge come un motore.",
          "Fulmini e scossoni: {A} si sdraia nel buco più morbido e la spugna ammortizza ogni colpo."],
        perde: ["La spugna beve mezzo temporale e va a fondo come un budino: {A} galleggia su un tappo."],
        ferito: ["Dentro un buco della spugna viveva un granchio: ha preso il dito di {A} e non lo molla."],
        male: ["La tempesta sbarca la spugna in un autolavaggio: {A} insapona le auto e si dimentica del tesoro."]
      } },
    "Camera d'Aria di un Camion": { tag: "",
      partenza: {
        ok: ["Folla sul molo: {A} fa rimbalzare il gommone nero sull'acqua e sguscia oltre le teste, in un salto.",
          "L'uscita è tra due scafi: la camera d'aria si schiaccia come un bagel e {A} passa di là. ¦ Boing."],
        perde: ["Il camionista arriva sul molo e rivuole la sua ruota: {A} continua su una cassetta della frutta."],
        ferito: ["{A} gonfia la camera d'aria col fiato e quando si salpa vede le stelline."]
      },
      tempesta: {
        ok: ["L'onda la butta in aria: la ciambella nera rimbalza sull'acqua come un pallone e {A} atterra al sereno.",
          "Il mare fa un gorgo: la camera d'aria gira come una trottola e schizza fuori con {A}. ¦ Altro giro?"],
        perde: ["La valvola salta in piena burrasca: la ciambella vola via sfiatando e {A} resta su un barile."],
        ferito: ["La gomma bagnata si appiccica alla schiena di {A} e, staccandosi, la lascia rossa come un gambero."],
        male: ["La corrente porta la camera d'aria in una piscina comunale: {A} galleggia beatamente e addio gara."]
      } },
    "Valigia Galleggiante": { tag: "",
      partenza: {
        ok: ["La folla spinge: {A} trascina la valigia sulle rotelle, strilla «occhio ai piedi» e tutti si scansano.",
          "La doganiera vuole aprirla: esce un pigiama a pois, lei arrossisce e lascia passare {A}."],
        perde: ["Sul molo c'è il proprietario della valigia, con lo scontrino: {A} la rende e parte su una cassetta."],
        ferito: ["{A} si siede sopra la valigia per chiuderla: la cerniera scatta e pizzica il sedere."]
      },
      tempesta: {
        ok: ["Le onde salgono: la valigia si apre a barchetta e {A} stende i calzini a fare da vela.",
          "Piove a dirotto: {A} si chiude nella valigia fino al mento, e quella galleggia senza far entrare acqua."],
        perde: ["La cerniera salta in pieno temporale: mutande a galla dappertutto e {A} galleggia sul beauty case."],
        ferito: ["La burrasca chiude la valigia con dentro {A}, che ne esce a pieghe come una camicia."],
        male: ["La corrente porta la valigia al nastro bagagli di un aeroporto: {A} ci sta sopra e vola in vacanza."]
      } },
    "Pentolone della Mensa": { tag: "",
      partenza: {
        ok: ["La folla blocca il molo: {A} batte sul pentolone, grida «si mangia in piazza!» e tutti corrono via.",
          "Gli ormeggi sono un groviglio: {A} li butta nel pentolone, gira e si sciolgono come spaghetti."],
        perde: ["La cuoca della mensa corre sul molo: «E la minestra?» Si riprende il pentolone, {A} parte su un vassoio."],
        ferito: ["Il coperchio si chiude di colpo su {A}: ora c'è un bel bernoccolo sotto la bandana."]
      },
      tempesta: {
        ok: ["Pioggia a secchiate: {A} chiude il coperchio e sta al riparo al caldo, sbirciando dal buco del vapore.",
          "Grandine sul mare: {A} usa il coperchio come ombrello e il pentolone tira dritto."],
        perde: ["L'acqua lo riempie fino al bordo: il pentolone va a fondo e {A} galleggia sul coperchio."],
        ferito: ["Il vento fa girare il pentolone come una trottola: a {A} gira la testa per tutto il giorno."],
        male: ["La tempesta porta il pentolone in un collegio: {A} ci serve la minestra e non riparte più."]
      } },
    "Custodia di Chitarra": { tag: "",
      partenza: {
        ok: ["La folla pensa che passi un artista: {A} apre la custodia, tutti lanciano monetine e il molo si libera.",
          "Il porto è stretto: {A} infila la custodia di taglio tra due barche e sguscia fuori come un'acciuga."],
        perde: ["Il chitarrista corre sul molo e si riprende la custodia per il concerto: {A} parte su uno sgabello."],
        ferito: ["Il coperchio della custodia si chiude sul naso di {A} appena si salpa: il naso diventa un plettro."]
      },
      tempesta: {
        ok: ["L'onda arriva: {A} chiude il coperchio, ci viaggia dentro come in un bozzolo e sbuca al sereno.",
          "Il vento soffia: {A} alza il coperchio come una vela, e la custodia fila più forte di un motoscafo."],
        perde: ["La burrasca strappa le cerniere: il coperchio vola via, la custodia va a fondo e {A} nuota."],
        ferito: ["Una corda di ricambio salta fuori dal taschino e dà una frustatina a {A}: ha una riga sul polso."],
        male: ["La custodia arriva in una piazza col festival: {A} entra nella banda del paese e non riparte più."]
      } },
    "Mezzo Guscio d'Uovo Gigante": { tag: "",
      partenza: {
        ok: ["La folla vede un guscio così fragile e trattiene il fiato: tutti si spostano e {A} esce pianissimo.",
          "Un gabbiano si siede sul bordo a covare: {A} fa la voce da pulcino e lui spinge il guscio al largo."],
        perde: ["Sbatte contro il molo e fa «crac»: il guscio si sbriciola e {A} parte su una spugna."],
        ferito: ["{A} scivola sul rimasuglio di tuorlo in fondo al guscio: ora ha i capelli gialli."]
      },
      tempesta: {
        ok: ["Il guscio è tondo: le onde lo fanno dondolare ma non lo ribaltano, e {A} si lascia cullare.",
          "Fulmini e vento: {A} si raggomitola nel guscio come un pulcino, e la tempesta non trova nessuno."],
        perde: ["Una grandinata riduce il guscio a un colabrodo: {A} lo molla e sale su un tronco."],
        ferito: ["Il guscio si spacca un filo e l'acqua entra proprio nel collo di {A}: brividi a ripetizione."],
        male: ["L'onda posa il guscio in un pollaio: la gallina cova {A} con tanto affetto che non si esce più."]
      } },
    "Foglia di Ninfea": { tag: "",
      partenza: {
        ok: ["La folla fa muro: {A} scivola sulla foglia senza un rumore, nessuno se ne accorge e si salpa.",
          "Il molo è intasato di scafi: la ninfea è piatta, {A} passa sotto tutte le corde senza toccarne una."],
        perde: ["Un'oca del porto trova la foglia croccante e se la mangia: {A} prosegue su una paperella."],
        ferito: ["Una rana salta sulla foglia per salutare e atterra in faccia a {A}: adesso ha un timbro verde sul naso."]
      },
      tempesta: {
        ok: ["Le onde sono alte: la foglia leggera le sale e scende senza rompersi e {A} fa l'altalena.",
          "La pioggia cade a secchi: {A} arrotola il bordo della ninfea come un tetto e sta al riparo."],
        perde: ["Un goccione enorme buca la foglia al centro: {A} la saluta e galleggia su un tappo di sughero."],
        ferito: ["Il vento ripiega la foglia e ci arrotola {A} come un involtino: ne esce con la pelle appiccicosa."],
        male: ["La burrasca porta la foglia in uno stagno tranquillo: le rane incoronano {A} e non si riparte più."]
      } },
    "Blocco di Ghiaccio": { tag: "",
      partenza: {
        ok: ["Caldo sul molo: tutti si avvicinano per rinfrescarsi e {A}, con un soffio, fa scivolare il blocco via.",
          "Un pinguino si affaccia sul molo e sale a bordo: fa da timoniere e {A} esce dal porto a occhi chiusi."],
        perde: ["Il sole del molo lo scioglie prima della partenza: {A} resta in una pozzanghera e prende un canotto."],
        ferito: ["{A} si siede sul ghiaccio per salutare la mamma: ora ha il fondoschiena congelato."]
      },
      tempesta: {
        ok: ["Le onde si infrangono e si gelano sui fianchi: il blocco diventa più grande e {A} sale in cima.",
          "Fulmini e afa: {A} si sdraia sul ghiaccio con la limonata e la tempesta scoppia d'invidia."],
        perde: ["L'acqua calda della burrasca lo consuma come una caramella: {A} si tiene a una boa."],
        ferito: ["{A} scivola avanti e indietro sul ghiaccio: ora ha le ginocchia tutte sbucciate."],
        male: ["La corrente porta il blocco al Polo: {A} apre un bar coi trichechi e ci si trasferisce."]
      } },
    "Cavallo a Dondolo": { tag: "",
      partenza: {
        ok: ["La folla ridacchia e fa largo: {A} galoppa sul cavallo di legno gridando «hop hop» fino al mare.",
          "Un bimbo piange sul molo: {A} gli fa fare un giro, la mamma ringrazia e sposta la barca dall'uscita."],
        perde: ["Il bambino della porta accanto rivuole il cavallino per la nanna: {A} lo cede e parte su una cassa."],
        ferito: ["{A} dondola troppo forte per salutare, fa il giro all'indietro e batte il cocuzzolo."]
      },
      tempesta: {
        ok: ["L'onda arriva da dietro: {A} dondola in avanti, il cavallino la cavalca e galoppa fino al sereno.",
          "Il vento frusta la criniera: {A} tiene le maniglie di legno e il cavallino resta in piedi come un mulo."],
        perde: ["La pioggia scolla i pezzi: la testa del cavallo se ne va, il resto pure, {A} si aggrappa a un dondolo."],
        ferito: ["A forza di galoppare sulle onde, {A} ha le gambe che ora dondolano anche quando sta in piedi."],
        male: ["Il cavallino arriva in una giostra di paese: {A} fa un giro, poi un altro, poi la tessera annuale."]
      } },
    "Bidone della Spazzatura": { tag: "",
      partenza: {
        ok: ["Folla al molo: {A} alza il coperchio, esce l'odore di pesce vecchio e la banchina si fa larga.",
          "Il molo è in salita: {A} sfrutta le rotelle del bidone, prende la rincorsa e vola in acqua."],
        perde: ["Passa il camion dei rifiuti e si porta via il bidone: {A} continua su una cassetta."],
        ferito: ["{A} chiude il coperchio di scatto per salpare e ci lascia il naso in mezzo: ora è una patata."]
      },
      tempesta: {
        ok: ["Vento furioso: {A} chiude il coperchio e sta dentro al riparo, tra bucce di banana, finché non smette.",
          "Il mare si agita: i gabbiani, attirati dall'odore, afferrano il bidone di {A} e lo portano al sereno."],
        perde: ["Un'onda strappa il coperchio e il bidone si riempie: {A} resta a galla su una buccia di anguria."],
        ferito: ["Un sacchetto vola in faccia a {A}: starnuti per un'ora, e un bel profumo di sardine."],
        male: ["Il bidone arriva in un centro di riciclaggio sul mare: {A} trova un lavoro fisso e non riparte."]
      } },
    "Scarpone Gigante": { tag: "",
      partenza: {
        ok: ["La folla fa muro sul molo: {A} scioglie i lacci, esce un odorino di montagna e il molo si svuota.",
          "Gli ormeggi sono annodati: {A} li tratta come stringhe, tira il capo giusto e il nodo si scioglie."],
        perde: ["Un gigante trova in porto il suo scarpone spaiato e se lo infila: {A} continua su una cassetta."],
        ferito: ["{A} inciampa nel laccio dello scarpone alla partenza: mento sul ponte e lingua morsicata."]
      },
      tempesta: {
        ok: ["Le onde sbattono sulla suola: lo scarpone ha la gomma grossa e {A} rimbalza avanti a ogni colpo.",
          "La pioggia riempie la punta: {A} si infila nel tallone, al caldo, mentre lo scarpone galleggia da sé."],
        perde: ["L'acqua riempie lo scarpone fino ai lacci: va giù con un «glup», {A} galleggia sulla linguetta."],
        ferito: ["Dallo scarpone esce un sassolino grande come un melone e rotola sull'alluce di {A}: ahi!"],
        male: ["La burrasca porta lo scarpone a un rifugio in riva al lago: polenta calda e {A} non si alza più."]
      } },
    "Bicicletta coi Braccioli": { tag: "",
      partenza: {
        ok: ["Folla sul molo: {A} suona il campanello, i braccioli stanno a galla e si parte pedalando.",
          "Gli ormeggi sono attorcigliati: {A} li aggancia alla catena e pedala all'indietro finché si sciolgono."],
        perde: ["{A} si ferma a salutare e il bambino del molo rivuole i braccioli: la bici va giù, si prosegue a nuoto."],
        ferito: ["{A} parte pedalando con la gamba del pantalone nella catena: ora ha un polpaccio a strisce."]
      },
      tempesta: {
        ok: ["Le onde sono salite: {A} pedala più forte, i braccioli tengono e la bici scala l'onda come in salita.",
          "Vento contrario: {A} mette la marcia dura, abbassa la testa e sfonda la burrasca come al Giro."],
        perde: ["Un bracciolo si buca con un fischio: la bici si inclina, va giù e {A} galleggia sull'altro bracciolo."],
        ferito: ["La sella salta su e giù a ogni onda: {A} scende a gambe larghe, come un cow-boy."],
        male: ["Una pedalata troppo forte porta {A} fino al traguardo di una gara in bici: vince un salame e resta."]
      } },
    "Salvagente a Paperella": { tag: "r",
      partenza: {
        ok: ["La folla vede la paperella e fa «ooh»: {A} le fa fare «squeee» e tutti si spostano sorridendo.",
          "I cigni bloccano l'uscita: {A} si mette in testa alla fila e loro seguono la paperella al largo."],
        perde: ["Il bagnino corre sul molo: la paperella serve in piscina. {A} la rende e parte su un tronco."],
        ferito: ["{A} si infila nella paperella troppo stretta: resta col salvagente incastrato sotto le ascelle."]
      },
      tempesta: {
        ok: ["L'onda solleva la paperella come un tappo: {A} sta a cavalcioni in cima e scende dall'altra parte.",
          "Il vento tira di lato: il becco fa da prua, la paperella starnazza e {A} segue il sereno."],
        perde: ["Il fulmine spaventa la paperella, che fa psssss e si sgonfia: {A} galleggia su un bidoncino."],
        ferito: ["La paperella sbatte la testa su quella di {A} a ogni onda: ora il bernoccolo fa «squee»."],
        male: ["La corrente porta la paperella in una piscina d'albergo: {A} resta lì a frullati, addio caccia."]
      } },
    "Tappeto Elastico": { tag: "",
      partenza: {
        ok: ["Folla sul molo: {A} ci fa un salto, plana sopra tutte le teste e il tappeto segue a rimbalzelli.",
          "Il guardiano vuole il biglietto: {A} rimbalza sopra la sbarra e atterra in mare, già in viaggio."],
        perde: ["Il circo del paese rivuole il suo tappeto: {A} lo restituisce e continua su un materassino."],
        ferito: ["{A} prova un salto prima di partire e atterra sull'ancora: ora ha il timbro di un'ancora sul sedere."]
      },
      tempesta: {
        ok: ["L'onda colpisce il tappeto da sotto: {A} rimbalza sopra la tempesta, dove splende il sole.",
          "Onde una dietro l'altra: {A} salta a tempo su ognuna e non si bagna nemmeno i calzini."],
        perde: ["Le molle saltano tutte insieme con un «dong»: il tappeto si affloscia e {A} galleggia su un cuscino."],
        ferito: ["{A} rimbalza troppo, batte contro l'albero e ora ha il naso a forma di virgola."],
        male: ["Il salto più alto porta {A} in un parco giochi: fa la fila per il prossimo turno e non torna più."]
      } },
    "Frigorifero Spento": { tag: "",
      partenza: {
        ok: ["La folla si accalca: {A} apre lo sportello, esce odore di formaggio dimenticato e il molo si fa largo.",
          "Il guardiano ha caldo: {A} gli lascia infilare la testa nel frigo e lui alza la sbarra del porto."],
        perde: ["Il padrone di casa rivuole il frigorifero con dentro il suo yogurt: {A} continua su una cassetta."],
        ferito: ["Lo sportello sbatte alla partenza sul piede di {A}: ora cammina come un pinguino."]
      },
      tempesta: {
        ok: ["La pioggia scroscia: {A} si ripara sotto lo sportello aperto come sotto una tettoia, e il frigo galleggia.",
          "Il mare si agita: {A} usa lo sportello aperto come timone, e il frigo gira esattamente dove serve."],
        perde: ["La guarnizione cede: l'acqua entra, il frigo va giù, {A} galleggia sul cassetto della verdura."],
        ferito: ["Il frigo rotola e un barattolo di maionese si apre in testa a {A}: ciuffo lucido e unto."],
        male: ["La burrasca porta il frigo da una nonna: lei lo riaccende, adotta {A} e non si riparte più."]
      } },
    "Barca di Cioccolato": { tag: "",
      partenza: {
        ok: ["La folla la guarda con l'acquolina: {A} promette un quadretto a tutti e il molo si fa da parte.",
          "Gli ormeggi sono stretti: {A} stacca un quadratino di prua, e la barca passa di precisione."],
        perde: ["Sotto il sole del molo la barca diventa una pozza di budino: {A} prende un canotto."],
        ferito: ["{A} assaggia la nave per controllare se è buona: ora ha il mal di pancia al fondente."]
      },
      tempesta: {
        ok: ["La tempesta è gelida: il cioccolato diventa duro come una corazza e {A} fischietta tra le onde.",
          "Onde alte: la barca di cioccolato galleggia come un torrone e {A} le scavalca leccandosi le dita."],
        perde: ["La pioggia calda la fa sciogliere a fiumi: la barca se ne va in cioccolata e {A} nuota."],
        ferito: ["{A} scivola sul ponte mezzo sciolto e batte il ginocchio: ora zoppica e profuma di cacao."],
        male: ["La barca approda in una fiera dei dolci: {A} si siede al banco e la gara prosegue senza."]
      } },
    "Due Sci Legati": { tag: "",
      partenza: {
        ok: ["La folla fa muro: {A} si dà la spinta coi bastoncini, grida «pista!» e sfreccia tra le gambe.",
          "Il molo è in discesa: {A} piega le ginocchia, fa lo slalom tra le casse e finisce dritto in mare."],
        perde: ["Gli sci si incrociano al primo passo: il nodo salta, uno va di qua e uno di là, {A} va a nuoto."],
        ferito: ["Alla partenza uno sci parte e l'altro no: {A} fa la spaccata e ora cammina a compasso."]
      },
      tempesta: {
        ok: ["Le onde sono montagne: {A} le scia in discesa a zig zag e supera la burrasca senza fermarsi.",
          "Il vento soffia forte: {A} apre la giacca come una vela, gli sci filano e le nuvole restano indietro."],
        perde: ["Il nodo tra gli sci si scioglie sull'onda: ognuno se ne va per conto suo, {A} si aggrappa a una boa."],
        ferito: ["Un'onda ghiacciata si infila nello scarpone di {A}: piedi gelati e starnuti a raffica."],
        male: ["La tempesta porta gli sci fino alla neve: {A} trova la cioccolata calda in baita e non scende più."]
      } },

    // ---------------- 🦜 LA CIURMA ----------------
    "Nostromo con Trent'Anni di Mare": { tag: "",
      bonaccia: {
        ok: ["Il Nostromo lecca un dito, fiuta il vento dietro lo scoglio e ci porta la nave: {A} rifiorisce.",
          "Il Nostromo cucina la zuppa di sua nonna: {A} la spazzola, riprende colore e afferra un remo."],
        scappa: ["«Mai visto un mare così noioso»: il Nostromo va in pensione e regala a {A} il suo fischietto."],
        ferito: ["Il Nostromo fa remare tutti a tempo di fischietto: si riparte, ma a {A} restano i fischi nelle orecchie."],
        male: ["«Aspettiamo il vento», dice il Nostromo. Passa un peschereccio: {A} sale e torna a casa. ¦ Lui aspetta."]
      },
      ammutinamento: {
        ok: ["Il Nostromo alza un sopracciglio e i ribelli tornano a lucidare il ponte: {A} non deve dire una parola.",
          "I marinai vogliono le ferie. Il Nostromo racconta le sue per ore: tutti russano e {A} comanda in pace."],
        scappa: ["I ribelli eleggono il Nostromo capo del sindacato: ora ha troppe riunioni per stare con {A}."],
        ferito: ["Il Nostromo calma i ribelli a secchiate d'acqua: una prende {A} in pieno e parte il raffreddore."],
        male: ["Il Nostromo conta i voti: tutti per il cuoco. {A} scende all'isola più vicina. ¦ Regole sono regole."]
      } },
    "Jack Sparrow": { tag: "r",
      bonaccia: {
        ok: ["Jack Sparrow corre avanti e indietro agitando le braccia: la nave dondola, parte e {A} ride di gusto.",
          "La bussola di Jack punta ciò che più si desidera: una gelateria galleggiante. {A} fa il bis e si riparte."],
        scappa: ["Jack Sparrow avvista la Perla Nera, fa un inchino storto a {A} e si tuffa per inseguirla."],
        ferito: ["Jack Sparrow insegna la sua camminata storta per muovere la nave: parte, e a {A} resta il mal di mare."],
        male: ["Jack dà il suo cappello a {A}, si tiene la nave e salpa: si festeggia al bar del porto. ¦ Affarone."]
      },
      ammutinamento: {
        ok: ["Jack fa ai ribelli un discorso senza capo né coda: storditi, ringraziano {A} e tornano al lavoro.",
          "Jack fa credere ai ribelli che c'è una nave di dolci dietro lo scoglio: corrono a remare per {A}."],
        scappa: ["I ribelli inseguono Jack Sparrow per un vecchio debito: lui saluta {A} e scappa su una botte."],
        ferito: ["Jack sfugge ai ribelli correndo in tondo e travolge {A}: segno di stivale sulla pancia."],
        male: ["Jack Sparrow propone un voto, lo trucca e diventa capitano lui: {A} finisce a mollo. ¦ Capitan Jack."]
      } },
    "Timoniera Infallibile": { tag: "",
      bonaccia: {
        ok: ["La Timoniera trova nell'acqua ferma una corrente larga un metro e ci infila la nave: {A} rifiorisce.",
          "La Timoniera parcheggia sotto l'unica nuvola del mare: all'ombra {A} torna in forma e sale il vento. ¦ In retromarcia."],
        scappa: ["Col mare piatto la Timoniera si annoia: passa a guidare il traghetto e saluta {A} con la sirena."],
        ferito: ["La Timoniera cerca il vento girando in tondo: lo trova, ma a {A} resta un capogiro da giostra."],
        male: ["La Timoniera accosta «un attimo» al molo: {A} scende per un gelato, la nave riparte in perfetto orario."]
      },
      ammutinamento: {
        ok: ["I ribelli vogliono il timone. La Timoniera fa una curva sola: finiscono tutti seduti e {A} comanda ancora.",
          "«Chi vuole guidare?» La Timoniera indica trenta scogli in fila: i ribelli tornano a pulire e {A} ride."],
        scappa: ["I ribelli offrono alla Timoniera un timone col sedile riscaldato: passa con loro e {A} resta senza autista."],
        ferito: ["La Timoniera sterza di colpo per far cadere i ribelli: cade anche {A}, di sedere, sul secchio."],
        male: ["I ribelli vincono e la Timoniera obbedisce: porta {A} a casa senza sbagliare una svolta. ¦ Arrivo previsto."]
      } },
    "Il Gigante Buono": { tag: "r",
      bonaccia: {
        ok: ["Il Gigante soffia sulla vela piano piano, per non romperla: la nave vola e {A} si riprende.",
          "Il Gigante culla {A} nel palmo della mano canticchiando: dopo il sonnellino tornano le forze e il vento."],
        scappa: ["Il Gigante vede un villaggio col ponte rotto, si sdraia sul fiume per fare da ponte e saluta {A}."],
        ferito: ["Il Gigante starnutisce contro la vela: si riparte a razzo e {A} ha la riga dei capelli al contrario."],
        male: ["Il Gigante vuole dare una spintarella alla nave, ma è troppo forte: {A} atterra nel prato di casa."]
      },
      ammutinamento: {
        ok: ["Il Gigante abbraccia tutti i ribelli insieme: dopo un minuto di coccole tornano docili da {A}.",
          "Il Gigante si siede a fare il solletico ai ribelli con un dito: ridono tanto che giurano fedeltà a {A}."],
        scappa: ["I ribelli, in lacrime, chiedono al Gigante di restare con loro: non sa dire di no e {A} saluta."],
        ferito: ["Il Gigante dà a {A} una pacca di coraggio davanti ai ribelli: schiena piegata a fisarmonica."],
        male: ["Il Gigante mette pace separando tutti: i ribelli di qua, {A} di là, su un'isola con la merenda."]
      } },
    "Sirena Amica": { tag: "r",
      bonaccia: {
        ok: ["La Sirena canta, le balene arrivano ad ascoltare e spingono la nave: {A} balla sul ponte.",
          "{A} si scioglie dal caldo: la Sirena schizza acqua fresca con la coda e soffia nella vela. Si riparte."],
        scappa: ["Un tritone col ciuffo invita la Sirena a un gelato: lei si tuffa e manda a {A} un bacio."],
        ferito: ["La Sirena canta la ninna nanna per passare il tempo: {A} dorme al sole e si sveglia color aragosta."],
        male: ["La Sirena mostra a {A} la sua grotta col divano di spugne: troppo comodo per ripartire. ¦ Si sta."]
      },
      ammutinamento: {
        ok: ["La Sirena canta una canzone sulla mamma: i ribelli piangono, abbracciano {A} e lavano i piatti.",
          "I ribelli chiedono un capitano migliore. La Sirena elenca le virtù di {A} in rima: si convincono."],
        scappa: ["La Sirena litiga coi marinai sul coro, si offende e saluta {A} con uno schizzo. ¦ Era stonato."],
        ferito: ["La Sirena fa un acuto per zittire i ribelli: tacciono tutti, ma a {A} fischiano le orecchie."],
        male: ["La Sirena canta troppo bene: i ribelli la fanno capitana e {A} va a mollo tra gli applausi."]
      } },
    "Polpo con Otto Sciabole": { tag: "",
      bonaccia: {
        ok: ["Il Polpo rema con otto sciabole insieme: la nave schizza in avanti e {A} si gode l'aria in faccia.",
          "Il Polpo affetta un'anguria in mille spicchi a passo di danza: {A} si rinfresca e si riparte."],
        scappa: ["Un salumiere offre lavoro al Polpo, che affetta a tempo di record: lui saluta {A} con un tentacolo."],
        ferito: ["Il Polpo scioglie la vela a sciabolate: si parte, ma rade a {A} mezzo sopracciglio."],
        male: ["Il Polpo rema così forte che la nave fa un giro e {A} vola su un peschereccio di passaggio."]
      },
      ammutinamento: {
        ok: ["Il Polpo fa la rotazione delle otto sciabole: i ribelli ci ripensano e lucidano gli stivali a {A}.",
          "Con una sciabola a testa il Polpo taglia le bretelle agli otto capi ribelli: braghe giù e {A} comanda."],
        scappa: ["I ribelli vogliono mettere il Polpo al brodo: lui non la prende bene, saluta {A} e sguscia in mare."],
        ferito: ["Il Polpo, impegnato con otto sciabole, pesta il piede di {A} con un tentacolo libero: dita a salsiccia."],
        male: ["I ribelli promettono al Polpo sabbia e conchiglie: cambia squadra e {A} va giù dalla passerella."]
      } },
    "Maestro d'Ascia": { tag: "r",
      bonaccia: {
        ok: ["Il Maestro d'Ascia intaglia due remi enormi da una panca: si riparte e remando {A} ritrova il buonumore.",
          "Il Maestro d'Ascia costruisce a {A} una sdraio col tettuccio: un pisolino, una forza nuova e torna il vento."],
        scappa: ["Il Maestro d'Ascia si fa una barchetta con gli avanzi, ci sta solo lui: saluta {A} e rema a casa."],
        ferito: ["Il Maestro d'Ascia fa un remo col primo legno che trova: era la sedia di {A}. Botta al fondoschiena."],
        male: ["Il Maestro d'Ascia fa una zattera con ombrellone: {A} ci sale e parte in vacanza con la corrente."]
      },
      ammutinamento: {
        ok: ["Il Maestro d'Ascia sega l'asse sotto i ribelli: finiscono nella stiva e {A} chiude il coperchio.",
          "I ribelli vogliono letti veri. Il Maestro d'Ascia ne fa sei in un'ora e tutti tornano a obbedire a {A}. ¦ A castello."],
        scappa: ["I ribelli chiedono al Maestro d'Ascia una casetta sull'albero: va a farla su un'isola e {A} lo aspetta ancora."],
        ferito: ["Il Maestro d'Ascia agita l'ascia e i ribelli scappano: le schegge finiscono tutte nei calzini di {A}."],
        male: ["I ribelli vogliono una porta d'uscita: il Maestro d'Ascia la monta nello scafo e {A} finisce a mollo."]
      } },
    "Cuoco Stellato": { tag: "",
      bonaccia: {
        ok: ["Il Cuoco trasforma l'ultima cipolla in un piatto da tre stelle: {A} rifiorisce e si rema con gusto.",
          "Il Cuoco fa a {A} la torta della nonna, senza schiume né pinzette: occhi lucidi, forze nuove e vento."],
        scappa: ["Un ristorante di lusso chiama il Cuoco: si toglie il grembiule e lascia {A} coi cracker."],
        ferito: ["Il Cuoco fa assaggiare a {A} la salsa all'aglio: si riparte, ma con un alito da drago."],
        male: ["Il Cuoco serve a {A} una porzione così piccola che si torna a casa a mangiare sul serio. ¦ Raffinata."]
      },
      ammutinamento: {
        ok: ["I ribelli vogliono un'altra zuppa: il Cuoco serve l'anatra al limone, si inginocchiano e {A} ride.",
          "Il Cuoco promette il dolce a chi obbedisce: i ribelli annusano l'aria e corrono agli ordini di {A}."],
        scappa: ["I ribelli offrono al Cuoco una cucina col forno vero: passa con loro e {A} torna alle scatolette."],
        ferito: ["Il Cuoco fa una fiammata in padella per spaventare i ribelli: scappano, e {A} resta senza sopracciglia."],
        male: ["Il Cuoco passa coi ribelli e addormenta {A} con un risotto: risveglio sul divano di casa."]
      } },
    "Vedetta con la Vista d'Aquila": { tag: "",
      bonaccia: {
        ok: ["La Vedetta vede una foglia tremare su un'isola lontanissima: si rema fin lì e {A} si riprende col vento.",
          "La Vedetta scorge un carretto di granite su una barca: {A} ne prende due, rinasce e si riparte."],
        scappa: ["La Vedetta scorge in Australia un faro che cerca personale: parte a nuoto e saluta {A}."],
        ferito: ["«Vento!» grida la Vedetta. {A} corre a guardare, inciampa nel secchio e ci guadagna un bernoccolo."],
        male: ["La Vedetta avvista il traghetto per casa e il profumo di lasagne: {A} sale al volo. ¦ Era domenica."]
      },
      ammutinamento: {
        ok: ["La Vedetta urla chi nasconde biscotti sotto il cuscino: i ribelli si accusano tra loro e {A} ride.",
          "Dall'albero la Vedetta legge il piano scritto su un tovagliolo: {A} serve il dolce e tutti fan pace."],
        scappa: ["«Vedo già come finisce», dice la Vedetta: cala un canotto e a {A} lascia il cannocchiale."],
        ferito: ["La Vedetta lascia cadere il cannocchiale sui ribelli e prende {A} sul naso, ora gonfio come un fico."],
        male: ["La Vedetta annuncia una rivolta di mille uomini: erano tre. {A} è già a nuoto verso il peschereccio."]
      } },
    "Dottoressa di Bordo": { tag: "",
      bonaccia: {
        ok: ["La Dottoressa prescrive limonata e ventaglio: {A} torna in forma e rema con tanta forza che si riparte.",
          "La Dottoressa ascolta il mare con lo stetoscopio, trova il vento e visita {A}: guarigione completa."],
        scappa: ["La Dottoressa riceve una chiamata urgente da un tricheco col raffreddore e lascia {A} con lo sciroppo."],
        ferito: ["La Dottoressa dà a {A} uno sciroppo amarissimo: lo sbuffo gonfia la vela, ma la faccia resta storta."],
        male: ["La Dottoressa ordina riposo assoluto su un'isola: {A} obbedisce e il resto della caccia salta."]
      },
      ammutinamento: {
        ok: ["La Dottoressa diagnostica la «ribellite»: si cura solo obbedendo a {A}. Tutti corrono ai remi.",
          "La Dottoressa minaccia una puntura a chi alza la voce: silenzio totale e {A} resta al timone."],
        scappa: ["La Dottoressa, stufa di visitare marinai capricciosi, apre uno studio a terra e saluta {A}."],
        ferito: ["La Dottoressa medica un ribelle e fascia per sbaglio {A} fino alle orecchie: una mummia al timone."],
        male: ["La Dottoressa certifica che il comando fa male a {A}: ribelli contenti e scialuppa pronta."]
      } },
    "Cannoniere che Non Sbaglia Mai": { tag: "r",
      bonaccia: {
        ok: ["Il Cannoniere spara a una noce di cocco lontana: cade in braccio a {A}, e il botto sveglia il vento.",
          "Il Cannoniere spara all'indietro e la nave parte col rinculo: l'aria in faccia rimette {A} in forma. ¦ Calcolato."],
        scappa: ["Il Cannoniere vince al tiro a segno cento peluche e corre a portarli ai nipoti: uno lo lascia a {A}."],
        ferito: ["Il Cannoniere spara per smuovere l'aria: la nave parte e a {A} restano le orecchie che suonano."],
        male: ["Il Cannoniere spara la palla con la fune al traghetto di passaggio: {A} si aggrappa e arriva a casa."]
      },
      ammutinamento: {
        ok: ["Il Cannoniere spara un colpo solo e taglia le bretelle a tutti i ribelli: con le braghe giù obbediscono a {A}.",
          "Un ribelle alza il cartello di protesta: il Cannoniere gli centra il manico e {A} si gode gli applausi."],
        scappa: ["Il Cannoniere vince al tiro a segno cento peluche e sbarca per portarli ai nipoti: {A} resta senza mira."],
        ferito: ["Il Cannoniere spara sopra i ribelli e stacca il pentolone: la zuppa calda finisce sui piedi di {A}."],
        male: ["I ribelli caricano {A} nel cannone e il Cannoniere non sbaglia: atterraggio morbido nell'orto della mamma."]
      } },
    "Spadaccina Mascherata": { tag: "",
      bonaccia: {
        ok: ["La Spadaccina taglia il laccio di una vela dimenticata: si apre, prende un soffio e {A} rifiorisce.",
          "La Spadaccina intaglia un'anguria a forma di rose per {A}: tornano il sorriso, le forze e pure il vento."],
        scappa: ["La Spadaccina sente di un prepotente in città: si cala la maschera, parte in barca e pianta lì {A}."],
        ferito: ["La Spadaccina fa vento mulinando la spada: si riparte, ma a {A} manca mezza frangetta."],
        male: ["La Spadaccina consiglia un po' di riposo, chiama il traghetto e fa salire {A} con un inchino."]
      },
      ammutinamento: {
        ok: ["La Spadaccina incide una «S» sul cappello del capo ribelle: diventa bianco e chiede scusa a {A}.",
          "La Spadaccina traccia una riga sul ponte davanti a {A}: nessun ribelle osa passarla e la rivolta si sgonfia."],
        scappa: ["Il capo ribelle perde un duello e porta fiori alla Spadaccina: se ne vanno a braccetto, senza {A}."],
        ferito: ["La Spadaccina si inchina dopo la vittoria e il manico della spada finisce nell'occhio di {A}."],
        male: ["Sotto la maschera c'era la sorella del capo ribelle: {A} finisce a mollo. ¦ Colpo di scena."]
      } },
    "Balena Riconoscente": { tag: "r",
      bonaccia: {
        ok: ["La Balena si ricorda di quella spina che {A} le tolse: spinge la nave col muso e fa la doccia a tutti.",
          "La Balena sputa acqua fresca sul ponte: {A} si rianima e la scia del tuffo fa ripartire la nave."],
        scappa: ["Favore ripagato, dice la Balena: un ultimo spruzzo in faccia a {A} e via dalle cugine."],
        ferito: ["La Balena starnutisce in pieno sul ponte: la nave parte a razzo, {A} si ritrova con un'alga in testa."],
        male: ["La Balena, per ringraziare, porta {A} in groppa fino a un'isola da sogno. La nave aspetta ancora."]
      },
      ammutinamento: {
        ok: ["La Balena alza la testa e guarda i ribelli dall'alto: in un attimo sono tutti amici di {A}.",
          "La Balena canta una nota così bassa che i ribelli dimenticano perché erano arrabbiati con {A}."],
        scappa: ["Troppe urla per la Balena: un colpo di coda e va a cercare un mare silenzioso, lontano da {A}."],
        ferito: ["La Balena schiaffeggia l'acqua per zittire tutti: {A} si prende l'onda e mezz'ora di singhiozzo."],
        male: ["I ribelli offrono plancton alla Balena, che cambia squadra: un colpo di coda e {A} finisce a mollo."]
      } },
    "Capitana dei Sette Mari": { tag: "",
      bonaccia: {
        ok: ["La Capitana conosce un vento segreto del terzo mare: fischia due note, arriva e {A} si riprende.",
          "La Capitana racconta a {A} le sue cento bonacce: con quella grinta si rema e si riparte."],
        scappa: ["La Capitana ricorda di avere un ottavo mare da scoprire: saluta {A} con un cenno di tricorno."],
        ferito: ["La Capitana fa remare {A} per l'onore dei sette mari: il vento torna, le braccia sono due spaghetti."],
        male: ["La Capitana decide che qui serve una mano esperta e prende il timone: {A} sbarca al primo porto."]
      },
      ammutinamento: {
        ok: ["La Capitana batte lo stivale una volta sola: i ribelli si mettono in fila e salutano {A}.",
          "«Ho domato sette ciurme», dice la Capitana: i ribelli, impressionati, chiedono scusa a {A}."],
        scappa: ["La Capitana non comanda con chi si lamenta della zuppa: raccoglie il baule e pianta {A}."],
        ferito: ["La Capitana tira una frustata per aria che porta via il cappello di {A} con un bel po' di capelli."],
        male: ["I ribelli chiedono di avere la Capitana al comando, lei non sa dire di no: {A} finisce a mollo."]
      } },
    "Inventore di Bordo": { tag: "",
      bonaccia: {
        ok: ["L'Inventore attacca venti ventagli alla ruota del timone: soffiano sulla vela e su {A}, che rifiorisce.",
          "L'Inventore trasforma una pentola in gelatiera: {A} torna in forma e la manovella fa girare l'elica."],
        scappa: ["L'Inventore prova lo zaino a elica: funziona benissimo, non si spegne più e sparisce. {A} saluta col cappello."],
        ferito: ["La macchina del vento dell'Inventore parte al massimo: la nave vola e {A} resta coi capelli dritti."],
        male: ["«Premi il bottone rosso», dice l'Inventore. {A} preme e vola col sedile fino a casa. ¦ Funziona."]
      },
      ammutinamento: {
        ok: ["L'Inventore accende la macchina del solletico: i ribelli ridono tanto che giurano fedeltà a {A}.",
          "I ribelli non vogliono più pelare patate. L'Inventore monta i pedali al pelapatate e tutti fanno pace con {A}."],
        scappa: ["I ribelli promettono all'Inventore un'officina vera: passa con loro e lascia a {A} un bullone per ricordo."],
        ferito: ["La rete automatica dell'Inventore prende i ribelli e pure {A}, che resta a quadretti."],
        male: ["L'Inventore mostra ai ribelli la catapulta nuova, {A} fa da prova: splash, a mollo. ¦ Collaudata."]
      } },
    "Ninja in Vacanza": { tag: "",
      bonaccia: {
        ok: ["Il Ninja scala l'albero in ciabatte, avvista un soffio di vento e {A} ritrova le forze remando fin là.",
          "Senza fare un rumore il Ninja mette in mano a {A} una spremuta con l'ombrellino: forze e vento."],
        scappa: ["Finite le ferie, il Ninja si rimette in nero e sparisce in una nuvoletta: {A} tossisce."],
        ferito: ["Il Ninja spalma la crema a {A} con un massaggio segreto: si riparte, ma la schiena fa «crac»."],
        male: ["Il Ninja convince {A} che le ferie sono sacre: tutti a casa, sul divano, col telefono spento."]
      },
      ammutinamento: {
        ok: ["Il Ninja lancia le ciabatte senza alzarsi dalla sdraio: due centri, e i ribelli si arrendono a {A}.",
          "Di notte il Ninja annoda insieme i lacci dei ribelli: al mattino cadono a catena e {A} comanda."],
        scappa: ["I ribelli promettono al Ninja l'ombrellone in prima fila: passa con loro e {A} se ne accorge a cena."],
        ferito: ["Il Ninja lancia una bomba di fumo: i ribelli scappano e a {A} resta una tosse da caminetto."],
        male: ["«Sono in ferie», dice il Ninja, e non muove un dito: i ribelli mandano {A} a mollo."]
      } },
    "Delfino Guida": { tag: "",
      bonaccia: {
        ok: ["Il Delfino salta, indica col muso dove soffia il vento e tira la fune: {A} sorride e si riparte.",
          "{A} si affloscia sul ponte: il Delfino fa un tuffo, schizza acqua fresca e richiama il vento."],
        scappa: ["Nel mare piatto il Delfino sbadiglia, fischia un saluto a {A} e va a fare salti davanti a un traghetto."],
        ferito: ["Il Delfino tira la nave con uno strappo improvviso: {A} batte il sedere e non si siede più."],
        male: ["Il Delfino porta {A} a un parco acquatico col biglietto omaggio: con quegli scivoli, chi riparte?"]
      },
      ammutinamento: {
        ok: ["Il Delfino fa una capriola e l'intera ciurma ribelle si affaccia a filmare: {A} riprende il timone.",
          "Il Delfino ride in faccia al capo dei ribelli finché scoppia a ridere pure quello: pace con {A}."],
        scappa: ["Tra urla e forchette il Delfino capisce l'aria che tira: un salto, uno spruzzo su {A} e non si vede più."],
        ferito: ["Il Delfino schizza i ribelli per calmarli, ma centra {A}: occhi rossi di sale per tutto il viaggio."],
        male: ["I ribelli hanno più pesciolini e il Delfino cambia squadra: un colpo di coda e {A} è in acqua."]
      } },
    "Cartografa Reale": { tag: "",
      bonaccia: {
        ok: ["La Cartografa trova sulla carta un fiume di corrente a due passi: {A} rema fin lì e rifiorisce.",
          "La Cartografa piega la carta a ventaglio e la agita sotto il naso di {A}: rinasce e si riparte."],
        scappa: ["La Cartografa nota un'isola che non è sulla carta: parte col compasso a disegnarla, senza {A}."],
        ferito: ["La Cartografa usa la carta più grande del mondo come vela: si parte, e la polvere fa starnutire {A}."],
        male: ["La Cartografa segna un'isola perfetta per riposare: {A} ci va e non ha più voglia di tornare."]
      },
      ammutinamento: {
        ok: ["La Cartografa mostra ai ribelli che senza {A} si gira in tondo per mesi: tornano ai loro posti.",
          "I ribelli vogliono cambiare rotta. La Cartografa disegna una freccia verso la cucina: pace con {A}."],
        scappa: ["I ribelli macchiano di sugo la carta più bella: la Cartografa sbotta, la arrotola e saluta {A}."],
        ferito: ["La Cartografa lancia il mappamondo a chi urla e centra il piede di {A}: alluce a palloncino."],
        male: ["La Cartografa mostra ai ribelli una rotta senza capitano: seguono quella e {A} va a mollo."]
      } },
    "Venti Rematori Vichinghi": { tag: "r",
      bonaccia: {
        ok: ["I Venti Rematori Vichinghi danno un colpo di remi e la nave schizza via: con l'aria in faccia {A} rifiorisce.",
          "I Rematori Vichinghi intonano la ninna nanna del fiordo e remano piano: {A} dorme e si sveglia in forma."],
        scappa: ["I Vichinghi sentono profumo di aringhe: remano via tutti e venti con la loro scialuppa e salutano {A}."],
        ferito: ["I Vichinghi remano così forte che la nave fa un balzo: {A} batte il naso sull'albero. ¦ Che partenza."],
        male: ["I Rematori Vichinghi sbagliano verso tutti insieme: in un attimo {A} è al porto di casa, parcheggio fatto."]
      },
      ammutinamento: {
        ok: ["Venti Vichinghi si alzano in piedi insieme dietro {A}: i ribelli si ricordano che il ponte va lavato.",
          "I ribelli chiedono più pause. I Vichinghi offrono un torneo di braccio di ferro e {A} torna al comando."],
        scappa: ["I Vichinghi scoprono che a bordo manca la sauna: caricano i remi in spalla e lasciano {A} a metà strada."],
        ferito: ["I Vichinghi festeggiano la vittoria sui ribelli lanciando {A} in aria: al terzo lancio nessuno prende."],
        male: ["I Vichinghi votano con un urlo il nuovo capitano: tocca al cuoco, e {A} va a remare in un pedalò."]
      } },
    "Meteorologo che ci Prende Sempre": { tag: "",
      bonaccia: {
        ok: ["«Vento alle tre e un quarto», dice il Meteorologo. Alle tre e un quarto si parte e {A} sta benone.",
          "Il Meteorologo annuncia a {A} un sorriso per le cinque: alle cinque in punto ride, e soffia il vento."],
        scappa: ["Il Meteorologo prevede una chiamata dalla tv: squilla il telefono, saluta {A} e va."],
        ferito: ["«Raffica tra tre secondi», dice il Meteorologo, ma {A} non si sposta: la vela in piena faccia."],
        male: ["Il Meteorologo consulta le nuvole: «Per {A}, ritorno a casa». Ci prende sempre: ecco il traghetto."]
      },
      ammutinamento: {
        ok: ["Il Meteorologo annuncia pioggia solo sui ribelli: cade davvero, corrono sottocoperta e {A} ride.",
          "«Domani darete ragione a {A}», dice il Meteorologo ai ribelli. Non sbaglia mai: smettono subito."],
        scappa: ["Il Meteorologo prevede che vinceranno i ribelli e, per non sbagliare, passa con loro lasciando {A}."],
        ferito: ["Il Meteorologo predice un fulmine sul capo ribelle: arriva, e la scossa drizza i capelli pure a {A}."],
        male: ["Il Meteorologo picchietta il barometro: «{A} a mollo in giornata». Puntualissimo. ¦ Splash."]
      } },
    "Mastro Velaio": { tag: "",
      bonaccia: {
        ok: ["Il Velaio cuce una vela leggera come un lenzuolo: basta un sospiro di {A} e la nave parte.",
          "Il Velaio fa un'amaca con un pezzo di vela: {A} schiaccia un pisolino, si sveglia in forma e c'è brezza."],
        scappa: ["Senza vento, niente vele da cucire: il Velaio apre una sartoria su un molo e manda a {A} un biglietto."],
        ferito: ["Il Velaio cuce per sbaglio le scarpe di {A} alla vela: si riparte, ma a piedi nudi sul ponte che scotta."],
        male: ["Il Velaio cuce un materassino con la vela: {A} si sdraia e la corrente fa il resto, fino a casa."]
      },
      ammutinamento: {
        ok: ["Mentre i ribelli discutono, il Velaio cuce le loro maniche insieme: {A} decide ogni cosa con comodo.",
          "I ribelli hanno le camicie strappate. Il Velaio le rattoppa e le ricama: tornano tutti fedeli a {A}."],
        scappa: ["I ribelli usano la vela come striscione: il Velaio, offeso, raccoglie aghi e fili e scende. Ciao {A}."],
        ferito: ["Il Velaio tira un filo per fermare i ribelli e fa inciampare {A}: ginocchia sbucciate e due toppe."],
        male: ["Il Velaio cuce ai ribelli una bandiera nuova, con un altro nome. {A} scende: il posto è preso."]
      } },
    "Orso Marinaio": { tag: "",
      bonaccia: {
        ok: ["L'Orso soffia sulla vela con i polmoni da caverna: parte la nave e a {A} torna il sorriso.",
          "L'Orso abbraccia {A} e pesca un pesce grosso per la cena: pancia piena, forza tornata e si rema."],
        scappa: ["L'Orso fiuta un'isola piena di miele, si tuffa di pancia e non si volta a guardare {A}."],
        ferito: ["L'Orso incoraggia {A} con una pacca: dallo spavento si rema fino al vento, ma col torcicollo."],
        male: ["L'Orso abbraccia {A} e si addormenta: un cuscino così morbido che la nave se ne va. ¦ Pazienza."]
      },
      ammutinamento: {
        ok: ["L'Orso fa un solo grugnito: i ribelli lavano il ponte fischiettando e portano il caffè a {A}.",
          "L'Orso si siede sul baule delle lamentele e non si alza più: i ribelli rinunciano e salutano {A}."],
        scappa: ["I ribelli toccano il miele dell'Orso: offesa gravissima. Se ne va col barattolo e {A} resta a guardare."],
        ferito: ["L'Orso si gira di colpo per zittire i ribelli e dà una culata a {A}: fondoschiena dolorante."],
        male: ["I ribelli offrono all'Orso dieci barattoli di miele: vota per loro e {A} finisce a mollo."]
      } },
    "Sollevatrice di Ancore": { tag: "",
      bonaccia: {
        ok: ["La Sollevatrice lancia l'ancora lontanissimo e tira la catena: la nave scivola in avanti e {A} rifiorisce.",
          "La Sollevatrice fa fare pesi a {A} con due angurie: poi le mangiano, tornano le forze e pure il vento."],
        scappa: ["La Sollevatrice vede sull'isola un campione di sollevamento massi: nasce l'amore e {A} resta senza muscoli."],
        ferito: ["La Sollevatrice fa vento con la porta della stiva: la nave parte e {A} si prende un colpo d'aria al collo."],
        male: ["La Sollevatrice solleva l'intera barca di un pescatore, ci mette {A} e la posa sulla rotta di casa."]
      },
      ammutinamento: {
        ok: ["La Sollevatrice alza la panca coi ribelli sopra: li posa solo quando chiedono scusa a {A}.",
          "I ribelli vogliono un altro capitano. La Sollevatrice porta {A} in trionfo sulle spalle e li convince."],
        scappa: ["I ribelli aprono una palestra con la Sollevatrice: se ne va con loro e {A} non ha l'iscrizione."],
        ferito: ["La Sollevatrice abbraccia {A} davanti ai ribelli per mostrare da che parte sta: schiena scricchiolante."],
        male: ["Perfino la Sollevatrice ha votato contro: prende {A} come un pacco e lo deposita su uno scoglio comodo."]
      } },
    "Fantasma del Vecchio Capitano": { tag: "r",
      bonaccia: {
        ok: ["Il Fantasma fa «buuu» nella vela: un soffio gelido, la nave parte e {A} torna in forma col fresco.",
          "«La mia bonaccia durò trent'anni», racconta il Fantasma: a {A} torna subito l'allegria, e pure il vento."],
        scappa: ["Il Fantasma trova un castello con la soffitta libera: saluta {A} uscendo attraverso lo scafo."],
        ferito: ["Il Fantasma abbraccia {A} per rinfrescare: si riparte con un raffreddore dell'altro mondo."],
        male: ["Il Fantasma spiega a {A} le gioie della pensione: si va insieme a vivere in un faro tranquillo."]
      },
      ammutinamento: {
        ok: ["Il Fantasma sbuca dal pentolone dei ribelli: urlano, corrono a lavare il ponte e {A} comanda.",
          "Di notte il Fantasma sussurra ai ribelli di voler bene a {A}: al mattino portano la colazione a letto."],
        scappa: ["I ribelli offrono al Fantasma un lenzuolo pulito: trasloca da loro e saluta {A} dall'oblò."],
        ferito: ["Il Fantasma attraversa i ribelli e poi pure {A}: brividi e denti che battono fino a sera."],
        male: ["Il Fantasma ha nostalgia del comando, coi ribelli si riprende il timone e {A} scende al molo."]
      } },
    "Interprete di Cento Lingue": { tag: "",
      bonaccia: {
        ok: ["L'Interprete parla gabbianese: un gabbiano spiega dove tira vento e {A} torna a fischiettare.",
          "L'Interprete chiede a una balena, in balenese, «ci dai una spinta?»: si riparte e {A} si gode il fresco."],
        scappa: ["Un congresso di foche cerca qualcuno per la traduzione: l'Interprete saluta {A} in foca e si tuffa."],
        ferito: ["L'Interprete parla ai pesci volanti: con le ali fanno vento, ma uno si schianta sul naso di {A}."],
        male: ["L'Interprete traduce male «remiamo» in «scendete»: {A} obbedisce e sbarca su una spiaggia. ¦ Pardon."]
      },
      ammutinamento: {
        ok: ["L'Interprete traduce «vogliamo un altro capitano» con «ti adoriamo»: {A} distribuisce abbracci.",
          "I ribelli urlano tutti insieme: l'Interprete traduce solo «grazie, capitano» e {A} si commuove. Pace fatta."],
        scappa: ["Basta parolacce da tradurre: l'Interprete sceglie il silenzio di una biblioteca, lontano da {A}."],
        ferito: ["L'Interprete traduce la lite urlando in dieci lingue nell'orecchio di {A}, che adesso fischia."],
        male: ["L'Interprete traduce fedelmente quello che {A} pensa dei marinai: finisce a mollo a spiegarsi."]
      } },
    "Ammiraglio Passato ai Pirati": { tag: "",
      bonaccia: {
        ok: ["L'Ammiraglio dà il ritmo dei remi come in parata: la nave fila e {A} mangia il suo gelato in pace.",
          "L'Ammiraglio apre la scorta d'emergenza della Marina: aranciata fresca, {A} rinasce e si riparte."],
        scappa: ["L'Ammiraglio riceve una pensione dalla Marina, si rimette la parrucca e saluta {A} sull'attenti."],
        ferito: ["L'Ammiraglio impone la marcia sul ponte rovente: il vento arriva, le vesciche ai piedi di {A} pure."],
        male: ["L'Ammiraglio scova nel regolamento che il capitano va sbarcato: {A} finisce al primo porto."]
      },
      ammutinamento: {
        ok: ["L'Ammiraglio fischia l'adunata: i ribelli, per abitudine, si mettono sull'attenti davanti a {A}.",
          "L'Ammiraglio minaccia mille turni di pulizia e una ramazza: rivolta sciolta, {A} può dormire."],
        scappa: ["«In Marina non succedeva!», sbuffa l'Ammiraglio: torna a casa dalla moglie e saluta appena {A}."],
        ferito: ["L'Ammiraglio spara un colpo di cannone per l'adunata: {A} era accanto e ora dice «eh?»."],
        male: ["L'Ammiraglio cambia squadra al volo e passa coi ribelli: {A} sbarca senza medaglie."]
      } },
    "Fabbro di Bordo": { tag: "r",
      bonaccia: {
        ok: ["Il Fabbro batte sul ferro caldo un enorme ventaglio: la vela si gonfia e {A} torna in forma con l'aria fresca.",
          "Il Fabbro spacca col martello l'ultimo ghiaccio in stiva: granita per {A}, che rifiorisce, e si riparte."],
        scappa: ["Il Fabbro sente in un porto una campana stonata: corre ad aggiustarla e lascia {A} col martello in mano."],
        ferito: ["Il Fabbro aggiusta l'anello della vela e la nave parte: {A} tocca il ferro caldo e soffia sulle dita."],
        male: ["Il Fabbro fa con due pentole un motorino per una persona sola: ci sale {A} e va dritto fino a casa."]
      },
      ammutinamento: {
        ok: ["Il Fabbro lega con un ferro curvo le maniglie della cabina: i ribelli restano dentro e {A} si gode il ponte.",
          "I ribelli protestano: le forchette sono storte. Il Fabbro le raddrizza tutte e fanno pace con {A}."],
        scappa: ["I ribelli ordinano al Fabbro un cancello per il loro covo: un lavoro lungo, e {A} resta senza fabbro."],
        ferito: ["Il Fabbro martella l'incudine per far tacere i ribelli: funziona, ma a {A} restano le campane in testa."],
        male: ["Il Fabbro passa coi ribelli e cambia la serratura della cabina: {A} fa la valigia e scende al primo porto."]
      } },
    "Elefante Nuotatore": { tag: "r",
      bonaccia: {
        ok: ["L'Elefante si tuffa e traina la nave con la proboscide: si riparte e {A} si gode gli spruzzi.",
          "L'Elefante fa la doccia a {A} con la proboscide: fresco, risate, forze nuove e torna il vento."],
        scappa: ["L'Elefante vede un branco in vacanza, si ricorda di tutti i cugini e nuota via senza {A}."],
        ferito: ["L'Elefante barrisce nella vela per gonfiarla: si parte, ma a {A} resta un fischio nelle orecchie."],
        male: ["L'Elefante, stanco di mare, si carica {A} in groppa e nuota dritto fino a casa. ¦ Non si discute."]
      },
      ammutinamento: {
        ok: ["L'Elefante si siede a poppa, la nave si impenna e i ribelli scivolano in fila ai piedi di {A}.",
          "L'Elefante sfila l'orsetto dalla branda del capo ribelle: arrossisce e chiede scusa a {A}."],
        scappa: ["I ribelli offrono all'Elefante un sacco di noccioline: passa con loro e {A} spazza le ultime bucce."],
        ferito: ["L'Elefante solleva {A} per parlare ai ribelli dall'alto, poi starnutisce: atterraggio di sedere."],
        male: ["L'Elefante non scorda un piede pestato da {A}: una spruzzata con la proboscide e giù in mare."]
      } },
    "Gemelli Acrobati": { tag: "r",
      bonaccia: {
        ok: ["I Gemelli si arrampicano uno sull'altro e sventolano la vela a mano: la nave parte e {A} applaude.",
          "{A} si sta sciogliendo: i Gemelli fanno capriole col ventaglio e il vento torna sul ponte."],
        scappa: ["Passa un circo galleggiante: i Gemelli ci saltano sopra e a {A} non resta che applaudire."],
        ferito: ["I Gemelli usano {A} come trampolino per cercare il vento: lo trovano, con la schiena a pezzi."],
        male: ["I Gemelli lanciano {A} a cercare vento dall'alto: atterra su un peschereccio che va dall'altra parte."]
      },
      ammutinamento: {
        ok: ["I Gemelli fanno una piramide con i ribelli dentro: nessuno scende finché non chiede scusa a {A}.",
          "I Gemelli saltano tra gli alberi e rubano il megafono ai ribelli: la rivolta si spegne e {A} ride."],
        scappa: ["I Gemelli litigano sulla rivolta e se ne vanno: uno a est, l'altro a ovest, senza salutare {A}."],
        ferito: ["I Gemelli si tuffano sui ribelli e atterrano su {A}: la rivolta finisce, ma resta il collo storto."],
        male: ["I ribelli offrono ai Gemelli un trampolino vero: accettano e fanno volare {A} dritto in mare."]
      } },
    "Avvocata dei Pirati": { tag: "",
      bonaccia: {
        ok: ["L'Avvocata fa causa al vento per assenza ingiustificata: arriva subito e {A} si rianima.",
          "L'Avvocata trova nel contratto il diritto al sonnellino e al sorbetto: {A} si rigenera e si riparte."],
        scappa: ["L'Avvocata ha un'udienza urgente per un granchio sfrattato e saluta {A} con la toga al vento."],
        ferito: ["L'Avvocata fa firmare a {A} trecento fogli per chiedere il vento: arriva, con il crampo alla mano."],
        male: ["L'Avvocata scopre che la nave non è a nome di {A}: si scende al primo molo, con ricevuta."]
      },
      ammutinamento: {
        ok: ["L'Avvocata sventola il contratto: ribellarsi costa un anno di pulizie. I marinai abbracciano {A}.",
          "L'Avvocata difende {A} con un'arringa di due ore: i ribelli, sfiniti, ritirano ogni richiesta."],
        scappa: ["I ribelli pagano le parcelle in zuppa di lusso: l'Avvocata passa a difenderli e molla {A}."],
        ferito: ["L'Avvocata lancia il codice dei pirati ai ribelli, ma il volume atterra sul piede di {A}."],
        male: ["L'Avvocata, leggendo il codice, ammette che i ribelli hanno ragione: {A} va a mollo. ¦ A verbale."]
      } },
    "Contrabbandiera con Mille Nascondigli": { tag: "",
      bonaccia: {
        ok: ["La Contrabbandiera tira fuori da un finto barile un motore a pedali: si parte e {A} si sgranchisce felice.",
          "La Contrabbandiera apre lo scomparto segreto nell'albero: gelato per tutti, {A} rifiorisce e torna il vento."],
        scappa: ["La Contrabbandiera entra in un nascondiglio così buono che non la trova nemmeno {A}."],
        ferito: ["La Contrabbandiera offre i biscotti nascosti da un anno nel cannone: si riparte, ma {A} ha il mal di pancia."],
        male: ["La Contrabbandiera nasconde {A} in una cassa di banane: la scaricano al mercato di casa. ¦ Che bel fresco."]
      },
      ammutinamento: {
        ok: ["La Contrabbandiera fa sparire {A} dietro un finto muro: i ribelli cercano, litigano e tornano a lavorare.",
          "Dal doppio fondo esce la torta segreta della Contrabbandiera: i ribelli mangiano e obbediscono a {A}."],
        scappa: ["I ribelli mostrano alla Contrabbandiera una grotta con mille buchi: se ne innamora e lascia {A}."],
        ferito: ["La Contrabbandiera infila {A} tra le acciughe: i ribelli non trovano nessuno, ma la puzza resta."],
        male: ["I ribelli pagano la Contrabbandiera in biscotti: lei chiude {A} nel baule con destinazione «casa». ¦ Consegnato."]
      } },
    "Capitan Uncino": { tag: "r",
      bonaccia: {
        ok: ["Uncino sente il tic tac del coccodrillo e rema così forte che la nave schizza via: {A} rifiorisce.",
          "Uncino aggancia un casco di banane da una palma e lo serve a {A} con l'inchino: forze nuove e vento."],
        scappa: ["Uncino avvista un ragazzo volante in calzamaglia: parte in barca per inseguirlo e pianta lì {A}."],
        ferito: ["Uncino dà a {A} una pacca amichevole col braccio sbagliato: si riparte con la spalla graffiata."],
        male: ["Uncino sente il tic tac, salta sulla scialuppa con {A} e rema fino a casa. ¦ Che fifa."]
      },
      ammutinamento: {
        ok: ["Uncino alza il gancio e chiede chi vuole protestare: tutti muti, e {A} comanda ancora.",
          "«Il coccodrillo mangia solo i ribelli!», grida Uncino: saltano tutti sull'albero e {A} ride."],
        scappa: ["I ribelli regalano a Uncino un gancio d'oro: passa con loro e {A} perde il pirata più famoso."],
        ferito: ["Uncino aggancia per sbaglio la cintura di {A}: un giretto per aria e poi giù di sedere."],
        male: ["Uncino prende il comando coi ribelli e fa sfilare {A} sulla passerella: sotto c'è un materassino."]
      } },
    "Domatrice di Mostri Marini": { tag: "",
      bonaccia: {
        ok: ["La Domatrice fischia e un serpente di mare si mette a tirare la nave: {A} sventola il cappello.",
          "La Domatrice fa soffiare un polpo gigante come un ventilatore: {A} si rinfresca e si riparte."],
        scappa: ["Un kraken piange lontano: la Domatrice corre a consolarlo col suo fischietto e molla {A}."],
        ferito: ["La Domatrice fa fare un salto al mostro accanto alla nave: parte l'onda e {A} beve mezzo mare."],
        male: ["La Domatrice chiama un calamaro a trainare: quello abbraccia solo {A} e parte per le Maldive."]
      },
      ammutinamento: {
        ok: ["La Domatrice schiocca la frusta per aria: i ribelli si siedono, danno la zampa e ascoltano {A}.",
          "La Domatrice tratta i ribelli come piccoli mostri: un biscottino a testa e tutti fan le fusa a {A}."],
        scappa: ["«Marinai troppo selvaggi», sbuffa la Domatrice: va ad allenare foche educate e saluta {A}."],
        ferito: ["La Domatrice fischia per radunare i ribelli: arriva un granchio enorme che pizzica il sedere di {A}."],
        male: ["La Domatrice insegna ai ribelli il gioco di squadra: imparano così bene che tuffano {A} in mare."]
      } },
    "Robot Timoniere": { tag: "",
      bonaccia: {
        ok: ["Il Robot trasforma le braccia in due remi e gira come un frullatore: {A} si gode il venticello.",
          "{A} si scioglie dal caldo: il Robot apre il frigo nella pancia, offre un ghiacciolo e si riparte."],
        scappa: ["Senza vento il Robot si annoia e si aggiorna: ora fa il navigatore in autostrada e manda a {A} un bip."],
        ferito: ["Il Robot fa vento con l'elica al massimo: la nave parte, {A} si prende un raffreddore fulminante."],
        male: ["Il Robot calcola la rotta migliore: porta dritto a casa di {A}, col pranzo già in tavola."]
      },
      ammutinamento: {
        ok: ["I marinai chiedono le ferie: il Robot legge il regolamento a oltranza e {A} li vede tornare ai piatti.",
          "Il Robot stampa un calendario dei turni così giusto che i ribelli applaudono {A} e prendono la scopa."],
        scappa: ["I ribelli offrono al Robot un olio migliore: cambia padrone con un bip e saluta {A} dalla scaletta."],
        ferito: ["Il Robot spruzza olio sui ribelli, che scivolano, e pure {A} fa un volo: ora cammina a onda."],
        male: ["Il Robot vota coi ribelli, per un errore di programma: {A} finisce su una spiaggia con l'ombrellone."]
      } },
    "Mago del Vento": { tag: "r",
      bonaccia: {
        ok: ["Il Mago si toglie il cappello, ne esce un venticello che gonfia la vela: {A} rifiorisce.",
          "{A} si scioglie dal caldo: il Mago fa un mulinello fresco su misura, poi soffia sulla vela."],
        scappa: ["Il Mago trova lavoro in una lavanderia che deve asciugare mille lenzuola: vola via col bucato e abbandona {A}."],
        ferito: ["Il Mago esagera con la folata: la nave riparte, ma {A} si ritrova con i capelli a forma di cono gelato."],
        male: ["Il Mago sbaglia formula: un soffio porta {A} fino a casa, dritto sul divano. ¦ Ciabatte pronte."]
      },
      ammutinamento: {
        ok: ["I ribelli sventolano cartelli: il Mago li fa volare tutti in cerchio finché chiedono scusa a {A}.",
          "I marinai vogliono le ferie. Il Mago soffia sul ponte una brezza da spiaggia: tutti contenti, {A} comanda."],
        scappa: ["I ribelli chiedono al Mago di fare da ventilatore: lui si offende, lascia {A} e se ne va su una nuvola."],
        ferito: ["Il Mago spazza via i ribelli con una tromba d'aria: {A} gira con loro e ora ha il mal di mare."],
        male: ["I ribelli eleggono il Mago capitano. Un colpo di vento posa {A} su un molo col gelataio. ¦ Due gusti."]
      } },
    "Squalo Addomesticato": { tag: "",
      bonaccia: {
        ok: ["Lo Squalo si mette la corda in bocca e nuota: la nave fila e {A} si gode gli spruzzi.",
          "{A} non ha più forze: lo Squalo porta un tonno sul ponte, si fa merenda e si riparte di slancio."],
        scappa: ["Senza vento lo Squalo sente il richiamo di un acquario con orari fissi e se ne va salutando {A} con la pinna."],
        ferito: ["Lo Squalo scodinzola di gioia per ripartire e bagna {A} da capo a piedi: ora ha il singhiozzo."],
        male: ["Lo Squalo trascina la nave in una laguna bellissima: {A} si mette in ciabatte e non riparte."]
      },
      ammutinamento: {
        ok: ["I ribelli si affacciano: lo Squalo sorride con trecento denti, e {A} si ritrova il ponte lucidato.",
          "I marinai lanciano le scarpe: lo Squalo le porta tutte a {A}, e per riaverle chiedono scusa."],
        scappa: ["Il cuoco ribelle offre allo Squalo le polpette: cambia squadra di corsa e lascia {A} a guardare."],
        ferito: ["Lo Squalo dà una pinnata per fare ordine e {A} finisce nel mucchio dei secchi: bernoccolo a torre."],
        male: ["I ribelli hanno più biscotti: lo Squalo accompagna gentilmente {A} a mollo, fino al peschereccio."]
      } },
    "Genio della Lampada": { tag: "r",
      bonaccia: {
        ok: ["{A} strofina la lampada: il Genio gonfia la vela con un soffio e aggiunge un massaggio alle spalle.",
          "Il Genio esaudisce il desiderio: una limonata gelata e un vento da regata, e {A} torna come prima."],
        scappa: ["Il Genio scopre che le ferie esistono: pianta un ombrellone in spiaggia e non torna più da {A}."],
        ferito: ["Il Genio soffia tutto il vento insieme: si riparte, ma a {A} fischiano le orecchie come teiere."],
        male: ["{A} dice «vorrei essere a casa»: il Genio esaudisce subito, con tanto di pigiama. ¦ Parole sue."]
      },
      ammutinamento: {
        ok: ["I ribelli pretendono di più. Il Genio regala a ognuno un cuscino magico: si addormentano e {A} ride.",
          "I marinai vogliono un altro capitano. Il Genio si gonfia fino alle vele: tutti votano {A} di corsa."],
        scappa: ["I ribelli promettono al Genio una lampada più grande, con terrazzo: trasloca con un bacio volante a {A}."],
        ferito: ["Il Genio fa piovere coriandoli sui ribelli per calmarli: {A} si prende un attacco di starnuti."],
        male: ["I ribelli chiedono al Genio un capitano nuovo: lui esaudisce, e {A} si ritrova al bar del porto."]
      } },
    "Investigatrice di Tesori": { tag: "",
      bonaccia: {
        ok: ["L'Investigatrice segue una piuma che si muove: dietro lo scoglio soffia il vento e {A} si rianima.",
          "La lente dell'Investigatrice trova nella stiva un barattolo di pesche: {A} le mangia e torna in forma."],
        scappa: ["L'Investigatrice trova un caso di calzini spariti su un traghetto: saluta {A} e parte con la lente."],
        ferito: ["La lente dell'Investigatrice al sole brucia un puntino sul naso di {A}: esce un filo di fumo."],
        male: ["L'Investigatrice scopre che la mamma di {A} ha preparato la parmigiana: si torna a casa di corsa."]
      },
      ammutinamento: {
        ok: ["L'Investigatrice scopre che il capo dei ribelli dorme col peluche: lui arrossisce e {A} si riprende la nave.",
          "Con le impronte di marmellata l'Investigatrice trova i ladri di biscotti: i ribelli tacciono e {A} respira."],
        scappa: ["L'Investigatrice annusa un mistero più grosso di una rivolta e saluta {A} con un cenno del cappello."],
        ferito: ["L'Investigatrice insegue un indizio tra i ribelli e spinge {A} tra le cipolle: lacrime a fiumi."],
        male: ["L'Investigatrice scopre che i marinai vogliono un altro capo: {A} consegna il cappello e sbarca."]
      } },
    "Scalatrice di Alberi Maestri": { tag: "",
      bonaccia: {
        ok: ["La Scalatrice sale in cima, dove tira vento: ci lega la vela con due nodi e {A} si gode la corsa.",
          "Da lassù la Scalatrice vede arrivare il vento e avvisa: {A} gira la vela e riparte di ottimo umore."],
        scappa: ["La Scalatrice vede un grattacielo sulla costa: nuota a scalarlo e manda una cartolina a {A}."],
        ferito: ["La Scalatrice fa vento agitando la bandiera da lassù: le cade una scarpa sul naso di {A}. ¦ Gonfio."],
        male: ["La Scalatrice porta {A} in cima a una palma con vista: si sta così bene che la caccia finisce lassù."]
      },
      ammutinamento: {
        ok: ["La Scalatrice si arrampica con la zuppa dei ribelli: la ridà solo se chiedono scusa a {A}.",
          "I ribelli assaltano la cabina. La Scalatrice tira su {A} con una corda, al fresco, finché si stancano."],
        scappa: ["I marinai scuotono l'albero: la Scalatrice si offende, salta su un palo più alto e saluta {A}."],
        ferito: ["La Scalatrice cala una rete sui ribelli: ci finisce anche {A}, che ne esce con la faccia a quadretti."],
        male: ["La Scalatrice viene eletta capitana da lassù. {A} scende al primo porto con la valigia in mano."]
      } },
    "Campionessa di Pugilato": { tag: "",
      bonaccia: {
        ok: ["La Campionessa si allena a colpi d'aria davanti alla vela: quella si gonfia e {A} respira.",
          "La Campionessa voga con due remi alla volta, poi prepara a {A} un frullato di banana."],
        scappa: ["La Campionessa trova un ring galleggiante, saluta {A} coi guantoni e ci sale per il titolo."],
        ferito: ["La Campionessa fa fare a tutti i piegamenti per passare il tempo: {A} non sente più le gambe."],
        male: ["La Campionessa porta {A} nella sua palestra sul molo: abbonamento a vita, la nave parte senza."]
      },
      ammutinamento: {
        ok: ["La Campionessa si infila i guantoni e fa due saltelli: i ribelli ricordano di avere da fare e mollano {A}.",
          "I ribelli sbattono le pentole: la Campionessa suona il gong, li manda all'angolo e {A} parla in pace."],
        scappa: ["I ribelli offrono alla Campionessa un posto da arbitro: lei saluta {A} e va a fischiare."],
        ferito: ["La Campionessa mima un gancio per spaventare i ribelli e centra il naso di {A}: un pomodoro."],
        male: ["La Campionessa si mette a capo dei ribelli e solleva {A} come un pacco fino alla scialuppa di ritorno."]
      } },
    "Regina dei Pirati": { tag: "r",
      bonaccia: {
        ok: ["La Regina ordina al vento di presentarsi subito: quello arriva a testa bassa e {A} rifiorisce.",
          "La Regina porge a {A} il suo ventaglio e il cocco fresco reale, poi fa remare tutta la corte."],
        scappa: ["La Regina riceve un invito al ballo delle isole: parte in carrozza galleggiante e saluta {A}."],
        ferito: ["La Regina ordina a {A} di remare a ritmo di tamburo: si riparte, con le braccia molli come spaghetti."],
        male: ["La Regina promuove {A} a custode del faro reale: stipendio, poltrona e niente più mare."]
      },
      ammutinamento: {
        ok: ["La Regina alza un mignolo e i ribelli si inginocchiano: {A} riceve scuse in carta bollata.",
          "I ribelli urlano. La Regina fa un colpetto di tosse: zitti zitti lavano i piatti e rifanno il letto a {A}."],
        scappa: ["I ribelli offrono alla Regina un'isola con un trono vero: lei accetta subito e lascia {A}."],
        ferito: ["La Regina nomina tutti cavalieri con un mestolo: a {A} arriva un colpetto e spunta un bernoccolo."],
        male: ["La Regina ascolta i ribelli e cambia capitano: {A} sbarca tra gli inchini e apre un chiosco al mare."]
      } },
    "Nettuno in Persona": { tag: "r",
      bonaccia: {
        ok: ["Nettuno sbatte il tridente: il mare si increspa, arriva il vento e {A} riapre gli occhi.",
          "Nettuno serve a {A} un brodo di alghe del suo regno, poi soffia nella vela e si riparte."],
        scappa: ["Nettuno si ricorda che è il suo turno in fondo al mare, saluta {A} e si tuffa col tridente."],
        ferito: ["Nettuno fa un'onda per spingere la nave: {A} la prende in faccia e si porta un'alga sul naso."],
        male: ["Nettuno invita {A} nel suo palazzo di corallo: c'è il buffet di mare e nessuno chiede di ripartire."]
      },
      ammutinamento: {
        ok: ["Nettuno alza il tridente e la nave si inclina: i ribelli scivolano in cucina e {A} riprende il comando.",
          "I ribelli vogliono un'altra zuppa: Nettuno la fa bollire dal mare e tutti si siedono buoni con {A}."],
        scappa: ["Troppe lamentele per il re del mare: Nettuno si copre le orecchie, saluta {A} e va in vacanza."],
        ferito: ["Nettuno tuona contro i ribelli così vicino che {A} ora ha le orecchie che fischiano."],
        male: ["I ribelli eleggono Nettuno capitano, lui accetta: {A} si tuffa e raggiunge il peschereccio di un amico."]
      } },
    "Drago da Compagnia": { tag: "r",
      bonaccia: {
        ok: ["Il Drago batte le alette dietro la vela: la nave schizza via e {A} si gode il fresco.",
          "{A} ha la nausea dal caldo: il Drago scalda la tisana col fiato e poi soffia sulla vela. Si riparte."],
        scappa: ["Il Drago vede passare un'isola con un vulcano: ci si sistema come in una cuccia e scodinzola un addio a {A}."],
        ferito: ["Il Drago starnutisce per far vento: la nave riparte, ma {A} perde le sopracciglia in una fiammata."],
        male: ["Il Drago si accuccia su {A} per un pisolino. Si sta al caldo e in pace: il viaggio finisce lì."]
      },
      ammutinamento: {
        ok: ["Ribelli con le scope: il Drago sbadiglia una fiammella, arrostisce dolcetti e tutti fanno pace con {A}.",
          "I marinai vogliono buttare {A} a mollo. Il Drago si mette davanti e ringhia piano: tornano a pelare patate."],
        scappa: ["I ribelli tirano la coda al Drago: lui offeso apre le ali e se ne va, senza salutare {A}."],
        ferito: ["Il Drago caccia i ribelli con una fumata nera: {A} esce con la faccia da spazzacamino."],
        male: ["Coi ribelli sul ponte, il Drago prende {A} in bocca come un gattino e vola dritto a casa."]
      } },
    "Robin Hood": { tag: "",
      bonaccia: {
        ok: ["Robin Hood lega una corda alla freccia, la pianta in uno scoglio lontano e {A} tira la nave fin là.",
          "Robin Hood ruba a una nave di ricchi un cesto di angurie e lo divide: {A} ritrova le forze."],
        scappa: ["Robin Hood sente di un'isola dove i ricchi tengono tutti i biscotti: saluta {A} e parte a remi."],
        ferito: ["Robin Hood tira una freccia per scuotere la vela, ma rimbalza indietro: {A} ha un ciuffo in meno."],
        male: ["Robin Hood porta {A} nel bosco di un'isola: capanna sull'albero, e da lì non si scende più."]
      },
      ammutinamento: {
        ok: ["I ribelli vogliono più zuppa: Robin Hood toglie il secondo al cuoco, lo divide, e tutti stanno con {A}.",
          "La freccia di Robin Hood inchioda le richieste dei ribelli all'albero: {A} le legge e si fa la pace."],
        scappa: ["Robin Hood sceglie di difendere i ribelli, che sono in più e più poveri, e saluta {A} dal ponte."],
        ferito: ["La freccia di avvertimento di Robin Hood strappa i pantaloni di {A}: adesso tira corrente."],
        male: ["Robin Hood dà la nave ai marinai, perché sono di più: {A} va a vendere gelati sulla spiaggia."]
      } },
    "Astronoma di Bordo": { tag: "",
      bonaccia: {
        ok: ["L'Astronoma annuncia: vento alle tre in punto. Arriva puntuale e {A} si rinfresca e riparte felice.",
          "L'Astronoma trova la stella del vento e offre a {A} una limonata: la vela si gonfia e si riparte."],
        scappa: ["L'Astronoma scopre una cometa e corre a darle il suo nome: saluta {A} dalla barchetta."],
        ferito: ["L'Astronoma fa cercare il vento tra le stelle col naso in su per ore: a {A} viene il torcicollo."],
        male: ["L'Astronoma calcola che il vento arriva fra due anni: {A} prende il primo traghetto. ¦ Precisa."]
      },
      ammutinamento: {
        ok: ["L'Astronoma annuncia l'eclissi: a mezzogiorno si fa buio e i ribelli, spaventati, chiedono scusa a {A}.",
          "L'Astronoma legge l'oroscopo ai ribelli: oggi conviene obbedire a {A}. Tornano subito al lavoro."],
        scappa: ["I ribelli chiedono l'oroscopo ogni ora: l'Astronoma, sfinita, regala a {A} una mappa stellare e sbarca."],
        ferito: ["L'Astronoma caccia i ribelli agitando il telescopio: le scappa sul piede di {A}, che saltella."],
        male: ["L'Astronoma dice che le stelle vogliono un capitano nuovo: {A} finisce su un molo coi gabbiani."]
      } },
    "Palombaro degli Abissi": { tag: "",
      bonaccia: {
        ok: ["Il Palombaro scende, lega la corda a una tartaruga gigante e la nave parte: {A} fa ciao dal ponte.",
          "{A} ha la febbre dal caldo: il Palombaro porta acqua gelata dal fondo e si riparte al fresco."],
        scappa: ["Il Palombaro trova in fondo al mare una città di granchi che cerca idraulici e saluta {A} con una bolla."],
        ferito: ["Il Palombaro risale con l'elmo pieno d'acqua e la rovescia su {A}: ora starnutisce a fontana."],
        male: ["Il Palombaro mostra a {A} un divano di spugna sul fondo: maschera, boccaglio, e lì si sta."]
      },
      ammutinamento: {
        ok: ["I ribelli lanciano il timone in mare: il Palombaro lo riporta a {A} con un polpo che fa la guardia.",
          "Il Palombaro esce dall'acqua con l'elmo coperto di alghe: i ribelli si spaventano e si nascondono dietro {A}."],
        scappa: ["Tra urla e scodelle il Palombaro cerca silenzio: scende negli abissi e a {A} lascia le pinne."],
        ferito: ["Il Palombaro si toglie lo scarpone di piombo per minacciare i ribelli: cade sul piede di {A}."],
        male: ["I ribelli lasciano la scelta al Palombaro: porta {A} a fare un bagno lungo fino all'isola delle cozze."]
      } },
    "Gorilla Marinaio": { tag: "",
      bonaccia: {
        ok: ["Il Gorilla prende due remi grandi come porte: la nave vola e {A} si fa aria col cappello.",
          "Il Gorilla sbuccia una banana e la porge a {A}, poi soffia nella vela come in una torta. Si riparte."],
        scappa: ["Il Gorilla vede un carico di banane che va dall'altra parte: ci salta sopra e saluta {A}."],
        ferito: ["Il Gorilla tira su il morale con un abbraccione e poi rema: a {A} scricchiolano ancora le costole."],
        male: ["Il Gorilla porta {A} in braccio su un'isola piena di banani: si sta così bene che nessuno riparte."]
      },
      ammutinamento: {
        ok: ["I ribelli urlano: il Gorilla si batte il petto una volta sola e tutti tornano a lucidare per {A}.",
          "I marinai vogliono il turno libero. Il Gorilla li solleva tutti insieme: {A} decide quando posarli."],
        scappa: ["I ribelli offrono al Gorilla il doppio delle banane: lui fa due conti sulle dita e passa di là, senza {A}."],
        ferito: ["Il Gorilla sparpaglia i ribelli tirando bucce: {A} scivola sulla prima e si prende un bel livido."],
        male: ["Il Gorilla viene eletto capitano e porta {A} sul molo, con una banana di consolazione."]
      } },
    "Pilota di Tempeste": { tag: "r",
      bonaccia: {
        ok: ["Il Pilota di Tempeste fiuta un temporale piccolo piccolo, ci si aggancia e {A} fila col sorriso.",
          "Il Pilota sventola il cappello così forte che inventa un uragano tascabile: {A} riprende fiato."],
        scappa: ["Mare piatto, niente fulmini: il Pilota sbadiglia e va a cercarsi un ciclone, salutando {A}."],
        ferito: ["Il Pilota chiama un venticello e arriva un mulinello: {A} gira come una trottola e vede doppio."],
        male: ["Il Pilota aggancia un vento che porta dritto a casa di {A}: la mamma ha già apparecchiato."]
      },
      ammutinamento: {
        ok: ["Il Pilota fa sbandare la nave apposta: i ribelli chiedono aiuto e promettono a {A} di stare buoni.",
          "I ribelli urlano: il Pilota racconta del suo fulmine, tutti zitti ad ascoltare e {A} riprende il timone."],
        scappa: ["La rivolta è troppo noiosa per chi ha visto gli uragani: il Pilota saluta {A} e prende un canotto."],
        ferito: ["Il Pilota fa una virata da brivido per punire i ribelli e sbatte {A} contro l'albero: bernoccolo."],
        male: ["I ribelli votano il Pilota capitano: lui accetta per ridere, {A} scende al primo molo con la tisana."]
      } },
    "Telepate di Bordo": { tag: "",
      bonaccia: {
        ok: ["Il Telepate legge il pensiero a un delfino e scopre dov'è il vento: {A} punta lì e riprende colore.",
          "Il Telepate indovina che {A} sogna un gelato al limone: lo trova in stiva e, con quella carica, si rema via."],
        scappa: ["Il Telepate sente che un circo lo cerca: parte con le valigie prima che {A} apra bocca."],
        ferito: ["Il Telepate chiama il vento col pensiero così forte che a {A} viene un mal di testa da campana."],
        male: ["Il Telepate urla che {A} sogna il divano: un traghetto di passaggio offre il biglietto, e si torna a casa."]
      },
      ammutinamento: {
        ok: ["Il Telepate svela chi vuole ribellarsi e chi voleva solo il bis di torta: {A} serve il dolce.",
          "I ribelli preparano una trappola. Il Telepate la legge in anticipo: {A} li guarda cascarci da soli."],
        scappa: ["Il Telepate sente cosa pensano di lui i marinai, ci rimane male e lascia {A}."],
        ferito: ["Il Telepate rimanda ai ribelli i loro pensieri urlando: {A} si ritrova con le orecchie che fischiano."],
        male: ["Il Telepate legge che tutti vogliono un cambio. Anche {A}: prepara la borsa e va in spiaggia."]
      } },
    "Lupo di Mare": { tag: "",
      bonaccia: {
        ok: ["Il Lupo di Mare dice forte che il vento è un fifone: quello si offende, soffia e {A} respira.",
          "{A} è giù di corda: il Lupo di Mare tira fuori la sua zuppa di ceci, e si riparte a pancia piena."],
        scappa: ["Il Lupo di Mare ha visto troppe bonacce: prende il dondolo e va in pensione, con un saluto a {A}."],
        ferito: ["Il Lupo di Mare soffia sulla vela, gli parte la dentiera e morde il naso di {A}: resta il segno."],
        male: ["Il Lupo di Mare conosce un porto col mercato del pesce: ci porta {A} e il mare non interessa più."]
      },
      ammutinamento: {
        ok: ["Il Lupo di Mare tira fuori il quaderno delle vecchie rivolte: i ribelli si vergognano e {A} ringrazia.",
          "Basta che il Lupo di Mare si schiarisca la voce: i ribelli temono la sua barzelletta e lasciano in pace {A}."],
        scappa: ["Il Lupo di Mare dice che i ribelli di oggi non hanno stile e se ne va, con un cenno a {A}."],
        ferito: ["Il Lupo di Mare sbatte il bastone per zittire tutti e centra il piede di {A}: ora saltella."],
        male: ["Il Lupo di Mare conta i voti: uno solo per {A}, che va a pescare sardine con un cugino del Lupo."]
      } },
    "Pappagallo Parlante": { tag: "r",
      bonaccia: {
        ok: ["Il Pappagallo imita il vento con un fischio così preciso che il vento vero accorre: {A} applaude.",
          "Il Pappagallo racconta barzellette di gabbiani finché {A} scoppia a ridere e torna la voglia di remare."],
        scappa: ["Il Pappagallo trova un pirata che dà i biscotti buoni: urla «Ciao {A}!» e vola via."],
        ferito: ["Il Pappagallo sveglia {A} nel pisolino con un urlo nell'orecchio: si riparte, con le orecchie fischianti."],
        male: ["Il Pappagallo urla «Tutti a casa!» con la voce di {A}: la ciurma vira e si finisce a cena dalla mamma."]
      },
      ammutinamento: {
        ok: ["Il Pappagallo ripete davanti a tutti i segreti dei ribelli: imbarazzo generale e {A} comanda.",
          "Il Pappagallo urla «Viva {A}!» senza fermarsi: a forza di sentirlo i ribelli lo cantano pure loro."],
        scappa: ["I ribelli vogliono insegnare al Pappagallo un motto rivoltoso: lui saluta {A} e vola via."],
        ferito: ["Il Pappagallo scende sulla testa di {A} per gridare contro i ribelli: nido di capelli e graffietti."],
        male: ["Il Pappagallo rivela ai marinai la scorta segreta di cioccolato: {A} finisce a mollo senza difese."]
      } },
    "Mozzo al Primo Imbarco": { tag: "",
      bonaccia: {
        ok: ["Il Mozzo non sa che non si può e soffia sulla vela col suo fiato nuovo: arriva il vento e {A} torna in forma.",
          "Il Mozzo apre il pacco della mamma, pieno di panini e crema: {A} si rimette in forma e tutti remano."],
        scappa: ["Il Mozzo ha finito le vacanze: la mamma passa in barca a prenderlo e {A} resta senza mozzo."],
        ferito: ["Il Mozzo rinfresca {A} con un secchio d'acqua, ma è quello del pesce: si riparte puzzando di sgombro."],
        male: ["Il Mozzo pulisce il ponte con tanto sapone che {A} scivola in mare e sale sul primo traghetto per casa."]
      },
      ammutinamento: {
        ok: ["Il Mozzo dice ai ribelli che vuole imparare da {A}: si commuovono e tornano a lavorare.",
          "I ribelli mandano il Mozzo a prendere {A}: lui porta invece la merenda, mangiano e passa la rabbia."],
        scappa: ["I ribelli promettono al Mozzo di non pelare più patate: passa con loro senza salutare {A}."],
        ferito: ["Lo straccio che il Mozzo agita contro i ribelli atterra bagnato in faccia a {A}."],
        male: ["I ribelli chiedono al Mozzo chi deve comandare: indica se stesso per sbaglio e {A} va a casa. ¦ Promozione."]
      } },
    "Cantastorie di Bordo": { tag: "r",
      bonaccia: {
        ok: ["Il Cantastorie intona la ballata del vento: al terzo ritornello arriva davvero e {A} respira.",
          "Il Cantastorie mette in rima le imprese di {A}, anche quelle mai fatte: torna l'orgoglio, poi il vento."],
        scappa: ["Il Cantastorie trova un'osteria che ascolta le sue storie fino in fondo: resta lì, senza {A}."],
        ferito: ["Il Cantastorie canta per tenere su il morale: si riparte, ma a {A} resta il ritornello in testa."],
        male: ["Il Cantastorie canta l'ultima strofa, «e tornarono a casa»: così bella che {A} ci torna davvero."]
      },
      ammutinamento: {
        ok: ["Il Cantastorie si ferma sul più bello: per sapere il seguito i ribelli obbediscono a {A}.",
          "Il Cantastorie fa una canzone sulle mutande del capo ribelle: tutti la cantano e {A} ride."],
        scappa: ["I ribelli giurano al Cantastorie di applaudire sempre: cambia pubblico e {A} resta a canticchiare."],
        ferito: ["Il Cantastorie brandisce il liuto contro i ribelli: una corda salta e schiocca sul naso di {A}."],
        male: ["I ribelli chiedono un finale con {A} in mare: il Cantastorie accontenta il pubblico. ¦ Bis!"]
      } },
    "Scimmia Ladra": { tag: "",
      bonaccia: {
        ok: ["La Scimmia ruba il ventaglio a una nave di passaggio e sventola {A} così forte che la vela si gonfia.",
          "La Scimmia torna con un cocco rubato: {A} beve, si riprende e la nave prosegue a remi."],
        scappa: ["La Scimmia fiuta una nave carica di banane: ci salta sopra col cappello di {A} in testa."],
        ferito: ["La Scimmia ruba la vela per farsi un'amaca: {A} si arrampica a riprenderla e scende col colpo della strega."],
        male: ["La Scimmia scappa col timone su un'isola di manghi: {A} la rincorre, assaggia un mango e addio caccia."]
      },
      ammutinamento: {
        ok: ["La Scimmia sfila le bretelle al capo dei ribelli: con le braghe giù nessuno può ribellarsi a {A}.",
          "La Scimmia ruba la lista delle richieste e se la mangia: i marinai si arrendono e {A} sorride."],
        scappa: ["La Scimmia passa dalla parte dei ribelli perché hanno le noccioline e molla {A} senza rimorsi."],
        ferito: ["La Scimmia tira banane ai ribelli, ma ne sbaglia una: a {A} resta un occhio pieno di polpa."],
        male: ["La Scimmia fa salire {A} sulla scialuppa con una banana, poi molla la corda. ¦ Ciao ciao."]
      } },
    "Pirata con la Gamba di Legno": { tag: "",
      bonaccia: {
        ok: ["Gamba di Legno batte il tempo sul ponte: tutti remano a ritmo e {A} si sveglia con il sorriso.",
          "Il pirata sfila la gamba di legno, ci issa una camicia a vela: un soffio, si riparte e {A} rifiata."],
        scappa: ["Il pirata con la gamba di legno sente di un falegname in un porto vicino e lascia {A} per sempre."],
        ferito: ["Il pirata balla il tip tap per chiamare il vento e pesta l'alluce di {A}: si parte, ma zoppicando."],
        male: ["Il pirata balla e sfonda il ponte: {A} finisce su una zattera che va dritta verso casa."]
      },
      ammutinamento: {
        ok: ["Il pirata pianta la gamba di legno sulla porta della cabina: nessun ribelle passa e {A} fa colazione.",
          "La gamba di legno fa da matterello: la pizza del pirata è così buona che i ribelli adorano {A}."],
        scappa: ["I ribelli vogliono la gamba di legno per il fuoco: il pirata se ne va a saltelli senza salutare {A}."],
        ferito: ["Il pirata agita la gamba di legno contro i ribelli e sbatte la fronte di {A}: bernoccolo tondo."],
        male: ["Il pirata vota coi ribelli battendo la gamba: decisione solenne e {A} giù dalla passerella."]
      } },
    "Pirata con la Benda": { tag: "",
      bonaccia: {
        ok: ["Il Pirata alza la benda: l'occhio riposato vede una nuvola lontana, ci remano e {A} respira col fresco.",
          "Il Pirata con la Benda usa la benda come fionda e lancia datteri in bocca a {A}: tornano forze e vento."],
        scappa: ["Il Pirata sposta la benda sull'altro occhio, vede il mondo in un modo nuovo e va a fare il pittore senza {A}."],
        ferito: ["Il Pirata con la Benda fa da vedetta col lato coperto: si riparte contro un palo e {A} ha il bernoccolo."],
        male: ["Il Pirata indica la rotta con la benda sull'occhio buono: {A} si ritrova davanti al portone di casa."]
      },
      ammutinamento: {
        ok: ["Il Pirata si toglie la benda e fa l'occhiolino: i ribelli, convinti di un piano, tornano con {A}.",
          "«Ho perso un occhio per questa nave», mente il Pirata: i ribelli piangono e restano fedeli a {A}."],
        scappa: ["I ribelli regalano al Pirata una benda di velluto col fiocco: se ne va con loro e saluta {A} con un occhio."],
        ferito: ["Il Pirata si lancia contro i ribelli dalla parte che non vede: travolge {A}, che ora zoppica."],
        male: ["Il Pirata vota dalla parte sbagliata perché legge male la scheda: {A} finisce a mollo per un voto."]
      } },
    "Barbiere di Bordo": { tag: "",
      bonaccia: {
        ok: ["Il Barbiere issa il telo dei clienti come una vela: si gonfia al primo soffio e {A} rifiorisce.",
          "Il Barbiere fa a {A} il taglio delle grandi occasioni: davanti allo specchio tornano le forze e il vento."],
        scappa: ["Il Barbiere trova un molo pieno di capelloni e ci apre bottega: in testa a {A} cresce un cespuglio."],
        ferito: ["Il Barbiere spunta i capelli a {A} mentre la nave sobbalza: si riparte con la frangia a scaletta."],
        male: ["Il Barbiere fa a {A} un taglio così brutto che si torna a casa ad aspettare la ricrescita."]
      },
      ammutinamento: {
        ok: ["Il Barbiere rade un baffo solo al capo ribelle: per avere pari anche l'altro, deve obbedire a {A}.",
          "Il Barbiere mette l'asciugamano caldo ai ribelli uno per uno: si sciolgono e fanno pace con {A}."],
        scappa: ["I ribelli hanno barbe lunghissime: il Barbiere non resiste, passa con loro e lascia {A}."],
        ferito: ["Il Barbiere spruzza schiuma sotto i ribelli per farli scivolare: scivola anche {A}, di sedere."],
        male: ["Il Barbiere dà ragione ai ribelli, avvolge {A} nel telo e consegna il pacco al primo porto. ¦ Servito."]
      } },
    "Contabile di Bordo": { tag: "",
      bonaccia: {
        ok: ["Il Contabile trova nei conti dodici ventagli mai usati: tutti sventolano la vela, si riparte e {A} respira.",
          "Il Contabile scova nel registro una cassa di ghiaccioli dimenticata: {A} rinasce e si rema."],
        scappa: ["«La noia non è pagata», calcola il Contabile: lascia la ricevuta a {A} e scende."],
        ferito: ["Il Contabile conta ad alta voce ogni colpo di remo: si riparte, ma a {A} scoppia la testa."],
        male: ["Il Contabile fa i conti: di cibo resta mezzo biscotto. {A} prende la scialuppa e torna a casa per cena."]
      },
      ammutinamento: {
        ok: ["Il Contabile apre il registro: i ribelli devono a {A} trecento turni di pulizie. Silenzio.",
          "I ribelli vogliono più zuppa. Il Contabile ne promette un mestolo e mezzo: tornano buoni con {A}."],
        scappa: ["Il Contabile passa ai ribelli, che hanno le ricevute in ordine, e saluta {A} con un timbro."],
        ferito: ["Il Contabile sbatte il registro sul tavolo per zittire i ribelli: sotto il registro c'era il pollice di {A}."],
        male: ["Il Contabile conta i voti: tutti contro. {A} firma le dimissioni e si tuffa a fare il bagno."]
      } },
    "Indovina con la Sfera": { tag: "",
      bonaccia: {
        ok: ["L'Indovina guarda nella sfera: il vento è dietro quello scoglio. Ci vanno a remi e {A} rinasce.",
          "La sfera dice a {A}: «Stasera arrosto». Il morale vola, si rema fino al vento e si cena."],
        scappa: ["L'Indovina vede nella sfera un palco col suo nome: fa le valigie e predice a {A} buon viaggio."],
        ferito: ["L'Indovina manda {A} a fischiare sotto una palma: arriva il vento, e anche un cocco sulla zucca."],
        male: ["La sfera dice che il posto di {A} è su un'isola: l'Indovina non sbaglia mai, e si scende."]
      },
      ammutinamento: {
        ok: ["L'Indovina annuncia ai ribelli che domani avranno la colica: lasciano perdere e obbediscono a {A}.",
          "La sfera mostra ai ribelli il loro futuro senza {A}: solo zuppa di cavolo. Cambiano idea."],
        scappa: ["L'Indovina, che l'aveva già visto, parte un minuto prima della rivolta con un biglietto per {A}."],
        ferito: ["L'Indovina rotola la sfera contro i ribelli, ma finisce sul piede di {A}: dito gonfio e rosso."],
        male: ["La sfera prevede un capitano nuovo entro cena: i ribelli si affrettano e {A} va a mollo."]
      } },
    "Suonatore di Fisarmonica": { tag: "r",
      bonaccia: {
        ok: ["Il Suonatore pompa la fisarmonica contro la vela: la nave parte a ritmo di valzer e {A} balla felice.",
          "Il Suonatore attacca il liscio della nonna: {A} si alza a ballare, sparisce il malumore e torna il vento."],
        scappa: ["Il Suonatore trova un matrimonio su un'isola: resta a suonare fino al taglio della torta, senza {A}."],
        ferito: ["Il Suonatore suona dritto nell'orecchio di {A} per tirare su il morale: ci riesce, ma che fischio!"],
        male: ["Il Suonatore suona la nostalgia di casa così bene che {A} piange, prende la scialuppa e ci torna."]
      },
      ammutinamento: {
        ok: ["Il Suonatore attacca una polka: i ribelli non riescono a protestare ballando e {A} comanda ancora.",
          "Alla riunione dei ribelli il Suonatore fa la sigla di un quiz: ridono tutti e danno ragione a {A}."],
        scappa: ["I ribelli mettono una moneta di cioccolato nel cappello del Suonatore: passa con loro, {A} resta nel silenzio."],
        ferito: ["Il Suonatore fa scudo con la fisarmonica: chiudendola ci pizzica dentro il naso di {A}."],
        male: ["I ribelli vogliono musica nuova e capitano nuovo: il Suonatore accetta tutto e suona la marcia d'addio a {A}."]
      } },
    "Pescatore Silenzioso": { tag: "",
      bonaccia: {
        ok: ["Il Pescatore lancia la lenza fino a uno scoglio e tira: la nave scivola in avanti e {A} si riprende.",
          "Senza una parola il Pescatore offre a {A} il pesce più bello: si mangia in pace e arriva il vento."],
        scappa: ["Il Pescatore dice «ciao», unica parola del mese, scende su un molo pieno di pesci e lascia {A}."],
        ferito: ["L'amo del Pescatore becca l'orecchio di {A}: si riparte con un orecchino nuovo."],
        male: ["Il Pescatore invita {A} a pescare su uno scoglio: si sta così bene che addio tesoro."]
      },
      ammutinamento: {
        ok: ["Il Pescatore fissa i ribelli, zitto, per un'ora: non reggono, chiedono scusa e tornano da {A}.",
          "Il Pescatore tira su con l'amo il megafono del capo ribelle: senza voce la rivolta finisce e {A} ride."],
        scappa: ["I ribelli promettono al Pescatore di stare zitti: affare fatto, e {A} non lo sente neanche andare via."],
        ferito: ["Il Pescatore fa roteare la lenza sui ribelli e ci avvolge {A}: ne esce col capogiro."],
        male: ["I ribelli chiedono al Pescatore da che parte sta: tace, capiscono male e {A} finisce a mollo."]
      } },
    "Zia Imbarcata per Sbaglio": { tag: "",
      bonaccia: {
        ok: ["La Zia apre la borsa: ventaglio, panini e il phon. {A} mangia, si riprende e la vela si gonfia.",
          "La Zia stende il bucato su tutti gli alberi: i lenzuoli prendono il primo soffio e {A} sta benone."],
        scappa: ["«Ma non era il traghetto per Ischia?» La Zia bacia {A} sulle guance e scende col canotto."],
        ferito: ["La Zia sbatte la tovaglia e torna il vento, ma le briciole finiscono tutte negli occhi di {A}."],
        male: ["La Zia dice «Basta mare, si cena» e riporta {A} a casa. Chi osa contraddirla?"]
      },
      ammutinamento: {
        ok: ["La Zia chiede ai ribelli se hanno mangiato: si siedono tutti a tavola e non si parla più contro {A}.",
          "La Zia tira fuori la ciabatta: i ribelli rifanno i letti di corsa e salutano {A} con rispetto."],
        scappa: ["La Zia, offesa perché nessuno ha finito la lasagna, pianta {A} e torna alla riunione di condominio."],
        ferito: ["La Zia lancia la ciabatta ai ribelli, ma ha una pessima mira: {A} ha un'impronta sulla fronte."],
        male: ["La Zia trova i marinai troppo magri e dà loro ragione: cambio di capitano, {A} finisce a mollo."]
      } },
    "Gabbiano Postino": { tag: "",
      bonaccia: {
        ok: ["Il Gabbiano va e torna con un pacco della mamma di {A}: polpette, pane e forza per remare.",
          "Il Gabbiano vola a chiedere il vento all'ufficio postale dei venti: arriva la risposta e {A} si rialza."],
        scappa: ["Il Gabbiano Postino ha un giro di lettere in ritardo: lascia a {A} l'ultima cartolina e parte."],
        ferito: ["Il Gabbiano lancia il pacco urgente col vento dentro: centra il naso di {A}, poi si parte."],
        male: ["Il Gabbiano porta una lettera: «Stasera lasagne». {A} fa i bagagli e corre a casa. ¦ Scusate!"]
      },
      ammutinamento: {
        ok: ["Il Gabbiano consegna ai ribelli lettere delle loro mamme: piangono e tornano buoni con {A}.",
          "Il Gabbiano ruba la petizione dei ribelli e la recapita in fondo al mare: {A} tira un sospiro."],
        scappa: ["I ribelli mandano lettere senza francobollo: il Gabbiano, offeso, vola via salutando {A}."],
        ferito: ["Il Gabbiano bombarda i ribelli di pacchi, ma uno finisce dritto sulla fronte di {A}."],
        male: ["Il Gabbiano consegna a {A} una lettera dei ribelli: «Scendi qui». C'è giusto un'isola con le amache."]
      } },
    "Due Fratelli che Litigano": { tag: "r",
      bonaccia: {
        ok: ["I Due Fratelli litigano su chi soffia più forte: a forza di soffiare la vela si gonfia e {A} si riprende.",
          "I Due Fratelli fanno a gara a chi coccola meglio {A}: due tisane, due cuscini e torna pure il vento."],
        scappa: ["I Due Fratelli vedono una barca con due timoni, uno a testa: ci saltano sopra e lasciano {A} a metà mare."],
        ferito: ["I Due Fratelli si contendono il remo e tirano tanto che si parte: il manico finisce sul mento di {A}."],
        male: ["«Chi è il preferito?» chiedono i Due Fratelli. {A} non risponde e finisce a mollo: per una volta d'accordo."]
      },
      ammutinamento: {
        ok: ["«Qui litighiamo solo noi!» I Due Fratelli zittiscono i ribelli a strilli e {A} applaude.",
          "I ribelli si mettono a fare il tifo per la lite dei Due Fratelli, scordano la protesta e {A} comanda ancora."],
        scappa: ["I ribelli danno ragione a un fratello: passa con loro, l'altro lo insegue per litigare e {A} saluta."],
        ferito: ["I Due Fratelli tirano {A} per un braccio a testa, per salvare dai ribelli: ora le braccia sono lunghissime."],
        male: ["Ognuno dei Due Fratelli si candida capitano: vince il più grosso e {A} finisce a mollo."]
      } },
    "Cane Marinaio": { tag: "r",
      bonaccia: {
        ok: ["Il Cane si tuffa con la corda in bocca e traina la nave a zampate: si riparte e {A} ritrova le forze.",
          "Il Cane porta a {A} la sua pallina bavosa, il tesoro più caro che ha: si ride, tornano forze e vento."],
        scappa: ["Il Cane sente odore di salsicce su un'isola: si tuffa e non torna, nonostante i fischi di {A}."],
        ferito: ["Il Cane consola {A} a leccate: si riparte, ma la faccia è appiccicosa e puzza di pesce."],
        male: ["Il Cane guaisce finché {A} scende a portarlo a spasso, e tira il guinzaglio fino a casa."]
      },
      ammutinamento: {
        ok: ["Il Cane ringhia ai ribelli, che salgono sull'albero: {A} li fa scendere solo dopo le scuse.",
          "Il Cane ruba le scarpe a tutti i ribelli e le porta a {A}: sul ponte che scotta si arrendono subito."],
        scappa: ["I ribelli lanciano un bastone nella loro scialuppa: il Cane ci salta dietro e a {A} rimane la pallina."],
        ferito: ["Il Cane insegue i ribelli in tondo col guinzaglio e lega {A} come un salame."],
        male: ["Il Cane scambia la rivolta per un gioco e salta addosso a {A}: tutti e due in mare, verso casa."]
      } },
    "Pirata Vegetariano": { tag: "",
      bonaccia: {
        ok: ["Finite le provviste, il Vegetariano fa crescere zucchine in un secchio: {A} mangia e si rema di gusto.",
          "Il Vegetariano fa una vela con foglie di banano: prende il primo soffio e {A} torna in forze."],
        scappa: ["Il Vegetariano avvista un'isola di soli carciofi, lascia a {A} il minestrone e si tuffa."],
        ferito: ["Il Vegetariano offre a {A} un piatto di alghe crude: torna la forza, si riparte, col mal di pancia."],
        male: ["Il Vegetariano porta {A} sulla sua isola dell'orto: tra i pomodori il tesoro passa di mente."]
      },
      ammutinamento: {
        ok: ["I ribelli vogliono la bistecca. Il Vegetariano serve polpette di ceci: piacciono e brindano a {A}.",
          "Il Vegetariano offre ai ribelli un minestrone così buono che chiedono scusa e il bis a {A}."],
        scappa: ["Sentita la parola «grigliata», il Vegetariano abbraccia il basilico e sparisce senza guardare {A}."],
        ferito: ["Il Vegetariano bombarda i ribelli di broccoli: uno rimbalza e a {A} resta un occhio verde."],
        male: ["Il Vegetariano convince i ribelli che il capitano mangia salsicce: {A} finisce a mollo col panino."]
      } },
    "Bagnino": { tag: "",
      bonaccia: {
        ok: ["Il Bagnino si tuffa e spinge la nave a stile libero: {A} si riprende e fa il tifo.",
          "Il Bagnino apre l'ombrellone come vela e spalma la crema a {A}: freschi, felici e in movimento."],
        scappa: ["Il Bagnino avvista la spiaggia del lavoro dei sogni, con la torretta, e saluta {A} con la paletta."],
        ferito: ["Il Bagnino fa spingere la nave a {A}, a nuoto, subito dopo il panino: si parte, che mal di pancia!"],
        male: ["Il Bagnino pianta un ombrellone su un'isola e dichiara riposo obbligatorio: {A} non si muove più."]
      },
      ammutinamento: {
        ok: ["Il Bagnino fischia: «Vietato ribellarsi a meno di dieci metri dal capitano!». E {A} resta al timone.",
          "Il Bagnino fa fare ai ribelli un tuffo rinfrescante: escono di buonumore e baciano la mano a {A}."],
        scappa: ["I ribelli non rispettano la bandiera rossa: il Bagnino si indigna, molla il fischietto e saluta {A}."],
        ferito: ["Il Bagnino lancia il salvagente ai ribelli ma centra {A}: ora c'è una ciambella che non si sfila."],
        male: ["Il Bagnino dichiara pericoloso quel timone, la ciurma approva: {A} va in spiaggia col salvagente a papera."]
      } },
    "Professoressa di Storia": { tag: "",
      bonaccia: {
        ok: ["La Professoressa attacca coi Romani: i marinai remano a tutta forza pur di non sentirla e {A} ride.",
          "La Professoressa legge a {A} la storia di Ulisse facendo le vocine: un pisolino, forze nuove e torna il vento."],
        scappa: ["La Professoressa vede su un'isola un sasso antichissimo: scende a studiarlo e non si volta verso {A}."],
        ferito: ["La Professoressa interroga {A} su tutti i re in ordine finché arriva il vento: mal di testa da esame."],
        male: ["La Professoressa boccia {A} in storia dei pirati: si torna a casa a studiare. ¦ Ripasso a settembre."]
      },
      ammutinamento: {
        ok: ["«Chi protesta viene interrogato!» I ribelli abbassano gli occhi, tornano al lavoro e {A} comanda.",
          "La Professoressa spiega come finirono tutte le rivolte: alla terza i ribelli dormono e {A} ringrazia."],
        scappa: ["I ribelli giurano alla Professoressa di fare i compiti: passa con loro e lascia {A} nell'ignoranza."],
        ferito: ["La Professoressa sbatte il librone per avere silenzio: sotto c'era la mano di {A}."],
        male: ["La Professoressa insegna ai ribelli che un capitano si vota: votano subito e {A} finisce a mollo."]
      } },
    "Cuoca che Fa Solo Zuppa": { tag: "",
      bonaccia: {
        ok: ["La Cuoca fa una zuppa bollente: a forza di soffiarci sopra si gonfia la vela e {A} sta benone.",
          "Per {A} la Cuoca mette nel brodo le stelline della domenica: si scalda il cuore e torna il vento."],
        scappa: ["La Cuoca vince un concorso di zuppe: le danno una mensa tutta sua e lascia {A} col mestolo."],
        ferito: ["La Cuoca fa assaggiare il brodo al peperoncino a {A}: si salta su e si riparte, con la lingua in fiamme."],
        male: ["La Cuoca apre una trattoria in riva al mare: {A} si siede a tavola e la caccia finisce lì."]
      },
      ammutinamento: {
        ok: ["«Chi protesta salta la cena!» La Cuoca agita il mestolo e i ribelli tornano agli ordini di {A}.",
          "La Cuoca scodella ai ribelli una minestra che sa di mamma: piangono e chiedono scusa a {A}."],
        scappa: ["I ribelli chiedono il bis, cosa mai successa: la Cuoca passa con loro e molla {A}."],
        ferito: ["La Cuoca lancia il mestolo, i ribelli si abbassano: un bel «dong» sulla testa di {A}."],
        male: ["La Cuoca passa coi ribelli: {A} torna a casa dentro un pentolone che galleggia. ¦ Senza zuppa."]
      } },
    "Pirata Superstizioso": { tag: "",
      bonaccia: {
        ok: ["Il Superstizioso gratta l'albero, fa tre giri e sputa dietro la spalla: arriva il vento e {A} ride.",
          "Il Superstizioso mette un cornetto rosso al collo di {A}: il morale risale e la vela si gonfia."],
        scappa: ["Il Superstizioso conta tredici persone a bordo: per fare dodici si tuffa e saluta {A}."],
        ferito: ["Il Superstizioso lancia sale per chiamare il vento: arriva, ma il sale va tutto negli occhi di {A}."],
        male: ["Il Superstizioso dice che il capitano porta sfortuna: {A} sbarca su un'isola e la nave riparte senza."]
      },
      ammutinamento: {
        ok: ["Il Superstizioso annuncia che chi si ribella di martedì perde i capelli: i marinai obbediscono a {A}.",
          "Passa un gatto nero: il Superstizioso urla «sventura!», i ribelli scappano e {A} resta al timone."],
        scappa: ["Il Superstizioso rompe uno specchietto, calcola sette anni di guai e lascia {A} con un balzo."],
        ferito: ["Il Superstizioso sparge aglio sui ribelli e ne infila una treccia a {A}: puzza fino a domani."],
        male: ["Nei fondi di caffè c'è scritto chiaro: a scendere è {A}. Il Superstizioso prepara già la scaletta."]
      } },
    "Nipote del Governatore": { tag: "",
      bonaccia: {
        ok: ["Il Nipote chiama lo zio: arriva una barca di granite e un rimorchiatore. {A} rinasce e si riparte.",
          "Il Nipote fa aria a {A} con il suo ventaglio di piume d'oro: ritorna l'allegria e si rema."],
        scappa: ["Il Nipote del Governatore scopre che qui non c'è la vasca, chiama lo zio e saluta {A} dal motoscafo."],
        ferito: ["Il Nipote ordina al vento di soffiare subito: arriva così forte che a {A} resta una cresta da gallo."],
        male: ["Lo zio richiama il Nipote, che porta {A} al ballo di corte: un valzer tira l'altro e addio mare."]
      },
      ammutinamento: {
        ok: ["Il Nipote promette ai ribelli un posto in lista per la festa dello zio: diventano angioletti con {A}.",
          "Il Nipote minaccia di raccontare tutto allo zio: i ribelli sbiancano e rifanno il letto a {A}."],
        scappa: ["I ribelli chiedono al Nipote di lavare i piatti: lui scende inorridito e lascia {A} davanti al secchio."],
        ferito: ["Il Nipote agita il bastone d'argento per spaventare i ribelli e centra il naso di {A}."],
        male: ["Il Nipote fa nominare capitano il suo cane: i ribelli festeggiano e {A} finisce a mollo."]
      } },
    "Ballerina di Tango": { tag: "",
      bonaccia: {
        ok: ["La Ballerina sventola la gonna a ritmo di tango: la vela si gonfia e {A}, col fresco, torna in forma.",
          "«Si balla!» La Ballerina trascina {A} in un tango: al primo casqué sparisce il muso lungo e torna il vento."],
        scappa: ["La Ballerina sente un violino su un'isola: salta giù con la rosa in bocca e lascia {A} senza tango."],
        ferito: ["La Ballerina insegna il tango a {A} per passare il tempo: si riparte coi piedi pestati dai tacchi."],
        male: ["La Ballerina fa fare a {A} un casqué sul bordo della nave e molla sul più bello: splash. ¦ Olé."]
      },
      ammutinamento: {
        ok: ["La Ballerina afferra il capo dei ribelli per un tango: venti giravolte, gli gira la testa e {A} comanda.",
          "La Ballerina pianta il tacco sul ponte e fa «no» col dito: i ribelli ammutoliscono e obbediscono a {A}."],
        scappa: ["I ribelli ballano tutti il tango: la Ballerina passa con loro e a {A} non arriva nemmeno l'invito."],
        ferito: ["La Ballerina lancia la rosa contro i ribelli e sbaglia: le spine finiscono nel sedere di {A}."],
        male: ["La Ballerina fa da giudice: il capo ribelle balla meglio e {A} scende a prendere lezioni. ¦ Voto: 4."]
      } },
    "Mago delle Carte": { tag: "",
      bonaccia: {
        ok: ["Il Mago sventaglia due mazzi contro la vela, velocissimo: la nave si muove e {A} torna in forma.",
          "Il Mago fa pescare a {A} una carta con scritto «forza!»: torna il sorriso, e dietro il sorriso il vento."],
        scappa: ["Il Mago fa contare {A} fino a cento a occhi chiusi: al novanta il Mago è già su un'altra nave."],
        ferito: ["Il Mago tira fuori monete dalle orecchie di {A} finché torna il vento: adesso prudono da matti."],
        male: ["Il Mago chiude {A} nel baule e dice la parola magica: il baule riappare in salotto, a casa."]
      },
      ammutinamento: {
        ok: ["Il Mago fa pescare una carta a ogni ribelle: su tutte c'è la faccia di {A}. Si inchinano.",
          "Il Mago fa sparire le brande dei ribelli: riappaiono solo quando chiedono scusa a {A}."],
        scappa: ["I ribelli abboccano a tutti i trucchi: il Mago si innamora del pubblico e lascia {A}."],
        ferito: ["Il Mago spara carte a raffica sui ribelli: una si appiccica sull'occhio di {A} e non si stacca."],
        male: ["Il Mago sega in due la nave per stupire i ribelli: il pezzo con {A} se ne va verso casa. ¦ Trucco."]
      } },
    "Pittore di Tramonti": { tag: "",
      bonaccia: {
        ok: ["Il Pittore dipinge nuvole gonfie sulla vela: il vento, per non sfigurare, arriva e {A} si rialza.",
          "Il Pittore ritrae {A} coi muscoli da eroe: davanti al quadro torna la forza per remare."],
        scappa: ["Il Pittore trova lo scoglio col tramonto perfetto, ci pianta il cavalletto e a {A} regala uno schizzo."],
        ferito: ["Il Pittore agita il quadro fresco per fare vento: la nave si muove, {A} resta col naso blu."],
        male: ["Il Pittore chiede a {A} una posa immobile sulla riva per l'ultimo ritocco: la nave parte senza."]
      },
      ammutinamento: {
        ok: ["Il Pittore fa la caricatura al capo dei ribelli: ridono tutti di lui e tornano a lavorare per {A}.",
          "Il Pittore dipinge {A} con l'aureola: i ribelli si vergognano e portano la colazione in cabina."],
        scappa: ["Con tutto quell'urlare l'ispirazione se ne va, e il Pittore pure: ha una mostra in città. Ciao {A}."],
        ferito: ["Il Pittore schizza colori sui ribelli, e anche su {A}: ora ha i capelli viola fino a Carnevale."],
        male: ["Il Pittore disegna il nuovo capitano sul manifesto, ed è il cuoco: {A} finisce a mollo."]
      } },
    "Guardiano del Faro in Ferie": { tag: "",
      bonaccia: {
        ok: ["Il Guardiano del Faro segna i venti da vent'anni: indica l'angolo giusto e {A} torna di buonumore.",
          "Il Guardiano fa la zuppa del faro, lenta e calda: {A} recupera le forze e la nave riparte a remi."],
        scappa: ["Il Guardiano ha finito le ferie: fa la valigia, saluta {A} con la torcia e torna al faro."],
        ferito: ["Il Guardiano accende un lanternone per chiamare il vento: arriva, ma {A} ora vede solo puntini."],
        male: ["Il Guardiano riporta {A} al faro per un tè: c'è il divano, la vista sul mare e nessuna fretta."]
      },
      ammutinamento: {
        ok: ["Il Guardiano punta la lampada sui ribelli in piena congiura: scoperti, chiedono scusa a {A}.",
          "Il Guardiano racconta di notti di tempesta al faro: i ribelli crollano dal sonno e {A} comanda."],
        scappa: ["Il Guardiano voleva ferie silenziose: tra le urla dei ribelli scende in scialuppa. Ciao {A}."],
        ferito: ["Il Guardiano abbaglia i ribelli con la torcia, e pure {A}: stelline negli occhi per un'ora."],
        male: ["«Ai miei tempi il capitano si cambiava a ogni marea», dice il Guardiano: e i ribelli cambiano {A}."]
      } },
    "Pinguino Fuori Rotta": { tag: "",
      bonaccia: {
        ok: ["Il Pinguino cerca il Polo e spinge la nave a nuoto: si riparte e {A} si gode l'aria in faccia.",
          "Il Pinguino si stende sulla fronte di {A} come una borsa del ghiaccio: passa il caldo e torna il vento."],
        scappa: ["Il Pinguino vede passare un iceberg: ci salta sopra e saluta {A} con l'ala. ¦ Era la sua fermata."],
        ferito: ["Il Pinguino guida tutti verso il Polo: si riparte di corsa e a {A} viene un raffreddore da ghiacciaio."],
        male: ["Il Pinguino porta {A} a conoscere i parenti: mille amici in frac al Polo Sud e nessuna voglia di tornare."]
      },
      ammutinamento: {
        ok: ["Il Pinguino scivola di pancia sul ponte come una palla da bowling: i ribelli cadono tutti e {A} ride.",
          "Il Pinguino si mette in frac accanto a {A} e fissa i ribelli serissimo: chiedono scusa uno alla volta."],
        scappa: ["I ribelli promettono al Pinguino un frigorifero tutto suo: passa con loro e {A} resta al caldo."],
        ferito: ["Il Pinguino tira colpi d'ala ai ribelli: loro li schivano tutti, il naso di {A} no."],
        male: ["I ribelli chiedono al Pinguino chi deve comandare: sceglie chi ha le sardine e {A} finisce a mollo."]
      } },
    "Otaria Giocoliera": { tag: "r",
      bonaccia: {
        ok: ["L'Otaria si tuffa e spinge la nave col naso come fosse una palla: si riparte e {A} rifiorisce.",
          "L'Otaria fa il suo numero migliore solo per {A}, con inchino finale: si ride e arriva il vento."],
        scappa: ["Passa un circo galleggiante: l'Otaria salta a bordo col suo pallone e saluta {A} applaudendo."],
        ferito: ["L'Otaria lancia palline per far ridere: una rimbalza sull'albero e lascia a {A} un bernoccolo."],
        male: ["{A} imita l'Otaria con la palla sul naso, cammina all'indietro e finisce sul traghetto per casa."]
      },
      ammutinamento: {
        ok: ["L'Otaria ruba i cappelli dei ribelli e ci fa la giocoliera: per riaverli obbediscono a {A}.",
          "L'Otaria fa roteare sul naso il cartello di protesta: tutti applaudono, rivolta finita e {A} ride."],
        scappa: ["I ribelli offrono all'Otaria un secchio di aringhe al giorno: cambia pista e saluta {A} con la pinna."],
        ferito: ["L'Otaria tira una codata ai ribelli, che si abbassano: la coda bagnata arriva in faccia a {A}."],
        male: ["L'Otaria, per un'aringa in più, vota coi ribelli: {A} finisce a mollo. ¦ Au au."]
      } },
    "Pirata che Non Dorme Mai": { tag: "",
      bonaccia: {
        ok: ["Alle tre di notte, unico sveglio, l'Insonne sente il vento e alza la vela: {A} si sveglia già in viaggio.",
          "L'Insonne sventola {A} col giornale tutta la notte: sonno da ghiro e al mattino si riparte."],
        scappa: ["Una nave-discoteca che non chiude mai! L'Insonne ci salta sopra prima che {A} apra gli occhi."],
        ferito: ["Tutta la notte l'Insonne racconta la sua vita a {A}: il vento torna, le occhiaie pure."],
        male: ["L'Insonne rema mentre tutti dormono: porta {A} dritto al porto di casa. ¦ Buongiorno!"]
      },
      ammutinamento: {
        ok: ["I ribelli congiurano di notte, ma l'Insonne è lì con la tisana: vanno a letto e {A} russa in pace.",
          "L'Insonne sorveglia i ribelli finché crollano: {A} li trova al mattino col pollice in bocca."],
        scappa: ["La nave rivale paga gli straordinari di notte: l'Insonne cambia turno e a {A} dice solo «'notte»."],
        ferito: ["L'Insonne suona la campanella a ogni complotto: i ribelli si arrendono, {A} ha mal di testa."],
        male: ["L'Insonne tiene sveglio tutto l'equipaggio a chiacchiere: per esasperazione mettono {A} a mollo."]
      } },
    "Giardiniera di Alghe": { tag: "",
      bonaccia: {
        ok: ["La Giardiniera intreccia le alghe in una corda: i delfini la tirano e {A} mangia un'insalatina.",
          "La Giardiniera fa a {A} un impacco di alghe fresche: la testa smette di bollire e si rema."],
        scappa: ["La Giardiniera scopre una foresta di alghe rarissime: si tuffa con l'annaffiatoio e saluta {A}."],
        ferito: ["La Giardiniera dà a {A} un cappello di alghe contro il sole: si riparte, ma la testa resta verde."],
        male: ["La Giardiniera mostra a {A} il suo orto in fondo alla baia: si sta troppo bene per tornare."]
      },
      ammutinamento: {
        ok: ["La Giardiniera offre ai ribelli polpette di alghe: piacciono talmente che diventano fedeli a {A}.",
          "La Giardiniera lega i ribelli con le alghe mentre discutono: {A} beve la tisana senza fretta."],
        scappa: ["I ribelli calpestano le piantine nel secchio: la Giardiniera se ne va a coltivare altrove. Ciao {A}."],
        ferito: ["La Giardiniera lancia alghe viscide ai ribelli, ma ne finisce una in faccia a {A}: odora di pesce."],
        male: ["La Giardiniera dice che il comando va potato: i ribelli applaudono e {A} finisce a mollo."]
      } },
    "Sarta delle Bandiere": { tag: "",
      bonaccia: {
        ok: ["La Sarta cuce tutte le lenzuola in una vela gigante: basta un soffio, si parte e {A} rifiorisce.",
          "La Sarta cuce a {A} un cappello largo come un ombrellone: all'ombra tornano le forze e si alza il vento."],
        scappa: ["La Sarta riceve l'ordine per un abito da sposa e corre giù: i pantaloni di {A} restano scuciti."],
        ferito: ["La Sarta rammenda la vela in fretta e punge {A} dieci volte: si riparte con dieci cerottini."],
        male: ["La Sarta fa un aquilone per chiamare il vento: arriva fortissimo e porta {A} fino al balcone di casa."]
      },
      ammutinamento: {
        ok: ["La Sarta cuce insieme le tasche dei ribelli: camminano tutti appiccicati e si arrendono a {A}.",
          "La Sarta promette ai ribelli divise coi bottoni d'oro: si mettono in fila per le misure e obbediscono a {A}."],
        scappa: ["I ribelli ordinano alla Sarta una bandiera tutta loro: passa con loro e lascia a {A} un calzino bucato."],
        ferito: ["La Sarta agita l'ago contro i ribelli, che si scansano: la puntura sul sedere è per {A}."],
        male: ["La Sarta ricama la bandiera dei ribelli col nome di un altro capitano: {A} scende al molo. ¦ Bel punto."]
      } },
    "Poeta di Bordo": { tag: "",
      bonaccia: {
        ok: ["Il Poeta sospira tanto forte sulla bonaccia che i sospiri gonfiano la vela: {A} rifiorisce.",
          "Il Poeta scrive quattro versi su {A}, bruttissimi e sinceri: si ride fino alle lacrime e torna il vento."],
        scappa: ["Il Poeta vede la luna sopra un'isola deserta, dice che è la sua musa e scende, mollando {A}."],
        ferito: ["Il Poeta, senza carta, scrive l'ode al vento sulla fronte di {A}: si riparte con la faccia blu."],
        male: ["Il Poeta recita la poesia sul ritorno a casa: {A} singhiozza, gira la prua e ci va davvero."]
      },
      ammutinamento: {
        ok: ["Il Poeta minaccia di leggere il suo poema intero: i ribelli tornano di corsa da {A}. ¦ Ottanta canti.",
          "Il Poeta fa una rima col nome di ogni ribelle: nessuno gliel'aveva mai fatta, si sciolgono per {A}."],
        scappa: ["I ribelli dicono al Poeta che i suoi versi sono stupendi: mai successo! Passa con loro e lascia {A}."],
        ferito: ["Il Poeta brandisce la penna d'oca contro i ribelli e la infila nel naso di {A}."],
        male: ["Il Poeta trova più musicale il nome del capo ribelle: vota per lui e {A} finisce a mollo."]
      } },
    "Animatore Turistico": { tag: "r",
      bonaccia: {
        ok: ["L'Animatore fa fare acquagym con i remi a tutti: la nave vola e {A} ritrova il sorriso.",
          "«Su le mani!»: cento ola dell'Animatore muovono l'aria, la vela si gonfia e {A} balla."],
        scappa: ["Lo chiama un villaggio vacanze: l'Animatore canta la sigla finale, manda un bacio a {A} e parte."],
        ferito: ["L'Animatore trascina {A} nel ballo del qua-qua sul ponte rovente: si riparte, coi piedi scottati."],
        male: ["L'Animatore iscrive {A} al torneo di bocce sull'isola: prima partita vinta, nave dimenticata."]
      },
      ammutinamento: {
        ok: ["L'Animatore organizza il karaoke: il capo dei ribelli canta e la rivolta diventa festa per {A}.",
          "L'Animatore divide i ribelli in squadre per la caccia alla ciabatta: si scordano di ribellarsi a {A}."],
        scappa: ["L'Animatore, fischiato dai ribelli, ripiega il cappellino e lascia {A} senza il gioco aperitivo."],
        ferito: ["L'Animatore coinvolge {A} nel tiro alla fune coi ribelli: vince la pace, ma le mani bruciano."],
        male: ["L'Animatore mette ai voti il tuffo del capitano: applausi, palette col dieci e {A} a mollo."]
      } },
    "Tacchino da Guardia": { tag: "",
      bonaccia: {
        ok: ["Il Tacchino fa la ruota e sbatte le ali così forte che la vela si gonfia: {A} si mette a ballare.",
          "Il Tacchino fa il verso al vento finché quello, per protesta, soffia: {A} scatta in piedi."],
        scappa: ["Il Tacchino sente che si avvicina Natale, guarda {A} di sbieco e nuota via verso un'isola."],
        ferito: ["Il Tacchino sveglia {A} a beccate sul naso: la nave riparte, ma il naso diventa un pomodoro."],
        male: ["Il Tacchino non riconosce {A} senza cappello e sbarra la passerella. ¦ Si va al bar."]
      },
      ammutinamento: {
        ok: ["Il Tacchino si gonfia e gorgoglia davanti a {A}: i ribelli si arrampicano tutti sull'albero.",
          "Il Tacchino insegue il capo dei ribelli in cerchio finché quello chiede pace a {A}."],
        scappa: ["Il Tacchino, sentendo i ribelli parlare di arrosto, decide che {A} se la cava da sé."],
        ferito: ["Il Tacchino, in modalità allarme, becca anche {A} sulle chiappe: stasera si cena in piedi."],
        male: ["Il Tacchino passa ai ribelli, che hanno più mangime: insegue {A} fino in mare."]
      } },
    "Stagista Pirata": { tag: "",
      bonaccia: {
        ok: ["Lo Stagista vuole fare bella figura e rema con due mestoli senza pause: si riparte e {A} sta benone.",
          "Lo Stagista ha segnato tutto sul quaderno, pure il compleanno di {A}: torta a sorpresa, sorrisi e vento."],
        scappa: ["Allo Stagista offrono un posto coi buoni pasto: molla il quaderno in mano a {A} e corre."],
        ferito: ["Lo Stagista porta il caffè, inciampa e lo versa sui piedi di {A}: si riparte saltellando."],
        male: ["Lo Stagista compila il modulo sbagliato e manda {A} in ferie a vita: biglietto di sola andata per casa."]
      },
      ammutinamento: {
        ok: ["Lo Stagista si offre di fare tutti i turni dei ribelli: loro vanno a dormire e {A} comanda ancora.",
          "«Giù le mani, mi deve firmare l'attestato!» Lo Stagista si piazza davanti a {A} e i ribelli si sciolgono."],
        scappa: ["I ribelli offrono allo Stagista un rimborso in biscotti: la sua prima paga! Passa con loro e molla {A}."],
        ferito: ["Lo Stagista lancia cartelline contro i ribelli: la più grossa prende in testa {A}."],
        male: ["Lo Stagista conta i voti della rivolta, si confonde e fa vincere il cuoco: {A} finisce a mollo."]
      } },
    "Contadina in Mare": { tag: "",
      bonaccia: {
        ok: ["La Contadina munge la capra di bordo e fa il formaggio fresco: {A} si tira su e afferra un remo.",
          "La Contadina sventola il grembiule come un lenzuolo: la vela si gonfia e {A} balla la tarantella."],
        scappa: ["La Contadina sente odore di fieno da una costa: c'è da raccoglierlo, saluta {A} e sbarca."],
        ferito: ["La Contadina dà a {A} una cipolla cruda per le forze: funziona, ma ora ha il fiato da orto."],
        male: ["La Contadina pianta {A} in un orto sull'isola accanto: sole, annaffiatoio e felicità. ¦ Raccolto."]
      },
      ammutinamento: {
        ok: ["La Contadina tira fuori il minestrone col suo basilico: i ribelli fanno la fila e ringraziano {A}.",
          "I ribelli avanzano: le oche della Contadina li inseguono fino in stiva e {A} chiude il portello."],
        scappa: ["I ribelli calpestano le piantine: la Contadina raccoglie i vasi e se ne torna alla fattoria, senza {A}."],
        ferito: ["La Contadina tira zucche ai ribelli: una rotola sull'alluce di {A}, che ora saltella su un piede."],
        male: ["I ribelli votano la Contadina capitana: {A} va a pascolare le capre su una collina, col cestino."]
      } },
    "Chitarrista Rock": { tag: "r",
      bonaccia: {
        ok: ["Il Chitarrista fa un assolo così lungo che il vento torna per chiedere silenzio: {A} si rialza.",
          "Il Chitarrista suona il ritmo dei remi: i marinai vogano a tempo e {A} si riprende ballando."],
        scappa: ["Una nave da crociera cerca musica per l'aperitivo: il Chitarrista saluta {A} e si tuffa col plettro."],
        ferito: ["Il Chitarrista alza l'amplificatore per chiamare il vento: arriva, ma {A} sente fischi per ore."],
        male: ["Il Chitarrista porta {A} a un festival sulla spiaggia: tenda, palco e nessuna voglia di salpare."]
      },
      ammutinamento: {
        ok: ["I ribelli urlano le richieste: il Chitarrista le musica, tutti cantano in coro e nessuno ce l'ha più con {A}.",
          "Il Chitarrista attacca una ballata sulla mamma: il capo dei ribelli piange e riabbraccia {A}."],
        scappa: ["I ribelli chiedono una canzone di moda: il Chitarrista si offende e saluta {A} con la custodia."],
        ferito: ["Il Chitarrista spezza una corda contro i ribelli: schizza indietro e disegna un baffo su {A}."],
        male: ["I ribelli formano una band col Chitarrista: {A} non sa suonare e scende a fare il pubblico."]
      } },
    "Giornalista in Cerca di Notizie": { tag: "",
      bonaccia: {
        ok: ["La Giornalista titola «Il vento ha paura»: quello, offeso, soffia fortissimo e rimette in piedi {A}.",
          "La Giornalista intervista un vecchio pescatore, scopre la corrente giusta e offre a {A} un caffè."],
        scappa: ["La Giornalista sente di una balena che canta l'opera: deve intervistarla, lascia {A}."],
        ferito: ["La Giornalista fa domande per ore sotto il sole: si riparte, e a {A} resta un naso a peperone."],
        male: ["La Giornalista stampa «Addio alla caccia»: ormai è scritto, e {A} torna a casa per coerenza."]
      },
      ammutinamento: {
        ok: ["La Giornalista annuncia che pubblicherà i nomi dei ribelli: tornano al lavoro e salutano {A}.",
          "La Giornalista intervista i ribelli: ognuno vuole un premio diverso, litigano e {A} pranza in pace."],
        scappa: ["I ribelli offrono un'esclusiva: la Giornalista prende appunti, saluta {A} e passa con loro."],
        ferito: ["La Giornalista abbaglia i ribelli col flash: anche {A} vede pallini viola fino all'orizzonte."],
        male: ["La Giornalista pubblica le figuracce di bordo: {A} corre a nascondersi a casa della zia."]
      } },
    "Dentista di Bordo": { tag: "",
      bonaccia: {
        ok: ["Il Dentista monta il trapano a pedali come elica: la nave ronza in avanti e {A} applaude.",
          "{A} ha un mal di denti da vedere le stelle: il Dentista lo sistema e si riparte col sorriso."],
        scappa: ["Senza vento il Dentista apre uno studio su un'isola piena di carie e saluta {A} col filo interdentale."],
        ferito: ["Il Dentista, per ammazzare il tempo, pulisce i denti a tutti: {A} ha le gengive che tirano."],
        male: ["Il Dentista prescrive a {A} un mese di riposo in riva al mare: la gara finisce tra frullati e sdraio."]
      },
      ammutinamento: {
        ok: ["Il Dentista accende il trapano senza dire niente: i ribelli tornano da {A} scusandosi a bocca chiusa.",
          "Il Dentista promette una visita gratis a chi protesta: la rivolta sparisce e {A} resta al timone."],
        scappa: ["I ribelli mangiano caramelle a tutto spiano: il Dentista saluta {A} e va a curare un'altra nave."],
        ferito: ["Il Dentista spruzza l'acqua col getto sui ribelli, ma becca {A} dritto nel naso: starnuti a raffica."],
        male: ["Il Dentista dà ragione ai ribelli e lascia {A} in sala d'attesa sul molo, con le riviste vecchie."]
      } },
    "Maestra di Yoga": { tag: "",
      bonaccia: {
        ok: ["La Maestra fa respirare tutti verso la vela: si gonfia, si riparte e {A} si sente un fiore.",
          "La bonaccia blocca la schiena di {A}: due pose della Maestra, crac, passa tutto e si rema cantando."],
        scappa: ["La Maestra trova un'isola silenziosissima per un ritiro: si siede lì e manda un saluto a {A}."],
        ferito: ["La Maestra insegna la posa della vela gonfia: la nave parte, ma {A} ha le gambe annodate."],
        male: ["La Maestra porta {A} a meditare sull'isola accanto: dopo un'ora del tesoro non importa più niente."]
      },
      ammutinamento: {
        ok: ["I ribelli urlano: la Maestra li fa stare su una gamba sola. Cadono come birilli e {A} ride.",
          "La Maestra fa fare ai ribelli il saluto al sole: si rilassano così tanto che chiedono scusa a {A}."],
        scappa: ["I ribelli russano durante la lezione: la Maestra arrotola il tappetino e lascia a {A} un incenso acceso."],
        ferito: ["La Maestra calma i ribelli con un gong: suona proprio accanto a {A}, che ora sente solo DONG."],
        male: ["La Maestra dice di mollare tutto, e {A} molla: timone, caccia, e va a galleggiare in pace."]
      } },
    "Pagliaccio del Circo": { tag: "",
      bonaccia: {
        ok: ["Il Pagliaccio gonfia cento palloncini e li lega alla vela: la nave parte e {A} scoppia a ridere.",
          "Il Pagliaccio cade sul sedere tre volte: {A} ride tanto che passa il mal di testa, e torna il vento."],
        scappa: ["Passa un circo su zattera: il Pagliaccio ci salta sopra, spruzza {A} col fiore e saluta."],
        ferito: ["Il Pagliaccio spruzza la vela col fiore e centra pure {A}: mal di gola e singhiozzo."],
        male: ["Il Pagliaccio porta {A} sotto il tendone di un'isola: c'è un posto da trapezista, e si vola a oltranza."]
      },
      ammutinamento: {
        ok: ["Il Pagliaccio scivola su una buccia e piomba tra i ribelli a gambe all'aria: ridono, pace con {A}.",
          "Il Pagliaccio offre ai ribelli un palloncino a forma di cane: lo coccolano tutti e {A} comanda in pace."],
        scappa: ["Nessuno ride alle sue torte: il Pagliaccio si offende, lascia a {A} il naso rosso e va via."],
        ferito: ["La torta del Pagliaccio manca il capo ribelle e centra {A}: panna nel naso fino a domani."],
        male: ["I ribelli fanno capitano il Pagliaccio: {A} si tuffa a suon di trombetta e raggiunge il peschereccio."]
      } },
    "Spia della Marina": { tag: "",
      bonaccia: {
        ok: ["La Spia scopre dai dispacci dove soffia il vento della Marina: ci si infila e {A} fischietta dalla gioia.",
          "La Spia tira fuori la borraccia segreta del Commodoro Pennacchio: limonata gelata per {A}, e si rema."],
        scappa: ["La Spia riceve un messaggio cifrato: nuova missione. Si mette i baffi finti e lascia {A}."],
        ferito: ["La Spia butta talco sulla nave per travestirla da nuvola: si riparte, ma {A} non smette di tossire."],
        male: ["La Spia consegna a {A} un tesserino della Marina: scrivania, caffè e niente più mare."]
      },
      ammutinamento: {
        ok: ["La Spia ha il fascicolo di ogni ribelle: ne legge uno ad alta voce e tutti si scusano con {A}.",
          "La Spia si traveste da ribelle e propone di lavare il ponte: la seguono tutti, {A} approva."],
        scappa: ["I ribelli scoprono il distintivo della Spia: lei scappa a nuoto e fa ciao a {A}."],
        ferito: ["La Spia confonde i ribelli con un fumogeno: {A} esce verde come un pisello."],
        male: ["La Spia fa rapporto: arriva la Marina e {A} si accomoda a bordo, tra divano e biscotti."]
      } },
    "Pizzaiolo Napoletano": { tag: "",
      bonaccia: {
        ok: ["Il Pizzaiolo fa roteare l'impasto così forte che fa vento: la nave riparte e {A} mangia la prima fetta.",
          "{A} non ha più forze: il Pizzaiolo sforna una margherita, il colore torna in faccia e si riparte."],
        scappa: ["Il Pizzaiolo sente che al porto manca un forno, saluta {A} con la pala e va ad aprirlo."],
        ferito: ["Il Pizzaiolo sbatte la farina nell'aria per chiamare il vento: {A} fa dieci starnuti di fila."],
        male: ["Il Pizzaiolo porta {A} a Napoli per una pizza vera: una volta là non c'è verso di ripartire."]
      },
      ammutinamento: {
        ok: ["I ribelli vogliono mangiare meglio: il Pizzaiolo inforna venti pizze e tornano tutti dalla parte di {A}.",
          "Il Pizzaiolo lancia l'impasto in faccia al capo ribelle: ride mezza nave, e {A} torna al timone."],
        scappa: ["I ribelli chiedono l'ananas sulla pizza: il Pizzaiolo si toglie il grembiule, saluta {A} e va via."],
        ferito: ["La pala del Pizzaiolo, rivolta ai ribelli, sbatte sul fondoschiena di {A}: si sta in piedi."],
        male: ["I ribelli promettono al Pizzaiolo un forno a legna: cambia capitano e {A} finisce a mollo."]
      } },
    "Tassista del Mare": { tag: "",
      bonaccia: {
        ok: ["Il Tassista conosce una scorciatoia dove tira sempre vento: ci arriva a remi e {A} si gode il fresco.",
          "Il Tassista tira fuori dal bagagliaio un ventilatore e due panini: {A} si riprende, e si parte."],
        scappa: ["Il Tassista riceve una corsa lunghissima per l'altro capo del mare: saluta {A} e accende il tassametro."],
        ferito: ["Il Tassista parla di calcio mentre rema: si riparte, e a {A} viene un mal di testa da stadio."],
        male: ["Il Tassista porta {A} a casa «per la strada più breve»: il conto è salato e il viaggio è finito."]
      },
      ammutinamento: {
        ok: ["Il Tassista racconta ai ribelli il traffico di stamattina: dopo un'ora tornano tutti a lavorare per {A}.",
          "I ribelli vogliono cambiare rotta. Il Tassista mette il tassametro: la spesa li spaventa e {A} comanda."],
        scappa: ["I ribelli chiedono un passaggio al Tassista: lui incassa e sfreccia via sotto il naso di {A}."],
        ferito: ["Il Tassista frena di colpo e i ribelli volano in stiva: {A} batte il naso sul timone. ¦ Cinture."],
        male: ["Il Tassista, pagato dai ribelli, carica {A} e il bagaglio: destinazione capolinea, casa della mamma."]
      } },
    "Fotografo di Matrimoni": { tag: "",
      bonaccia: {
        ok: ["Il Fotografo urla «capelli al vento!» e il vento corre per venire bene in foto: {A} si mette in posa.",
          "{A} è giù di morale: il Fotografo mostra le foto buffe della partenza, scoppia una risata e si riparte."],
        scappa: ["Passa una barca di sposi: il Fotografo ci salta sopra con la macchina e saluta {A}."],
        ferito: ["Il Fotografo spara cento flash per svegliare il vento: {A} vede pallini viola ovunque."],
        male: ["Il Fotografo convince {A} a fare un servizio su una spiaggia: il servizio non finisce mai."]
      },
      ammutinamento: {
        ok: ["Il Fotografo grida «sorridete!»: i ribelli fanno «cheese» e non ricordano più cosa volevano da {A}.",
          "Il Fotografo mostra ai ribelli la foto del capo che dorme col dito in bocca: {A} vede la rivolta finire."],
        scappa: ["Troppi musi lunghi per le foto: il Fotografo ripone la macchina, saluta {A} e va a un battesimo."],
        ferito: ["Il flash contro i ribelli acceca anche {A}, che inciampa nel cavo e fa un bernoccolo."],
        male: ["Il Fotografo fa una foto al nuovo capitano scelto dai ribelli: {A} sorride in seconda fila e scende."]
      } },
    "Lontra Dispettosa": { tag: "",
      bonaccia: {
        ok: ["La Lontra ruba il cappello a un tizio in motoscafo: per riaverlo, lui traina la nave di {A}.",
          "La Lontra porta a {A} un'ostrica per pranzo: con la pancia piena si prendono i remi e si riparte."],
        scappa: ["La Lontra trova un'altra lontra con un sasso bellissimo: saluta {A} e se ne va mano nella mano."],
        ferito: ["La Lontra fa schizzi per far passare il caldo: {A} ne prende uno nell'orecchio e sente solo gorgoglii."],
        male: ["La Lontra trascina {A} col salvagente fino a un lido: ci si sta così bene che la caccia finisce lì."]
      },
      ammutinamento: {
        ok: ["La Lontra ruba le forchette a tutti i ribelli: le ridà solo a chi fa pace con {A}. Fanno la fila.",
          "I ribelli scrivono le richieste: la Lontra si mangia il foglio. Nessuno ricorda cosa voleva. {A} festeggia."],
        scappa: ["I ribelli si offendono per i dispetti della Lontra: lei fa una linguaccia, saluta {A} e si tuffa."],
        ferito: ["La Lontra annoda le stringhe ai ribelli, ma anche a {A}: capitombolo e un bernoccolo di ricordo."],
        male: ["La Lontra porta ai ribelli il cappello del capitano: senza cappello, {A} non ha più autorità e sbarca."]
      } },
    "Coro della Parrocchia": { tag: "r",
      bonaccia: {
        ok: ["Il Coro intona il canto più lungo che ha: tutti prendono fiato, soffiano sulle vele e {A} si rianima.",
          "Il Coro porta la torta della festa: {A} ne mangia due fette, si rimette e si salpa cantando."],
        scappa: ["Il Coro ha le prove di domenica alle dieci: saluta {A} in quattro voci e torna a riva a remi."],
        ferito: ["Il Coro canta il «Sol» alto quanto basta per muovere le vele: {A} ha i timpani che suonano."],
        male: ["Il Coro porta {A} alla sagra del paese: c'è la polenta e nessuna fretta di rimettersi in mare."]
      },
      ammutinamento: {
        ok: ["Il Coro attacca un canto di pace: i ribelli si mettono a tenere le note lunghe e {A} respira.",
          "Il Coro fa la voce della mamma: «A tavola!» I ribelli obbediscono e {A} si riprende il timone."],
        scappa: ["I ribelli stonano apposta: il Coro si offende, chiude gli spartiti e lascia {A} al suo destino."],
        ferito: ["Il Coro canta così forte contro i ribelli che il bicchiere di {A} scoppia: aranciata fin nel naso."],
        male: ["I ribelli entrano nel Coro e il Coro vota: {A} stona, quindi finisce a mollo cantando."]
      } },
    "Cameriere Elegante": { tag: "",
      bonaccia: {
        ok: ["Il Cameriere serve a {A} un sorbetto su vassoio d'argento e usa il tovagliolo per far vento. Si riparte.",
          "Il Cameriere soffia sulla vela come sulla zuppa e porge a {A} una menta fresca: si riparte in forma."],
        scappa: ["Il Cameriere vede passare una nave da crociera con lampadari: si toglie il guanto e saluta {A}."],
        ferito: ["Il Cameriere porta a {A} il peperoncino al posto della menta: si riparte, con la bocca in fiamme."],
        male: ["Il Cameriere annuncia «la signoria è attesa al ristorante»: {A} scende e il pranzo non finisce più."]
      },
      ammutinamento: {
        ok: ["Il Cameriere serve ai ribelli un dolce a tre piani: dimenticano le proteste e brindano a {A}.",
          "Il Cameriere passa col vassoio per la mancia: i ribelli, senza un soldo, scappano ai remi e {A} approva."],
        scappa: ["I ribelli non lasciano mancia: il Cameriere si sfila il grembiule, saluta {A} e se ne va."],
        ferito: ["Il Cameriere inciampa nei ribelli: la zuppa vola e a {A} resta una frittella sul naso. ¦ Chiedo scusa."],
        male: ["I ribelli chiedono un capitano nuovo: il Cameriere accompagna {A} a un tavolo apparecchiato in spiaggia."]
      } },
    "Arbitro di Calcio": { tag: "",
      bonaccia: {
        ok: ["L'Arbitro fischia rigore contro il vento assente: quello si offende, soffia e {A} ride di gusto.",
          "L'Arbitro fischia la pausa ristoro: limonata per tutti, {A} torna in forma e si riparte."],
        scappa: ["Senza nessuno da ammonire l'Arbitro si annoia: nuota fino a un campetto e saluta {A}."],
        ferito: ["L'Arbitro fischia nell'orecchio di {A} per chiamare il vento: si riparte, con un fischio in testa."],
        male: ["L'Arbitro decide che la gara è finita al novantesimo: {A} si prende i tre fischi e va a casa."]
      },
      ammutinamento: {
        ok: ["L'Arbitro tira fuori il cartellino rosso: il capo ribelle lascia il ponte a testa bassa, e {A} ringrazia.",
          "L'Arbitro mette i ribelli in barriera, conta nove passi indietro e {A} ha spazio per parlare."],
        scappa: ["I ribelli fischiano l'Arbitro a tutto spiano: offeso, mette il fischietto in tasca e lascia {A}."],
        ferito: ["L'Arbitro, per calmare la rissa, spinge tutti e il cartellino finisce nel naso di {A}."],
        male: ["L'Arbitro consulta il VAR: la rivolta è regolare. {A} esce dal campo, cioè dalla nave."]
      } },
    "Vampiro col Mantello": { tag: "",
      bonaccia: {
        ok: ["Di notte il Vampiro apre il mantello come una vela enorme: la nave corre e {A} canta al chiaro di luna.",
          "Il Vampiro fa ombra a {A} col mantello, poi lo sventola sulla vela: si riparte al fresco."],
        scappa: ["Il Vampiro scopre un castello in affitto con cantina buia: si firma il contratto e lascia {A}."],
        ferito: ["Il Vampiro chiama i pipistrelli a tirare la nave: passano tutti nei capelli di {A}, un nido."],
        male: ["Il Vampiro avvolge {A} nel mantello e vola fino al letto di casa: se ne riparla domani."]
      },
      ammutinamento: {
        ok: ["Il Vampiro esce dal buio con un «Buonasera» lungo: i ribelli si tirano le coperte sul naso. Vince {A}.",
          "I ribelli urlano. Il Vampiro, da pipistrello, li sveglia tutta la notte: all'alba chiedono scusa a {A}."],
        scappa: ["I ribelli mangiano aglio a tutto spiano: il Vampiro storce il naso, manda un bacio a {A} e vola via."],
        ferito: ["Il Vampiro avvolge i ribelli nel mantello: nel mucchio c'è {A}, che esce coi bottoni allacciati storti."],
        male: ["Il Vampiro fa il cambio di capitano a mezzanotte: {A} apre un chiosco di tisane sul molo."]
      } },
    "Pirata con la Barba Lunghissima": { tag: "",
      bonaccia: {
        ok: ["Il Pirata stende la barba come vela di scorta: la brezza ci si infila e {A} torna a sorridere.",
          "{A} dorme male dal caldo: il Pirata offre la barba come cuscino, un pisolino e si riparte."],
        scappa: ["La barba s'impiglia in un traghetto di passaggio: il Pirata va con lui e saluta {A} con la mano."],
        ferito: ["Il Pirata sventola la barba per fare vento: ci resta dentro una briciola che va dritta nel naso di {A}."],
        male: ["Il Pirata porta {A} dal barbiere del porto: ci vogliono tre settimane, e la gara continua."]
      },
      ammutinamento: {
        ok: ["I ribelli si avventano e inciampano nella barba: {A} ci fa un bel nodo e li tiene lì finché si calmano.",
          "Il Pirata tira fuori dalla barba le caramelle dimenticate: i ribelli si leccano le dita e perdonano {A}."],
        scappa: ["I ribelli vogliono tagliargli la barba: il Pirata la arrotola, saluta {A} e si mette in salvo."],
        ferito: ["La barba del Pirata, sventolata contro i ribelli, fa il solletico a {A} fino al singhiozzo."],
        male: ["I ribelli fanno del Pirata con la Barba il capo: {A} si tuffa e nuota fino a una boa con sdraio."]
      } },
    "Pirata col Mal di Mare": { tag: "",
      bonaccia: {
        ok: ["Col mare piatto il Pirata col Mal di Mare sta benone: rema per dieci, si riparte e {A} respira.",
          "Finalmente senza nausea, il Pirata cucina a {A} un pranzetto coi fiocchi: forze nuove e vento."],
        scappa: ["Il Pirata scopre che la terraferma non dondola mai: scende, bacia la spiaggia e saluta {A}."],
        ferito: ["Si riparte, il Pirata torna verde ed è contagioso: ora ha il mal di mare anche {A}."],
        male: ["Il Pirata convince {A} a scendere «un attimo» a terra: lì non dondola niente e si sta troppo bene."]
      },
      ammutinamento: {
        ok: ["«Sto per stare male!» Il Pirata gonfia le guance, i ribelli si scansano e chiedono scusa a {A} da lontano.",
          "Il Pirata fa dondolare apposta la nave: i ribelli diventano più verdi di lui e si arrendono a {A}."],
        scappa: ["I ribelli propongono una nave che resta sempre in porto: il Pirata firma subito e lascia {A}."],
        ferito: ["Il Pirata, col capogiro, si appoggia a {A} in mezzo ai ribelli: ruzzolone e ginocchio sbucciato."],
        male: ["Il Pirata sostiene che coi ribelli si naviga più liscio: il suo voto è decisivo e {A} finisce a mollo."]
      } },
    "Granchio": { tag: "",
      bonaccia: {
        ok: ["Il Granchio pizzica un dito a {A}: fine della pennichella, si salta ai remi e si riparte.",
          "Il Granchio sventola {A} con due chele, poi taglia il filo che tiene la vela arrotolata: si riparte."],
        scappa: ["Il Granchio non ne può più del mare piatto: va di lato fino al bordo, fa ciao a {A} e plop."],
        ferito: ["Il Granchio dà la sveglia a {A} pizzicando il naso: si riparte, con un naso rosso a pallina."],
        male: ["Il Granchio porta {A} alla sua spiaggia: sabbia tiepida, ombra e nessuna voglia di ripartire."]
      },
      ammutinamento: {
        ok: ["Il Granchio si infila nello stivale del capo dei ribelli: salta, urla e chiede scusa a {A}.",
          "Il Granchio, in piedi davanti a {A}, alza le chele: i ribelli fanno un passo indietro."],
        scappa: ["Troppi piedi che pestano: il Granchio saluta {A} con la chela e si tuffa verso uno scoglio quieto."],
        ferito: ["Il Granchio pizzica a caso nella mischia e prende {A} sul sedere: stasera si cena in piedi."],
        male: ["Il Granchio taglia la corda della scialuppa dove {A} schiaccia un pisolino. ¦ Buon viaggio."]
      } },
    "Gallina di Bordo": { tag: "",
      bonaccia: {
        ok: ["La Gallina fa un uovo ancora caldo: {A} se lo mangia, ritrova la forza e si rimette ai remi.",
          "La Gallina rincorre un moscone sul ponte: tutti corrono, la nave dondola, si riparte e {A} ride di gusto."],
        scappa: ["La Gallina si innamora di un gallo su un molo, fa un coccodè a {A} e si trasferisce in pollaio."],
        ferito: ["La Gallina si piazza in testa a {A} e sbatte le ali: si riparte, ma tra i capelli resta un nido."],
        male: ["La Gallina sbarca su un'isola e {A} la segue: insieme aprono un agriturismo. ¦ Uova fresche."]
      },
      ammutinamento: {
        ok: ["La Gallina fa un uovo proprio davanti al capo dei ribelli: frittata per tutti, e {A} resta al comando.",
          "La Gallina corre tra le gambe dei ribelli, che finiscono a terra in un mucchio: {A} ride."],
        scappa: ["I ribelli parlano di brodo e la Gallina, che non è scema, saluta {A} e prende il volo."],
        ferito: ["La Gallina, agitata dalla lite, si rifugia sulla faccia di {A}: piume in bocca e graffietti."],
        male: ["I ribelli promettono granturco ogni mattina e la Gallina vota per loro: {A} finisce a mollo."]
      } },
    "Pesce Rosso": { tag: "",
      bonaccia: {
        ok: ["Il Pesce Rosso si agita nella boccia sempre verso sinistra: lì c'è vento, si riparte e {A} si riprende.",
          "Ogni tre secondi il Pesce Rosso si stupisce di vedere {A}: a forza di ridere tornano le forze, poi il vento."],
        scappa: ["Il Pesce Rosso salta dalla boccia e si butta in mare aperto: {A} resta col barattolo del mangime."],
        ferito: ["{A} soffia sulla vela con la bocca a pesce, come il Pesce Rosso: si riparte, ma le guance fanno male."],
        male: ["A furia di guardare il Pesce Rosso girare in tondo, {A} torna a casa ad aprire un acquario."]
      },
      ammutinamento: {
        ok: ["«E il Pesce Rosso chi lo nutre?» I ribelli abbassano la testa e tornano agli ordini di {A}.",
          "Il Pesce Rosso si è addormentato: {A} fa «sst», i ribelli protestano sottovoce e poi lasciano perdere."],
        scappa: ["I ribelli offrono al Pesce Rosso un castello da mettere nella boccia: passa con loro e {A} saluta."],
        ferito: ["{A} brandisce la boccia del Pesce Rosso contro i ribelli e se la rovescia in testa: alghe nei capelli."],
        male: ["I ribelli eleggono capitano il Pesce Rosso: {A} si arrende e va a casa. ¦ Durerà tre secondi."]
      } },
    "Pirata che Non Sa Nuotare": { tag: "",
      bonaccia: {
        ok: ["Il Pirata si infila la ciambella e spinge la nave scalciando: gli passa la paura e {A} si riprende.",
          "Il Pirata lega i suoi dieci salvagenti e ne fa un materassino per {A}: pisolino, forze e vento."],
        scappa: ["Il Pirata guarda quanta acqua c'è intorno, ci pensa bene, scende al primo molo e saluta {A}."],
        ferito: ["Il Pirata si aggrappa a {A} per stare lontano dall'acqua: si riparte, ma che braccia indolenzite!"],
        male: ["Il Pirata convince {A} che in mare c'è troppa acqua: si va insieme a vivere in montagna."]
      },
      ammutinamento: {
        ok: ["I ribelli spingono il Pirata verso il bordo: strilla così forte che scappano tutti e {A} ride.",
          "Il Pirata nasconde tutti i salvagenti: senza, nessun ribelle ha il coraggio di litigare con {A}."],
        scappa: ["I ribelli offrono al Pirata una cabina senza oblò, lontano dall'acqua: passa con loro e {A} saluta."],
        ferito: ["Il Pirata si butta a terra e si aggrappa alla caviglia di {A} davanti ai ribelli: capitombolo."],
        male: ["«Si torna a terra!», strilla il Pirata per la fifa: i ribelli eseguono e scaricano {A} sul molo."]
      } },
    "Passeggero Pagante": { tag: "",
      bonaccia: {
        ok: ["Il Passeggero minaccia di chiedere il rimborso: {A} salta su, rema come un motore e rinasce.",
          "Il Passeggero paga un extra per il ventilatore a manovella: {A} si rinfresca e la nave si muove."],
        scappa: ["Sul biglietto c'è scritto «vento incluso»: il Passeggero si infuria e ferma il primo traghetto. Ciao {A}."],
        ferito: ["Il Passeggero reclama a voce alta per ore: {A} rema per non sentire, con un fischio nell'orecchio."],
        male: ["Il Passeggero, stufo di aspettare, compra la nave: {A} scende al primo porto con le tasche piene."]
      },
      ammutinamento: {
        ok: ["Il Passeggero dice ai ribelli di aver pagato per una crociera tranquilla: chiedono scusa a {A}.",
          "Il Passeggero scrive la recensione dei ribelli, una stella: per rimediare portano il tè a {A}."],
        scappa: ["Troppo caos per il prezzo: il Passeggero consegna a {A} il modulo di rimborso e se ne va."],
        ferito: ["Il Passeggero sbatte la valigia per farsi sentire sui ribelli: cade sul piede di {A}."],
        male: ["Il Passeggero paga i pasti ai ribelli, che scelgono un capitano nuovo: {A} finisce a mollo."]
      } },
    "Bradipo": { tag: "",
      bonaccia: {
        ok: ["Il Bradipo dorme sul timone e lo gira piano: in un'ora trova la brezza e {A} si sveglia in forma.",
          "Il Bradipo sbadiglia così a lungo che {A} si addormenta: fatta la pennica, il vento è tornato."],
        scappa: ["Il Bradipo decide di cambiare albero, ci mette tre ore, saluta {A} e va su una nave con le foglie."],
        ferito: ["Il Bradipo soffia sulla vela un soffietto lentissimo: parte, ma la nuca di {A} intanto è arrostita."],
        male: ["Il Bradipo propone di aspettare il vento in amaca su un'isola: {A} prova, e non si alza più."]
      },
      ammutinamento: {
        ok: ["Il Bradipo alza la zampa per parlare: i ribelli aspettano due ore, poi vanno a letto. {A} vince.",
          "Il Bradipo abbraccia il capo dei ribelli e non lo molla: per liberarsi il capo giura fedeltà a {A}."],
        scappa: ["Il Bradipo trova la rivolta troppo movimentata: se ne va adagio e saluta {A} con mezza zampa."],
        ferito: ["Il Bradipo cade dall'albero, lentamente ma addosso a {A}: collo storto e tanto pelo in bocca."],
        male: ["I ribelli eleggono il Bradipo, che ci mette un'ora a dire sì: intanto {A} nuota verso un peschereccio."]
      } },
    "Gatto di Bordo": { tag: "",
      bonaccia: {
        ok: ["Il Gatto si acciambella sulla pancia di {A} e fa le fusa: dopo il pisolino tornano le forze e il vento.",
          "Il Gatto punta la coda come una bandierina: da quella parte tira aria, si rema lì e {A} si riprende."],
        scappa: ["Il Gatto trova una scatola di cartone su un'isola, ci entra e non esce più: {A} riparte senza."],
        ferito: ["{A} gratta la pancia del Gatto per passare il tempo: si riparte con le braccia a righe."],
        male: ["Il Gatto dorme sul timone e nessuno osa spostarlo: la nave torna in porto e {A} scende a casa."]
      },
      ammutinamento: {
        ok: ["Il Gatto butta giù una a una le tazze dei ribelli, fissandoli: tremano e si arrendono a {A}.",
          "Un ribelle si siede sul posto del Gatto: soffi e unghie, scappano tutti e {A} torna al comando."],
        scappa: ["I ribelli aprono una scatoletta di tonno: il Gatto passa con loro senza nemmeno guardare {A}."],
        ferito: ["Il Gatto salta addosso ai ribelli usando come trampolino la faccia di {A}: graffi sul naso."],
        male: ["Il Gatto ha una regola: quello che sta sul bordo va giù. Sul bordo c'è {A}: splash."]
      } },
    "Lumaca di Mare": { tag: "",
      bonaccia: {
        ok: ["La Lumaca striscia tutta la notte sotto la nave e la unge di bava: si scivola via e {A} ritrova le forze.",
          "La Lumaca si addormenta sul palmo di {A}: tanta calma, poi il sorriso, poi anche il vento."],
        scappa: ["La Lumaca se ne va: l'addio dura tre giorni e a {A} resta il braccio stanco di salutare."],
        ferito: ["Si riparte di colpo, ma {A} scivola sulla bava della Lumaca: botta al fondoschiena."],
        male: ["{A} impara la calma dalla Lumaca, si stende su uno scoglio e non ha più fretta di niente."]
      },
      ammutinamento: {
        ok: ["La Lumaca lascia una scia sul ponte: i ribelli partono alla carica, scivolano tutti e {A} ride.",
          "I ribelli si incantano a guardare la Lumaca che va verso {A}: dopo tre ore hanno scordato la protesta."],
        scappa: ["I ribelli promettono lattuga fresca: la Lumaca passa con loro, lentissima, sotto il naso di {A}."],
        ferito: ["{A} prova a lanciare la Lumaca sul capo ribelle, ma non si stacca: bava fino al gomito."],
        male: ["Dopo tre ore la Lumaca consegna il suo voto: è per i ribelli e {A} finisce a mollo."]
      } },
    "Topo della Stiva": { tag: "",
      bonaccia: {
        ok: ["Il Topo offre a {A} l'ultimo pezzo di formaggio: torna la forza e si rema fino al vento.",
          "Il Topo rosicchia il nodo che bloccava la vela piccola: basta un soffio, e {A} saltella."],
        scappa: ["Finito il formaggio, il Topo sente profumo di pecorino da un'altra nave. Ciao {A}."],
        ferito: ["Il Topo corre sulla pancia di {A} per svegliare tutti: si riparte, con il solletico che non passa."],
        male: ["Il Topo guida {A} in una grotta piena di groviera: chi ha più voglia di cercare forzieri?"]
      },
      ammutinamento: {
        ok: ["Il Topo si infila nei pantaloni del capo ribelle: tarantella, urla e giuramento di fedeltà a {A}.",
          "Il Topo consegna il piano dei ribelli, mezzo rosicchiato: {A} anticipa la merenda e fine rivolta."],
        scappa: ["Alla parola «ammutinamento» il Topo, da vero topo, si tuffa senza aspettare {A}."],
        ferito: ["Durante la lite il Topo si rifugia nel colletto di {A}: tre ore di grattate."],
        male: ["Il Topo guida i ribelli nella cabina dei biscotti: con la pancia piena votano {A} fuori bordo."]
      } },
    "Pirata con la Paura del Buio": { tag: "",
      bonaccia: {
        ok: ["Si fa sera e il pirata, per non restare al buio, rema fino a un faro: c'è vento e {A} rinasce.",
          "Si fa buio: il pirata, dalla paura, rema come dieci persone fino al vento, e {A} ritrova il sorriso."],
        scappa: ["Il sole cala: il pirata nuota fino a un'isola con un bel lampione e saluta {A} di corsa."],
        ferito: ["Il pirata, per paura, dorme in braccio a {A}: al mattino c'è vento, ma che mal di schiena!"],
        male: ["Il pirata, per paura del buio, trascina {A} al bar illuminato sulla spiaggia: gelati fino all'alba."]
      },
      ammutinamento: {
        ok: ["I ribelli spengono le luci: il pirata caccia un urlo tale che scappano. {A} riaccende e comanda.",
          "Il pirata urla «ho visto un'ombra!»: anche i ribelli si spaventano e corrono tutti dietro a {A}."],
        scappa: ["I ribelli nascondono la lanterna al pirata: non ci resta un minuto di più e molla {A}."],
        ferito: ["Il pirata, al buio tra i ribelli, pesta {A} con tutta la scarpa: piede a melanzana."],
        male: ["I ribelli promettono al pirata una lampada sempre accesa: lui vota con loro e {A} finisce a mollo."]
      } },
    "Spaventapasseri col Tricorno": { tag: "",
      bonaccia: {
        ok: ["Lo Spaventapasseri tiene lontani i gabbiani ladri di panini: {A} mangia, rifiorisce e torna il vento.",
          "{A} si sfoga tutta la notte con lo Spaventapasseri, che non interrompe mai: al mattino, forze e vento."],
        scappa: ["Un contadino di passaggio riconosce lo Spaventapasseri e se lo riporta al campo: {A} saluta il tricorno."],
        ferito: ["{A} dorme usando lo Spaventapasseri come cuscino: si riparte, ma con la paglia su per il naso."],
        male: ["{A} copia lo Spaventapasseri, braccia aperte sul molo a prender fresco: la nave riparte senza. ¦ Che posa."]
      },
      ammutinamento: {
        ok: ["Lo Spaventapasseri col tricorno calato sembra il Commodoro: i ribelli corrono a pulire e {A} ride.",
          "Al buio i ribelli scambiano lo Spaventapasseri per un gigante col cappello: tutti a letto e {A} comanda."],
        scappa: ["I ribelli offrono allo Spaventapasseri un cappello con la piuma: va a fare la guardia a loro. Ciao {A}."],
        ferito: ["Lo Spaventapasseri, agitato contro i ribelli, perde nuvole di paglia: {A} starnutisce senza fine."],
        male: ["I ribelli vogliono capitano lo Spaventapasseri, che non dà mai ordini: {A} va a casa a fare l'orto."]
      } },
    "Manichino in Divisa": { tag: "",
      bonaccia: {
        ok: ["La giacca del Manichino, issata sull'albero, prende il primo soffio: si riparte e {A} sta benone.",
          "{A} si sfoga col Manichino, che dà sempre ragione: torna la fiducia e poi pure il vento."],
        scappa: ["Una nave di passaggio scambia il Manichino per un ammiraglio e se lo porta via: {A} fa il saluto militare."],
        ferito: ["{A} sfida il Manichino a chi sta più fermo sotto il sole: perde e si riparte col torcicollo."],
        male: ["{A} si scambia i vestiti col Manichino per stare al fresco: la ciurma saluta il Manichino e riparte."]
      },
      ammutinamento: {
        ok: ["{A} dà al Manichino una voce grossa da dietro la tenda: i ribelli corrono a lavare il ponte.",
          "Il Manichino ascolta ogni protesta senza battere ciglio: i ribelli si stufano e {A} comanda ancora."],
        scappa: ["I ribelli eleggono il Manichino loro mascotte e se lo portano in spalla: {A} saluta la divisa."],
        ferito: ["Il Manichino, urtato dai ribelli, cade rigido addosso a {A}: testata di legno, e si sentono gli uccellini."],
        male: ["I ribelli eleggono capitano il Manichino, che non protesta mai: {A} scende con la valigia."]
      } },
    "Riccio di Mare": { tag: "",
      bonaccia: {
        ok: ["Il Riccio rotola sulle corde annodate e le pettina con le spine: vela su e {A} fa festa.",
          "Il Riccio buca il tappo di un barilotto di limonata nascosto: {A} beve, si riprende e si rema."],
        scappa: ["Sul ponte fa troppo caldo: il Riccio rotola oltre il bordo senza nemmeno guardare {A}. ¦ Spinoso."],
        ferito: ["{A} si siede sul Riccio e strilla così forte che la vela si gonfia: si riparte, ma in piedi."],
        male: ["Il Riccio buca il canotto del pisolino: {A} si ritrova su uno scoglio al sole, e ci sta benone."]
      },
      ammutinamento: {
        ok: ["Il Riccio si piazza sulla sedia del capo ribelle: un urlo, un salto e il comando torna a {A}.",
          "I ribelli assaltano la cabina di {A}, ma c'è il Riccio sullo zerbino: ci ripensano e vanno a cena."],
        scappa: ["Il Riccio, di carattere spinoso, litiga con tutti e rotola in mare salutando appena {A}."],
        ferito: ["Il Riccio viene lanciato contro i ribelli ma torna indietro: {A} ha il palmo a puntini."],
        male: ["Il Riccio buca tutti i materassini, i ribelli danno la colpa a {A}, che va in acqua."]
      } },
    "Bambino di Sei Anni": { tag: "",
      bonaccia: {
        ok: ["Il Bambino soffia nella girandola finché parte il vento: {A} si alza, batte le mani e si riprende.",
          "Il Bambino offre a {A} metà merenda e un disegno: forza e sorriso tornano, si rema e si riparte."],
        scappa: ["Il Bambino sente la voce della mamma che chiama per la cena, fa ciao a {A} e corre a casa."],
        ferito: ["Il Bambino gioca a fare il barbiere a {A} per passare il tempo: torna il vento, la frangetta no."],
        male: ["Il Bambino sfida {A} a nascondino sull'isola: è così divertente che il tesoro non interessa più."]
      },
      ammutinamento: {
        ok: ["Il Bambino chiede ai ribelli «perché?» trecento volte: si arrendono per sfinimento e {A} comanda.",
          "Il Bambino fa gli occhioni e dice che {A} è il suo eroe: i ribelli si sciolgono come burro."],
        scappa: ["I ribelli gridano troppo: il Bambino si tappa le orecchie, saluta {A} e torna dalla mamma."],
        ferito: ["Il Bambino rovescia il secchiello sui ribelli e sbaglia mira: sabbia nelle mutande di {A}."],
        male: ["Il Bambino ha deciso che il nuovo capitano è il suo peluche: i ribelli approvano e {A} va a mollo."]
      } },
    "Nonno che Dorme": { tag: "r",
      bonaccia: {
        ok: ["Il Nonno russa così forte che la vela si gonfia: si riparte e {A}, col venticello, torna in forma.",
          "Il Nonno apre un occhio, pesca una caramella dal pigiama e la regala a {A}: tornano forze e vento."],
        scappa: ["Il Nonno si sveglia, si ricorda del torneo di bocce e se ne va in barca: {A} fissa la poltrona vuota."],
        ferito: ["{A} schiaccia un pisolino al sole accanto al Nonno: si riparte, ma col naso color aragosta."],
        male: ["{A} si appisola sotto la coperta del Nonno e si sveglia a caccia finita. ¦ Che dormita."]
      },
      ammutinamento: {
        ok: ["Gli urli svegliano il Nonno: agita la ciabatta, i ribelli filano a letto senza cena e {A} comanda.",
          "Il Nonno ordina nel sonno «Lavate il ponte!»: i ribelli obbediscono per abitudine e {A} gongola."],
        scappa: ["I ribelli offrono al Nonno un'amaca tra due palme: ci va subito e saluta {A} con uno sbadiglio."],
        ferito: ["Il Nonno si sveglia di colpo, scambia {A} per un ribelle e tira la ciabatta. Centro in fronte."],
        male: ["Il Nonno, mezzo nel sonno, dà ragione ai ribelli: {A} finisce a mollo. ¦ Poi si gira sul fianco."]
      } },
    "Pirata Sempre in Pausa Pranzo": { tag: "",
      bonaccia: {
        ok: ["La pausa pranzo finisce giusto ora: il Pirata, sazio, rema come un treno e {A} rifiorisce.",
          "Il Pirata spezza il suo panino e dà il pezzo più grosso a {A}: un sacrificio enorme, torna pure il vento."],
        scappa: ["Il Pirata scopre una nave con due pause pranzo al giorno: ci si trasferisce col tovagliolo e molla {A}."],
        ferito: ["Il Pirata scrolla la tovaglia per fare vento: si riparte, con le briciole negli occhi di {A}."],
        male: ["Il Pirata porta {A} in un'osteria sul molo: tra il primo e il caffè la caccia finisce lì."]
      },
      ammutinamento: {
        ok: ["«In pausa pranzo non si protesta!» I ribelli guardano l'orologio, aprono i panini e {A} comanda.",
          "Il Pirata divide con tutti le lasagne di scorta: a bocca piena la rivolta non riesce e {A} ride."],
        scappa: ["I ribelli promettono secondo e dolce: il Pirata passa con loro, lasciando a {A} le croste."],
        ferito: ["Il Pirata mangia mentre si litiga e lascia la forchetta sulla sedia di {A}. Ahi."],
        male: ["I ribelli calano {A} in mare mentre il Pirata mangia: lui chiede solo se qualcuno ha il sale."]
      } },
    "Cugino che Sa Tutto": { tag: "",
      bonaccia: {
        ok: ["Il Cugino spiega come si fa il vento: sbuffano tutti così forte che la vela si gonfia e {A} ride.",
          "Il Cugino sostiene che coi fichi si guarisce tutto: {A} ne mangia uno, sta meglio e si riprende il largo."],
        scappa: ["«Ho un amico col motoscafo», dice il Cugino, e va a chiamarlo. {A} aspetta ancora."],
        ferito: ["Il Cugino fa fischiare {A} per ore per chiamare il vento: arriva, ma le labbra restano a canotto."],
        male: ["Il Cugino giura che l'isola si raggiunge a nuoto: {A} parte e ci arriva. Peccato sia quella sbagliata."]
      },
      ammutinamento: {
        ok: ["Il Cugino spiega ai ribelli il diritto marittimo per tre ore: si addormentano e {A} comanda.",
          "Il Cugino sa già come va a finire un ammutinamento: parla tanto che i ribelli preferiscono {A}."],
        scappa: ["Il volantino dei ribelli ha un errore: il Cugino va a correggerlo e non torna più. Ciao {A}."],
        ferito: ["Il Cugino mostra una mossa di difesa e crolla su {A}, che ora zoppica con stile."],
        male: ["Il Cugino convince i ribelli di saper fare il capitano meglio: {A} scende e applaude dall'acqua."]
      } },
    "Tartaruga di Cent'Anni": { tag: "",
      bonaccia: {
        ok: ["La Tartaruga ricorda la bonaccia del 1924: c'è una corrente lì sotto. {A} ci arriva e rifiorisce.",
          "La Tartaruga porta {A} sul guscio a fare il bagno: che refrigerio, poi si riparte."],
        scappa: ["La Tartaruga va al raduno delle compagne di scuola: saluta {A} e promette di tornare tra cinquant'anni."],
        ferito: ["La Tartaruga fa da timone con la zampa, piano piano: parte la nave, ma il naso di {A} si cuoce."],
        male: ["La Tartaruga porta {A} alla sua spiaggia segreta: così comoda che di tesori non si parla più."]
      },
      ammutinamento: {
        ok: ["La Tartaruga racconta ai ribelli tutti i loro antenati puniti: ascoltano muti e obbediscono a {A}.",
          "La Tartaruga fa da muro davanti a {A}: i ribelli battono le nocche sul guscio e rinunciano."],
        scappa: ["La Tartaruga, a cent'anni, di urla ne ha abbastanza: si infila in mare e saluta {A} a modo suo."],
        ferito: ["La Tartaruga si ritira nel guscio durante la rissa e {A} ci inciampa sopra: ginocchio a palla."],
        male: ["La Tartaruga ha cent'anni e dice che si è sempre votato: si vota, e {A} finisce a mollo."]
      } },
    "Zanzara": { tag: "",
      bonaccia: {
        ok: ["La Zanzara punge il sedere dei marinai, che remano come matti per scappare: si riparte e {A} torna in forma.",
          "{A} dà la caccia alla Zanzara per tutto il ponte: passa il malumore e intanto arriva il vento."],
        scappa: ["La Zanzara sente profumo di turisti su una spiaggia e lascia {A} senza ronzio. ¦ Che pace."],
        ferito: ["La Zanzara sveglia tutti e si riparte, ma l'ultima puntura è sul naso di {A}, ora enorme."],
        male: ["Per sfuggire alla Zanzara, {A} si tuffa e nuota fino a casa, sotto la zanzariera. ¦ Finalmente."]
      },
      ammutinamento: {
        ok: ["La Zanzara passa la notte nella cabina dei ribelli: al mattino, senza sonno, si arrendono a {A}.",
          "La Zanzara punge il capo ribelle sul sedere a metà discorso: ridono tutti e {A} comanda ancora."],
        scappa: ["I ribelli sono in tanti e senza zanzariera: la Zanzara passa da loro. {A} si gratta di nostalgia."],
        ferito: ["La Zanzara sbaglia bersaglio e punge {A} sulla palpebra: ora fa l'occhiolino a tutti."],
        male: ["«Comanda chi schiaccia la Zanzara!» {A} la manca trenta volte e va a fare il bagno. ¦ Bzzz."]
      } },
    "Capra di Bordo": { tag: "",
      bonaccia: {
        ok: ["La Capra, che ha mangiato le provviste, ripaga con latte fresco: merenda, e {A} torna in forma.",
          "La Capra sale in cima all'albero e bela: laggiù c'è vento. Si rema fin là e {A} si riprende."],
        scappa: ["La Capra vede un prato su un'isola e si tuffa: {A} la chiama, lei risponde «beee» e tira dritto."],
        ferito: ["La Capra, per la fame, bruca i capelli di {A} fino al ritorno del vento: taglio a scodella."],
        male: ["La Capra divora bussola, diario e pure la voglia di partire: {A} torna a casa a fare l'orto."]
      },
      ammutinamento: {
        ok: ["La Capra carica i ribelli a testa bassa: volano tutti nel mucchio delle vele e {A} comanda ancora.",
          "I ribelli portano le richieste per iscritto: la Capra mangia il foglio, e senza foglio obbediscono a {A}."],
        scappa: ["I ribelli hanno una cassa di insalata: la Capra li segue masticando. Addio latte per {A}."],
        ferito: ["La Capra incorna i ribelli con tanto entusiasmo che al secondo giro becca il sedere di {A}."],
        male: ["La Capra dà una testata a {A}, che vola in acqua: i ribelli promuovono la Capra. ¦ Beee."]
      } },
    "Polena di Legno": { tag: "",
      bonaccia: {
        ok: ["{A} fa il bagno e si aggrappa alla Polena, che ride per il solletico: la nave scatta avanti.",
          "Siesta all'ombra dei riccioloni della Polena: {A} si sveglia in forma e nella vela c'è vento."],
        scappa: ["La Polena si stacca dalla prua e galleggia fino a un museo. A {A} resta il buco."],
        ferito: ["La Polena, dondolata per far vento, piomba sull'alluce di {A}: si parte, ma a saltelli."],
        male: ["{A} si aggrappa alla Polena per un bagno: la corrente porta la coppia a un bar sulla spiaggia."]
      },
      ammutinamento: {
        ok: ["La Polena fissa i ribelli coi suoi occhioni senza mai battere le ciglia: tornano tutti da {A}.",
          "I ribelli tirano le scarpe: la Polena fa da scudo e le scarpe tornano indietro. {A} non ha un graffio."],
        scappa: ["I ribelli usano la Polena come attaccapanni: offesa, si butta a galla e molla pure {A}."],
        ferito: ["La Polena cade in mezzo alla lite e centra la fronte di {A}: bernoccolo grosso come un limone."],
        male: ["I ribelli mettono la Polena al comando: non parla e non sbaglia. {A} va a mollo."]
      } },
    "Pirata col Singhiozzo": { tag: "",
      bonaccia: {
        ok: ["Il pirata singhiozza così forte che la vela si gonfia a scatti: {A} ride, rinasce e si va.",
          "Il pirata canta la sua canzone col singhiozzo: {A} non resiste, ride di cuore e riprende i remi."],
        scappa: ["Il pirata va da uno specialista di singhiozzo su un'isola lontana: saluta {A}... hic! e parte."],
        ferito: ["Il singhiozzo del pirata è contagioso: il vento arriva, e ora anche {A} fa «hic» a ogni parola."],
        male: ["Un singhiozzo gigante fa rimbalzare {A} fuori bordo, dritto su un peschereccio diretto a casa."]
      },
      ammutinamento: {
        ok: ["Il capo ribelle fa un discorso, il pirata ci infila un «hic» a ogni parola: tutti a ridere con {A}.",
          "Il pirata grida «Viva... hic... {A}!»: i ribelli lo credono un ordine segreto e obbediscono."],
        scappa: ["I ribelli provano a curargli il singhiozzo con lo spavento: troppo! Se ne va e lascia {A} a ridere."],
        ferito: ["Il pirata difende la cabina con la scopa, singhiozza e il manico centra la fronte di {A}."],
        male: ["Si vota per tenere {A}: il pirata prova a dire «sì», esce solo «hic» e per un voto si finisce a mollo."]
      } },
    "Cozza Attaccata allo Scafo": { tag: "",
      bonaccia: {
        ok: ["{A} copia la Cozza e si appiccica all'ombra dello scafo, coi piedi in acqua: fresco, forze e vento.",
          "La Cozza spruzza un getto d'acqua dritto in faccia a {A}: sveglia di colpo, si riparte di buon umore."],
        scappa: ["La Cozza vede uno scoglio pieno di cozze simpatiche e si trasferisce: {A} non la rivede più."],
        ferito: ["{A} si sporge a chiedere consiglio alla Cozza: la nave riparte di colpo e il mento batte sul bordo."],
        male: ["{A} si tuffa ad ammirare la Cozza da vicino e intanto la nave riparte. ¦ Che bella vista."]
      },
      ammutinamento: {
        ok: ["La Cozza non molla lo scafo da anni e non ha mai chiesto ferie: i ribelli si vergognano davanti a {A}.",
          "{A} fa come la Cozza e si incolla al timone: dopo un'ora di tira tira i ribelli si arrendono."],
        scappa: ["I ribelli offrono alla Cozza una nave nuova di zecca: si stacca per la prima volta in vita sua e lascia {A}."],
        ferito: ["{A} prova a staccare la Cozza per lanciarla ai ribelli: tira, tira e finisce col sedere per terra."],
        male: ["Serviva il voto della Cozza, ma non apre bocca: vincono i ribelli e {A} finisce a mollo. ¦ Muta."]
      } },
    "Medusa nel Secchio": { tag: "",
      bonaccia: {
        ok: ["La Medusa sbatte nel secchio sempre dalla stessa parte: c'è corrente, si rema là e {A} respira.",
          "Di notte la Medusa si illumina piano come una lucina: {A} si calma, dorme e si sveglia col vento."],
        scappa: ["La Medusa salta dal secchio appena vede un'altra medusa: colpo di fulmine, e a {A} tocca un secchio vuoto."],
        ferito: ["{A} si mette il secchio in testa contro il sole, scordando chi c'era dentro: nuca che pizzica."],
        male: ["{A} si tuffa a recuperare la Medusa e la segue fino a un'isola così bella che non riparte più."]
      },
      ammutinamento: {
        ok: ["{A} dondola il secchio della Medusa davanti ai ribelli: indietreggiano tutti e la rivolta finisce.",
          "La Medusa brilla nel buio della stiva: i ribelli credono a un occhio magico e giurano fedeltà a {A}."],
        scappa: ["I ribelli offrono alla Medusa un acquario con le alghe: cambia casa e al secchio di {A} non torna più."],
        ferito: ["La Medusa schizza fuori contro i ribelli e sbaglia mira: puntura sul ginocchio di {A}."],
        male: ["I ribelli mettono {A} e la Medusa sulla stessa barchetta, rotta verso casa. ¦ Buona compagnia."]
      } },
    "Pirata Raffreddato": { tag: "",
      bonaccia: {
        ok: ["Il Raffreddato fa uno starnuto da uragano dietro la vela: la nave parte e {A} ride di gusto.",
          "Il Raffreddato dà a {A} la sua tisana al miele, l'unica cosa fresca di bordo: si riprende e si rema."],
        scappa: ["Aria di mare? Mai più: il Raffreddato va in montagna e saluta {A} da lontano, per non contagiare."],
        ferito: ["Il Raffreddato starnutisce e la nave parte di scatto: {A} si prende il raffreddore."],
        male: ["Il Raffreddato starnutisce a tutta forza: {A} vola sul peschereccio di passaggio. ¦ Salute."]
      },
      ammutinamento: {
        ok: ["Il Raffreddato starnutisce sul capo dei ribelli: scappano tutti per non ammalarsi e {A} comanda.",
          "Il Raffreddato tira fuori un fazzoletto lunghissimo: i ribelli si inteneriscono e coccolano {A}."],
        scappa: ["Col naso che cola, il Raffreddato va a farsi i suffumigi dalla nonna: un etciù a {A} e via."],
        ferito: ["Il Raffreddato starnutisce addosso ai ribelli e pure a {A}: naso rosso come un peperone."],
        male: ["Nessuno capisce «Sto con voi» detto col naso tappato: i ribelli festeggiano e {A} scende a mollo."]
      } },
    "Turista con la Valigia": { tag: "",
      bonaccia: {
        ok: ["La Turista apre la valigia: ventilatore a pile, panini, phon. {A} mangia e la vela si gonfia.",
          "Nella valigia c'è un materassino gonfiabile: la Turista ci mette {A}, che si riposa e riparte felice."],
        scappa: ["La Turista vede un'isola segnata con tre stelle sulla guida: saluta {A}, valigia in testa, e nuota."],
        ferito: ["La Turista fa una foto a {A} col flash al sole per la guida: si riparte, con puntini negli occhi."],
        male: ["La Turista prenota a {A} un pacchetto tutto incluso sull'isola: difficile rinunciare a quel buffet."]
      },
      ammutinamento: {
        ok: ["La Turista tira fuori dalla valigia i souvenir per i ribelli: tutti amici e brindisi a {A}.",
          "La Turista fotografa i ribelli mentre urlano: per non finire sull'album, tornano buoni con {A}."],
        scappa: ["«Non è nella guida», dice la Turista della rivolta: chiude la valigia e saluta {A} dalla zattera."],
        ferito: ["La Turista sventola la valigia contro i ribelli, si apre: un ombrellino colpisce {A} in fronte."],
        male: ["La Turista dà ai ribelli una mancia per una crociera senza soste: {A} scende al primo porto."]
      } },
    "Cactus in Vaso": { tag: "",
      bonaccia: {
        ok: ["Il Cactus ha la pancia piena d'acqua: un bicchierino a testa, {A} rifiorisce e si rema fino al vento.",
          "In mezzo alla noia il Cactus fa un fiore rosa proprio per {A}: torna il sorriso e poi anche il vento."],
        scappa: ["Il Cactus vede un'isola tutta di sabbia e scende a mettere radici: {A} riparte col sottovaso."],
        ferito: ["{A} abbraccia il Cactus per la gioia del vento tornato: si riparte con cento spine nella pancia."],
        male: ["{A} scende a cercare terra buona per il Cactus, apre un vivaio e si trova benissimo. ¦ Pollice verde."]
      },
      ammutinamento: {
        ok: ["{A} avanza piano col Cactus davanti come uno scudo: i ribelli indietreggiano fino in stiva.",
          "I ribelli agitano palloncini di protesta: il Cactus li scoppia tutti e {A} torna al comando."],
        scappa: ["I ribelli innaffiano il Cactus tutti i giorni: con loro si trova meglio e lascia {A} con l'annaffiatoio."],
        ferito: ["{A} lancia il Cactus contro i ribelli, ci ripensa e lo riprende al volo: spine in ogni dito."],
        male: ["«O noi o il Cactus!» {A} sceglie il Cactus e scendono insieme su un'isoletta. ¦ Amore vero."]
      } },
    "Noce di Cocco con la Faccia": { tag: "",
      bonaccia: {
        ok: ["{A} chiede scusa alla faccia, apre un buchino nella Noce di Cocco e beve: forze nuove, si rema.",
          "{A} parla con la Noce di Cocco tutto il pomeriggio: quel sorriso tira su, e arriva pure il vento."],
        scappa: ["La Noce di Cocco rotola giù dal ponte e galleggia verso la sua palma: {A} sventola il fazzoletto."],
        ferito: ["La Noce di Cocco, appesa sopra {A}, cade al primo soffio: si riparte, col bernoccolo."],
        male: ["{A} segue a nuoto la Noce di Cocco fino alla sua isola natale e decide di metterci radici."]
      },
      ammutinamento: {
        ok: ["{A} fa rotolare la Noce di Cocco sul ponte: i ribelli ci inciampano uno dopo l'altro e si arrendono.",
          "I ribelli urlano, la Noce di Cocco sorride e basta: si vergognano tanto che abbracciano {A}."],
        scappa: ["I ribelli disegnano i baffi alla Noce di Cocco: lei cambia faccia e squadra, lasciando {A}."],
        ferito: ["{A} tira la Noce di Cocco al capo ribelle, poi si pente e si tuffa a riprenderla: ginocchia sbucciate."],
        male: ["I ribelli fanno capitano la Noce di Cocco, che ride sempre: {A} finisce a mollo. ¦ Ride ancora."]
      } },
    "Pirata che Confonde Destra e Sinistra": { tag: "",
      bonaccia: {
        ok: ["Il Confuso rema a zigzag e acchiappa ogni filo di vento: {A} si diverte un mondo.",
          "Cercando la sinistra, il Confuso va a destra e trova la barca dei gelati: {A} rinasce."],
        scappa: ["Il Confuso cerca la sua cabina, gira dalla parte sbagliata e finisce su un'altra nave. Saluti a {A}."],
        ferito: ["Il Confuso gira il remo dal lato sbagliato e centra {A}: si riparte col cappello a frittata."],
        male: ["Il Confuso rema al contrario tutta la notte: {A} si ritrova al porto, dove la mamma aspetta."]
      },
      ammutinamento: {
        ok: ["I ribelli chiedono dov'è {A}. «In fondo a destra», dice il Confuso: finiscono tutti chiusi in dispensa.",
          "I ribelli mandano il Confuso a rubare il timone, «a sinistra!»: lui va a destra e porta a {A} una torta."],
        scappa: ["Il Confuso vuole stare con {A} ma finisce tra i ribelli: si affeziona e se ne va con loro."],
        ferito: ["Il Confuso spinge i ribelli dal lato sbagliato e travolge {A}: bernoccolo in fronte."],
        male: ["I ribelli gridano «a mollo chi sta a destra!»: il Confuso indica a sinistra, dove c'è {A}. Splash."]
      } },
    "Amico Immaginario": { tag: "",
      bonaccia: {
        ok: ["{A} chiacchiera con l'Amico Immaginario finché scoppia a ridere: torna la voglia e si rema.",
          "L'Amico Immaginario soffia un vento immaginario così bene che {A} ci crede e rema con gioia."],
        scappa: ["L'Amico Immaginario trova un bambino con più fantasia: {A} saluta il vuoto con la mano."],
        ferito: ["L'Amico Immaginario giura che il vento è in cima all'albero: {A} sale e si sbuccia le ginocchia."],
        male: ["L'Amico Immaginario dice che c'è un'isola di zucchero: {A} ci va a nuoto e si sistema lì."]
      },
      ammutinamento: {
        ok: ["{A} consulta l'Amico Immaginario ad alta voce: i ribelli, impauriti dall'invisibile, scappano.",
          "L'Amico Immaginario consiglia il solletico al capo ribelle: {A} ci prova, quello ride e la rivolta finisce."],
        scappa: ["I ribelli ridono dell'Amico Immaginario: offeso, se ne va per sempre lasciando {A} a parlare col timone."],
        ferito: ["L'Amico Immaginario dice «attacca!»: {A} parte di corsa e prende in pieno la porta della stiva."],
        male: ["L'Amico Immaginario si schiera coi ribelli: {A} va a nuoto su un'isola e ci sta benissimo."]
      } },
    "Paperella di Gomma": { tag: "",
      bonaccia: {
        ok: ["La Paperella fa squick senza sosta: per non sentirla i marinai remano forte e {A} respira.",
          "{A} fa un bel bagno fresco nella tinozza con la Paperella: esce in gran forma e fuori soffia il vento."],
        scappa: ["La Paperella cade in acqua e se ne va con le papere vere: {A} la chiama a squick, invano."],
        ferito: ["{A} strizza la Paperella per chiamare il vento: dopo mille squick arriva, insieme ai crampi al pollice."],
        male: ["La Paperella galleggia verso casa e {A} la segue a nuoto fino alla vasca da bagno. ¦ Si sta caldi."]
      },
      ammutinamento: {
        ok: ["{A} strizza la Paperella in faccia ai ribelli arrabbiati: scappa da ridere a tutti e la rivolta finisce.",
          "Durante la rivolta si sente squick: ogni ribelle accusa l'altro, litigano e {A} comanda ancora."],
        scappa: ["I ribelli preparano alla Paperella un bagno con la schiuma: passa con loro e lascia {A} con la sola spugna."],
        ferito: ["La Paperella lanciata contro i ribelli rimbalza su un pancione e torna dritta sul naso di {A}."],
        male: ["Si vota tra {A} e la Paperella: vince la Paperella e si torna a casa. ¦ Squick."]
      } },
    "Pirata che Perde Tutto": { tag: "",
      bonaccia: {
        ok: ["Il Pirata cerca il cappello e trova in stiva un remo perso a Pasqua: si riparte e {A} si riprende.",
          "Dalle tasche del Pirata spunta la foto della mamma di {A}, persa mesi fa: lacrimuccia, forze e vento."],
        scappa: ["Il Pirata perde la strada per la cabina, finisce su un'altra nave e ci resta, senza {A}."],
        ferito: ["Il Pirata ha perso i remi chissà dove: {A} rema con le mani e si riparte con le vesciche."],
        male: ["Il Pirata perde bussola, calendario e voglia di navigare: {A} si ritrova al porto di casa. ¦ Boh."]
      },
      ammutinamento: {
        ok: ["Il Pirata perde le chiavi della cambusa: i ribelli, senza merenda, tornano a obbedire a {A}.",
          "«Prima trovatemi un calzino», dice il Pirata ai ribelli: tre ore dopo la rivolta è scordata e {A} ride."],
        scappa: ["Il Pirata si confonde nella folla dei ribelli, va via con loro e dimentica {A}."],
        ferito: ["Il Pirata tira ai ribelli la prima cosa che ha in tasca: un riccio, finito sul sedere di {A}."],
        male: ["Il Pirata riscrive a memoria la scheda del voto, al contrario: {A} finisce a mollo."]
      } },
    "Formica Solitaria": { tag: "",
      bonaccia: {
        ok: ["La Formica sventola una foglia dietro la vela finché arriva il vento: {A} fa i salti di gioia.",
          "La Formica porta a {A} una briciola di biscotto per volta: dopo cento viaggi tornano le forze per remare."],
        scappa: ["La Formica trova le sue sorelle su un tronco galleggiante: si mette in fila e lascia {A}."],
        ferito: ["La Formica cammina sul braccio di {A} per fare coraggio: si riparte, col prurito fino a sera."],
        male: ["La Formica trova un picnic sull'isola e ci porta {A}: cesti pieni e nessuna voglia di ripartire."]
      },
      ammutinamento: {
        ok: ["La Formica entra nei pantaloni del capo ribelle: lui balla e, nel caos, tutti tornano da {A}.",
          "La Formica porta una zolletta a ogni ribelle, con pazienza infinita: si commuovono e perdonano {A}."],
        scappa: ["I ribelli calpestano il formicaio da viaggio: la Formica fa una valigia da chicco di riso e molla {A}."],
        ferito: ["La Formica morde il dito dei ribelli, poi sbaglia e prende quello di {A}: gonfio come una salsiccia."],
        male: ["La Formica vince le elezioni a bordo: {A} scende e va a fare picnic in un prato. ¦ Senza formiche."]
      } },
    "Pupazzo di Neve": { tag: "",
      bonaccia: {
        ok: ["Il Pupazzo di Neve soffia con la sua bocca di bottoni: esce un vento gelato e {A} si riprende.",
          "{A} ha un colpo di calore: il Pupazzo presta la carota gelata da tenere in fronte, e si riparte."],
        scappa: ["Fa troppo caldo: il Pupazzo salta su una nave di ghiaccioli e saluta {A} con la sciarpa."],
        ferito: ["Il Pupazzo si scioglie sul ponte: {A} scivola sulla pozza e ora ha la schiena a fisarmonica."],
        male: ["Il Pupazzo porta {A} al Polo per prendere fresco: c'è l'hotel di neve e non si torna."]
      },
      ammutinamento: {
        ok: ["Il Pupazzo di Neve lancia palle fresche sui ribelli sudati: ringraziano {A} e si rimettono al lavoro.",
          "Il Pupazzo fa il sorriso triste, col carbone storto: i ribelli si inteneriscono e lasciano in pace {A}."],
        scappa: ["I ribelli vogliono accendere la stufa: il Pupazzo si offende e rotola via, salutando {A}."],
        ferito: ["Il Pupazzo tira una palla di neve al capo ribelle, sbaglia e la infila nel colletto di {A}: brividi."],
        male: ["I ribelli nominano il Pupazzo capo: {A} si tuffa nel mare fresco e arriva al bar sulla spiaggia."]
      } },
    "Orsacchiotto di Peluche": { tag: "",
      bonaccia: {
        ok: ["{A} si abbraccia l'Orsacchiotto, ritrova il buonumore e soffia nella vela come un mantice.",
          "Un gabbiano gigante sbatte le ali per rubare l'Orsacchiotto: la vela si gonfia e {A} torna di buonumore."],
        scappa: ["Un bambino su una barca allunga le braccia: l'Orsacchiotto ci va, e saluta {A} con la zampina."],
        ferito: ["L'Orsacchiotto rotola nel ripostiglio: cercandolo {A} batte la testa e spunta un bernoccolo."],
        male: ["{A} abbraccia l'Orsacchiotto sull'amaca: ci si dorme così bene che la caccia finisce lì."]
      },
      ammutinamento: {
        ok: ["L'Orsacchiotto fissa i ribelli con i suoi occhi a bottone: si vergognano e fanno pace con {A}.",
          "I ribelli urlano, ma l'Orsacchiotto perde un occhio: tutti zitti, e aiutano {A} a ricucirlo."],
        scappa: ["Il capo dei ribelli si innamora dell'Orsacchiotto e se lo porta nella sua cuccetta, lontano da {A}."],
        ferito: ["I ribelli si contendono l'Orsacchiotto tirando: scoppia l'imbottitura e {A} si mette a starnutire."],
        male: ["I ribelli eleggono l'Orsacchiotto capitano: {A} scende a terra in pantofole, senza rancore."]
      } },
    "Pirata Sempre al Telefono": { tag: "",
      bonaccia: {
        ok: ["Il Pirata al telefono chiama la zia meteorologa: lei dà il vento alle tre in punto e {A} si riprende.",
          "Il Pirata ordina il pranzo col telefono: il drone porta il sugo, {A} torna in forma e si riparte."],
        scappa: ["Il Pirata trova campo solo su un'altra nave: ci salta sopra senza alzare gli occhi e lascia {A}."],
        ferito: ["Il Pirata fotografa il mare in cerca di vento e pesta il piede di {A}: ora saltella."],
        male: ["Il Pirata chiama il servizio clienti del mare: {A} aspetta in linea e la gara va avanti senza."]
      },
      ammutinamento: {
        ok: ["Il Pirata filma la rivolta: i ribelli si vergognano di finire online e stringono la mano a {A}.",
          "Il Pirata chiama la mamma del capo ribelle: lei lo sgrida al vivavoce e {A} si riprende il ponte."],
        scappa: ["La batteria è scarica: il Pirata va in cerca di una presa e, senza voltarsi, saluta {A}."],
        ferito: ["Il Pirata gira tra i ribelli fissando il telefono e dà una zuccata a {A}: bel bernoccolo."],
        male: ["Il Pirata mette ai voti la rivolta nel gruppo: vincono i ribelli, {A} esce dalla chat e dalla nave."]
      } },
    "Pirata che Russa Fortissimo": { tag: "r",
      bonaccia: {
        ok: ["Il Pirata si addormenta accanto alla vela: un russare da uragano la gonfia e la nave vola con {A}.",
          "Il Pirata russa e le balene, infastidite, spingono via la nave: {A} fa merenda in poltrona."],
        scappa: ["Il Pirata si addormenta su una barca di passaggio e se ne va verso nord, senza salutare {A}."],
        ferito: ["Il russare spinge la nave per tutta la notte: {A} non chiude occhio e ha due occhiaie da panda."],
        male: ["Il Pirata russa tanto che {A} va a dormire in un albergo sul mare: che materasso, addio nave."]
      },
      ammutinamento: {
        ok: ["I ribelli parlano di nascosto, ma il Pirata russa e non si sentono: si arrendono e tornano da {A}.",
          "Un russare tremendo scuote la stiva: i ribelli escono di corsa pensando al mostro e si scusano con {A}."],
        scappa: ["Una scarpa dei ribelli sveglia il Pirata: prende il cuscino e va a russare su un'altra nave, lontano da {A}."],
        ferito: ["Il russare manda i ribelli in cabina, ma le orecchie di {A} ronzano come un alveare."],
        male: ["I ribelli russano in coro col Pirata e lo fanno capitano: {A} scende e apre un lido in santa pace."]
      } },
    "Pesce Palla Nervoso": { tag: "",
      bonaccia: {
        ok: ["Il Pesce Palla si spaventa, si gonfia e sbuffa di colpo: il getto spinge la nave e {A} applaude.",
          "{A} è a terra: il Pesce Palla fa da cuscino fresco, poi sbuffa sulla vela e si riparte."],
        scappa: ["Il Pesce Palla non sopporta il silenzio della bonaccia: salta nel secchio di un pescatore e lascia {A}."],
        ferito: ["Il Pesce Palla si gonfia di colpo sotto {A}: ora ha il sedere pieno di puntini."],
        male: ["Il Pesce Palla, agitato, punta dritto all'acquario: {A} fa l'abbonamento e non esce più."]
      },
      ammutinamento: {
        ok: ["Il Pesce Palla si gonfia in faccia al capo ribelle, che si spaventa e restituisce il timone a {A}.",
          "Il Pesce Palla si offende per le urla e sbuffa acqua: i ribelli si asciugano e chiedono scusa a {A}."],
        scappa: ["Troppo rumore per i suoi nervi: il Pesce Palla rotola fuori bordo e lascia {A} col secchio."],
        ferito: ["Il Pesce Palla si gonfia contro i ribelli e punge anche {A}: adesso si gratta le braccia."],
        male: ["I ribelli offrono al Pesce Palla alghe fini: cambia capitano con un colpo di pinna e {A} finisce a mollo."]
      } },
    "Pirata che si Lamenta Sempre": { tag: "",
      bonaccia: {
        ok: ["Il Pirata si lamenta del caldo così a lungo che il vento, esasperato, soffia per farlo tacere: {A} esulta.",
          "«Fa caldo, ho fame, ho sete»: per farlo smettere {A} rema come un ciclone e si ritrova in gran forma."],
        scappa: ["Il Pirata trova una barca con l'ufficio reclami: si mette in coda e lascia {A}."],
        ferito: ["Il Pirata si lamenta nell'orecchio di {A} per ore: si riparte, con un mal di testa da martello."],
        male: ["Il Pirata si lamenta finché {A} scende alla prima isola, pur di avere un minuto di silenzio."]
      },
      ammutinamento: {
        ok: ["Il Pirata si lamenta della ribellione coi ribelli: tre ore dopo tornano da {A} pur di non sentirlo.",
          "I ribelli protestano. Il Pirata protesta di più, per tutto: si sentono dilettanti e lucidano il timone a {A}."],
        scappa: ["I ribelli nominano il Pirata capo delle proteste: accetta, si lamenta di {A} e se ne va con loro."],
        ferito: ["Il Pirata si lamenta e i ribelli gli tirano un cuscino: colpisce {A} e fa uscire il singhiozzo."],
        male: ["I ribelli, stufi, scaricano il Pirata lagnoso insieme a {A}: a casa si continuerà a sentirlo."]
      } },
    "Neonato": { tag: "r",
      bonaccia: {
        ok: ["Il Neonato ride e sbatte le manine: la vela si gonfia di tanto buonumore e {A} torna col colorito.",
          "{A} ha il morale a terra: il Neonato stringe un dito, fa «ghe», torna la forza e si riparte."],
        scappa: ["La nonna passa in barca e prende il Neonato per la merenda: lui saluta {A} col ciuccio."],
        ferito: ["Il Neonato fa vento a colpi di sonaglio e lo lancia sul naso di {A}: ora è un campanello rosso."],
        male: ["Il Neonato ha bisogno della sua culla: {A} fa rotta verso casa e resta a cantare la ninna nanna."]
      },
      ammutinamento: {
        ok: ["Il Neonato scoppia a piangere: i ribelli corrono a cullarlo a turno e si dimenticano di {A}.",
          "I ribelli urlano, ma il Neonato dorme: tutti zitti, e {A} dà ordini sottovoce."],
        scappa: ["La rivolta è troppo rumorosa per il pisolino: il Neonato gattona su una nave tranquilla e lascia {A}."],
        ferito: ["Il Neonato lancia la pappa contro i ribelli e sbaglia mira: {A} ha la carota nei capelli."],
        male: ["I ribelli eleggono il Neonato capitano perché è carino: {A} scende a fare la spesa dei pannolini."]
      } },
    "Pirata Freddoloso": { tag: "",
      bonaccia: {
        ok: ["Il Freddoloso è l'unico fresco a bordo: {A} ci si appoggia, si riprende e soffia nella vela.",
          "Il Freddoloso trema per il freddo immaginario: la nave vibra, avanza a scossoni e {A} applaude."],
        scappa: ["Il Freddoloso sente di un vulcano tiepido e comodo: mette tre sciarpe e rema fin lì, senza {A}."],
        ferito: ["Il Freddoloso copre {A} con quattro coperte in pieno sole: si riparte, sudando come una pentola."],
        male: ["Il Freddoloso convince {A} a svernare in una baita col camino: cioccolata calda e addio mare."]
      },
      ammutinamento: {
        ok: ["I ribelli vogliono aprire tutti gli oblò: il Freddoloso urla così disperato che rinunciano e servono {A}.",
          "Il Freddoloso offre ai ribelli le sue calze di lana: commossi, tornano al lavoro e abbracciano {A}."],
        scappa: ["I ribelli lasciano la porta aperta: il Freddoloso prende il colpo d'aria, si offende e lascia {A}."],
        ferito: ["Il Freddoloso fa scappare i ribelli accendendo la stufa sul ponte: {A} si scotta il sedere."],
        male: ["I ribelli votano: capitano il Freddoloso, coperta per tutti. {A} va a vendere gelati sulla riva."]
      } },
    "Sedia Vuota": { tag: "",
      bonaccia: {
        ok: ["{A} agita la Sedia Vuota come un ventaglio: si rinfresca, fa vento alla vela e si riparte.",
          "{A} si siede sulla Sedia Vuota all'ombra, tira il fiato, i dolori passano e si riparte."],
        scappa: ["Passa un bar galleggiante senza sedie: la Sedia Vuota se ne va con quello e lascia {A}."],
        ferito: ["{A} si siede sulla Sedia Vuota al sole che scotta: rimane il segno a righe sul sedere."],
        male: ["{A} porta la Sedia Vuota sotto un ombrellone in una baia, si siede un attimo e non si alza più."]
      },
      ammutinamento: {
        ok: ["{A} offre la Sedia Vuota al capo ribelle per discutere: lui si siede, si addormenta e finisce tutto.",
          "I ribelli lanciano scarpe: {A} fa scudo con la Sedia Vuota e le scarpe rimbalzano addosso a loro."],
        scappa: ["La Sedia Vuota viene usata dai ribelli per la riunione: passa dalla loro parte e a {A} rimane il pavimento."],
        ferito: ["{A} agita la Sedia Vuota per farsi rispettare e si dà una gamba di sedia sul ginocchio."],
        male: ["I ribelli mettono la Sedia Vuota al posto di capitano e a {A} tocca lo scoglio col tramonto."]
      } },
    "Criceto nella Ruota": { tag: "",
      bonaccia: {
        ok: ["Il Criceto corre nella ruota collegata a un ventilatore: la vela si gonfia e {A} si gode la brezza.",
          "La ruota del Criceto muove un remo e intanto {A} si mangia un gelato: si riparte alla grande."],
        scappa: ["Il Criceto vede passare una ruota panoramica in giostra: ci salta dentro e gira felice, lontano da {A}."],
        ferito: ["Il Criceto accelera troppo: la nave parte di scatto e {A} cade col fondoschiena a strisce."],
        male: ["Il Criceto corre così forte che la nave si ferma solo sotto casa di {A}. ¦ C'era pure parcheggio."]
      },
      ammutinamento: {
        ok: ["Il Criceto gira così veloce che ai ribelli viene il capogiro: si siedono e obbediscono a {A}.",
          "I ribelli vogliono fermare tutto. Il Criceto continua a correre: per vergogna tornano al lavoro per {A}."],
        scappa: ["I ribelli nascondono i semi: il Criceto riempie le guance e scappa. A {A} rimane la ruota."],
        ferito: ["La ruota si stacca e travolge i ribelli, poi il piede di {A}: camminata da pinguino."],
        male: ["I ribelli nominano il Criceto capitano: {A} scende e va a vendere semi di girasole al mercato."]
      } },
    "Pirata che Dice Bugie": { tag: "",
      bonaccia: {
        ok: ["Il Bugiardo giura che il vento è lì dietro: tutti remano per vederlo, lo trovano davvero e {A} respira.",
          "Il Bugiardo giura che la zuppa è di aragosta: {A} la divora, si rimette e si salpa. ¦ Erano ceci."],
        scappa: ["Il Bugiardo dice che va solo a comprare il pane: {A} aspetta ancora, con il cestino in mano."],
        ferito: ["Il Bugiardo dice che il mare è fresco: {A} si tuffa ed è bollente. Ora ha la pelle color gambero."],
        male: ["Il Bugiardo racconta che il tesoro è al porto di casa: {A} torna, trova la cena e non riparte."]
      },
      ammutinamento: {
        ok: ["Il Bugiardo annuncia che la Marina regala frittelle a chi obbedisce: i ribelli tornano da {A} di corsa.",
          "Il Bugiardo giura che {A} ha sconfitto un kraken con un cucchiaio: i ribelli si tolgono il cappello."],
        scappa: ["Il Bugiardo dice che resterà fedele fino alla fine, saluta {A} e sale sul primo canotto."],
        ferito: ["Il Bugiardo dice che i ribelli sono scappati: {A} esce e si prende un secchio d'acqua in testa."],
        male: ["Il Bugiardo accusa {A} di aver mangiato i biscotti: i ribelli ci credono, e si torna a nuoto."]
      } },
    "Mimo": { tag: "",
      bonaccia: {
        ok: ["Il Mimo finge di tirare una corda invisibile: la nave si muove davvero e {A} resta a bocca aperta.",
          "Il Mimo soffia in una vela che non c'è: perfino il vento, curioso, arriva a guardare e {A} si riprende."],
        scappa: ["Il Mimo finge di entrare in una porta invisibile e non esce più: {A} aspetta ancora."],
        ferito: ["Il Mimo mima un gran vento: {A} ci crede, si aggrappa a niente e prende un colpo al ginocchio."],
        male: ["Il Mimo mima una casa con poltrona: {A} ci crede tanto che prende il traghetto per averne una."]
      },
      ammutinamento: {
        ok: ["Il Mimo chiude i ribelli in una scatola invisibile: ci restano finché promettono di obbedire a {A}.",
          "I ribelli urlano. Il Mimo rifà le loro facce: ridono tanto che scordano la protesta e abbracciano {A}."],
        scappa: ["I ribelli fischiano il Mimo: lui mima un addio straziante, saluta {A} e se ne va davvero."],
        ferito: ["Il Mimo finge di lanciare una torta ai ribelli: {A} si scansa dal nulla e sbatte contro l'albero."],
        male: ["Il Mimo mima il cambio di comando: tutti capiscono al volo e {A} scende col bagaglio invisibile."]
      } },
    "Patata con gli Occhiali": { tag: "",
      bonaccia: {
        ok: ["La Patata con gli Occhiali studia il cielo, punta il germoglio a nord e il vento arriva: {A} si riprende.",
          "{A} ha fame e noia: la Patata detta la ricetta degli gnocchi, il morale sale e si riparte."],
        scappa: ["La Patata vince una borsa di studio all'orto: fa la valigia, saluta {A} e va a studiare."],
        ferito: ["Sotto il sole della bonaccia la Patata diventa bollente: {A} la prende in mano e si scotta le dita."],
        male: ["La Patata con gli Occhiali dimostra che a casa si sta meglio: {A} non ha argomenti e torna."]
      },
      ammutinamento: {
        ok: ["La Patata con gli Occhiali spiega le ragioni del capitano con un grafico: i ribelli si arrendono a {A}.",
          "I ribelli urlano: la Patata li fissa da dietro gli occhiali finché tacciono e lasciano in pace {A}."],
        scappa: ["I ribelli nominano la friggitrice: la Patata rotola via in gran fretta e saluta {A} col germoglio."],
        ferito: ["La Patata si lancia sul capo ribelle, rimbalza e centra {A}: ora ha un occhio nero."],
        male: ["La Patata calcola che i ribelli hanno ragione: ai voti {A} perde e va a fare purè in trattoria."]
      } },
    "Camaleonte Introvabile": { tag: "",
      bonaccia: {
        ok: ["Il Camaleonte si veste da pesce: i gabbiani lo puntano sbattendo le ali, la vela si gonfia e {A} esulta.",
          "Il Camaleonte diventa color neve: a guardarlo {A} sente subito fresco e si rimette a remare."],
        scappa: ["Il Camaleonte diventa color sabbia su un'isola e nessuno riesce più a trovarlo: {A} riparte senza."],
        ferito: ["Il Camaleonte si mimetizza da cuscino e schizza via mentre {A} si siede: gran tonfo e un livido viola."],
        male: ["Il Camaleonte si colora da sdraio: {A} ci si accomoda al sole, e di ripartire non si parla più."]
      },
      ammutinamento: {
        ok: ["I ribelli parlano in segreto: il Camaleonte, tinta parete, sente tutto e {A} li anticipa.",
          "Il Camaleonte diventa rosso fuoco: i ribelli corrono coi secchi e scordano la protesta contro {A}."],
        scappa: ["I ribelli si siedono sul Camaleonte senza vederlo: offeso, cambia colore e lascia {A}."],
        ferito: ["Il Camaleonte lancia la lingua sul naso dei ribelli, poi su quello di {A}: resta appiccicoso."],
        male: ["Il Camaleonte si fa identico a {A} e prende il comando: l'originale parte per le terme."]
      } },
    "Ragno nella Cabina": { tag: "",
      bonaccia: {
        ok: ["Il Ragno tesse una ragnatela grande tra gli alberi: basta un soffio, si gonfia e {A} si rallegra.",
          "Il Ragno tesse per {A} un'amaca su misura: una bella dormita, la forza torna e si riparte."],
        scappa: ["Senza vento il Ragno fila un filo lungo fino a un faro pieno di mosche e saluta {A} con otto zampe."],
        ferito: ["Il Ragno, per tirare la vela, lega anche {A}: restano i segni dei fili sulle braccia."],
        male: ["Il Ragno porta {A} a vedere la sua cabina con la TV: da quel divano di ragnatela non si esce più."]
      },
      ammutinamento: {
        ok: ["Il Ragno cala dal soffitto davanti al capo ribelle: urlo, fuga in cucina, e torna la pace per {A}.",
          "I ribelli fanno cerchio: il Ragno li lega in un bel fiocco, e {A} parla a tutti con calma."],
        scappa: ["Un ribelle prende la ciabatta: il Ragno capisce, lascia a {A} una ragnatela e sparisce."],
        ferito: ["Il Ragno cade sui ribelli ma atterra in testa a {A}: un grattarsi senza fine fino al porto."],
        male: ["I ribelli fanno capo il Ragno, che è il più bravo a stringere nodi: {A} finisce a mollo."]
      } },
    "Pirata che Mangia le Provviste": { tag: "",
      bonaccia: {
        ok: ["Il Pirata ha nascosto una pentola di polpette: ne offre una a {A}, che ritrova la forza e rema.",
          "Il Pirata mangia troppi fagioli e la vela si gonfia in un colpo solo: {A} ci viaggia sopra fino al porto."],
        scappa: ["Il Pirata sente odore di pizza da un'isola: parte a nuoto e lascia {A}."],
        ferito: ["Il Pirata finisce i viveri e {A} rema a stomaco vuoto: brontolii che fanno tremare il ponte."],
        male: ["Il Pirata mangia tutto: {A} va a fare la spesa e al supermercato accetta un bel posto alla cassa."]
      },
      ammutinamento: {
        ok: ["I ribelli vogliono un'altra zuppa: il Pirata la finisce tutta, restano senza e chiedono aiuto a {A}.",
          "Il Pirata offre ai ribelli i biscotti nascosti: con la bocca piena dicono «viva {A}»."],
        scappa: ["I ribelli mettono il lucchetto alla dispensa: il Pirata, indignato, scende con un panino e molla {A}."],
        ferito: ["Il Pirata spaventa i ribelli sputando noccioli: uno rimbalza sulla fronte di {A}, che fa un bernoccolo."],
        male: ["I ribelli fanno capitano il Pirata, che cucina per tutti: {A} va a pranzo altrove e non torna."]
      } },

    // ---------------- ⚔️ L'ARMA ----------------
    "Cannone di Bronzo": { tag: "r",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} accende la miccia, BUM, e tornano nella loro barca in mutande. ¦ Senza bussare.",
          "{A} carica il cannone di coriandoli: i rivali saltano a bordo in piena festa a sorpresa e scappano."],
        perde: ["{A} spara ai rivali con troppa polvere: il cannone fa un salto indietro e finisce in mare."],
        ferito: ["Il botto caccia i rivali dal ponte, ma a {A} resta un fischio nelle orecchie: adesso risponde «eh?»."],
        male: ["Coi rivali a bordo {A} si siede sul cannone, che fa BUM: un bel volo, e si atterra su un'isoletta."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli spara in bocca una pagnotta calda, e lui molla per gustarsela.",
          "Il mostro avvolge l'albero: {A} lucida il bronzo, lui ci si specchia, si sistema il ciuffo e molla."],
        perde: ["Il mostro trova il cannone così bello che se lo porta sul fondo: {A} resta con la miccia in mano."],
        ferito: ["Un colpo a salve e il mostro molla la nave: il fumo disegna a {A} due baffi neri sul viso."],
        male: ["Il mostro si offende per il botto del cannone e deposita {A} su un traghetto diretto a casa."]
      } },
    "Sciabola dell'Ammiraglio": { tag: "",
      arrembaggio: {
        ok: ["{A} sguaina la sciabola lucida e grida «in riga!»: i rivali si mettono sull'attenti e marciano a casa.",
          "ZAC! Coi rivali sul ponte, {A} taglia tutte le bretelle in fila: scappano coi calzoni alle ginocchia."],
        perde: ["{A} fa ai rivali il saluto della Marina con troppo slancio: la sciabola fa tre giri e si tuffa."],
        ferito: ["La sciabola mette in fuga i rivali, ma l'elsa rimbalza sul naso di {A}: ora è color aragosta."],
        male: ["La Marina nota come {A} porta la sciabola e offre una scrivania con vista sul porto: affare fatto."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} affetta un limone e glielo spreme in bocca, e lui molla con la smorfia.",
          "Il mostro ha una barba di alghe: {A} gliela pareggia con la sciabola, lui si specchia, si piace e molla."],
        perde: ["Il mostro vuole la sciabola per tagliare la torta: {A} la porge, e lui sparisce con dolce e lama."],
        ferito: ["La sciabola taglia l'alga preferita del mostro, che molla offeso: il ciuffo resta sull'orecchio di {A}."],
        male: ["La sciabola piace al mostro, che offre a {A} un giro sulla sua testa: capolinea, un'isola di cocchi."]
      } },
    "Tridente di Nettuno": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} batte il tridente sul ponte, si alza un'onda e li riporta sulla loro nave.",
          "{A} infilza col tridente tre cappelli pirata in un colpo e li lancia in mare: i rivali si tuffano dietro."],
        perde: ["Coi rivali a bordo spunta Nettuno, rivuole il suo tridente e se lo riprende: {A} non discute."],
        ferito: ["Il tridente chiama un'onda che spazza via i rivali, poi un granchio si appende al naso di {A}."],
        male: ["L'onda del tridente è esagerata: porta {A} dritto alla reggia di Nettuno, dove è ora di pranzo."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave, {A} alza il tridente: lui crede sia arrivato il capo e molla, sull'attenti.",
          "{A} infilza tre pesci sul tridente e li arrostisce: il mostro molla la nave per averne uno."],
        perde: ["Il mostro sfila il tridente a {A} e ci si pettina i baffi: meglio lasciarglielo."],
        ferito: ["Il tridente punzecchia il mostro, che molla: tuffandosi riempie di alghe i pantaloni di {A}."],
        male: ["Il mostro tira il tridente, {A} non molla il manico: arrivo in groppa a lui su un'isola di coralli."]
      } },
    "La Spada nella Roccia": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} sfila la spada dalla roccia, loro si inginocchiano e tornano a casa da sudditi.",
          "{A} non sfila la spada: la agita con tutta la roccia, i rivali vedono il macigno e si tuffano."],
        perde: ["Un rivale mingherlino prova a sfilare la spada: ci riesce, la porta via e {A} resta col sasso."],
        ferito: ["La roccia travolge i rivali come una boccia, ma a {A} viene un mal di schiena da nonno."],
        male: ["I rivali vedono la spada uscire e incoronano {A}: trono, castello sul mare e banchetto stasera."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli mostra la spada che esce dalla roccia, lui si inchina e molla.",
          "Con la roccia {A} gratta un tentacolo che prude: il mostro sospira beato e lascia la presa."],
        perde: ["Il mostro ruba a {A} spada e macigno insieme, e li porta sul fondo per fare palestra."],
        ferito: ["Il mostro molla, ma la roccia rimbalza sul ponte: a {A} tremano le ginocchia a ritmo."],
        male: ["La spada esce e il mostro mette la corona a {A}: nella sua laguna aspetta un trono di coralli."]
      } },
    "Balestra a Ripetizione": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: TAC TAC TAC, {A} inchioda le loro giacche all'albero. ¦ Appendiabiti.",
          "{A} spara frecce sulle cinture dei rivali: scappano reggendosi i pantaloni con due mani."],
        perde: ["{A} non riesce a fermare la balestra: spara da sola in giro finché salta in mare per conto suo."],
        ferito: ["La balestra caccia i rivali a raffica, TAC TAC TAC, e adesso a {A} trema il braccio come un budino."],
        male: ["La balestra resta senza frecce e {A} alza le mani: i rivali, gentili, offrono un passaggio fino a casa."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli spara frecce con la piuma in punta, e lui molla dal solletico.",
          "{A} infilza venti frittelle sulle frecce e le spara lontano: il mostro lascia la nave per rincorrerle."],
        perde: ["Il mostro acchiappa la balestra al volo e la pizzica come una chitarra: {A} decide di lasciargliela."],
        ferito: ["Una freccia rimbalza sul mostro e torna indietro: a {A} resta un ciuffo tagliato a metà testa."],
        male: ["Il mostro, stufo delle frecce, sposta {A} su un faro lì vicino, che ha pure la stufa accesa."]
      } },
    "Lanciafiamme a Testa di Drago": { tag: "r",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: FWOOSH, la testa di drago brucia le loro bandiere, e {A} li vede scappare.",
          "{A} arrostisce salsicce col drago proprio davanti ai rivali: si siedono buoni e chiedono la senape."],
        perde: ["{A} spara la fiammata sui rivali: il drago scotta troppo, sfugge di mano e va a spegnersi in mare."],
        ferito: ["Il drago caccia i rivali con una fiammata, e a {A} restano le sopracciglia a riccioli neri."],
        male: ["Il drago si gira e scalda i pantaloni di {A}: tuffo per rinfrescarsi, e via su un traghetto."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli arrostisce col drago una montagna di marshmallow, e lui molla.",
          "Sotto il calore del drago di {A} il mostro suda sette secchi, molla la nave e va a fare il bagno."],
        perde: ["Il mostro si prende il drago per grigliare le sue alghe, e {A} non osa richiederlo."],
        ferito: ["La fiammata fa mollare il mostro, ma il fumo nero resta addosso a {A}: sembra uno spazzacamino."],
        male: ["La fiammata scalda la coda del mostro, che scatta e catapulta {A} in un parco acquatico. ¦ Ingresso omaggio."]
      } },
    "Arpione con la Corda": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} aggancia con l'arpione la loro bandiera e tira, corrono tutti dietro fino in mare.",
          "{A} pesca con l'arpione il panino del capo rivale e lo tira a sé: lui lo segue e cade in stiva."],
        perde: ["{A} pianta l'arpione nella barca dei rivali, che scappa a vele spiegate con arpione, corda e tutto."],
        ferito: ["I rivali fuggono dall'arpione, ma la corda gira a vuoto e avvolge {A} come un salame."],
        male: ["I rivali tirano l'altro capo della corda: {A} non molla, vola sulla loro nave e si va in crociera."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} stacca con l'arpione un'ancora dalla pinna del mostro, che molla sollevato.",
          "Con la corda dell'arpione {A} fa un bel fiocco a due tentacoli: il mostro si ammira e molla."],
        perde: ["Il mostro tira la corda per gioco e vince: l'arpione va giù con lui, e {A} lascia correre."],
        ferito: ["L'arpione punge il mostro nel sedere e lui molla, ma la corda scorre e {A} ha le mani bollenti."],
        male: ["Il mostro nuota via con l'arpione e {A} a traino, come sugli sci d'acqua: fine corsa su una spiaggia."]
      } },
    "Frusta da Avventuriero": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: CIAC! {A} schiocca la frusta, saltano dallo spavento e cadono tutti in mare.",
          "Con un colpo di frusta {A} ruba il cappello del capo rivale: lui lo insegue giù per la passerella."],
        perde: ["{A} avvolge la frusta intorno a un rivale: lui fa una piroetta, se la porta via e saluta."],
        ferito: ["La frusta mette in fuga i rivali, ma lo schiocco di ritorno colpisce {A}: fondoschiena a strisce."],
        male: ["{A} si lancia con la frusta come nei film: finisce sul pedalò di un turista, che va a riva."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} fa schioccare la frusta, lui ritira i tentacoli di scatto, come un gatto.",
          "{A} arrotola la frusta su un tentacolo e tira: il mostro gira come una trottola e si stacca."],
        perde: ["Il mostro prende la frusta per annodarsi la coda: {A} decide che gli sta proprio bene."],
        ferito: ["Il mostro molla, ma lo schiocco apre uno strappo nel cappello di {A}: ora ci entra il sole."],
        male: ["{A} non lascia il manico, il mostro tira la frusta: passeggiata a traino fino a una grotta accogliente."]
      } },
    "Spada del Re dei Pirati": { tag: "r",
      arrembaggio: {
        ok: ["I rivali saltano a bordo, vedono la spada del Re e si inchinano tutti: {A} li rimanda a casa con un cenno.",
          "{A} alza la spada del Re tra i rivali: per regolamento devono lavare il ponte prima di andarsene."],
        perde: ["I rivali chiedono di vedere la spada da vicino: {A} la porge, loro la ammirano e la fanno cadere in mare."],
        ferito: ["La spada luccica così tanto che i rivali scappano, e a {A} restano le macchioline negli occhi."],
        male: ["Un rivale dice che il vero Re è lui e ha lo scontrino: {A} finisce in barchetta verso casa. ¦ Peccato."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli tocca un tentacolo con la spada e lo nomina Sir. Lui molla, commosso.",
          "La spada del Re fa solletico sotto la ventosa: il mostro ride così forte che molla la nave di {A}."],
        perde: ["La spada piace al mostro, che vuole fare il Re dei Mari: {A} molla la presa e lui se ne va."],
        ferito: ["Un fendente regale, il mostro molla e sputa: a {A} resta una bella corona di alghe in testa."],
        male: ["Il mostro si inchina alla spada e regala a {A} il suo scoglio, con un trono di conchiglie. ¦ Comodo."]
      } },
    "Catapulta da Ponte": { tag: "r",
      arrembaggio: {
        ok: ["Rivali sul ponte: {A} carica la catapulta di meringhe, SPLAT, e scappano imbiancati.",
          "{A} fa riposare il capo rivale sulla catapulta, poi tira la leva: lui vola e gli altri gli nuotano dietro."],
        perde: ["{A} tira la leva coi rivali addosso: la catapulta si lancia da sola e saluta il ponte."],
        ferito: ["La catapulta spazza i rivali, ma la leva torna su sotto il mento di {A}: adesso è una melanzana."],
        male: ["{A} si siede sulla catapulta per prendere la mira e parte: atterra in un campeggio con la piscina."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli catapulta in bocca un'anguria, e lui molla per masticare.",
          "Un pallone vola lontanissimo dalla catapulta di {A}: il mostro, che adora giocare, corre a riportarlo."],
        perde: ["Era proprio l'altalena che mancava al mostro: {A} lo vede dondolare mentre si allontana."],
        ferito: ["Il mostro molla, ma il contraccolpo lancia in testa a {A} il secchio del carico: resta con l'elmo."],
        male: ["{A} prova la catapulta sul mostro, ma ci resta sopra: volo, tuffo e passaggio su una nave di turisti."]
      } },
    "Scudo a Specchio": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} alza lo scudo, vedono le proprie facce spettinate e corrono a pettinarsi a casa.",
          "{A} manda il sole dallo scudo negli occhi dei rivali: camminano alla cieca sulla passerella, SPLASH."],
        perde: ["I rivali vogliono specchiarsi tutti insieme: tira uno, tira l'altro, lo scudo di {A} finisce in mare."],
        ferito: ["Lo scudo abbaglia i rivali, ma un raggio di sole torna indietro: {A} ha il naso color aragosta."],
        male: ["{A} si ammira nello scudo, non vede la fine del ponte: SPLASH, e un traghetto offre un giro fino a casa."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave, poi si vede nello scudo: crede sia un altro mostro e {A} lo guarda scappare.",
          "Il mostro ha l'insalata tra i denti: {A} gli regge lo scudo da specchio, e lui molla per pulirsi."],
        perde: ["Il mostro si innamora del tipo nello scudo e se lo porta sul fondo: {A} non osa separarli."],
        ferito: ["Il mostro molla per il bagliore, ma il riflesso becca anche {A}: ora vede macchie viola dappertutto."],
        male: ["Il mostro vuole uno specchio in bagno e porta {A} a reggerlo: nella grotta c'è la vasca calda."]
      } },
    "Cannone Spara Reti": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: PFUM! La rete del cannone di {A} li impacchetta tutti, da spedire al mittente.",
          "{A} spara la rete sopra i rivali in volo: restano appesi all'albero come salami in cantina."],
        perde: ["{A} spara la rete ai rivali: il cannone ci si impiglia e finisce in mare insieme a loro."],
        ferito: ["La rete acchiappa i rivali, ma anche un piede di {A}: per tutto il pomeriggio saltella."],
        male: ["La rete torna indietro e avvolge {A}: un peschereccio issa il pacco e fa rotta verso casa."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli spara una rete in testa, lui crede sia un cappellino e va a specchiarsi.",
          "La rete del cannone di {A} raccoglie tre tentacoli in un mazzo: per scioglierli il mostro molla tutto."],
        perde: ["Il mostro usa la rete come amaca, ci si infila e porta giù anche il cannone: {A} non protesta."],
        ferito: ["Il mostro molla, ma il rinculo del cannone fa fare a {A} un capitombolo: bernoccolo sulla nuca."],
        male: ["La rete si impiglia al mostro e {A} va dietro a rimorchio: capolinea a una spiaggia con sdraio."]
      } },
    "Bombe Fumogene": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} lancia il fumo viola, e loro si legano tra loro credendo di aver preso la ciurma.",
          "PUF! Nel fumo {A} grida «di qua!» vicino alla passerella: i rivali ubbidiscono e tornano sulla loro nave."],
        perde: ["I rivali saltano su e {A} rovescia il sacco: una gran nuvola, e le bombe rotolano tutte in mare."],
        ferito: ["Il fumo confonde i rivali, ma a {A} resta una tosse che fa «coff» ogni volta che prova a dare ordini."],
        male: ["Nel fumo {A} salta sulla nave sbagliata: quella dei rivali fa crociere, e c'è la pensione completa."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli sbuffa fumo sotto il naso, e lui starnutisce aprendo i tentacoli.",
          "Con il fumo {A} disegna una finta nuvola a forma di nave: il mostro abbraccia quella e molla la vera."],
        perde: ["Il mostro inghiotte le bombe come caramelle: {A} lo guarda andar via col fumo che esce dalle orecchie."],
        ferito: ["La nuvola fa scappare il mostro, ma a {A} restano il viso grigio e le sopracciglia da spazzacamino."],
        male: ["{A} si perde nel proprio fumo e sale su un canotto: quando si dirada è già in una baia, a pescare."]
      } },
    "Barile di Polvere da Sparo": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} agita la miccia sopra il barile e scappano tutti prima del conto alla rovescia.",
          "BOOM! Il barile fa fuochi d'artificio: i rivali restano a bocca aperta e {A} li accompagna fuori."],
        perde: ["{A} spinge il barile tra i rivali: quello scivola sul ponte bagnato e va a farsi un bagno."],
        ferito: ["Il botto caccia i rivali, e a {A} resta un ciuffo fumante che sembra un camino."],
        male: ["BUM! La nuvola solleva {A} fino a un'altra spiaggia: c'è un chiosco, e il menù è ottimo."]
      },
      mostro: {
        ok: ["Il mostro abbraccia la nave: {A} fa saltare un tappo dal barile, POM, e per lo spavento la molla.",
          "Candeline sul barile e {A} canta «tanti auguri»: il mostro molla la nave per soffiarci sopra."],
        perde: ["Il mostro annusa il barile, lo crede pieno di biscotti e se lo porta via: {A} non insiste."],
        ferito: ["Il mostro molla col botto, ma a {A} la polvere lascia un prurito al naso da starnuti a raffica."],
        male: ["Il botto spedisce {A} su una nuvola di fumo, che scende piano sul peschereccio della sera."]
      } },
    "Arco Lungo": { tag: "",
      arrembaggio: {
        ok: ["Rivali in volo sulle funi: {A} le taglia con due frecce, e fanno tutti il bagno.",
          "{A} fa suonare la campana di bordo con una freccia: i rivali credono arrivi la Marina e filano."],
        perde: ["{A} tende troppo l'arco davanti ai rivali: STOCK, due pezzi di legno e una corda molle."],
        ferito: ["I rivali scappano dalle frecce, ma la corda dell'arco schiocca sul braccio di {A}: riga viola."],
        male: ["{A} scocca la freccia con la manica impigliata: parte insieme a lei e atterra in un campeggio."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} centra una noce di cocco lontanissima, lui molla per applaudire.",
          "{A} mette una piuma in cima alla freccia e solletica il mostro sotto il mento: ride tanto che molla."],
        perde: ["Il mostro acchiappa l'arco e lo suona come un'arpa: {A} non ha cuore di interromperlo."],
        ferito: ["La freccia fa scappare il mostro, che prima annoda i capelli di {A} con la corda dell'arco."],
        male: ["Il mostro tira la corda dell'arco come una fionda: {A} vola fino a un'isola piena di amache."]
      } },
    "Martello di Thor": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} solleva il martello di Thor, scoppia un tuono e scappano a chiudersi in cabina.",
          "{A} lancia il martello: al ritorno porta via tutti i cappelli ai rivali, che corrono a ripescarli."],
        perde: ["Un rivale chiama «martellino» l'arma di {A}: il martello si offende e vola in mare da solo."],
        ferito: ["Il martello chiama un fulmine che caccia i rivali: a {A} restano i capelli a spazzola."],
        male: ["{A} non molla il martello che vola: decollo oltre le nuvole, atterraggio in un bar di vichinghi."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: un tuono dal martello di {A} e lui molla per tapparsi le orecchie.",
          "{A} posa il martello su un tentacolo: pesa così tanto che il mostro molla la nave per sollevarlo."],
        perde: ["Il mostro prende il martello per schiacciare le noci di cocco: {A} non ha cuore di richiederlo."],
        ferito: ["Il tuono fa scappare il mostro, ma rimbomba tanto che {A} adesso parla urlando."],
        male: ["Il martello riparte, {A} non molla il manico: fine del volo in un fiordo tranquillo."]
      } },
    "Ascia Vichinga": { tag: "",
      arrembaggio: {
        ok: ["I rivali arrivano su una passerella: {A} la spezza con l'ascia, SPLASH, tutti a mollo con le ciabatte.",
          "{A} taglia con l'ascia la corda della vela, che cade sui rivali: ora sono un fagotto che brontola."],
        perde: ["{A} fa roteare l'ascia davanti ai rivali: la presa scivola e l'ascia vola in mare."],
        ferito: ["I rivali scappano davanti all'ascia, ma {A} l'ha girata troppo: cammina in tondo col mal di mare."],
        male: ["L'ascia taglia la corda sbagliata: la scialuppa parte con {A} sopra, verso un'isola col mercatino."]
      },
      mostro: {
        ok: ["Il mostro tiene la nave: {A} spacca un barile di aringhe con l'ascia, lui molla e si butta sul pranzo.",
          "{A} usa la lama come specchio: il sole abbaglia il mostro, che molla la nave per coprirsi gli occhi."],
        perde: ["Il mostro prende l'ascia per aprire le noci di cocco: {A} non ha il coraggio di chiederla indietro."],
        ferito: ["L'ascia si pianta accanto a un tentacolo, il mostro fugge e a {A} restano le braccia che tremano."],
        male: ["{A} taglia per sbaglio il pezzo di nave su cui sta: galleggia via come una zattera e saluta tutti."]
      } },
    "Corno che Chiama il Kraken": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} suona il corno, spunta dal mare un tentacolo e loro scappano strillando.",
          "PEEEE! {A} chiama il Kraken, che sale, chiede le ciabatte ai rivali e loro scappano scalzi."],
        perde: ["{A} suona il corno sui rivali: arriva il Kraken, gli piace il suono e si porta via il corno."],
        ferito: ["I rivali scappano dal tentacolo, ma {A} ha soffiato troppo: le guance restano gonfie come pani."],
        male: ["Il Kraken risponde e abbraccia {A} come una vecchia conoscenza: si parte per un weekend lunghissimo."]
      },
      mostro: {
        ok: ["{A} suona e arriva il Kraken: è un vecchio amico del mostro, che molla la nave per abbracciarlo.",
          "{A} suona il corno e il mostro risponde «arrivo, mamma!»: molla la nave e corre a cena."],
        perde: ["Il mostro dice che il corno era suo da piccolo e {A}, per educazione, glielo restituisce."],
        ferito: ["Il corno fa scappare il mostro, e a {A} le orecchie fischiano come una pentola a pressione."],
        male: ["Il Kraken e il mostro litigano su chi ha chiamato: {A} finisce ad arbitrare sul fondo, con merenda."]
      } },
    "Boomerang Infallibile": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: il boomerang di {A} sgancia tutte le cinture e torna, scappano reggendosi i calzoni.",
          "{A} lancia il boomerang: torna con la bandiera dei rivali, che corrono offesi sulla loro nave."],
        perde: ["Il boomerang torna sempre, ma un rivale si mette in mezzo e se lo porta a casa: {A} aspetta invano."],
        ferito: ["Il boomerang mette in fuga i rivali, poi torna, come sempre: {A} ha un bernoccolo sulla fronte."],
        male: ["{A} corre incontro al boomerang che torna, salta il parapetto e finisce su un battello turistico."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: il boomerang di {A} ronza sul suo testone finché gli gira la testa e molla.",
          "Il boomerang di {A} gratta la schiena al mostro, va e torna, va e torna: lui molla beato."],
        perde: ["Il mostro si mette il boomerang come baffo finto e si tuffa elegantissimo: a {A} va bene così."],
        ferito: ["Il mostro molla, il boomerang torna fradicio: SCIAFF, {A} ha la guancia rossa a forma di banana."],
        male: ["Il mostro afferra il boomerang, {A} sale sul tentacolo per riprenderlo: si scende alle terme."]
      } },
    "Rampino d'Acciaio": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} aggancia col rampino la loro passerella e la tira via, splash, uno dopo l'altro.",
          "{A} pesca col rampino le mutande stese dei rivali: corrono tutti a riprendersele a nuoto."],
        perde: ["{A} lancia il rampino nel mezzo dei rivali: si impiglia nella loro barca, che se ne va."],
        ferito: ["Il rampino fa scappare i rivali, ma tornando pizzica il sedere di {A}: niente sedie oggi."],
        male: ["Il rampino aggancia un palloncino gigante di una fiera: {A} sale, sale e scende al luna park."]
      },
      mostro: {
        ok: ["Il mostro ha un barile incastrato tra i denti: {A} lo toglie col rampino. Via il barile, via il mostro.",
          "{A} usa il rampino per grattare la schiena al mostro: lui si distende come un gatto e molla."],
        perde: ["Il mostro prende il rampino per un orecchino e se lo appende: {A} fa i complimenti."],
        ferito: ["Il rampino stacca il mostro ma la corda brucia le mani: {A} ci soffia sopra per un pezzo."],
        male: ["{A} non molla la corda del rampino impigliato nel mostro: viaggio di sola andata fino a un atollo."]
      } },
    "Due Sciabole Insieme": { tag: "",
      arrembaggio: {
        ok: ["Rivali sul ponte: ZAC ZAC, {A} taglia le cinture con due sciabole e restano in mutande a righe.",
          "{A} affetta con due sciabole i cappelli dei rivali in volo: scappano perché hanno freddo alla testa."],
        perde: ["{A} saluta i rivali facendo il mulinello: le due sciabole si urtano e volano tutte e due in mare."],
        ferito: ["Il duello finisce coi rivali in fuga, ma {A} ha i polsi molli come spaghetti e non regge la forchetta."],
        male: ["Con le mani piene {A} non riesce a reggersi alla ringhiera: tuffo, e passa un pedalò che va al bar."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli affetta un'anguria al volo, e lui molla per prendere le fette.",
          "Con le due sciabole {A} fa il solletico a due tentacoli insieme: il mostro ride e si scioglie."],
        perde: ["Il mostro afferra una sciabola per tentacolo e le usa come bacchette del sushi: {A} le perde entrambe."],
        ferito: ["Il mostro molla davanti al mulinello, ma una sciabola porta via a {A} mezza frangetta."],
        male: ["Il mostro applaude le giravolte di sciabole e ingaggia {A} per lo spettacolo sottomarino. ¦ Ogni sera."]
      } },
    "Lancia da Torneo": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} carica con la lancia, loro si tuffano in mare prima ancora che arrivi la punta.",
          "{A} abbassa la lancia coi rivali davanti: li spinge tutti giù in fila, come in un torneo."],
        perde: ["{A} carica i rivali: la lancia si pianta in un'asse, che si stacca e se la porta in mare."],
        ferito: ["La lancia scaccia i rivali, ma il contraccolpo butta {A} a sedere sulla grata: fondoschiena a strisce."],
        male: ["La carica non si ferma più: {A} salta il parapetto e atterra in un parco giochi sul molo."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli gratta la schiena con la punta, e lui si distende beato.",
          "{A} infila sulla lancia un polpettone enorme e lo porge: il mostro molla la nave per assaggiarlo."],
        perde: ["Il mostro prende la lancia per fare spiedini di alghe e scompare: {A} lo vede cenare da lontano."],
        ferito: ["La lancia punge un tentacolo e il mostro molla, ma il manico dà un colpo in pancia a {A}: singhiozzo."],
        male: ["Il mostro organizza un torneo sottomarino e vuole {A} come campione: medaglie e vitto compresi."]
      } },
    "Bastone da Kung Fu": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} fa girare il bastone, FIU FIU, si prendono paura e tornano a casa in fila.",
          "{A} fa un inchino col bastone: i rivali si inchinano anche loro, in bilico sulla passerella, SPLASH."],
        perde: ["{A} fa il mulinello davanti ai rivali troppo in fretta: il bastone parte come un'elica e vola via."],
        ferito: ["Il bastone mette in fuga i rivali, ma {A} l'ha girato sulle proprie nocche: dita a salsicciotto."],
        male: ["{A} spicca un salto puntando il bastone: scavalca rivali e parapetto e atterra su un traghetto."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli picchietta un tentacolo a ritmo, lui si mette a ballare e molla.",
          "{A} infila il bastone tra le spire e fa leva: il mostro si srotola dalla nave come un tappeto."],
        perde: ["Il mostro usa il bastone come grattaschiena e si immerge felice: {A} non protesta."],
        ferito: ["Il mostro molla, ma prima dà un colpetto al bastone: a {A} vibrano i denti come campanelli."],
        male: ["Il mostro vuole una rivincita: il duello col bastone porta {A} su un'isola con palestra e docce."]
      } },
    "Fulmine in Bottiglia": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} stappa la bottiglia, ZZZAP, a ognuno si drizzano i capelli e scappano.",
          "{A} scuote la bottiglia e fa i lampi colorati: i rivali credono sia una discoteca e ballano in mare."],
        perde: ["Il fulmine di {A} esce dalla bottiglia, sbadiglia davanti ai rivali e se ne torna in cielo."],
        ferito: ["La scossa caccia i rivali, ma {A} si prende l'ultima scintilla: capelli a riccio di mare."],
        male: ["Il fulmine scappa e trascina {A} come un razzo: si atterra in un paesino dove c'è già la cena."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} stappa, la scintilla gli pizzica una pinna e lui molla con un salto.",
          "{A} punta la bottiglia in aria, fa un temporale in piccolo: il mostro corre a prendere l'ombrello."],
        perde: ["Il mostro si mette la bottiglia come lampadina nella sua grotta: {A} lascia perdere."],
        ferito: ["Il mostro molla con un grido, ma la scossa passa al ponte: i piedi di {A} fanno «bzz»."],
        male: ["Nella grotta del mostro manca la luce: {A} va a tenerci la bottiglia, con stufa e coperta."]
      } },
    "Guanto di Ferro": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} batte il guanto sulla campana, DONG: credono sia ora di cena e corrono a casa.",
          "{A} acchiappa le spade dei rivali col guanto e le piega a forma di grucce. ¦ Utili, almeno."],
        perde: ["{A} dà il cinque ai rivali col guanto di ferro: il guanto si sfila e vola dritto in mare."],
        ferito: ["Il guanto ferma la spada del rivale, ma la mano di {A} vibra come un telefono per tutto il pomeriggio."],
        male: ["Il guanto pesa come un'incudine: {A} si sporge, cade in acqua e viene a galla vicino a un'isoletta."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli gratta la schiena col guanto, e lui si allunga beato e molla.",
          "{A} gli fa TOC TOC in testa col guanto di ferro: il mostro crede che bussino e molla per andare ad aprire."],
        perde: ["Una bella stretta di mano tra {A} e il mostro, per fare pace: il guanto resta nella ventosa."],
        ferito: ["Il guanto stappa una ventosa e il mostro molla: uno spruzzo blu colora {A} fino al gomito."],
        male: ["La ventosa si attacca al guanto e {A} parte col mostro: arriva a un'isola di coralli e apre un bar."]
      } },
    "Spada Infuocata": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: la spada fiammeggia e {A} disegna cerchi di fuoco, loro tornano indietro.",
          "Con la spada infuocata {A} brucia solo il fondo dei calzoni ai rivali: e via, a bagno nel mare."],
        perde: ["{A} agita la spada di fuoco sui rivali: un'onda la spegne e se la porta fuori bordo."],
        ferito: ["La spada caccia i rivali, ma una scintilla arriccia i capelli di {A}: testa da pecorella."],
        male: ["La fiamma attira la nave delle grigliate: {A} sale per un assaggio e il giro finisce in un altro porto."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli arrostisce una pannocchia sulla lama, e lui molla per prenderla.",
          "{A} disegna un cuore di fuoco in aria: il mostro, romantico, molla la nave per fotografarlo."],
        perde: ["Pfssst! Uno spruzzo del mostro spegne la spada per sempre: {A} resta con un bastone che fuma."],
        ferito: ["Il mostro molla per il caldo, ma spruzza acqua e vapore: {A} esce col naso rosso come un peperone."],
        male: ["Una scintilla brucia la corda della scialuppa con {A} dentro: la corrente porta dritto a una sorgente calda."]
      } },
    "Cannone Spara Catene": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} spara le catene, SDENG, e li impacchetta in un unico fagotto da spedire.",
          "{A} spara una catena ai piedi dei rivali: saltano come alla corda, si stancano e vanno a casa."],
        perde: ["{A} carica troppa catena: parte il colpo, la catena si trascina dietro il cannone e giù in mare."],
        ferito: ["Le catene legano i rivali, ma un anello pizzica il pollice di {A}: viola come una prugna."],
        male: ["La catena aggancia i pantaloni di {A} e parte: un bel volo fino a un'isola con la gelateria."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli spara una catena al collo, lui si crede ingioiellato e molla.",
          "{A} spara una catena tra due tentacoli: il mostro ci si fa l'altalena e lascia andare la nave."],
        perde: ["Il mostro tira la catena e si porta giù il cannone di {A}, come un giocattolo col filo."],
        ferito: ["Il mostro molla, ma la catena rimbalza sul ponte: CLANG, a {A} fischiano le orecchie."],
        male: ["La catena si impiglia al mostro che scappa, {A} dietro a rimorchio: si scende in un porto goloso."]
      } },
    "Cannone Spara Ghiaccio": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} gela il ponte, pattinano in tondo e finiscono in mare a braccia aperte.",
          "{A} trasforma la minestra dei rivali in un ghiacciolo: se lo leccano tornando a casa."],
        perde: ["{A} gela troppo il cannone: diventa un blocco di ghiaccio, scivola e finisce in mare."],
        ferito: ["Il ghiaccio blocca i rivali, ma un fiocco finisce sul naso di {A}: stalattite appesa."],
        male: ["{A} scivola sul ghiaccio appena sparato e parte come sullo slittino: fine corsa al porto di casa."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli congela un tentacolo, lui lo ritira per scaldarlo e molla.",
          "{A} spara ghiaccio sul mare: il mostro scopre la pista, molla la nave e va a pattinare."],
        perde: ["Il mostro si porta via il cannone per farsi le granite d'estate: {A} non discute."],
        ferito: ["Il mostro molla dal freddo, ma l'ultimo colpo rimbalza: {A} trema come una gelatina."],
        male: ["Il colpo di ritorno congela un blocco sotto {A}: un piccolo iceberg che parte alla deriva, con vista sul mare."]
      } },
    "Razzi da Segnalazione": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} spara un razzo rosso, la Marina arriva fischiando e i rivali si tuffano.",
          "FIIIUU! Il razzo scoppia a forma di cuore: i rivali si fermano a fare le foto e {A} li chiude in stiva."],
        perde: ["{A} accende tutto il mazzo per spaventare i rivali: partono insieme e non ne torna indietro nemmeno uno."],
        ferito: ["Il razzo fa scappare i rivali, ma a {A} restano le sopracciglia bruciacchiate e l'aria sorpresa."],
        male: ["Rivali a bordo: {A} tiene stretto il razzo, decolla e atterra in una fattoria a mungere capre."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} lancia un razzo lontano, lui lo crede una stella cadente e lo insegue.",
          "{A} punta il razzo sul mostro: illuminato a giorno e timidissimo, molla la nave per coprirsi."],
        perde: ["Il mostro prende i razzi per candeline, ci soffia sopra e se li porta alla sua festa: {A} resta senza."],
        ferito: ["Il mostro scappa dai botti, ma {A} era troppo vicino: cammina con gli occhi che vedono ancora verde."],
        male: ["I razzi attirano una nave da crociera: {A} saluta il mostro, sale a bordo e va al buffet."]
      } },
    "L'Uncino di Capitan Uncino": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} fa tic tac con la lingua e mostra l'uncino, credono al coccodrillo e scappano.",
          "Con l'uncino {A} aggancia i calzoni del capo rivale e lo appende alla vela: gli altri si arrendono."],
        perde: ["{A} aggancia un rivale che salta in mare: l'uncino parte con lui e non torna più."],
        ferito: ["L'uncino scaccia i rivali, poi {A} ci si gratta il naso: adesso ha una bella riga rossa."],
        male: ["Tic tac: arriva il coccodrillo a cercare l'uncino, e {A} rema in barchetta fino a casa."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} aggancia un tentacolo e gli fa il solletico, e lui molla ridendo.",
          "POP! L'uncino di {A} stappa una ventosa: il mostro molla la nave per rimettersela a posto."],
        perde: ["Serviva proprio un gancio per l'accappatoio: il mostro si prende l'uncino e {A} non discute."],
        ferito: ["L'uncino fa mollare il mostro, che scrolla: {A} resta a penzolare un po' e ha il mal di mare."],
        male: ["{A} aggancia il mostro e non lo molla più: parte a sci nautico e arriva fino a un altro oceano."]
      } },
    "Ariete di Bronzo": { tag: "",
      arrembaggio: {
        ok: ["Rivali sulla passerella: {A} spinge l'ariete, DONG, e la passerella parte con tutti sopra.",
          "I rivali si chiudono in cucina: {A} bussa educatamente con l'ariete ed escono a mani alzate."],
        perde: ["{A} prende troppa rincorsa: l'ariete sfonda il parapetto e il bronzo va a fondo dritto."],
        ferito: ["L'ariete sbaraglia i rivali, ma il contraccolpo fa tremare {A} come un budino."],
        male: ["{A} non riesce a frenare l'ariete: insieme fanno un volo e atterrano su una chiatta di turisti."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli fa TOC sul sedere con l'ariete, e lui schizza via come un razzo.",
          "{A} appende l'ariete a due corde e dondola: il mostro vuole salirci, e molla la nave."],
        perde: ["Il mostro crede l'ariete un montone vero, lo adotta e se lo porta giù: {A} non discute."],
        ferito: ["L'ariete caccia il mostro, ma per il rinculo {A} cade di sedere: ora cammina a gambe larghe."],
        male: ["L'ariete rimbalza sul mostro e torna indietro con {A} a cavallo: galoppata fino a una spiaggia."]
      } },
    "Tromba che Fa Tremare le Vele": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} dà un PEPEEE, le vele si gonfiano e li scaraventano tutti in acqua.",
          "{A} suona la sveglia militare: i rivali scattano sull'attenti e marciano dritti giù dalla passerella."],
        perde: ["{A} soffia così forte che la tromba parte di mano, fa un arco e si tuffa in mare."],
        ferito: ["La tromba caccia i rivali, ma a {A} restano le guance gonfie da criceto per un bel po'."],
        male: ["Il suono arriva fino a una banda di paese: rapida audizione, e {A} parte con loro in corriera."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} suona la tromba, PEEE, e lui molla per tapparsi le orecchie.",
          "{A} suona una serenata: il mostro, romantico, chiude gli occhi e molla la nave per ballare un lento."],
        perde: ["Il mostro vuole suonare anche lui: sfila la tromba a {A} e va a esercitarsi sul fondo."],
        ferito: ["Il mostro molla, ma prima soffia nella tromba: a {A} arriva un colpo d'aria negli occhi."],
        male: ["La banda del mostro ha un posto libero: {A} va a suonare sul suo scoglio, con pubblico di granchi."]
      } },
    "Palla di Cannone da un Quintale": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} fa rotolare la palla da un quintale, STRIKE, giù tutti come birilli.",
          "Rivali su un'asse: {A} fa cadere la palla sull'altra punta e li catapulta sulla loro nave."],
        perde: ["{A} fa rotolare la palla contro i rivali: sfonda il parapetto e finisce sul fondo del mare."],
        ferito: ["La palla travolge i rivali, ma sollevarla è costato caro: {A} cammina curvo come un gamberetto."],
        male: ["La palla rotola indietro e trascina {A} fuori bordo: un delfino offre un passaggio fino al porto."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli mette la palla tra i tentacoli, e lui molla per giocarci come una foca.",
          "{A} fa rotolare il quintale sulla punta di un tentacolo: il mostro dice «ahi» e va a farsi una tisana."],
        perde: ["Il mostro scambia la palla per una grossa oliva e la inghiotte: {A} lo saluta mentre affonda."],
        ferito: ["La palla fa mollare il mostro, ma al ritorno passa sui piedi di {A}: ora cammina come una papera."],
        male: ["Il mostro vuole giocare a bocce: porta {A} alla sua isola termale, dove nessuno ha fretta."]
      } },
    "Calamita Gigante": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: la calamita di {A} ruba fibbie e sciabole, e loro scappano coi pantaloni giù.",
          "{A} punta la calamita sui rivali: orecchini, bottoni e cucchiai volano via e il gruppo scappa a cercarli."],
        perde: ["La calamita di {A} si attacca all'ancora dei rivali e se ne parte con la loro nave. ¦ Colpo di fulmine."],
        ferito: ["La calamita strappa le sciabole ai rivali: la padella di bordo arriva in faccia a {A}. ¦ Naso piatto."],
        male: ["La calamita di {A} si aggancia a una barca di ferro e tira fino al porto di casa: si resta in ciabatte."]
      },
      mostro: {
        ok: ["Il mostro ha un vecchio bidone incastrato in bocca: {A} lo sfila con la calamita e lui molla la nave.",
          "Il mostro stringe: {A} usa la calamita per attirare tutte le pentole, che fanno baccano. Lui scappa."],
        perde: ["Il mostro indossa un anello di ferro: la calamita ci si appiccica e scende con lui, lontano da {A}."],
        ferito: ["La calamita strappa al mostro un forno che aveva inghiottito: atterra sui piedi di {A}, che saltella."],
        male: ["La calamita si aggancia a una nave da crociera e {A} la segue: piscina, buffet e niente più caccia."]
      } },
    "Vento Chiuso in un Sacco": { tag: "r",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} slaccia il sacco, e una folata li rimette di peso sulla loro nave.",
          "I rivali corrono sul ponte: {A} apre il sacco dritto su di loro, e camminano all'indietro fino in mare."],
        perde: ["{A} apre troppo il sacco contro i rivali: il vento scappa tutto e si porta via anche il sacco."],
        ferito: ["Il vento del sacco spazza via i rivali, ma a {A} resta un ciuffo dritto in testa che non scende più."],
        male: ["Il sacco si spalanca in braccio a {A}: un volo fino a un'isola di aquiloni, troppo belli da lasciare."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} soffia il vento sotto le ventose, che si staccano una per una, plop.",
          "Il mostro suda dallo sforzo di stringere: {A} gli manda un'arietta in faccia, e lui molla per godersela."],
        perde: ["Il mostro acchiappa il sacco per gonfiarsi i braccioli: {A} lo guarda allontanarsi a galla."],
        ferito: ["La folata stacca i tentacoli, poi torna indietro: {A} ingoia vento e parla a singhiozzi. ¦ Hic."],
        male: ["Il mostro tira il sacco e {A} non molla: un volo fino a un campeggio, con la tenda già montata."]
      } },
    "Spada Laser": { tag: "r",
      arrembaggio: {
        ok: ["ZUUM, la spada laser di {A} taglia le cinture dei rivali appena saliti: tutti in mutande.",
          "{A} fa roteare la spada laser nel buio: i rivali pensano a un'astronave e tornano a nuoto."],
        perde: ["{A} agita la spada laser e finiscono le pile: un rivale la butta in mare per vedere se galleggia."],
        ferito: ["La spada laser mette in fuga i rivali, poi sfiora la chioma di {A}: adesso ha un ciuffo fumante."],
        male: ["{A} taglia per sbaglio la corda della scialuppa, ci finisce dentro e va alla deriva fino a casa."]
      },
      mostro: {
        ok: ["Il mostro stringe l'albero: {A} accende la spada vicino al tentacolo, lui sente caldo e molla.",
          "La spada laser di {A} ronza: il mostro pensa a una zanzara, si gratta, molla la nave e scappa."],
        perde: ["Il mostro scambia la spada laser per una lucina da notte e se la porta a letto: {A} non protesta."],
        ferito: ["La spada laser spaventa il mostro, che schizza inchiostro in faccia a {A}: due baffoni neri."],
        male: ["Il mostro, abbagliato dalla luce, posa {A} su un traghetto: ultima fermata, il portone di casa."]
      } },
    "Pozione che Addormenta": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} spruzza la pozione, sbadigliano e si addormentano in fila sul ponte.",
          "{A} offre ai rivali una tisana con dentro la pozione: bevono e dormono abbracciati ai loro cappelli."],
        perde: ["{A} inciampa mirando ai rivali: la boccetta cade in mare e adesso russano tutti i pesci."],
        ferito: ["I rivali crollano a dormire, ma {A} ne annusa un filo: un pisolino e la corda stampata sulla guancia."],
        male: ["{A} stappa la pozione controvento: un lungo sonno, e al risveglio il tesoro è già di altri."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli versa la pozione in bocca, e i tentacoli si ammosciano come pasta.",
          "{A} canta la ninna nanna e spruzza la pozione: il mostro molla e si mette il tentacolo sotto la guancia."],
        perde: ["Il mostro si addormenta stringendo la boccetta come un peluche: {A} non ha cuore di togliergliela."],
        ferito: ["Il mostro si assopisce di colpo e il tentacolo crolla addosso a {A}: una testa piatta come una focaccia."],
        male: ["Il mostro starnutisce la pozione addosso a {A}: un sonno lungo tutta l'estate, e la nave parte."]
      } },
    "Bacchetta Magica": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} agita la bacchetta e le loro spade diventano baguette. ¦ Merenda.",
          "Un colpo di bacchetta e i rivali diventano paperelle: {A} li accompagna in mare uno a uno."],
        perde: ["{A} agita la bacchetta così forte che vola in mare: un pesce la prende e diventa un elegante signore."],
        ferito: ["La bacchetta caccia i rivali, ma fa uno scoppietto di troppo: a {A} crescono orecchie da coniglio."],
        male: ["{A} si ritrova sul molo e un rivale al timone: la nave parte e non torna più. ¦ Magia."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} trasforma i suoi tentacoli in spaghetti e lui si ferma ad assaggiarli.",
          "Un tocco di bacchetta e il mostro diventa piccolo come un polpetto: {A} gli fa ciao e lo rilascia."],
        perde: ["Il mostro prende la bacchetta per uno stuzzicadenti e se la porta via: {A} rimane a guardare."],
        ferito: ["La bacchetta fa starnutire il mostro, che molla la nave: lo starnuto arriva tutto addosso a {A}."],
        male: ["La bacchetta sbaglia: {A} finisce nella cucina di casa, e per tornare a bordo non c'è magia."]
      } },
    "Scudo Infrangibile": { tag: "",
      arrembaggio: {
        ok: ["Le sciabole dei rivali battono sullo scudo di {A} e si arricciano: tornano a casa a raddrizzarle.",
          "I rivali caricano in gruppo: {A} si ripara dietro lo scudo, ci rimbalzano e finiscono in mare a mucchio."],
        perde: ["{A} usa lo scudo come slitta contro i rivali: li travolge, ma lo scudo prosegue dritto in mare."],
        ferito: ["Lo scudo regge l'assalto, ma vibra così forte che a {A} battono i denti per un'ora."],
        male: ["I rivali spingono lo scudo con {A} dietro fin sul traghetto, che salpa verso casa. ¦ Biglietto."]
      },
      mostro: {
        ok: ["Il mostro schiaccia la nave: {A} incastra lo scudo tra due spire, e lui non riesce più a stringere.",
          "Il mostro si specchia nello scudo di {A}, si vede il muso pieno di sugo e corre a lavarsi."],
        perde: ["Il mostro si attacca allo scudo con una ventosa e se lo porta via: {A} non osa tirare di più."],
        ferito: ["Il tentacolo batte sullo scudo come su un gong: a {A} le orecchie fanno DONG fino a sera."],
        male: ["Il mostro usa lo scudo come pallina da tennis: {A} vola fino a un paesino di mare e apre un bar."]
      } },
    "Frisbee d'Acciaio": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: il frisbee di {A} taglia la corda e la vela li copre come una coperta.",
          "{A} lancia il frisbee: porta via tutti i cappelli dei rivali, che si tuffano a riprenderli."],
        perde: ["{A} lancia il frisbee ai rivali e aspetta che torni: un gabbiano lo prende al volo."],
        ferito: ["Il frisbee fa scappare i rivali, poi torna indietro: {A} lo prende con la fronte. ¦ Che presa."],
        male: ["{A} rincorre il frisbee fino a una spiaggia col torneo: si iscrive subito, e addio caccia."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} lancia il frisbee lontano e lui lo insegue come un cagnolone.",
          "{A} fa volare il frisbee sotto il naso del mostro: lui lo acchiappa e vuole giocare a passaggi."],
        perde: ["Il mostro acchiappa il frisbee e se lo mette in testa come un cappello: non lo ridà più a {A}."],
        ferito: ["Il frisbee rimbalza sui tentacoli e finisce sulla pancia di {A}, che cammina a forma di virgola."],
        male: ["Il frisbee vola lontanissimo: {A} lo insegue a nuoto fino a un campeggio e ci va a vivere."]
      } },
    "Guanto coi Tentacoli": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: il guanto di {A} acchiappa otto caviglie e li dondola fuori bordo.",
          "Col guanto {A} sfila le scarpe ai rivali: il ponte scotta e saltellano di corsa fino alla loro nave."],
        perde: ["Un rivale si divincola dal guanto di {A}, se lo porta via e gli sta a pennello."],
        ferito: ["Il guanto lega i rivali, poi si confonde e annoda le gambe a {A}, che cammina come un gambero."],
        male: ["Il guanto si aggrappa alla nave dei rivali e trascina {A} a bordo: lì c'è la sauna, e chi scende più?"]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli fa il solletico con gli otto ditini del guanto, e lui molla.",
          "Col guanto {A} fa la treccia ai tentacoli del mostro e ci mette il fiocco: lui va a farsi ammirare."],
        perde: ["Il mostro scambia il guanto per un figlio suo, lo abbraccia e se lo porta giù: {A} lo lascia fare."],
        ferito: ["Il guanto stacca i tentacoli, ma le ventose lasciano a {A} il braccio a pallini rossi."],
        male: ["Il guanto stringe la mano al mostro e non la molla: {A} li segue in laguna e ci mette su casa."]
      } },
    "Violino che Fa Ballare Tutti": { tag: "r",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} suona un tango e loro escono dalla nave ballando, in fila per due.",
          "{A} attacca una polka: i rivali lavano il ponte a ritmo, poi ringraziano e se ne vanno."],
        perde: ["I rivali ballano così tanto che urtano {A}: il violino cade in mare, tra i pesci che saltellano."],
        ferito: ["Il violino fa ballare i rivali fuori bordo, ma anche {A} non si ferma: piedi gonfi come panini."],
        male: ["La musica è così bella che {A} balla fino a un lido, entra nell'orchestra e va in tournée."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} suona un valzer e lui molla la nave per ballare a otto tentacoli.",
          "{A} suona una ninna nanna col violino: il mostro dondola, sbadiglia e lascia andare la nave."],
        perde: ["Il mostro vuole imparare: prende il violino a {A}, ringrazia con un do e sparisce sott'acqua."],
        ferito: ["Il mostro molla la nave per ballare il twist e schiaccia il piede di {A}: ora zoppica a tempo."],
        male: ["Il mostro porta {A} a suonare per i granchi sugli scogli: il bis non finisce e la nave se ne va."]
      } },
    "Cannone dei Tuoni": { tag: "r",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} fa partire il tuono, BRUUM, e tornano di corsa a ritirare il bucato.",
          "Il cannone tuona sopra i rivali, che aspettano il diluvio: {A} li guarda correre a cercare l'ombrello."],
        perde: ["{A} spara contro i rivali un tuono troppo grosso: il cannone sfonda il parapetto e va in mare."],
        ferito: ["Il tuono caccia i rivali, ma a {A} si rizzano i capelli: ora porta un riccio in testa."],
        male: ["Al tuono {A} salta oltre il bordo: un pescatore dà un passaggio fino a casa, e basta mare."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} fa tuonare il cannone, e lui, che teme i temporali, scende sul fondo.",
          "{A} spara un tuono lontano: il mostro, curioso, molla la nave per andare a vedere chi fa tanto baccano."],
        perde: ["Il mostro tappa il cannone con un tentacolo e se lo porta via: {A} non ha voglia di discutere."],
        ferito: ["Il tuono stacca il mostro, ma il rinculo infila {A} in un secchio: fondoschiena tondo come il secchio."],
        male: ["Il mostro risponde con un rutto ancora più forte: {A} decide di trasferirsi su un'isola silenziosa."]
      } },
    "Braccio Meccanico": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: il braccio di {A} li prende per il colletto e li stende ad asciugare.",
          "Col braccio meccanico {A} fa il solletico ai rivali, uno per volta: ridono fino a tuffarsi."],
        perde: ["Il braccio meccanico si inceppa stringendo la mano a un rivale: {A} glielo lascia, che cortesia."],
        ferito: ["Il braccio stacca i rivali dal ponte, poi si scatena e tira il naso a {A}: rosso come una ciliegia."],
        male: ["Il braccio meccanico impazzisce, posa {A} sul molo e saluta con la manina la nave che riparte."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} col braccio meccanico gli srotola i tentacoli uno per uno, con calma.",
          "Col braccio meccanico {A} gratta il mostro dove lui non arriva: molla la nave e fa le fusa."],
        perde: ["Il mostro vince a braccio di ferro e si tiene il braccio meccanico: {A} rimane a mani vuote."],
        ferito: ["Il braccio tira il tentacolo, il tentacolo tira {A}: adesso ha un braccio lungo un palmo in più."],
        male: ["Il braccio si inceppa abbracciato al mostro, con {A} in mezzo: vanno tutti a vivere in una grotta."]
      } },
    "Cannone ad Acqua": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} apre il getto, e scivolano tutti fuori come saponette.",
          "{A} mira ai cappelli dei rivali: volano in acqua e ogni pirata si tuffa dietro al suo. ¦ Puliti."],
        perde: ["Il getto spinge via i rivali, poi spinge via il cannone: {A} lo vede partire all'indietro in mare."],
        ferito: ["Il getto lava via i rivali, ma rimbalza sull'albero: a {A} entra acqua nelle orecchie, glu glu."],
        male: ["{A} si aggrappa al cannone che spara, vola fino alle terme e resta in ammollo tutto l'anno."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli spruzza le ascelle, e lui alza i tentacoli per farsi lavare.",
          "Il mostro ama solo il salato: {A} gli spruzza acqua dolce in bocca, e lui molla per sputacchiare."],
        perde: ["Il mostro si prende il cannone e ci si fa la doccia per conto suo: {A} evita di interromperlo."],
        ferito: ["Il mostro ricambia lo spruzzo: a {A} finisce in testa un'alga che il pettine non toglie."],
        male: ["Il mostro risputa il getto: {A} fa surf fino a una spiaggia e da quel giorno ci dà lezioni."]
      } },
    "Mantello che Rende Invisibili": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} sparisce nel mantello e fa solletico a tutti. Credono ai fantasmi.",
          "Sotto il mantello {A} ruba ai rivali i calzini: scappano a piedi nudi sul ponte bollente."],
        perde: ["{A} appoggia il mantello per contare i rivali in fuga: ora non lo trova più, è invisibile."],
        ferito: ["Il mantello nasconde {A}: i rivali non vedono nessuno e pestano proprio i suoi piedi."],
        male: ["{A} si appisola sotto il mantello su un'isola: nessuno vede niente, e la nave riparte senza."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} copre la nave col mantello e lui resta a tastare l'aria, poi se ne va.",
          "Il mantello rende {A} invisibile: il mostro sente «bu!» all'orecchio, salta per aria e molla."],
        perde: ["{A} avvolge il mostro nel mantello: lui diventa invisibile e se lo porta via, contentissimo."],
        ferito: ["Invisibile, {A} striscia sotto il mostro, che si siede proprio lì: schiena piatta come una frittella."],
        male: ["Col mantello addosso {A} finisce tra le valigie di un traghetto, che va dritto a casa."]
      } },
    "Spada che Combatte da Sola": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: la spada parte da sola e taglia tutte le cinture, mentre {A} fa merenda.",
          "La spada insegue i rivali e fa saltare i bottoni uno a uno: {A} li raccoglie, loro scappano in mutande."],
        perde: ["La spada insegue l'ultimo rivale fino alla sua nave e resta là a lavorare: {A} le fa ciao."],
        ferito: ["La spada manda via i rivali, poi si esalta e fa a {A} un taglio di capelli a scacchi."],
        male: ["La spada vuole comandare e mette {A} su una nave da crociera: buffet ogni giorno, addio caccia."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: la spada di {A} parte e gli gratta la testa, e lui si scioglie di gioia.",
          "La spada affetta cipolle a raffica sotto il naso del mostro: {A} lo vede piangere e mollare la nave."],
        perde: ["La spada sfida otto tentacoli insieme, si diverte un mondo e se ne va con loro: {A} saluta."],
        ferito: ["La spada libera la nave, ma al ritorno sculaccia {A} di piatto: fondoschiena a strisce."],
        male: ["La spada ordina al mostro di portare {A} in un porto pieno di tavolini: ci apre un bar e addio nave."]
      } },
    "Nunchaku": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} fa girare i nunchaku così veloci che fanno vento e volano tutti giù.",
          "{A} fa la mossa dei nunchaku con un urlo: i rivali si tolgono le scarpe e chiedono lezioni."],
        perde: ["{A} fa volare troppo i nunchaku: si attorcigliano all'albero e nessuno li tira più giù."],
        ferito: ["{A} scaccia i rivali coi nunchaku, che poi tornano sul suo ginocchio: e via a saltellare."],
        male: ["I rivali vogliono lezioni: {A} apre una palestra di nunchaku in porto e a bordo non torna."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} fa tamburo coi nunchaku sul tentacolo e lui molla per il solletico.",
          "I nunchaku di {A} girano come un frullatore: il mostro li fissa, si ipnotizza e si addormenta."],
        perde: ["Il mostro afferra i nunchaku, li usa come bacchette e va a mangiare gamberi senza {A}."],
        ferito: ["Il nunchaku rimbalza sul tentacolo molle e torna in testa a {A}: un bernoccolo doppio."],
        male: ["{A} non molla i nunchaku annodati al tentacolo: finisce nella grotta del mostro e ci mette l'amaca."]
      } },
    "Campana che Stordisce": { tag: "r",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: DONG, {A} suona la campana e girano in tondo cercando la porta.",
          "Tre rintocchi e i rivali non ricordano perché sono lì: {A} li accompagna alla passerella."],
        perde: ["{A} suona troppo forte contro i rivali: la campana si stacca dal gancio e rotola in mare, din don."],
        ferito: ["DONG, i rivali barcollano fuori bordo, ma a {A} fischiano le orecchie: risponde sempre «chi è?»."],
        male: ["{A} si stordisce con la campana, scende a cercare il pranzo e apre una trattoria sul molo."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli suona la campana nelle orecchie, e lui molla per tapparsele.",
          "DONG! Il mostro crede che sia suonata la ricreazione: {A} lo vede mollare la nave e correre via."],
        perde: ["Il mostro si mette la campana in testa come un cappellino e se ne va scampanando: {A} la lascia."],
        ferito: ["La campana fa mollare il mostro, ma {A} ci finisce sotto: esce a zigzag, col mal di mare."],
        male: ["Il mostro suona la campana più forte di tutti: {A} si trasferisce in un paese dove si parla piano."]
      } },
    "Chela d'Aragosta Gigante": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: CLAC, la chela di {A} taglia le bretelle e fuggono coi pantaloni in mano.",
          "{A} schiocca la chela davanti ai rivali: pensano a un'aragosta vendicatrice e si tuffano."],
        perde: ["La chela si chiude sul remo dei rivali e non si apre più: se ne va con loro, senza {A}."],
        ferito: ["La chela caccia i rivali, poi pizzica il sedere di {A}: per un po' si sta solo in piedi."],
        male: ["CLAC: la chela taglia la corda della scialuppa con {A} dentro, che scivola beatamente fino al porto."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} gli pizzica piano la punta di un tentacolo e lui molla con un «ahi» offeso.",
          "Il mostro vede la chela di {A}, pensa a un'aragosta di dieci metri e fila via pallido come un cencio."],
        perde: ["Il mostro vuole la chela per il suo pranzo di gala: {A} la cede, per educazione."],
        ferito: ["La chela fa mollare il mostro, la nave sobbalza e la chela stessa pizzica il naso di {A}."],
        male: ["La chela si incastra nel tentacolo e {A} non la molla: finiscono su un'isola, casa nuova per sempre."]
      } },
    "Fionda": { tag: "",
      arrembaggio: {
        ok: ["Il capo rivale si becca un nocciolo di {A} sul cappello e accusa i suoi: tornano a casa litigando.",
          "{A} spara con la fionda una polpetta nella bocca aperta del rivale che urlava: silenzio e fuga."],
        perde: ["{A} carica un sasso coi rivali addosso, l'elastico si spezza e la fionda schizza in mare."],
        ferito: ["La fionda fa scappare i rivali, ma l'elastico torna indietro e stampa a {A} un baffo rosso."],
        male: ["{A} si mira il piede per sbaglio, saltella fino al parapetto e finisce su una zattera da gelati."]
      },
      mostro: {
        ok: ["{A} gli tira con la fionda una caramella sul naso: lui la cerca con tutte le braccia e molla la nave.",
          "PLOF! Il sassolino di {A} fa cerchi lontani: il mostro, curioso, molla la nave per guardare."],
        perde: ["Ora il mostro tira conchiglie ai gabbiani tutto contento, con la fionda che era di {A}."],
        ferito: ["Il mostro molla la nave ma ricambia il colpo con un'alga in faccia a {A}: barba verde fino a sera."],
        male: ["La fionda si impiglia a una ventosa e {A} non molla l'elastico: TOING, fino a una spiaggia lontana."]
      } },
    "Remo Robusto": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} dà col remo una pacca sul sedere a ognuno, e volano tutti nella loro barca.",
          "Una gran remata di {A} e i rivali sono fradici fino alle mutande: tornano a casa a cambiarsi."],
        perde: ["Il remo spazza via i rivali, poi scivola di mano a {A} e se ne va galleggiando."],
        ferito: ["Il remo mette in fuga i rivali, ma {A} ha remato in aria con troppa foga: spalle bloccate."],
        male: ["{A} salta in una barchetta per inseguire i rivali e rema così forte che arriva a casa per cena."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli infila il remo sotto l'ascella e lo solletica, lui molla.",
          "{A} gli rema intorno piano piano, cantando: il mostro si addormenta e lascia la nave."],
        perde: ["Il mostro prende il remo per cucchiaio e ci mescola la sua zuppa di alghe: {A} non lo rivede."],
        ferito: ["Un colpo di remo sull'acqua, il mostro scappa, ma l'onda copre {A} di sale: sembra un baccalà."],
        male: ["Il mostro afferra il remo e fa lui da motore: scarica {A} in una laguna col chiosco dei panini."]
      } },
    "Secchio di Pesci Viscidi": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} rovescia il secchio, i pesci fanno da pattini e finiscono tutti in mare.",
          "{A} porge i pesci al gatto dei rivali: lui scappa col secchio, e tutti gli corrono dietro fino a casa."],
        perde: ["{A} lancia il secchio intero ai rivali: vola oltre il bordo e i pesci ringraziano."],
        ferito: ["I rivali scivolano e scappano, ma pure {A} ci pattina sopra: fondoschiena dolorante."],
        male: ["{A} scivola sul proprio secchio di pesci, finisce a mollo e un banco di tonni offre un passaggio."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} lancia pesci lontano uno a uno, e lui molla per inseguirli.",
          "{A} offre il secchio al mostro affamato: per usare tutti i tentacoli lascia andare la nave."],
        perde: ["Il mostro si mette il secchio in testa come elmo e nuota via fiero: {A} lascia fare."],
        ferito: ["Il mostro molla, ma un pesce salta su e dà una sberla di coda a {A}: guancia rossa e lucida."],
        male: ["Il mostro vuole la merenda servita: {A} va al suo scoglio col secchio e un materassino."]
      } },
    "Rete da Pesca": { tag: "",
      arrembaggio: {
        ok: ["Rivali in volo sul ponte: {A} apre la rete e li prende tutti come sardine. ¦ Freschissimi.",
          "{A} stende la rete sul ponte: i rivali ci inciampano e si annodano scarpa con scarpa."],
        perde: ["La rete si riempie di rivali che scalciano tutti insieme: scivola di mano a {A} e va a mare con loro."],
        ferito: ["La rete acchiappa i rivali e anche {A}: quando si libera, ha la faccia stampata a quadretti."],
        male: ["{A} lancia la rete sui rivali e ci resta dentro: un peschereccio tira su tutti e li porta al porto."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli butta la rete addosso, lui crede sia un'amaca e si addormenta.",
          "{A} riempie la rete di pesciolini e la cala lontano: il mostro molla la nave per la merenda."],
        perde: ["Con la rete addosso il mostro si sente elegantissimo e sfila via: {A} non ha cuore di richiederla."],
        ferito: ["Un tentacolo si impiglia e il mostro molla, ma a {A} resta un odore di pesce che non va via."],
        male: ["Il mostro tira la rete dall'altra parte: {A} vola su un peschereccio che fa rotta per casa."]
      } },
    "Mazza da Baseball": { tag: "",
      arrembaggio: {
        ok: ["I rivali lanciano scarponi salendo: {A} li ribatte fin sulla loro nave, e loro corrono a cercarli.",
          "{A} fa roteare la mazza e chiama «strike!»: i rivali escono dal campo con la coda tra le gambe."],
        perde: ["{A} fa un fuoricampo sui rivali: la mazza vola via insieme alla palla e sparisce all'orizzonte."],
        ferito: ["La mazza caccia i rivali, ma {A} ha girato a vuoto: ora ha le gambe intrecciate e la testa che gira."],
        male: ["Il colpo di mazza di {A} lancia la scialuppa come una palla, passeggero compreso, fino a casa."]
      },
      mostro: {
        ok: ["Una palla di stracci vola lontano dalla mazza di {A}: il mostro lascia la nave per riportarla.",
          "Un colpetto della mazza di {A} sul tentacolo goloso: il mostro fa «ahi!» e ritira tutto in fretta."],
        perde: ["La mazza vola in mare e il mostro se la tiene per il torneo delle meduse: {A} può solo fare il tifo."],
        ferito: ["Il mostro molla la nave, ma nel riportare la palla la lascia cadere sul piede di {A}: zoppica."],
        male: ["Il mostro vuole la rivincita: porta {A} su un atollo con le basi già segnate, e lì si gioca e basta."]
      } },
    "Cannone Spara Patate": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} spara patate nei loro stivali, non riescono a camminare e scappano a saltelli.",
          "{A} spara patate dritte nell'olio bollente: i rivali sentono il fritto e si siedono a tavola buoni."],
        perde: ["{A} carica una patata troppo grossa: il cannone si tappa, fa un gran salto e si butta in mare."],
        ferito: ["Le patate cacciano i rivali, ma una rimbalza: bernoccolo a forma di tubero sulla testa di {A}."],
        male: ["Il colpo di patate parte all'indietro: {A} vola fino a una sagra degli gnocchi e si mette a tavola."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} spara una patata bollente, e il mostro lascia la nave per palleggiarla.",
          "Dal cannone di {A} partono patatine fritte: il mostro le prende al volo e molla per cercare il sale."],
        perde: ["Il mostro infila un tentacolo nel cannone, se lo tiene come anello e saluta {A} con quello."],
        ferito: ["Il mostro scappa dalle patate, ma la fumata copre {A} di bucce fino alle ciglia."],
        male: ["Il cannone parte con {A} davanti alla bocca: atterraggio in un campo di patate, di là dal mare."]
      } },
    "Padella di Ghisa": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} fa DONG col padellone su un elmo, gli altri credono sia mezzogiorno e scappano.",
          "{A} fa saltare frittelle in padella: i rivali si siedono in fila a mangiare e dimenticano l'assalto."],
        perde: ["{A} fa un rovescio da tennista con la padella: i rivali scappano, e anche la padella, in mare."],
        ferito: ["La padella caccia i rivali, ma è ancora calda: {A} soffia sulle dita per tutta la giornata."],
        male: ["Il capo rivale assaggia la frittata e implora: {A} va a cucinare a casa sua, con ferie vere."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli fa DONG sul tentacolo, lui lo ritira soffiando e molla.",
          "{A} frigge due uova sul ponte: il mostro molla la nave e porge un tentacolo per avere il piatto."],
        perde: ["Il mostro prende la padella per specchietto e se la porta a casa: {A} la saluta con nostalgia."],
        ferito: ["Il mostro molla, ma prima schizza l'olio: {A} ha il naso a pallini fritti."],
        male: ["Il mostro adora la cucina di {A} e prende il timone con un tentacolo: destinazione, la sua trattoria."]
      } },
    "Barile che Rotola": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} dà un calcio al barile, RUTUM RUTUM, e li porta tutti giù dalla passerella.",
          "{A} si infila nel barile e rotola tra le gambe dei rivali: cadono uno sull'altro e scappano."],
        perde: ["{A} spinge il barile contro i rivali, ma quello prende la rincorsa, salta il parapetto e non torna."],
        ferito: ["Il barile spazza via i rivali, poi {A} prova a salirci: gira la testa e barcolla a zig zag."],
        male: ["Il barile si chiude con {A} dentro e rotola in mare: approda a una festa di paese e ci resta."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli rotola un barile di biscotti, e lui molla per aprirlo.",
          "{A} infila il barile su un tentacolo come un bracciale: il mostro se lo guarda, vanitoso, e molla."],
        perde: ["BUM BUM dal fondo del mare: il mostro usa come tamburo il barile che {A} non rivedrà."],
        ferito: ["Il barile fa il solletico al mostro, che molla: poi torna indietro e centra gli stinchi di {A}."],
        male: ["Il mostro risputa il barile, che rotola fino a una spiaggia: {A} esce e affitta un ombrellone."]
      } },
    "Sacchetto di Pepe": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} lancia il pepe, ETCIÙ, starnutiscono tutti insieme e volano in mare.",
          "I rivali assaggiano la zuppa impepata da {A}: lingue di fuori, e via a cercare acqua sulla loro nave."],
        perde: ["{A} apre il sacchetto controvento sui rivali: il vento si porta via pepe e sacchetto."],
        ferito: ["I rivali fuggono starnutendo, ma anche {A} non smette: il naso diventa rosso come un pomodoro."],
        male: ["{A} starnutisce così forte che salta il parapetto e plana su una nave di cuochi all'ora di pranzo."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli spruzza pepe sotto il naso, e lo starnuto lo lancia via.",
          "{A} sparge pepe nell'aria: il mostro si tappa il naso con tutti i tentacoli e la nave è libera."],
        perde: ["Il mostro condisce la sua zuppa, fa il bis e si porta a casa il sacchetto di {A}."],
        ferito: ["Lo starnuto del mostro libera la nave ma lascia a {A} un moccio di schiuma marina in testa."],
        male: ["ETCIÙ! Lo starnuto del mostro spedisce {A} col suo pepe fino a un'isola piena di insalate da condire."]
      } },
    "Lazo da Cowboy": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} rotea il lazo, li acchiappa tutti in un colpo e li rispedisce legati a casa.",
          "Yee-haw! {A} prende il capo rivale per una caviglia e lo porta a spasso finché chiede scusa."],
        perde: ["Il lazo acchiappa il capo rivale, che scappa di corsa con tutta la corda: {A} lascia la presa."],
        ferito: ["Il lazo cattura i rivali, ma stringe anche le caviglie di {A}: ora cammina come un pinguino."],
        male: ["{A} prende al lazo per sbaglio l'albero di una barca di passaggio: corda tesa e via, in gita."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} annoda due tentacoli col lazo, e per scioglierli il mostro lascia la nave.",
          "{A} mette il lazo al mostro e lo porta a trotto come un cavallone, ben lontano dalla nave."],
        perde: ["Il mostro si tuffa col lazo al collo come una cravatta: {A} non ha il cuore di toglierla."],
        ferito: ["Il mostro molla ma strattona il lazo: {A} fa tre giri di trottola e vede la nave girare."],
        male: ["Il mostro tira il lazo e {A} fa sci d'acqua alle sue spalle: capolinea a un rodeo in spiaggia."]
      } },
    "Ancora Tascabile": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} tira fuori di tasca l'ancora, si apre di colpo e inchioda i loro mantelli al ponte.",
          "{A} aggancia l'ancorina alla cintura del capo rivale: giù i calzoni, la banda se ne va rossa di vergogna."],
        perde: ["{A} lancia l'ancora ai rivali: piccola com'è, sorvola tutti, supera il bordo e fa «plin»."],
        ferito: ["L'ancora fa inciampare i rivali, ma si apre in tasca: {A} cammina con lo strappo sul sedere."],
        male: ["L'ancora si apre in tasca di {A} e pesa: giù nella barca del lattaio, che parte per il giro."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli aggancia l'ancorina al naso, lui starnutisce e spalanca i tentacoli.",
          "Il mostro ha un dente che balla: {A} ci lega l'ancorina e la lancia. Via il dente, lui molla grato."],
        perde: ["Il mostro si mette l'ancorina al collo come ciondolo e sfila via elegante: {A} fa i complimenti."],
        ferito: ["Il mostro molla, ma l'ancora torna in tasca di botto: {A} resta senza fiato per un pezzo."],
        male: ["Il mostro tira la catenella dell'ancora e {A} va con lui: traghetto gratis fino a un isolotto."]
      } },
    "Spada di Legno": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} batte la spada di legno sul secchio e grida «merenda!», corrono tutti in cucina.",
          "{A} lancia in mare la spada di legno: il cane del capo rivale si tuffa a prenderla e tutti lo seguono."],
        perde: ["Un rivale scambia la spada di legno per legna e la butta nel forno della cucina: {A} la saluta."],
        ferito: ["La spada di legno scaccia i rivali, ma lascia nel pollice di {A} una scheggia grande come un remo."],
        male: ["La spada di legno si spezza: {A} finisce a mollo aggrappandosi al manico e galleggia fino al bar."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli lancia la spada di legno come a un cane, e lui molla per riprenderla.",
          "Con la spada di legno {A} gli stuzzica i denti e toglie una lisca: il mostro ringrazia e molla."],
        perde: ["Il mostro prende la spada di legno per girare la sua zuppa di alghe: a {A} tocca farne a meno."],
        ferito: ["La spada di legno fa starnutire il mostro, che molla: lo starnuto spettina {A} da capo a piedi."],
        male: ["La spada di legno solletica il mostro, che ride e con un tentacolo lancia {A} su un'isoletta."]
      } },
    "Secchio d'Acqua e Sapone": { tag: "",
      arrembaggio: {
        ok: ["Un secchio rovesciato da {A} e i rivali scivolano tutti in mare, puliti come piatti.",
          "{A} insapona i rivali fino al collo: si accorgono che da mesi non si lavano e scappano felici."],
        perde: ["{A} lancia l'acqua coi rivali addosso, ma il manico sfugge e il secchio vola in mare."],
        ferito: ["Il sapone mette in fuga i rivali, ma {A} ci scivola sopra: adesso cammina come una paperella."],
        male: ["{A} scivola sulla propria schiuma, fila giù per il ponte e atterra nella lavanderia del molo."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} insapona i tentacoli, che scivolano via uno dopo l'altro.",
          "{A} gli fa uno shampoo col secchio: il mostro molla la nave per canticchiare sotto la doccia."],
        perde: ["Da sott'acqua arriva un canto: è il mostro nel bagnetto, col secchio che {A} non rivedrà."],
        ferito: ["La schiuma fa mollare il mostro, ma una bolla scoppia nell'occhio di {A}: occhiolino fisso."],
        male: ["Il mostro, pulitissimo, ringrazia: una bolla gigante porta {A} fino alla vasca di un albergo."]
      } },
    "Bolas": { tag: "",
      arrembaggio: {
        ok: ["Rivali in corsa: {A} lancia le bolas alle gambe, si annodano in tre e rotolano fuori bordo.",
          "{A} fa girare le bolas: i rivali fissano le palline, si addormentano e la corrente li porta a casa."],
        perde: ["{A} lancia le bolas, ma i rivali le saltano come una corda: le palline vanno dritte in mare."],
        ferito: ["I rivali cadono legati, ma una pallina fa un giro in più: {A} ha un bozzo sulla nuca."],
        male: ["Le bolas avvolgono {A}, che rotola come un pacco sulla barca del postino: consegna a casa."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: le bolas di {A} si annodano sul suo naso, lui incrocia gli occhi e molla.",
          "{A} fa girare le bolas sopra la testa: al mostro, a guardarle, gira tutto e molla la nave."],
        perde: ["Il mostro si mette le bolas come orecchini e va a specchiarsi sul fondo: {A} non le richiede."],
        ferito: ["Il mostro molla, ma rilancia le bolas in testa a {A}: i capelli ne escono a treccia."],
        male: ["Il mostro fa il giocoliere con le bolas, {A} vuole il finale: lo segue fino al suo circo marino."]
      } },
    "Petardi di Capodanno": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: PIM PUM PAM! {A} accende i petardi ai loro piedi, ballano fino a cadere in mare.",
          "{A} fa scoppiare petardi e grida «auguri!»: i rivali abbracciano tutti e tornano a casa a festeggiare."],
        perde: ["{A} accende tutti i petardi insieme: parte il botto, e della scorta resta solo un po' di carta."],
        ferito: ["I botti cacciano i rivali, ma {A} ha tappato un orecchio solo: ci sente a metà."],
        male: ["La miccia finisce nella barchetta dove {A} si ripara: parte come un razzo, e si va in vacanza."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} accende un petardo, lui sobbalza e molla per nascondersi.",
          "{A} fa uno spettacolo di fontane di scintille: il mostro molla la nave per fare «oooh» in prima fila."],
        perde: ["Il mostro inghiotte la scatola di petardi: BUM, ride col fumo dal naso, e {A} si ritrova senza."],
        ferito: ["Il mostro scappa, ma l'ultimo petardo fa «puf» vicino: sopracciglia di {A} da pulcino."],
        male: ["Il mostro vuole il botto a ogni compleanno e porta {A} sulla sua isola: c'è sempre una torta."]
      } },
    "Cerbottana": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: PFT! {A} spara un pisello nell'orecchio del capo, che crede a un'ape e scappa.",
          "{A} soffia palline sui nasi dei rivali: a forza di starnuti cadono dalla passerella uno a uno."],
        perde: ["{A} starnutisce proprio mentre soffia contro i rivali: la cerbottana parte dritta in mare."],
        ferito: ["I rivali scappano dalle palline, ma {A} ha soffiato tanto che ora ha le guance da criceto."],
        male: ["{A} risucchia invece di soffiare: pisello in gola, singhiozzo e gara finita. Dai rivali, un bicchier d'acqua."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli pizzica il naso con un pisello, lui starnutisce e molla tutto.",
          "{A} spara mandorle dolci dritte in bocca al mostro, che molla la nave per chiedere il bis."],
        perde: ["Il mostro ha sete: si prende la cerbottana per bere il frullato di alghe e {A} fa senza."],
        ferito: ["La pallina fa ridere il mostro che molla, ma a {A} viene un singhiozzo a colpi di cannone."],
        male: ["Che gran soffio: il mostro lo scambia per un invito e si porta a cena {A} con tutta la cerbottana."]
      } },
    "Racchetta da Tennis": { tag: "",
      arrembaggio: {
        ok: ["I rivali lanciano bombe di fango salendo: {A} le rimanda tutte al mittente con un rovescio.",
          "{A} serve arance sui rivali che salgono: quindici, trenta, quaranta, e tutti a casa."],
        perde: ["{A} fa un servizio sui rivali con troppa grinta: la racchetta segue la palla e va in mare."],
        ferito: ["La racchetta caccia i rivali, ma a {A} viene il braccio del tennista: non si gratta più la testa."],
        male: ["{A} rincorre un'ultima pallina oltre il parapetto e finisce in un circolo del tennis galleggiante."]
      },
      mostro: {
        ok: ["Il mostro adora palleggiare: {A} serve lontano, lui molla la nave per andare a fare il punto.",
          "Con le corde della racchetta {A} solletica una ventosa: il mostro ride e si sgancia tutto."],
        perde: ["Il mostro vuole fare il punto e si porta la racchetta a fondo campo, molto a fondo: {A} la perde."],
        ferito: ["Il mostro molla dopo un lungo scambio, ma la sua risposta finisce sulla fronte di {A}: bozzo tondo."],
        male: ["Il mostro lancia la palla fino a un atollo: {A} la insegue a nuoto e laggiù c'è un campo da tennis."]
      } },
    "Mazza da Golf": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} spara una raffica di palline sul ponte, ci ballano sopra e cadono in mare.",
          "Con un colpo da campione {A} fa volare in mare il cappello del capo rivale: si tuffano tutti."],
        perde: ["{A} carica un colpo grandioso contro i rivali: la mazza sfugge di mano e fa un volo in mare."],
        ferito: ["I rivali scappano dalle palline, ma {A} ha girato troppo il busto: colpo della strega."],
        male: ["{A} segue con gli occhi la pallina, cammina fuori bordo e arriva a un circolo del golf con piscina."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli manda una pallina in bocca, lui resta di stucco e molla.",
          "Il mostro stringe la nave: {A} prepara un minigolf sul ponte, e lui molla per giocare anche lui."],
        perde: ["Il mostro prende la mazza per mescolare il suo frullato di alghe: {A} fa finta di niente."],
        ferito: ["La pallina rimbalza sul testone del mostro, che molla, e torna su {A}: naso viola."],
        male: ["Il mostro ha un campo da golf sott'acqua e invita {A}: diciotto buche, nessuna fretta."]
      } },
    "Pompa Antincendio": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} apre la pompa, un fiume d'acqua li lava via tutti, saponetta compresa.",
          "{A} punta la pompa sul cappello del capo rivale: vola in mare, lui si tuffa e tutti dietro."],
        perde: ["{A} apre la pompa al massimo: il tubo si scatena come un serpente e si tuffa in mare."],
        ferito: ["La pompa lava via i rivali, ma la manichetta frusta {A} a tradimento: ginocchio viola."],
        male: ["Il getto va all'indietro: {A} vola come un tappo fino alle terme, e ordina subito un accappatoio."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli spara acqua sul naso, lui si soffia e molla la presa.",
          "{A} innaffia il mostro accaldato: lui fa le fusa, si sdraia sull'acqua e lascia la nave."],
        perde: ["Il mostro infila il tubo in bocca per la doccia e se lo porta a casa: {A} fa senza."],
        ferito: ["Il mostro molla, ma rispruzza tutto indietro: {A} ha l'acqua fin nelle ossa e starnutisce."],
        male: ["Il mostro vuole l'idromassaggio: {A} va con la pompa alla sua vasca, pagamento in conchiglie."]
      } },
    "Trappola per Topi Gigante": { tag: "",
      arrembaggio: {
        ok: ["{A} mette un formaggio sulla trappola gigante: SNAP, il capo dei rivali resta preso per la giacca.",
          "I rivali saltano a bordo proprio sulla trappola: {A} li guarda volare come tappi nella loro barca."],
        perde: ["La trappola scatta coi rivali sopra e li lancia via insieme a tutta la molla: {A} non la rivede."],
        ferito: ["La trappola ferma i rivali, ma {A} voleva riprendersi il formaggio: adesso ha il ditone a salsiccia."],
        male: ["SNAP! La trappola prende i pantaloni di {A} proprio davanti ai rivali. Che vergogna: si torna a casa."]
      },
      mostro: {
        ok: ["La trappola di {A} pizzica la punta di un tentacolo: il mostro molla la nave per soffiarci sopra.",
          "{A} mette sulla trappola una forma di formaggio: il mostro molla la nave per studiare come prenderla."],
        perde: ["Il mostro ruba il formaggio e la trappola con un colpo solo: {A} resta a bocca aperta."],
        ferito: ["La trappola scatta, il mostro scappa, ma il formaggio schizza in faccia a {A}: ora puzza di stagionato."],
        male: ["La molla scatta a vuoto e spara {A} oltre l'orizzonte: atterra in un caseificio e assaggia tutto."]
      } },
    "Alveare Pieno di Api": { tag: "",
      arrembaggio: {
        ok: ["BZZZ! {A} scoperchia l'alveare sui rivali, e le api li accompagnano fino alla loro nave.",
          "{A} offre ai rivali un cucchiaio di miele col ronzio: capiscono al volo e scappano a gambe levate."],
        perde: ["{A} lancia l'alveare sui rivali: le api decidono di andare con loro e si portano la casetta."],
        ferito: ["Le api cacciano i rivali, ma una pizzica il naso di {A}: adesso è una patata tonda."],
        male: ["Le api fanno casa nei capelli di {A}: si scende a terra e si apre un negozio di miele."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave finché {A} gli passa sotto il naso il miele: molla tutto per leccarselo.",
          "Il ronzio dell'alveare di {A} fa spavento al mostro, che non sa nemmeno cos'è un'ape: via!"],
        perde: ["Amore a prima vista tra il mostro e le api: partono insieme e {A} resta a sventolare il fazzoletto."],
        ferito: ["Il mostro molla, ma le api si posano sui capelli di {A}: cappello vivo e ronzante."],
        male: ["Lo sciame solleva {A} per la camicia e, ronzando, fa consegna su un'isola piena di fiori."]
      } },
    "Rastrello": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} li rastrella in un mucchietto come foglie e li spinge oltre il bordo.",
          "{A} pettina col rastrello la barbona del capo rivale: lui, elegantissimo, non vuole più sporcarsi."],
        perde: ["{A} pesta i denti del rastrello: il manico scatta, e l'attrezzo salta in mare da solo."],
        ferito: ["Il rastrello mette in fuga i rivali, poi {A} ci cammina sopra: STONK, il manico sul naso."],
        male: ["{A} rastrella con tanta foga che trova un biglietto del traghetto: si parte, per non sprecarlo."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli gratta la pancia col rastrello, lui chiude gli occhi e molla.",
          "{A} rastrella le alghe dalla testa del mostro: tutto lucido, lui molla la nave per specchiarsi."],
        perde: ["Il mostro si prende il rastrello per pettinarsi i baffi: {A} dovrà raccogliere le foglie a mano."],
        ferito: ["Il mostro molla, ma prima rastrella {A} per sbaglio: fondoschiena a righe."],
        male: ["Il mostro ha un giardino di alghe in disordine: porta {A} a rastrellarlo, con vitto e amaca."]
      } },
    "Sciabola Arrugginita": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} sfodera la sciabola, CRIIIK, il cigolio è così brutto che scappano con le mani su.",
          "{A} si pulisce le unghie con la sciabola arrugginita: i rivali, impressionati, chiedono scusa e vanno."],
        perde: ["{A} tira fuori la sciabola: viene via solo il manico, e la lama col fodero finisce in mare."],
        ferito: ["La ruggine spaventa i rivali, ma {A} la tocca e si ritrova con le mani arancioni fino a sera."],
        male: ["La sciabola si incastra nel parapetto e cede tutto: {A} galleggia su una tavola fino al porto."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli gratta i denti con la sciabola ruvida, lui molla col sorriso.",
          "CRIIIK: {A} sfodera la sciabola, il mostro ha i brividi come sulla lavagna e molla la presa."],
        perde: ["Il mostro prende la sciabola per grattarsi il mento e non la restituisce: {A} non protesta."],
        ferito: ["Il mostro molla al cigolio, ma a {A} restano i denti che scricchiolano."],
        male: ["Un antiquario sottomarino vede la sciabola e invita {A} alla sua bottega, tisane comprese."]
      } },
    "Cannone che Spara di Lato": { tag: "r",
      arrembaggio: {
        ok: ["Rivali davanti: {A} mira apposta a destra, il colpo parte di lato e li prende tutti a sinistra.",
          "Il cannone spara di lato e stacca l'ancora ai rivali: la loro nave scappa e {A} li vede nuotarle dietro."],
        perde: ["{A} spara ai rivali e il cannone parte di lato anche lui: oltre il parapetto, SPLASH."],
        ferito: ["Il colpo di traverso caccia i rivali, ma a {A} viene il torcicollo a forza di guardare di lato."],
        male: ["Il colpo di lato centra la scialuppa dove {A} si ripara: va via come un motoscafo, fino a casa."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} mira le nuvole e il colpo di lato gli fa il solletico sotto l'ascella.",
          "Il mostro schiva la bocca del cannone di {A}, ma il colpo parte di lato e lo becca lì: molla."],
        perde: ["Il mostro raddrizza il cannone per aiutare, poi se lo tiene per ricordo: {A} non protesta."],
        ferito: ["Il mostro molla per il botto di lato, ma il fumo arriva tutto a {A}: mezza faccia nera, mezza rosa."],
        male: ["Il colpo di lato strappa la corda di un pallone da festa: {A} ci si appende e scende al luna park."]
      } },
    "Bomba Puzzolente": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} schiaccia la bomba puzzolente, e loro si tuffano in mare a cercare aria fresca.",
          "PFFF! L'odore di uova marce fa litigare i rivali su chi è stato: se ne vanno offesi, e {A} respira."],
        perde: ["{A} lancia la bomba sui rivali con la mano sudata: scivola, rotola fuori bordo e fa bolle."],
        ferito: ["La puzza scaccia i rivali, ma resta attaccata a {A}: i gabbiani si spostano al suo passaggio."],
        male: ["La ciurma, col naso tappato, vota un cambio di capitano: {A} scende su una spiaggia ben ventilata."]
      },
      mostro: {
        ok: ["{A} lancia la bomba puzzolente: il mostro crede di essere stato lui, si vergogna e lascia la nave.",
          "La bomba di {A} fa bolle puzzolenti: il mostro, pulitissimo, molla la nave e va a cercare il sapone."],
        perde: ["Per il mostro è un profumo francese: se lo spruzza sotto le ascelle e a {A} non resta niente."],
        ferito: ["La puzza fa mollare il mostro, ma a {A} resta il naso chiuso: ora parla come col raffreddore."],
        male: ["Il mostro soffia via la puzza, e con la puzza anche {A}: volo fino a una profumeria in riva al mare."]
      } },
    "Sacco di Noci di Cocco": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} svuota il sacco, i cocchi rotolano e tutti ballano sul posto fino in mare.",
          "{A} apre i cocchi e offre il latte ai rivali: si addormentano satolli, buoni buoni, e addio assalto."],
        perde: ["{A} fa volare il sacco intero contro i rivali: va oltre il bordo e i cocchi galleggiano via."],
        ferito: ["I cocchi abbattono i rivali come birilli, ma uno rimbalza: bernoccolo peloso per {A}."],
        male: ["{A} sale sul sacco che galleggia e approda a un'isola dove offrono solo gelato al cocco."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli lancia un cocco da aprire, e per farlo lui molla la presa.",
          "{A} batte due cocchi, CLOP CLOP: il mostro crede arrivi un cavallo marino enorme e molla."],
        perde: ["Il mostro si porta sul fondo tutto il sacco per la sua merenda: {A} fa ciao ai cocchi."],
        ferito: ["Il mostro molla, ma spreme un cocco sopra {A}: capelli appiccicosi e gabbiani in coda."],
        male: ["Il mostro raccoglie sacco e {A} e li posa sulla sabbia di un'isola piena di palme: fine turno."]
      } },
    "Catena dell'Ancora": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} tira su la catena di colpo, loro inciampano in fila e volano fuori bordo.",
          "{A} fa sferragliare la catena sul ponte: i rivali credono ai fantasmi e si tuffano in coro."],
        perde: ["{A} lancia la catena contro i rivali: scivola nel mare portandosi dietro pure l'ancora."],
        ferito: ["La catena fa inciampare i rivali, ma pure {A} ci mette il piede: naso piatto a patata."],
        male: ["La catena trascina {A} fuori bordo sul materassino: la corrente va dritta a una festa sul molo."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli avvolge la catena al collo, lui la sente gelata, BRRR, e molla.",
          "{A} porge la catena al mostro: lui ci gioca al tiro alla fune con l'ancora e lascia la nave."],
        perde: ["Il mostro si mette la catena come collana da gran serata e se la porta via: {A} saluta."],
        ferito: ["Il mostro molla, ma la catena rimbalza sul piede di {A}: alluce grande come una prugna."],
        male: ["La catena lega {A} al mostro, che parte: si scende in una baia piena di pescherecci gentili."]
      } },
    "Chitarra Elettrica": { tag: "r",
      arrembaggio: {
        ok: ["{A} attacca un assolo, TRAAANG: i rivali saltano giù con le mani sulle orecchie.",
          "{A} suona un ballo lento: i rivali si mettono a coppie e ballano fino a cadere dalla passerella."],
        perde: ["{A} spacca la chitarra sul ponte: i rivali applaudono e se ne vanno, ma la chitarra è in cento pezzi."],
        ferito: ["L'assolo caccia i rivali, ma a {A} restano i capelli dritti in aria dalla scossa."],
        male: ["I rivali sono fan sfegatati e portano {A} in tournée con loro: concerti, hotel e colazione inclusa."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} suona una ninna nanna elettrica, lui si addormenta e scivola via.",
          "{A} dà una pennata assordante: il mostro, che odia il rumore, molla la nave per tapparsi le orecchie."],
        perde: ["Il mostro vuole suonare anche lui: sfila la chitarra a {A} e la porta in fondo al mare."],
        ferito: ["Il mostro scappa dall'assolo, ma {A} aveva l'amplificatore vicino: adesso sente solo «boing»."],
        male: ["Il mostro resta incantato e tiene {A} per fare musica sullo scoglio: ogni sera, con pubblico."]
      } },
    "Megafono": { tag: "r",
      arrembaggio: {
        ok: ["«La zuppa è pronta di là!» urla {A} nel megafono: i rivali corrono a casa col cucchiaio in mano.",
          "{A} fa la voce del Commodoro nel megafono: i rivali nascondono le mani e si tuffano."],
        perde: ["{A} strilla così forte sui rivali che il megafono salta di mano e finisce in mare a fare glu glu."],
        ferito: ["Il megafono fa scappare i rivali, ma a {A} resta una voce da paperella fino a domani."],
        male: ["{A} urla nel megafono «abbandonare la nave!» ai rivali, e obbediscono anche le sue gambe: splash."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli urla «la cena è in tavola!», e lui molla e corre via.",
          "{A} canta nel megafono una ninna nanna stonata: il mostro molla la nave per chiudersi le orecchie."],
        perde: ["Ora il mostro dà la sveglia ai pesci col megafono: {A} lo sente fare «prova, prova» in lontananza."],
        ferito: ["Il mostro risponde più forte: la nave è libera, ma a {A} fischiano le orecchie come un bollitore."],
        male: ["Dal megafono parte un «terra!» per sbaglio e il mostro, gentile, posa {A} sulla spiaggia più vicina."]
      } },
    "Lanterna Accecante": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} spara il raggio della lanterna nei loro occhi, vanno a tentoni e cadono in mare.",
          "{A} punta la lanterna alle spalle del capo rivale: lui vede la sua ombra gigante e scappa urlando."],
        perde: ["{A} agita la lanterna contro i rivali: il manico si stacca, e la luce fa un tuffo in mare."],
        ferito: ["La luce mette in fuga i rivali, ma {A} ci ha guardato dentro: occhi strizzati come una talpa."],
        male: ["La lanterna attira un traghetto che la scambia per il faro: {A} sale e si gode il viaggio."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli punta la luce negli occhioni, lui se li copre coi tentacoli e molla.",
          "{A} fa le ombre cinesi con la lanterna: il mostro molla la nave per indovinare se è un coniglio."],
        perde: ["Il mostro crede la lanterna una lucciola gigante e se la porta nell'abisso buio: {A} approva."],
        ferito: ["Il mostro molla, ma la sua pancia lucida rimanda il raggio: {A} vede pallini ovunque."],
        male: ["Il mostro vuole una lampada per la sua grotta e porta {A} a reggerla: ci sono stufa e tisane."]
      } },
    "Scopa del Ponte": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} dà una ramazzata al ponte e li spazza via insieme alle briciole.",
          "{A} grida «ho appena pulito!» e alza la scopa: i rivali chiedono scusa e tornano sulla loro nave."],
        perde: ["{A} agita la scopa tra i rivali: la testa di saggina vola via, e il manico la segue in mare."],
        ferito: ["La scopa caccia i rivali, ma alza un polverone: {A} starnutisce venti volte di fila."],
        male: ["I rivali vedono il ponte lucido e supplicano: {A} va a passare lo straccio da loro, con alloggio."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli passa la scopa sotto la ventosa, lui ride per il solletico e molla.",
          "{A} strofina il mostro con la scopa come un bagnetto: lui si lascia fare e molla la nave."],
        perde: ["Il mostro prende la scopa per spazzare la sua tana: {A} augura buone pulizie."],
        ferito: ["Il mostro molla, ma scuotendosi fa volare la saggina addosso a {A}: barba di paglia."],
        male: ["Il mostro ha la polvere sotto il letto: {A} sale sul tentacolo con la scopa e va a fare pulizie."]
      } },
    "Mattarello": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} alza il mattarello e urla «chi ha sporcato il ponte?», scappano tutti a casa.",
          "{A} infarina il ponte e passa il mattarello: i rivali pattinano dritti in mare uno dietro l'altro."],
        perde: ["{A} fa rotolare il mattarello tra i rivali: cadono tutti, ma quello continua fino in mare."],
        ferito: ["Il mattarello caccia i rivali, poi {A} ci mette un piede sopra: bernoccolo a uovo sulla fronte."],
        male: ["I rivali assaggiano la sfoglia e portano {A} a cucinare sulla loro nave: paga buona, ferie tante."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli massaggia i tentacoli col mattarello, e si sciolgono come burro.",
          "{A} tira la pasta e gli offre una lasagna gigante: il mostro lascia la nave per prendere il piatto."],
        perde: ["Il mostro prende il mattarello per stirarsi un tentacolo stropicciato e non lo restituisce più a {A}."],
        ferito: ["Il mattarello fa solletico e il mostro molla, ma a {A} resta il naso pieno di farina."],
        male: ["Il mostro rotola sul mattarello e schizza {A} oltre le onde, dritto nella cucina di una trattoria."]
      } },
    "Rotolo di Corda": { tag: "",
      arrembaggio: {
        ok: ["La corda tesa da {A} fa lo sgambetto ai rivali: uno sull'altro, finiscono legati come salami.",
          "{A} fa un lazo, prende il capo dei rivali per la caviglia e lo trascina sulla sua stessa nave."],
        perde: ["{A} lancia la corda sui rivali e dimentica di tenerne un'estremità: il rotolo va in mare con loro."],
        ferito: ["La corda lega i rivali, ma anche il piede di {A}: saltella come un canguro per il resto del viaggio."],
        male: ["{A} fa un nodo e ci finisce dentro coi rivali: tutto il pacco sbarca su un'isola dove c'è festa."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli fa un fiocco tra due tentacoli, e lui molla per sciogliersi.",
          "{A} lancia la corda al mostro per giocare al tiro alla fune: lui molla la nave e tira forte."],
        perde: ["La corda diventa la collana più bella dei fondali: il mostro la sfoggia e {A} fa i complimenti."],
        ferito: ["La corda ferma il mostro, che molla, ma strisciando lascia a {A} il palmo rosso e caldo."],
        male: ["Il mostro crede che la corda sia un guinzaglio e porta {A} a spasso fino a una baia tranquilla."]
      } },
    "Pala per Scavare": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} li solleva con la pala come pagnotte e li inforna nella loro barca.",
          "{A} spala sabbia sul ponte: i rivali la credono la spiaggia, si stendono al sole e dormono."],
        perde: ["{A} vibra un colpo di pala sul ponte: si incastra tra due assi, poi salta dritta in mare."],
        ferito: ["La pala caccia i rivali, ma il manico torna indietro: {A} ha un bozzo in mezzo alla fronte."],
        male: ["{A} spala con troppa foga, scavalca il bordo e finisce su una chiatta per la gara dei castelli."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} stacca le ventose con la pala una per una, finché molla.",
          "{A} fa al mostro un impacco di sabbia calda, a palate: lui sbadiglia e scivola via."],
        perde: ["Il mostro prende la pala per scavarsi un letto sul fondale: {A} augura la buonanotte."],
        ferito: ["Il mostro molla, ma prima dà un colpetto alla pala: {A} sente le campane per un pezzo."],
        male: ["Il mostro carica {A} sulla pala e scarica con delicatezza su un'isola piena di ombrelloni."]
      } },
    "Crema Solare Scivolosa": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} spalma la crema sul ponte, e pattinano in fila fino al bordo opposto.",
          "I rivali provano ad acchiappare {A}: con la crema addosso sguscia via, e si abbracciano tra loro."],
        perde: ["{A} fa scivolare i rivali, ma il tubetto schizza di mano e, plop, va a nuotare anche lui."],
        ferito: ["I rivali scivolano fuori bordo, ma {A} scivola pure: naso contro l'albero, rosso come un'aragosta."],
        male: ["{A} scivola sulla propria crema fino a una spiaggia: si stende sotto l'ombrellone e chi si alza più?"]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} spalma la crema sulle ventose, che non attaccano più e mollano.",
          "Il mostro ha le spalle rosse: {A} gliele spalma di crema, e lui molla la nave per girarsi dall'altra parte."],
        perde: ["Il mostro molla la nave ma si porta il tubetto in vacanza: {A} lo guarda partire."],
        ferito: ["La crema fa scivolare via i tentacoli, ma per {A} non ne resta: spalle color pomodoro."],
        male: ["{A} schizza via dalla stretta unta come un nocciolo, atterra su un lido e ci resta tutta l'estate."]
      } },
    "Gomitolo Gigante": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} fa rotolare il gomitolo e li avvolge come tanti salami di lana.",
          "Il gomitolo di {A} finisce in mezzo ai rivali: inciampano tutti e il filo li porta fuori bordo."],
        perde: ["Il gomitolo di {A} rotola in mare srotolandosi: ora c'è un filo fino all'orizzonte e basta."],
        ferito: ["Il gomitolo lega i rivali, ma anche le caviglie di {A}: cammina come un pinguino tutto il giorno."],
        male: ["Il gomitolo rotola giù dal ponte e {A} lo insegue fino dalla nonna: ci va ad abitare."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} butta il gomitolo e lui lascia la nave per giocarci come un gattone.",
          "{A} lancia il filo e il mostro si annoda i tentacoli da solo: per slegarsi molla la nave."],
        perde: ["Il mostro si porta il gomitolo nella tana per farsi una sciarpa a otto maniche: {A} fa ciao."],
        ferito: ["Il mostro tira il filo e {A} gira come una trottola: adesso vede due orizzonti."],
        male: ["Il mostro fa a maglia una coperta col gomitolo e ci mette sotto {A}: un sonno lungo un inverno."]
      } },
    "Estintore": { tag: "r",
      arrembaggio: {
        ok: ["{A} copre i rivali di schiuma: sembrano pupazzi di neve e tornano a casa a scongelarsi.",
          "PSSS! {A} spara schiuma sotto gli stivali dei rivali: scivolano in mare a due a due."],
        perde: ["{A} svuota l'estintore sui rivali e lo lancia in aria per la gioia: plop, finisce tra le onde."],
        ferito: ["La schiuma caccia i rivali, ma il vento la rimanda indietro: a {A} resta una nuvola in testa."],
        male: ["L'estintore spinge {A} come un razzo fino a un parco acquatico: con tutti quegli scivoli, si resta."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli copre il muso di schiuma, e lui va a farsi la barba altrove.",
          "Il mostro ha mangiato peperoncino: {A} gli spegne la lingua con l'estintore, e lui molla riconoscente."],
        perde: ["Il mostro afferra l'estintore per giocare a spruzzarsi e se lo porta giù: {A} alza le spalle."],
        ferito: ["La schiuma fa mollare il mostro, che starnutisce bolle: {A} ne ingoia una e ha il singhiozzo."],
        male: ["Il mostro porta {A} a riva davanti a una pizzeria: si ordina, e di salpare non si parla più."]
      } },
    "Guantoni da Pugile": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} alza i guantoni con aria da campione. Si tuffano senza provare.",
          "{A} saltella coi guantoni e solletica i nasi dei rivali: ridono, inciampano e finiscono in acqua."],
        perde: ["Un rivale chiede di provare i guantoni e si butta in mare senza toglierli: {A} li saluta."],
        ferito: ["Coi guantoni {A} manda via i rivali, poi prova a grattarsi il naso: ora è un peperone."],
        male: ["{A} coi guantoni sale sul molo per un incontro vero: c'è un ingaggio, e la nave parte senza."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} fa il solletico coi guantoni sotto le ventose e lui molla a risate.",
          "{A} saltella coi guantoni come sul ring: il mostro pensa a una sfida, si spaventa e molla la nave."],
        perde: ["Il mostro infila i guantoni su due tentacoli e va a fare allenamento, senza ridarli a {A}."],
        ferito: ["{A} tira un guantone sul tentacolo di gomma, che rimbalza dritto sul suo mento."],
        male: ["Il mostro adora la boxe: {A} accetta di insegnargliela sul fondale e non risale più."]
      } },
    "Mazza da Hockey": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} spara le loro ciabatte in mare con la mazza, e si tuffano a riprenderle.",
          "{A} tira una patata tra i piedi dei rivali: cadono a catena, e l'ultimo rotola in mare."],
        perde: ["{A} rotea la mazza per spaventare i rivali: si incastra in cima all'albero e nessuno sale a prenderla."],
        ferito: ["La mazza caccia i rivali, ma la pallina rimbalza sulla campana e torna: bernoccolo in fronte a {A}."],
        male: ["{A} carica i rivali in scivolata, vola sul gommone di un bagnino e va al lido per tutta l'estate."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli aggancia un tentacolo con la curva della mazza e lo sposta.",
          "{A} palleggia un'arancia con la mazza: il mostro vuole giocare, molla la nave e si mette in porta."],
        perde: ["Il mostro molla, ma si tiene la mazza per girare la sua zuppa di alghe: {A} non la richiede."],
        ferito: ["Un colpetto e il mostro molla, ma la mazza rimbalza sulla ventosa: a {A} trema il braccio."],
        male: ["Il mostro para il tiro e rilancia {A} in uno stadio sul porto: firma con la squadra e non riparte."]
      } },
    "Palle di Neve": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} li bombarda di palle di neve e scappano a cercare la sciarpa.",
          "Una palla di neve nel colletto del capo rivale: urla, saltella e finisce in mare. {A} gongola."],
        perde: ["Il sole scioglie le palle di neve di {A}: resta solo una pozzanghera, e i rivali ci scivolano."],
        ferito: ["Le palle di neve cacciano i rivali, ma una torna su {A}: naso rosso e un fiume di starnuti."],
        male: ["Sulla neve {A} scivola giù dalla nave fino a una baita: cioccolata, coperta, e chi si muove?"]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} gli mette una palla di neve sotto la ventosa e lui ritira il tentacolo.",
          "Il mostro ha caldo: {A} gli lancia una palla di neve in bocca, e lui molla per godersela."],
        perde: ["Il mostro, goloso di granite, ingoia tutte le palle di neve: {A} rimane con le mani fredde."],
        ferito: ["Le palle di neve fanno arretrare il mostro, ma le dita di {A} diventano dure come bastoncini."],
        male: ["Il mostro vuole palle di neve ogni giorno: assume {A} per servire granite sul fondale. ¦ Che carriera."]
      } },
    "Cartone di Uova": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} rompe uova sotto i loro stivali, e ballano la frittata fino in mare.",
          "Splat, splat: {A} centra le teste dei rivali con le uova, e corrono a lavarsi i capelli."],
        perde: ["{A} inciampa mentre mira ai rivali: il cartone vola in mare, e la colazione è rimandata."],
        ferito: ["Le uova cacciano i rivali, ma una era vecchia: {A} si porta addosso un odorino terribile."],
        male: ["{A} scivola su un tuorlo fino a riva e si mette ad allevare galline. ¦ Uova fresche."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli tira le uova in bocca, e lui molla per farsi la frittata.",
          "{A} dipinge due facce sulle uova e fa il teatrino: il mostro molla la nave per vedere il finale."],
        perde: ["Il mostro molla la nave e si mette a covare il cartone: {A} non ha cuore di disturbare."],
        ferito: ["Il mostro scrolla i tentacoli pieni di uova: a {A} resta un tuorlo in testa come un berretto."],
        male: ["Il mostro posa {A} davanti a un chiosco di frittelle: c'è bisogno di una mano, e a bordo non si torna."]
      } },
    "Sgabello": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} sale sullo sgabello e urla ordini da così in alto che scappano.",
          "{A} fa lo sgambetto ai rivali con lo sgabello: cadono uno sull'altro come birilli fino in mare."],
        perde: ["Un rivale stanco si siede sullo sgabello di {A} e non si alza più: se lo porta via con sé."],
        ferito: ["Lo sgabello caccia i rivali, poi si rovescia sotto {A}: fondoschiena a chiazze blu."],
        male: ["I rivali offrono un caffè: {A} si siede sullo sgabello a chiacchierare mentre la nave se ne va."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} punta le gambe dello sgabello come un domatore e lui molla stupito.",
          "{A} sale sullo sgabello e fa il solletico al mostro sotto il mento: lui ride e molla la nave."],
        perde: ["Il mostro prova lo sgabello, lo trova comodo e se lo porta sul fondo: {A} non protesta."],
        ferito: ["Il mostro tira lo sgabello mentre {A} ci sta sopra: tonfo, e un bernoccolo sulla nuca."],
        male: ["Il mostro posa lo sgabello con {A} sopra in cima al faro: che vista, di scendere non se ne parla."]
      } },
    "Chiave Inglese": { tag: "",
      arrembaggio: {
        ok: ["I rivali arrivano sulla passerella: {A} la svita con la chiave, e finiscono in mare tutti insieme.",
          "Con la chiave {A} aggancia i lacci di due rivali: tirano, cadono e litigano tra loro."],
        perde: ["{A} fa roteare la chiave contro i rivali, ma la presa scivola: plonf, va dritta sul fondo."],
        ferito: ["I rivali scappano, ma {A} si stringe il naso nella chiave per sbaglio: rosso e un po' storto."],
        male: ["{A} svita il gancio sbagliato, parte con la scialuppa e finisce a riparare bici in un'officina."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} annoda due tentacoli con la chiave, e lui molla per sbrogliarsi.",
          "Il mostro ha un dente che balla: {A} lo stringe con la chiave, e lui, sollevato, lascia andare la nave."],
        perde: ["Il mostro molla e si porta via la chiave per riparare lo scoglio: {A} la sta ancora aspettando."],
        ferito: ["La chiave scappa dalle ventose e torna sul mento di {A}: un bernoccolo blu come un mirtillo."],
        male: ["Il mostro porta {A} nel suo studio da dentista per mostri: lavoro fisso e tante dentiere."]
      } },
    "Gallina Arrabbiata": { tag: "r",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} libera la gallina, che li insegue a beccate sui polpacci. Si tuffano.",
          "La gallina si siede sul cappello del capo rivale e ci fa l'uovo: lui fugge e {A} fa la frittata."],
        perde: ["La gallina di {A} cambia bersaglio e insegue i rivali fino alla loro nave, dove si trova bene."],
        ferito: ["La gallina caccia i rivali, poi ce l'ha con {A}: beccate sulle caviglie tutto il pomeriggio."],
        male: ["La gallina caccia {A} dalla nave fino a un pollaio sulla costa: uova fresche e niente più mare."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} gli mette in faccia la gallina infuriata e lui molla coprendosi gli occhi.",
          "La gallina di {A} scambia un tentacolo per un verme gigante: becca, il mostro strilla e molla."],
        perde: ["Il mostro e la gallina si guardano negli occhi: amicizia. Se ne vanno insieme, senza {A}."],
        ferito: ["La gallina caccia il mostro e poi fa l'uovo nei capelli di {A}: ci cova fino a domani."],
        male: ["La gallina monta un gran putiferio e {A} salta in barca per salvarsi: la corrente porta a casa."]
      } },
    "Pennello da Imbianchino": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} gli pittura gli occhiali di giallo, e si scontrano tra loro.",
          "{A} dà una mano di vernice fresca al ponte: gli stivali dei rivali restano incollati. ¦ Asciuga bene."],
        perde: ["{A} lancia il pennello al rivale più grosso: quello lo prende e se ne va a pitturare la sua nave."],
        ferito: ["La vernice ferma i rivali, ma {A} ci intinge i capelli: un ciuffo blu per un mese."],
        male: ["{A} ritrae i rivali sulla vela così bene che apre uno studio in città e lascia la nave."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli disegna due baffi sul muso, e lui corre a specchiarsi.",
          "{A} pittura un pesce enorme sulla vela: il mostro molla la nave per abbracciare la cena."],
        perde: ["Il mostro molla, prende il pennello e si mette a ritoccare il tramonto: {A} non lo disturba."],
        ferito: ["Il mostro scrolla i tentacoli dipinti e schizza {A} di pallini verdi che non vanno via."],
        male: ["Il mostro si piace in rosa e porta {A} sul suo scoglio: un ritocco ogni mattina, a vita."]
      } },
    "Buccia di Banana": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} posa la buccia e il primo scivola, travolge gli altri e via in mare.",
          "{A} lancia la buccia sotto i piedi del capo rivale: piroetta, tuffo e tutti a pescare il cappello."],
        perde: ["Il capo rivale pesta la buccia di {A} e scivola fino in mare, portandosela sotto la scarpa."],
        ferito: ["La buccia stende i rivali e poi anche {A}: fondoschiena dolorante per tutto il giorno."],
        male: ["{A} scivola sulla buccia fino a un fruttivendolo in porto e apre una bancarella di banane."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} infila la buccia sotto un tentacolo, che scivola e molla la presa.",
          "Il mostro addenta la buccia tesa da {A}, fa una smorfia e molla la nave per sputarla lontano."],
        perde: ["Il mostro si mette la buccia in testa come un cappellino e si allontana, fiero, senza ridarla a {A}."],
        ferito: ["Il mostro scivola sulla buccia e fa un'onda: {A} beve mezzo mare e tossisce alghe."],
        male: ["La buccia fa scivolare {A} dal tentacolo su un traghetto in gita: il giro del mondo dura anni."]
      } },
    "Stecca da Biliardo": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} colpisce un'anguria con la stecca, e li centra tutti come birilli.",
          "{A} infila la stecca tra le gambe dei rivali: uno dopo l'altro fanno il tuffo."],
        perde: ["{A} tira da campione contro i rivali: la stecca segue la palla e finisce in mare."],
        ferito: ["{A} colpisce un cocco che fa sponda sui rivali e torna: bozzo in fronte, tondo come la palla otto."],
        male: ["{A} spinge la scialuppa con la stecca fino a un bar col tavolo verde: e chi riparte più? ¦ Buca."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli punzecchia l'ascella con la punta, e lui molla ridendo.",
          "Con un colpo preciso {A} manda un cocco in bocca al mostro, che molla la nave per masticarlo."],
        perde: ["Il mostro molla e si tiene la stecca per grattarsi la schiena dove non arriva: {A} gliela lascia."],
        ferito: ["La stecca si piega sul tentacolo e scatta: a {A} resta il naso segnato di gessetto blu."],
        male: ["Il mostro vuole la rivincita: {A} finisce nella sua baia, e le partite non finiscono più."]
      } },
    "Vasetto di Miele": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} versa il miele sul ponte e restano incollati per le scarpe.",
          "{A} spalma il miele sul cappello del capo rivale: arrivano le api e tutta la ciurma scappa a nuoto."],
        perde: ["I rivali mollano l'arrembaggio per leccare il miele: {A} glielo lascia e loro tornano a casa."],
        ferito: ["Il miele incolla i rivali al ponte, ma anche le mani di {A}: per ore si attacca qualunque cosa."],
        male: ["Il miele incolla {A} al barile di un pasticciere, che porta tutto in bottega: ora si fanno torroni."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} gli porge il vasetto e lui molla la nave per intingerci il tentacolo.",
          "{A} spalma il miele sul tentacolo: il mostro se lo lecca tutto, soddisfatto, e sprofonda a dormire."],
        perde: ["Il mostro si porta via il vasetto intero, con la faccia da orsacchiotto: {A} fa ciao."],
        ferito: ["Il mostro molla la nave per il miele, poi si pulisce il tentacolo nei capelli di {A}."],
        male: ["Il mostro si porta a casa il vasetto, e {A} che non riesce a staccarsi: nuova vita sul fondo."]
      } },
    "Rosa con le Spine": { tag: "",
      arrembaggio: {
        ok: ["{A} fa una serenata con la rosa al capo dei rivali: lui arrossisce e ordina di andarsene.",
          "Le spine agganciano i pantaloni dei rivali: {A} tira la rosa, e finiscono uno sopra l'altro."],
        perde: ["Il capo dei rivali si innamora della rosa di {A}, la sfila e corre a chiedere la mano a qualcuno."],
        ferito: ["I rivali scappano dalle spine, ma {A} tiene la rosa tra i denti per darsi arie: labbra a salsiccia."],
        male: ["{A} regala la rosa al rivale più carino: scappano insieme a fare gelati sulla terraferma."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} gli fa annusare la rosa, e lui chiude gli occhi sognante e molla la nave.",
          "Il mostro allunga il tentacolo sulla merenda: {A} lo ferma con le spine, e lui si ritira offeso."],
        perde: ["Il mostro molla, si infila la rosa dietro l'orecchio e va a un appuntamento: {A} non la reclama."],
        ferito: ["Il mostro starnutisce sulla rosa: molla la nave, ma {A} ne esce con la testa piena di alghe."],
        male: ["Il mostro, grato, porta {A} in un giardino su un'isola: tanto da innaffiare che la nave va."]
      } },
    "Bastoncini da Sci": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} rotea i bastoncini e infilza tutti i loro cappelli come spiedini.",
          "{A} scia coi bastoncini sul ponte liscio, fa lo slalom tra i rivali e li manda in acqua."],
        perde: ["I bastoncini si incastrano tra le assi e non escono più: {A} li deve lasciare lì. ¦ Piantati."],
        ferito: ["Punzecchiati sul sedere, i rivali scappano: un bastoncino però ricade sul piede di {A}."],
        male: ["{A} prende lo slancio coi bastoncini, vola fino a una baita con la sauna e lì mette radici."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} gli pizzica le ventose coi bastoncini, una per una, e lui molla.",
          "{A} fa lo slalom sul tentacolo liscio: il mostro applaude con tutte le ventose e molla la nave."],
        perde: ["Il mostro prende i bastoncini per stecchini e si pulisce i denti: {A} non li rivuole più."],
        ferito: ["{A} scivola sul tentacolo coi bastoncini e atterra sul fondoschiena: strisce rosse."],
        male: ["Il mostro porta {A} sul suo scivolo sottomarino: si fanno discese tutta l'estate, niente tesoro."]
      } },
    "Cucchiaio di Legno": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} dà un colpo di cucchiaio sul pentolone, loro pensano sia la cena e si siedono buoni.",
          "{A} agita il cucchiaio di legno come una nonna arrabbiata: i rivali scappano in punta di piedi."],
        perde: ["Il capo rivale assaggia la minestra dal cucchiaio di {A}, poi se lo mette in tasca per ricordo."],
        ferito: ["Il cucchiaio scaccia i rivali, ma {A} l'ha preso dalla parte bollente: dito a peperone."],
        male: ["I rivali provano la minestra di {A} e la vogliono ogni giorno: si parte sulla loro nave, con le ferie."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli dà un colpetto sul tentacolo goloso, e lui lo ritira subito.",
          "{A} allunga al mostro un cucchiaio di marmellata: lui molla la nave per leccarselo tutto."],
        perde: ["Il mostro inghiotte il cucchiaio con tutta la marmellata: {A} resta con la zuppiera e basta."],
        ferito: ["Il mostro molla, ma prima spruzza zuppa su tutti: {A} ha il collo che sa di cipolla."],
        male: ["Il mostro ha fame di minestra: {A} finisce a fare il pranzo nella sua grotta, pagamento in perle."]
      } },
    "Spada di Gommapiuma": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} li colpisce con la spada morbida, ridono tanto che cadono in mare.",
          "PUF! La gommapiuma rimbalza sulla pancia del capo rivale: ride tanto che firma la pace con {A}."],
        perde: ["{A} duella coi rivali: la spada è così leggera che un colpo di vento la porta via dalle mani."],
        ferito: ["I rivali scappano ridendo, ma la spada rimbalza in faccia a {A}: naso rosso da clown."],
        male: ["I rivali portano {A} a dare lezioni di duello ai loro bambini: paga in biscotti, e si parte subito."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} lo solletica con la spada morbida, e lui molla ridendo a singhiozzi.",
          "{A} offre al mostro la spada di gommapiuma da abbracciare: lui molla la nave e se la coccola."],
        perde: ["Il mostro morde la spada, la trova gommosa e squisita e se la mangia: {A} resta col manico."],
        ferito: ["Il mostro molla, ma prima strofina la gommapiuma sulla testa di {A}: ne esce una cresta di gallo."],
        male: ["La spada galleggia e {A} ci si aggrappa mentre il mostro scuote la nave: approda a un lido con sdraio."]
      } },
    "Piumino per la Polvere": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} passa il piumino sotto i loro nasi, starnutiscono forte e cadono in mare.",
          "{A} spolvera la giacca del capo rivale: lui si vergogna della polvere e corre a fare il bagno."],
        perde: ["{A} agita il piumino sui rivali: una folata strappa le piume e resta solo il manico."],
        ferito: ["I rivali scappano dalla polvere, e {A} resta con la faccia grigia e gli starnuti a ripetizione."],
        male: ["I rivali vogliono {A} a fare le pulizie sulla loro nave: paga a settimana e domenica libera."]
      },
      mostro: {
        ok: ["Sotto le ventose c'è polvere: {A} dà una passata col piumino e il mostro molla dal ridere.",
          "{A} dà una lucidata alla testa del mostro: lui si piace tanto che molla la nave per specchiarsi."],
        perde: ["Il mostro fa starnuti a catena e le piume volano tutte: a {A} resta il bastoncino."],
        ferito: ["Il mostro molla per il solletico, ma starnutisce addosso a {A}: ciuffo pieno di schiuma."],
        male: ["Il solletico fa ridere il mostro così tanto che l'onda porta {A} fin dentro un campeggio sul mare."]
      } },
    "Spruzzino per le Piante": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} spruzza PSS PSS sui loro baffi arricciati, che si afflosciano. Scappano a rifarli.",
          "Il capo rivale è rosso dal caldo: {A} lo rinfresca, PSS PSS, e lui grato porta via tutti."],
        perde: ["Un rivale si innamora dello spruzzino per la sua pianta grassa e se lo porta via: {A} lascia fare."],
        ferito: ["Lo spruzzino mette in fuga i rivali, ma era concime: ora {A} profuma di orto."],
        male: ["Un rivale ha i gerani secchi: {A} va a spruzzarli sulla sua nave, che intanto riparte. ¦ Bei gerani."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli spruzza il naso, PSS PSS, lui si offende come un gatto e molla.",
          "Al mostro si seccano i tentacoli al sole: {A} li rinfresca uno a uno e lui molla per riposare."],
        perde: ["Il mostro prende lo spruzzino per una cannuccia: {A} lo sente fare «glu glu» sott'acqua."],
        ferito: ["Il mostro molla, ma soffia indietro tutto lo spruzzo: {A} ha la chioma a cavolfiore."],
        male: ["Il mostro vuole {A} ad annaffiare il suo orto di alghe: casetta fresca e costume da bagno."]
      } },
    "Baguette Rafferma": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} punta la baguette dura, loro la scambiano per un cannone e alzano le mani.",
          "{A} batte la baguette sui parapetti, TOC TOC: i rivali credono bussino per la cena e se ne vanno."],
        perde: ["Un gabbiano vede la baguette in mano a {A}, la ruba tra i rivali e vola via."],
        ferito: ["La baguette scaccia i rivali, ma {A} le dà un morso per festeggiare: dente che traballa."],
        male: ["{A} si appoggia alla baguette, si piega e finisce a mollo: si va a fare colazione dal fornaio in barca."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli offre la baguette, lui molla per masticarla con calma, due giorni.",
          "Con la baguette {A} fa la scarpetta dal pentolone e la lancia: il mostro molla per prenderla."],
        perde: ["Il mostro prende la baguette per bastone da passeggio e se la porta a spasso: {A} lascia fare."],
        ferito: ["Il mostro molla, ma la baguette rimbalza sulla sua pelle e torna: bernoccolo per {A}."],
        male: ["La baguette galleggia, {A} ci sta a cavallo e la corrente porta dritto a un paese col mercato."]
      } },
    "Cuscino": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} scoppia il cuscino in una nevicata di piume, starnutiscono e si tuffano.",
          "{A} sprimaccia il cuscino e lo offre al capo dei rivali stanco: si addormentano tutti sul ponte."],
        perde: ["Il cuscino di {A} finisce in mezzo alla zuffa: un rivale lo usa come salvagente e se lo porta via."],
        ferito: ["Le piume scacciano i rivali, ma {A} ne inghiotte una: adesso fa il verso del piccione."],
        male: ["{A} si appoggia al cuscino per riposare coi rivali a bordo: si risveglia in una pensione sul molo."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli infila il cuscino sotto la testa, lui sbadiglia e molla tutto.",
          "{A} dà una cuscinata sul tentacolo: il mostro risponde con un'altra e giocando molla la nave."],
        perde: ["Il mostro dorme come un sasso sul fondo, abbracciato al cuscino di {A}: meglio non svegliarlo."],
        ferito: ["Il mostro molla la nave per starnutire le piume, e uno starnuto lascia a {A} i capelli a nido."],
        male: ["Il mostro sbadiglia e il risucchio si porta {A} col cuscino: risveglio su una spiaggia tiepida."]
      } },
    "Ombrello Rotto": { tag: "",
      arrembaggio: {
        ok: ["Ai rivali che saltano su, {A} apre l'ombrello di colpo: le stecche agganciano i calzoni, e via.",
          "{A} apre l'ombrello bucato in faccia ai rivali: credono porti sfortuna e tornano sulla loro nave."],
        perde: ["{A} apre l'ombrello contro i rivali e il vento se lo porta via come un aquilone."],
        ferito: ["L'ombrello caccia i rivali, ma si richiude sul naso di {A}: color aragosta per tutto il giorno."],
        male: ["Un colpo di vento gonfia l'ombrello e porta {A} in volo fino a un paese dove piove sempre."]
      },
      mostro: {
        ok: ["Il mostro sbircia sul ponte, {A} gli apre l'ombrello davanti al muso: lui sussulta e molla tutto.",
          "Comincia a piovere e {A} ripara il mostro con l'ombrello rotto: commosso, lui lascia la nave."],
        perde: ["Ora il mostro passeggia sotto la pioggia col parasole bucato: {A} preferisce bagnarsi."],
        ferito: ["Le stecche fanno solletico, il mostro molla, ma l'acqua passa tutta dal buco sulla testa di {A}."],
        male: ["Il mostro soffia sull'ombrello come su un soffione: {A} plana dolcemente nel giardino della mamma."]
      } },
    "Fischietto": { tag: "r",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} fischia e grida «ricreazione finita!», tornano in fila sulla loro barca.",
          "{A} fischia un rigore al capo rivale: lui discute, si offende e se ne va con tutta la squadra."],
        perde: ["{A} soffia così forte che il fischietto parte di bocca e fa un tuffo in mare."],
        ferito: ["Il fischio caccia i rivali, ma {A} ha finito il fiato: faccia viola e voce da topolino."],
        male: ["Al fischio arriva un traghetto che crede sia la fermata: {A} sale per non fare brutta figura."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} fischia, lui si mette sull'attenti come un cane e molla.",
          "{A} fischia e mostra il cartellino rosso: il mostro esce dal campo a testa bassa, verso il largo."],
        perde: ["Il mostro vuole fischiare anche lui, ingoia il fischietto di {A} e fischia da sott'acqua."],
        ferito: ["{A} fischia tanto che le orecchie fanno «pop»: il mostro molla, ma ora è tutto ovattato."],
        male: ["Il mostro cerca un arbitro per le partite di palla-medusa: {A} accetta e va a vivere sul campo."]
      } },
    "Palloncino": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} scoppia il palloncino, PAM! i rivali lo credono un cannone e si arrendono.",
          "{A} fa squittire il palloncino davanti al capo rivale: lui ride tanto che cade dal ponte."],
        perde: ["{A} agita il palloncino contro i rivali: il filo scappa di mano e il palloncino sale in cielo."],
        ferito: ["Il palloncino scoppia sui rivali e li spaventa, ma pure {A}: singhiozzo a botti."],
        male: ["{A} si lega al palloncino per scappare dai rivali: il vento va verso un parco con lo zucchero filato."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli porge un palloncino, lui lo tiene con un tentacolo e molla il resto.",
          "{A} strofina il palloncino sul mostro, che si riempie di elettricità e si stacca per grattarsi."],
        perde: ["Il mostro si porta via il palloncino, felicissimo, e lo mostra agli altri pesci: {A} saluta."],
        ferito: ["Il mostro molla, ma prima fa scoppiare il palloncino sul naso di {A}: naso rosso, occhi sgranati."],
        male: ["Il mostro dà a {A} un palloncino più grande e lo gonfia forte: viaggio tranquillo fino a un'isola."]
      } },
    "Stuzzicadenti": { tag: "",
      arrembaggio: {
        ok: ["{A} punzecchia il sedere del capo rivale con lo stuzzicadenti: lui urla e guida la fuga di tutti.",
          "{A} buca con lo stuzzicadenti il salvagente a paperella del capo rivale: tornano tutti a casa a ripararlo."],
        perde: ["{A} incrocia lo stuzzicadenti con una sciabola rivale: cric, due pezzetti volano in mare."],
        ferito: ["I rivali scappano, ma {A} ha puntato male lo stuzzicadenti: ora ha il dito fasciato a mummia."],
        male: ["{A} brandisce lo stuzzicadenti e i rivali, inteneriti, offrono la merenda sulla loro nave: e si parte."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli toglie un'alga tra i denti, lui sospira di sollievo e molla.",
          "Una punturina di stuzzicadenti sulla ventosa: il mostro fa «ih!» e molla la nave di {A}."],
        perde: ["Il mostro inghiotte lo stuzzicadenti come un'oliva: {A} preferisce non andare a riprenderlo."],
        ferito: ["Il mostro molla per il pizzico, ma il colpo di coda lancia a {A} un polipetto che resta sul naso."],
        male: ["Il mostro ingaggia {A} per grattare dove prude, con vitto e alloggio su un atollo."]
      } },
    "Ciabatta": { tag: "",
      arrembaggio: {
        ok: ["{A} alza la ciabatta alla maniera della nonna: i rivali appena saliti se la filano senza discutere.",
          "SCIAFF sul cappello del capo rivale: la ciabatta di {A} basta, e se ne vanno offesissimi."],
        perde: ["{A} lancia la ciabatta al rivale: lui la prende al volo, se la infila e se ne va comodo."],
        ferito: ["La ciabatta mette in fuga i rivali, ma {A} resta con un piede nudo sul ponte rovente: saltella."],
        male: ["{A} rincorre la ciabatta in mare: la corrente li porta a una spiaggia con un chiosco niente male."]
      },
      mostro: {
        ok: ["Ciabattata di {A} sul tentacolo: il mostro lo ritira di corsa, come un bambino colto in cucina.",
          "{A} infila la ciabatta sulla punta di un tentacolo: il mostro molla la nave per provare a camminare."],
        perde: ["Il mostro assaggia la ciabatta, dice che sa di piedi e la mangia lo stesso: {A} fa senza."],
        ferito: ["La ciabatta fa mollare il mostro, che la rilancia: centro sulla fronte di {A}, con l'impronta."],
        male: ["La ciabatta si incastra in una ventosa, {A} la tira e vola dritto nel salotto di un pescatore."]
      } },
    "Sardina Surgelata": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} butta la sardina gelata sul ponte, ci scivolano uno dopo l'altro fino in mare.",
          "{A} infila la sardina gelata nel colletto del capo rivale: lui balla e strilla fino a casa sua."],
        perde: ["{A} brandisce la sardina tra i rivali: si scongela, guizza via dalle dita e salta in mare."],
        ferito: ["La sardina caccia i rivali, ma a tenerla in mano le dita di {A} diventano ghiaccioli."],
        male: ["Un gabbiano gigante vuole la sardina, {A} non la molla: volo fino a una pescheria con terrazza."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli appoggia la sardina gelata sulla pancia, BRRR, e molla.",
          "Il mostro ha la fronte che scotta: {A} ci posa la sardina gelata, lui ringrazia e va a letto."],
        perde: ["Il mostro scambia la sardina per un ghiacciolo al pesce e se la gusta: {A} resta a mani fredde."],
        ferito: ["Il mostro molla, ma starnutisce la sardina indietro: {A} la prende in faccia, naso gelato."],
        male: ["Il mostro tiene la sardina al fresco su un iceberg, e {A} va con lei: sdraio e coperta inclusi."]
      } },
    "Cannoncino Spara Coriandoli": { tag: "r",
      arrembaggio: {
        ok: ["PUF! {A} spara coriandoli in faccia ai rivali: credono sia Carnevale e ballano fino a casa.",
          "{A} spara coriandoli sul capo rivale e grida «promozione!»: lui corre a dirlo alla mamma."],
        perde: ["{A} carica troppi coriandoli: il cannoncino fa un salto e finisce in acqua."],
        ferito: ["I coriandoli confondono i rivali, ma {A} ne inghiotte una manciata: tosse a colori."],
        male: ["I rivali adorano i coriandoli e assumono {A} per le feste: si parte per un compleanno in spiaggia."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli spara coriandoli, lui pensa sia il suo compleanno e si commuove.",
          "Coriandoli sulla pancia: il mostro, che ha il solletico, ride tutto e molla la nave di {A}."],
        perde: ["Il mostro prende il cannoncino per le feste sul fondo: {A} fa gli auguri e basta."],
        ferito: ["Il mostro molla, ma si scrolla i coriandoli addosso a {A}: ne ha nei capelli per un mese."],
        male: ["Il mostro dà una festa sul suo scoglio e vuole {A} ai coriandoli: torta, sedia e nessuna fretta."]
      } },
    "Forchetta": { tag: "",
      arrembaggio: {
        ok: ["{A} batte la forchetta sul piatto, «a tavola!», e i rivali appena saliti si mettono in coda.",
          "{A} infilza con la forchetta la salsiccia dei rivali e la lancia lontano: tutti si tuffano a riprenderla."],
        perde: ["{A} punta la forchetta sul rivale, che la scambia per un regalo e se la mette in tasca."],
        ferito: ["La forchetta caccia i rivali, ma {A} l'ha tenuta al contrario: ora ha quattro puntini sul mento."],
        male: ["I rivali vedono la forchetta e pensano che {A} abbia fame: invito a cena sulla loro nave, e si parte."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli arrotola spaghetti sulla forchetta, lui molla per assaggiare.",
          "{A} dà un colpetto di forchetta al tentacolo: il mostro si crede cotto e molla per annusarsi."],
        perde: ["Il mostro trova nella forchetta di {A} un bel pettine, e se la tiene nel ciuffo."],
        ferito: ["La forchetta fa mollare il mostro, che schizza sugo addosso a {A}: ora ha il naso a pomodoro."],
        male: ["Il mostro aggancia {A} per il colletto con la forchetta e va a cena: c'è un posto d'onore."]
      } },
    "Sciarpa Lunghissima": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} gira in tondo con la sciarpa e li avvolge tutti in un solo fagotto di lana.",
          "La nonna disse «copriti»: {A} stende la sciarpa e i rivali ci inciampano fino in mare."],
        perde: ["{A} lancia la sciarpa ai rivali, che la prendono per regalo e se la portano via arrotolata."],
        ferito: ["La sciarpa ferma i rivali, ma si attorciglia al collo di {A}: ora si guarda solo a destra."],
        male: ["{A} inciampa nella sciarpa, penzola come da una liana e atterra sul molo, proprio davanti al bus."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli avvolge la sciarpa al collo, e lui molla per il calduccio.",
          "{A} lancia un capo della sciarpa a un gabbiano che la tira: il mostro molla per inseguirlo."],
        perde: ["Il mostro freddoloso si arrotola nella sciarpa di {A} e sprofonda a fare la nanna."],
        ferito: ["Il mostro molla e si porta dietro un capo della sciarpa: {A} fa dieci giravolte. ¦ Testa che gira."],
        male: ["La sciarpa resta annodata al tentacolo e a {A}: gita guidata fino a un'isola con le terme."]
      } },
    "Tappo di Sughero": { tag: "",
      arrembaggio: {
        ok: ["I rivali puntano il loro cannone: {A} ci ficca il tappo, BOFF, e scappano neri di fuliggine.",
          "Il capo rivale si vanta a bocca spalancata: {A} ci infila il tappo, e la banda se ne va zitta."],
        perde: ["{A} lancia il tappo ai rivali: rimbalza su un naso, cade in acqua e galleggia via."],
        ferito: ["Il tappo salta sui rivali e li spaventa, poi torna indietro: {A} ha un pallino rosso sul naso."],
        male: ["{A} scivola sul tappo, finisce a mollo e galleggia fino a un lido dove servono i ghiaccioli."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli tappa lo spruzzo sulla testa, lui si gonfia, arrossisce e molla.",
          "{A} infila al mostro il tappo come naso da clown: lui si guarda, ride e lascia andare la nave."],
        perde: ["Il mostro usa il tappo per la sua vasca da bagno e si immerge: {A} augura buon bagno."],
        ferito: ["Il mostro sbuffa, molla la nave e spara il tappo nell'orecchio di {A}: sente tutto come sott'acqua."],
        male: ["Il mostro starnutisce il tappo e {A} ci vola dietro, fino a una spiaggia col chiosco."]
      } },
    "Bacchetta da Direttore d'Orchestra": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} alza la bacchetta, loro si mettono in posa da coro e scordano l'arrembaggio.",
          "{A} dirige i passi dei rivali, un due, un due: marciano a tempo fino in fondo alla passerella. Splash."],
        perde: ["{A} agita la bacchetta contro i rivali con troppo sentimento: scappa di mano e finisce in mare."],
        ferito: ["La bacchetta guida i rivali giù dalla passerella, ma a {A} viene il braccio di gomma."],
        male: ["I rivali cantano così bene che {A} parte con loro per la tournée."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} agita la bacchetta, lui dondola i tentacoli a tempo e molla.",
          "{A} dirige una ninna nanna con la bacchetta: il mostro sbadiglia, si addormenta e scivola via dalla nave."],
        perde: ["Il mostro prende la bacchetta per grattarsi l'orecchio e la tiene: {A} dirige con le dita."],
        ferito: ["Il mostro molla sul gran finale, ma un tentacolo batte il tempo sulla testa di {A}."],
        male: ["Il mostro ha un coro di balene senza direttore: {A} accetta il posto. ¦ Applausi ogni sera."]
      } },
    "Scacciamosche": { tag: "",
      arrembaggio: {
        ok: ["{A} fa SCIAC sul sedere dei rivali uno per uno: scappano strofinandosi.",
          "{A} dà una scacciata sul cappello del capo rivale: parte in mare, e tutta la banda lo rincorre."],
        perde: ["{A} agita lo scacciamosche contro i rivali: il manico si stacca e la paletta vola in mare."],
        ferito: ["I rivali fuggono, ma l'ultimo SCIAC rimbalza: {A} ha una paletta stampata in fronte."],
        male: ["Il capo rivale, pieno di mosche a casa, supplica {A} di venire: c'è stipendio e la brandina."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli scaccia il moscone dal naso, e lui molla per ringraziare.",
          "SCIAC sul tentacolo: il mostro teme un insettone, molla la nave di {A} e scappa a tentacoli levati."],
        perde: ["Il mostro prende lo scacciamosche per farsi aria nei mari caldi: {A} non lo rivede più."],
        ferito: ["Il mostro molla offeso e soffia: a {A} arriva un ronzio nelle orecchie che non se ne va."],
        male: ["Uno sciac al mostro, e lui ricambia: il colpetto spedisce {A} fino a un lido con le sdraio."]
      } },
    "Bolle di Sapone": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano su, vedono le bolle di {A}, le rincorrono per scoppiarle e finiscono in mare.",
          "{A} fa bolle giganti che inghiottono i cappelli dei rivali: salgono in cielo e loro dietro."],
        perde: ["{A} soffia troppo forte sui rivali: il flacone scivola e finisce a fare bolle in mare."],
        ferito: ["Le bolle distraggono i rivali, ma una scoppia in bocca a {A}: parla facendo schiuma."],
        male: ["Una bolla gigante chiude {A} dentro e galleggia fino a una festa di compleanno: c'è la torta."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} fa bolle davanti al suo naso, e lui molla per acchiapparle.",
          "Una bolla enorme di {A} si posa sulla testa del mostro: felice del cappello, molla la nave."],
        perde: ["Glu glu: il mostro si beve il flacone come un'aranciata e a {A} resta il cerchietto."],
        ferito: ["Il mostro molla la nave, ma starnutisce una bolla gigante che chiude {A} dentro: capriole."],
        male: ["Il mostro soffia nelle bolle e {A} decolla dentro la più grossa: atterraggio al luna park."]
      } },
    "Carota": { tag: "",
      arrembaggio: {
        ok: ["La mascotte dei rivali è un coniglio: {A} agita la carota, lui salta in mare e tutti dietro.",
          "Il capo rivale ha fame: {A} gli offre la carota, lui si ricorda della dieta e se ne va a correre."],
        perde: ["{A} usa la carota come spada: un rivale la addenta, la finisce e resta il ciuffo verde."],
        ferito: ["La carota scaccia i rivali, poi per la tensione {A} la sgranocchia intera: singhiozzo."],
        male: ["{A} mostra la carota a un delfino, che offre il suo muso per un passaggio fino a un orto sul mare."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli mette la carota per naso, lui si crede un pupazzo di neve e molla.",
          "{A} solletica il mostro sotto il mento col ciuffo della carota: quello ride e molla la nave."],
        perde: ["Il mostro è a dieta: si porta via la carota e la sgranocchia sul fondo, e {A} fa senza."],
        ferito: ["Il mostro molla, ma prima mastica e risputa: {A} ha il viso a pois arancioni."],
        male: ["L'isola del mostro ha un orto di carote: {A} si ferma a coltivarlo, a zuppe e pisolini."]
      } },
    "Spazzolino da Denti": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} chiede «avete lavato i denti?», loro si vergognano e tornano a casa a farlo.",
          "{A} spazzola il dente d'oro del capo rivale fino a farlo luccicare: lui, fierissimo, se ne va."],
        perde: ["{A} agita lo spazzolino davanti ai rivali: un colpo di vento lo porta via e fa glu."],
        ferito: ["I rivali fuggono, ma {A} ha spazzolato con troppa rabbia: gengive a fragola."],
        male: ["{A} scivola sul dentifricio e va in mare: un traghetto con le cuccette offre un passaggio."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli lava un dente, lui molla per sorridere allo specchio.",
          "Il mostro ha un'alga tra i denti da giorni: {A} la toglie con lo spazzolino e lui molla felice."],
        perde: ["Il mostro, che non ne ha mai visto uno, si tiene lo spazzolino di {A}: finalmente si lava."],
        ferito: ["Il mostro molla dopo lo spazzolone, ma sputa la schiuma addosso a {A}: barba da nonno."],
        male: ["Il mostro vuole i denti puliti mattina e sera: {A} si trasferisce nella sua laguna."]
      } },
    "Aeroplanini di Carta": { tag: "",
      arrembaggio: {
        ok: ["{A} lancia aeroplanini sui cappelli dei rivali: si voltano a guardare e cadono in mare.",
          "Su ogni aeroplanino {A} scrive «pizza gratis di là»: i rivali li leggono e corrono via."],
        perde: ["{A} lancia tutto il blocco di carta sui rivali: il vento si porta gli aeroplanini e anche la scorta."],
        ferito: ["Gli aeroplanini confondono i rivali, ma uno torna indietro e si infila nell'orecchio di {A}."],
        male: ["Un aeroplanino torna con un invito a una crociera: {A} legge «pranzo compreso» e salta a bordo."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli manda un aeroplanino con scritto «sei bellissimo», e lui molla arrossendo.",
          "{A} fa volare gli aeroplanini intorno al mostro: lui li vuole acchiappare tutti e lascia la nave."],
        perde: ["Il mostro inghiotte tutta la flotta di carta e la mastica: {A} non ha nemmeno un foglio di scorta."],
        ferito: ["Il mostro gioca con gli aeroplanini e molla, ma uno bagnato si appiccica sul naso di {A}."],
        male: ["Il mostro risponde con un foglietto, «vieni a giocare»: {A} sale sul tentacolo, e ciao a tutti."]
      } },
    "Sguardo Cattivo": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} stringe gli occhi e fissa il capo, che si scusa e riaccompagna tutti a casa.",
          "{A} alza un sopracciglio solo: i rivali si ricordano di avere il fornello acceso e scappano."],
        perde: ["{A} fissa i rivali così a lungo che entra un moscerino: lo sguardo cattivo se ne va e non torna."],
        ferito: ["Lo sguardo spaventa i rivali, ma {A} ha le sopracciglia bloccate: sembra un gufo arrabbiato."],
        male: ["I rivali portano {A} a fare il buttafuori al loro locale: paga buona e sgabello comodo."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} lo fissa serio, lui arrossisce e ritira i tentacoli uno a uno.",
          "{A} fa lo sguardo da interrogazione: il mostro molla la nave e chiede di andare in bagno."],
        perde: ["Il mostro fissa {A} più forte e vince la gara: lo sguardo cattivo è passato a lui."],
        ferito: ["Il mostro molla, ma la gara di sguardi lascia a {A} un occhio strabico fino a domani."],
        male: ["Gara a chi ride per primo tra {A} e il mostro: si continua su uno scoglio, e nessuno vuole smettere."]
      } },
    "Discorso Motivazionale": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} sale su un barile e dice «credete nei sogni», si dimettono tutti per inseguirli.",
          "{A} spiega ai rivali che valgono più di così: piangono, si abbracciano e vanno a trovare la mamma."],
        perde: ["{A} legge il discorso ai rivali, il vento strappa il foglio e lo porta in mare: non c'è copia."],
        ferito: ["I rivali se ne vanno commossi, ma {A} ha urlato troppo forte: ora ha la voce da papera."],
        male: ["I rivali vogliono un discorso a ogni colazione: {A} parte con loro, brioche comprese."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli dice «tu meriti di più di una barca», lui ci pensa e molla.",
          "{A} dice al mostro che ha otto braccia di puro talento: lui, commosso, va a studiare pianoforte."],
        perde: ["{A} fa un discorso lunghissimo: il mostro si porta via il foglio per rileggerlo la sera."],
        ferito: ["Il mostro molla battendo i tentacoli: gli schizzi riempiono d'acqua le orecchie di {A}."],
        male: ["Il mostro si sente motivato e apre una scuola di nuoto: {A} va con lui a fare la segreteria."]
      } },
    "Flauto Dolce": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} suona il flauto stonatissimo, loro si tappano le orecchie e si tuffano.",
          "{A} suona la canzone della mamma del capo rivale: lui piange e ordina di tornare tutti a casa."],
        perde: ["{A} soffia nel flauto con troppa foga: parte di bocca, fa un arco e sparisce tra le onde."],
        ferito: ["Il flauto mette in fuga i rivali, ma {A} ha soffiato tanto che la testa gira."],
        male: ["I topi della stiva seguono il flauto e {A}, suonando, li porta fino a riva, dove si mette a fare concerti."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} suona come un incantatore di serpenti, i tentacoli si alzano e mollano.",
          "{A} suona una ninna nanna sbagliatissima: il mostro, gentile, finge di dormire e molla."],
        perde: ["Il mostro prende il flauto per cannuccia e si beve il mare: {A} si arrangia fischiando."],
        ferito: ["Il mostro molla, ma fischia in risposta così forte che a {A} restano le orecchie a sventola."],
        male: ["Il mostro, incantato, segue il flauto di {A}: passeggiata sul tentacolo fino a un isolotto."]
      } },
    "Calzino Bagnato": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} rotea il calzino gocciolante, SCIAFF, e l'odore li manda in mare.",
          "{A} ficca il calzino nello stivale del capo rivale: lui strilla e scappa a piedi nudi."],
        perde: ["{A} sventola il calzino sopra i rivali: si sfila e vola in mare, dritto tra i gabbiani."],
        ferito: ["I rivali fuggono dal tanfo, ma il calzino schiaffeggia {A}: naso arricciato per tutto il giorno."],
        male: ["{A} si tuffa a riprendere il calzino e risale su un traghetto per l'altra parte del mare. ¦ Si parte."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli sventola il calzino sotto il naso, e lui molla per tapparselo.",
          "Il mostro ha un tentacolo al freddo: {A} gli infila il calzino come un guanto, e lui molla commosso."],
        perde: ["Il mostro si mette il calzino di {A} come cappello e va via fiero: si chiama moda del mare."],
        ferito: ["Il calzino fa mollare il mostro, ma la spruzzata d'acqua lascia a {A} il raffreddore."],
        male: ["Il mostro annusa il calzino, starnutisce e {A} vola fino al filo dei panni di una casetta sul mare."]
      } },
    "Torta in Faccia": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} spiaccica la torta sul capo, i suoi ridono e litigano per leccarla.",
          "SPLAT! La torta di {A} tappa gli occhi al capo rivale, che marcia dritto dalla passerella in mare."],
        perde: ["{A} inciampa lanciando ai rivali: la torta finisce in mare e un pesce fa merenda."],
        ferito: ["La torta ferma i rivali, ma {A} ha leccato via troppa panna: pancia che brontola come un tamburo."],
        male: ["Un rivale pasticciere assaggia la torta e assume {A} nella sua pasticceria: si parte subito."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli lancia la torta in faccia, e lui molla per leccarsi.",
          "{A} porge la torta con una candelina: il mostro, che fa il compleanno, molla e si commuove."],
        perde: ["Torta, piatto e scatola: il mostro porta tutto alla sua festa e {A} rimane con la forchettina."],
        ferito: ["Il mostro molla, ma si scrolla la panna addosso a {A}: ora ha una parrucca di panna montata."],
        male: ["Il mostro vuole spartire la torta per bene: porta {A} al suo picnic sull'isola, che dura fino a Pasqua."]
      } },
    "Sveglia": { tag: "r",
      arrembaggio: {
        ok: ["{A} fa suonare la sveglia tra i rivali: DRIIIN, si credono in ritardo per il treno e scappano.",
          "{A} infila la sveglia nel cappello del capo rivale: lui crede di avere un grillo in testa e si tuffa."],
        perde: ["{A} lancia la sveglia ai rivali: rimbalza e va a suonare in fondo al mare."],
        ferito: ["La sveglia caccia i rivali, ma {A} la teneva contro l'orecchio: adesso fischia tutto."],
        male: ["La sveglia non suona, {A} dorme tra i rivali e si risveglia su un'isola dove si fa il pisolino."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli suona la sveglia nell'orecchio, lui si ricorda un impegno e fila.",
          "Tic tac: il mostro ascolta la sveglia di {A}, ci appoggia la guancia, si appisola e molla."],
        perde: ["Il mostro inghiotte la sveglia e se ne va facendo DRIN dalla pancia: {A} non la richiede."],
        ferito: ["La sveglia fa sbadigliare il mostro, che molla: lo sbadiglio è contagioso e {A} resta a bocca aperta."],
        male: ["Il mostro vuole farsi svegliare da {A} ogni mattina: lettino sull'isola e colazione servita."]
      } },
    "Righello": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} dà una bacchettata sul tavolo, CIAC, e loro si siedono zitti come a scuola.",
          "{A} misura i rivali sulla porta: «Troppo bassi per l'arrembaggio». Loro ci restano male e se ne vanno."],
        perde: ["{A} usa il righello come spada: CRAC, resta un pezzo da cinque centimetri e il resto è in mare."],
        ferito: ["Il righello scaccia i rivali, ma {A} l'ha tirato come una molla: dito rosso fuoco."],
        male: ["Un rivale architetto vede {A} col righello e offre un lavoro: si sbarca subito, c'è una casa da fare."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} lo misura dalla testa alla coda, lui per farsi misurare meglio molla.",
          "{A} misura il mostro e gli dice «sei cresciuto»: lui, orgogliosissimo, va a dirlo a casa."],
        perde: ["Il mostro prende il righello per segnare quanto cresce sullo stipite: {A} glielo lascia."],
        ferito: ["Il mostro molla, ma il righello schiocca indietro sul naso di {A}: riga rossa."],
        male: ["Il mostro ha un divano troppo lungo: {A} va a misurarlo e ci si addormenta sopra."]
      } },
    "Gomma da Masticare": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} spalma la gomma sulle assi, si incollano con gli stivali e restano lì a lamentarsi.",
          "{A} fa un pallone enorme: PAM! scoppia sui rivali, che si appiccicano tra loro e cadono in mare."],
        perde: ["Un rivale pesta la gomma e se la porta via sotto la suola: a {A} non resta niente da masticare."],
        ferito: ["La gomma ferma i rivali, ma il pallone scoppia in faccia a {A}: sopracciglia incollate al profumo di fragola."],
        male: ["La gomma unisce i piedi di {A} a quelli di un rivale: se ne vanno insieme sulla nave dove si mangia bene."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} incolla tra loro due ventose, e per staccarle lui lascia andare.",
          "{A} fa un pallone rosa enorme: il mostro lo crede un pesce palla innamorato e gli va dietro."],
        perde: ["Il mostro ruba la gomma, se la mastica beato e fa palloni giganti: a {A} resta la carta."],
        ferito: ["Il mostro molla, ma la gomma finisce tutta nei capelli di {A}: taglio a scodella d'emergenza."],
        male: ["La gomma attacca {A} al tentacolo: il mostro parte per il giro del mondo, finestrino compreso."]
      } },
    "Bastone da Passeggio": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} fa lo sgambetto col bastone, cadono in fila come le tessere del domino.",
          "{A} agita il bastone come i nonni e sgrida «giovanotti!»: i rivali chiedono scusa e se ne vanno."],
        perde: ["{A} punta il bastone sui rivali: uno che zoppica dice «oh, grazie» e se lo porta via."],
        ferito: ["Il bastone mette in fuga i rivali, ma {A} ci inciampa: ginocchio gonfio come una mela."],
        male: ["{A} si appoggia al bastone e casca in acqua: una nave di pensionati ha un posto libero alla tombola."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli gratta la schiena col manico, e lui si scioglie beato.",
          "{A} aggancia col manico ricurvo un tentacolo e lo sposta piano: il mostro capisce e se ne va."],
        perde: ["Anche il mostro ha mal di schiena: prende il bastone in prestito, e {A} è troppo gentile per dire no."],
        ferito: ["Il mostro molla, ma il bastone rimbalza e suona sulla zucca di {A}: bernoccolo a punta."],
        male: ["Il mostro aggancia {A} col manico ricurvo e parte per un giretto: ultima fermata, una bella baia."]
      } },
    "Yo-Yo": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} fa il «giro del mondo» con lo yo-yo, indietreggiano per guardare e cadono.",
          "{A} fa passare il filo intorno alle gambe dei rivali, poi dà uno strattone: tutti giù insieme."],
        perde: ["{A} lancia lo yo-yo tra i rivali: il filo si spezza e la rotella parte per un viaggio in mare."],
        ferito: ["I rivali scappano, ma lo yo-yo torna su con rabbia: BONK, {A} ha un bozzo sul mento."],
        male: ["{A} si avvolge nel filo e rotola su una barca da gita: si va al luna park, giostre comprese."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} fa su e giù con lo yo-yo, lui lo segue con gli occhi e si addormenta.",
          "{A} fa il trucco del cagnolino: il mostro tende un tentacolo per accarezzarlo e lascia la nave."],
        perde: ["Il mostro tira il filo e si porta giù lo yo-yo per giocarci sul fondo: {A} lo lascia fare."],
        ferito: ["Il mostro molla, ma prima intreccia il filo: {A} ha le dita legate a mazzetto."],
        male: ["Il mostro vuole imparare i trucchi: porta {A} sul suo scoglio, con lezioni di giorno e cena sempre."]
      } },
    "Cartello «Vietato Entrare»": { tag: "",
      arrembaggio: {
        ok: ["Rivali a bordo: {A} alza il cartello, loro leggono, si scusano e tornano indietro. ¦ Gente seria.",
          "{A} gira il cartello e scrive «nave già derubata»: i rivali sbuffano e provano con quella dopo."],
        perde: ["{A} agita il cartello contro i rivali: il vento lo prende come una vela e lo porta al largo."],
        ferito: ["I rivali rispettano il cartello, ma {A} lo pianta con foga su un piede: passo da pinguino."],
        male: ["Il cartello funziona anche con {A}: scende un attimo, rilegge «vietato entrare» e non risale più."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli mette il cartello sul naso, lui ci pensa e ritira i tentacoli.",
          "{A} gira il cartello e ci scrive «buffet di là»: il mostro molla la nave e corre."],
        perde: ["Il mostro si porta a casa il cartello per la porta della cameretta: {A} non dice niente."],
        ferito: ["Il mostro molla per educazione, ma il cartello rimbalza e dà una botta in testa a {A}."],
        male: ["Il mostro vuole un po' di pace: assume {A} col cartello davanti alla sua grotta. ¦ Paga in ostriche."]
      } },
    "Spaghetto Scotto": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} stende lo spaghetto molliccio per terra, ci scivolano e finiscono in mare.",
          "Il capo dei rivali ha fame: {A} gli fa dondolare lo spaghetto davanti, e lui porta tutti a pranzo."],
        perde: ["{A} agita lo spaghetto contro i rivali: si spezza in due, e tutti e due i pezzi volano in mare."],
        ferito: ["Lo spaghetto confonde i rivali, ma {A} lo succhia per abitudine e si ritrova col singhiozzo."],
        male: ["I rivali ridono tanto che portano {A} nella loro trattoria a tirare la pasta: la nave va."]
      },
      mostro: {
        ok: ["{A} fa dondolare lo spaghetto: per acchiapparlo il mostro usa tutti i tentacoli e molla la nave.",
          "{A} fa il solletico sotto la ventosa con lo spaghetto molle: il mostro ride e apre la presa."],
        perde: ["Il mostro aspira lo spaghetto in un risucchio e se ne va: {A} guarda la forchetta vuota."],
        ferito: ["Il mostro tira l'altro capo dello spaghetto, che si spezza: {A} sbatte il naso sulla pentola."],
        male: ["Il mostro adora la pasta scotta: {A} apre una trattoria nella sua grotta, e il tesoro lo cerchino altri."]
      } },
    "Rotolo di Carta Igienica": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} li avvolge come mummie e inciampano tutti uno sull'altro.",
          "{A} sventola il rotolo in faccia al capo rivale: lui si ricorda del bagno e porta via tutti."],
        perde: ["{A} srotola il rotolo sui rivali: finita la carta, in mano rimane un tubo di cartone."],
        ferito: ["Il rotolo fa inciampare i rivali, poi si attacca alla scarpa di {A}: capitombolo."],
        male: ["I rivali avvolgono {A} nella carta e spediscono il pacco a casa della mamma. ¦ Senza ritorno."]
      },
      mostro: {
        ok: ["Il mostro ha il raffreddore: {A} gli passa un foglio alla volta, e lui molla per soffiarsi il naso.",
          "{A} lancia la carta sui tentacoli: si incollano bagnati e il mostro, imbarazzato, se ne va."],
        perde: ["Il mostro si porta il rotolo nel bagno sul fondale: {A} lo guarda sparire con dignità."],
        ferito: ["La carta bagnata copre il mostro e poi la faccia di {A}: maschera di cartapesta fino a sera."],
        male: ["Il mostro incarta {A} come un regalo e lascia il pacco sul molo di casa, col fiocco."]
      } },
    "Mezzo Limone": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} spreme il limone, loro fanno smorfie a occhi chiusi e finiscono in mare.",
          "{A} succhia il limone davanti ai rivali: a tutti viene l'acquolina e corrono a casa a pranzo."],
        perde: ["{A} lancia il limone contro i rivali: rimbalza su un cappello e fa plop nell'acqua."],
        ferito: ["I rivali scappano dagli schizzi, ma uno arriva a {A}: faccia arricciata per un'ora."],
        male: ["{A} morde il limone, la faccia resta storta e va alle terme: un impacco lungo tutto l'anno."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli spreme il limone sulla lingua, e lui si arriccia e molla.",
          "{A} strofina il limone sulle ascelle puzzolenti del mostro: lui molla per annusarsi, soddisfatto."],
        perde: ["Il mostro ingoia il limone intero, fa una smorfia acida e sparisce: {A} resta senza."],
        ferito: ["Il mostro starnutisce per il succo e soffia {A} contro l'albero: un bernoccolo giallino."],
        male: ["Il mostro si innamora del limone e porta {A} a piantare un frutteto: ci vorranno vent'anni."]
      } },
    "Peluche": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: il capo vede il peluche di {A}, si commuove e li riporta tutti a casa.",
          "{A} tira il peluche in mezzo ai rivali: si litigano per abbracciarlo e cascano giù."],
        perde: ["Il capo rivale stringe il peluche al petto e non lo molla più: {A} lo lascia, che scena."],
        ferito: ["Il peluche distrae i rivali, poi uno lo tira a {A}: il bottone dell'occhio lascia il segno sul naso."],
        male: ["{A} si appisola col peluche: i rivali spingono piano la barchetta fino a un lido, casa nuova."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} gli porge il peluche, lui se lo mette in braccio e molla la nave.",
          "Il peluche di {A} squittisce schiacciato: il mostro si prende un colpo, molla e si nasconde."],
        perde: ["Il mostro adotta il peluche e lo porta a nanna sul fondale: {A} augura buonanotte."],
        ferito: ["Il mostro abbraccia il peluche e {A} insieme: si esce con le costole stropicciate."],
        male: ["Il mostro prende {A} come secondo peluche e si addormenta: un pisolino lungo una stagione."]
      } },
    "Foglia di Lattuga": { tag: "",
      arrembaggio: {
        ok: ["Un rivale a dieta salta a bordo, vede la lattuga di {A} e scoppia a piangere: tornano tutti a casa.",
          "{A} mette la foglia sotto lo stivale del primo rivale: scivola, travolge gli altri e fanno il tuffo."],
        perde: ["I rivali giocano a palla avvelenata con la foglia, che finisce in mare: {A} le fa ciao."],
        ferito: ["La lattuga scaccia i rivali, ma {A} l'ha agitata tanto che ha il torcicollo: cammina come un gufo."],
        male: ["{A} si nasconde dai rivali in un orto, tra le lattughe: ci si sta così bene che addio nave."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli porge la lattuga, e lui molla per condirsi l'insalata.",
          "Un tentacolo scotta di febbre: {A} ci avvolge la foglia fresca, e il mostro ringrazia e se ne va."],
        perde: ["Il mostro molla, si mette la foglia in testa come cappellino e se ne va: {A} non protesta."],
        ferito: ["Il mostro assaggia la lattuga, non gli piace e la sputa in faccia a {A}: guance verdi."],
        male: ["Il mostro vuole insalata ogni giorno: {A} apre un orto sulla riva e al mare non torna più."]
      } },
    "Graffetta": { tag: "",
      arrembaggio: {
        ok: ["{A} aggancia con la graffetta le giacche di due rivali: si tirano a vicenda fino in mare.",
          "{A} raddrizza la graffetta e buca il salvagente a paperella del capo rivale: tuffo e fuga generale."],
        perde: ["La graffetta di {A} cade in una fessura del ponte: nessuna lente la ritrova."],
        ferito: ["La graffetta blocca i rivali ma strappa il maglione di {A}: pancia al vento e raffreddore."],
        male: ["La Marina vede {A} infilare graffette e assume subito: scrivania, timbri e mai più mare."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} gli fa il solletico con la graffetta sotto le ventose e lui molla ridendo.",
          "Il mostro ha un sassolino tra le ventose: {A} lo toglie con la graffetta e lui molla, grato."],
        perde: ["Il mostro si mette la graffetta sul tentacolo come un braccialetto e va via, senza {A}."],
        ferito: ["La graffetta fa mollare il mostro di scatto, ma poi si impiglia nell'orecchio di {A}."],
        male: ["La graffetta aggancia {A} al tentacolo: si va in taxi fino a una baia e la nave aspetta invano."]
      } },
    "Spilla da Balia": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} unisce due giacche con la spilla, tirano in direzioni opposte e cadono.",
          "Con la spilla {A} scuce i pantaloni del capo rivale: in mutande, lui porta via tutti."],
        perde: ["I rivali credono che la spilla di {A} sia un gioiello, la arraffano e scappano tutti felici."],
        ferito: ["La spilla fa scappare i rivali, ma {A} ci si punge il dito e lo tiene alzato come un faro."],
        male: ["Un rivale sarto vede {A} con la spilla e offre la bottega: affare fatto, e il mare resta là."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli dà un pizzicotto con la spilla, e lui molla con un «ohi!».",
          "{A} fa scattare la spilla sotto il naso del mostro: lui teme le punture e molla la nave."],
        perde: ["Il mostro si appunta la spilla sulla pancia come una medaglia e se ne va: {A} fa l'applauso."],
        ferito: ["Il mostro si scuote e la spilla scatta su {A}: un puntino rosso sul naso, da pagliaccio."],
        male: ["Il mostro vuole {A} nel suo guardaroba in fondo al golfo, a chiudere vestiti con la spilla."]
      } },
    "Lecca-Lecca": { tag: "",
      arrembaggio: {
        ok: ["{A} sventola il lecca-lecca e dice che a casa loro ce ne sono mille: i rivali corrono indietro.",
          "{A} struscia il lecca-lecca sui baffi del capo rivale: lui corre a lavarsi, e la ciurma dietro."],
        perde: ["Il capo rivale se ne va col lecca-lecca in bocca: era la merenda di {A}."],
        ferito: ["Il lecca-lecca caccia i rivali appiccicando tutto, ma finisce nei capelli di {A}. ¦ Gusto fragola."],
        male: ["{A} apre un banco di lecca-lecca per i rivali in fila: affari d'oro, addio caccia al tesoro."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} gli fa dare una leccata, e lui molla la nave per leccarsi i baffi.",
          "{A} sfrega il lecca-lecca sul tentacolo: il mostro si gira a leccarsi, e la nave è libera."],
        perde: ["Il mostro si porta via il lecca-lecca nella grotta: {A} guarda sparire l'ultima merenda."],
        ferito: ["Il mostro per il lecca-lecca dà una leccata anche a {A}: capelli pettinati all'indietro."],
        male: ["Il mostro pretende un lecca-lecca al giorno: {A} apre un chiosco sullo scoglio e resta lì."]
      } },
    "Sbadiglio": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} fa un bello sbadiglio, sbadigliano tutti e si sdraiano sul ponte.",
          "Un rivale non dorme da tre notti: {A} gli sbadiglia in faccia, e lui porta tutti a nanna."],
        perde: ["{A} sbadiglia ai rivali, poi beve un caffè per sbaglio: lo sbadiglio è sparito."],
        ferito: ["I rivali vanno a dormire, ma a {A} la bocca non si chiude più: ci si riposa sopra un gabbiano."],
        male: ["{A} sbadiglia più dei rivali e si addormenta su un molo: al risveglio si compra lì una casetta."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} sbadiglia, lui ricambia, e mentre si stiracchia molla la nave.",
          "{A} fa uno sbadiglio lunghissimo: il mostro ci casca e si addormenta sulla sua coperta di alghe."],
        perde: ["Il mostro copia lo sbadiglio così bene che se lo tiene lui: {A} non riesce più a farne uno."],
        ferito: ["Il mostro sbadiglia addosso a {A}: un fiato di pesce che resta nei capelli per due giorni."],
        male: ["{A} si addormenta a metà sbadiglio: il mostro fa da culla fino a una baia, per tutto l'inverno."]
      } },
    "Applauso": { tag: "r",
      arrembaggio: {
        ok: ["I rivali saltano a bordo e {A} applaude il salto: si inchinano, lo rifanno all'indietro e se ne vanno.",
          "{A} applaude ogni salto dei rivali: fanno i tuffi sempre più belli, tutti fuori bordo."],
        perde: ["L'applauso di {A} è così lungo che le mani diventano molli: non batte più nemmeno un colpetto."],
        ferito: ["L'applauso è così forte che i rivali scappano imbarazzati, ma {A} ha le mani rosse come gamberi."],
        male: ["I rivali, lusingati, portano {A} nel loro teatro ad applaudire ogni sera: la nave parte senza."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} applaude la sua forza, lui molla per fare l'inchino e se ne va contento.",
          "{A} batte le mani a tempo: il mostro balla, scorda la nave e finisce col tentacolo sul cuore."],
        perde: ["Il mostro pretende un applauso lunghissimo: alla fine le mani di {A} non battono più."],
        ferito: ["Il mostro ricambia l'applauso con otto pacche sulla schiena: {A} cammina a punto di domanda."],
        male: ["Il mostro assume {A} per applaudire ogni sera nel suo spettacolo: posto fisso, fine caccia."]
      } },
    "Linguaccia": { tag: "",
      arrembaggio: {
        ok: ["{A} fa la linguaccia: i rivali corrono offesi sulla passerella, in troppi, e splash in mare.",
          "Il rivale più piccolo sta per piangere: {A} fa la linguaccia, lui ride, e tornano tutti a casa."],
        perde: ["{A} fa la linguaccia ai rivali, ma passa un'onda salata: la lingua si ritira e non esce più."],
        ferito: ["I rivali scappano offesi, ma {A} tiene la lingua al sole troppo a lungo: color peperone."],
        male: ["La mamma del capo rivale vede la linguaccia e porta {A} a un corso di buone maniere lungo anni."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} fa la linguaccia, lui vuole batterla con la sua e perde la presa.",
          "Il mostro è giù di corda: {A} gli fa una linguaccia con gli occhi storti, lui ride e apre i tentacoli."],
        perde: ["Il mostro impara la linguaccia e pretende i diritti: {A} promette di non farla mai più."],
        ferito: ["Il mostro risponde con una leccata enorme: a {A} resta un ciuffo dritto di bava."],
        male: ["Il mostro, offeso, scorta {A} fino a casa a scrivere «scusa» un milione di volte."]
      } },
    "Lettera di Scuse": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} legge la lettera con la voce rotta. Si scusano loro e se ne vanno.",
          "{A} legge la lettera guardando il capo rivale: lui crede sia per sé, piange e porta via tutti."],
        perde: ["Il capo rivale si soffia il naso nella lettera di {A}: ormai è un fazzoletto."],
        ferito: ["La lettera commuove i rivali, che abbracciano {A} fortissimo: costole stropicciate come carta."],
        male: ["La lettera è così bella che {A} va a casa a consegnarla: dopo l'abbraccio, niente più mare."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} legge la lettera e lui crede sia per sé. Molla e si asciuga un occhio.",
          "{A} sventola la lettera come una bandiera bianca: il mostro capisce che è pace e lascia la nave."],
        perde: ["Il mostro conserva la lettera tra i suoi ricordi, sul fondale: {A} non può più rileggerla."],
        ferito: ["Il mostro, commosso, abbraccia {A} fortissimo: ne esce una schiena a fisarmonica."],
        male: ["Il mostro invita {A} a cena per far pace: la cena dura mesi, con dolce. ¦ Scuse accettate."]
      } },
    "Nastro per Regali": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} tira il nastro, girano come trottole e finiscono in mare.",
          "Un rivale compie gli anni: {A} fa volteggiare il nastro, cantano tutti e l'assalto è finito."],
        perde: ["{A} lancia il nastro contro i rivali: se lo annodano al collo come sciarpa e se ne vanno."],
        ferito: ["Il nastro ferma i rivali, ma {A} ci si impiglia: cammina a saltelli, come una rana."],
        male: ["{A} si arrotola nel nastro, e un postino consegna il pacco a casa dei nonni. ¦ Firmare qui."]
      },
      mostro: {
        ok: ["{A} fa un bel fiocco davanti al mostro: lui vuole imparare, molla la nave e ci prova.",
          "{A} fa ballare il nastro nel vento: il mostro lo rincorre come un gattino e lascia la nave."],
        perde: ["Il mostro molla e si prende il nastro per un regalo che deve fare: {A} manda gli auguri."],
        ferito: ["Il mostro tira il nastro di colpo: {A} gira come una trottola e adesso ha il mal di mare."],
        male: ["Il mostro vuole un fiocco su ogni tentacolo: {A} scende sul fondo e apre una bottega di pacchi."]
      } },
    "Cetriolo Molle": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} agita il cetriolo molle, pensano a un serpente e si tuffano.",
          "{A} lancia il cetriolo sotto il piede del capo rivale: splat, scivolata e via in mare."],
        perde: ["Il cetriolo di {A} si spezza in due davanti ai rivali: finisce in un'insalata."],
        ferito: ["Il cetriolo molle fa scappare i rivali, poi torna come un elastico sul naso di {A}: un peperone."],
        male: ["I rivali ridono tanto del cetriolo che {A} li segue al loro circo, a fare spettacoli per sempre."]
      },
      mostro: {
        ok: ["Il mostro stringe: {A} gli mette il cetriolo molle sotto il naso e lui si ritira schifato.",
          "{A} fa dondolare il cetriolo: il mostro lo scambia per un fratellino e lascia la nave per seguirlo."],
        perde: ["Il mostro mangia il cetriolo, fa una smorfia e sprofonda: {A} non lo rivede più."],
        ferito: ["Il mostro sputa il cetriolo come un tappo: dritto in fronte a {A}, che ora ha un bernoccolo."],
        male: ["Il mostro apre una bancarella di cetrioli con {A} alla cassa: orario lungo, niente mare."]
      } },
    "Candelina di Compleanno": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} accende la candelina, attaccano a cantare e si scordano l'assalto.",
          "La fiammella sfiora i baffi del capo: lui se li copre e porta via tutti, mentre {A} se la ride."],
        perde: ["{A} mostra la candelina ai rivali: uno ci soffia sopra, la spegne e se la mette in tasca."],
        ferito: ["La candelina distrae i rivali, ma la cera cola sul naso di {A}: un nasino bianco."],
        male: ["I rivali cantano «tanti auguri» e portano {A} alla loro festa, che dura più della caccia."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} accende la candelina su una cozza, e lui molla per soffiare.",
          "È il compleanno del mostro: {A} accende la candelina, e lui molla la nave per esprimere il desiderio."],
        perde: ["Il mostro soffia così forte che la candelina vola fino all'orizzonte: {A} la saluta."],
        ferito: ["Il soffio del mostro piega la fiammella, che strina a {A} mezzo sopracciglio. ¦ Ora si nota."],
        male: ["Il mostro si commuove e invita {A} a festeggiare sul fondo: il suo compleanno dura tutto l'anno."]
      } },
    "Bolletta da Pagare": { tag: "",
      arrembaggio: {
        ok: ["I rivali saltano a bordo: {A} sventola la bolletta davanti al capo, che sbianca e scappa coi suoi.",
          "{A} legge la cifra ad alta voce: i rivali credono di doverla pagare loro e si tuffano."],
        perde: ["Un colpo di vento porta via la bolletta: {A} la insegue con lo sguardo, ancora da pagare."],
        ferito: ["La bolletta fa fuggire i rivali, ma a {A} viene un mal di testa a leggere il totale."],
        male: ["{A} scende in porto a pagare la bolletta: la fila è così lunga che la nave non aspetta."]
      },
      mostro: {
        ok: ["{A} mostra la bolletta al mostro: lui legge il totale, sbianca e molla la nave.",
          "{A} dice che la bolletta è del mostro: lui controlla il nome, va in panico e sparisce."],
        perde: ["Il mostro mangia la bolletta per farla sparire e va via soddisfatto, senza ridarla a {A}."],
        ferito: ["Il mostro si arrabbia per la bolletta e spruzza inchiostro: {A} esce a macchie come un dalmata."],
        male: ["Il mostro vuole fare a metà della bolletta: per pagare, {A} si trova un lavoro fisso a terra."]
      } },
    "Matita Spuntata": { tag: "",
      arrembaggio: {
        ok: ["{A} chiede nome e indirizzo con la matita che non scrive: i rivali si stufano e se ne vanno.",
          "Un rivale ha il cuore spezzato: {A} gliene disegna uno nuovo, un po' storto, e lui torna a casa."],
        perde: ["{A} lancia la matita ai rivali: un gabbiano la scambia per un grissino e se la porta via."],
        ferito: ["I rivali scappano stufi, ma {A} dal nervoso ha mangiato la mina: lingua grigia."],
        male: ["Il capo rivale trova illeggibile la scrittura di {A} e impone un corso a terra lungo dieci anni."]
      },
      mostro: {
        ok: ["Il mostro stringe la nave: {A} gli gratta con la matita il prurito sotto la ventosa, e lui molla.",
          "Il mostro vuole un ritratto: {A} lo disegna alla bell'e meglio, e lui molla per andare ad appenderlo."],
        perde: ["Il mostro si infila la matita dietro l'orecchio per fare i conti e se ne va: {A} gliela regala."],
        ferito: ["Il mostro guarda il ritratto e spruzza inchiostro: {A} ora ha la faccia blu notte."],
        male: ["Il mostro assolda {A} per illustrare il suo libro di ricette, un lavoro lunghissimo sul fondo."]
      } },

    // ---------------- 🗺️ LA MAPPA DEL TESORO ----------------
    "Mappa Vera con la X Rossa": { tag: "",
      marina: {
        ok: ["La Marina insegue: accanto alla X c'è una grotta, {A} ci infila la nave e il Commodoro tira dritto.",
          "Il Commodoro vede la X rossa, la prende per un divieto d'accesso e fa retromarcia: {A} passa."],
        perde: ["Il Commodoro scambia la X per un errore e porta via la mappa di {A}, per correggerla a casa."],
        ferito: ["{A} bacia la X per buona fortuna mentre scappa: era vernice fresca, ora ha le labbra rosso fuoco."],
        male: ["{A} segue una X rossa fino alla caserma della Marina: era la X del parcheggio di Pennacchio."]
      },
      nebbia: {
        ok: ["Nella nebbia il rosso si vede bene: {A} legge gli scogli disegnati accanto alla X e li schiva tutti.",
          "La mappa segna tre palme prima della X: {A} le conta nella nebbia, sono tre, la rotta è giusta."],
        perde: ["Un gabbiano vede quel rosso nella nebbia, lo scambia per un gambero e vola via con la mappa di {A}."],
        ferito: ["{A} incolla il naso alla X per vederla meglio: la nave dondola, toc, e ora il naso è rosso uguale."],
        male: ["Nella nebbia {A} vede una X rossa su un molo, scende a scavare e ci apre un negozio di palette."]
      },
      finale: ["La X rossa è proprio sotto l'amaca di un pappagallo: {A} scava tre palmi e sveglia un baule d'oro.",
        "{A} conta i passi fino alla X, inciampa, ci pianta il naso: sotto la sabbia brilla il tesoro!"] },
    "Mappa Tatuata sulla Schiena": { tag: "",
      marina: {
        ok: ["{A} dà le spalle al timoniere, che legge sulla schiena «grotta a destra»: la Marina tira dritto.",
          "Il Commodoro vuole la mappa: {A} si gira, lui arrossisce, chiede scusa e torna sulla sua nave."],
        perde: ["Il Commodoro ordina un bagno d'ufficio: il tatuaggio era a penna e la schiena di {A} esce bianchissima."],
        ferito: ["{A} si contorce per leggersi la schiena allo specchio e resta a forma di punto interrogativo."],
        male: ["La mappa sulla schiena di {A} finisce a un centro massaggi: tre ore di olio e la nave è ripartita."]
      },
      nebbia: {
        ok: ["Il timoniere segue col dito le linee sulla schiena di {A}, che per il solletico strilla «ih, a sinistra!»",
          "{A} sente un brivido proprio dove c'è disegnato lo scoglio e grida di virare. Passati."],
        perde: ["{A} si gratta la schiena contro l'albero per tutta la nebbia e cancella isola, frecce e tesoro."],
        ferito: ["{A} legge la schiena con due specchi, si gira su un piede e finisce col collo incriccato."],
        male: ["La schiena dice «attracco qui» sopra una spiaggia: {A} si stende a pancia in giù e la gara può andare."]
      },
      finale: ["Il timoniere legge sulla schiena di {A} «tre passi dal faro»: si contano, si scava e spunta un baule.",
        "La X era proprio tra le scapole: {A} trova lo scoglio a forma di schiena e sotto ci sono monete d'oro."] },
    "Mappa che si Disegna da Sola": { tag: "",
      marina: {
        ok: ["La Marina sbarra la via: sulla mappa spunta da sola una stradina tra gli scogli e {A} ci si infila.",
          "Sale il Commodoro e la mappa gli fa il ritratto in diretta: mentre lui posa, {A} fila via. ¦ Fermo così."],
        perde: ["La mappa disegna due baffi al Commodoro, lui si offende e sequestra il foglio di {A}."],
        ferito: ["La mappa continua a disegnare mentre {A} la tiene: ora ha il braccio pieno di isolette blu."],
        male: ["La mappa disegna un'amaca e la spiaggia intorno: {A} va a provarla e di rialzarsi non si parla."]
      },
      nebbia: {
        ok: ["Nebbia fitta, ma sul foglio appare ogni scoglio un attimo prima: {A} vira e li schiva tutti.",
          "Sulla mappa si vede anche la nave, che si muove: {A} la guida tra i sassi come in un videogioco."],
        perde: ["La mappa si annoia nel grigio, si disegna un paio di gambe e scappa dalle mani di {A}."],
        ferito: ["{A} schiaccia un pisolino aspettando la mappa e si sveglia con gli occhiali disegnati in faccia."],
        male: ["La mappa disegna casa di {A} con la tavola apparecchiata: nostalgia, scialuppa, e via a cena."]
      },
      finale: ["Sul foglio una figurina scava sotto un masso buffo: {A} fa uguale e viene fuori un baule d'oro.",
        "La mappa disegna frecce sempre più agitate su un pozzo: {A} si cala e sguazza nelle monete."] },
    "Mappa Incisa nell'Oro": { tag: "",
      marina: {
        ok: ["{A} mette la mappa d'oro al sole: il riflesso acceca la Marina e la nave scivola via tra gli scogli.",
          "Il Commodoro si specchia nella lastra d'oro per sistemarsi la parrucca: {A} approfitta e vira."],
        perde: ["Il Commodoro pesa l'oro sulla bilancia del regolamento, dice «troppo» e si tiene la mappa di {A}."],
        ferito: ["{A} nasconde la lastra sotto la maglia: ora ha la mappa stampata sulla pancia, al contrario."],
        male: ["La lastra vale un palazzo: un mercante la compra e {A} si ritira in una villa con l'altalena."]
      },
      nebbia: {
        ok: ["L'oro brilla nel grigio come un faro: {A} legge le incisioni alla sua luce e passa gli scogli.",
          "{A} batte sulla lastra con un cucchiaio: il dong rimbalza sulle rocce e dice dove non andare."],
        perde: ["La lastra, bagnata, scappa dalle dita come una saponetta: {A} fa per prenderla, ma è già sul fondo."],
        ferito: ["{A} si fa cadere la lastra sul dito del piede: e adesso saltella su un piede solo per tutta la manovra."],
        male: ["{A} segue il riflesso fino a una gioielleria e si incanta davanti alla vetrina mentre la nave parte."]
      },
      finale: ["{A} accosta la lastra all'orizzonte, i graffi combaciano con uno scoglio e sotto c'è un baule.",
        "Il sole sulla lastra proietta una X sulla sabbia: {A} ci pianta la pala e tintinnano i dobloni."] },
    "Mappa in Quattro Pezzi, Tutti e Quattro": { tag: "",
      marina: {
        ok: ["La Marina arriva: {A} gira un pezzo della mappa e scopre un canale stretto che Pennacchio non conosce.",
          "Il Commodoro pretende i documenti: {A} gli dà quattro pezzi di carta e lui si perde nel puzzle. ¦ Addio inseguimento."],
        perde: ["{A} allarga i quattro pezzi sul ponte, il Commodoro starnutisce e la mappa vola in mare."],
        ferito: ["{A} incolla i pezzi con la pece mentre scappa: finisce con un pezzo di mappa attaccato alla fronte."],
        male: ["{A} mette i pezzi al contrario e punta sul molo della Marina, dove trova un ufficio con vista."]
      },
      nebbia: {
        ok: ["Ogni pezzo ha un odore diverso: {A} annusa quello di alghe e sterza proprio prima dello scoglio.",
          "Nella nebbia {A} accosta due pezzi: spunta una campana disegnata, proprio dove ne suona una vera."],
        perde: ["{A} lascia i quattro pezzi sul barile: un soffio di nebbia umida li fa diventare pappa di carta."],
        ferito: ["{A} cerca il quarto pezzo nel buio, prende il timone in fronte e adesso vede otto mappe."],
        male: ["{A} scende su una zattera a finire il puzzle in pace: ne ordina un altro da mille pezzi e non torna."]
      },
      finale: ["{A} unisce i quattro pezzi sulla spiaggia: al centro c'è un sasso a forma di naso. Sotto, il forziere!",
        "L'ultimo pezzo va a posto, con uno scatto. Sotto i piedi di {A} c'è la botola del tesoro!"] },
    "Atlante Segreto del Re": { tag: "",
      marina: {
        ok: ["{A} apre la pagina «passaggi per scappare dai parenti»: il re aveva un canale segreto, ed eccolo.",
          "Il Commodoro vede la corona in copertina, fa tre inchini e si volta: {A} ha già preso il largo."],
        perde: ["Il Commodoro riconosce l'atlante, lo mette sotto il braccio e lo riporta al re: {A} resta senza."],
        ferito: ["{A} sfoglia l'atlante pesantissimo in corsa e si schiaccia il pollice tra due continenti."],
        male: ["L'atlante segna la terrazza privata del re: {A} ci va, trova i pasticcini e non si muove più."]
      },
      nebbia: {
        ok: ["Il re ha scritto a margine «con la nebbia suonare il campanellino»: {A} suona e il faro risponde.",
          "{A} segue il nastrino segnalibro come una rotta: la nave esce dal grigio al primo colpo."],
        perde: ["L'atlante pesa troppo e scivola di mano a {A}: il tonfo alza uno schizzo regale."],
        ferito: ["{A} cerca la pagina al buio, l'atlante si chiude di colpo sul naso: ora è largo e rosso."],
        male: ["Il re scrive che qui conviene riposare: {A} obbedisce su una duna e non si alza nemmeno per l'oro."]
      },
      finale: ["Tra due pagine incollate c'è il giardino del re: {A} scava sotto la statua e la pala fa dong sull'oro.",
        "{A} apre l'ultima pagina, c'è una corona sul pozzo: giù il secchio, su il forziere!"] },
    "Mappa delle Stelle": { tag: "",
      marina: {
        ok: ["La Marina insegue di notte: {A} segue la stella della mappa e infila un passaggio che nessuno vede.",
          "Il Commodoro sale a bordo e {A} gli mostra la stella col suo nome: lui resta lì col naso in su."],
        perde: ["{A} alza la mappa per confrontarla col cielo e una folata la porta lassù, tra le altre stelle."],
        ferito: ["{A} naviga col naso in su per seguire il Grande Carro: ora ha il collo bloccato a guardare le nuvole."],
        male: ["{A} segue una stella che si muove: era il faro di un traghetto, che offre pure la cena. Sale."]
      },
      nebbia: {
        ok: ["Le stelle non si vedono, ma sulla mappa sì: sono dipinte, brillano, e {A} si orienta lo stesso.",
          "La mappa dice che a quest'ora la Stella Polare è lì: {A} la immagina, punta il dito e passa liscio."],
        perde: ["La nebbia stacca le stelline adesive dalla mappa: a {A} avanza un foglio blu e vuoto."],
        ferito: ["{A} scambia una lanterna per una stella, la insegue sul ponte e sbatte la fronte sull'albero."],
        male: ["{A} scende su uno scoglio ad aspettare che si veda il cielo: si porta un plaid e sta d'incanto."]
      },
      finale: ["Tre stelle fanno un triangolo: {A} trova tre fari uguali, scava nel mezzo e la pala fa dong.",
        "Una stella cadente finisce proprio sulla croce della mappa: {A} corre lì e scoperchia il forziere!"] },
    "Mappa col Sigillo Reale": { tag: "",
      marina: {
        ok: ["{A} mostra il sigillo del re: la Marina deve inchinarsi e, col naso per terra, non vede nessuno fuggire.",
          "La mappa segna il passaggio riservato al re: {A} lo imbocca e il Commodoro non ha il permesso."],
        perde: ["Il Commodoro reclama il sigillo per la sua collezione di timbri: la mappa di {A} finisce nell'album."],
        ferito: ["{A} scalda la ceralacca per leggere meglio, ci appoggia il pollice e ora ha il timbro reale pure sul dito."],
        male: ["Il sigillo apre le porte di palazzo: danno a {A} il posto d'onore e la gara finisce tra i pasticcini."]
      },
      nebbia: {
        ok: ["Il sigillo ha un cavaliere che indica a destra: {A} gli dà retta e la nave esce dalla nebbia.",
          "La Guardia Reale riconosce la ceralacca, accende le torce dal molo e {A} trova la rotta."],
        perde: ["La cera si ammorbidisce nell'umido, incolla la mappa di {A} a un gabbiano e partono insieme."],
        ferito: ["{A} annusa la ceralacca per orientarsi e finisce con un baffo rosso sotto il naso."],
        male: ["La mappa porta alla spiaggia privata del re, deserta e comoda: {A} si accomoda e non riparte."]
      },
      finale: ["Sul sigillo un leone fissa uno scoglio: {A} scava dove guarda lui e salta fuori uno scrigno di rubini.",
        "La roccia ha la forma del sigillo: {A} ce lo appoggia e si apre una porticina su una stanza d'oro."] },
    "Mappamondo Segreto": { tag: "",
      marina: {
        ok: ["{A} gira il mappamondo e scopre un cassetto segreto con una scorciatoia disegnata: la Marina resta indietro.",
          "Il Commodoro adora i mappamondi e si mette a farlo girare: {A} intanto scappa col vento in poppa."],
        perde: ["Il mappamondo rotola giù dal ponte mentre la nave curva, e {A} resta a guardare l'Australia che affonda."],
        ferito: ["{A} fa girare il mappamondo così forte che ha il capogiro e va a sbattere contro l'albero."],
        male: ["{A} punta il dito a occhi chiusi sul mappamondo e ci va: un'isola così bella che la gara finisce lì."]
      },
      nebbia: {
        ok: ["Il mappamondo ha un lumino dentro: {A} lo accende come un faro e vede gli scogli prima di toccarli.",
          "Nella nebbia il mappamondo ticchetta quando la rotta è giusta: {A} gira finché sente tic, tic. ¦ Ottimo."],
        perde: ["La nebbia fa arrugginire il perno, il mappamondo si stacca e {A} lo vede rimbalzare in acqua."],
        ferito: ["{A} fissa il mappamondo al buio finché gli occhi fanno le palline: ora vede tutto tondo."],
        male: ["{A} segue l'equatore disegnato sul mappamondo e finisce in una piscina d'albergo: non si muove più da lì."]
      },
      finale: ["{A} preme un'isoletta sul mappamondo: scatta una molla, esce la rotta e porta a una grotta piena d'oro.",
        "Il mappamondo si apre a metà: dentro c'è il disegno di una palma storta. {A} ci scava sotto e luccica."] },
    "Mappa che Parla": { tag: "r",
      marina: {
        ok: ["La mappa bisbiglia a {A} «zitti, a sinistra c'è una grotta»: la Marina passa senza sentire nulla.",
          "La mappa imita il fischietto del Commodoro e i marinai girano la nave: {A} ride a crepapelle."],
        perde: ["La mappa insulta la parrucca di Pennacchio: lui la chiude a chiave e a {A} restano gli occhi per piangere."],
        ferito: ["{A} litiga con la mappa sulla strada, urla più di lei e rimane con un filo di voce."],
        male: ["La mappa strilla «capitano, scendi qui, fanno le frittelle!»: {A} scende e non sa più risalire."]
      },
      nebbia: {
        ok: ["Nella nebbia la mappa conta a voce alta: «tre, due, gira!» {A} gira e lo scoglio sfila di lato.",
          "La mappa fischietta quando la rotta è giusta: {A} tiene il timone finché non stona."],
        perde: ["La mappa si prende il raffreddore nella nebbia, fa un etciù fortissimo e vola in mare, addio {A}."],
        ferito: ["La mappa grida «SCOGLIO!» nell'orecchio di {A}, che da allora sente solo campane."],
        male: ["La mappa consiglia un'isola «dove si dorme benissimo»: {A} si fida e conferma."]
      },
      finale: ["La mappa urla «FERMI! Sotto i tuoi piedi!»: {A} scava e il forziere salta fuori!",
        "La mappa sussurra la parola magica a un masso, il masso si sposta e {A} vede luccicare i dobloni."] },
    "Mappa Disegnata dalle Sirene": { tag: "",
      marina: {
        ok: ["La mappa segna la porta sul retro delle Sirene: {A} passa di lì e la Marina si ferma a sentirle cantare.",
          "Il Commodoro annusa la mappa profumata, chiede il numero della sirena e {A} intanto sparisce."],
        perde: ["Sale il Commodoro, vede un cuoricino con scritto «per te», crede sia la sua e la porta via a {A}."],
        ferito: ["{A} canticchia le note scritte sulla mappa e ora sa fare soltanto il verso della foca."],
        male: ["La mappa porta {A} dalle Sirene: piscina, karaoke e nessuna voglia di tornare a bordo."]
      },
      nebbia: {
        ok: ["La mappa fischietta quando c'è uno scoglio vicino: {A} vira a ogni fischio e la nave non si graffia.",
          "{A} intinge un angolo in mare: le Sirene leggono la firma e accompagnano la nave fuori dal grigio."],
        perde: ["La mappa sente aria di casa, si tuffa di coda e torna dalle Sirene lasciando {A} a mani vuote."],
        ferito: ["{A} segue la mappa tra le alghe disegnate, finisce in quelle vere e ne esce con la parrucca verde."],
        male: ["Una sirena chiama dal grigio «c'è la zuppa!»: {A} scende sullo scoglio e la caccia finisce a tavola."]
      },
      finale: ["La X è un'impronta di rossetto a forma di conchiglia: {A} trova quella vera, scava e brillano i dobloni.",
        "{A} canta il ritornello scritto in fondo: dal mare sbucano due code e spingono il forziere a riva!"] },
    "Plastico dell'Isola": { tag: "",
      marina: {
        ok: ["Sul plastico c'è una baia nascosta dietro un monte di cartapesta: {A} la trova vera e ci si infila.",
          "Il Commodoro vede le palmine di plastica, ci gioca con le dita e {A} sgattaiola a vele spiegate."],
        perde: ["Il Commodoro si siede per errore sul plastico e l'isola di {A} diventa una frittata di gesso."],
        ferito: ["{A} porta il plastico in braccio per le scale e si ritrova una palmina infilata nella narice."],
        male: ["{A} studia il chioschetto del plastico, lo trova a grandezza vera sulla spiaggia e apre bottega."]
      },
      nebbia: {
        ok: ["Il plastico ha gli scogli in rilievo: {A} passa il dito e la nave fa lo stesso giro senza toccare.",
          "Una formica passeggia sul plastico e gira intorno agli scogli: {A} le va dietro con la nave e passa."],
        perde: ["L'umido scioglie la colla: cadono le palme, poi il monte, e a {A} resta il piatto di legno."],
        ferito: ["{A} si china sul plastico nel buio e ci sbatte il naso, che ora ha la forma del vulcano."],
        male: ["{A} segue il plastico fino al mini porto, identico a quello vero, e prende il primo traghetto a casa."]
      },
      finale: ["Sul plastico c'è una pallina d'oro: {A} scava nel punto vero e ne trova una grossa come un melone.",
        "{A} toglie il monte di cartapesta dal plastico: sotto c'è una botola disegnata. Quella vera è piena d'oro!"] },
    "Mappa dei Fondali": { tag: "",
      marina: {
        ok: ["La mappa segna una secca: {A} ci passa sopra di un dito, la nave grossa del Commodoro invece resta incagliata.",
          "{A} legge sui fondali un canale profondo tra due scogli e ci sguscia dentro, mentre la Marina gira intorno."],
        perde: ["Il Commodoro vuole misurare i fondali con la mappa legata a un piombo: la mappa di {A} resta laggiù."],
        ferito: ["{A} si sporge per confrontare il fondale con la mappa e torna su con un granchio attaccato al naso."],
        male: ["{A} segna il punto più bello dei fondali e si tuffa a vederlo: ora ha un nuovo lavoro da sub turistico."]
      },
      nebbia: {
        ok: ["Nella nebbia {A} butta uno spago con un sasso, legge la profondità sulla mappa e sa dov'è. ¦ Semplice.",
          "La mappa dice «sabbia qui sotto»: {A} cala l'ancora sul morbido e la nave sta ferma finché passa."],
        perde: ["Nella nebbia {A} immerge la mappa per confrontarla col fondale: torna su solo una macchia blu."],
        ferito: ["{A} segue la mappa cantando i nomi degli scogli e si morde la lingua su «Scoglio del Sornione»."],
        male: ["{A} legge «fondale basso» e scende a fare il bagno: la nave se ne va, l'acqua è calda e va benissimo così."]
      },
      finale: ["La mappa segna un buco sotto la roccia gialla: {A} ci infila il braccio e le dita toccano dobloni.",
        "Sul fondale c'è disegnato un relitto. {A} aspetta la bassa marea, cammina fin lì: ecco il tesoro!"] },
    "Guscio di Tartaruga Inciso": { tag: "",
      marina: {
        ok: ["Sul guscio c'è il giro lento delle tartarughe tra gli scogli: {A} lo fa e il Commodoro si incaglia.",
          "{A} nasconde la nave dietro lo scoglio inciso, a forma di guscio: la Marina cerca tartarughe."],
        perde: ["Il Commodoro scambia il guscio per un elmetto, se lo mette in testa e {A} non ha il coraggio di dirglielo."],
        ferito: ["{A} mette il guscio in testa per ripararsi, si incastra le orecchie e ora sente solo il mare."],
        male: ["{A} segue le incisioni fino al nido sulla spiaggia e resta a fare la guardia alle tartarughine."]
      },
      nebbia: {
        ok: ["{A} passa il dito sulle scanalature al buio, esagono dopo esagono, e la nave va dritta.",
          "{A} avvicina l'orecchio al guscio, sente la risacca giusta e vira verso il mare aperto."],
        perde: ["Una tartaruga riconosce il guscio della prozia e se lo riprende: a {A} non resta niente in mano."],
        ferito: ["{A} si siede sul guscio per studiarlo, quello gira come una trottola: che nausea."],
        male: ["Il guscio indica il banco di sabbia delle tartarughe: {A} si sdraia al sole con loro e basta."]
      },
      finale: ["L'esagono più grande è uno scoglio a sei lati: {A} ci scava sotto e trova oro tra le conchiglie.",
        "{A} segue la riga incisa fino in fondo alla spiaggia: la sabbia cede e sotto ci sono monete a mucchi."] },
    "Mappa Rubata alla Marina": { tag: "",
      marina: {
        ok: ["La mappa segna la pausa merenda delle navi di guardia: {A} passa alle quattro in punto, davanti a tutti.",
          "{A} legge dalla mappa il fischio segreto, lo suona e l'intera flotta di Pennacchio fa dietrofront."],
        perde: ["Il Commodoro riconosce la sua macchia di marmellata sulla mappa e se la riprende da {A}."],
        ferito: ["{A} nasconde la mappa sotto il cappello e il timbro fresco stampa «VIETATO» sulla sua fronte."],
        male: ["Pennacchio vede {A} leggere la mappa così bene che offre un ufficio con finestra: accettato."]
      },
      nebbia: {
        ok: ["La mappa segna ogni boa della Marina: {A} le conta a tastoni, una dopo l'altra, ed esce dal grigio.",
          "{A} grida nella nebbia l'ordine segreto scritto sulla mappa: la nave di Pennacchio accende i fari e fa strada."],
        perde: ["L'inchiostro della Marina è segreto pure per l'umidità: sparisce, e a {A} resta un foglio vuoto."],
        ferito: ["{A} segue il percorso di ronda passo passo, saluta ogni boa e ora il braccio non scende più."],
        male: ["La rotta segnata è il giro di ronda: {A} arriva alla mensa della Marina, c'è la lasagna, e si ferma."]
      },
      finale: ["Accanto a un'isola c'è scritto «NON SCAVARE, ordine del Commodoro»: {A} scava subito. Forziere!",
        "Sul retro Pennacchio ha annotato dove non ha voglia di controllare: {A} va proprio lì e trova l'oro!"] },
    "Diario del Vecchio Pirata": { tag: "",
      marina: {
        ok: ["Il diario dice «mi sono nascosto nella grotta che puzza di pesce»: {A} ci va, e la Marina non entra.",
          "{A} legge forte che il vecchio nascondeva granchi nelle parrucche: il Commodoro scappa a controllare."],
        perde: ["Il Commodoro sequestra il diario: a pagina tre c'è scritto che Pennacchio russa. {A} non lo rivede."],
        ferito: ["{A} legge la pagina dove il pirata saltava dal ponte, imita il gesto e si fa un livido a banana."],
        male: ["Il diario finisce con «qui c'è il dondolo più comodo del mondo»: {A} lo prova, chiude gli occhi e la nave va."]
      },
      nebbia: {
        ok: ["«Nebbia: naso al vento e prua a sinistra», scrive il pirata. {A} esegue e sbuca nel sole.",
          "Il vecchio aveva contato i colpi di remo da boa a boa: {A} li conta uguale e passa liscio."],
        perde: ["Le pagine, umide, diventano una polpetta: {A} raccoglie il poco che resta del diario col cucchiaio."],
        ferito: ["{A} legge le pagine sul mal di mare del vecchio pirata e, per simpatia, diventa verde come un'oliva."],
        male: ["«Qui ho piantato un orto»: {A} lo trova, assaggia un pomodoro e decide che va bene così."]
      },
      finale: ["L'ultima riga dice «sotto la mia sedia»: {A} sposta la vecchia sedia e affiora una botola d'oro.",
        "Il pirata disegnava il suo naso come una rotta: {A} la segue e proprio sulla punta c'è l'oro."] },
    "Mappa con la Bussola Incorporata": { tag: "",
      marina: {
        ok: ["L'ago della mappa punta un arco di roccia: {A} ci passa sotto e il Commodoro col suo albero alto no.",
          "{A} legge «nord-est» e gira di scatto: la Marina va a sud, fischiando contro il nulla."],
        perde: ["Il fischietto di ferro del Commodoro attira l'ago: la mappa di {A} schizza nella sua tasca."],
        ferito: ["{A} segue l'ago girando in tondo sul ponte e adesso cammina storto come un granchio."],
        male: ["L'ago di {A} punta deciso al molo della Marina: ha trovato il magnete del portone d'ingresso."]
      },
      nebbia: {
        ok: ["Nessuno vede niente, l'ago sì: {A} segue la punta rossa e la prua buca la nebbia dritta al largo.",
          "La bussola fa click quando c'è uno scoglio: {A} vira a ogni click e la nave sta intera. ¦ Click."],
        perde: ["Nella nebbia il pentolone di ferro fa impazzire l'ago: la mappa di {A} gira come una trottola e vola via."],
        ferito: ["{A} fissa l'ago senza battere ciglio per un'ora: adesso ha gli occhi che vanno a nord."],
        male: ["La bussola punta verso una taverna di zuppe calde: {A} la segue e scende dalla nave con un cucchiaio."]
      },
      finale: ["L'ago impazzisce sopra un prato: {A} scava lì sotto e trova il forziere pieno di monete e di chiodi!",
        "{A} segue l'ago fino a una vecchia palma, dove si inchina verso terra: due palate e luccica l'oro."] },
    "Arazzo del Palazzo": { tag: "",
      marina: {
        ok: ["{A} issa l'arazzo sull'albero: da lontano sembra un castello, e la Marina gira al largo.",
          "Sull'arazzo c'è un cervo che passa tra due rocce: {A} passa uguale e semina Pennacchio."],
        perde: ["Il Commodoro cercava proprio un tappeto per il salotto: arrotola l'arazzo e saluta {A}."],
        ferito: ["{A} ci si avvolge per nascondersi e starnutisce polvere di tre secoli senza sosta."],
        male: ["L'arazzo mostra una festa con banchetto: {A} trova quella festa su un'isola e si siede a tavola."]
      },
      nebbia: {
        ok: ["{A} tocca i fili in rilievo: il filo d'oro è la rotta, e la nave lo segue nel grigio.",
          "Il drago ricamato guarda sempre a est: {A} segue il suo sguardo ed esce dalla nebbia."],
        perde: ["Un filo si impiglia al timone: la mappa si disfa tutta e {A} si ritrova con un gomitolo."],
        ferito: ["{A} si aggroviglia nell'arazzo al buio e cammina come un salame fino a che qualcuno lo srotola."],
        male: ["Sull'arazzo una dama riposa sotto un albero: {A} la imita su un prato e di ripartire non se ne parla."]
      },
      finale: ["Nel ricamo c'è un forziere sotto la fontana: {A} trova la stessa fontana, scava ed è lì!",
        "{A} tira il filo d'oro dell'arazzo, che corre fino a una botola: dentro c'è un sacco di monete."] },
    "Mappa Chiusa in Cassaforte": { tag: "",
      marina: {
        ok: ["{A} apre la cassaforte, sbircia la scorciatoia e richiude: il Commodoro non ha la combinazione.",
          "Il Commodoro infila la testa nella cassaforte per controllarla: {A} chiude piano lo sportello e scappa."],
        perde: ["La cassaforte pesa troppo per scappare: {A} la butta in mare per filare, con la mappa dentro."],
        ferito: ["{A} chiude lo sportello di fretta, ci lascia dentro il naso e adesso ce l'ha quadrato."],
        male: ["{A} entra nella cassaforte a cercare la mappa, ci trova una poltroncina e non vuole più uscire."]
      },
      nebbia: {
        ok: ["Dentro la cassaforte la mappa è asciutta e c'è pure una pila: {A} la legge bene e trova la rotta.",
          "La cassaforte fa «clic» girando verso nord: {A} ci appoggia l'orecchio e guida a scatti fino al largo."],
        perde: ["Nel grigio {A} non vede i numeri, li sbaglia tutti e la cassaforte si blocca, con la mappa dentro."],
        ferito: ["{A} prova le combinazioni con l'orecchio sullo sportello e si ritrova la rotella stampata sulla guancia."],
        male: ["La combinazione è la data di compleanno della mamma: {A} si ricorda la torta e torna a casa."]
      },
      finale: ["La mappa dice «il resto è nella cassaforte gemella»: {A} la dissotterra ed è zeppa d'oro.",
        "La combinazione contata in passi dal faro porta a una botola: {A} la apre su una stanza di monete."] },
    "Mappa Cucita nel Mantello": { tag: "",
      marina: {
        ok: ["{A} spalanca il mantello: la mappa indica un canale dietro il faro, e la stoffa nasconde la nave.",
          "Il Commodoro cerca la mappa ovunque, ma è sulla schiena di {A} che se ne va fischiettando."],
        perde: ["Il Commodoro trova il mantello così elegante che se lo mette addosso, mappa e tutto, e saluta {A}."],
        ferito: ["{A} si contorce per leggersi la schiena, si annoda il mantello al collo e ora parla da pollo."],
        male: ["{A} sbarca a una sfilata sull'isola: applausi al mantello, inviti a cena, fotografi: la caccia può aspettare."]
      },
      nebbia: {
        ok: ["{A} fa sventolare il mantello ricamato: il faro del porto riconosce il disegno e illumina la via.",
          "Con le cuciture sotto le dita, {A} legge la rotta come un braille e scansa ogni scoglio."],
        perde: ["Un colpo di vento nel grigio strappa il mantello di dosso: la mappa di {A} vola come un pipistrello."],
        ferito: ["{A} inciampa nel mantello al buio e si fa un bozzo sulla fronte grande come un'albicocca."],
        male: ["Un filo del mantello porta {A} da un sarto gentile: tè, chiacchiere, e la nave è partita."]
      },
      finale: ["Nella fodera c'è ricamato «sotto il molo»: {A} ci si cala e riempie il mantello di monete.",
        "Il mantello steso combacia con la spiaggia: {A} scava sotto il bottone d'oro e trova i suoi fratelli."] },
    "Tavoletta di Pietra": { tag: "",
      marina: {
        ok: ["La tavoletta mostra una grotta dietro la cascata: {A} ci entra con tutta la nave e la Marina passa dritta.",
          "Il Commodoro prova a timbrare la pietra e spacca il timbro: {A} riparte mentre lui lo consola."],
        perde: ["{A} passa la tavoletta al Commodoro: a lui scappa di mano, sfonda il ponte e va sul fondo del mare."],
        ferito: ["{A} stringe la tavoletta durante una virata e se la trova sul piede: adesso zoppica a ritmo di tamburo."],
        male: ["{A} scende ad appoggiare la tavoletta, che pesa troppo, ci si siede accanto e scopre la siesta."]
      },
      nebbia: {
        ok: ["{A} legge le incisioni col dito, al tatto: «a sinistra dopo lo scoglio». Fatto, e lo scoglio è passato.",
          "Con la pietra in mano {A} batte sul parapetto: l'eco rimbalza e dice dove sono le rocce."],
        perde: ["La tavoletta è bagnata, scivola dalle mani di {A} e fa un tonfo che sentono fino al porto."],
        ferito: ["{A} si addormenta con la guancia sulla pietra: ora ha la mappa stampata in faccia al contrario."],
        male: ["{A} scende a terra a posare la tavoletta, che pesa troppo: ne fa un tavolino e apre un chiosco di banane."]
      },
      finale: ["La tavoletta entra in una fessura della roccia come una chiave: {A} spinge e si spalanca una stanza d'oro.",
        "Sull'isola c'è una roccia con lo stesso disegno della tavoletta. {A} la sposta: oro a volontà!"] },
    "Mappa che si Accende al Buio": { tag: "",
      marina: {
        ok: ["{A} spegne tutte le lanterne: solo la mappa brilla, mostra un canale e la Marina non vede la nave.",
          "La mappa di {A} fa un lampo verde in faccia al Commodoro, che pensa a un fantasma e gira la nave."],
        perde: ["Il Commodoro ha paura del buio: si tiene la mappa di {A} come lucina per la notte."],
        ferito: ["{A} fissa la mappa luminosa da vicino e adesso vede pallini verdi anche a occhi chiusi."],
        male: ["La mappa si accende su un'insegna «aperto tutta la notte»: {A} entra, ordina e non esce più."]
      },
      nebbia: {
        ok: ["Nel grigio la mappa fa luce come un faretto: {A} vede gli scogli un attimo prima e li scansa.",
          "Più la rotta è giusta, più la mappa brilla: {A} gira il timone finché sembra una stella."],
        perde: ["Uno stormo di falene scambia la mappa per la luna e la porta via dalle mani di {A}."],
        ferito: ["{A} tiene la mappa sotto il mento, si vede nello specchio illuminato così e si prende il singhiozzo."],
        male: ["{A} segue il bagliore fino a un falò con le salsicce pronte, prende un bastoncino e addio gara."]
      },
      finale: ["A mezzanotte la mappa illumina un solo sasso: {A} lo alza e sotto brilla il forziere!",
        "{A} appoggia la mappa a terra e si accende una freccia in giù: due palate e salta fuori un baule."] },
    "Mappa Vista dalla Mongolfiera": { tag: "",
      marina: {
        ok: ["Vista dall'alto c'è una laguna nascosta dietro le palme: {A} ci entra e la Marina tira dritto.",
          "La mappa mostra il Commodoro dall'alto, pelata compresa: {A} gliela fa notare e lui scappa a coprirsi."],
        perde: ["La mappa, abituata a volare, prende il vento e sale in cielo lasciando {A} col naso in su."],
        ferito: ["{A} si arrampica sull'albero per guardare la mappa dall'alto e ne scende col capogiro."],
        male: ["{A} ritrova la mongolfiera della mappa, sale per un giretto e del mare non vuole più sapere."]
      },
      nebbia: {
        ok: ["La mappa è stata fatta sopra le nuvole: segna le cime che spuntano, e {A} passa in mezzo senza graffi.",
          "Sul disegno si vede il fumo di un comignolo: {A} annusa la legna che brucia e trova la costa."],
        perde: ["La nebbia sembra una nuvola e la mappa, contenta, ci vola dentro: {A} non la rivede più."],
        ferito: ["{A} gonfia le guance per imitare la mongolfiera, trattiene troppo e diventa viola come una prugna."],
        male: ["Dall'alto la mappa mostra un prato perfetto: {A} scende a fare il picnic e la nave parte."]
      },
      finale: ["Dall'alto c'è un puntino rosso tra tre rocce: {A} scava lì ed è il coperchio di un baule.",
        "La mappa mostra un cerchio di palme visibile solo dal cielo: {A} scava al centro e nuota nell'oro."] },
    "Navigatore Satellitare": { tag: "r",
      marina: {
        ok: ["Il navigatore urla «tra 50 metri gira a destra!»: {A} gira in un canale e la Marina tira dritto.",
          "Il Commodoro sale a controllarlo e si sente dire «hai sbagliato strada»: se ne va offeso, {A} passa."],
        perde: ["Il navigatore dice «inversione a U» e {A} gira così forte che vola in acqua l'apparecchio."],
        ferito: ["{A} urla «no, di là!» al navigatore per mezz'ora e adesso ha la voce da citofono."],
        male: ["Il navigatore annuncia «sei arrivato a destinazione»: è il divano di casa, e {A} non discute."]
      },
      nebbia: {
        ok: ["Nel grigio nessuno vede, lui sì: «scoglio tra tre, due, uno», {A} vira e l'applauso scoppia.",
          "La voce canticchia mentre ricalcola: il faro risponde a tono e {A} segue il duetto fino al porto."],
        perde: ["Il navigatore va sotto zero barre di batteria, dice «ciao» e si spegne tra le mani di {A}."],
        ferito: ["Il volume è al massimo e l'annuncio scoppia accanto all'orecchio di {A}, che ora fischia."],
        male: ["«Ricalcolo... Destinazione: gelateria»: {A} si fida, sbarca e ordina una coppa da tre gusti."]
      },
      finale: ["«Tra dieci passi, scava»: {A} conta i passi, pianta la pala e sente il forziere sotto i piedi!",
        "Il navigatore urla «destinazione raggiunta» sopra un sasso: {A} lo solleva e sotto è pieno di monete."] },
    "Mappa Firmata da Tre Capitani": { tag: "",
      marina: {
        ok: ["Il Commodoro riconosce la firma di un suo vecchio maestro e saluta sull'attenti: {A} passa in pace.",
          "Uno dei tre ha scritto «passate tra gli scogli gemelli»: {A} ci passa, la nave del Commodoro no."],
        perde: ["Il Commodoro vuole confrontare le firme in ufficio e si porta via la mappa di {A} in una busta."],
        ferito: ["{A} bacia le tre firme per gratitudine e finisce col naso blu di inchiostro."],
        male: ["Sotto le firme c'è scritto «torneo di briscola al porto»: {A} ci va e della caccia non si ricorda più."]
      },
      nebbia: {
        ok: ["Uno dei tre capitani ha scritto «nebbia? canta»: {A} canta, l'eco torna e mostra dov'è la costa.",
          "I tre capitani hanno segnato lo stesso scoglio con tre punti esclamativi: {A} ci gira molto al largo."],
        perde: ["La nebbia scioglie l'inchiostro e {A} resta con un foglio di tre macchie e basta."],
        ferito: ["{A} cerca di imitare le tre firme per scaramanzia e si fa venire il crampo alla mano."],
        male: ["I tre capitani hanno scritto «con la nebbia si dorme»: {A} obbedisce, scende e apre una locanda."]
      },
      finale: ["La terza firma finisce a forma di palma: {A} scava sotto quella vera e trova tre bauli, uno a firma.",
        "Sulla mappa le tre firme si incrociano su un pozzo: {A} ci cala il secchio e tira su dobloni."] },
    "Papiro Egizio": { tag: "",
      marina: {
        ok: ["Tra i geroglifici un coccodrillo indica un canale stretto: {A} ci si infila e la Marina va oltre.",
          "Il Commodoro cerca di leggere i disegnini per mezz'ora: intanto {A} è a un'isola di distanza."],
        perde: ["Il Commodoro manda il papiro al museo con la ricevuta: a {A} resta la ricevuta."],
        ferito: ["{A} imita le figure di profilo per capirle meglio e ora cammina di lato come un egizio."],
        male: ["{A} legge «qui vive il re gatto», sbarca e si ritrova a fare i grattini a venti gatti."]
      },
      nebbia: {
        ok: ["Il disegno dell'occhio dice «guarda a sinistra»: {A} guarda, vira e lo scoglio passa a destra.",
          "{A} conta gli uccellini dipinti, uno per scoglio, e la nave sbuca al sole tutta intera."],
        perde: ["Il papiro è secchissimo, l'umidità lo fa diventare spaghetti e {A} non ha il sugo."],
        ferito: ["{A} soffia la polvere dal papiro e ne aspira metà: starnuti da mummia."],
        male: ["Il papiro consiglia «riposare mille anni»: {A} trova un'amaca all'ombra e comincia subito."]
      },
      finale: ["Lo scarabeo del papiro indica un sasso tondo: {A} lo rotola via e c'è una cassa d'oro a forma di gatto.",
        "{A} allinea il papiro a una piramide di sabbia, scava in punta e tira fuori bracciali d'oro."] },
    "Mappa Nascosta in un Diamante": { tag: "",
      marina: {
        ok: ["{A} punta il diamante al sole: sulla vela di Pennacchio compare una rotta finta e lui la segue.",
          "Il diamante manda un lampo negli occhi a tutta la Marina: {A} passa mentre si stropicciano le palpebre."],
        perde: ["{A} fa vedere il diamante al Commodoro: lui lo mette a verbale e se lo infila nel panciotto."],
        ferito: ["{A} guarda dentro il diamante tanto da vicino che le ciglia restano incastrate nelle sfaccettature."],
        male: ["Un gioielliere di passaggio valuta il diamante una fortuna: {A} vende, compra un'isola e saluta."]
      },
      nebbia: {
        ok: ["{A} mette una candela dietro il diamante: la mappa si proietta grande sulla nebbia e si vede tutto.",
          "Il diamante brilla più forte verso il largo: {A} segue lo scintillio e gli scogli restano indietro."],
        perde: ["{A} inciampa nel grigio: il diamante fa plin, rotola sul ponte e sparisce in una fessura."],
        ferito: ["{A} legge la mappetta dentro il diamante a occhio nudo e adesso strizza le palpebre a scatti."],
        male: ["{A} presta il diamante a un ristorante come lampadario: cena gratis a vita, e la caccia può aspettare."]
      },
      finale: ["Dentro il diamante c'è un minuscolo scoglio: {A} trova quello vero e scava un bauletto di gemme.",
        "Il sole nel diamante disegna una crocetta sulla sabbia: {A} scava e tira su altri cento diamanti."] },
    "Cannocchiale con la Rotta Incisa": { tag: "",
      marina: {
        ok: ["{A} legge la rotta sul tubo e guarda nel cannocchiale: ecco il passaggio dietro il faro, via!",
          "Il Commodoro guarda al contrario nel cannocchiale, crede {A} a mille miglia e lascia perdere."],
        perde: ["Il Commodoro confisca il cannocchiale per regolamento, pagina 412: la rotta di {A} parte con lui."],
        ferito: ["{A} tiene l'occhio troppo premuto sul cannocchiale e ora ha un cerchio perfetto da panda."],
        male: ["{A} punta il cannocchiale su un'isola col buffet, ci va di corsa e non pensa più alla nave."]
      },
      nebbia: {
        ok: ["Il cannocchiale scorge un lumino nella nebbia: {A} segue l'incisione e il lumino è il porto.",
          "{A} punta il tubo in basso, vede le bollicine degli scogli sott'acqua e li evita uno a uno."],
        perde: ["Il vetro si appanna, {A} lo strofina con la manica: il cannocchiale sfugge e fa un tuffo."],
        ferito: ["{A} allunga il cannocchiale di scatto nel grigio e se lo ritrova contro il naso, con un bel timbro."],
        male: ["Il cannocchiale inquadra un osservatorio su uno scoglio: {A} ci sale a guardare le balene e basta."]
      },
      finale: ["L'incisione finisce in un puntino: {A} lo ingrandisce, è una palma, e sotto la palma luccica.",
        "Guardando dal cannocchiale capovolto, la roccia diventa una freccia: {A} la segue fino al forziere!"] },
    "Mappa del Cartografo Reale": { tag: "",
      marina: {
        ok: ["Il cartografo ha disegnato anche le secche: {A} ci passa di lato e il Commodoro ci resta piantato per ore.",
          "Il Commodoro vede il sigillo reale e fa l'inchino fino a terra: {A} riparte con comodo."],
        perde: ["Il Commodoro dichiara la mappa «proprietà della Corona», la piega in quattro e la porta via a {A}."],
        ferito: ["{A} si inchina al sigillo con troppo slancio e si ritrova col mento a forma di patata."],
        male: ["Il cartografo ha segnato la villa di campagna del re: {A} ci va, assaggia la torta e non torna più."]
      },
      nebbia: {
        ok: ["La mappa è precisa al passo: {A} conta venti remate a destra e la nave sfiora lo scoglio senza toccarlo.",
          "Il cartografo ha scritto «campana a ore tre»: {A} sente il din e sa esattamente dove si trova."],
        perde: ["{A} mette in forno la mappa pregiata per asciugarla dalla nebbia: ne esce un biscotto."],
        ferito: ["{A} legge le scritte piccolissime a un centimetro dal naso e ora vede tutto doppio."],
        male: ["{A} trova segnata «la sdraio del re», ci si stende sulla spiaggia e ordina una granita. Gara finita."]
      },
      finale: ["Il cartografo ha disegnato una corona sulla collina: {A} scava lì e dissotterra il baule del re.",
        "{A} allinea il sigillo col faro e scava dove cade l'ombra: la pala fa dong sulla corona del re."] },
    "Mappa con la Chiave del Forziere": { tag: "",
      marina: {
        ok: ["La chiave apre un cancelletto tra gli scogli: {A} passa, lo richiude e la Marina sbatte il naso.",
          "Il Commodoro vuole provare la chiave sul suo baule, ci riesce, ringrazia e lascia andare {A}."],
        perde: ["Il Commodoro infila la chiave nel suo mazzo di duecento e non sa più ridarla a {A}."],
        ferito: ["{A} tiene la chiave in bocca per non perderla e adesso sputacchia tutte le esse."],
        male: ["La chiave apre una casetta sul molo, con letto e stufa: {A} entra, si chiude dentro e basta."]
      },
      nebbia: {
        ok: ["{A} batte la chiave sul parapetto: il dlin rimbalza sugli scogli e dice dove non andare.",
          "La chiave del forziere tira come una calamita: {A} segue lo strattone ed esce dal grigio."],
        perde: ["La chiave scivola nella stiva buia di {A}, e la mappa vola dietro cercandola."],
        ferito: ["{A} cerca la chiave caduta nella nebbia, a quattro zampe, e si sbuccia le ginocchia."],
        male: ["La chiave apre l'armadietto di un faro: {A} si fa assumere lì e mette su la tisana."]
      },
      finale: ["{A} scava dove dice la mappa, trova la cassa, gira la chiave: clac, è piena d'oro!",
        "La chiave ha un'etichetta, «terza grotta»: {A} va, trova la serratura nella roccia, clac, ed ecco i dobloni."] },
    "Mappa Dipinta nella Grotta": { tag: "",
      marina: {
        ok: ["Sul pezzo di grotta di {A} c'è un tunnel di scogli: la nave ci passa sotto e la Marina no.",
          "Il Commodoro vede le manine dipinte, ci appoggia la sua per provare e si incanta: {A} fila via."],
        perde: ["{A} mostra la lastra di roccia al Commodoro, che la sequestra per il museo della Marina."],
        ferito: ["{A} porta in braccio la parete dipinta per tutta la manovra: adesso cammina a forma di uncino."],
        male: ["Il disegno mostra una grotta fresca e asciutta: {A} ci va, accende il fuocherello e non esce più."]
      },
      nebbia: {
        ok: ["La mappa mostra una figurina che batte le mani: {A} fa clap, ascolta l'eco e schiva gli scogli.",
          "Il rosso della parete si vede anche nel grigio: {A} segue col dito il pesce dipinto e la nave gli va dietro."],
        perde: ["La parete è di roccia vera: scivola dalle mani di {A}, sfonda il parapetto e va a fondo."],
        ferito: ["{A} struscia il dito sulla pittura per leggerla al buio e ne esce con un guanto di vernice rossa."],
        male: ["{A} aggiunge una figurina alla parete, poi cento: quando alza la testa la nave è partita da un pezzo."]
      },
      finale: ["Tra i disegni una figurina indica sotto i suoi piedi: {A} la trova sul muro vero, e lì c'è oro.",
        "La manina dipinta combacia con quella di {A}: la appoggia e la roccia si apre su un mare d'oro."] },
    "Mappa dell'Isola che Non C'è": { tag: "",
      marina: {
        ok: ["La mappa dice «pensa una cosa bella e vola»: {A} pensa al pranzo, la nave sale e la Marina resta giù.",
          "{A} cerca la seconda stella a destra in pieno giorno: il Commodoro guarda in su e perde la rotta."],
        perde: ["Un bimbo volante in calzamaglia verde passa, dice «quella è mia» e si porta via la mappa di {A}."],
        ferito: ["{A} prova a volare come dice la mappa e atterra sul sedere, lasciando sul ponte un'impronta."],
        male: ["{A} segue la polvere di fata, arriva sull'isola dei bambini e non ha più voglia di diventare grande."]
      },
      nebbia: {
        ok: ["La mappa brilla di polvere di fata nel grigio: {A} la sparge sul mare e appaiono gli scogli.",
          "Un coccodrillo con la sveglia fa tic tac: la mappa lo segnala e {A} passa dall'altro lato."],
        perde: ["{A} smette un attimo di crederci e la mappa sparisce, con un piccolo puff, tra le dita."],
        ferito: ["{A} fa un pensiero felice, si solleva di un palmo e dà una testata al pennone."],
        male: ["La mappa porta dai bambini sperduti: {A} gioca a nascondino e si nasconde così bene che la nave va."]
      },
      finale: ["La mappa mostra il covo del pirata con l'uncino: {A} guarda sotto il letto e viene giù oro.",
        "Una fata tocca la mappa e appare una crocetta sotto i piedi di {A}: una palata e l'oro brilla."] },
    "Diario di Bordo della Nave del Tesoro": { tag: "",
      marina: {
        ok: ["A pagina dodici: «scampati alla Marina dietro la grotta blu». {A} fa uguale e il Commodoro tira dritto.",
          "Il Commodoro legge una pagina, poi un'altra, e non riesce più a smettere: {A} se ne va piano piano."],
        perde: ["Il Commodoro sequestra il diario per leggerlo a letto, e {A} non vede mai più la pagina finale."],
        ferito: ["{A} legge il diario camminando per il ponte e finisce con il piede in un secchio di pece."],
        male: ["Il diario dice «il capitano scese qui e aprì una pasticceria»: {A} fa lo stesso, e gli affari vanno."]
      },
      nebbia: {
        ok: ["Il vecchio capitano scrive «il guardiano del faro fa il pane»: {A} segue il profumo nella nebbia.",
          "Il diario racconta che a destra si sente un asino: {A} sente il raglio e vira a sinistra. ¦ Salvi."],
        perde: ["Una pagina si stacca, poi dieci: il vento disperde il diario e {A} resta con la sola copertina."],
        ferito: ["{A} legge le ricette del cuoco di bordo e le prova subito: ora ha il mal di pancia da minestra."],
        male: ["{A} si appassiona al diario a tal punto che scende a terra per scriverne uno proprio, con calma."]
      },
      finale: ["L'ultima pagina dice «sotto la terza palma, scusate la fatica»: {A} scava e trova l'oro con le scuse.",
        "L'ultima riga dice «nei barili in grotta»: {A} alza un coperchio e ci sono dobloni, non aringhe."] },
    "Mappa Tracciata dai Delfini": { tag: "",
      marina: {
        ok: ["La Marina insegue: sulla mappa un delfino salta a sinistra. {A} gira di lì e trova un canale.",
          "La mappa porta alla tana dei delfini: escono tutti a fare festa al Commodoro, e {A} se la fila."],
        perde: ["Un delfino vuole indietro il suo disegno: acchiappa la mappa dalle mani di {A} e si tuffa."],
        ferito: ["{A} si sporge con la mappa per seguire il delfino: arriva una codata, e il naso diventa rosso."],
        male: ["La mappa porta {A} al parco dei delfini: apre un banco di ghiaccioli e a bordo non torna più."]
      },
      nebbia: {
        ok: ["Nella nebbia i delfini fischiano tre volte: {A} segue il fischio e gli scogli restano lontani.",
          "Nella nebbia i delfini spingono la prua col muso: {A} li lascia fare e sbuca nel sereno."],
        perde: ["Nella nebbia {A} chiede indicazioni a un delfino: quello prende la mappa in bocca e se ne va."],
        ferito: ["Nella nebbia un delfino spruzza in faccia a {A}: occhi salati e una smorfia da acciuga."],
        male: ["Nella nebbia i delfini portano {A} nella loro baia: si nuota ogni giorno e la caccia è dimenticata."]
      },
      finale: ["I delfini saltano in cerchio sopra una secca: {A} si tuffa e risale abbracciando un forziere!",
        "{A} segue il capobranco in una grotta segreta: le monete arrivano fino al soffitto. ¦ Grazie, pinne."] },
    "Mappa che Scotta Vicino al Tesoro": { tag: "",
      marina: {
        ok: ["Il Commodoro afferra la mappa di {A} proprio mentre scotta: urla, soffia sulle dita e scorda il controllo.",
          "La Marina è alle spalle: {A} segue il calduccio della mappa e infila una grotta dietro lo scoglio."],
        perde: ["La mappa diventa rovente proprio mentre arriva Pennacchio: a {A} salta di mano e cade in mare. ¦ Pssss."],
        ferito: ["Per non farsela prendere dalla Marina, {A} nasconde la mappa bollente nei pantaloni: ora cammina largo."],
        male: ["La mappa si scalda andando al porto: {A} trova le focacce appena sfornate e da tavola non si alza."]
      },
      nebbia: {
        ok: ["Nebbia e brividi: {A} si mette la mappa calda sulla pancia e gira il timone finché brucia di più.",
          "La mappa scalda tanto che la nebbia intorno evapora: {A} vede lo scoglio appena in tempo. ¦ Meglio di una stufa."],
        perde: ["{A} asciuga la mappa dalla nebbia vicino alla lanterna: scotta il doppio e va in cenere."],
        ferito: ["Nella nebbia {A} avvicina troppo il naso alla mappa calda: adesso ha le sopracciglia arricciate."],
        male: ["La mappa si fa tiepida: {A} la segue fino alle terme, mette l'accappatoio e non esce più dalla vasca."]
      },
      finale: ["La mappa fuma come una piastra sopra una duna: {A} ci frigge un uovo, poi sotto la sabbia trova un forziere.",
        "La mappa brucia sempre di più e {A} la molla: dove cade c'è una lastra, e sotto dobloni tiepidi."] },
    "Cane Fiuta-Tesori": { tag: "r",
      marina: {
        ok: ["La Marina si avvicina: il cane fiuta una grotta piena di profumo di salame, e {A} ci infila la nave.",
          "Il Commodoro sale a bordo: il cane gli porta un bastone, lui si mette a lanciarlo e {A} fila via."],
        perde: ["Il cane fiuta il pranzo sulla nave della Marina, ci salta sopra e ci resta: {A} lo saluta."],
        ferito: ["Il cane tira {A} dietro a un profumo di polpette: una scivolata sul ponte e le ginocchia verdi."],
        male: ["Il cane trascina {A} in una cascina piena di cuccioli da coccolare: chi se ne va più?"]
      },
      nebbia: {
        ok: ["Il cane abbaia ogni volta che sente uno scoglio: {A} gira il timone al primo bau.",
          "Nella nebbia il cane annusa l'aria e punta il muso a destra: {A} lo segue e sbuca nel sereno."],
        perde: ["Il cane sente un odore di braciole nella nebbia e nuota via a cercarlo: {A} resta col guinzaglio."],
        ferito: ["Il cane festeggia la fine della nebbia e lava la faccia di {A} a leccate: guance appiccicose."],
        male: ["Il cane fiuta una spiaggia con grigliata: {A} si siede a mangiare salsicce e non si alza più."]
      },
      finale: ["Il cane scava come un matto sotto un cespuglio, {A} gli dà una mano: tintinnano i dobloni!",
        "Il cane si siede su una pietra piatta e non si sposta: {A} la solleva e resta senza parole davanti all'oro."] },
    "Ologramma dell'Isola": { tag: "",
      marina: {
        ok: ["{A} proietta un'isola finta: il Commodoro ci cerca il molo per un'ora e la nave scappa.",
          "La Marina arriva: {A} proietta una roccia finta intorno alla nave, e il Commodoro tira dritto."],
        perde: ["Il Commodoro vuole l'isoletta luminosa come lampada da scrivania: porta via il proiettore di {A}."],
        ferito: ["{A} scappa dalla Marina e si siede su uno scoglio dell'ologramma: era aria, ora ha il fondoschiena viola."],
        male: ["Il Commodoro vuole isole luminose tutte le sere: {A} accetta poltrona, tisana e posto al circolo."]
      },
      nebbia: {
        ok: ["Nella nebbia {A} accende l'ologramma: gli scogli veri compaiono in miniatura e si evitano uno per uno.",
          "L'isola luminosa buca la nebbia e mostra la baia in rilievo: {A} ci infila un dito e sa dove entrare."],
        perde: ["La nebbia manda in corto il proiettore: l'isola fa zzz, sfarfalla e {A} si ritrova con una scatola muta."],
        ferito: ["{A} fissa al buio la lucina dell'isola troppo da vicino: adesso vede palmette verdi ovunque."],
        male: ["Nella nebbia {A} trova un'isola identica all'ologramma, amaca compresa: ci si trasferisce."]
      },
      finale: ["L'isola di luce e quella vera combaciano: il puntino che lampeggia cade su un pozzo, e {A} tira su oro.",
        "Nell'ologramma la collina si apre come un cofano: {A} sposta il cespuglio giusto e scopre la stanza d'oro."] },
    "Mappa del Mago": { tag: "",
      marina: {
        ok: ["La mappa del Mago accende una strada tra le rocce: {A} la imbocca, e dietro la strada si spegne.",
          "Il Commodoro vuole leggere la mappa: {A} gliela porge, e le scritte scappano tutte sul bordo."],
        perde: ["{A} chiede alla mappa di far sparire la Marina: la mappa si confonde, fa puff e sparisce lei."],
        ferito: ["La mappa lancia una scintilla per spaventare la Marina e brucia a {A} mezza frangia."],
        male: ["La mappa porta {A} nel castello del mago: c'è da mescolare pozioni, ed è un lavoro per la vita."]
      },
      nebbia: {
        ok: ["La mappa disegna da sola una lanterna che cammina davanti alla prua: {A} la segue fuori dalla nebbia.",
          "Nella nebbia {A} sussurra la parola magica: la mappa parla e avverte degli scogli, come una nonna."],
        perde: ["La nebbia entra nella mappa, le lettere starnutiscono e si volatilizzano: {A} resta col foglio bianco."],
        ferito: ["La mappa lancia un incantesimo contro la nebbia e a {A} spunta una coda di pavone."],
        male: ["La mappa sbaglia formula: {A} appare in un teatro, piace al pubblico e fa spettacoli ogni sera."]
      },
      finale: ["La mappa si illumina accanto a un albero cavo: {A} infila la mano ed ecco il tesoro del Mago!",
        "Le scritte scivolano giù dal foglio e corrono sulla sabbia: dove si fermano, {A} scopre il suo tesoro."] },
    "Radar del Tesoro": { tag: "r",
      marina: {
        ok: ["Il radar mostra la Marina come un puntino a forma di parrucca: {A} gira dalla parte opposta.",
          "Il radar fa bip su una fessura tra gli scogli: {A} ci entra di traverso e Pennacchio tira dritto."],
        perde: ["Il radar fa bip mentre il Commodoro fa il pisolino: lui si sveglia e lo porta via a {A}."],
        ferito: ["Il radar strilla mentre passa la Marina: {A} lo nasconde sotto il cappello e ora ha un fischio nelle orecchie."],
        male: ["Il radar trova tanto metallo: le pentole della caserma. {A} ci resta a cucinare e addio caccia."]
      },
      nebbia: {
        ok: ["Nella nebbia il radar disegna gli scogli come macchie verdi: {A} ci passa in mezzo senza un graffio.",
          "Bip a destra, bip a sinistra: {A} sterza a ritmo di radar e la nave esce dalla nebbia ballando. ¦ Bip."],
        perde: ["{A} si siede sul radar senza vederlo nella nebbia: il vetro fa crac e il puntino va in ferie."],
        ferito: ["{A} balla al bip del radar senza guardare avanti: fronte contro l'albero e un bel bernoccolo."],
        male: ["Il radar porta {A} al faro, c'è un divano morbido: un pisolino e la nave se ne va in punta di piedi."]
      },
      finale: ["Il bip diventa un fischio continuo sopra un mucchio di alghe: {A} le sposta e la pala fa clang su una cassa.",
        "Il radar lampeggia sotto la nave stessa: {A} cala un rampino e tira su dal fondale un baule gocciolante."] },
    "Lente che Vede Sottoterra": { tag: "",
      marina: {
        ok: ["La lente scova un varco stretto e profondo tra gli scogli: {A} ci passa, la grossa nave del Commodoro no.",
          "La lente vede sotto la sabbia un panino dimenticato: Pennacchio corre a scavarlo e {A} fila via."],
        perde: ["{A} abbaglia la Marina con la lente, ma un gabbiano va matto per le cose lucide: se la porta nel nido."],
        ferito: ["La lente concentra il sole mentre {A} spia la Marina: un bel pallino caldo sulla fronte."],
        male: ["La lente mostra a {A} una montagna di sale sotto la sabbia: meglio aprire una salina che cercare tesori."]
      },
      nebbia: {
        ok: ["Nella nebbia la lente vede gli scogli sott'acqua: {A} li schiva a uno a uno. ¦ Radar di vetro.",
          "La lente passa anche la nebbia: {A} vede il porto, il faro e perfino l'ombrello di un signore."],
        perde: ["{A} strofina sulla giacca la lente appannata: la lente schizza via dalle dita e, plof, è in mare."],
        ferito: ["A forza di tenere il naso sulla lente, {A} si ritrova con gli occhi incrociati per un'ora."],
        male: ["La lente mostra le conchiglie sotto la sabbia: {A} comincia a raccoglierle e addio caccia."]
      },
      finale: ["Sotto la spiaggia la lente scova un lucchetto d'argento: {A} scava fin lì e il baule è pieno!",
        "La lente fa luccicare le radici di una palma: {A} tira e viene su un baule pieno di perle!"] },
    "Cercametalli": { tag: "",
      marina: {
        ok: ["Il cercametalli suona per le medaglie di Pennacchio: {A} lo sente arrivare da lontano e cambia rotta.",
          "La Marina incalza: il cercametalli trova una catena sott'acqua, {A} la tira e chiude il canale dietro di sé."],
        perde: ["Il cercametalli si incolla ai bottoni di ferro del Commodoro, che porta via l'aggeggio di {A} tintinnando."],
        ferito: ["Scappando dalla Marina, {A} si fa cadere il cercametalli sul piede: ora saltella."],
        male: ["Il cercametalli trova le chiavi di mezza spiaggia: {A} ha inviti a pranzo per un anno e resta a terra."]
      },
      nebbia: {
        ok: ["Nella nebbia {A} immerge il cercametalli: suona sopra i relitti di ferro, e la nave li schiva uno a uno.",
          "Il cercametalli fa bip davanti a una boa che nessuno vede: {A} la usa come segnale e ritrova il canale."],
        perde: ["Nella nebbia il cercametalli suona sotto la prua: {A} si sporge troppo e l'aggeggio fa pluf."],
        ferito: ["Nella nebbia il cercametalli strilla nelle cuffie di {A}: ora risponde «eh?» a chiunque."],
        male: ["Nella nebbia il cercametalli porta {A} su una spiaggia piena di monetine: raccoglierle è bello, addio gara."]
      },
      finale: ["Il cercametalli suona per un tappo, un cucchiaio, poi urla: {A} scava e spunta un baule di ferro.",
        "Davanti a una parete di alghe il cercametalli strilla: {A} le strappa e trova una porta, con l'oro dietro."] },
    "Robot Cartografo": { tag: "r",
      marina: {
        ok: ["Il robot calcola una rotta dietro un faraglione: {A} ci si nasconde e la Marina passa oltre.",
          "Il Commodoro sale a bordo: il robot recita il regolamento al contrario, lui si confonde e {A} scappa."],
        perde: ["Il robot trova sulla nave della Marina la sua presa preferita e trasloca: {A} lo saluta."],
        ferito: ["Il robot stampa la rotta a raffica e il rotolo frusta {A}: ora ha il naso a strisce."],
        male: ["Il robot trova a {A} un posto negli uffici della Marina: poltrona comoda, e il tesoro lo cerchino altri."]
      },
      nebbia: {
        ok: ["Il robot accende due occhi a faretto: {A} vede il prossimo scoglio e lo scansa.",
          "Nella nebbia il robot fa bip sempre più forte: {A} vira, e lo scoglio scivola via di fianco."],
        perde: ["La nebbia arrugginisce il robot, che si mette a contare le gocce e non si ferma più: {A} lo lascia lì."],
        ferito: ["Nella nebbia il robot allunga il braccio per misurare e centra {A}: naso rosso come un semaforo."],
        male: ["Nella nebbia il robot annuncia «arrivati» in un porto qualunque: {A} apre un'officina e molla il mare."]
      },
      finale: ["«Ding», fa il robot davanti a una roccia a forma di dado: {A} la rotola via e l'oro abbaglia tutti.",
        "Il robot stampa l'ultima riga, «dieci passi e uno di lato»: {A} li fa, scava e trova il tesoro!"] },
    "Gufo che Conosce la Strada": { tag: "",
      marina: {
        ok: ["Il gufo gira la testa all'indietro, controlla la Marina e bubola a sinistra: {A} infila la caletta giusta.",
          "Il gufo si posa sul cappello del Commodoro e gli copre gli occhi: {A} scappa con comodo."],
        perde: ["Il Commodoro offre al gufo un cuscino in ufficio: l'uccello accetta e {A} non lo convince a tornare."],
        ferito: ["{A} imita il gufo per guardare dietro se arriva la Marina: la testa non gira così, e ora ha il torcicollo."],
        male: ["Il gufo nasconde {A} dalla Marina nel suo bosco: un sonnellino tira l'altro e la caccia va avanti senza."]
      },
      nebbia: {
        ok: ["Nella nebbia il gufo vede benissimo: vola avanti, bubola sopra ogni scoglio e {A} gira in tempo.",
          "{A} guarda dove punta il becco del gufo: lui si gira a ogni scoglio, e la nave passa."],
        perde: ["Il gufo sbadiglia in mezzo alla nebbia, si ficca in un nido comodo e {A} lo saluta con la mano."],
        ferito: ["Il gufo atterra sulla testa di {A} per vedere meglio: ora ha due file di graffietti tra i capelli."],
        male: ["Il gufo porta a una torre col camino acceso: {A} sprofonda in poltrona e la gara finisce lì."]
      },
      finale: ["Il gufo bubola tre volte sopra un tronco cavo: {A} ci infila il braccio e tira fuori un sacco di dobloni.",
        "A mezzanotte il gufo fissa un punto senza battere ciglio: {A} scava sotto le sue zampe e brilla il tesoro!"] },
    "Mosaico dell'Antico Tempio": { tag: "",
      marina: {
        ok: ["Sul mosaico c'è un passaggio a forma di serratura tra due scogli: {A} ci entra, Pennacchio resta fuori.",
          "Il Commodoro si incanta a contare le tessere del mosaico: {A} lo sfila piano piano e se ne va."],
        perde: ["Il Commodoro vuole il mosaico per il museo della Marina e lo sequestra: {A} lo guarda partire."],
        ferito: ["Un pezzo del mosaico salta via e finisce in fronte a {A}: un bel segno quadrato."],
        male: ["Il mosaico porta a un tempio che cerca una guida: {A} accetta, mette il cartellino e saluta la caccia."]
      },
      nebbia: {
        ok: ["Le tessere luccicano anche nel grigio: {A} legge la figura di uno scoglio e vira in tempo.",
          "Sul mosaico c'è un pesce con la bocca aperta verso nord: {A} segue il muso ed esce dalla nebbia."],
        perde: ["Nella nebbia la nave sobbalza e le tessere scivolano via una per una in mare, sotto il naso di {A}."],
        ferito: ["{A} inciampa nel mosaico nel grigio e si stampa un disegno di tessere sul ginocchio."],
        male: ["Nella nebbia {A} approda al tempio, incolla una tessera, poi cento: della caccia non si ricorda più."]
      },
      finale: ["Al sole disegnato sul mosaico manca un raggio: {A} preme il buco e il pavimento si apre sul tesoro!",
        "{A} conta le tessere blu fino alla tredicesima, la spinge e compare una sala di calici d'oro!"] },
    "Foto dal Drone": { tag: "",
      marina: {
        ok: ["Nella foto dall'alto c'è una cala nascosta dietro la roccia: {A} ci si infila e la Marina non la vede.",
          "Il Commodoro si vede nella foto dall'alto e si sistema la parrucca per un'ora: {A} se la svigna."],
        perde: ["La foto mostra il Commodoro in divieto di sosta: lui la strappa a {A} e la fa sparire."],
        ferito: ["{A} guarda la foto mentre fugge dalla Marina, non vede l'albero e si stampa il naso sul legno."],
        male: ["Nella foto c'è un villaggio con la piscina: {A} ci va, si tuffa e lascia il tesoro agli altri."]
      },
      nebbia: {
        ok: ["La foto è stata scattata col sole: {A} ci conta gli scogli e li evita tutti nella nebbia.",
          "Nella nebbia {A} confronta la foto con l'unico faro che si vede: così capisce dove girare la prua."],
        perde: ["La nebbia bagna la foto: i colori colano e a {A} resta in mano un quadrato azzurro."],
        ferito: ["{A} si avvicina la foto agli occhi per distinguere i puntini: ora guarda storto da un occhio."],
        male: ["{A} scambia una briciola sulla foto per la rotta: porta a una panetteria, e c'è da impastare a vita."]
      },
      finale: ["Dall'alto quattro palme fanno una freccia: {A} segue la punta, scosta le foglie e c'è un forziere.",
        "Nella foto, accanto all'ombra del drone, c'è un quadrato nella sabbia: {A} lo trova, è una botola sul tesoro!"] },
    "Anello che Indica la Strada": { tag: "",
      marina: {
        ok: ["L'anello tira il dito verso una grotta nascosta: {A} ci si infila e la Marina passa oltre.",
          "Il Commodoro ammira l'anello e si distrae a fissarlo: {A} cambia rotta sotto il suo naso."],
        perde: ["L'anello tira così forte contro la Marina che scappa dal dito di {A} e rotola in mare."],
        ferito: ["L'anello tira il dito di {A} di qua e di là: ora l'indice è lungo come una carota."],
        male: ["L'anello tira {A} in una gioielleria: ci sono mille anelli da provare e uscire non si riesce più."]
      },
      nebbia: {
        ok: ["Nel grigio l'anello si accende di verde e tira il braccio a sinistra: {A} lo segue senza urti.",
          "{A} alza l'anello nella nebbia: quello tira verso ovest, e a ovest c'è il sereno."],
        perde: ["Il freddo della nebbia rimpicciolisce il dito di {A}: l'anello scivola via, plin, nel mare."],
        ferito: ["L'anello tira la mano di {A} nel grigio, dritta contro l'albero: un dito gonfio come una salsiccia."],
        male: ["Nel grigio l'anello porta {A} da una nonna col tè sul fuoco: ci si trasferisce con le pantofole."]
      },
      finale: ["L'anello scotta e tira il dito verso terra: {A} scava proprio lì, ed ecco un forziere!",
        "L'anello entra in una roccia come una chiave: {A} dà un giro, e la montagna sputa monete. ¦ Aperto."] },
    "Quadro col Passaggio Segreto": { tag: "",
      marina: {
        ok: ["{A} appende il quadro, che mostra il mare aperto, davanti alla grotta: il Commodoro passa senza notarla.",
          "La Marina è a un passo: nel quadro c'è una porta nella scogliera, {A} trova quella vera e la attraversa."],
        perde: ["Il Commodoro adora l'arte: stacca il quadro dalle mani di {A} e lo porta al museo, con la cornice."],
        ferito: ["{A} scappa dalla Marina e prova a entrare nella porta dipinta: stonk, bernoccolo in fronte."],
        male: ["{A} segue il passaggio del quadro e sbuca nella sala da tè del museo: poltrona, pasticcini e basta mare."]
      },
      nebbia: {
        ok: ["Il quadro mostra due scogli con uno spiraglio in mezzo: {A} lo riconosce nel bianco e ci passa.",
          "{A} gratta un angolo del quadro e sotto la nebbia dipinta spunta la rotta: basta seguirla. ¦ Arte utile."],
        perde: ["La vernice del quadro si scioglie nella nebbia: a {A} resta una cornice vuota e le mani blu."],
        ferito: ["{A} tiene il quadro davanti al viso per confrontarlo e pesta un secchio: ora zoppica con classe."],
        male: ["Nella nebbia {A} trova la villetta dipinta nel quadro, prova il divano e decide di viverci."]
      },
      finale: ["Il quadro ha una porta sotto un faro: {A} trova il faro vero, preme la roccia e si apre un corridoio d'oro.",
        "{A} stacca la tela: dietro c'è una porticina vera, e dentro un baule pieno d'oro!"] },
    "Specchio che Mostra il Tesoro": { tag: "",
      marina: {
        ok: ["Lo specchio mostra un passaggio dietro una cascata: {A} ci si infila e la Marina non vuole bagnarsi.",
          "{A} gira lo specchio verso il Commodoro, che si vede la parrucca storta e torna indietro a sistemarla."],
        perde: ["{A} abbaglia la Marina con lo specchio, che scivola di mano e affonda tra i riflessi."],
        ferito: ["Lo specchio rimanda il sole in faccia a {A} mentre scappa: due macchioline negli occhi."],
        male: ["Lo specchio mostra a {A} la nonna con le lasagne pronte: si vira subito verso casa."]
      },
      nebbia: {
        ok: ["Nello specchio la nebbia non c'è: {A} guida guardando lì dentro e schiva ogni scoglio.",
          "Lo specchio mostra in piccolo la rotta col faro acceso: {A} copia la curva e sbuca al sole."],
        perde: ["Lo specchio si appanna, {A} ci soffia e strofina troppo: scappa di mano, splash."],
        ferito: ["Nella nebbia {A} guida guardando nello specchio, scambia destra e sinistra e dà una zuccata al timone."],
        male: ["Lo specchio fa vedere a {A} capelli da disastro: subito in un salone, e la caccia finisce lì."]
      },
      finale: ["Nello specchio brilla una pietra col muschio: {A} la ribalta e sotto luccica una montagna d'oro.",
        "Nello specchio {A} ha una corona e i piedi su una botola: la botola c'è davvero, ed è piena d'oro!"] },
    "Mappa del Pirata Fantasma": { tag: "r",
      marina: {
        ok: ["Il fantasma esce dalla mappa, fa «buu» al Commodoro, e lui si chiude in cabina: {A} passa.",
          "La mappa diventa trasparente e indica un passaggio che solo i fantasmi conoscono: {A} si infila."],
        perde: ["Il Commodoro chiede i documenti: il fantasma si riprende la mappa di {A} e sparisce."],
        ferito: ["Il fantasma urla «la Marina!» nell'orecchio di {A}: dallo spavento ora ha il singhiozzo."],
        male: ["Il fantasma nasconde {A} in cantina e tira fuori le carte: la briscola non finisce più."]
      },
      nebbia: {
        ok: ["Il fantasma va avanti nella nebbia con una lanterna verde: {A} segue la lucina e scansa gli scogli.",
          "La mappa sussurra «a dritta» con voce da cantina: {A} obbedisce e lo scoglio passa a un pelo."],
        perde: ["Il fantasma si offende perché {A} non dice grazie: soffia sulla mappa e la fa diventare nebbia."],
        ferito: ["Il fantasma appare all'improvviso nella nebbia: a {A} si drizzano i capelli e non tornano giù."],
        male: ["Il fantasma porta {A} a casa sua davanti al camino: si sta così bene che il mare è scordato."]
      },
      finale: ["Il fantasma si infila sotto terra e grida «è qui!»: {A} scava dov'è la voce e trova il forziere.",
        "La mappa mostra la branda del fantasma: {A} la trova in un relitto, la alza e brillano le monete!"] },
    "Pugnale con la Mappa sul Manico": { tag: "",
      marina: {
        ok: ["Sul manico c'è un passaggio a zig zag: {A} lo segue tra gli scogli e la Marina si perde.",
          "La Marina è vicina: {A} legge sul manico «grotta del granchio», e ci nasconde la nave."],
        perde: ["{A} taglia una corda della Marina: il pugnale scivola di mano e affonda con tutta la mappa."],
        ferito: ["{A} legge il manico correndo e se lo dà sul naso: rosso come un peperone."],
        male: ["{A} segue il manico fino alla bottega di chi l'ha inciso, e si mette a intagliare cucchiai per sempre."]
      },
      nebbia: {
        ok: ["Nella nebbia {A} legge il manico col pollice, come un libro in rilievo, e sa dove virare.",
          "Sul manico c'è un piccolo faro inciso: {A} cerca quello vero nel grigio e lo trova."],
        perde: ["Nella nebbia {A} inciampa: il pugnale vola oltre il parapetto e fa pluf, con tutta la mappa."],
        ferito: ["Nella nebbia {A} tiene il pugnale tra i denti per un'ora: ora sorride solo da un lato."],
        male: ["Nella nebbia {A} trova il bar di un arrotino gentile: ci si siede e di ripartire non si parla."]
      },
      finale: ["L'ultimo disegno è un sasso tondo: {A} lo trova, fa leva col pugnale e sotto c'è il tesoro!",
        "{A} infila il pugnale in una fessura della roccia: clic, e si spalanca la porta del tesoro."] },
    "Mappa Strappata a Metà": { tag: "",
      marina: {
        ok: ["La metà di {A} mostra proprio l'uscita: la nave sguscia via e la Marina non ha pensato alle uscite.",
          "{A} strappa anche l'altro angolo, lo lascia in acqua come esca: il Commodoro ci va dietro."],
        perde: ["Il Commodoro strappa a metà la metà, per farla pari, e a {A} restano coriandoli."],
        ferito: ["{A} disegna la parte mancante sul braccio per ricordarla e ora ha un'isola sul gomito."],
        male: ["La metà di {A} finisce a «paradiso»: era l'insegna di un campeggio, e ci si sta una meraviglia."]
      },
      nebbia: {
        ok: ["Sulla metà di {A} ci sono solo scogli: allora il mare libero è dall'altra parte. Si va di là, e funziona.",
          "Il bordo strappato ha la forma della costa: {A} lo segue col dito e la nave ci passa a filo."],
        perde: ["Il vento prende la mezza mappa di {A}, che vola a raggiungere l'altra metà chissà dove."],
        ferito: ["{A} strizza gli occhi cercando la metà che manca e si ritrova con un occhio solo aperto."],
        male: ["La strada si interrompe al bordo dello strappo: {A} scende proprio lì e apre una merceria."]
      },
      finale: ["La metà mancante {A} la disegna a occhio, sbaglia di poco e inciampa proprio sul baule giusto!",
        "Il punto giusto è sul bordo strappato: {A} scava al limite della spiaggia ed ecco l'oro!"] },
    "Mappa Macchiata di Caffè": { tag: "",
      marina: {
        ok: ["La macchia di caffè segna un grosso scoglio: {A} ci si nasconde dietro e la Marina passa oltre.",
          "Il Commodoro annusa la macchia, chiede un espresso e, mentre lo gira, {A} molla gli ormeggi e sparisce."],
        perde: ["Il Commodoro vuole pulire la macchia con la manica: cancella tutto e la rotta di {A} sparisce."],
        ferito: ["{A} lecca la macchia per capire se è fondo di mare: adesso non chiude occhio per tre notti."],
        male: ["La macchia segna un bar: {A} assaggia il cappuccino, ne ordina un secondo e la caccia finisce lì."]
      },
      nebbia: {
        ok: ["La macchia profuma ancora: {A} annusa verso il caffè del faro e la nebbia resta dietro.",
          "Il caffè ha bagnato proprio la zona pericolosa: {A} passa solo dove la carta è pulita. Perfetto."],
        perde: ["La nebbia bagna la mappa di {A}: la macchia si allarga e adesso si vede soltanto marrone."],
        ferito: ["{A} cerca il disegno sotto il caffè col naso sul foglio e ne riemerge con la punta marrone."],
        male: ["{A} segue l'odore di moka fino alla cucina di un faro: c'è poltrona, biscotti e zero fretta."]
      },
      finale: ["La macchia a forma di tazzina copre una palma: {A} la cerca, scava sotto ed ecco il forziere!",
        "Il cerchio lasciato dalla tazza segna un punto preciso: {A} scava lì e salta fuori un bauletto."] },
    "Mappa in una Lingua Sconosciuta": { tag: "",
      marina: {
        ok: ["{A} non capisce niente, tira a indovinare: la scritta misteriosa era «scorciatoia» in qualche lingua.",
          "Il Commodoro pretende una traduzione: {A} inventa una poesia sulle parrucche e lui, incantato, lascia andare."],
        perde: ["Il Commodoro porta la mappa di {A} dall'interprete di bordo, che se la tiene per studiarla."],
        ferito: ["{A} cerca di pronunciare il nome scritto e si annoda la lingua come un laccio."],
        male: ["{A} legge ad alta voce una frase a caso: era un invito a cena. Accetta subito e non riparte."]
      },
      nebbia: {
        ok: ["{A} dice ad alta voce la parola più strana: un faro straniero risponde e la nave segue la voce.",
          "Tra le scritte c'è un pesce che guarda a destra: {A} va dove guarda lui e passa liscio."],
        perde: ["La nebbia mescola tutti i ghirigori e {A} ha un foglio che non capisce nemmeno il disegnatore."],
        ferito: ["{A} si spreme le meningi nella nebbia per tradurre e adesso parla solo al contrario."],
        male: ["{A} finisce su un'isola dove si parla così: tra lezioni e pranzi, la nave riparte senza nessuno."]
      },
      finale: ["{A} impara l'ultima parola, «cactus»: scava sotto l'unico cactus e ne esce con le braccia piene d'oro.",
        "I ghirigori letti al contrario disegnano una freccia: {A} la segue e in punta c'è un baule."] },
    "Mappa Disegnata al Contrario": { tag: "",
      marina: {
        ok: ["{A} gira la mappa a testa in giù: ecco il passaggio tra gli scogli. Il Commodoro vira dalla parte sbagliata.",
          "Il Commodoro la legge al contrario e parte di corsa nella direzione opposta: {A} saluta col cappello."],
        perde: ["{A} si mette a testa in giù per leggerla meglio e la mappa sfugge dalle mani finendo in mare."],
        ferito: ["{A} legge la mappa stando a testa in giù e torna in piedi con la faccia rossa come un pomodoro."],
        male: ["Al contrario la mappa porta dritto al porto di partenza: {A} scende, saluta la mamma e cena a casa."]
      },
      nebbia: {
        ok: ["{A} legge la mappa allo specchio: nella nebbia tutto è chiaro e la nave fila senza toccare niente.",
          "Dove la mappa dice «sinistra» {A} va a destra, e proprio lì c'è il mare aperto. ¦ Funziona."],
        perde: ["{A} gira e rigira la mappa cercando il verso giusto, finché si strappa in coriandoli."],
        ferito: ["{A} legge con la testa tra le ginocchia, la schiena fa crac: ora cammina a forma di sedia a sdraio."],
        male: ["{A} capovolge la mappa, trova un luna park con la casa a testa in giù e ci si fa assumere."]
      },
      finale: ["La X era disegnata dall'altra parte del foglio: {A} lo rovescia, scava dietro la roccia ed ecco l'oro!",
        "Con la mappa a testa in giù anche il tesoro è in alto: {A} guarda sul soffitto della grotta e piove oro."] },
    "Mappa Comprata al Mercatino": { tag: "",
      marina: {
        ok: ["Il vecchio proprietario aveva segnato «scorciatoia per pagare meno porto»: {A} la prende, Marina seminata.",
          "Il Commodoro riconosce la sua vecchia mappa dell'infanzia, piange di nostalgia e lascia andare {A}."],
        perde: ["Il Commodoro vuole lo scontrino del mercatino, {A} non ce l'ha e la mappa resta a lui."],
        ferito: ["{A} scuote la mappa piena di polvere di soffitta e starnutisce come un trombone."],
        male: ["La mappa porta a una bancarella sull'isola: {A} si mette a vendere cianfrusaglie e gli affari volano."]
      },
      nebbia: {
        ok: ["{A} trova un appunto a matita «lo scoglio è qui, lo so bene»: lo evita, e aveva ragione.",
          "Sulla mappa c'è ancora l'adesivo col prezzo sopra lo scoglio: {A} lo tratta come un divieto."],
        perde: ["Il colore da due soldi si scioglie nella nebbia, e {A} resta con un foglio a righe."],
        ferito: ["{A} stacca l'adesivo del prezzo coi denti e ci resta con la linguaccia appiccicata al palato."],
        male: ["Sul retro c'è l'indirizzo del venditore: {A} va per il rimborso, si siede a tavola e non se ne va più."]
      },
      finale: ["Il venditore la dava per finta, ma la croce era vera: {A} scava e la pala urta un baule verissimo.",
        "{A} stacca l'adesivo del prezzo, sotto c'è una stella: scava lì e trova monete d'oro. ¦ Un affare."] },
    "Filastrocca della Nonna": { tag: "r",
      marina: {
        ok: ["«Passa tra i sassi come il filo nell'ago»: {A} infila gli scogli e la nave grossa del Commodoro no.",
          "{A} canta la filastrocca al Commodoro, lui pensa alla nonna, si mette in pigiama e rientra in porto."],
        perde: ["Il Commodoro grida col fischietto in mezzo alla strofa e {A} non ricorda più come continua."],
        ferito: ["La filastrocca dice «batti il piede tre volte»: {A} lo batte sul ferro e ora saltella su uno solo."],
        male: ["L'ultimo verso dice «torna che è pronto»: {A} non resiste, scende e va a tavola dalla nonna."]
      },
      nebbia: {
        ok: ["«Nebbia nebbiona, suona la campana»: {A} suona, il faro risponde e la nave trova la strada.",
          "La nonna diceva «maglia di lana e testa a sinistra»: {A} fa tutte e due e evita il grosso scoglio."],
        perde: ["{A} canta in coro coi gabbiani, loro cambiano le parole e la versione vera si perde per sempre."],
        ferito: ["{A} canta a squarciagola per orientarsi e alla fine ha un filo di voce da grillo."],
        male: ["La nonna diceva «se non vedi niente, fermati»: {A} si ferma sull'isola e mette su il minestrone."]
      },
      finale: ["«Sotto il fico dove il gatto ha il nido»: {A} sposta il gatto, che dormiva su un sacco d'oro.",
        "L'ultima rima finisce in «-oro»: {A} scava dove l'eco risponde «oro» e la pala fa subito dlin."] },
    "Coordinate Recitate dal Pappagallo": { tag: "r",
      marina: {
        ok: ["Il pappagallo delle coordinate grida «dodici gradi a manca!»: {A} vira di colpo e la Marina è persa.",
          "La voce rifà il fischietto di Pennacchio: i marinai si mettono sull'attenti e {A} passa."],
        perde: ["Il Commodoro offre al pappagallo un posto in ufficio: accetta subito, e le coordinate di {A} con lui."],
        ferito: ["Il pappagallo recita le coordinate nell'orecchio di {A} così forte che adesso ci sente doppio."],
        male: ["Le coordinate portano alla fiera dei semi: {A} compra un sacco di miglio e torna a casa dai canarini."]
      },
      nebbia: {
        ok: ["Nella nebbia il pennuto canta le coordinate come uno stornello: {A} va a tempo e passa liscio.",
          "A ogni scoglio la bestiola grida «occhio!»: {A} si scansa in tempo e la prua è salva."],
        perde: ["Il pappagallo si annoia, cambia numeri a caso e vola a cercare un faro: a {A} resta il silenzio."],
        ferito: ["{A} fa l'eco delle coordinate con tanto zelo che non smette più di gracchiare."],
        male: ["La voce recita «tre gradi a nord: zuccheri»: {A} scende in pasticceria e la nave va senza nessuno."]
      },
      finale: ["«Sessantadue, otto, sotto la scala!»: {A} solleva il primo scalino di pietra e trova i dobloni.",
        "Il pappagallo grida l'ultimo numero, dieci: alla decima palma {A} affonda la pala nell'oro."] },
    "Mappa con Due X": { tag: "",
      marina: {
        ok: ["{A} urla «di qua!» verso la prima X: il Commodoro ci corre, e la nave fila verso la seconda.",
          "Tra le due X c'è un canale strettissimo: {A} ci passa di mezzo e la Marina resta a fischiare."],
        perde: ["Il Commodoro taglia la mappa a metà, «una X a testa», e la parte di {A} vola via dal parapetto."],
        ferito: ["{A} guarda una X con un occhio e l'altra con l'altro: ora ha gli occhi incrociati."],
        male: ["{A} sbaglia X e sbarca su un'isola con un solo abitante e la tavola pronta. Si ferma a cena, e a colazione."]
      },
      nebbia: {
        ok: ["Ogni X è un faro: {A} tiene il primo a destra e il secondo a sinistra, e passa nel mezzo.",
          "{A} tira a sorte tra le due X con un soldino, indovina la rotta e la nebbia si apre. ¦ Fortuna sì."],
        perde: ["La mano destra di {A} vuole una X, la sinistra l'altra: tirano tanto che la mappa si strappa."],
        ferito: ["{A} va un po' verso una X e un po' verso l'altra: a forza di zigzag ha il mal di mare."],
        male: ["{A} manda la nave a una X, rema fino all'altra in scialuppa e ci apre una scuola per gabbiani."]
      },
      finale: ["La prima X è vuota. {A} sbuffa, va alla seconda e la pala sbatte su un baule che tintinna.",
        "{A} traccia una riga tra le due X, scava a metà strada e sprofonda nell'oro fino alle ginocchia."] },
    "Mappa dell'Isola Accanto": { tag: "",
      marina: {
        ok: ["{A} usa le secche dell'isola accanto, che continuano fin qui: il Commodoro si incaglia sul bordo.",
          "Il Commodoro guarda la mappa, capisce che è un altro posto e saluta {A} senza multe."],
        perde: ["Il Commodoro scrive «isola sbagliata» in rosso su tutta la mappa e la porta via a {A}."],
        ferito: ["{A} gira la mappa cercando di farla combaciare con la costa e si annoda i polsi."],
        male: ["{A} segue la mappa sull'isola accanto, si mette in coda al mercato del pesce e della caccia chissà."]
      },
      nebbia: {
        ok: ["{A} usa la mappa al contrario: dove lì c'è terra, qui c'è mare. Nave salva. ¦ Logico.",
          "Nella nebbia si sente il campanile dell'isola accanto: {A} lo trova sulla mappa e capisce dov'è."],
        perde: ["{A} fa un aeroplanino per mandarla all'isola giusta e il vento la porta via davvero."],
        ferito: ["{A} cerca sulla mappa uno scoglio che qui non c'è e sbatte la fronte su quello che c'è."],
        male: ["La mappa giura che lì davanti c'è il porto: {A} va a nuoto, trova una spiaggia stupenda e si ferma."]
      },
      finale: ["La mappa è dell'isola accanto ma il pozzo c'è anche qui: {A} cala il secchio e tira su l'oro.",
        "{A} guarda la mappa controluce: il disegno capovolto segna la palma giusta, con un baule sotto."] },
    "Foto Sfocata della Mappa": { tag: "",
      marina: {
        ok: ["Nella foto c'è una macchia che pare un canale: {A} ci crede, ci entra ed è davvero un canale.",
          "Il Commodoro cerca di leggere la foto, si avvicina, si allontana e finisce in mare: {A} via."],
        perde: ["{A} mostra la foto al Commodoro, che la scambia per il suo ritratto da giovane e la incornicia."],
        ferito: ["{A} strizza gli occhi per mettere a fuoco la foto e ora resta con la faccia da limone."],
        male: ["Dietro la foto c'è l'indirizzo del fotografo: {A} va a protestare e si ferma a cena."]
      },
      nebbia: {
        ok: ["Con la nebbia anche il mare è sfocato, proprio come nella foto: {A} riconosce ogni macchia e passa.",
          "La foto mostra un fanale giallo tremolante: {A} ne vede uno uguale nel grigio e punta lì. ¦ Scatto."],
        perde: ["L'umidità scioglie il colore della foto: a {A} resta in mano un cartoncino bianco."],
        ferito: ["{A} tiene la foto incollata agli occhi per vedere qualcosa e finisce col naso contro il timone."],
        male: ["Nella foto, sfocata, pare di vedere un hotel: {A} lo cerca, lo trova, prenota e la caccia finisce."]
      },
      finale: ["La macchia rosa nella foto era un fenicottero: {A} scava dove sta fermo e c'è un baule rosa.",
        "{A} allontana la foto a braccio teso, finalmente compare una X: corre lì, scava e c'è l'oro."] },
    "Mappa in Codice": { tag: "",
      marina: {
        ok: ["{A} decifra i numeri in un lampo: dicono «dietro lo scoglio c'è un nascondiglio», e la Marina tira dritto.",
          "Il Commodoro adora i numeri e si mette a fare conti sulla mappa: {A} ha tutto il tempo di sparire."],
        perde: ["Il Commodoro scambia il codice per la sua dichiarazione delle tasse e porta la mappa di {A} in ufficio."],
        ferito: ["{A} conta i numeri sulle dita così in fretta che si annoda il mignolo col pollice."],
        male: ["{A} decifra tutta la notte e viene fuori «pizza da Gino, tavolo 9»: ci va, ordina e addio caccia."]
      },
      nebbia: {
        ok: ["Il codice dice «cinque rintocchi, poi a destra»: {A} conta le campane nella nebbia, gira e passa.",
          "La chiave del codice è l'alfabeto dei nonni: {A} la canta piano e gli scogli sono alle spalle."],
        perde: ["La nebbia impasta i numeri e, di quella chiave segreta, a {A} non torna più in mente nulla."],
        ferito: ["{A} fa le addizioni ad alta voce al buio e finisce con le tempie che pulsano come tamburi."],
        male: ["Il codice dà l'indirizzo di un circolo di enigmisti: {A} si siede, chiede un'altra matita e la nave parte."]
      },
      finale: ["I numeri sono passi: {A} ne fa sette avanti e due a destra, scava e trova il forziere!",
        "L'ultimo numero è una data: {A} la trova incisa su un sasso, lo sposta e c'è un mare di monete."] },
    "Mappa Senza Nomi": { tag: "",
      marina: {
        ok: ["Il Commodoro non trova un solo nome da mettere sul verbale e lascia andare {A}: regolamento pagina 40.",
          "{A} riconosce la forma di un'isola a ciambella, ci si nasconde nel buco e la Marina non la trova."],
        perde: ["Il Commodoro si mette a scrivere i nomi sulla mappa con la penna, e non la ridà più a {A}."],
        ferito: ["{A} inventa nomi per tutti gli scogli ad alta voce e perde la voce a forza di gridarli."],
        male: ["Senza nomi le isole si somigliano: {A} sbarca su una con un chiosco di granite e non riparte."]
      },
      nebbia: {
        ok: ["{A} conta le forme: scoglio a gatto, scoglio a pera. Il gatto a sinistra, e la nave passa.",
          "Senza scritte la mappa è tutta disegni: {A} li segue col dito nella nebbia come un fumetto."],
        perde: ["La nebbia bagna la mappa e gli scarabocchi si sciolgono: {A} resta con un foglio grigio."],
        ferito: ["{A} si avvicina al disegno di una roccia e sbatte col naso su quella vera."],
        male: ["{A} scambia la palma disegnata per quella di casa, sbarca e si mette a curare il giardino."]
      },
      finale: ["Niente nomi, solo una scarpa disegnata: {A} trova lo scoglio a scarpa e dentro è piena di dobloni.",
        "La mappa mostra un'isola a forma di cuore: {A} scava nel centro e tira fuori collane di perle."] },
    "Indovinello in Rima": { tag: "",
      marina: {
        ok: ["«Dietro al sasso a pancia tonda, passa e lascia lì la ronda»: {A} ci passa, la Marina no.",
          "{A} recita l'indovinello a Pennacchio: lui ci pensa ancora mentre la nave è già sparita."],
        perde: ["Il Commodoro risolve l'indovinello per primo e si porta via il foglio: a {A} resta mezza rima."],
        ferito: ["{A} cerca la rima a testa in giù, ci pensa troppo e gli fuma il cervello."],
        male: ["«Dove inforna la nonnina, resti fino alla mattina»: {A} ci va, e la rima aveva ragione."]
      },
      nebbia: {
        ok: ["«Gira a tre quando senti il re»: un gabbiano fa «re, re», {A} conta fino a tre e vira.",
          "La rima dice «segui chi canta»: {A} segue il canto di una balena fino al mare aperto."],
        perde: ["{A} si confonde con le rime e dice «mare, sale, pane»: l'indovinello è sparito."],
        ferito: ["{A} parla solo in rima da quando ci ha pensato, e non sa più come fermarsi."],
        male: ["L'ultima rima dice «scendi giù»: {A} scende, l'acqua è calda e la compagnia ottima."]
      },
      finale: ["La soluzione è «il fico»: {A} scava sotto il fico più grande e tra le radici luccica l'oro.",
        "{A} capisce l'ultima rima, batte tre volte sul sasso e la sabbia si apre sul tesoro!"] },
    "Mappa Rosicchiata dai Topi": { tag: "",
      marina: {
        ok: ["I topi hanno mangiato un tratto di scogli: {A} ci crede, punta lì e scopre un buco vero tra le rocce.",
          "{A} passa la mappa bucata al Commodoro, ne escono due topini e Pennacchio scappa in cima all'albero."],
        perde: ["I topi sentono i biscotti del Commodoro e traslocano da lui, con la mappa di {A} tra i denti."],
        ferito: ["{A} sbircia da un buco della mappa e un topino sbuca dall'altro lato a pizzicare il naso: ahi."],
        male: ["La rotta rimasta porta dritta al formaggificio dell'isola: {A} assaggia una fetta e non riparte più."]
      },
      nebbia: {
        ok: ["Un topino è ancora dentro la mappa: {A} lo segue col naso, lui sente la terra e guida tutti al largo.",
          "{A} avvicina un occhio a un buco della mappa come a un cannocchiale e vede la rotta libera."],
        perde: ["I topi tornano per il bis nel buio: di quella mappa a {A} restano solo coriandoli."],
        ferito: ["{A} scaccia un topo a occhi chiusi, si dà la mappa in faccia e ci si stampa il segno dei dentini."],
        male: ["{A} segue i topi fino alla dispensa più ricca dell'isola e si accampa tra le forme di formaggio."]
      },
      finale: ["{A} mette la mappa contro il sole: un buco ha la forma di una palma, e sotto quella c'è l'oro.",
        "I topi non hanno mangiato la X, troppo dura: {A} scava proprio lì e sbuca un baule sano."] },
    "Guida Turistica dei Caraibi": { tag: "",
      marina: {
        ok: ["La guida segnala «cala poco frequentata, tre stelle»: {A} ci si nasconde e la Marina non ci arriva.",
          "{A} legge a Pennacchio le recensioni del porto vicino: lui ci corre a protestare e la via è libera."],
        perde: ["Il Commodoro sfoglia la guida, si innamora di un resort, se la porta a casa: la mappa di {A} è persa."],
        ferito: ["{A} segue il consiglio «prova il peperoncino locale» e sputa fiamme per tutta la manovra."],
        male: ["La guida dà cinque stelle a una spiaggia: {A} prova il lettino e della caccia non si ricorda più."]
      },
      nebbia: {
        ok: ["La guida dice «al faro si sente la steel band»: {A} segue il ritmo del tamburo fuori dal grigio.",
          "A pagina 58 c'è una foto dello scoglio a forma di gallina: {A} la riconosce al volo e scarta."],
        perde: ["La guida si inzuppa e le pagine si incollano in un mattone: per {A} non c'è più niente da sfogliare."],
        ferito: ["{A} legge le recensioni nella nebbia a due centimetri e fa una macchia d'inchiostro sul naso."],
        male: ["La guida consiglia «fermarsi un giorno»: {A} prenota, poi prenota il secondo, e poi tutto il mese."]
      },
      finale: ["In fondo, tra le curiosità, c'è «qui si dice sia sepolto un tesoro»: {A} ci va e scava. È vero!",
        "La guida ha un buono: «scava qui, il cocco è in omaggio». {A} scava e sotto il cocco c'è l'oro."] },
    "Cartolina dell'Isola": { tag: "",
      marina: {
        ok: ["Sulla cartolina c'è un arco di scogli dietro la spiaggia: {A} ci passa sotto e la Marina non lo vede.",
          "Il Commodoro legge «saluti e baci», si commuove pensando alla nonna e lascia andare {A}."],
        perde: ["Il Commodoro colleziona cartoline: ringrazia {A} di cuore e infila la mappa nel suo album."],
        ferito: ["{A} si fa aria con la cartolina, l'angolo fa il solletico al naso e gli starnuti durano un'ora."],
        male: ["La cartolina dice «venite, si sta benissimo»: {A} ci va, è vero, e la caccia finisce lì."]
      },
      nebbia: {
        ok: ["{A} tiene la cartolina davanti agli occhi: quando il faro combacia con la foto, la rotta è giusta.",
          "Sul retro c'è scritto «dal molo si vede il tramonto»: {A} cerca il rosso nella nebbia e lo trova."],
        perde: ["Un gabbiano vede il francobollo luccicare, lo becca e si porta via la cartolina di {A}."],
        ferito: ["{A} annusa la cartolina per sentire l'isola e si ritrova una vecchia caramella attaccata al naso."],
        male: ["{A} riconosce la spiaggia della foto, sbarca e si mette a vendere cocco ai turisti."]
      },
      finale: ["La palma storta della foto è lì davanti: {A} scava ai suoi piedi e la pala fa dong su un baule.",
        "Sulla cartolina c'è una finestrella sul monte: {A} sale, la apre e ne rotolano giù monete d'oro."] },
    "Mappa Vecchia di Trecento Anni": { tag: "",
      marina: {
        ok: ["La mappa mostra un passaggio che il mare ha dimenticato: {A} ci entra, la Marina non lo conosce.",
          "Il Commodoro vuole la multa per la mappa scaduta, ma cerca il modulo tra seicento pagine: {A} va."],
        perde: ["{A} apre la mappa davanti al Commodoro, lui starnutisce e trecento anni diventano polvere."],
        ferito: ["{A} soffia la polvere di tre secoli e tossisce come una vecchia stufa."],
        male: ["La mappa segna una locanda chiusa da secoli: {A} la riapre e per la caccia non ha più tempo."]
      },
      nebbia: {
        ok: ["Trecento anni di macchie di caffè dei capitani di prima: {A} le segue come briciole e passa.",
          "{A} legge il consiglio antico «fischia e aspetta»: l'eco torna dallo scoglio e la nave lo aggira."],
        perde: ["La nebbia inzuppa la carta vecchissima, che si sfarina tra le dita di {A}."],
        ferito: ["{A} segue le frecce antiche col dito, che resta nero di inchiostro di tre secoli."],
        male: ["La mappa dice «qui la gente è gentile»: {A} controlla, è ancora vero, e non riparte più."]
      },
      finale: ["L'albero della mappa oggi è enorme: {A} scava tra le radici e tocca una cassa piena d'oro antico.",
        "{A} segue l'inchiostro sbiadito fino a un pozzo murato: dietro un mattone c'è un sacco d'oro."] },
    "Mappa Scritta col Succo di Limone": { tag: "",
      marina: {
        ok: ["{A} scalda la mappa sulla lanterna e appare la rotta: la Marina non ha visto niente, era invisibile.",
          "Il Commodoro chiede la mappa, {A} mostra il foglio bianco e lui chiede scusa e va a cercarne altrove."],
        perde: ["Il Commodoro scambia la mappa di {A} per la ricetta della limonata di sua zia e se la porta via."],
        ferito: ["{A} annusa il foglio per cercare le parole e si scotta la punta del naso alla candela."],
        male: ["Le righe compaiono e dicono «limonata gratis a destra»: {A} ci va e ci passa l'estate."]
      },
      nebbia: {
        ok: ["Il calore del lumino fa brillare la scritta nel grigio: {A} legge la rotta e nessuno si bagna.",
          "{A} sparge il profumo di limone e un gabbiano goloso vola avanti a fare da apripista."],
        perde: ["L'umidità lava via il succo di limone, gocciola sul ponte e {A} ha in mano un foglio e basta."],
        ferito: ["{A} si mette troppo vicino alla fiamma per leggere e si brucia le sopracciglia."],
        male: ["Il limone attira un baracchino di granite su uno scoglio: {A} scende, ordina e non torna più."]
      },
      finale: ["{A} scalda la mappa, compare «sotto il limone»: scava e tra le radici rotolano dobloni.",
        "Alla lanterna il foglio dice «guarda i tuoi piedi»: {A} scava e affonda nelle monete."] },
    "Mappa dentro il Carillon": { tag: "",
      marina: {
        ok: ["{A} gira la chiavetta: la ballerina punta il dito su un varco e la nave ci si infila danzando.",
          "{A} apre il carillon: suona la ninna nanna di Pennacchio, il Commodoro sbadiglia e va a nanna."],
        perde: ["Il Commodoro gira la chiave finché il carillon esplode: della mappa di {A} restano solo molle."],
        ferito: ["{A} gira la chiavetta troppo forte, il coperchio scatta e pizzica il dito: ahi, ahi."],
        male: ["La musica porta a un teatro sull'isola: {A} ci va, fa un giro di valzer e non esce più."]
      },
      nebbia: {
        ok: ["La nota più alta suona quando la prua è dritta: {A} gira il timone seguendo la musica, e passa.",
          "Il carillon tintinna a ogni scoglio vicino: {A} ascolta, scarta, e si ritrova al largo."],
        perde: ["La nebbia arrugginisce la molla, il carillon fa pling e tace: con lei sparisce la rotta di {A}."],
        ferito: ["{A} canticchia la melodia per orientarsi e non riesce più a smettere, anche dormendo."],
        male: ["La melodia porta da una nonna coi biscotti: {A} ne accetta uno, poi dieci, e la nave è partita."]
      },
      finale: ["Finita la canzone si apre un cassettino: {A} segue il disegnino e scopre una grotta che brilla.",
        "La ballerina si ferma e guarda una palma: {A} scava lì e viene su un baule a ritmo di valzer."] },
    "Canzone del Vecchio Marinaio": { tag: "r",
      marina: {
        ok: ["La strofa dice «dietro il faro c'è il buco»: {A} la canta, ci si infila e la Marina passa oltre.",
          "{A} canta così forte che il Commodoro si tappa le orecchie, gira la nave e scappa. ¦ Che acuto."],
        perde: ["Il Commodoro vieta la canzone per regolamento: a furia di non cantarla, {A} la dimentica."],
        ferito: ["{A} canta il ritornello a squarciagola e resta con un filo di voce da topo."],
        male: ["L'oste del porto sente la canzone: {A} firma un contratto e canta lì tutte le sere."]
      },
      nebbia: {
        ok: ["{A} arriva al verso «abbaia la roccia», sente l'eco che fa bau e gira il timone in tempo.",
          "Ogni strofa dura quanto un tratto di mare: {A} vira a ogni ritornello e la nebbia è passata."],
        perde: ["Un gabbiano strilla sopra la voce di {A}, confonde tutte le parole e la canzone è persa."],
        ferito: ["{A} canta a bocca spalancata nella nebbia, ingoia un moscerino e si prende il singhiozzo."],
        male: ["La canzone dice «chi ha sonno scende a terra»: {A} sbadiglia, scende e trova un letto morbido."]
      },
      finale: ["La strofa dice «l'albero che ride»: {A} trova un tronco con la bocca e dentro c'è oro fino ai denti.",
        "{A} canta l'ultima nota sulla spiaggia, la sabbia trema e ne spunta il forziere!"] },
    "Mappa su un Ventaglio": { tag: "",
      marina: {
        ok: ["{A} apre il ventaglio di scatto e in una piega c'è un canale segreto: la Marina non sa nemmeno che esiste.",
          "{A} si sventola con grazia davanti a Pennacchio, lui fa la riverenza e lascia passare."],
        perde: ["Il Commodoro ha caldo, prende il ventaglio per sé e {A} resta a sudare senza mappa."],
        ferito: ["{A} chiude il ventaglio di scatto troppo vicino e si ritrova una riga rossa sul naso."],
        male: ["La mappa a ventaglio porta a una festa da ballo: {A} si innamora del valzer e non riparte."]
      },
      nebbia: {
        ok: ["{A} sventola la nebbia via con la mappa, giusto quel poco per vedere lo scoglio e scansarlo.",
          "Ogni stecca è una virata: {A} apre il ventaglio stecca dopo stecca e la nave sbuca al sole."],
        perde: ["Una raffica apre il ventaglio di {A} come un aquilone e lo porta via volando."],
        ferito: ["{A} si sventola così forte da prendersi il torcicollo per il colpo d'aria."],
        male: ["Il ventaglio punta a un salottino con le tende e il tè: {A} si accomoda e basta."]
      },
      finale: ["Chiuso a metà, il ventaglio disegna una freccia: {A} la segue fino a una grotta piena di monete.",
        "{A} apre il ventaglio al tramonto: l'ultima stecca indica un sasso, e sotto c'è un baule."] },
    "Mappa Ricamata sul Tappeto": { tag: "",
      marina: {
        ok: ["{A} stende il tappeto sul ponte, segue il filo dorato e la nave si infila dove la Marina non passa.",
          "Il Commodoro sale a bordo, {A} lo invita a togliersi le scarpe: lui ci perde un'ora e si scorda tutto."],
        perde: ["{A} scuote il tappeto dal parapetto per levare le briciole, con vento: la mappa decolla."],
        ferito: ["{A} si arrotola nel tappeto per nascondere la mappa e ci resta, rigido come un salame."],
        male: ["{A} si sdraia sul tappeto per leggerlo bene: è così morbido che dorme fino al ritorno in porto."]
      },
      nebbia: {
        ok: ["Il ricamo ha gli scogli in rilievo: {A} ci cammina sopra a piedi nudi, li sente e li schiva.",
          "Un nodo grosso del ricamo segna il faro: {A} lo tocca col dito, gira il timone e la prua va dritta."],
        perde: ["Il tappeto si inzuppa di nebbia, pesa come un bue e scivola di mano a {A} fino in fondo al mare."],
        ferito: ["{A} inciampa nella frangia del tappeto nel grigio e atterra sul ginocchio a forma di uovo."],
        male: ["Nel ricamo c'è un divano: {A} lo trova vero sull'isola, si siede e di alzarsi non se ne parla."]
      },
      finale: ["Un filo rosso gira intorno a una sola palma: {A} scava e il filo finisce al manico di un baule.",
        "Sotto il centrino c'è cucito un pozzo segreto: {A} lo trova sull'isola e giù brillano le monete."] },
    "Puzzle con un Pezzo Mancante": { tag: "",
      marina: {
        ok: ["Il pezzo mancante ha la forma di una baia: {A} la trova vera, ci entra e la Marina resta fuori.",
          "Il Commodoro cerca il pezzo mancante a quattro zampe sul ponte: {A} intanto alza le vele."],
        perde: ["Il Commodoro non sopporta i puzzle incompleti, lo butta per aria con rabbia e {A} resta con una scatola vuota."],
        ferito: ["{A} cerca il pezzo sotto il tavolo, si alza di scatto e si stampa il bordo sulla testa."],
        male: ["Il pezzo è in un negozio di giochi: {A} esce con un puzzle da cinquemila e saluta la nave."]
      },
      nebbia: {
        ok: ["{A} mette il dito nel buco del puzzle: coincide con un varco tra gli scogli, e la nave ci passa.",
          "Ogni pezzo liscio è mare, ogni pezzo ruvido è roccia: {A} li sente al tatto e schiva il guaio."],
        perde: ["Un soffio umido gonfia il cartone, i pezzi si staccano e la mappa di {A} galleggia a pezzetti."],
        ferito: ["{A} fissa il buco per indovinare cosa c'era e adesso vede buchi dappertutto."],
        male: ["{A} trova il pezzo mancante nella tasca di un pescatore, che invita a pranzo: la gara finisce lì."]
      },
      finale: ["{A} guarda nel buco del puzzle come da una finestrella, riconosce lo scoglio e ci scava l'oro.",
        "Il pezzo mancante è piantato nella sabbia: {A} lo tira su e sotto spunta il coperchio di un baule."] },
    "Racconto di un Vecchio al Porto": { tag: "",
      marina: {
        ok: ["Il vecchio l'aveva detto, lì il fondo è basso: {A} ci passa e il barcone del Commodoro si incaglia.",
          "{A} attacca a raccontare a Pennacchio la storia del vecchio, lunghissima: lui si addormenta in piedi."],
        perde: ["{A} ripete il racconto al Commodoro, che lo scrive sul registro e lo sequestra: ora è segreto."],
        ferito: ["{A} si ricorda «remare forte» e rema tanto che ora ha le braccia di gelatina."],
        male: ["Il racconto finiva con «e lì fanno una zuppa buonissima»: {A} ci va e si dimentica del resto."]
      },
      nebbia: {
        ok: ["Il vecchio aveva detto «il cane del faro abbaia sempre»: {A} sente bau e vira dalla parte giusta.",
          "{A} ripete piano le parole del vecchio come una filastrocca e la nave evita ogni scoglio."],
        perde: ["Erano due isole o tre? {A} si confonde, il racconto si sbriciola e non torna più in mente."],
        ferito: ["{A} imita la voce rauca del vecchio per ricordare meglio, e adesso non riesce più a smettere."],
        male: ["Il vecchio aveva detto «scendi quando vedi la panchina»: {A} la vede, si siede e sta benissimo."]
      },
      finale: ["«Sotto il pozzo senza acqua»: il vecchio aveva ragione. {A} scende e risale col forziere!",
        "Il vecchio diceva «dove starnutisci, scava»: {A} fa etciù, scava e la sabbia è piena di monete."] },
    "Mappa Copiata di Fretta": { tag: "",
      marina: {
        ok: ["Uno scarabocchio frettoloso era un passaggio: {A} ci si tuffa con la nave, la Marina non ci crede.",
          "Il Commodoro non capisce un solo scarabocchio di {A}, si offende e se ne va a lezione di lettura."],
        perde: ["Il Commodoro vuole rifarla in bella copia e sparisce in ufficio con la mappa di {A}."],
        ferito: ["{A} ricopia la mappa mentre scappa e si fa un tatuaggio di inchiostro sul mento."],
        male: ["{A} legge «isola» al posto di «insidia», sbarca, trova le amache e alla gara non pensa più."]
      },
      nebbia: {
        ok: ["La freccia storta per la fretta punta proprio al mare libero: {A} la segue e va bene.",
          "{A} si ricorda cosa voleva scrivere in quel ghirigoro: «scoglio». E vira in tempo."],
        perde: ["L'inchiostro non era ancora asciutto: la nebbia lo trascina via e {A} ha solo macchie."],
        ferito: ["{A} avvicina il naso per decifrare la scritta e torna con la punta nera."],
        male: ["{A} legge un 7 dove c’era un 1, finisce al molo di casa e trova il pranzo ancora caldo."]
      },
      finale: ["La X era un po' sbilenca per la fretta: {A} scava un passo più in là ed ecco l'oro!",
        "Il ghirigoro finale era un albero: {A} lo trova, e tra le radici spunta un baule."] },
    "Messaggio in Bottiglia": { tag: "",
      marina: {
        ok: ["Il biglietto dice «passa dalla grotta, lì è basso»: {A} ci passa leggero, il Commodoro si arena.",
          "{A} butta la bottiglia in mare: il Commodoro, per regolamento, deve ripescarla. Intanto si scappa."],
        perde: ["{A} stappa la bottiglia in fretta, il messaggio vola in mare e rimane solo il tappo."],
        ferito: ["{A} scuote la bottiglia per far uscire il messaggio e la stappa di colpo: il tappo sul naso."],
        male: ["Il biglietto cercava un quarto per le carte: {A} scende sull'isola e la partita non finisce mai."]
      },
      nebbia: {
        ok: ["{A} cala la bottiglia in acqua con uno spago: la corrente la porta al largo e la nave la segue.",
          "{A} soffia nel collo della bottiglia: fa tuuu come una sirena e le barche rispondono, via libera."],
        perde: ["La bottiglia scivola di mano a {A}, fa glu glu, va a fondo e col messaggio se ne va la rotta."],
        ferito: ["{A} guarda dentro la bottiglia per leggere nel grigio e ci resta con un occhio tondo verde."],
        male: ["Il messaggio dice «qui la merenda è gratis»: {A} va a controllare, prende tre fette e non torna."]
      },
      finale: ["Il biglietto dice «scava dove la bottiglia fa toc»: {A} la batte sulla sabbia, toc, e c'è un baule.",
        "{A} usa il vetro della bottiglia come lente, scopre una X sotto le alghe e lì sotto c'è l'oro."] },
    "Mappa Vista in Sogno": { tag: "",
      marina: {
        ok: ["{A} schiaccia un pisolino di tre minuti, risogna la rotta, si sveglia e semina la Marina.",
          "{A} racconta il sogno al Commodoro, sbadiglio dopo sbadiglio: lui si addormenta in piedi."],
        perde: ["Il Commodoro fischia e {A} si sveglia di soprassalto: il sogno, con la mappa, è svanito."],
        ferito: ["{A} si addormenta in piedi per ricordare il sogno e finisce col naso impigliato tra le corde."],
        male: ["{A} sogna un materasso, lo ritrova sull'isola, ci si sdraia sopra e chi si alza più."]
      },
      nebbia: {
        ok: ["Nel sogno una sirena diceva «a destra»: {A} la sente anche adesso, va a destra e passa.",
          "{A} racconta il sogno ad alta voce: «poi c'era uno scoglio a sinistra...». C'è davvero, e si vira in tempo."],
        perde: ["Uno spruzzo gelato in faccia sveglia {A} di botto: del sogno non resta nemmeno un colore."],
        ferito: ["{A} sbadiglia per richiamare il sogno e rimane a bocca spalancata per un'ora."],
        male: ["Il sogno diceva «è ora di dormire»: {A} trova un'amaca, obbedisce e la caccia finisce."]
      },
      finale: ["Il sogno torna: un polipo indica un sasso viola. {A} ci scava sotto e c'è un baule, con polipo.",
        "{A} si sveglia con una X stampata sulla guancia, cerca la roccia uguale e la sposta: oro!"] },
    "Mappa Sbirciata ai Rivali": { tag: "",
      marina: {
        ok: ["{A} ricorda la scorciatoia che i rivali avevano segnato in rosso: la Marina si perde tra gli scogli.",
          "{A} sa dove stanno andando i rivali, manda il Commodoro da loro e passa di lato. ¦ Che peccato."],
        perde: ["{A} ridisegna a memoria la mappa sbirciata: il Commodoro la trova sospetta e la sequestra."],
        ferito: ["{A} gira il collo come quando spiava, per ricordare meglio: crac, ora guarda solo a sinistra."],
        male: ["{A} ricorda la rotta alla rovescia, finisce nella cucina dei rivali e ci prende gusto a fare i dolci."]
      },
      nebbia: {
        ok: ["{A} chiude gli occhi, rivede il foglio dei rivali e la nave scivola tra gli scogli.",
          "Nella nebbia cantano i rivali, che vanno nello stesso posto: {A} li segue a orecchio al largo."],
        perde: ["{A} aveva visto la mappa solo un attimo: una nuvola di nebbia, uno starnuto, e tutto sparito."],
        ferito: ["{A} strizza gli occhi per ricordare il disegno, si appisola in piedi e sbatte il naso sul timone."],
        male: ["{A} segue la mappa finta dei rivali fino a uno scoglio con un bar di frullati, e addio gara."]
      },
      finale: ["I rivali scavano sotto la palma sbagliata: {A} ricorda la freccia giusta e si siede su un mucchio d'oro.",
        "Il disegno sbirciato mostrava un buco nella roccia: {A} ci infila la mano e la ritira piena di anelli."] },
    "Mappa Bagnata": { tag: "",
      marina: {
        ok: ["L'acqua ha sciolto tutto tranne una riga blu: {A} la segue dritta in una grotta, Marina seminata.",
          "{A} strizza la mappa in faccia al Commodoro: lui va ad asciugarsi la parrucca e perde la rotta."],
        perde: ["Il Commodoro stende la mappa ad asciugare tra le sue mutande a righe: {A} non osa andare a riprenderla."],
        ferito: ["{A} soffia sulla mappa per asciugarla così a lungo che adesso gira tutto il mare."],
        male: ["{A} mette la mappa ad asciugare al sole, si stende accanto e il sole piace troppo."]
      },
      nebbia: {
        ok: ["La mappa è già bagnata e la nebbia non le fa niente: {A} la legge come se niente fosse.",
          "Dove la mappa è più scura, l'acqua è più fonda: {A} segue le chiazze scure e passa."],
        perde: ["La mappa si disfa come un biscotto nel latte, e {A} ne tiene solo un angolino."],
        ferito: ["Per asciugare la mappa {A} se la infila sotto la maglia: arriva uno starnuto ogni tre parole."],
        male: ["La macchia più grande sembra una vasca termale: {A} la trova, si tuffa e la caccia può aspettare."]
      },
      finale: ["La mappa asciugandosi mostra una X nascosta: {A} scava lì e tira su un baule grondante.",
        "{A} segue la macchia a forma di freccia fino allo scoglio nero: in una nicchia brillano le monete."] },
    "Mappa Piena di Mostri Disegnati": { tag: "",
      marina: {
        ok: ["Dove c'è disegnato il serpentone gli altri non passano: {A} ci passa, è solo uno scoglio a biscia.",
          "Il Commodoro vede il polipone sulla mappa, sbianca e ordina di girare la nave: {A} ringrazia il polipo."],
        perde: ["Il Commodoro dichiara i mostri «fuori regolamento», strappa la mappa di {A} e fa il verbale."],
        ferito: ["{A} mima il mostro disegnato per spaventare Pennacchio e si ritrova con due crampi alle braccia."],
        male: ["La mappa indica il mostro «che offre tè»: {A} ci va, ne beve tre tazze e non ripassa più."]
      },
      nebbia: {
        ok: ["Ogni mostro segna uno scoglio: {A} li conta, saluta il drago a sinistra e la nave resta intera.",
          "La foca disegnata punta la pinna: {A} si fida, vira dove indica e la nebbia si apre sul mare."],
        perde: ["Nel grigio {A} scambia il calamaro disegnato per uno vero, urla, e la mappa vola fuori bordo."],
        ferito: ["{A} legge al buio il mostro coi dentoni e sobbalza tanto da sbattere la testa sull'albero."],
        male: ["{A} incontra in carne e tentacoli il mostro della mappa, un coccolone: aprono insieme una pensione."]
      },
      finale: ["Il mostro più brutto della mappa fa la guardia a un sasso: {A} lo sposta e sotto è pieno d'oro.",
        "Il drago disegnato ha la coda arrotolata a freccia: {A} segue la coda fino al forziere!"] },
    "Mappa Imparata a Memoria": { tag: "",
      marina: {
        ok: ["{A} recita la rotta a memoria, occhi chiusi, e infila un passaggio che il Commodoro non immagina.",
          "Il Commodoro perquisisce {A} in cerca della mappa e non trova nulla: è tutta nella testa. ¦ Scacco."],
        perde: ["Il Commodoro fa a {A} un'interrogazione sulle tasse: a furia di numeri la mappa evapora."],
        ferito: ["{A} ripete la rotta a occhi chiusi, cammina dritto e centra l'albero maestro con la fronte."],
        male: ["{A} ricorda all'improvviso di avere il bucato steso, saluta la ciurma e torna a casa a piegarlo."]
      },
      nebbia: {
        ok: ["Nella nebbia {A} conta i passi imparati: tredici a destra, due a sinistra, e gli scogli sono dietro.",
          "{A} canticchia la mappa imparata come una tabellina, la nave va a ritmo e il grigio si apre."],
        perde: ["Un gabbiano strilla «sette» a tradimento, {A} si confonde e della mappa non c'è più traccia."],
        ferito: ["{A} si tiene la testa per non perdere il ricordo e adesso ha due orecchie rosse come peperoni."],
        male: ["{A} si ricorda soltanto «bar, sedia, ombra»: li trova, si siede e del tesoro non parla più."]
      },
      finale: ["L'ultima frase è «la roccia con le orecchie»: {A} la tira per un orecchio e si apre.",
        "{A} si ferma dove i piedi ricordano da soli, scava e sbatte la pala sul coperchio del tesoro!"] },
    "Moneta Antica Incisa": { tag: "",
      marina: {
        ok: ["Sul retro della moneta è inciso un varco tra due rocce: {A} ci entra, la nave della Marina no.",
          "Il Commodoro scambia la moneta per una medaglia, fa il saluto e lascia passare {A}. ¦ Riposo."],
        perde: ["Il Commodoro mette la moneta nel barattolo delle multe: tintin, e {A} non la distingue più dalle altre."],
        ferito: ["{A} morde la moneta per vedere se è vera, si scheggia un dentino e adesso parla fischiando."],
        male: ["La moneta porta a una fontana dei desideri: {A} la getta, chiede una vacanza e la ottiene."]
      },
      nebbia: {
        ok: ["La moneta incisa brilla solo verso il largo: {A} la segue nel grigio e schiva gli scogli.",
          "La moneta suona diversa quando il fondale è basso: {A} la batte sul parapetto e vira in tempo."],
        perde: ["La moneta scivola dalle dita di {A}, rotola sul ponte e si infila in una fessura senza fondo."],
        ferito: ["{A} tiene la moneta sull'occhio come una lente e si ritrova un cerchio verde intorno."],
        male: ["{A} segue l'incisione fino a una gelateria, paga con la moneta e ordina un gusto al giorno."]
      },
      finale: ["La moneta combacia con un buco nella roccia: {A} la infila, clac, e la roccia sputa dobloni.",
        "Sulla moneta è incisa la torre rotta dell'isola: {A} scava ai piedi e trova le sue mille sorelle."] },
    "Passaparola dei Gabbiani": { tag: "r",
      marina: {
        ok: ["I gabbiani strillano «di là!» tutti insieme: {A} segue il chiasso, la Marina si tappa le orecchie.",
          "I gabbiani piombano sulla parrucca di Pennacchio per informarsi meglio, e {A} passa senza disturbo."],
        perde: ["Un gabbiano cambia versione, poi tutti: ora dicono «pesce fritto» e {A} non ha più indicazioni."],
        ferito: ["{A} si informa dai gabbiani e ne riceve in testa un messaggio bianco e tiepido."],
        male: ["I gabbiani consigliano l'isola con più briciole: {A} ci va e il picnic non è ancora finito."]
      },
      nebbia: {
        ok: ["Nella nebbia i gabbiani fanno «qua, qua»: {A} segue il verso e sbuca fuori dal grigio.",
          "I gabbiani si posano sugli scogli e gracchiano «fermo!»: {A} li ascolta e li aggira tutti."],
        perde: ["Il passaparola fa tre giri e si ingarbuglia: {A} riceve «la nonna sta bene» e nessuna rotta."],
        ferito: ["{A} risponde ai gabbiani facendo il loro verso così a lungo che ora parla gracchiando."],
        male: ["{A} segue il gabbiano più gentile fino a una friggitoria sul molo, ed è amore: addio caccia."]
      },
      finale: ["L'ultimo gabbiano dice «sotto il mio palo preferito»: {A} scava lì e trova un baule.",
        "Cento gabbiani si posano sulla stessa roccia: {A} la sposta e c'è un nido pieno di monete."] },
    "Schizzo del Cartografo Miope": { tag: "",
      marina: {
        ok: ["Il cartografo ha disegnato enorme ciò che era vicino: {A} capisce, sterza subito e la Marina resta fuori.",
          "Il Commodoro si mette gli occhiali per leggere lo schizzo, gli si appannano, e intanto {A} gira l'angolo."],
        perde: ["{A} dà lo schizzo al Commodoro: lui ci riconosce la sua macchia di caffè e lo cestina."],
        ferito: ["{A} legge alla distanza del cartografo, col foglio in faccia, e ne riemerge col naso blu di inchiostro."],
        male: ["La X dello schizzo era una mosca: {A} la insegue fino a una locanda con mezza pensione. Accettata."]
      },
      nebbia: {
        ok: ["Il cartografo disegnava tutto sfocato, proprio come si vede oggi: {A} lo segue e azzecca ogni scoglio.",
          "{A} sa che il cartografo disegnava enormi le cose vicine: vede uno scoglio gigante sul foglio e vira subito."],
        perde: ["Il cartografo disegnava a matita leggera: l'umido la cancella e a {A} resta una pagina vuota."],
        ferito: ["{A} si mette gli occhiali del cartografo per leggere meglio e da allora vede tre timoni."],
        male: ["Lo schizzo porta a un ottico sull'isola: {A} si prova ogni montatura e la nave parte."]
      },
      finale: ["La macchia enorme è un baule visto da un miope: {A} fa un passo indietro e lo riconosce.",
        "Accanto alla X c'è disegnato il dito del cartografo: {A} scava dove indica e pesca un bauletto."] },
    "Spartito con le Note Segnate": { tag: "r",
      marina: {
        ok: ["{A} suona le note segnate e il Commodoro non resiste: marcia a ritmo dalla parte sbagliata.",
          "Le note alte e basse disegnano gli scogli: {A} le segue col timone e la Marina va a sbattere nella sabbia."],
        perde: ["Il Commodoro dirige il coro della caserma: si prende lo spartito di {A} per la festa di sabato."],
        ferito: ["{A} canta le note a squarciagola per coprire i fischi di Pennacchio: ora ha la voce da rana."],
        male: ["Per distrarre la Marina {A} suona lo spartito sul molo: nasce una festa così bella che addio gara."]
      },
      nebbia: {
        ok: ["{A} canta la nota segnata e aspetta l'eco: dove torna subito c'è uno scoglio, quindi si gira.",
          "Nella nebbia {A} soffia le note al flauto: da un faro risponde una campana e la rotta è chiara."],
        perde: ["Il vento strappa lo spartito nel bianco: {A} sente solo il fruscio che si allontana. ¦ Fine concerto."],
        ferito: ["{A} batte il tempo sul parapetto per non perdersi: adesso ha le dita gonfie come wurstel."],
        male: ["Dal pianoforte di una trattoria esce la nota segnata: {A} entra, suona un bis e ci resta a vita."]
      },
      finale: ["Le note salgono e scendono come le colline: {A} scava dove c'è la più bassa ed esce una cassa d'oro.",
        "Alla fine dello spartito ci sono tre colpi di tamburo: {A} pesta tre volte e piomba nella stanza del tesoro."] },
    "Danza delle Api": { tag: "",
      marina: {
        ok: ["Le api fanno un otto e poi dritto a est: {A} segue il ronzio tra gli scogli e Pennacchio no.",
          "Le api ronzano intorno al naso del Commodoro, che scappa sottocoperta: {A} prende il largo."],
        perde: ["Il Commodoro offre alle api un vaso di marmellata: volano tutte da lui e {A} resta senza guida."],
        ferito: ["{A} imita la danza per capirla meglio: un giro di troppo, e il mondo ruota per un'ora."],
        male: ["Le api portano {A} nel loro frutteto e non mollano più: miele a colazione e addio caccia."]
      },
      nebbia: {
        ok: ["Nel grigio non si vede niente, ma si sente: {A} segue il ronzio e gira dove gira lui.",
          "Le api ballano forte vicino al pericolo: {A} sente il bzz agitato e scansa lo scoglio."],
        perde: ["La nebbia bagna le ali e le api tornano al loro albero: {A} resta ad ascoltare il silenzio."],
        ferito: ["{A} si avvicina troppo per vedere il balletto: una puntura, e ora ha per naso una patata."],
        male: ["Le api puntano la fiera del miele: {A} le segue, apre una bancarella e la nave riparte senza."]
      },
      finale: ["Le api ballano attorno a un tronco: {A} fruga nel miele e pesca un sacchetto di diamanti. ¦ Dolcissimo.",
        "Le api girano in tondo sopra un girasole: {A} scava ai suoi piedi e trova uno scrigno pieno d'oro."] },
    "Mappa Congelata": { tag: "",
      marina: {
        ok: ["{A} appoggia la mappa gelata sul collo del Commodoro: lui corre a mettersi la sciarpa e la nave va.",
          "La mappa congelata brilla come uno specchio: {A} abbaglia la Marina e intanto svolta dietro lo scoglio."],
        perde: ["Il Commodoro mette la mappa di {A} nella sua limonata per raffreddarla: si scioglie nel bicchiere."],
        ferito: ["{A} lecca il ghiaccio per leggere meglio, proprio mentre arriva la Marina: ora ha la lingua attaccata."],
        male: ["Il Commodoro ha sete: {A} apre un chiosco di granite col ghiaccio della mappa e dal molo non riparte."]
      },
      nebbia: {
        ok: ["Nella nebbia gelida la mappa resta dura e chiara: {A} la mette contro la lanterna e legge la rotta.",
          "Nella nebbia il ghiaccio della mappa fa da lente: {A} ci guarda dentro e vede gli scogli grandi il doppio."],
        perde: ["{A} mette la mappa accanto al fornello per vederci: in un attimo resta una pozzanghera."],
        ferito: ["{A} tiene il ghiaccio stretto al petto nella nebbia: ora starnutisce a raffica, etciù, etciù."],
        male: ["Nella nebbia la mappa porta {A} al bar di ghiaccio di una baia: una granita tira l'altra, e addio gara."]
      },
      finale: ["La mappa si scioglie al sole e l'acqua corre in un rivolo fino a un buco: {A} ci guarda, dentro c'è oro.",
        "Nel ghiaccio, sopra la X, è chiusa una piccola chiave: {A} la scongela e ci apre il forziere!"] },
    "Mappa Graffiata dal Gatto": { tag: "",
      marina: {
        ok: ["Un graffio lungo attraversa gli scogli: {A} lo segue, è un canale stretto e la Marina non ci passa.",
          "Il Commodoro è allergico: annusa la mappa graffiata, starnutisce dieci volte e {A} se la svigna."],
        perde: ["Il gatto di Pennacchio vede la mappa, ci si butta sopra e la porta nella sua cesta: {A} la saluta."],
        ferito: ["{A} tira la mappa verso di sé, il gatto pure: tre righe rosse sul naso, molto eleganti."],
        male: ["I graffi portano {A} a una casa con venti gatti affamati: da quel giorno cucina per loro."]
      },
      nebbia: {
        ok: ["Nella nebbia {A} passa il dito sui graffi: dove pizzica c'è lo scoglio, dove è liscio si passa.",
          "La mappa è graffiata sopra il mercato del pesce: {A} segue il profumo ed esce dalla nebbia."],
        perde: ["{A} agita la mappa nel grigio: spunta una zampa, miao, e se la riprende."],
        ferito: ["{A} segue un graffio a testa bassa nella nebbia, fino all'albero: un bel bernoccolo in fronte."],
        male: ["Nella nebbia {A} approda in un bar pieno di gatti: uno si addormenta in braccio e addio caccia."]
      },
      finale: ["Il graffio più profondo finisce su un sasso: {A} lo alza e ci trova sotto un sacco di monete!",
        "Il gatto ha fatto una X per sbaglio e proprio lì {A} trova i rubini. ¦ Un genio, quel gatto."] },
    "Telefonata Interrotta": { tag: "",
      marina: {
        ok: ["La voce aveva detto «dopo lo scoglio doppio, entra» e poi tu-tu: {A} entra e la Marina tira dritto.",
          "Il telefono squilla proprio quando arriva il Commodoro: lui si mette a chiacchierare e {A} fila via."],
        perde: ["Il Commodoro afferra il telefono di {A} e risponde lui: la voce si offende e non richiama più."],
        ferito: ["{A} cerca campo col braccio in alto mentre arriva la Marina: ora il braccio non scende più."],
        male: ["{A} sale sul molo per richiamare e trova la linea perfetta: chiacchiera per ore, e intanto la nave salpa."]
      },
      nebbia: {
        ok: ["Nella nebbia il telefono gracchia «sinistra... no, destra!»: {A} gira due volte e passa giusto tra gli scogli.",
          "Nella nebbia {A} gira la nave finché il telefono prende bene: dove c'è campo c'è il porto, e si va di là."],
        perde: ["Il telefono suona nel bianco, {A} lo cerca a tentoni e gli dà un calcetto fuori bordo. ¦ Occupato."],
        ferito: ["{A} urla «PRONTO?» nella nebbia per farsi sentire: adesso è senza voce, fa solo fischietti."],
        male: ["La voce al telefono dice «cena pronta»: {A} torna di corsa a casa della mamma, e addio tesoro."]
      },
      finale: ["La voce richiama e finisce la frase: «...sotto il fico!». {A} corre, scava sotto il fico e trova il baule.",
        "{A} dice «pronto?» dentro una grotta e da un angolo squilla un vecchio telefono: è appoggiato su un forziere."] },
    "Mappa Bruciacchiata": { tag: "",
      marina: {
        ok: ["Sulla mappa c'è un buco bruciacchiato: {A} punta proprio lì e scopre uno stretto che Pennacchio ignora.",
          "Il Commodoro tocca la mappa e si sporca di cenere i guanti bianchi: {A} scappa mentre lui si lava."],
        perde: ["Il Commodoro vede la mappa tutta nera, la crede cartaccia e la butta sotto gli occhi di {A}."],
        ferito: ["{A} soffia la cenere per leggere meglio mentre scappa: faccia nera come uno spazzacamino."],
        male: ["{A} segue l'odore di bruciato fino a un forno: assunzione immediata per sfornare focacce."]
      },
      nebbia: {
        ok: ["La mappa odora ancora di fumo: nel grigio {A} segue l'odore di camino fino a riva.",
          "Il buco nel mezzo fa da mirino: {A} ci guarda dentro, vede il faro e gira in tempo."],
        perde: ["{A} avvicina una candela per leggere nel grigio e la mappa finisce il lavoro: tutta cenere."],
        ferito: ["La cenere vola in faccia a {A} a ogni raffica: starnuti per un'ora intera."],
        male: ["Nel grigio {A} segue una riga bruciata fino a una grigliata sulla spiaggia: e chi si muove più?"]
      },
      finale: ["La bruciatura ha la forma precisa dell'isola: {A} va al punto più nero e disseppellisce una cassa!",
        "Controluce il fumo ha lasciato una freccia: porta {A} in una grotta che scintilla di dobloni."] },
    "Orme sulla Spiaggia": { tag: "",
      marina: {
        ok: ["{A} cammina all'indietro fino alla grotta: la Marina legge le orme e cerca dalla parte opposta.",
          "La Marina è vicina: {A} segue le orme dietro un roccione e trova una cala dove la nave sparisce."],
        perde: ["Il Commodoro fa rastrellare la spiaggia per decoro: le orme di {A} spariscono con un colpo di scopa."],
        ferito: ["{A} segue le orme a schiena bassa per non farsi vedere dalla Marina: ora ha la schiena a gancio."],
        male: ["Le orme portano a un lettino da massaggi sulla spiaggia: {A} si stende e di rialzarsi non ha voglia."]
      },
      nebbia: {
        ok: ["Nella nebbia {A} naviga lungo la riva guardando le orme sulla sabbia: così non sbaglia strada.",
          "Le orme sono grosse come padelle, si vedono anche nel bianco: {A} le segue e arriva al canale."],
        perde: ["La nebbia cala e la marea sale: a {A} resta davanti solo sabbia liscia, neanche un'impronta."],
        ferito: ["{A} mette il piede dentro un'orma per provare: sotto c'è un granchio, ora saltella."],
        male: ["{A} segue le orme nel bianco fino a una capanna con la minestra sul fuoco: ci va ad abitare."]
      },
      finale: ["Le orme fanno un cerchio e finiscono con due segni di ginocchia: {A} scava lì e trova il baule.",
        "L'ultima orma è di una gamba di legno, accanto a un tappo: {A} lo tira e sotto è pieno di monete!"] },
    "Mappa Nascosta nel Cappello": { tag: "",
      marina: {
        ok: ["La Marina sale a bordo: {A} tiene il cappello in testa, il Commodoro cerca ovunque e se ne va.",
          "{A} legge la mappa nel cappello facendo finta di salutare, e infila un canale sotto il naso del Commodoro."],
        perde: ["{A} si toglie il cappello per inchinarsi al Commodoro: il vento lo porta via, mappa dentro."],
        ferito: ["{A} corre a leggere col cappello calato sugli occhi: bum contro il timone, un bernoccolo a uovo."],
        male: ["Il Commodoro adora il cappello e porta {A} a sfilare a tutte le feste della Marina. ¦ Che carriera."]
      },
      nebbia: {
        ok: ["Nella nebbia il cappello ripara la mappa dall'umido: {A} la legge senza macchie e schiva lo scoglio.",
          "{A} agita il cappello sopra la testa, e la nebbia si apre a ventaglio: in fondo c'è il faro."],
        perde: ["Un gabbiano scambia il cappello per un nido, lo acciuffa e vola nel grigio: {A} resta a capo nudo."],
        ferito: ["{A} tiene la testa bassa sotto il cappello e la nebbia ci entra dentro: un raffreddore da record."],
        male: ["Nel grigio {A} mette il cappello su un tavolo di un bar, si siede e resta a fare i cruciverba."]
      },
      finale: ["Dentro il cappello c'è scritto «dove lo posi»: {A} lo posa a terra, scava lì e trova il forziere!",
        "Dalla fodera pende un filo rosso: {A} lo tira, tira, tira, e in fondo spunta un baule d'oro!"] },
    "Messaggio alla Radio": { tag: "r",
      marina: {
        ok: ["La radio avvisa che la Marina pattuglia a nord: {A} alza il volume, gira a sud e se ne va fischiettando.",
          "{A} punta l'altoparlante sul Commodoro: parte la sigla del suo programma preferito, lui si siede a sentire."],
        perde: ["Il Commodoro dichiara la radio di {A} fuori regolamento e se la porta via sotto il braccio."],
        ferito: ["Mentre scappa dalla Marina, {A} incolla l'orecchio alla radio e parte un acuto: ora sente solo fischi."],
        male: ["La radio fa un quiz: {A} indovina ogni risposta, vince un programma suo e resta a terra col microfono."]
      },
      nebbia: {
        ok: ["Più la nave va nella direzione giusta, più la radio si sente chiara: {A} naviga a orecchio.",
          "Nella nebbia la voce dice «scoglio a sinistra»: {A} sterza e lo scoglio si vede sfilare a un metro."],
        perde: ["La nebbia entra nelle valvole, la radio tossisce due volte e {A} resta col pomello in mano."],
        ferito: ["{A} gira l'antenna nel bianco e se la infila nel naso: ora parla con la voce da trombetta."],
        male: ["La radio annuncia una gara di ballo al porto: {A} segue la musica, vince una coppa e balla tutta la stagione."]
      },
      finale: ["La voce ripete «sotto il terzo scoglio»: {A} conta, scava sotto il terzo e trova il forziere.",
        "Il fruscio della radio tace in un punto solo del prato: {A} ci pianta la pala e sbuca un baule."] },
    "Messaggio coi Tamburi": { tag: "r",
      marina: {
        ok: ["I tamburi dicono «a sinistra, tra le mangrovie»: {A} ci va, e la Marina sbaglia isola.",
          "I tamburi suonano una marcia e il Commodoro si mette a marciare sul ponte: {A} scappa di lato."],
        perde: ["Il Commodoro sequestra il tamburo per disturbo alla quiete: {A} resta senza notizie."],
        ferito: ["{A} mette l'orecchio sul tamburo per sentire meglio: un colpo, e le orecchie fischiano."],
        male: ["I tamburi chiamano {A} a suonare in una banda di paese, con prove il giovedì e le polpette."]
      },
      nebbia: {
        ok: ["Il tamburo di riva batte più forte: {A} lo tiene sempre davanti e sbuca dalla nebbia.",
          "Due colpi vogliono dire scoglio: {A} sente tum tum e vira prima di vederlo."],
        perde: ["Nella nebbia la pelle del tamburo si bagna e fa solo «flop»: nessuno risponde più a {A}."],
        ferito: ["Per chiedere la strada {A} batte per un'ora: le braccia molli come spaghetti cotti."],
        male: ["Nella nebbia {A} approda su un'isola a una festa di tamburi, e da lì non si smette di ballare."]
      },
      finale: ["Tum tum tum, il terzo colpo suona a vuoto: {A} apre il terreno e trova una pentola d'oro.",
        "I tamburi rullano tutti insieme, la roccia trema e rotola via: davanti a {A} c'è una grotta d'argento!"] },
    "Ragnatela a Forma di Mappa": { tag: "",
      marina: {
        ok: ["Il ragno si affaccia dalla mappa a salutare: il Commodoro ha il terrore dei ragni e {A} passa.",
          "Tra i fili della ragnatela si legge un passaggio: {A} ci infila la nave e la Marina non lo trova."],
        perde: ["Il Commodoro passa il piumino ovunque per ispezione: la ragnatela di {A} finisce in un secchio."],
        ferito: ["{A} si nasconde dalla Marina dietro la ragnatela: il ragno fa il solletico, starnuto e testata all'albero."],
        male: ["Il ragno porta {A} in un solaio al porto con un'amaca di fili: un pisolino lungo tutta l'estate."]
      },
      nebbia: {
        ok: ["La nebbia mette goccioline su ogni filo: {A} vede la rotta che luccica e la segue dritto.",
          "Un filo vibra quando c'è uno scoglio vicino: {A} lo tocca, sente tin, e vira in tempo. ¦ Il ragno approva."],
        perde: ["Una mosca persa nella nebbia sfonda la tela: a {A} restano due fili penzolanti e il ragno offeso."],
        ferito: ["{A} si avvicina troppo alla tela nel bianco: ora ha i capelli appiccicati in una treccia storta."],
        male: ["Nella nebbia il ragno insegna a {A} a fare la maglia: la nave riparte e la sciarpa è ancora a metà."]
      },
      finale: ["Il ragno scende dal centro della tela e si dondola su un punto: {A} scava lì e spuntano monete d'argento.",
        "La tela stesa tra due palme incornicia un solo scoglio: {A} lo rotola via e scopre la cassa del tesoro."] },
    "Mappa Divisa fra Due Gemelle": { tag: "",
      marina: {
        ok: ["Le gemelle gridano la rotta in coro dalle due sponde: {A} passa nel mezzo, la Marina si confonde.",
          "Il Commodoro interroga una gemella, poi l'altra, e crede di vedere doppio: {A} se ne va."],
        perde: ["Le gemelle litigano su chi ha la metà giusta, e ognuna si tiene la sua: {A} resta a mani vuote."],
        ferito: ["{A} tira le due metà per unirle, le gemelle tirano anche loro: braccia lunghe come remi."],
        male: ["Una gemella invita {A} alla sua festa, poi l'altra alla sua: si fa la spola e il mare è scordato."]
      },
      nebbia: {
        ok: ["Ogni gemella legge la sua metà a turno: {A} ascolta e schiva uno scoglio a destra, poi a sinistra.",
          "Le gemelle cantano da due barche lontane: {A} naviga proprio a metà tra le voci, al sicuro."],
        perde: ["Nel grigio le gemelle si perdono e corrono a cercarsi con le loro metà: {A} resta senza mappa."],
        ferito: ["{A} risponde alle due gemelle insieme nel grigio: la voce si consuma e resta un sussurro."],
        male: ["Nella nebbia {A} approda dalla mamma delle gemelle: c'è la cena, c'è il letto, e si resta lì."]
      },
      finale: ["Unite le due metà compare una conchiglia: {A} trova quella vera sulla riva, piena di perle!",
        "Una gemella sa il posto e l'altra la parola magica: {A} dice entrambe e il forziere scatta aperto."] },
    "Mappa in Scala Sbagliata": { tag: "",
      marina: {
        ok: ["Sulla mappa lo scoglio è grande quanto un'unghia, nella realtà è un palazzo: {A} ci si nasconde dietro.",
          "La mappa segna il canale largo come un capello: la Marina lo ignora, {A} scopre che ci passano dieci navi."],
        perde: ["La scala è minuscola e la mappa sta su un'unghia: Pennacchio starnutisce e {A} non la trova più."],
        ferito: ["{A} cerca la rotta col naso sulla mappa microscopica, scappando: ora ha gli occhi a fessura."],
        male: ["La mappa dice «due passi», ma erano duemila chilometri: {A} arriva in un paese di gelatai e ci resta."]
      },
      nebbia: {
        ok: ["Un dito di mappa vale cento metri: {A} li conta nella nebbia e gira un attimo prima dello scoglio.",
          "La mappa è enorme come un lenzuolo: {A} la stende sul ponte e cammina sopra fino alla rotta giusta."],
        perde: ["La mappa gigante fa da vela nella nebbia: un soffio e {A} la vede volare via col vento."],
        ferito: ["Nella nebbia {A} inciampa in una piega della mappa gigante: bernoccolo gigante pure quello."],
        male: ["{A} sbaglia scala e scende su un'isola piena di fichi: ne assaggia uno e saluta la nave dalla riva."]
      },
      finale: ["La X sembrava grande come l'isola: misurata bene è un tombino, e {A} lo solleva trovando l'oro.",
        "«Cento passi» erano passi di formica: {A} fa un passetto, scava sotto i piedi e tocca un baule."] },
    "Mappa Vinta alla Lotteria": { tag: "",
      marina: {
        ok: ["{A} legge forte il numero vincente: tutta la Marina si ferma a controllare i biglietti e la nave va.",
          "Sul retro della mappa c'è un premio di consolazione: un giro tra gli scogli. {A} lo fa e semina la Marina."],
        perde: ["Il Commodoro controlla il numero, dice che è uscito il 18 e non l'81, e si riprende la mappa di {A}."],
        ferito: ["{A} sventola la mappa per festeggiare la fuga, un po' troppo: crampo alla spalla."],
        male: ["{A} scopre che c'è anche il secondo premio: una crociera, e sale subito sulla nave di lusso."]
      },
      nebbia: {
        ok: ["La mappa premio è tutta d'argento da grattare: {A} la mette davanti alla lanterna e fa luce sugli scogli.",
          "{A} usa i numeri vincenti come rotta: tre onde a destra, sette a sinistra, e lo scoglio è passato."],
        perde: ["Dal grigio spunta un signore: «Quella mappa premio è mia!». La sfila a {A} e se la svigna in barchetta."],
        ferito: ["{A} gratta la mappa in cerca di un altro premio e si consuma mezza unghia."],
        male: ["Nella nebbia spunta il chiosco della lotteria: {A} ci trova posto a vendere gazzose e addio caccia."]
      },
      finale: ["La mappa porta allo sportello premi in fondo a una grotta: {A} mostra il biglietto e ritira un baule!",
        "«Grattare qui», dice un angolo: {A} gratta, compare una X a due passi, e sotto c'è il baule!"] },
    "Fotocopia della Mappa": { tag: "",
      marina: {
        ok: ["{A} dà al Commodoro la fotocopia: lui timbra «copia», la trova inutile e se ne va.",
          "{A} regala copie della mappa a tutto il porto: la Marina insegue cento navi e perde quella giusta."],
        perde: ["Il Commodoro vuole l'originale, non la fotocopia: strappa quella di {A} in quattro e sbuffa."],
        ferito: ["{A} scappa leggendo la fotocopia ancora fresca: ora ha mezza mappa stampata sul naso."],
        male: ["{A} si mette a fare copie per tutti sul molo: la coda è lunghissima e la nave non aspetta."]
      },
      nebbia: {
        ok: ["Il nero del toner è così forte che si vede pure nella nebbia: {A} legge la rotta senza sforzo.",
          "La fotocopia è ingrandita: nella nebbia {A} vede scogli grossi come meloni e li evita tutti."],
        perde: ["La nebbia scioglie l'inchiostro: in mano a {A} resta un foglio grigio senza più una riga."],
        ferito: ["{A} si asciuga gli occhi con le dita nere di toner: ora sembra un panda con la bandana."],
        male: ["Nel grigio {A} entra in una cartoleria piena di pennarelli profumati e non trova più l'uscita."]
      },
      finale: ["Nella copia c'è l'impronta di un pollice sopra una palma: {A} scava sotto quella palma. Oro!",
        "La copia ingrandita rivela una scritta: «dentro il barile». {A} lo apre: dobloni fino all'orlo."] },
    "Aquilone con la Rotta": { tag: "",
      marina: {
        ok: ["L'aquilone vola alto e vede la Marina dietro lo scoglio: {A} gira dall'altra parte.",
          "{A} lega l'aquilone a una botte: il Commodoro insegue la botte al largo e la nave scappa."],
        perde: ["Il filo si impiglia sull'albero della nave di Pennacchio, che tira su l'aquilone di {A} e lo tiene."],
        ferito: ["Il vento tira l'aquilone e il filo scorre tra le dita di {A}: mani rosse e bollenti."],
        male: ["L'aquilone vince la gara sulla spiaggia: {A} ritira la coppa e apre una bottega di aquiloni."]
      },
      nebbia: {
        ok: ["L'aquilone esce sopra la nebbia e vede il sole: {A} segue il filo che tira a sinistra.",
          "{A} strattona il filo due volte: l'aquilone risponde e si piega verso il lato senza scogli."],
        perde: ["La nebbia inzuppa la carta, il filo si spezza e {A} lo vede scendere a farsi il bagno."],
        ferito: ["Nel grigio {A} si attorciglia nel filo: quando lo toglie, ha le braccia a righe come un salame."],
        male: ["Nella nebbia l'aquilone scende in una spiaggia piena di aquiloni: {A} non se ne va più."]
      },
      finale: ["L'aquilone si ferma sopra un'isoletta: nella sua ombra {A} trova il forziere d'oro.",
        "La coda dell'aquilone si aggancia a un anello di ferro: {A} tira forte e salta su il tesoro!"] },
    "Mappa Disegnata sul Tovagliolo": { tag: "",
      marina: {
        ok: ["{A} legge il tovagliolo: la macchia di sugo segna l'isola, ci si nasconde dietro e la Marina passa.",
          "{A} porge il tovagliolo al Commodoro: mentre lui si pulisce i baffi, la nave è già lontana."],
        perde: ["Il Commodoro starnutisce, prende il tovagliolo di {A}, ci si soffia il naso e la mappa è andata."],
        ferito: ["{A} lega il tovagliolo al collo per non perderlo e un colpo di vento lo stringe come un cravattino."],
        male: ["La X era la trattoria da cui viene il tovagliolo: {A} ci torna, ordina il bis e anche il dolce."]
      },
      nebbia: {
        ok: ["{A} annusa il tovagliolo, profuma di fritto: segue l'odore verso il porto, fuori dal grigio.",
          "Sul tovagliolo c'è l'unghiata che segna lo scoglio: {A} la tasta al buio e passa a sinistra."],
        perde: ["Il tovagliolo si inzuppa, si sfalda come carta velina e la mappa di {A} è una pallottola."],
        ferito: ["{A} usa il tovagliolo per asciugarsi la faccia: la mappa si stampa sulla fronte, al contrario."],
        male: ["La nebbia sa di zuppa: {A} segue l'odore fino a una taverna, si allaccia il tovagliolo e mangia."]
      },
      finale: ["La forchetta disegnata indica un albero a tre rami: {A} scava lì e la pala fa clang.",
        "La macchia di ragù è identica a una roccia rossa: {A} ci scava sotto e c'è un bauletto."] },
    "Scontrino con una Freccia": { tag: "",
      marina: {
        ok: ["La freccia sullo scontrino indica una fessura nella roccia: {A} ci sguscia e la Marina tira dritto.",
          "Il Commodoro adora le ricevute, rifà la somma, la trova giusta e saluta {A} con rispetto."],
        perde: ["Il Commodoro infilza lo scontrino sul suo spillone delle multe e {A} non lo riprende più."],
        ferito: ["Lo scontrino lungo un metro si arrotola alle caviglie di {A}: giù di fondoschiena."],
        male: ["La freccia riporta al supermercato: {A} scopre il tre per due e la caccia finisce lì."]
      },
      nebbia: {
        ok: ["{A} segue la freccia dello scontrino anche nel grigio: punta al largo, ed è proprio il largo.",
          "{A} legge i prezzi ad alta voce: dal porto un negoziante grida «le faccio lo sconto!». Ecco la rotta."],
        perde: ["La nebbia scolora l'inchiostro e {A} resta con un foglietto bianco: freccia evaporata."],
        ferito: ["{A} avvicina lo scontrino al naso per leggerlo e ci resta appiccicata una gomma da masticare."],
        male: ["La freccia punta a un bancomat sull'isola: {A} preleva, va a fare compere e addio gara."]
      },
      finale: ["La freccia è sotto la voce «banane»: {A} scava sotto l'unico banano e trova più oro che banane.",
        "Il cerchio a penna sul retro combacia con uno scoglio tondo: {A} lo rotola via e sotto brilla l'oro."] },
    "Disegno di un Bambino": { tag: "",
      marina: {
        ok: ["Nel disegno la nave passa sotto un arcobaleno: {A} lo cerca, lo trova e la Marina resta indietro.",
          "{A} mostra il disegno al Commodoro, lui dice che è bellissimo e corre ad appenderlo in cabina."],
        perde: ["Il Commodoro si commuove, prende il disegno a {A} e lo attacca al frigorifero di casa sua."],
        ferito: ["{A} ricalca il disegno coi pastelli mentre scappa e si ritrova con le dita di sette colori."],
        male: ["Nel disegno c'è una casetta col fumo: {A} bussa, la nonna offre la merenda e da lì non si muove."]
      },
      nebbia: {
        ok: ["Il sole disegnato ha la faccia che ride a destra: {A} va a destra e la nebbia si apre.",
          "Il bambino aveva disegnato lo scoglio con i denti: {A} lo riconosce nel grigio e lo schiva."],
        perde: ["La nebbia fa colare i pastelli: {A} si ritrova in mano un arcobaleno di fango."],
        ferito: ["{A} guarda il disegno troppo da vicino e finisce col naso verde di pastello."],
        male: ["Il disegno porta a un parco giochi sulla spiaggia: {A} sale sull'altalena e non scende."]
      },
      finale: ["L'albero disegnato ha una freccia storta che indica giù: {A} scava lì e c'è un baule.",
        "Il sole nel disegno sta sopra un solo sasso: {A} lo alza e ci sono le monete. ¦ Bravo il bimbo."] },
    "Mappa del Centro Commerciale": { tag: "",
      marina: {
        ok: ["La mappa segna l'uscita di emergenza dietro il faro: {A} la imbocca e la Marina resta in coda.",
          "{A} indica al Commodoro il pallino «Voi siete qui»: lui va a cercare la cassa e perde la scia."],
        perde: ["Il Commodoro timbra la mappa come parcheggio scaduto, la trattiene e {A} non la rivede più."],
        ferito: ["{A} segue la scala mobile disegnata, non c'è, e capitombola dalle scale fino alla stiva."],
        male: ["La mappa porta davvero al reparto divani: {A} ne prova uno e la caccia finisce in pantofole."]
      },
      nebbia: {
        ok: ["{A} segue le frecce «toilette»: portano sotto il faro, dove l'acqua è calma e si passa. ¦ Funziona.",
          "La mappa dice «piscina bambini»: {A} capisce che lì è basso, gira al largo e passa liscio."],
        perde: ["La pagina pubblicitaria si scioglie nel grigio e di tutta la mappa a {A} resta uno sconto del 10%."],
        ferito: ["{A} cerca il «Voi siete qui» con la torcia in bocca e si scotta il palato."],
        male: ["La nave segue la freccia del parcheggio fino a una banchina: {A} scende per i saldi e addio gara."]
      },
      finale: ["La mappa segna «tesori, chiuso per ferie»: {A} scava dietro la vetrina disegnata e si serve da sé.",
        "«Voi siete qui» cade su un cespuglio: {A} scava lì sotto, e ora il cartello può dire «siete ricchi»."] },
    "Cartina della Metropolitana": { tag: "",
      marina: {
        ok: ["«Linea rossa, fermata Grotta»: {A} trova la grotta e ci entra, il Commodoro resta ad aspettare il treno.",
          "Il Commodoro chiede dove si cambia: {A} gli indica tre coincidenze e lui sparisce all'ultima."],
        perde: ["Il Commodoro fa il controllore, fa il verbale per biglietto mancante e si tiene la cartina di {A}."],
        ferito: ["{A} si aggrappa al timone come alla maniglia del treno e alla prima curva sbatte il fianco."],
        male: ["La linea verde porta davvero fino a casa: {A} scende sotto il portone e rimette le pantofole."]
      },
      nebbia: {
        ok: ["La linea blu fa tre fermate e poi curva: {A} conta tre boe, curva anche lì e la nebbia finisce.",
          "{A} urla come un treno «prossima: porto!» e il faro, stupito, accende la sua luce."],
        perde: ["La cartina si ripiega in venti parti, nel grigio non si richiude e {A} la butta per disperazione."],
        ferito: ["{A} segue le linee colorate col dito fino a perdersi: ora ha il dito verde, blu e viola."],
        male: ["{A} aspetta il metrò sul molo: passa il trenino dei turisti, ci sale e di scendere non ha voglia."]
      },
      finale: ["Tutte le linee si incrociano in un punto senza nome: {A} scava lì e sbuca in un deposito d'oro.",
        "Sulla linea c'è la fermata «Tesoro»: {A} trova il palo sull'isola, ci scava accanto, ed è vero!"] },
    "Menù della Pizzeria": { tag: "",
      marina: {
        ok: ["Sul menù c'è la stradina per arrivare al locale: {A} la segue tra gli scogli e semina la Marina.",
          "{A} fa la voce da cameriere e legge il menù: il Commodoro si siede, ordina e scorda l'inseguimento."],
        perde: ["Il Commodoro prende il menù per ordinare una margherita e non lo ridà più a {A}."],
        ferito: ["{A} legge il menù a stomaco vuoto, morde la foto del calzone e si ammacca i denti."],
        male: ["{A} segue l'indirizzo della pizzeria, si siede al tavolo quattro e resta lì fino alla chiusura."]
      },
      nebbia: {
        ok: ["{A} annusa nella nebbia profumo di forno, vira verso l'odore e la nave esce dal grigio.",
          "«Coperto, antipasto, dolce»: {A} segue l'ordine delle pagine come una rotta e schiva gli scogli."],
        perde: ["Il menù si inzuppa di nebbia, diventa una piadina molle e a {A} si sfalda tra le dita."],
        ferito: ["{A} assaggia la macchia di salsa per vedere se è vera: era peperoncino, lingua a fuoco."],
        male: ["La rotta del menù finisce dietro il bancone: {A} si mette a impastare e ci si trova benissimo."]
      },
      finale: ["Sul menù c'è un'oliva cerchiata: {A} scava sotto l'ulivo e trova un baule unto ma pieno d'oro.",
        "La «pizza del tesoro» ha un fungo al centro: {A} scava sotto il fungo gigante e trova l'oro!"] },
    "Biscotto della Fortuna": { tag: "",
      marina: {
        ok: ["Il bigliettino dice «la via è dietro lo scoglio a forma di pera»: {A} la prende e si salva la nave.",
          "{A} offre il biscotto al Commodoro, che legge «oggi riposati» e va subito a letto."],
        perde: ["Il Commodoro ha fame: sgranocchia il biscotto, bigliettino compreso, davanti a {A}."],
        ferito: ["{A} morde il biscotto troppo in fretta, ingoia il bigliettino e ha il singhiozzo."],
        male: ["Il bigliettino dice «il tuo posto è qui»: {A} si guarda attorno, c'è un bel bar, e si ferma."]
      },
      nebbia: {
        ok: ["«Segui il tuo naso» dice il biscotto: {A} annusa sale e alghe e la nave esce dal grigio.",
          "«La risposta è nel vento»: {A} alza il viso, sente l'aria fresca da destra e vira lì."],
        perde: ["La nebbia ammoscia il biscotto, e il bigliettino è solo una pappetta di zucchero per {A}."],
        ferito: ["{A} rompe un biscotto duro come pietra con la fronte: c'è il messaggio e un bernoccolo."],
        male: ["«Cambia vita»: {A} non discute con un biscotto, sbarca e apre una pasticceria."]
      },
      finale: ["«Il tesoro è dove mangi in pace»: {A} si siede sotto una palma, scava e lo trova!",
        "Sul bigliettino c'è «segui le briciole»: {A} scava dove finiscono e la sabbia è piena d'oro."] },
    "Fondi di Caffè": { tag: "",
      marina: {
        ok: ["{A} legge nel fondo della tazza un'ancora: getta l'ancora dietro un isolotto e la Marina passa oltre.",
          "{A} offre il caffè al Commodoro e gli legge il futuro: «promozione in ufficio». Lui ci corre."],
        perde: ["Il Commodoro lava la tazza per ordine di regolamento: con lei se ne va ogni rotta di {A}."],
        ferito: ["{A} si scotta le labbra sorseggiando per scoprire la rotta e parla come una papera."],
        male: ["I fondi mostrano un fornello e una sedia: {A} li ritrova a terra, apre una caffetteria e basta."]
      },
      nebbia: {
        ok: ["Nella tazza compare una virata a destra: {A} la fa, e il grosso scoglio passa a un palmo.",
          "{A} annusa la tazza: sa di porto, punta il naso di là e la nave esce dal grigio."],
        perde: ["Un'onda sposta la tazza e i fondi finiscono in mare: la mappa di {A} ora è nella minestra dei pesci."],
        ferito: ["{A} beve l'ultimo sorso per vedere il disegno e si tinge i baffi di marrone fino a domani."],
        male: ["La tazza disegna una sdraio: {A} scende sull'isola a cercarla, la trova e non la molla più."]
      },
      finale: ["I fondi formano una palma storta: {A} trova quella vera, scava e la pala urta un baule.",
        "La tazzina rovesciata lascia un cerchio sulla sabbia: {A} scava lì e scopre un pozzo d'oro."] },
    "Oroscopo": { tag: "",
      marina: {
        ok: ["«Oggi un passaggio stretto porta fortuna»: {A} ci crede, lo trova davvero e la Marina resta fuori.",
          "{A} legge a Pennacchio il suo segno: «oggi stai a casa». Il Commodoro si fida e torna indietro."],
        perde: ["Il Commodoro ha lo stesso segno di {A}, si tiene l'oroscopo per ripassare e non lo restituisce."],
        ferito: ["«Attenzione alle superfici bagnate»: {A} si volta a controllare e ci scivola di fondoschiena."],
        male: ["«Grande amore sull'isola vicina»: {A} ci va, incontra un fornaio simpatico e resta per il pane caldo."]
      },
      nebbia: {
        ok: ["«Oggi evitate le cose a destra»: {A} tiene la sinistra tutto il tempo, e lo scoglio era proprio a destra.",
          "«Ascoltate il vostro istinto, a sinistra»: {A} va a sinistra, e proprio lì non c'è lo scoglio."],
        perde: ["La pagina si incolla al parapetto, il vento la strappa: {A} non saprà mai cosa diceva per venerdì."],
        ferito: ["«Giornata di piccoli incidenti»: {A} annuisce, ripiega il giornale di scatto e ci chiude dentro il naso."],
        male: ["«Riposo assoluto consigliato»: {A} obbedisce al giornale, si sdraia in spiaggia e non salpa più."]
      },
      finale: ["«Cercate vicino a ciò che amate»: {A} scava sotto la palma dell'amaca, il forziere è lì!",
        "«Oggi il vostro colore è l'oro»: {A} segue un luccichio, scava e l'oroscopo aveva ragione!"] },
    "Mappa di un Videogioco": { tag: "",
      marina: {
        ok: ["{A} punta il muro finto, quello che nel gioco si attraversa: dietro c'è una grotta, Marina seminata.",
          "{A} fa la mossa segreta, giro e doppio salto: il Commodoro non la trova nel regolamento e si ritira."],
        perde: ["Il Commodoro vuole fare una partita, si porta via la mappa di {A} e non salva i progressi."],
        ferito: ["{A} prova il doppio salto da videogioco sopra il barile e atterra sul fondoschiena."],
        male: ["{A} cerca il punto «salva partita», lo trova in un bar con i flipper e non esce più."]
      },
      nebbia: {
        ok: ["Nel livello della nebbia si passa a sinistra: {A} va a sinistra e gli scogli restano a destra.",
          "{A} segue la scia di monetine disegnate, una dopo l'altra, e la nave esce dal grigio intatta."],
        perde: ["{A} schiaccia il tasto sbagliato: la mappa torna al menù iniziale e cancella ogni strada."],
        ferito: ["{A} studia la mappa così a lungo che adesso muove i pollici a vuoto senza fermarsi."],
        male: ["Sulla mappa «Fine gioco» sta accanto a un'isola: {A} ci sbarca, si gode i titoli di coda e non riparte."]
      },
      finale: ["La roccia del gioco va colpita tre volte: {A} fa toc toc toc e spunta il forziere!",
        "La mappa dice «scrigno dietro la cascata»: {A} passa attraverso l'acqua e se lo prende!"] },
    "Foglio Bianco": { tag: "",
      marina: {
        ok: ["Il Commodoro non trova niente da contestare a un foglio bianco e lascia passare {A}, per regolamento.",
          "{A} piega il foglio a barchetta, la lascia andare e la Marina insegue la barchetta sbagliata."],
        perde: ["Il Commodoro ci scrive sopra un verbale di tre righe e lo porta via a {A}."],
        ferito: ["{A} fissa il foglio bianco in pieno sole e adesso vede solo pallini."],
        male: ["«Pagina nuova», pensa {A} guardando il foglio: sbarca e ricomincia da zero in spiaggia."]
      },
      nebbia: {
        ok: ["Nella nebbia {A} sventola il foglio bianco: il guardiano del faro lo vede e fa strada con la luce.",
          "{A} scalda il foglio sulla lanterna: appare una linea scritta col limone, che porta al largo."],
        perde: ["Il foglio si confonde con la nebbia, si nasconde da solo e {A} non lo trova più."],
        ferito: ["{A} cerca il disegno sul bianco stringendo gli occhi e si addormenta col mal di testa."],
        male: ["{A} disegna sul foglio un'isola con la spiaggia, la trova davvero e ci pianta l'ombrellone."]
      },
      finale: ["Controluce c'è un forellino di spillo proprio sopra uno scoglio: {A} scava lì e c'è l'oro.",
        "Il foglio bagnato rivela un disegno invisibile: {A} lo segue fino a un pozzo pieno di dobloni."] },
    "Lista della Spesa": { tag: "",
      marina: {
        ok: ["«Prima il pane, poi il latte»: {A} punta il faro-forno, poi lo scoglio bianco, e semina ogni nave.",
          "Il Commodoro legge la lista, ricorda di dover comprare le uova e vira verso il mercato: {A} via."],
        perde: ["Il Commodoro requisisce la lista di {A}: serve alla sua mensa, ha finito i pomodori."],
        ferito: ["{A} legge «banane» al volo, ne pesta una buccia sul ponte e finisce col sedere per aria."],
        male: ["In fondo c'è scritto «torna a casa col pane»: {A} obbedisce, saluta tutti e va dal fornaio."]
      },
      nebbia: {
        ok: ["«Uova, farina, latte»: {A} ripete piano la lista, conta tre boe e la prua schiva gli scogli.",
          "{A} segue il profumo del «formaggio stagionato» scritto in fondo: fino al molo, fuori dal grigio."],
        perde: ["La lista si bagna, l'inchiostro cola e la mappa di {A} diventa una poltiglia di prezzemolo."],
        ferito: ["{A} legge la lista a voce alta nel buio, si morde la lingua sulla mozzarella e fischia."],
        male: ["Dopo «uova» c'è «pollaio»: {A} lo trova, si siede tra le galline e aspetta la frittata."]
      },
      finale: ["«Tre noci di cocco sotto la palma alta»: {A} scava e una delle noci è d'oro massiccio.",
        "Sul retro c'è «barattolo d'oro dietro il faro»: {A} scava lì e il barattolo è grande come un barile."] },
    "Bussola Rotta": { tag: "",
      marina: {
        ok: ["La bussola rotta gira come impazzita: {A} la segue a zigzag e la Marina non capisce più niente.",
          "Il Commodoro si fida della bussola di {A} più della sua, la segue e finisce su un banco di sabbia."],
        perde: ["Il Commodoro vuole riparare la bussola, la smonta in venti pezzi e a {A} restituisce solo il vetro."],
        ferito: ["{A} insegue l'ago che corre in tondo, gira pure sul posto e cade con la testa che gira."],
        male: ["La bussola punta sempre verso casa: {A} la segue, trova la porta aperta e la pasta in tavola."]
      },
      nebbia: {
        ok: ["L'ago indica sempre lo scoglio, l'unico che non sbaglia: {A} va dalla parte opposta e passa.",
          "La bussola tintinna quando c'è vicino il metallo: {A} sente la nave di ferro del porto e la segue."],
        perde: ["L'ago si stacca, rotola nel grigio e finisce in una fessura: la bussola di {A} è solo un tappo."],
        ferito: ["{A} picchietta il vetro per sbloccare l'ago, il vetro fa tac e il dito si gonfia."],
        male: ["L'ago si incanta su un'isola con un chiosco: {A} ci si ferma, compra una granita e basta."]
      },
      finale: ["La bussola punta sempre lo stesso sasso: tutti ridono, {A} scava lì e spunta un baule.",
        "L'ago, fermo da anni, si muove su un solo punto: {A} ci scava e ne escono monete antiche."] },
    "Testa o Croce": { tag: "",
      marina: {
        ok: ["Testa! {A} infila a destra un canale segreto, e la Marina prosegue a fischiare.",
          "Il Commodoro vuole giocare anche lui: {A} vince il tiro e, da regolamento, può andare."],
        perde: ["{A} lancia la moneta troppo in alto: un gabbiano la prende al volo e la mappa è finita."],
        ferito: ["{A} lancia la moneta, guarda in su e la riprende col naso: che bozzo."],
        male: ["Croce vuol dire «fermarsi qui»: {A} pianta un'amaca sulla prima spiaggia e non discute."]
      },
      nebbia: {
        ok: ["Testa, sinistra: {A} obbedisce alla moneta e la nave sfiora lo scoglio senza graffiarlo.",
          "{A} lancia cinque volte, sempre testa: avanti dritto, e il mare si apre davanti alla prua."],
        perde: ["La moneta sparisce nella nebbia e non ricade mai: {A} aspetta ancora con la mano aperta."],
        ferito: ["{A} cerca la moneta caduta al buio, sotto il tavolo, e si alza con un bernoccolo."],
        male: ["La moneta resta in piedi: per {A} è un segno, scende sul molo e apre un negozio di dadi."]
      },
      finale: ["Due palme, una sola buona: {A} lancia, esce testa, scava a sinistra e riempie il cappello d'oro.",
        "La moneta cade sulla sabbia e resta dritta: {A} scava proprio lì sotto e ne trova altre mille."] },
    "Volantino del Supermercato": { tag: "",
      marina: {
        ok: ["Sul volantino c'è il furgone delle consegne: {A} fa la stessa stradina d'acqua e semina la Marina.",
          "{A} lancia il volantino delle offerte: il Commodoro legge «parrucche -50%» e corre a comprarne tre."],
        perde: ["Il Commodoro ritaglia i buoni sconto, poi si tiene tutto il volantino di {A}."],
        ferito: ["{A} sfoglia il volantino controvento e il foglio dei surgelati si appiccica alla faccia."],
        male: ["«Cercasi cassieri, mare in vista»: {A} si presenta, piace a tutti e comincia lunedì."]
      },
      nebbia: {
        ok: ["{A} riconosce nel volantino il banco del pesce del porto, segue l'odore e la nebbia è finita.",
          "La pagina dei lampadari è lucida: {A} la usa come specchio per la luna e vede gli scogli."],
        perde: ["Il volantino si inzuppa fino a diventare una palla, che {A} non riesce più ad aprire."],
        ferito: ["{A} legge i prezzi al buio e finisce a sbattere il ginocchio contro il barile."],
        male: ["«Offerta: isola con ombrellone»: {A} ci crede, sbarca e scopre che l'ombrellone c'era davvero."]
      },
      finale: ["Nel volantino c'è un cerchio rosso sull'offerta «cocco»: {A} scava sotto la palma da cocco ed è oro!",
        "{A} piega il volantino, due offerte formano una freccia: scava in punta e trova monete."] },
    "Istruzioni della Lavatrice": { tag: "",
      marina: {
        ok: ["«Centrifuga: 1.400 giri»: {A} fa girare la nave su se stessa e gli schizzi lavano via la Marina.",
          "Il Commodoro adora i regolamenti: {A} gli legge i 14 programmi di lavaggio e lui prende appunti."],
        perde: ["Il Commodoro porta via le istruzioni di {A}: ha la parrucca da lavare e non sa che programma."],
        ferito: ["«Non strizzare»: {A} strizza lo stesso il foglietto e si schiaccia un dito nel mezzo."],
        male: ["In fondo c'è il numero dell'assistenza: {A} telefona, serviva proprio personale. Comincia lunedì."]
      },
      nebbia: {
        ok: ["«Delicati, acqua fredda»: {A} va piano piano sull'acqua calma e passa gli scogli senza un graffio.",
          "«Se non si vede nulla, pulire il vetro»: {A} pulisce il cannocchiale, ed ecco lo scoglio. Schivato!"],
        perde: ["L'inchiostro dei lavaggi non regge l'umido: le istruzioni di {A} si sciolgono in una schiuma."],
        ferito: ["{A} legge al contrario il foglietto, si fa lo shampoo col detersivo e ora sputa bolle."],
        male: ["«Ammollo: 8 ore»: {A} trova una pozza calda, si mette in ammollo e la nave parte senza nessuno."]
      },
      finale: ["«Separare bianchi e colorati»: {A} scava dove la sabbia bianca tocca quella rossa, e c'è un baule.",
        "«Controllare sempre il cestello»: {A} trova un vecchio cestello sulla spiaggia, ed è pieno di monete."] },
    "Calendario dell'Anno Scorso": { tag: "",
      marina: {
        ok: ["{A} legge «martedì: marea bassa», come l'anno scorso: passa sugli scogli dove la Marina si incaglia.",
          "{A} mostra la data al Commodoro: lui crede di avere un anno di arretrati e corre in ufficio."],
        perde: ["Il Commodoro scopre che il calendario è scaduto, lo getta nel cestino del regolamento e {A} è a secco."],
        ferito: ["{A} sfoglia i mesi in cerca della rotta e si schiaccia il pollice tra luglio e agosto."],
        male: ["In calendario c'è cerchiato «compleanno zia»: {A} si ricorda in ritardo, scende e va con un mazzo."]
      },
      nebbia: {
        ok: ["{A} legge le fasi della luna dell'anno scorso, simili a oggi: aspetta l'alta marea e passa sopra.",
          "Su ogni mese c'è la foto di un faro: {A} riconosce quello di giugno e ci punta la prua."],
        perde: ["L'umido stacca il chiodo, il calendario vola via a pagine e la rotta di {A} è nel mese sbagliato."],
        ferito: ["{A} conta i giorni al buio e si addormenta sul calendario: sulla guancia ha stampato «Lunedì»."],
        male: ["Il calendario segna «ferie» a tutta pagina: {A} lo prende sul serio e si piazza su un'isola."]
      },
      finale: ["Un giorno ha la X rossa e la scritta «seppellito»: {A} scava nel punto segnato e trova l'oro!",
        "La foto di dicembre mostra una palma storta: {A} la trova uguale, con un regalo d'oro sotto."] },
    "Cartina della Scuola": { tag: "",
      marina: {
        ok: ["{A} ricorda la lezione sugli stretti, ne trova uno segnato a matita e la Marina resta fuori.",
          "Il Commodoro vede la cartina, scatta in piedi come a un'interrogazione e {A} se ne va."],
        perde: ["Il Commodoro appende la cartina in caserma per ripassare i fiumi, e {A} non la rivede più."],
        ferito: ["{A} indica lo scoglio, la cartina si riarrotola di colpo e ci chiude dentro il naso."],
        male: ["La cartina riporta dritto alla scuola: {A} ci va per nostalgia e resta a suonare la campanella."]
      },
      nebbia: {
        ok: ["La cartina ha le montagne in rilievo: {A} le tocca al buio e riconosce la costa davanti.",
          "{A} recita i fiumi in fila come alle elementari, e a ogni fiume fa la virata giusta."],
        perde: ["La colla vecchia si scioglie con la nebbia e la cartina va a pezzi tra le dita di {A}."],
        ferito: ["{A} si sdraia sulla cartina per studiarla, si addormenta come in classe: collo bloccato."],
        male: ["{A} sbaglia continente e finisce in un paesino con l'aria buona, dove apre un doposcuola."]
      },
      finale: ["Nel laghetto disegnato c'è un puntino di penna in più: {A} si tuffa lì e riemerge con una coppa d'oro.",
        "{A} segue lo scarabocchio del compagno di banco: era un baule, e nessuno l'aveva mai toccato."] },
    "Dito Alzato nel Vento": { tag: "",
      marina: {
        ok: ["{A} si bagna il dito, sente il vento da sinistra e taglia tra gli scogli: la Marina va dritta.",
          "Il Commodoro alza il dito anche lui per controllare il vento, e intanto {A} se ne va."],
        perde: ["Il Commodoro multa il dito alzato come «segnale non regolamentare» e a {A} tocca tenerlo in tasca."],
        ferito: ["{A} tiene il dito al vento così a lungo che adesso è blu e non si piega più."],
        male: ["Il dito di {A} punta un'isoletta profumata di ananas: ci sbarca e apre un banco di frullati."]
      },
      nebbia: {
        ok: ["Il dito sente il vento che gira: {A} gira con lui e la nebbia si apre come una tenda.",
          "{A} tiene il dito teso, sente il fresco dello scoglio da destra e vira a sinistra."],
        perde: ["Un gabbiano scambia il dito per un posatoio, ci si addormenta e {A} non può più usarlo."],
        ferito: ["{A} lecca il dito una volta di troppo e finisce con la lingua salata come un'acciuga."],
        male: ["Il vento porta profumo di zuppa calda: il dito indica il molo, e {A} sbarca senza rimpianti."]
      },
      finale: ["{A} alza il dito, il vento lo spinge su un sasso: sotto c'è un baule che nessuno aveva mai visto.",
        "Il dito di {A} punta dritto giù, senza un filo di vento: si scava e si apre una grotta d'oro."] },
    "Biglietto dell'Autobus": { tag: "",
      marina: {
        ok: ["Sul biglietto c'è «linea 7, fermata Grotta»: {A} trova la grotta, entra e la Marina tira dritto.",
          "Il Commodoro sale a controllare: {A} gli mostra il biglietto, lui lo oblitera e scende soddisfatto."],
        perde: ["Il Commodoro fa il controllore, strappa il biglietto a metà e {A} resta senza rotta."],
        ferito: ["{A} tiene il biglietto tra i denti per non perderlo e si ritrova la bocca che sa di inchiostro."],
        male: ["Sul retro c'è l'orario del bus per casa: è l'ultima corsa, {A} la prende e la caccia finisce."]
      },
      nebbia: {
        ok: ["{A} si ricorda che la corsa fa «tre fermate e si gira»: conta tre boe, vira e la nebbia finisce.",
          "{A} sventola il biglietto al buio e il bus del porto suona il clacson: la nave va verso il suono."],
        perde: ["Il biglietto fradicio di nebbia si appiccica a un gabbiano che sale: la mappa di {A} è in volo."],
        ferito: ["{A} cerca il biglietto in tutte le tasche, sbatte contro il timone e ha il bernoccolo."],
        male: ["La nebbia sembra la sala d'attesa: {A} si siede sul molo ad aspettare il 7 e lì sta benissimo."]
      },
      finale: ["Il biglietto è timbrato 14:30: {A} a quell'ora scava in punta all'ombra e la sabbia luccica.",
        "Il capolinea si chiama «Tesoro»: {A} scende, scava accanto alla panchina e trova il forziere!"] },
    "Mappa Disegnata sulla Sabbia": { tag: "",
      marina: {
        ok: ["{A} si ricorda il disegno sulla spiaggia, il varco vicino al granchio, e la Marina non lo conosce.",
          "Il Commodoro cammina sopra il disegno per misurarlo: affonda con gli stivali e {A} leva le ancore."],
        perde: ["Un'onda arriva e spiana la spiaggia: della mappa di {A} rimane un granchio che fa la linguaccia."],
        ferito: ["{A} si inginocchia a rileggere il disegno sulla sabbia e si scotta le ginocchia come due uova."],
        male: ["{A} torna sulla spiaggia a controllare il disegno, trova le granite e per la caccia non ha tempo."]
      },
      nebbia: {
        ok: ["{A} ha copiato il disegno in un secchiello di sabbia: lo rovescia sul ponte e la rotta riappare.",
          "Nel grigio {A} rifà la X col dito nella sabbia del ponte, punta la prua di là e passa."],
        perde: ["Un colpo di vento disperde la sabbia nel grigio e negli occhi di {A}: mappa volata, non torna."],
        ferito: ["{A} soffia sulla sabbia per vedere meglio e se ne ritrova mezzo chilo nel naso."],
        male: ["{A} segue la freccia di sabbia fino a una spiaggia con l'ombrellone libero: si sdraia e basta."]
      },
      finale: ["La marea cancella tutto il disegno e scopre un manico: {A} tira, e viene su un baule intero.",
        "Le zampette di un granchio completano il disegno: {A} scava dove lui si siede e c'è l'oro."] },
    "Ricetta della Zia": { tag: "",
      marina: {
        ok: ["«Girare piano a destra», dice la ricetta: {A} gira il timone e infila un passaggio segreto.",
          "{A} legge «aglio a volontà», lo tira ai marinai di Pennacchio e loro virano via tossendo."],
        perde: ["Il Commodoro si mette in tasca la ricetta per la moglie, e a {A} restano le briciole."],
        ferito: ["{A} segue la ricetta anche mentre scappa, assaggia il sugo bollente e resta con la lingua di fuori."],
        male: ["In fondo la zia ha scritto «domenica ti aspetto a pranzo»: {A} ci va e la caccia finisce col dolce."]
      },
      nebbia: {
        ok: ["{A} cucina sul ponte come dice la zia: il vapore della pentola buca la nebbia e si vede la costa.",
          "«Un pizzico a sinistra»: {A} sposta il timone di un pizzico e la nave schiva lo scoglio."],
        perde: ["La ricetta si incolla alla pentola calda, e a {A} resta un angolino con scritto «sale»."],
        ferito: ["{A} assaggia il peperoncino della zia per vederci meglio nella nebbia: ora soffia fuoco dal naso."],
        male: ["La ricetta chiede «riposare al caldo»: {A} trova un prato al sole e prende la cosa sul serio."]
      },
      finale: ["La zia ha scritto «sotto il vecchio forno»: {A} alza le mattonelle e c'è un baule ancora tiepido.",
        "L'ultimo ingrediente è «limone d'oro»: {A} scuote il vecchio limone e piovono monete."] },
    "Francobollo": { tag: "",
      marina: {
        ok: ["Sul francobollo c'è un minuscolo arco di roccia: {A} ci passa con la lente e la Marina non lo vede.",
          "{A} incolla il francobollo sulla parrucca di Pennacchio: lui si crede spedito e torna in porto."],
        perde: ["Il Commodoro colleziona francobolli: trilla di gioia e infila quello di {A} nel suo album."],
        ferito: ["{A} lecca il francobollo per attaccarlo al braccio e resta con la lingua incollata."],
        male: ["Il francobollo porta all'ufficio postale dell'isola: {A} si mette a consegnare cartoline in bici."]
      },
      nebbia: {
        ok: ["La figurina del faro sul francobollo è precisa: {A} trova il faro vero e la nave esce dal grigio.",
          "{A} guarda il francobollo con la lente del capitano, vede anche gli scogli piccolissimi e li evita."],
        perde: ["La nebbia inumidisce la colla: il francobollo di {A} si attacca a un pesce volante e parte per posta."],
        ferito: ["{A} avvicina l'occhio al francobollo per un'ora e adesso lo strizza per vedere le cose grandi."],
        male: ["Il francobollo mostra un'isola tanto carina che {A} ci va per mandare cartoline, e non smette."]
      },
      finale: ["La roccia sul francobollo ha un buco: {A} trova quella vera e ritira la mano piena di monete.",
        "Il faro sul francobollo illumina una grotta: {A} ci entra e trova un baule pieno d'oro."] },
    "Pagina del Cruciverba": { tag: "",
      marina: {
        ok: ["«Sette verticale: GROTTA». {A} la scrive, la trova davanti a sé, e la Marina passa oltre.",
          "{A} chiede al Commodoro la parola di 9 lettere: lui ci pensa tutto il giorno mentre la nave scappa."],
        perde: ["Il Commodoro non resiste, si prende il cruciverba di {A} per finirlo in cabina e sparisce."],
        ferito: ["{A} mastica la matita pensando alla soluzione e si ritrova i denti neri di grafite."],
        male: ["La soluzione è «PENSIONE»: {A} la trova sull'isola, con stanza e colazione, e non si muove più."]
      },
      nebbia: {
        ok: ["«Due orizzontale: SCOGLIO». {A} capisce che è davanti, sterza subito e resta a galla.",
          "{A} legge le definizioni ad alta voce e l'eco risponde: la risposta più forte è verso il largo."],
        perde: ["La nebbia fa sbiadire le caselle: a {A} resta una pagina di quadretti e nessuna parola."],
        ferito: ["{A} fissa l'orizzontale così tanto che incrocia gli occhi: adesso vede solo parole in croce."],
        male: ["Il tre verticale è «RIPOSO»: {A} si prende in parola, cerca un'amaca e sparisce dalla gara."]
      },
      finale: ["Le lettere segnate dicono «SOTTO IL SASSO GRIGIO»: {A} lo ribalta e le monete rotolano fuori.",
        "La casella nera grande è un pozzo: {A} ci cala il secchio e la parola di 3 lettere è «ORO»."] },
    "Cartello «Di Là»": { tag: "",
      marina: {
        ok: ["{A} pianta il cartello sullo scoglio sbagliato: la Marina segue «di là», la nave va di qua.",
          "Il Commodoro obbedisce ai cartelli per regolamento: {A} gira la freccia e lui fila in porto."],
        perde: ["Il Commodoro confisca il cartello come segnaletica abusiva e {A} non sa più dove andare."],
        ferito: ["{A} porta il cartello in spalla, si volta di colpo e il palo lascia una riga rossa sul naso."],
        male: ["Il cartello diceva «di là» e {A} va di là: c'è una piscina con lo scivolo, e via di tuffi."]
      },
      nebbia: {
        ok: ["{A} tiene il cartello davanti: la freccia grande si vede nel grigio e la prua la segue.",
          "{A} si affida al cartello: dice «di là», si va di là, e la nebbia finisce proprio di là. ¦ Di parola."],
        perde: ["La pioggia sbiadisce la scritta, diventa «Di...» e {A} lo butta in mare per la disperazione."],
        ferito: ["{A} urta il cartello nel buio e si ritrova con un bernoccolo a forma di freccia."],
        male: ["Il cartello, voltato dal vento, indica la spiaggia: {A} scende, trova un ristorante, e saluti."]
      },
      finale: ["Girato il cartello, dietro c'è scritto «qui sotto»: {A} scava tra le erbacce e trova il forziere!",
        "{A} segue «di là» fino a un altro cartello che dice «Di Qua»: scava in mezzo, oro a volontà!"] },
    "Macchia sul Soffitto": { tag: "",
      marina: {
        ok: ["La macchia ha la forma di un canale: {A} lo riconosce davanti alla prua e ci scappa dentro.",
          "Il Commodoro guarda il disegno della macchia, ci vede un gatto, si distrae e {A} se ne va."],
        perde: ["Il Commodoro passa lo straccio sul disegno di {A}: regolamento, niente muffa a bordo."],
        ferito: ["{A} cammina guardando in su per ricordare la macchia e si ritrova col collo storto."],
        male: ["La macchia somigliava a un divano: {A} ne trova uno su una terrazza in riva al mare e si ferma."]
      },
      nebbia: {
        ok: ["{A} si sdraia sul ponte, guarda il grigio come il soffitto di casa e rivede la rotta.",
          "La macchia ha una punta come un naso: {A} mette la prua da quella parte ed esce al sole."],
        perde: ["La nebbia è tutta una macchia: {A} confonde le due e del disegno non ricorda più niente."],
        ferito: ["{A} fissa il disegno finché vede chiazze ovunque e va a sbattere contro l'albero."],
        male: ["La macchia cresce: era una perdita in casa! {A} torna ad aggiustare il tetto, e la gara aspetti."]
      },
      finale: ["La macchia era l'isola vista dall'alto, con un puntino nero: {A} scava lì ed ecco il forziere!",
        "{A} riconosce la forma sul soffitto di una grotta, ci batte sopra col remo e piovono dobloni."] },
    "Palla di Vetro con la Neve": { tag: "",
      marina: {
        ok: ["{A} scuote la palla, la neve cade sul castello e segna una grotta: la Marina tira dritto.",
          "Il Commodoro scuote la palla per curiosità e resta a guardare la neve: {A} scivola via."],
        perde: ["Il Commodoro scuote la palla, si innamora della neve e se la porta in ufficio: {A} resta senza mappa."],
        ferito: ["{A} scruta la palla da vicino e starnutisce dal freddo della neve finta."],
        male: ["La palla mostra una baita con la cioccolata: {A} trova la baita vera e ci resta al calduccio."]
      },
      nebbia: {
        ok: ["La neve nella palla si posa dove c'è terra: {A} la guarda e tiene la nave al largo.",
          "{A} scuote la palla, un campanellino suona e il faro risponde: rotta trovata."],
        perde: ["Un'onda fa cadere la palla dalle mani di {A} e tutta la neve finta finisce in mare."],
        ferito: ["{A} scuote la palla con troppo entusiasmo, se la dà sul naso e sente le campanelle."],
        male: ["{A} desidera tanto la neve che sbarca e apre un chiosco di granite alla menta."]
      },
      finale: ["Nella palla la neve cade su un solo abete: {A} scava sotto quello vero, le radici stringono un baule.",
        "{A} capovolge la palla, sul fondo c'è scritto «in cantina»: laggiù aspetta tutto l'oro."] },
    "Briciole di Pane": { tag: "",
      marina: {
        ok: ["{A} butta briciole di pane dietro la Marina: i gabbiani assaltano la nave di Pennacchio.",
          "Le briciole galleggiano e indicano un canale tra gli scogli: {A} ci si infila piano piano."],
        perde: ["Un gabbiano mangia tutta la mappa in un boccone, ripulisce il ponte e {A} resta senza rotta."],
        ferito: ["{A} corre dietro a una briciola, scivola sul pane secco e atterra col gomito sul remo."],
        male: ["Le briciole finiscono in un forno sull'isola: {A} entra, assaggia una ciambella e indossa il grembiule."]
      },
      nebbia: {
        ok: ["{A} butta briciole in mare: i pesci grossi le mangiano solo dove è fondo, e di là si passa.",
          "Un gabbiano segue le briciole e lancia un grido a ogni scoglio: {A} ha una sirena gratis."],
        perde: ["Le briciole si inzuppano, affondano una a una e la mappa di {A} va a sfamare le sardine."],
        ferito: ["{A} si china nella nebbia a cercare le briciole col naso e si graffia sul legno."],
        male: ["{A} segue il profumo di pane appena sfornato fino a una panetteria sulla costa e non esce più."]
      },
      finale: ["Le ultime briciole finiscono su un formicaio: le formiche scavano, {A} aiuta e spunta un baule.",
        "La scia di briciole finisce a un sasso: {A} lo sposta e c'è un sacco d'oro grosso come una pagnotta."] },
    "Mappa dello Zoo": { tag: "",
      marina: {
        ok: ["La mappa segna la «grotta dei pipistrelli»: {A} ci passa sotto e la Marina aspetta fuori.",
          "Il Commodoro chiede dove sono le giraffe: {A} indica il mare aperto, lui ci crede e va a cercarle."],
        perde: ["Il Commodoro adora le caprette dello zoo e offre loro la mappa di {A} per merenda."],
        ferito: ["{A} segue il percorso delle scimmie, si arrampica sul palo e scende con una sbucciatura."],
        male: ["La mappa porta dai pinguini: {A} dà un pesciolino al primo, arriva la fila e non se ne va più."]
      },
      nebbia: {
        ok: ["{A} sente il barrito di un elefante sulla riva: la mappa dice «a est», e ci va a orecchio.",
          "Nella nebbia {A} fa il verso della foca, le foche vere rispondono e guidano la nave al largo."],
        perde: ["L'inchiostro dei leoni cola nel grigio, poi le zebre, poi il resto: la mappa di {A} è sparita."],
        ferito: ["{A} imita il leone per tenere sveglia la ciurma e si ritrova con una vocina da gattino."],
        male: ["La mappa porta dalla tartaruga gigante: {A} prende il suo passo e tornerà a caccia tra cent'anni."]
      },
      finale: ["Vicino ai fenicotteri c'è una X a pennarello: {A} scava in riva allo stagno rosa e trova un baule.",
        "La mappa dice «non disturbare il nido»: {A} sbircia sotto e ci sono monete al posto delle uova."] },
    "Indicazioni di un Passante": { tag: "",
      marina: {
        ok: ["«Alla rotonda di scogli, seconda uscita»: {A} la prende e la Marina continua a girare in tondo.",
          "{A} chiede la strada a Pennacchio, che per cortesia scende a indicarla: e la nave fila via."],
        perde: ["Il Commodoro segna le indicazioni sul taccuino e lo porta via: a {A} rimane in testa un bel «boh»."],
        ferito: ["{A} mima «a destra, poi a sinistra» con tanta foga che si annoda le braccia."],
        male: ["Il passante aveva detto «c'è un posticino carino»: {A} ci va e affitta subito una casetta."]
      },
      nebbia: {
        ok: ["«Sempre dritto fino al campanile»: {A} tira dritto, sente le campane e ringrazia il passante.",
          "«Quando starnutisci, gira»: {A} fa etciù, gira il timone e lo scoglio passa di fianco."],
        perde: ["«La terza a destra, o era la seconda?»: a furia di ripetere, a {A} le indicazioni svaniscono."],
        ferito: ["{A} grida «scusi?» nella nebbia in cerca di un altro passante e resta senza voce."],
        male: ["Il passante aveva capito male la domanda: {A} finisce al porto di casa, dove è pronta la cena."]
      },
      finale: ["«Dove finisce il muretto, lì sotto»: il passante aveva ragione. {A} scava e trova l'oro!",
        "{A} segue «alla fontana col pesce», tira il pesce di pietra per la coda e la vasca si riempie d'oro."] },
    "Etichetta del Tonno": { tag: "",
      marina: {
        ok: ["L'etichetta mostra una barchetta tra due scogli: {A} li trova, ci passa in mezzo e semina la Marina.",
          "{A} offre tonno al Commodoro: lui apre la scatoletta, si siede e scorda di inseguire."],
        perde: ["Il Commodoro legge «scaduto» sull'etichetta e la sequestra a {A} per motivi di salute."],
        ferito: ["{A} apre la scatoletta per leggere meglio e si ritrova l'olio di tonno sui capelli."],
        male: ["La fabbrica del tonno cerca personale simpatico: {A} si presenta e comincia domattina."]
      },
      nebbia: {
        ok: ["{A} annusa l'etichetta, segue l'odore di porto peschereccio e la nebbia resta indietro.",
          "{A} legge «pescato al largo» e segue i tonni che passano sotto la nave: niente scogli fino al sole."],
        perde: ["Un gatto di bordo lecca l'etichetta fino all'ultima riga, e {A} resta senza rotta."],
        ferito: ["{A} si strofina l’etichetta sul naso per annusarla: ora tutti i gatti fanno la fila."],
        male: ["L'etichetta dice «pescato in acque serene»: {A} le trova, ci si tuffa e resta a galleggiare."]
      },
      finale: ["Il faro dell'etichetta è proprio su quest'isola: {A} scava ai suoi piedi, salta fuori una latta d'oro.",
        "Sull'etichetta c'è «apri qui» sopra un puntino rosso: {A} scava al puntino e apre una cassa d'oro."] },
    "Tatuaggio Lavabile": { tag: "",
      marina: {
        ok: ["{A} tira su la manica e sul braccio c'è il passaggio segreto: la Marina cerca ancora la carta.",
          "Il Commodoro perquisisce {A} e non trova mappe: ce l'ha sul braccio, coperta dalla manica."],
        perde: ["Il Commodoro strofina il braccio di {A} col fazzoletto: il tatuaggio viene via, con la mappa."],
        ferito: ["{A} si sporge per leggersi il tatuaggio sulla spalla e si blocca il collo storto."],
        male: ["Il tatuaggio era il logo di un lido: {A} lo mostra all'ingresso, riceve l'ombrellone e basta."]
      },
      nebbia: {
        ok: ["La mappa è sulla pelle: {A} guida leggendo il braccio e tiene il timone con l'altra mano.",
          "{A} accende il lumino sul braccio e il disegno spicca: nebbia o no, gli scogli si vedono."],
        perde: ["L'umidità scioglie il tatuaggio, che cola fino al gomito: la mappa di {A} è finita in manica."],
        ferito: ["{A} si gratta il tatuaggio nel buio e si ritrova con una macchia blu dal polso al naso."],
        male: ["{A} immerge il braccio in una fonte calda, poi le gambe, poi il resto: e lì si sta d'incanto."]
      },
      finale: ["Il tatuaggio si scioglie e resta una crocetta: {A} la ritrova sulla spiaggia e affonda nell'oro.",
        "{A} si stende in spiaggia e la X del braccio resta stampata sulla sabbia: due palate, ed esce un baule."] },
    "Nuvola a Forma di Freccia": { tag: "",
      marina: {
        ok: ["La nuvola punta su una baia: {A} la segue, ci si nasconde e la Marina guarda dall'altra parte.",
          "{A} indica la nuvola al Commodoro e gli dice che piove: lui corre a coprire la parrucca."],
        perde: ["Il Commodoro soffia così forte nel fischietto che disfa la nuvola: la mappa di {A} è vapore."],
        ferito: ["{A} cammina col naso in su per seguirla, mette il piede nel secchio e si bagna fino al ginocchio."],
        male: ["La nuvola si ferma sopra un bar in riva: {A} scende, ci si siede sotto e non la segue più."]
      },
      nebbia: {
        ok: ["La nuvola scende nella nebbia e brilla: è più bianca del grigio, {A} la segue fuori.",
          "{A} soffia forte per liberare la nuvola: il grigio si apre come una tenda e c'è il mare."],
        perde: ["La nuvola a freccia si confonde con la nebbia, diventa tutta una cosa sola e {A} non la trova più."],
        ferito: ["{A} si sporge per acchiappare la nuvola e si ritrova coi capelli zuppi come un mocio."],
        male: ["La nuvola diventa a forma di letto: {A} prende la cosa per un consiglio e va a sdraiarsi in spiaggia."]
      },
      finale: ["La nuvola fa un arcobaleno: {A} scava dove tocca terra e trova la famosa pentola d'oro.",
        "La nuvola si scioglie in gocce a cerchio: {A} scava al centro e la buca si riempie di monete."] },
    "Calzino con un Buco": { tag: "",
      marina: {
        ok: ["{A} issa il calzino sull'albero: il Commodoro annusa da lontano e dà ordine di girare la nave.",
          "Il buco del calzino inquadra un solo passaggio tra gli scogli: {A} lo infila e semina la Marina."],
        perde: ["Il Commodoro raccoglie il calzino con le pinze e lo butta in mare: la mappa di {A} affonda."],
        ferito: ["Per non farsi riconoscere dalla Marina {A} si infila il calzino in testa: ora il naso non sente più niente."],
        male: ["{A} si ferma sul molo a rammendare il calzino, apre una merceria e la gara diventa un ricordo."]
      },
      nebbia: {
        ok: ["Il calzino sventola come una manica a vento: {A} legge la direzione nella nebbia dalla punta.",
          "{A} guarda nella nebbia dal buco del calzino, come da un cannocchiale, e vede lo scoglio in tempo."],
        perde: ["Il calzino sfugge alle dita di {A} nella nebbia: un gabbiano lo prende per un pesce e scappa."],
        ferito: ["{A} annusa il calzino per trovare la rotta: ora ha il singhiozzo e una faccia verdolina."],
        male: ["{A} stende il calzino umido di nebbia su una spiaggia, si appisola lì accanto e la nave riparte senza."]
      },
      finale: ["{A} guarda il mondo dal buco: inquadrato c'è un solo scoglio, e sotto lo scoglio sta il tesoro.",
        "L'alluce sbuca dal buco e punta in basso: {A} scava sotto il piede e salta fuori un forzierino."] },
    "Fetta di Formaggio coi Buchi": { tag: "",
      marina: {
        ok: ["{A} guarda il mare dal buco più grosso e inquadra uno scoglio perfetto per nascondere la nave.",
          "Il Commodoro ha fame: {A} gli fa annusare la fetta, lui corre a cercare il pane e la nave scappa."],
        perde: ["Il Commodoro requisisce il formaggio a {A} come prova, e poi la prova se la mangia."],
        ferito: ["Il formaggio si squaglia mentre {A} lo consulta da vicino: baffo giallo e profumo di cantina."],
        male: ["{A} segue l'odore fino a un caseificio che cerca mani per girare le forme: si firma subito."]
      },
      nebbia: {
        ok: ["Il vento fischia nei buchi e cambia nota vicino agli scogli: {A} li schiva tutti a orecchio.",
          "{A} cerca il faro attraverso due buchi in fila, vede la luce e tira dritto fuori dalla nebbia."],
        perde: ["I gabbiani fiutano il formaggio nel grigio e se lo dividono a beccate davanti a {A}."],
        ferito: ["{A} avvicina il formaggio agli occhi per vederci dentro: un naso unto che brilla."],
        male: ["La nebbia sa di formaggio: {A} arriva a una fonduta di paese e non lascia la tavolata."]
      },
      finale: ["I buchi combaciano con tre rocce: dietro la più grande {A} scopre i lingotti. ¦ Che gusto.",
        "Dal buco più piccolo {A} vede un brillio tra gli scogli: ci va, ed è un tesoro intero."] },
    "Cartello Stradale Storto": { tag: "",
      marina: {
        ok: ["{A} alza il cartello «divieto di passaggio»: il Commodoro rispetta le regole e fa il giro lungo.",
          "Il cartello pende a sinistra da sempre: {A} va un po' a destra e infila l'unico passaggio."],
        perde: ["Il Commodoro non sopporta le cose storte: porta il cartello di {A} in caserma per raddrizzarlo."],
        ferito: ["{A} legge il cartello piegando la testa mentre la Marina arriva: ora ha il collo inchiodato."],
        male: ["Il cartello porta {A} a un autogrill sulla costa: caffè, panino e nessuna voglia di ripartire."]
      },
      nebbia: {
        ok: ["Il cartello è di ferro e risuona: {A} lo batte col mestolo e l'eco dice dove sono le rocce.",
          "Nella nebbia {A} sporge il cartello oltre la prua: quando fa toc sulla roccia, si vira in tempo."],
        perde: ["{A} appoggia il cartello al parapetto: nella nebbia si inclina ancora di più e finisce in acqua."],
        ferito: ["{A} sbatte sul cartello che aveva piantato sul ponte: sul naso ora c'è scritto «STOP»."],
        male: ["{A} segue la freccia storta nel bianco fino a una rotonda: trova una bici e ci gira ancora adesso."]
      },
      finale: ["La freccia storta punta dritta al suolo: {A} scava ai piedi del palo e la pala sbatte sul tesoro.",
        "{A} raddrizza il palo per la prima volta: dal buco esce una catenella, e in fondo c'è il forziere."] },
    "Telefono Scarico": { tag: "",
      marina: {
        ok: ["Lo schermo nero fa da specchio: {A} ci vede la Marina alle spalle e sterza in tempo tra le rocce.",
          "Il Commodoro vuole controllare il telefono: {A} glielo porge spento, e lui ci perde un'ora."],
        perde: ["{A} prova a chiamare aiuto con la Marina alle spalle, scivola e il telefono va coi pesci."],
        ferito: ["{A} scuote il telefono per resuscitarlo e se lo dà sul naso: un bel bozzo."],
        male: ["{A} cerca una presa in un negozio di telefoni, ci trova lavoro e a bordo non torna."]
      },
      nebbia: {
        ok: ["Nella nebbia {A} fissa lo schermo nero: la mappa torna in mente e la curva giusta pure.",
          "Nella nebbia il telefono fa l'ultimo bip: l'eco torna da sinistra e {A} gira a destra."],
        perde: ["Nella nebbia {A} inciampa: il telefono fa «glu» in mare e salgono solo le bolle."],
        ferito: ["{A} fissa lo schermo nero per un'ora aspettando la mappa: un torcicollo che non perdona."],
        male: ["Nel grigio {A} entra in un albergo per ricaricare il telefono: il letto è morbido e addio caccia."]
      },
      finale: ["Un raggio di sole ridà un minuto di batteria: la mappa si accende e {A} corre dritto ai dobloni!",
        "{A} bussa col telefono su un sasso: suona vuoto, lo sposta e sotto c'è un sacco di gioielli!"] },
    "Sesto Senso": { tag: "",
      marina: {
        ok: ["Il sesto senso pizzica il collo di {A}: svolta di botto, e il Commodoro arriva dove non c'è nessuno.",
          "{A} sente «di là» nella pancia, chiude gli occhi e infila una grotta che non stava su nessuna mappa."],
        perde: ["Il Commodoro fa compilare a {A} un modulo per motivare la scelta: il sesto senso si offende e sparisce."],
        ferito: ["Il sesto senso dice «abbassati!» a {A} un secondo tardi: bernoccolo in fronte e occhi storti."],
        male: ["Il sesto senso dice che quell'amaca è il posto giusto: {A} si sdraia e la caccia finisce lì."]
      },
      nebbia: {
        ok: ["{A} ha un formicolio al piede sinistro: gira a sinistra e lo scoglio, a destra, passa via.",
          "Nel bianco {A} dice «qui c'è un sasso» senza vederlo: c'è davvero, e la nave lo scansa."],
        perde: ["Nella nebbia {A} si prende un raffreddore: tra uno starnuto e l'altro il sesto senso scappa via."],
        ferito: ["{A} segue il sesto senso a occhi chiusi e va contro l'albero: ora ha un naso a patata."],
        male: ["Dietro la nebbia c'è davvero la sagra che {A} sentiva: si siede tra le salsicce e non riparte."]
      },
      finale: ["Il naso di {A} prude sopra un ciuffo d'erba: sotto c'è un anello, lo tira e viene su un baule.",
        "{A} chiude gli occhi, cammina a braccia tese, inciampa, e sotto il tallone tintinnano le monete."] },
    "Foglia Secca": { tag: "",
      marina: {
        ok: ["Il vento stacca la foglia e la posa su uno stretto: {A} la segue, e il Commodoro non la vede.",
          "{A} si mette la foglia davanti al naso: il Commodoro scambia la nave per un cespuglio e passa oltre."],
        perde: ["Un colpo di vento e la foglia si sbriciola in faccia alla Marina: {A} resta col gambo."],
        ferito: ["{A} rincorre la foglia che vola sul ponte e si fa uno scivolone: fondoschiena dolorante."],
        male: ["La foglia finisce in un bosco: gli scoiattoli offrono una casetta sull'albero e {A} ci va ad abitare."]
      },
      nebbia: {
        ok: ["La foglia galleggia sull'acqua e gira nel verso della corrente: {A} la segue fuori dal grigio.",
          "Le venature sono una mappa: {A} passa il dito sulla più lunga ed evita gli scogli."],
        perde: ["La nebbia ammorbidisce la foglia, che si appiccica a un pesce e se ne va: {A} le fa ciao."],
        ferito: ["La foglia vola in faccia a {A} nel grigio e si incolla sul naso come un cerotto."],
        male: ["La foglia porta {A} in un giardino con le castagne calde: si sbuccia la prima e la gara finisce lì."]
      },
      finale: ["La foglia si posa di punta su un tronco cavo: {A} ci guarda dentro e brillano le monete!",
        "Il vento spinge la foglia in un buco tra le radici: {A} la recupera insieme a uno scrigno d'argento."] },
    "Linee della Mano": { tag: "",
      marina: {
        ok: ["La linea della vita di {A} fa la curva di un canale: ci si entra uguale e la Marina è seminata.",
          "{A} legge il palmo al Commodoro: «farai tardi a cena». Lui sbianca e torna a casa."],
        perde: ["Il Commodoro timbra la mano di {A} con inchiostro indelebile: le linee spariscono sotto lo stemma."],
        ferito: ["{A} si guarda il palmo mentre rema via dalla Marina: ora ha una vescica lungo la linea della fortuna."],
        male: ["{A} si fa leggere la mano al porto: «vedo una trattoria nel tuo destino», e da lì non si alza."]
      },
      nebbia: {
        ok: ["Nella nebbia {A} segue la linea del destino: fa una curva a destra, il timone pure, e lo scoglio resta fuori.",
          "Nella nebbia {A} allunga il palmo fuori bordo: sente lo spruzzo da un lato e gira dall'altro."],
        perde: ["Nella nebbia {A} pulisce la lanterna piena di fuliggine: ora il palmo è nero e non si legge più una linea."],
        ferito: ["{A} tende la mano nel bianco per sentire gli scogli: ne trova uno e adesso ha il mignolo gonfio."],
        male: ["Nella nebbia la linea del cuore porta {A} a un faro dove si fanno i tortellini: si impasta e non si salpa più."]
      },
      finale: ["La linea della fortuna fa un bivio: {A} trova lo stesso bivio di sassi, scava in mezzo ed ecco l'oro!",
        "{A} appoggia il palmo sulla sabbia tiepida: l'impronta segna un punto, e lì sotto c'è un sacco di monete."] },
    "Freccetta Tirata a Caso": { tag: "",
      marina: {
        ok: ["{A} tira la freccetta sulla carta: centra un canale così stretto che la Marina non ci entra.",
          "La freccetta vola e buca il cappello del Commodoro, che corre a riprenderlo: {A} scappa."],
        perde: ["{A} mira alla bandiera della Marina: la freccetta la manca di un metro e finisce in mare."],
        ferito: ["La freccetta rimbalza sull'albero e torna: {A} ha un puntino rosso in fronte."],
        male: ["La freccetta centra il manifesto di un torneo: {A} si iscrive e passa la vita al bersaglio."]
      },
      nebbia: {
        ok: ["{A} lancia la freccetta nel grigio, sente toc sul legno del faro e sa dove andare.",
          "Nel grigio {A} tira la freccetta sulla carta: si pianta a nord, e a nord la nebbia finisce."],
        perde: ["{A} tira la freccetta nella nebbia con troppa forza: un «plin» lontano, e non torna più."],
        ferito: ["Nel grigio {A} cerca la freccetta e la trova sedendosi: ahi, per un'ora niente sedie."],
        male: ["Nel grigio la freccetta si pianta sulla porta di un'osteria: {A} entra e non esce più."]
      },
      finale: ["La freccetta si pianta su un'isola della carta: {A} ci va, scava proprio lì e trova il forziere!",
        "{A} tira a occhi chiusi e centra un cocco: il cocco rotola via e sotto c'è il tesoro!"] },
    "Scia della Lumaca": { tag: "",
      marina: {
        ok: ["La scia va dritta in una fessura tra gli scogli: {A} la segue e la nave grossa di Pennacchio resta fuori.",
          "Il Commodoro calpesta la scia, scivola sul sedere fino in fondo al molo e la nave di {A} è già lontana."],
        perde: ["Il regolamento impone il ponte pulito: il Commodoro passa lo straccio e la scia di {A} non c'è più."],
        ferito: ["{A} segue la scia a quattro zampe per non farsi vedere: ora ha due ginocchia come pomodori."],
        male: ["La lumaca porta {A} in un orto di lattuga: si apre un banco di insalate e il mare si lascia agli altri."]
      },
      nebbia: {
        ok: ["Nella nebbia la scia sul ponte curva a destra: {A} gira il timone uguale, e lo scoglio resta fuori.",
          "Nella nebbia la lumaca si ferma e punta le antenne a destra: {A} gira di là e lo scoglio resta fuori."],
        perde: ["La nebbia bagna tutto il ponte: la scia di {A} si mescola con l'acqua e la lumaca entra nel guscio."],
        ferito: ["{A} segue la scia nel bianco, ci mette il piede sopra e fa una spaccata degna del circo."],
        male: ["La lumaca dorme in un vaso al porto: {A} aspetta che si svegli, in poltrona, ed è ancora lì adesso."]
      },
      finale: ["La scia sale su uno scoglio e finisce su un anello arrugginito: {A} tira e viene su un forziere.",
        "La lumaca fa un cerchio perfetto e ci si siede al centro: {A} scava piano e sotto luccicano le monete."] },
    "Scatola dei Cereali": { tag: "",
      marina: {
        ok: ["Dietro la scatola c'è il labirinto da risolvere: {A} lo risolve ed è la via tra gli scogli.",
          "{A} regala al Commodoro la sorpresa dentro la scatola, una bella barchetta: lui ci gioca e via."],
        perde: ["I marinai di Pennacchio hanno fame: finiscono i cereali e masticano pure la scatola di {A}."],
        ferito: ["{A} si mette la scatola in testa per non farsi riconoscere e centra l'albero: naso schiacciato."],
        male: ["La scatola mette in palio un soggiorno alla fabbrica dei cereali: {A} vince e ci trasloca."]
      },
      nebbia: {
        ok: ["La scatola ha un indovinello sul lato: {A} lo scioglie e la risposta è «gira a destra».",
          "{A} lancia un cereale avanti a sé: se fa tic c'è uno scoglio, se fa pluf la strada è libera."],
        perde: ["La nebbia inzuppa il cartone, che diventa poltiglia tra le dita di {A}."],
        ferito: ["{A} mastica i cereali per pensare meglio: uno si incastra tra i denti per tre giorni."],
        male: ["Nel grigio {A} fa colazione coi cereali su uno scoglio: si sta benissimo, e la nave riparte senza."]
      },
      finale: ["Il labirinto della scatola finisce su un sacco d'oro: {A} rifà il giro sull'isola ed eccolo lì!",
        "In fondo alla scatola c'è il buono «un tesoro», con l'indirizzo: {A} ci va, scava e trova l'oro!"] },
    "Maglietta Ricordo dell'Isola": { tag: "",
      marina: {
        ok: ["{A} indossa la maglietta: il Commodoro scambia la nave per un traghetto di turisti e saluta.",
          "La stampa sulla maglietta mostra una grotta dietro la spiaggia: {A} la trova vera e ci si infila."],
        perde: ["Il Commodoro pretende abiti decorosi: si fa consegnare la maglietta da {A} e la mette nel sacco."],
        ferito: ["{A} tira su la maglietta per leggere la mappa mentre fugge, al sole: ora ha la pancia aragosta."],
        male: ["{A} entra in un negozio di magliette per provarne una: dopo trecento, la nave è già lontana."]
      },
      nebbia: {
        ok: ["Nella nebbia {A} si guarda la pancia, dove sono stampati gli scogli, e li evita tutti.",
          "Il sole stampato sulla maglietta brilla al buio: {A} fa luce nella nebbia e legge la rotta."],
        perde: ["La maglietta di {A} nell'umido si restringe a misura di bambola: la mappa non si legge più."],
        ferito: ["{A} si mette la maglietta sulla testa contro l'umido e sbatte sul timone: naso gonfio."],
        male: ["{A} trova nel bianco il chiosco stampato sulla maglietta: tra un frappè e l'altro la nave riparte senza."]
      },
      finale: ["Il forziere stampato sta sotto una roccia a punta: {A} trova la roccia vera, scava e c'è il tesoro!",
        "Sulla stampa c'è uno scoglio a forma di tartaruga: {A} lo riconosce, lo alza e sotto brillano le monete."] },
    "Foglietto delle Medicine": { tag: "",
      marina: {
        ok: ["Il foglietto si apre lungo un metro: {A} legge in fondo «scogli sconsigliati» e passa dall'altra parte.",
          "Il Commodoro legge a voce alta gli effetti indesiderati, sviene di paura e {A} scappa."],
        perde: ["Il vento srotola il foglietto, lungo com'è, fino in mare, e {A} si tiene un pezzetto di carta."],
        ferito: ["{A} ripiega il foglietto in piena fuga e ci si arrotola dentro: ne esce con un crampo al braccio."],
        male: ["Il foglietto dice «riposo assoluto»: {A} obbedisce e va a dormire in campagna, lontano dal mare."]
      },
      nebbia: {
        ok: ["Il foglietto è lunghissimo: {A} lo lega a poppa e, guardando la scia di carta, non gira in tondo.",
          "Nel grigio {A} legge la riga piccolissima con una lente: c'è scritto da che lato sta lo scoglio."],
        perde: ["La nebbia incolla il foglietto in una pallina: {A} non riesce più a srotolarlo."],
        ferito: ["Nella nebbia {A} legge le righe minuscole per un'ora: ora vede tutto doppio."],
        male: ["Nel grigio {A} entra in farmacia a chiedere lumi e finisce dietro il banco: ci lavora ancora oggi."]
      },
      finale: ["In fondo alle avvertenze c'è «tra le due palme»: {A} ci va e la sabbia è piena di dobloni.",
        "Il foglietto ripiegato a dovere forma una freccia: indica una fontana asciutta, e {A} vi trova l'oro."] },
    "Quadrifoglio": { tag: "",
      marina: {
        ok: ["{A} passa il quadrifoglio sotto il naso del Commodoro: lui starnutisce senza fine e la Marina si ferma.",
          "{A} tiene in mano il quadrifoglio: il vento lo piega verso un passaggio che la Marina non conosce."],
        perde: ["La capra di bordo vede il quadrifoglio mentre arriva la Marina: lo mangia e {A} resta a mani vuote."],
        ferito: ["{A} si china a cercarne un altro di scorta mentre la Marina spara fumo: ora ha la schiena bloccata."],
        male: ["{A} scende a cercare quadrifogli: al duecentesimo è sera, la nave è lontana e va benissimo."]
      },
      nebbia: {
        ok: ["{A} tiene il quadrifoglio per il gambo: gira col vento come una banderuola e indica il largo.",
          "Il quadrifoglio galleggia in una ciotola e punta il mare aperto: {A} lo segue e scansa ogni scoglio."],
        perde: ["Un soffio di nebbia porta via il quadrifoglio dalle dita di {A}. ¦ E meno male che portava fortuna."],
        ferito: ["{A} bacia il quadrifoglio a occhi chiusi nella nebbia e sbatte sul timone: ora ha il naso a melanzana."],
        male: ["La fortuna porta {A} dritto a una pasticceria con lo sconto a vita: la nave riparte senza."]
      },
      finale: ["{A} fa galleggiare il quadrifoglio: il gambo si ferma verso un sasso, e lì sotto aspetta il tesoro.",
        "Mentre cerca altri quadrifogli, {A} afferra un ciuffo: viene su il coperchio di una botola colma d'oro."] },
    "Quaderno di Matematica": { tag: "",
      marina: {
        ok: ["{A} calcola che la Marina arriva tra nove minuti e passa dalla gola otto minuti prima.",
          "Il Commodoro adora le tabelline e si mette a ripetere quella del sette: {A} scappa al sei per sette."],
        perde: ["Il Commodoro, maestro in pensione, vede gli errori di {A} e porta a casa il quaderno da correggere."],
        ferito: ["{A} fa i conti mentre scappa, va a sbattere e vede girare numeri per un'ora."],
        male: ["{A} si ferma a risolvere l'ultimo problema al banco di una scuola e ci resta a insegnare."]
      },
      nebbia: {
        ok: ["{A} conta i quadretti del quaderno, calcola l'angolo giusto e schiva lo scoglio di un soffio.",
          "{A} conta i colpi delle onde, fa una divisione e sa a che distanza è la riva."],
        perde: ["La nebbia sbiadisce le righe e i numeri colano in mare: {A} resta con la copertina."],
        ferito: ["{A} fa una radice quadrata nella nebbia con tanto sforzo che fuma dalle orecchie."],
        male: ["Nel grigio {A} trova un doposcuola in riva al mare e si ferma a fare compiti con i bambini."]
      },
      finale: ["{A} fa l'ultimo conto, trenta passi meno sette: al ventitreesimo il piede batte su un forziere!",
        "La soluzione dell'esercizio è «nel pozzo»: {A} si cala col secchio e risale con un secchio di monete."] },
    "Tirare a Indovinare": { tag: "",
      marina: {
        ok: ["Destra o sinistra? {A} tira a caso, e la sinistra porta dritto tra due scogli dove la Marina non passa.",
          "{A} indovina il nome del cane del Commodoro: lui si commuove e scorda l'inseguimento."],
        perde: ["Il Commodoro obbliga {A} a motivare ogni risposta per iscritto: da allora ragiona e non indovina più."],
        ferito: ["{A} indovina «di qua!» e di qua c'è un palo del molo: bernoccolo a forma di uovo."],
        male: ["{A} indovina quale porta del faro dà in cucina: minestra calda ogni sera, e il tesoro lo cerchino altri."]
      },
      nebbia: {
        ok: ["«Destra o sinistra?» Nella nebbia {A} dice destra senza pensarci: gli scogli erano tutti a sinistra.",
          "Nella nebbia {A} punta il dito a caso: la nave va di là, e gli scogli restano tutti di qua."],
        perde: ["{A} prova a indovinare da che parte è il largo e sbaglia per la prima volta: la magia è finita."],
        ferito: ["{A} si gratta la testa per scegliere nel bianco fino a restare con un ciuffo ritto."],
        male: ["{A} indovina che dietro la nebbia c'è una festa: c'è, con le lanterne, e si balla tutta l'estate."]
      },
      finale: ["{A} gira tre volte, punta il dito a caso e dice «lì»: la pala sbatte sul forziere. ¦ Incredibile.",
        "«Sasso, palma o pozzo?» {A} dice pozzo senza pensarci: ci cala il secchio e tira su dobloni."] },
    "Giornale di Ieri": { tag: "",
      marina: {
        ok: ["Il giornale stampa gli orari della Marina: {A} passa nell'ora della pausa caffè di Pennacchio.",
          "{A} regala al Commodoro il cruciverba di prima pagina, e lui resta a cercare il sette verticale."],
        perde: ["Il Commodoro si siede a leggere il giornale di {A}, lo trova bello e se lo porta a casa."],
        ferito: ["{A} scappa leggendo il giornale, sbatte contro il timone e si ritrova un titolo stampato sul naso."],
        male: ["{A} legge l'annuncio «cercasi custode del faro»: ci va, ottiene il posto e saluta il mare."]
      },
      nebbia: {
        ok: ["Il giornale dava il sole a ovest: {A} va da quella parte e sbuca nel sereno.",
          "{A} fa una barchetta di giornale, la lascia andare davanti e la segue fuori dalla foschia."],
        perde: ["La nebbia spappola il giornale in mano a {A}: rimane solo una foto di un cavolo."],
        ferito: ["{A} legge il giornale da vicino nel grigio: l'inchiostro finisce tutto sulle guance."],
        male: ["Nel grigio {A} trova un'edicola in piazza: si mette a vendere giornali e non si muove da lì."]
      },
      finale: ["Un annuncio dice «baule dimenticato sotto la palma»: {A} va a ritirarlo, ed è zeppo d'oro!",
        "La foto di pagina tre mostra la spiaggia con una X: {A} la riconosce e ci ritrova il tesoro."] },
    "Volantino del Luna Park": { tag: "",
      marina: {
        ok: ["{A} dà al Commodoro il buono gratis per le giostre: lui molla tutto e va sugli autoscontri.",
          "La piantina del luna park è uguale alla costa: {A} prende il «tunnel dell'orrore» e semina la Marina."],
        perde: ["Il Commodoro cerca un foglio per scrivere una multa: usa il retro del volantino di {A}. ¦ Ciao mappa."],
        ferito: ["{A} scappa dalla Marina seguendo col dito le montagne russe del volantino: ora ha la nausea."],
        male: ["{A} segue il volantino fino al vero luna park e resta a vendere zucchero filato: caccia finita."]
      },
      nebbia: {
        ok: ["Nella nebbia si sente la musica delle giostre: {A} le trova sulla piantina e capisce dov'è la riva.",
          "Nel bianco si accende la ruota panoramica: {A} la trova sulla piantina e sa da che parte girare."],
        perde: ["La carta del volantino si squaglia nella nebbia: a {A} resta un angolo con lo sconto sul popcorn."],
        ferito: ["{A} legge il volantino a un centimetro dal naso e sbatte nella campana: ora sente solo din don."],
        male: ["Nella nebbia {A} trova le montagne russe del volantino, fa l'abbonamento a vita e la nave riparte senza."]
      },
      finale: ["Sul volantino c'è scritto «pesca il premio» sopra lo stagno: {A} ci butta l'amo e tira su il forziere.",
        "Sul volantino c'è una X sotto la ruota panoramica: {A} scava ai piedi di quella arrugginita. Oro!"] }
  },

  // ---------------- quando il posto è vuoto ----------------
  senza: {
    partenza: {
      ok: ["{A} parte su una scialuppa a remi, in retromarcia. La folla al porto applaude lo stesso.",
        "Niente nave: {A} si fa tirare fuori dal porto dal traghetto, con una corda e molta faccia tosta.",
        "{A} esce dal porto su una scialuppa così piccola che al casello del molo non la fanno pagare."],
      ferito: ["{A} rema con tanta energia che la scialuppa gira in tondo: si parte col mal di mare già in porto.",
        "Senza nave, {A} rema fin fuori dal porto: le mani hanno più bolle dell'acqua.",
        "{A} salta sulla scialuppa in corsa. La scialuppa era più a sinistra: naso rosso e un tuffo gratis."]
    },
    tempesta: {
      ok: ["Arriva la tempesta e {A} rovescia la scialuppa sulla testa: sotto si sta all'asciutto, e fuori faccia pure.",
        "La scialuppa è così leggera che l'onda se la mette in spalla e porta {A} oltre la tempesta.",
        "{A} lega la scialuppa a uno scoglio e aspetta con l'ombrello. La tempesta si stanca prima."],
      ferito: ["{A} svuota la scialuppa col cappello per tutta la tempesta: il braccio adesso svuota anche l'aria.",
        "Un'onda pettina {A} con le alghe, e la piega è venuta bene: non va più via.",
        "La tempesta fa rimbalzare la scialuppa come un sasso: il fondoschiena di {A} ricorda ogni salto."],
      male: ["L'onda posa la scialuppa di {A} su un'isoletta, piano, come un piatto. C'è l'amaca: si resta.",
        "La tempesta spinge {A} fino a casa della mamma, sul molo di fronte. È pronto in tavola: caccia finita.",
        "La scialuppa si riempie, {A} finisce a mollo e un peschereccio tira su tutti e due. Va al nord: ciao tesoro."]
    },
    bonaccia: {
      ok: ["Niente vento e nessuno a bordo: {A} dorme dodici ore di fila. Al risveglio soffia la brezza e tutto va meglio.",
        "Mare fermo: {A} canta a squarciagola, le nuvole scappano, il vento le insegue. Si riparte in gran forma.",
        "Bonaccia. {A} fa il bagno, il bucato e un pisolino: torna il vento e trova una persona nuova."],
      ferito: ["Mare piatto e nessuno che dica «mettiti il cappello»: il naso di {A} adesso si vede dal porto.",
        "{A} soffia sulla vela per tre ore. La vela non si muove, la testa invece gira ancora.",
        "Nella bonaccia {A} litiga col proprio riflesso e perde la voce. ¦ Il riflesso no."],
      male: ["Il mare è fermo, il sole è giusto, nessuno chiama. {A} getta l'ancora e non la tira più su.",
        "Passa una barca di pensionati in gita e offre a {A} una sedia e un cruciverba. Il tesoro può aspettarli tutti.",
        "La corrente, piano piano, riporta {A} in porto. Proprio davanti al bar: è un segno, la caccia finisce lì."]
    },
    ammutinamento: {
      ok: ["I marinai si ribellano e nessuno difende {A}, che dice: «Va bene, chi paga la cena?». Ammutinamento annullato.",
        "I marinai vogliono un altro capitano: {A} mostra i turni di pulizia da firmare. Cambiano idea tutti.",
        "I marinai mettono {A} ai voti. Contano tre volte, litigano sul conto e si dimenticano la domanda."],
      ferito: ["I marinai in rivolta chiudono {A} nella stiva con le cipolle: il comando è salvo, gli occhi lacrimano ancora.",
        "Durante la rivolta {A} fa un discorso di quattro ore. I marinai cedono, la voce anche.",
        "I marinai nascondono il cappello di {A} per protesta. Sole a picco: la testa adesso è color gambero."],
      male: ["I marinai lasciano {A} su un'isoletta coi panini. Il mese dopo tornano a chiedere se c'è posto.",
        "Il nuovo capitano lo scelgono a sorte, ed esce il cane del porto. {A} saluta e va in ferie, finalmente.",
        "I marinai fanno scendere {A} al primo molo, col mazzo di fiori e la buonuscita: tre conchiglie."]
    },
    arrembaggio: {
      ok: ["I rivali saltano a bordo e {A} non ha armi: chiede di togliersi gli stivali, grazie. Se ne vanno offesi.",
        "Senza armi, {A} grida «ultimo chi arriva all'altra nave!». I rivali corrono indietro tutti insieme.",
        "I rivali saltano sul ponte appena lavato: {A} non ha fatto altro. Scivolano fino all'altro bordo e giù."],
      ferito: ["{A} affronta i rivali a gavettoni e finisce l'acqua prima di loro: vestiti zuppi, starnuti in arrivo.",
        "Senza armi, {A} si finge una polena durante l'arrembaggio. Funziona, ma il collo è rimasto così.",
        "I rivali tirano il cappello, {A} tira dall'altra parte: il cappello si strappa, e resta in testa solo la tesa."],
      male: ["I rivali si prendono il timone e a {A} lasciano la cuccetta migliore. Si viaggia comodi: chi comanda, comanda.",
        "{A} non ha armi e i rivali non hanno un cuoco. Ci si accorda in un minuto: grembiule e niente più caccia.",
        "All'arrembaggio {A} fa un passo indietro di troppo e finisce a mollo. I bagnini riportano tutti in spiaggia."]
    },
    mostro: {
      ok: ["Il mostro avvolge la nave coi tentacoli. {A} non ha armi, ma ha dieci dita: solletico. Molla tutto e ride.",
        "{A} dice al mostro che ha un'alga tra i denti. Lui si copre la bocca, imbarazzato, e va a specchiarsi.",
        "Il mostro stringe la nave: {A} gli mostra la foto della mamma. Si ricorda di chiamare la sua e corre via."],
      ferito: ["Il mostro prende {A} per un pupazzo e lo stringe forte: adesso il costume da capitano è tutto ventose.",
        "Senza armi, {A} fa la voce grossa al mostro. Il mostro la fa più grossa: orecchie che fischiano.",
        "{A} si nasconde nel barile delle acciughe: il mostro non trova niente, ma l'odore ormai trova tutti."],
      male: ["Il mostro prende {A} con due tentacoli e fa ciao a tutti: gita alla barriera corallina, ritorno mai.",
        "Il mostro solleva la nave per vederla meglio e la posa in cima a un'isoletta. {A} ora ha la casa con vista.",
        "Il mostro fa una bolla d'aria e ci mette {A}, delicatamente. Finisce a riva, tra gli ombrelloni: si resta lì."]
    },
    marina: {
      ok: ["La Marina insegue e {A} non ha una mappa: naviga così a caso che il Commodoro perde la pazienza e la rotta.",
        "Il Commodoro vuole vedere la mappa del tesoro. {A} non ce l'ha: cerca tutto il giorno, poi chiede scusa.",
        "{A} non sa dove andare e segue da dietro la nave della Marina. Nessuno guarda mai dietro."],
      ferito: ["Senza mappa, {A} scappa dalla Marina e centra l'unico scoglio in cento miglia: bernoccolo di pietra.",
        "Per seminare la Marina {A} fa quaranta curve: la nave se la cava, lo stomaco ha perso il conto.",
        "Il Commodoro soffia nel fischietto a un palmo da {A}: la Marina è lontana, il fischio no."],
      male: ["Il Commodoro chiede la rotta, {A} chiede la strada: finiscono al bar a disegnarla. Caccia chiusa, si ordina.",
        "Senza mappa {A} entra per sbaglio nel porto della Marina: c'è la gara di torte, tutto l'anno. Si resta lì.",
        "La Marina raggiunge {A} e consegna una multa per vagabondaggio. Per pagarla, si vendono granite tutta la vita."]
    },
    nebbia: {
      ok: ["Nebbia ovunque e nessuna mappa: {A} segue l'odore di fritto e arriva dritto al porto giusto.",
        "Nella nebbia {A} dice «di qua» con voce sicurissima. Per una volta era davvero di qua.",
        "{A} chiede la strada a una sagoma nella nebbia. È una boa, ma sopra c'è scritto dove siamo."],
      ferito: ["Nella nebbia, senza mappa, {A} cammina fino in fondo alla nave. La nave finiva prima: tuffo e raffreddore.",
        "{A} grida «chi va là?» nella nebbia per tutta la notte. Rispondeva l'eco: voce finita.",
        "Nella nebbia {A} saluta con un inchino un'altra nave. Era un palo: fronte con l'impronta del legno."],
      male: ["Nella nebbia {A} sbatte contro un'isola. Quando torna il sole si vedono le amache: caccia finita, si resta.",
        "La nebbia gira piano la nave di {A}: all'alba si è a casa, davanti alle ciabatte. Fine della caccia.",
        "{A} segue una lucina nella nebbia: è la trattoria del faro. Cena, coperta, e la caccia finisce col dolce."]
    }
  },

  // ---------------- il finale (alba: è rimasta una persona sola, o senza più il potere; elicottero: più d'una) ----------------
  finale: {
    alba: ["{A} è l'ultima ciurma in mare e non ha più una mappa: getta l'ancora, e l'ancora fa «clang». Era il forziere!",
      "Senza mappa, {A} chiede al gabbiano più vecchio. Lui ci sta seduto sopra da anni: è il tesoro!",
      "{A} sbarca per fare merenda, inciampa in un manico, tira: viene su tutto il forziere. Tesoro trovato!",
      "Non c'è più nessuno in mare e {A} fa una buca per l'ombrellone: a mezzo metro c'è il tesoro.",
      "La marea scende e lascia il forziere davanti a {A}, con le alghe a fiocco. ¦ Bastava aspettare.",
      "{A} va in bagno dietro la palma sbagliata, cioè quella giusta: sotto c'è il tesoro!"],
    elicottero: ["{A} e {B} scavano due buche e si incontrano a metà, sullo stesso forziere. Fanno a metà anche quello.",
      "Il forziere ha due serrature: una la apre {A}, l'altra {B}. ¦ Nessuno dei due l'aveva detto.",
      "{A} trova il forziere, {B} trova come aprirlo. La discussione dura più della caccia, poi si divide."]
  },

  // ---------------- gli eventi rari: {A} e {B} sono due persone ----------------
  eventi: {
    incontro: {
      intro: ["{A} e {B} gettano l'ancora nello stesso posto libero del porto. Nessuno arretra: si sfidano, chi perde paga pegno.",
        "Due navi, una sola isoletta per il picnic: {A} stende la tovaglia, {B} ci si siede sopra. È sfida.",
        "{A} e {B} si salutano dalle navi, poi ognuno dice che il proprio cappello è più grande. Si va alla sfida.",
        "Le reti di {A} e di {B} pescano lo stesso pesce, che si volta a guardarli. La sfida decide.",
        "{A} suona la campana, {B} la suona più forte. Dopo un'ora il porto intero chiede una sfida, purché smettano."],
      ruba: {
        nave: ["Gara di remi intorno allo scoglio: vince {B}, e il pegno è la nave. {A} consegna le chiavi e lo zerbino.",
          "{A} perde a chi resta più a lungo su un piede solo. {B} sale sulla nave vinta e cambia subito le tende.",
          "{A} perde a battaglia navale, sul foglio a quadretti: {B} si prende la nave vera. ¦ Colpita."],
        ciurma: ["Tiro alla fune tra le due navi: vince {B}, e chi era a bordo con {A} cambia ponte col fagotto già pronto.",
          "{A} perde la sfida a morra. Il pegno sceglie da sé: saluta e va a bordo da {B}, dove si mangia prima.",
          "{B} vince la gara di zuppe, e il pegno di {A} se ne va con il cucchiaio in mano. ¦ Voleva il bis."],
        arma: ["Sfida a chi lancia più lontano la ciabatta: vince {B}, e il pegno di {A} è l'arma. Consegnata dal manico.",
          "Gara di serietà: {A} ride dopo quattro secondi. {B} ritira l'arma del pegno e ringrazia per la compagnia.",
          "Gara di nodi: quello di {B} tiene, quello di {A} si scioglie con uno sguardo. L'arma cambia padrone."],
        mappa: ["{A} e {B} giocano a carte sul barile. Ultima mano: {B} vince la mappa e la piega malissimo, apposta.",
          "Sfida a chi trattiene il respiro: {A} deve dire «ho vinto» e perde. La mappa va a {B}.",
          "{B} vince la corsa coi sacchi sul molo e si prende la mappa. {A} chiede almeno di sapere com'è finita la X."]
      },
      guai: {
        nave: ["Chi è a bordo con {A} suggerisce la mossa ad alta voce: {B} la sente, vince e si prende la nave.",
          "La ciurma di {A} scommette sulla sfida dalla parte sbagliata: vince {B}, e la nave cambia bandiera."],
        ciurma: ["Chi doveva aiutare {A} si mette a tifare per {B}, poi già che c'è si trasferisce sulla sua nave.",
          "Il marinaio di {A} porta la merenda a {B} in piena sfida. Vince {B}, che si tiene la merenda e pure lui."],
        arma: ["La ciurma di {A} fa vedere a {B} come funziona l'arma, nei dettagli. Sfida persa, arma pure.",
          "Durante la sfida la ciurma presta l'arma di {A} «un attimo» a {B}. Quell'attimo dura ancora."],
        mappa: ["La ciurma di {A} usa la mappa come tovaglietta e la lascia sul tavolo di {B}, che la trova utilissima.",
          "La ciurma di {A} tiene i punti sul retro della mappa. Vince {B}: si prende i punti e tutto il foglio."]
      },
      difende: {
        ciurma: ["{B} sta per vincere, ma chi è a bordo con {A} chiede di rileggere il regolamento. Non c'è: sfida nulla.",
          "La ciurma di {A} mette davanti a {B} una minestra che bolle: soffia da un'ora. Il pegno può aspettare.",
          "{B} reclama il pegno, ma la ciurma di {A} ha già mollato gli ormeggi. Da lontano si sente «peccato!»."],
        arma: ["{A} tira fuori l'arma solo per lucidarla. {B} si ricorda di avere il bucato steso: sfida finita, pegno niente.",
          "«Prima ti faccio vedere come funziona», dice {A} con l'arma in mano. A {B} basta la spiegazione.",
          "{A} usa l'arma una volta sola, sul cappello di {B}: resta la tesa. ¦ Si dichiarano pari."],
        fortuna: ["{B} è a un passo dalla vittoria, poi un gabbiano ruba il cappello a tutti. {A} non perde niente.",
          "La sfida si decide a testa o croce: la moneta cade in mare. {A} e {B} si stringono la mano e ripartono.",
          "{A} e {B} si preparano alla sfida, ma parte la marea e porta le navi una di qua e una di là."]
      },
      allea: ["Dopo tre ore di sfida {A} e {B} sono pari e affamati. Una pentola sola, due cucchiai: per un po' si naviga insieme.",
        "{A} chiede scusa, {B} chiede scusa più forte. Quasi ricominciano, poi ridono: alleanza fatta.",
        "A {A} manca il sale, a {B} manca il pane. Legano le navi una all'altra e si va avanti in coppia.",
        "{A} e {B} scoprono di avere la stessa zia a terra. Dopo una notizia così non ci si sfida: ci si aiuta."]
    },
    duello: {
      intro: ["Restano due capitani in mare, {A} e {B}, e un'isola sola all'orizzonte. Si salutano col cappello: è duello.",
        "{A} arriva all'isola da destra, {B} da sinistra. Il forziere è uno solo: duello dei capitani!",
        "Le altre ciurme sono già a riva coi popcorn. In mare restano {A} e {B}, uno contro l'altro."],
      corsa: {
        con: ["La nave di {A} taglia le onde e tocca l'isola. {B} cerca ancora dove si parcheggia.",
          "{A} dà un colpo di timone e la nave passa davanti a tutti, scogli compresi. {B} mangia schiuma.",
          "Vento in poppa: la nave di {A} tocca la spiaggia. {B} arriva quando l'ombrellone è già aperto."],
        senza: ["{A} non ha più una nave e arriva a remi, piano, dalla parte bassa. {B} si è appena incagliato in quella alta.",
          "Senza nave, {A} si fa dare un passaggio dalla marea. {B} litiga con l'ancora e perde un'ora.",
          "{A} rema su una scialuppa così piccola che {B} non la vede nemmeno, finché non è già in spiaggia."]
      },
      scaletta: {
        prima: {
          con: ["{A} aspetta sulla spiaggia con l'arma pronta. {B} la guarda, si guarda, e propone di tenere il punteggio.",
            "{A} è sull'isola e tira fuori l'arma: un colpo solo, e i pantaloni di {B} scendono alle caviglie. Duello vinto."],
          senza: ["{A} arriva sull'isola, e senza armi segna una riga sulla sabbia: «Oltre è mio». {B} rispetta le righe.",
            "{A} è già sull'isola, senza armi: si siede sul punto giusto e non si alza. {B} non sa cosa dire."]
        },
        dopo: {
          con: ["{B} è già sull'isola e prova il discorso della vittoria. {A} arriva con l'arma in mano: discorso rimandato.",
            "{B} è davanti e alza la spada: {A} usa l'arma, e la spada vola sulla palma. ¦ Applausi dalla riva."],
          senza: ["{B} corre sulla spiaggia e affonda nella sabbia fino alle ginocchia. {A}, senza armi, passa intorno e saluta.",
            "{B} è davanti ma vuole il duello a regola d'arte: conta venti passi e finisce in acqua. {A} ne conta tre."]
        }
      },
      fine: ["Il duello è di {A}. {B} si toglie il cappello, lo riempie di sabbia e fa un castello niente male.",
        "Vince {A}! {B} chiede la rivincita, il cappello e un passaggio a casa. ¦ Ottiene il passaggio.",
        "{A} resta l'ultimo nome in mare. {B} si sdraia sulla spiaggia e scopre che perdere abbronza."]
    }
  }
};

window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.pirati = {
  id: "pirati",
  posti: ["nave", "ciurma", "arma", "mappa"],   // nell'ordine dei 4 round del tema
  emergenze: {
    partenza: { posto: "nave", nome: "Si salpa!", e: "⛵" },
    tempesta: { posto: "nave", nome: "Tempesta", e: "🌩️" },
    bonaccia: { posto: "ciurma", nome: "Niente vento", e: "😴" },
    ammutinamento: { posto: "ciurma", nome: "Ammutinamento!", e: "😤" },
    arrembaggio: { posto: "arma", nome: "All'arrembaggio!", e: "🏴" },
    mostro: { posto: "arma", nome: "Il mostro marino", e: "🐙" },
    marina: { posto: "mappa", nome: "La Marina insegue", e: "🚨" },
    nebbia: { posto: "mappa", nome: "Nebbia fitta", e: "🌫️" }
  },
  primo: ["partenza"], notte: ["tempesta", "bonaccia", "arrembaggio", "marina"], giorno: ["ammutinamento", "mostro", "nebbia", "tempesta"], diNotte: true,
  pesante: "", cura: "bonaccia",
  finale: "mappa",   // chi resta alla fine trova il tesoro grazie alla sua mappa (le frasi «finale» dell'oggetto)
  inc: { arma: "arma", comp: "ciurma" },
  duello: { tipo: "capitani", nome: "Il duello dei capitani", e: "🏴‍☠️", corsa: "nave", scaletta: "arma" },
  N: {"ok":{"A":0.9,"B":0.62,"C":0.34,"":0.3},"male":{"A":0.02,"B":0.1,"C":0.22,"":0.34},"ferito":0.1,"sale":0.035,"pesante":0.08,"rumore":2,"attSceso":0.5,"pesoBase":0.5,"pesoForza":0.08,"pesoAtt":0.45,"quanti":0.85,"grazia":2,"maledetta":1,"graziaPochi":3,"quantiDopo":0.8,"libero":0.25,"folla":8,"saleFolla":0.047,"chiude":0.65,"peso":{"pochi":{"arma":0.71,"rifugio":1.1,"trasporto":1.47,"compagno":0.9,"nave":1.103,"ciurma":1.044,"mappa":1.383},"medi":{"arma":0.828,"rifugio":1.3,"trasporto":1.08,"compagno":0.99,"nave":1.072,"ciurma":1.062,"mappa":1.278},"tanti":{"arma":0.875,"rifugio":1.01,"trasporto":1.25,"compagno":0.9,"nave":0.892,"ciurma":1.091,"mappa":1.382}},"fasi":10,"eventi":{"incontro":0.34,"incDa":1,"incGiorni":1,"allea":0.2,"ruba":0.7,"difArma":0.06,"difComp":{"A":0.12,"B":0.06,"C":-0.12},"alleaOk":0.15,"alleaMale":0.06,"elicottero":0.4,"elDa":2,"elSpan":4,"vantaggio":1}},
  testi: {
    fasi: ["Tappa 1", "Tappa 2", "Tappa 3", "Tappa 4", "Tappa 5", "Tappa 6", "Tappa 7", "Tappa 8", "Tappa 9", "Tappa 10"], fasiDuello: "L'ultima tappa", faseIcona: "🏴‍☠️",
    posto: { nave: "🚢 Nave", ciurma: "🦜 Ciurma", arma: "⚔️ Arma", mappa: "🗺️ Mappa" },
    spiega: { partenza: "Si parte per il tesoro: tocca alle navi.", tempesta: "Arriva una tempesta: tocca alle navi.",
      bonaccia: "Il vento è sparito e si sta fermi: tocca alla ciurma.", ammutinamento: "I marinai si ribellano: tocca alla ciurma.",
      arrembaggio: "I rivali saltano a bordo: fuori le armi.", mostro: "Un mostro marino afferra le navi: fuori le armi.",
      marina: "Il Commodoro della Marina vi insegue: la mappa vi porta al sicuro?", nebbia: "Non si vede niente: la mappa vi porta fuori?",
      capitani: "Il tesoro è di uno solo: decidono la nave e l'arma." },
    ok: "✅ {n} se la cava", cura: "💚 {n} torna in forma", male: "🏝️ {n} lascia la caccia", ferito: "🤕 Un acciacco per {n}", scappa: "👋 La ciurma se ne va",
    perde: { nave: "❌ {n} senza nave", ciurma: "❌ {n} senza ciurma", arma: "❌ {n} senza arma", mappa: "❌ {n} senza mappa" },
    fuori: "🏝️", feritoIcona: "🤕", vivi: ["🏴‍☠️", "in mare"], alba: "💰 Il tesoro è trovato", vince: "🏆 {n} trova il tesoro!",
    att: "👀 Si fa notare: ", coppia: "🤝 Naviga insieme a ", incontro: "⚓ Due capitani si sfidano", allea: "🤝 Per una tappa navigano insieme",
    sale: "🏴‍☠️ {n} arriva al tesoro", senza: { nave: "Senza nave", arma: "Senza arma" },
    classifica: { vince: "💰 Trova il tesoro", terra: "🥈 A un passo", fuori: "🏝️ Fuori dalla caccia · " },
    chi: "🏴‍☠️ Chi trova il tesoro?", aCheSiamo: "🏴‍☠️ il racconto: chi trova il tesoro?",
    maledetta: "attira la Marina"
  },
  frasi: window.SG_ASTA_PIRATI
};
