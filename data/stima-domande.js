/* Le domande di «Indovina il Numero» (id stima). FATTO DA D:/SG-stima-prove/domande/fai-dati.js: non cambiarlo a mano,
   rifallo da lì. Ogni domanda vera ha DUE fonti d'accordo (scritte nel commento sotto). id = dal testo (memoria delle uscite). */
window.SG_STIMA_DOMANDE = [
  { id: "8xtkrt", c: "cibo", d: "Quanti litri di vino contiene una bottiglia gigante chiamata Nabucodonosor?", r: 15, m: 50, u: "litri", x: "Equivale a venti bottiglie normali da 75 cl." },
  // https://winefolly.com/tutorial/wine-bottle-sizes/ · https://sothebys.com/en/articles/the-collectors-guide-to-wine-bottle-sizes
  { id: "xnkhp", c: "cibo", d: "Quanto è larga, in millimetri, la tagliatella cotta depositata alla Camera di Commercio di Bologna?", r: 8, m: 100, u: "mm", x: "Il deposito è del 1972; da cruda è larga circa 7 mm." },
  // https://it.wikipedia.org/wiki/Tagliatella · https://www.altroconsumo.it/alimentazione/pasta/tagliatelle-come-scegliere
  { id: "1ubrq0t", c: "cibo", d: "Quanti grammi di pancetta servono nella ricetta depositata del vero ragù alla bolognese?", r: 150, m: 2000, u: "grammi", x: "Nel 1982 la ricetta fu depositata dall'Accademia Italiana della Cucina; la carne di manzo è il doppio." },
  // https://www.bo.camcom.it/it/node/4213 · https://it.wikipedia.org/wiki/Ragù_alla_bolognese
  { id: "1p2qae3", c: "cibo", d: "Dopo quanti anni dalla vendemmia può essere venduto il Brunello di Montalcino (non riserva)?", r: 5, m: 15, u: "anni", x: "Di questi, almeno due anni in botti di rovere; la Riserva ne vuole sei." },
  // https://www.consorziobrunellodimontalcino.it/it/586/il-brunello · https://it.wikipedia.org/wiki/Brunello_di_Montalcino
  { id: "194qmwu", c: "cibo", d: "Quanti mesi minimi deve riposare sui lieviti un Franciacorta Millesimato?", r: 30, m: 75, u: "mesi", x: "Per il Franciacorta senza annata bastano 18 mesi." },
  // https://franciacorta.wine/en/wine/types-pairings/franciacorta-millesimato/ · https://en.wikipedia.org/wiki/Franciacorta_DOCG
  { id: "3py4fl", c: "cibo", d: "Quanti anni minimi deve invecchiare l'Aceto Balsamico Tradizionale di Modena DOP «extravecchio»?", r: 25, m: 150, u: "anni", x: "Si produce goccia a goccia, in serie di botticelle di legni diversi." },
  // https://www.balsamicotradizionale.it/en/ageing-and-use/ · https://www.visitemiliaromagna.com/en/things-to-do/pdo-pgi-products/traditional-balsamic-vinegar-of-modena-pdo
  { id: "pqre9a", c: "cibo", d: "Quanti mesi minimi di stagionatura servono perché una forma possa essere venduta come Grana Padano DOP?", r: 9, m: 30, u: "mesi", x: "Al nono mese ogni forma viene controllata con martelletto, ago e sonda." },
  // https://www.granapadano.it/it-it/larte-della-produzione/la-dop/la-stagionatura/ · https://it.wikipedia.org/wiki/Grana_Padano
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
  { id: "1vowl36", c: "scienza", d: "Con quanti Paesi confina via terra la Russia (compresa l'exclave di Kaliningrad)?", r: 14, m: 30, u: "Paesi", x: "Lituania e Polonia confinano con la Russia solo grazie a Kaliningrad." },
  // https://en.wikipedia.org/wiki/Russia · https://www.treccani.it/enciclopedia/russia/
  { id: "1q8wn7i", c: "italia", d: "Quanti km è lungo il fiume Po, il più lungo fiume italiano?", r: 652, m: 10000, u: "km", x: "Attraversa 4 regioni e sfocia nell'Adriatico con un delta a sei rami." },
  // https://www.treccani.it/enciclopedia/po/ · https://it.wikipedia.org/wiki/Po
  { id: "18z5xs7", c: "scienza", d: "Quanti km è lunga la galleria ferroviaria di base del San Gottardo, in Svizzera?", r: 57, m: 1000, u: "km", x: "È stata inaugurata il 1° giugno 2016." },
  // https://www.treccani.it/enciclopedia/san-gottardo/ · https://en.wikipedia.org/wiki/Gotthard_Base_Tunnel
  { id: "49wdd1", c: "italia", d: "Quanti gradini bisogna salire per arrivare in cima alla Torre degli Asinelli di Bologna?", r: 498, m: 6000, u: "gradini", x: "La torre è alta circa 97 metri e pende di oltre due metri da un lato." },
  // https://it.wikipedia.org/wiki/Torre_degli_Asinelli · https://www.bolognawelcome.com/en/places/towers-historic-buildings/asinelli-tower-and-garisenda-tower
  { id: "1j8wwcq", c: "italia", d: "Quanti metri è lungo il traforo del Monte Bianco, tra Italia e Francia?", r: 11611, m: 100000, u: "metri", x: "3.960 metri sono in Italia e 7.640 in Francia." },
  // https://it.wikipedia.org/wiki/Traforo_del_Monte_Bianco · https://www.lautomobile.aci.it/classiche/traforo-monte-bianco-60-anni/
  { id: "eo131e", c: "arte", d: "Quante colonne di granito ci sono nel portico d'ingresso del Pantheon di Roma?", r: 16, m: 50, u: "colonne", x: "Otto sono di granito grigio e otto di granito rosa." },
  // https://it.wikipedia.org/wiki/Pantheon_(Roma) · https://www.treccani.it/enciclopedia/pantheon_(Enciclopedia-Italiana)/
  { id: "1nmnwx9", c: "arte", d: "Quanti gradini ha la scala a chiocciola nascosta dentro la Colonna Traiana a Roma?", r: 185, m: 1000, u: "gradini", x: "Il fregio che gira intorno alla colonna è lungo quasi 200 metri." },
  // https://it.wikipedia.org/wiki/Colonna_Traiana · https://colosseo.it/area/colonna-traiana/
  { id: "uwsrxg", c: "arte", d: "Quanti centimetri è larga l'Ultima Cena di Leonardo, a Milano?", r: 880, m: 20000, u: "centimetri", x: "Alta 460 centimetri, copre un'intera parete del refettorio." },
  // https://it.wikipedia.org/wiki/Ultima_Cena_(Leonardo) · https://www.arte.it/leonardo/loc/ultima-cena-211
  { id: "1t34791", c: "italia", d: "Quante contrade ci sono a Siena, quelle che sfidano nel Palio?", r: 17, m: 200, u: "contrade", x: "A ogni Palio ne corrono solo 10, estratte a sorte, per tre giri di piazza." },
  // https://it.wikipedia.org/wiki/Palio_di_Siena · https://www.ilpost.it/2023/07/02/palio-di-siena-gara-regole-guida/
  { id: "1hqgcxw", c: "italia", d: "Quanti chilometri è lungo il Grande Raccordo Anulare, il grande anello intorno a Roma?", r: 68, m: 500, u: "km", x: "Ha circa 42 uscite ed è un anello chiuso: si può girare all'infinito." },
  // https://it.wikipedia.org/wiki/Grande_Raccordo_Anulare · https://www.telepass.com/it/privati/servizi/telepedaggio/grande-raccordo-anulare-a90
  { id: "1a5zmg2", c: "italia", d: "Quanti metri è alta la Cascata delle Marmore, in Umbria?", r: 165, m: 2000, u: "metri", x: "L'acqua cade in tre salti: il fiume Velino si getta nel Nera." },
  // https://it.wikipedia.org/wiki/Cascata_delle_Marmore · https://turismo.comune.terni.it/en/must-see/marmore-falls
  { id: "10mp77s", c: "italia", d: "Quanti tornanti ha la strada del Passo dello Stelvio dal lato di Prato allo Stelvio (Alto Adige)?", r: 48, m: 400, u: "tornanti", x: "In cima il passo è a 2.757 metri di quota; da Bormio a Prato la strada è lunga 49 km." },
  // https://it.wikipedia.org/wiki/Passo_dello_Stelvio · https://www.suedtirol.info/it/it/informazioni/mobilita/passi-in-alto-adige/passo-dello-stelvio
  { id: "1a85u8m", c: "italia", d: "Quanti gradini bisogna salire per arrivare in cima al Torrazzo di Cremona?", r: 502, m: 3000, u: "gradini", x: "Il Torrazzo è alto circa 112 metri e non ha l'ascensore." },
  // https://it.wikipedia.org/wiki/Torrazzo_di_Cremona · https://www.museionline.info/lombardia-musei-monumenti/il-torrazzo
  { id: "2ea52f", c: "italia", d: "Quanti binari ha la stazione di Roma Termini?", r: 32, m: 400, u: "binari", x: "È la stazione italiana con più binari." },
  // https://it.wikipedia.org/wiki/Stazione_di_Roma_Termini · https://www.rfi.it/en/stations/roma-termini.html
  { id: "1d366ug", c: "italia", d: "Da quanti pezzi di legno diversi è composta una gondola veneziana?", r: 280, m: 10000, u: "pezzi", x: "Per costruirla si usano otto tipi di legno, ed è lunga circa 11 metri." },
  // https://it.wikipedia.org/wiki/Gondola · https://artsandculture.google.com/story/arts-and-crafts-symbols-of-venice-the-squero-and-the-gondola-comitato-giovani-della-commissione-nazionale-italiana-per-l-unesco/NQUhAh7CFgbMIA?hl=en
  { id: "q3h8lb", c: "arte", d: "Da quanti riquadri di marmo istoriati è fatto il pavimento del Duomo di Siena?", r: 56, m: 500, u: "riquadri", x: "Il pavimento copre circa 1.300 metri quadrati e di solito è coperto per proteggerlo." },
  // https://en.wikipedia.org/wiki/Siena_Cathedral · https://www.italia.it/it/toscana/siena/chiese-luoghi-di-culto/pavimento-del-duomo-di-siena
  { id: "1gxwf6i", c: "arte", d: "Quante colonne ha il colonnato che abbraccia piazza San Pietro, a Roma?", r: 284, m: 1000, u: "colonne", x: "Ci sono anche 88 pilastri, e sopra il colonnato stanno circa 140 statue di santi." },
  // https://it.wikipedia.org/wiki/Piazza_San_Pietro · https://www.vatican.va/content/vatican/en/ra/colonnato-statue-santi.html
  { id: "1pgim78", c: "italia", d: "Quanti metri è lungo il Ponte della Libertà, che collega Venezia alla terraferma?", r: 3850, m: 100000, u: "metri", x: "Accanto alla strada corre anche il ponte della ferrovia." },
  // https://it.wikipedia.org/wiki/Ponte_della_Libert%C3%A0_(Venezia) · https://www.italia.it/it/veneto/venezia/ponte-della-liberta
  { id: "i1u8d5", c: "italia", d: "Quanti metri è lunga la pista dell'autodromo di Monza, quella usata per il Gran Premio d'Italia?", r: 5793, m: 25000, u: "metri", x: "Ha 11 curve e ospita il Gran Premio d'Italia di Formula 1." },
  // https://it.wikipedia.org/wiki/Autodromo_nazionale_di_Monza · https://www.formula1.com/en/information/italy-autodromo-nazionalemonza.FiJN1jnQlRLeHqOxIt13m
  { id: "eqmxm", c: "italia", d: "In quanti spicchi (settori) è divisa la conchiglia di Piazza del Campo a Siena?", r: 9, m: 200, u: "spicchi", x: "Rappresentano i Nove, i governatori che comandavano Siena alla fine del Duecento." },
  // https://it.wikipedia.org/wiki/Piazza_del_Campo · https://www.visittuscany.com/it/attrazioni/piazza-del-campo-siena/
  { id: "2qmffq", c: "arte", d: "Quante guglie ci sono sul Duomo di Milano?", r: 135, m: 4000, u: "guglie", x: "Sono così tante che esiste una campagna per «adottarne» una e scrivere il proprio nome." },
  // https://en.wikipedia.org/wiki/Milan_Cathedral · https://www.assolombarda.it/media/comunicati-stampa/assolombarda-adotta-una-guglia-del-duomo-di-milano
  { id: "5mf7j2", c: "italia", d: "Quanti giocatori (calcianti) ci sono in ogni squadra del Calcio Storico Fiorentino?", r: 27, m: 50, u: "giocatori", x: "La partita dura 50 minuti, senza sostituzioni, su un campo di sabbia." },
  // https://it.wikipedia.org/wiki/Calcio_storico_fiorentino · https://www.visittuscany.com/en/topevents/calcio-storico-fiorentino/
  { id: "zvwol9", c: "italia", d: "Quanti gradini ci sono in tutto dentro la Lanterna, il faro di Genova (anche quelli chiusi ai visitatori)?", r: 365, m: 3000, u: "gradini", x: "Ai visitatori ne sono aperti 172, fino alla prima terrazza. La torre è alta 77 metri." },
  // https://it.wikipedia.org/wiki/Lanterna_di_Genova · https://www.italia.it/it/liguria/genova/lanterna-di-genova
  { id: "1rz5loo", c: "italia", d: "Quanti metri è profondo al massimo il lago di Garda?", r: 346, m: 2500, u: "metri", x: "È il lago più grande d'Italia: copre circa 370 chilometri quadrati." },
  // https://it.wikipedia.org/wiki/Lago_di_Garda · https://www.gardatrentino.it/en/discover/fun-facts
  { id: "11pwi6v", c: "italia", d: "Quanti metri è alta la Cima Grande di Lavaredo, la più alta delle tre celebri cime delle Dolomiti?", r: 2999, m: 60000, u: "metri", x: "Per un solo metro non arriva ai 3.000: è la più alta delle Tre Cime." },
  // https://en.wikipedia.org/wiki/Tre_Cime_di_Lavaredo · https://www.italia.it/it/alto-adige/3-cime-lavaredo
  { id: "mkanrp", c: "scienza", d: "Quanti km all'ora faceva al massimo la prima Vespa, quella da 98 cc presentata nel 1946?", r: 60, m: 150, u: "km/h", x: "Fu presentata al pubblico nell'aprile 1946; la versione per l'estero da 125 cc arrivava a 70 km/h." },
  // https://www.museopiaggio.it/en/models/1-vespa/3-98-mp6 · https://en.ilsole24ore.com/art/vespa-98-1946-AIW2exXC
  { id: "lz6hke", c: "spettacolo", d: "Quanti pezzi ha il set LEGO del Titanic (lungo oltre un metro)?", r: 9090, m: 100000, u: "pezzi", x: "Una volta costruito il modello è lungo 135 cm." },
  // https://it.wikipedia.org/wiki/Lego · https://brickset.com/sets/10294-1/Titanic
  { id: "1y0avbs", c: "spettacolo", d: "Quanti pezzi ha il set LEGO del Colosseo di Roma?", r: 9036, m: 200000, u: "pezzi", x: "Quando uscì, nel 2020, era il set LEGO più grande mai fatto." },
  // https://it.wikipedia.org/wiki/Lego · https://brickset.com/sets/10276-1/Colosseum
  { id: "1clwb1v", c: "spettacolo", d: "Quanti pezzi ha il set LEGO della Torre Eiffel uscito nel 2022 (alto circa un metro e mezzo)?", r: 10001, m: 100000, u: "pezzi", x: "Il modello è alto 149 cm." },
  // https://en.wikipedia.org/wiki/Lego_Icons · https://brickset.com/sets/10307-1/Eiffel-Tower
  { id: "c32u82", c: "spettacolo", d: "Quante mosse servono come minimo per spostare 10 dischi nella Torre di Hanoi?", r: 1023, m: 20000, u: "mosse", x: "Con 3 soli dischi bastano 7 mosse: ogni disco in più raddoppia le mosse e ne aggiunge una." },
  // https://en.wikipedia.org/wiki/Tower_of_Hanoi · https://mathworld.wolfram.com/TowerofHanoi.html
  { id: "16yojti", c: "spettacolo", d: "Quante caselle ha il tabellone di Scarabeo (contando tutte quelle della griglia)?", r: 289, m: 1000, u: "caselle", x: "È una griglia quadrata di 17 caselle per lato." },
  // https://it.wikipedia.org/wiki/Scarabeo_(gioco) · https://www.pinkblog.it/2017/05/08/scarabeo-il-gioco-regole-prezzo-e-parole-ammesse
  { id: "1xsiy4r", c: "spettacolo", d: "Quante tessere di paesaggio ci sono nella scatola base di Carcassonne?", r: 72, m: 2000, u: "tessere", x: "Ogni giocatore usa dei piccoli omini di legno chiamati meeple: ce ne sono 40 nella scatola." },
  // https://en.wikipedia.org/wiki/Carcassonne_(board_game) · https://zmangames.com/en/games/carcassonne/
  { id: "1d72gx3", c: "spettacolo", d: "Quante carte tonde ci sono in un mazzo di Dobble?", r: 55, m: 250, u: "carte", x: "Due carte qualsiasi hanno sempre un solo simbolo in comune." },
  // https://it.wikipedia.org/wiki/Dobble · https://www.asmodee.it/giochi/dobble
  { id: "1wiagk1", c: "storia", d: "Quanti canti ha l'Orlando furioso di Ariosto nella versione definitiva del 1532?", r: 46, m: 1000, u: "canti", x: "La prima edizione, del 1516, ne aveva 40." },
  // https://it.wikipedia.org/wiki/Orlando_furioso · https://www.treccani.it/enciclopedia/orlando-furioso/
  { id: "1mr7wr7", c: "arte", d: "Quante tonnellate di vernice servono per ridipingere tutta la Torre Eiffel (si rifà circa ogni 7 anni)?", r: 60, m: 500, u: "tonnellate", x: "Dal 1889 è stata ridipinta a mano per 19 volte." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://www.france.fr/en/article/9-anecdotes-revealing-all-you-need-to-know-about-the-eiffel-tower/
  { id: "18p0na2", c: "arte", d: "Quanti gradini ci sono nella scala a doppia spirale che porta dentro la Statua della Libertà fino alla corona?", r: 162, m: 4000, u: "gradini", x: "Dalla corona, attraverso 25 finestrelle, si vede il porto di New York." },
  // https://www.nps.gov/stli/planyourvisit/visit-the-crown.htm · https://www.nationalgeographic.com/travel/article/everything-to-know-about-the-statue-of-liberty
  { id: "10t11pt", c: "arte", d: "Quante finestre ci sono nella corona della Statua della Libertà?", r: 25, m: 200, u: "finestre", x: "Da lì i visitatori guardano il porto di New York e lo skyline di Manhattan." },
  // https://www.nps.gov/stli/planyourvisit/visit-the-crown.htm · https://www.nationalgeographic.com/travel/article/everything-to-know-about-the-statue-of-liberty
  { id: "1tiy01", c: "record", d: "Quante finestre ha l'Empire State Building di New York?", r: 6514, m: 200000, u: "finestre", x: "Per la facciata furono usati circa dieci milioni di mattoni." },
  // https://en.wikipedia.org/wiki/Empire_State_Building · https://www.esbnyc.com/about/facts-figures
  { id: "cp7lrz", c: "record", d: "Quanto è alto l'Atomium di Bruxelles, la struttura fatta di nove sfere d'acciaio?", r: 102, m: 750, u: "metri", x: "Ogni sfera ha un diametro di 18 metri." },
  // https://en.wikipedia.org/wiki/Atomium · https://atomium.be/the_atomium_in_figures
  { id: "7pplp0", c: "arte", d: "Quante piastrelle di ceramica coprono il tetto dell'Opera House di Sydney?", r: 1056006, m: 20000000, u: "piastrelle", x: "Sono state fabbricate in Svezia, in due colori: bianco lucido e crema opaco." },
  // https://en.wikipedia.org/wiki/Sydney_Opera_House · https://www.sydneyoperahouse.com/our-story/the-spherical-solution
  { id: "3uyt9m", c: "arte", d: "Quanti metri è lunga la Galleria degli Specchi della Reggia di Versailles?", r: 73, m: 500, u: "metri", x: "Le sue grandi finestre, 17, si aprono sul parco." },
  // https://en.wikipedia.org/wiki/Hall_of_Mirrors_(Palace_of_Versailles) · https://www.france.fr/en/article/5-keys-to-understanding-the-palace-of-versailles/
  { id: "1g45c0t", c: "storia", d: "Quanti chilometri è lungo il Vallo di Adriano, il muro romano costruito nel nord dell'Inghilterra?", r: 117, m: 4000, u: "km", x: "I Romani lo misuravano in 80 miglia romane." },
  // https://en.wikipedia.org/wiki/Hadrian%27s_Wall · https://www.english-heritage.org.uk/faqs-hadrians-wall/
  { id: "1rpqbst", c: "record", d: "Quanti giorni ci sono voluti per costruire la struttura dell'Empire State Building, dall'inizio dei lavori?", r: 410, m: 10000, u: "giorni", x: "Fu finito 12 giorni prima del previsto." },
  // https://en.wikipedia.org/wiki/Empire_State_Building · https://www.esbnyc.com/about/facts-figures
  { id: "lswz9l", c: "storia", d: "Quante buche (le «Aubrey Holes») furono scavate in cerchio nella prima fase di Stonehenge?", r: 56, m: 500, u: "buche", x: "Ogni buca misurava circa un metro di diametro." },
  // https://en.wikipedia.org/wiki/Stonehenge · https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/description/
  { id: "1n1miyi", c: "natura", d: "Quanti chili pesa il cuore di una giraffa adulta?", r: 11, m: 200, u: "kg", x: "È lungo circa 60 cm e deve spingere il sangue fino alla testa, a quasi due metri sopra di lui." },
  // https://animals.sandiegozoo.org/animals/giraffe · https://en.wikipedia.org/wiki/Giraffe
  { id: "h9mgoy", c: "natura", d: "Quanti metri cubi di legno contiene il tronco di General Sherman, la sequoia gigante della California?", r: 1487, m: 40000, u: "metri cubi", x: "Il tronco pesa circa 1.400 tonnellate ed è considerato il più voluminoso albero vivo al mondo." },
  // https://www.nps.gov/seki/learn/nature/sherman.htm · https://en.wikipedia.org/wiki/General_Sherman_(tree)
  { id: "1nlihk5", c: "spazio", d: "Quanti giorni in tutto ha passato nello spazio l'astronauta italiano Paolo Nespoli, in tre missioni?", r: 313, m: 2500, u: "giorni", x: "Nella missione del 2017 è rimasto 139 giorni sulla Stazione Spaziale Internazionale." },
  // https://it.wikipedia.org/wiki/Paolo_Nespoli · https://www.esa.int/Space_in_Member_States/Italy/Paolo_Nespoli
  { id: "1gfkrtu", c: "spazio", d: "Quanti giorni è rimasta sulla Stazione Spaziale Samantha Cristoforetti nella sua prima missione (2014-2015)?", r: 199, m: 3000, u: "giorni", x: "Fu il volo più lungo di una donna fino ad allora: ci vollero 199 giorni e 16 ore." },
  // https://it.wikipedia.org/wiki/Samantha_Cristoforetti · https://esa.int/Science_Exploration/Human_and_Robotic_Exploration/Futura/Futura_key_dates_and_facts
  { id: "1rpknyf", c: "spazio", d: "Quanti metri misura il diametro dell'antenna del Sardinia Radio Telescope, vicino a Cagliari?", r: 64, m: 2000, u: "metri", x: "Pesa circa 3.000 tonnellate e ha 1.008 pannelli di alluminio che si muovono per mettere a fuoco." },
  // https://it.wikipedia.org/wiki/Sardinia_Radio_Telescope · https://www.media.inaf.it/2012/08/09/prima-luce-per-srt/
  { id: "1apc950", c: "spazio", d: "Quante finestre ha la Cupola della Stazione Spaziale, costruita a Torino, da cui si guarda la Terra?", r: 7, m: 50, u: "finestre", x: "Quella in alto è larga 80 cm, la più grande mai portata nello spazio." },
  // https://en.wikipedia.org/wiki/Cupola_(ISS_module) · https://www.esa.int/Our_Activities/Human_and_Robotic_Exploration/Node-3_Cupola/Cupola
  { id: "lnv26i", c: "spazio", d: "Quanti metri era alto il razzo Saturn V che portò gli astronauti sulla Luna, con la capsula in cima?", r: 111, m: 2000, u: "metri", x: "Ha volato 13 volte in tutto, tra il 1967 e il 1973." },
  // https://en.wikipedia.org/wiki/Saturn_V · https://www.nasa.gov/learning-resources/what-was-the-saturn-v
  { id: "1hnhuqi", c: "spazio", d: "Quante missioni in tutto hanno fatto gli Space Shuttle americani, dal 1981 al 2011?", r: 135, m: 4000, u: "missioni", x: "Gli Shuttle costruiti e volati furono cinque: Columbia, Challenger, Discovery, Atlantis, Endeavour." },
  // https://en.wikipedia.org/wiki/Space_Shuttle · https://www.nasa.gov/space-shuttle/
  { id: "1o2w58l", c: "spazio", d: "Da quanti pezzi esagonali è fatto lo specchio principale del telescopio spaziale James Webb?", r: 18, m: 1000, u: "pezzi", x: "Ogni pezzo è largo 1,32 metri e si ripiega per entrare nel razzo." },
  // https://en.wikipedia.org/wiki/James_Webb_Space_Telescope · https://science.nasa.gov/mission/webb/webbs-mirrors/
  { id: "rrxo9l", c: "record", d: "Quanti metri è lungo un treno Frecciarossa 1000, con le sue 8 carrozze?", r: 202, m: 1500, u: "metri", x: "Nei test ha toccato i 400 km/h, ma in servizio in Italia va al massimo a 300." },
  // https://it.wikipedia.org/wiki/Frecciarossa_1000 · https://www.trenitalia.com/en/connections/frecciarossa-1000.html
  { id: "1odvfep", c: "spazio", d: "Quanti giorni terrestri dura un giorno su Venere, cioè un giro completo su se stesso?", r: 243, m: 1500, u: "giorni", x: "Venere gira così piano che il suo giorno dura più del suo anno, che è di 225 giorni." },
  // https://science.nasa.gov/venus/venus-facts/ · https://en.wikipedia.org/wiki/Venus
  { id: "1racme7", c: "spazio", d: "Quanti giorni terrestri passano su Mercurio da un'alba alla successiva?", r: 176, m: 6000, u: "giorni", x: "Un anno di Mercurio dura solo 88 giorni: in un giorno ne passano due!" },
  // https://science.nasa.gov/mercury/facts/ · https://en.wikipedia.org/wiki/Mercury_(planet)
  { id: "l1vy2h", c: "spazio", d: "Quanti anni terrestri impiega Nettuno a fare un giro completo intorno al Sole?", r: 165, m: 4000, u: "anni", x: "Solo una sonda l'ha visitato: la Voyager 2, nel 1989." },
  // https://science.nasa.gov/neptune/neptune-facts/ · https://en.wikipedia.org/wiki/Neptune
  { id: "15zmymn", c: "spazio", d: "Quanti minuti durò il primo volo nello spazio di un essere umano, quello di Yuri Gagarin nel 1961?", r: 108, m: 3000, u: "minuti", x: "In quel tempo Gagarin fece un solo giro intorno alla Terra." },
  // https://en.wikipedia.org/wiki/Yuri_Gagarin · https://science.nasa.gov/resource/yuri-gagarin-first-human-in-space/
  { id: "18fhv7s", c: "spazio", d: "Quanti centimetri misurava il diametro di Sputnik 1, il primo satellite artificiale, grande come una palla da spiaggia?", r: 58, m: 500, u: "centimetri", x: "Pesava 83,6 kg e per tre settimane mandò dallo spazio il suo «bip bip»." },
  // https://en.wikipedia.org/wiki/Sputnik_1 · https://www.nasa.gov/history/dawn-of-the-space-age/
  { id: "1w1qomq", c: "spazio", d: "Quanti metri è alto il razzo europeo Vega, costruito in gran parte in Italia?", r: 30, m: 500, u: "metri", x: "Il suo primo lancio è stato nel 2012 dalla Guyana Francese." },
  // https://en.wikipedia.org/wiki/Vega_(rocket) · https://www.esa.int/Enabling_Support/Space_Transportation/Launch_vehicles/Vega
  { id: "x7e1us", c: "scienza", d: "Quanti centimetri cubi (cc) era la cilindrata del motore della Fiat 500 «Nuova» del 1957?", r: 479, m: 10000, u: "cc", x: "Aveva solo 2 cilindri e 13 cavalli: eppure ha fatto muovere un'Italia intera." },
  // https://en.wikipedia.org/wiki/Fiat_500 · https://www.heritagehubitaly.com/en-uk/heritage/stories/fiat-500-n
  { id: "1louz6q", c: "record", d: "Quante ali aveva il Caproni Ca.60, l'enorme aereo italiano del 1921 pensato per portare 100 passeggeri in America?", r: 9, m: 200, u: "ali", x: "Aveva anche 8 motori e volò solo per pochi istanti, nel 1921." },
  // https://it.wikipedia.org/wiki/Caproni_Ca.60 · https://www.geopop.it/transaereo-noviplano-caproni-ca60-progetto-storia-curiosita/
  { id: "e0denh", c: "scienza", d: "Quanti metri è lungo l'anello sotterraneo dell'acceleratore LHC del CERN, vicino a Ginevra?", r: 26659, m: 1000000, u: "metri", x: "Dentro, due fasci di particelle girano quasi alla velocità della luce, a una temperatura più bassa dello spazio." },
  // https://en.wikipedia.org/wiki/Large_Hadron_Collider · https://home.cern/science/accelerators/large-hadron-collider
  { id: "11iijvr", c: "record", d: "Quanti metri è lungo il viadotto di Millau, in Francia, uno dei ponti stradali più alti del mondo?", r: 2460, m: 200000, u: "metri", x: "I suoi piloni sono tra i più alti mai costruiti: il più alto è 245 metri." },
  // https://en.wikipedia.org/wiki/Millau_Viaduct · https://www.leviaducdemillau.com/sites/viaducdemillau/accueil-viaduc-de-millau/le-viaduc/les-chiffres-cles.html
  { id: "s3azre", c: "record", d: "Quanti passeggeri al massimo può trasportare un Airbus A380, se tutti i posti sono in classe economica?", r: 853, m: 5000, u: "passeggeri", x: "Normalmente ne porta circa 525, perché ci sono posti più grandi in business e prima classe." },
  // https://en.wikipedia.org/wiki/Airbus_A380 · https://www.airbus.com/en/products-services/commercial-aircraft/passenger-aircraft/a380
  { id: "cole8s", c: "record", d: "Quante cabine (capsule) ha la ruota panoramica London Eye di Londra?", r: 32, m: 300, u: "cabine", x: "Ce n'è una per ognuno dei 32 quartieri di Londra, ma sono numerate da 1 a 33: manca il 13." },
  // https://en.wikipedia.org/wiki/London_Eye · https://www.londoneye.com/about-us/history/
  { id: "k1t65i", c: "record", d: "Quanti metri è alta la Tokyo Skytree, la torre più alta del Giappone?", r: 634, m: 20000, u: "metri", x: "Il numero si può leggere «Musashi», un antico nome della regione di Tokyo." },
  // https://en.wikipedia.org/wiki/Tokyo_Skytree · https://en.tokyo-skytree.jp/about/
  { id: "3vu9yt", c: "spazio", d: "Quanti metri è lunga la Stazione Spaziale Internazionale da un'estremità all'altra?", r: 109, m: 1000, u: "metri", x: "Fa circa 16 giri della Terra al giorno." },
  // https://en.wikipedia.org/wiki/International_Space_Station · https://www.nasa.gov/international-space-station/space-station-facts-and-figures/
  { id: "19mrmsu", c: "spazio", d: "In quante lingue ci sono saluti registrati sul Golden Record, il disco d'oro lanciato con le sonde Voyager?", r: 55, m: 1000, u: "lingue", x: "Il disco è largo 30 cm e ha anche suoni della Terra e musiche di tutto il mondo." },
  // https://en.wikipedia.org/wiki/Voyager_Golden_Record · https://science.nasa.gov/mission/voyager/voyager-golden-record-overview
  { id: "1pl9rkz", c: "record", d: "Quante paratoie mobili ha il MOSE, la grande barriera che protegge Venezia dall'acqua alta?", r: 78, m: 2000, u: "paratoie", x: "Sono divise in quattro file nelle tre bocche della laguna: Lido (due file), Malamocco e Chioggia." },
  // https://it.wikipedia.org/wiki/MOSE · https://www.mosevenezia.eu/
  { id: "1ns74zm", c: "record", d: "Quanti binari ha la Stazione Centrale di Milano?", r: 24, m: 100, u: "binari", x: "La facciata è larga circa 200 metri e ci passano più di 300.000 persone al giorno." },
  // https://it.wikipedia.org/wiki/Stazione_di_Milano_Centrale · https://www.rfi.it/it/stazioni/milano-centrale.html
  { id: "1syn2of", c: "scienza", d: "Quanti metri di roccia ci sono sopra i Laboratori del Gran Sasso, dove si studiano le particelle?", r: 1400, m: 10000, u: "metri", x: "La montagna fa da scudo e riduce i raggi cosmici di circa un milione di volte." },
  // https://it.wikipedia.org/wiki/Laboratori_nazionali_del_Gran_Sasso · https://www.lngs.infn.it/it/descrizione-generale/
  { id: "1x0k5zg", c: "spazio", d: "Quanti chili pesa sulla Terra il rover Curiosity, che gira su Marte dal 2012?", r: 899, m: 10000, u: "kg", x: "Su Marte, dove la gravità è più debole, pesa solo 337 kg." },
  // https://en.wikipedia.org/wiki/Curiosity_(rover) · https://science.nasa.gov/mission/msl-curiosity/
  { id: "k1muum", c: "scienza", d: "Quanti brevetti americani ha ottenuto in tutta la vita l'inventore Thomas Edison?", r: 1093, m: 20000, u: "brevetti", x: "Nessun altro inventore ha mai raggiunto questo numero di brevetti americani." },
  // https://en.wikipedia.org/wiki/Thomas_Edison · https://edison.rutgers.edu/life-of-edison/biography
  { id: "zfre7d", c: "spazio", d: "Quanti chili pesava Philae, il piccolo robot europeo che nel 2014 è atterrato su una cometa e aveva un trapano italiano?", r: 100, m: 2000, u: "kg", x: "Ha toccato la cometa dopo un viaggio di 10 anni e ha trasmesso per circa 64 ore." },
  // https://en.wikipedia.org/wiki/Philae_(spacecraft) · https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Rosetta_factsheet
  { id: "1v0f3za", c: "sport", d: "Quanti gol ha segnato Maradona con il Napoli in Serie A, in tutta la sua carriera?", r: 81, m: 2000, u: "gol", x: "Ne fece 81 in 188 partite di campionato; con la Coppa Italia e le coppe europee arrivò a 115 reti." },
  // https://sport.sky.it/calcio/serie-a/napoli-classifica-marcatori-storia-serie-a · https://www.napolike.it/diego-armando-maradona-dio-calcio-regno-napoli
  { id: "mgrmvk", c: "sport", d: "Quanti gol ha segnato Francesco Totti in Serie A, sempre con la maglia della Roma?", r: 250, m: 1000, u: "gol", x: "È il secondo marcatore di sempre in Serie A, dietro a Silvio Piola. Ha giocato 619 partite di campionato." },
  // https://it.wikipedia.org/wiki/Francesco_Totti · https://www.asroma.com/en/news/43507/social-reaction-to-francesco-tottis-250th-serie-a-goal
  { id: "1ym68ji", c: "sport", d: "Quante partite di Serie A ha giocato Paolo Maldini, sempre con il Milan?", r: 647, m: 2500, u: "partite", x: "Ha giocato nel Milan dal 1984 al 2009; con tutte le competizioni sono 902 presenze." },
  // https://it.wikipedia.org/wiki/Paolo_Maldini · https://rsssf.org/players/ital-seriea-matches.html
  { id: "u8z515", c: "sport", d: "Quante gare di Gran Premio ha vinto in carriera Valentino Rossi, tra 125, 250 e MotoGP?", r: 115, m: 500, u: "vittorie", x: "Ne ha vinte 12 in 125, 14 in 250 e 89 nella classe regina, con 9 titoli mondiali." },
  // https://en.wikipedia.org/wiki/Valentino_Rossi · https://www.moto.it/MotoGP/motogp-valentino-rossi-non-smette-storia-e-numeri-di-una-leggenda.html
  { id: "1eyw6gl", c: "sport", d: "Quanti titoli ATP in singolare ha vinto in carriera Roger Federer?", r: 103, m: 2000, u: "titoli", x: "Solo Jimmy Connors ne ha vinti di più (109). Federer ha vinto 1.251 partite." },
  // https://en.wikipedia.org/wiki/Roger_Federer · https://www.atptour.com/en/players/roger-federer/f324/bio
  { id: "1o6q6wt", c: "sport", d: "Quanti gol ha segnato Gigi Riva con la maglia della Nazionale italiana?", r: 35, m: 500, u: "gol", x: "Li ha segnati in 42 partite: è ancora il miglior marcatore azzurro di sempre." },
  // https://en.wikipedia.org/wiki/Gigi_Riva · https://www.ilpost.it/2023/10/18/record-gol-nazionale-gigi-riva/
  { id: "1hhmj9s", c: "sport", d: "Quanti chilometri era lungo in totale il primo Giro d'Italia, corso a tappe nel mese di maggio del 1909?", r: 2447, m: 200000, u: "km", x: "Era diviso in 8 tappe: la più lunga ne misurava 397. Arrivarono al traguardo solo 49 corridori." },
  // https://en.wikipedia.org/wiki/1909_Giro_d%27Italia · https://archivio.giroditalia.it/eng/editions/1909-1922/
  { id: "ezrui6", c: "sport", d: "Quante medaglie in totale ha vinto l'Italia alle Olimpiadi di Tokyo, disputate nell'estate 2021?", r: 40, m: 250, u: "medaglie", x: "Erano 10 ori, 10 argenti e 20 bronzi: il record dell'Italia, che aveva fatto 36 a Los Angeles 1932 e a Roma 1960." },
  // https://en.wikipedia.org/wiki/Italy_at_the_2020_Summer_Olympics · https://tokyo2020.coni.it/en/news-en/2218-malagò-celebrates-the-best-olympics-ever-we-have-made-the-country-happy-thank-you-all.html
  { id: "1u62bt", c: "sport", d: "Quante volte Pippo Baudo ha condotto il Festival di Sanremo, record assoluto tra i presentatori?", r: 13, m: 50, u: "volte", x: "Lo ha condotto dal 1968 al 2008. Al secondo posto c'è Mike Bongiorno con 11 edizioni." },
  // https://tg24.sky.it/spettacolo/musica/approfondimenti/festival-sanremo-conduttori-classifica · https://www.sorrisi.com/musica/sanremo/pippo-baudo-i-momenti-piu-folli-e-sorprendenti-dei-suoi-13-festival-di-sanremo/
  { id: "vurhft", c: "spettacolo", d: "Quanti episodi in tutto ha avuto la serie televisiva Il commissario Montalbano, andata in onda dal 1999 al 2021?", r: 37, m: 500, u: "episodi", x: "Il primo, Il ladro di merendine, andò in onda su Rai 2 il 6 maggio 1999." },
  // https://it.wikipedia.org/wiki/Il_commissario_Montalbano · https://tg24.sky.it/spettacolo/serie-tv/2025/12/30/il-commissario-montalbano-episodi-stop
  { id: "1e80am3", c: "spettacolo", d: "Quanti episodi in tutto ha avuto la serie televisiva Friends, trasmessa dal 1994 al 2004?", r: 236, m: 10000, u: "episodi", x: "Le stagioni erano 10: la decima ne aveva solo 18, le altre 24 o 25." },
  // https://en.wikipedia.org/wiki/Friends · https://movieplayer.it/serietv/friends_1/
  { id: "1a55edl", c: "sport", d: "Quanti punti ha segnato in carriera nella NBA, in stagione regolare, Kareem Abdul-Jabbar?", r: 38387, m: 500000, u: "punti", x: "Li ha segnati in 20 stagioni e 1.560 partite, tra Milwaukee Bucks e Los Angeles Lakers." },
  // https://www.nba.com/news/legendary-moments-kareem-abdul-jabbar-passes-wilt-chamberlain · https://www.basketball-reference.com/players/a/abdulka01.html
  { id: "voxfmu", c: "sport", d: "Quanti punti (gol più assist) ha totalizzato in carriera nella NHL, l'hockey su ghiaccio, Wayne Gretzky?", r: 2857, m: 200000, u: "punti", x: "Sono 894 gol e 1.963 assist in 1.487 partite: più di chiunque altro, anche contando solo gli assist." },
  // https://www.hockey-reference.com/players/g/gretzwa01.html · https://www.guinnessworldrecords.com/world-records/most-points-scored-in-an-nhl-career
  { id: "afgc5x", c: "spettacolo", d: "Quante storie in tutto, racconti e romanzi, ha scritto Conan Doyle su Sherlock Holmes (il canone)?", r: 60, m: 2000, u: "storie", x: "Sono 56 racconti e 4 romanzi, pubblicati tra il 1887 e il 1927." },
  // https://en.wikipedia.org/wiki/Canon_of_Sherlock_Holmes · https://www.penguin.co.uk/articles/2017/where-to-start-sherlock-holmes.html
  { id: "1y2ihhy", c: "storia", d: "Quante arcate ha il primo piano dell'anfiteatro del Colosseo, a livello della strada?", r: 80, m: 1000, u: "arcate", x: "Le arcate del piano terra erano ingressi: 76 per il pubblico e 4 per imperatore, autorità e protagonisti." },
  // https://turismoroma.it/it/luoghi/lanfiteatro-flavio-colosseo · https://en.wikipedia.org/wiki/Colosseum
  { id: "1ic4o2j", c: "storia", d: "Quanti centimetri è alto il quadro della Gioconda di Leonardo, esposto al Louvre?", r: 77, m: 500, u: "cm", x: "È largo 53 cm ed è dipinto su una tavola di legno di pioppo: più piccolo di quanto si pensi." },
  // https://artsandculture.google.com/asset/uQGZ28lYUJ3OGw?hl=en · https://www.studenti.it/gioconda_leonardo_da_vinci.html
  { id: "1tpnlhm", c: "spettacolo", d: "Quanti biglietti sono stati emessi per il concerto Modena Park 2017 di Vasco Rossi (compresi circa 5.000 gratuiti)?", r: 225173, m: 1000000, u: "biglietti", x: "Fu un record per un concerto di un singolo artista in Europa, con 40 anni di carriera di Vasco in una sera." },
  // https://en.wikipedia.org/wiki/Modena_Park_2017 · https://tg24.sky.it/spettacolo/musica/2020/07/01/vasco-rossi-concerto-modena-park
  { id: "nhicvf", c: "spettacolo", d: "Quanti episodi ha avuto in tutto la serie anime di Holly e Benji (Captain Tsubasa) del 1983?", r: 128, m: 2000, u: "episodi", x: "In Giappone è andata in onda dal 1983 al 1986, in Italia è diventata un cult dei pomeriggi." },
  // https://en.wikipedia.org/wiki/List_of_Captain_Tsubasa_episodes · https://myanimelist.net/anime/2116
  { id: "qlwj1h", c: "spettacolo", d: "Quanti episodi ha avuto l'anime di Slam Dunk, il cartone sul basket dei primi anni Novanta?", r: 101, m: 4000, u: "episodi", x: "Andò in onda in Giappone dal 1993 al 1996." },
  // https://myanimelist.net/anime/170 · https://en.wikipedia.org/wiki/List_of_Slam_Dunk_episodes
  { id: "kvcigi", c: "storia", d: "Quanti chilometri è lungo il Canale di Suez, tra Porto Said e Suez?", r: 193, m: 2500, u: "km", x: "Collega il Mediterraneo al Mar Rosso: così le navi non devono fare il giro dell'Africa." },
  // https://en.wikipedia.org/wiki/Suez_Canal · http://www.guinnessworldrecords.com/world-records/69075-longest-big-ship-canal
  { id: "7ank45", c: "sport", d: "Quanti gol ha segnato in un solo Mondiale, nel 1958, il francese Just Fontaine?", r: 13, m: 50, u: "gol", x: "Li ha fatti in sole 6 partite e nessuno ha mai eguagliato questo record in una singola edizione." },
  // https://www.fifa.com/en/news/fontaine-s-record-13-goal-haul-2837513 · https://www.guinnessworldrecords.com/world-records/most-goals-in-a-single-football-(soccer)-fifa-world-cup
  { id: "phsy3s", c: "sport", d: "Quante volte la ginnasta Nadia Comaneci ha preso il punteggio perfetto, il 10, alle Olimpiadi di Montréal?", r: 7, m: 100, u: "volte", x: "Il tabellone non era pronto per il 10 e mostrò «1.00»: lei aveva 14 anni." },
  // https://en.wikipedia.org/wiki/Nadia_Com%C4%83neci · https://www.history.com/this-day-in-history/July-18/nadia-comaneci-first-perfect-10-gymnastics-montreal-olympics
  { id: "16spj5l", c: "spettacolo", d: "Quanti episodi ha avuto in tutto l'anime Dragon Ball Z, andato in onda in Giappone dal 1989 al 1996?", r: 291, m: 5000, u: "episodi", x: "Prima c'era stato Dragon Ball con 153 episodi: in tutto fanno più di 440 puntate di Goku." },
  // https://myanimelist.net/anime/813 · https://en.wikipedia.org/wiki/List_of_Dragon_Ball_Z_episodes
  { id: "nqhb5t", c: "sport", d: "Quante presenze ha collezionato in Nazionale italiana il portiere Dino Zoff, campione del mondo nel 1982?", r: 112, m: 2000, u: "presenze", x: "Nel 1982, a 40 anni, fu il capitano più anziano a vincere un Mondiale." },
  // https://en.wikipedia.org/wiki/Dino_Zoff · https://rsssf.org/miscellaneous/zoff-intl.html
  { id: "1910xxx", c: "sport", d: "Quante medaglie in totale ha vinto l'Italia alle Olimpiadi invernali di Milano Cortina 2026?", r: 30, m: 600, u: "medaglie", x: "Sono 10 ori, 6 argenti e 14 bronzi: il record dell'Italia ai Giochi invernali, che aveva 20 medaglie a Lillehammer 1994." },
  // https://www.avvenire.it/agora/sport/una-per-una-tutte-le-30-medaglie-del-record-azzurro-ai-giochi-invernali_104263 · https://tg24.sky.it/sport/approfondimenti/medaglie-italia-olimpiadi-invernali-2026
  { id: "g8exr", c: "sport", d: "Quante medaglie d'oro olimpiche ha vinto in tutto il velocista americano Carl Lewis?", r: 9, m: 200, u: "ori", x: "Le ha vinte in 4 Olimpiadi, dal 1984 al 1996: l'ultima, a 35 anni, nel salto in lungo." },
  // https://www.britannica.com/biography/Carl-Lewis · https://olympics.com/en/athletes/carl-lewis
  { id: "sqy2r1", c: "spettacolo", d: "Quanti premi Oscar ha vinto il film Il Signore degli Anelli: Il ritorno del re, nel 2004?", r: 11, m: 200, u: "Oscar", x: "Era candidato in 11 categorie e le ha vinte tutte: eguagliò il record di Ben-Hur e Titanic." },
  // https://www.oscars.org/oscars/ceremonies/2004/memorable-moments · https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Return_of_the_King
  { id: "t7lcly", c: "spettacolo", d: "Quanti episodi ha il cartone animato Goldrake (UFO Robot Grendizer)?", r: 74, m: 1500, u: "episodi", x: "Andò in onda in Giappone dal 1975 al 1977; in Italia arrivò nel 1978." },
  // https://it.wikipedia.org/wiki/Goldrake · https://myanimelist.net/anime/1985/UFO_Robo_Grendizer
  { id: "1dklc2m", c: "spettacolo", d: "Quanti episodi ha il cartone animato Heidi del 1974?", r: 52, m: 1000, u: "episodi", x: "Andò in onda in Giappone per tutto il 1974, una puntata a settimana." },
  // https://en.wikipedia.org/wiki/Heidi,_Girl_of_the_Alps · https://myanimelist.net/anime/2225
  { id: "19317o6", c: "spettacolo", d: "Quanti episodi ha il cartone animato Mazinger Z?", r: 92, m: 750, u: "episodi", x: "Andò in onda dal 1972 al 1974 ed è considerato il capostipite dei robot giganti." },
  // https://en.wikipedia.org/wiki/Mazinger_Z · https://myanimelist.net/anime/2253
  { id: "11e90hn", c: "sport", d: "Quante partite ha giocato Javier Zanetti con la maglia dell'Inter, in tutto?", r: 858, m: 5000, u: "partite", x: "È il giocatore con più presenze nella storia dell'Inter." },
  // https://it.wikipedia.org/wiki/Javier_Zanetti · https://www.inter.it/it/club/hall-of-fame/javier-zanetti
  { id: "1tr4yav", c: "spazio", d: "Quanti giorni terrestri dura un anno su Marte?", r: 687, m: 10000, u: "giorni" },
  // https://science.nasa.gov/mars/facts/ · https://en.wikipedia.org/wiki/Mars
  { id: "ptipj5", c: "corpo", d: "Quante ossa ha un solo piede?", r: 26, m: 150, u: "ossa", x: "7 del tarso, 5 metatarsi e 14 falangi." },
  // https://en.wikipedia.org/wiki/Foot · https://www.treccani.it/enciclopedia/piede/
  { id: "1e1egc0", c: "corpo", d: "Quante ossa ci sono in una sola mano (polso compreso)?", r: 27, m: 600, u: "ossa", x: "8 del polso, 5 del palmo e 14 delle dita." },
  // https://en.wikipedia.org/wiki/Hand · https://ncbi.nlm.nih.gov/books/NBK547684
  { id: "1i8l058", c: "arte", d: "Quanti versi ha in tutto la Divina Commedia di Dante?", r: 14233, m: 100000, u: "versi" },
  // https://it.wikipedia.org/wiki/Divina_Commedia · https://rosa.uniroma1.it/rosa03/cognitive_philology/article/download/14861/14360/28707
  { id: "15iytjh", c: "italia", d: "Quanti metri è alta la Mole Antonelliana di Torino?", r: 167, m: 1000, u: "metri" },
  // https://it.wikipedia.org/wiki/Mole_Antonelliana · https://www.museocinema.it/it/mole-antonelliana
  { id: "l0yc0r", c: "sport", d: "Quanti gol ha segnato Miroslav Klose in tutti i Mondiali?", r: 16, m: 150, u: "gol" },
  // https://en.wikipedia.org/wiki/Miroslav_Klose · https://www.guinnessworldrecords.com/world-records/most-fifa-world-cup-finals-goals-by-a-football-(soccer)-player
  { id: "7frs7u", c: "sport", d: "Quanti gol ha segnato Silvio Piola in Serie A, record di sempre?", r: 274, m: 1000, u: "gol", x: "Contando anche la Divisione Nazionale 1945-46 salgono a 290." },
  // https://it.wikipedia.org/wiki/Silvio_Piola · https://www.guinnessworldrecords.com/world-records/478156-most-football-soccer-serie-a-goals-scored-by-a-player
  { id: "1ch252p", c: "sport", d: "Quanti punti fece la Juventus nel campionato 2013-14, record di Serie A?", r: 102, m: 400, u: "punti", x: "Vinse 33 partite, ne pareggiò 3 e ne perse 2." },
  // https://www.juventus.com/it/news/articoli/centodue · https://www.uefa.com/insideuefa/news/newsid=2106586.html
  { id: "1rw9dh3", c: "cibo", d: "Quanti mesi deve stagionare al minimo una forma di Parmigiano Reggiano?", r: 12, m: 50, u: "mesi" },
  // https://it.wikipedia.org/wiki/Parmigiano_Reggiano · https://www.italia.it/it/emilia-romagna/parma/cosa-fare/parmigiano-reggiano
  { id: "12k94ii", c: "spettacolo", d: "Quante carte ha un mazzo di UNO?", r: 108, m: 2000, u: "carte" },
  // https://en.wikipedia.org/wiki/Uno_(card_game) · https://shop.mattel.com/products/uno-retro-dhw43
  { id: "1na0mco", c: "spettacolo", d: "Quante carte ha un mazzo completo di tarocchi?", r: 78, m: 250, u: "carte", x: "22 arcani maggiori più 56 minori." },
  // https://www.britannica.com/topic/tarot · https://www.rsi.ch/cultura/societa/I-Tarocchi--1782186.html
  { id: "v81579", c: "italia", d: "Quanti chilometri quadrati è grande, circa, la Sicilia, la regione italiana più estesa?", r: 25832, m: 500000, u: "km²", x: "Da sola è circa l'8,6% di tutta l'Italia." },
  // https://www.istat.it/it/archivio/156224 · https://it.wikipedia.org/wiki/Regioni_d%27Italia
  { id: "ycx9h2", c: "italia", d: "Quanti chilometri quadrati è grande, circa, il comune di Roma, il più esteso d'Italia?", r: 1287, m: 20000, u: "km²", x: "Da solo è circa lo 0,4% di tutta l'Italia." },
  // https://www.istat.it/comunicato-stampa/la-superficie-dei-comuni-delle-province-e-delle-regioni-italiane-dati-al-9-ottobre-2011/ · https://it.wikipedia.org/wiki/Comuni_d%27Italia_per_superficie
  { id: "bjddlo", c: "italia", d: "Quanti chilometri quadrati è grande, circa, la Valle d'Aosta, la regione più piccola d'Italia?", r: 3260, m: 25000, u: "km²", x: "Starebbe quasi 8 volte dentro la sola Sicilia." },
  // https://www.istat.it/comunicato-stampa/la-superficie-dei-comuni-delle-province-e-delle-regioni-italiane-dati-al-9-ottobre-2011/ · https://it.wikipedia.org/wiki/Regioni_d%27Italia
  { id: "1e23qet", c: "spazio", d: "A che altezza dalla Terra, in chilometri, orbitano circa i satelliti del GPS?", r: 20200, m: 1000000, u: "km", x: "Ogni satellite GPS fa due giri completi della Terra al giorno." },
  // https://www.gps.gov/systems/gps/space · https://en.wikipedia.org/wiki/Global_Positioning_System
  { id: "1o77d5m", c: "natura", d: "Quanti chilometri quadrati copre, circa, il Parco Marino della Grande Barriera Corallina, in Australia?", r: 344400, m: 20000000, u: "km²", x: "È più grande dello stato di Victoria e della Tasmania messi insieme." },
  // https://www.gbrmpa.gov.au/learn/reef-facts · https://en.wikipedia.org/wiki/Great_Barrier_Reef
  { id: "6mhas7", c: "natura", d: "Quanti chilometri è lunga, circa, la dorsale medio-oceanica, la catena di montagne che corre quasi tutta sott'acqua?", r: 65000, m: 1000000, u: "km", x: "È più lunga di una volta e mezza la circonferenza della Terra." },
  // https://oceanexplorer.noaa.gov/?p=1785 · https://www.whoi.edu/ocean-learning-hub/ocean-topics/how-the-ocean-works/seafloor-below/mid-ocean-ridges/
  { id: "14wt48i", c: "spazio", d: "Quanti chilometri misura il diametro di Plutone?", r: 2377, m: 10000, u: "km", x: "Plutone è più piccolo della nostra Luna di quasi 1.100 km." },
  // https://science.nasa.gov/dwarf-planets/pluto/facts · https://technav.ieee.org/topic/pluto/
  { id: "1xfri0j", c: "spazio", d: "Quanti chilometri misura, circa, il diametro di Ganimede, la luna di Giove più grande del sistema solare?", r: 5268, m: 50000, u: "km", x: "Ganimede è più grande del pianeta Mercurio." },
  // https://science.nasa.gov/jupiter/jupiter-moons/ganymede/facts/ · https://www.britannica.com/place/Ganymede-satellite-of-Jupiter
  { id: "13ue6vz", c: "scienza", d: "Quanti metri è profondo il pozzo di Kola, in Russia, il buco più profondo mai scavato dall'uomo?", r: 12262, m: 200000, u: "metri", x: "Si trova nella penisola di Kola, in Russia artica, vicino a Zapolyarny." },
  // https://en.wikipedia.org/wiki/Kola_Superdeep_Borehole · https://www.guinnessworldrecords.com/world-records/66177-deepest-penetration-into-the-earths-crust
  { id: "6g1osx", c: "scienza", d: "Quanti segmenti esagonali comporranno lo specchio principale da 39 metri dell'Extremely Large Telescope, in Cile?", r: 798, m: 20000, u: "segmenti", x: "Ogni segmento è largo circa 1,45 metri." },
  // https://elt.eso.org/mirror/M1/ · https://en.wikipedia.org/wiki/Extremely_Large_Telescope
  { id: "khpm5w", c: "scienza", d: "Quante volte al secondo un protone fa il giro completo dell'anello da 27 km dell'LHC del CERN?", r: 11245, m: 100000, u: "volte", x: "I protoni viaggiano al 99,9999991% della velocità della luce." },
  // https://public-archive.web.cern.ch/en/LHC/Facts-en.html · https://en.wikipedia.org/wiki/Large_Hadron_Collider
  { id: "ipily7", c: "spazio", d: "Quanti chilometri misura il diametro medio di Giove, il pianeta più grande?", r: 139822, m: 20000000, u: "km", x: "Nel suo disco potrebbero stare più di mille Terre." },
  // https://science.nasa.gov/resource/solar-system-sizes · https://www.universetoday.com/articles/planets-fact-sheet
  { id: "1m7khxd", c: "natura", d: "Quanti ettari misura il Parco Nazionale del Pollino, il più grande parco d'Italia, tra Basilicata e Calabria?", r: 192565, m: 1000000, u: "ettari", x: "Si estende tra Basilicata e Calabria, quasi 1.926 km²." },
  // https://www.meteoweb.eu/2016/01/viaggio-nel-parco-nazionale-del-pollino-la-piu-grande-area-protetta-ditalia/616751/ · https://en.wikipedia.org/wiki/Pollino_National_Park
  { id: "1m1ad5m", c: "spazio", d: "A quanti chilometri all'ora corre, circa, la Terra lungo la sua orbita intorno al Sole?", r: 107200, m: 5000000, u: "km/h", x: "Fa quasi 30 chilometri ogni secondo, e noi non ce ne accorgiamo." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html · https://en.wikipedia.org/wiki/Orbital_speed
  { id: "t03m7g", c: "natura", d: "Quanti metri sotto la superficie arriva il punto più profondo delle Grotte di Castellana?", r: 122, m: 2000, u: "metri", x: "In tutto le grotte si sviluppano per 3.348 metri." },
  // https://www.grottedicastellana.it/en/ · https://en.wikipedia.org/wiki/Castellana_Caves
  { id: "aqmvpw", c: "natura", d: "Quanti ettari misura il Parco Nazionale del Cilento, Vallo di Diano e Alburni, in Campania?", r: 181048, m: 1000000, u: "ettari", x: "In chilometri quadrati sono più di 1.800." },
  // https://www.parks.it/parco.nazionale.cilento/Epar.php · https://en.wikipedia.org/wiki/Cilento,_Vallo_di_Diano_and_Alburni_National_Park
  { id: "1h4gjut", c: "natura", d: "Quanti metri è alto il Cervino, la celebre montagna a piramide al confine tra Italia e Svizzera?", r: 4478, m: 50000, u: "metri", x: "Nel 1868 una misura con il barometro ne diede 4.505." },
  // https://peakvisor.com/peak/matterhorn.html · https://en.wikipedia.org/wiki/Matterhorn
  { id: "u85qf5", c: "natura", d: "Quanti metri è alto il Monviso, la montagna da cui nasce il fiume Po?", r: 3841, m: 50000, u: "metri", x: "In piedi sono 12.602." },
  // https://peakvisor.com/peak/monviso.html · https://en.wikipedia.org/wiki/Monviso
  { id: "reg0bx", c: "natura", d: "Quanti metri è profondo al massimo, circa, il lago Maggiore?", r: 372, m: 5000, u: "metri", x: "È il secondo lago più grande d'Italia." },
  // https://en.wikipedia.org/wiki/Lake_Maggiore · https://www.universalis.fr/encyclopedie/lac-majeur/
  { id: "1gw1roq", c: "scienza", d: "Da quanti pezzi di ferro è formata la struttura della Torre Eiffel?", r: 18038, m: 400000, u: "pezzi", x: "Per unirli ci sono voluti 2,5 milioni di rivetti." },
  // https://www.asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/eiffel-tower · https://en.wikipedia.org/wiki/Eiffel_Tower
  { id: "sppsqa", c: "arte", d: "Da quanti componimenti (sonetti, canzoni, ballate…) è fatto il Canzoniere di Petrarca?", r: 366, m: 2500, u: "componimenti", x: "Di questi 317 sono sonetti: gli altri sono canzoni, sestine, ballate e madrigali." },
  // https://it.wikipedia.org/wiki/Canzoniere_(Petrarca) · https://www.treccani.it/enciclopedia/canzoniere/
  { id: "i10134", c: "arte", d: "Quanti versi ha in tutto l'Iliade di Omero, il poema della guerra di Troia?", r: 15696, m: 100000, u: "versi", x: "Sono divisi in 24 libri, uno per ogni lettera dell'alfabeto greco." },
  // https://it.wikipedia.org/wiki/Iliade · https://www.treccani.it/enciclopedia/iliade/
  { id: "ttgw4r", c: "arte", d: "Quante sinfonie ha composto in tutto Joseph Haydn, il «papà della sinfonia»?", r: 104, m: 1500, u: "sinfonie", x: "Haydn visse in Austria e lavorò a lungo per la famiglia Esterházy." },
  // https://it.wikipedia.org/wiki/Joseph_Haydn · https://www.treccani.it/enciclopedia/franz-joseph-haydn/
  { id: "fwnsxe", c: "storia", d: "Quanti articoli ha la Dichiarazione universale dei diritti umani, firmata all'ONU nel 1948, senza contare il preambolo?", r: 30, m: 500, u: "articoli", x: "Prima degli articoli c'è un preambolo che spiega perché è stata scritta." },
  // https://it.wikipedia.org/wiki/Dichiarazione_universale_dei_diritti_umani · https://www.focus.it/cultura/storia/dichiarazione-universale-diritti-umani
  { id: "h89iei", c: "storia", d: "Quanti articoli numerati ha il Codice civile italiano del 1942, da 1 all'ultimo (senza i «bis», «ter»)?", r: 2969, m: 100000, u: "articoli", x: "Il Libro sesto si chiude con la prescrizione e la decadenza." },
  // https://it.wikipedia.org/wiki/Codice_civile_italiano · https://www.studiocataldi.it/codicecivile/
  { id: "nat1hu", c: "record", d: "Quanti chilometri era lungo in totale il primo Tour de France, corso in sei tappe nel 1903?", r: 2428, m: 50000, u: "km", x: "Ad arrivare fino in fondo furono in 21 su 60 partiti." },
  // https://en.wikipedia.org/wiki/1903_Tour_de_France · https://bikeraceinfo.com/tdf/tdf1903.html
  { id: "q2de9p", c: "sport", d: "Quante persone hanno finito la maratona di New York del 2024, la più grande fino ad allora?", r: 55646, m: 2000000, u: "persone", x: "Ne erano partite 56.012." },
  // https://en.wikipedia.org/wiki/2024_New_York_City_Marathon · https://www.runningusa.org/industry-news/2024-tcs-new-york-city-marathon-is-worlds-largest-marathon-ever-with-55000-finishers/
  { id: "za4vzi", c: "spettacolo", d: "Quanti fan assistettero al concerto dei Beatles allo Shea Stadium di New York nel 1965?", r: 55600, m: 500000, u: "fan", x: "Il concerto si tenne il 15 agosto 1965, nello stadio dei Mets." },
  // https://en.wikipedia.org/wiki/The_Beatles_at_Shea_Stadium · https://beatlesbible.com/1965/08/15/live-shea-stadium-new-york
  { id: "13v4g0g", c: "sport", d: "Quanti game in tutto ha avuto Isner contro Mahut a Wimbledon 2010, la partita di tennis più lunga di sempre?", r: 183, m: 4000, u: "game", x: "Durò 11 ore e 5 minuti, spalmate su tre giorni." },
  // https://en.wikipedia.org/wiki/Isner%E2%80%93Mahut_match_at_the_2010_Wimbledon_Championships · https://www.dawn.com/news/900657
  { id: "pt1sor", c: "sport", d: "Quanti minuti è durata la finale di Wimbledon 2019 tra Djokovic e Federer, la più lunga della storia del torneo?", r: 297, m: 10000, u: "minuti", x: "Fu la prima finale decisa dal nuovo tie-break sul 12 pari nel quinto set." },
  // https://en.wikipedia.org/wiki/2019_Wimbledon_Championships_%E2%80%93_Men%27s_singles_final · http://www.guinnessworldrecords.com/world-records/88769-longest-tennis-wimbledon-singles-final-male
  { id: "13ln30h", c: "spettacolo", d: "Quanti episodi ha avuto in tutto l'anime Naruto Shippuden, andato in onda in Giappone dal 2007 al 2017?", r: 500, m: 5000, u: "episodi", x: "La serie originale, Naruto, ne aveva 220." },
  // https://en.wikipedia.org/wiki/Naruto_(TV_series) · https://myanimelist.net/anime/1735
  { id: "qziq61", c: "spettacolo", d: "Quanti episodi ha avuto in tutto l'anime Bleach, andato in onda in Giappone dal 2004 al 2012?", r: 366, m: 5000, u: "episodi", x: "Uno per ogni giorno di un anno bisestile." },
  // https://en.wikipedia.org/wiki/Bleach_(TV_series) · https://myanimelist.net/anime/269
  { id: "q2x59g", c: "spettacolo", d: "Quanti episodi ha avuto in tutto l'anime Dragon Ball (quello con Goku bambino), andato in onda dal 1986 al 1989?", r: 153, m: 2500, u: "episodi", x: "La storia di Goku continua poi in Dragon Ball Z." },
  // https://en.wikipedia.org/wiki/Dragon_Ball_(TV_series) · https://myanimelist.net/anime/223
  { id: "oxk1bz", c: "spettacolo", d: "Quanti episodi ha avuto in tutto la serie TV Happy Days, andata in onda negli Stati Uniti dal 1974 al 1984?", r: 255, m: 5000, u: "episodi", x: "La serie con Fonzie durò 11 stagioni." },
  // https://en.wikipedia.org/wiki/Happy_Days · https://epguides.com/HappyDays/
  { id: "66xyq", c: "spettacolo", d: "Quanti episodi ha avuto in tutto la serie italiana Distretto di Polizia, andata in onda su Canale 5 dal 2000 al 2012?", r: 282, m: 2500, u: "episodi", x: "Durò 11 stagioni." },
  // https://it.wikipedia.org/wiki/Distretto_di_Polizia · https://www.sorrisi.com/tv/serie-tv/distretto-di-polizia-20-anni-fa-iniziavano-le-indagini-al-x-tuscolano/
  { id: "1o8q96c", c: "sport", d: "Quanti gol ha segnato Roberto Baggio in Serie A, in tutta la carriera?", r: 205, m: 3000, u: "gol", x: "Li ha segnati con sei maglie diverse, da Fiorentina a Brescia." },
  // https://en.wikipedia.org/wiki/Roberto_Baggio · https://rsssf.org/tablesi/italtops-allt.html
  { id: "bjoeu5", c: "sport", d: "Quanti gol ha segnato Alessandro Del Piero in Serie A con la maglia della Juventus?", r: 188, m: 3000, u: "gol", x: "Li ha segnati in 478 partite di campionato, tutte con la stessa maglia." },
  // https://en.wikipedia.org/wiki/Alessandro_Del_Piero · https://rsssf.org/tablesi/italtops-allt.html
  { id: "137vtl1", c: "record", d: "Quante partite di Serie A ha giocato in tutta la carriera il portiere Gigi Buffon?", r: 657, m: 5000, u: "partite", x: "Le ha giocate con due sole squadre: Parma e Juventus." },
  // https://www.guinnessworldrecords.com/world-records/603855-most-appearances-in-the-italian-football-soccer-serie-a · https://en.wikipedia.org/wiki/Gianluigi_Buffon
  { id: "11j6cbi", c: "sport", d: "Quanti spettatori c'erano allo stadio di Lusail per la finale dei Mondiali 2022, Argentina-Francia?", r: 88966, m: 2000000, u: "spettatori", x: "Finì 3-3 dopo i supplementari e l'Argentina vinse ai rigori." },
  // https://en.wikipedia.org/wiki/2022_FIFA_World_Cup_final · https://www.espn.com/soccer/match/_/gameId/633850/france-argentina
  { id: "azsmn2", c: "record", d: "Quanti spettatori c'erano al Camp Nou per Barcellona-Wolfsburg, la semifinale di Champions League femminile del 2022?", r: 91648, m: 1000000, u: "spettatori", x: "Fu il record mondiale di pubblico per una partita di calcio femminile, finché non fu battuto." },
  // https://en.wikipedia.org/wiki/2021%E2%80%9322_UEFA_Women%27s_Champions_League_knockout_phase · https://www.fcbarcelona.com/en/news/2585994/camp-nou-does-it-again-and-beats-the-world-record-for-attendance-with-91648-fans
  { id: "gs697b", c: "sport", d: "Quanti spettatori c'erano a Wembley per la finale degli Europei femminili del 2022, Inghilterra-Germania?", r: 87192, m: 2000000, u: "spettatori", x: "Fu il pubblico più numeroso mai visto in una partita di un Europeo, maschile o femminile." },
  // https://en.wikipedia.org/wiki/UEFA_Women%27s_Euro_2022_final · https://www.uefa.com/womenseuro/news/0277-15bc1fabe849-d90dccf51c60-1000--women-s-euro-2022-all-the-records-set-in-england/
  { id: "kkigxt", c: "sport", d: "Quanti spettatori in tutto hanno assistito alle 64 partite dei Mondiali di calcio in Qatar nel 2022?", r: 3404252, m: 60000000, u: "spettatori", x: "In media sono 53.191 a partita." },
  // https://en.wikipedia.org/wiki/2022_FIFA_World_Cup · https://www.qna.org.qa/en/News-Area/Special-News/2022-12/18/0089-qatar-2022-record-breaking-fan-attendance-registered-in-fifa-world-cup-qatar-2022
  { id: "1fb6m89", c: "sport", d: "Quanti spettatori c'erano allo Stadio Olimpico di Roma per la partita inaugurale degli Europei 2021, Turchia-Italia?", r: 12916, m: 100000, u: "spettatori", x: "Lo stadio poteva riempirsi solo in parte: c'erano ancora dei limiti." },
  // https://en.wikipedia.org/wiki/UEFA_Euro_2020_Group_A · https://www.espn.com/soccer/match/_/gameId/560344/italy-turkiye
  { id: "1nhfzaz", c: "sport", d: "Quanti spettatori, circa, c’erano a Berlino per la finale dei Mondiali 2006, vinta dall’Italia ai rigori?", r: 69000, m: 2000000, u: "spettatori", x: "Finì 1-1 dopo i supplementari e l'Italia vinse ai rigori." },
  // https://en.wikipedia.org/wiki/2006_FIFA_World_Cup_final · https://www.espn.com/soccer/match/_/gameId/191983/france-italy
  { id: "19jk8od", c: "record", d: "Quanti metri, arrotondati, era lunga la pizza da record Guinness fatta sul lungomare di Napoli nel 2016?", r: 1854, m: 40000, u: "metri", x: "Per cuocerla furono usati cinque forni, spostati di 100 metri ogni mezz'ora." },
  // https://www.scattidigusto.it/record-pizza-piu-lunga-mondo-napoli · https://www.panorama.it/attualita/a-napoli-la-pizza-piu-lunga-del-mondo
  { id: "1xap6ou", c: "record", d: "Quanti chili pesava il tiramisù da record Guinness preparato a Gemona del Friuli nel maggio 2015?", r: 3015, m: 25000, u: "chili", x: "Lo prepararono circa 200 persone, tra cui 30 pasticceri della zona." },
  // https://www.guinnessworldrecords.com/news/2015/5/video-world-record-for-worlds-largest-tiramisu-returns-to-italy-379872 · https://www.thelocal.com/20150526/italian-town-sets-new-tiramisu-record
  { id: "3176cp", c: "record", d: "Quanti metri è lungo il Golden Gate Bridge di San Francisco, da un'estremità all'altra compresi gli accessi?", r: 2737, m: 10000, u: "metri", x: "I fili d'acciaio dei suoi due cavi, messi in fila, misurerebbero circa 129.000 km." },
  // https://en.wikipedia.org/wiki/Golden_Gate_Bridge · https://www.goldengate.org/bridge/history-research/statistics-data/design-construction-stats/
  { id: "mrjusc", c: "record", d: "Quanti metri è lungo il ponte dell'Øresund, tra Danimarca e Svezia, fino all'isola artificiale di Peberholm?", r: 7845, m: 200000, u: "metri", x: "Dopo l'isola il collegamento prosegue in un tunnel sottomarino lungo circa 4 km." },
  // https://en.wikipedia.org/wiki/%C3%98resund_Bridge · https://oresundsbron.com/en/info/a-bridge-at-one-sea
  { id: "1wwp085", c: "record", d: "Quanti metri è lungo circa il tunnel sotto la Manica, tra Inghilterra e Francia?", r: 50450, m: 1000000, u: "metri", x: "Più di 37 km si trovano sotto il mare: è il tratto sottomarino più lungo di tutti i tunnel." },
  // https://www.eurostar.com/uk-en/travel-info/the-channel-tunnel · https://ice.org.uk/what-is-civil-engineering/infrastructure-projects/the-channel-tunnel
  { id: "67fluf", c: "record", d: "Quanti metri è lungo il tunnel di Lærdal, in Norvegia, il più lungo tunnel stradale del mondo?", r: 24509, m: 400000, u: "metri", x: "Si trova lungo la strada E16, tra Oslo e Bergen." },
  // https://www.vegvesen.no/en/road-projects/project/e16lardalstunnelen/ · https://en.wikipedia.org/wiki/L%C3%A6rdal_Tunnel
  { id: "lwaulr", c: "record", d: "Quanti metri è lungo il canale di Corinto, in Grecia, scavato nella roccia per unire due mari?", r: 6343, m: 400000, u: "metri", x: "È largo meno di 25 metri: le navi moderne più grandi non ci passano." },
  // https://en.wikipedia.org/wiki/Corinth_Canal · https://corinthcanal.com/the-canal/specifications/?lang=en
  { id: "11stg8", c: "record", d: "Quanti chilometri è lunga la Grande Muraglia cinese secondo il rilievo ufficiale del 2012, contando tutti i suoi rami?", r: 21196, m: 50000, u: "km", x: "Prima del rilievo si pensava fosse lunga circa 8.850 km: ne è risultata più del doppio." },
  // https://www.cbc.ca/news/world/great-wall-of-china-even-longer-than-previously-thought-1.1263111 · https://www.bloomberg.com/news/2012-06-05/china-s-great-wall-found-to-measure-more-than-20-000-kilometers.html
  { id: "cjgfvt", c: "record", d: "Quanti metri è alta la diga di Hoover, tra Nevada e Arizona, dalla roccia di fondazione alla cima?", r: 221, m: 2500, u: "metri", x: "In cima è larga circa 14 metri, alla base circa 200." },
  // https://www.usbr.gov/lc/hooverdam/faqs/damfaqs.html · https://structurae.net/en/structures/hoover-dam
  { id: "yubpx", c: "sport", d: "Quanti metri è lungo un giro del circuito di Imola, dove si corre il Gran Premio dell'Emilia-Romagna di Formula 1?", r: 4909, m: 50000, u: "metri", x: "Il Gran Premio si corre su 63 giri." },
  // https://www.formula1.com/en/racing/2024/EmiliaRomagna/Circuit.html · https://en.wikipedia.org/wiki/Imola_Circuit
  { id: "1kp0fwm", c: "sport", d: "Quanti metri è lungo, circa, un giro della Nordschleife, il vecchio anello del Nürburgring, in Germania?", r: 20832, m: 500000, u: "metri", x: "Ha 73 curve ed è soprannominato «l'Inferno Verde»." },
  // https://www.redbull.com/au-en/nurburgring-10-iconic-corners · https://www.nuerburgring-langstrecken-serie.de/language/en/the-nurburgring/
  { id: "9176cd", c: "record", d: "Quanti gradini ci sono per arrivare fino alla cella campanaria dove sta Big Ben, nella torre del Parlamento di Londra?", r: 334, m: 3000, u: "gradini", x: "Per arrivare ai quadranti dell'orologio i gradini sono 292." },
  // https://en.wikipedia.org/wiki/Big_Ben · https://webtest.parliament.uk/about/living-heritage/building/palace/big-ben/facts-figures
  { id: "1ipvc4i", c: "italia", d: "Quanti gradini bisogna salire per arrivare in cima al Campanile di Giotto, a Firenze?", r: 414, m: 6000, u: "gradini", x: "La torre è alta circa 85 metri e non ha l'ascensore." },
  // https://en.wikipedia.org/wiki/Giotto%27s_Campanile · https://www.visittuscany.com/en/attractions/the-bell-tower-by-giotto-in-florence/
  { id: "zk0qg2", c: "natura", d: "Quanti chilometri quadrati è grande il Lussemburgo, il piccolo Stato tra Belgio, Francia e Germania?", r: 2586, m: 50000, u: "km²", x: "Confina con tre soli Paesi: Belgio, Francia e Germania." },
  // https://statistiques.public.lu/en/donnees/themes/territoire-environnement/territoire.html · https://en.wikipedia.org/wiki/List_of_countries_and_dependencies_by_area
  { id: "bahr9k", c: "natura", d: "Quanti metri è profondo al massimo il lago di Ginevra (lago Lemano), tra Svizzera e Francia?", r: 310, m: 5000, u: "metri", x: "In francese si chiama lac Léman." },
  // https://en.wikipedia.org/wiki/Lake_Geneva · https://iaglr.org/lakes/profile/geneva/
  { id: "qmgc05", c: "natura", d: "Quanti metri è alto, circa, il Kilimangiaro, la vetta più alta dell'Africa?", r: 5895, m: 50000, u: "metri", x: "La quota ufficiale viene da un rilievo britannico del 1952." },
  // https://en.wikipedia.org/wiki/Kilimanjaro · https://www.britannica.com/place/Kilimanjaro
  { id: "6xvwjn", c: "natura", d: "Quanti metri è alto il Grossglockner, la montagna più alta dell'Austria?", r: 3798, m: 50000, u: "metri", x: "Sorge nel Parco Nazionale degli Alti Tauri (Hohe Tauern)." },
  // https://hohetauern.at/en/nature/national-park.html · https://en.wikipedia.org/wiki/High_Tauern
  { id: "h5osf5", c: "natura", d: "Quanti metri è alta, circa, la Zugspitze, la montagna più alta della Germania?", r: 2962, m: 100000, u: "metri", x: "La sua cima sta sul confine tra Germania e Austria." },
  // https://zugspitze.de/de/Zugspitze/Winter · https://de.wikipedia.org/wiki/Zugspitze
  { id: "q3nter", c: "spazio", d: "Quanti chilometri misura, circa, il diametro di Titano, la luna gigante di Saturno?", r: 5150, m: 200000, u: "km", x: "È più largo di Mercurio, che misura 4.879 km." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturniansatfact.html · https://en.wikipedia.org/wiki/Titan_(moon)
  { id: "1a3oee8", c: "spazio", d: "Quanti chilometri misura, circa, il diametro di Tritone, la luna più grande di Nettuno?", r: 2707, m: 50000, u: "km", x: "Gira intorno a Nettuno al contrario: ha un'orbita retrograda." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/neptuniansatfact.html · https://en.wikipedia.org/wiki/Triton_(moon)
  { id: "hhqnzf", c: "spazio", d: "Quanti chilometri misura, circa, il diametro di Urano all'equatore?", r: 51118, m: 2000000, u: "km", x: "È quasi quattro volte più largo della Terra." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranusfact.html · https://science.nasa.gov/uranus/facts/
  { id: "17e9mlx", c: "spazio", d: "Quanti chilometri dista, in media, Io, una luna di Giove, dal centro del pianeta?", r: 421800, m: 20000000, u: "km", x: "Fa un giro intorno a Giove in meno di due giorni." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/joviansatfact.html · https://en.wikipedia.org/wiki/Io_(moon)
  { id: "1r4s048", c: "spazio", d: "Quanti chilometri dista, circa, Caronte dal centro di Plutone?", r: 19596, m: 200000, u: "km", x: "Caronte fa un giro intorno a Plutone in poco più di 6 giorni." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/plutofact.html · https://en.wikipedia.org/wiki/Charon_(moon)
  { id: "1ulta57", c: "spazio", d: "Quanti chilometri dista, in media, Deimos, la luna più lontana di Marte, dal centro del pianeta?", r: 23459, m: 500000, u: "km", x: "Phobos, l'altra luna, è molto più vicina: 9.378 km." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html · https://en.wikipedia.org/wiki/Deimos_(moon)
  { id: "12ymdr1", c: "spazio", d: "Quanti anni terrestri dura un giro completo di Urano intorno al Sole?", r: 84, m: 1000, u: "anni", x: "Sono circa 30.687 giorni terrestri." },
  // https://science.nasa.gov/uranus/facts/ · https://en.wikipedia.org/wiki/Uranus
  { id: "d2sr5r", c: "spazio", d: "Quanti anni terrestri dura un giro completo di Plutone intorno al Sole?", r: 248, m: 10000, u: "anni", x: "Sono circa 90.560 giorni terrestri." },
  // https://science.nasa.gov/dwarf-planets/pluto/facts/ · https://en.wikipedia.org/wiki/Pluto
  { id: "1cqzz29", c: "spazio", d: "A quanti chilometri all'ora corre, circa, Mercurio lungo la sua orbita intorno al Sole?", r: 170500, m: 1000000, u: "km/h", x: "Gira intorno al Sole in soli 88 giorni, il più veloce di tutti i pianeti." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html · https://en.wikipedia.org/wiki/Mercury_(planet)
  { id: "111hfhf", c: "spazio", d: "A quanti chilometri all'ora corre, circa, Giove lungo la sua orbita intorno al Sole?", r: 47000, m: 500000, u: "km/h", x: "Il suo giro intorno al Sole dura quasi 12 anni terrestri." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html · https://en.wikipedia.org/wiki/Jupiter
  { id: "qqwly4", c: "spazio", d: "A quanti chilometri all'ora, circa, deve partire un razzo per sfuggire alla gravità di Marte, dalla sua superficie?", r: 18100, m: 400000, u: "km/h", x: "Per lasciare la Terra servono 11,2 km al secondo, per Marte 5,03." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html · https://en.wikipedia.org/wiki/Mars
  { id: "8ryb98", c: "spazio", d: "A quanti chilometri all'ora, circa, deve partire un razzo per sfuggire alla gravità di Venere, dalla sua superficie?", r: 37300, m: 1000000, u: "km/h", x: "Per la Terra servono 11,2 km al secondo, per Venere 10,36." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html · https://en.wikipedia.org/wiki/Venus
  { id: "1ggl29d", c: "spazio", d: "Quante Terre ci starebbero dentro il Sole, contando il volume, circa?", r: 1300000, m: 5000000, u: "Terre", x: "Il Sole è largo circa 109 volte la Terra." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html · https://en.wikipedia.org/wiki/Sun
  { id: "qzkjqg", c: "spazio", d: "Quanti gradi Celsius ci sono in media sulla superficie di Venere?", r: 464, m: 20000, u: "°C", x: "Su Mercurio, molto più vicino al Sole, in media sono solo 167 °C." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html · https://en.wikipedia.org/wiki/Venus
  { id: "10xs6pw", c: "spazio", d: "Quanti chilometri è largo, circa, il bacino Caloris, il grande cratere di Mercurio?", r: 1550, m: 20000, u: "km", x: "Mercurio intero misura 4.879 km di diametro." },
  // https://science.nasa.gov/photojournal/mercurys-caloris-basin-one-of-the-largest-impact-basins-in-the-solar-system/ · https://en.wikipedia.org/wiki/Mercury_(planet)
  { id: "4mssdj", c: "spazio", d: "Quanti chilometri è largo il cratere Gale su Marte, dove è atterrato il rover Curiosity?", r: 154, m: 3000, u: "km", x: "Il monte al centro sale per 4,5-5,5 km sopra il fondo del cratere." },
  // https://www.jpl.nasa.gov/images/pia14294-context-of-curiosity-landing-site-in-gale-crater/ · https://en.wikipedia.org/wiki/Gale_(crater)
  { id: "r84ije", c: "spazio", d: "Quanti chilometri ha percorso in tutto il rover Opportunity su Marte, prima di fermarsi?", r: 45, m: 1000, u: "km", x: "Doveva durare 90 giorni marziani: è andato avanti circa 60 volte tanto." },
  // https://science.nasa.gov/mission/mer-opportunity/ · https://en.wikipedia.org/wiki/Opportunity_(rover)
  { id: "1ylpite", c: "cibo", d: "A quanti gradi circa deve arrivare il piano del forno a legna per cuocere una pizza napoletana STG?", r: 485, m: 2500, u: "gradi", x: "La volta del forno è più fredda: circa 430 gradi." },
  // https://eur-lex.europa.eu/eli/reg/2010/97/oj · https://ilfattoalimentare.it/pizza-napoletana-disciplinare.html
  { id: "6hgfuf", c: "cibo", d: "Quanti secondi può durare al massimo la cottura di una pizza napoletana STG nel forno a legna?", r: 90, m: 300, u: "secondi", x: "Il disciplinare chiede una cottura tra 60 e 90 secondi." },
  // https://eur-lex.europa.eu/eli/reg/2010/97/oj · https://ilfattoalimentare.it/pizza-napoletana-disciplinare.html
  { id: "gev5od", c: "cibo", d: "Quanti millimetri può essere spesso al massimo il centro di una pizza napoletana STG?", r: 4, m: 200, u: "millimetri", x: "Il bordo, il cornicione, è alto 1-2 centimetri." },
  // https://eur-lex.europa.eu/eli/reg/2010/97/oj · https://ilfattoalimentare.it/pizza-napoletana-disciplinare.html
  { id: "4p9cl1", c: "cibo", d: "Quanti chili pesa al minimo una forma di Pecorino Romano DOP?", r: 20, m: 250, u: "chili", x: "Una forma arriva fino a 35 chili." },
  // https://www.pecorinoromano.com/pecorino-romano/caratteristiche · https://it.wikipedia.org/wiki/Pecorino_romano
  { id: "160uahd", c: "cibo", d: "Quanti giorni deve stagionare al minimo il Gorgonzola DOP piccante?", r: 80, m: 2000, u: "giorni", x: "Quello dolce ne richiede almeno 50." },
  // https://www.gorgonzola.com/il-gorgonzola/ · https://it.wikipedia.org/wiki/Gorgonzola_(formaggio)
  { id: "ymsc3d", c: "cibo", d: "Quante settimane dura in media la stagionatura dello Speck Alto Adige IGP?", r: 22, m: 150, u: "settimane", x: "Le cosce stagionano all'aria, con pochissimo sale." },
  // https://www.speck.it/en/speck-alto-adige-pgi · https://it.wikipedia.org/wiki/Speck_Alto_Adige
  { id: "1tuyra0", c: "cibo", d: "Quanti chili di tuorli d'uovo sono serviti per il panettone più grande del mondo, fatto a Milano nel 2018?", r: 18, m: 300, u: "chili", x: "Il panettone pesava 332 chili." },
  // https://www.guinnessworldrecords.com/world-records/374214-the-biggest-panetone-of-the-world · https://www.dissapore.com/notizie/milano-il-panettone-piu-grande-del-mondo-e-questo/
  { id: "1sly1kk", c: "cibo", d: "Quanti chili circa di burro sono serviti per il panettone più grande del mondo, fatto a Milano nel 2018?", r: 38, m: 2000, u: "chili", x: "Lo hanno preparato sei pasticceri in circa 100 ore di lavoro." },
  // https://www.guinnessworldrecords.com/world-records/374214-the-biggest-panetone-of-the-world · https://www.dissapore.com/notizie/milano-il-panettone-piu-grande-del-mondo-e-questo/
  { id: "uq9y06", c: "cibo", d: "Quanti savoiardi sono serviti per il tiramisù lungo 273 metri fatto a Milano nel 2019?", r: 50000, m: 1000000, u: "savoiardi", x: "Il tiramisù era lungo 273,5 metri." },
  // https://www.guinnessworldrecords.com/news/commercial/2019/4/galbani-produces-worlds-longest-tiramisu-before-giving-portions-to-childrens-ho · https://www.ladige.it/salute-e-benessere/a-milano-tiramisu-da-record-con-50-mila-savoiardi-entra-nel-guinness-dei-primati-bqyh9pzn
  { id: "s1f1d6", c: "cibo", d: "Quanti litri di caffè sono serviti per il tiramisù lungo 273 metri fatto a Milano nel 2019?", r: 300, m: 10000, u: "litri", x: "Per farlo servirono anche 500 chili di mascarpone." },
  // https://www.guinnessworldrecords.com/news/commercial/2019/4/galbani-produces-worlds-longest-tiramisu-before-giving-portions-to-childrens-ho · https://www.ladige.it/salute-e-benessere/a-milano-tiramisu-da-record-con-50-mila-savoiardi-entra-nel-guinness-dei-primati-bqyh9pzn
  { id: "m968j4", c: "sport", d: "Quanti metri percorse Francesco Moser nel record dell'ora in bicicletta del 23 gennaio 1984 a Città del Messico?", r: 51151, m: 2000000, u: "metri", x: "Quattro giorni prima aveva fatto 50.808 metri, il primo record dell'ora sopra i 50 chilometri." },
  // https://en.wikipedia.org/wiki/Hour_record · https://bikeraceinfo.com/records/wrldhour.html
  { id: "s60ce", c: "sport", d: "Quanti metri percorse Miguel Induráin nel suo record dell'ora a Bordeaux, il 2 settembre 1994?", r: 53040, m: 2000000, u: "metri", x: "Aveva già vinto quattro Tour de France di fila." },
  // https://www.cyclingweekly.com/hour-record-timeline-recent-history · https://bikeraceinfo.com/records/wrldhour.html
  { id: "1mlh8e0", c: "sport", d: "Quanti metri ha percorso Filippo Ganna nel suo record dell'ora in bicicletta, in Svizzera nell'ottobre 2022?", r: 56792, m: 1000000, u: "metri", x: "Ha pedalato per un'ora a più di 56 chilometri all'ora di media." },
  // https://www.cyclingweekly.com/hour-record-timeline-recent-history · https://bikeraceinfo.com/records/wrldhour.html
  { id: "o9o9n3", c: "sport", d: "Quanti punti ha segnato in carriera nella NBA, in stagione regolare, Michael Jordan?", r: 32292, m: 500000, u: "punti", x: "Wilt Chamberlain ne ha segnati 31.419, 873 meno di lui." },
  // https://www.basketball-reference.com/leaders/pts_career.html · https://en.wikipedia.org/wiki/List_of_NBA_career_scoring_leaders
  { id: "1ptwu7y", c: "sport", d: "Quanti rimbalzi ha preso in carriera il centro NBA Wilt Chamberlain, record assoluto di sempre?", r: 23924, m: 1000000, u: "rimbalzi", x: "Bill Russell, secondo in questa classifica, ne ha presi 21.620." },
  // https://www.basketball-reference.com/leaders/trb_career.html · https://en.wikipedia.org/wiki/Wilt_Chamberlain
  { id: "1y3t5n9", c: "sport", d: "Quante corse (run) ha segnato in carriera nel cricket internazionale l'indiano Sachin Tendulkar, tra Test, ODI e T20?", r: 34357, m: 2000000, u: "corse", x: "Ha anche segnato 100 centuries: 51 nei Test e 49 negli ODI." },
  // https://www.guinnessworldrecords.com/world-records/115369-most-runs-scored-in-an-international-career-male · https://en.wikipedia.org/wiki/Sachin_Tendulkar
  { id: "5nz5u1", c: "sport", d: "Quanti centimetri saltò Bob Beamon in lungo alle Olimpiadi di Città del Messico 1968?", r: 890, m: 10000, u: "centimetri", x: "Il record mondiale durò 23 anni: nel 1991 Mike Powell saltò 8,95 metri." },
  // https://en.wikipedia.org/wiki/Bob_Beamon · https://worldathletics.org/competitions/heritage/news/bob-beamon-890m-long-jump-world-record-50th-a
  { id: "137b9zc", c: "sport", d: "Quanti centimetri è il record mondiale di salto in alto di Javier Sotomayor, ottenuto a Salamanca nel 1993?", r: 245, m: 4000, u: "centimetri", x: "Quel salto è in cima alla lista mondiale dal 27 luglio 1993." },
  // https://www.guinnessworldrecords.com/world-records/highest-high-jump-male · https://worldathletics.org/records/by-discipline/jumps/high-jump/outdoor/men
  { id: "8udj3h", c: "sport", d: "Quanti gol segnò Gonzalo Higuaín nel campionato di Serie A 2015-16, con la maglia del Napoli?", r: 36, m: 100, u: "gol", x: "Superò i 35 gol di Gunnar Nordahl, in piedi dal 1949-50; Immobile lo ha poi eguagliato nel 2019-20." },
  // https://www.guinnessworldrecords.com/world-records/457514-most-football-soccer-serie-a-goals-scored-in-a-single-season-by-an-individual · https://global.espn.com/football/napoli/story/2872870/napolis-gonzalo-higuain-breaks-serie-a-goals-record-with-36-in-a-season
  { id: "vd6yri", c: "sport", d: "Per quante partite di Serie A consecutive il Milan non ha perso, tra il 1991 e il 1993?", r: 58, m: 1000, u: "partite", x: "La serie finì a Parma, nel marzo 1993; il Milan di Capello fu detto «gli Invincibili»." },
  // https://www.guinnessworldrecords.com/world-records/772344-longest-football-soccer-unbeaten-streak-by-a-serie-a-team · https://www.goal.com/it/notizie/storico-record-imbattibilita-milan-salvo-porto-perde-dopo-58/blt1bd6298e1baa3cd5
  { id: "1l2xx7", c: "sport", d: "Quanti gol segnò Messi nel 2012, tra Barcellona e Argentina, record per un anno solare?", r: 91, m: 250, u: "gol", x: "Superò gli 85 gol segnati da Gerd Müller nel 1972." },
  // https://www.guinnessworldrecords.com/world-records/106274-most-football-goals-scored-in-a-calendar-year · https://www.fcbarcelona.com/en/football/first-team/news/1670444/stat-of-the-day-91-messis-goals-in-a-calendar-year
  { id: "12b24jc", c: "sport", d: "Quanti chilometri, arrotondati, percorse l'Audi vincitrice della 24 Ore di Le Mans 2010, record di distanza della corsa?", r: 5411, m: 100000, u: "chilometri", x: "Fece 397 giri e batté il vecchio record del 1971, di 5.335 chilometri." },
  // https://www.audi.com/en/press-releases/flashback-le-mans-2010-and-the-distance-record-3550 · https://www.autosport.com/wec/feature/10306/audi-forgotten-winner-that-still-holds-a-le-mans-record
  { id: "11y8pbm", c: "sport", d: "Quante gare di Coppa del Mondo di sci alpino ha vinto in carriera Alberto Tomba, detto «la Bomba»?", r: 50, m: 1000, u: "gare", x: "35 vittorie in slalom speciale e 15 in gigante." },
  // https://www.oasport.it/2018/12/sci-alpino-la-classifica-degli-italiani-vincitori-in-coppa-del-mondo-paris-a-1-da-giorgio-rocca-e-3-da-ghedina-primo-tomba-con-50/ · https://sport.sky.it/altri-sport/sci/sci-vittorie-sciatori-italiani-coppa-del-mondo
  { id: "1afisk1", c: "sport", d: "Quanti millimetri è largo, circa, il buco su un green da golf, secondo il regolamento ufficiale?", r: 108, m: 1000, u: "millimetri", x: "Deve essere profondo almeno 101,6 millimetri (4 pollici)." },
  // https://www.usga.org/etc/designs/usga/content/rule-book/rule-14253.html · https://www.golfmonthly.com/features/what-size-is-the-golf-hole-and-why
  { id: "hbwjwf", c: "natura", d: "Quanti km percorre in un anno, circa e in media, una sterna artica tra Groenlandia e Antartide, andata e ritorno?", r: 70900, m: 1000000, u: "km", x: "Nello studio il giro più lungo di un singolo uccello è arrivato a 81.600 km." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC2836663/ · https://www.nationalgeographic.com/animals/article/100111-worlds-longest-migration-arctic-tern-bird
  { id: "1jce3g9", c: "natura", d: "Quanti metri è alta in tutto la cascata più alta d’Italia, quella del Serio a Valbondione, coi suoi tre salti?", r: 315, m: 20000, u: "metri", x: "I tre salti misurano 166, 74 e 75 metri. Si aprono solo cinque volte l'anno." },
  // https://fondoambiente.it/luoghi/cascate-del-serio · https://it.wikipedia.org/wiki/Cascate_del_Serio
  { id: "11t38yq", c: "natura", d: "Quanti metri è alto sul livello del mare lo Stromboli, il vulcano sempre in attività nelle Isole Eolie?", r: 926, m: 5000, u: "metri", x: "L'isola di Stromboli è grande solo 12,6 chilometri quadrati." },
  // https://www.treccani.it/enciclopedia/stromboli/ · https://it.wikipedia.org/wiki/Stromboli_(vulcano)
  { id: "1mp4nnb", c: "natura", d: "Quanti metri è alto il Vesuvio, il vulcano che domina il golfo di Napoli, secondo la misura del 2010?", r: 1281, m: 20000, u: "metri", x: "Il suo cratere è largo circa 450 metri." },
  // https://www.treccani.it/enciclopedia/vesuvio/ · https://it.wikipedia.org/wiki/Vesuvio
  { id: "16q42pg", c: "natura", d: "Quanti metri è alto il Gran Paradiso, la grande montagna che sta tutta in territorio italiano, in Valle d'Aosta?", r: 4061, m: 100000, u: "metri", x: "Fu scalato per la prima volta il 4 settembre 1860." },
  // https://www.treccani.it/enciclopedia/gran-paradiso/ · https://it.wikipedia.org/wiki/Gran_Paradiso
  { id: "1hfj7xd", c: "natura", d: "Quanti chilometri quadrati è grande, circa, l'isola di Lampedusa?", r: 20, m: 250, u: "km²", x: "Il punto più alto, l'Albero Sole, è a soli 133 metri sul mare." },
  // https://www.treccani.it/enciclopedia/lampedusa/ · https://it.wikipedia.org/wiki/Lampedusa
  { id: "8ltbpb", c: "natura", d: "Quanti chilometri quadrati è grande, circa, l'isola d'Elba, la più grande dell'Arcipelago Toscano?", r: 223, m: 1000, u: "km²", x: "Il suo punto più alto, il Monte Capanne, supera i 1.000 metri." },
  // https://www.treccani.it/enciclopedia/elba/ · https://it.wikipedia.org/wiki/Isola_d%27Elba
  { id: "1llaw6q", c: "natura", d: "Quanti chilometri ha volato, circa, senza mai posarsi una giovane pittima minore dall'Alaska alla Tasmania nel 2022?", r: 13560, m: 50000, u: "km", x: "Il volo è durato 11 giorni e un'ora, senza mangiare né riposare." },
  // https://www.guinnessworldrecords.com/world-records/86385-longest-non-stop-migration-by-a-bird · https://earthsky.org/earth/longest-nonstop-bird-flight-world-record-bar-tailed-godwit-2022/
  { id: "340sa1", c: "arte", d: "Quanti fogli ha il Codice Atlantico di Leonardo da Vinci, conservato alla Biblioteca Ambrosiana di Milano?", r: 1119, m: 20000, u: "fogli", x: "Raccolgono disegni e appunti scritti in oltre quarant'anni, dal 1478 al 1519." },
  // https://artsandculture.google.com/story/ten-key-facts-about-leonardo-da-vinci-s-codex-atlanticus/_AWx3jZHwWiyJA · https://it.wikipedia.org/wiki/Codice_Atlantico
  { id: "15jcc0x", c: "storia", d: "Quanto è durato, in secondi, il volo più lungo dei fratelli Wright il 17 dicembre 1903, il quarto di quel giorno?", r: 59, m: 2000, u: "secondi", x: "Il primo volo di quel giorno durò solo 12 secondi." },
  // https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000 · https://en.wikipedia.org/wiki/Wright_Flyer
  { id: "168fppc", c: "arte", d: "Quanti fogli (pagine scritte sui due lati) ha il Libro di Kells, il manoscritto miniato medievale conservato a Dublino?", r: 340, m: 5000, u: "fogli", x: "Dal 1953 è rilegato in quattro volumi: ne sono esposti due alla volta." },
  // https://www.tcd.ie/library/research-collections/book-of-kells.php · https://en.wikipedia.org/wiki/Book_of_Kells
  { id: "rgnam3", c: "sport", d: "Quante tappe del Giro d'Italia ha vinto in carriera Mario Cipollini, il record assoluto della corsa?", r: 42, m: 500, u: "tappe", x: "Nel 2003 superò le 41 tappe di Alfredo Binda, un record che durava da circa 70 anni." },
  // https://en.wikipedia.org/wiki/Mario_Cipollini · https://www.tntsports.co.uk/cycling/giro-d-italia/2021/giro-d-italia-2021-re-cycle-when-mario-cipollini-broke-alfredo-bindas-giro-stage-record_sto8304486/story.shtml
  { id: "5d1xd8", c: "sport", d: "Quante medaglie olimpiche in tutto ha vinto il nuotatore Michael Phelps in carriera, tra ori, argenti e bronzi?", r: 28, m: 150, u: "medaglie", x: "23 di queste sono d’oro." },
  // https://www.olympedia.org/athletes/93860f · https://www.britannica.com/biography/Michael-Phelps
  { id: "1xhggc5", c: "sport", d: "Quante pole position ha ottenuto in carriera in Formula 1 Ayrton Senna?", r: 65, m: 1000, u: "pole position", x: "Ne ottenne 13 in una sola stagione, sia nel 1988 sia nel 1989." },
  // https://www.formula1.com/en/latest/features/2014/5/Vital-Statistics---Ayrton-Senna-edition.html · https://en.wikipedia.org/wiki/Ayrton_Senna
  { id: "17sfuz2", c: "sport", d: "Quanti Gran Premi di Formula 1 ha vinto in carriera Michael Schumacher, tra il 1991 e il 2012?", r: 91, m: 500, u: "vittorie", x: "Ha vinto anche sette titoli mondiali e ottenuto 68 pole position." },
  // https://en.wikipedia.org/wiki/Michael_Schumacher · https://www.motorsportmagazine.com/database/drivers/michael-schumacher/
  { id: "1tfe1ds", c: "sport", d: "Quanti Gran Premi ha vinto in tutta la carriera il motociclista italiano Giacomo Agostini?", r: 122, m: 750, u: "vittorie", x: "Ha vinto anche 15 titoli mondiali, tra la classe 350 e la 500." },
  // https://en.wikipedia.org/wiki/Giacomo_Agostini · https://www.motogp.com/en/news/2024/06/18/el-rey-agostini/501274
  { id: "kp250a", c: "sport", d: "Quante medaglie olimpiche, in tutto, ha vinto lo schermidore italiano Edoardo Mangiarotti tra il 1936 e il 1960?", r: 13, m: 200, u: "medaglie", x: "6 ori, 5 argenti e 2 bronzi, tutti nella scherma, in cinque edizioni dei Giochi." },
  // https://www.olympedia.org/athletes/22677 · https://en.wikipedia.org/wiki/Edoardo_Mangiarotti
  { id: "bn9wt6", c: "record", d: "Quanti esemplari di Concorde, l'aereo supersonico, sono stati costruiti in tutto, compresi prototipi e collaudi?", r: 20, m: 1000, u: "aerei", x: "Solo 14 volarono in servizio con Air France e British Airways, 7 a testa." },
  // https://en.wikipedia.org/wiki/List_of_Concorde_aircraft · https://www.theregister.com/2023/10/24/20_years_concorde
  { id: "1ia9lye", c: "storia", d: "Quante gare (specialità) c'erano ai primi Giochi olimpici moderni, ad Atene nel 1896?", r: 43, m: 250, u: "gare", x: "Gareggiarono solo uomini." },
  // https://www.guinnessworldrecords.com/world-records/first-modern-olympic-games · https://en.wikipedia.org/wiki/1896_Summer_Olympics
  { id: "1lf30r9", c: "sport", d: "Quante partite di Coppa Davis ha giocato in carriera Nicola Pietrangeli, record assoluto della competizione?", r: 164, m: 4000, u: "partite", x: "Ne ha vinte 120, anche questo un record." },
  // https://en.wikipedia.org/wiki/Nicola_Pietrangeli · https://www.guinnessworldrecords.com/world-records/78485-most-davis-cup-appearances
  { id: "1ek9xv", c: "sport", d: "Quante volte il saltatore con l'asta Sergej Bubka ha migliorato il record del mondo, tra gara all'aperto e al coperto?", r: 35, m: 500, u: "volte", x: "17 all'aperto e 18 al coperto; il primo salto sopra i 6 metri è del 1985." },
  // https://en.wikipedia.org/wiki/Sergey_Bubka · https://worldathletics.org/news/news/hall-of-fame-profile-sergey-bubka-soviet-un
  { id: "vommo9", c: "sport", d: "Quante tappe su 15 vinse Alfredo Binda al Giro d'Italia del 1927?", r: 12, m: 20, u: "tappe", x: "Quell’anno vinse anche la classifica finale del Giro." },
  // https://www.ilfoglio.it/sport/2017/02/08/news/alfredo-binda-dominio-al-giro-d-italia-1927-meno-86-al-giro100-119157/ · https://en.wikipedia.org/wiki/1927_Giro_d%27Italia
  { id: "1nldb6q", c: "scienza", d: "Quanti metri è lungo il traforo ferroviario del Sempione, tra Svizzera e Italia (la prima galleria, aperta nel 1906)?", r: 19803, m: 500000, u: "metri", x: "Per molti anni fu la galleria ferroviaria più lunga del mondo." },
  // https://www.swissinfo.ch/eng/stately-simplon-celebrates-centenary/5202362 · https://en.wikipedia.org/wiki/Simplon_Tunnel
  { id: "cspze4", c: "scienza", d: "Quanti centimetri cubi (cc) era la cilindrata del motore della Fiat 500 «Topolino» del 1936?", r: 569, m: 20000, u: "cc", x: "Aveva quattro cilindri raffreddati ad acqua." },
  // https://en.wikipedia.org/wiki/Fiat_500_%22Topolino%22 · https://it.motor1.com/news/611793/fiat-500-topolino-motore/
  { id: "1473ks4", c: "sport", d: "Quanti Gran Premi ha vinto la Ferrari nella stagione 2004 di Formula 1, su 18 gare disputate?", r: 15, m: 20, u: "vittorie", x: "13 furono di Schumacher, un record per una stagione di allora, e 2 di Barrichello." },
  // https://www.autosport.com/f1/news/dream-season-says-brawn-5067385/5067385/ · https://en.wikipedia.org/wiki/2004_Formula_One_World_Championship
  { id: "owy33w", c: "italia", d: "Quante finestre ha la Reggia di Caserta, con tutte le sue facciate e i suoi cortili?", r: 1742, m: 100000, u: "finestre", x: "Dentro ci sono circa 1.200 stanze e 34 scale." },
  // https://cultura.gov.it/luogo/reggia-di-caserta-palazzo-reale · https://it.wikipedia.org/wiki/Reggia_di_Caserta
  { id: "12js804", c: "arte", d: "Quante colonne esterne circondano il Tempio della Concordia, nella Valle dei Templi di Agrigento?", r: 34, m: 600, u: "colonne", x: "Le colonne sono alte 6,75 metri e sono sei sui lati corti e tredici sui lunghi." },
  // https://www.italia.it/it/sicilia/agrigento/valle-dei-templi · https://www.lavalledeitempli.it/en/itineraries/temples-valley/concordia-temple/
  { id: "xhkqr4", c: "italia", d: "Quante campane ci sono nella cella campanaria della Torre pendente di Pisa?", r: 7, m: 50, u: "campane", x: "Ognuna ha un nome proprio: la più piccola si chiama Vespruccio." },
  // https://tg24.sky.it/cronaca/approfondimenti/torre-di-pisa · https://it.wikipedia.org/wiki/Torre_di_Pisa
  { id: "1w2xd9h", c: "italia", d: "Quanti metri è alto il Pirellone, il grattacielo Pirelli di Milano progettato da Gio Ponti?", r: 127, m: 4000, u: "metri", x: "Fu costruito tra il 1956 e il 1960 ed è in cemento armato." },
  // https://www.webuildvalue.com/it/curiosita/pirellone.html · https://it.wikipedia.org/wiki/Grattacielo_Pirelli
  { id: "1bt3m9y", c: "arte", d: "Quante arcate in tutto ha il Palazzo della Civiltà Italiana, il Colosseo Quadrato dell'EUR a Roma?", r: 216, m: 5000, u: "arcate", x: "Su ogni facciata ci sono 54 arcate: nove in fila e sei in altezza." },
  // https://www.turismoroma.it/it/luoghi/palazzo-della-civilt%C3%A0-italiana · https://it.wikipedia.org/wiki/Palazzo_della_Civilt%C3%A0_Italiana
  { id: "qng4h8", c: "italia", d: "Quanti gradini ha la scalinata di Santa Maria del Monte a Caltagirone, decorata con le maioliche?", r: 142, m: 1000, u: "gradini", x: "Il 24 e 25 luglio la illuminano circa 4.000 lumini a olio; la scala è lunga circa 130 metri." },
  // https://www.italia.it/it/sicilia/chiesa-di-s-maria-del-monte · https://en.wikipedia.org/wiki/Staircase_of_Santa_Maria_del_Monte
  { id: "uyxx1o", c: "italia", d: "Quante colonne ha il grande tempio dorico di Segesta, in Sicilia, rimasto incompiuto?", r: 36, m: 300, u: "colonne", x: "Non fu mai finito: dentro non c'è nemmeno la cella." },
  // https://travel.thewom.it/italia/sicilia/tempio-di-segesta.html · https://www.italia.it/it/sicilia/calatafimi/luoghi-della-cultura/parco-archeologico-di-segesta
  { id: "kli0lh", c: "italia", d: "Quanti baluardi (bastioni) ha la cinta di mura rinascimentali di Lucca?", r: 11, m: 50, u: "baluardi", x: "Le mura sono lunghe circa 4,2 km e in cima ci sono viali alberati." },
  // https://www.visittuscany.com/it/attrazioni/le-mura-di-lucca/ · https://en.wikipedia.org/wiki/Walls_of_Lucca
  { id: "1rqyxex", c: "record", d: "Quante stanze ha in tutto Buckingham Palace, la residenza reale di Londra, bagni e uffici compresi?", r: 775, m: 10000, u: "stanze", x: "Di queste, 78 sono bagni, 92 uffici e 188 camere per il personale." },
  // https://www.royal.uk/royal-residences-buckingham-palace · https://en.wikipedia.org/wiki/Buckingham_Palace
  { id: "rfb82m", c: "storia", d: "In quanti giorni, secondo l'iscrizione sul monumento, doveva essere finita la Piramide Cestia di Roma?", r: 330, m: 2500, u: "giorni", x: "Lo dice la sua iscrizione in latino: «diebus CCCXXX». La piramide è alta più di 36 metri." },
  // https://turismoroma.it/en/places/pyramid-caius-cestius · https://it.wikipedia.org/wiki/Piramide_Cestia
  { id: "jqxmqb", c: "arte", d: "Quanti centimetri è alta la Maestà di Ognissanti di Giotto, il grande dipinto su tavola agli Uffizi?", r: 325, m: 5000, u: "centimetri", x: "È larga 204 centimetri: una tavola alta più di tre metri." },
  // https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-and-saints-ognissanti-maesta · https://en.wikipedia.org/wiki/Ognissanti_Madonna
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
  { id: "16wqk35", c: "italia", d: "Quanti metri è alto il salto della Cascata del Toce, in Piemonte?", r: 143, m: 1500, u: "metri", x: "Si vede in piena solo d'estate, da giugno a settembre: nel resto dell'anno l'acqua serve per produrre elettricità." },
  // https://it.wikipedia.org/wiki/Cascata_del_Toce · https://www.italia.it/it/piemonte/verbania/cascata-del-toce
  { id: "qjacrp", c: "natura", d: "Quanti giorni deve covare una gallina un uovo fecondato prima che si schiuda il pulcino?", r: 21, m: 400, u: "giorni", x: "Per un'anatra servono 28 giorni, per una quaglia 17-18." },
  // https://extension.umd.edu/resource/hatching-eggs-home-fs-1114 · https://lancaster.unl.edu/4h/embryology/candling
  { id: "jh12nx", c: "natura", d: "Quanti denti ha in bocca un coniglio adulto?", r: 28, m: 200, u: "denti", x: "I loro denti non smettono mai di crescere, per questo i conigli rosicchiano sempre." },
  // https://rabbit.org/?p=3484 · https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/how-to-check-your-rabbits-teeth
  { id: "2c5v2y", c: "corpo", d: "Quante paia di nervi escono direttamente dal cervello di una persona (i nervi cranici)?", r: 12, m: 300, u: "paia", x: "Il primo è quello dell’olfatto, il secondo quello della vista." },
  // https://medlineplus.gov/ency/imagepages/20013.htm · https://en.wikipedia.org/wiki/Cranial_nerves
  { id: "7bkj4z", c: "natura", d: "Quanti occhi ha in tutto un'ape mellifera, contando anche quelli piccolini sopra la testa?", r: 5, m: 25, u: "occhi", x: "Due sono grandi ai lati, tre piccoli in cima alla testa che sentono la luce." },
  // https://www.iflscience.com/how-many-eyes-do-bees-have-76910 · https://pmc.ncbi.nlm.nih.gov/articles/PMC3928595
  { id: "1iy7a6y", c: "italia", d: "Da quanti sistemi montuosi separati è formato il sito UNESCO delle Dolomiti?", r: 9, m: 100, u: "sistemi", x: "L'UNESCO le ha riconosciute nel 2009; sono divise da valli e fiumi." },
  // https://www.provincia.tn.it/en/News/Insights/The-Dolomites-a-World-Heritage-Site · https://www.dolomiti.it/en/passes-and-mountains/dolomites-unesco-world-heritage
  { id: "1cc7s9x", c: "cibo", d: "Quanti chili pesava l'arancino gigante da record Guinness fatto a Messina nel 2023? (arrotonda al chilo)", r: 56, m: 1000, u: "chili", x: "Era alto 60 cm e largo 55 cm, ed è stato fatto in piazza Duomo." },
  // https://www.guinnessworldrecords.com/news/commercial/2023/11/worlds-largest-arancino-fed-hundreds-of-people-after-being-unveiled-in-italy-761240 · https://www.balarm.it/news/in-sicilia-c-e-l-arancino-piu-grande-al-mondo-il-nuovo-record-supera-i-56-chili-di-bonta-139766
  { id: "60tz5b", c: "cibo", d: "Quanti chili deve pesare al minimo una forma di Grana Padano DOP?", r: 24, m: 250, u: "chili", x: "Il peso massimo permesso è 40 chili." },
  // https://www.granapadano.it/it-it/larte-del-saper-fare/il-prodotto-iconico/le-caratteristiche-di-grana-padano/ · https://it.wikipedia.org/wiki/Grana_Padano
  { id: "12wj2tv", c: "cibo", d: "Quanti grammi di Parmigiano Reggiano nel ripieno del tortellino depositato a Bologna (per circa 1.000 tortellini)?", r: 450, m: 10000, u: "grammi", x: "Con 300 g ciascuno di lombo di maiale, prosciutto crudo e mortadella." },
  // https://www.bolognawelcome.com/home/vivi/food-drink/tradizione-culinaria/le-ricette-tradizionali/tortellini-in-brodo · https://www.ilrestodelcarlino.it/bologna/cronaca/tortellini-vera-ricetta-28454b7e
  { id: "npx6jd", c: "arte", d: "Quanti bassorilievi decorano la Fontana Maggiore di Perugia, costruita nel Duecento?", r: 50, m: 250, u: "bassorilievi", x: "Oltre ai bassorilievi la fontana ha 24 statue." },
  // https://www.comune.perugia.it/?p=2716 · https://museionline.info/perugia-musei-e-monumenti/fontana-maggiore-perugia
  { id: "1dy3ii5", c: "arte", d: "Quanti palchi, compresi quelli di proscenio, prevedeva il progetto originale del Teatro San Carlo di Napoli?", r: 184, m: 1000, u: "palchi", x: "Erano disposti in sei ordini, più un grande palco reale." },
  // https://cultura.gov.it/luogo/teatro-san-carlo · https://en.wikipedia.org/wiki/Teatro_di_San_Carlo
  { id: "12vmxmb", c: "italia", d: "Quanti metri è lungo il Ponte di Rialto, a Venezia, da una riva all'altra del Canal Grande?", r: 48, m: 2000, u: "metri", x: "È largo 22 metri e ha tre passaggi: quello centrale è pieno di botteghe." },
  // https://www.italia.it/it/veneto/venezia/ponte-di-rialto · https://travel.thewom.it/italia/veneto/venezia/ponte-rialto.html
  { id: "c5nsbo", c: "arte", d: "Quanti metri misura il diametro massimo del Teatro antico di Taormina?", r: 109, m: 2000, u: "metri", x: "La cavea è divisa in nove settori." },
  // https://www.balarm.it/luoghi/teatro-antico-di-taormina-taormina-1870 · https://www.museionline.info/sicilia-musei-monumenti/teatro-antico-di-taormina
  { id: "bbn87v", c: "storia", d: "Quanti ordini di gradini aveva in origine la cavea del Teatro Greco di Siracusa?", r: 67, m: 500, u: "ordini", x: "Oggi ne restano solo 46." },
  // https://www.italia.it/it/sicilia/trapani/teatro-greco-di-siracusa · https://it.wikipedia.org/wiki/Teatro_greco_(Siracusa)
  { id: "6f4f49", c: "sport", d: "Quanti millimetri è largo il bersaglio delle freccette da gara, dal bordo esterno del doppio all’altro?", r: 340, m: 10000, u: "mm", x: "Tutta la tavola, con il bordo, è larga 451 mm." },
  // https://site.dartswdf.com/rules/approved-by-wdf/ · https://en.wikipedia.org/wiki/Darts
  { id: "13gzxyy", c: "sport", d: "Quanti centimetri è largo il bersaglio del tiro con l’arco olimpico, quello dei 70 metri?", r: 122, m: 1000, u: "cm", x: "Il 10 al centro è largo appena 12,2 cm." },
  // https://worldarchery.org/Target-Archery · https://en.wikipedia.org/wiki/Target_archery
  { id: "vqhhl5", c: "spettacolo", d: "Circa quante canne ha il grande organo del Duomo di Milano?", r: 15800, m: 200000, u: "canne", x: "La più alta supera i 9 metri, la più piccola misura pochi centimetri." },
  // https://www.fondazionebracco.com/wp-content/uploads/Comunicato-Stampa-15.800-note-per-il-Duomo-di-Milano.pdf · https://www.milanofree.it/tradizioni/storia/organi-storici-nelle-chiese-di-milano.html
  { id: "1xcrftg", c: "spettacolo", d: "Quante corde ha un'arpa da concerto moderna, quella a pedali che si vede in orchestra?", r: 47, m: 1000, u: "corde", x: "Ha sette pedali, uno per ogni nota: ognuno cambia tutte le corde di quella nota." },
  // https://philharmonia.co.uk/explore/instruments/harp · https://en.wikipedia.org/wiki/Pedal_harp
  { id: "1ad7wf8", c: "sport", d: "Quanti millimetri è lungo il piano di gioco di un tavolo da snooker ufficiale, misurato dentro le sponde?", r: 3569, m: 50000, u: "mm", x: "Il piano di gioco è largo 1.778 millimetri." },
  // https://wpbsa.com/wp-content/uploads/Rulebook-Website-Updated-May-2022.pdf · https://club-snooker.web.cern.ch/rules.html
  { id: "al7b3a", c: "sport", d: "Quanti centimetri è lungo un campo da tennis, da una linea di fondo all'altra?", r: 2377, m: 100000, u: "cm", x: "La rete è alta 91,4 cm al centro, dove è tenuta ferma da una fascia." },
  // https://www.itftennis.com/media/7221/2026-rules-of-tennis-english.pdf · https://en.wikipedia.org/wiki/Tennis_court
  { id: "yi5qv8", c: "sport", d: "Quanti grammi può pesare al massimo un pallone da calcio all'inizio di una partita, secondo le regole internazionali?", r: 450, m: 10000, u: "grammi", x: "Il minimo è 410 g. La circonferenza deve stare tra 68 e 70 cm." },
  // https://www.theifab.com/laws/chapter/22/section/32 · https://www.thefa.com/football-rules-governance/lawsandrules/laws/football-11-11/law-2---the-ball
  { id: "148z49u", c: "sport", d: "Quanti centimetri è lungo il tavolo da ping pong da gara?", r: 274, m: 10000, u: "cm", x: "È largo 152,5 cm e il piano sta a 76 cm da terra." },
  // https://tabletennisengland.co.uk/content/uploads/2024/07/Laws-2023-24-July-24.pdf · https://dlgsc.wa.gov.au/sport-and-recreation/sports-dimensions-guide/table-tennis
  { id: "1ns4wd5", c: "spettacolo", d: "Quanti territori ci sono sulla mappa del mondo del gioco da tavolo Risiko (Risk) classico?", r: 42, m: 1000, u: "territori", x: "Sono divisi in sei continenti, e il mazzo ha una carta per ogni territorio." },
  // https://consumercare.hasbro.com/api/download/B7404_en-us · https://en.wikipedia.org/wiki/Risk_(game)
  { id: "qg0zxn", c: "spettacolo", d: "Quanti blocchi di legno ci sono nella torre del Jenga classico?", r: 54, m: 250, u: "blocchi", x: "Si montano in 18 piani da tre blocchi ciascuno." },
  // https://consumercare.hasbro.com/en-ca/product/classic-jenga/2622533E-5056-9047-F5C4-A77AA2A86686 · https://en.wikipedia.org/wiki/Jenga
  { id: "13asmuq", c: "sport", d: "Quanti metri è lungo un campo da basket secondo le regole della FIBA, usate alle Olimpiadi?", r: 28, m: 500, u: "metri", x: "È largo 15 metri. Tutto misurato dall'interno delle linee." },
  // https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2024-v10.pdf · https://en.wikipedia.org/wiki/Basketball_court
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
  { id: "173i9n6", c: "arte", d: "Quanti anni, circa, ci mise Richard Wagner a comporre il suo ciclo dell'Anello?", r: 26, m: 500, u: "anni", x: "Tutto il ciclo, ascoltato per intero, dura circa 15 ore." },
  // https://en.wikipedia.org/wiki/Der_Ring_des_Nibelungen · https://www.rbo.org.uk/creative-spotlight-richard-wagner
  { id: "1621qz0", c: "arte", d: "Quante stampe contiene la serie «Trentasei vedute del monte Fuji» di Hokusai, quella con la Grande Onda?", r: 46, m: 500, u: "stampe", x: "Dopo il grande successo ne furono aggiunte altre dieci, ma il titolo restò lo stesso." },
  // https://en.wikipedia.org/wiki/Thirty-six_Views_of_Mount_Fuji · https://www.ebsco.com/research-starters/history/thirty-six-views-mount-fuji
  { id: "ks2n67", c: "arte", d: "Quante tele formano la serie delle lattine di zuppa Campbell's, dipinta da Andy Warhol nel 1962?", r: 32, m: 1000, u: "tele", x: "Ognuna mostra un gusto diverso, tanti quanti ne vendeva allora l'azienda." },
  // https://en.wikipedia.org/wiki/Campbell%27s_Soup_Cans · https://origins.osu.edu/index.php/milestones/november-2012-andy-warhol-s-campbell-s-soup-cans-1962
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
  { id: "ojsqfj", c: "storia", d: "Quanti giorni impiegava una lettera a viaggiare dal Missouri alla California con i cavalieri del Pony Express, nel 1860?", r: 10, m: 300, u: "giorni", x: "Spedire mezza oncia di posta costava all'inizio 5 dollari: una fortuna per l'epoca." },
  // https://en.wikipedia.org/wiki/Pony_Express · https://www.nps.gov/poex/learn/historyculture/index.htm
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
  { id: "zlza6x", c: "storia", d: "Quanti giorni durò il viaggio della Mayflower da Plymouth a Cape Cod, nel 1620?", r: 66, m: 400, u: "giorni", x: "Viaggiavano 102 passeggeri, più un equipaggio di circa 30 persone." },
  // https://en.wikipedia.org/wiki/Mayflower · https://www.pilgrimhall.org/the-voyage-of-the-mayflower-speedwell/
  { id: "lwldyi", c: "storia", d: "Quanti giorni ci volevano, circa, per la mummificazione completa di un antico egizio?", r: 70, m: 500, u: "giorni", x: "Per 40 di quei giorni il corpo restava coperto di natron, un sale che lo asciugava." },
  // https://australian.museum/how-were-ancient-egyptians-mummified · https://www.sydney.edu.au/museum/education/learning-resources/mummification.html
  { id: "63r2jw", c: "storia", d: "Quanti soldati di terracotta, circa, si pensa siano sepolti vicino alla tomba del primo imperatore cinese?", r: 8000, m: 100000, u: "soldati", x: "Ne è stata scavata solo una parte: gli archeologi pensano che esistano altre fosse." },
  // https://en.wikipedia.org/wiki/Terracotta_Army · https://www.nationalgeographic.com/history/history-magazine/article/china-terra-cotta-warriors-made-by-army-artisans
  { id: "1anvro3", c: "storia", d: "Quanti bagnanti, secondo un antico storico, potevano sedersi insieme nelle terme di Caracalla a Roma?", r: 1600, m: 10000, u: "bagnanti", x: "In un'intera giornata si stima che ne passassero tra 6.000 e 8.000." },
  // https://en.wikipedia.org/wiki/Baths_of_Caracalla · https://penelope.uchicago.edu/~grout/encyclopaedia_romana/romanurbs/bathscaracalla.html
  { id: "o1pqjy", c: "storia", d: "Quanti anni durò la guerra dei Cent'anni, dal 1337 alla sua fine?", r: 116, m: 500, u: "anni", x: "Non si combatté di continuo: ci furono lunghe pause e tregue." },
  // https://en.wikipedia.org/wiki/Hundred_Years%27_War · https://www.worldatlas.com/articles/how-long-was-the-hundred-years-war.html
  { id: "1taanfo", c: "storia", d: "Per quanti giorni, circa, durarono le feste per l'inaugurazione del Colosseo, nell'80 d.C.?", r: 100, m: 1000, u: "giorni", x: "Il poeta Marziale le raccontò in versi: è la testimonianza più completa che abbiamo." },
  // https://en.wikipedia.org/wiki/Inaugural_games_of_the_Colosseum · https://colosseo.it/en/?p=1886
  { id: "mwkddj", c: "storia", d: "Quante Bibbie di Gutenberg, tra le circa 180 stampate, esistono ancora almeno in gran parte?", r: 49, m: 200, u: "Bibbie", x: "Fu stampata a Magonza intorno al 1455: le copie complete oggi sono solo 21." },
  // https://en.wikipedia.org/wiki/Gutenberg_Bible · https://www.loc.gov/exhibits/bibles/interactives/gutenberg/index.html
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
  { id: "iyade0", c: "storia", d: "Quanti anni ci vollero per costruire il Colosso di Rodi, la gigantesca statua del dio Sole?", r: 12, m: 400, u: "anni", x: "Restò in piedi poco più di cinquant'anni, poi cadde per un terremoto." },
  // https://en.wikipedia.org/wiki/Colossus_of_Rhodes · https://www.nationalgeographic.com/history/history-magazine/article/colossus-of-rhodes-ancient-greece-statue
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
  { id: "dvaau8", c: "spettacolo", d: "Quante soluzioni possibili del delitto ci sono all'inizio di una partita a Cluedo?", r: 324, m: 2500, u: "soluzioni", x: "In ogni partita la busta nasconde un sospettato, un'arma e una stanza." },
  // https://en.wikipedia.org/wiki/Cluedo · https://cluedofan.com/faq.htm
  { id: "ewfcwn", c: "spettacolo", d: "Quanti premi Oscar ha ricevuto in tutto Walt Disney, compresi quelli onorari?", r: 26, m: 500, u: "Oscar", x: "Nessuno ne ha vinti più di lui, ed è stato candidato ben 59 volte." },
  // https://en.wikipedia.org/wiki/Walt_Disney · https://www.cbsnews.com/news/who-has-the-most-oscars
  { id: "hozyru", c: "spettacolo", d: "Quanti suoni diversi ha registrato il sound designer per dare vita a WALL-E?", r: 2500, m: 7500, u: "suoni", x: "Sono il doppio di quelli che servono in media a un film di Star Wars." },
  // https://en.wikipedia.org/wiki/WALL-E · https://theweek.com/articles/474500/brave-pixars-other-incredibly-detailoriented-movies-by-numbers
  { id: "1ssr6l4", c: "spettacolo", d: "Quanti peli, circa, ha la giraffa del film Disney «Zootropolis»?", r: 9000000, m: 100000000, u: "peli", x: "Un topolino dello stesso film ne ha 480.000." },
  // https://en.wikipedia.org/wiki/Zootopia · https://gizmodo.com/one-animal-in-zootopia-has-more-individual-hairs-than-e-1761542252
  { id: "1qs9w53", c: "spettacolo", d: "Quante volte Pavarotti fu richiamato in scena dagli applausi a Berlino nel 1988, dopo «L'elisir d'amore»?", r: 165, m: 3000, u: "chiamate", x: "Gli applausi durarono 1 ora e 7 minuti." },
  // https://www.guinnessworldrecords.com/world-records/69661-most-curtain-calls · https://en.wikipedia.org/wiki/Luciano_Pavarotti
  { id: "1l9daer", c: "spettacolo", d: "Quante canzoni gareggiarono nel primo Festival di Sanremo, nel 1951?", r: 20, m: 1000, u: "canzoni", x: "Le cantavano solo tre interpreti: Nilla Pizzi, Achille Togliani e il Duo Fasano." },
  // https://en.wikipedia.org/wiki/Sanremo_Music_Festival · https://www.ilpost.it/2021/01/29/primo-festival-sanremo-1951/
  { id: "14ijgc6", c: "italia", d: "Quanti obelischi antichi ci sono a Roma?", r: 13, m: 400, u: "obelischi", x: "Otto sono egizi e cinque furono costruiti dai Romani." },
  // https://en.wikipedia.org/wiki/Obelisks_in_Rome · https://turismoroma.it/it/node/61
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
  { id: "1abvxuk", c: "spazio", d: "A quanti anni luce da noi si trova, circa, la galassia di Andromeda, la più vicina delle grandi?", r: 2500000, m: 25000000, u: "anni luce", x: "Ha circa mille miliardi di stelle." },
  // https://en.wikipedia.org/wiki/Andromeda_Galaxy · https://science.nasa.gov/universe/galaxies/andromeda/
  { id: "uk8f07", c: "scienza", d: "Quanti prototipi costruì James Dyson in cinque anni prima di arrivare al suo primo aspirapolvere senza sacco?", r: 5127, m: 50000, u: "prototipi", x: "Il primo modello, il G-Force, uscì nel 1983." },
  // https://en.wikipedia.org/wiki/James_Dyson · https://en.ara.cat/business/more-than-5-000-prototypes-the-price-dyson-paid-to-create-the-bagless-vacuum-cleaner_1_5595613.html
  { id: "1cxqdb7", c: "scienza", d: "Quante cifre di pi greco ha recitato a memoria, bendato, Rajveer Meena nel 2015, record Guinness?", r: 70000, m: 500000, u: "cifre", x: "Per recitarle ci mise 9 ore e 27 minuti." },
  // http://www.guinnessworldrecords.com/world-records/most-pi-places-memorised · https://en.wikipedia.org/wiki/Piphilology
  { id: "8sh5za", c: "spazio", d: "Quanti giorni di fila restò nello spazio, sulla stazione Mir, Valeri Polyakov nel 1994-95, il record di sempre?", r: 437, m: 2500, u: "giorni", x: "Restò a bordo oltre 14 mesi, dall'8 gennaio 1994 al 22 marzo 1995." },
  // https://en.wikipedia.org/wiki/Valeri_Polyakov · https://www.esa.int/ESA_Multimedia/Images/2020/02/ESA_human_spaceflight_statistics
  { id: "12568p1", c: "spazio", d: "Quanti chili di rocce, sabbia e polvere lunari portarono sulla Terra, in tutto, le missioni Apollo?", r: 382, m: 2500, u: "chili", x: "Sono circa 2.200 campioni, presi in sei posti diversi della Luna." },
  // https://en.wikipedia.org/wiki/Apollo_program · https://curator.jsc.nasa.gov/lunar/
  { id: "3qepf1", c: "corpo", d: "Quanti bicchieri ha tenuto in equilibrio su un bastoncino tenuto in bocca David Rush nel 2021, record Guinness?", r: 19, m: 75, u: "bicchieri", x: "Dovevano restare in piedi per più di 10 secondi." },
  // https://www.guinnessworldrecords.com/world-records/529541-most-glasses-balanced-on-a-stick-held-in-the-mouth · https://www.upi.com/Odd_News/2021/08/02/Guinness-World-Records-David-Rush-most-glasses-balanced-wooden-stick-mouth/8831627922824/
  { id: "1pncavy", c: "spettacolo", d: "Quante case di plastica ci sono nella scatola di Monopoly? Se finiscono, nessuno può più costruire.", r: 32, m: 250, u: "case", x: "Ci sono anche 12 alberghi." },
  // https://en.wikipedia.org/wiki/Monopoly_(game) · https://instructions.hasbro.com/en-us/instruction/monopoly-board-game-classic-game-with-storage-tray-and-larger-tokens-family-games-8
  { id: "1fxfhbo", c: "spettacolo", d: "Quanti puntini, compresi i quattro grandi, deve mangiare Pac-Man per ripulire un labirinto?", r: 244, m: 2500, u: "puntini", x: "I puntini piccoli valgono 10 punti l'uno, i quattro grandi 50 ciascuno." },
  // https://www.gamedeveloper.com/design/the-pac-man-dossier · https://perfectpacman.com/?p=19
  { id: "wzdsg5", c: "spettacolo", d: "In quanti modi si possono scegliere 5 carte da un mazzo francese da 52, come a poker?", r: 2598960, m: 30000000, u: "mani", x: "Se non contano i semi, le mani davvero diverse per il poker sono solo 7.462." },
  // https://en.wikipedia.org/wiki/Poker_probability · https://mathworld.wolfram.com/Poker.html
  { id: "1dli2fx", c: "spettacolo", d: "Quante posizioni diverse possono comparire sulla scacchiera dopo che bianco e nero hanno mosso una volta a testa?", r: 400, m: 7500, u: "posizioni", x: "Il bianco ha 20 prime mosse possibili e il nero ha 20 risposte a ognuna." },
  // https://en.wikipedia.org/wiki/Shannon_number · https://www.chessprogramming.org/Perft_Results
  { id: "1v7zcpr", c: "spettacolo", d: "Quante cifre devono essere già scritte, come minimo, in una griglia di Sudoku perché abbia una sola soluzione?", r: 17, m: 50, u: "cifre", x: "Nel 2012 un matematico dell'University College Dublin mostrò che con 16 non si può: servirono 700 milioni di ore di calcolo." },
  // https://en.wikipedia.org/wiki/Mathematics_of_Sudoku · https://www.scientificamerican.com/article/mathematician-claims-breakthrough/
  { id: "tggetm", c: "arte", d: "Quante volte, di fila, il tamburo suona lo stesso identico ritmo nel «Boléro» di Ravel?", r: 169, m: 1000, u: "volte", x: "Il pezzo dura circa un quarto d'ora e cresce piano piano, senza mai cambiare ritmo." },
  // https://en.wikipedia.org/wiki/Bol%C3%A9ro · https://www.tucsonsymphony.org/program-notes/ravel/bolero/
  { id: "1xu6e25", c: "spettacolo", d: "Quante mosse, al massimo, bastano per rimettere in ordine un cubo di Rubik, da qualunque disordine parta?", r: 20, m: 1000, u: "mosse", x: "Il risultato è del 2010 e si è trovato con molti computer: per anni nessuno lo sapeva." },
  // https://en.wikipedia.org/wiki/Optimal_solutions_for_the_Rubik%27s_Cube · https://www.cube20.org/
  { id: "1tgmutl", c: "arte", d: "Quante donne conquistate da Don Giovanni elenca Leporello nell'aria del catalogo, nell'opera di Mozart?", r: 2065, m: 75000, u: "donne", x: "Solo in Spagna ne conta 1.003." },
  // https://en.wikipedia.org/wiki/Don_Giovanni · https://interlude.hk/little-list-don-giovanni-great-lover/
  { id: "1kfwgk5", c: "arte", d: "Quanti «Do» acuti pieni cantò Pavarotti in una sola aria della «Figlia del reggimento»?", r: 9, m: 400, u: "Do acuti", x: "Dopo la serata al Metropolitan di New York nel 1972 lo chiamarono «il re dei Do»." },
  // https://en.wikipedia.org/wiki/Luciano_Pavarotti · https://www.classicfm.com/artists/luciano-pavarotti/pictures/pavarottis-greatest-moments-gallery-highlights/high-cs/
  { id: "1swxoqa", c: "arte", d: "Quante scatole di cose varie, lettere, foto e oggetti di ogni giorno riempì Andy Warhol per le sue «Time Capsules»?", r: 610, m: 5000, u: "scatole", x: "Le riempì dal 1974 al 1987: oggi le conserva il museo Andy Warhol di Pittsburgh." },
  // https://en.wikipedia.org/wiki/Andy_Warhol · https://warhol.org/?p=270
  { id: "capcsr", c: "arte", d: "Quanti quadri dipinse Picasso nel 1957, tra agosto e dicembre, su «Las Meninas» di Velázquez e dintorni?", r: 58, m: 400, u: "quadri", x: "Picasso li regalò al museo di Barcellona nel 1968, per tenerli sempre tutti insieme." },
  // https://en.wikipedia.org/wiki/Las_Meninas · https://museupicassobcn.cat/en/whats-on/news/why-and-how-new-presentation-las-meninas
  { id: "dp9r32", c: "arte", d: "Quante versioni dell'«Urlo» dipinse e disegnò Edvard Munch, tra quadri e pastelli (senza contare le stampe)?", r: 4, m: 50, u: "versioni", x: "Due versioni sono al museo Munch di Oslo, una al museo nazionale e una è di un privato." },
  // https://en.wikipedia.org/wiki/The_Scream · https://munch.no/en/The-Scream/
  { id: "9zemjj", c: "arte", d: "Quante volte Elvis Presley rifece la canzone «Hound Dog» in studio nel 1956, finché non fu contento?", r: 31, m: 200, u: "registrazioni", x: "Alla fine scelse la numero 28 e disse: «Questa è quella giusta»." },
  // https://en.wikipedia.org/wiki/Hound_Dog_(song) · https://elvispresleymusic.com.au/pictures/1956-july-2.html
  { id: "1v0q44u", c: "arte", d: "Quante sedute di posa, secondo il suo amico mercante Vollard, pretese Cézanne per fargli il ritratto del 1899?", r: 115, m: 400, u: "sedute", x: "Il ritratto restò incompiuto: sulla mano si vedono ancora due piccoli pezzi di tela nuda." },
  // https://en.wikipedia.org/wiki/Portrait_of_Ambroise_Vollard_(C%C3%A9zanne) · https://nationalartsprogram.org/node/22522
  { id: "d96g1x", c: "storia", d: "Quanti marinai tornarono in Spagna a bordo della Victoria, l'unica nave a finire il primo giro del mondo di Magellano?", r: 18, m: 150, u: "marinai", x: "A bordo c'era anche il cronista Pigafetta, che raccontò il viaggio." },
  // https://en.wikipedia.org/wiki/Magellan%E2%80%93Elcano_circumnavigation · https://www.nationalgeographic.com/history/history-magazine/article/240-men-started-magellan-voyage-around-world-only-18-finished-it
  { id: "7lfe0u", c: "storia", d: "Quanti brevetti, in tutto il mondo, aveva ottenuto Alfred Nobel, l'inventore della dinamite, quando morì?", r: 355, m: 10000, u: "brevetti", x: "Con i suoi soldi nacquero i premi Nobel, che portano il suo nome." },
  // https://en.wikipedia.org/wiki/Alfred_Nobel · https://lex.dk/Alfred_Nobel
  { id: "wqcrnb", c: "storia", d: "Quanti anni, circa, è durata la Repubblica di Venezia, la «Serenissima», dalla nascita tradizionale alla fine?", r: 1100, m: 3000, u: "anni", x: "Finì nel 1797: l'ultimo doge, Ludovico Manin, lasciò il posto dopo l'arrivo di Napoleone." },
  // https://en.wikipedia.org/wiki/Doge_of_Venice · https://www.reidsitaly.com/destinations/veneto/venice/sights/doge.html
  { id: "1rwv4de", c: "storia", d: "Quanti figli ebbe in tutto la regina Vittoria con il principe Alberto?", r: 9, m: 100, u: "figli", x: "I suoi figli si sposarono in famiglie reali e nobili di tutta Europa." },
  // https://en.wikipedia.org/wiki/Queen_Victoria · https://www.royal.uk/queen-victoria
  { id: "pxm3lr", c: "storia", d: "Quanti corgi, come minimo, ha avuto in vita la regina Elisabetta II, dal 1952 fino alla morte?", r: 30, m: 150, u: "corgi", x: "Il primo, Susan, le fu regalato per i suoi 18 anni, nel 1944." },
  // https://en.wikipedia.org/wiki/Royal_corgis · https://www.countryfile.com/people/royals/queen-elizabeth-and-corgis-gallery
  { id: "1yc54kk", c: "storia", d: "Quanti anni compiuti aveva Luigi XIV di Francia, il «Re Sole», quando diventò re alla morte di suo padre?", r: 4, m: 200, u: "anni", x: "Fu dichiarato maggiorenne solo nel 1651, quando di anni ne aveva 13." },
  // https://en.wikipedia.org/wiki/Louis_XIV · https://www.chateauversailles.fr/decouvrir/histoire/grands-personnages/louis-xiv
  { id: "e5vx16", c: "storia", d: "Quanti elefanti sfilarono sul ponte di Brooklyn nel 1884, con il circo di Barnum?", r: 21, m: 1000, u: "elefanti", x: "Barnum voleva dimostrare che il ponte, aperto l'anno prima, era solido." },
  // https://en.wikipedia.org/wiki/Brooklyn_Bridge · https://laughingsquid.com/21-elephants-tested-brooklyn-bridge/
  { id: "axcyqz", c: "storia", d: "Per quanti anni, in origine, la Torre Eiffel doveva restare in piedi prima di essere smontata?", r: 20, m: 400, u: "anni", x: "Si salvò perché serviva per la radiotelegrafia: diventò troppo utile." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://artsandculture.google.com/story/8-things-you-never-knew-about-the-eiffel-tower/1wUh9aeRGfNFJQ
  { id: "1b0uy6d", c: "storia", d: "Quanti anni ci vollero per scolpire i quattro grandi volti sul Monte Rushmore, nel Sud Dakota?", r: 14, m: 100, u: "anni", x: "Ci lavorarono quasi 400 persone, uomini e donne." },
  // https://en.wikipedia.org/wiki/Mount_Rushmore · https://www.nps.gov/moru/learn/historyculture/the-workers.htm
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
  { id: "tj7cqo", c: "scienza", d: "Quanti lati aveva il poligono più grande che Archimede usò per avvicinarsi al valore del pi greco?", r: 96, m: 1500, u: "lati", x: "Partì da un esagono e raddoppiò i lati a ogni passo: 12, 24, 48." },
  // https://en.wikipedia.org/wiki/Approximations_of_%CF%80 · https://www.pbs.org/wgbh/nova/physics/approximating-pi.html
  { id: "1k2m3bx", c: "scienza", d: "Quanti minuti durò il primo volo libero di esseri umani in mongolfiera, sopra Parigi nel 1783?", r: 25, m: 400, u: "minuti", x: "A bordo c'erano due uomini: Pilâtre de Rozier e il marchese d'Arlandes." },
  // https://en.wikipedia.org/wiki/Montgolfier_brothers · https://www.sciencehistory.org/discover/media/magazine/articles/27-2-artificial-clouds-and-inflammable-air.aspx?page=1
  { id: "93x4su", c: "scienza", d: "Quanti anni aveva Frank Epperson quando inventò per caso il ghiacciolo, lasciando fuori una bibita una notte d'inverno?", r: 11, m: 200, u: "anni", x: "Lo brevettò nel 1923, da adulto." },
  // https://en.wikipedia.org/wiki/Ice_pop · https://lemelson.mit.edu/resources/frank-epperson
  { id: "ugblp2", c: "scienza", d: "In una stanza, quante persone servono perché sia più probabile che due di loro compiano gli anni lo stesso giorno?", r: 23, m: 400, u: "persone", x: "Con 70 persone la probabilità che due compiano gli anni insieme sale al 99,9%." },
  // https://en.wikipedia.org/wiki/Birthday_problem · https://math.hmc.edu/funfacts/?p=206
  { id: "1kawsf7", c: "natura", d: "Quante vertebre ha nel collo una giraffa, il collo più lungo di tutti?", r: 7, m: 75, u: "vertebre", x: "Quante ne ha una persona: ogni osso della giraffa è però enorme." },
  // https://en.wikipedia.org/wiki/Cervical_vertebrae · https://www.nationalgeographic.com/science/article/how-giraffes-became-winners-by-a-neck
  { id: "1dnq4m5", c: "spettacolo", d: "Qual è il punteggio massimo possibile in una partita al Pac-Man originale da sala giochi?", r: 3333360, m: 50000000, u: "punti", x: "Per arrivarci bisogna finire 255 labirinti senza sbagliare e poi sfruttare quello «rotto», il 256." },
  // https://en.wikipedia.org/wiki/Pac-Man · http://www.guinnessworldrecords.com/world-records/first-highest-score-for-pac-man
  { id: "1u7t2tx", c: "spettacolo", d: "Quante caselle ha il percorso a spirale del classico Gioco dell'oca?", r: 63, m: 200, u: "caselle", x: "Il 63 era considerato un numero speciale; le prime tavole stampate in Italia sono del Cinquecento." },
  // https://it.wikipedia.org/wiki/Gioco_dell%27oca · https://www.magd.cam.ac.uk/library-news/game-goose
  { id: "6rcxq8", c: "spettacolo", d: "Quanti livelli in tutto ha il primo Super Mario Bros. del 1985, dal mondo 1-1 fino a Bowser?", r: 32, m: 750, u: "livelli", x: "Sono otto mondi da quattro livelli: l'ultimo di ogni mondo si svolge in un castello." },
  // https://en.wikipedia.org/wiki/Super_Mario_Bros. · https://www.mariowiki.com/Super_Mario_Bros.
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
  { id: "mi3ee3", c: "arte", d: "Quanti romanzi gialli ha scritto Agatha Christie in tutta la sua carriera?", r: 66, m: 1500, u: "romanzi", x: "Ha scritto anche 14 raccolte di racconti e la commedia teatrale «La trappola per topi»." },
  // https://en.wikipedia.org/wiki/Agatha_Christie · https://www.hachette.com.au/agatha-christie-ltd
  { id: "13d8o62", c: "scienza", d: "Quanti chili d'acqua pesa, circa, una nuvola cumulo grande come un cubo di un chilometro per lato?", r: 500000, m: 5000000, u: "chili", x: "Resta in aria perché le gocce sono minuscole e leggerissime, sostenute dall'aria che sale." },
  // https://www.usgs.gov/water-science-school/science/how-much-does-a-cloud-weigh · https://www.globe.gov/explore-science/scientists-blog/archived-posts/sciblog/index.html_p=121.html
  { id: "1k9174o", c: "storia", d: "Per quanti anni regnò il faraone Ramses II, uno dei regni più lunghi dell'antico Egitto?", r: 66, m: 100, u: "anni", x: "Al suo regno si aggiungono anche 74 giorni; fece costruire templi giganti come quello di Abu Simbel." },
  // https://en.wikipedia.org/wiki/Ramesses_II · https://www.nationalgeographic.com/culture/article/ramses-ii
  { id: "s5mimv", c: "storia", d: "Quanti figli ebbe in tutto, con le sue due mogli, Josiah Franklin, il padre di Benjamin Franklin?", r: 17, m: 75, u: "figli", x: "Benjamin era il quindicesimo figlio e il più giovane dei maschi." },
  // https://en.wikipedia.org/wiki/Josiah_Franklin · https://fi.edu/benjamin-franklin-faq
  { id: "12sq48n", c: "arte", d: "Quanti dipinti di Ninfee (Nymphéas) ha fatto Claude Monet nel suo giardino di Giverny, circa?", r: 250, m: 5000, u: "dipinti", x: "Le grandi tele delle Ninfee sono esposte a Parigi, al museo dell'Orangerie." },
  // https://en.wikipedia.org/wiki/Water_Lilies · https://www.thecollector.com/gallery/monet-water-lilies/
  { id: "jysvk0", c: "corpo", d: "Quanti watt di potenza consuma, circa, il cervello umano? Come una piccola lampadina.", r: 20, m: 300, u: "watt", x: "Pesa il 2% del corpo ma usa circa un quinto dell'energia che consumiamo." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC2816633 · https://www.scientificamerican.com/article/could-brain-inspired-computers-run-on-the-same-amount-of-power-as-a-human-brain/
  { id: "11809a6", c: "scienza", d: "Quanti anni passarono tra la colla debole di Spencer Silver (1968) e il lancio dei Post-it in tutti gli USA?", r: 12, m: 200, u: "anni", x: "Silver cercava una colla fortissima e ne trovò una che si stacca facilmente." },
  // https://en.wikipedia.org/wiki/Post-it_note · https://lemelson.mit.edu/resources/art-fry-spencer-silver
  { id: "jxv6on", c: "corpo", d: "Quanti peli (follicoli) ha in tutto il corpo di una persona, circa?", r: 5000000, m: 40000000, u: "peli", x: "I follicoli si formano già prima della nascita, quando il corpo è ancora quello di un feto." },
  // https://my.clevelandclinic.org/health/body/body-hair · https://healthline.com/health/how-many-hairs-on-a-human-head
  { id: "1o1dmt2", c: "arte", d: "Quanti romanzi su Maigret, il commissario con la pipa, ha scritto Georges Simenon?", r: 75, m: 750, u: "romanzi", x: "Ha scritto anche 28 racconti su Maigret, tra il 1931 e il 1972." },
  // https://en.wikipedia.org/wiki/Georges_Simenon · https://www.rte.ie/culture/2018/0222/942400-george-simenon-investigating-the-legendary-crime-author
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
  { id: "1sff8ir", c: "spazio", d: "Quanti giorni terrestri dura un anno su Mercurio, il pianeta più vicino al Sole?", r: 88, m: 750, u: "giorni", x: "Ma un giorno su Mercurio, da una alba all'altra, dura molto di più dei suoi anni." },
  // https://science.nasa.gov/mercury/facts/ · https://en.wikipedia.org/wiki/Mercury_(planet)
  { id: "1srr0zh", c: "record", d: "Quanti centimetri era alto Robert Wadlow, l'uomo più alto di cui si hanno prove sicure, misurato nel 1940?", r: 272, m: 750, u: "cm", x: "Fu misurato il 27 giugno 1940: più alto di lui non è mai stato misurato nessuno con prove sicure." },
  // https://en.wikipedia.org/wiki/Robert_Wadlow · https://www.guinnessworldrecords.com/world-records/tallest-man-ever
  { id: "o038cd", c: "spazio", d: "Quanti anni (arrotondati) passarono dal lancio della Voyager 2, nel 1977, al suo passaggio vicino a Nettuno?", r: 12, m: 50, u: "anni", x: "È ancora l'unica sonda che abbia visitato Nettuno: l'incontro fu il 25 agosto 1989." },
  // https://en.wikipedia.org/wiki/Voyager_2 · https://science.nasa.gov/mission/voyager/voyager-2/
  { id: "1drr1mj", c: "spazio", d: "Per quanti anni interi viaggiò la sonda europea Rosetta, dal lancio all'arrivo vicino alla cometa 67P?", r: 10, m: 200, u: "anni", x: "Poi mandò sulla cometa il piccolo robot Philae, il 12 novembre 2014." },
  // https://en.wikipedia.org/wiki/Rosetta_(spacecraft) · https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Rosetta_arrives_at_comet_destination
  { id: "146duo3", c: "spazio", d: "Quanti anni aveva John Glenn quando tornò nello spazio con lo Space Shuttle, nel 1998?", r: 77, m: 200, u: "anni", x: "Il suo primo volo, il primo di un americano in orbita, era stato più di 36 anni prima." },
  // https://en.wikipedia.org/wiki/John_Glenn · https://www.nasa.gov/people/john-glenn/
  { id: "1ps657l", c: "natura", d: "Quanti volt di scossa può dare al massimo l'anguilla elettrica Electrophorus voltai, la più elettrica che si conosca?", r: 860, m: 20000, u: "volt", x: "Il suo nome onora Alessandro Volta, che inventò la pila." },
  // https://en.wikipedia.org/wiki/Electric_eel · https://sciences.ucf.edu/news/?p=25194
  { id: "19hhek9", c: "natura", d: "Di quanti gradi circa può ruotare la testa un gufo, guardando da una spalla fin quasi all'altra?", r: 270, m: 1000, u: "gradi", x: "Ha gli occhi fissi nel cranio: non potendoli muovere, muove tutta la testa." },
  // https://en.wikipedia.org/wiki/Owl · https://www.nationalgeographic.com/animals/article/how-owls-twist-heads-almost-360-degrees
  { id: "9iws2l", c: "spettacolo", d: "Quante volte è andato in scena a Broadway «Il fantasma dell'opera», prima di chiudere nel 2023 dopo 35 anni?", r: 13981, m: 100000, u: "repliche", x: "Debuttò al Majestic Theatre il 26 gennaio 1988 e chiuse il 16 aprile 2023." },
  // https://en.wikipedia.org/wiki/The_Phantom_of_the_Opera_(musical) · https://playbill.com/article/reflections-on-the-final-phantom-of-the-opera-performance
  { id: "oxofez", c: "natura", d: "Quanti denti ha in bocca, circa, uno squalo bianco adulto?", r: 300, m: 4000, u: "denti", x: "Sono a punta e seghettati, e quando uno si stacca ne cresce subito un altro." },
  // https://en.wikipedia.org/wiki/Great_white_shark · https://www.nationalgeographic.com/animals/fish/facts/great-white-shark
  { id: "8vi39l", c: "record", d: "Quanti anni aveva Nadia Comăneci quando ottenne il primo 10 della storia nella ginnastica olimpica, nel 1976?", r: 14, m: 50, u: "anni", x: "Il tabellone non poteva scrivere 10,00 e mostrò 1,00: nessuno aveva previsto un punteggio perfetto." },
  // https://en.wikipedia.org/wiki/Nadia_Com%C4%83neci · https://www.history.com/this-day-in-history/nadia-comaneci-first-perfect-10-gymnastics-montreal-olympics
  { id: "1os02sn", c: "spettacolo", d: "Quanti cani labrador diversi hanno recitato la parte di Marley nel film «Io & Marley»?", r: 22, m: 150, u: "cani", x: "Il film racconta 14 anni di vita del cane, da cucciolo a vecchio: per questo ne servivano tanti." },
  // https://en.wikipedia.org/wiki/Marley_%26_Me_(film) · https://www.ajc.com/entertainment/movies/jennifer-aniston-owen-wilson-and-clyde/9seJlQoP4Q3W2lRyF3QUbP
  { id: "4p297z", c: "spazio", d: "Quanti voli ha fatto in tutto sul pianeta Marte il piccolo elicottero della NASA Ingenuity?", r: 72, m: 3000, u: "voli", x: "Ne erano previsti al massimo cinque, in 30 giorni: invece ha volato per quasi tre anni." },
  // https://en.wikipedia.org/wiki/Ingenuity_(helicopter) · https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/
  { id: "1rktahl", c: "spazio", d: "Quanti giorni durò in tutto la missione Apollo 11, dal lancio alla caduta in mare della capsula?", r: 8, m: 300, u: "giorni", x: "Gli astronauti stettero sulla Luna più di 21 ore; la passeggiata durò circa due ore e mezza." },
  // https://en.wikipedia.org/wiki/Apollo_11 · https://www.nasa.gov/mission/apollo-11/
  { id: "vofn6o", c: "spettacolo", d: "Quanti giri di fila (fouettés) fa la ballerina nel celebre assolo del Cigno Nero ne «Il lago dei cigni»?", r: 32, m: 75, u: "giri", x: "La prima a farli fu Pierina Legnani nel 1893, nel balletto «Cenerentola»." },
  // https://simple.wikipedia.org/wiki/32_fouett%C3%A9s_en_tournant · https://www.brb.org.uk/stories/exploring-ballets-hardest-moves-the-32-fouettés-from-swan-lake
  { id: "1v77jp6", c: "spazio", d: "Quante palline da golf ha colpito l'astronauta Alan Shepard sulla Luna, durante la missione Apollo 14 del 1971?", r: 2, m: 75, u: "palline", x: "La seconda, disse, andò «per miglia e miglia»: in realtà fece molta meno strada." },
  // https://en.wikipedia.org/wiki/Alan_Shepard · https://www.space.com/17465-apollo-14-facts.html
  { id: "17pxqeo", c: "natura", d: "Per quanti mesi ha vegliato le sue uova una femmina di polpo di profondità osservata dai ricercatori nel Pacifico?", r: 53, m: 150, u: "mesi", x: "Stava a circa 1.400 metri sott'acqua, a circa 3 gradi: il freddo rallenta tutto, anche lo sviluppo dei piccoli." },
  // https://en.wikipedia.org/wiki/Graneledone_boreopacifica · https://www.nationalgeographic.com/science/article/octopus-cares-for-her-eggs-for-53-months-then-dies
  { id: "3ehx5t", c: "italia", d: "Quanti anni è durato il lunghissimo restauro dell'Ultima Cena di Leonardo a Milano?", r: 21, m: 50, u: "anni", x: "Dal 1978 al 1999: un lavoro paziente, centimetro dopo centimetro, sul dipinto del refettorio." },
  // https://en.wikipedia.org/wiki/The_Last_Supper_(Leonardo) · https://www.arte.it/guida-arte/milano/itinerario/leonardo-da-vinci-e-milano-42/tappa-2
];
