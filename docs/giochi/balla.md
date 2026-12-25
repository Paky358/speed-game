# 🤥 La Balla Colossale (id `balla`)

Spostato da AGENTS.md il 4 dic 2026 parola per parola: niente è stato tolto né riassunto. Le decisioni nuove su questo argomento si scrivono qui (in fondo, con la data), non in AGENTS.md.

- **🤥 La Balla Colossale** (1-2 nov 2026, chat «🎤 La Balla Colossale», novità v295; il nostro Fibbage): la notizia è la **prima pagina** del giornale «Il Colossale» (titolo in Playfair Display Black, licenza OFL, dentro balla.js; MAI corsivo né scritto a mano: risposte col carattere dell'app). **«🔥 La Balla Finale»**: l'ultima notizia ha due buchi (`data/balla-finale.js`, due "___"; la risposta sono i due pezzi attaccati con « ‖ », si legge «pezzo / pezzo»), punti tripli, 100 s online. **«🎯 Sceglie chi è ultimo»** (regola dell'host, accesa di partenza): prima di ogni notizia chi ha meno punti sceglie l'argomento tra 3 (campo `cat` di ogni notizia: animali, storia, italia, scienza, mondo, spettacolo, invenzioni), 12 s online poi a caso. Notizie buone = vere, incredibili, pezzo mancante che non si indovina dalla frase; le «la sanno in tanti» si tengono (il proprietario non sapeva del polpo né della Torre Eiffel), via solo le strafamose. NON fatti (decisione del proprietario): «Aiutami a mentire», la rimonta, la foto della serata. Prove ballaN1, ballaN2 in `migliora/balla.js`.

## 🔁 Il ripasso del 14 dic 2026 (chat del ripasso, dal Cervello; novità v610)
Il ripasso (foto e rapporto in `D:/SG-balla-prove/ripasso/`) ha trovato uno spoiler nello svelamento, tempi morti e difetti di misura. Il Cervello ha dato l'ok a costruire tutto tranne lo svelamento nuovo, che decide il proprietario.
- **Tempi** (`durataNotizia`, `durataRisposte`, `durataVoti`, `durataPunti`, `SEC_CLASSIFICA` in balla.js):
  - la notizia dura 3,5 s, più 2 s con «Parliamo di…» e più 2-2,6 s all'ultimo round (si legge comunque sul foglio dove si scrive);
  - le risposte compaiono più svelte e i voti hanno meno attesa in fondo;
  - la classifica del round dura 7 s (prima 12) e i punti sui riquadri sono più svelti;
  - la scelta dell'argomento dura 12 s veri (prima, col margine della telecamera, 16-18 s) e l'argomento scelto resta a vista 1,4 s.
  - La durata della rivelazione si sistema con lo svelamento nuovo.
- **Balla d'oro** (`calcolaOro`): UNA sola a round. Servono almeno 2 😂 (con 3 giocatori ne basta 1). A pari 😂 vince la balla che ha ingannato più amici; se sono pari anche lì, niente Balla d'oro. Si vede dentro la classifica del round (`.bc-oro-cl`). Solo l'ultimo round, che va dritto al podio, ha ancora la sua schermata.
- **Due balle uguali**: alla rivelazione compare «🤝 Stessa balla! L'hanno scritta in due: …»; nella lista delle balle senza voti c'è «🤝 … · stessa balla».
- **«Parliamo di te»**: chi scrive la verità del protagonista vede lo stesso avviso di sempre («Troppo vicina alla risposta vera»). Prima vedeva «È proprio la risposta di Luca!», che gliela confermava.
- **😂 per chi guarda col link**: il collegamento di chi guarda butta le mosse del gioco; la Balla gli lascia passare solo `ride` (`mosseGuarda` in js/cuore/rete.js, un'opzione nuova di `SGNet.entra`). L'host conta i 😂 di chiunque non sia un giocatore uscito.
- **Misure**:
  - il maxischermo tiene libero il posto della barra in basso e della targhetta «👀 Guardi» (`limiteBasso`, `rifaiSch` dopo ogni barra di attesa);
  - l'annuncio «Parliamo di…» non copre più i nomi (`con-terzo`);
  - il tabellone toglie prima la testata del giornale, poi i nomi di chi ha finito, e solo per ultimo rimpicciolisce le risposte (a chi guardava arrivavano a 12 px); sui telefoni alti cresce fino a circa 25 px (`data-fsmax`);
  - con più persone pari in testa la classifica dice «Paky, Luca e Sara appaiati in testa!» (o «Tutti appaiati in testa!»);
  - sui telefoni alti le cose crescono con l'altezza (argomenti, notizia del foglio, penna, classifica, podio); sui telefoni piccoli restano come prima.
- **🖥️ Sul computer** (`PC_LARGO` e `CSS_PC` in balla.js, la stessa media di `SG.computer()`): la colonna è larga fino a 1.180 px, i riquadri fino a 820 px e le scritte sono più grandi. Niente zoom né transform. Telefoni e tablet non cambiano.
- **Notizie** (da 746 a 733; la regola del 1 nov resta: «quelle che la sanno in tanti si tengono, via solo le strafamose»):
  - via 6 strafamose: orche-delfini, Leonardo al contrario, Mole-sinagoga, Isole Sandwich-Hawaii, pizza Margherita-regina, Venezia sui pali;
  - via 7 che si indovinano dalla frase: il fantino morto, le scope delle streghe, il muco delle missine, Video Killed the Radio Star, gli appunti radioattivi di Curie, le capre del caffè, lo stetoscopio per pudore;
  - corrette 4 notizie: i vestiti all'asta erano della moglie di Marco Aurelio; gli occhi marroni «più di diecimila anni fa»; il berretto del 1571 «sopra i sette anni»; la signora georgiana «che secondo la polizia scavava in cerca di rame»;
  - nuove balle della redazione dove la verità si riconosceva dalla forma (lunghezza, numeri, stile): 27 notizie.
  - Controllo fatto da 2 aiutanti Sonnet su tutte le 746 notizie, senza web, e prima da 1 aiutante col web su 30 a caso.
- **NON fatto** (deciso il 1 nov e ribadito il 14 dic): la rimonta, la foto della serata da mandare, i punti alla redazione. («Aiutami a mentire» poi deciso SÌ, solo per chi è ultimo: vedi sotto)

## 🔍 Lo svelamento nuovo e «🙏 Aiutami a mentire» (14 dic 2026, notte; novità v611)
Il proprietario, dal Cervello: «Mi piacciono questi miglioramenti che vuoi apportare, fai lavorare la chat».
- **Lo svelamento** (`pianoRivela`, `mostraScelta`, `mostraDuello`, `timbra` in balla.js):
  - niente più tabellone coi voti prima: dopo il voto si va dritti alle risposte;
  - le balle si scoprono UNA alla volta, in un ordine mescolato da chi tiene la partita. Su ognuna, «Chi l'ha votata?»: i gettoni uno alla volta (0,45 s), poi il timbro «BALLA DI …» (o «della redazione») coi punti. Quelle senza voti passano in circa un secondo, mai in gruppo. Niente «Balla N di M»;
  - **il finale a due**: alla fine restano la verità e una balla, una sopra l'altra (sul computer una accanto all'altra), in ordine a caso. I gettoni su tutte e due, «🤔 Quale sarà la verità?», poi i due timbri insieme («VERITÀ!» e «BALLA DI …»), con una vibrazione. La balla del finale è di solito la più votata, ma 3 volte su 10 un'altra votata, così la regola non si indovina; se nessuna balla ha voti, una a caso;
  - fino ai timbri biglietti, scritte e tempi sono identici: il bordo verde della verità e il posto per il 😂 non si vedono prima;
  - con 2 sole risposte si va dritti al finale a due.
- **Online**: la foto della rivelazione dice solo quello che si è già scoperto. Mai i voti di tutti né le risposte con «vera» o «autori»; del finale a due, prima dei timbri, solo chi le ha votate (due passi: `passo === nPre` i gettoni, poi i timbri). Chi rientra o arriva tardi riparte dal passo dov'è, senza il seguito. La prova balla2 legge la foto a ogni passo.
- **Durata**: in una partita in 4 + chi guarda, con «Che balla!», la rivelazione è durata 18-22 s (prima 22-31 s, più 4-6 s di tabellone coi voti).
- **🙏 «Aiutami a mentire»** (`pianoAiuti`, `casaSenza`; idea del proprietario: «possiamo farlo apparire giusto a uno, tipo all'ultimo»):
  - il tasto compare nel foglio solo a chi è ultimo in classifica, dal secondo round;
  - se gli ultimi sono più d'uno, a ognuno balle diverse; se sono tutti pari, a nessuno;
  - chi lo tocca riceve 2 balle pronte (la scelta finisce nel campo e si può anche cambiare). Vale come una balla sua, a punti pieni, e nessuno lo sa;
  - le balle sono quelle della redazione per quella notizia: ogni notizia (1.122), ogni domanda sugli amici (140) e ogni Balla Finale (205) ne ha esattamente 3. Quindi un ultimo prende 2 balle; due ultimi pari ne prendono 2 e 1; dal terzo in poi niente tasto;
  - le balle date a chi ha toccato il tasto (la scelta e quella scartata) non tornano in tavola come balle della redazione. Se nessuno lo tocca restano alla redazione;
  - online le balle partono solo quando si tocca il tasto, solo per quel telefono (`aiuto` → messaggio privato). Nella foto c'è solo chi può chiedere l'aiuto (`o.aiuto`).
- Restano **NO**: la foto della serata da mandare e i punti alla redazione.

## 🔎 La partita intera di controllo prima di TikTok (22 dic 2026)
Partite vere a ×1: ospite appena arrivato, online in 3, 4 e 8, stesso telefono in 3 e 4, a 360x640 e 412x915.
- **Misure uguali in pochi e in tanti** (regola del 21 dic): sul telefono risposte da votare, prima pagina e classifica fra un round e l'altro hanno sempre la misura della partita in 8 (`CSS_TEL`; classe `tanti` sempre sul telefono). Sul computer niente è cambiato.
- **Il timbro coi nomi lunghi** sta su una riga ed è meno inclinato (6 gradi). Se «Balla di …» supera 27 caratteri dice solo «Balla!»: i nomi sono già sotto, in «L'ha scritta».
- **Stesso telefono**: il posto del tasto in basso è sempre riservato (classe `bc-loc`), quindi notizia e risposte non saltano più quando il tasto arriva; gli annunci stanno in quel posto. In partita ci sono i gettoni scelti in «Prepariamo la partita» (`cuore.prepara.gettoneDi`).
- **La verità non si riconosce dalla maiuscola**: l'articolo davanti diventa minuscolo per tutte le risposte (`minuscoli`), tranne quando le balle della redazione sono titoli.
- «(tu)» e «(uscito)» non si tagliano mai: si accorcia il nome. La virgola dopo un pezzo mancante non va a capo da sola.
- **Da far decidere al proprietario**: circa 30 notizie dove la verità si riconosce dalla forma; il podio seguito da una seconda classifica quasi uguale; i 10 secondi di classifica se nessuno tocca «Avanti»; la grandezza delle risposte allo svelamento sui telefoni alti (uguale in 3 e in 8).
- **🎬 L'ospite nuovo che arriva da TikTok** (23 dic 2026, lavoro approvato dal proprietario tramite il Cervello; prove in D:/SG-ospite-giochi): con «Solo amici» le regole e la saletta non promettono più la Balla Finale né «sceglie chi è ultimo».

## 📰 Le notizie nuove del 23 dicembre 2026 (dal Cervello)
- Come si scrivono: `D:/SG-balla-frasi/ISTRUZIONI.md` (formato, cosa va bene, cosa è vietato), `controlla.js` (forma e doppioni), un aiutante scrive e uno DIVERSO controlla da capo ogni fatto su due fonti; poi si rileggono tutte prima di metterle nel gioco.
- I motivi di scarto più comuni: la risposta si indovina dalla frase, la sanno in tanti, la vera si riconosce dalla forma, le fonti danno versioni diverse.
- Prova `ballaN3` in `migliora/balla.js`: chi ha già visto tutte le prime 733 notizie ne trova una nuova.
- Risultato: 495 scritte, 392 tenute, 103 scartate; il gioco passa da 733 a 1.125 notizie. Gli Ig Nobel sono già 21 solo fra le nuove: basta così, altri temi.
- Terzo controllo (notte del 23 dic): 388 notizie rilette da un aiutante nuovo aprendo la pagina della fonte (le altre 4 avevano già avuto la seconda fonte): 376 giuste, 12 corrette in un dettaglio, nessuna tolta. La fonte di ognuna è in `D:/SG-balla-frasi/terzo/esiti/`.

## 🔎 Le notizie vecchie ricontrollate (notte tra il 23 e il 24 dicembre 2026, dal Cervello)
- Le 733 notizie di prima del 23 dic riverificate aprendo la pagina della fonte (esiti in `D:/SG-balla-frasi/terzo/esiti/`, file 3-* e 4-*). Tutte e 733: 619 giuste, 111 corrette, 3 tolte (falsi miti: il miele delle tombe egizie, il bradipo e i delfini, il cuore del gamberetto).
- Gli errori tipici delle vecchie: frasi troppo assolute («l'unico», «sempre», «il primo»), numeri non più veri, balle della redazione che erano vere.

## 🔥 Le Balle Finali nuove del 23 dicembre 2026 (dal Cervello)
- Da 114 a 205: 196 scritte in due giri, 91 tenute, 105 scartate. Istruzioni e fonti: `D:/SG-balla-frasi/ISTRUZIONI-FINALE.md`, `controlla-finale.js`, `inserisci-finale.js` (le fonti sono anche nei dati, sopra ogni notizia).
- È più difficile delle notizie normali: tutti e due i pezzi devono essere sorprendenti. Lo scarto più comune è un pezzo che si indovina dalla frase (Natale → Babbo Natale, punire → carcerati): si sposta il buco su un altro dettaglio strano della stessa storia, o si butta.
- La prova `ballaN1` controlla anche che chi ha già visto le prime 114 ne trovi una nuova.
- Le quattro notizie con la conferma debole hanno trovato la seconda fonte e restano; ai gerbilli dei servizi inglesi tolti gli aeroporti (una fonte dice aeroporti, l'altra interrogatori).

## 📰 Le notizie nuove del 24 dicembre 2026 (dal Cervello)
- Da 1.122 a 1.201: 145 scritte in due giri, 81 tenute dopo la seconda verifica, 2 tolte dopo il terzo controllo a pagina aperta (i 37 gatti postini di Liegi erano una burla di giornale del 1876; il fuoristrada di Puccini, fonti discordi). Restano 79.
- Il terzo controllo (aprire la pagina della fonte) si fa PRIMA di pubblicare: trova quello che il riassunto della ricerca nasconde.
- Le lezioni per chi scrive: `D:/SG-balla-frasi/LEZIONI-24DIC.md` (il primo giro ha perso 43 righe su 85, quasi tutte vere ma indovinabili o famose). Le fonti: `D:/SG-balla-frasi/terzo/esiti/5-1.jsonl`.
- Secondo blocco: da 1.201 a 1.281, 95 scritte in quattro gruppi, 80 tenute. Qui chi verifica apre SUBITO la pagina della fonte (un passaggio solo al posto di due) e, se la risposta si indovina, sposta il buco su un altro dettaglio strano della stessa storia invece di buttarla: tenute 8 su 10. Le fonti: `D:/SG-balla-frasi/tenute-PQRS.json`.
- Terzo blocco: da 1.281 a 1.373, 141 scritte in quattro filoni (brevetti e piccoli musei; ordinanze, giornali locali e record; archivi storici; paesi lontani e natura), 92 tenute. Le liste di curiosità sono esaurite: gli spunti nuovi vengono da lì. Le fonti: `D:/SG-balla-frasi/tenute-TWUV.json`.
- Quarto blocco (24 dic, sera): da 1.373 a 1.460, 120 scritte in quattro gruppi (spettacolo, cibo e sport; paesi italiani, animali e parole; cronaca buffa, laboratori e aste; paesi lontani, artisti e computer), 87 tenute. Il filone migliore: comunicati della polizia e animali combinaguai (22 tenute su 25). Le fonti: `D:/SG-balla-frasi/tenute-JKXY.json`.
- Quinto blocco (24 dic, sera): da 1.460 a 1.547, 131 scritte in quattro gruppi (polizie, alberghi e università; Italia, gare e antichità; animali, Comuni e Giappone; musica, sport e tv), 87 tenute. Le fonti: `D:/SG-balla-frasi/tenute-ZJAKAXA.json`.
- Sesto blocco (24 dic, sera): da 1.547 a 1.640, 147 scritte in quattro gruppi (animali e scienza buffa; cucina e viaggi; storia, Italia e invenzioni; videogiochi, gare e cinema), 93 tenute. Le fonti: `D:/SG-balla-frasi/tenute-YAZAJBKB.json`. Si pubblica con `D:/SG-balla-frasi/blocco.sh`, che prende da solo il numero libero della novità.
- Settimo blocco (24 dic, sera): da 1.640 a 1.737, 145 scritte in quattro gruppi (polizie, biblioteche e statue; lingue, giocattoli e spazio; Italia, famiglie e moda; animali, sport e uffici), 97 tenute. Le fonti: `D:/SG-balla-frasi/tenute-LAMANAOA.json`.
- Ottavo blocco (24 dic, sera): da 1.737 a 1.829, 154 scritte in cinque gruppi (strade, case, feste e piante; scienza, musica e cibo; storia, cinema e arte; internet, geografia e invenzioni; musei, gare e piatti stranieri), 92 tenute. Le fonti: `D:/SG-balla-frasi/tenute-PAQARASATA.json`.
- Nono blocco (24 dic, sera): da 1.829 a 1.867, 65 scritte in due gruppi (Italia; scienza, animali e invenzioni), 38 tenute. Le fonti: `D:/SG-balla-frasi/tenute-UAVA.json`.
- Decimo blocco (24 dic, sera): da 1.867 a 1.898, 45 scritte in due gruppi (Italia; scienza, invenzioni e animali), 31 tenute. Le fonti: `D:/SG-balla-frasi/tenute-WAWB.json`.
- Undicesimo blocco (24 dic, sera): da 1.898 a 1.942, 51 scritte in due gruppi (scienza e animali; invenzioni e prodotti), 44 tenute. Italia lasciata ferma: le notizie buone scarseggiano. Le fonti: `D:/SG-balla-frasi/tenute-WCWD.json`.
- Dodicesimo blocco (24 dic, sera): da 1.942 a 1.984, 66 scritte in due gruppi (scienza, animali e piante; invenzioni e prodotti), 42 tenute. Giro finito: sotto le 2.000 apposta, per non tenere notizie deboli. Le fonti: `D:/SG-balla-frasi/tenute-WEWF.json`.
- Tredicesimo blocco (25 dic, notte): da 1.984 a 2.008, 32 scritte in due gruppi (scienza e animali; invenzioni e prodotti), 24 tenute. Giro chiuso. Le fonti: `D:/SG-balla-frasi/tenute-WGWH.json`.
- Con «più di», «almeno», «fino a» davanti a un numero, una balla più bassa diventa vera: si scrive «circa» (corrette le statue del Duomo e i koala).

## 🇬🇧 Le notizie in inglese, SPENTE (24 dicembre 2026)
Il proprietario: «piuttosto che fare una rilettura di tutto, iniziamo a fare l'inglese… sui giochi dove è più facile». Lavoro ordinato dal Cervello.
- `data/en/balla-domande.js`: **1.000 notizie** (stessa forma e stesso nome `SG_BALLA` dell'italiano; `cat` resta la chiave italiana). Nessuno lo carica: per chi gioca non cambia niente e sul sito non c'è.
- Dalle 1.373 italiane ne restano fuori 373, una per una in `docs/inglese/balla-fuori.md`: 318 troppo note a chi parla inglese, 23 che in inglese si indovinano, 20 solo italiane, 8 delicate, 4 altro (giochi di parole, fiacche).
- **Inglese AMERICANO** (regola del Cervello per tutti i giochi): color, soccer, railroad; misure in piedi, miglia, libbre e galloni con accanto quelle metriche.
- Metodo: riscritte, non tradotte (un aiutante scrive, un altro rilegge contro l'italiano; quelle recuperate da chi rileggeva hanno avuto una terza mano). I fatti sono quelli già verificati in italiano.
- **Balla Finale e «Solo amici»**, stesso giorno e stesso metodo: 141 notizie a due buchi su 205 (`data/en/balla-finale.js`; le 64 fuori sono in fondo all'elenco) e tutte le 140 domande sugli amici (`SG_BALLA_AMICI`, in coda a `data/en/balla-domande.js`, con riferimenti che conosce chi vive in America e «they» per chiunque). Attrezzi in `D:/SG-balla-en/extra/` (`extra.js <progetto> en`, da lanciare SEMPRE dopo `unisci.js`, che riscrive il file senza gli amici).
- Prima di accenderle mancano: le scritte del gioco, e la parte che confronta due risposte (articoli e preposizioni oggi sono solo italiani: `norm`, `minuscoli`).
- Una notizia italiana corretta dopo il 24 dic non si aggiorna da sola in inglese. Attrezzi in `D:/SG-balla-en/`: `ISTRUZIONI.md`, `controlla.js`, `mie.jsonl` (ultime correzioni), `togli.txt`, `unisci.js <progetto>` (rifà il file).

## 🇪🇸 Le notizie in spagnolo, SPENTE (24 dicembre 2026)
Stesso ordine dell'inglese (dal Cervello): uno spagnolo solo, che capiscono sia in Spagna sia in America Latina, misure metriche.
- `data/es/balla-domande.js`: **983 notizie** più le 140 domande «Solo amici»; `data/es/balla-finale.js`: **137** della Balla Finale. Stessa forma e stessi nomi dell'italiano; nessuno li carica, sul sito non ci sono.
- Si è partiti dalle inglesi (1.000 e 141): fuori 17 e 4, quasi tutte già note a chi parla spagnolo, in `docs/spagnolo/balla-fuori.md`.
- Regole: niente parole che da qualche parte sono volgari o di un Paese solo; passato semplice; mille col punto; mai un articolo prima del buco, né «de/a» davanti a risposte con «el» (diventa «del/al»). Le domande sugli amici non hanno maschile né femminile.
- Metodo: chi scrive e chi rilegge sono mani diverse. Nessuno di loro è una persona: prima di accenderle farle guardare a qualcuno che parla spagnolo (e l'inglese a chi parla inglese).
- Prima di accenderle mancano le scritte del gioco e il confronto delle risposte (articoli el, la, los, las, un, una), fermi finché il proprietario non sceglie la strada.
- Attrezzi in `D:/SG-balla-es/`: `ISTRUZIONI.md`, `controlla.js`, `mie.jsonl`, `togli.txt`; si rifà con `unisci.js <progetto>` e poi SEMPRE `D:/SG-balla-en/extra/extra.js <progetto> es`.
