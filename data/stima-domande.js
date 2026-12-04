/* Le domande di «Indovina il Numero» (id stima). FATTO DA D:/SG-stima-prove/domande/fai-dati.js: non cambiarlo a mano,
   rifallo da lì. Ogni domanda vera ha DUE fonti d'accordo (scritte nel commento sotto). id = dal testo (memoria delle uscite). */
window.SG_STIMA_DOMANDE = [
  { id: "8xtkrt", c: "cibo", d: "Quanti litri di vino contiene una bottiglia gigante chiamata Nabucodonosor?", r: 15, u: "litri", x: "Equivale a venti bottiglie normali da 75 cl." },
  // https://winefolly.com/tutorial/wine-bottle-sizes/ · https://sothebys.com/en/articles/the-collectors-guide-to-wine-bottle-sizes
  { id: "xnkhp", c: "cibo", d: "Quanto è larga, in millimetri, la tagliatella cotta depositata alla Camera di Commercio di Bologna?", r: 8, u: "mm", x: "Il deposito è del 1972; da cruda è larga circa 7 mm." },
  // https://it.wikipedia.org/wiki/Tagliatella · https://www.altroconsumo.it/alimentazione/pasta/tagliatelle-come-scegliere
  { id: "1ubrq0t", c: "cibo", d: "Quanti grammi di pancetta servono nella ricetta depositata del vero ragù alla bolognese?", r: 150, u: "grammi", x: "Nel 1982 la ricetta fu depositata dall'Accademia Italiana della Cucina; la carne di manzo è il doppio." },
  // https://www.bo.camcom.it/it/node/4213 · https://it.wikipedia.org/wiki/Ragù_alla_bolognese
  { id: "1p2qae3", c: "cibo", d: "Dopo quanti anni dalla vendemmia può essere venduto il Brunello di Montalcino (non riserva)?", r: 5, u: "anni", x: "Di questi, almeno due anni in botti di rovere; la Riserva ne vuole sei." },
  // https://www.consorziobrunellodimontalcino.it/it/586/il-brunello · https://it.wikipedia.org/wiki/Brunello_di_Montalcino
  { id: "194qmwu", c: "cibo", d: "Quanti mesi minimi deve riposare sui lieviti un Franciacorta Millesimato?", r: 30, u: "mesi", x: "Per il Franciacorta senza annata bastano 18 mesi." },
  // https://franciacorta.wine/en/wine/types-pairings/franciacorta-millesimato/ · https://en.wikipedia.org/wiki/Franciacorta_DOCG
  { id: "3py4fl", c: "cibo", d: "Quanti anni minimi deve invecchiare l'Aceto Balsamico Tradizionale di Modena DOP «extravecchio»?", r: 25, u: "anni", x: "Si produce goccia a goccia, in serie di botticelle di legni diversi." },
  // https://www.balsamicotradizionale.it/en/ageing-and-use/ · https://www.visitemiliaromagna.com/en/things-to-do/pdo-pgi-products/traditional-balsamic-vinegar-of-modena-pdo
  { id: "pqre9a", c: "cibo", d: "Quanti mesi minimi di stagionatura servono perché una forma possa essere venduta come Grana Padano DOP?", r: 9, u: "mesi", x: "Al nono mese ogni forma viene controllata con martelletto, ago e sonda." },
  // https://www.granapadano.it/it-it/larte-della-produzione/la-dop/la-stagionatura/ · https://it.wikipedia.org/wiki/Grana_Padano
  { id: "35mccp", c: "corpo", d: "Quante paia di nervi escono dal midollo spinale di una persona (i nervi spinali)?", r: 31, u: "paia", x: "Otto paia sono nel collo, dodici nella schiena, cinque in basso, cinque nel sacro e una nel coccige." },
  // https://en.wikipedia.org/wiki/Spinal_nerve · https://www.elsevier.com/resources/anatomy/nervous-system/peripheral-nervous-system/spinal-nerves/21861
  { id: "1r2rfp5", c: "corpo", d: "Per quanti giorni, in media, vive un globulo rosso nel sangue prima di essere eliminato?", r: 120, u: "giorni", x: "Ogni secondo il midollo osseo ne produce circa 2 milioni e mezzo di nuovi." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC8006275 · https://stanfordbloodcenter.org/how_long_do_red/
  { id: "1i0ea02", c: "corpo", d: "Da quante ossa è fatto il cranio vero e proprio, la scatola che protegge il cervello (senza le ossa del viso)?", r: 8, u: "ossa", x: "Insieme alle 14 ossa del viso fanno le 22 ossa della testa." },
  // https://en.wikipedia.org/wiki/Skull · https://www.treccani.it/enciclopedia/cranio/
  { id: "1940cba", c: "natura", d: "Quante zampe ha al massimo il millepiedi australiano Eumillipes persephone, il primo vero «mille piedi» scoperto?", r: 1306, u: "zampe", x: "È stato trovato a 60 metri sottoterra, in un buco scavato per cercare minerali nell'Australia occidentale." },
  // https://en.wikipedia.org/wiki/Eumillipes_persephone · https://nhm.ac.uk/discover/news/2021/december/first-millipede-with-more-than-1000-legs-discovered-Australia.html
  { id: "1fm5w0j", c: "natura", d: "Quanti anni passano sottoterra le ninfe delle cicale americane della «Brood X» prima di uscire tutte insieme?", r: 17, u: "anni", x: "Escono a miliardi e in poche settimane si accoppiano e depongono le uova." },
  // https://en.wikipedia.org/wiki/Magicicada · https://www.scientificamerican.com/article/brood-x-cicadas-are-emerging-at-last/
  { id: "1bvol48", c: "natura", d: "Ogni quanti anni circa fiorisce il bambù Phyllostachys bambusoides, la pianta con l'intervallo più lungo conosciuto?", r: 120, u: "anni", x: "Dopo la fioritura di massa la pianta di solito muore, tutte insieme in tutto il mondo." },
  // https://en.wikipedia.org/wiki/Bamboo · https://www.nationalgeographic.com/science/article/bamboo-mathematicians
  { id: "1ucaayf", c: "natura", d: "Quanti denti permanenti ha in bocca un cane adulto?", r: 42, u: "denti", x: "I cuccioli ne hanno 28, i cosiddetti denti da latte, che cadono verso i 6-7 mesi." },
  // https://en.wikipedia.org/wiki/Dog · https://www.akc.org/expert-advice/health/how-many-teeth-do-dogs-have/
  { id: "146ywvk", c: "natura", d: "Quanti cromosomi ha uno scimpanzé in ogni cellula del corpo?", r: 48, u: "cromosomi", x: "Gli esseri umani ne hanno 46: lo stesso numero dello scimpanzé (48) lo ha anche la patata!" },
  // https://en.wikipedia.org/wiki/List_of_organisms_by_chromosome_count · https://www.thetech.org/ask-a-geneticist/ask257
  { id: "vdb8pi", c: "natura", d: "Quanti cromosomi ha un cane in ogni cellula del corpo?", r: 78, u: "cromosomi", x: "Sono 39 coppie, e tutte le razze, dal chihuahua all'alano, ne hanno lo stesso numero." },
  // https://www.akc.org/expert-advice/dog-breeding/genetics-for-dog-breeders/ · https://pmc.ncbi.nlm.nih.gov/articles/PMC2564286
  { id: "1qx7fy8", c: "scienza", d: "Quanti fusi orari ha la Russia?", r: 11, u: "fusi orari", x: "Vanno da UTC+2 a UTC+12: quando a Kaliningrad è mattina, in Kamčatka è già sera." },
  // https://en.wikipedia.org/wiki/Time_in_Russia · https://www.timeanddate.com/time/zone/russia
  { id: "1vowl36", c: "scienza", d: "Con quanti Paesi confina via terra la Russia (compresa l'exclave di Kaliningrad)?", r: 14, u: "Paesi", x: "Lituania e Polonia confinano con la Russia solo grazie a Kaliningrad." },
  // https://en.wikipedia.org/wiki/Russia · https://www.treccani.it/enciclopedia/russia/
  { id: "1q8wn7i", c: "italia", d: "Quanti km è lungo il fiume Po, il più lungo fiume italiano?", r: 652, u: "km", x: "Attraversa 4 regioni e sfocia nell'Adriatico con un delta a sei rami." },
  // https://www.treccani.it/enciclopedia/po/ · https://it.wikipedia.org/wiki/Po
  { id: "18z5xs7", c: "scienza", d: "Quanti km è lunga la galleria ferroviaria di base del San Gottardo, in Svizzera?", r: 57, u: "km", x: "È stata inaugurata il 1° giugno 2016." },
  // https://www.treccani.it/enciclopedia/san-gottardo/ · https://en.wikipedia.org/wiki/Gotthard_Base_Tunnel
  { id: "49wdd1", c: "italia", d: "Quanti gradini bisogna salire per arrivare in cima alla Torre degli Asinelli di Bologna?", r: 498, u: "gradini", x: "La torre è alta circa 97 metri e pende di oltre due metri da un lato." },
  // https://it.wikipedia.org/wiki/Torre_degli_Asinelli · https://www.bolognawelcome.com/en/places/towers-historic-buildings/asinelli-tower-and-garisenda-tower
  { id: "1j8wwcq", c: "italia", d: "Quanti metri è lungo il traforo del Monte Bianco, tra Italia e Francia?", r: 11611, u: "metri", x: "3.960 metri sono in Italia e 7.640 in Francia." },
  // https://it.wikipedia.org/wiki/Traforo_del_Monte_Bianco · https://www.lautomobile.aci.it/classiche/traforo-monte-bianco-60-anni/
  { id: "eo131e", c: "arte", d: "Quante colonne di granito ci sono nel portico d'ingresso del Pantheon di Roma?", r: 16, u: "colonne", x: "Otto sono di granito grigio e otto di granito rosa." },
  // https://it.wikipedia.org/wiki/Pantheon_(Roma) · https://www.treccani.it/enciclopedia/pantheon_(Enciclopedia-Italiana)/
  { id: "1nmnwx9", c: "arte", d: "Quanti gradini ha la scala a chiocciola nascosta dentro la Colonna Traiana a Roma?", r: 185, u: "gradini", x: "Il fregio che gira intorno alla colonna è lungo quasi 200 metri." },
  // https://it.wikipedia.org/wiki/Colonna_Traiana · https://colosseo.it/area/colonna-traiana/
  { id: "uwsrxg", c: "arte", d: "Quanti centimetri è larga l'Ultima Cena di Leonardo, a Milano?", r: 880, u: "centimetri", x: "Alta 460 centimetri, copre un'intera parete del refettorio." },
  // https://it.wikipedia.org/wiki/Ultima_Cena_(Leonardo) · https://www.arte.it/leonardo/loc/ultima-cena-211
  { id: "1t34791", c: "italia", d: "Quante contrade ci sono a Siena, quelle che sfidano nel Palio?", r: 17, u: "contrade", x: "A ogni Palio ne corrono solo 10, estratte a sorte, per tre giri di piazza." },
  // https://it.wikipedia.org/wiki/Palio_di_Siena · https://www.ilpost.it/2023/07/02/palio-di-siena-gara-regole-guida/
  { id: "1hqgcxw", c: "italia", d: "Quanti chilometri è lungo il Grande Raccordo Anulare, il grande anello intorno a Roma?", r: 68, u: "km", x: "Ha circa 42 uscite ed è un anello chiuso: si può girare all'infinito." },
  // https://it.wikipedia.org/wiki/Grande_Raccordo_Anulare · https://www.telepass.com/it/privati/servizi/telepedaggio/grande-raccordo-anulare-a90
  { id: "1a5zmg2", c: "italia", d: "Quanti metri è alta la Cascata delle Marmore, in Umbria?", r: 165, u: "metri", x: "L'acqua cade in tre salti: il fiume Velino si getta nel Nera." },
  // https://it.wikipedia.org/wiki/Cascata_delle_Marmore · https://turismo.comune.terni.it/en/must-see/marmore-falls
  { id: "10mp77s", c: "italia", d: "Quanti tornanti ha la strada del Passo dello Stelvio dal lato di Prato allo Stelvio (Alto Adige)?", r: 48, u: "tornanti", x: "In cima il passo è a 2.757 metri di quota; da Bormio a Prato la strada è lunga 49 km." },
  // https://it.wikipedia.org/wiki/Passo_dello_Stelvio · https://www.suedtirol.info/it/it/informazioni/mobilita/passi-in-alto-adige/passo-dello-stelvio
  { id: "1a85u8m", c: "italia", d: "Quanti gradini bisogna salire per arrivare in cima al Torrazzo di Cremona?", r: 502, u: "gradini", x: "Il Torrazzo è alto circa 112 metri e non ha l'ascensore." },
  // https://it.wikipedia.org/wiki/Torrazzo_di_Cremona · https://www.museionline.info/lombardia-musei-monumenti/il-torrazzo
  { id: "2ea52f", c: "italia", d: "Quanti binari ha la stazione di Roma Termini?", r: 32, u: "binari", x: "È la stazione italiana con più binari." },
  // https://it.wikipedia.org/wiki/Stazione_di_Roma_Termini · https://www.rfi.it/en/stations/roma-termini.html
  { id: "1d366ug", c: "italia", d: "Da quanti pezzi di legno diversi è composta una gondola veneziana?", r: 280, u: "pezzi", x: "Per costruirla si usano otto tipi di legno, ed è lunga circa 11 metri." },
  // https://it.wikipedia.org/wiki/Gondola · https://artsandculture.google.com/story/arts-and-crafts-symbols-of-venice-the-squero-and-the-gondola-comitato-giovani-della-commissione-nazionale-italiana-per-l-unesco/NQUhAh7CFgbMIA?hl=en
  { id: "q3h8lb", c: "arte", d: "Da quanti riquadri di marmo istoriati è fatto il pavimento del Duomo di Siena?", r: 56, u: "riquadri", x: "Il pavimento copre circa 1.300 metri quadrati e di solito è coperto per proteggerlo." },
  // https://en.wikipedia.org/wiki/Siena_Cathedral · https://www.italia.it/it/toscana/siena/chiese-luoghi-di-culto/pavimento-del-duomo-di-siena
  { id: "1gxwf6i", c: "arte", d: "Quante colonne ha il colonnato che abbraccia piazza San Pietro, a Roma?", r: 284, u: "colonne", x: "Ci sono anche 88 pilastri, e sopra il colonnato stanno circa 140 statue di santi." },
  // https://it.wikipedia.org/wiki/Piazza_San_Pietro · https://www.vatican.va/content/vatican/en/ra/colonnato-statue-santi.html
  { id: "1pgim78", c: "italia", d: "Quanti metri è lungo il Ponte della Libertà, che collega Venezia alla terraferma?", r: 3850, u: "metri", x: "Accanto alla strada corre anche il ponte della ferrovia." },
  // https://it.wikipedia.org/wiki/Ponte_della_Libert%C3%A0_(Venezia) · https://www.italia.it/it/veneto/venezia/ponte-della-liberta
  { id: "i1u8d5", c: "italia", d: "Quanti metri è lunga la pista dell'autodromo di Monza, quella usata per il Gran Premio d'Italia?", r: 5793, u: "metri", x: "Ha 11 curve e ospita il Gran Premio d'Italia di Formula 1." },
  // https://it.wikipedia.org/wiki/Autodromo_nazionale_di_Monza · https://www.formula1.com/en/information/italy-autodromo-nazionalemonza.FiJN1jnQlRLeHqOxIt13m
  { id: "eqmxm", c: "italia", d: "In quanti spicchi (settori) è divisa la conchiglia di Piazza del Campo a Siena?", r: 9, u: "spicchi", x: "Rappresentano i Nove, i governatori che comandavano Siena alla fine del Duecento." },
  // https://it.wikipedia.org/wiki/Piazza_del_Campo · https://www.visittuscany.com/it/attrazioni/piazza-del-campo-siena/
  { id: "2qmffq", c: "arte", d: "Quante guglie ci sono sul Duomo di Milano?", r: 135, u: "guglie", x: "Sono così tante che esiste una campagna per «adottarne» una e scrivere il proprio nome." },
  // https://en.wikipedia.org/wiki/Milan_Cathedral · https://www.assolombarda.it/media/comunicati-stampa/assolombarda-adotta-una-guglia-del-duomo-di-milano
  { id: "5mf7j2", c: "italia", d: "Quanti giocatori (calcianti) ci sono in ogni squadra del Calcio Storico Fiorentino?", r: 27, u: "giocatori", x: "La partita dura 50 minuti, senza sostituzioni, su un campo di sabbia." },
  // https://it.wikipedia.org/wiki/Calcio_storico_fiorentino · https://www.visittuscany.com/en/topevents/calcio-storico-fiorentino/
  { id: "zvwol9", c: "italia", d: "Quanti gradini ci sono in tutto dentro la Lanterna, il faro di Genova (anche quelli chiusi ai visitatori)?", r: 365, u: "gradini", x: "Ai visitatori ne sono aperti 172, fino alla prima terrazza. La torre è alta 77 metri." },
  // https://it.wikipedia.org/wiki/Lanterna_di_Genova · https://www.italia.it/it/liguria/genova/lanterna-di-genova
  { id: "1rz5loo", c: "italia", d: "Quanti metri è profondo al massimo il lago di Garda?", r: 346, u: "metri", x: "È il lago più grande d'Italia: copre circa 370 chilometri quadrati." },
  // https://it.wikipedia.org/wiki/Lago_di_Garda · https://www.gardatrentino.it/en/discover/fun-facts
  { id: "11pwi6v", c: "italia", d: "Quanti metri è alta la Cima Grande di Lavaredo, la più alta delle tre celebri cime delle Dolomiti?", r: 2999, u: "metri", x: "Per un solo metro non arriva ai 3.000: è la più alta delle Tre Cime." },
  // https://en.wikipedia.org/wiki/Tre_Cime_di_Lavaredo · https://www.italia.it/it/alto-adige/3-cime-lavaredo
  { id: "mkanrp", c: "scienza", d: "Quanti km all'ora faceva al massimo la prima Vespa, quella da 98 cc presentata nel 1946?", r: 60, u: "km/h", x: "Fu presentata al pubblico nell'aprile 1946; la versione per l'estero da 125 cc arrivava a 70 km/h." },
  // https://www.museopiaggio.it/en/models/1-vespa/3-98-mp6 · https://en.ilsole24ore.com/art/vespa-98-1946-AIW2exXC
  { id: "lz6hke", c: "spettacolo", d: "Quanti pezzi ha il set LEGO del Titanic (lungo oltre un metro)?", r: 9090, u: "pezzi", x: "Una volta costruito il modello è lungo 135 cm." },
  // https://it.wikipedia.org/wiki/Lego · https://brickset.com/sets/10294-1/Titanic
  { id: "1y0avbs", c: "spettacolo", d: "Quanti pezzi ha il set LEGO del Colosseo di Roma?", r: 9036, u: "pezzi", x: "Quando uscì, nel 2020, era il set LEGO più grande mai fatto." },
  // https://it.wikipedia.org/wiki/Lego · https://brickset.com/sets/10276-1/Colosseum
  { id: "1clwb1v", c: "spettacolo", d: "Quanti pezzi ha il set LEGO della Torre Eiffel uscito nel 2022 (alto circa un metro e mezzo)?", r: 10001, u: "pezzi", x: "Il modello è alto 149 cm." },
  // https://en.wikipedia.org/wiki/Lego_Icons · https://brickset.com/sets/10307-1/Eiffel-Tower
  { id: "c32u82", c: "spettacolo", d: "Quante mosse servono come minimo per spostare 10 dischi nella Torre di Hanoi?", r: 1023, u: "mosse", x: "Con 3 soli dischi bastano 7 mosse: ogni disco in più raddoppia le mosse e ne aggiunge una." },
  // https://en.wikipedia.org/wiki/Tower_of_Hanoi · https://mathworld.wolfram.com/TowerofHanoi.html
  { id: "16yojti", c: "spettacolo", d: "Quante caselle ha il tabellone di Scarabeo (contando tutte quelle della griglia)?", r: 289, u: "caselle", x: "È una griglia quadrata di 17 caselle per lato." },
  // https://it.wikipedia.org/wiki/Scarabeo_(gioco) · https://www.pinkblog.it/2017/05/08/scarabeo-il-gioco-regole-prezzo-e-parole-ammesse
  { id: "1xsiy4r", c: "spettacolo", d: "Quante tessere di paesaggio ci sono nella scatola base di Carcassonne?", r: 72, u: "tessere", x: "Ogni giocatore usa dei piccoli omini di legno chiamati meeple: ce ne sono 40 nella scatola." },
  // https://en.wikipedia.org/wiki/Carcassonne_(board_game) · https://zmangames.com/en/games/carcassonne/
  { id: "1d72gx3", c: "spettacolo", d: "Quante carte tonde ci sono in un mazzo di Dobble?", r: 55, u: "carte", x: "Due carte qualsiasi hanno sempre un solo simbolo in comune." },
  // https://it.wikipedia.org/wiki/Dobble · https://www.asmodee.it/giochi/dobble
  { id: "1wiagk1", c: "storia", d: "Quanti canti ha l'Orlando furioso di Ariosto nella versione definitiva del 1532?", r: 46, u: "canti", x: "La prima edizione, del 1516, ne aveva 40." },
  // https://it.wikipedia.org/wiki/Orlando_furioso · https://www.treccani.it/enciclopedia/orlando-furioso/
  { id: "1mr7wr7", c: "arte", d: "Quante tonnellate di vernice servono per ridipingere tutta la Torre Eiffel (si rifà circa ogni 7 anni)?", r: 60, u: "tonnellate", x: "Dal 1889 è stata ridipinta a mano per 19 volte." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://www.france.fr/en/article/9-anecdotes-revealing-all-you-need-to-know-about-the-eiffel-tower/
  { id: "18p0na2", c: "arte", d: "Quanti gradini ci sono nella scala a doppia spirale che porta dentro la Statua della Libertà fino alla corona?", r: 162, u: "gradini", x: "Dalla corona, attraverso 25 finestrelle, si vede il porto di New York." },
  // https://www.nps.gov/stli/planyourvisit/visit-the-crown.htm · https://www.nationalgeographic.com/travel/article/everything-to-know-about-the-statue-of-liberty
  { id: "10t11pt", c: "arte", d: "Quante finestre ci sono nella corona della Statua della Libertà?", r: 25, u: "finestre", x: "Da lì i visitatori guardano il porto di New York e lo skyline di Manhattan." },
  // https://www.nps.gov/stli/planyourvisit/visit-the-crown.htm · https://www.nationalgeographic.com/travel/article/everything-to-know-about-the-statue-of-liberty
  { id: "1tiy01", c: "record", d: "Quante finestre ha l'Empire State Building di New York?", r: 6514, u: "finestre", x: "Per la facciata furono usati circa dieci milioni di mattoni." },
  // https://en.wikipedia.org/wiki/Empire_State_Building · https://www.esbnyc.com/about/facts-figures
  { id: "cp7lrz", c: "record", d: "Quanto è alto l'Atomium di Bruxelles, la struttura fatta di nove sfere d'acciaio?", r: 102, u: "metri", x: "Ogni sfera ha un diametro di 18 metri." },
  // https://en.wikipedia.org/wiki/Atomium · https://atomium.be/the_atomium_in_figures
  { id: "7pplp0", c: "arte", d: "Quante piastrelle di ceramica coprono il tetto dell'Opera House di Sydney?", r: 1056006, u: "piastrelle", x: "Sono state fabbricate in Svezia, in due colori: bianco lucido e crema opaco." },
  // https://en.wikipedia.org/wiki/Sydney_Opera_House · https://www.sydneyoperahouse.com/our-story/the-spherical-solution
  { id: "3uyt9m", c: "arte", d: "Quanti metri è lunga la Galleria degli Specchi della Reggia di Versailles?", r: 73, u: "metri", x: "Le sue grandi finestre, 17, si aprono sul parco." },
  // https://en.wikipedia.org/wiki/Hall_of_Mirrors_(Palace_of_Versailles) · https://www.france.fr/en/article/5-keys-to-understanding-the-palace-of-versailles/
  { id: "1g45c0t", c: "storia", d: "Quanti chilometri è lungo il Vallo di Adriano, il muro romano costruito nel nord dell'Inghilterra?", r: 117, u: "km", x: "I Romani lo misuravano in 80 miglia romane." },
  // https://en.wikipedia.org/wiki/Hadrian%27s_Wall · https://www.english-heritage.org.uk/faqs-hadrians-wall/
  { id: "1rpqbst", c: "record", d: "Quanti giorni ci sono voluti per costruire la struttura dell'Empire State Building, dall'inizio dei lavori?", r: 410, u: "giorni", x: "Fu finito 12 giorni prima del previsto." },
  // https://en.wikipedia.org/wiki/Empire_State_Building · https://www.esbnyc.com/about/facts-figures
  { id: "lswz9l", c: "storia", d: "Quante buche (le «Aubrey Holes») furono scavate in cerchio nella prima fase di Stonehenge?", r: 56, u: "buche", x: "Ogni buca misurava circa un metro di diametro." },
  // https://en.wikipedia.org/wiki/Stonehenge · https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/description/
  { id: "1n1miyi", c: "natura", d: "Quanti chili pesa il cuore di una giraffa adulta?", r: 11, u: "kg", x: "È lungo circa 60 cm e deve spingere il sangue fino alla testa, a quasi due metri sopra di lui." },
  // https://animals.sandiegozoo.org/animals/giraffe · https://en.wikipedia.org/wiki/Giraffe
  { id: "h9mgoy", c: "natura", d: "Quanti metri cubi di legno contiene il tronco di General Sherman, la sequoia gigante della California?", r: 1487, u: "metri cubi", x: "Il tronco pesa circa 1.400 tonnellate ed è considerato il più voluminoso albero vivo al mondo." },
  // https://www.nps.gov/seki/learn/nature/sherman.htm · https://en.wikipedia.org/wiki/General_Sherman_(tree)
  { id: "1nlihk5", c: "spazio", d: "Quanti giorni in tutto ha passato nello spazio l'astronauta italiano Paolo Nespoli, in tre missioni?", r: 313, u: "giorni", x: "Nella missione del 2017 è rimasto 139 giorni sulla Stazione Spaziale Internazionale." },
  // https://it.wikipedia.org/wiki/Paolo_Nespoli · https://www.esa.int/Space_in_Member_States/Italy/Paolo_Nespoli
  { id: "1gfkrtu", c: "spazio", d: "Quanti giorni è rimasta sulla Stazione Spaziale Samantha Cristoforetti nella sua prima missione (2014-2015)?", r: 199, u: "giorni", x: "Fu il volo più lungo di una donna fino ad allora: ci vollero 199 giorni e 16 ore." },
  // https://it.wikipedia.org/wiki/Samantha_Cristoforetti · https://esa.int/Science_Exploration/Human_and_Robotic_Exploration/Futura/Futura_key_dates_and_facts
  { id: "1rpknyf", c: "spazio", d: "Quanti metri misura il diametro dell'antenna del Sardinia Radio Telescope, vicino a Cagliari?", r: 64, u: "metri", x: "Pesa circa 3.000 tonnellate e ha 1.008 pannelli di alluminio che si muovono per mettere a fuoco." },
  // https://it.wikipedia.org/wiki/Sardinia_Radio_Telescope · https://www.media.inaf.it/2012/08/09/prima-luce-per-srt/
  { id: "1apc950", c: "spazio", d: "Quante finestre ha la Cupola della Stazione Spaziale, costruita a Torino, da cui si guarda la Terra?", r: 7, u: "finestre", x: "Quella in alto è larga 80 cm, la più grande mai portata nello spazio." },
  // https://en.wikipedia.org/wiki/Cupola_(ISS_module) · https://www.esa.int/Our_Activities/Human_and_Robotic_Exploration/Node-3_Cupola/Cupola
  { id: "lnv26i", c: "spazio", d: "Quanti metri era alto il razzo Saturn V che portò gli astronauti sulla Luna, con la capsula in cima?", r: 111, u: "metri", x: "Ha volato 13 volte in tutto, tra il 1967 e il 1973." },
  // https://en.wikipedia.org/wiki/Saturn_V · https://www.nasa.gov/learning-resources/what-was-the-saturn-v
  { id: "1hnhuqi", c: "spazio", d: "Quante missioni in tutto hanno fatto gli Space Shuttle americani, dal 1981 al 2011?", r: 135, u: "missioni", x: "Gli Shuttle costruiti e volati furono cinque: Columbia, Challenger, Discovery, Atlantis, Endeavour." },
  // https://en.wikipedia.org/wiki/Space_Shuttle · https://www.nasa.gov/space-shuttle/
  { id: "1o2w58l", c: "spazio", d: "Da quanti pezzi esagonali è fatto lo specchio principale del telescopio spaziale James Webb?", r: 18, u: "pezzi", x: "Ogni pezzo è largo 1,32 metri e si ripiega per entrare nel razzo." },
  // https://en.wikipedia.org/wiki/James_Webb_Space_Telescope · https://science.nasa.gov/mission/webb/webbs-mirrors/
  { id: "rrxo9l", c: "record", d: "Quanti metri è lungo un treno Frecciarossa 1000, con le sue 8 carrozze?", r: 202, u: "metri", x: "Nei test ha toccato i 400 km/h, ma in servizio in Italia va al massimo a 300." },
  // https://it.wikipedia.org/wiki/Frecciarossa_1000 · https://www.trenitalia.com/en/connections/frecciarossa-1000.html
  { id: "1odvfep", c: "spazio", d: "Quanti giorni terrestri dura un giorno su Venere, cioè un giro completo su se stesso?", r: 243, u: "giorni", x: "Venere gira così piano che il suo giorno dura più del suo anno, che è di 225 giorni." },
  // https://science.nasa.gov/venus/venus-facts/ · https://en.wikipedia.org/wiki/Venus
  { id: "1racme7", c: "spazio", d: "Quanti giorni terrestri passano su Mercurio da un'alba alla successiva?", r: 176, u: "giorni", x: "Un anno di Mercurio dura solo 88 giorni: in un giorno ne passano due!" },
  // https://science.nasa.gov/mercury/facts/ · https://en.wikipedia.org/wiki/Mercury_(planet)
  { id: "l1vy2h", c: "spazio", d: "Quanti anni terrestri impiega Nettuno a fare un giro completo intorno al Sole?", r: 165, u: "anni", x: "Solo una sonda l'ha visitato: la Voyager 2, nel 1989." },
  // https://science.nasa.gov/neptune/neptune-facts/ · https://en.wikipedia.org/wiki/Neptune
  { id: "15zmymn", c: "spazio", d: "Quanti minuti durò il primo volo nello spazio di un essere umano, quello di Yuri Gagarin nel 1961?", r: 108, u: "minuti", x: "In quel tempo Gagarin fece un solo giro intorno alla Terra." },
  // https://en.wikipedia.org/wiki/Yuri_Gagarin · https://science.nasa.gov/resource/yuri-gagarin-first-human-in-space/
  { id: "18fhv7s", c: "spazio", d: "Quanti centimetri misurava il diametro di Sputnik 1, il primo satellite artificiale, grande come una palla da spiaggia?", r: 58, u: "centimetri", x: "Pesava 83,6 kg e per tre settimane mandò dallo spazio il suo «bip bip»." },
  // https://en.wikipedia.org/wiki/Sputnik_1 · https://www.nasa.gov/history/dawn-of-the-space-age/
  { id: "1w1qomq", c: "spazio", d: "Quanti metri è alto il razzo europeo Vega, costruito in gran parte in Italia?", r: 30, u: "metri", x: "Il suo primo lancio è stato nel 2012 dalla Guyana Francese." },
  // https://en.wikipedia.org/wiki/Vega_(rocket) · https://www.esa.int/Enabling_Support/Space_Transportation/Launch_vehicles/Vega
  { id: "x7e1us", c: "scienza", d: "Quanti centimetri cubi (cc) era la cilindrata del motore della Fiat 500 «Nuova» del 1957?", r: 479, u: "cc", x: "Aveva solo 2 cilindri e 13 cavalli: eppure ha fatto muovere un'Italia intera." },
  // https://en.wikipedia.org/wiki/Fiat_500 · https://www.heritagehubitaly.com/en-uk/heritage/stories/fiat-500-n
  { id: "1louz6q", c: "record", d: "Quante ali aveva il Caproni Ca.60, l'enorme aereo italiano del 1921 pensato per portare 100 passeggeri in America?", r: 9, u: "ali", x: "Aveva anche 8 motori e volò solo per pochi istanti, nel 1921." },
  // https://it.wikipedia.org/wiki/Caproni_Ca.60 · https://www.geopop.it/transaereo-noviplano-caproni-ca60-progetto-storia-curiosita/
  { id: "e0denh", c: "scienza", d: "Quanti metri è lungo l'anello sotterraneo dell'acceleratore LHC del CERN, vicino a Ginevra?", r: 26659, u: "metri", x: "Dentro, due fasci di particelle girano quasi alla velocità della luce, a una temperatura più bassa dello spazio." },
  // https://en.wikipedia.org/wiki/Large_Hadron_Collider · https://home.cern/science/accelerators/large-hadron-collider
  { id: "11iijvr", c: "record", d: "Quanti metri è lungo il viadotto di Millau, in Francia, uno dei ponti stradali più alti del mondo?", r: 2460, u: "metri", x: "I suoi piloni sono tra i più alti mai costruiti: il più alto è 245 metri." },
  // https://en.wikipedia.org/wiki/Millau_Viaduct · https://www.leviaducdemillau.com/sites/viaducdemillau/accueil-viaduc-de-millau/le-viaduc/les-chiffres-cles.html
  { id: "s3azre", c: "record", d: "Quanti passeggeri al massimo può trasportare un Airbus A380, se tutti i posti sono in classe economica?", r: 853, u: "passeggeri", x: "Normalmente ne porta circa 525, perché ci sono posti più grandi in business e prima classe." },
  // https://en.wikipedia.org/wiki/Airbus_A380 · https://www.airbus.com/en/products-services/commercial-aircraft/passenger-aircraft/a380
  { id: "cole8s", c: "record", d: "Quante cabine (capsule) ha la ruota panoramica London Eye di Londra?", r: 32, u: "cabine", x: "Ce n'è una per ognuno dei 32 quartieri di Londra, ma sono numerate da 1 a 33: manca il 13." },
  // https://en.wikipedia.org/wiki/London_Eye · https://www.londoneye.com/about-us/history/
  { id: "k1t65i", c: "record", d: "Quanti metri è alta la Tokyo Skytree, la torre più alta del Giappone?", r: 634, u: "metri", x: "Il numero si può leggere «Musashi», un antico nome della regione di Tokyo." },
  // https://en.wikipedia.org/wiki/Tokyo_Skytree · https://en.tokyo-skytree.jp/about/
  { id: "3vu9yt", c: "spazio", d: "Quanti metri è lunga la Stazione Spaziale Internazionale da un'estremità all'altra?", r: 109, u: "metri", x: "Fa circa 16 giri della Terra al giorno." },
  // https://en.wikipedia.org/wiki/International_Space_Station · https://www.nasa.gov/international-space-station/space-station-facts-and-figures/
  { id: "19mrmsu", c: "spazio", d: "In quante lingue ci sono saluti registrati sul Golden Record, il disco d'oro lanciato con le sonde Voyager?", r: 55, u: "lingue", x: "Il disco è largo 30 cm e ha anche suoni della Terra e musiche di tutto il mondo." },
  // https://en.wikipedia.org/wiki/Voyager_Golden_Record · https://science.nasa.gov/mission/voyager/voyager-golden-record-overview
  { id: "1pl9rkz", c: "record", d: "Quante paratoie mobili ha il MOSE, la grande barriera che protegge Venezia dall'acqua alta?", r: 78, u: "paratoie", x: "Sono divise in quattro file nelle tre bocche della laguna: Lido (due file), Malamocco e Chioggia." },
  // https://it.wikipedia.org/wiki/MOSE · https://www.mosevenezia.eu/
  { id: "1ns74zm", c: "record", d: "Quanti binari ha la Stazione Centrale di Milano?", r: 24, u: "binari", x: "La facciata è larga circa 200 metri e ci passano più di 300.000 persone al giorno." },
  // https://it.wikipedia.org/wiki/Stazione_di_Milano_Centrale · https://www.rfi.it/it/stazioni/milano-centrale.html
  { id: "1syn2of", c: "scienza", d: "Quanti metri di roccia ci sono sopra i Laboratori del Gran Sasso, dove si studiano le particelle?", r: 1400, u: "metri", x: "La montagna fa da scudo e riduce i raggi cosmici di circa un milione di volte." },
  // https://it.wikipedia.org/wiki/Laboratori_nazionali_del_Gran_Sasso · https://www.lngs.infn.it/it/descrizione-generale/
  { id: "1x0k5zg", c: "spazio", d: "Quanti chili pesa sulla Terra il rover Curiosity, che gira su Marte dal 2012?", r: 899, u: "kg", x: "Su Marte, dove la gravità è più debole, pesa solo 337 kg." },
  // https://en.wikipedia.org/wiki/Curiosity_(rover) · https://science.nasa.gov/mission/msl-curiosity/
  { id: "k1muum", c: "scienza", d: "Quanti brevetti americani ha ottenuto in tutta la vita l'inventore Thomas Edison?", r: 1093, u: "brevetti", x: "Nessun altro inventore ha mai raggiunto questo numero di brevetti americani." },
  // https://en.wikipedia.org/wiki/Thomas_Edison · https://edison.rutgers.edu/life-of-edison/biography
  { id: "zfre7d", c: "spazio", d: "Quanti chili pesava Philae, il piccolo robot europeo che nel 2014 è atterrato su una cometa e aveva un trapano italiano?", r: 100, u: "kg", x: "Ha toccato la cometa dopo un viaggio di 10 anni e ha trasmesso per circa 64 ore." },
  // https://en.wikipedia.org/wiki/Philae_(spacecraft) · https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Rosetta_factsheet
  { id: "1v0f3za", c: "sport", d: "Quanti gol ha segnato Maradona con il Napoli in Serie A, in tutta la sua carriera?", r: 81, u: "gol", x: "Ne fece 81 in 188 partite di campionato; con la Coppa Italia e le coppe europee arrivò a 115 reti." },
  // https://sport.sky.it/calcio/serie-a/napoli-classifica-marcatori-storia-serie-a · https://www.napolike.it/diego-armando-maradona-dio-calcio-regno-napoli
  { id: "mgrmvk", c: "sport", d: "Quanti gol ha segnato Francesco Totti in Serie A, sempre con la maglia della Roma?", r: 250, u: "gol", x: "È il secondo marcatore di sempre in Serie A, dietro a Silvio Piola. Ha giocato 619 partite di campionato." },
  // https://it.wikipedia.org/wiki/Francesco_Totti · https://www.asroma.com/en/news/43507/social-reaction-to-francesco-tottis-250th-serie-a-goal
  { id: "1ym68ji", c: "sport", d: "Quante partite di Serie A ha giocato Paolo Maldini, sempre con il Milan?", r: 647, u: "partite", x: "Ha giocato nel Milan dal 1984 al 2009; con tutte le competizioni sono 902 presenze." },
  // https://it.wikipedia.org/wiki/Paolo_Maldini · https://rsssf.org/players/ital-seriea-matches.html
  { id: "u8z515", c: "sport", d: "Quante gare di Gran Premio ha vinto in carriera Valentino Rossi, tra 125, 250 e MotoGP?", r: 115, u: "vittorie", x: "Ne ha vinte 12 in 125, 14 in 250 e 89 nella classe regina, con 9 titoli mondiali." },
  // https://en.wikipedia.org/wiki/Valentino_Rossi · https://www.moto.it/MotoGP/motogp-valentino-rossi-non-smette-storia-e-numeri-di-una-leggenda.html
  { id: "1eyw6gl", c: "sport", d: "Quanti titoli ATP in singolare ha vinto in carriera Roger Federer?", r: 103, u: "titoli", x: "Solo Jimmy Connors ne ha vinti di più (109). Federer ha vinto 1.251 partite." },
  // https://en.wikipedia.org/wiki/Roger_Federer · https://www.atptour.com/en/players/roger-federer/f324/bio
  { id: "1o6q6wt", c: "sport", d: "Quanti gol ha segnato Gigi Riva con la maglia della Nazionale italiana?", r: 35, u: "gol", x: "Li ha segnati in 42 partite: è ancora il miglior marcatore azzurro di sempre." },
  // https://en.wikipedia.org/wiki/Gigi_Riva · https://www.ilpost.it/2023/10/18/record-gol-nazionale-gigi-riva/
  { id: "1hhmj9s", c: "sport", d: "Quanti chilometri era lungo in totale il primo Giro d'Italia, corso a tappe nel mese di maggio del 1909?", r: 2447, u: "km", x: "Era diviso in 8 tappe: la più lunga ne misurava 397. Arrivarono al traguardo solo 49 corridori." },
  // https://en.wikipedia.org/wiki/1909_Giro_d%27Italia · https://archivio.giroditalia.it/eng/editions/1909-1922/
  { id: "ezrui6", c: "sport", d: "Quante medaglie in totale ha vinto l'Italia alle Olimpiadi di Tokyo, disputate nell'estate 2021?", r: 40, u: "medaglie", x: "Erano 10 ori, 10 argenti e 20 bronzi: il record dell'Italia, che aveva fatto 36 a Los Angeles 1932 e a Roma 1960." },
  // https://en.wikipedia.org/wiki/Italy_at_the_2020_Summer_Olympics · https://tokyo2020.coni.it/en/news-en/2218-malagò-celebrates-the-best-olympics-ever-we-have-made-the-country-happy-thank-you-all.html
  { id: "1u62bt", c: "sport", d: "Quante volte Pippo Baudo ha condotto il Festival di Sanremo, record assoluto tra i presentatori?", r: 13, u: "volte", x: "Lo ha condotto dal 1968 al 2008. Al secondo posto c'è Mike Bongiorno con 11 edizioni." },
  // https://tg24.sky.it/spettacolo/musica/approfondimenti/festival-sanremo-conduttori-classifica · https://www.sorrisi.com/musica/sanremo/pippo-baudo-i-momenti-piu-folli-e-sorprendenti-dei-suoi-13-festival-di-sanremo/
  { id: "vurhft", c: "spettacolo", d: "Quanti episodi in tutto ha avuto la serie televisiva Il commissario Montalbano, andata in onda dal 1999 al 2021?", r: 37, u: "episodi", x: "Il primo, Il ladro di merendine, andò in onda su Rai 2 il 6 maggio 1999." },
  // https://it.wikipedia.org/wiki/Il_commissario_Montalbano · https://tg24.sky.it/spettacolo/serie-tv/2025/12/30/il-commissario-montalbano-episodi-stop
  { id: "1e80am3", c: "spettacolo", d: "Quanti episodi in tutto ha avuto la serie televisiva Friends, trasmessa dal 1994 al 2004?", r: 236, u: "episodi", x: "Le stagioni erano 10: la decima ne aveva solo 18, le altre 24 o 25." },
  // https://en.wikipedia.org/wiki/Friends · https://movieplayer.it/serietv/friends_1/
  { id: "1a55edl", c: "sport", d: "Quanti punti ha segnato in carriera nella NBA, in stagione regolare, Kareem Abdul-Jabbar?", r: 38387, u: "punti", x: "Li ha segnati in 20 stagioni e 1.560 partite, tra Milwaukee Bucks e Los Angeles Lakers." },
  // https://www.nba.com/news/legendary-moments-kareem-abdul-jabbar-passes-wilt-chamberlain · https://www.basketball-reference.com/players/a/abdulka01.html
  { id: "voxfmu", c: "sport", d: "Quanti punti (gol più assist) ha totalizzato in carriera nella NHL, l'hockey su ghiaccio, Wayne Gretzky?", r: 2857, u: "punti", x: "Sono 894 gol e 1.963 assist in 1.487 partite: più di chiunque altro, anche contando solo gli assist." },
  // https://www.hockey-reference.com/players/g/gretzwa01.html · https://www.guinnessworldrecords.com/world-records/most-points-scored-in-an-nhl-career
  { id: "afgc5x", c: "spettacolo", d: "Quante storie in tutto, racconti e romanzi, ha scritto Conan Doyle su Sherlock Holmes (il canone)?", r: 60, u: "storie", x: "Sono 56 racconti e 4 romanzi, pubblicati tra il 1887 e il 1927." },
  // https://en.wikipedia.org/wiki/Canon_of_Sherlock_Holmes · https://www.penguin.co.uk/articles/2017/where-to-start-sherlock-holmes.html
  { id: "1y2ihhy", c: "storia", d: "Quante arcate ha il primo piano dell'anfiteatro del Colosseo, a livello della strada?", r: 80, u: "arcate", x: "Le arcate del piano terra erano ingressi: 76 per il pubblico e 4 per imperatore, autorità e protagonisti." },
  // https://turismoroma.it/it/luoghi/lanfiteatro-flavio-colosseo · https://en.wikipedia.org/wiki/Colosseum
  { id: "1ic4o2j", c: "storia", d: "Quanti centimetri è alto il quadro della Gioconda di Leonardo, esposto al Louvre?", r: 77, u: "cm", x: "È largo 53 cm ed è dipinto su una tavola di legno di pioppo: più piccolo di quanto si pensi." },
  // https://artsandculture.google.com/asset/uQGZ28lYUJ3OGw?hl=en · https://www.studenti.it/gioconda_leonardo_da_vinci.html
  { id: "1tpnlhm", c: "spettacolo", d: "Quanti biglietti sono stati emessi per il concerto Modena Park 2017 di Vasco Rossi (compresi circa 5.000 gratuiti)?", r: 225173, u: "biglietti", x: "Fu un record per un concerto di un singolo artista in Europa, con 40 anni di carriera di Vasco in una sera." },
  // https://en.wikipedia.org/wiki/Modena_Park_2017 · https://tg24.sky.it/spettacolo/musica/2020/07/01/vasco-rossi-concerto-modena-park
  { id: "nhicvf", c: "spettacolo", d: "Quanti episodi ha avuto in tutto la serie anime di Holly e Benji (Captain Tsubasa) del 1983?", r: 128, u: "episodi", x: "In Giappone è andata in onda dal 1983 al 1986, in Italia è diventata un cult dei pomeriggi." },
  // https://en.wikipedia.org/wiki/List_of_Captain_Tsubasa_episodes · https://myanimelist.net/anime/2116
  { id: "qlwj1h", c: "spettacolo", d: "Quanti episodi ha avuto l'anime di Slam Dunk, il cartone sul basket dei primi anni Novanta?", r: 101, u: "episodi", x: "Andò in onda in Giappone dal 1993 al 1996." },
  // https://myanimelist.net/anime/170 · https://en.wikipedia.org/wiki/List_of_Slam_Dunk_episodes
  { id: "kvcigi", c: "storia", d: "Quanti chilometri è lungo il Canale di Suez, tra Porto Said e Suez?", r: 193, u: "km", x: "Collega il Mediterraneo al Mar Rosso: così le navi non devono fare il giro dell'Africa." },
  // https://en.wikipedia.org/wiki/Suez_Canal · http://www.guinnessworldrecords.com/world-records/69075-longest-big-ship-canal
  { id: "7ank45", c: "sport", d: "Quanti gol ha segnato in un solo Mondiale, nel 1958, il francese Just Fontaine?", r: 13, u: "gol", x: "Li ha fatti in sole 6 partite e nessuno ha mai eguagliato questo record in una singola edizione." },
  // https://www.fifa.com/en/news/fontaine-s-record-13-goal-haul-2837513 · https://www.guinnessworldrecords.com/world-records/most-goals-in-a-single-football-(soccer)-fifa-world-cup
  { id: "phsy3s", c: "sport", d: "Quante volte la ginnasta Nadia Comaneci ha preso il punteggio perfetto, il 10, alle Olimpiadi di Montréal?", r: 7, u: "volte", x: "Il tabellone non era pronto per il 10 e mostrò «1.00»: lei aveva 14 anni." },
  // https://en.wikipedia.org/wiki/Nadia_Com%C4%83neci · https://www.history.com/this-day-in-history/July-18/nadia-comaneci-first-perfect-10-gymnastics-montreal-olympics
  { id: "16spj5l", c: "spettacolo", d: "Quanti episodi ha avuto in tutto l'anime Dragon Ball Z, andato in onda in Giappone dal 1989 al 1996?", r: 291, u: "episodi", x: "Prima c'era stato Dragon Ball con 153 episodi: in tutto fanno più di 440 puntate di Goku." },
  // https://myanimelist.net/anime/813 · https://en.wikipedia.org/wiki/List_of_Dragon_Ball_Z_episodes
  { id: "nqhb5t", c: "sport", d: "Quante presenze ha collezionato in Nazionale italiana il portiere Dino Zoff, campione del mondo nel 1982?", r: 112, u: "presenze", x: "Nel 1982, a 40 anni, fu il capitano più anziano a vincere un Mondiale." },
  // https://en.wikipedia.org/wiki/Dino_Zoff · https://rsssf.org/miscellaneous/zoff-intl.html
  { id: "1910xxx", c: "sport", d: "Quante medaglie in totale ha vinto l'Italia alle Olimpiadi invernali di Milano Cortina 2026?", r: 30, u: "medaglie", x: "Sono 10 ori, 6 argenti e 14 bronzi: il record dell'Italia ai Giochi invernali, che aveva 20 medaglie a Lillehammer 1994." },
  // https://www.avvenire.it/agora/sport/una-per-una-tutte-le-30-medaglie-del-record-azzurro-ai-giochi-invernali_104263 · https://tg24.sky.it/sport/approfondimenti/medaglie-italia-olimpiadi-invernali-2026
  { id: "g8exr", c: "sport", d: "Quante medaglie d'oro olimpiche ha vinto in tutto il velocista americano Carl Lewis?", r: 9, u: "ori", x: "Le ha vinte in 4 Olimpiadi, dal 1984 al 1996: l'ultima, a 35 anni, nel salto in lungo." },
  // https://www.britannica.com/biography/Carl-Lewis · https://olympics.com/en/athletes/carl-lewis
  { id: "sqy2r1", c: "spettacolo", d: "Quanti premi Oscar ha vinto il film Il Signore degli Anelli: Il ritorno del re, nel 2004?", r: 11, u: "Oscar", x: "Era candidato in 11 categorie e le ha vinte tutte: eguagliò il record di Ben-Hur e Titanic." },
  // https://www.oscars.org/oscars/ceremonies/2004/memorable-moments · https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Return_of_the_King
  { id: "t7lcly", c: "spettacolo", d: "Quanti episodi ha il cartone animato Goldrake (UFO Robot Grendizer)?", r: 74, u: "episodi", x: "Andò in onda in Giappone dal 1975 al 1977; in Italia arrivò nel 1978." },
  // https://it.wikipedia.org/wiki/Goldrake · https://myanimelist.net/anime/1985/UFO_Robo_Grendizer
  { id: "1dklc2m", c: "spettacolo", d: "Quanti episodi ha il cartone animato Heidi del 1974?", r: 52, u: "episodi", x: "Andò in onda in Giappone per tutto il 1974, una puntata a settimana." },
  // https://en.wikipedia.org/wiki/Heidi,_Girl_of_the_Alps · https://myanimelist.net/anime/2225
  { id: "19317o6", c: "spettacolo", d: "Quanti episodi ha il cartone animato Mazinger Z?", r: 92, u: "episodi", x: "Andò in onda dal 1972 al 1974 ed è considerato il capostipite dei robot giganti." },
  // https://en.wikipedia.org/wiki/Mazinger_Z · https://myanimelist.net/anime/2253
  { id: "11e90hn", c: "sport", d: "Quante partite ha giocato Javier Zanetti con la maglia dell'Inter, in tutto?", r: 858, u: "partite", x: "È il giocatore con più presenze nella storia dell'Inter." },
  // https://it.wikipedia.org/wiki/Javier_Zanetti · https://www.inter.it/it/club/hall-of-fame/javier-zanetti
  { id: "1tr4yav", c: "spazio", d: "Quanti giorni terrestri dura un anno su Marte?", r: 687, u: "giorni" },
  // https://science.nasa.gov/mars/facts/ · https://en.wikipedia.org/wiki/Mars
  { id: "ptipj5", c: "corpo", d: "Quante ossa ha un solo piede?", r: 26, u: "ossa", x: "7 del tarso, 5 metatarsi e 14 falangi." },
  // https://en.wikipedia.org/wiki/Foot · https://www.treccani.it/enciclopedia/piede/
  { id: "1e1egc0", c: "corpo", d: "Quante ossa ci sono in una sola mano (polso compreso)?", r: 27, u: "ossa", x: "8 del polso, 5 del palmo e 14 delle dita." },
  // https://en.wikipedia.org/wiki/Hand · https://ncbi.nlm.nih.gov/books/NBK547684
  { id: "1i8l058", c: "arte", d: "Quanti versi ha in tutto la Divina Commedia di Dante?", r: 14233, u: "versi" },
  // https://it.wikipedia.org/wiki/Divina_Commedia · https://rosa.uniroma1.it/rosa03/cognitive_philology/article/download/14861/14360/28707
  { id: "15iytjh", c: "italia", d: "Quanti metri è alta la Mole Antonelliana di Torino?", r: 167, u: "metri" },
  // https://it.wikipedia.org/wiki/Mole_Antonelliana · https://www.museocinema.it/it/mole-antonelliana
  { id: "l0yc0r", c: "sport", d: "Quanti gol ha segnato Miroslav Klose in tutti i Mondiali?", r: 16, u: "gol" },
  // https://en.wikipedia.org/wiki/Miroslav_Klose · https://www.guinnessworldrecords.com/world-records/most-fifa-world-cup-finals-goals-by-a-football-(soccer)-player
  { id: "7frs7u", c: "sport", d: "Quanti gol ha segnato Silvio Piola in Serie A, record di sempre?", r: 274, u: "gol", x: "Contando anche la Divisione Nazionale 1945-46 salgono a 290." },
  // https://it.wikipedia.org/wiki/Silvio_Piola · https://www.guinnessworldrecords.com/world-records/478156-most-football-soccer-serie-a-goals-scored-by-a-player
  { id: "1ch252p", c: "sport", d: "Quanti punti fece la Juventus nel campionato 2013-14, record di Serie A?", r: 102, u: "punti", x: "Vinse 33 partite, ne pareggiò 3 e ne perse 2." },
  // https://www.juventus.com/it/news/articoli/centodue · https://www.uefa.com/insideuefa/news/newsid=2106586.html
  { id: "1rw9dh3", c: "cibo", d: "Quanti mesi deve stagionare al minimo una forma di Parmigiano Reggiano?", r: 12, u: "mesi" },
  // https://it.wikipedia.org/wiki/Parmigiano_Reggiano · https://www.italia.it/it/emilia-romagna/parma/cosa-fare/parmigiano-reggiano
  { id: "12k94ii", c: "spettacolo", d: "Quante carte ha un mazzo di UNO?", r: 108, u: "carte" },
  // https://en.wikipedia.org/wiki/Uno_(card_game) · https://shop.mattel.com/products/uno-retro-dhw43
  { id: "1na0mco", c: "spettacolo", d: "Quante carte ha un mazzo completo di tarocchi?", r: 78, u: "carte", x: "22 arcani maggiori più 56 minori." },
  // https://www.britannica.com/topic/tarot · https://www.rsi.ch/cultura/societa/I-Tarocchi--1782186.html
];
