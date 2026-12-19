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
- **«Gioca coi Bot» si vede come l'online** (17 dic 2026, il proprietario dal suo telefono: «se questi sono bot, perché me la fa visualizzare come se
  fossimo più persone sullo stesso telefono? Dammi la visuale che vedrei come se stessi giocando online, non così»): «🤖 Gioca coi Bot» è la partita
  online di chi la tiene (`hostFanta(t, true)`), senza rete e senza saletta: si parte subito con 3 Bot, i propri tasti per offrire («Lo prendo a…»,
  +2, +5, Passo), la propria busta, gli scambi, la giornata, le pagelle e il podio come online; i Bot non hanno mai un tasto da toccare. È la stessa
  strada di chi arriverà da «Trova la partita». «Nuova partita» riparte subito coi Bot. Non conta come partita online nei trofei (`vm.soloBot`), e se
  la pagina si ricarica la partita coi Bot non si riprende (come prima sullo stesso telefono). Il vecchio stadio dello stesso telefono coi Bot
  (`botLoc`) non si usa più.
- **19 dic 2026 — i Bot fanno i dispetti, hanno le loro fisse e parlano** (fase 1 del via al pacchetto «Trova la partita»). Il parere del proprietario
  sui Bot di prima: «La partita con i bot è noiosa dall'inizio alla fine, almeno per me, perché io gioco con i miei amici e ci insultiamo per prendere
  i giocatori all'asta. Con i bot sono semplicemente dei numeri che si alzano… i più forti è normale che si alzino, il difensore del Torino bronzo è
  normale che non venga alzato, quindi è relativamente scontata, ecco perché è noiosa». Quindi:
  - **😈 I dispetti** (`dispettoBot`): se a chi ha l'offerta più alta manca un ruolo (restano solo i calciatori che servono a tutti) o se ci tiene
    (ha già rilanciato 2 volte su quel lotto), un Bot col carattere dispettoso rilancia apposta 1-3 volte, anche se il calciatore a lui non serve,
    mai oltre il doppio del giusto più 3; poi molla. Contro le persone vere lo fa più spesso che contro gli altri Bot. Il rischio è vero: se l'altro
    passa, il calciatore resta al Bot (e il Bot lo dice: «Mi sono fregato da solo»).
  - **🎭 Le fisse** (`FISSE_BOT`, sempre le stesse per ogni Bot): il tifoso strapaga quelli della sua squadra (Ciro il Napoli, Totò la Roma, Peppe la
    Juventus, Lella la Lazio, Gina il Milan); chi si innamora in ogni partita di un calciatore scarso (Matt, Rosa, Lella: quale lo decide il seme);
    Angela la tirchia, mai oltre il giusto; Totò sempre all'ultimo secondo. E a ogni lotto, col seme, un Bot ogni tanto «ci vede qualcosa» in un
    calciatore qualsiasi, o lascia andare un big perché «costa troppo»: l'asta non è più scontata.
  - **💬 Le frasi da asta** (`FRASI_FANTA`: 98 frasi in 13 situazioni, più le 12 da mandare con un tocco). Il proprietario: «i bot che dicono le frasi, mettiamole, almeno hanno un po'
    più di senso». Frasi scritte e corte da amici che si sfottono, MAI faccine (non gli piacciono le reazioni con le faccine), mai insulti razzisti
    né contro gay e lesbiche. Le dicono i Bot nei momenti giusti (apertura, rilancio su una persona, dispetto, quando mollano, la loro fissa,
    quando vincono, quando uno strapaga o prende a poco, nessuno lo vuole, il d'ufficio): mai a raffica (6 s fra una frase e l'altra, 15 s per lo
    stesso Bot), prima quelle non ancora dette, scelte da chi tiene la partita col seme. Chi gioca le manda con un tocco dal 💬 in alto: 6 frasi
    mentre si offre e 6 dopo l'aggiudicazione (`FRASI_TOCCO`, al massimo una ogni 2,5 s), anche online tra persone vere. Si leggono in un fumetto
    sulla squadra di chi parla, per 3 secondi: non coprono i tasti e non si scorre. Per ora con l'interruttore dei Bot (solo nelle partite tenute
    da IL PAPPONE).

## Come sono fatti

- **Gli stessi tasti delle persone.** Un Bot non ha regole sue: online chi tiene la partita gli fa fare le mosse di tutti (offro, passo, la busta,
  rispondo a uno scambio), anche in «Gioca coi Bot». L'asta, la giornata e i punti non cambiano.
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
  sono subito «pronti».
- **Le buste**: il Bot scrive la sua (un po' sotto quello che vale per lui) e la chiude in un momento a caso.

## Il Bot al posto di chi esce (pezzo 3)

- Online, a partita cominciata, chi esce (il core lo dà per uscito) tiene la rosa e i crediti; se l'interruttore è acceso per chi tiene la partita,
  **un Bot gioca al suo posto** (`g.sost`): sulla sua squadra si legge «🤖 Totò al suo posto», e il Bot offre col suo carattere.
- **Se torna** (stesso id) riprende il suo posto e il Bot se ne va.

## Premi: le persone vere (pezzo 2)

- Figurine, pacchetti, pupilli e albo d'oro si salvano solo online con **almeno 2 persone vere**: giocatori che non sono Bot, presenti alla fine,
  con profilo (uid) e telefono («sg-dev», lo stesso della Sala) diversi. Due profili sullo stesso telefono contano una volta.
- Lo conta chi tiene la partita a fine asta (`personeVere`, nella foto `veri`); una foto di un telefono vecchio, senza il conto, vale come prima
  (le righe della classifica).
- I trofei restano come prima: anche da soli in «Gioca coi Bot» (come «Prova da solo»), ma non contano come partite online.

## Le prove

- `D:/SG-trova-partita/strumenti/bot.js` (scenari `bt0` l'interruttore, `bt1` «Gioca coi Bot» (la stessa prova di `bto`, senza rete), `bto` online con ricarica, chi esce e rientra, il vice,
  le figurine), con `foto.js`; foto e tempi in `D:/SG-trova-partita/foto/bot/`.
- La simulazione coi Bot veri: `node D:/SG-trova-partita/strumenti/sim-bot2.js 1500 persona,matt,gina,rosa`.

## 🔎 Trova la partita: le scelte già decise (per i pezzi 4-9, che aspettano il via)

- **S1 (17 dic 2026): niente tasto in cima alla prima schermata.** Il proprietario, vista la bozza: «ma mica la ricerca sta sopra a tutto, per trovare
  la partita devi entrare nella mini asta e da là cerchi la partita». La prima schermata non cambia; «🔎 Trova la partita» sta solo dentro la Mini Asta,
  in «Come giocate?» (tessera Mini Asta → Trova la partita: due tocchi). Il link `#trova` per i video porta lì.
- **S6 (17 dic 2026): in «Trova la partita» si gioca solo «Oggi», tra amici tutte le annate.** Il proprietario: «Sì, facciamo che quando si trova la
  partita allora si gioca solo oggi, mentre invece se organizzi con gli amici che crei la tua stanza privata e mandi il link puoi giocare qualsiasi
  anno». Una coda sola, sempre su «Oggi»; tra amici «📅 Stagione» resta com'è, con tutte le annate. L'annata del giorno a rotazione NON si fa (resta
  solo come studio nella sezione 7 del piano, `D:/SG-trova-partita/piano.md`).
- **S2-S5**: portate dal Cervello coi consigli (tutti sì), nessuna obiezione; il via ai pezzi 4-9 lo dà il Cervello.
