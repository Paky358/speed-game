/* Le domande di «Indovina il Numero» (id stima). FATTO DA D:/SG-stima-prove/domande/fai-dati.js: non cambiarlo a mano,
   rifallo da lì. Ogni domanda vera ha DUE fonti d'accordo (scritte nel commento sotto). id = dal testo (memoria delle uscite). */
window.SG_STIMA_DOMANDE = [
  { id: "35mccp", c: "corpo", d: "Quante paia di nervi escono dal midollo spinale di una persona (i nervi spinali)?", r: 31, m: 600, u: "paia", x: "Otto paia sono nel collo, dodici nella schiena, cinque in basso, cinque nel sacro e una nel coccige." },
  // https://en.wikipedia.org/wiki/Spinal_nerve · https://www.elsevier.com/resources/anatomy/nervous-system/peripheral-nervous-system/spinal-nerves/21861
  { id: "1r2rfp5", c: "corpo", d: "Per quanti giorni, in media, vive un globulo rosso nel sangue prima di essere eliminato?", r: 120, m: 1000, u: "giorni", x: "Ogni secondo il midollo osseo ne produce circa 2 milioni e mezzo di nuovi." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC8006275 · https://stanfordbloodcenter.org/how_long_do_red/
  { id: "1i0ea02", c: "corpo", d: "Da quante ossa è fatto il cranio vero e proprio, la scatola che protegge il cervello (senza le ossa del viso)?", r: 8, m: 100, u: "ossa", x: "Insieme alle 14 ossa del viso fanno le 22 ossa della testa." },
  // https://en.wikipedia.org/wiki/Skull · https://www.treccani.it/enciclopedia/cranio/
  { id: "1940cba", c: "natura", d: "Quante zampe ha al massimo il millepiedi australiano Eumillipes persephone, il primo vero «mille piedi» scoperto?", r: 1306, m: 10000, u: "zampe", x: "È stato trovato a 60 metri sottoterra, in un buco scavato per cercare minerali nell'Australia occidentale." },
  // https://en.wikipedia.org/wiki/Eumillipes_persephone · https://nhm.ac.uk/discover/news/2021/december/first-millipede-with-more-than-1000-legs-discovered-Australia.html
  { id: "1fm5w0j", c: "natura", d: "Quanti anni passano sottoterra le ninfe delle cicale americane della «Brood X» prima di uscire tutte insieme?", r: 17, m: 50, u: "anni", x: "Escono a miliardi e in poche settimane si accoppiano e depongono le uova." },
  // https://en.wikipedia.org/wiki/Magicicada · https://www.scientificamerican.com/article/brood-x-cicadas-are-emerging-at-last/
  { id: "1bvol48", c: "natura", d: "Ogni quanti anni circa fiorisce il bambù Phyllostachys bambusoides, la pianta con l'intervallo più lungo conosciuto?", r: 120, m: 2000, u: "anni", x: "Dopo la fioritura di massa la pianta di solito muore, tutte insieme in tutto il mondo." },
  // https://en.wikipedia.org/wiki/Bamboo · https://www.nationalgeographic.com/science/article/bamboo-mathematicians
  { id: "1ucaayf", c: "natura", d: "Quanti denti permanenti ha in bocca un cane adulto?", r: 42, m: 400, u: "denti", x: "I cuccioli ne hanno 28, i cosiddetti denti da latte, che cadono verso i 6-7 mesi." },
  // https://en.wikipedia.org/wiki/Dog · https://www.akc.org/expert-advice/health/how-many-teeth-do-dogs-have/
  { id: "146ywvk", c: "natura", d: "Quanti cromosomi ha uno scimpanzé in ogni cellula del corpo?", r: 48, m: 250, u: "cromosomi", x: "Gli esseri umani ne hanno 46: lo stesso numero dello scimpanzé (48) lo ha anche la patata!" },
  // https://en.wikipedia.org/wiki/List_of_organisms_by_chromosome_count · https://www.thetech.org/ask-a-geneticist/ask257
  { id: "vdb8pi", c: "natura", d: "Quanti cromosomi ha un cane in ogni cellula del corpo?", r: 78, m: 1000, u: "cromosomi", x: "Sono 39 coppie, e tutte le razze, dal chihuahua all'alano, ne hanno lo stesso numero." },
  // https://www.akc.org/expert-advice/dog-breeding/genetics-for-dog-breeders/ · https://pmc.ncbi.nlm.nih.gov/articles/PMC2564286
  { id: "1qx7fy8", c: "scienza", d: "Quanti fusi orari ha la Russia?", r: 11, m: 25, u: "fusi orari", x: "Vanno da UTC+2 a UTC+12: quando a Kaliningrad è mattina, in Kamčatka è già sera." },
  // https://en.wikipedia.org/wiki/Time_in_Russia · https://www.timeanddate.com/time/zone/russia
  { id: "1d366ug", c: "italia", d: "Da quanti pezzi di legno diversi è composta una gondola veneziana?", r: 280, m: 10000, u: "pezzi", x: "Per costruirla si usano otto tipi di legno, ed è lunga circa 11 metri." },
  // https://it.wikipedia.org/wiki/Gondola · https://artsandculture.google.com/story/arts-and-crafts-symbols-of-venice-the-squero-and-the-gondola-comitato-giovani-della-commissione-nazionale-italiana-per-l-unesco/NQUhAh7CFgbMIA?hl=en
  { id: "5mf7j2", c: "italia", d: "Quanti giocatori (calcianti) ci sono in ogni squadra del Calcio Storico Fiorentino?", r: 27, m: 50, u: "giocatori", x: "La partita dura 50 minuti, senza sostituzioni, su un campo di sabbia." },
  // https://it.wikipedia.org/wiki/Calcio_storico_fiorentino · https://www.visittuscany.com/en/topevents/calcio-storico-fiorentino/
  { id: "1y0avbs", c: "spettacolo", d: "Quanti pezzi ha il set LEGO del Colosseo di Roma?", r: 9036, m: 200000, u: "pezzi", x: "Quando uscì, nel 2020, era il set LEGO più grande mai fatto." },
  // https://it.wikipedia.org/wiki/Lego · https://brickset.com/sets/10276-1/Colosseum
  { id: "1mr7wr7", c: "arte", d: "Quante tonnellate di vernice servono per ridipingere tutta la Torre Eiffel (si rifà circa ogni 7 anni)?", r: 60, m: 500, u: "tonnellate", x: "Dal 1889 è stata ridipinta a mano per 19 volte." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://www.france.fr/en/article/9-anecdotes-revealing-all-you-need-to-know-about-the-eiffel-tower/
  { id: "7pplp0", c: "arte", d: "Quante piastrelle di ceramica coprono il tetto dell'Opera House di Sydney?", r: 1056006, m: 20000000, u: "piastrelle", x: "Sono state fabbricate in Svezia, in due colori: bianco lucido e crema opaco." },
  // https://en.wikipedia.org/wiki/Sydney_Opera_House · https://www.sydneyoperahouse.com/our-story/the-spherical-solution
  { id: "1rpqbst", c: "record", d: "Quanti giorni ci sono voluti per costruire la struttura dell'Empire State Building, dall'inizio dei lavori?", r: 410, m: 10000, u: "giorni", x: "Fu finito 12 giorni prima del previsto." },
  // https://en.wikipedia.org/wiki/Empire_State_Building · https://www.esbnyc.com/about/facts-figures
  { id: "1n1miyi", c: "natura", d: "Quanti chili pesa il cuore di una giraffa adulta?", r: 11, m: 200, u: "kg", x: "È lungo circa 60 cm e deve spingere il sangue fino alla testa, a quasi due metri sopra di lui." },
  // https://animals.sandiegozoo.org/animals/giraffe · https://en.wikipedia.org/wiki/Giraffe
  { id: "h9mgoy", c: "natura", d: "Quanti metri cubi di legno contiene il tronco di General Sherman, la sequoia gigante della California?", r: 1487, m: 40000, u: "metri cubi", x: "Il tronco pesa circa 1.400 tonnellate ed è considerato il più voluminoso albero vivo al mondo." },
  // https://www.nps.gov/seki/learn/nature/sherman.htm · https://en.wikipedia.org/wiki/General_Sherman_(tree)
  { id: "1gfkrtu", c: "spazio", d: "Quanti giorni è rimasta sulla Stazione Spaziale Samantha Cristoforetti nella sua prima missione (2014-2015)?", r: 199, m: 3000, u: "giorni", x: "Fu il volo più lungo di una donna fino ad allora: ci vollero 199 giorni e 16 ore." },
  // https://it.wikipedia.org/wiki/Samantha_Cristoforetti · https://esa.int/Science_Exploration/Human_and_Robotic_Exploration/Futura/Futura_key_dates_and_facts
  { id: "1odvfep", c: "spazio", d: "Quanti giorni terrestri dura un giorno su Venere, cioè un giro completo su se stesso?", r: 243, m: 1500, u: "giorni", x: "Venere gira così piano che il suo giorno dura più del suo anno, che è di 225 giorni." },
  // https://science.nasa.gov/venus/venus-facts/ · https://en.wikipedia.org/wiki/Venus
  { id: "1racme7", c: "spazio", d: "Quanti giorni terrestri passano su Mercurio da un'alba alla successiva?", r: 176, m: 6000, u: "giorni", x: "Un anno di Mercurio dura solo 88 giorni: in un giorno ne passano due!" },
  // https://science.nasa.gov/mercury/facts/ · https://en.wikipedia.org/wiki/Mercury_(planet)
  { id: "15zmymn", c: "spazio", d: "Quanti minuti durò il primo volo nello spazio di un essere umano, quello di Yuri Gagarin nel 1961?", r: 108, m: 3000, u: "minuti", x: "In quel tempo Gagarin fece un solo giro intorno alla Terra." },
  // https://en.wikipedia.org/wiki/Yuri_Gagarin · https://science.nasa.gov/resource/yuri-gagarin-first-human-in-space/
  { id: "1louz6q", c: "record", d: "Quante ali aveva il Caproni Ca.60, l'enorme aereo italiano del 1921 pensato per portare 100 passeggeri in America?", r: 9, m: 200, u: "ali", x: "Aveva anche 8 motori e volò solo per pochi istanti, nel 1921." },
  // https://it.wikipedia.org/wiki/Caproni_Ca.60 · https://www.geopop.it/transaereo-noviplano-caproni-ca60-progetto-storia-curiosita/
  { id: "cole8s", c: "record", d: "Quante cabine (capsule) ha la ruota panoramica London Eye di Londra?", r: 32, m: 300, u: "cabine", x: "Ce n'è una per ognuno dei 32 quartieri di Londra, ma sono numerate da 1 a 33: manca il 13." },
  // https://en.wikipedia.org/wiki/London_Eye · https://www.londoneye.com/about-us/history/
  { id: "19mrmsu", c: "spazio", d: "In quante lingue ci sono saluti registrati sul Golden Record, il disco d'oro lanciato con le sonde Voyager?", r: 55, m: 1000, u: "lingue", x: "Il disco è largo 30 cm e ha anche suoni della Terra e musiche di tutto il mondo." },
  // https://en.wikipedia.org/wiki/Voyager_Golden_Record · https://science.nasa.gov/mission/voyager/voyager-golden-record-overview
  { id: "k1muum", c: "scienza", d: "Quanti brevetti americani ha ottenuto in tutta la vita l'inventore Thomas Edison?", r: 1093, m: 20000, u: "brevetti", x: "Nessun altro inventore ha mai raggiunto questo numero di brevetti americani." },
  // https://en.wikipedia.org/wiki/Thomas_Edison · https://edison.rutgers.edu/life-of-edison/biography
  { id: "1ic4o2j", c: "storia", d: "Quanti centimetri è alto il quadro della Gioconda di Leonardo, esposto al Louvre?", r: 77, m: 500, u: "cm", x: "È largo 53 cm ed è dipinto su una tavola di legno di pioppo: più piccolo di quanto si pensi." },
  // https://artsandculture.google.com/asset/uQGZ28lYUJ3OGw?hl=en · https://www.studenti.it/gioconda_leonardo_da_vinci.html
  { id: "phsy3s", c: "sport", d: "Quante volte la ginnasta Nadia Comaneci ha preso il punteggio perfetto, il 10, alle Olimpiadi di Montréal?", r: 7, m: 100, u: "volte", x: "Il tabellone non era pronto per il 10 e mostrò «1.00»: lei aveva 14 anni." },
  // https://en.wikipedia.org/wiki/Nadia_Com%C4%83neci · https://www.history.com/this-day-in-history/July-18/nadia-comaneci-first-perfect-10-gymnastics-montreal-olympics
  { id: "ptipj5", c: "corpo", d: "Quante ossa ha un solo piede?", r: 26, m: 150, u: "ossa", x: "7 del tarso, 5 metatarsi e 14 falangi." },
  // https://en.wikipedia.org/wiki/Foot · https://www.treccani.it/enciclopedia/piede/
  { id: "1e1egc0", c: "corpo", d: "Quante ossa ci sono in una sola mano (polso compreso)?", r: 27, m: 600, u: "ossa", x: "8 del polso, 5 del palmo e 14 delle dita." },
  // https://en.wikipedia.org/wiki/Hand · https://ncbi.nlm.nih.gov/books/NBK547684
  { id: "6mhas7", c: "natura", d: "Quanti chilometri è lunga, circa, la dorsale medio-oceanica, la catena di montagne che corre quasi tutta sott'acqua?", r: 65000, m: 1000000, u: "km", x: "È più lunga di una volta e mezza la circonferenza della Terra." },
  // https://oceanexplorer.noaa.gov/?p=1785 · https://www.whoi.edu/ocean-learning-hub/ocean-topics/how-the-ocean-works/seafloor-below/mid-ocean-ridges/
  { id: "13ue6vz", c: "scienza", d: "Quanti metri è profondo il pozzo di Kola, in Russia, il buco più profondo mai scavato dall'uomo?", r: 12262, m: 200000, u: "metri", x: "Si trova nella penisola di Kola, in Russia artica, vicino a Zapolyarny." },
  // https://en.wikipedia.org/wiki/Kola_Superdeep_Borehole · https://www.guinnessworldrecords.com/world-records/66177-deepest-penetration-into-the-earths-crust
  { id: "khpm5w", c: "scienza", d: "Quante volte al secondo un protone fa il giro completo dell'anello da 27 km dell'LHC del CERN?", r: 11245, m: 100000, u: "volte", x: "I protoni viaggiano al 99,9999991% della velocità della luce." },
  // https://public-archive.web.cern.ch/en/LHC/Facts-en.html · https://en.wikipedia.org/wiki/Large_Hadron_Collider
  { id: "1m1ad5m", c: "spazio", d: "A quanti chilometri all'ora corre, circa, la Terra lungo la sua orbita intorno al Sole?", r: 107200, m: 5000000, u: "km/h", x: "Fa quasi 30 chilometri ogni secondo, e noi non ce ne accorgiamo." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html · https://en.wikipedia.org/wiki/Orbital_speed
  { id: "1gw1roq", c: "scienza", d: "Da quanti pezzi di ferro è formata la struttura della Torre Eiffel?", r: 18038, m: 400000, u: "pezzi", x: "Per unirli ci sono voluti 2,5 milioni di rivetti." },
  // https://www.asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/eiffel-tower · https://en.wikipedia.org/wiki/Eiffel_Tower
  { id: "13v4g0g", c: "sport", d: "Quanti game in tutto ha avuto Isner contro Mahut a Wimbledon 2010, la partita di tennis più lunga di sempre?", r: 183, m: 4000, u: "game", x: "Durò 11 ore e 5 minuti, spalmate su tre giorni." },
  // https://en.wikipedia.org/wiki/Isner%E2%80%93Mahut_match_at_the_2010_Wimbledon_Championships · https://www.dawn.com/news/900657
  { id: "19jk8od", c: "record", d: "Quanti metri, arrotondati, era lunga la pizza da record Guinness fatta sul lungomare di Napoli nel 2016?", r: 1854, m: 40000, u: "metri", x: "Per cuocerla furono usati cinque forni, spostati di 100 metri ogni mezz'ora." },
  // https://www.scattidigusto.it/record-pizza-piu-lunga-mondo-napoli · https://www.panorama.it/attualita/a-napoli-la-pizza-piu-lunga-del-mondo
  { id: "1xap6ou", c: "record", d: "Quanti chili pesava il tiramisù da record Guinness preparato a Gemona del Friuli nel maggio 2015?", r: 3015, m: 25000, u: "chili", x: "Lo prepararono circa 200 persone, tra cui 30 pasticceri della zona." },
  // https://www.guinnessworldrecords.com/news/2015/5/video-world-record-for-worlds-largest-tiramisu-returns-to-italy-379872 · https://www.thelocal.com/20150526/italian-town-sets-new-tiramisu-record
  { id: "11stg8", c: "record", d: "Quanti chilometri è lunga la Grande Muraglia cinese secondo il rilievo ufficiale del 2012, contando tutti i suoi rami?", r: 21196, m: 50000, u: "km", x: "Prima del rilievo si pensava fosse lunga circa 8.850 km: ne è risultata più del doppio." },
  // https://www.cbc.ca/news/world/great-wall-of-china-even-longer-than-previously-thought-1.1263111 · https://www.bloomberg.com/news/2012-06-05/china-s-great-wall-found-to-measure-more-than-20-000-kilometers.html
  { id: "1ggl29d", c: "spazio", d: "Quante Terre ci starebbero dentro il Sole, contando il volume, circa?", r: 1300000, m: 5000000, u: "Terre", x: "Il Sole è largo circa 109 volte la Terra." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html · https://en.wikipedia.org/wiki/Sun
  { id: "qzkjqg", c: "spazio", d: "Quanti gradi Celsius ci sono in media sulla superficie di Venere?", r: 464, m: 20000, u: "°C", x: "Su Mercurio, molto più vicino al Sole, in media sono solo 167 °C." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html · https://en.wikipedia.org/wiki/Venus
  { id: "6hgfuf", c: "cibo", d: "Quanti secondi può durare al massimo la cottura di una pizza napoletana STG nel forno a legna?", r: 90, m: 300, u: "secondi", x: "Il disciplinare chiede una cottura tra 60 e 90 secondi." },
  // https://eur-lex.europa.eu/eli/reg/2010/97/oj · https://ilfattoalimentare.it/pizza-napoletana-disciplinare.html
  { id: "1sly1kk", c: "cibo", d: "Quanti chili circa di burro sono serviti per il panettone più grande del mondo, fatto a Milano nel 2018?", r: 38, m: 2000, u: "chili", x: "Lo hanno preparato sei pasticceri in circa 100 ore di lavoro." },
  // https://www.guinnessworldrecords.com/world-records/374214-the-biggest-panetone-of-the-world · https://www.dissapore.com/notizie/milano-il-panettone-piu-grande-del-mondo-e-questo/
  { id: "uq9y06", c: "cibo", d: "Quanti savoiardi sono serviti per il tiramisù lungo 273 metri fatto a Milano nel 2019?", r: 50000, m: 1000000, u: "savoiardi", x: "Il tiramisù era lungo 273,5 metri." },
  // https://www.guinnessworldrecords.com/news/commercial/2019/4/galbani-produces-worlds-longest-tiramisu-before-giving-portions-to-childrens-ho · https://www.ladige.it/salute-e-benessere/a-milano-tiramisu-da-record-con-50-mila-savoiardi-entra-nel-guinness-dei-primati-bqyh9pzn
  { id: "5nz5u1", c: "sport", d: "Quanti centimetri saltò Bob Beamon in lungo alle Olimpiadi di Città del Messico 1968?", r: 890, m: 10000, u: "centimetri", x: "Il record mondiale durò 23 anni: nel 1991 Mike Powell saltò 8,95 metri." },
  // https://en.wikipedia.org/wiki/Bob_Beamon · https://worldathletics.org/competitions/heritage/news/bob-beamon-890m-long-jump-world-record-50th-a
  { id: "hbwjwf", c: "natura", d: "Quanti km percorre in un anno, circa e in media, una sterna artica tra Groenlandia e Antartide, andata e ritorno?", r: 70900, m: 1000000, u: "km", x: "Nello studio il giro più lungo di un singolo uccello è arrivato a 81.600 km." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC2836663/ · https://www.nationalgeographic.com/animals/article/100111-worlds-longest-migration-arctic-tern-bird
  { id: "1llaw6q", c: "natura", d: "Quanti chilometri ha volato, circa, senza mai posarsi una giovane pittima minore dall'Alaska alla Tasmania nel 2022?", r: 13560, m: 50000, u: "km", x: "Il volo è durato 11 giorni e un'ora, senza mangiare né riposare." },
  // https://www.guinnessworldrecords.com/world-records/86385-longest-non-stop-migration-by-a-bird · https://earthsky.org/earth/longest-nonstop-bird-flight-world-record-bar-tailed-godwit-2022/
  { id: "15jcc0x", c: "storia", d: "Quanto è durato, in secondi, il volo più lungo dei fratelli Wright il 17 dicembre 1903, il quarto di quel giorno?", r: 59, m: 2000, u: "secondi", x: "Il primo volo di quel giorno durò solo 12 secondi." },
  // https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000 · https://en.wikipedia.org/wiki/Wright_Flyer
  { id: "bn9wt6", c: "record", d: "Quanti esemplari di Concorde, l'aereo supersonico, sono stati costruiti in tutto, compresi prototipi e collaudi?", r: 20, m: 1000, u: "aerei", x: "Solo 14 volarono in servizio con Air France e British Airways, 7 a testa." },
  // https://en.wikipedia.org/wiki/List_of_Concorde_aircraft · https://www.theregister.com/2023/10/24/20_years_concorde
  { id: "1rqyxex", c: "record", d: "Quante stanze ha in tutto Buckingham Palace, la residenza reale di Londra, bagni e uffici compresi?", r: 775, m: 10000, u: "stanze", x: "Di queste, 78 sono bagni, 92 uffici e 188 camere per il personale." },
  // https://www.royal.uk/royal-residences-buckingham-palace · https://en.wikipedia.org/wiki/Buckingham_Palace
  { id: "rfb82m", c: "storia", d: "In quanti giorni, secondo l'iscrizione sul monumento, doveva essere finita la Piramide Cestia di Roma?", r: 330, m: 2500, u: "giorni", x: "Lo dice la sua iscrizione in latino: «diebus CCCXXX». La piramide è alta più di 36 metri." },
  // https://turismoroma.it/en/places/pyramid-caius-cestius · https://it.wikipedia.org/wiki/Piramide_Cestia
  { id: "jm49pq", c: "natura", d: "Quanti mesi dura la gravidanza di un'elefantessa africana, tra le più lunghe dei mammiferi di terra?", r: 22, m: 150, u: "mesi", x: "Per l'elefante asiatico si va da 18 a 22 mesi." },
  // https://en.wikipedia.org/wiki/African_elephant · https://www.ifaw.org/journal/animals-with-long-gestations
  { id: "10qpjpw", c: "natura", d: "Quanti cromosomi ha un mulo, figlio di una cavalla e di un asino?", r: 63, m: 1000, u: "cromosomi", x: "32 vengono dalla cavalla e 31 dall'asino." },
  // https://en.wikipedia.org/wiki/Mule · https://horses.extension.org/why-can-mules-not-reproduce/
  { id: "1r7kixz", c: "natura", d: "Quanti cuori ha un polpo?", r: 3, m: 20, u: "cuori", x: "Uno porta il sangue al corpo, gli altri due alle branchie." },
  // https://en.wikipedia.org/wiki/Common_octopus · https://www.discoverwildlife.com/animal-facts/marine-animals/why-octopuses-have-three-hearts-when-three-are-better-than-one
  { id: "1l9mf06", c: "corpo", d: "Quanti denti da latte ha un bambino quando ha messo tutta la prima dentatura?", r: 20, m: 400, u: "denti", x: "Sono già tutti nelle gengive alla nascita; verso i 6 anni cominciano a lasciare il posto a quelli nuovi." },
  // https://www.mouthhealthy.org/all-topics-a-z/baby-teeth · https://myhealth.alberta.ca/Health/pages/conditions.aspx?hwid=ug3196
  { id: "uht8c3", c: "corpo", d: "Quanti muscoli fanno muovere ogni singolo occhio?", r: 6, m: 100, u: "muscoli", x: "Quattro dritti e due obliqui." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC4330271 · https://en.wikipedia.org/wiki/Extraocular_muscles
  { id: "qjacrp", c: "natura", d: "Quanti giorni deve covare una gallina un uovo fecondato prima che si schiuda il pulcino?", r: 21, m: 400, u: "giorni", x: "Per un'anatra servono 28 giorni, per una quaglia 17-18." },
  // https://extension.umd.edu/resource/hatching-eggs-home-fs-1114 · https://lancaster.unl.edu/4h/embryology/candling
  { id: "jh12nx", c: "natura", d: "Quanti denti ha in bocca un coniglio adulto?", r: 28, m: 200, u: "denti", x: "I loro denti non smettono mai di crescere, per questo i conigli rosicchiano sempre." },
  // https://rabbit.org/?p=3484 · https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/how-to-check-your-rabbits-teeth
  { id: "2c5v2y", c: "corpo", d: "Quante paia di nervi escono direttamente dal cervello di una persona (i nervi cranici)?", r: 12, m: 300, u: "paia", x: "Il primo è quello dell’olfatto, il secondo quello della vista." },
  // https://medlineplus.gov/ency/imagepages/20013.htm · https://en.wikipedia.org/wiki/Cranial_nerves
  { id: "7bkj4z", c: "natura", d: "Quanti occhi ha in tutto un'ape mellifera, contando anche quelli piccolini sopra la testa?", r: 5, m: 25, u: "occhi", x: "Due sono grandi ai lati, tre piccoli in cima alla testa che sentono la luce." },
  // https://www.iflscience.com/how-many-eyes-do-bees-have-76910 · https://pmc.ncbi.nlm.nih.gov/articles/PMC3928595
  { id: "1cc7s9x", c: "cibo", d: "Quanti chili pesava l'arancino gigante da record Guinness fatto a Messina nel 2023? (arrotonda al chilo)", r: 56, m: 1000, u: "chili", x: "Era alto 60 cm e largo 55 cm, ed è stato fatto in piazza Duomo." },
  // https://www.guinnessworldrecords.com/news/commercial/2023/11/worlds-largest-arancino-fed-hundreds-of-people-after-being-unveiled-in-italy-761240 · https://www.balarm.it/news/in-sicilia-c-e-l-arancino-piu-grande-al-mondo-il-nuovo-record-supera-i-56-chili-di-bonta-139766
  { id: "vqhhl5", c: "spettacolo", d: "Circa quante canne ha il grande organo del Duomo di Milano?", r: 15800, m: 200000, u: "canne", x: "La più alta supera i 9 metri, la più piccola misura pochi centimetri." },
  // https://www.fondazionebracco.com/wp-content/uploads/Comunicato-Stampa-15.800-note-per-il-Duomo-di-Milano.pdf · https://www.milanofree.it/tradizioni/storia/organi-storici-nelle-chiese-di-milano.html
  { id: "u7qfdx", c: "storia", d: "Quanti giorni impiegò la giornalista Nellie Bly a fare il giro del mondo, nel 1889-1890?", r: 72, m: 2000, u: "giorni", x: "Il suo viaggio fu ispirato dal romanzo di Jules Verne: il suo eroe ce ne metteva 80." },
  // https://en.wikipedia.org/wiki/Nellie_Bly · https://www.mentalfloss.com/history/nellie-blys-72-day-trip-around-world
  { id: "1cgebm0", c: "storia", d: "Quanti chili pesa il Codex Gigas, il più grande manoscritto medievale arrivato fino a noi?", r: 75, m: 1000, u: "kg", x: "Secondo la tradizione servì la pelle di 160 animali per fare le sue pagine." },
  // https://en.wikipedia.org/wiki/Codex_Gigas · https://bookriot.com/2015/07/15/10-things-know-devils-bible/
  { id: "wzwaje", c: "corpo", d: "Quanti millimetri era alto Chandra Bahadur Dangi, l'uomo adulto più basso mai misurato?", r: 546, m: 20000, u: "mm", x: "Per il record fu misurato tre volte in 24 ore." },
  // https://it.wikipedia.org/wiki/Chandra_Bahadur_Dangi · https://www.guinnessworldrecords.com/news/2012/2/shortest-man-world-record-its-official%21-chandra-bahadur-dangi-is-smallest-adult-of-all-time
  { id: "pv7c78", c: "corpo", d: "Quanti millimetri misurava la lingua di Nick Stoeberl nel 2012, dalla punta al centro del labbro superiore chiuso?", r: 101, m: 2000, u: "mm", x: "Era la lingua più lunga di un uomo; il record prima era del britannico Stephen Taylor." },
  // http://www.guinnessworldrecords.com/world-records/longest-tongue · https://nbcbayarea.com/news/local/nick-stoeberl-of-santa-cruz-has-longest-tongue-in-recorded-history-guinness-book-of-world-records/126223
  { id: "1ftvu25", c: "corpo", d: "Quanti millimetri misuravano i capelli di Xie Qiuping, la donna con i capelli più lunghi mai misurati?", r: 5627, m: 50000, u: "mm", x: "Li faceva crescere dal 1973, da quando aveva 13 anni." },
  // https://www.guinnessworldrecords.com/world-records/longest-hair-(female) · https://en.wikipedia.org/wiki/Xie_Qiuping
  { id: "aybty5", c: "corpo", d: "Da quante ossa è formato il viso, senza contare il cranio?", r: 14, m: 100, u: "ossa", x: "La mandibola è l'unico osso mobile della testa, a parte gli ossicini dell'orecchio." },
  // https://en.wikipedia.org/wiki/List_of_bones_of_the_human_skeleton · https://www.kenhub.com/en/library/anatomy/the-viscerocranium
  { id: "k3jqph", c: "scienza", d: "Quanti rivetti, cioè chiodi di ferro, tengono insieme i pezzi della Torre Eiffel (circa)?", r: 2500000, m: 50000000, u: "rivetti", x: "Solo un terzo di questi rivetti fu messo direttamente sul posto." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://artsandculture.google.com/exhibit/AQIqOkVv
  { id: "1c2kudx", c: "corpo", d: "Quante vertebre mobili (cervicali, toraciche e lombari) ha di solito la colonna vertebrale di un adulto?", r: 24, m: 600, u: "vertebre", x: "Sotto ci sono il sacro e il coccige: nell'adulto 9 vertebre unite fra loro." },
  // https://en.wikipedia.org/wiki/Vertebral_column · https://humananatomy.host.dartmouth.edu/BHA/public_html/part_7/chapter_39.html
  { id: "17opi4x", c: "corpo", d: "Quanti molari ha una persona adulta con la dentatura permanente completa, denti del giudizio compresi?", r: 12, m: 50, u: "molari", x: "I denti permanenti completi sono 32." },
  // https://starbene.it/medicina-a-z/denti · https://www.my-personaltrainer.it/dentizione.html
  { id: "1x8ybdn", c: "arte", d: "Per quanti anni è stata programmata l'esecuzione di un brano di John Cage con un organo in una chiesa tedesca?", r: 639, m: 2500, u: "anni", x: "È cominciata nel 2001: ogni tanto un accordo cambia e la gente va a sentire la nota nuova." },
  // https://en.wikipedia.org/wiki/As_Slow_as_Possible · https://www.halberstadt.de/en/john-cage-organ-project.html
  { id: "atbhx9", c: "arte", d: "Quante volte, secondo la scritta sulla partitura, va suonato di fila il breve motivo di «Vexations» di Satie?", r: 840, m: 2500, u: "volte", x: "Eseguirlo tutto di fila a New York nel 1963 richiese più di 18 ore e una squadra di pianisti." },
  // https://en.wikipedia.org/wiki/Vexations · https://www.euronews.com/culture/2025/01/29/840-encores-igor-levit-and-marina-abramovic-plan-a-mammoth-20-hour-erik-satie-performance
  { id: "phovf2", c: "arte", d: "In quanti giorni Handel scrisse tutta la musica del «Messiah», quello del celebre «Alleluia»?", r: 24, m: 750, u: "giorni", x: "Lavorò quasi senza pause: circa una settimana per ciascuna delle tre parti." },
  // https://en.wikipedia.org/wiki/Messiah_(Handel) · https://theconversation.com/decoding-the-music-masterpieces-handels-messiah-oratorio-composed-in-just-24-days-151092
  { id: "1x4lbp9", c: "arte", d: "Quante parole diverse usa Dr. Seuss in «Green Eggs and Ham», scritto per vincere una scommessa?", r: 50, m: 2000, u: "parole", x: "Il suo editore pensava che non ce l'avrebbe fatta: il libro prima aveva usato 236 parole diverse." },
  // https://en.wikipedia.org/wiki/Green_Eggs_and_Ham · https://www.pbs.org/newshour/arts/8-things-didnt-know-dr-seuss
  { id: "aawjx", c: "arte", d: "Quanti figli ebbe in tutto Johann Sebastian Bach, con le sue due mogli?", r: 20, m: 200, u: "figli", x: "Diversi diventarono musicisti famosi, come Carl Philipp Emanuel e Johann Christian." },
  // https://en.wikipedia.org/wiki/Johann_Sebastian_Bach · https://www.classicfm.com/composers/bach/guides/bach-facts/bach-children/
  { id: "1621qz0", c: "arte", d: "Quante stampe contiene la serie «Trentasei vedute del monte Fuji» di Hokusai, quella con la Grande Onda?", r: 46, m: 500, u: "stampe", x: "Dopo il grande successo ne furono aggiunte altre dieci, ma il titolo restò lo stesso." },
  // https://en.wikipedia.org/wiki/Thirty-six_Views_of_Mount_Fuji · https://www.ebsco.com/research-starters/history/thirty-six-views-mount-fuji
  { id: "ypff7c", c: "arte", d: "In quanti giorni Stendhal dettò «La Certosa di Parma», uno dei grandi romanzi dell'Ottocento?", r: 52, m: 500, u: "giorni", x: "Lo dettò senza fermarsi, dal 4 novembre al 26 dicembre 1838." },
  // https://en.wikipedia.org/wiki/The_Charterhouse_of_Parma · https://www.napoleon-empire.org/en/personalities/stendhal.php
  { id: "1pltgl2", c: "arte", d: "Quante strisce di Peanuts, quelle di Snoopy, ha disegnato Charles Schulz in cinquant'anni?", r: 17897, m: 200000, u: "strisce", x: "Le fece tutte da solo, anche scritte e colori, senza mai un aiutante." },
  // https://en.wikipedia.org/wiki/Peanuts · https://www.mentalfloss.com/entertainment/good-grief-18-beloved-facts-about-peanuts
  { id: "195kks0", c: "arte", d: "Quanti anni ci sono voluti per costruire il Duomo di Colonia, dalla prima pietra al giorno della fine?", r: 632, m: 10000, u: "anni", x: "Per secoli i lavori restarono fermi: la parte finale fu fatta con tecniche moderne." },
  // https://en.wikipedia.org/wiki/Cologne_Cathedral · https://www.koeln.de/tourismus/sehenswertes/geschichte-des-koelner-doms/
  { id: "1escxj0", c: "storia", d: "Quanti giorni furono «saltati» nel calendario quando nel 1582 si passò al calendario gregoriano, quello che usiamo oggi?", r: 10, m: 60, u: "giorni", x: "Al giovedì 4 ottobre 1582 seguì direttamente il venerdì 15 ottobre." },
  // https://en.wikipedia.org/wiki/Gregorian_calendar · https://www.timeanddate.com/calendar/julian-gregorian-switch.html
  { id: "430xm9", c: "storia", d: "Quanti minuti durò nel 1783 il primo volo in mongolfiera con a bordo una pecora, un'anatra e un gallo?", r: 8, m: 75, u: "minuti", x: "Alzarsi in volo davanti al re e alla corte fu il debutto dei passeggeri a quattro zampe e con le ali." },
  // https://en.wikipedia.org/wiki/Montgolfier_brothers · https://en.chateauversailles.fr/discover/history/key-dates/first-hot-air-balloon-flight
  { id: "72tq7", c: "storia", d: "Per quanti anni restò lontano da Venezia Marco Polo, tra la partenza per l'Oriente e il ritorno a casa?", r: 24, m: 1000, u: "anni", x: "Solo il viaggio per arrivare in Cina durò più di tre anni." },
  // https://en.wikipedia.org/wiki/Marco_Polo · https://www.focus.it/cultura/storia/marco-polo-viaggiatore-in-oriente
  { id: "dr4yv0", c: "storia", d: "Quanti giorni durò l'anno 46 a.C., quando Giulio Cesare rimise in ordine il calendario aggiungendo mesi in più?", r: 445, m: 20000, u: "giorni", x: "Fu chiamato «anno della confusione»: il nuovo calendario partì solo l'anno dopo." },
  // https://en.wikipedia.org/wiki/Year_of_Confusion · https://robinfo.oma.be/en/astro-info/calendar/the-roman-and-julian-calendars/
  { id: "c40zgm", c: "storia", d: "Quanti figli diede alla luce in tutto l'imperatrice Maria Teresa d'Austria, madre di Maria Antonietta?", r: 16, m: 50, u: "figli", x: "Tra loro anche Maria Antonietta, la futura regina di Francia." },
  // https://en.wikipedia.org/wiki/Maria_Theresa · https://www.habsburger.net/en/chapter/maria-theresas-children
  { id: "1i28cnv", c: "cibo", d: "Quante varietà diverse di mele esistono nel mondo?", r: 7500, m: 75000, u: "varietà" },
  // https://en.wikipedia.org/wiki/Apple · https://www.uvm.edu/extension/news/all-about-apples
  { id: "1w0ozxf", c: "cibo", d: "Quante bollicine ci sono circa in una flûte, con 100 ml di champagne versati dritti?", r: 1000000, m: 20000000, u: "bollicine", x: "Per anni si è detto 15 milioni: un conto più attento ha corretto la cifra." },
  // https://www.sciencedaily.com/releases/2014/04/140402110004.htm · https://physicsworld.com/a/six-secrets-of-champagne/
  { id: "142mz", c: "cibo", d: "Quanti litri di birra sono stati bevuti all'Oktoberfest di Monaco nel 2019?", r: 7300000, m: 200000000, u: "litri", x: "Nello stesso anno sono stati mangiati 124 buoi arrosto." },
  // https://www.t-online.de/leben/aktuelles/id_84469098/oktoberfest-2019-alle-zahlen-zum-abschluss-der-wiesn-in-muenchen.html · https://www.iamexpat.ch/lifestyle/lifestyle-news/oktoberfest-2019-review-numbers
  { id: "cmjgql", c: "cibo", d: "Quante erbe, piante e fiori ci sono nella ricetta segreta dello Chartreuse, il liquore dei monaci?", r: 130, m: 1500, u: "piante", x: "La ricetta esatta la conoscono solo due monaci alla volta." },
  // https://en.wikipedia.org/wiki/Chartreuse_(liqueur) · https://www.chartreuse.fr/en/histoire/how-chartreuse-is-made-today/
  { id: "1mcufe4", c: "cibo", d: "Quanti litri d'acqua servono circa per far crescere i chicchi di una sola tazza di caffè?", r: 140, m: 1500, u: "litri", x: "Per un hamburger se ne contano circa 2.400 litri." },
  // https://en.wikipedia.org/wiki/Water_footprint · https://www.scientificamerican.com/article/how-big-is-your-water-footprint/
  { id: "1gbqzqc", c: "corpo", d: "Quante volte batte il cuore di una persona in un solo giorno (circa)?", r: 100000, m: 750000, u: "battiti" },
  // https://www.bhf.org.uk/informationsupport/how-a-healthy-heart-works · https://www.texasheart.org/heart-health/heart-information-center/topics/heart-anatomy/
  { id: "1vbsjml", c: "corpo", d: "Quanti globuli rossi produce il corpo umano in ogni singolo secondo (circa)?", r: 2000000, m: 15000000, u: "globuli rossi", x: "Nascono nel midollo osseo e poi viaggiano per tutti i vasi sanguigni." },
  // https://medlineplus.gov/ency/anatomyvideos/000104.htm · https://stanfordbloodcenter.org/red_blood_cells-2/
  { id: "qa5f97", c: "corpo", d: "Quanti centimetri misurava in tutto la barba di Hans Langseth, la più lunga mai misurata?", r: 533, m: 20000, u: "cm", x: "Nel 1967 la barba fu donata allo Smithsonian, il grande museo di Washington." },
  // https://www.guinnessworldrecords.com/world-records/longest-beard-male · https://en.wikipedia.org/wiki/Hans_Langseth
  { id: "nfo8qa", c: "corpo", d: "Quanti millimetri misuravano in tutto le cinque unghie della mano sinistra di Shridhar Chillal, un record?", r: 9096, m: 500000, u: "mm", x: "Non le tagliava dal 1952: le ha tagliate nel 2018 e il solo pollice era lungo quasi 2 metri." },
  // https://www.guinnessworldrecords.com/world-records/67701-longest-fingernails-single-hand-ever · https://en.wikipedia.org/wiki/Shridhar_Chillal
  { id: "11nwrlh", c: "corpo", d: "Quanti metri sarebbe lungo il DNA di una sola cellula umana se lo stendessi tutto in fila (circa)?", r: 2, m: 15, u: "metri" },
  // https://sciencenews.org/article/art-dna-folding · https://www.salk.edu/news-release/salk-scientists-solve-longstanding-biologica
  { id: "icocat", c: "corpo", d: "Per quante ore di fila rimase sveglio lo studente americano Randy Gardner nel 1964, per il suo record (circa)?", r: 264, m: 1000, u: "ore", x: "Poi dormì 14 ore filate; al decimo giorno batté a flipper il ricercatore del sonno William Dement." },
  // https://en.wikipedia.org/wiki/Randy_Gardner_(record_holder) · https://laist.com/news/npr-news/lessons-from-sleeplessness-the-60th-anniversary-of-randy-gardners-world-record
  { id: "gfwt75", c: "corpo", d: "Quanti litri di sangue pompa il cuore di una persona in un solo giorno (circa)?", r: 7500, m: 60000, u: "litri" },
  // https://www.texasheart.org/heart-health/heart-information-center/topics/heart-anatomy/ · https://my.clevelandclinic.org/health/body/circulatory-and-cardiovascular-system
  { id: "tig12b", c: "corpo", d: "Quanti anni ha vissuto Jeanne Calment, la persona più longeva mai documentata (anni compiuti)?", r: 122, m: 2000, u: "anni", x: "Nel 1996 incise anche un CD in cui parla sopra basi musicali, rap compreso." },
  // http://www.guinnessworldrecords.com/world-records/oldest-person · https://en.wikipedia.org/wiki/Jeanne_Calment
  { id: "gqmz81", c: "corpo", d: "Quanti passi fa in un'ora un bimbo di 12-19 mesi che impara a camminare, secondo uno studio di New York?", r: 2368, m: 75000, u: "passi", x: "In quell'ora percorre circa 700 metri." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC3591461 · https://www.bps.org.uk/research-digest/why-do-toddlers-bother-learning-walk
  { id: "e5q0k5", c: "corpo", d: "Quante volte cade in un'ora un bimbo di 12-19 mesi che impara a camminare, secondo uno studio di New York?", r: 17, m: 150, u: "cadute", x: "In un'ora i piccoli restano in movimento solo per circa un terzo del tempo." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC3591461 · https://www.bps.org.uk/research-digest/why-do-toddlers-bother-learning-walk
  { id: "rhlhpv", c: "corpo", d: "Quanti volti diversi conosce in media una persona, tra amici, parenti e personaggi famosi, secondo uno studio?", r: 5000, m: 50000, u: "volti", x: "Da persona a persona si va da circa 1.000 a circa 10.000 volti." },
  // https://www.york.ac.uk/news-and-events/news/2018/research/never-forget-a-face/ · https://eprints.whiterose.ac.uk/id/eprint/137103/
  { id: "148wtt0", c: "corpo", d: "Quanti metri sarebbe lungo l'intero apparato digerente di un adulto, se lo si potesse stendere (circa)?", r: 9, m: 300, u: "metri", x: "Sta tutto arrotolato nella pancia: la parte più lunga è l'intestino tenue." },
  // https://my.clevelandclinic.org/health/body/7041-digestive-system · https://kidshealth.org/en/parents/digestive-system.html
  { id: "achbzd", c: "corpo", d: "Quanti chilometri sarebbero lunghi tutti i vasi sanguigni di una persona, messi in fila uno dopo l'altro (circa)?", r: 96000, m: 1500000, u: "km", x: "Basterebbero per fare più di due volte il giro della Terra." },
  // https://www.texasheart.org/heart-health/heart-information-center/topics/cardiovascular-system/ · https://health.clevelandclinic.org/facts-about-the-heart
  { id: "z166bz", c: "corpo", d: "Quante espressioni del viso, comprese quelle «miste» come «felicemente sorpreso», trovò uno studio del 2014?", r: 21, m: 500, u: "espressioni", x: "Prima se ne contavano solo 6: felice, triste, impaurito, arrabbiato, sorpreso e disgustato." },
  // https://news.osu.edu/computer-maps-21-distinct-emotional-expressions--even-happily-disgusted/ · https://time.com/43758/human-faces-can-express-at-least-21-distinct-emotions/
  { id: "8b4qvo", c: "natura", d: "Quanti centimetri può crescere al massimo in un solo giorno il bambù, la pianta più veloce del mondo?", r: 91, m: 2500, u: "cm" },
  // https://www.guinnessworldrecords.com/world-records/fastest-growing-plant · https://www.discoverwildlife.com/plant-facts/whats-the-fastest-growing-plant
  { id: "8c5fz5", c: "natura", d: "Quanti fiori devono visitare, circa, le api di un alveare per fare una libbra (454 g) di miele?", r: 2000000, m: 50000000, u: "fiori" },
  // https://news.cals.wisc.edu/?p=10419 · https://www.usgs.gov/media/images/honey-straight-hive
  { id: "12h1xps", c: "natura", d: "Quante volte al minuto può battere, al massimo, il cuore di un colibrì in piena attività?", r: 1200, m: 7500, u: "battiti", x: "Il cuore di un piccione in volo ne fa circa la metà." },
  // https://www.audubon.org/news/hummingbird-hearts-beat-10-times-faster-yours · https://www.sciencefocus.com/nature/how-the-hummingbird-evolved-the-animal-kingdoms-most-remarkable-flying-abilities
  { id: "3uip2c", c: "natura", d: "Quanti anni aveva, circa, il tessuto di semi siberiani con cui nel 2012 i russi hanno fatto rinascere una pianta?", r: 32000, m: 150000, u: "anni", x: "Era sepolto a 38 metri sotto il permafrost e la nuova pianta ha fatto fiori e semi." },
  // https://www.guinnessworldrecords.com/world-records/102261-oldest-regenerated-plant · https://www.nationalgeographic.com/science/article/120221-oldest-seeds-regenerated-plants-science
  { id: "1wqb7ux", c: "natura", d: "Quanti anni aveva circa il seme di palma da dattero trovato a Masada che nel 2005 è germogliato?", r: 2000, m: 30000, u: "anni", x: "La pianta è stata chiamata Matusalemme, dal nome del personaggio più longevo della Bibbia." },
  // https://www.nationalgeographic.com/science/article/051122-old-plant-seed-food · https://www.sciencefriday.com/articles/a-date-palm-named-methuselah/
  { id: "kgb27a", c: "natura", d: "Quanti minuscoli dentini ha, circa, la bocca di uno squalo balena, il pesce più grande del mondo?", r: 3000, m: 30000, u: "dentini", x: "Ne ha di minuscoli anche attorno agli occhi." },
  // https://kids.nationalgeographic.com/animals/fish/facts/whale-sharks · https://www.ifaw.org/animals/whale-sharks
  { id: "18o50wv", c: "natura", d: "Quanti oggetti diversi sapeva chiamare per nome Chaser, la cagna border collie più brava a imparare le parole?", r: 1022, m: 10000, u: "oggetti", x: "Gli studiosi si fermarono dopo tre anni di addestramento solo per mancanza di tempo, non perché non ne imparasse altri." },
  // https://www.sciencedaily.com/releases/2011/01/110106144252.htm · https://en.wikipedia.org/wiki/Chaser_(dog)
  { id: "ztpatz", c: "natura", d: "Quanti fusti (alberi) ha circa Pando, il bosco di pioppi dello Utah che in realtà è un unico essere vivente?", r: 47000, m: 1500000, u: "fusti", x: "È considerato l'essere vivente più pesante del mondo." },
  // https://qanr.usu.edu/western-aspen-alliance/pando/sizing-up · https://en.wikipedia.org/wiki/Pando_(tree)
  { id: "ssuaou", c: "natura", d: "Quanti anni è vissuta Ming, la vongola islandese più vecchia mai trovata?", r: 507, m: 2000, u: "anni", x: "Secondo National Geographic aveva 52 anni quando Elisabetta I salì al trono d'Inghilterra." },
  // https://www.guinnessworldrecords.com/world-records/oldest-mollusc · https://www.nationalgeographic.com/news/2013/11/131116-oldest-clam-dead-ming-science-ocean-507/
  { id: "2qx3wb", c: "natura", d: "Quanti minuti è rimasto sott'acqua lo zifio che nel 2020 ha fatto l'immersione più lunga mai misurata per un mammifero?", r: 222, m: 2500, u: "minuti", x: "Il record precedente era di 137 minuti e mezzo: due ore e un quarto." },
  // https://www.guinnessworldrecords.com/world-records/341455-longest-dive-by-a-mammal · https://www.sciencenews.org/article/cuviers-beaked-whale-longest-record-dive
  { id: "12ja73x", c: "natura", d: "Un grifone di Rüppell fu urtato da un aereo sopra l'Africa nel 1973: a quanti metri di quota volava?", r: 11300, m: 75000, u: "metri", x: "Il record non è mai stato battuto da un uccello." },
  // https://www.guinnessworldrecords.com/world-records/70927-highest-flying-birds · https://www.discoverwildlife.com/animal-facts/birds/how-high-birds-fly
  { id: "13jwpmu", c: "natura", d: "Quanti chilometri ha nuotato in 172 giorni, andata e ritorno tra Russia e Messico, la balena grigia Varvara?", r: 22511, m: 600000, u: "km", x: "È la migrazione di andata e ritorno più lunga mai registrata per un mammifero." },
  // https://www.nationalgeographic.com/animals/article/150414-gray-whale-pacific-migration-endangered-ocean-animal-science · https://phys.org/news/2015-04-migrating-whale-distance.html
  { id: "ypp0rk", c: "natura", d: "Quanti anni è vissuta Creme Puff, la gatta più longeva del mondo secondo il Guinness?", r: 38, m: 500, u: "anni", x: "Il suo padrone aveva trasformato il garage in un cinema con documentari sulla natura." },
  // https://www.guinnessworldrecords.com/world-records/oldest-cat-ever · https://en.wikipedia.org/wiki/Creme_Puff_(cat)
  { id: "1h74fnl", c: "natura", d: "Quanti anni è vissuto Tish, il pesce rosso più longevo mai registrato?", r: 43, m: 2000, u: "anni", x: "Lo vinse a sette anni a una bancarella di fiera, nel 1956, nel nord dell'Inghilterra." },
  // https://www.guinnessworldrecords.com/world-records/70745-oldest-goldfish-ever · https://www.odditycentral.com/news/oldest-goldfish-ever-was-so-old-its-scales-turned-silver.html
  { id: "kgg3ne", c: "natura", d: "Quante volte il proprio peso riesce a trascinare lo scarabeo stercorario Onthophagus taurus, l'insetto più forte?", r: 1141, m: 10000, u: "volte", x: "Per un essere umano di 70 kg sarebbe come trascinare circa 80 tonnellate, il peso di sei autobus a due piani." },
  // https://www.abc.net.au/science/articles/2010/03/25/2855697.htm · https://www.discovermagazine.com/the-mightiest-mite-dung-beetle-is-crowned-worlds-strongest-bug-1403
  { id: "t78x3y", c: "natura", d: "Quanti anni aveva nel 2018 Italus, il pino loricato del Pollino considerato l'albero datato più vecchio d'Europa?", r: 1230, m: 20000, u: "anni", x: "Il suo anello più antico risale al 789 d.C. e il centro del tronco è vuoto." },
  // https://www.nationalgeographic.com/science/article/oldest-tree-europe-italy-pine-climate-science · https://www.discovermagazine.com/this-is-the-oldest-tree-in-europe-12392
  { id: "1p8n02c", c: "natura", d: "Quante parole conosceva, secondo il Guinness, Puck, il pappagallino con il vocabolario più grande tra gli uccelli?", r: 1728, m: 7500, u: "parole", x: "Il record fu riconosciuto da Guinness nel 1995: Puck era morto l'anno prima." },
  // https://www.guinnessworldrecords.com/world-records/70967-largest-vocabulary-for-a-bird-ever · https://en.wikipedia.org/wiki/Talking_bird
  { id: "v92ram", c: "natura", d: "A quanti metri di profondità è stato filmato nel 2022 il pesce più profondo mai ripreso, un pesce lumaca in Giappone?", r: 8336, m: 75000, u: "metri", x: "Nella stessa spedizione due pesci lumaca sono stati catturati con trappole a 8.022 metri." },
  // https://nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html · https://www.iflscience.com/the-deepest-fish-ever-filmed-was-found-8336-meters-below-the-surface-in-a-vast-ocean-trench-81379
  { id: "13z951r", c: "natura", d: "Su quanti km² si estende, circa, in Brasile la più grande città sotterranea costruita da animali, opera di termiti?", r: 230000, m: 2000000, u: "km²", x: "I cumuli hanno da circa 700 a quasi 4.000 anni." },
  // https://www.guinnessworldrecords.com/world-records/632388-largest-underground-animal-city · https://researchconnect.buffalo.edu/en/publications/a-vast-4000-year-old-spatial-pattern-of-termite-mounds/
  { id: "1p85alz", c: "natura", d: "Quanti chilogrammi di latte ha prodotto in tutta la sua vita Smurf, la mucca canadese che detiene il record mondiale?", r: 216891, m: 3000000, u: "kg", x: "Smurf è morta nel 2014, a 18 anni." },
  // https://www.guinnessworldrecords.com/news/2023/8/udderly-amazing-smurf-the-cow-produced-record-amount-of-milk-756175 · https://www.farmersjournal.ie/news/dealer/new-record-for-cow-s-lifetime-lactation-778111
  { id: "o4ezzs", c: "natura", d: "Fino a quanti giorni di fila può restare in volo, senza mai posarsi, un rondone alpino?", r: 200, m: 10000, u: "giorni" },
  // https://phys.org/news/2013-10-alpine-swift-aloft-days.html · https://www.ibtimes.com/alpine-swift-fly-nonstop-200-days-migrating-birds-did-not-rest-trees-or-cliffs-1419628
  { id: "cp65oq", c: "natura", d: "Quanti minuscoli organi del tatto (di Eimer) ci sono, circa, sul naso a stella della talpa dal naso stellato?", r: 25000, m: 300000, u: "organi", x: "Grazie a questi organi la talpa può riconoscere e mangiare una preda in appena 120 millisecondi." },
  // https://as.vanderbilt.edu/catanialab/research/star-nosed-mole/ · https://en.wikipedia.org/wiki/Star-nosed_mole
  { id: "1z1175s", c: "natura", d: "Quanti m² copre, circa, la chioma di Thimmamma Marrimanu, il banyan indiano con la chioma più grande del mondo?", r: 19107, m: 500000, u: "m²", x: "Dalle sue radici aeree sono nati oltre mille tronchi, tutti collegati all'albero madre." },
  // https://en.wikipedia.org/wiki/Thimmamma_Marrimanu · https://www.deccanchronicle.com/southern-states/andhra-pradesh/worlds-largest-historic-thimmamma-banyan-tree-to-get-bt-road-1860451
  { id: "1q0oo37", c: "natura", d: "Quanti anni è vissuto Old Billy, il cavallo più longevo della storia, che trainava barconi in Inghilterra?", r: 62, m: 2000, u: "anni", x: "Il suo teschio è ancora conservato in un museo di Manchester." },
  // https://www.guinnessworldrecords.com/world-records/70449-oldest-horse-ever · https://en.wikipedia.org/wiki/Old_Billy
  { id: "lwldyi", c: "storia", d: "Quanti giorni ci volevano, circa, per la mummificazione completa di un antico egizio?", r: 70, m: 500, u: "giorni", x: "Per 40 di quei giorni il corpo restava coperto di natron, un sale che lo asciugava." },
  // https://australian.museum/how-were-ancient-egyptians-mummified · https://www.sydney.edu.au/museum/education/learning-resources/mummification.html
  { id: "63r2jw", c: "storia", d: "Quanti soldati di terracotta, circa, si pensa siano sepolti vicino alla tomba del primo imperatore cinese?", r: 8000, m: 100000, u: "soldati", x: "Ne è stata scavata solo una parte: gli archeologi pensano che esistano altre fosse." },
  // https://en.wikipedia.org/wiki/Terracotta_Army · https://www.nationalgeographic.com/history/history-magazine/article/china-terra-cotta-warriors-made-by-army-artisans
  { id: "1anvro3", c: "storia", d: "Quanti bagnanti, secondo un antico storico, potevano sedersi insieme nelle terme di Caracalla a Roma?", r: 1600, m: 10000, u: "bagnanti", x: "In un'intera giornata si stima che ne passassero tra 6.000 e 8.000." },
  // https://en.wikipedia.org/wiki/Baths_of_Caracalla · https://penelope.uchicago.edu/~grout/encyclopaedia_romana/romanurbs/bathscaracalla.html
  { id: "1taanfo", c: "storia", d: "Per quanti giorni, circa, durarono le feste per l'inaugurazione del Colosseo, nell'80 d.C.?", r: 100, m: 1000, u: "giorni", x: "Il poeta Marziale le raccontò in versi: è la testimonianza più completa che abbiamo." },
  // https://en.wikipedia.org/wiki/Inaugural_games_of_the_Colosseum · https://colosseo.it/en/?p=1886
  { id: "1h4y1ak", c: "storia", d: "Per quanti anni regnò Luigi XIV di Francia, il «Re Sole», uno dei regni più lunghi della storia?", r: 72, m: 500, u: "anni", x: "Regnò dal 1643 al 1715, senza interruzioni." },
  // https://en.wikipedia.org/wiki/Louis_XIV · https://www.guinnessworldrecords.com/world-records/longest-ever-reigns
  { id: "4xkwne", c: "storia", d: "Quanti blocchi di pietra, circa, compongono la Grande Piramide di Cheope?", r: 2300000, m: 10000000, u: "blocchi", x: "Per costruirla lavorarono, in media, circa 13.000 persone." },
  // https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza · https://www.nationalgeographic.com/history/article/giza-pyramids
  { id: "1czbxvp", c: "storia", d: "Quanti giorni navigò sull'oceano la zattera Kon-Tiki di Thor Heyerdahl, nel 1947?", r: 101, m: 2000, u: "giorni", x: "A bordo c'erano sei uomini e un pappagallo." },
  // https://en.wikipedia.org/wiki/Kon-Tiki_expedition · https://www.kon-tiki.no/en/heyerdahls-expeditions/kon-tiki
  { id: "litlfy", c: "storia", d: "Quanti giorni aveva l'anno del primo calendario romano, quello attribuito a Romolo?", r: 304, m: 1500, u: "giorni", x: "Aveva solo dieci mesi: l'inverno restava fuori dal conto dei giorni." },
  // https://en.wikipedia.org/wiki/Roman_calendar · https://robinfo.oma.be/en/astro-info/calendar/the-roman-and-julian-calendars/
  { id: "l2hn4r", c: "storia", d: "Quanti anni, come minimo, dovevano servire le Vestali, le sacerdotesse di Vesta, nell'antica Roma?", r: 30, m: 200, u: "anni", x: "Venivano scelte da bambine, tra i 6 e i 10 anni." },
  // https://en.wikipedia.org/wiki/Vestal_Virgin · https://www.nationalgeographic.com/history/history-magazine/article/vestal-virgins-of-ancient-rome
  { id: "fioawy", c: "storia", d: "Quanti mattoni, circa, furono usati per la cupola del Duomo di Firenze costruita da Brunelleschi?", r: 4000000, m: 100000000, u: "mattoni", x: "I lavori della cupola andarono dal 1420 al 1436." },
  // https://en.wikipedia.org/wiki/Florence_Cathedral · https://brunelleschi.imss.fi.it/itineraries/place/TheDomeOfSantaMariaFiore.html
  { id: "unq9d9", c: "storia", d: "Quanti giorni aveva la settimana nel calendario della Rivoluzione francese?", r: 10, m: 200, u: "giorni", x: "I giorni si chiamavano primidi, duodi, tridi... fino al decadi, il decimo." },
  // https://en.wikipedia.org/wiki/French_Republican_calendar · https://www.napoleon.org/histoire-des-2-empires/calendrier-republicain
  { id: "umx1v", c: "scienza", d: "Quante volte, nel 2002, la studentessa Britney Gallivan è riuscita a piegare a metà un unico foglio di carta?", r: 12, m: 100, u: "volte", x: "Usò una striscia lunga più di un chilometro: prima si credeva fosse impossibile oltre otto." },
  // https://www.guinnessworldrecords.com/news/2025/10/how-many-times-can-you-actually-fold-a-piece-of-paper-student-busts-myth · https://en.wikipedia.org/wiki/Britney_Gallivan
  { id: "1wvwd1s", c: "scienza", d: "Quanti fulmini (lampi) cadono in media ogni secondo su tutta la Terra?", r: 44, m: 250, u: "fulmini", x: "Circa il 90% dei lampi si scatena sulle terre emerse, non sugli oceani." },
  // https://svs.gsfc.nasa.gov/hyperwall/index/data/events/2012/2012-ams/lightning.txt.html · https://en.wikipedia.org/wiki/Lightning
  { id: "1hsb4g2", c: "natura", d: "A quanti chilometri all'ora soffiò la raffica di vento più forte mai misurata, nel 1996 a Barrow Island, in Australia?", r: 408, m: 2500, u: "km/h", x: "Durò solo pochi secondi, dentro il ciclone tropicale Olivia." },
  // https://www.theweathernetwork.com/en/news/weather/severe/april-10-1996-408-km-h-barrow-island-australia-saw-the-worlds-strongest-wind-gust · https://wmo.int/asu-map?map=Wind_028
  { id: "z172m3", c: "natura", d: "Quanti grammi pesava il chicco di grandine più pesante mai registrato, caduto in Bangladesh nel 1986?", r: 1020, m: 4000, u: "grammi", x: "Era più pesante di un pacco di zucchero da un chilo." },
  // https://wmo.int/asu-map?map=Hail_026 · https://www.guinnessworldrecords.com/world-records/heaviest-hailstones
  { id: "1rib81i", c: "natura", d: "Quanti centimetri, circa, misurava il chicco di grandine più largo mai trovato negli Stati Uniti, nel 2010?", r: 20, m: 75, u: "centimetri", x: "Pesava quasi un chilo, un record anche per il peso negli Stati Uniti." },
  // https://www.weather.gov/abr/vivianhailstone · https://en.wikipedia.org/wiki/Hail
  { id: "74oij5", c: "natura", d: "Quanti gradi, arrotondati, misurò nel 1913 la Valle della Morte, la temperatura più alta riconosciuta dall'OMM?", r: 57, m: 500, u: "°C", x: "Il termometro era a Furnace Creek, in California; qualche esperto dubita della misura." },
  // https://wmo.int/asu-map?map=Temp_001 · https://en.wikipedia.org/wiki/Highest_temperature_recorded_on_Earth
  { id: "hcogaf", c: "natura", d: "Quanti gradi sotto zero, arrotondati, misurò nel 1983 Vostok, in Antartide, il freddo più grande mai registrato?", r: 89, m: 300, u: "°C sotto zero", x: "Era il 21 luglio: in Antartide è pieno inverno." },
  // https://wmo.int/asu-map?map=Temp_020 · https://www.guinnessworldrecords.com/world-records/66137-lowest-temperature-recorded-on-earth
  { id: "1r4dpme", c: "natura", d: "Quanti centimetri era largo, secondo il racconto di un allevatore del Montana nel 1887, il più grande fiocco di neve?", r: 38, m: 150, u: "centimetri" },
  // https://www.guinnessworldrecords.com/world-records/737227-largest-snow-crystal · https://en.wikipedia.org/wiki/Snowflake
  { id: "kzm5k1", c: "natura", d: "Quanti minuti è durato l'arcobaleno più lungo mai osservato, a Taipei, in Taiwan, il 30 novembre 2017?", r: 538, m: 10000, u: "minuti", x: "Durò dalle 6:57 del mattino alle 15:55, osservato da un'università di Taipei." },
  // https://www.guinnessworldrecords.com/world-records/66553-longest-lasting-rainbow · https://www.taipeitimes.com/News/taiwan/archives/2018/03/18/2003689535
  { id: "bchyq7", c: "scienza", d: "Quanti sacchetti di rifiuti degli astronauti sono rimasti sulla Luna dopo le missioni Apollo?", r: 96, m: 1500, u: "sacchetti", x: "Li lasciarono per pesare meno al decollo, e portarono via più rocce lunari." },
  // https://www.sciencefocus.com/space/why-is-there-poo-on-the-moon/ · https://gizmodo.com/theres-poop-on-the-moon-1679070982
  { id: "13s9v6h", c: "scienza", d: "Quante volte fu colpito da un fulmine, tra il 1942 e il 1977, il guardaparco americano Roy Sullivan?", r: 7, m: 50, u: "volte", x: "Per questo è nel Guinness dei primati: nessuno è stato colpito più volte." },
  // https://en.wikipedia.org/wiki/Roy_Sullivan · https://www.guinnessworldrecords.com/world-records/most-lightning-strikes-survived
  { id: "tl2grw", c: "natura", d: "Quanti piedini (tubolari) ha sotto il corpo, circa, la stella marina girasole adulta per camminare?", r: 15000, m: 40000, u: "piedini", x: "Con quei piedini cammina a circa un metro al minuto." },
  // https://oceanservice.noaa.gov/facts/starfish.html · https://en.wikipedia.org/wiki/Sunflower_sea_star
  { id: "yi3kgg", c: "natura", d: "Quanti bracci può avere al massimo una stella marina girasole adulta?", r: 24, m: 1000, u: "bracci", x: "Da piccola ne ha solo cinque." },
  // https://www.nps.gov/chis/learn/nature/sunflower-star.htm · https://en.wikipedia.org/wiki/Sunflower_sea_star
  { id: "12nqv56", c: "record", d: "Quanti hot dog (col panino) ha mangiato Joey Chestnut in 10 minuti alla gara di Coney Island del 2021?", r: 76, m: 1000, u: "hot dog", x: "Il campione l'anno prima si era fermato a 75: ha migliorato il suo stesso record di uno." },
  // https://en.wikipedia.org/wiki/Nathan%27s_Hot_Dog_Eating_Contest · https://www.nbcnews.com/news/us-news/joey-chestnut-eats-76-hot-dogs-10-minutes-setting-new-n1273076
  { id: "iwlmpq", c: "record", d: "Quanti chili pesava l'anguria più pesante mai coltivata, cresciuta in Tennessee nel 2013?", r: 159, m: 3000, u: "chili" },
  // https://en.wikipedia.org/wiki/Watermelon · http://www.guinnessworldrecords.com/world-records/heaviest-watermelon
  { id: "18qkrtm", c: "cibo", d: "Circa quanti anni fa si faceva già il vino in Georgia, secondo le tracce più vecchie conosciute?", r: 8000, m: 150000, u: "anni", x: "Su una delle giare c'erano segni che forse raffiguravano grappoli d'uva." },
  // https://en.wikipedia.org/wiki/History_of_wine · https://archaeology.org/news/2017/11/13/171113-georgia-oldest-wine/
  { id: "i209nr", c: "cibo", d: "Quante bottiglie hanno recuperato nel 2010 i sub dal relitto di una goletta nel mar Baltico, quasi tutte di champagne?", r: 168, m: 1500, u: "bottiglie", x: "Due bottiglie furono stappate e assaggiate: uno champagne rimasto in fondo al mare quasi 200 anni." },
  // https://en.wikipedia.org/wiki/F%c3%b6gl%c3%b6_wreck · https://phys.org/news/2010-11-world-oldest-champagne-uncorked.html
  { id: "9gu3b", c: "spettacolo", d: "Quante macchie nere sono state disegnate in tutto nel cartone «La carica dei 101» del 1961?", r: 6469952, m: 100000000, u: "macchie", x: "Pongo ne porta 72 sul mantello e Perdita 68." },
  // https://d23.com/?p=16777 · https://cartoonresearch.com/?p=85620
  { id: "hq3yrd", c: "spettacolo", d: "Quanti peli ha il mostro Sulley di «Monsters & Co.»?", r: 2320413, m: 15000000, u: "peli", x: "Per il film servì un'intera «fattoria» di 3.500 processori." },
  // https://en.wikipedia.org/wiki/Monsters,_Inc. · https://theweek.com/articles/474500/brave-pixars-other-incredibly-detailoriented-movies-by-numbers
  { id: "15x54sd", c: "spettacolo", d: "Quanti fili di capelli, creati al computer, ha Elsa nel film «Frozen»?", r: 420000, m: 5000000, u: "capelli", x: "Gli effetti speciali crearono anche 2.000 fiocchi di neve tutti diversi." },
  // https://en.wikipedia.org/wiki/Frozen_(2013_film) · https://www.motionpictures.org/2013/11/a-tale-of-two-sisters-meet-the-creators-of-walt-disney-animation-studios-frozen/
  { id: "1r7tr8s", c: "spettacolo", d: "Quanti palloncini servirono nel film «Up» per far decollare la casa di Carl?", r: 20622, m: 250000, u: "palloncini", x: "Per farla volare davvero ne servirebbero oltre venti milioni, calcolò un tecnico." },
  // https://en.wikipedia.org/wiki/Up_(2009_film) · https://theweek.com/articles/474500/brave-pixars-other-incredibly-detailoriented-movies-by-numbers
  { id: "14jpzwt", c: "spettacolo", d: "Quante registrazioni di voce sovrapposte servirono per la parte «operistica» di «Bohemian Rhapsody»?", r: 180, m: 1000, u: "registrazioni", x: "Per registrare tutto il brano ci vollero tre settimane." },
  // https://en.wikipedia.org/wiki/Bohemian_Rhapsody · https://www.mentalfloss.com/entertainment/music/10-operatic-facts-about-bohemian-rhapsody
  { id: "1lrfgf5", c: "spettacolo", d: "Quante ore di lavoro dei computer servirono per fare «Toy Story», il primo film tutto al computer?", r: 800000, m: 15000000, u: "ore", x: "I computer riuscivano a completare meno di 30 secondi di film al giorno." },
  // https://en.wikipedia.org/wiki/Toy_Story · https://www.encyclopedia.com/history/culture-magazines/toy-story
  { id: "1ww0mgp", c: "spettacolo", d: "Quante mele è alta Hello Kitty, secondo la sua scheda ufficiale?", r: 5, m: 50, u: "mele", x: "E pesa quanto tre mele." },
  // https://en.wikipedia.org/wiki/Hello_Kitty · https://corporate.sanrio.co.jp/en/business-info/brands/hello_kity/
  { id: "ewfcwn", c: "spettacolo", d: "Quanti premi Oscar ha ricevuto in tutto Walt Disney, compresi quelli onorari?", r: 26, m: 500, u: "Oscar", x: "Nessuno ne ha vinti più di lui, ed è stato candidato ben 59 volte." },
  // https://en.wikipedia.org/wiki/Walt_Disney · https://www.cbsnews.com/news/who-has-the-most-oscars
  { id: "hozyru", c: "spettacolo", d: "Quanti suoni diversi ha registrato il sound designer per dare vita a WALL-E?", r: 2500, m: 7500, u: "suoni", x: "Sono il doppio di quelli che servono in media a un film di Star Wars." },
  // https://en.wikipedia.org/wiki/WALL-E · https://theweek.com/articles/474500/brave-pixars-other-incredibly-detailoriented-movies-by-numbers
  { id: "1ssr6l4", c: "spettacolo", d: "Quanti peli, circa, ha la giraffa del film Disney «Zootropolis»?", r: 9000000, m: 100000000, u: "peli", x: "Un topolino dello stesso film ne ha 480.000." },
  // https://en.wikipedia.org/wiki/Zootopia · https://gizmodo.com/one-animal-in-zootopia-has-more-individual-hairs-than-e-1761542252
  { id: "1qs9w53", c: "spettacolo", d: "Quante volte Pavarotti fu richiamato in scena dagli applausi a Berlino nel 1988, dopo «L'elisir d'amore»?", r: 165, m: 3000, u: "chiamate", x: "Gli applausi durarono 1 ora e 7 minuti." },
  // https://www.guinnessworldrecords.com/world-records/69661-most-curtain-calls · https://en.wikipedia.org/wiki/Luciano_Pavarotti
  { id: "1gm8d9c", c: "italia", d: "Quante lire italiane valeva circa 1 euro, al cambio fissato per sempre prima dell'arrivo dell'euro?", r: 1936, m: 75000, u: "lire", x: "La banconota più alta, da 500.000 lire, valeva circa 258 euro." },
  // https://en.wikipedia.org/wiki/Italian_lira · https://www.ecb.europa.eu/euro/exchange/it/html/index.it.html
  { id: "3u9yjt", c: "record", d: "Quante ore intere durò il bacio senza pause di una coppia thailandese a Pattaya, nel febbraio 2013?", r: 58, m: 750, u: "ore", x: "Il Guinness ha poi chiuso questa categoria: era diventata troppo pericolosa." },
  // https://www.nbcnews.com/news/photo/smooooooooooch-thai-couple-kisses-58-hours-sets-new-world-record-flna1c8380649 · https://www.guinnessworldrecords.com/news/2023/7/why-did-we-deactivate-the-longest-kiss-world-record-754853
  { id: "1thif89", c: "record", d: "Quanti centimetri misurava il baffo più lungo del mondo, quello dell'indiano Ram Singh Chauhan, nel 2010?", r: 429, m: 10000, u: "cm", x: "Lo hanno misurato a Roma, sul set di un programma tv italiano dedicato ai record." },
  // https://kids.guinnessworldrecords.com/news/2019/9/10-of-the-worlds-biggest-hair-records-589939 · https://www.ibtimes.com/worlds-largest-mustache-ram-singh-chauhan-hasnt-cut-his-14-foot-long-stache-32-years-photos-1449602
  { id: "y4jj7p", c: "record", d: "Quante tessere del domino sono cadute nel record del Domino Day 2009, a Leeuwarden, nei Paesi Bassi?", r: 4491863, m: 100000000, u: "tessere", x: "In 89 costruttori ne avevano montate circa 4,8 milioni." },
  // https://www.guinnessworldrecords.com/world-records/most-dominoes-toppled-by-a-group · https://en.wikipedia.org/wiki/Domino_Day
  { id: "1tlcnvm", c: "record", d: "Quanti hula hoop riuscì a far girare insieme intorno al corpo Marawa Ibrahim nel suo record del 2015?", r: 200, m: 2500, u: "hula hoop", x: "Era la quarta volta che batteva questo record." },
  // https://www.guinnessworldrecords.com/world-records/23744-most-hula-hoops-spun-simultaneously · https://en.wikipedia.org/wiki/Marawa_Ibrahim
  { id: "un7zfz", c: "corpo", d: "Di quanti millimetri riesce ad allungare la pelle della pancia l'inglese Garry Turner, record del mondo?", r: 158, m: 4000, u: "mm", x: "La sua pelle è così elastica per una rara condizione, la sindrome di Ehlers-Danlos." },
  // https://en.wikipedia.org/wiki/Garry_Turner · https://www.guinnessworldrecords.com/news/2024/8/long-unclaimed-iconic-human-body-records-wed-love-someone-to-break
  { id: "1cqkvcq", c: "record", d: "Quante persone formavano la fila di conga più lunga della storia, a Miami nel 1988?", r: 119986, m: 6000000, u: "persone", x: "Ballarono durante la Calle Ocho, la grande festa del quartiere cubano di Miami." },
  // https://www.guinnessworldrecords.com/world-records/69605-longest-conga-line · https://en.wikipedia.org/wiki/Calle_Ocho_Festival
  { id: "90q2x3", c: "record", d: "Quanti chilometri camminò all'indietro, circa, l'americano Plennie Wingo tra il 1931 e il 1932?", r: 12875, m: 300000, u: "km", x: "Si dice che consumò 13 paia di scarpe e che usasse occhiali con specchietto per vedere dietro." },
  // https://www.guinnessworldrecords.com/world-records/64745-longest-journey-walking-backwards · https://en.wikipedia.org/wiki/Plennie_L._Wingo
  { id: "9anys8", c: "record", d: "Quante magliette indossò tutte insieme il canadese Ted Hastings per il suo record del 2019?", r: 260, m: 1000, u: "magliette", x: "Lo fece per raccogliere fondi per la scuola dei suoi figli." },
  // http://www.guinnessworldrecords.com/world-records/most-t-shirts-worn-at-once · https://www.upi.com/Ontario-man-puts-on-260-shirts-for-Guinness-World-Record/8391550764295/
  { id: "1wqrjq2", c: "record", d: "Quanti bastoncini cinesi (chopsticks) è riuscito a infilare nella barba l'americano Joel Strasser nel record del 2019?", r: 520, m: 2000, u: "bastoncini", x: "Ha anche un record con 3.500 stuzzicadenti nella barba." },
  // http://www.guinnessworldrecords.com/news/2025/12/all-the-wild-things-one-man-has-put-in-his-beard-to-break-world-records · https://www.denofgeek.com/?p=1014513
  { id: "1g30e56", c: "scienza", d: "Quante gocce di pece sono cadute, dal 1927 al 2014, nel più lungo esperimento di laboratorio del mondo, in Australia?", r: 9, m: 100, u: "gocce", x: "Ne sta già formando una decima, dal 2014." },
  // https://en.wikipedia.org/wiki/Pitch_drop_experiment · https://smp.uq.edu.au/content/pitch-drop-experiment
  { id: "uk8f07", c: "scienza", d: "Quanti prototipi costruì James Dyson in cinque anni prima di arrivare al suo primo aspirapolvere senza sacco?", r: 5127, m: 50000, u: "prototipi", x: "Il primo modello, il G-Force, uscì nel 1983." },
  // https://en.wikipedia.org/wiki/James_Dyson · https://en.ara.cat/business/more-than-5-000-prototypes-the-price-dyson-paid-to-create-the-bagless-vacuum-cleaner_1_5595613.html
  { id: "1cxqdb7", c: "scienza", d: "Quante cifre di pi greco ha recitato a memoria, bendato, Rajveer Meena nel 2015, record Guinness?", r: 70000, m: 500000, u: "cifre", x: "Per recitarle ci mise 9 ore e 27 minuti." },
  // http://www.guinnessworldrecords.com/world-records/most-pi-places-memorised · https://en.wikipedia.org/wiki/Piphilology
  { id: "8sh5za", c: "spazio", d: "Quanti giorni di fila restò nello spazio, sulla stazione Mir, Valeri Polyakov nel 1994-95, il record di sempre?", r: 437, m: 2500, u: "giorni", x: "Restò a bordo oltre 14 mesi, dall'8 gennaio 1994 al 22 marzo 1995." },
  // https://en.wikipedia.org/wiki/Valeri_Polyakov · https://www.esa.int/ESA_Multimedia/Images/2020/02/ESA_human_spaceflight_statistics
  { id: "3qepf1", c: "corpo", d: "Quanti bicchieri ha tenuto in equilibrio su un bastoncino tenuto in bocca David Rush nel 2021, record Guinness?", r: 19, m: 75, u: "bicchieri", x: "Dovevano restare in piedi per più di 10 secondi." },
  // https://www.guinnessworldrecords.com/world-records/529541-most-glasses-balanced-on-a-stick-held-in-the-mouth · https://www.upi.com/Odd_News/2021/08/02/Guinness-World-Records-David-Rush-most-glasses-balanced-wooden-stick-mouth/8831627922824/
  { id: "tggetm", c: "arte", d: "Quante volte, di fila, il tamburo suona lo stesso identico ritmo nel «Boléro» di Ravel?", r: 169, m: 1000, u: "volte", x: "Il pezzo dura circa un quarto d'ora e cresce piano piano, senza mai cambiare ritmo." },
  // https://en.wikipedia.org/wiki/Bol%C3%A9ro · https://www.tucsonsymphony.org/program-notes/ravel/bolero/
  { id: "1tgmutl", c: "arte", d: "Quante donne conquistate da Don Giovanni elenca Leporello nell'aria del catalogo, nell'opera di Mozart?", r: 2065, m: 75000, u: "donne", x: "Solo in Spagna ne conta 1.003." },
  // https://en.wikipedia.org/wiki/Don_Giovanni · https://interlude.hk/little-list-don-giovanni-great-lover/
  { id: "1kfwgk5", c: "arte", d: "Quanti «Do» acuti pieni cantò Pavarotti in una sola aria della «Figlia del reggimento»?", r: 9, m: 400, u: "Do acuti", x: "Dopo la serata al Metropolitan di New York nel 1972 lo chiamarono «il re dei Do»." },
  // https://en.wikipedia.org/wiki/Luciano_Pavarotti · https://www.classicfm.com/artists/luciano-pavarotti/pictures/pavarottis-greatest-moments-gallery-highlights/high-cs/
  { id: "1swxoqa", c: "arte", d: "Quante scatole di cose varie, lettere, foto e oggetti di ogni giorno riempì Andy Warhol per le sue «Time Capsules»?", r: 610, m: 5000, u: "scatole", x: "Le riempì dal 1974 al 1987: oggi le conserva il museo Andy Warhol di Pittsburgh." },
  // https://en.wikipedia.org/wiki/Andy_Warhol · https://warhol.org/?p=270
  { id: "9zemjj", c: "arte", d: "Quante volte Elvis Presley rifece la canzone «Hound Dog» in studio nel 1956, finché non fu contento?", r: 31, m: 200, u: "registrazioni", x: "Alla fine scelse la numero 28 e disse: «Questa è quella giusta»." },
  // https://en.wikipedia.org/wiki/Hound_Dog_(song) · https://elvispresleymusic.com.au/pictures/1956-july-2.html
  { id: "1v0q44u", c: "arte", d: "Quante sedute di posa, secondo il suo amico mercante Vollard, pretese Cézanne per fargli il ritratto del 1899?", r: 115, m: 400, u: "sedute", x: "Il ritratto restò incompiuto: sulla mano si vedono ancora due piccoli pezzi di tela nuda." },
  // https://en.wikipedia.org/wiki/Portrait_of_Ambroise_Vollard_(C%C3%A9zanne) · https://nationalartsprogram.org/node/22522
  { id: "d96g1x", c: "storia", d: "Quanti marinai tornarono in Spagna a bordo della Victoria, l'unica nave a finire il primo giro del mondo di Magellano?", r: 18, m: 150, u: "marinai", x: "A bordo c'era anche il cronista Pigafetta, che raccontò il viaggio." },
  // https://en.wikipedia.org/wiki/Magellan%E2%80%93Elcano_circumnavigation · https://www.nationalgeographic.com/history/history-magazine/article/240-men-started-magellan-voyage-around-world-only-18-finished-it
  { id: "7lfe0u", c: "storia", d: "Quanti brevetti, in tutto il mondo, aveva ottenuto Alfred Nobel, l'inventore della dinamite, quando morì?", r: 355, m: 10000, u: "brevetti", x: "Con i suoi soldi nacquero i premi Nobel, che portano il suo nome." },
  // https://en.wikipedia.org/wiki/Alfred_Nobel · https://lex.dk/Alfred_Nobel
  { id: "pxm3lr", c: "storia", d: "Quanti corgi, come minimo, ha avuto in vita la regina Elisabetta II, dal 1952 fino alla morte?", r: 30, m: 150, u: "corgi", x: "Il primo, Susan, le fu regalato per i suoi 18 anni, nel 1944." },
  // https://en.wikipedia.org/wiki/Royal_corgis · https://www.countryfile.com/people/royals/queen-elizabeth-and-corgis-gallery
  { id: "1yc54kk", c: "storia", d: "Quanti anni compiuti aveva Luigi XIV di Francia, il «Re Sole», quando diventò re alla morte di suo padre?", r: 4, m: 200, u: "anni", x: "Fu dichiarato maggiorenne solo nel 1651, quando di anni ne aveva 13." },
  // https://en.wikipedia.org/wiki/Louis_XIV · https://www.chateauversailles.fr/decouvrir/histoire/grands-personnages/louis-xiv
  { id: "e5vx16", c: "storia", d: "Quanti elefanti sfilarono sul ponte di Brooklyn nel 1884, con il circo di Barnum?", r: 21, m: 1000, u: "elefanti", x: "Barnum voleva dimostrare che il ponte, aperto l'anno prima, era solido." },
  // https://en.wikipedia.org/wiki/Brooklyn_Bridge · https://laughingsquid.com/21-elephants-tested-brooklyn-bridge/
  { id: "axcyqz", c: "storia", d: "Per quanti anni, in origine, la Torre Eiffel doveva restare in piedi prima di essere smontata?", r: 20, m: 400, u: "anni", x: "Si salvò perché serviva per la radiotelegrafia: diventò troppo utile." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://artsandculture.google.com/story/8-things-you-never-knew-about-the-eiffel-tower/1wUh9aeRGfNFJQ
  { id: "h6zx15", c: "storia", d: "Quanti corvi, secondo la tradizione, devono sempre vivere alla Torre di Londra perché il regno non cada?", r: 6, m: 40, u: "corvi", x: "Di solito ne tengono qualcuno in più, di riserva." },
  // https://en.wikipedia.org/wiki/Ravens_of_the_Tower_of_London · https://www.historic-uk.com/HistoryMagazine/DestinationsUK/Tower-Ravens/
  { id: "1mdjcx9", c: "storia", d: "Quanti bicchieri di Coca-Cola si vendevano in media al giorno nel primo anno, il 1886?", r: 9, m: 500, u: "bicchieri", x: "All'inizio un bicchiere costava cinque centesimi di dollaro." },
  // https://www.coca-colacompany.com/about-us/history/the-birth-of-a-refreshing-idea · https://www.ebsco.com/research-starters/history/pemberton-introduces-coca-cola
  { id: "p6zaun", c: "corpo", d: "Quanti anni compiuti ha vissuto Jiroemon Kimura, l'uomo più longevo mai documentato?", r: 116, m: 600, u: "anni", x: "Era giapponese e morì nel 2013, a 116 anni e 54 giorni." },
  // https://en.wikipedia.org/wiki/Jir%C5%8Demon_Kimura · https://www.guinnessworldrecords.com/news/2013/6/world%e2%80%99s-oldest-man-ever-passes-away-aged-116-49080
  { id: "tcjg2c", c: "corpo", d: "Quante volte ha donato sangue e plasma l'australiano James Harrison, detto «l'uomo dal braccio d'oro»?", r: 1173, m: 7500, u: "volte", x: "Ha donato dai 18 agli 81 anni, e il suo plasma ha aiutato tantissimi neonati." },
  // https://www.lifeblood.com.au/news-and-stories/vital-reads/james-harrison-world-record-holder · https://www.nbcnews.com/news/world/prolific-blood-donor-saved-24-million-babies-dies-88-rcna194459
  { id: "nuuyqz", c: "corpo", d: "Quante dita in tutto, tra mani e piedi, aveva il falegname indiano Devendra Suthar, record Guinness del 2014?", r: 28, m: 75, u: "dita", x: "Per lui le dita in più portano fortuna, ma quando lavora con seghe e martelli deve stare molto attento." },
  // https://www.guinnessworldrecords.com/world-records/most-fingers-and-toes-polydactylism-living-person · https://www.newsofbahrain.com/world/13593.html
  { id: "z1rjlw", c: "corpo", d: "Quanti millimetri misurava il ciglio più lungo del mondo, quello della cinese You Jianxia nel 2021?", r: 205, m: 2000, u: "mm", x: "È un solo ciglio, sulla palpebra sinistra: nel 2016 misurava 124 mm, poi è cresciuto ancora." },
  // http://www.guinnessworldrecords.com/world-records/longest-eyelash · https://www.standardmedia.co.ke/business/entertainment/article/2001543629/meet-the-woman-with-the-worlds-longest-eyelash-at-205cm
  { id: "8q7sdm", c: "corpo", d: "Per quanti minuti interi è rimasto in posizione di plank il ceco Josef Šálek nel suo record Guinness del 2023?", r: 578, m: 10000, u: "minuti", x: "Sono quasi 9 ore e 39 minuti: ha battuto il record precedente di 9 ore e 30 minuti." },
  // https://www.guinnessworldrecords.com/world-records/longest-time-in-an-abdominal-plank-position · https://uk.style.yahoo.com/watch-man-set-world-record-090300422.html
  { id: "8funcr", c: "corpo", d: "Quanti millimetri è alta Jyoti Amge, la donna adulta più bassa al mondo, secondo la misura del 2011?", r: 628, m: 6000, u: "mm", x: "Aveva appena compiuto 18 anni e l'hanno misurata tre volte in 24 ore." },
  // https://en.wikipedia.org/wiki/Jyoti_Amge · https://www.guinnessworldrecords.com/news/2011/12/new-worlds-shortest-woman-its-official-jyoti-amge-from-india-is-new-record-holder
  { id: "983v48", c: "corpo", d: "Quante maratone di fila, una al giorno, corse l'inglese Ben Smith tra il 2015 e il 2016?", r: 401, m: 5000, u: "maratone", x: "Ha cominciato il 1° settembre 2015 e ha finito a Bristol il 5 ottobre 2016, contro il bullismo." },
  // https://athleticsweekly.com/?p=54164 · https://www.euronews.com/2016/10/05/uk-marathon-man-completes-anti-bullying-awareness-quest
  { id: "1q1nsxf", c: "corpo", d: "Quanti millimetri misura dal ponte alla punta il naso più lungo mai misurato su una persona, quello di Mehmet Özyürek?", r: 88, m: 1000, u: "mm", x: "Misurato nel 2001, nel 2010 e nel 2021: sempre uguale, quindi il naso non cresce con l'età." },
  // https://en.wikipedia.org/wiki/Mehmet_%C3%96zy%C3%BCrek · https://www.guinnessworldrecords.com/news/2021/11/i-have-been-blessed-mehmet-ozyurek-on-his-record-breaking-nose-683648
  { id: "13lw61q", c: "corpo", d: "Quanti tatuaggi aveva sul corpo Ötzi, l'uomo del ghiaccio trovato sulle Alpi, vissuto circa 5.000 anni fa?", r: 61, m: 300, u: "tatuaggi", x: "Sono righette e croci, soprattutto su schiena e gambe, vicino alle articolazioni." },
  // https://www.nationalgeographic.com/history/article/tzi-the-iceman-what-we-know-30-years-after-his-discovery · https://en.wikipedia.org/wiki/%C3%96tzi
  { id: "lbl5qc", c: "corpo", d: "Per quante ore di fila ha abbracciato un albero la keniana Truphena Muthoni nel dicembre 2025, record Guinness?", r: 72, m: 750, u: "ore", x: "Il record precedente era suo: 48 ore, all'inizio del 2025." },
  // https://www.guinnessworldrecords.com/world-records/118275-longest-time-to-hug-a-tree · https://news.mongabay.com/2025/12/kenyan-woman-hugs-tree-for-72-hours-in-protest-against-loss-of-beloved-trees/
  { id: "13emy7o", c: "corpo", d: "Che numero di scarpe europeo portava, circa, Robert Wadlow, l'uomo più alto della storia?", r: 75, m: 500, u: "numero", x: "Secondo il sistema americano era un 37, contro il 12 di un uomo alto." },
  // https://en.wikipedia.org/wiki/Robert_Wadlow · https://www.guinnessworldrecords.com/world-records/largest-feet-ever
  { id: "539vby", c: "corpo", d: "Quanti denti ha in bocca il malese Prathab Muniandy, record Guinness del 2023 per la bocca più piena?", r: 42, m: 150, u: "denti", x: "Un adulto di solito ne ha 32: lui se n'è accorto a un pranzo di famiglia nel 2021." },
  // https://www.guinnessworldrecords.com/world-records/most-teeth-in-a-mouth · https://www.thestar.com.my/news/nation/2026/03/18/malaysian-man-sets-guinness-world-record-for-most-teeth-in-mouth
  { id: "1voby1d", c: "scienza", d: "Quante tonnellate pesa, circa, il meteorite di Hoba in Namibia, il più grande mai trovato tutto intero?", r: 60, m: 1000, u: "tonnellate", x: "Lo scoprì nel 1920 un contadino con l'aratro, e non ha lasciato nessun cratere." },
  // https://en.wikipedia.org/wiki/Hoba_meteorite · https://www.guinnessworldrecords.com/world-records/largest-meteorite
  { id: "dr4305", c: "scienza", d: "Quanti carati pesava il Cullinan, il diamante più grande mai trovato, scoperto in Sudafrica nel 1905?", r: 3106, m: 100000, u: "carati", x: "Il governo lo comprò nel 1907 per 150.000 sterline e lo spedì in Inghilterra in una semplice scatola, per posta raccomandata." },
  // https://en.wikipedia.org/wiki/Cullinan_Diamond · https://www.guinnessworldrecords.com/world-records/66759-largest-diamond
  { id: "es4cjs", c: "scienza", d: "Circa quante piante, quasi tutte di pisello, coltivò Gregor Mendel per i suoi famosi esperimenti sull'ereditarietà?", r: 28000, m: 300000, u: "piante", x: "Il lavoro durò circa otto anni, tra il 1856 e il 1863." },
  // https://en.wikipedia.org/wiki/Gregor_Mendel · https://www.jic.ac.uk/research-impact/molecules-from-nature/impact/peas/the-history-of-pea-research-at-the-john-innes-centre/gregor-mendel-the-father-of-genetics/
  { id: "93x4su", c: "scienza", d: "Quanti anni aveva Frank Epperson quando inventò per caso il ghiacciolo, lasciando fuori una bibita una notte d'inverno?", r: 11, m: 200, u: "anni", x: "Lo brevettò nel 1923, da adulto." },
  // https://en.wikipedia.org/wiki/Ice_pop · https://lemelson.mit.edu/resources/frank-epperson
  { id: "ugblp2", c: "scienza", d: "In una stanza, quante persone servono perché sia più probabile che due di loro compiano gli anni lo stesso giorno?", r: 23, m: 400, u: "persone", x: "Con 70 persone la probabilità che due compiano gli anni insieme sale al 99,9%." },
  // https://en.wikipedia.org/wiki/Birthday_problem · https://math.hmc.edu/funfacts/?p=206
  { id: "1kawsf7", c: "natura", d: "Quante vertebre ha nel collo una giraffa, il collo più lungo di tutti?", r: 7, m: 75, u: "vertebre", x: "Quante ne ha una persona: ogni osso della giraffa è però enorme." },
  // https://en.wikipedia.org/wiki/Cervical_vertebrae · https://www.nationalgeographic.com/science/article/how-giraffes-became-winners-by-a-neck
  { id: "1qs2av5", c: "natura", d: "Quanti bulbi di fiori, circa, fioriscono ogni primavera nel parco di Keukenhof, in Olanda?", r: 7000000, m: 200000000, u: "bulbi", x: "Li piantano a mano 40 giardinieri, e il parco apre al pubblico soltanto per circa otto settimane." },
  // https://en.wikipedia.org/wiki/Keukenhof · https://keukenhof.nl/en/about-keukenhof/
  { id: "jongnv", c: "arte", d: "Quanti anni aveva Mozart quando scrisse la sua prima sinfonia?", r: 8, m: 75, u: "anni", x: "La scrisse a Londra, nel 1764, durante una lunga tournée europea con la famiglia." },
  // https://en.wikipedia.org/wiki/Symphony_No._1_(Mozart) · https://www.lso.co.uk/news-and-stories/composer-guide/wolfgang-amadeus-mozart/
  { id: "1ftyxyy", c: "record", d: "A quanti metri di profondità si è immerso il pinguino imperatore, l'uccello che è sceso più in fondo di tutti?", r: 564, m: 15000, u: "metri", x: "Per un'immersione così profonda i pinguini imperatori possono restare sott'acqua oltre 20 minuti." },
  // https://www.guinnessworldrecords.com/world-records/deepest-dive-by-a-bird · https://en.wikipedia.org/wiki/Emperor_penguin
  { id: "11gg1ae", c: "record", d: "Quanti anni visse Bluey, il cane australiano considerato il più longevo mai verificato (anni compiuti)?", r: 29, m: 50, u: "anni", x: "Si dice che abbia lavorato circa 20 anni tra mucche e pecore." },
  // https://en.wikipedia.org/wiki/Bluey_(long-lived_dog) · https://www.sbs.com.au/news/article/bobi-lost-his-oldest-dog-ever-title-that-gives-a-chance-to-bluey-an-australian-cattle-dog/doro254b0
  { id: "1eow6u0", c: "record", d: "Quante lettere ha l'alfabeto rotokas, usato in Papua Nuova Guinea e considerato il più corto del mondo?", r: 12, m: 150, u: "lettere", x: "Sono tutte lettere del nostro alfabeto, senza accenti: A, E, G, I, K, O, P, R, S, T, U e V." },
  // https://en.wikipedia.org/wiki/Rotokas_alphabet · https://onzetaal.nl/educatie/ik-zit-op-de/basisschool/taalrecords-waar-je-mond-van-openvalt/het-langste-en-kortste-alfabet
  { id: "xuwk7l", c: "natura", d: "Quanti gruppi di molari (denti masticatori) usa un elefante, uno dopo l'altro, nel corso di tutta la sua vita?", r: 6, m: 100, u: "gruppi", x: "L'ultimo gruppo deve durare fino alla fine della vita: poi non ne crescono altri." },
  // https://en.wikipedia.org/wiki/Elephant · https://www.krugerpark.co.za/krugerpark-times-3-16-elephant-teeth-23461.html
  { id: "hkslgh", c: "scienza", d: "Quanti anni aveva Chester Greenwood quando inventò i paraorecchie, mentre pattinava sul ghiaccio nel Maine?", r: 15, m: 50, u: "anni", x: "Ottenne il brevetto a 18 anni e la sua fabbrica ne produsse a migliaia." },
  // https://en.wikipedia.org/wiki/Chester_Greenwood · https://lemelson.mit.edu/resources/chester-greenwood
  { id: "13d8o62", c: "scienza", d: "Quanti chili d'acqua pesa, circa, una nuvola cumulo grande come un cubo di un chilometro per lato?", r: 500000, m: 5000000, u: "chili", x: "Resta in aria perché le gocce sono minuscole e leggerissime, sostenute dall'aria che sale." },
  // https://www.usgs.gov/water-science-school/science/how-much-does-a-cloud-weigh · https://www.globe.gov/explore-science/scientists-blog/archived-posts/sciblog/index.html_p=121.html
  { id: "1k9174o", c: "storia", d: "Per quanti anni regnò il faraone Ramses II, uno dei regni più lunghi dell'antico Egitto?", r: 66, m: 100, u: "anni", x: "Al suo regno si aggiungono anche 74 giorni; fece costruire templi giganti come quello di Abu Simbel." },
  // https://en.wikipedia.org/wiki/Ramesses_II · https://www.nationalgeographic.com/culture/article/ramses-ii
  { id: "jysvk0", c: "corpo", d: "Quanti watt di potenza consuma, circa, il cervello umano? Come una piccola lampadina.", r: 20, m: 300, u: "watt", x: "Pesa il 2% del corpo ma usa circa un quinto dell'energia che consumiamo." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC2816633 · https://www.scientificamerican.com/article/could-brain-inspired-computers-run-on-the-same-amount-of-power-as-a-human-brain/
  { id: "jxv6on", c: "corpo", d: "Quanti peli (follicoli) ha in tutto il corpo di una persona, circa?", r: 5000000, m: 40000000, u: "peli", x: "I follicoli si formano già prima della nascita, quando il corpo è ancora quello di un feto." },
  // https://my.clevelandclinic.org/health/body/body-hair · https://healthline.com/health/how-many-hairs-on-a-human-head
  { id: "1v9xny5", c: "natura", d: "Quanti anni è vissuto Lin Wang, l'elefante asiatico dello zoo di Taipei, famoso per la sua lunghissima vita?", r: 86, m: 150, u: "anni", x: "Un elefante asiatico vive di solito circa 70 anni: lui ne visse molti di più." },
  // https://en.wikipedia.org/wiki/Lin_Wang · https://www.taipeitimes.com/News/front/archives/2003/02/27/0000196067
  { id: "wqjj7m", c: "natura", d: "Quanti anni è vissuto Cookie, il cacatoo dello zoo di Brookfield, vicino a Chicago, famoso per la sua lunga vita?", r: 83, m: 250, u: "anni", x: "Aveva un anno quando arrivò allo zoo, nel 1934: era l'ultimo animale rimasto di quando aprì." },
  // https://en.wikipedia.org/wiki/Cookie_(cockatoo) · https://abc7chicago.com/post/cookie-an-83-year-old-cockatoo-at-brookfield-zoo-has-died/1489870/
  { id: "19cy5p5", c: "record", d: "Quanti gol ha segnato da solo Archie Thompson in una sola partita internazionale, Australia-Samoa Americane del 2001?", r: 13, m: 75, u: "gol", x: "L'Australia vinse 31-0: è la vittoria più larga della storia delle nazionali." },
  // https://en.wikipedia.org/wiki/Australia_31%E2%80%930_American_Samoa · https://inside.fifa.com/en/news/the-story-behind-an-unlikely-world-record
  { id: "1eyittx", c: "spettacolo", d: "Quanti anni aveva Shirley Temple quando ricevette un Oscar speciale per bambini, nel 1935?", r: 6, m: 200, u: "anni", x: "Il premio era una statuetta in formato ridotto, fatta apposta per lei." },
  // https://en.wikipedia.org/wiki/Shirley_Temple · https://www.guinnessworldrecords.com/world-records/74359-youngest-oscar-recipient-as-a-performer
  { id: "1hxjqfi", c: "spettacolo", d: "Quanti anni aveva Tatum O'Neal quando vinse l'Oscar come miglior attrice non protagonista per «Paper Moon»?", r: 10, m: 200, u: "anni", x: "È ancora la più giovane persona ad aver vinto un Oscar competitivo, in gara con le adulte." },
  // https://en.wikipedia.org/wiki/Tatum_O%27Neal · https://www.guinnessworldrecords.com/world-records/69827-youngest-oscar-winner-for-best-supporting-actress
  { id: "3tozpy", c: "spazio", d: "Quante persone in tutto hanno camminato sulla Luna?", r: 12, m: 150, u: "persone", x: "Sono state due per ogni missione di sbarco, tra il 1969 e il 1972; la terza restava in orbita." },
  // https://en.wikipedia.org/wiki/List_of_Apollo_astronauts · https://www.space.com/how-many-people-have-walked-on-the-moon
  { id: "1srr0zh", c: "record", d: "Quanti centimetri era alto Robert Wadlow, l'uomo più alto di cui si hanno prove sicure, misurato nel 1940?", r: 272, m: 750, u: "cm", x: "Fu misurato il 27 giugno 1940: più alto di lui non è mai stato misurato nessuno con prove sicure." },
  // https://en.wikipedia.org/wiki/Robert_Wadlow · https://www.guinnessworldrecords.com/world-records/tallest-man-ever
  { id: "146duo3", c: "spazio", d: "Quanti anni aveva John Glenn quando tornò nello spazio con lo Space Shuttle, nel 1998?", r: 77, m: 200, u: "anni", x: "Il suo primo volo, il primo di un americano in orbita, era stato più di 36 anni prima." },
  // https://en.wikipedia.org/wiki/John_Glenn · https://www.nasa.gov/people/john-glenn/
  { id: "1ps657l", c: "natura", d: "Quanti volt di scossa può dare al massimo l'anguilla elettrica Electrophorus voltai, la più elettrica che si conosca?", r: 860, m: 20000, u: "volt", x: "Il suo nome onora Alessandro Volta, che inventò la pila." },
  // https://en.wikipedia.org/wiki/Electric_eel · https://sciences.ucf.edu/news/?p=25194
  { id: "19hhek9", c: "natura", d: "Di quanti gradi circa può ruotare la testa un gufo, guardando da una spalla fin quasi all'altra?", r: 270, m: 1000, u: "gradi", x: "Ha gli occhi fissi nel cranio: non potendoli muovere, muove tutta la testa." },
  // https://en.wikipedia.org/wiki/Owl · https://www.nationalgeographic.com/animals/article/how-owls-twist-heads-almost-360-degrees
  { id: "oxofez", c: "natura", d: "Quanti denti ha in bocca, circa, uno squalo bianco adulto?", r: 300, m: 4000, u: "denti", x: "Sono a punta e seghettati, e quando uno si stacca ne cresce subito un altro." },
  // https://en.wikipedia.org/wiki/Great_white_shark · https://www.nationalgeographic.com/animals/fish/facts/great-white-shark
  { id: "8vi39l", c: "record", d: "Quanti anni aveva Nadia Comăneci quando ottenne il primo 10 della storia nella ginnastica olimpica, nel 1976?", r: 14, m: 50, u: "anni", x: "Il tabellone non poteva scrivere 10,00 e mostrò 1,00: nessuno aveva previsto un punteggio perfetto." },
  // https://en.wikipedia.org/wiki/Nadia_Com%C4%83neci · https://www.history.com/this-day-in-history/nadia-comaneci-first-perfect-10-gymnastics-montreal-olympics
  { id: "1os02sn", c: "spettacolo", d: "Quanti cani labrador diversi hanno recitato la parte di Marley nel film «Io & Marley»?", r: 22, m: 150, u: "cani", x: "Il film racconta 14 anni di vita del cane, da cucciolo a vecchio: per questo ne servivano tanti." },
  // https://en.wikipedia.org/wiki/Marley_%26_Me_(film) · https://www.ajc.com/entertainment/movies/jennifer-aniston-owen-wilson-and-clyde/9seJlQoP4Q3W2lRyF3QUbP
  { id: "4p297z", c: "spazio", d: "Quanti voli ha fatto in tutto sul pianeta Marte il piccolo elicottero della NASA Ingenuity?", r: 72, m: 3000, u: "voli", x: "Ne erano previsti al massimo cinque, in 30 giorni: invece ha volato per quasi tre anni." },
  // https://en.wikipedia.org/wiki/Ingenuity_(helicopter) · https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/
  { id: "vofn6o", c: "spettacolo", d: "Quanti giri di fila (fouettés) fa la ballerina nel celebre assolo del Cigno Nero ne «Il lago dei cigni»?", r: 32, m: 75, u: "giri", x: "La prima a farli fu Pierina Legnani nel 1893, nel balletto «Cenerentola»." },
  // https://simple.wikipedia.org/wiki/32_fouett%C3%A9s_en_tournant · https://www.brb.org.uk/stories/exploring-ballets-hardest-moves-the-32-fouettés-from-swan-lake
  { id: "1v77jp6", c: "spazio", d: "Quante palline da golf ha colpito l'astronauta Alan Shepard sulla Luna, durante la missione Apollo 14 del 1971?", r: 2, m: 75, u: "palline", x: "La seconda, disse, andò «per miglia e miglia»: in realtà fece molta meno strada." },
  // https://en.wikipedia.org/wiki/Alan_Shepard · https://www.space.com/17465-apollo-14-facts.html
  { id: "17pxqeo", c: "natura", d: "Per quanti mesi ha vegliato le sue uova una femmina di polpo di profondità osservata dai ricercatori nel Pacifico?", r: 53, m: 150, u: "mesi", x: "Stava a circa 1.400 metri sott'acqua, a circa 3 gradi: il freddo rallenta tutto, anche lo sviluppo dei piccoli." },
  // https://en.wikipedia.org/wiki/Graneledone_boreopacifica · https://www.nationalgeographic.com/science/article/octopus-cares-for-her-eggs-for-53-months-then-dies
  { id: "17l69w2", c: "corpo", d: "Secondo i registri di un monastero russo del 1700, quanti figli avrebbe avuto la madre più prolifica di sempre?", r: 69, m: 300, u: "figli", x: "Secondo il racconto i parti furono 27: 16 volte gemelli, 7 volte tre gemelli e 4 volte quattro. Ma è un record tramandato, mai verificato." },
  // https://en.wikipedia.org/wiki/Valentina_Vassilyeva · https://www.guinnessworldrecords.com/world-records/most-prolific-mother-ever
  { id: "10ylxvy", c: "cibo", d: "Circa quanti anni fa fu cucinata in Cina la ciotola di noodles più antica mai trovata?", r: 4000, m: 100000, u: "anni", x: "La ciotola era capovolta e sigillata, sepolta sotto circa tre metri di sedimenti." },
  // https://www.nationalgeographic.com/history/article/4-000-year-old-noodles-found-in-china · https://www.guinnessworldrecords.com/world-records/oldest-bowl-of-noodles
  { id: "b80jrk", c: "natura", d: "A quanti metri di profondità è sceso lo zifio di Cuvier, la balena che si immerge più giù di tutte, nel suo record?", r: 2992, m: 15000, u: "metri", x: "Nello stesso studio l'immersione più lunga è durata 137 minuti e mezzo, senza risalire a respirare." },
  // https://en.wikipedia.org/wiki/Cuvier%27s_beaked_whale · https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0092633
  { id: "vb20fs", c: "record", d: "Per quanti anni di fila ha avuto il singhiozzo Charles Osborne, agricoltore americano, record Guinness (1922-1990)?", r: 68, m: 400, u: "anni", x: "Si stima che abbia fatto oltre 430 milioni di singhiozzi in tutta la vita." },
  // https://en.wikipedia.org/wiki/Charles_Osborne_(hiccups) · https://www.guinnessworldrecords.com/news/2023/7/extreme-measures-person-with-68-year-attack-of-hiccups-took-to-try-and-stop-them-754877
  { id: "vdbbky", c: "spazio", d: "Quante galassie, circa, si vedono in un minuscolo pezzo di cielo ripreso da Hubble, il «Campo Ultra Profondo»?", r: 10000, m: 300000, u: "galassie", x: "Quel pezzetto di cielo è largo appena un decimo del diametro della Luna piena." },
  // https://svs.gsfc.nasa.gov/30946 · https://www.esa.int/ESA_Multimedia/Images/2006/09/The_Hubble_ultra-deep_field
  { id: "16nzcua", c: "spazio", d: "Quanti giorni sono rimasti nello spazio Suni Williams e Butch Wilmore, partiti nel 2024 per una missione breve?", r: 286, m: 3000, u: "giorni", x: "Dovevano restare circa otto giorni: la loro navicella Starliner ebbe dei guasti e tornarono con un altro passaggio." },
  // https://www.cbsnews.com/news/crew-9-astronauts-return-earth · https://www.scientificamerican.com/article/after-286-days-in-space-nasa-astronauts-return-to-earth-with-a-splash/
  { id: "1j8j7xu", c: "natura", d: "Quanti anni ha, circa, la colonia di corallo nero più antica mai datata, trovata nelle acque delle Hawaii?", r: 4265, m: 50000, u: "anni", x: "Cresce lentissimo: meno di mezzo millimetro in un secolo." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC2663997 · https://www.nbcnews.com/news/amp/wbna29842632
  { id: "rb7jg0", c: "scienza", d: "Quante mescolate a incastro (le due metà fatte scorrere insieme) servono per mescolare bene un mazzo da 52 carte?", r: 7, m: 300, u: "mescolate", x: "Mescolando solo a mazzetti, invece, ne servirebbero circa 2.500." },
  // https://en.wikipedia.org/wiki/Gilbert%E2%80%93Shannon%E2%80%93Reeds_model · https://math.hmc.edu/funfacts/seven-shuffles/
  { id: "dq721s", c: "natura", d: "Quanti centimetri di diametro misura l'occhio di un calamaro gigante, uno dei più grandi occhi del mondo animale?", r: 27, m: 200, u: "centimetri", x: "La sola pupilla è larga 9 centimetri." },
  // https://en.wikipedia.org/wiki/Giant_squid · https://www.guinnessworldrecords.com/world-records/70673-largest-eye
  { id: "fsdyqq", c: "natura", d: "Quanti secondi è rimasto in volo il pesce volante del record filmato in Giappone nel 2008?", r: 45, m: 2000, u: "secondi", x: "Il record precedente era di 42 secondi. Una planata normale copre invece circa 50 metri." },
  // https://en.wikipedia.org/wiki/Flying_fish · https://www.guinnessworldrecords.com/world-records/498196-longest-flight-by-a-flyingfish-duration
  { id: "g979ya", c: "natura", d: "Quanti recettori elettrici ha, circa, sul becco l'ornitorinco per sentire le prede nell'acqua?", r: 40000, m: 150000, u: "recettori", x: "Sono disposti in file lungo la pelle del becco, dalla punta all'indietro." },
  // https://en.wikipedia.org/wiki/Platypus · https://www.mcgill.ca/oss/node/6938
  { id: "nalsh0", c: "natura", d: "Quante uova al giorno può deporre, circa, una regina delle api nel pieno della stagione?", r: 2000, m: 60000, u: "uova", x: "In un solo giorno può deporre più uova del suo stesso peso." },
  // https://en.wikipedia.org/wiki/Honey_bee · https://extension.psu.edu/an-introduction-to-queen-honey-bee-development
  { id: "gvuh9s", c: "record", d: "A quale quota massima, in metri, è stata registrata un'oca indiana mentre migrava sopra l'Himalaya?", r: 7290, m: 40000, u: "metri", x: "Sette degli otto voli più alti avvennero di notte, quando l'aria fredda e densa rende il volo più facile." },
  // https://en.wikipedia.org/wiki/Bar-headed_goose · https://news-archive.exeter.ac.uk/2015/january/title_430059_en.html
  { id: "15x9jz9", c: "natura", d: "Quanti metri può arrivare a misurare in larghezza la ragnatela del ragno corteccia di Darwin sopra un fiume?", r: 25, m: 200, u: "metri", x: "È lunga quanto due autobus in fila: il ragno tesse le ragnatele più grandi tra quelle di un singolo ragno." },
  // https://en.wikipedia.org/wiki/Darwin%27s_bark_spider · https://www.nationalgeographic.com/animals/article/100917-darwins-bark-spider-new-species-spider-webs-madagascar-science-pictures-strongest
  { id: "d3cgh6", c: "natura", d: "Quanti anni aveva, circa, il seme di loto trovato in un lago cinese prosciugato e fatto germogliare negli anni '90?", r: 1300, m: 15000, u: "anni", x: "Altri semi dello stesso lago, di oltre 400 anni, erano già germogliati nel 1951 a Washington." },
  // https://en.wikipedia.org/wiki/Oldest_viable_seed · https://www.nps.gov/places/information-panel-seeds-with-a-past-and-a-future.htm
  { id: "iqfbi9", c: "record", d: "Quanti centimetri di neve, circa, caddero nell'inverno 1998-99 sul Monte Baker, negli USA, record mondiale?", r: 2896, m: 40000, u: "centimetri", x: "Il record è stato controllato e confermato dall'ente meteo degli Stati Uniti." },
  // https://archive.seattletimes.com/archive/19990803/2975327/snowfall-breaks-record----mt-baker-topped-out-at-95-feet · https://www.mtbaker.us/snow-report/snowfall-statistics
  { id: "rl1jte", c: "natura", d: "Quanti grammi pesava la femmina di wētā gigante che detiene il record di insetto adulto più pesante mai pesato?", r: 71, m: 2000, u: "grammi", x: "Era piena di uova: di solito questi grilloni pesano meno della metà." },
  // http://www.guinnessworldrecords.com/world-records/heaviest-insect · https://predatorfreenz.org/?p=9681
  { id: "19pdk8s", c: "natura", d: "Quanti millimetri è lungo, zampe stese, il gigantesco stecco del Borneo che fu l'insetto più lungo mai trovato?", r: 567, m: 6000, u: "millimetri", x: "Un abitante lo regalò nel 1989 a Chan, ma restò senza nome scientifico fino al 2008." },
  // https://en.wikipedia.org/wiki/Phobaeticus_chani · https://www.nbcnews.com/id/wbna27228564
  { id: "5f0ij3", c: "record", d: "Quanti centimetri era lunga Medusa, il pitone reticolato più lungo mai tenuto in cattività, misurato nel 2011?", r: 767, m: 5000, u: "centimetri", x: "Mangiava conigli, maiali e perfino cervi, ma solo un pasto ogni due settimane circa." },
  // https://www.guinnessworldrecords.com/world-records/longest-snake-ever-captivity · https://reptilesmagazine.com/reticulated-python-from-kansas-city-mo-is-worlds-longest-snake/
  { id: "o3c4je", c: "record", d: "Quanti km/h ha toccato, seguito da un aereo in Texas nel 2009, il pipistrello dalla coda libera, il più veloce?", r: 160, m: 6000, u: "km/h", x: "Di solito però vola molto più piano: in media circa 20 km/h." },
  // https://www.guinnessworldrecords.com/world-records/549644-fastest-bat · https://en.wikipedia.org/wiki/Mexican_free-tailed_bat
  { id: "ptffk4", c: "record", d: "Quanti chili pesava il pesce gatto gigante del Mekong catturato in Thailandia nel 2005, il più grosso mai registrato lì?", r: 293, m: 2500, u: "chili", x: "Era lungo 2,7 metri, grosso come un orso grizzly: una delle specie di pesci gatto più minacciate al mondo." },
  // https://news.mongabay.com/2005/06/646-pound-catfish-believed-to-be-worlds-largest-fish/ · https://www.nationalgeographic.com/news/2005/6/giant-catfish-may-be-worlds-largest-freshwater-fish/
  { id: "eqyd6m", c: "spettacolo", d: "Quante volte si è sposata l'attrice Elizabeth Taylor, contando due volte le nozze con Richard Burton?", r: 8, m: 75, u: "matrimoni", x: "Ebbe sette mariti in tutto: con Richard Burton si sposò due volte." },
  // https://en.wikipedia.org/wiki/Elizabeth_Taylor · https://www.biography.com/actors/elizabeth-taylor
  { id: "68zmmq", c: "arte", d: "A quanti editori fu proposto, e rifiutato, il primo libro per bambini di Dr. Seuss prima che uscisse?", r: 27, m: 300, u: "editori", x: "Uscì nel 1937, grazie all'incontro casuale con un vecchio amico diventato editor." },
  // https://penguinrandomhouse.com/authors/55290/seuss · https://www.wusf.org/2012-01-24/how-dr-seuss-got-his-start-on-mulberry-street
  { id: "e97hu", c: "cibo", d: "Circa quanti litri di latte servono per fare un solo chilo di Pule, il formaggio d'asina serbo?", r: 25, m: 200, u: "litri", x: "È fatto per il 60% di latte d'asina e per il 40% di latte di capra." },
  // https://en.wikipedia.org/wiki/Pule_cheese · https://news.cgtn.com/news/2019-06-29/-Wonder-of-nature-Serbia-s-ultra-expensive-donkey-cheese-HUGzhL5i2k/index.html
  { id: "k6b4rb", c: "storia", d: "Quanti giorni ebbe il mese di febbraio nel 1712 in Svezia, un anno davvero fuori dal comune?", r: 30, m: 50, u: "giorni", x: "La Svezia tornò al calendario giuliano aggiungendo un secondo giorno bisestile: nacque il 30 febbraio." },
  // https://en.wikipedia.org/wiki/30_February · https://www.timeanddate.com/date/february-30.html
  { id: "c7dp9h", c: "record", d: "Quanti anni ci mise il giapponese Shizo Kanakuri a finire la maratona olimpica di Stoccolma, iniziata nel 1912?", r: 54, m: 300, u: "anni", x: "Si era ritirato senza dirlo a nessuno: nel 1967 la TV svedese lo invitò a tagliare il traguardo e lui ce la fece." },
  // https://en.wikipedia.org/wiki/Shizo_Kanakuri · https://www.guinnessworldrecords.com/world-records/585341-longest-time-to-complete-a-marathon
  { id: "12ayuwz", c: "spettacolo", d: "Quante comparse, circa, furono usate per la scena del funerale nel film «Gandhi» del 1982, record per un film?", r: 300000, m: 5000000, u: "comparse", x: "La scena dura appena due minuti e fu girata in una sola mattina con undici troupe di operatori." },
  // https://en.wikipedia.org/wiki/Gandhi_(film) · http://www.guinnessworldrecords.com/world-records/69811-most-film-extras
  { id: "1mgg8hj", c: "record", d: "Quanti gol segnò l'AS Adema contro la SO l'Emyrne in una partita del 2002 in Madagascar, record mondiale?", r: 149, m: 3000, u: "gol", x: "Erano tutti autogol: la squadra avversaria perse apposta, per protesta contro l'arbitro di una partita precedente." },
  // https://en.wikipedia.org/wiki/AS_Adema_149%E2%80%930_SO_l%27Emyrne · http://www.guinnessworldrecords.com/world-records/110280-most-own-goals-scored-in-a-football-soccer-match-by-a-team
  { id: "u35c58", c: "record", d: "Quante persone presero parte nel 2016 alla più grande battaglia di palle di neve all'aperto, a Saskatoon in Canada?", r: 7681, m: 200000, u: "persone", x: "Il record precedente era di Seattle, con 5.834 partecipanti." },
  // https://www.guinnessworldrecords.com/world-records/largest-snowball-fight · https://globalnews.ca/news/2610839/saskatoon-officially-sets-snowball-fight-record
  { id: "v7ibuv", c: "spettacolo", d: "Quanti ciak fece fare Charlie Chaplin per rigirare la scena dell'incontro con la fioraia cieca in «Luci della città»?", r: 342, m: 10000, u: "ciak", x: "Guinness lo registra come il maggior numero di ripetizioni di una singola scena in un film." },
  // https://www.openculture.com/2013/11/charlie-chaplin-342-takes-city-lights.html · https://www.tcm.com/articles/374152/trivia-city-lights-trivia-and-fun-facts-about-city-lights
  { id: "1lcw63g", c: "italia", d: "Quanti chili pesava la zucca più pesante del mondo nel 2021, coltivata dall'italiano Stefano Cutrupi?", r: 1226, m: 20000, u: "chili", x: "Dopo la raccolta le zucche perdono peso: pesata di nuovo in Germania, ne aveva già persi circa 8,5 chili." },
  // https://www.guinnessworldrecords.com/news/2021/10/monster-pumpkin-heavier-than-a-small-car-breaks-world-record-680783 · https://hortidaily.com/article/9359456/the-largest-pumpkin-in-the-world-comes-from-italy-and-weighs-over-1200-kg
  { id: "1rpd31j", c: "cibo", d: "Quanti grammi pesava il limone più pesante mai coltivato, cresciuto in Israele e misurato nel 2003?", r: 5265, m: 20000, u: "grammi", x: "Era alto 35 cm e largo 74 cm di circonferenza: batté il vecchio record del 1983, un limone da 3,88 kg." },
  // https://www.guinnessworldrecords.com/world-records/heaviest-lemon · https://www.freshplaza.com/article/9512423/israeli-farmer-grows-world-s-heaviest-lemon/
  { id: "8ui5mn", c: "natura", d: "Quanti chilometri era lungo il fulmine più lungo mai misurato, comparso nel 2017 dal Texas verso Kansas City?", r: 829, m: 10000, u: "chilometri", x: "Nessuno se ne accorse sul momento: fu scoperto solo anni dopo, riguardando i dati dei satelliti." },
  // https://wmo.int/news/media-centre/wmo-certifies-megaflash-lightning-record-usa · https://www.dawn.com/news/1927939
  { id: "10zu9v5", c: "cibo", d: "Quanti grammi pesava la fragola più pesante mai coltivata, cresciuta in Israele e pesata nel 2021?", r: 289, m: 2000, u: "grammi", x: "Era lunga circa 18 cm: nacque da più fragole fuse insieme e maturò piano per oltre 45 giorni in un periodo freddo." },
  // https://www.guinnessworldrecords.com/news/2022/2/worlds-heaviest-strawberry-grown-in-israel-breaks-record-692512 · https://www.fox5atlanta.com/news/worlds-heaviest-strawberry-officially-gets-title-from-guinness
  { id: "bflgl3", c: "record", d: "Quanti cucchiai ha tenuto attaccati al corpo l'iraniano Abolfazl Saber Mokhtari nel suo record del 2025?", r: 96, m: 1500, u: "cucchiai", x: "Aveva già battuto il record due volte, nel 2021 e nel 2023: dice di riuscire ad attaccare alla pelle qualsiasi oggetto." },
  // http://www.guinnessworldrecords.com/news/2025/5/man-balances-96-spoons-on-body-to-break-own-record-i-can-stick-any-object-to-my-skin · https://www.geo.tv/latest/605731-iranian-man-breaks-his-own-guinness-record-by-balancing-96-spoons-on-body
  { id: "decs7a", c: "natura", d: "Quanti centimetri misuravano da una punta all'altra le orecchie del coniglio Nipper's Geronimo, record del 2003?", r: 79, m: 600, u: "centimetri", x: "Era un coniglio ariete inglese, razza dalle orecchie lunghe e penzoloni; ogni orecchio era largo 18,4 cm nel punto più largo." },
  // https://www.guinnessworldrecords.com/world-records/longest-ears-on-a-rabbit · https://rexlondon.com/blog/record-breaking-easter-rabbits
  { id: "1tvxtq8", c: "natura", d: "Quanti metri, arrotondati, era alto il cardón più alto mai trovato, misurato in Messico nel 1995?", r: 19, m: 50, u: "metri", x: "Un saguaro ancora più alto, quasi 24 metri, fu misurato nel 1986 ma cadde in una tempesta." },
  // http://www.guinnessworldrecords.com/world-records/66513-tallest-wild-cactus · https://en.wikipedia.org/wiki/Pachycereus_pringlei
  { id: "4mwh4p", c: "natura", d: "In quanti secondi, circa, la tartaruga Bertie ha percorso poco più di 5 metri nel suo record del 2014?", r: 20, m: 400, u: "secondi", x: "Batté un record che resisteva dal 1977 (43,7 secondi): Bertie andava a circa 1 km all'ora." },
  // http://www.guinnessworldrecords.com/world-records/77951-fastest-tortoise · https://www.thenewsminute.com/article/meet-bertie-guinness-record-holder-fastest-tortoise-world-34255
  { id: "zxt3nc", c: "natura", d: "Quanti centimetri, arrotondati, era alto Big Jake, il cavallo più alto del mondo, misurato nel 2010?", r: 210, m: 600, u: "centimetri", x: "Da puledro pesava già circa 110 kg, molto più di un cucciolo normale della sua razza, il belga." },
  // https://www.guinnessworldrecords.com/news/2018/01/on-this-day-in-2010-big-jake-the-worlds-tallest-horse-is-measured-510242 · https://en.wikipedia.org/wiki/Big_Jake_(horse)
  { id: "173veiy", c: "natura", d: "Quanti centimetri, arrotondati, era alto fino alle spalle Zeus, il cane più alto mai misurato, un alano del 2011?", r: 112, m: 200, u: "centimetri", x: "Era dolcissimo con le persone, ma si spaventava facilmente: un gigante gentile." },
  // https://www.guinnessworldrecords.com/records/icons/zeus-the-tallest-dog · https://en.wikipedia.org/wiki/Zeus_(dog,_born_2008)
  { id: "6uzs1m", c: "record", d: "Quanti giocattoli da bagno (paperelle, rane, tartarughe e castori) finirono in mare da una nave in tempesta nel 1992?", r: 28800, m: 400000, u: "giocattoli", x: "Hanno galleggiato per oltre 27.000 km, fino alla Scozia e alle Hawaii: gli scienziati li hanno usati per studiare le correnti." },
  // https://www.guinnessworldrecords.com/world-records/498037-most-bath-toys-lost-at-sea · https://en.wikipedia.org/wiki/Friendly_Floatees
  { id: "1do3h05", c: "natura", d: "Quanti trucchi hanno fatto in un solo minuto i due border collie Wish e Halo nel record di dicembre 2020?", r: 28, m: 600, u: "trucchi", x: "Wish ha anche il record di strisciata di 5 metri più veloce per un cane: 2,175 secondi." },
  // https://www.guinnessworldrecords.com/news/2021/1/meet-the-talented-pups-who-achieved-the-most-tricks-in-a-minute-645720 · https://patch.com/california/lamesa/28-dog-tricks-1-minute-new-guinness-world-record-watch
];
