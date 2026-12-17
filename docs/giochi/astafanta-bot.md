# ⚽🤖 Mini Asta del Fanta — i Bot

Fa parte di «🔎 Trova la partita» (il piano intero: `D:/SG-trova-partita/piano.md`). Qui le decisioni sui Bot della Mini Asta.
Il codice sta in `js/games/asta.js`, blocco «🤖 I BOT DELLA MINI ASTA» (e l'interruttore `BOT_FANTA` in cima al file).

## Decisioni

- **17 dic 2026 — via ai pezzi 1, 2 e 3** (il Cervello, dopo il piano letto dal proprietario): «I caratteri, i tempi mai uguali, il tavolo misto
  (1 difficile, 1 medio, 1 facile), sempre 🤖 e nomi del gruppo fisso (SG.bot.prendi), tutto deciso da chi tiene la partita col seme, i Bot nella
  copia per il vice. Il rialzo da soli resta permesso (regola fissa). Niente spoiler e niente cambi alla giornata e ai punti.»
- **Dietro un interruttore** (`BOT_FANTA = "proprietario"`): per ora «🤖 Gioca coi Bot» (stesso telefono, 1 persona + 3 Bot) e i Bot online li vede
  SOLO IL PAPPONE; per tutti gli altri la Mini Asta resta identica (prova `bt0`). Niente novità in `data/novita.js` finché non è aperto a tutti.
  Per aprirlo a tutti: `BOT_FANTA = "tutti"` e rifare le schede (`.agents/skills/nuovo-gioco/elenco-giochi.js`).
- **Il conto delle persone vere** (pezzo 2) è dentro PRIMA che un Bot possa stare in una partita online.

## Come sono fatti

- **Gli stessi tasti delle persone.** Un Bot non ha regole sue: online chi tiene la partita gli fa fare le mosse di tutti (offro, passo, la busta,
  rispondo a uno scambio); sullo stesso telefono le stesse funzioni dei tocchi. L'asta, la giornata e i punti non cambiano.
- **Il tavolo misto**: «🤖 Gioca coi Bot» mette 3 Bot, uno difficile, uno medio e uno facile, presi a caso nel gruppo fisso. In saletta online il
  tasto «🤖 + Bot» li aggiunge a giro (difficile, medio, facile), «🤖 − Bot» toglie l'ultimo. Il nome è sempre «🤖 Matt», «🤖 Gina»… col loro gettone.
- **I caratteri** (le cifre nella simulazione `D:/SG-trova-partita/strumenti/sim-bot2.js`):
  - 🦁 Matt: veloce e preciso, si tiene i crediti per i ruoli che restano;
  - 🔮 Angela: punta solo i forti, lascia gli scarsi a 1;
  - 🦊 Peppe: spinge il prezzo dei big e ogni tanto rialza da solo;
  - ⚽ Ciro: vuole gli attaccanti a tutti i costi, salti +2 e +5, a volte va oltre quello che vale;
  - 🦉 Totò: il cecchino, offre negli ultimi 2 secondi;
  - 🌺 Rosa (d'istinto), 🦄 Lella (si distrae, 1 volta su 4 non offre), 🍕 Gina (spende subito).
- **I tempi**: tra 0,4 e 7,5 secondi secondo il carattere, mai oltre la fine del tempo; **mai due Bot a meno di 0,4 s**. A ogni offerta nuova tutti i
  Bot rifanno il piano.
- **Il seme**: ogni scelta di un Bot viene da un numero a caso «col seme» (partita, lotto, giro, Bot): chi riprende la partita (ricarica o vice) rifà
  gli stessi piani. I Bot stanno nella copia della partita (`g.bot`), quindi il vice li porta avanti.
- **Gli scambi**: il Bot non propone; a chi gli propone uno scambio risponde dopo 2-5 secondi, sì se secondo la sua stima ci guadagna. In saletta i Bot
  sono subito «pronti». Sullo stesso telefono, uno scambio con un Bot lo deve volere anche lui («🤖 Matt dice di no 🙅»).
- **Le buste**: il Bot scrive la sua (un po' sotto quello che vale per lui) e la chiude in un momento a caso; sullo stesso telefono non si passa il
  telefono ai Bot.

## Il Bot al posto di chi esce (pezzo 3)

- Online, a partita cominciata, chi esce (il core lo dà per uscito) tiene la rosa e i crediti; se l'interruttore è acceso per chi tiene la partita,
  **un Bot gioca al suo posto** (`g.sost`): sulla sua squadra si legge «🤖 Totò al suo posto», e il Bot offre col suo carattere.
- **Se torna** (stesso id) riprende il suo posto e il Bot se ne va.

## Premi: le persone vere (pezzo 2)

- Figurine, pacchetti, pupilli e albo d'oro si salvano solo online con **almeno 2 persone vere**: giocatori che non sono Bot, presenti alla fine,
  con profilo (uid) e telefono («sg-dev», lo stesso della Sala) diversi. Due profili sullo stesso telefono contano una volta.
- Lo conta chi tiene la partita a fine asta (`personeVere`, nella foto `veri`); una foto di un telefono vecchio, senza il conto, vale come prima
  (le righe della classifica).
- I trofei restano come prima: anche da soli coi Bot sullo stesso telefono (come «Prova da solo»).

## Le prove

- `D:/SG-trova-partita/strumenti/bot.js` (scenari `bt0` l'interruttore, `bt1` stesso telefono, `bto` online con ricarica, chi esce e rientra, il vice,
  le figurine), con `foto.js`; foto e tempi in `D:/SG-trova-partita/foto/bot/`.
- La simulazione coi Bot veri: `node D:/SG-trova-partita/strumenti/sim-bot2.js 1500 persona,matt,gina,rosa`.
