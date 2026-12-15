// 🎤 Rime a ritmo — le parole (14 dic 2026). Ogni voce è una coppia che fa rima PERFETTA (dalla vocale accentata in poi),
// scritta «parola/rima»; le coppie sono separate da spazi. Parole comuni, al massimo 13 lettere, niente doppioni.
// «Insulti tra amici»: pesante, da serata tra adulti, ma SENZA insulti razzisti, contro gay e lesbiche o sulle disabilità.
// Una categoria nuova = un blocco in più qui sotto. Le coppie scritte da chi gioca («✍️ Le vostre parole») stanno sul telefono.
window.SGRimeParole = { categorie: [
  { id: "tutto", nome: "Un po' di tutto", icona: "🎲", coppie: [
    "cane/pane gatto/piatto mare/pagare sole/parole luna/fortuna notte/rotte mela/candela scuola/parola pasta/basta pesce/cresce",
    "latte/matte treno/sereno fiore/amore cuore/dolore mano/lontano strada/spada banco/stanco penna/antenna lavoro/tesoro sera/primavera",
    "neve/breve vento/momento fuoco/poco letto/petto tetto/sospetto porta/torta finestra/maestra cucina/gallina mattina/vicina bagno/guadagno",
    "panino/mattino gelato/passato caffè/perché città/verità università/libertà estate/frittate inverno/quaderno ombrello/cervello cappello/castello coltello/fratello",
    "bicchiere/cameriere forchetta/maglietta bottiglia/famiglia pomodoro/coro mondo/tondo viaggio/coraggio formaggio/vantaggio montagna/campagna lago/drago ponte/monte",
    "fiume/costume cavallo/ballo leone/padrone elefante/brillante coniglio/figlio pesca/fresca limone/stagione patata/insalata carota/ruota formica/amica",
    "farfalla/spalla foglia/voglia prato/ingrato stella/sorella cielo/gelo rotondo/secondo sabbia/rabbia sasso/passo fiamma/mamma amico/antico",
    "papà/età nonno/sonno zio/addio matita/vita gomma/somma lezione/riunione voto/ignoto ufficio/sacrificio felice/radice tappeto/segreto",
    "specchio/orecchio chiave/soave forno/giorno pennello/martello riso/viso vino/bambino mangiare/cantare dormire/capire vedere/avere sognare/ballare",
    "finire/dire scrivere/vivere nuotare/volare uccello/ruscello castagna/lavagna bello/anello attenzione/ricreazione giocare/cercare tempesta/festa dente/gente",
    "pidocchio/ginocchio piede/fede braccio/ghiaccio testa/foresta naso/caso pelle/stelle capelli/gemelli balena/catena bandiera/ringhiera"
  ].join(" ") },
  { id: "serata", nome: "Serata tra amici", icona: "🍻", coppie: [
    "festa/testa resta/molesta ballare/chiamare bere/sedere bicchiere/piacere vino/bicchierino notte/botte danza/stanza vacanza/speranza amore/dolore",
    "cuore/colore bella/stella paradiso/improvviso viso/sorriso occhiata/serata nottata/chiamata messaggio/coraggio ombrellone/canzone balcone/pantalone tradimento/sentimento",
    "appuntamento/momento gelosia/pazzia bugia/follia simpatia/allegria ragazzo/pazzo fidanzata/innamorata cena/pena mancia/pancia figuraccia/faccia vergogna/bisogna",
    "sbadiglio/giglio colazione/attenzione stazione/emozione viaggio/passaggio biglietto/cassetto costume/fiume tramonto/conto profonda/seconda bionda/rotonda tesoro/lavoro",
    "rossetto/letto foto/ignoto storia/memoria risata/giornata amici/felici nemici/radici ritorno/giorno tardi/sguardi pidocchi/ginocchi cantare/rubare",
    "sbagliare/svegliare pagare/pensare uscire/partire dormire/finire bambine/mattine stasera/chimera sera/bandiera luce/produce croce/voce sete/rete",
    "panino/bambino bello/capello specchio/orecchio sveglia/meraviglia cameriere/mestiere segreto/tappeto mare/passare luna/fortuna baciare/lasciare venerdì/lunedì",
    "qui/lì caffè/perché locale/normale cassa/passa ombrello/bello gioco/poco voglia/foglia cantina/mattina telefonata/passata ritardo/sguardo",
    "brindare/tornare rimorchiare/scappare parlare/guardare scherzare/abbracciare scrivere/vivere vedere/avere volere/potere sapere/cadere momento/vento abbraccio/ghiaccio",
    "stretta/fretta carezza/dolcezza tenerezza/bellezza pizzeria/via ingresso/successo lista/vista pista/artista"
  ].join(" ") },
  { id: "calcio", nome: "Calcio", icona: "⚽", coppie: [
    "rigore/allenatore pallone/occasione portiere/mestiere campione/stagione cartellino/vicino squadra/ladra difesa/offesa attaccante/brillante terzino/cammino campo/lampo",
    "palla/farfalla tiro/giro rete/sete fallo/cavallo bandiera/ringhiera coro/tesoro festa/testa Roma/chioma porta/torta vittoria/gloria",
    "storia/memoria scudetto/biglietto maglietta/fretta panchina/rovina tribuna/luna arena/catena finale/mondiale capitano/lontano gioco/fuoco contrasto/pasto",
    "passaggio/coraggio finta/spinta assalto/smalto parata/giornata uscita/partita punizione/azione muro/duro segnare/parare tirare/calciare passare/sbagliare",
    "fischiare/esultare lottare/saltare giocare/sognare pareggiare/attaccare cantare/tifare schierare/fermare urlare/ribaltare cambiare/marcare partire/uscire colpire/punire",
    "finire/ferire salire/ubbidire vedere/avere potere/volere cadere/sedere tenere/dovere parere/piacere espulsione/discussione decisione/reazione ammonizione/condizione",
    "direzione/prestazione emozione/stazione ovazione/passione squadrone/leone pallonata/serata scivolata/pedalata sfuriata/spallata rovesciata/calciata esperienza/pazienza violenza/resistenza",
    "differenza/presenza ripartenza/assenza destino/bambino Milano/lontano Torino/mattino Bologna/vergogna Verona/Cremona corona/persona Lazio/spazio Salerno/inverno",
    "fantasia/magia follia/allegria dischetto/affetto calciatore/dolore giocatore/valore difensore/cuore gente/presente trasferta/offerta tifoso/sposo allenamento/vento",
    "sconfitta/dritta ginocchio/pidocchio sudore/colore caldo/saldo vittorie/storie"
  ].join(" ") },
  { id: "insulti", nome: "Insulti tra amici", icona: "🔥", coppie: [
    "cazzo/pazzo stronzo/bronzo figa/riga troia/noia coglione/pallone sfigato/ubriacato mignotta/botta puttana/settimana cazzone/padrone minchione/stazione",
    "scemo/estremo idiota/nota deficiente/niente demente/gente ignorante/elefante cretino/vicino imbecille/mille bastardo/lardo tette/fette culone/cannone",
    "fica/amica testone/bestione fannullone/sbruffone mangione/ubriacone mammone/stronzone panzone/cafone buffone/limone dormiglione/leone stronzata/cazzata puttanata/cagata",
    "sfigata/svitata ubriacata/sbronzata bocciata/fregata pisciata/scopata bocciato/drogato cretina/cucina fighetto/cassetto pezzente/serpente parassita/vita bugiardo/codardo",
    "infame/rame scopare/trombare pomiciare/limonare ubriacare/sballare toccare/leccare sbavare/sgamare cornuto/cresciuto bevuto/seduto pene/bene cazzate/frittate",
    "stronzate/cagate palle/valle coglioni/pantaloni sedere/godere orgasmo/spasmo vagina/mattina mutande/grande reggiseno/veleno sesso/permesso grasso/basso",
    "pelato/sbagliato vecchio/specchio brutto/tutto scarso/sparso lento/vento tonto/conto matto/gatto merde/verde troione/cannone sparire/morire",
    "crepare/sparare animale/maiale gelosia/pazzia bugia/follia vergogna/bisogna pezzo/mezzo schifoso/noioso faccia/minaccia puzzone/ciccione pisello/cervello",
    "puttaniere/cameriere mantenuto/saputo porcata/serata porcheria/pizzeria svergognato/sbagliato"
  ].join(" ") },
  // ⭐ CALCIATORI (14 dic 2026, il proprietario: «possiamo mettere i nomi dei calciatori? Prendendo tutti i nomi che ci sono nella miniasta,
  // quella di oggi»). Dal listone della Mini Asta di oggi (data/asta-fanta.js, solo chi va all'asta: gruppi A, B, C; niente usciti U né X),
  // scelti a ORECCHIO (come si dicono, non come si scrivono). Le coppie sono liste [a, b] perché alcuni nomi hanno lo spazio.
  // 38 di rima vera, 31 di assonanza (stessa vocale forte e finale simile), 24 calciatore + parola normale.
  { id: "calciatori", nome: "Calciatori", icona: "⭐", coppie: [
    // rima vera
    ["Gollini","Mancini"], ["Scalvini","Fortini"], ["Orsolini","Masini"], ["Brescianini","Maldini"], ["Konè","Cissè"], ["Kessié","Traoré"],
    ["Soulé","Touré"], ["Solet","Caqueret"], ["Palmisani","Rrahmani"], ["Calvani","Cacciamani"], ["Colpani","Lontani"], ["Maignan","Darmian"],
    ["Fabbian","Mkhitaryan"], ["Rabiot","Calò"], ["Hainaut","Adopo"], ["Politano","Romano"], ["Cinquegrano","Gaetano"], ["Falcone","Simeone"],
    ["Lucumí","Coulibaly"], ["Marin","Zerbin"], ["Vicario","Mario"], ["De Gea","Zortea"], ["Thiam","Thuram"], ["Ramon","De Roon"],
    ["Molina","Baturina"], ["Kamara","Vergara"], ["Belghali","Liberali"], ["Oyono","Mastantuono"], ["Bastoni","Carboni"], ["Tomori","Raspadori"],
    ["Ghilardi","Berardi"], ["Birindelli","Locatelli"], ["Valeri","Cancellieri"], ["Bellanova","Zhegrova"], ["Olivera","Fadera"], ["Delprato","Volpato"],
    ["Barella","Cichella"], ["Vlasic","Basic"],
    // assonanza
    ["Mandas","Mangas"], ["Ramos","Santos"], ["Butez","Perez"], ["Tavares","Gonzalez"], ["Stankovic","Pavlovic"], ["Muric","Sucic"],
    ["Modric","Dovbyk"], ["Matic","Adzic"], ["Veiga","Moreira"], ["Messias","Douvikas"], ["Gila","Milla"], ["Atta","Scamacca"],
    ["Mora","Nzola"], ["Mota","Lobotka"], ["Casale","Valle"], ["Theate","Cristante"], ["Romero","Sierro"], ["Augusto","Comuzzo"],
    ["Ismajli","Kaiki"], ["Balerdi","Mendy"], ["Pinamonti","Perrone"], ["Ferguson","Ederson"], ["Jones","Stones"], ["Carnesecchi","Bernardeschi"],
    ["Lulli","Favasuli"], ["Zaccagni","Cambiaghi"], ["Wesley","McKennie"], ["Varela","Pobega"], ["Skorupski","Zalewski"], ["Krstovic","Kulenovic"],
    ["Terzic","Celik"],
    // calciatore + parola in rima
    ["Kolo Muani","domani"], ["Kean","gin"], ["N'Dri","lunedì"], ["Dybala","scala"], ["Lautaro","avaro"], ["Esposito","deposito"],
    ["Pellegrino","vino"], ["Zaniolo","assolo"], ["Hermoso","famoso"], ["Coco","poco"], ["Raimondo","mondo"], ["Frattesi","mesi"],
    ["Mazzocchi","occhi"], ["Fagioli","spagnoli"], ["Gatti","matti"], ["Dimarco","parco"], ["Gallo","ballo"], ["Cambiaso","naso"],
    ["Castro","disastro"], ["Miranda","bevanda"], ["Monterisi","sorrisi"], ["Pisilli","grilli"], ["Casadei","miei"], ["Lauriente","niente"]
  ] }
] };
