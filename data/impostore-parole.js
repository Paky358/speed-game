/* =========================================================
   DATI — Coppie di parole per il gioco "L'Impostore".
   Divise per categoria (l'host sceglie quali usare).
   Ogni coppia è "Parola/Parola simile", separate da "|":
   una delle due va a tutti, l'altra (a caso) alla spia o
   all'impostore con l'aiutino. Le due parole devono essere
   VICINE (stessa famiglia, stesso uso: mare/lago), così chi
   ha quella simile può mimetizzarsi.
   Ogni parola compare una volta sola in tutto il file: le
   altre parole della stessa categoria fanno da "esca"
   nell'ultima possibilità dell'impostore.
   Una categoria con spento: true (🌶️ Serata) non entra in «Tutte»:
   si gioca solo se l'host la sceglie.
   ========================================================= */
window.SG_IMPOSTORE = [
  { id: "cibo", icona: "🍕", nome: "Cibo",
    coppie:
      "Chiacchiere/Struffoli|Costine/Stinco|Roast beef/Vitello tonnato|Insalata russa/Cocktail di gamberi|Pasta al tonno/Spaghetti aglio e olio|" +
      "Tarallo/Cracker|Antipasto/Contorno|Pizza con l'ananas/Carbonara con la panna|Sushi del supermercato/Pizza surgelata|Fusilli/Penne|Bucatini/Linguine|" +
      "Parmigiana/Moussaka|Olive ascolane/Mozzarelline fritte|Frittura di pesce/Impepata di cozze|Carpaccio/Tartare|Bresaola/Speck|Ricotta/Stracchino|" +
      "Cous cous/Quinoa|Uramaki/Nigiri|Gyoza/Bao|Pollo alle mandorle/Maiale in agrodolce|Riso alla cantonese/Spaghetti di soia|Curry/Chili|Tacos/Quesadilla|" +
      "Guacamole/Tzatziki|Waffle/Churros|Brownie/Tortino al cioccolato|Meringa/Macaron|Orzo/Ginseng|Affogato/Crema di caffè|Sangria/Vin brulé|" +
      "Zafferano/Curcuma|Alloro/Salvia|Noce moscata/Chiodi di garofano|Aceto balsamico/Salsa di soia|Tabasco/Paprika|Caviale/Ostriche|Acciughe/Sardine|" +
      "Fish and chips/Bastoncini di pesce|Alette di pollo/Nuggets|All you can eat/Menu fisso|Stracciatella/Fiordilatte|Dattero/Fico|Cachi/Melograno|" +
      "Mango/Papaya|Porridge/Yogurt greco|Tofu/Seitan|Arrosto/Spezzatino|Scaloppina/Saltimbocca|Caponata/Peperonata|More/Ribes|Zucchero a velo/Granella|" +
      "Bubble tea/Matcha latte|Limoncino/Mirto|Piadineria/Kebabbaro|Abbuffata/Indigestione|Avanzi/Doggy bag|Bollito/Brasato|" +
      "Patate al forno/Verdure grigliate|Pizza/Focaccia|Gelato/Ghiacciolo|Caffè/Cappuccino|Tè/Camomilla|Biscotto/Fetta biscottata|Miele/Marmellata|" +
      "Salame/Prosciutto|Cornetto/Ciambella|Sushi/Involtini primavera|Hamburger/Hot dog|Patatine fritte/Crocchette|Maionese/Ketchup|Torta/Crostata|" +
      "Cioccolato/Torrone|Caramella/Lecca-lecca|Gomma da masticare/Mentina|Pane/Grissino|Panino/Tramezzino|Toast/Piadina|Spaghetti/Tagliatelle|" +
      "Risotto/Paella|Minestrone/Passato di verdure|Tortellini/Ravioli|Polenta/Purè di patate|Frittata/Uova strapazzate|Bistecca/Cotoletta|" +
      "Pollo arrosto/Tacchino|Salsiccia/Wurstel|Polpette/Involtini|Tonno/Salmone|Gamberi/Calamari|Cozze/Vongole|Mela/Pera|Arancia/Mandarino|Limone/Pompelmo|" +
      "Fragola/Lampone|Ciliegia/Prugna|Pesca/Albicocca|Ananas/Cocco|Anguria/Melone|Uva/Mirtillo|Pomodoro/Peperone|Zucchina/Melanzana|Carota/Ravanello|" +
      "Cipolla/Aglio|Lattuga/Spinaci|Fagioli/Ceci|Piselli/Lenticchie|Fungo/Tartufo|Popcorn/Zucchero filato|Aranciata/Limonata|Succo di frutta/Spremuta|" +
      "Latte/Yogurt|Burro/Margarina|Olio/Aceto|Sale/Zucchero|Pepe/Peperoncino|Basilico/Prezzemolo|Cannella/Vaniglia|Frullato/Centrifuga|Pancake/Crêpe|" +
      "Muffin/Plumcake|Granita/Sorbetto|Kebab/Burrito|Noce/Nocciola|Arachidi/Pistacchi|Sedano/Finocchio|Cavolfiore/Broccoli|Panna/Mascarpone|" +
      "Nutella/Crema al pistacchio|Brodo/Zuppa|Banana/Kiwi|Uovo sodo/Uovo al tegamino|Cioccolata calda/Latte caldo|Merendina/Barretta|Pizzetta/Calzone|" +
      "Gorgonzola/Taleggio|Mandorla/Pistacchio|Pancetta/Guanciale|Sogliola/Branzino|Cornflakes/Muesli|Falafel/Hummus|Tagliolini/Pappardelle|" +
      "Pizza al taglio/Pinsa|Maritozzo/Bomba fritta|Cantucci/Amaretti|Savoiardi/Lingue di gatto|Cheesecake/Torta Sacher|Strudel/Torta di mele|" +
      "Budino/Creme caramel|Zabaione/Crema pasticcera|Cremino/Gianduiotto|Cioccolatino/Confetto|Olive/Capperi|Carciofi/Asparagi|Zucca/Patata dolce|" +
      "Radicchio/Cicoria|Gnocco fritto/Panzerotto|Pasta e fagioli/Ribollita|Pizza margherita/Pizza marinara|Caprese/Panzanella|Ciabatta/Baguette|" +
      "Pasta frolla/Pan di Spagna|Marshmallow/Gelatina|Smoothie/Milkshake|Espresso/Caffè lungo|Macchiato/Marocchino|Gazzosa/Acqua tonica|Wasabi/Zenzero|" +
      "Senape/Salsa barbecue|Liquirizia/Gelatine alla frutta|Caramella mou/Caramella gommosa|Brioche/Ciambellone|Frollino/Sfogliatina|" +
      "Fetta al latte/Plumcake confezionato|Patatine in busta/Salatini" },

  { id: "animali", icona: "🐾", nome: "Animali",
    coppie:
      "Pappagallino/Canarino|Pidocchio/Acaro|Pitbull/Mastino|Beagle/Cocker|Doberman/Levriero|Girino/Larva|Puledro/Vitello|Guscio/Corazza|Sciame/Stormo|" +
      "Gregge/Mandria|Suricato/Marmotta|Barracuda/Piranha|Carpa/Trota|Cobra/Vipera|Tarantola/Vedova nera|Cimice/Scarafaggio|Pulce/Zecca|" +
      "Mantide religiosa/Insetto stecco|Cuculo/Usignolo|Pony/Mulo|Chihuahua/Barboncino|Pastore tedesco/Labrador|Persiano/Siamese|Bassotto/Carlino|" +
      "Husky/Golden retriever|Volpino/Yorkshire|Pulcino/Anatroccolo|Guinzaglio/Museruola|Croccantini/Bocconcini|Becco/Artiglio|Cane/Lupo|Gatto/Tigre|" +
      "Ghepardo/Leopardo|Leone/Puma|Squalo/Delfino|Balena/Orca|Ragno/Scorpione|Cavallo/Asino|Giraffa/Zebra|Elefante/Rinoceronte|Ape/Vespa|Zanzara/Mosca|" +
      "Formica/Termite|Farfalla/Libellula|Coccinella/Lucciola|Pinguino/Foca|Tricheco/Leone marino|Orso/Panda|Aquila/Falco|Gufo/Civetta|Pappagallo/Tucano|" +
      "Gabbiano/Piccione|Gallina/Gallo|Anatra/Oca|Mucca/Toro|Pecora/Capra|Coniglio/Lepre|Criceto/Porcellino d'India|Topo/Talpa|Scoiattolo/Ghiro|" +
      "Serpente/Anguilla|Lucertola/Geco|Coccodrillo/Ippopotamo|Rana/Rospo|Tartaruga/Armadillo|Lumaca/Lombrico|Polpo/Medusa|Granchio/Aragosta|" +
      "Stella marina/Riccio di mare|Pesce rosso/Pesce pagliaccio|Cigno/Fenicottero|Struzzo/Pavone|Pipistrello/Falena|Scimmia/Gorilla|Cammello/Dromedario|" +
      "Canguro/Koala|Volpe/Procione|Cervo/Alce|Riccio/Istrice|Corvo/Merlo|Passerotto/Pettirosso|Picchio/Colibrì|Camaleonte/Iguana|Lama/Alpaca|Cicala/Grillo|" +
      "Maiale/Cinghiale|Avvoltoio/Condor|Bruco/Millepiedi|Iena/Sciacallo|Castoro/Lontra|Bisonte/Yak|Gnu/Bufalo|Orango/Scimpanzé|Renna/Daino|" +
      "Orso polare/Orso bruno|Narvalo/Beluga|Squalo bianco/Squalo martello|Tartaruga marina/Tartaruga di terra|Seppia/Calamaro|Ostrica/Cozza nera|" +
      "Cicogna/Airone" },

  { id: "casa", icona: "🏠", nome: "Casa e oggetti",
    coppie:
      "Saliera/Oliera|Schiaccianoci/Spremiaglio|Yogurtiera/Gelatiera|Planetaria/Sbattitore|Paraspifferi/Fermaporta|Spioncino/Buca delle lettere|" +
      "Cassetta degli attrezzi/Scatola del cucito|Cantinetta/Minibar|Apriscatole/Cavatappi|Vassoio/Sottopentola|Tovagliolo/Carta da cucina|" +
      "Pellicola/Carta stagnola|Barattolo/Lattina|Friggitrice ad aria/Fornetto|Federa/Copridivano|Pouf/Panca|Lampadario/Abat-jour|" +
      "Serratura/Allarme antifurto|Scarpiera/Portaombrelli|Cornice/Album di foto|Orologio a muro/Clessidra|Sturalavandini/Scopino|Bacinella/Cesta dei panni|" +
      "Guanti di gomma/Presina|Scotch da pacchi/Spago|Chiodo/Vite|Sega/Accetta|Pinza/Chiave inglese|Carta igienica/Salviette umidificate|" +
      "Stuzzicadenti/Cotton fioc|Lente d'ingrandimento/Binocolo|Tagliaunghie/Pinzetta|Divano/Poltrona|Letto/Culla|Sedia/Sgabello|Tavolo/Scrivania|" +
      "Armadio/Cassettiera|Frigorifero/Congelatore|Forno/Microonde|Lavatrice/Lavastoviglie|Ferro da stiro/Piastra per capelli|Aspirapolvere/Scopa|" +
      "Doccia/Vasca da bagno|Lavandino/Bidet|Specchio/Finestra|Tenda/Tapparella|Tappeto/Zerbino|Cuscino/Materasso|Coperta/Lenzuolo|Asciugamano/Accappatoio|" +
      "Lampadina/Torcia|Candela/Lanterna|Sveglia/Timer da cucina|Forchetta/Cucchiaio|Coltello/Forbici|Pentola/Padella|Piatto/Ciotola|Bicchiere/Tazza|" +
      "Bottiglia/Borraccia|Moka/Teiera|Frullatore/Spremiagrumi|Grattugia/Pelapatate|Scolapasta/Colino|Mattarello/Tagliere|Chiave/Lucchetto|" +
      "Campanello/Citofono|Termosifone/Stufa|Ventilatore/Condizionatore|Spazzolino/Filo interdentale|Dentifricio/Collutorio|Shampoo/Bagnoschiuma|" +
      "Sapone/Spugna|Pettine/Spazzola|Phon/Rasoio elettrico|Martello/Cacciavite|Trapano/Avvitatore|Secchio/Annaffiatoio|Mocio/Straccio|Scatola/Cassetto|" +
      "Cassaforte/Salvadanaio|Quadro/Poster|Vaso/Anfora|Accendino/Fiammiferi|Ago/Spillo|Scala/Ascensore|Molletta/Stendino|Cuccia/Lettiera|" +
      "Portachiavi/Calamita da frigo|Comodino/Mobiletto|Tostapane/Bollitore" },

  { id: "luoghi", icona: "🗺️", nome: "Luoghi",
    coppie:
      "Profumeria/Erboristeria|Cartoleria/Fumetteria|Municipio/Tribunale|Questura/Ambasciata|Anagrafe/Motorizzazione|Cimitero/Catacombe|Canile/Gattile|" +
      "Planetario/Osservatorio|Galleria d'arte/Casa d'aste|Marciapiede/Pista ciclabile|Vigneto/Frutteto|Londra/Parigi|Madrid/Lisbona|Berlino/Vienna|" +
      "New York/Los Angeles|Tokyo/Pechino|Dubai/Las Vegas|Praga/Budapest|Dublino/Edimburgo|Copenaghen/Stoccolma|Il Cairo/Marrakech|" +
      "Rio de Janeiro/Buenos Aires|Hong Kong/Singapore|Francia/Spagna|Giappone/Corea del Sud|Cina/India|Brasile/Argentina|Messico/Cuba|Norvegia/Islanda|" +
      "Svizzera/Austria|Egitto/Marocco|Grecia/Croazia|Australia/Nuova Zelanda|Canada/Alaska|Irlanda/Scozia|Olanda/Danimarca|Kenya/Sudafrica|" +
      "Statua della Libertà/Cristo Redentore|Sagrada Familia/Notre-Dame|Louvre/Musei Vaticani|Stonehenge/Isola di Pasqua|Machu Picchu/Petra|" +
      "Hollywood/Broadway|Times Square/Piccadilly Circus|Empire State Building/Burj Khalifa|Portineria/Reception|Hangar/Capannone|Chiosco/Food truck|" +
      "Centro sportivo/Oratorio|Studentato/Appartamento condiviso|Yogurteria/Creperia|Sala prove/Studio di registrazione|Piazzetta/Muretto|" +
      "Toilette del treno/Bagno chimico|Ruota panoramica/Montagne russe|Mare/Lago|Fiume/Canale|Montagna/Collina|Spiaggia/Deserto|Ospedale/Farmacia|" +
      "Stazione/Aeroporto|Porto/Faro|Cinema/Teatro|Biblioteca/Libreria|Supermercato/Mercato|Centro commerciale/Outlet|Hotel/Bed and breakfast|" +
      "Scuola/Università|Chiesa/Convento|Zoo/Acquario|Luna park/Circo|Parco/Giardino|Bosco/Giungla|Isola/Penisola|Grotta/Miniera|Vulcano/Geyser|" +
      "Cascata/Fontana|Palestra/Piscina|Stadio/Palazzetto|Discoteca/Karaoke|Ristorante/Pizzeria|Bar/Pasticceria|Banca/Ufficio postale|Prigione/Caserma|" +
      "Fattoria/Maneggio|Ponte/Tunnel|Autostrada/Tangenziale|Parcheggio/Garage|Benzinaio/Autolavaggio|Grattacielo/Torre|Baita/Rifugio|Igloo/Capanna|" +
      "Polo Nord/Polo Sud|Savana/Prateria|Palude/Stagno|Campeggio/Villaggio turistico|Città/Paese|Balcone/Terrazzo|Cantina/Soffitta|Camera da letto/Salotto|" +
      "Pronto soccorso/Sala d'attesa|Sala giochi/Bowling|Gelateria/Paninoteca|Edicola/Tabaccheria" },

  { id: "persone", icona: "👷", nome: "Mestieri e personaggi",
    coppie:
      "Controllore di volo/Capostazione|Minatore/Boscaiolo|Stuntman/Acrobata|Mimo/Ventriloquo|Trapezista/Domatore|Mangiafuoco/Fachiro|Hacker/Truffatore|" +
      "Permaloso/Lamentoso|Logorroico/Saccente|Vanitoso/Snob|Festaiolo/Nottambulo|Pantofolaio/Eremita|Romanticone/Sottone|Ficcanaso/Paparazzo|" +
      "Criticone/Bastian contrario|Attaccabrighe/Testardo|Casinista/Burlone|Maniaco dell'ordine/Fissato dell'igiene|Complottista/Superstizioso|" +
      "Venditore ambulante/Artista di strada|Pessimista/Brontolone|Golosone/Buongustaio|Mattiniero/Insonne|Festeggiato/Organizzatore|Babysitter/Badante|" +
      "Netturbino/Lavavetri|Buttafuori/Guardia del corpo|Bagarino/Parcheggiatore abusivo|Venditore porta a porta/Centralinista|" +
      "Agente immobiliare/Assicuratore|Sommelier/Critico gastronomico|Personal trainer/Dietologo|Stilista/Modella|Doppiatore/Speaker radiofonico|" +
      "Regista/Sceneggiatore|Detective/Spia|Bigliettaio/Casellante|Tecnico della caldaia/Antennista|Ottico/Gioielliere|Tirchio/Scroccone|" +
      "Ritardatario/Smemorato|Fifone/Ipocondriaco|Spaccone/Bugiardo|Fissato della palestra/Fanatico della dieta|Nerd/Otaku|Mammone/Figlio unico|" +
      "Dottore/Infermiere|Dentista/Oculista|Pediatra/Veterinario|Cuoco/Pizzaiolo|Pasticciere/Fornaio|Cameriere/Barista|Poliziotto/Carabiniere|" +
      "Pompiere/Guardia forestale|Astronauta/Sommozzatore|Pilota/Hostess|Autista/Tassista|Maestra/Professore|Preside/Bidello|Giudice/Avvocato|" +
      "Muratore/Imbianchino|Idraulico/Elettricista|Meccanico/Gommista|Contadino/Pastore|Giardiniere/Fioraio|Macellaio/Salumiere|Pescatore/Marinaio|" +
      "Parrucchiere/Barbiere|Estetista/Truccatrice|Cantante/Rapper|Attore/Comico|Ballerino/Ginnasta|Pittore/Scultore|Fotografo/Cameraman|" +
      "Giornalista/Scrittore|Postino/Corriere|Commesso/Cassiere|Clown/Giocoliere|Calciatore/Allenatore|Arbitro/Guardalinee|Scienziato/Inventore|" +
      "Archeologo/Esploratore|Sindaco/Presidente|Prete/Frate|Mago/Indovina|Youtuber/Influencer|Bagnino/Maestro di sci|Ladro/Borseggiatore|" +
      "Architetto/Ingegnere|Sarto/Calzolaio|Chirurgo/Anestesista|Psicologo/Psichiatra|Fabbro/Saldatore" },

  { id: "sport", icona: "⚽", nome: "Sport e giochi",
    coppie:
      "Palla avvelenata/Ruba bandiera|Un due tre stella/Strega comanda colore|Risiko/Trivial Pursuit|Pugile/Lottatore|Spaccata/Ruota acrobatica|" +
      "Manubri/Bilanciere|Arti marziali/Difesa personale|Fischio finale/Gong|Medaglia di legno/Premio di consolazione|Campo in terra rossa/Prato sintetico|" +
      "Elastico da fitness/Tappetino|Birilli/Lattine da abbattere|Sette e mezzo/Mercante in fiera|Sollevamento pesi/Braccio di ferro|Panca piana/Squat|" +
      "Trazioni/Flessioni|Addominali/Plank|Tapis roulant/Cyclette|Ellittica/Vogatore|Crossfit/Calisthenics|Zumba/Aerobica|" +
      "Danza classica/Ginnastica artistica|Ginnastica ritmica/Cheerleading|Guantoni/Paradenti|Wrestling/Sumo|Taekwondo/Kung fu|Baseball/Cricket|" +
      "Laser game/Paintball|Cerimonia di apertura/Premiazione|Podio/Traguardo|Pallina da tennis/Volano|Fiato corto/Crampo|Morra cinese/Testa o croce|" +
      "Maglietta della squadra/Sciarpa del tifoso|Pallone bucato/Palla sul tetto|Nuoto in mare aperto/Vasche in corsia|" +
      "Saltare l'allenamento/Sgarrare la dieta|Pallavolo/Beach volley|Basket/Pallamano|Tennis/Padel|Ping pong/Badminton|Nuoto/Pallanuoto|Sci/Snowboard|" +
      "Pattinaggio/Hockey su ghiaccio|Ciclismo/Spinning|Corsa/Maratona|Boxe/Karate|Scherma/Tiro con l'arco|Golf/Minigolf|Bocce/Curling|" +
      "Freccette/Tiro a segno|Formula 1/MotoGP|Rugby/Football americano|Surf/Windsurf|Vela/Canottaggio|Equitazione/Ippica|Yoga/Pilates|Arrampicata/Alpinismo|" +
      "Paracadutismo/Bungee jumping|Skateboard/Pattini a rotelle|Olimpiadi/Mondiali|Coppa/Medaglia|Tuffi/Nuoto sincronizzato|Fischietto/Cartellino rosso|" +
      "Porta da calcio/Canestro|Racchetta/Mazza da baseball|Salto in alto/Salto con l'asta|Staffetta/Corsa a ostacoli|Slittino/Bob" },

  { id: "mezzi", icona: "🚗", nome: "Mezzi e viaggi",
    coppie:
      "Intercity/Regionale|Turbolenza/Atterraggio|Finestrino/Posto corridoio|Zattera/Scialuppa|Carro armato/Jeep|Navicella spaziale/Disco volante|" +
      "Ciclomotore/Minicar|Bagagliaio/Portapacchi|Cappelliera/Stiva|Frecce/Abbaglianti|Catene da neve/Gomme invernali|Bici senza mani/Impennata col motorino|" +
      "Catena della bici saltata/Freni che fischiano|Passaggio a livello/Semaforo eterno|Treno/Metropolitana|Tram/Autobus|Aereo/Elicottero|Nave/Traghetto|" +
      "Barca a vela/Motoscafo|Gommone/Pedalò|Macchina/Furgone|Moto/Scooter|Bicicletta/Monopattino|Trattore/Ruspa|Camion/Betoniera|" +
      "Ambulanza/Camion dei pompieri|Mongolfiera/Dirigibile|Razzo/Satellite|Funivia/Seggiovia|Carrozza/Slitta|Limousine/Taxi|Valigia/Borsone|" +
      "Passaporto/Carta d'identità|Biglietto/Abbonamento|Cartina/Navigatore|Casello/Dogana|Semaforo/Strisce pedonali|Casco/Cintura di sicurezza|" +
      "Volante/Manubrio|Patente/Targa|Pullman/Navetta|Paracadute/Deltaplano|Barca a remi/Gondola|Crociera/Gita in barca|Roulotte/Camper|" +
      "Autogrill/Area di sosta|Binario/Banchina|Vagone/Locomotiva|Quad/Motocross|Go-kart/Autoscontro|Hoverboard/Segway|Jet privato/Aereo di linea|" +
      "Check-in/Imbarco|Mal di mare/Mal d'auto|Autostop/Passaggio|Pieno di benzina/Ricarica elettrica|Foratura/Ruota di scorta|Multa/Autovelox|" +
      "Clacson/Sirena|Specchietto/Tergicristallo|Freno/Acceleratore|Treno a vapore/Frecciarossa|Sacco a pelo/Tenda da campeggio" },

  { id: "vestiti", icona: "👕", nome: "Vestiti e accessori",
    coppie:
      "Maglione natalizio/Pigiama a tutina|Velo da sposa/Strascico|Maglia da calcio/Canotta da basket|Borsa di tela/Busta della spesa|Gilet/Cardigan|" +
      "Kimono/Vestaglia|Mocassini/Scarpe stringate|Crocs/Zoccoli|Chiodo di pelle/Bomber|Pelliccia/Montone|Parrucca/Extension|Valigetta/Tracolla|" +
      "Pochette/Trousse|Slip/Boxer|Reggiseno/Top|Jeans strappati/Pantaloni cargo|Pantaloni/Gonna|Maglietta/Canottiera|Felpa/Maglione|Giacca/Cappotto|" +
      "Giubbotto/Piumino|Impermeabile/Ombrello|Cappello/Bandana|Berretto di lana/Paraorecchie|Sciarpa/Scaldacollo|Cravatta/Papillon|Guanti/Manopole|" +
      "Calze/Collant|Scarpe da ginnastica/Scarponi|Sandali/Infradito|Tacchi/Ballerine|Pigiama/Camicia da notte|Costume da bagno/Muta da sub|" +
      "Abito da sposa/Abito da sera|Tuta da ginnastica/Leggings|Grembiule/Bavaglino|Occhiali da sole/Maschera da sci|Occhiali/Lenti a contatto|" +
      "Orologio/Braccialetto|Anello/Orecchini|Collana/Spilla|Borsetta/Marsupio|Cintura/Bretelle|Bottone/Cerniera|Mantello/Poncho|Rossetto/Lucidalabbra|" +
      "Mascara/Eyeliner|Profumo/Deodorante|Camicia/Polo|Jeans/Salopette|Portafoglio/Portamonete|Cappellino/Visiera|Elastico per capelli/Cerchietto|" +
      "Smalto/Unghie finte" },

  { id: "natura", icona: "🌳", nome: "Natura e cielo",
    coppie:
      "Scoglio/Boa|Ombra/Riflesso|Mareggiata/Acquazzone|Quadrifoglio/Soffione|Bambù/Canna da zucchero|Ninfea/Alga|Spina/Scheggia|Corteccia/Sughero|" +
      "Ambra/Smeraldo|Ossigeno/Elio|Macchia mediterranea/Pineta|Pioggerella/Nubifragio|Scirocco/Tramontana|Fiamma/Scintilla|Brace/Cenere|Cotone/Lino|" +
      "Venere/Mercurio|Scogliera/Faraglione|Sorgente/Pozzo|Laguna/Atollo|Stalattite/Cristallo|Carbone/Petrolio|Ortica/Rovo|Lavanda/Rosmarino|Orchidea/Giglio|" +
      "Mimosa/Glicine|Baobab/Sequoia|Salice piangente/Cipresso|Brezza/Maestrale|Sole/Stella|Stella cadente/Cometa|Marte/Giove|Pioggia/Grandine|Neve/Brina|" +
      "Temporale/Uragano|Fulmine/Tuono|Arcobaleno/Aurora boreale|Nuvola/Nebbia|Vento/Bufera|Terremoto/Eruzione|Albero/Cespuglio|Rosa/Tulipano|" +
      "Girasole/Margherita|Cactus/Aloe|Pino/Abete|Palma/Banano|Foglia/Petalo|Erba/Muschio|Sabbia/Ghiaia|Conchiglia/Perla|Diamante/Rubino|Oro/Argento|" +
      "Ghiacciaio/Iceberg|Onda/Marea|Alba/Tramonto|Estate/Primavera|Inverno/Autunno|Mattina/Pomeriggio|Falò/Camino|Fumo/Vapore|Seme/Germoglio|Ramo/Tronco|" +
      "Nido/Tana|Luna piena/Mezzaluna|Pozzanghera/Fango|Ghianda/Pigna|Valanga/Frana|Prato/Campo di grano|Quercia/Ulivo|Masso/Ciottolo|Altopiano/Pianura|" +
      "Canyon/Fiordo|Dune/Oasi|Siccità/Alluvione|Foschia/Smog|Galassia/Nebulosa|Solstizio/Equinozio" },

  { id: "feste", icona: "🎉", nome: "Feste, musica e TV",
    coppie:
      "Pesce d'aprile/Candid camera|Natale/Capodanno|Carnevale/Halloween|Babbo Natale/Befana|Albero di Natale/Presepe|Compleanno/Onomastico|" +
      "Matrimonio/Battesimo|Coriandoli/Stelle filanti|Fuochi d'artificio/Petardi|Uovo di Pasqua/Colomba|Maschera/Trucco|Concerto/Festival|Chitarra/Ukulele|" +
      "Violino/Violoncello|Pianoforte/Organo|Batteria/Tamburo|Tromba/Sassofono|Flauto/Clarinetto|Fisarmonica/Armonica|Microfono/Megafono|Film/Serie TV|" +
      "Cartone animato/Fumetto|Telegiornale/Previsioni del tempo|Talent show/Reality show|Sanremo/Eurovision|Opera/Musical|Tango/Valzer|Rock/Heavy metal|" +
      "Radio/Podcast|Regalo/Biglietto d'auguri|Torta di compleanno/Torta nuziale|Festa a sorpresa/Pigiama party|Animatore/Prestigiatore|" +
      "Piñata/Caccia al tesoro|Tombolata/Cenone|Vigilia/Santo Stefano|Calza della Befana/Sacco dei regali" },

  { id: "italia", icona: "🇮🇹", nome: "Italia",
    coppie:
      "Gesticolare/Parlare a voce alta|David di Michelangelo/Bronzi di Riace|Gioconda/Ultima Cena|Murano/Burano|Umarell/Nonnina alla finestra|" +
      "Bergamo/Brescia|Catania/Messina|Pisa/Lucca|Perugia/Assisi|Trieste/Trento|Aosta/Bolzano|Matera/Alberobello|Sorrento/Positano|Taormina/Siracusa|" +
      "Lombardia/Veneto|Abruzzo/Molise|Monviso/Monte Bianco|Napoli/Palermo|Milano/Torino|Venezia/Amsterdam|Firenze/Siena|Bologna/Modena|Roma/Atene|" +
      "Colosseo/Arena di Verona|Torre di Pisa/Torre Eiffel|Duomo di Milano/Basilica di San Pietro|Vesuvio/Etna|Sicilia/Sardegna|Capri/Ischia|Alpi/Appennini|" +
      "Po/Tevere|Lago di Garda/Lago di Como|Carbonara/Amatriciana|Lasagne/Cannelloni|Pesto/Ragù|Arancini/Supplì|Mozzarella/Burrata|Parmigiano/Pecorino|" +
      "Cannolo/Sfogliatella|Tiramisù/Panna cotta|Panettone/Pandoro|Ferrari/Lamborghini|Pulcinella/Arlecchino|Inter/Milan|Ferragosto/Pasquetta|" +
      "Tarantella/Pizzica|Trullo/Nuraghe|Fiat 500/Maggiolino|Puglia/Calabria|Toscana/Umbria|Orecchiette/Gnocchi|Mortadella/Porchetta|Babà/Zeppola|" +
      "Piazza San Marco/Piazza del Campo|Fontana di Trevi/Bocca della Verità|Gondoliere/Vaporetto|Sagra/Fiera di paese|Riviera romagnola/Costiera amalfitana" },

  { id: "personaggi", icona: "🎬", nome: "Film, cartoni e fiabe",
    coppie:
      "Nobita/Charlie Brown|Mike Wazowski/Sulley|Saetta McQueen/Cricchetto|Ciuchino/Sid il bradipo|Fiona/Merida|Lord Farquaad/Principe Giovanni|Scar/Jafar|" +
      "Ursula/Malefica|Crudelia De Mon/Regina di cuori|Genio della lampada/Mushu|Timon/Pumbaa|Grillo parlante/Sebastian|Scooby-Doo/Snoopy|La Pimpa/Barbapapà|" +
      "Severus Piton/Draco Malfoy|Legolas/Katniss|Sheldon Cooper/Barney Stinson|Chandler/Joey|Daenerys/Cersei|Jon Snow/Aragorn|Willy Wonka/Mary Poppins|" +
      "Edward mani di forbice/Beetlejuice|Chucky/Annabelle|Freddy Krueger/Michael Myers|Pennywise/Ghostface|Coniglietto pasquale/Fatina dei denti|" +
      "Gatto e la Volpe/Banda Bassotti|Calimero/Pulcino Pio|Puffetta/Campanellino|Stewie/Maggie Simpson|Bender/Baymax|Topolino/Paperino|Pippo/Pluto|" +
      "Biancaneve/Cenerentola|Cappuccetto Rosso/Riccioli d'oro|Pinocchio/Lucignolo|Peter Pan/Capitan Uncino|Harry Potter/Mago Merlino|Superman/Batman|" +
      "Spider-Man/Iron Man|Hulk/Shrek|Super Mario/Sonic|Elsa/Olaf|Simba/Bambi|Nemo/Dory|Winnie the Pooh/Paddington|Dracula/Frankenstein|King Kong/Godzilla|" +
      "Sherlock Holmes/Montalbano|Puffi/Minions|Barbie/Cicciobello|Aladdin/Mowgli|Robin Hood/Zorro|Rapunzel/Bella addormentata|Geronimo Stilton/Topo Gigio|" +
      "Peppa Pig/Masha e Orso|Darth Vader/Voldemort|Heidi/Pippi Calzelunghe|Gatto con gli stivali/Stregatto|Buzz Lightyear/Woody|SpongeBob/Patrick|" +
      "Lupo cattivo/Orco|Asterix/Obelix|Mulan/Pocahontas|WALL-E/R2-D2|Jack Sparrow/Capitano Barbossa|Pac-Man/Tetris|Pikachu/Charmander|" +
      "Homer Simpson/Peter Griffin|Titti/Gatto Silvestro|Bugs Bunny/Daffy Duck|Hänsel e Gretel/Pollicino|Ariel/Jasmine|Belle/Aurora|" +
      "Principe azzurro/Principe ranocchio|Alice/Dorothy|Cappellaio Matto/Bianconiglio|Re/Principe|Regina/Principessa|Ninja/Samurai|Cavaliere/Moschettiere|" +
      "Pirata/Vichingo|Strega/Fata|Vampiro/Zombie|Fantasma/Mummia|Angelo/Cupido|Cowboy/Sceriffo" },

  { id: "scuola", icona: "🏫", nome: "Scuola e ufficio",
    coppie:
      "Tema/Riassunto|Bigliettino/Appunti|Supplente/Tutor|Secchione/Capoclasse|Ripetizioni/Doposcuola|Occupazione/Autogestione|" +
      "Palestra della scuola/Aula magna|Laboratorio di chimica/Aula di informatica|Fuori corso/Ripetente|Ricevimento genitori/Consiglio di classe|" +
      "Latino/Greco|Filosofia/Psicologia|Tabellina/Alfabeto|Borsa di studio/Erasmus|Foto di classe/Annuario|Matita/Penna|Gomma/Bianchetto|Righello/Squadra|" +
      "Compasso/Goniometro|Quaderno/Diario|Libro/Rivista|Dizionario/Enciclopedia|Lavagna/Cartellone|Gesso/Pennarello|Colla/Nastro adesivo|" +
      "Pinzatrice/Graffetta|Calcolatrice/Abaco|Interrogazione/Compito in classe|Pagella/Diploma|Ricreazione/Gita scolastica|Banco/Cattedra|Storia/Geografia|" +
      "Matematica/Geometria|Inglese/Francese|Stampante/Fotocopiatrice|Timbro/Firma|Agenda/Calendario|Post-it/Promemoria|Mappamondo/Atlante|" +
      "Pastelli a cera/Acquerelli|Microscopio/Telescopio|Temperamatite/Taglierino|Campanella/Appello|Compiti delle vacanze/Libro di lettura|" +
      "Bocciatura/Promozione|Esame di maturità/Esame di terza media|Asilo/Scuola elementare|Laurea/Master|Merenda/Pranzo al sacco|Copiare/Suggerire|" +
      "Assenza/Ritardo|Giustificazione/Nota sul registro|Mensa/Distributore di merendine|Lettera/Cartolina|Busta/Pacco|Evidenziatore/Pennarello indelebile" },

  { id: "tecno", icona: "💡", nome: "Tecnologia",
    coppie:
      "Webcam/Videocitofono|SIM/Scheda di memoria|Prolunga/Adattatore|iPhone/Samsung|Windows/Mac|Modem/Decoder|Pile/Batteria dell'auto|Vivavoce/Autoradio|" +
      "Sensore di parcheggio/Retrocamera|Impronta digitale/Riconoscimento facciale|Cassa automatica/Totem per ordinare|Lampada a LED/Neon|" +
      "Cover/Vetro temperato|Cartuccia finita/Carta inceppata|Telefono nel riso/Spegni e riaccendi|Vibrazione/Silenzioso|" +
      "Tastiera del telefono/Correttore automatico|Smart TV/Chiavetta per lo streaming|Cuffie antirumore/Tappi per le orecchie|Smartphone/Tablet|" +
      "Televisore/Proiettore|Giradischi/Mangianastri|Cuffie/Auricolari|Telecomando/Joystick|Fotocamera/Videocamera|Chiavetta USB/Hard disk|Wi-Fi/Bluetooth|" +
      "Messaggio/Email|Instagram/TikTok|YouTube/Netflix|Robot/Androide|Drone/Macchinina radiocomandata|Selfie/Foto di gruppo|Password/PIN|" +
      "Power bank/Caricabatterie|Tastiera/Mouse|PlayStation/Xbox|Smartwatch/Contapassi|Visore per la realtà virtuale/Occhiali 3D|" +
      "Allarme/Telecamera di sorveglianza|Emoji/Sticker|Assistente vocale/Chatbot|Codice QR/Codice a barre|Cassa bluetooth/Stereo|Monitor/Schermo touch|" +
      "Sito internet/App|WhatsApp/Telegram|Google/Wikipedia|Amazon/eBay|Like/Cuoricino|Notifica/Suoneria|Antenna/Parabola|Presa elettrica/Multipresa|" +
      "Pannello solare/Pala eolica|Floppy disk/CD-ROM|DVD/Videocassetta|Spam/Pubblicità|Aggiornamento/Riavvio|Batteria scarica/Schermo rotto|" +
      "Nintendo Switch/Game Boy|Follower/Iscritti|Hashtag/Tag|Stampante 3D/Scanner|Telefono fisso/Cabina telefonica|Alexa/Siri|Hotspot/Router|Fibra/ADSL" },

  { id: "corpo", icona: "💪", nome: "Corpo e salute",
    coppie:
      "Frangia/Ciuffo|Treccia di capelli/Coda di cavallo|Pizzetto/Basette|Manicure/Pulizia del viso|" + "Mano/Piede|Occhio/Orecchio|Gomito/Ginocchio|Naso/Bocca|Dente/Unghia|Capelli/Barba|Baffi/Sopracciglia|" +
      "Spalla/Fianco|Pancia/Schiena|Cuore/Polmoni|Stomaco/Fegato|Cervello/Cranio|Sangue/Sudore|Lacrima/Saliva|" +
      "Starnuto/Sbadiglio|Singhiozzo/Tosse|Raffreddore/Influenza|Febbre/Mal di gola|Cerotto/Benda|Termometro/Stetoscopio|" +
      "Siringa/Vaccino|Pillola/Sciroppo|Ingessatura/Stampella|Livido/Graffio|Brufolo/Neo|Lentiggini/Fossette|" +
      "Pollice/Mignolo|Caviglia/Polso|Tallone/Alluce|Lingua/Labbra|Ciglia/Palpebre|Mento/Guancia|Collo/Nuca|" +
      "Radiografia/Ecografia|Occhiaie/Rughe|Muscoli/Ossa|Scheletro/Teschio|Solletico/Pizzicotto|Abbraccio/Bacio|" +
      "Carezza/Pacca sulla spalla|Massaggio/Fisioterapia|Dieta/Digiuno|Sonno/Pisolino|Apparecchio per i denti/Otturazione" },

  { id: "azioni", icona: "🏃", nome: "Cose da fare",
    coppie:
      "Procrastinare/Oziare|Fare zapping/Scorrere il feed|Spoilerare/Spifferare|Imitare/Recitare|Prenotare/Disdire|Scavalcare/Intrufolarsi|" +
      "Bluffare/Improvvisare|Consolare/Incoraggiare|Gonfiare un palloncino/Spegnere le candeline|Grattarsi/Stropicciarsi gli occhi|" +
      "Scartare un regalo/Aprire un pacco|Sbattere le uova/Montare la panna|Grigliare/Rosolare|Masticare/Deglutire|Soffiare/Sputare|Arrampicarsi/Strisciare|" +
      "Salutare/Presentarsi|Spingere/Tirare|Lanciare/Calciare|Sbirciare/Fissare|Telefonare/Citofonare|Innaffiare/Potare|Cucire/Lavorare a maglia|" +
      "Impastare/Friggere|Affettare/Sbucciare|Allacciare le scarpe/Fare il nodo alla cravatta|Depilarsi/Farsi la barba|Meditare/Pregare|" +
      "Fare le capriole/Fare la verticale|Correre/Camminare|Nuotare/Galleggiare|Ridere/Sorridere|Piangere/Singhiozzare|Urlare/Sussurrare|" +
      "Cantare/Fischiettare|Mangiare/Assaggiare|Bere/Sorseggiare|Cucinare/Apparecchiare|Lavare i piatti/Stendere i panni|Stirare/Piegare i vestiti|" +
      "Leggere/Sfogliare|Scrivere/Disegnare|Pitturare/Colorare|Mandare un vocale/Scrivere un messaggio|Fare la spesa/Fare shopping|Guidare/Parcheggiare|" +
      "Pedalare/Pattinare|Spolverare/Lavare il pavimento|Fare il bagno/Fare la doccia|Truccarsi/Pettinarsi|Fare un selfie/Fare un video|" +
      "Russare/Parlare nel sonno|Sbadigliare/Stiracchiarsi|Fare la fila/Prendere il numerino|Ordinare a domicilio/Mangiare al ristorante|Mentire/Esagerare|" +
      "Spiare/Origliare|Nascondersi/Scappare|Bussare/Suonare il campanello|Applaudire/Fare il tifo|Brindare/Festeggiare|Traslocare/Ristrutturare|" +
      "Fare jogging/Fare stretching|Viaggiare/Fare le valigie|Imparare/Ripassare|Prendere il sole/Fare un picnic|Fischiare/Schioccare le dita|" +
      "Contare/Misurare|Tuffarsi/Scivolare" },

  { id: "famosi", icona: "⭐", nome: "Personaggi famosi",
    coppie:
      "The Jackal/Casa Surace|Henry Cavill/Jason Momoa|Lorenzo Musetti/Carlos Alcaraz|Aldo Giovanni e Giacomo/Ficarra e Picone|" +
      "Luciana Littizzetto/Geppi Cucciari|Maurizio Crozza/Virginia Raffaele|Antonino Cannavacciuolo/Bruno Barbieri|Carlo Cracco/Giorgio Locatelli|" +
      "Gordon Ramsay/Joe Bastianich|Benedetta Rossi/Antonella Clerici|Chiara Ferragni/Giulia De Lellis|MrBeast/PewDiePie|Kim Kardashian/Paris Hilton|" +
      "Maria De Filippi/Barbara D'Urso|Ilary Blasi/Michelle Hunziker|Alessia Marcuzzi/Simona Ventura|Stefano De Martino/Alessandro Cattelan|" +
      "Flavio Insinna/Enrico Papi|Frank Matano/Lillo|Angelo Pintus/Enrico Brignano|Pio e Amedeo/I soliti idioti|Claudio Bisio/Diego Abatantuono|" +
      "Pierfrancesco Favino/Alessandro Gassmann|Raoul Bova/Riccardo Scamarcio|Paolo Villaggio/Lino Banfi|Will Smith/Eddie Murphy|Jim Carrey/Robin Williams|" +
      "Dwayne Johnson/Vin Diesel|Jackie Chan/Bruce Lee|Sylvester Stallone/Arnold Schwarzenegger|Keanu Reeves/Matt Damon|Robert De Niro/Al Pacino|" +
      "Angelina Jolie/Scarlett Johansson|Zendaya/Margot Robbie|Timothée Chalamet/Tom Holland|Jennifer Aniston/Sandra Bullock|Emma Watson/Natalie Portman|" +
      "Quentin Tarantino/Martin Scorsese|Steven Spielberg/Christopher Nolan|Mark Zuckerberg/Elon Musk|Neil Armstrong/Jurij Gagarin|" +
      "Gianmarco Tamberi/Marcell Jacobs|Marco Pantani/Vincenzo Nibali|Marc Márquez/Pecco Bagnaia|Charles Leclerc/Max Verstappen|Luca Argentero/Can Yaman|" +
      "Giorgio Panariello/Leonardo Pieraccioni|Fabio De Luigi/Nino Frassica|Alessandro Borghese/Iginio Massari|Belén Rodríguez/Elisabetta Canalis|" +
      "Diletta Leotta/Ilaria D'Amico|Jason Statham/Bruce Willis|Meryl Streep/Nicole Kidman|Adam Sandler/Ben Stiller|Zac Efron/Channing Tatum|" +
      "Cardi B/Nicki Minaj|Snoop Dogg/Dr. Dre|Pedro Pascal/Cillian Murphy|Jennifer Lawrence/Emma Stone|Vasco Rossi/Ligabue|Laura Pausini/Giorgia|" +
      "Gianni Morandi/Al Bano|Eros Ramazzotti/Jovanotti|Ultimo/Tiziano Ferro|Totti/Del Piero|Maradona/Pelé|Messi/Cristiano Ronaldo|Sinner/Berrettini|" +
      "Valentino Rossi/Max Biaggi|Senna/Schumacher|Totò/Alberto Sordi|Bud Spencer/Terence Hill|Benigni/Verdone|Fiorello/Checco Zalone|" +
      "Sophia Loren/Monica Bellucci|Mike Bongiorno/Pippo Baudo|Paolo Bonolis/Gerry Scotti|Amadeus/Carlo Conti|Leonardo da Vinci/Michelangelo|Dante/Manzoni|" +
      "Garibaldi/Napoleone|Galileo/Einstein|Marco Polo/Cristoforo Colombo|Giulio Cesare/Nerone|Mozart/Beethoven|Picasso/Van Gogh|" +
      "Michael Jackson/Elvis Presley|Shakira/Beyoncé|Steve Jobs/Bill Gates|Federica Pellegrini/Tania Cagnotto|Mina/Ornella Vanoni|Måneskin/Pooh|" +
      "Gandhi/Martin Luther King|Albert Einstein/Isaac Newton|Galileo Galilei/Niccolò Copernico|Tom Hanks/Tom Cruise|Brad Pitt/George Clooney|" +
      "Leonardo DiCaprio/Johnny Depp|Michael Jordan/LeBron James|Roger Federer/Rafael Nadal|Usain Bolt/Carl Lewis|Muhammad Ali/Mike Tyson|" +
      "Alessandro Manzoni/Giacomo Leopardi|Pablo Picasso/Salvador Dalí|Marilyn Monroe/Audrey Hepburn|Ayrton Senna/Niki Lauda|Lewis Hamilton/Sebastian Vettel|" +
      "Alberto Angela/Piero Angela|Giorgio Armani/Valentino Garavani|Enzo Ferrari/Ferruccio Lamborghini" },

  // ---- 4 nov 2026: 10 temi nuovi (518 coppie, scritte e controllate da aiutanti Sonnet il 26 ott, rilette da Claude) ----
  { id: "calcio", icona: "⚽", nome: "Calcio",
    coppie:
      "Esordio/Addio al calcio|Mondiale 2006/Europeo 2020|Arsenal/Tottenham|Boca Juniors/River Plate|Sergio Ramos/Gerard Piqué|Wayne Rooney/Luis Suárez|" +
      "Coro da stadio/Fumogeno|Lite in campo/Simulazione|Lautaro Martinez/Victor Osimhen|Rafael Leão/Khvicha Kvaratskhelia|Paulo Dybala/Federico Chiesa|" +
      "Romelu Lukaku/Olivier Giroud|Nicolò Barella/Sandro Tonali|Christian Pulisic/Theo Hernández|Mike Maignan/Wojciech Szczesny|" +
      "Lamine Yamal/Jude Bellingham|Harry Kane/Robert Lewandowski|Mohamed Salah/Sadio Mané|Kevin De Bruyne/Luka Modric|Filippo Inzaghi/Christian Vieri|" +
      "Javier Zanetti/Cafu|David Beckham/Thierry Henry|Antonio Conte/Massimiliano Allegri|Pep Guardiola/Jürgen Klopp|Simone Inzaghi/Gian Piero Gasperini|" +
      "Luciano Spalletti/Maurizio Sarri|Cagliari/Lecce|Como/Monza|Bayern Monaco/Borussia Dortmund|Paris Saint-Germain/Olympique Marsiglia|" +
      "Manchester City/Chelsea|Atletico Madrid/Siviglia|Santiago Bernabéu/Old Trafford|Mediano/Trequartista|Palleggio/Stop di petto|" +
      "Maglia numero 10/Fascia al braccio|Infortunio/Squalifica|Andriy Shevchenko/Hernán Crespo|Marcus Thuram/Dusan Vlahovic|Fuorigioco/Fallo di mano|" +
      "Calcio d'angolo/Rimessa laterale|Calcio di rigore/Punizione|Parastinchi/Calzettoni|Portiere/Difensore|Attaccante/Centrocampista|VAR/Moviola|" +
      "Serie A/Serie B|Champions League/Europa League|Scudetto/Coppa Italia|Juventus/Lazio|Fiorentina/Atalanta|Sampdoria/Genoa|Real Madrid/Barcellona|" +
      "Manchester United/Liverpool|San Siro/Stadio Olimpico|Wembley/Camp Nou|Panchina/Tribuna|Tiro in porta/Colpo di testa|Rovesciata/Colpo di tacco|" +
      "Gol annullato/Autogol|Scarpini/Guanti da portiere|Tempi supplementari/Recupero|Calciomercato/Ritiro|Curva/Gradinata|Bandiera/Striscione|" +
      "Fantacalcio/Totocalcio|Baggio/Pirlo|Zidane/Ronaldinho|Buffon/Donnarumma|Maldini/Nesta|Gattuso/Materazzi|Ibrahimovic/Balotelli|Catenaccio/Tiki-taka|" +
      "Difesa a zona/Marcatura a uomo|Contropiede/Pressing|Spogliatoio/Sala stampa|Retrocessione/Salvezza|Titolare/Riserva|" +
      "Gazzetta dello Sport/Corriere dello Sport|DAZN/Sky|Campionato/Girone|Traversa/Palo|Cross/Lancio lungo|Raccattapalle/Steward|Capocannoniere/Rigorista|" +
      "Entrata a gamba tesa/Sgambetto|Mister/Direttore sportivo|FIFA/PES|Papera/Parata|Dilettanti/Professionisti|Tripletta/Doppietta|" +
      "Derby della Madonnina/Derby di Roma|Mourinho/Ancelotti|Sacchi/Capello|Nazionale/Under 21|Pallone d'Oro/Scarpa d'Oro|Tifoso/Ultras|Cannavaro/Thuram|" +
      "Vialli/Zola|Chiellini/Bonucci|Insigne/Immobile|Haaland/Mbappé|Neymar/Vinicius" },

  { id: "estate", icona: "🏖️", nome: "Estate e vacanze",
    coppie:
      "Santorini/Corfù|Sharm el-Sheikh/Malta|Cocco bello/Gelataio|Castello di sabbia/Pista per le biglie|Costume intero/Bikini|Occhialini/Cuffia da piscina|" +
      "Interrail/Road trip|Borsa frigo/Thermos|Sabbia nel costume/Acqua nelle orecchie|Doccia a gettoni/Fontanella in spiaggia|" +
      "Sabbia bollente/Scogli appuntiti|Aria condizionata a palla/Finestrini abbassati|Pennichella in spiaggia/Lettura sotto l'ombrellone|" +
      "Lezione di acquagym/Ballo sulla spiaggia|Ombrellone/Gazebo|Sdraio/Lettino|Telo mare/Pareo|Crema solare/Doposole|Salvagente/Braccioli|Pinne/Boccaglio|" +
      "Racchettoni/Frisbee|Materassino/Ciambella gonfiabile|Lido/Spiaggia libera|Spritz/Mojito|Birra/Prosecco|Abbronzatura/Scottatura|" +
      "Moto d'acqua/Banana boat|Trekking/Rafting|Barbecue/Spiedino|Amaca/Dondolo|Pensione completa/Mezza pensione|Animazione/Mini club|Acquapark/Delfinario|" +
      "Agriturismo/Masseria|Resort/Residence|Guida turistica/Audioguida|Selfie stick/Treppiede|Luglio/Agosto|Cono/Coppetta|Cucciolone/Magnum|" +
      "Insalata di riso/Pasta fredda|Fritto misto/Spaghetti allo scoglio|Servizio in camera/Colazione a buffet|Fuso orario/Jet lag|" +
      "Centro estivo/Campo scuola|Cinema all'aperto/Drive-in|Lungomare/Molo|Canna da pesca/Retino|Snorkeling/Apnea|Gargano/Salento|Rimini/Riccione|" +
      "Viareggio/Forte dei Marmi|Cinque Terre/Portofino|Elba/Lampedusa|Maldive/Zanzibar|Ibiza/Mykonos|Gardaland/Mirabilandia|Dolomiti/Gran Sasso|" +
      "Cortina/Courmayeur|Bungalow/Chalet|Controesodo/Bollino nero|Telepass/Pedaggio" },

  { id: "social", icona: "📱", nome: "Internet e social",
    coppie:
      "Ice Bucket Challenge/Harlem Shake|Sponsorizzata/Televendita|Diretta/Videomessaggio|Gruppo Facebook/Canale Telegram|" +
      "Stato di WhatsApp/Nota di Instagram|Bloccare/Silenziare|Profilo falso/Account privato|Bufala/Clickbait|" +
      "Balletto/Lip sync|LinkedIn/Indeed|Vinted/Subito.it|Temu/Shein|Just Eat/TheFork|Twitch/Discord|ChatGPT/Gemini|" +
      "Catena di Sant'Antonio/Gruppo dei genitori|Spoiler/Anteprima|Uscire dal gruppo/Archiviare la chat|" +
      "Didascalia/Biografia|Match/Superlike|Too Good To Go/Groupon|CapCut/Canva|Photoshop/Paint|Google Drive/WeTransfer|" +
      "Satispay/Apple Pay|Intelligenza artificiale/Fotomontaggio|Sta scrivendo/Sta registrando un audio|" +
      "Sito che si blocca/Coda per i biglietti|Facebook/Twitter|Spotify/Apple Music|Skype/Zoom|Gmail/Outlook|" +
      "Storie/Reel|Post/Commento|Chat di gruppo/Chat privata|Meme/GIF|Troll/Hater|Streamer/Gamer|Maps/Waze|" +
      "Booking/Airbnb|Foto profilo/Copertina|Nickname/Avatar|Disney+/Prime Video|Videoclip/Trailer|Codice sconto/Carta fedeltà|" +
      "Carrello/Lista dei desideri|Spedizione/Reso|PayPal/Postepay|Chrome/Safari|Preferiti/Cronologia|Scaricare/Salvare|" +
      "Link/Allegato|Screenshot/Registrazione schermo|Spunta blu/Spunta grigia|Ultimo accesso/Visualizzato|" +
      "Phishing/Virus|Cloud/Backup|Sondaggio/Quiz|Sfida virale/Flash mob|E-book/Audiolibro|Modalità aereo/Non disturbare|" +
      "Richiesta di amicizia/Invito|Tutorial/Recensione|Cliccare/Scrollare" },

  { id: "anni90", icona: "📼", nome: "Anni '80, '90 e 2000",
    coppie:
      "Rossana/Piccoli problemi di cuore|Ken il guerriero/L'Uomo Tigre|Le Superchicche/Kim Possible|Calippo/Solero|" +
      "Scubidù/Perline|Diapositive/Rullino|Pallina rimbalzina/Manina appiccicosa|Totally Spies/Martin Mystère|" +
      "Sister Act/School of Rock|One Direction/Tokio Hotel|Avril Lavigne/Hilary Duff|Drake & Josh/iCarly|" +
      "Mucca e Pollo/Ed, Edd & Eddy|Beyblade/Bakugan|L'Allegro chirurgo/Indovina chi?|Forza 4/Battaglia navale|" +
      "Micro Machines/Hot Wheels|Goleador/Fruittella|Tegolino/Kinder Brioss|Suonerie polifoniche/Loghi per il cellulare|" +
      "Snake/Campo minato|Pagine Gialle/Agendina dei numeri|Televideo/Guida TV|Cresta col gel/Mèches|Piercing all'ombelico/Tatuaggio tribale|" +
      "Sarabanda/La Corrida|Paperissima/Scherzi a parte|Tonio Cartonio/Giovanni Muciaccia|Super Liquidator/Gavettone|" +
      "Morositas/Mentos|Chupa Chups/Push Pop|Giubbotto bomber/Giacca di jeans|Walkman/Discman|Tamagotchi/Furby|" +
      "Cassetta/CD|Nokia/Motorola|SMS/MMS|Gettone/Scheda telefonica|Bim Bum Bam/Albero Azzurro|Striscia la notizia/Le Iene|" +
      "Uomini e donne/Amici|Grande Fratello/L'isola dei famosi|Il Commissario Rex/Distretto di polizia|" +
      "Medico in famiglia/I Cesaroni|Dragon Ball/Cavalieri dello zodiaco|Lady Oscar/Candy Candy|Sailor Moon/Magica Doremì|" +
      "Digimon/Yu-Gi-Oh!|I Simpson/South Park|Super Nintendo/Sega Mega Drive|Tomb Raider/Resident Evil|" +
      "Space Invaders/Pong|Polly Pocket/My Little Pony|Spice Girls/Backstreet Boys|883/Articolo 31|Whitney Houston/Celine Dion|" +
      "Britney Spears/Christina Aguilera|Eminem/50 Cent|Macarena/Lambada|Lira/Euro|Fax/Segreteria telefonica|" +
      "Cordless/Telefonino|Napster/eMule|Windows 95/Windows XP|Modem 56k/Chiavetta internet|Diddl/Hello Kitty|" +
      "Smemoranda/Comix|Fiat Panda/Fiat Uno|Gormiti/Power Rangers|Figurine/Tazos|Radio Deejay/Radio Italia|" +
      "Titanic/Pearl Harbor|Ritorno al futuro/E.T.|Zelig/Colorado|Big Babol/Brooklyn|Paninaro/Metallaro|" +
      "Scaldamuscoli/Fascia per capelli|Sit-com/Soap opera|Carràmba! Che sorpresa/C'è posta per te|Willy il principe di Bel-Air/Otto sotto un tetto|" +
      "Slime/Pongo|Jeans a zampa/Pantaloni a vita bassa|Timberland/Clarks|Swatch/Casio|Polaroid/Macchina usa e getta|" +
      "Masterizzatore/Lettore DVD|Lettore MP3/Radiolina|Oasis/Blur|Aqua/Eiffel 65|Mountain bike/BMX|Il Mago Forest/Il Mago Silvan|" +
      "Mara Venier/Raffaella Carrà|The Sims/SimCity|Linkin Park/Green Day|Il Gladiatore/Braveheart|Una mamma per amica/Settimo cielo|" +
      "Dr. House/E.R.|Lost/Prison Break|Smallville/Buffy|Hannah Montana/Lizzie McGuire|High School Musical/Camp Rock|" +
      "Cartoon Network/Disney Channel|Cioè/Top Girl|Super Mario Kart/Crash Team Racing|Armageddon/Deep Impact|" +
      "Mamma ho perso l'aereo/Mrs. Doubtfire|Pretty Woman/Ghost|Dirty Dancing/Footloose|Grease/La febbre del sabato sera|" +
      "Goonies/Stand by Me|Mission: Impossible/007|La Bella e la Bestia/La Sirenetta|Flipper/Calcio balilla|" +
      "Biglie/Tappi a corona|Mai dire gol/Quelli che il calcio|Lampada lava/Sfera al plasma|Frangetta/Codino|" +
      "Crystal Ball/Sabbia magica|Tatuaggio trasferello/Brillantini sul viso|Canottiera a rete/Top a fascia|" +
      "Gel/Lacca|Succo in brik/Bibita in lattina|Bigliettino in classe/Scritta sul banco|Colonia estiva/Scout|" +
      "Recita scolastica/Saggio di danza|Televisore col tubo/Monitor del computer|Squillino/Trillo di MSN|" +
      "Salvaschermo/Sfondo del desktop|Aserejé/Il ballo del qua qua|Gomma profumata/Temperino col serbatoio|" +
      "Radiosveglia/Stereo col CD|Jingle della pubblicità/Sigla dei cartoni|Connessione che cade/Linea occupata|" +
      "Sala LAN/Torneo alla console|Piccoli brividi/Il battello a vapore|Pista delle macchinine/Trenino elettrico|" +
      "Canestro in cameretta/Freccette magnetiche|Scherzi telefonici/Suonare i campanelli|Caramelle Rossana/Mou|" +
      "Fruttolo/Danette|Extension colorate/Treccine del mare|Ombretto azzurro/Matita nera sugli occhi|Pogo stick/Trampoli|" +
      "Primo cellulare/Primo motorino|Top of the Pops/TRL|Robbie Williams/George Michael|Zaino a una spalla/Borsa a tracolla|" +
      "Volantini dei giocattoli/Catalogo Postalmarket|Miccette/Stelline scintillanti" },

  { id: "storia", icona: "🏛️", nome: "Storia e miti",
    coppie:
      "Arciere/Lanciere|Ariete da guerra/Torre d'assedio|Plebeo/Patrizio|Ramo d'ulivo/Corona d'alloro|Messaggero a cavallo/Piccione viaggiatore|" +
      "Duello/Giostra medievale|Calamaio/Penna d'oca|Sigillo/Stemma|Aquila romana/Lupa capitolina|Filo di Arianna/Tela di Penelope|" +
      "Tallone d'Achille/Chioma di Sansone|Pomo della discordia/Mela di Newton|Caverna/Palafitta|Arco e frecce/Fionda|" +
      "Scoperta del fuoco/Invenzione della ruota|Aratro/Mulino|Polvere da sparo/Dinamite|Ercole/Sansone|" +
      "Fenice/Grifone|Yeti/Mostro di Loch Ness|Cavernicolo/Barbaro|Ponte levatoio/Fossato|Olimpo/Valhalla|" +
      "Stregone/Druido|Thomas Edison/Nikola Tesla|Ghigliottina/Gogna|Zeus/Poseidone|Atena/Artemide|Apollo/Dioniso|" +
      "Achille/Ulisse|Ettore/Paride|Ciclope/Minotauro|Pegaso/Centauro|Icaro/Prometeo|Cavallo di Troia/Vaso di Pandora|" +
      "Romolo/Enea|Augusto/Costantino|Spartaco/Annibale|Gladiatore/Legionario|Centurione/Senatore|Acquedotto/Anfiteatro|" +
      "Faraone/Sfinge|Piramide/Obelisco|Tutankhamon/Ramses|Geroglifici/Papiro|Spartani/Ateniesi|Socrate/Platone|" +
      "Alessandro Magno/Attila|Carlo Magno/Re Artù|Lorenzo il Magnifico/Machiavelli|Spada/Scudo|Catapulta/Balestra|" +
      "Drago/Unicorno|Maya/Aztechi|Etruschi/Fenici|Pompei/Ercolano|Magellano/Vasco da Gama|Odino/Thor|Valchiria/Amazzone|" +
      "Tavola rotonda/Santo Graal|Aristotele/Archimede|Pitagora/Euclide|Maria Antonietta/Luigi XVI|Rivoluzione francese/Rivoluzione industriale|" +
      "Bastiglia/Versailles|Vittorio Emanuele II/Cavour|Alessandro Volta/Guglielmo Marconi|Medioevo/Rinascimento|" +
      "Mammut/Dinosauro|Tirannosauro/Velociraptor|Clava/Ascia|Teseo/Perseo|Elena di Troia/Penelope|Cerbero/Idra|" +
      "Afrodite/Ares|Ermes/Ade|Anubi/Ra|Mongoli/Unni|Zar/Kaiser|Alchimista/Astrologo|Atlantide/Eldorado|" +
      "Foro romano/Pantheon|Mosaico/Affresco|Caligola/Marco Aurelio|Giuseppe Garibaldi/Camillo Benso di Cavour|" +
      "Sirene/Arpie|Impero romano/Impero ottomano|Egizi/Babilonesi|Greci/Romani|Prima guerra mondiale/Seconda guerra mondiale|" +
      "Guerra fredda/Guerra del Vietnam|Muraglia cinese/Vallo di Adriano|Peste nera/Colera|George Washington/Abramo Lincoln|" +
      "Winston Churchill/Charles de Gaulle|Medici/Borgia|Cartagine/Troia|Iliade/Odissea|Seneca/Cicerone|" +
      "Serse/Leonida|Marco Antonio/Ottaviano|Adriano/Traiano|Riccardo Cuor di Leone/Saladino|Federico II/Barbarossa|" +
      "Francesco d'Assisi/Antonio da Padova|Maria Teresa d'Austria/Sissi|Hernán Cortés/Francisco Pizarro|" +
      "Buffalo Bill/Billy the Kid|Trono/Corona|Armatura/Elmo|Botola/Passaggio segreto|Tesoro sepolto/Pentola d'oro|" +
      "Castello stregato/Villa abbandonata|Giullare di corte/Saltimbanco|Cantastorie/Poeta|Spazzacamino/Lampionaio|" +
      "Oracolo/Cartomante|Profezia/Maledizione|Pozione magica/Elisir di lunga vita|Sfera di cristallo/Specchio magico|" +
      "Gatto nero/Specchio rotto|Kraken/Squalo gigante|Sarcofago/Bara|Statua/Busto|Colonna/Arco di trionfo|" +
      "Galeone/Caravella|Bussola/Cannocchiale|Passerella dei pirati/Trampolino|Gamba di legno/Benda sull'occhio|" +
      "Isola deserta/Oasi nel deserto|Pergamena/Messaggio in bottiglia|Telegrafo/Segnali di fumo|Moneta d'oro/Lingotto|" +
      "Scrigno/Baule della nonna|Scimitarra/Katana|Cerbottana/Boomerang|Cannone/Bazooka|Trappola/Sabbie mobili|" +
      "Museo delle cere/Casa degli orrori|Sbandieratori/Banda di paese|Carovana/Diligenza|Saloon/Osteria|" +
      "Lazo/Frusta|Totem/Amuleto|Osso di dinosauro/Dente di squalo|Pittura rupestre/Graffito sul muro|Catene/Palla al piede|" +
      "Grammofono/Carillon|Macchina del tempo/Teletrasporto|Mura di cinta/Filo spinato|Capanna sull'albero/Fortino di cuscini|" +
      "Giardino segreto/Bosco incantato|Tana del drago/Nido d'aquila" },

  { id: "eroi", icona: "🦸", nome: "Supereroi, fumetti e videogiochi",
    coppie:
      "Groot/Rocket Raccoon|Among Us/Fall Guys|Clash Royale/Brawl Stars|Fruit Ninja/Cut the Rope|Mario Party/Wii Sports|Super Smash Bros/Tekken|" +
      "Pokéball/Fungo di Mario|Guscio blu/Buccia di banana|Game Over/K.O.|Vita extra/Pozione|Lag/Crash|Trucco segreto/Easter egg|" +
      "Missione secondaria/Livello bonus|Livello impossibile/Boss finale|Solitario/Pinball|Ruzzle/Trivia Crack|Geometry Dash/Flappy Bird|Talking Tom/Pou|" +
      "Perdere i salvataggi/Finire le vite|Mossa finale/Combo|Capitan America/Black Panther|Wonder Woman/Supergirl|Wolverine/Deadpool|Thanos/Loki|" +
      "Venom/Dottor Octopus|X-Men/Avengers|Bowser/Donkey Kong|Principessa Peach/Zelda|Ash/Misty|Crash Bandicoot/Spyro|GTA/Red Dead Redemption|Goku/Vegeta|" +
      "Lupin III/Detective Conan|Dylan Dog/Diabolik|Tex Willer/Lucky Luke|Mortal Kombat/Street Fighter|Guitar Hero/Just Dance|Joker/Lex Luthor|" +
      "Luke Skywalker/Han Solo|Jedi/Sith|Optimus Prime/Megatron|Goldrake/Mazinga|Ghostbusters/Men in Black|Yoshi/Toad|Harley Quinn/Catwoman|" +
      "Star Wars/Star Trek|Subway Surfers/Temple Run|Prince of Persia/Assassin's Creed|Yoda/Chewbacca|Gandalf/Dumbledore|Frodo/Gollum|Terminator/RoboCop|" +
      "Rocky/Rambo|Alien/Predator|Wii/Nintendo DS|Paperinik/Superpippo|Lara Croft/Indiana Jones|Naruto/Sasuke|Rufy/Zoro|Mario/Luigi|Fortnite/Minecraft|" +
      "Candy Crush/Angry Birds" },

  { id: "lavoro", icona: "💼", nome: "Lavoro e soldi",
    coppie:
      "Biglietto da visita/Cartellino col nome|Pos/Registratore di cassa|Milionario/Ereditiere|Lavoro da sogno/Posto fisso|" +
      "Risorse umane/Ufficio reclami|Obiettivi mensili/Buoni propositi|Sterlina/Dollaro|Gioielleria/Compro oro|" +
      "Tassa di soggiorno/Coperto|Cena aziendale/Pacco di Natale|Periodo di prova/Preavviso|Corso di aggiornamento/Team building|" +
      "Ferie d'agosto/Ponte festivo|Catena di montaggio/Magazzino|Franchising/Negozio di famiglia|Raccolta punti/Cashback|" +
      "Schedina/Superenalotto|Richiamo scritto/Sospensione|730/ISEE|Magazziniere/Scaffalista|Programmatore/Grafico|" +
      "Bonifico/Assegno|Mutuo/Prestito|Scontrino/Fattura|Risparmio/Investimento|Pensione/Liquidazione|Tasse/Bollette|" +
      "Banconota/Moneta|Conto corrente/Libretto di risparmio|Affitto/Condominio|Busta paga/Contratto|Aumento/Bonus|" +
      "Licenziamento/Dimissioni|Sciopero/Manifestazione|Straordinari/Turni|Part-time/Tempo pieno|Stage/Apprendistato|" +
      "Datore di lavoro/Dipendente|Direttore/Caporeparto|Fabbrica/Laboratorio|Cantiere/Officina|Cliente/Fornitore|" +
      "Saldi/Sconto|Commercialista/Notaio|Codice fiscale/Tessera sanitaria|Azioni in borsa/Bitcoin|Paghetta/Mancia|" +
      "Debito/Credito|Caparra/Rata|Prelievo/Versamento|Cassa integrazione/Disoccupazione|Eredità/Donazione|" +
      "Permesso/Congedo|Maternità/Paternità|Operaio/Impiegato|Imprenditore/Libero professionista|Presentazione/Relazione|" +
      "Excel/Word|Start-up/Multinazionale|Brevetto/Marchio|Volantino/Manifesto|Budget/Bilancio|Inflazione/Crisi|" +
      "Agenzia interinale/Centro per l'impiego|Inquilino/Proprietario|Canone Rai/Bollo auto|Tuta da lavoro/Divisa|" +
      "Vetrina/Insegna|Interessi/Commissioni|Colloquio/Concorso|Open space/Ufficio singolo|Mail/PEC|Macchinetta del caffè/Boccione dell'acqua|" +
      "Smart working/Trasferta|Contratto a termine/Contratto a tempo indeterminato|Turno di notte/Reperibilità|" +
      "Riunione/Videochiamata|Ufficio/Coworking|Capo/Collega|Stipendio/Tredicesima|Ferie/Malattia|Pausa caffè/Pausa pranzo|" +
      "Curriculum/Colloquio di lavoro|Carta di credito/Bancomat" },

  { id: "musica", icona: "🎵", nome: "Musica e cantanti",
    coppie:
      "Ghali/Rocco Hunt|Gianna Nannini/Loredana Bertè|Toto Cutugno/Pupo|Gigi D'Alessio/Nino D'Angelo|The Kolors/Boomdabash|Francesca Michielin/Noemi|" +
      "Olly/Alfa|Billie Eilish/Olivia Rodrigo|Dua Lipa/Ariana Grande|Lady Gaga/Miley Cyrus|Harry Styles/Zayn Malik|Drake/Kanye West|Travis Scott/Post Malone|" +
      "Enrique Iglesias/Ricky Martin|David Guetta/Avicii|Gabry Ponte/Bob Sinclar|Metallica/Iron Maiden|Imagine Dragons/Arctic Monkeys|BTS/Blackpink|" +
      "Nel blu dipinto di blu/Azzurro|Despacito/Gangnam Style|Elettra Lamborghini/Baby K|Bon Jovi/Aerosmith|Ospite a sorpresa/Gruppo spalla|" +
      "Stonato/Fuori tempo|Michael Bublé/John Legend|Pop/Rap|Jazz/Blues|Techno/House|Country/Folk|Reggaeton/Bachata|Hip hop/Trap|Ritornello/Strofa|" +
      "Assolo/Coro|Duetto/Trio|Orchestra/Banda|Tormentone/Ballata|Playlist/Album|Singolo/Raccolta|Backstage/Palco|Autografo/Dedica|Giuria/Televoto|" +
      "Cantautore/Interprete|Boy band/Girl band|Beatles/Rolling Stones|Queen/Pink Floyd|Elton John/Freddie Mercury|Adele/Rihanna|Bob Marley/Bob Dylan|" +
      "Justin Bieber/Ed Sheeran|Taylor Swift/Katy Perry|Coldplay/U2|ABBA/Bee Gees|Lucio Dalla/Lucio Battisti|Fabrizio De André/Francesco Guccini|" +
      "Renato Zero/Claudio Baglioni|Max Pezzali/Biagio Antonacci|Fedez/J-Ax|Elodie/Emma Marrone|Mahmood/Blanco|Andrea Bocelli/Luciano Pavarotti|" +
      "Adriano Celentano/Domenico Modugno|Antonello Venditti/Francesco De Gregori|Pino Daniele/Edoardo Bennato|Negramaro/Modà|Serenata/Ninna nanna|" +
      "Inno/Marcia|Colonna sonora/Sigla|Live/Playback|Marco Mengoni/Francesco Gabbani|Achille Lauro/Sfera Ebbasta|Madonna/Cher|" +
      "Antonio Vivaldi/Johann Sebastian Bach|Giuseppe Verdi/Giacomo Puccini|Bruno Mars/Justin Timberlake|Annalisa/Alessandra Amoroso|Raf/Umberto Tozzi|" +
      "Cesare Cremonini/Max Gazzè|Marracash/Guè|Salmo/Fabri Fibra|Angelina Mango/Arisa|Pinguini Tattici Nucleari/Thegiornalisti" },

  { id: "quotidiano", icona: "🏡", nome: "Vita di tutti i giorni",
    coppie:
      "Prenotazione/Lista d'attesa|Baby shower/Gender reveal|Lista nozze/Busta con i soldi|Bomboniera/Souvenir|Palla stroboscopica/Macchina del fumo|" +
      "Lucine/Festoni|Mercatini di Natale/Pista di pattinaggio|Letterina/Calendario dell'avvento|Zucca intagliata/Pupazzo di neve|" +
      "Biglietto del concerto/Braccialetto del festival|Ballo di fine anno/Cena dei cento giorni|Telefono al 2 per cento/Spia della riserva|" +
      "Gruppo della classe/Chat di famiglia|Saluto non ricambiato/Cinque mancato|Porta che non si apre/Barattolo che resiste|" +
      "Montare un mobile Ikea/Appendere una mensola|Vigilia di un esame/Attesa di un colloquio|Compiti della domenica/Mail di venerdì sera|" +
      "Controllore sul treno/Posto di blocco|Vicino di sedile che dorme/Bambino che scalcia dietro|Gelato che cola/Panino che perde la salsa|" +
      "Sabbia nel letto/Briciole sul divano|Doccia senza asciugamano/Water senza carta|Capello nel piatto/Moscerino nel bicchiere|" +
      "Maglietta al contrario/Cerniera abbassata|Prezzemolo tra i denti/Dentifricio sulla felpa|Risata durante la lezione/Pancia che brontola|" +
      "Camerino di un negozio/Cabina per le fototessere|Commesso appiccicoso/Cameriere che ti dimentica|Numeretto in salumeria/Coda al luna park|" +
      "Telecomando sparito/Occhiali sulla testa|Messaggio inviato a caso/Like messo per sbaglio|Gradino non visto/Tappeto che scivola|" +
      "Cercare parcheggio/Fare benzina|Lunedì mattina/Rientro dalle ferie|Sveglia rimandata/Colazione al volo|Riunione di condominio/Cena con i parenti|" +
      "Pacco in giacenza/Corriere che non citofona|Lavare la macchina/Cambiare le gomme|Carrello bloccato/Sacchetto rotto|" +
      "Calzino spaiato/Maglietta ristretta|Autobus affollato/Ascensore pieno|Blackout/Guasto al Wi-Fi|Bolletta alta/Multa a sorpresa|" +
      "Fila al supermercato/Saldi di gennaio|Domenica sul divano/Sabato in centro|Dieta del lunedì/Iscrizione in palestra|" +
      "Nonna che ti ingozza/Mamma che chiama|Vicino curioso/Portinaia|Parente invadente/Amico che non paga|Zanzara di notte/Allarme che suona|" +
      "Numero sconosciuto/Citofonata improvvisa|Bagaglio smarrito/Volo cancellato|Macchinetta rotta/Bancomat fuori servizio|Cambio pannolino/Pappa del bebè|" +
      "Portare fuori il cane/Dar da mangiare al gatto|Compleanno dimenticato/Regalo riciclato|Spesa online/Cibo a domicilio|Unghia spezzata/Doppie punte|" +
      "Scossa dalla maniglia/Capelli elettrici|Chiusi fuori di casa/Ascensore bloccato|Fare la scarpetta/Leccare il coperchio|Unghie mangiate/Pellicine|" +
      "Ciglia finte/Lenti colorate|Specchio appannato/Vetri ghiacciati|Gomma sotto la suola/Cacca di piccione|Traslocatori/Impresa di pulizie|" +
      "Vernice fresca/Pavimento bagnato|Vicino di casa/Coinquilino|Pianerottolo/Cortile|Raccolta differenziata/Discarica|Cassonetto/Sacchetto dell'umido|" +
      "Raccomandata/Telegramma|Strisce blu/Strisce gialle|Divieto di sosta/Zona disco|Rotatoria/Incrocio|Carro attrezzi/Carrozziere|Revisione/Tagliando|" +
      "Carie/Tartaro|Analisi del sangue/Visita medica|Medico di base/Guardia medica|Detersivo/Ammorbidente|Pranzo della domenica/Cena del sabato|" +
      "Cugini/Cognati|Suocera/Nuora|Passeggiata/Giro in bici|Fruttivendolo/Pescivendolo|Tacchi sul soffitto/Trapano del vicino|" +
      "Cane che abbaia/Musica a tutto volume|Ora di punta/Esodo estivo|Lavori in corso/Strada chiusa|Doppia fila/Passo carrabile|Pendolare/Turista|" +
      "Sciopero dei treni/Ritardo dell'autobus|Francobollo/Marca da bollo|Sportello/Bancone|Rubinetto che gocciola/Tubo che perde|Salvavita/Contatore|" +
      "Zanzariera/Zampirone|Ricetta rossa/Certificato medico|Cambio di stagione/Pulizie di primavera|Ricevuta/Garanzia|Siepe/Recinzione|Portone/Cancello|" +
      "Zona a traffico limitato/Isola pedonale|Spese condominiali/Spese di riscaldamento|Ora legale/Ora solare|Weekend lungo/Settimana bianca|" +
      "Fila alla posta/Fila in banca|Box auto/Posto auto|Mal di schiena/Torcicollo|Bambino/Neonato|Nonno/Bisnonno|Scacchi/Dama|Briscola/Scala quaranta|" +
      "Poker/Blackjack|Monopoli/Gioco dell'oca|Tombola/Bingo|Puzzle/Cruciverba|Sudoku/Rebus|Nascondino/Mosca cieca|Campana/Salto della corda|Lego/Playmobil|" +
      "Bambola/Peluche|Trottola/Yo-yo|Aquilone/Palloncino|Altalena/Scivolo|Videogioco/Gioco da tavolo|Roulette/Slot machine|Gratta e vinci/Lotteria|" +
      "Weekend/Vacanza" },

  { id: "marche", icona: "🛍️", nome: "Marche e negozi",
    coppie:
      "Roadhouse/America Graffiti|GameStop/Toys Center|Lush/Yves Rocher|Geox/Skechers|Dr. Martens/UGG|Kappa/Champion|" +
      "Superga/Golden Goose|Hogan/Tod's|Rolex/Omega|Tiffany/Cartier|Yankee Candle/Thun|Folletto/Dyson|Bimby/KitchenAid|" +
      "Vileda/Swiffer|Ace/Napisan|Pantene/Head & Shoulders|Sofficini/4 Salti in Padella|Crodino/Sanbittèr|" +
      "Jägermeister/Montenegro|Mulino Bianco/Balocco|Chicco/Prénatal|Uniposca/Giotto|Bic/Pilot|Schweppes/Lemonsoda|" +
      "Audible/Wattpad|Maxibon/Viennetta|Grom/Ben & Jerry's|Toblerone/Raffaello|Tronky/Loacker|Golia/Ricola|" +
      "Ceres/Guinness|Baileys/Malibu|Nescafé/Ciobar|Flying Tiger/Disney Store|Coin/Rinascente|Supreme/Fred Perry|" +
      "Carhartt/Stone Island|Scottex/Tempo|Coccolino/Vanish|Viakal/Anitra WC|Pedigree/Whiskas|MSC Crociere/Alpitour|" +
      "Kinder Bueno/KitKat|Kinder Sorpresa/Smarties|Fiesta/Kinder Delice|Oreo/Ringo|Pan di Stelle/Gocciole|" +
      "Baiocchi/Nutella Biscuits|Twix/Mars|Snickers/Bounty|Ferrero Rocher/Baci Perugina|Lindt/Milka|Fonzies/Cipster|" +
      "Pringles/San Carlo|Algida/Sammontana|Fanta/Sprite|Red Bull/Monster|Estathé/Lipton|Heineken/Peroni|" +
      "Moretti/Ichnusa|Aperol/Campari|Lavazza/Illy|Nespresso/Bialetti|Barilla/De Cecco|Rio Mare/Simmenthal|" +
      "Calvé/Heinz|McDonald's/Burger King|KFC/Old Wild West|Domino's/Pizza Hut|Esselunga/Coop|Conad/Carrefour|" +
      "Lidl/Eurospin|Zalando/Asos|Zara/H&M|Primark/OVS|Calzedonia/Intimissimi|Benetton/Terranova|Gucci/Prada|" +
      "Louis Vuitton/Chanel|Pandora/Swarovski|Ray-Ban/Oakley|Nike/Adidas|Converse/Vans|New Balance/Asics|" +
      "Foot Locker/AW LAB|Decathlon/Cisalfa|The North Face/Napapijri|Moncler/Woolrich|Levi's/Diesel|Ralph Lauren/Lacoste|" +
      "Fiat/Lancia|Audi/BMW|Volkswagen/Toyota|Ducati/Harley-Davidson|Tesla/Volvo|Dacia/Citroën|Smart/Mini|" +
      "JBL/Bose|AirPods/Beats|MediaWorld/Unieuro|Nivea/Dove|L'Oréal/Garnier|Mastro Lindo/Chanteclair|IKEA/Mondo Convenienza|" +
      "TIM/Vodafone|WindTre/Iliad|Intesa Sanpaolo/UniCredit|Trenitalia/Italo|Ryanair/easyJet|FlixBus/BlaBlaCar|" +
      "Kinder Cereali/Duplo|Pocket Coffee/Mon Chéri|Yakult/Actimel|Danone/Müller|Nesquik/Ovomaltina|Giovanni Rana/Buitoni|" +
      "Chiquita/Melinda|Absolut/Bacardi|Guess/Liu Jo|Michael Kors/Furla|Fendi/Dior|Balenciaga/Off-White|" +
      "Alfa Romeo/Maserati|Renault/Peugeot|Ford/Opel|Porsche/Mercedes|Yamaha/Kawasaki|Trivago/Skyscanner|" +
      "Kindle/iPad|Duolingo/Babbel|Poste Italiane/Bartolini|DHL/UPS|Coca-Cola/Pepsi|Ritz/Tuc|Babybel/Kiri|" +
      "Galbani/Granarolo|Vicks/Benagol|Aspirina/Tachipirina|Armani/Versace|Dolce & Gabbana/Valentino|Q8/Agip|" +
      "Saccottino/Flauti|Vigorsol/Daygum|Tennent's/Beck's|Sottilette/Leerdammer|Scholl/Birkenstock|Virgin Active/McFit|" +
      "Fiordifragola/Liuk|Pritt/Vinavil|Bostik/Attak" },
  { id: "serie", icona: "🍿", nome: "Film, serie e programmi TV",
    coppie:
      "Breaking Bad/Narcos|La casa di carta/Squid Game|Game of Thrones/Vikings|Friends/How I Met Your Mother|" +
      "The Big Bang Theory/Modern Family|Grey's Anatomy/The Good Doctor|Gossip Girl/Pretty Little Liars|" +
      "Riverdale/Teen Wolf|The Vampire Diaries/Twilight|Gomorra/Suburra|Mare Fuori/SKAM Italia|Sex Education/Euphoria|" +
      "Mercoledì/Sabrina|The Walking Dead/The Last of Us|Emily in Paris/Sex and the City|Don Matteo/Che Dio ci aiuti|" +
      "Doc - Nelle tue mani/Braccialetti rossi|CSI/Criminal Minds|Scrubs/Brooklyn Nine-Nine|Glee/Violetta|" +
      "I Griffin/American Dad|Phineas e Ferb/Due fantagenitori|Winx/Witch|Hamtaro/Doraemon|Holly e Benji/Inazuma Eleven|" +
      "La città incantata/Il mio vicino Totoro|Toy Story/Monsters & Co.|Alla ricerca di Nemo/Shark Tale|" +
      "Ratatouille/Kung Fu Panda|Inside Out/Soul|Coco/Encanto|Frozen/Oceania|Il re leone/Madagascar|L'era glaciale/I Croods|" +
      "Cattivissimo me/Megamind|Zootropolis/Sing|Lilo e Stitch/Dragon Trainer|Shining/It|Saw/Final Destination|" +
      "Interstellar/Gravity|Inception/Matrix|Pulp Fiction/Kill Bill|Il padrino/Scarface|The Wolf of Wall Street/Il grande Gatsby|" +
      "Forrest Gump/The Truman Show|Quo vado?/Benvenuti al Sud|Tre uomini e una gamba/Così è la vita|Notte prima degli esami/Tre metri sopra il cielo|" +
      "Fantozzi/L'allenatore nel pallone|Fast and Furious/Need for Speed|Una notte da leoni/Project X|American Pie/Scary Movie|" +
      "Mean Girls/Il diavolo veste Prada|La La Land/The Greatest Showman|Hunger Games/Maze Runner|Il Signore degli Anelli/Le cronache di Narnia|" +
      "Pirati dei Caraibi/La mummia|MasterChef/Bake Off Italia|X Factor/The Voice|Ciao Darwin/Avanti un altro|" +
      "Affari tuoi/Chi vuol essere milionario|La ruota della fortuna/Reazione a catena|4 Ristoranti/Cucine da incubo|" +
      "Il boss delle cerimonie/Matrimonio a prima vista|Italia's Got Talent/Tú sí que vales|Ballando con le stelle/Tale e quale show|" +
      "Art Attack/La Melevisione|Guardiani della Galassia/Suicide Squad|Dexter/You|The Office/Camera Café|" +
      "Zack e Cody/I maghi di Waverly|Una poltrona per due/Il Grinch|Love Actually/L'amore non va in vacanza|" +
      "Cinquanta sfumature/After|Paranormal Activity/L'esorcista|Cast Away/Vita di Pi|Ocean's Eleven/Now You See Me|" +
      "Belve/Verissimo|Domenica In/Pomeriggio Cinque|TG1/Studio Aperto|Mamma Mia!/Bohemian Rhapsody|Space Jam/Shaolin Soccer|" +
      "Tolo Tolo/Cado dalle nubi|Io e Marley/Hachiko|Io sono leggenda/World War Z|Sole a catinelle/Che bella giornata|" +
      "50 volte il primo bacio/Se mi lasci ti cancello|Lilli e il vagabondo/La carica dei 101|Hercules/Il gobbo di Notre Dame|" +
      "Spirit/Balto|Rio/Happy Feet|La sposa cadavere/Coraline|Hotel Transylvania/La famiglia Addams|Pets/Bolt" },
  { id: "serata", icona: "🌶️", nome: "Serata", spento: true,   // 🌶️ spento di partenza: entra solo se l'host lo sceglie tra le categorie
    coppie:
      "Succhiotto/Segno di rossetto|Festa di laurea/Diciottesimo|Autista designato/Taxi delle tre di notte|" +
      "Cornetto notturno/Kebab delle quattro|Imbucato/Terzo incomodo|Foto compromettente/Messaggio all'ex|" +
      "Night club/Casinò|Selfie allo specchio/Foto sfocata|Profumo sulla camicia/Capello sul cuscino|Ballare sul tavolo/Cantare a squarciagola|" +
      "Prevendita/Timbro sul polso|Gioco dei mimi/Lupus in tabula|Chiacchiere in macchina/Panchina sotto casa|" +
      "Primo appuntamento/Appuntamento al buio|Gelosia/Invidia|Shot/Cocktail|Addio al celibato/Addio al nubilato|" +
      "San Valentino/Festa della donna|Cena romantica/Cena tra amici|Commedia romantica/Film horror|Fidanzato/Convivente|" +
      "Single/Separato|Colpo di fulmine/Sbandata|Lite di coppia/Pace fatta|Tradimento/Bugia|Ballo lento/Ballo di gruppo|" +
      "DJ/Presentatore|Minigonna/Pantaloncini|Dopobarba/Gel per capelli|Anello di fidanzamento/Fede nuziale|" +
      "Luna di miele/Weekend romantico|Testimone/Damigella|Lancio del bouquet/Taglio della torta|Enoteca/Birreria|" +
      "Timido/Sfacciato|Oroscopo/Tarocchi|Numero di telefono/Profilo social|Drink offerto/Cena offerta|" +
      "Alla romana/Offro io|Limoncello/Grappa|Vodka/Tequila|Gin tonic/Rum e cola|Piano bar/Serata cabaret|" +
      "Amore a prima vista/Amore a distanza|Gioco della bottiglia/Obbligo o verità|Cena con delitto/Serata a quiz|" +
      "Occhi dolci/Sorrisetto|Arrossire/Sudare freddo|Playlist romantica/Canzone dedicata|Due di picche/Ghosting|" +
      "Mazzo di rose/Scatola di cioccolatini|Sbronza/Postumi|Fuga d'amore/Nozze segrete|Corteggiatore/Ammiratore segreto|" +
      "Margarita/Daiquiri|Lounge bar/Rooftop|Dj set/Concerto dal vivo|Serata a tema/Festa in maschera|Storia sui social/Messaggio in chat|" +
      "Bacio alla francese/Bacio sulla guancia|Scenata/Broncio|Imbarazzo/Timidezza|Brindisi/Augurio|Cubista/Barman|" +
      "Guardaroba/Privé|Tavolo riservato/Lista ospiti|Vestito sexy/Abito elegante|Candele profumate/Lenzuola di seta|" +
      "Jacuzzi/Sauna|Cena a due/Colazione a letto|Serata film/Maratona di serie|Cena con i suoceri/Pranzo di Natale|" +
      "Confetti/Riso|Bouquet/Giarrettiera|Sguardo/Occhiolino|Complimento/Battuta|Approccio/Frase di rimorchio|" +
      "Whisky/Rum|Cuba libre/Gin fizz|Bloody Mary/Moscow Mule|Piña colada/Tequila sunrise|Nottata/Dopocena|" +
      "Ultimo giro/Chiusura del locale|Cena di classe/Reunion|Festa in piscina/Festa in spiaggia|Storia d'amore/Storia di una notte|" +
      "Pettegolezzo/Segreto|Chat notturna/Telefonata a mezzanotte|Sms romantico/Vocale lungo|Doppio appuntamento/Uscita di gruppo|" +
      "Passeggiata sul lungomare/Giro in barca|Serata in terrazza/Serata in giardino|Sushi per due/Pizza a domicilio|" +
      "Candele/Incenso|Champagne/Franciacorta|Vino rosso/Vino bianco|Buffet/Cena seduti|Dress code/Outfit|" +
      "Abito lungo/Tubino|Tacco dodici/Zeppa|Messa in piega/Piastra|Fiducia/Sospetto|Silenzio imbarazzante/Battuta fuori luogo|" +
      "Figuraccia/Sbadataggine|Scusa/Alibi|Fidanzati/Sposini|Crush/Amore platonico|Amico del cuore/Compagno di bevute|" +
      "Confidente/Complice|Sedurre/Ingelosire|Fare il vago/Fare il simpatico|Provarci/Prendere il numero|" +
      "Rottura/Pausa di riflessione|Crisi di coppia/Terapia di coppia|Mettere like/Commentare|Festa a casa/Festa in locale|" +
      "Serata in casa/Serata fuori|Festa universitaria/Serata Erasmus|Hugo/Negroni|Amaretto/Sambuca|Apericena/Brunch|" +
      "Cannuccia/Ombrellino da cocktail|Ghiaccio/Fetta di limone|App di incontri/Agenzia matrimoniale|Triangolo amoroso/Storia segreta|" +
      "Amante/Ex|Controllare il telefono/Spiare dalla finestra|Soprannome/Vocina|Spazzolino a casa sua/Cassetto nell'armadio|" +
      "Caduta sulle scale/Drink rovesciato|Fila all'ingresso/Coda al bagno|Portachiavi di coppia/Braccialetto abbinato|" +
      "Lucchetto sul ponte/Iniziali sull'albero|Sveglia all'alba/Notte in bianco|Migliore amica/Sorella protettiva|" +
      "Chiamata persa/Messaggio senza risposta|Appuntamento dimenticato/Ritardo di un'ora|Fiori sul pianerottolo/Sorpresa sotto casa|" +
      "Mordersi il labbro/Toccarsi i capelli|Balbettare/Ridacchiare|Messaggio cancellato/Foto sparita|Lasciare con un messaggio/Sparire nel nulla|" +
      "Amica che salva/Amico spalla|Scontrino diviso/Colletta per il regalo|Cantare in bagno/Ballare allo specchio|" +
      "Dare buca/Arrivare in anticipo|Flirtare col barista/Sorridere al cameriere|Numero sul tovagliolo/Biglietto sul parabrezza|" +
      "Sedersi vicino/Offrire la giacca|Invito a salire/Ultimo caffè" }
];

