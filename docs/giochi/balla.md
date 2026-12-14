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
- **NON fatto** (deciso il 1 nov e ribadito il 14 dic): «Aiutami a mentire», la rimonta, la foto della serata da mandare, i punti alla redazione.
- **In sospeso**: lo svelamento nuovo (niente voti visibili prima, risposte una alla volta, duello finale tra due risposte), da decidere col proprietario.
