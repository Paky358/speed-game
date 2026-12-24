/* Le domande di «Indovina il Numero» (id stima). FATTO DA D:/SG-stima-prove/domande/fai-dati.js: non cambiarlo a mano,
   rifallo da lì. Ogni domanda vera ha DUE fonti d'accordo (scritte nel commento sotto; alle percentuali ne basta una se è ufficiale, Istat o ISS). id = dal testo (memoria delle uscite).
   c = il tema · v = quanto è bella (3 bella, 2 buona, 1 passabile: il sorteggio) · p = una percentuale, la scala va da 0 a 100 */
window.SG_STIMA_DOMANDE = [
  { id: "1940cba", c: "animali", v: 2, d: "Quante zampe ha al massimo il millepiedi australiano Eumillipes persephone, il primo vero «mille piedi» scoperto?", r: 1306, m: 10000, u: "zampe", x: "È stato trovato a 60 metri sottoterra, in un buco scavato per cercare minerali nell'Australia occidentale." },
  // https://en.wikipedia.org/wiki/Eumillipes_persephone · https://nhm.ac.uk/discover/news/2021/december/first-millipede-with-more-than-1000-legs-discovered-Australia.html
  { id: "1fm5w0j", c: "animali", v: 2, d: "Quanti anni passano sottoterra le ninfe delle cicale americane della «Brood X» prima di uscire tutte insieme?", r: 17, m: 50, u: "anni", x: "Escono a miliardi e in poche settimane si accoppiano e depongono le uova." },
  // https://en.wikipedia.org/wiki/Magicicada · https://www.scientificamerican.com/article/brood-x-cicadas-are-emerging-at-last/
  { id: "1bvol48", c: "natura", v: 1, d: "Ogni quanti anni circa fiorisce il bambù Phyllostachys bambusoides, la pianta con l'intervallo più lungo conosciuto?", r: 120, m: 2000, u: "anni", x: "Dopo la fioritura di massa la pianta di solito muore, tutte insieme in tutto il mondo." },
  // https://en.wikipedia.org/wiki/Bamboo · https://www.nationalgeographic.com/science/article/bamboo-mathematicians
  { id: "1ucaayf", c: "animali", v: 1, d: "Quanti denti permanenti ha in bocca un cane adulto?", r: 42, m: 400, u: "denti", x: "I cuccioli ne hanno 28, i cosiddetti denti da latte, che cadono verso i 6-7 mesi." },
  // https://en.wikipedia.org/wiki/Dog · https://www.akc.org/expert-advice/health/how-many-teeth-do-dogs-have/
  { id: "1qx7fy8", c: "scienza", v: 1, d: "Quanti fusi orari ha la Russia?", r: 11, m: 25, u: "fusi orari", x: "Vanno da UTC+2 a UTC+12: quando a Kaliningrad è mattina, in Kamčatka è già sera." },
  // https://en.wikipedia.org/wiki/Time_in_Russia · https://www.timeanddate.com/time/zone/russia
  { id: "1d366ug", c: "italia", v: 1, d: "Da quanti pezzi di legno diversi è composta una gondola veneziana?", r: 280, m: 10000, u: "pezzi", x: "Per costruirla si usano otto tipi di legno, ed è lunga circa 11 metri." },
  // https://it.wikipedia.org/wiki/Gondola · https://artsandculture.google.com/story/arts-and-crafts-symbols-of-venice-the-squero-and-the-gondola-comitato-giovani-della-commissione-nazionale-italiana-per-l-unesco/NQUhAh7CFgbMIA?hl=en
  { id: "1y0avbs", c: "spettacolo", v: 1, d: "Quanti pezzi ha il set LEGO del Colosseo di Roma?", r: 9036, m: 200000, u: "pezzi", x: "Quando uscì, nel 2020, era il set LEGO più grande mai fatto." },
  // https://it.wikipedia.org/wiki/Lego · https://brickset.com/sets/10276-1/Colosseum
  { id: "1mr7wr7", c: "arte", v: 1, d: "Quante tonnellate di vernice servono per ridipingere tutta la Torre Eiffel (si rifà circa ogni 7 anni)?", r: 60, m: 500, u: "tonnellate", x: "Dal 1889 è stata ridipinta a mano 20 volte." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://www.toureiffel.paris/en/the-monument/painting-eiffel-tower
  { id: "7pplp0", c: "arte", v: 1, d: "Quante piastrelle di ceramica coprono il tetto dell'Opera House di Sydney?", r: 1056006, m: 20000000, u: "piastrelle", x: "Sono state fabbricate in Svezia, in due colori: bianco lucido e crema opaco." },
  // https://en.wikipedia.org/wiki/Sydney_Opera_House · https://www.sydneyoperahouse.com/our-story/the-spherical-solution
  { id: "1rpqbst", c: "storia", v: 3, d: "Quanti giorni ci sono voluti per costruire la struttura dell'Empire State Building, dall'inizio dei lavori?", r: 410, m: 10000, u: "giorni", x: "Fu finito 12 giorni prima del previsto." },
  // https://en.wikipedia.org/wiki/Empire_State_Building · https://www.esbnyc.com/about/facts-figures
  { id: "1n1miyi", c: "animali", v: 2, d: "Quanti chili pesa il cuore di una giraffa adulta?", r: 11, m: 200, u: "kg", x: "È lungo circa 60 cm e deve spingere il sangue fino alla testa, a quasi due metri sopra di lui." },
  // https://animals.sandiegozoo.org/animals/giraffe · https://en.wikipedia.org/wiki/Giraffe
  { id: "1gfkrtu", c: "spazio", v: 2, d: "Quanti giorni è rimasta sulla Stazione Spaziale Samantha Cristoforetti nella sua prima missione (2014-2015)?", r: 199, m: 3000, u: "giorni", x: "Fu il volo più lungo di una donna fino ad allora: ci vollero 199 giorni e 16 ore." },
  // https://it.wikipedia.org/wiki/Samantha_Cristoforetti · https://esa.int/Science_Exploration/Human_and_Robotic_Exploration/Futura/Futura_key_dates_and_facts
  { id: "1odvfep", c: "spazio", v: 1, d: "Quanti giorni terrestri dura un giorno su Venere, cioè un giro completo su se stesso?", r: 243, m: 1500, u: "giorni", x: "Venere gira così piano che il suo giorno dura più del suo anno, che è di 225 giorni." },
  // https://science.nasa.gov/venus/venus-facts/ · https://en.wikipedia.org/wiki/Venus
  { id: "15zmymn", c: "spazio", v: 2, d: "Quanti minuti durò il primo volo nello spazio di un essere umano, quello di Yuri Gagarin nel 1961?", r: 108, m: 3000, u: "minuti", x: "In quel tempo Gagarin fece un solo giro intorno alla Terra." },
  // https://en.wikipedia.org/wiki/Yuri_Gagarin · https://science.nasa.gov/resource/yuri-gagarin-first-human-in-space/
  { id: "1louz6q", c: "storia", v: 2, d: "Quante ali aveva il Caproni Ca.60, l'enorme aereo italiano del 1921 pensato per portare 100 passeggeri in America?", r: 9, m: 200, u: "ali", x: "Aveva anche 8 motori e volò solo per pochi istanti, nel 1921." },
  // https://it.wikipedia.org/wiki/Caproni_Ca.60 · https://www.geopop.it/transaereo-noviplano-caproni-ca60-progetto-storia-curiosita/
  { id: "19mrmsu", c: "spazio", v: 1, d: "In quante lingue ci sono saluti registrati sul Golden Record, il disco d'oro lanciato con le sonde Voyager?", r: 55, m: 1000, u: "lingue", x: "Il disco è largo 30 cm e ha anche suoni della Terra e musiche di tutto il mondo." },
  // https://en.wikipedia.org/wiki/Voyager_Golden_Record · https://science.nasa.gov/mission/voyager/voyager-golden-record-overview
  { id: "k1muum", c: "scienza", v: 1, d: "Quanti brevetti americani ha ottenuto in tutta la vita l'inventore Thomas Edison?", r: 1093, m: 20000, u: "brevetti", x: "Il suo primato è durato per decenni, ma oggi diversi inventori hanno più brevetti americani di lui." },
  // https://en.wikipedia.org/wiki/Thomas_Edison · https://en.wikipedia.org/wiki/List_of_prolific_inventors
  { id: "1ic4o2j", c: "arte", v: 3, d: "Quanti centimetri è alto il quadro della Gioconda di Leonardo, esposto al Louvre?", r: 77, m: 500, u: "cm", x: "È largo 53 cm ed è dipinto su una tavola di legno di pioppo: più piccolo di quanto si pensi." },
  // https://artsandculture.google.com/asset/uQGZ28lYUJ3OGw?hl=en · https://www.studenti.it/gioconda_leonardo_da_vinci.html
  { id: "1e1egc0", c: "corpo", v: 1, d: "Quante ossa ci sono in una sola mano (polso compreso)?", r: 27, m: 600, u: "ossa", x: "8 del polso, 5 del palmo e 14 delle dita." },
  // https://en.wikipedia.org/wiki/Hand · https://ncbi.nlm.nih.gov/books/NBK547684
  { id: "13ue6vz", c: "scienza", v: 2, d: "Quanti metri è profondo il pozzo di Kola, in Russia, il buco più profondo mai scavato dall'uomo?", r: 12262, m: 200000, u: "metri", x: "Si trova nella penisola di Kola, in Russia artica, vicino a Zapolyarny." },
  // https://en.wikipedia.org/wiki/Kola_Superdeep_Borehole · https://www.guinnessworldrecords.com/world-records/66177-deepest-penetration-into-the-earths-crust
  { id: "1m1ad5m", c: "spazio", v: 1, d: "A quanti chilometri all'ora corre, circa, la Terra lungo la sua orbita intorno al Sole?", r: 107200, m: 5000000, u: "km/h", x: "Fa quasi 30 chilometri ogni secondo, e noi non ce ne accorgiamo." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html · https://en.wikipedia.org/wiki/Orbital_speed
  { id: "1p48ie6", c: "sport", v: 2, d: "Quante ore, circa, è durata la partita di tennis più lunga di sempre, Isner-Mahut a Wimbledon 2010?", r: 11, m: 100, u: "ore", x: "Servirono 183 game, spalmati su tre giorni." },
  // https://en.wikipedia.org/wiki/Isner%E2%80%93Mahut_match_at_the_2010_Wimbledon_Championships · https://www.dawn.com/news/900657
  { id: "19jk8od", c: "cibo", v: 2, d: "Quanti metri, arrotondati, era lunga la pizza da record Guinness fatta sul lungomare di Napoli nel 2016?", r: 1854, m: 40000, u: "metri", x: "Per cuocerla furono usati cinque forni, spostati di 100 metri ogni mezz'ora." },
  // https://www.scattidigusto.it/record-pizza-piu-lunga-mondo-napoli · https://www.panorama.it/attualita/a-napoli-la-pizza-piu-lunga-del-mondo
  { id: "11stg8", c: "record", v: 1, d: "Quanti chilometri è lunga la Grande Muraglia cinese secondo il rilievo ufficiale del 2012, contando tutti i suoi rami?", r: 21196, m: 50000, u: "km", x: "Prima del rilievo si pensava fosse lunga circa 8.850 km: ne è risultata più del doppio." },
  // https://www.cbc.ca/news/world/great-wall-of-china-even-longer-than-previously-thought-1.1263111 · https://www.bloomberg.com/news/2012-06-05/china-s-great-wall-found-to-measure-more-than-20-000-kilometers.html
  { id: "1ggl29d", c: "spazio", v: 2, d: "Quante Terre ci starebbero dentro il Sole, contando il volume, circa?", r: 1300000, m: 5000000, u: "Terre", x: "Il Sole è largo circa 109 volte la Terra." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html · https://en.wikipedia.org/wiki/Sun
  { id: "6hgfuf", c: "cibo", v: 2, d: "Quanti secondi può durare al massimo la cottura di una pizza napoletana STG nel forno a legna?", r: 90, m: 300, u: "secondi", x: "Il disciplinare chiede una cottura tra 60 e 90 secondi." },
  // https://eur-lex.europa.eu/eli/reg/2010/97/oj · https://ilfattoalimentare.it/pizza-napoletana-disciplinare.html
  { id: "uq9y06", c: "cibo", v: 2, d: "Quanti savoiardi sono serviti per il tiramisù lungo 273 metri fatto a Milano nel 2019?", r: 50000, m: 1000000, u: "savoiardi", x: "Il tiramisù era lungo 273,5 metri." },
  // https://www.guinnessworldrecords.com/news/commercial/2019/4/galbani-produces-worlds-longest-tiramisu-before-giving-portions-to-childrens-ho · https://www.ladige.it/salute-e-benessere/a-milano-tiramisu-da-record-con-50-mila-savoiardi-entra-nel-guinness-dei-primati-bqyh9pzn
  { id: "hbwjwf", c: "animali", v: 2, d: "Quanti km percorre in un anno, circa e in media, una sterna artica tra Groenlandia e Antartide, andata e ritorno?", r: 70900, m: 1000000, u: "km", x: "Nello studio il giro più lungo di un singolo uccello è arrivato a 81.600 km." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC2836663/ · https://www.nationalgeographic.com/animals/article/100111-worlds-longest-migration-arctic-tern-bird
  { id: "1llaw6q", c: "animali", v: 3, d: "Quanti chilometri ha volato, circa, senza mai posarsi una giovane pittima minore dall'Alaska alla Tasmania nel 2022?", r: 13560, m: 50000, u: "km", x: "Il volo è durato 11 giorni e un'ora, senza mangiare né riposare." },
  // https://www.guinnessworldrecords.com/world-records/86385-longest-non-stop-migration-by-a-bird · https://earthsky.org/earth/longest-nonstop-bird-flight-world-record-bar-tailed-godwit-2022/
  { id: "15jcc0x", c: "storia", v: 1, d: "Quanto è durato, in secondi, il volo più lungo dei fratelli Wright il 17 dicembre 1903, il quarto di quel giorno?", r: 59, m: 2000, u: "secondi", x: "Il primo volo di quel giorno durò solo 12 secondi." },
  // https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000 · https://en.wikipedia.org/wiki/Wright_Flyer
  { id: "bn9wt6", c: "scienza", v: 2, d: "Quanti esemplari di Concorde, l'aereo supersonico, sono stati costruiti in tutto, compresi prototipi e collaudi?", r: 20, m: 1000, u: "aerei", x: "Solo 14 volarono in servizio con Air France e British Airways, 7 a testa." },
  // https://en.wikipedia.org/wiki/List_of_Concorde_aircraft · https://www.theregister.com/2023/10/24/20_years_concorde
  { id: "1b1kuhz", c: "arte", v: 3, d: "Quanti bagni ci sono a Buckingham Palace, la casa del re d'Inghilterra?", r: 78, m: 2000, u: "bagni", x: "In tutto le stanze sono 775: 188 sono camere per il personale e 92 sono uffici." },
  // https://www.royal.uk/royal-residences-buckingham-palace · https://en.wikipedia.org/wiki/Buckingham_Palace
  { id: "jm49pq", c: "animali", v: 2, d: "Quanti mesi dura la gravidanza di un'elefantessa africana, tra le più lunghe dei mammiferi di terra?", r: 22, m: 150, u: "mesi", x: "Per l'elefante asiatico si va da 18 a 22 mesi." },
  // https://en.wikipedia.org/wiki/African_elephant · https://www.ifaw.org/journal/animals-with-long-gestations
  { id: "1r7kixz", c: "animali", v: 2, d: "Quanti cuori ha un polpo?", r: 3, m: 20, u: "cuori", x: "Uno porta il sangue al corpo, gli altri due alle branchie." },
  // https://en.wikipedia.org/wiki/Common_octopus · https://www.discoverwildlife.com/animal-facts/marine-animals/why-octopuses-have-three-hearts-when-three-are-better-than-one
  { id: "qjacrp", c: "animali", v: 1, d: "Quanti giorni deve covare una gallina un uovo fecondato prima che si schiuda il pulcino?", r: 21, m: 400, u: "giorni", x: "Per un'anatra servono 28 giorni, per una quaglia 17-18." },
  // https://extension.umd.edu/resource/hatching-eggs-home-fs-1114 · https://lancaster.unl.edu/4h/embryology/candling
  { id: "7bkj4z", c: "animali", v: 1, d: "Quanti occhi ha in tutto un'ape mellifera, contando anche quelli piccolini sopra la testa?", r: 5, m: 25, u: "occhi", x: "Due sono grandi ai lati, tre piccoli in cima alla testa che sentono la luce." },
  // https://www.iflscience.com/how-many-eyes-do-bees-have-76910 · https://pmc.ncbi.nlm.nih.gov/articles/PMC3928595
  { id: "1cc7s9x", c: "cibo", v: 2, d: "Quanti chili pesava l'arancino gigante da record Guinness fatto a Messina nel 2023? (arrotonda al chilo)", r: 56, m: 1000, u: "chili", x: "Era alto 60 cm e largo 55 cm, ed è stato fatto in piazza Duomo." },
  // https://www.guinnessworldrecords.com/news/commercial/2023/11/worlds-largest-arancino-fed-hundreds-of-people-after-being-unveiled-in-italy-761240 · https://www.balarm.it/news/in-sicilia-c-e-l-arancino-piu-grande-al-mondo-il-nuovo-record-supera-i-56-chili-di-bonta-139766
  { id: "vqhhl5", c: "spettacolo", v: 1, d: "Circa quante canne ha il grande organo del Duomo di Milano?", r: 15800, m: 200000, u: "canne", x: "La più alta supera i 9 metri, la più piccola misura pochi centimetri." },
  // https://www.fondazionebracco.com/wp-content/uploads/Comunicato-Stampa-15.800-note-per-il-Duomo-di-Milano.pdf · https://www.milanofree.it/tradizioni/storia/organi-storici-nelle-chiese-di-milano.html
  { id: "u7qfdx", c: "storia", v: 2, d: "Quanti giorni impiegò la giornalista Nellie Bly a fare il giro del mondo, nel 1889-1890?", r: 72, m: 2000, u: "giorni", x: "Il suo viaggio fu ispirato dal romanzo di Jules Verne: il suo eroe ce ne metteva 80." },
  // https://en.wikipedia.org/wiki/Nellie_Bly · https://www.mentalfloss.com/history/nellie-blys-72-day-trip-around-world
  { id: "1wedi52", c: "corpo", v: 2, d: "Quanti centimetri era alto, arrotondando, l'uomo adulto più basso mai misurato?", r: 55, m: 200, u: "cm", x: "Si chiamava Chandra Bahadur Dangi: per il record fu misurato tre volte in 24 ore." },
  // https://it.wikipedia.org/wiki/Chandra_Bahadur_Dangi · https://www.guinnessworldrecords.com/news/2012/2/shortest-man-world-record-its-official%21-chandra-bahadur-dangi-is-smallest-adult-of-all-time
  { id: "pv7c78", c: "corpo", v: 1, d: "Quanti millimetri misurava la lingua di Nick Stoeberl nel 2012, dalla punta al centro del labbro superiore chiuso?", r: 101, m: 2000, u: "mm", x: "Era la lingua più lunga di un uomo; il record prima era del britannico Stephen Taylor." },
  // http://www.guinnessworldrecords.com/world-records/longest-tongue · https://nbcbayarea.com/news/local/nick-stoeberl-of-santa-cruz-has-longest-tongue-in-recorded-history-guinness-book-of-world-records/126223
  { id: "ir062x", c: "corpo", v: 2, d: "Quanti centimetri, arrotondando, misuravano i capelli più lunghi del mondo, quelli di Xie Qiuping?", r: 563, m: 5000, u: "cm", x: "Li faceva crescere dal 1973, da quando aveva 13 anni." },
  // https://www.guinnessworldrecords.com/world-records/longest-hair-(female) · https://en.wikipedia.org/wiki/Xie_Qiuping
  { id: "k3jqph", c: "scienza", v: 2, d: "Quanti rivetti, cioè chiodi di ferro, tengono insieme i pezzi della Torre Eiffel (circa)?", r: 2500000, m: 50000000, u: "rivetti", x: "Solo un terzo di questi rivetti fu messo direttamente sul posto." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://artsandculture.google.com/exhibit/AQIqOkVv
  { id: "1x8ybdn", c: "arte", v: 3, d: "Per quanti anni è stata programmata l'esecuzione di un brano di John Cage con un organo in una chiesa tedesca?", r: 639, m: 2500, u: "anni", x: "È cominciata nel 2001: ogni tanto un accordo cambia e la gente va a sentire la nota nuova." },
  // https://en.wikipedia.org/wiki/As_Slow_as_Possible · https://www.halberstadt.de/en/john-cage-organ-project.html
  { id: "atbhx9", c: "arte", v: 2, d: "Quante volte, secondo la scritta sulla partitura, va suonato di fila il breve motivo di «Vexations» di Satie?", r: 840, m: 2500, u: "volte", x: "Eseguirlo tutto di fila a New York nel 1963 richiese più di 18 ore e una squadra di pianisti." },
  // https://en.wikipedia.org/wiki/Vexations · https://www.euronews.com/culture/2025/01/29/840-encores-igor-levit-and-marina-abramovic-plan-a-mammoth-20-hour-erik-satie-performance
  { id: "phovf2", c: "arte", v: 1, d: "In quanti giorni Handel scrisse tutta la musica del «Messiah», quello del celebre «Alleluia»?", r: 24, m: 750, u: "giorni", x: "Lavorò quasi senza pause: circa una settimana per ciascuna delle tre parti." },
  // https://en.wikipedia.org/wiki/Messiah_(Handel) · https://theconversation.com/decoding-the-music-masterpieces-handels-messiah-oratorio-composed-in-just-24-days-151092
  { id: "aawjx", c: "arte", v: 2, d: "Quanti figli ebbe in tutto Johann Sebastian Bach, con le sue due mogli?", r: 20, m: 200, u: "figli", x: "Diversi diventarono musicisti famosi, come Carl Philipp Emanuel e Johann Christian." },
  // https://en.wikipedia.org/wiki/Johann_Sebastian_Bach · https://www.classicfm.com/composers/bach/guides/bach-facts/bach-children/
  { id: "1621qz0", c: "arte", v: 2, d: "Quante stampe contiene la serie «Trentasei vedute del monte Fuji» di Hokusai, quella con la Grande Onda?", r: 46, m: 500, u: "stampe", x: "Dopo il grande successo ne furono aggiunte altre dieci, ma il titolo restò lo stesso." },
  // https://en.wikipedia.org/wiki/Thirty-six_Views_of_Mount_Fuji · https://www.ebsco.com/research-starters/history/thirty-six-views-mount-fuji
  { id: "1pltgl2", c: "arte", v: 2, d: "Quante strisce di Peanuts, quelle di Snoopy, ha disegnato Charles Schulz in cinquant'anni?", r: 17897, m: 200000, u: "strisce", x: "Le fece tutte da solo, anche scritte e colori, senza mai un aiutante." },
  // https://en.wikipedia.org/wiki/Peanuts · https://www.mentalfloss.com/entertainment/good-grief-18-beloved-facts-about-peanuts
  { id: "195kks0", c: "arte", v: 2, d: "Quanti anni ci sono voluti per costruire il Duomo di Colonia, dalla prima pietra al giorno della fine?", r: 632, m: 10000, u: "anni", x: "Per secoli i lavori restarono fermi: la parte finale fu fatta con tecniche moderne." },
  // https://en.wikipedia.org/wiki/Cologne_Cathedral · https://www.koeln.de/tourismus/sehenswertes/geschichte-des-koelner-doms/
  { id: "1escxj0", c: "storia", v: 2, d: "Quanti giorni furono «saltati» nel calendario quando nel 1582 si passò al calendario gregoriano, quello che usiamo oggi?", r: 10, m: 60, u: "giorni", x: "Al giovedì 4 ottobre 1582 seguì direttamente il venerdì 15 ottobre." },
  // https://en.wikipedia.org/wiki/Gregorian_calendar · https://www.timeanddate.com/calendar/julian-gregorian-switch.html
  { id: "430xm9", c: "storia", v: 2, d: "Quanti minuti durò nel 1783 il primo volo in mongolfiera con a bordo una pecora, un'anatra e un gallo?", r: 8, m: 75, u: "minuti", x: "Alzarsi in volo davanti al re e alla corte fu il debutto dei passeggeri a quattro zampe e con le ali." },
  // https://en.wikipedia.org/wiki/Montgolfier_brothers · https://en.chateauversailles.fr/discover/history/key-dates/first-hot-air-balloon-flight
  { id: "72tq7", c: "storia", v: 1, d: "Per quanti anni restò lontano da Venezia Marco Polo, tra la partenza per l'Oriente e il ritorno a casa?", r: 24, m: 1000, u: "anni", x: "Solo il viaggio per arrivare in Cina durò più di tre anni." },
  // https://en.wikipedia.org/wiki/Marco_Polo · https://www.focus.it/cultura/storia/marco-polo-viaggiatore-in-oriente
  { id: "dr4yv0", c: "storia", v: 2, d: "Quanti giorni durò l'anno 46 a.C., quando Giulio Cesare rimise in ordine il calendario aggiungendo mesi in più?", r: 445, m: 20000, u: "giorni", x: "Fu chiamato «anno della confusione»: il nuovo calendario partì solo l'anno dopo." },
  // https://en.wikipedia.org/wiki/Year_of_Confusion · https://robinfo.oma.be/en/astro-info/calendar/the-roman-and-julian-calendars/
  { id: "1i28cnv", c: "cibo", v: 2, d: "Quante varietà diverse di mele esistono nel mondo?", r: 7500, m: 75000, u: "varietà", x: "Le mele galleggiano perché sono fatte per circa un quarto di aria." },
  // https://en.wikipedia.org/wiki/Apple · https://www.uvm.edu/extension/news/all-about-apples
  { id: "1w0ozxf", c: "cibo", v: 3, d: "Quante bollicine ci sono circa in una flûte, con 100 ml di champagne versati dritti?", r: 1000000, m: 20000000, u: "bollicine", x: "Per anni si è detto 15 milioni: un conto più attento ha corretto la cifra." },
  // https://www.sciencedaily.com/releases/2014/04/140402110004.htm · https://physicsworld.com/a/six-secrets-of-champagne/
  { id: "142mz", c: "cibo", v: 2, d: "Quanti litri di birra sono stati bevuti all'Oktoberfest di Monaco nel 2019?", r: 7300000, m: 200000000, u: "litri", x: "Nello stesso anno sono stati mangiati 124 buoi arrosto." },
  // https://www.t-online.de/leben/aktuelles/id_84469098/oktoberfest-2019-alle-zahlen-zum-abschluss-der-wiesn-in-muenchen.html · https://www.iamexpat.ch/lifestyle/lifestyle-news/oktoberfest-2019-review-numbers
  { id: "cmjgql", c: "cibo", v: 1, d: "Quante erbe, piante e fiori ci sono nella ricetta segreta dello Chartreuse, il liquore dei monaci?", r: 130, m: 1500, u: "piante", x: "La ricetta esatta la conoscono solo due monaci alla volta." },
  // https://en.wikipedia.org/wiki/Chartreuse_(liqueur) · https://www.chartreuse.fr/en/histoire/how-chartreuse-is-made-today/
  { id: "1mcufe4", c: "cibo", v: 3, d: "Quanti litri d'acqua servono circa per far crescere i chicchi di una sola tazza di caffè?", r: 140, m: 1500, u: "litri", x: "Per un hamburger se ne contano circa 2.400 litri." },
  // https://en.wikipedia.org/wiki/Water_footprint · https://www.scientificamerican.com/article/how-big-is-your-water-footprint/
  { id: "1gbqzqc", c: "corpo", v: 2, d: "Quante volte batte il cuore di una persona in un solo giorno (circa)?", r: 100000, m: 750000, u: "battiti", x: "In una vita lunga il cuore può arrivare a battere più di 3 miliardi e mezzo di volte." },
  // https://www.bhf.org.uk/informationsupport/how-a-healthy-heart-works · https://www.texasheart.org/heart-health/heart-information-center/topics/heart-anatomy/
  { id: "1vbsjml", c: "corpo", v: 2, d: "Quanti globuli rossi produce il corpo umano in ogni singolo secondo (circa)?", r: 2000000, m: 15000000, u: "globuli rossi", x: "Nascono nel midollo osseo e poi viaggiano per tutti i vasi sanguigni." },
  // https://medlineplus.gov/ency/anatomyvideos/000104.htm · https://stanfordbloodcenter.org/red_blood_cells-2/
  { id: "qa5f97", c: "corpo", v: 2, d: "Quanti centimetri misurava in tutto la barba di Hans Langseth, la più lunga mai misurata?", r: 533, m: 20000, u: "cm", x: "Nel 1967 la barba fu donata allo Smithsonian, il grande museo di Washington." },
  // https://www.guinnessworldrecords.com/world-records/longest-beard-male · https://en.wikipedia.org/wiki/Hans_Langseth
  { id: "6fatdi", c: "corpo", v: 2, d: "Quanti centimetri, in tutto, misuravano le cinque unghie della mano sinistra di Shridhar Chillal?", r: 910, m: 5000, u: "cm", x: "Non le tagliava dal 1952: le ha tagliate nel 2018, e solo il pollice era quasi 2 metri." },
  // https://www.guinnessworldrecords.com/world-records/67701-longest-fingernails-single-hand-ever · https://en.wikipedia.org/wiki/Shridhar_Chillal
  { id: "11nwrlh", c: "corpo", v: 2, d: "Quanti metri sarebbe lungo il DNA di una sola cellula umana se lo stendessi tutto in fila (circa)?", r: 2, m: 15, u: "metri", x: "Il cromosoma più grande che abbiamo, il numero 1, da solo e ben steso sarebbe lungo 8 centimetri e mezzo." },
  // https://sciencenews.org/article/art-dna-folding · https://www.salk.edu/news-release/salk-scientists-solve-longstanding-biologica
  { id: "icocat", c: "corpo", v: 2, d: "Per quante ore di fila rimase sveglio lo studente americano Randy Gardner nel 1964, per il suo record (circa)?", r: 264, m: 1000, u: "ore", x: "Poi dormì 14 ore filate; al decimo giorno batté a flipper il ricercatore del sonno William Dement." },
  // https://en.wikipedia.org/wiki/Randy_Gardner_(record_holder) · https://laist.com/news/npr-news/lessons-from-sleeplessness-the-60th-anniversary-of-randy-gardners-world-record
  { id: "gfwt75", c: "corpo", v: 2, d: "Quanti litri di sangue pompa il cuore di una persona in un solo giorno (circa)?", r: 7500, m: 60000, u: "litri", x: "Eppure è un muscolo grande più o meno come un pugno." },
  // https://www.texasheart.org/heart-health/heart-information-center/topics/heart-anatomy/ · https://my.clevelandclinic.org/health/body/circulatory-and-cardiovascular-system
  { id: "tig12b", c: "corpo", v: 1, d: "Quanti anni ha vissuto Jeanne Calment, la persona più longeva mai documentata (anni compiuti)?", r: 122, m: 2000, u: "anni", x: "Nel 1996 incise anche un CD in cui parla sopra basi musicali, rap compreso." },
  // http://www.guinnessworldrecords.com/world-records/oldest-person · https://en.wikipedia.org/wiki/Jeanne_Calment
  { id: "gqmz81", c: "corpo", v: 3, d: "Quanti passi fa in un'ora un bimbo di 12-19 mesi che impara a camminare, secondo uno studio di New York?", r: 2368, m: 75000, u: "passi", x: "In quell'ora percorre circa 700 metri." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC3591461 · https://www.bps.org.uk/research-digest/why-do-toddlers-bother-learning-walk
  { id: "e5q0k5", c: "corpo", v: 3, d: "Quante volte cade in un'ora un bimbo di 12-19 mesi che impara a camminare, secondo uno studio di New York?", r: 17, m: 150, u: "cadute", x: "In un'ora i piccoli restano in movimento solo per circa un terzo del tempo." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC3591461 · https://www.bps.org.uk/research-digest/why-do-toddlers-bother-learning-walk
  { id: "rhlhpv", c: "corpo", v: 3, d: "Quanti volti diversi conosce in media una persona, tra amici, parenti e personaggi famosi, secondo uno studio?", r: 5000, m: 50000, u: "volti", x: "Da persona a persona si va da circa 1.000 a circa 10.000 volti." },
  // https://www.york.ac.uk/news-and-events/news/2018/research/never-forget-a-face/ · https://eprints.whiterose.ac.uk/id/eprint/137103/
  { id: "148wtt0", c: "corpo", v: 1, d: "Quanti metri sarebbe lungo l'intero apparato digerente di un adulto, se lo si potesse stendere (circa)?", r: 9, m: 300, u: "metri", x: "Sta tutto arrotolato nella pancia: la parte più lunga è l'intestino tenue." },
  // https://my.clevelandclinic.org/health/body/7041-digestive-system · https://kidshealth.org/en/parents/digestive-system.html
  { id: "achbzd", c: "corpo", v: 2, d: "Secondo la stima più famosa, quanti chilometri sarebbero lunghi tutti i vasi sanguigni di una persona messi in fila?", r: 96000, m: 1500000, u: "km", x: "È una stima di un secolo fa, più di due giri della Terra: gli studi recenti dicono molti meno." },
  // https://www.texasheart.org/heart-health/heart-information-center/topics/cardiovascular-system/ · https://en.wikipedia.org/wiki/Blood_vessel
  { id: "z166bz", c: "corpo", v: 1, d: "Quante espressioni del viso, comprese quelle «miste» come «felicemente sorpreso», trovò uno studio del 2014?", r: 21, m: 500, u: "espressioni", x: "Prima se ne contavano solo 6: felice, triste, impaurito, arrabbiato, sorpreso e disgustato." },
  // https://news.osu.edu/computer-maps-21-distinct-emotional-expressions--even-happily-disgusted/ · https://time.com/43758/human-faces-can-express-at-least-21-distinct-emotions/
  { id: "8b4qvo", c: "natura", v: 3, d: "Quanti centimetri può crescere al massimo in un solo giorno il bambù, la pianta più veloce del mondo?", r: 91, m: 2500, u: "cm", x: "Ai panda il bambù piace parecchio: ne devono mangiare fino a 38 chili al giorno." },
  // https://www.guinnessworldrecords.com/world-records/fastest-growing-plant · https://www.discoverwildlife.com/plant-facts/whats-the-fastest-growing-plant
  { id: "8c5fz5", c: "animali", v: 2, d: "Quanti fiori devono visitare, circa, le api di un alveare per fare una libbra (454 g) di miele?", r: 2000000, m: 50000000, u: "fiori" },
  // https://news.cals.wisc.edu/?p=10419 · https://www.usgs.gov/media/images/honey-straight-hive
  { id: "12h1xps", c: "animali", v: 3, d: "Quante volte al minuto può battere, al massimo, il cuore di un colibrì in piena attività?", r: 1200, m: 7500, u: "battiti", x: "Il cuore di un piccione in volo ne fa circa la metà." },
  // https://www.audubon.org/news/hummingbird-hearts-beat-10-times-faster-yours · https://www.sciencefocus.com/nature/how-the-hummingbird-evolved-the-animal-kingdoms-most-remarkable-flying-abilities
  { id: "3uip2c", c: "natura", v: 1, d: "Quanti anni aveva, circa, il tessuto di semi siberiani con cui nel 2012 i russi hanno fatto rinascere una pianta?", r: 32000, m: 150000, u: "anni", x: "Era sepolto a 38 metri sotto il permafrost e la nuova pianta ha fatto fiori e semi." },
  // https://www.guinnessworldrecords.com/world-records/102261-oldest-regenerated-plant · https://www.nationalgeographic.com/science/article/120221-oldest-seeds-regenerated-plants-science
  { id: "kgb27a", c: "animali", v: 1, d: "Quanti minuscoli dentini ha, circa, la bocca di uno squalo balena, il pesce più grande del mondo?", r: 3000, m: 30000, u: "dentini", x: "Ne ha di minuscoli anche attorno agli occhi." },
  // https://kids.nationalgeographic.com/animals/fish/facts/whale-sharks · https://www.ifaw.org/animals/whale-sharks
  { id: "18o50wv", c: "animali", v: 3, d: "Quanti oggetti diversi sapeva chiamare per nome Chaser, la cagna border collie più brava a imparare le parole?", r: 1022, m: 10000, u: "oggetti", x: "Gli studiosi si fermarono dopo tre anni di addestramento solo per mancanza di tempo, non perché non ne imparasse altri." },
  // https://www.sciencedaily.com/releases/2011/01/110106144252.htm · https://en.wikipedia.org/wiki/Chaser_(dog)
  { id: "ztpatz", c: "natura", v: 2, d: "Quanti fusti (alberi) ha circa Pando, il bosco di pioppi dello Utah che in realtà è un unico essere vivente?", r: 47000, m: 1500000, u: "fusti", x: "È considerato l'essere vivente più pesante del mondo." },
  // https://qanr.usu.edu/western-aspen-alliance/pando/sizing-up · https://en.wikipedia.org/wiki/Pando_(tree)
  { id: "ssuaou", c: "animali", v: 3, d: "Quanti anni è vissuta Ming, la vongola islandese più vecchia mai trovata?", r: 507, m: 2000, u: "anni", x: "Quando Elisabetta I salì al trono d'Inghilterra, nel 1558, aveva già quasi 60 anni." },
  // https://www.guinnessworldrecords.com/world-records/oldest-mollusc · https://en.wikipedia.org/wiki/Ming_(clam)
  { id: "2qx3wb", c: "animali", v: 3, d: "Quanti minuti è rimasto sott'acqua lo zifio che nel 2020 ha fatto l'immersione più lunga mai misurata per un mammifero?", r: 222, m: 2500, u: "minuti", x: "Il record precedente era di 137 minuti e mezzo: due ore e un quarto." },
  // https://www.guinnessworldrecords.com/world-records/341455-longest-dive-by-a-mammal · https://www.sciencenews.org/article/cuviers-beaked-whale-longest-record-dive
  { id: "12ja73x", c: "animali", v: 2, d: "Un grifone di Rüppell fu urtato da un aereo sopra l'Africa nel 1973: a quanti metri di quota volava?", r: 11300, m: 75000, u: "metri", x: "Il record non è mai stato battuto da un uccello." },
  // https://www.guinnessworldrecords.com/world-records/70927-highest-flying-birds · https://www.discoverwildlife.com/animal-facts/birds/how-high-birds-fly
  { id: "13jwpmu", c: "animali", v: 1, d: "Quanti chilometri ha nuotato in 172 giorni, andata e ritorno tra Russia e Messico, la balena grigia Varvara?", r: 22511, m: 600000, u: "km", x: "È la migrazione di andata e ritorno più lunga mai registrata per un mammifero." },
  // https://www.nationalgeographic.com/animals/article/150414-gray-whale-pacific-migration-endangered-ocean-animal-science · https://phys.org/news/2015-04-migrating-whale-distance.html
  { id: "ypp0rk", c: "animali", v: 3, d: "Quanti anni è vissuta Creme Puff, la gatta più longeva del mondo secondo il Guinness?", r: 38, m: 500, u: "anni", x: "Il suo padrone aveva trasformato il garage in un cinema con documentari sulla natura." },
  // https://www.guinnessworldrecords.com/world-records/oldest-cat-ever · https://en.wikipedia.org/wiki/Creme_Puff_(cat)
  { id: "1h74fnl", c: "animali", v: 3, d: "Quanti anni è vissuto Tish, il pesce rosso più longevo mai registrato?", r: 43, m: 2000, u: "anni", x: "Un bambino di sette anni lo vinse a una bancarella di fiera nel 1956, nel nord dell'Inghilterra." },
  // https://www.guinnessworldrecords.com/world-records/70745-oldest-goldfish-ever · https://www.odditycentral.com/news/oldest-goldfish-ever-was-so-old-its-scales-turned-silver.html
  { id: "kgg3ne", c: "animali", v: 3, d: "Quante volte il proprio peso riesce a trascinare lo scarabeo stercorario Onthophagus taurus, l'insetto più forte?", r: 1141, m: 10000, u: "volte", x: "Per un essere umano di 70 kg sarebbe come trascinare circa 80 tonnellate, il peso di sei autobus a due piani." },
  // https://www.abc.net.au/science/articles/2010/03/25/2855697.htm · https://www.discovermagazine.com/the-mightiest-mite-dung-beetle-is-crowned-worlds-strongest-bug-1403
  { id: "t78x3y", c: "natura", v: 2, d: "Quanti anni aveva nel 2018 Italus, il pino loricato del Pollino considerato l'albero datato più vecchio d'Europa?", r: 1230, m: 20000, u: "anni", x: "Il suo anello più antico risale al 789 d.C. e il centro del tronco è vuoto." },
  // https://www.nationalgeographic.com/science/article/oldest-tree-europe-italy-pine-climate-science · https://www.discovermagazine.com/this-is-the-oldest-tree-in-europe-12392
  { id: "1p8n02c", c: "animali", v: 2, d: "Quante parole conosceva, secondo il Guinness, Puck, il pappagallino con il vocabolario più grande tra gli uccelli?", r: 1728, m: 7500, u: "parole", x: "Il record fu riconosciuto da Guinness nel 1995: Puck era morto l'anno prima." },
  // https://www.guinnessworldrecords.com/world-records/70967-largest-vocabulary-for-a-bird-ever · https://en.wikipedia.org/wiki/Talking_bird
  { id: "v92ram", c: "animali", v: 1, d: "A quanti metri di profondità è stato filmato nel 2022 il pesce più profondo mai ripreso, un pesce lumaca in Giappone?", r: 8336, m: 75000, u: "metri", x: "Nella stessa spedizione due pesci lumaca sono stati catturati con trappole a 8.022 metri." },
  // https://nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html · https://www.iflscience.com/the-deepest-fish-ever-filmed-was-found-8336-meters-below-the-surface-in-a-vast-ocean-trench-81379
  { id: "1p85alz", c: "animali", v: 2, d: "Quanti chilogrammi di latte ha prodotto in tutta la sua vita Smurf, la mucca canadese che detiene il record mondiale?", r: 216891, m: 3000000, u: "kg", x: "Smurf è morta nel 2014, a 18 anni." },
  // https://www.guinnessworldrecords.com/news/2023/8/udderly-amazing-smurf-the-cow-produced-record-amount-of-milk-756175 · https://www.farmersjournal.ie/news/dealer/new-record-for-cow-s-lifetime-lactation-778111
  { id: "o4ezzs", c: "animali", v: 3, d: "Fino a quanti giorni di fila può restare in volo, senza mai posarsi, un rondone alpino?", r: 200, m: 10000, u: "giorni", x: "Per mangiare non atterra: in volo acchiappa il plancton dell'aria, cioè insettini, semi e spore." },
  // https://phys.org/news/2013-10-alpine-swift-aloft-days.html · https://www.ibtimes.com/alpine-swift-fly-nonstop-200-days-migrating-birds-did-not-rest-trees-or-cliffs-1419628
  { id: "1q0oo37", c: "animali", v: 3, d: "Quanti anni è vissuto Old Billy, il cavallo più longevo della storia, che trainava barconi in Inghilterra?", r: 62, m: 2000, u: "anni", x: "Il suo teschio è ancora conservato in un museo di Manchester." },
  // https://www.guinnessworldrecords.com/world-records/70449-oldest-horse-ever · https://en.wikipedia.org/wiki/Old_Billy
  { id: "lwldyi", c: "storia", v: 2, d: "Quanti giorni ci volevano, circa, per la mummificazione completa di un antico egizio?", r: 70, m: 500, u: "giorni", x: "Per 40 di quei giorni il corpo restava coperto di natron, un sale che lo asciugava." },
  // https://australian.museum/how-were-ancient-egyptians-mummified · https://www.sydney.edu.au/museum/education/learning-resources/mummification.html
  { id: "63r2jw", c: "storia", v: 2, d: "Quanti soldati di terracotta, circa, si pensa siano sepolti vicino alla tomba del primo imperatore cinese?", r: 8000, m: 100000, u: "soldati", x: "Ne è stata scavata solo una parte: gli archeologi pensano che esistano altre fosse." },
  // https://en.wikipedia.org/wiki/Terracotta_Army · https://www.nationalgeographic.com/history/history-magazine/article/china-terra-cotta-warriors-made-by-army-artisans
  { id: "1taanfo", c: "storia", v: 2, d: "Per quanti giorni, circa, durarono le feste per l'inaugurazione del Colosseo, nell'80 d.C.?", r: 100, m: 1000, u: "giorni", x: "Il poeta Marziale le raccontò in versi: è la testimonianza più completa che abbiamo." },
  // https://en.wikipedia.org/wiki/Inaugural_games_of_the_Colosseum · https://colosseo.it/en/?p=1886
  { id: "4xkwne", c: "storia", v: 2, d: "Quanti blocchi di pietra, circa, compongono la Grande Piramide di Cheope?", r: 2300000, m: 10000000, u: "blocchi", x: "Per costruirla lavorarono, in media, circa 13.000 persone." },
  // https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza · https://www.nationalgeographic.com/history/article/giza-pyramids
  { id: "1czbxvp", c: "storia", v: 1, d: "Quanti giorni navigò sull'oceano la zattera Kon-Tiki di Thor Heyerdahl, nel 1947?", r: 101, m: 2000, u: "giorni", x: "A bordo c'erano sei uomini e un pappagallo." },
  // https://en.wikipedia.org/wiki/Kon-Tiki_expedition · https://www.kon-tiki.no/en/heyerdahls-expeditions/kon-tiki
  { id: "litlfy", c: "storia", v: 1, d: "Quanti giorni aveva l'anno del primo calendario romano, quello attribuito a Romolo?", r: 304, m: 1500, u: "giorni", x: "Aveva solo dieci mesi: l'inverno restava fuori dal conto dei giorni." },
  // https://en.wikipedia.org/wiki/Roman_calendar · https://robinfo.oma.be/en/astro-info/calendar/the-roman-and-julian-calendars/
  { id: "fioawy", c: "storia", v: 1, d: "Quanti mattoni, circa, furono usati per la cupola del Duomo di Firenze costruita da Brunelleschi?", r: 4000000, m: 100000000, u: "mattoni", x: "I lavori della cupola andarono dal 1420 al 1436." },
  // https://en.wikipedia.org/wiki/Florence_Cathedral · https://brunelleschi.imss.fi.it/itineraries/place/TheDomeOfSantaMariaFiore.html
  { id: "unq9d9", c: "storia", v: 1, d: "Quanti giorni aveva la settimana nel calendario della Rivoluzione francese?", r: 10, m: 200, u: "giorni", x: "I giorni si chiamavano primidi, duodi, tridi... fino al decadi, il decimo." },
  // https://en.wikipedia.org/wiki/French_Republican_calendar · https://www.napoleon.org/histoire-des-2-empires/calendrier-republicain
  { id: "umx1v", c: "scienza", v: 3, d: "Quante volte, nel 2002, la studentessa Britney Gallivan è riuscita a piegare a metà un unico foglio di carta?", r: 12, m: 100, u: "volte", x: "Usò una striscia lunga più di un chilometro: prima si credeva fosse impossibile oltre otto." },
  // https://www.guinnessworldrecords.com/news/2025/10/how-many-times-can-you-actually-fold-a-piece-of-paper-student-busts-myth · https://en.wikipedia.org/wiki/Britney_Gallivan
  { id: "1wvwd1s", c: "scienza", v: 3, d: "Quanti fulmini (lampi) cadono in media ogni secondo su tutta la Terra?", r: 44, m: 250, u: "fulmini", x: "Circa il 90% dei lampi si scatena sulle terre emerse, non sugli oceani." },
  // https://svs.gsfc.nasa.gov/hyperwall/index/data/events/2012/2012-ams/lightning.txt.html · https://en.wikipedia.org/wiki/Lightning
  { id: "1hsb4g2", c: "natura", v: 2, d: "A quanti chilometri all'ora soffiò la raffica di vento più forte mai misurata, nel 1996 a Barrow Island, in Australia?", r: 408, m: 2500, u: "km/h", x: "Durò solo pochi secondi, dentro il ciclone tropicale Olivia." },
  // https://www.theweathernetwork.com/en/news/weather/severe/april-10-1996-408-km-h-barrow-island-australia-saw-the-worlds-strongest-wind-gust · https://wmo.int/asu-map?map=Wind_028
  { id: "z172m3", c: "natura", v: 2, d: "Quanti grammi pesava il chicco di grandine più pesante mai registrato, caduto in Bangladesh nel 1986?", r: 1020, m: 4000, u: "grammi", x: "Era più pesante di un pacco di zucchero da un chilo." },
  // https://wmo.int/asu-map?map=Hail_026 · https://www.guinnessworldrecords.com/world-records/heaviest-hailstones
  { id: "74oij5", c: "natura", v: 1, d: "Quanti gradi, arrotondati, misurò nel 1913 la Valle della Morte, la temperatura più alta riconosciuta dall'OMM?", r: 57, m: 500, u: "°C", x: "Il termometro era a Furnace Creek, in California; qualche esperto dubita della misura." },
  // https://wmo.int/asu-map?map=Temp_001 · https://en.wikipedia.org/wiki/Highest_temperature_recorded_on_Earth
  { id: "hcogaf", c: "natura", v: 2, d: "Quanti gradi sotto zero, arrotondati, misurò nel 1983 Vostok, in Antartide, il freddo più grande mai registrato?", r: 89, m: 300, u: "°C sotto zero", x: "Era il 21 luglio: in Antartide è pieno inverno." },
  // https://wmo.int/asu-map?map=Temp_020 · https://www.guinnessworldrecords.com/world-records/66137-lowest-temperature-recorded-on-earth
  { id: "1r4dpme", c: "natura", v: 2, d: "Quanti centimetri era largo, secondo il racconto di un allevatore del Montana nel 1887, il più grande fiocco di neve?", r: 38, m: 150, u: "centimetri", x: "Il più grande cristallo di neve misurato da uno scienziato, in Canada nel 2003, era largo appena 1 cm." },
  // https://www.guinnessworldrecords.com/world-records/737227-largest-snow-crystal · https://en.wikipedia.org/wiki/Snowflake
  { id: "1rdfeut", c: "natura", v: 2, d: "Quante ore, circa, è durato l'arcobaleno più lungo mai osservato, a Taipei nel 2017?", r: 9, m: 200, u: "ore", x: "Dalle 6:57 del mattino alle 15:55, sotto gli occhi di un'università." },
  // https://www.guinnessworldrecords.com/world-records/66553-longest-lasting-rainbow · https://www.taipeitimes.com/News/taiwan/archives/2018/03/18/2003689535
  { id: "bchyq7", c: "scienza", v: 3, d: "Quanti sacchetti di rifiuti degli astronauti sono rimasti sulla Luna dopo le missioni Apollo?", r: 96, m: 1500, u: "sacchetti", x: "Li lasciarono per pesare meno al decollo, e portarono via più rocce lunari." },
  // https://www.sciencefocus.com/space/why-is-there-poo-on-the-moon/ · https://gizmodo.com/theres-poop-on-the-moon-1679070982
  { id: "13s9v6h", c: "scienza", v: 3, d: "Quante volte fu colpito da un fulmine, tra il 1942 e il 1977, il guardaparco americano Roy Sullivan?", r: 7, m: 50, u: "volte", x: "Per questo è nel Guinness dei primati: nessuno è stato colpito più volte." },
  // https://en.wikipedia.org/wiki/Roy_Sullivan · https://www.guinnessworldrecords.com/world-records/most-lightning-strikes-survived
  { id: "12nqv56", c: "cibo", v: 3, d: "Quanti hot dog (col panino) ha mangiato Joey Chestnut in 10 minuti alla gara di Coney Island del 2021?", r: 76, m: 1000, u: "hot dog", x: "Il campione l'anno prima si era fermato a 75: ha migliorato il suo stesso record di uno." },
  // https://en.wikipedia.org/wiki/Nathan%27s_Hot_Dog_Eating_Contest · https://www.nbcnews.com/news/us-news/joey-chestnut-eats-76-hot-dogs-10-minutes-setting-new-n1273076
  { id: "iwlmpq", c: "cibo", v: 2, d: "Quanti chili pesava l'anguria più pesante mai coltivata, cresciuta in Tennessee nel 2013?", r: 159, m: 3000, u: "chili", x: "Per la botanica l'anguria è una specie di bacca, anche se gigante e con la buccia spessa." },
  // https://en.wikipedia.org/wiki/Watermelon · http://www.guinnessworldrecords.com/world-records/heaviest-watermelon
  { id: "18qkrtm", c: "cibo", v: 2, d: "Circa quanti anni fa si faceva già il vino in Georgia, secondo le tracce più vecchie conosciute?", r: 8000, m: 150000, u: "anni", x: "Su una delle giare c'erano segni che forse raffiguravano grappoli d'uva." },
  // https://en.wikipedia.org/wiki/History_of_wine · https://archaeology.org/news/2017/11/13/171113-georgia-oldest-wine/
  { id: "9gu3b", c: "spettacolo", v: 3, d: "Quante macchie nere sono state disegnate in tutto nel cartone «La carica dei 101» del 1961?", r: 6469952, m: 100000000, u: "macchie", x: "Pongo ne porta 72 sul mantello e Perdita 68." },
  // https://d23.com/?p=16777 · https://cartoonresearch.com/?p=85620
  { id: "hq3yrd", c: "spettacolo", v: 3, d: "Quanti peli ha il mostro Sulley di «Monsters & Co.»?", r: 2320413, m: 15000000, u: "peli", x: "Per il film servì un'intera «fattoria» di 3.500 processori." },
  // https://en.wikipedia.org/wiki/Monsters,_Inc. · https://theweek.com/articles/474500/brave-pixars-other-incredibly-detailoriented-movies-by-numbers
  { id: "15x54sd", c: "spettacolo", v: 2, d: "Quanti fili di capelli, creati al computer, ha Elsa nel film «Frozen»?", r: 420000, m: 5000000, u: "capelli", x: "Gli effetti speciali crearono anche 2.000 fiocchi di neve tutti diversi." },
  // https://en.wikipedia.org/wiki/Frozen_(2013_film) · https://www.motionpictures.org/2013/11/a-tale-of-two-sisters-meet-the-creators-of-walt-disney-animation-studios-frozen/
  { id: "1r7tr8s", c: "spettacolo", v: 3, d: "Quanti palloncini servirono nel film «Up» per far decollare la casa di Carl?", r: 20622, m: 250000, u: "palloncini", x: "Per farla volare davvero ne servirebbero oltre venti milioni, calcolò un tecnico." },
  // https://en.wikipedia.org/wiki/Up_(2009_film) · https://theweek.com/articles/474500/brave-pixars-other-incredibly-detailoriented-movies-by-numbers
  { id: "14jpzwt", c: "spettacolo", v: 2, d: "Quante registrazioni di voce sovrapposte servirono per la parte «operistica» di «Bohemian Rhapsody»?", r: 180, m: 1000, u: "registrazioni", x: "Per registrare tutto il brano ci vollero tre settimane." },
  // https://en.wikipedia.org/wiki/Bohemian_Rhapsody · https://www.mentalfloss.com/entertainment/music/10-operatic-facts-about-bohemian-rhapsody
  { id: "1lrfgf5", c: "spettacolo", v: 1, d: "Quante ore di lavoro dei computer servirono per fare «Toy Story», il primo film tutto al computer?", r: 800000, m: 15000000, u: "ore", x: "I computer riuscivano a completare meno di 30 secondi di film al giorno." },
  // https://en.wikipedia.org/wiki/Toy_Story · https://www.encyclopedia.com/history/culture-magazines/toy-story
  { id: "1ww0mgp", c: "spettacolo", v: 3, d: "Quante mele è alta Hello Kitty, secondo la sua scheda ufficiale?", r: 5, m: 50, u: "mele", x: "E pesa quanto tre mele." },
  // https://en.wikipedia.org/wiki/Hello_Kitty · https://corporate.sanrio.co.jp/en/business-info/brands/hello_kity/
  { id: "ewfcwn", c: "spettacolo", v: 2, d: "Quanti premi Oscar ha ricevuto in tutto Walt Disney, compresi quelli onorari?", r: 26, m: 500, u: "Oscar", x: "Nessuno ne ha vinti più di lui, ed è stato candidato ben 59 volte." },
  // https://en.wikipedia.org/wiki/Walt_Disney · https://www.cbsnews.com/news/who-has-the-most-oscars
  { id: "1qs9w53", c: "spettacolo", v: 3, d: "Quante volte Pavarotti fu richiamato in scena dagli applausi a Berlino nel 1988, dopo «L'elisir d'amore»?", r: 165, m: 3000, u: "chiamate", x: "Gli applausi durarono 1 ora e 7 minuti." },
  // https://www.guinnessworldrecords.com/world-records/69661-most-curtain-calls · https://en.wikipedia.org/wiki/Luciano_Pavarotti
  { id: "3u9yjt", c: "record", v: 3, d: "Quante ore intere durò il bacio senza pause di una coppia thailandese a Pattaya, nel febbraio 2013?", r: 58, m: 750, u: "ore", x: "Il Guinness ha poi chiuso questa categoria: era diventata troppo pericolosa." },
  // https://www.nbcnews.com/news/photo/smooooooooooch-thai-couple-kisses-58-hours-sets-new-world-record-flna1c8380649 · https://www.guinnessworldrecords.com/news/2023/7/why-did-we-deactivate-the-longest-kiss-world-record-754853
  { id: "1thif89", c: "record", v: 2, d: "Quanti centimetri misurava il baffo più lungo del mondo, quello dell'indiano Ram Singh Chauhan, nel 2010?", r: 429, m: 10000, u: "cm", x: "Lo hanno misurato a Roma, sul set di un programma tv italiano dedicato ai record." },
  // https://kids.guinnessworldrecords.com/news/2019/9/10-of-the-worlds-biggest-hair-records-589939 · https://www.ibtimes.com/worlds-largest-mustache-ram-singh-chauhan-hasnt-cut-his-14-foot-long-stache-32-years-photos-1449602
  { id: "y4jj7p", c: "record", v: 1, d: "Quante tessere del domino sono cadute nel record del Domino Day 2009, a Leeuwarden, nei Paesi Bassi?", r: 4491863, m: 100000000, u: "tessere", x: "In 89 costruttori ne avevano montate circa 4,8 milioni." },
  // https://www.guinnessworldrecords.com/world-records/most-dominoes-toppled-by-a-group · https://en.wikipedia.org/wiki/Domino_Day
  { id: "1tlcnvm", c: "record", v: 3, d: "Quanti hula hoop riuscì a far girare insieme intorno al corpo Marawa Ibrahim nel suo record del 2015?", r: 200, m: 2500, u: "hula hoop", x: "Era la quarta volta che batteva questo record." },
  // https://www.guinnessworldrecords.com/world-records/23744-most-hula-hoops-spun-simultaneously · https://en.wikipedia.org/wiki/Marawa_Ibrahim
  { id: "un7zfz", c: "corpo", v: 1, d: "Di quanti millimetri riesce ad allungare la pelle della pancia l'inglese Garry Turner, record del mondo?", r: 158, m: 4000, u: "mm", x: "La sua pelle è così elastica per una rara condizione, la sindrome di Ehlers-Danlos." },
  // https://en.wikipedia.org/wiki/Garry_Turner · https://www.guinnessworldrecords.com/news/2024/8/long-unclaimed-iconic-human-body-records-wed-love-someone-to-break
  { id: "1cqkvcq", c: "record", v: 1, d: "Quante persone formavano la fila di conga più lunga della storia, a Miami nel 1988?", r: 119986, m: 6000000, u: "persone", x: "Ballarono durante la Calle Ocho, la grande festa del quartiere cubano di Miami." },
  // https://www.guinnessworldrecords.com/world-records/69605-longest-conga-line · https://en.wikipedia.org/wiki/Calle_Ocho_Festival
  { id: "90q2x3", c: "record", v: 2, d: "Quanti chilometri camminò all'indietro, circa, l'americano Plennie Wingo tra il 1931 e il 1932?", r: 12875, m: 300000, u: "km", x: "Si dice che consumò 13 paia di scarpe e che usasse occhiali con specchietto per vedere dietro." },
  // https://www.guinnessworldrecords.com/world-records/64745-longest-journey-walking-backwards · https://en.wikipedia.org/wiki/Plennie_L._Wingo
  { id: "9anys8", c: "record", v: 3, d: "Quante magliette indossò tutte insieme il canadese Ted Hastings per il suo record del 2019?", r: 260, m: 1000, u: "magliette", x: "Lo fece per raccogliere fondi per la scuola dei suoi figli." },
  // http://www.guinnessworldrecords.com/world-records/most-t-shirts-worn-at-once · https://www.upi.com/Ontario-man-puts-on-260-shirts-for-Guinness-World-Record/8391550764295/
  { id: "1wqrjq2", c: "record", v: 2, d: "Quanti bastoncini cinesi (chopsticks) è riuscito a infilare nella barba l'americano Joel Strasser nel record del 2019?", r: 520, m: 2000, u: "bastoncini", x: "Ha anche un record con 3.500 stuzzicadenti nella barba." },
  // http://www.guinnessworldrecords.com/news/2025/12/all-the-wild-things-one-man-has-put-in-his-beard-to-break-world-records · https://www.denofgeek.com/?p=1014513
  { id: "1g30e56", c: "scienza", v: 2, d: "Quante gocce di pece sono cadute, dal 1927 al 2014, nel più lungo esperimento di laboratorio del mondo, in Australia?", r: 9, m: 100, u: "gocce", x: "Ne sta già formando una decima, dal 2014." },
  // https://en.wikipedia.org/wiki/Pitch_drop_experiment · https://smp.uq.edu.au/content/pitch-drop-experiment
  { id: "uk8f07", c: "scienza", v: 3, d: "Quanti prototipi costruì James Dyson in cinque anni prima di arrivare al suo primo aspirapolvere senza sacco?", r: 5127, m: 50000, u: "prototipi", x: "Il primo modello, il G-Force, uscì nel 1983." },
  // https://en.wikipedia.org/wiki/James_Dyson · https://en.ara.cat/business/more-than-5-000-prototypes-the-price-dyson-paid-to-create-the-bagless-vacuum-cleaner_1_5595613.html
  { id: "1cxqdb7", c: "scienza", v: 3, d: "Quante cifre di pi greco ha recitato a memoria, bendato, Rajveer Meena nel 2015, record Guinness?", r: 70000, m: 500000, u: "cifre", x: "Per recitarle ci mise 9 ore e 27 minuti." },
  // http://www.guinnessworldrecords.com/world-records/most-pi-places-memorised · https://en.wikipedia.org/wiki/Piphilology
  { id: "8sh5za", c: "spazio", v: 2, d: "Quanti giorni di fila restò nello spazio, sulla stazione Mir, Valeri Polyakov nel 1994-95, il record di sempre?", r: 437, m: 2500, u: "giorni", x: "Restò a bordo oltre 14 mesi, dall'8 gennaio 1994 al 22 marzo 1995." },
  // https://en.wikipedia.org/wiki/Valeri_Polyakov · https://www.esa.int/ESA_Multimedia/Images/2020/02/ESA_human_spaceflight_statistics
  { id: "3qepf1", c: "corpo", v: 1, d: "Quanti bicchieri ha tenuto in equilibrio su un bastoncino tenuto in bocca David Rush nel 2021, record Guinness?", r: 19, m: 75, u: "bicchieri", x: "Dovevano restare in piedi per più di 10 secondi." },
  // https://www.guinnessworldrecords.com/world-records/529541-most-glasses-balanced-on-a-stick-held-in-the-mouth · https://www.upi.com/Odd_News/2021/08/02/Guinness-World-Records-David-Rush-most-glasses-balanced-wooden-stick-mouth/8831627922824/
  { id: "tggetm", c: "arte", v: 2, d: "Quante volte, di fila, il tamburo suona lo stesso identico ritmo nel «Boléro» di Ravel?", r: 169, m: 1000, u: "volte", x: "Il pezzo dura circa un quarto d'ora e cresce piano piano, senza mai cambiare ritmo." },
  // https://en.wikipedia.org/wiki/Bol%C3%A9ro · https://www.tucsonsymphony.org/program-notes/ravel/bolero/
  { id: "1tgmutl", c: "arte", v: 2, d: "Quante donne conquistate da Don Giovanni elenca Leporello nell'aria del catalogo, nell'opera di Mozart?", r: 2065, m: 75000, u: "donne", x: "Solo in Spagna ne conta 1.003." },
  // https://en.wikipedia.org/wiki/Don_Giovanni · https://interlude.hk/little-list-don-giovanni-great-lover/
  { id: "1kfwgk5", c: "arte", v: 1, d: "Quanti «Do» acuti pieni cantò Pavarotti in una sola aria della «Figlia del reggimento»?", r: 9, m: 400, u: "Do acuti", x: "Dopo la serata al Metropolitan di New York nel 1972 lo chiamarono «il re dei Do»." },
  // https://en.wikipedia.org/wiki/Luciano_Pavarotti · https://www.classicfm.com/artists/luciano-pavarotti/pictures/pavarottis-greatest-moments-gallery-highlights/high-cs/
  { id: "9zemjj", c: "arte", v: 1, d: "Quante volte Elvis Presley rifece la canzone «Hound Dog» in studio nel 1956, finché non fu contento?", r: 31, m: 200, u: "registrazioni", x: "Alla fine scelse la numero 28 e disse: «Questa è quella giusta»." },
  // https://en.wikipedia.org/wiki/Hound_Dog_(song) · https://elvispresleymusic.com.au/pictures/1956-july-2.html
  { id: "1v0q44u", c: "arte", v: 1, d: "Quante sedute di posa, secondo il suo amico mercante Vollard, pretese Cézanne per fargli il ritratto del 1899?", r: 115, m: 400, u: "sedute", x: "Il ritratto restò incompiuto: sulla mano si vedono ancora due piccoli pezzi di tela nuda." },
  // https://en.wikipedia.org/wiki/Portrait_of_Ambroise_Vollard_(C%C3%A9zanne) · https://nationalartsprogram.org/node/22522
  { id: "d96g1x", c: "storia", v: 2, d: "Quanti marinai tornarono in Spagna a bordo della Victoria, l'unica nave a finire il primo giro del mondo di Magellano?", r: 18, m: 150, u: "marinai", x: "A bordo c'era anche il cronista Pigafetta, che raccontò il viaggio." },
  // https://en.wikipedia.org/wiki/Magellan%E2%80%93Elcano_circumnavigation · https://www.nationalgeographic.com/history/history-magazine/article/240-men-started-magellan-voyage-around-world-only-18-finished-it
  { id: "pxm3lr", c: "storia", v: 3, d: "Quanti corgi, come minimo, ha avuto in vita la regina Elisabetta II, dal 1952 fino alla morte?", r: 30, m: 150, u: "corgi", x: "Il primo, Susan, le fu regalato per i suoi 18 anni, nel 1944." },
  // https://en.wikipedia.org/wiki/Royal_corgis · https://www.countryfile.com/people/royals/queen-elizabeth-and-corgis-gallery
  { id: "1yc54kk", c: "storia", v: 2, d: "Quanti anni compiuti aveva Luigi XIV di Francia, il «Re Sole», quando diventò re alla morte di suo padre?", r: 4, m: 200, u: "anni", x: "Fu dichiarato maggiorenne solo nel 1651, quando di anni ne aveva 13." },
  // https://en.wikipedia.org/wiki/Louis_XIV · https://www.chateauversailles.fr/decouvrir/histoire/grands-personnages/louis-xiv
  { id: "e5vx16", c: "storia", v: 3, d: "Quanti elefanti sfilarono sul ponte di Brooklyn nel 1884, con il circo di Barnum?", r: 21, m: 1000, u: "elefanti", x: "Barnum voleva dimostrare che il ponte, aperto l'anno prima, era solido." },
  // https://en.wikipedia.org/wiki/Brooklyn_Bridge · https://laughingsquid.com/21-elephants-tested-brooklyn-bridge/
  { id: "axcyqz", c: "storia", v: 3, d: "Per quanti anni, in origine, la Torre Eiffel doveva restare in piedi prima di essere smontata?", r: 20, m: 400, u: "anni", x: "Si salvò perché serviva per la radiotelegrafia: diventò troppo utile." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://artsandculture.google.com/story/8-things-you-never-knew-about-the-eiffel-tower/1wUh9aeRGfNFJQ
  { id: "h6zx15", c: "storia", v: 2, d: "Quanti corvi, secondo la tradizione, devono sempre vivere alla Torre di Londra perché il regno non cada?", r: 6, m: 40, u: "corvi", x: "Di solito ne tengono qualcuno in più, di riserva." },
  // https://en.wikipedia.org/wiki/Ravens_of_the_Tower_of_London · https://www.historic-uk.com/HistoryMagazine/DestinationsUK/Tower-Ravens/
  { id: "1mdjcx9", c: "storia", v: 3, d: "Quanti bicchieri di Coca-Cola si vendevano in media al giorno nel primo anno, il 1886?", r: 9, m: 500, u: "bicchieri", x: "All'inizio un bicchiere costava cinque centesimi di dollaro." },
  // https://www.coca-colacompany.com/about-us/history/the-birth-of-a-refreshing-idea · https://www.ebsco.com/research-starters/history/pemberton-introduces-coca-cola
  { id: "tcjg2c", c: "corpo", v: 2, d: "Quante volte ha donato sangue e plasma l'australiano James Harrison, detto «l'uomo dal braccio d'oro»?", r: 1173, m: 7500, u: "volte", x: "Ha donato dai 18 agli 81 anni, e il suo plasma ha aiutato tantissimi neonati." },
  // https://www.lifeblood.com.au/news-and-stories/vital-reads/james-harrison-world-record-holder · https://www.nbcnews.com/news/world/prolific-blood-donor-saved-24-million-babies-dies-88-rcna194459
  { id: "nuuyqz", c: "corpo", v: 2, d: "Quante dita in tutto, tra mani e piedi, aveva il falegname indiano Devendra Suthar, record Guinness del 2014?", r: 28, m: 75, u: "dita", x: "Per lui le dita in più portano fortuna, ma quando lavora con seghe e martelli deve stare molto attento." },
  // https://www.guinnessworldrecords.com/world-records/most-fingers-and-toes-polydactylism-living-person · https://www.newsofbahrain.com/world/13593.html
  { id: "z1rjlw", c: "corpo", v: 2, d: "Quanti millimetri misurava il ciglio più lungo del mondo, quello della cinese You Jianxia nel 2021?", r: 205, m: 2000, u: "mm", x: "È un solo ciglio, sulla palpebra sinistra: nel 2016 misurava 124 mm, poi è cresciuto ancora." },
  // http://www.guinnessworldrecords.com/world-records/longest-eyelash · https://www.standardmedia.co.ke/business/entertainment/article/2001543629/meet-the-woman-with-the-worlds-longest-eyelash-at-205cm
  { id: "8q7sdm", c: "corpo", v: 2, d: "Per quanti minuti interi è rimasto in posizione di plank il ceco Josef Šálek nel suo record Guinness del 2023?", r: 578, m: 10000, u: "minuti", x: "Sono quasi 9 ore e 39 minuti: ha battuto il record precedente di 9 ore e 30 minuti." },
  // https://www.guinnessworldrecords.com/world-records/longest-time-in-an-abdominal-plank-position · https://uk.style.yahoo.com/watch-man-set-world-record-090300422.html
  { id: "983v48", c: "corpo", v: 2, d: "Quante maratone corse l'inglese Ben Smith nella sua impresa contro il bullismo, tra il 2015 e il 2016?", r: 401, m: 5000, u: "maratone", x: "Una al giorno: un infortunio lo fermò per qualche giorno, poi recuperò tutti i chilometri persi." },
  // https://athleticsweekly.com/?p=54164 · https://www.itv.com/news/2016-10-05/runner-on-last-of-his-401-marathons-in-401-days-challenge
  { id: "1q1nsxf", c: "corpo", v: 2, d: "Quanti millimetri misura dal ponte alla punta il naso più lungo mai misurato su una persona, quello di Mehmet Özyürek?", r: 88, m: 1000, u: "mm", x: "Misurato nel 2001, nel 2010 e nel 2021: in vent'anni non è cambiato di un millimetro." },
  // https://en.wikipedia.org/wiki/Mehmet_%C3%96zy%C3%BCrek · https://pubmed.ncbi.nlm.nih.gov/35994354/
  { id: "13lw61q", c: "corpo", v: 2, d: "Quanti tatuaggi aveva sul corpo Ötzi, l'uomo del ghiaccio trovato sulle Alpi, vissuto circa 5.000 anni fa?", r: 61, m: 300, u: "tatuaggi", x: "Sono righette e croci, soprattutto su schiena e gambe, vicino alle articolazioni." },
  // https://www.nationalgeographic.com/history/article/tzi-the-iceman-what-we-know-30-years-after-his-discovery · https://en.wikipedia.org/wiki/%C3%96tzi
  { id: "lbl5qc", c: "corpo", v: 3, d: "Per quante ore di fila ha abbracciato un albero la keniana Truphena Muthoni nel dicembre 2025, record Guinness?", r: 72, m: 750, u: "ore", x: "All'inizio del 2025 ne aveva fatte 48: un ghanese le soffiò il record con 50, e lei rispose così." },
  // https://www.guinnessworldrecords.com/world-records/118275-longest-time-to-hug-a-tree · https://www.the-star.co.ke/news/2026-01-26-guiness-recognises-truphenas-72-hour-record
  { id: "13emy7o", c: "corpo", v: 3, d: "Che numero di scarpe europeo portava, circa, Robert Wadlow, l'uomo più alto della storia?", r: 75, m: 500, u: "numero", x: "Secondo il sistema americano era un 37, contro il 12 di un uomo alto." },
  // https://en.wikipedia.org/wiki/Robert_Wadlow · https://www.guinnessworldrecords.com/world-records/largest-feet-ever
  { id: "539vby", c: "corpo", v: 2, d: "Quanti denti ha in bocca il malese Prathab Muniandy, record Guinness del 2023 per la bocca più piena?", r: 42, m: 150, u: "denti", x: "Un adulto di solito ne ha 32: lui se n'è accorto a un pranzo di famiglia nel 2021." },
  // https://www.guinnessworldrecords.com/world-records/most-teeth-in-a-mouth · https://www.thestar.com.my/news/nation/2026/03/18/malaysian-man-sets-guinness-world-record-for-most-teeth-in-mouth
  { id: "93x4su", c: "scienza", v: 3, d: "Quanti anni aveva Frank Epperson quando inventò per caso il ghiacciolo, lasciando fuori una bibita una notte d'inverno?", r: 11, m: 200, u: "anni", x: "Lo brevettò nel 1924, da adulto." },
  // https://en.wikipedia.org/wiki/Ice_pop · https://patents.google.com/patent/US1505592
  { id: "ugblp2", c: "scienza", v: 3, d: "In una stanza, quante persone servono perché sia più probabile che due di loro compiano gli anni lo stesso giorno?", r: 23, m: 400, u: "persone", x: "Con 70 persone la probabilità che due compiano gli anni insieme sale al 99,9%." },
  // https://en.wikipedia.org/wiki/Birthday_problem · https://math.hmc.edu/funfacts/?p=206
  { id: "1kawsf7", c: "animali", v: 2, d: "Quante vertebre ha nel collo una giraffa, il collo più lungo di tutti?", r: 7, m: 75, u: "vertebre", x: "Quante ne ha una persona: ogni osso della giraffa è però enorme." },
  // https://en.wikipedia.org/wiki/Cervical_vertebrae · https://www.nationalgeographic.com/science/article/how-giraffes-became-winners-by-a-neck
  { id: "1qs2av5", c: "natura", v: 1, d: "Quanti bulbi di fiori, circa, fioriscono ogni primavera nel parco di Keukenhof, in Olanda?", r: 7000000, m: 200000000, u: "bulbi", x: "Li piantano a mano 40 giardinieri, e il parco apre al pubblico soltanto per circa otto settimane." },
  // https://en.wikipedia.org/wiki/Keukenhof · https://keukenhof.nl/en/about-keukenhof/
  { id: "jongnv", c: "arte", v: 2, d: "Quanti anni aveva Mozart quando scrisse la sua prima sinfonia?", r: 8, m: 75, u: "anni", x: "La scrisse a Londra, nel 1764, durante una lunga tournée europea con la famiglia." },
  // https://en.wikipedia.org/wiki/Symphony_No._1_(Mozart) · https://www.lso.co.uk/news-and-stories/composer-guide/wolfgang-amadeus-mozart/
  { id: "1ftyxyy", c: "animali", v: 2, d: "A quanti metri di profondità si è immerso il pinguino imperatore, l'uccello che è sceso più in fondo di tutti?", r: 564, m: 15000, u: "metri", x: "Per un'immersione così profonda i pinguini imperatori possono restare sott'acqua oltre 20 minuti." },
  // https://www.guinnessworldrecords.com/world-records/deepest-dive-by-a-bird · https://en.wikipedia.org/wiki/Emperor_penguin
  { id: "11gg1ae", c: "animali", v: 2, d: "Quanti anni visse Bluey, il cane australiano considerato il più longevo mai verificato (anni compiuti)?", r: 29, m: 50, u: "anni", x: "Si dice che abbia lavorato circa 20 anni tra mucche e pecore." },
  // https://en.wikipedia.org/wiki/Bluey_(long-lived_dog) · https://www.sbs.com.au/news/article/bobi-lost-his-oldest-dog-ever-title-that-gives-a-chance-to-bluey-an-australian-cattle-dog/doro254b0
  { id: "1eow6u0", c: "record", v: 1, d: "Quante lettere ha l'alfabeto rotokas, usato in Papua Nuova Guinea e considerato il più corto del mondo?", r: 12, m: 150, u: "lettere", x: "Sono tutte lettere del nostro alfabeto, senza accenti: A, E, G, I, K, O, P, R, S, T, U e V." },
  // https://en.wikipedia.org/wiki/Rotokas_alphabet · https://onzetaal.nl/educatie/ik-zit-op-de/basisschool/taalrecords-waar-je-mond-van-openvalt/het-langste-en-kortste-alfabet
  { id: "hkslgh", c: "scienza", v: 2, d: "Quanti anni aveva Chester Greenwood quando inventò i paraorecchie, mentre pattinava sul ghiaccio nel Maine?", r: 15, m: 50, u: "anni", x: "Ottenne il brevetto a 18 anni e la sua fabbrica ne produsse a migliaia." },
  // https://en.wikipedia.org/wiki/Chester_Greenwood · https://lemelson.mit.edu/resources/chester-greenwood
  { id: "13d8o62", c: "natura", v: 3, d: "Quanti chili d'acqua pesa, circa, una nuvola cumulo grande come un cubo di un chilometro per lato?", r: 500000, m: 5000000, u: "chili", x: "Resta in aria perché le gocce sono minuscole e leggerissime, sostenute dall'aria che sale." },
  // https://www.usgs.gov/water-science-school/science/how-much-does-a-cloud-weigh · https://www.globe.gov/explore-science/scientists-blog/archived-posts/sciblog/index.html_p=121.html
  { id: "91ssgo", c: "corpo", v: 1, d: "Quanti watt consuma, circa, il cervello umano?", r: 20, m: 300, u: "watt", x: "Pesa il 2% del corpo ma usa circa un quinto dell'energia che consumiamo." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC2816633 · https://www.scientificamerican.com/article/could-brain-inspired-computers-run-on-the-same-amount-of-power-as-a-human-brain/
  { id: "jxv6on", c: "corpo", v: 2, d: "Quanti peli (follicoli) ha in tutto il corpo di una persona, circa?", r: 5000000, m: 40000000, u: "peli", x: "I follicoli si formano già prima della nascita, quando il corpo è ancora quello di un feto." },
  // https://my.clevelandclinic.org/health/body/body-hair · https://healthline.com/health/how-many-hairs-on-a-human-head
  { id: "wqjj7m", c: "animali", v: 2, d: "Quanti anni è vissuto Cookie, il cacatoo dello zoo di Brookfield, vicino a Chicago, famoso per la sua lunga vita?", r: 83, m: 250, u: "anni", x: "Aveva un anno quando arrivò allo zoo, nel 1934: era l'ultimo animale rimasto di quando aprì." },
  // https://en.wikipedia.org/wiki/Cookie_(cockatoo) · https://abc7chicago.com/post/cookie-an-83-year-old-cockatoo-at-brookfield-zoo-has-died/1489870/
  { id: "19cy5p5", c: "calcio", v: 3, d: "Quanti gol ha segnato da solo Archie Thompson in una sola partita internazionale, Australia-Samoa Americane del 2001?", r: 13, m: 75, u: "gol", x: "L'Australia vinse 31-0: è la vittoria più larga della storia delle nazionali." },
  // https://en.wikipedia.org/wiki/Australia_31%E2%80%930_American_Samoa · https://inside.fifa.com/en/news/the-story-behind-an-unlikely-world-record
  { id: "1hxjqfi", c: "spettacolo", v: 2, d: "Quanti anni aveva Tatum O'Neal quando vinse l'Oscar come miglior attrice non protagonista per «Paper Moon»?", r: 10, m: 200, u: "anni", x: "È ancora la più giovane persona ad aver vinto un Oscar competitivo, in gara con le adulte." },
  // https://en.wikipedia.org/wiki/Tatum_O%27Neal · https://www.guinnessworldrecords.com/world-records/69827-youngest-oscar-winner-for-best-supporting-actress
  { id: "3tozpy", c: "spazio", v: 3, d: "Quante persone in tutto hanno camminato sulla Luna?", r: 12, m: 150, u: "persone", x: "Sono state due per ogni missione di sbarco, tra il 1969 e il 1972; la terza restava in orbita." },
  // https://en.wikipedia.org/wiki/List_of_Apollo_astronauts · https://www.space.com/how-many-people-have-walked-on-the-moon
  { id: "1srr0zh", c: "record", v: 2, d: "Quanti centimetri era alto Robert Wadlow, l'uomo più alto di cui si hanno prove sicure, misurato nel 1940?", r: 272, m: 750, u: "cm", x: "Fu misurato il 27 giugno 1940: più alto di lui non è mai stato misurato nessuno con prove sicure." },
  // https://en.wikipedia.org/wiki/Robert_Wadlow · https://www.guinnessworldrecords.com/world-records/tallest-man-ever
  { id: "146duo3", c: "spazio", v: 1, d: "Quanti anni aveva John Glenn quando tornò nello spazio con lo Space Shuttle, nel 1998?", r: 77, m: 200, u: "anni", x: "Il suo primo volo, il primo di un americano in orbita, era stato più di 36 anni prima." },
  // https://en.wikipedia.org/wiki/John_Glenn · https://www.nasa.gov/people/john-glenn/
  { id: "1ps657l", c: "animali", v: 2, d: "Quanti volt di scossa può dare al massimo l'anguilla elettrica Electrophorus voltai, la più elettrica che si conosca?", r: 860, m: 20000, u: "volt", x: "Il suo nome onora Alessandro Volta, che inventò la pila." },
  // https://en.wikipedia.org/wiki/Electric_eel · https://sciences.ucf.edu/news/?p=25194
  { id: "19hhek9", c: "animali", v: 2, d: "Di quanti gradi circa può ruotare la testa un gufo, guardando da una spalla fin quasi all'altra?", r: 270, m: 1000, u: "gradi", x: "Ha gli occhi fissi nel cranio: non potendoli muovere, muove tutta la testa." },
  // https://en.wikipedia.org/wiki/Owl · https://www.nationalgeographic.com/animals/article/how-owls-twist-heads-almost-360-degrees
  { id: "oxofez", c: "animali", v: 1, d: "Quanti denti ha in bocca, circa, uno squalo bianco adulto?", r: 300, m: 4000, u: "denti", x: "Sono a punta e seghettati, e quando uno si stacca ne cresce subito un altro." },
  // https://en.wikipedia.org/wiki/Great_white_shark · https://www.nationalgeographic.com/animals/fish/facts/great-white-shark
  { id: "8vi39l", c: "sport", v: 1, d: "Quanti anni aveva Nadia Comăneci quando ottenne il primo 10 della storia nella ginnastica olimpica, nel 1976?", r: 14, m: 50, u: "anni", x: "Il tabellone non poteva scrivere 10,00 e mostrò 1,00: nessuno aveva previsto un punteggio perfetto." },
  // https://en.wikipedia.org/wiki/Nadia_Com%C4%83neci · https://www.history.com/this-day-in-history/nadia-comaneci-first-perfect-10-gymnastics-montreal-olympics
  { id: "1os02sn", c: "spettacolo", v: 3, d: "Quanti cani labrador diversi hanno recitato la parte di Marley nel film «Io & Marley»?", r: 22, m: 150, u: "cani", x: "Il film racconta 14 anni di vita del cane, da cucciolo a vecchio: per questo ne servivano tanti." },
  // https://en.wikipedia.org/wiki/Marley_%26_Me_(film) · https://www.ajc.com/entertainment/movies/jennifer-aniston-owen-wilson-and-clyde/9seJlQoP4Q3W2lRyF3QUbP
  { id: "gwq3mb", c: "spazio", v: 2, d: "L'elicottero Ingenuity doveva fare al massimo 5 voli su Marte: quanti ne ha fatti davvero?", r: 72, m: 3000, u: "voli", x: "Doveva durare 30 giorni: ha volato per quasi tre anni." },
  // https://en.wikipedia.org/wiki/Ingenuity_(helicopter) · https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/
  { id: "vofn6o", c: "spettacolo", v: 1, d: "Quanti giri di fila (fouettés) fa la ballerina nel celebre assolo del Cigno Nero ne «Il lago dei cigni»?", r: 32, m: 75, u: "giri", x: "La prima a farli fu Pierina Legnani nel 1893, nel balletto «Cenerentola»." },
  // https://simple.wikipedia.org/wiki/32_fouett%C3%A9s_en_tournant · https://www.brb.org.uk/stories/exploring-ballets-hardest-moves-the-32-fouettés-from-swan-lake
  { id: "1v77jp6", c: "spazio", v: 2, d: "Quante palline da golf ha colpito l'astronauta Alan Shepard sulla Luna, durante la missione Apollo 14 del 1971?", r: 2, m: 75, u: "palline", x: "La seconda, disse, andò «per miglia e miglia»: in realtà fece molta meno strada." },
  // https://en.wikipedia.org/wiki/Alan_Shepard · https://www.space.com/17465-apollo-14-facts.html
  { id: "17pxqeo", c: "animali", v: 3, d: "Per quanti mesi ha vegliato le sue uova una femmina di polpo di profondità osservata dai ricercatori nel Pacifico?", r: 53, m: 150, u: "mesi", x: "Stava a circa 1.400 metri sott'acqua, a circa 3 gradi: il freddo rallenta tutto, anche lo sviluppo dei piccoli." },
  // https://en.wikipedia.org/wiki/Graneledone_boreopacifica · https://www.nationalgeographic.com/science/article/octopus-cares-for-her-eggs-for-53-months-then-dies
  { id: "17l69w2", c: "corpo", v: 3, d: "Secondo i registri di un monastero russo del 1700, quanti figli avrebbe avuto la madre più prolifica di sempre?", r: 69, m: 300, u: "figli", x: "Secondo il racconto i parti furono 27: 16 volte gemelli, 7 volte tre gemelli e 4 volte quattro. Ma è un record tramandato, mai verificato." },
  // https://en.wikipedia.org/wiki/Valentina_Vassilyeva · https://www.guinnessworldrecords.com/world-records/most-prolific-mother-ever
  { id: "10ylxvy", c: "cibo", v: 2, d: "Circa quanti anni fa fu cucinata in Cina la ciotola di noodles più antica mai trovata?", r: 4000, m: 100000, u: "anni", x: "La ciotola era capovolta e sigillata, sepolta sotto circa tre metri di sedimenti." },
  // https://www.nationalgeographic.com/history/article/4-000-year-old-noodles-found-in-china · https://www.guinnessworldrecords.com/world-records/oldest-bowl-of-noodles
  { id: "b80jrk", c: "animali", v: 1, d: "A quanti metri di profondità è sceso lo zifio di Cuvier, la balena che si immerge più giù di tutte, nel suo record?", r: 2992, m: 15000, u: "metri", x: "Nello stesso studio l'immersione più lunga è durata 137 minuti e mezzo, senza risalire a respirare." },
  // https://en.wikipedia.org/wiki/Cuvier%27s_beaked_whale · https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0092633
  { id: "vb20fs", c: "record", v: 3, d: "Per quanti anni di fila ha avuto il singhiozzo Charles Osborne, agricoltore americano, record Guinness (1922-1990)?", r: 68, m: 400, u: "anni", x: "Si stima che abbia fatto oltre 430 milioni di singhiozzi in tutta la vita." },
  // https://en.wikipedia.org/wiki/Charles_Osborne_(hiccups) · https://www.guinnessworldrecords.com/news/2023/7/extreme-measures-person-with-68-year-attack-of-hiccups-took-to-try-and-stop-them-754877
  { id: "vdbbky", c: "spazio", v: 1, d: "Quante galassie, circa, si vedono in un minuscolo pezzo di cielo ripreso da Hubble, il «Campo Ultra Profondo»?", r: 10000, m: 300000, u: "galassie", x: "Quel pezzetto di cielo è largo appena un decimo del diametro della Luna piena." },
  // https://svs.gsfc.nasa.gov/30946 · https://www.esa.int/ESA_Multimedia/Images/2006/09/The_Hubble_ultra-deep_field
  { id: "296ntd", c: "spazio", v: 3, d: "Due astronauti partirono nel 2024 per restare nello spazio circa 8 giorni: dopo quanti giorni sono tornati?", r: 286, m: 3000, u: "giorni", x: "Suni Williams e Butch Wilmore: la loro navicella ebbe dei guasti e tornarono con un altro passaggio." },
  // https://www.cbsnews.com/news/crew-9-astronauts-return-earth · https://www.scientificamerican.com/article/after-286-days-in-space-nasa-astronauts-return-to-earth-with-a-splash/
  { id: "rb7jg0", c: "scienza", v: 2, d: "Quante mescolate a incastro (le due metà fatte scorrere insieme) servono per mescolare bene un mazzo da 52 carte?", r: 7, m: 300, u: "mescolate", x: "Mescolando solo a mazzetti, invece, ne servirebbero circa 2.500." },
  // https://en.wikipedia.org/wiki/Gilbert%E2%80%93Shannon%E2%80%93Reeds_model · https://math.hmc.edu/funfacts/seven-shuffles/
  { id: "dq721s", c: "animali", v: 2, d: "Quanti centimetri di diametro misura l'occhio di un calamaro gigante, uno dei più grandi occhi del mondo animale?", r: 27, m: 200, u: "centimetri", x: "La sola pupilla è larga 9 centimetri." },
  // https://en.wikipedia.org/wiki/Giant_squid · https://www.guinnessworldrecords.com/world-records/70673-largest-eye
  { id: "fsdyqq", c: "animali", v: 2, d: "Quanti secondi è rimasto in volo il pesce volante del record filmato in Giappone nel 2008?", r: 45, m: 2000, u: "secondi", x: "Il record precedente era di 42 secondi. Una planata normale copre invece circa 50 metri." },
  // https://en.wikipedia.org/wiki/Flying_fish · https://www.guinnessworldrecords.com/world-records/498196-longest-flight-by-a-flyingfish-duration
  { id: "nalsh0", c: "animali", v: 2, d: "Quante uova al giorno può deporre, circa, una regina delle api nel pieno della stagione?", r: 2000, m: 60000, u: "uova", x: "In un solo giorno può deporre più uova del suo stesso peso." },
  // https://en.wikipedia.org/wiki/Honey_bee · https://extension.psu.edu/an-introduction-to-queen-honey-bee-development
  { id: "15x9jz9", c: "animali", v: 3, d: "Quanti metri può arrivare a misurare in larghezza la ragnatela del ragno corteccia di Darwin sopra un fiume?", r: 25, m: 200, u: "metri", x: "È lunga quanto due autobus in fila: il ragno tesse le ragnatele più grandi tra quelle di un singolo ragno." },
  // https://en.wikipedia.org/wiki/Darwin%27s_bark_spider · https://www.nationalgeographic.com/animals/article/100917-darwins-bark-spider-new-species-spider-webs-madagascar-science-pictures-strongest
  { id: "m73dox", c: "natura", v: 2, d: "Quanti metri di neve, circa, caddero in un solo inverno sul Monte Baker, negli USA, record mondiale?", r: 29, m: 500, u: "metri", x: "Era l'inverno 1998-99; il record è stato controllato dall'ente meteo degli Stati Uniti." },
  // https://archive.seattletimes.com/archive/19990803/2975327/snowfall-breaks-record----mt-baker-topped-out-at-95-feet · https://www.mtbaker.us/snow-report/snowfall-statistics
  { id: "rl1jte", c: "animali", v: 2, d: "Quanti grammi pesava la femmina di wētā gigante che detiene il record di insetto adulto più pesante mai pesato?", r: 71, m: 2000, u: "grammi", x: "Era piena di uova: di solito questi grilloni pesano meno della metà." },
  // http://www.guinnessworldrecords.com/world-records/heaviest-insect · https://predatorfreenz.org/?p=9681
  { id: "5arvgu", c: "animali", v: 2, d: "Quanti centimetri è lungo, zampe stese, lo stecco del Borneo che nel 2008 era l'insetto più lungo del mondo?", r: 57, m: 300, u: "cm", x: "Un abitante lo regalò a uno studioso nel 1989, ma restò senza nome scientifico fino al 2008." },
  // https://en.wikipedia.org/wiki/Phobaeticus_chani · https://www.guinnessworldrecords.com/world-records/84831-longest-insect
  { id: "5f0ij3", c: "animali", v: 2, d: "Quanti centimetri era lunga Medusa, il pitone reticolato più lungo mai tenuto in cattività, misurato nel 2011?", r: 767, m: 5000, u: "centimetri", x: "Mangiava conigli, maiali e perfino cervi, ma solo un pasto ogni due settimane circa." },
  // https://www.guinnessworldrecords.com/world-records/longest-snake-ever-captivity · https://reptilesmagazine.com/reticulated-python-from-kansas-city-mo-is-worlds-longest-snake/
  { id: "o3c4je", c: "animali", v: 2, d: "Quanti km/h ha toccato, seguito da un aereo in Texas nel 2009, il pipistrello dalla coda libera, il più veloce?", r: 160, m: 6000, u: "km/h", x: "Di solito però vola molto più piano: in media circa 20 km/h." },
  // https://www.guinnessworldrecords.com/world-records/549644-fastest-bat · https://en.wikipedia.org/wiki/Mexican_free-tailed_bat
  { id: "ptffk4", c: "animali", v: 2, d: "Quanti chili pesava il pesce gatto gigante del Mekong catturato in Thailandia nel 2005, il più grosso mai registrato lì?", r: 293, m: 2500, u: "chili", x: "Era lungo 2,7 metri, grosso come un orso grizzly: una delle specie di pesci gatto più minacciate al mondo." },
  // https://news.mongabay.com/2005/06/646-pound-catfish-believed-to-be-worlds-largest-fish/ · https://www.nationalgeographic.com/news/2005/6/giant-catfish-may-be-worlds-largest-freshwater-fish/
  { id: "eqyd6m", c: "spettacolo", v: 2, d: "Quante volte si è sposata l'attrice Elizabeth Taylor, contando due volte le nozze con Richard Burton?", r: 8, m: 75, u: "matrimoni", x: "Ebbe sette mariti in tutto: con Richard Burton si sposò due volte." },
  // https://en.wikipedia.org/wiki/Elizabeth_Taylor · https://www.biography.com/actors/elizabeth-taylor
  { id: "e97hu", c: "cibo", v: 1, d: "Circa quanti litri di latte servono per fare un solo chilo di Pule, il formaggio d'asina serbo?", r: 25, m: 200, u: "litri", x: "È fatto per il 60% di latte d'asina e per il 40% di latte di capra." },
  // https://en.wikipedia.org/wiki/Pule_cheese · https://news.cgtn.com/news/2019-06-29/-Wonder-of-nature-Serbia-s-ultra-expensive-donkey-cheese-HUGzhL5i2k/index.html
  { id: "k6b4rb", c: "storia", v: 3, d: "Quanti giorni ebbe il mese di febbraio nel 1712 in Svezia, un anno davvero fuori dal comune?", r: 30, m: 50, u: "giorni", x: "La Svezia tornò al calendario giuliano aggiungendo un secondo giorno bisestile: nacque il 30 febbraio." },
  // https://en.wikipedia.org/wiki/30_February · https://www.timeanddate.com/date/february-30.html
  { id: "c7dp9h", c: "storia", v: 3, d: "Quanti anni ci mise il giapponese Shizo Kanakuri a finire la maratona olimpica di Stoccolma, iniziata nel 1912?", r: 54, m: 300, u: "anni", x: "Si era ritirato senza dirlo a nessuno: nel 1967 la TV svedese lo invitò a tagliare il traguardo e lui ce la fece." },
  // https://en.wikipedia.org/wiki/Shizo_Kanakuri · https://www.guinnessworldrecords.com/world-records/585341-longest-time-to-complete-a-marathon
  { id: "12ayuwz", c: "spettacolo", v: 2, d: "Quante comparse, circa, furono usate per la scena del funerale nel film «Gandhi» del 1982, record per un film?", r: 300000, m: 5000000, u: "comparse", x: "La scena dura appena due minuti e fu girata in una sola mattina con undici troupe di operatori." },
  // https://en.wikipedia.org/wiki/Gandhi_(film) · http://www.guinnessworldrecords.com/world-records/69811-most-film-extras
  { id: "1mgg8hj", c: "calcio", v: 3, d: "Quanti gol segnò l'AS Adema contro la SO l'Emyrne in una partita del 2002 in Madagascar, record mondiale?", r: 149, m: 3000, u: "gol", x: "Erano tutti autogol: la squadra avversaria perse apposta, per protesta contro l'arbitro di una partita precedente." },
  // https://en.wikipedia.org/wiki/AS_Adema_149%E2%80%930_SO_l%27Emyrne · http://www.guinnessworldrecords.com/world-records/110280-most-own-goals-scored-in-a-football-soccer-match-by-a-team
  { id: "u35c58", c: "record", v: 1, d: "Quante persone presero parte nel 2016 alla più grande battaglia di palle di neve all'aperto, a Saskatoon in Canada?", r: 7681, m: 200000, u: "persone", x: "Il record precedente era di Seattle, con 5.834 partecipanti." },
  // https://www.guinnessworldrecords.com/world-records/largest-snowball-fight · https://globalnews.ca/news/2610839/saskatoon-officially-sets-snowball-fight-record
  { id: "v7ibuv", c: "spettacolo", v: 3, d: "Quanti ciak fece fare Charlie Chaplin per rigirare la scena dell'incontro con la fioraia cieca in «Luci della città»?", r: 342, m: 10000, u: "ciak", x: "Guinness lo registra come il maggior numero di ripetizioni di una singola scena in un film." },
  // https://www.openculture.com/2013/11/charlie-chaplin-342-takes-city-lights.html · https://www.tcm.com/articles/374152/trivia-city-lights-trivia-and-fun-facts-about-city-lights
  { id: "1lcw63g", c: "cibo", v: 3, d: "Quanti chili pesava la zucca più pesante del mondo nel 2021, coltivata dall'italiano Stefano Cutrupi?", r: 1226, m: 20000, u: "chili", x: "Dopo la raccolta le zucche perdono peso: pesata di nuovo in Germania, ne aveva già persi circa 8,5 chili." },
  // https://www.guinnessworldrecords.com/news/2021/10/monster-pumpkin-heavier-than-a-small-car-breaks-world-record-680783 · https://hortidaily.com/article/9359456/the-largest-pumpkin-in-the-world-comes-from-italy-and-weighs-over-1200-kg
  { id: "1rpd31j", c: "cibo", v: 2, d: "Quanti grammi pesava il limone più pesante mai coltivato, cresciuto in Israele e misurato nel 2003?", r: 5265, m: 20000, u: "grammi", x: "Era alto 35 cm e largo 74 cm di circonferenza: batté il vecchio record del 1983, un limone da 3,88 kg." },
  // https://www.guinnessworldrecords.com/world-records/heaviest-lemon · https://www.freshplaza.com/article/9512423/israeli-farmer-grows-world-s-heaviest-lemon/
  { id: "8ui5mn", c: "natura", v: 3, d: "Quanti chilometri era lungo il fulmine più lungo mai misurato, comparso nel 2017 dal Texas verso Kansas City?", r: 829, m: 10000, u: "chilometri", x: "Nessuno se ne accorse sul momento: fu scoperto solo anni dopo, riguardando i dati dei satelliti." },
  // https://wmo.int/news/media-centre/wmo-certifies-megaflash-lightning-record-usa · https://www.dawn.com/news/1927939
  { id: "10zu9v5", c: "cibo", v: 2, d: "Quanti grammi pesava la fragola più pesante mai coltivata, cresciuta in Israele e pesata nel 2021?", r: 289, m: 2000, u: "grammi", x: "Era lunga circa 18 cm: nacque da più fragole fuse insieme e maturò piano per oltre 45 giorni in un periodo freddo." },
  // https://www.guinnessworldrecords.com/news/2022/2/worlds-heaviest-strawberry-grown-in-israel-breaks-record-692512 · https://www.fox5atlanta.com/news/worlds-heaviest-strawberry-officially-gets-title-from-guinness
  { id: "bflgl3", c: "record", v: 2, d: "Quanti cucchiai ha tenuto attaccati al corpo l'iraniano Abolfazl Saber Mokhtari nel suo record del 2025?", r: 96, m: 1500, u: "cucchiai", x: "Aveva già battuto il record due volte, nel 2021 e nel 2023: dice di riuscire ad attaccare alla pelle qualsiasi oggetto." },
  // http://www.guinnessworldrecords.com/news/2025/5/man-balances-96-spoons-on-body-to-break-own-record-i-can-stick-any-object-to-my-skin · https://www.geo.tv/latest/605731-iranian-man-breaks-his-own-guinness-record-by-balancing-96-spoons-on-body
  { id: "decs7a", c: "animali", v: 2, d: "Quanti centimetri misuravano da una punta all'altra le orecchie del coniglio Nipper's Geronimo, record del 2003?", r: 79, m: 600, u: "centimetri", x: "Era un coniglio ariete inglese, razza dalle orecchie lunghe e penzoloni; ogni orecchio era largo 18,4 cm nel punto più largo." },
  // https://www.guinnessworldrecords.com/world-records/longest-ears-on-a-rabbit · https://rexlondon.com/blog/record-breaking-easter-rabbits
  { id: "4mwh4p", c: "animali", v: 2, d: "In quanti secondi, circa, la tartaruga Bertie ha percorso poco più di 5 metri nel suo record del 2014?", r: 20, m: 400, u: "secondi", x: "Batté un record che resisteva dal 1977 (43,7 secondi): Bertie andava a circa 1 km all'ora." },
  // http://www.guinnessworldrecords.com/world-records/77951-fastest-tortoise · https://www.thenewsminute.com/article/meet-bertie-guinness-record-holder-fastest-tortoise-world-34255
  { id: "zxt3nc", c: "animali", v: 1, d: "Quanti centimetri, arrotondati, era alto Big Jake, il cavallo più alto del mondo, misurato nel 2010?", r: 210, m: 600, u: "centimetri", x: "Da puledro pesava già circa 110 kg, molto più di un cucciolo normale della sua razza, il belga." },
  // https://www.guinnessworldrecords.com/news/2018/01/on-this-day-in-2010-big-jake-the-worlds-tallest-horse-is-measured-510242 · https://en.wikipedia.org/wiki/Big_Jake_(horse)
  { id: "173veiy", c: "animali", v: 1, d: "Quanti centimetri, arrotondati, era alto fino alle spalle Zeus, il cane più alto mai misurato, un alano del 2011?", r: 112, m: 200, u: "centimetri", x: "Era dolcissimo con le persone, ma si spaventava facilmente: un gigante gentile." },
  // https://www.guinnessworldrecords.com/records/icons/zeus-the-tallest-dog · https://en.wikipedia.org/wiki/Zeus_(dog,_born_2008)
  { id: "6uzs1m", c: "record", v: 3, d: "Quanti giocattoli da bagno (paperelle, rane, tartarughe e castori) finirono in mare da una nave in tempesta nel 1992?", r: 28800, m: 400000, u: "giocattoli", x: "Hanno galleggiato per oltre 27.000 km, fino alla Scozia e alle Hawaii: gli scienziati li hanno usati per studiare le correnti." },
  // https://www.guinnessworldrecords.com/world-records/498037-most-bath-toys-lost-at-sea · https://en.wikipedia.org/wiki/Friendly_Floatees
  { id: "1do3h05", c: "animali", v: 1, d: "Quanti trucchi hanno fatto in un solo minuto i due border collie Wish e Halo nel record di dicembre 2020?", r: 28, m: 600, u: "trucchi", x: "Wish ha anche il record di strisciata di 5 metri più veloce per un cane: 2,175 secondi." },
  // https://www.guinnessworldrecords.com/news/2021/1/meet-the-talented-pups-who-achieved-the-most-tricks-in-a-minute-645720 · https://patch.com/california/lamesa/28-dog-tricks-1-minute-new-guinness-world-record-watch
  { id: "1yld8wh", c: "calcio", v: 2, d: "Quante partite di fila vinse al massimo l'Inter in Serie A, nel record tra 2006 e 2007?", r: 17, m: 200, u: "vittorie", x: "Fu la stagione in cui l'Inter perse una sola partita in tutto il campionato." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy
  { id: "u40rh7", c: "calcio", v: 2, d: "Quante partite perse il Benevento nel suo primo campionato di Serie A, 2017-18?", r: 29, m: 100, u: "sconfitte", x: "Su 38 giornate: è il record di sconfitte in un campionato di Serie A." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy
  { id: "ujyw6e", c: "calcio", v: 2, d: "Quanti gol segnò il Grande Torino nella Serie A 1947-48, record di sempre?", r: 125, m: 500, u: "gol", x: "Fu un campionato extralarge, con ben 21 squadre." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy
  { id: "ar6ewi", c: "calcio", v: 2, d: "Qual è il record di vittorie di fila in casa in Serie A, fatto dalla Juventus tra 2015 e 2017?", r: 33, m: 200, u: "vittorie", x: "In quel periodo strappare anche solo un punto allo Stadium era un'impresa." },
  // https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy · https://www.calciomercato.com/notizie/dai-36-gol-di-higuain-alle-647-presenze-di-maldini-tutti-i-recor/751118
  { id: "14qo5dz", c: "calcio", v: 3, d: "Quanti cartellini rossi ha preso il difensore Paolo Montero in tutta la sua carriera in Serie A?", r: 16, m: 200, u: "rossi", x: "Li ha collezionati tra Atalanta e Juventus: è il record del campionato." },
  // https://www.guinnessworldrecords.com/world-records/478143-most-red-cards-received-by-a-player-in-serie-a · https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy
  { id: "100d1x8", c: "calcio", v: 2, d: "Quanti pareggi fece il Mantova nella Serie A 1966-67, su 34 partite?", r: 22, m: 100, u: "pareggi", x: "Chiuse nono, pur avendo segnato meno gol di quanti ne aveva presi." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://rsssf.org/tablesi/ital67.html
  { id: "kqhheh", c: "calcio", v: 2, d: "Quanti autogol ha fatto in Serie A Riccardo Ferri, storico difensore dell'Inter?", r: 8, m: 100, u: "autogol", x: "Condivide il primato con Franco Baresi, che però giocò molte più partite." },
  // https://www.goal.com/it/notizie/riccardo-ferri-il-roccioso-stopper-di-inter-e-nazionale-con-il-record-di-autogoal-in-serie-a/6t61s4ijg7831egr7f0zok5yv · https://calciodangolo.com/classifica-giocatori-piu-autogol-storia-serie-a/
  { id: "1ew9czk", c: "calcio", v: 2, d: "Quanti gol segnò l'Italia nella sua vittoria contro l'Egitto alle Olimpiadi del 1928?", r: 11, m: 50, u: "gol", x: "Era la finale per il terzo posto ad Amsterdam, e l'Egitto ne fece comunque tre." },
  // https://en.wikipedia.org/wiki/Italy_national_football_team_records_and_statistics · https://rsssf.org/tableso/ol1928f.html
  { id: "w12dl2", c: "calcio", v: 2, d: "Quante presenze ha Gigi Buffon con la Nazionale italiana, in tutta la carriera?", r: 176, m: 1000, u: "presenze", x: "Le ha messe insieme in più di vent'anni, dal 1997 al 2018." },
  // https://figc.it/en/national-teams/news/buffon-appointed-as-national-team-delegation-head-1 · https://rsssf.org/miscellaneous/ital-recintlp.html
  { id: "13ozj4l", c: "calcio", v: 2, d: "Per quanti minuti di fila la Nazionale italiana non ha preso gol, nel record chiuso a Euro 2021?", r: 1168, m: 10000, u: "minuti", x: "Superò il vecchio primato di Dino Zoff, che risaliva agli anni Settanta." },
  // https://sport.sky.it/calcio/europei/2021/06/27/italia-austria-donnarumma-record-zoff-battuto · https://inside.fifa.com/news/five-factors-behind-italys-record-run
  { id: "p2348l", c: "calcio", v: 2, d: "Quanti gol ha segnato Silvio Piola in una sola partita di Serie A, il suo record nel 1933?", r: 6, m: 50, u: "gol", x: "Anche Omar Sívori riuscì nella stessa impresa, contro l'Inter nel 1961." },
  // https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy · https://calciodangolo.com/top-11-principali-record-primati-curiosi-serie-a/
  { id: "10crms8", c: "calcio", v: 2, d: "Per quanti minuti di fila Sebastiano Rossi, portiere del Milan, non prese gol in Serie A nel 1993-94?", r: 929, m: 10000, u: "minuti", x: "Superò un record di Dino Zoff che resisteva da vent'anni." },
  // https://sport.sky.it/calcio/serie-a/serie-a-portieri-imbattibilita-minuti · https://www.ilpost.it/2016/03/12/record-serie-a/
  { id: "1mzs8h4", c: "calcio", v: 2, d: "Quanti rigori parò Samir Handanovic in una sola Serie A, con l'Udinese nel 2010-11?", r: 6, m: 100, u: "rigori", x: "In tutta la carriera in Serie A ne ha fermati più di venti, un record." },
  // https://sport.sky.it/calcio/serie-a/portieri-serie-a-rigori-parati · https://calciodangolo.com/top-11-principali-record-primati-curiosi-serie-a/
  { id: "egpxcr", c: "calcio", v: 3, d: "Quanti gol fece l'Australia alle Samoa Americane in una sola partita, nel 2001?", r: 31, m: 200, u: "gol", x: "Il tabellone dello stadio ne segnava addirittura uno in più: fu corretto dopo il riconteggio." },
  // https://en.wikipedia.org/wiki/Australia_31%E2%80%930_American_Samoa · https://inside.fifa.com/news/the-story-behind-an-unlikely-world-record
  { id: "wcl3mz", c: "calcio", v: 2, d: "Quanti gol segnò Oleg Salenko, russo, in una sola partita contro il Camerun ai Mondiali 1994?", r: 5, m: 50, u: "gol", x: "Nessuno ne ha mai fatti di più in una partita dei Mondiali." },
  // https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_records_and_statistics · https://www.guinnessworldrecords.com/world-records/81369-most-football-soccer-fifa-world-cup-goals-scored-in-a-single-match-by-an-indivi
  { id: "6mdxzo", c: "calcio", v: 3, d: "Quanti anni aveva il portiere egiziano El-Hadary quando giocò ai Mondiali 2018?", r: 45, m: 200, u: "anni", x: "È il giocatore più anziano mai sceso in campo ai Mondiali." },
  // https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_records_and_statistics · https://www.guinnessworldrecords.com/news/2026/6/the-fifa-world-cup-in-22-records-most-goals-most-wins-and-the-players-who-made-history
  { id: "bz4ssw", c: "calcio", v: 2, d: "Dopo circa quanti secondi Hakan Şükür segnò il gol più veloce della storia dei Mondiali, nel 2002?", r: 11, m: 200, u: "secondi", x: "Lo fece contro la Corea del Sud, padrona di casa, nella finale per il terzo posto." },
  // https://www.guinnessworldrecords.com/world-records/fastest-goal-in-a-football-soccer-fifa-world-cup-match · https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_records_and_statistics
  { id: "ub55za", c: "calcio", v: 2, d: "Dopo circa quanti secondi Makaay segnò il gol più veloce nella storia della Champions League?", r: 10, m: 200, u: "secondi", x: "Lo segnò col Bayern contro il Real Madrid, nel 2007." },
  // https://www.uefa.com/uefachampionsleague/news/0237-0e966468be2a-209986d8dffd-1000--fastest-champions-league-goals · https://www.guinnessworldrecords.com/world-records/fastest-champions-league-goal
  { id: "na0tto", c: "calcio", v: 2, d: "Quanti gol si videro in Borussia Dortmund-Legia Varsavia del 2016, record di gol in Champions?", r: 12, m: 50, u: "gol", x: "Il Legia, travolto, era persino passato in vantaggio per primo." },
  // https://www.uefa.com/uefachampionsleague/news/0260-1021cc6d9d98-cc85e1059147-1000--highest-scoring-champions-league-games/ · https://www.skysports.com/football/news/11945/10668271/borussia-dortmund-8-4-legia-warsaw-german-side-secure-record-win
  { id: "1bhyt3u", c: "calcio", v: 2, d: "Quanti gol segnò Cristiano Ronaldo nella sola Champions League 2013-14, record ancora in piedi?", r: 17, m: 200, u: "gol", x: "Vinse la classifica marcatori per il secondo anno di fila." },
  // https://www.uefa.com/uefachampionsleague/news/0252-0cdc68c5ee7f-854c7d82fcc8-1000--record-breaking-ronaldo-takes-scoring-honours · https://www.guinnessworldrecords.com/world-records/79341-most-goals-in-a-uefa-champions-league-season-by-an-individual
  { id: "a48z6z", c: "calcio", v: 3, d: "Fino all'estate 2026, quante finali di Coppa dei Campioni o Champions ha perso la Juventus?", r: 7, m: 100, u: "finali", x: "Nessun'altra squadra ne ha perse così tante." },
  // https://thescore.com/news/1311849 · https://en.wikipedia.org/wiki/List_of_UEFA_Champions_League_records_and_statistics
  { id: "10ygd7w", c: "calcio", v: 3, d: "Nel 2015 i bookmaker davano il Leicester campione d'Inghilterra a quanti contro 1?", r: 5000, m: 100000, u: "a 1", x: "Un solo allibratore, Coral, disse di averci rimesso circa 4 milioni di sterline." },
  // https://www.skysports.com/football/news/11712/10261535/premier-league-2015-16-how-the-odds-changed-as-leicester-claimed-the-title · https://www.euronews.com/2016/05/01/against-all-odds-leicester-city-create-biggest-ever-betting-shock
  { id: "1u995eh", c: "calcio", v: 3, d: "In Coppa di Scozia nel 1885, quanti gol rifilò l'Arbroath al Bon Accord in una sola partita?", r: 36, m: 200, u: "gol", x: "L'arbitro ne annullò pure alcuni, e poi disse di essersene pentito." },
  // https://en.wikipedia.org/wiki/Arbroath_36%E2%80%930_Bon_Accord · https://arbroathfc.co.uk/36-0
  { id: "16f8sta", c: "calcio", v: 3, d: "Quanti gol ha segnato Antonio Di Natale in Serie A, in tutta la carriera?", r: 209, m: 2000, u: "gol", x: "Fu capocannoniere della Serie A due anni di fila, nel 2010 e nel 2011, con l'Udinese." },
  // https://it.wikipedia.org/wiki/Classifica_dei_marcatori_della_Serie_A · https://rsssf.org/tablesi/italtops-allt.html
  { id: "10in8wu", c: "calcio", v: 2, d: "Quante partite di Serie A ha giocato in carriera l'attaccante Fabio Quagliarella?", r: 556, m: 2000, u: "partite", x: "Ha segnato 182 gol in Serie A." },
  // https://it.wikipedia.org/wiki/Classifica_dei_marcatori_della_Serie_A · https://rsssf.org/tablesi/italtops-allt.html
  { id: "1u0cdq8", c: "calcio", v: 3, d: "In Bundesliga, entrato dalla panchina, in quanti minuti circa Lewandowski segnò cinque gol nel 2015?", r: 9, m: 100, u: "minuti", x: "Il Bayern stava perdendo quando entrò, a inizio secondo tempo, contro il Wolfsburg." },
  // https://uefa.com/uefachampionsleague/news/0253-0d804e4ec27a-381de5b16e26-1000--five-for-bayern-s-lewandowski-records-reaction · https://en.wikipedia.org/wiki/Robert_Lewandowski
  { id: "1hkhiux", c: "calcio", v: 3, d: "Quanti gol furono segnati solo nei supplementari di Italia-Germania 4-3 del 1970?", r: 5, m: 30, u: "gol", x: "All'Azteca c'erano oltre 100.000 persone, e il gol decisivo lo segnò Gianni Rivera." },
  // https://inside.fifa.com/news/joy-and-pain-as-rivera-settles-game-of-the-century-2833346 · https://en.wikipedia.org/wiki/Italy_v_West_Germany_(1970_FIFA_World_Cup)
  { id: "pj8oks", c: "calcio", v: 2, d: "Quanti anni aveva il portiere Marco Ballotta nella sua ultima partita di Serie A?", r: 44, m: 150, u: "anni", x: "Era il 2008, con la Lazio: nessuno più vecchio di lui ha giocato in Serie A." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://en.wikipedia.org/wiki/Marco_Ballotta
  { id: "z7y03s", c: "calcio", v: 3, d: "Quanti gol ha segnato Alessandro Costacurta nelle sue 458 partite di Serie A col Milan?", r: 3, m: 100, u: "gol", x: "L'ultimo lo segnò su rigore, a 41 anni, contro l'Udinese." },
  // https://it.wikipedia.org/wiki/Alessandro_Costacurta · https://www.acmilan.com/it/club/legends/players/costacurta
  { id: "yxe84w", c: "calcio", v: 2, d: "Quanti gol subì il Crotone nella Serie A 2020-21, record negativo di sempre?", r: 92, m: 500, u: "gol", x: "Il record precedente era del Casale 1933-34, con uno in meno." },
  // https://sport.sky.it/calcio/serie-a/gol-subiti-serie-a-singola-stagione-classifica · https://en.wikipedia.org/wiki/2020%E2%80%9321_F.C._Crotone_season
  { id: "1mh9qx0", c: "calcio", v: 2, d: "Quanti cartellini rossi prese Gabriel Paletta col Milan nella sola Serie A 2016-17?", r: 5, m: 50, u: "rossi", x: "Eguagliò il primato di Luigi Apolloni, che resisteva dal 2001." },
  // https://www.guinnessworldrecords.com/world-records/478162-most-red-cards-received-in-a-single-serie-a-season · https://sport.sky.it/calcio/serie-a/record-serie-a
  { id: "iiny2g", c: "calcio", v: 2, d: "Quante ammonizioni ha preso Daniele Conti nella sua carriera in Serie A?", r: 140, m: 1000, u: "gialli", x: "È il figlio di Bruno Conti, e divide il primato con Giampiero Pinzi." },
  // https://it.wikipedia.org/wiki/Daniele_Conti · https://www.goal.com/it/notizie/un-amore-giallo-giampiero-pinzi-piu-ammonito-storia-serie-a/blt84f2d42e7c186728
  { id: "ux1pat", c: "calcio", v: 2, d: "Quante triplette ha segnato in Serie A lo svedese Gunnar Nordahl, record di sempre?", r: 17, m: 200, u: "triplette", x: "Le fece tutte con la maglia del Milan, e fu capocannoniere cinque volte." },
  // https://it.wikipedia.org/wiki/Gunnar_Nordahl · https://sport.sky.it/calcio/serie-a/giocatori-serie-a-triplette
  { id: "j23bwh", c: "calcio", v: 2, d: "Quante finali di Coppa dei Campioni o Champions ha giocato Paolo Maldini in carriera?", r: 8, m: 100, u: "finali", x: "Nella finale di Istanbul del 2005 segnò dopo meno di un minuto, e il Milan perse ai rigori." },
  // https://www.guinnessworldrecords.com/world-records/86089-most-appearances-in-a-european-cup-champions-league-football-soccer-final · https://en.wikipedia.org/wiki/Paolo_Maldini
  { id: "w618qc", c: "calcio", v: 3, d: "Quanti anni aveva l'egiziano Ezzeldin Bahader quando segnò su rigore il suo primo gol ufficiale nel 2020?", r: 74, m: 150, u: "anni", x: "Ha sei nipoti, ed è entrato nel Guinness dei primati." },
  // https://inside.fifa.com/news/how-the-world-s-oldest-footballer-realised-a-dream · https://en.wikipedia.org/wiki/Ezzeldin_Bahader
  { id: "18z7zlj", c: "calcio", v: 2, d: "In Croazia-Australia dei Mondiali 2006, quante volte l'arbitro mostrò il giallo al croato Simunic?", r: 3, m: 30, u: "gialli", x: "L'arbitro inglese si confuse e segnò uno di quei gialli a un giocatore australiano." },
  // https://en.wikipedia.org/wiki/Graham_Poll · https://en.wikipedia.org/wiki/Josip_%C5%A0imuni%C4%87
  { id: "tadrw8", c: "calcio", v: 2, d: "Circa quanti secondi dopo il primo gol Toni Kroos segnò il secondo, nel 7-1 al Brasile del 2014?", r: 69, m: 1000, u: "secondi", x: "Nessuno ha mai fatto una doppietta così veloce ai Mondiali." },
  // http://www.guinnessworldrecords.com/world-records/117307-shortest-time-to-score-two-goals-in-a-football-soccer-fifa-world-cup-match · https://inside.fifa.com/tournaments/mens/worldcup/2018russia/news/fri-april-6--wc-countdown-69-to-go-2936356
  { id: "6fyheg", c: "calcio", v: 2, d: "In circa quanti minuti l'ungherese Kiss, entrato dalla panchina, fece tripletta ai Mondiali 1982?", r: 7, m: 100, u: "minuti", x: "La partita finì 10-1 contro El Salvador." },
  // https://www.guinnessworldrecords.com/world-records/116339-fastest-hat-trick-in-a-football-soccer-fifa-world-cup-match · https://en.wikipedia.org/wiki/Hungary_10%E2%80%931_El_Salvador
  { id: "1f6xyd2", c: "calcio", v: 2, d: "In circa quanti secondi Sadio Mané segnò tre gol in Southampton-Aston Villa del 2015?", r: 176, m: 2000, u: "secondi", x: "Il vecchio record di Premier League era di Robbie Fowler e resisteva dal 1994." },
  // https://www.guinnessworldrecords.com/world-records/385454-fastest-hat-trick-in-a-football-soccer-english-premier-league-match · https://www.skysports.com/football/news/9852435/southamptons-sadio-mane-breaks-robbie-fowlers-record-with-fastest-ever-premier-league-hat-trick
  { id: "duiwi6", c: "calcio", v: 3, d: "Quante sconfitte di fila fece il Benevento all'inizio della Serie A 2017-18?", r: 14, m: 100, u: "sconfitte", x: "Il primo punto arrivò col Milan: gol di testa al 95' del portiere Brignoli." },
  // https://en.wikipedia.org/wiki/2017%E2%80%9318_Benevento_Calcio_season · https://calciodangolo.com/top-11-principali-record-primati-curiosi-serie-a/
  { id: "14kliko", c: "calcio", v: 3, d: "Quanti cartellini rossi ci furono in Portogallo-Olanda dei Mondiali 2006, la battaglia di Norimberga?", r: 4, m: 30, u: "rossi", x: "Con tutti quei cartellini fu un record per un torneo organizzato dalla FIFA." },
  // https://en.wikipedia.org/wiki/Battle_of_Nuremberg_(2006_FIFA_World_Cup) · https://www.espn.com/soccer/match/_/gameId/191969
  { id: "bs777j", c: "calcio", v: 2, d: "Quanti pareggi fece la Juventus di Conte nel 2011-12, l'anno dello scudetto senza sconfitte?", r: 15, m: 100, u: "pareggi", x: "In difesa fu un muro: appena 20 gol subiti in tutto il campionato." },
  // https://en.wikipedia.org/wiki/2011%E2%80%9312_Serie_A · https://rsssf.org/tablesi/ital2012.html
  { id: "pl86ge", c: "calcio", v: 3, d: "A Euro 2000, in semifinale con l'Italia, quanti rigori sbagliò l'Olanda, contando anche quelli in partita?", r: 5, m: 30, u: "rigori", x: "Toldo diventò l'eroe della serata e l'Italia volò in finale con la Francia." },
  // https://www.ilpost.it/flashes/olanda-italia-euro-2000/ · https://www.inter.it/it/notizie/2017-06-29-italia-olanda-2000-limpresa-di-francesco-toldo
  { id: "q60b90", c: "calcio", v: 2, d: "Quanti giocatori diversi segnarono per l'Italia ai Mondiali 2006?", r: 10, m: 30, u: "giocatori", x: "Nella lista ci finirono anche due difensori come Materazzi e Grosso." },
  // https://en.wikipedia.org/wiki/Italy_at_the_FIFA_World_Cup · https://www.laureus.com/world-sports-awards/2007/laureus-world-team-of-the-year/italy-men-s-football-team
  { id: "1h6ro5k", c: "calcio", v: 1, d: "Quanti punti fece l'Ancona nella sua disastrosa Serie A 2003-04, su 34 partite?", r: 13, m: 150, u: "punti", x: "Quella squadra incassò la bellezza di 70 gol." },
  // https://en.wikipedia.org/wiki/2003%E2%80%9304_Serie_A · https://rsssf.org/tablesi/ital04.html
  { id: "1b5sf32", c: "calcio", v: 2, d: "Di quanti punti l'Inter staccò la Roma, seconda, nella Serie A 2006-07?", r: 22, m: 100, u: "punti", x: "Quell'Inter segnò 80 gol e ne subì 34." },
  // https://en.wikipedia.org/wiki/2006%E2%80%9307_Serie_A · https://rsssf.org/tablesi/ital07.html
  { id: "qerg1e", c: "calcio", v: 3, d: "Quanti gol segnò l'Italia nelle tre partite del primo girone ai Mondiali 1982, poi vinti?", r: 2, m: 50, u: "gol", x: "Tre pareggi di fila: passò il turno solo per aver segnato più del Camerun." },
  // https://en.wikipedia.org/wiki/1982_FIFA_World_Cup_Group_1 · https://rsssf.org/tables/82full.html
  { id: "1p3e8v4", c: "calcio", v: 2, d: "Quante partite di fila senza sconfitte fece l'Italia di Mancini tra il 2018 e il 2021?", r: 37, m: 300, u: "partite", x: "A fermarla fu la Spagna, a Milano, con una doppietta di Ferran Torres." },
  // https://sport.sky.it/calcio/nazionale/imbattibilita-nazionali-record-classifica · https://en.wikipedia.org/wiki/Italy_national_football_team_records_and_statistics
  { id: "vr0cky", c: "calcio", v: 3, d: "Quanti gol su rigore ha segnato Francesco Totti in Serie A, record del campionato?", r: 71, m: 500, u: "gol", x: "Tutti con la maglia della Roma, dal 1993 al 2017." },
  // https://www.guinnessworldrecords.com/world-records/478189-most-successful-penalties-taken-by-a-player-in-serie-a · https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy
  { id: "1pwpa7o", c: "calcio", v: 3, d: "Quanti anni aveva il camerunese Roger Milla quando segnò il suo ultimo gol ai Mondiali, nel 1994?", r: 42, m: 150, u: "anni", x: "Quattro anni prima, a Italia 90, di gol ne aveva già fatti quattro." },
  // https://theanalyst.com/articles/oldest-players-to-score-at-world-cup-fifa · https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_records_and_statistics
  { id: "1nc7v92", c: "calcio", v: 2, d: "Quanti anni aveva il nordirlandese Whiteside, il più giovane mai sceso in campo ai Mondiali, nel 1982?", r: 17, m: 50, u: "anni", x: "Tolse il primato nientemeno che a Pelé." },
  // https://en.wikipedia.org/wiki/Norman_Whiteside · https://www.guinnessworldrecords.com/news/2026/6/the-fifa-world-cup-in-22-records-most-goals-most-wins-and-the-players-who-made-history
  { id: "160z3ey", c: "calcio", v: 2, d: "Quanti gol si segnarono in tutto ai Mondiali 1954 in Svizzera, giocati in sole 26 partite?", r: 140, m: 750, u: "gol", x: "Il capocannoniere di quel Mondiale fu l'ungherese Kocsis." },
  // https://en.wikipedia.org/wiki/1954_FIFA_World_Cup · https://www.guinnessworldrecords.com/news/2026/6/the-fifa-world-cup-in-22-records-most-goals-most-wins-and-the-players-who-made-history
  { id: "kc3qib", c: "calcio", v: 2, d: "Quanti gol rifilò il Grande Torino all'Alessandria in una sola partita di Serie A nel 1948?", r: 10, m: 50, u: "gol", x: "È la vittoria con più scarto della Serie A: l'Alessandria non segnò mai." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://en.wikipedia.org/wiki/1947%E2%80%9348_Serie_A
  { id: "1v0f3za", c: "calcio", v: 3, d: "Quanti gol ha segnato Maradona con il Napoli in Serie A, in tutta la sua carriera?", r: 81, m: 1000, u: "gol", x: "Con lui il Napoli vinse il primo scudetto della sua storia." },
  // https://sport.sky.it/calcio/serie-a/napoli-classifica-marcatori-storia-serie-a · https://www.napolike.it/diego-armando-maradona-dio-calcio-regno-napoli
  { id: "mgrmvk", c: "calcio", v: 3, d: "Quanti gol ha segnato Francesco Totti in Serie A, sempre con la maglia della Roma?", r: 250, m: 2000, u: "gol", x: "È il secondo marcatore di sempre in Serie A, dietro a Silvio Piola." },
  // https://it.wikipedia.org/wiki/Francesco_Totti · https://www.asroma.com/en/news/43507/social-reaction-to-francesco-tottis-250th-serie-a-goal
  { id: "1ym68ji", c: "calcio", v: 2, d: "Quante partite di Serie A ha giocato Paolo Maldini, sempre con il Milan?", r: 647, m: 2000, u: "partite", x: "Ha giocato nel Milan dal 1984 al 2009, sempre e solo lì." },
  // https://it.wikipedia.org/wiki/Paolo_Maldini · https://rsssf.org/players/ital-seriea-matches.html
  { id: "1o6q6wt", c: "calcio", v: 2, d: "Quanti gol ha segnato Gigi Riva con la maglia della Nazionale italiana?", r: 35, m: 500, u: "gol", x: "È ancora il miglior marcatore azzurro di sempre." },
  // https://en.wikipedia.org/wiki/Gigi_Riva · https://www.ilpost.it/2023/10/18/record-gol-nazionale-gigi-riva/
  { id: "7ank45", c: "calcio", v: 2, d: "Quanti gol ha segnato in un solo Mondiale, nel 1958, il francese Just Fontaine?", r: 13, m: 100, u: "gol", x: "Li ha fatti in sole 6 partite e nessuno ha mai eguagliato questo record in una singola edizione." },
  // https://www.fifa.com/en/news/fontaine-s-record-13-goal-haul-2837513 · https://www.guinnessworldrecords.com/world-records/most-goals-in-a-single-football-(soccer)-fifa-world-cup
  { id: "11e90hn", c: "calcio", v: 2, d: "Quante partite ha giocato Javier Zanetti con la maglia dell'Inter, in tutto?", r: 858, m: 3000, u: "partite", x: "È il giocatore con più presenze nella storia dell'Inter." },
  // https://it.wikipedia.org/wiki/Javier_Zanetti · https://www.inter.it/it/club/hall-of-fame/javier-zanetti
  { id: "1m1h8tg", c: "calcio", v: 2, d: "Quanti gol ha segnato in tutto Miroslav Klose ai Mondiali?", r: 16, m: 200, u: "gol", x: "Ha segnato in quattro Mondiali diversi, e nel 2014 lo ha anche vinto." },
  // https://en.wikipedia.org/wiki/Miroslav_Klose · https://www.guinnessworldrecords.com/world-records/most-fifa-world-cup-finals-goals-by-a-football-(soccer)-player
  { id: "1ch252p", c: "calcio", v: 2, d: "Quanti punti fece la Juventus nel campionato 2013-14, record di Serie A?", r: 102, m: 300, u: "punti", x: "L'ultima partita di quel campionato fu un 3-0 al Cagliari." },
  // https://www.juventus.com/it/news/articoli/centodue · https://www.uefa.com/insideuefa/news/newsid=2106586.html
  { id: "1o8q96c", c: "calcio", v: 2, d: "Quanti gol ha segnato Roberto Baggio in Serie A, in tutta la carriera?", r: 205, m: 2000, u: "gol", x: "Li ha segnati con sei maglie diverse, da Fiorentina a Brescia." },
  // https://en.wikipedia.org/wiki/Roberto_Baggio · https://rsssf.org/tablesi/italtops-allt.html
  { id: "137vtl1", c: "calcio", v: 2, d: "Quante partite di Serie A ha giocato in tutta la carriera il portiere Gigi Buffon?", r: 657, m: 2000, u: "partite", x: "Le ha giocate con due sole squadre: Parma e Juventus." },
  // https://www.guinnessworldrecords.com/world-records/603855-most-appearances-in-the-italian-football-soccer-serie-a · https://en.wikipedia.org/wiki/Gianluigi_Buffon
  { id: "8udj3h", c: "calcio", v: 2, d: "Quanti gol segnò Gonzalo Higuaín nel campionato di Serie A 2015-16, con la maglia del Napoli?", r: 36, m: 200, u: "gol", x: "Ci arrivò con una tripletta all'ultima giornata." },
  // https://www.guinnessworldrecords.com/world-records/457514-most-football-soccer-serie-a-goals-scored-in-a-single-season-by-an-individual · https://global.espn.com/football/napoli/story/2872870/napolis-gonzalo-higuain-breaks-serie-a-goals-record-with-36-in-a-season
  { id: "vd6yri", c: "calcio", v: 3, d: "Per quante partite di Serie A consecutive il Milan non ha perso, tra il 1991 e il 1993?", r: 58, m: 500, u: "partite", x: "A fermarla fu il Parma, che vinse 1-0 a San Siro nel marzo 1993." },
  // https://www.guinnessworldrecords.com/world-records/772344-longest-football-soccer-unbeaten-streak-by-a-serie-a-team · https://calciodangolo.com/top-11-principali-record-primati-curiosi-serie-a/
  { id: "1l2xx7", c: "calcio", v: 2, d: "Quanti gol segnò Messi nel 2012, tra Barcellona e Argentina, record per un anno solare?", r: 91, m: 500, u: "gol", x: "Il record precedente era di Gerd Müller e resisteva dal 1972." },
  // https://www.guinnessworldrecords.com/world-records/106274-most-football-goals-scored-in-a-calendar-year · https://www.fcbarcelona.com/en/football/first-team/news/1670444/stat-of-the-day-91-messis-goals-in-a-calendar-year
  { id: "jeeg1r", c: "calcio", v: 2, d: "Quanti gol ha segnato Luca Toni in Serie A, in tutta la carriera?", r: 157, m: 1000, u: "gol", x: "Nella stagione 2005-06 ne fece 31 con la Fiorentina." },
  // https://it.wikipedia.org/wiki/Classifica_dei_marcatori_della_Serie_A · https://rsssf.org/tablesi/italtops-allt.html
  { id: "1dgmmtn", c: "calcio", v: 2, d: "Quanti gol ha segnato Gabriel Batistuta in Serie A, in tutta la carriera?", r: 184, m: 1000, u: "gol", x: "Li ha segnati in 318 partite." },
  // https://it.wikipedia.org/wiki/Classifica_dei_marcatori_della_Serie_A · https://rsssf.org/tablesi/italtops-allt.html
  { id: "1n6g656", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, in un anno non vanno al cinema nemmeno una volta?", r: 52, m: 100, u: "su 100", x: "Chi ci va almeno 4 volte l'anno è sempre più raro: era quasi uno su cinque nel 1993." },
  // https://www.istat.it/wp-content/uploads/2026/04/cultura-tempo-libero.pdf · https://www.istat.it/storage/ASI/2025/capitoli/C10.pdf
  { id: "19sbqyd", c: "italiani", v: 3, p: 1, d: "Quanti ragazzi di 18 e 19 anni su 100 vanno a ballare almeno una volta in un anno?", r: 64, m: 100, u: "su 100", x: "Tra i 15 e i 17 anni sono le ragazze a ballare più dei ragazzi." },
  // https://www.istat.it/storage/ASI/2025/capitoli/C10.pdf
  { id: "1nrkphf", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 3 anni in su, non guardano mai la TV?", r: 13, m: 100, u: "su 100", x: "Sopra i 65 anni quasi tutti la guardano: il telecomando è sacro." },
  // https://www.istat.it/storage/ASI/2025/capitoli/C10.pdf · https://www.istat.it/comunicato-stampa/tv-radio-e-informazione-anni-2024-2025/
  { id: "1hvgy8v", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, in un anno non leggono neanche un libro per piacere?", r: 58, m: 100, u: "su 100", x: "Le donne leggono più degli uomini a tutte le età, con oltre 10 punti di distacco." },
  // https://www.istat.it/storage/ASI/2025/capitoli/C10.pdf · https://www.istat.it/wp-content/uploads/2026/11/ASI-2026.pdf
  { id: "1pvureb", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, non fanno sport con continuità?", r: 70, m: 100, u: "su 100", x: "Nel 1959 a fare sport con costanza erano meno di 3 su 100." },
  // https://www.istat.it/wp-content/uploads/2026/04/cultura-tempo-libero.pdf
  { id: "1cdlv8n", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 3 anni in su, nei giorni non festivi pranzano di solito a casa?", r: 71, m: 100, u: "su 100", x: "Al Sud e nelle Isole si torna molto di più; i meno a tavola a casa sono i bambini e gli uomini tra i 35 e i 54 anni." },
  // https://www.istat.it/wp-content/uploads/2025/12/ASI-2025-volume-integrale.pdf · https://www.istat.it/wp-content/uploads/2026/11/ASI-2026.pdf
  { id: "1t884n5", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 3 anni in su, a colazione prendono solo caffè o tè, oppure la saltano?", r: 20, m: 100, u: "su 100", x: "Le donne fanno una colazione vera un po' più spesso degli uomini." },
  // https://www.istat.it/wp-content/uploads/2025/12/ASI-2025-volume-integrale.pdf · https://www.istat.it/wp-content/uploads/2026/11/ASI-2026.pdf
  { id: "10kl32u", c: "italiani", v: 2, p: 1, d: "Quante famiglie italiane su 100 hanno la lavastoviglie?", r: 58, m: 100, u: "su 100", x: "Al Sud e nelle Isole è molto meno diffusa che al Centro-Nord." },
  // https://www.istat.it/wp-content/uploads/2025/12/ASI-2025-volume-integrale.pdf
  { id: "wrne7s", c: "italiani", v: 3, p: 1, d: "Quanti italiani che lavorano su 100 si dicono soddisfatti del proprio lavoro?", r: 79, m: 100, u: "su 100", x: "I più contenti stanno al Centro-Nord." },
  // https://www.istat.it/wp-content/uploads/2025/12/ASI-2025-volume-integrale.pdf · https://www.istat.it/wp-content/uploads/2026/11/ASI-2026.pdf
  { id: "1it62v4", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 d'estate fanno una vacanza di almeno 4 notti?", r: 27, m: 100, u: "su 100" },
  // https://www.istat.it/wp-content/uploads/2025/12/ASI-2025-volume-integrale.pdf
  { id: "mfzy9l", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, in famiglia usano il dialetto, anche solo mescolato all'italiano?", r: 38, m: 100, u: "su 100", x: "Con gli estranei il dialetto quasi sparisce: lo usa poco più di uno su dieci." },
  // https://www.istat.it/comunicato-stampa/luso-della-lingua-italiana-dei-dialetti-e-delle-lingue-straniere-anno-2024/
  { id: "vcy4ct", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, dicono di conoscere l'inglese?", r: 59, m: 100, u: "su 100", x: "Sulle lingue straniere siamo modesti: più della metà dice di saperle al massimo in modo sufficiente." },
  // https://www.istat.it/comunicato-stampa/luso-della-lingua-italiana-dei-dialetti-e-delle-lingue-straniere-anno-2024/
  { id: "d3sruc", c: "italiani", v: 2, p: 1, d: "Quante famiglie italiane su 100 hanno almeno un animale in casa?", r: 38, m: 100, u: "su 100", x: "Nei paesini sotto i 2.000 abitanti è quasi una famiglia su due." },
  // https://www.istat.it/comunicato-stampa/gli-animali-domestici-in-italia-anno-2024/
  { id: "ilr2bn", c: "italiani", v: 3, p: 1, d: "Quante famiglie italiane su 100 hanno almeno un cane?", r: 22, m: 100, u: "su 100", x: "Nei paesini il cane è in quasi il doppio delle case rispetto al centro delle grandi città." },
  // https://www.istat.it/comunicato-stampa/gli-animali-domestici-in-italia-anno-2024/
  { id: "1xxvgsz", c: "italiani", v: 2, p: 1, d: "Quante famiglie italiane su 100 hanno almeno un gatto?", r: 17, m: 100, u: "su 100", x: "In media chi ha il gatto ne ha quasi due: il gatto chiama il gatto." },
  // https://www.istat.it/comunicato-stampa/gli-animali-domestici-in-italia-anno-2024/
  { id: "1vtbgb3", c: "italiani", v: 3, p: 1, d: "Quante famiglie italiane su 100 si fidano a bere l'acqua del rubinetto?", r: 70, m: 100, u: "su 100", x: "La fiducia è più alta nel Nord-est e più bassa nelle Isole." },
  // https://www.istat.it/storage/rapporti-tematici/sdgs/2026/Goal6-2026.pdf · https://www.istat.it/comunicato-stampa/le-statistiche-sullacqua-anni-2023-2025/
  { id: "10mihdi", c: "italiani", v: 2, p: 1, d: "Quante famiglie italiane su 100 sono formate da una persona sola?", r: 37, m: 100, u: "su 100", x: "Trent'anni fa erano circa una su cinque." },
  // https://www.istat.it/wp-content/uploads/2026/03/EV_30_03_2026_Orsini_Sante.pdf · https://www.istat.it/wp-content/uploads/2026/05/Capitolo-2.pdf
  { id: "17k6ehx", c: "italiani", v: 3, p: 1, d: "Quante famiglie italiane su 100 sono una coppia con figli?", r: 28, m: 100, u: "su 100", x: "Trent'anni fa erano quasi la metà." },
  // https://www.istat.it/wp-content/uploads/2026/03/EV_30_03_2026_Orsini_Sante.pdf · https://www.istat.it/wp-content/uploads/2026/05/Capitolo-2.pdf
  { id: "vplzcd", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100, dai 14 anni in su, pensano che ci si possa fidare della maggior parte della gente?", r: 22, m: 100, u: "su 100", x: "La soddisfazione per gli amici invece è altissima: quasi 8 su 10 ne sono contenti." },
  // https://www.istat.it/wp-content/uploads/2025/11/05-Relazioni-sociali.pdf · https://www.istat.it/wp-content/uploads/2026/10/05-Relazioni-sociali.pdf
  { id: "1e357xa", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, negli ultimi tre mesi non hanno usato internet?", r: 17, m: 100, u: "su 100", x: "Dai 75 anni in su usa la rete più di uno su tre: erano molti meno pochi anni fa." },
  // https://www.istat.it/comunicato-stampa/cittadini-e-ict-anno-2024/ · https://www.istat.it/comunicato-stampa/cittadini-e-ict-anno-2025/
  { id: "1xyxzzg", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, tra 18 e 69 anni, mangiano 5 porzioni di frutta e verdura al giorno?", r: 7, m: 100, u: "su 100", x: "Il traguardo del «five a day» resta un miraggio per quasi tutti." },
  // https://www.epicentro.iss.it/passi/pdf2026/Report%20PASSI%202023-2024.pdf
  { id: "hj6fbu", c: "italiani", v: 2, p: 1, d: "Quanti italiani adulti su 100 dicono di mangiare la pasta tutti i giorni o quasi?", r: 20, m: 100, u: "su 100", x: "In media gli italiani intervistati la mangiano 3,7 volte a settimana." },
  // https://www.foodaffairs.it/wp-content/uploads/2023/10/CS_YouGov_Pasta-Day-2023_Usanze-e-preferenze-degli-italiani.pdf · https://yougov.com/it-it/articoli/47683-pasta-day-2023-usanze-e-preferenze-degli-italiani
  { id: "qfs0dl", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 dicono di non guardare i tempi di cottura della pasta e di andare a occhio?", r: 21, m: 100, u: "su 100", x: "La maggioranza, il 64%, la vuole al dente." },
  // https://www.foodaffairs.it/wp-content/uploads/2023/10/CS_YouGov_Pasta-Day-2023_Usanze-e-preferenze-degli-italiani.pdf · https://yougov.com/it-it/articoli/47683-pasta-day-2023-usanze-e-preferenze-degli-italiani
  { id: "zsfi8e", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di preferire la pasta liscia a quella rigata?", r: 11, m: 100, u: "su 100", x: "La rigata stravince con il 73% delle preferenze." },
  // https://www.foodaffairs.it/wp-content/uploads/2023/10/CS_YouGov_Pasta-Day-2023_Usanze-e-preferenze-degli-italiani.pdf · https://yougov.com/it-it/articoli/47683-pasta-day-2023-usanze-e-preferenze-degli-italiani
  { id: "1t2z2l6", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 dicono di saper fare la pasta in casa?", r: 52, m: 100, u: "su 100", x: "Tra chi la sa fare, il 40% dice di non avere mai il tempo." },
  // https://www.foodaffairs.it/wp-content/uploads/2023/10/CS_YouGov_Pasta-Day-2023_Usanze-e-preferenze-degli-italiani.pdf · https://yougov.com/it-it/articoli/47683-pasta-day-2023-usanze-e-preferenze-degli-italiani
  { id: "nrgxjs", c: "italiani", v: 2, p: 1, d: "Pizza: quanti italiani su 100 dicono di preferire il cornicione sottile a quello spesso?", r: 47, m: 100, u: "su 100", x: "Il partito del cornicione spesso si ferma al 34%." },
  // https://yougov.com/it-it/articoli/48775-che-cosa-pensano-gli-italiani-della-pizza · https://gepfood.com/it/consigli/gusti-e-abitudini-italiani-pizza
  { id: "1aph914", c: "italiani", v: 1, p: 1, d: "Quanti italiani su 100 dicono di preferire la pizza rossa a quella bianca?", r: 65, m: 100, u: "su 100", x: "La bianca ha solo il 18% dei voti." },
  // https://yougov.com/it-it/articoli/48775-che-cosa-pensano-gli-italiani-della-pizza · https://gepfood.com/it/consigli/gusti-e-abitudini-italiani-pizza
  { id: "puta4", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di preferire il gelato artigianale a quello confezionato?", r: 68, m: 100, u: "su 100", x: "Per più di 9 su 10 l'estate è la stagione migliore per il gelato." },
  // https://yougov.com/it-it/articoli/49665-gelati-tutti-i-dati-di-acquisto-e-consumo-2024 · https://gelatonews.it/gelato-68-preferisce-artigianale/
  { id: "gfefvn", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di mangiare il gelato la sera?", r: 53, m: 100, u: "su 100", x: "Quasi altrettanti lo mangiano come spuntino del pomeriggio." },
  // https://yougov.com/it-it/articoli/49665-gelati-tutti-i-dati-di-acquisto-e-consumo-2024 · https://gelatonews.it/gelato-68-preferisce-artigianale/
  { id: "11ec0h3", c: "italiani", v: 1, p: 1, d: "Quanti italiani su 100 dicono di usare, almeno qualche volta, il telefono mentre mangiano?", r: 70, m: 100, u: "su 100", x: "Più di metà è convinta di non aver bisogno di ridurre il tempo al telefono." },
  // https://www.quotidianosanita.it/studi-e-analisi/digitale-due-italiani-su-3-hanno-un-rapporto-problematico-con-la-tecnologia-iperconnessione-uso-alla-guida-e-ansia-da-batteria-scarica/ · https://www.greenme.it/?p=1433920
  { id: "h22uvy", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di aver provato ansia per la batteria del telefono scarica?", r: 65, m: 100, u: "su 100", x: "Solo l'11% controlla regolarmente quanto tempo passa online." },
  // https://www.quotidianosanita.it/studi-e-analisi/digitale-due-italiani-su-3-hanno-un-rapporto-problematico-con-la-tecnologia-iperconnessione-uso-alla-guida-e-ansia-da-batteria-scarica/ · https://www.teleborsa.it/DettaglioNews/3_2026-09-01_TLB/Eurispes-per-il-658-degli-italiani-il-rapporto-con-il-digitale-problematico.html
  { id: "1kjnkns", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 dicono di controllare le notifiche appena svegli?", r: 51, m: 100, u: "su 100", x: "Tra chi ha tra 18 e 34 anni, oltre 4 su 10 hanno provato invano a usare meno il telefono." },
  // https://www.teleborsa.it/DettaglioNews/3_2026-09-01_TLB/Eurispes-per-il-658-degli-italiani-il-rapporto-con-il-digitale-problematico.html · https://www.quotidianosanita.it/studi-e-analisi/digitale-due-italiani-su-3-hanno-un-rapporto-problematico-con-la-tecnologia-iperconnessione-uso-alla-guida-e-ansia-da-batteria-scarica/
  { id: "qb874y", c: "italiani", v: 2, p: 1, d: "Quanti italiani che lavorano su 100 dicono di guardare mail o messaggi di lavoro anche in ferie?", r: 68, m: 100, u: "su 100", x: "Fuori orario lo fa, almeno qualche volta, il 77%." },
  // https://www.teleborsa.it/DettaglioNews/3_2026-09-01_TLB/Eurispes-per-il-658-degli-italiani-il-rapporto-con-il-digitale-problematico.html · https://www.quotidianosanita.it/studi-e-analisi/digitale-due-italiani-su-3-hanno-un-rapporto-problematico-con-la-tecnologia-iperconnessione-uso-alla-guida-e-ansia-da-batteria-scarica/
  { id: "u1czeg", c: "italiani", v: 2, p: 1, d: "Quanti italiani adulti su 100 dicono di aver paura di volare?", r: 20, m: 100, u: "su 100", x: "Chi ha paura teme soprattutto un guasto dell'aereo." },
  // https://yougov.com/it-it/articoli/23340-2-italiani-su-10-hanno-paura-di-volare · https://www.unobravo.com/post/paura-di-volare-aerofobia
  { id: "vjqq9r", c: "italiani", v: 1, p: 1, d: "Tra gli italiani che hanno paura di volare, quanti su 100 dicono di prendere lo stesso l'aereo?", r: 58, m: 100, u: "su 100", x: "Quasi nessuno ha paura per un incidente vissuto di persona: solo il 2%." },
  // https://yougov.com/it-it/articoli/23340-2-italiani-su-10-hanno-paura-di-volare · https://www.santagostino.it/magazine-psiche/paura-di-volare/
  { id: "14y47w8", c: "italiani", v: 3, p: 1, d: "Quanti italiani con animali in casa su 100 dicono di dormire insieme a loro nel letto?", r: 54, m: 100, u: "su 100", x: "Nel 2026 più della metà di chi ha un animale spende per lui tra 31 e 100 euro al mese." },
  // https://www.greenme.it/animali/eurispes-animali/ · https://www.leurispes.it/gli-animali-nelle-famiglie-italiane-tra-amore-costi-e-nuove-tutele-legali/
  { id: "8x7t0b", c: "italiani", v: 2, p: 1, d: "Chi ha animali in casa: quanti su 100 dicono di rinunciare senza problemi a certe uscite o viaggi per loro?", r: 46, m: 100, u: "su 100", x: "Circa uno su tre dice di tagliare le proprie spese personali per spendere di più per l’animale." },
  // https://www.greenme.it/animali/eurispes-animali/ · https://www.ladige.it/attualita/eurispes-italiani-spendono-di-piu-e-dormono-insieme-ai-loro-animali-dehi18lw
  { id: "1e9y7xk", c: "italiani", v: 3, p: 1, d: "Sfida di Natale: quanti italiani su 100 preferiscono il pandoro al panettone?", r: 53, m: 100, u: "su 100", x: "Per 8 italiani su 10 questi due dolci sono i veri protagonisti delle feste." },
  // https://www.swissinfo.ch/ita/pandoro-batte-panettone%2c-a-preferirlo-il-52%2c6%25-consumatori-italiani/90664454 · https://www.quotidiano.net/magazine/panettone-pandoro-natale-a6wrcpsf
  { id: "17eunjs", c: "italiani", v: 3, p: 1, d: "Quanti italiani tra 18 e 64 anni su 100 dicono di fare la doccia tutti i giorni?", r: 42, m: 100, u: "su 100", x: "Quasi tutti, il 93%, la fanno almeno 2 o 3 volte a settimana." },
  // https://www.damast.it/en/gli-italiani-e-la-doccia-indagine-doxa/ · https://www.geopop.it/quanto-spesso-ci-laviamo-davvero-i-numeri-dietro-il-mito-del-popolo-piu-pulito-deuropa/
  { id: "v5qwzg", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di chiudere l’acqua mentre si insaponano sotto la doccia?", r: 57, m: 100, u: "su 100", x: "Per 6 su 10 la doccia è soprattutto un piacere, non solo igiene." },
  // https://www.damast.it/en/gli-italiani-e-la-doccia-indagine-doxa/ · https://www.geopop.it/quanto-spesso-ci-laviamo-davvero-i-numeri-dietro-il-mito-del-popolo-piu-pulito-deuropa/
  { id: "1ikxor3", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di cantare sotto la doccia?", r: 75, m: 100, u: "su 100", x: "Secondo lo stesso sondaggio c’è anche chi sotto la doccia risponde al telefono." },
  // https://www.damast.it/en/gli-italiani-e-la-doccia-indagine-doxa/ · https://sanmarinortv.sm/radio/music-news-c25/le-canzoni-italiane-piu-cantate-sotto-la-doccia-a261434
  { id: "1gi7k96", c: "italiani", v: 2, p: 1, d: "In un sondaggio del 2025, quanti italiani su 100 avevano ricevuto almeno un regalo sgradito il Natale prima?", r: 44, m: 100, u: "su 100", x: "Tra chi non rivende i regali sbagliati c’è anche chi ha paura di farsi scoprire." },
  // https://www.quotidiano.net/economia/regali-indesiderati-natale-df119969 · https://www.teleborsa.it/News/2025/12/18/natale-regali-indesiderati-cresce-regifting-onlinge-strizzando-l-occhio-alla-sostenibilita-125.html
  { id: "1ll4o5x", c: "italiani", v: 3, p: 1, d: "Chi riceve un regalo di Natale sgradito: quanti su 100 dicono di rifilarlo a qualcun altro?", r: 22, m: 100, u: "su 100", x: "Dopo gli amici, i regali sbagliati arrivano soprattutto dal partner." },
  // https://www.quotidiano.net/economia/regali-indesiderati-natale-df119969 · https://www.teleborsa.it/News/2025/12/18/natale-regali-indesiderati-cresce-regifting-onlinge-strizzando-l-occhio-alla-sostenibilita-125.html
  { id: "j8i6zj", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 pensano che riciclare un regalo manchi di rispetto a chi l’ha fatto?", r: 33, m: 100, u: "su 100", x: "Per il 38% invece è un gesto che fa bene all’ambiente." },
  // https://www.quotidiano.net/economia/regali-indesiderati-natale-df119969 · https://www.teleborsa.it/News/2025/12/18/natale-regali-indesiderati-cresce-regifting-onlinge-strizzando-l-occhio-alla-sostenibilita-125.html
  { id: "1upjrnf", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 si dicono appassionati di calcio?", r: 53, m: 100, u: "su 100", x: "Nel 2016 erano solo 38 su 100." },
  // https://www.90min.com/it/posts/cosa-ci-dice-l-ultimo-report-demos-sul-tifo-in-italia · https://www.calcioefinanza.it/2024/04/08/sport-piu-seguiti-in-italia-calcio-tennis-classifica/
  { id: "1of9s4p", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 si dicono appassionati di tennis?", r: 39, m: 100, u: "su 100", x: "Nel 2016 erano solo 21 su 100: poi è arrivato Sinner." },
  // https://www.calcioefinanza.it/2024/04/08/sport-piu-seguiti-in-italia-calcio-tennis-classifica/ · https://sport.sky.it/altro/2024/04/08/sport-calcio-tennis-classifica-italia
  { id: "nfitgj", c: "italiani", v: 2, p: 1, d: "Sanremo 2026: quanti italiani su 100 dicevano, alla vigilia, che non lo avrebbero guardato?", r: 43, m: 100, u: "su 100", x: "Al Nord a non volerlo vedere era il 53%." },
  // https://www.open.online/2026/02/24/festival-sanremo-2026-amadeus-carlo-conti-sondaggi/ · https://www.ilfattoquotidiano.it/2026/02/24/gli-italiani-rimpiangono-amadeus-il-sondaggio-di-youtrend-rivela-che-lex-conduttore-e-piu-amato-tra-i-giovani-il-40-degli-italiani-non-guardera-il-festival-tutti-i-numeri-nel-dettaglio/8302703/
  { id: "hgq5gm", c: "italiani", v: 2, p: 1, d: "Quanti ragazzi dagli 11 ai 19 anni su 100 si immaginano da grandi a vivere in coppia?", r: 75, m: 100, u: "su 100", x: "Solo il 5% si vede a vivere da solo." },
  // https://www.istat.it/wp-content/uploads/2024/05/Bambini-e-ragazzi-2023.pdf
  { id: "1lqed5q", c: "italiani", v: 2, p: 1, d: "Quanti ragazzi dagli 11 ai 19 anni su 100 dicono di volere figli da grandi?", r: 69, m: 100, u: "su 100", x: "Tra chi li vuole, solo l'8,8% si ferma al figlio unico." },
  // https://www.istat.it/wp-content/uploads/2024/05/Bambini-e-ragazzi-2023.pdf
  { id: "1vd9es0", c: "italiani", v: 3, p: 1, d: "Quanti ragazzi italiani dagli 11 ai 19 anni su 100 vorrebbero vivere all'estero da grandi?", r: 34, m: 100, u: "su 100", x: "Il futuro affascina 4 ragazzi su 10, e tra i maschi quasi uno su due." },
  // https://www.istat.it/wp-content/uploads/2024/05/Bambini-e-ragazzi-2023.pdf
  { id: "1pzf4h0", c: "italiani", v: 2, p: 1, d: "Su 100 italiani tra 18 e 34 anni mai sposati, quanti vivono ancora con almeno un genitore?", r: 66, m: 100, u: "su 100", x: "Sono oltre 6 milioni e 700 mila: nel 1998 la quota era più bassa." },
  // https://www.istat.it/storage/16-CNS/Poster-Area_3/6_3-manuela-michelini.pdf
  { id: "1egmdl", c: "italiani", v: 3, p: 1, d: "Quante famiglie italiane su 100 non hanno in casa nemmeno un libro?", r: 11, m: 100, u: "su 100", x: "E tra chi ne ha più di 400, quasi uno su quattro in un anno non ne ha letto neanche uno." },
  // https://www.istat.it/wp-content/uploads/2026/03/Trenta-anni-di-vita-quotidiana-Ebook.pdf
  { id: "1ah9itn", c: "italiani", v: 2, p: 1, d: "Quante famiglie italiane su 100 hanno almeno una bicicletta?", r: 51, m: 100, u: "su 100", x: "Al Nord sono molte di più che al Sud, dove ce l'ha solo una famiglia su tre." },
  // https://www.istat.it/wp-content/uploads/2026/03/Trenta-anni-di-vita-quotidiana-Ebook.pdf
  { id: "15ydnz1", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 3 anni in su, considerano il pranzo il pasto principale della giornata?", r: 63, m: 100, u: "su 100", x: "Dal 1993 è cresciuto parecchio il partito di chi punta sulla colazione." },
  // https://www.istat.it/wp-content/uploads/2026/03/Trenta-anni-di-vita-quotidiana-Ebook.pdf
  { id: "1f3w7si", c: "italiani", v: 2, p: 1, d: "Su 100 viaggi fatti dagli italiani in un anno, quanti restano in Italia?", r: 79, m: 100, u: "su 100", x: "Nel 2024 la regione più scelta per le vacanze è stata l'Emilia-Romagna." },
  // https://www.istat.it/it/files/2024/04/REPORT_VIAGGIEVACANZE_2023.pdf · https://noi-italia.istat.it/pagina.php?id=3&categoria=8&action=show&L=0
  { id: "1d6hps", c: "italiani", v: 3, p: 1, d: "Anas ha osservato chi viaggia per strada: su 100 passeggeri seduti dietro, quanti avevano la cintura?", r: 65, m: 100, u: "su 100", x: "Tre anni prima erano appena uno su quattro." },
  // https://tg24.sky.it/cronaca/2026/05/21/guida-italia-ricerca-anas · https://www.italpress.com/?p=687652
  { id: "15uh42n", c: "italiani", v: 3, p: 1, d: "Quanti automobilisti su 100 dicono ad Anas di non usare mai il telefono alla guida?", r: 35, m: 100, u: "su 100", x: "Eppure tre su quattro ritengono il cellulare al volante pericoloso." },
  // https://tg24.sky.it/cronaca/2026/05/21/guida-italia-ricerca-anas · https://www.italpress.com/?p=687652
  { id: "1tl5hjk", c: "italiani", v: 2, p: 1, d: "Nelle interviste di Anas, quanti automobilisti su 100 dicono di essere guidatori esperti?", r: 62, m: 100, u: "su 100", x: "Alle frecce si danno in media 8,5 di voto. Agli altri automobilisti, appena 5,4." },
  // https://tg24.sky.it/cronaca/2026/05/21/guida-italia-ricerca-anas · https://www.italpress.com/?p=687652
  { id: "rjumjz", c: "italiani", v: 3, p: 1, d: "Nel 2015, quanti italiani su 100, dai 12 anni in su, avevano un tatuaggio secondo l'Istituto di Sanità?", r: 13, m: 100, u: "su 100", x: "Le donne tatuate superano gli uomini." },
  // https://www.epicentro.iss.it/tatuaggi/epidemiologia-italia
  { id: "1yxipzq", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 dicono di essersi rivolti almeno una volta a un mago o a un cartomante?", r: 16, m: 100, u: "su 100", x: "Il motivo più comune? Le questioni di cuore." },
  // https://www.cnos-fap.it/sites/default/files/rapporti/sintesi-eurispes2024.pdf · https://www.ilfattoquotidiano.it/2024/05/29/perche-gli-italiani-si-rivolgono-a-maghi-e-cartomanti-nellincertezza-dei-nostri-tempi-credere-in-qualcosa-diventa-sempre-piu-unurgenza/7566472/
  { id: "14uzq2m", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 dicono di credere che nell'universo ci siano altre forme di vita?", r: 38, m: 100, u: "su 100", x: "Agli avvistamenti di ufo, invece, si crede parecchio di meno." },
  // https://www.cnos-fap.it/sites/default/files/rapporti/sintesi-eurispes2024.pdf · https://www.ilfattoquotidiano.it/2024/05/29/perche-gli-italiani-si-rivolgono-a-maghi-e-cartomanti-nellincertezza-dei-nostri-tempi-credere-in-qualcosa-diventa-sempre-piu-unurgenza/7566472/
  { id: "y3ds95", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di credere che certe persone abbiano poteri da sensitivi?", r: 26, m: 100, u: "su 100", x: "C'è chi crede pure ai numeri fortunati o sfortunati: quasi uno su quattro." },
  // https://www.cnos-fap.it/sites/default/files/rapporti/sintesi-eurispes2024.pdf · https://www.ilfattoquotidiano.it/2024/05/29/perche-gli-italiani-si-rivolgono-a-maghi-e-cartomanti-nellincertezza-dei-nostri-tempi-credere-in-qualcosa-diventa-sempre-piu-unurgenza/7566472/
  { id: "f0y9u", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 si dichiarano vegetariani?", r: 5, m: 100, u: "su 100", x: "Quasi 9 vegetariani e vegani su 10 dicono di sentirsi meglio fisicamente." },
  // https://www.cnos-fap.it/sites/default/files/rapporti/sintesi-eurispes2024.pdf · https://www.leurispes.it/vegetariani-vegani-italia-dati-eurispes/
  { id: "183dwvk", c: "italiani", v: 2, p: 1, d: "Quanti italiani adulti su 100 dicono di non bere mai caffè?", r: 6, m: 100, u: "su 100", x: "Più di uno su cinque si definisce invece un bevitore accanito." },
  // https://yougov.com/it-it/articoli/49778-6-curiosita-sul-rapporto-che-gli-italiani-hanno-con-il-caffe · https://beverfood.com/ricerca-you-gov-2024-comportamenti-e-abitudini-consumo-italiani-caffe-wd/
  { id: "1a7h8u", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di preferire il tè al caffè?", r: 19, m: 100, u: "su 100", x: "Il tè va forte soprattutto tra i giovanissimi." },
  // https://yougov.com/it-it/articoli/49778-6-curiosita-sul-rapporto-che-gli-italiani-hanno-con-il-caffe · https://beverfood.com/ricerca-you-gov-2024-comportamenti-e-abitudini-consumo-italiani-caffe-wd/
  { id: "1e4q7bx", c: "italiani", v: 3, p: 1, d: "Su 100 italiani dai 35 anni in su, quanti dicono di non poter iniziare la giornata senza caffè?", r: 48, m: 100, u: "su 100", x: "Tra i 18-24enni la dipendenza del mattino è molto meno diffusa." },
  // https://yougov.com/it-it/articoli/49778-6-curiosita-sul-rapporto-che-gli-italiani-hanno-con-il-caffe · https://beverfood.com/ricerca-you-gov-2024-comportamenti-e-abitudini-consumo-italiani-caffe-wd/
];