/* 🎲 I TEMI (13 dic 2026): le categorie qui sopra riunite in 12 temi grandi, quelli che si scelgono prima della partita.
   «🎲 Tutti i temi» = tutti tranne quelli con spento: true (🌶️ Serata piccante esce solo se la si sceglie).
   Una categoria nuova va messa in un tema, se no non esce mai. */
window.SG_IMPOSTORE_TEMI = [
  { id: "cibo", icona: "🍕", nome: "Cibo", cats: ["cibo"] },
  { id: "sport", icona: "⚽", nome: "Calcio e sport", cats: ["calcio", "sport"] },
  { id: "famosi", icona: "⭐", nome: "Personaggi famosi", cats: ["famosi", "musica"] },
  { id: "luoghi", icona: "🗺️", nome: "Luoghi e viaggi", cats: ["luoghi", "italia", "estate", "mezzi"] },
  { id: "film", icona: "🎬", nome: "Film, serie e cartoni", cats: ["serie", "personaggi", "eroi"] },
  { id: "marche", icona: "🛍️", nome: "Marche e negozi", cats: ["marche"] },
  { id: "animali", icona: "🐾", nome: "Animali e natura", cats: ["animali", "natura"] },
  { id: "oggetti", icona: "🏠", nome: "Oggetti", cats: ["casa", "tecno", "vestiti"] },
  { id: "mestieri", icona: "👷", nome: "Mestieri e lavoro", cats: ["persone", "lavoro"] },
  { id: "vita", icona: "🏡", nome: "Vita di tutti i giorni", cats: ["quotidiano", "azioni", "corpo", "social", "scuola", "feste"] },
  { id: "anni90", icona: "📼", nome: "Anni '80, '90 e 2000", cats: ["anni90"] },
  { id: "storia", icona: "🏛️", nome: "Storia e miti", cats: ["storia"] },
  { id: "serata", icona: "🌶️", nome: "Serata piccante", cats: ["serata"], spento: true }
];
