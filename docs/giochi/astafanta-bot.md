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
    passa, il calciatore resta al Bot (e il Bot lo dice: «Ho fatto tutto io»).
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
- **27 dic 2026 — solo IL PAPPONE vede chi è un Bot e chi una persona** (il proprietario col Cervello, dopo una partita con «Pennello Ninja», «cristian10» e
  «Torta Golosa»: «per l'account il pappone, fai che quando vado su trova una partita mi deve uscire scritto chi è un bot e chi no»). In «Trova la
  partita» un segnetto appoggiato sul gettone o sul quadretto, che non sposta niente: 🤖 Bot (anche quando gioca per chi è uscito), 👤 verde = persona col profilo,
  👋 arancione = ospite; nell'attesa c'è la parola. Per tutti gli altri NIENTE: i Bot restano indistinguibili.
  - **Nella foto della partita non c'è niente di nuovo**: il Bot si riconosce dal codice del posto (`bot-…`), che c'era già per tutti, e il profilo dalla
    lista `__chi` del cuore, che passa da sempre (`cuore.haProfilo`). Li legge solo il telefono di IL PAPPONE (`vedeChi`, `chiE`, `segnoChi` in asta.js), anche
    quando la partita la tiene un altro con l'app vecchia. Per 2-3 secondi dopo l'arrivo si legge «Persona», finché la lista arriva.
  - **I nomi dei Bot**: sempre uno dei 150 personaggi. Un nome a caso (`botUmano`, come quelli dell'ingresso) solo se i personaggi liberi finissero: in pratica mai.
    Un nome come «Torta Golosa» è quindi una persona: l'ospite col nome proposto dall'ingresso. Un nome volgare di una persona viene cambiato in uno a caso.
  - Prove: `chie` in D:/SG-trova-partita/strumenti/chi-e.js (tiene lui, tiene un altro, il tavolo passa a lui, una persona prende il posto di un Bot).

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
- **(Dal 28 dic 2026 la stagione si sceglie: docs/giochi/astafanta.md in fondo.) S6 (17 dic 2026): in «Trova la partita» si gioca solo «Oggi», tra amici tutte le annate.** Il proprietario: «Sì, facciamo che quando si trova la
  partita allora si gioca solo oggi, mentre invece se organizzi con gli amici che crei la tua stanza privata e mandi il link puoi giocare qualsiasi
  anno». Una coda sola, sempre su «Oggi»; tra amici «📅 Stagione» resta com'è, con tutte le annate. L'annata del giorno a rotazione NON si fa (resta
  solo come studio nella sezione 7 del piano, `D:/SG-trova-partita/piano.md`).
- **S2-S5**: portate dal Cervello coi consigli (tutti sì), nessuna obiezione; il via ai pezzi 4-9 lo dà il Cervello.

## 🔎 Trova la partita: com'è fatta (fase 2, 19 dic 2026, il via del proprietario tramite il Cervello)

Il proprietario: «La partita con i bot è noiosa dall'inizio alla fine» → i Bot dispettosi e le frasi (fase 1), poi la ricerca della partita tra
sconosciuti. **Per ora la vede solo IL PAPPONE** (interruttore `TROVA` in cima ad asta.js: `"proprietario"`, `"tutti"`, `false`), finché lui non dice di aprire.

- **Dove**: solo in «Come giocate?» della Mini Asta (S1). Il proprietario: «Il menu deve essere stra chiaro». In cima il tasto lampone
  **🔎 Trova la partita** («Si gioca subito in 4 con chi c'è»), poi grandi **Con gli amici** (è «Online», col nome cambiato solo quando c'è
  Trova la partita) e **Su questo telefono**; gli altri (🤖 Gioca coi Bot) piccoli sotto. Nel core: un modo con `primo: true` fa tutto questo
  (`schermataModo`, classe `mg-piccolo`). Il link dei video `revelhouse.it/#trova` apre la Mini Asta.
- **Si gioca solo «Oggi»** (S6; dal 28 dic anche la stagione del giorno, a scelta), scambi spenti, tempi più corti (S3): 5 secondi finché nessuno offre e 6 dopo ogni offerta (`TROVA_VUOTO_MS`,
  `TROVA_RILANCIO_MS`; tra amici restano 6 e 8). Una partita intera dura circa 8-9 minuti.
- **Il tavolo è SEMPRE da `TROVA_POSTI` = 4** (il numero sta solo lì; il proprietario: «tra i 2 e i 6, 6 è proprio il massimo», il Cervello gli ha
  consigliato 4 fisso). Le persone trovate più i Bot che riempiono.
- **Come ci si incontra** (`trovaFanta`): la **bacheca** (`SGNet.bacheca` in net.js, canale `astafanta-oggi`): chi tiene un tavolo che si sta
  riempiendo ci lascia il suo annuncio (codice della stanza, quante persone, quando è nato) e lo riscrive ogni 2 secondi; se il telefono sparisce
  l'annuncio si cancella da solo. Chi cerca legge per 2,6 s: un tavolo vivo con un posto → entra (come un amico col codice); se no apre il suo.
  **Due tavoli aperti insieme**: resta quello nato prima (poi il telefono, poi la sessione: la stessa regola su tutti i telefoni, anche con gli
  orologi diversi) e chi perde ci porta i suoi (`trovaVai`), se ci stanno. Un tavolo pieno o sparito: si cerca di nuovo (3 volte, poi coi Bot).
- **L'attesa** (`vistaTrova`): i 4 posti che si riempiono, il conto alla rovescia (25 s, `TROVA_ATTESA`), sotto il nome il gradino della
  classifica degli allenatori. **Rifatta il 21 dic 2026** (il proprietario, dalla foto del suo telefono: «la schermata fa letteralmente schifo, ma perché
  ce l'abbiamo in 4 così? Mettiamo 4 uno sotto all'altro così abbiamo i nomi liberi per tutti. E mettiamo anche uno sfondo, fammelo fare da Gemini… fa
  schifo che uno entra e vede sta roba»): testata piccola nostra su due righe (niente titolo grande del core), il conto in una riga con la barra lampone
  che si accorcia, i posti UNO SOTTO L'ALTRO a tutta larghezza (gettone, nome intero che va a capo invece di tagliarsi, gradino sotto, «Tu» in un
  bollino), i posti vuoti vivi (cerchio tratteggiato che gira, pallino che respira, una luce che passa: solo transform/opacity), le righe si
  allargano a riempire lo schermo (da 42 a 74 px: ci stanno anche 6 posti su un telefono basso, senza scorrere). Quando un posto si riempie cambia
  solo quella riga. Lo **sfondo** è lo stadio di notte di Gemini `carte/asta/trova-sfondo.webp` col velo scuro (più scuro nella fascia centrale):
  si accende da solo SOLO se il file c'è (`sfondoTrova`), finché manca resta il fondo scuro. Prova: `ta` in D:/SG-trova-partita/strumenti/attesa.js
  (`giro-attesa.sh`: telefono, telefono basso con 6 posti, computer). Si parte quando il tavolo è pieno di persone o finito il tempo. (**S4**, «▶ Parti subito» dopo 10 s: TOLTO il 21 dic 2026, vedi «🪑 I personaggi si siedono durante l'attesa».)
- **I Bot hanno nomi da persone, senza 🤖** (il proprietario: non si deve capire chi è un Bot, «come Fortnite»): metà nomi come quelli che dà
  l'ingresso («Matita Pasciuta», col gettone dell'animale o della cosa), metà nomi di persone («Teo», «Simo», a volte con due cifre), mai simili a
  quelli di chi gioca; gettone con due colori, un gradino vicino a quello di chi tiene il tavolo. Sotto giocano coi caratteri, i dispetti e le
  frasi del gruppo fisso. Chi esce a metà: un Bot gioca al suo posto senza la scritta «🤖 al suo posto».
- **S2: chi arriva nei primi 2 minuti prende il posto di un Bot** (`TROVA_POSTO_BOT`): il tavolo resta sulla bacheca finché ha Bot; chi entra
  prende il posto al calciatore dopo, con la rosa e i crediti del Bot (lo stadio si rifà una volta).
- **S5: il filtro sui nomi** (`nomeBrutto`): parolacce, bestemmie e insulti (anche con numeri al posto delle lettere, punti e lettere ripetute);
  se il nome non passa, agli altri si mostra un nome a caso. Tra amici il nome resta com'è.
- **Senza rete** (la bacheca non risponde in 7 s): «📶 Non riesco a cercare adesso: giochi coi Bot» e parte «Gioca coi Bot» sul telefono.
- **Alla fine**: **🔎 Un'altra partita** (lampone, per tutti: tra sconosciuti niente rivincita) e 🏠 Esci.
- **La classifica degli allenatori** (della chat «📊 Numeri», `docs/giochi/astafanta-classifica.md`): sul podio (niente spoiler) ogni telefono
  chiama `SGCuore.allenatori.partita({ gioco: "astafanta", id: sessione, posto, posti })`; chi esce a metà conta ultimo. Dal 22 dic
  2026 vale uguale anche in gruppo e in stanza privata (vedi quel file); mai in «Gioca coi Bot».
- **I numeri** (`cuore.numeriTrova`, riquadro «🔎 Trova la partita» nella pagina 📊 Numeri): ricerche, persone diverse, partite partite con 1-4
  persone vere, finite, «Un'altra partita», usciti prima del via e a metà, entrati al posto di un Bot, tavoli uniti, senza rete.
- **Le prove**: `D:/SG-trova-partita/strumenti/trova.js` (scenario `tp`, con foto.js; foto in `D:/SG-trova-partita/foto/trova/`): 3 telefoni
  uno dopo l'altro, 3 nello stesso istante (due tavoli uniti), «Parti subito», chi arriva a partita cominciata, senza rete, partita intera.
  La bacheca finta capisce gli indirizzi con «+» (telefoni-finti.js).

## 👥 Trova la partita in gruppo (fase 3, 19 dic 2026)

- Due o tre amici nella saletta della loro stanza (Online «Con gli amici») toccano **🔎 Trova la partita** (dal 28 dic 2026; prima «Cercate altri allenatori», vedi in fondo a astafanta.md) (lo vede chi tiene la stanza,
  da 2 a 3 persone, solo con l'interruttore `TROVA`): la stanza diventa un tavolo di «Trova la partita» con l'attesa, i 25 secondi e i posti che
  mancano presi da chi cerca o dai Bot. I Bot messi in saletta col «🤖 + Bot» escono (li rimette la partenza, coi nomi da persone).
- È una **partita AMICHEVOLE** (`amichevole` nella foto, «👥 Partita amichevole: non conta per la classifica» nell'attesa): niente classifica degli
  allenatori per nessuno al tavolo. Si gioca come in «Trova la partita» (Oggi, niente scambi, tempi corti).
- (Dal 28 dic 2026 un gruppo può andare, tutto insieme, solo al tavolo di un altro gruppo.) Un gruppo non si sposta mai in un altro tavolo: sono gli altri a venire (chi cerca preferisce i tavoli con più gente; due tavoli aperti
  insieme: chi è da solo va dal gruppo).
- (Dal 28 dic 2026 sul podio: «🔎 Un'altra partita» o «👥 Torna nella sala».) Finita la partita il gruppo torna nella sua saletta (chi tiene la stanza ha «Nuova partita» come sempre); chi era arrivato da sconosciuto
  può uscire.

## 👥 150 personaggi, anche in classifica (27 dic 2026)

Il proprietario: «stanotte vorrei che si creassero un'altra cinquantina o sessantina di bot che giocano la Mini Asta con nomi diversi. La cosa
figa sarebbe metterli almeno in classifica, perché se no magari la gente vede che gioca contro i bot, apre la classifica e non trova quei nomi…
100 ma anche 150 nomi finti che girano per le lobby, che appaiono in classifica… prendi il nome singolo con dei numeri vicino, così non
togliamo la possibilità alla gente di prendersi quel nome. Ovviamente non tutti così, alcuni non mettere alcun numero, ad alcuni metti il
trattino basso, ad alcuni mettine 2… Conviene anche dargli un record di punti fatto tra la settimana scorsa e questa. E solo io, IL PAPPONE, ho
la possibilità di vedere la classifica con i bot e la classifica senza i bot.»

- **CAMBIA due righe del 19 dic**: «nella classifica ci sono solo le persone vere» e «i Bot sempre sotto il decimo» non valgono più. **RESTA**
  «niente bugie scritte»: nessuna scritta dice che sono persone, mai «persone vere» né numeri di gente online, e nessun segno «Bot».
- **La lista sta in `js/cuore/personaggi.js`** (`LISTA`, prima `PERSONAGGI` in asta.js): i 50 di prima più 100 nuovi (75 soprannomi con numeri,
  uno o due trattini bassi, un punto o niente, e 25 come quelli dell'ingresso, fatti con le parole di data/nomi-caso.js). Regole per aggiungerne:
  mai un nome semplice da solo, al massimo 16 lettere, passa `nomeBrutto`, nessun personaggio famoso, marchio, squadra o calciatore, niente
  quasi doppioni (contano solo le lettere: almeno 3 diverse). Il controllo automatico: `D:/SG-pg/genera.js`.
- **Le frasi di ognuno sono state tolte**: dal 20 dic non le diceva più nessuno (in «Trova la partita» solo `FRASI_TROVA`).
- **Il gradino al tavolo = quello della classifica** (`cuore.personaggi.grado`): senza più il tetto dell'Eccellenza né quello del decimo.
- **La persona vince**: se un profilo vero ha lo stesso nome (stessa regola dei doppioni dei profili: maiuscole, punti e trattini non contano), il
  personaggio sparisce da tavoli, classifica e record. Si sa solo leggendo: chi ha il profilo, quando cerca una partita o apre la classifica,
  chiede «quali di questi 150 nomi esistono già?» (5 ricerche, al massimo ogni 6 ore; la risposta resta sul telefono, `sg-pg-presi`). In più si
  guardano i nomi in lista e quelli al tavolo; se la persona arriva mentre il personaggio col suo nome è seduto, prende proprio quel posto. Un
  ospite senza profilo non può leggere i nomi: per lui vale solo il controllo al tavolo.
- I punti, i record e la vista di IL PAPPONE: `docs/giochi/astafanta-classifica.md`. L'interruttore: `PG_CLASSIFICA` in js/cuore/personaggi.js.

## 👥 I 50 personaggi di «Trova la partita» (19 dic 2026 sera)

Il proprietario, dopo una partita classificata con «Tommy_75», che credeva una persona vera: «col fatto che pensavo che questo Tommy75
fosse un giocatore online… ero molto più felice di fare l'asta». E: «per ovviare al problema che sembra che a ogni orario ci sono sempre le
stesse persone, facciamo dei bot che giocano solo a determinate ore e ne facciamo tanti… Possiamo fare anche 50 nomi inventati, che
chiaramente subentrano solo nel momento in cui non ci sono persone vere da far collegare… magari ce ne sono 3, si deve giocare a 4, quindi
viene riempita col bot la lobby.» Per ora nell'app NON si scrive che i tavoli si completano coi Bot («più avanti lo scriviamo»).

- **50 personaggi fissi** (`PERSONAGGI` in asta.js, uguali su tutti i telefoni, niente Firebase): nome, gettone (emoji e due colori),
  come fa l'asta (uno degli 8 caratteri dei Bot), squadra del cuore, dispetti, innamorato degli scarsi o tirchio, quanto parla e le SUE
  frasi. 32 nomi «particolari» come quelli veri (Tommy_75, dado_rm, Ciccio_Pasticcio, lalla.99, Presidente_Ale…) e 18 come quelli che
  l'ingresso dà a chi arriva (Panda Pigro, Gufo Brontolone…): tanti quanti ne hanno davvero le persone nuove. Tutti passano dal filtro
  dei nomi, nessuno è il nome di una persona famosa. Tommy_75 è rimasto: è quello che il proprietario ha incontrato.
- **Gli orari**: ognuno gioca solo nelle sue ore (mattina, pausa pranzo, pomeriggio, sera, dopocena, tardi, notte, presto la mattina;
  alcuni solo nel fine settimana, dal venerdì sera, altri solo nei giorni di lavoro). Si pesca prima tra quelli in orario (la sera tardi
  circa 30, a pranzo 12, alle 4 di notte nessuno: allora i meno visti). Dopo mezzanotte conta ancora la sera prima.
- **Non sempre gli stessi**: ogni telefono si segna gli ultimi 30 nomi incontrati e li manda entrando; chi tiene la partita non rimette
  quelli degli ultimi 3 tavoli di nessuno dei presenti (poi sempre meno). In 10 tavoli di fila il sabato sera tornano solo dopo 7 tavoli.
- **Riconoscibili**: ognuno ha sempre lo stesso modo di fare l'asta, i suoi dispetti, la sua squadra e il suo modo di parlare (le frasi
  generali sono metà per ciascuno; le sue le dice 6 volte su 10 quando tocca a quel momento; c'è chi parla tanto e chi quasi mai).
- **[SUPERATA il 27 dic: è quello della classifica]** **Il gradino** sotto il nome: dal personaggio e dal giorno, uguale per tutti; parte basso a inizio mese e sale piano, al massimo
  Eccellenza (`PG_GRADO_MAX`): nella classifica ci sono solo le persone vere. Si scelgono quelli col gradino vicino al mio.
- **Niente bugie scritte**: nessun segno «Bot», ma nemmeno scritte che dicano che sono persone (l'attesa dice «i posti vuoti si
  riempiono prima di partire», niente «persone online»). Entrano solo quando mancano persone vere, come prima. Tutto resta solo per
  IL PAPPONE (interruttore `TROVA`).
- **🎨 Il colore** (19 dic 2026, il proprietario: «quando ho fatto trova partita, il bot aveva il mio stesso colore giallo. Questa cosa non
  deve mai succedere… Lo stesso bot può avere più colori in base alla partita in cui si trova. Se gioco con qualcuno che ha il giallo,
  cerchiamo di non far rimettere il giallo.»): del personaggio restano fissi nome, emoji e carattere; il colore (quello del gettone, che è
  anche quello della squadra nell'asta e nella giornata) lo decide chi tiene la partita, partita per partita (`coloriBot`): prima le
  persone, che non cambiano MAI, poi i Bot in fila; chi trova il suo colore già preso prende il suo secondo, se no uno libero col seme.
  Si rifà quando una persona prende il posto di un Bot (cambia il Bot, mai la persona). Tra due persone vere i colori li tiene diversi
  già il cuore (la mappa dei colori della stanza): nelle prove non è mai successo.
- **[SUPERATA il 27 dic: vale solo con `PG_CLASSIFICA = false`]** **🏆 Il gradino dei Bot e la classifica** (19 dic 2026, il proprietario: «Sì, i primi dieci più me, coi Bot sotto il decimo»; e poi:
  «non è che poi i bot non possono mai fare punteggi alti per questa regola?» No): la pagina Classifica mostrerà i primi dieci più la
  riga di chi guarda (la cambia la chat della classifica). I punti di un Bot, e quindi il gradino sotto il suo nome, sono sempre MENO di
  quelli del decimo di questo mese (`cuore.allenatori.decimo("astafanta")`, `tettoDecimo`): con il decimo a 300 punti al massimo Prima
  Categoria. Se il decimo non c'è (meno di dieci persone, dato non arrivato), tutti al primo gradino, come gente appena arrivata. Questa
  regola vince su «vicino al gradino di chi gioca». Lo decide chi tiene la partita e lo mette nella foto: al tavolo tutti vedono lo stesso.
  Il tavolo non aspetta mai quel dato. Riguarda SOLO il gradino scritto: all'asta e nella giornata i Bot giocano come prima e possono
  vincere il tavolo (la bravura dipende dal loro carattere, mai dal gradino).

## 🌍 Aperto a tutti (notte tra il 19 e il 20 dic 2026, novità v641)

Il proprietario: «metti online per tutti quanti questa cosa di trovare la partita e i gradi di ogni allenatore, così provo con la mia
fidanzata, se mi riesco a trovare nella partita.» Interruttori `TROVA = "tutti"` e `BOT_FANTA = "tutti"` (asta.js), `ALLENATORI = "tutti"`
(js/cuore/allenatori.js). `LANCIO` resta spento. Nelle scritte e nella novità mai «i tavoli si completano coi Bot» (lo dirà lui, «più
avanti lo scriviamo») né «persone vere» o numeri di gente online: «altri allenatori», «avversari».
- **Due che vogliono giocare insieme**: toccano «🔎 Trova la partita» più o meno insieme. Prima che il tavolo parta (25 secondi) finiscono
  sempre allo stesso: chi cerca entra nel tavolo che c'è, e due tavoli aperti nello stesso istante si uniscono da soli in 1-2 secondi.
  Se il tavolo è già partito, l'altro entra lo stesso nei primi 2 minuti di partita al posto di un avversario (con la sua squadra e i
  suoi crediti). Conta per la classifica di tutti e due. (Dal 21 dic 2026 «▶ Parti subito» non c'è più: si aspetta sempre il conto intero.) Con
  una stanza tra amici e «🔎 Cercate altri allenatori» si sta insieme di sicuro: dal 22 dic 2026 vale gli stessi punti di tutte (vedi astafanta-classifica.md).
- Senza accesso non si arriva al tavolo: chi apre l'app la prima volta passa dall'ingresso, e «▶ Gioca» gli fa il profilo da solo.
- **Chi esce a metà** conta ultimo e al suo posto gioca un Bot; la partita va avanti per gli altri. Anche se esce chi tiene il tavolo:
  vedi «Il tavolo che passa» qui sotto (prima del 20 dic la partita finiva per tutti).

## 💬 Le frasi pronte (notte del 20 dic 2026, novità v642)

Il proprietario: «mica i bot dicono le frasi nella lobby online quando si cerca la partita, perché non ha senso. Se sono bot nessuno può
parlare, non possono parlare neanche loro. Magari per tutti possiamo mettere delle frasi predefinite che si possono dire all’asta, così ci
sono delle frasi base, però ovviamente tutte molto gentili.»
- **La lista** (`FRASI_TOCCO` in asta.js, 11 frasi, tutte gentili e sportive, mai prese in giro né faccine): mentre si offre «Questo lo
  volevo io», «Troppo caro per me», «Ci penso…», «Dai, ancora uno!», «Te lo lascio»; dopo il martello «Bel colpo!», «Complimenti»,
  «Affare fatto!», «Me l’hai soffiato!»; sempre «Che asta!», «Buona partita!». Prende il posto della lista di prima (che aveva «Ben ti sta»,
  «L’hai strapagato»…).
- **Chi gioca** la manda dal 💬 piccolo in alto durante l’asta (il pannello si chiude dopo il tocco); compare nel fumetto sulla sua squadra,
  uguale su tutti i telefoni. **Freno**: una ogni 5 secondi (`FRASE_FRENO`: il tasto si spegne e chi tiene la partita scarta quelle in più).
  Online in «Trova la partita» e nelle stanze tra amici; sullo stesso telefono no.
- **I personaggi di «Trova la partita»** dicono SOLO frasi di questa lista (`FRASI_TROVA`: per ogni momento quelle che hanno senso), come
  una persona: uno su quattro non scrive mai (secondo il personaggio, col seme), gli altri di rado (mai prima di 25 s dalla sua ultima, 7 s
  fra una frase e l’altra), e la frase arriva 1,5-4 s dopo il momento, il tempo di toccarla. Niente più frasi loro né dispettose. I
  dispetti all’asta (i rilanci cattivi) restano.
- **Le frasi libere e dispettose** (`FRASI_FANTA`) restano in «Gioca coi Bot» e coi «🤖 + Bot» nelle
  stanze tra amici: lì si vede che sono Bot.

## 👑 Il tavolo che passa (notte del 20 dic 2026, novità v643)

Il proprietario: «se l'host abbandona o perde la rete, la partita la mantiene un altro giocatore… il criterio sceglilo tu, scegli il
migliore, il più veloce che faccia direttamente questo passaggio, e il giocatore uscito viene sostituito immediatamente da un bot che
comanda comunque il suo profilo fino alla fine di quella partita… Ovviamente i dati non vengono portati a quel giocatore, cioè se il bot
che gioca al posto mio fa il record, anche se ho perso la connessione, il record non conta. Al contrario però, se io durante la partita perdo
la connessione e poi la riprendo subito, deve darmi la possibilità di continuare la partita che avevo iniziato.»
- **Chi prende il tavolo**: la riserva del core (`docs/online.md`), niente sistema nuovo. I vici sono le prime due persone arrivate e
  ancora al tavolo (`viciDi`): il nome lo scrive chi tiene la partita nella copia, quindi è lo stesso su tutti i telefoni, senza
  trattative. Il tavolo di «Trova la partita» prima non aveva la copia (`t.ricorda` saltava il modo `"trova"`): sistemato nel core.
- **Quanto ci mette** (`t.subentro({ ms: 2500, pausa: 15000 })` dal lato di chi entra): chi tiene il tavolo tocca Esci → passa subito
  (`t.passaTavolo`: il vice parte dopo 0,3 s; nelle prove il lotto nuovo è in tavola 2-3 s dopo il tocco); chiude l'app o la rete cade e il telefono se ne accorge → 2,5 s;
  app solo messa da parte → 15 s. Sui telefoni veri una rete che muore in silenzio (tunnel, telefono spento di colpo) il collegamento la
  scopre in 20-40 s: lì il passaggio arriva dopo quel tempo. Non ho messo un «chi tiene il tavolo tace da X secondi» perché se è la MIA
  rete a cadere crederei sparito l'altro e si farebbero due tavoli. Chi resta legge «⏳ Un attimo: la partita continua…», poi «👑 Ora la
  partita la tiene …» (o «… la partita la porti avanti tu»).
- **Il lotto in corso riparte** da capo quando il tavolo passa (come in tutti i giochi con la riserva): le offerte di quel lotto si
  perdono, i lotti chiusi e le rose restano. Le scene della giornata riprendono dal punto in cui erano.
- **Chi esce** (Esci, rete, app chiusa; chiunque, non solo chi tiene il tavolo): al suo posto SUBITO un Bot col suo nome, il suo gettone,
  la sua rosa e i suoi crediti. In «Trova la partita» quel Bot NON dice frasi e NON fa dispetti nuovi (una persona caduta non parla).
  Fuori da «Trova la partita» (stanze tra amici) resta come prima.
- **Niente dati a chi è uscito**: a fine partita, se non è al tavolo, non prende trofei, figurine, pacchetti né record, e nella
  classifica degli allenatori conta ultimo (come chi esce a metà), e chi gli stava dietro sale di un posto. Se il suo telefono è morto e
  non torna più, lo scrive il telefono stesso alla prossima apertura dell'app (passati 45 minuti: `cuore.allenatori.sospesa`, la
  partita «in sospeso» che la fine vera o l'Esci tolgono), così sparire non salva da una sconfitta.
- **Chi torna riprende**: ricarica, rete che torna, app riaperta → stesso posto, la squadra com'è adesso (il Bot gliela ridà), e la partita
  conta normale se è al tavolo alla fine. Ricarica = rientra da solo; app riaperta = «🔁 Rientra nella partita» in home (3 ore). Il
  telefono si ricorda la partita (`sg-trova-tav`) solo quando al tavolo ci sono altre persone. Se intanto è arrivato il podio: «🏁 La
  partita è finita … per te conta come ultimo posto». Chi teneva il tavolo e torna rientra come giocatore normale (non se lo riprende).
- **Nessuna persona rimasta → la partita finisce**: chi tiene il tavolo da solo coi personaggi e ricarica non lo passa a nessuno (non
  c'è nessuno): la partita finisce, e se rientra legge che è finita (conta ultimo). Tolto l'avviso «Il tavolo lo tieni tu: se esci la
  partita finisce anche per gli altri».
- **Prima della partenza** (nei 25 s di attesa) non c'è copia: se sparisce chi tiene il tavolo, gli altri ricominciano subito a cercare e
  si ritrovano da soli in un tavolo nuovo (1-2 s).
- Le stanze tra amici della Mini Asta avevano già la riserva del core: non toccate.

## 🪑 I personaggi si siedono durante l'attesa, niente «Parti subito» (21 dic 2026)
- Il proprietario: «il parti subito non deve esistere, tanto alla fine sono solo 20 secondi di attesa. Se vediamo che proprio non entra
  nessuno, negli ultimi 5 secondi facciamo entrare un bot e poi in partita trovi anche il quarto». (Il Cervello in più: con poca gente
  quei secondi sono l'unica finestra in cui due persone vere si incontrano; i momenti non devono essere sempre gli stessi.)
- **Niente «▶ Parti subito»**: si aspetta sempre il conto intero (25 s). Si parte prima solo se il tavolo è pieno di persone. Tra amici,
  in saletta, non cambia niente.
- **I personaggi si siedono a poco a poco** (`sediTrova`, `siedeTrova` in `hostFanta`): uno negli ultimi secondi (tra 6,5 e 2 s dalla
  fine) se restano almeno 2 posti liberi; a volte (55%) uno prima, tra un terzo e i due terzi dell'attesa, se ne restano almeno 3. L'ultimo
  posto lo trova già occupato chi comincia (lo riempie la partenza, come prima). I momenti li decide chi tiene il tavolo col seme del suo
  annuncio (`ANN.id`): cambiano da una partita all'altra e tutti vedono la stessa cosa nella foto.
- **La persona vera prende sempre il posto prima di un personaggio** (`arrivaTrova`): se c'è un posto libero lo prende; se i posti sono
  pieni di personaggi, prende quello dell'ultimo personaggio seduto (nella stessa riga: cambia solo quella). Un personaggio non tiene mai il
  colore di una persona (`coloriBot` anche all'arrivo). L'annuncio sulla bacheca conta solo le persone, quindi due tavoli si uniscono come
  prima; chi esce durante l'attesa libera il posto; se sparisce chi tiene il tavolo, i personaggi spariscono col tavolo.
- Nella schermata niente che dica Bot o persone vere, nessun «X è entrato»: si vede solo la riga che si riempie.
- **⏱️ L'attesa resta di circa 28 secondi: VOLUTI** (21 dic 2026 sera; il proprietario: «per cercare di far trovare più giocatori possibili rimane più tempo in attesa»). Quasi 3 s di ricerca + 25 di tavolo (`TROVA_ATTESA`): non si accorciano. Novità v680: gli arrivi sono sparsi (se non entra nessuno, uno in mezzo all'attesa SEMPRE, prima il 55% delle volte, e uno negli ultimi 5 secondi; il quarto si trova quando si comincia). I posti vuoti dicono «Posto libero» (prima «In arrivo…» fino all'ultimo) e sotto «Si gioca sempre in 4: se resta un posto libero, si riempie quando si comincia»: è quello che succede davvero; nessuna scritta dice che sono Bot, e nessuna dice che sono persone.
- **👤 Il tuo posto c'è dal primo istante** (21 dic 2026 sera, novità v680; il proprietario: «quando cerchi una partita il tuo nome non esce subito, ma ci mette tipo un paio di secondi ad uscire»). Nome, gettone e gradino si prendono dal telefono (`mioPosto`), sempre al primo posto sul proprio schermo; «cerco», «entro» e il tavolo sono la STESSA schermata (prima si rifaceva due volte) e quando risponde la rete io non mi sposto.

## 🔁 La partita coi soli Bot si ritrova dopo la ricarica (23 dic 2026, novità v711)
Il proprietario, dalle proposte per chi arriva da TikTok (chat «🔎 Trova la partita»): chi ricarica o chiude la pagina a metà torna dentro la SUA
partita, allo stesso punto, senza passaggi in più.
- **Quando vale**: «Trova la partita» senza altre persone al tavolo, la partita coi Bot senza rete e «Gioca coi Bot». Con anche solo un'altra
  persona al tavolo resta «Rientra» di prima (`salvaRientro`): i due modi non valgono mai insieme.
- **Dove sta**: `t.ricordaSola(stato, soloQui, dura)` (core.js) scrive sul telefono (`sg-partita-sola`; l'ultimo momento in cui la si guardava in
  `sg-partita-sola-v`, ogni secondo). `rientroAutomatico` la riapre con `t.ripresa` (`sola: true`), senza rete: a un tavolo ripreso non entra nessuno.
- **Allo stesso punto**: all'asta lo stesso calciatore con la stessa offerta e chi aveva passato (riparte solo il tempo); nella giornata il tempo si
  ferma mentre la pagina è chiusa (`spostaPiano` con lo scarto). Punti, trofei e classifica degli allenatori contano una volta sola (la sessione è la stessa).
- **Quanto dura**: 20 minuti da quando si è usciti, come le stanze; sul podio 5. Scaduta: si apre la prima schermata con «⌛ La partita che avevi
  lasciato è scaduta». Uscendo con ‹ o cominciando un'altra partita si butta. Un link che apre un altro gioco vince lui.
- **Non fatto, per scelta del proprietario**: la ricerca che riprende da sola dopo la ricarica nell'attesa; l'invito a salvare il profilo sul podio.
- **Di chi è** (secondo giro, stessa notte): nel salvataggio c'è `chi` ({ id, nome }: profilo o ospite). Con un altro profilo, o da ospite nuovo, la
  partita non compare e resta lì per il suo padrone. L'ospite che salva il profilo se la porta dietro (`cuore.passaSola`), anche se cambia nome: al
  tavolo e in classifica prende il nome nuovo (`t.ripresa.nome`), se no i trofei del podio non lo riconoscevano.
- **Due schede**: la tiene l'ultima che l'ha aperta (`sg-partita-sola-scheda`); l'altra non scrive e non butta più niente. Gli XP una volta sola per
  partita (`sg-partita-sola-xp` = la sessione).
- **Il profilo che arriva tardi** (rete lenta, ricaricando un attimo prima del podio): trofei e classifica degli allenatori lo aspettano fino a un
  minuto e mezzo (`colProfilo` in asta.js); prima si perdevano.
- **Prove**: `prova-nel-browser/ritrovata/prova.js` pr1-pr6 (il vero nube.js sopra un Firebase finto: i premi si contano davvero) e
  `D:/SG-ospite-tiktok/ricarica.js` (fai "tutto").

## 🔤 Nomi interi a 360 punti (23 dic 2026, secondo giro della notte)
Visti giocando da ospite dall'ingresso al podio: solo difetti chiari, niente scelte di gusto.
- **Le targhette in campo durante l'asta** (`nomiTarghe`): in 4 «Kolo M…», «Mandra…», «Mastant…». Ora il nome si scrive un filo più piccolo, mai sotto i 9
  punti; restano coi puntini solo i cognomi doppi lunghissimi (Floriani Mussolini, Zambo Anguissa, Milinkovic-Savic).
- **Il maxischermo**: se «offerta di Aquila Curiosona» non ci sta diventa «di Aquila Curiosona» (prima i puntini).
- **I riquadri della giornata**: con tante iconcine e la freccina del voto si facevano tre righe e il nome usciva tagliato in alto (`evAdatta` ora guarda
  anche il nome e si rifà quando la freccina compare e sparisce); «Ricky_NoPa…» intero (`nomiInteri`).

## 🌙 Terzo giro (23 dic 2026, novità v722)
- **Chi tiene il tavolo sparisce nella giornata**: il vice, prendendo il posto, trovava vuoto uno dei due uffici postali (sull'altro c'era «host
  sparito»), credeva la stanza chiusa apposta e il core lo mandava in home con «La partita è finita mentre eri via»: per tutti la partita restava senza nessuno a
  portarla avanti. Ora nei primi 15 s del subentro (`RS.nata`, `cb.onVuota` in js/cuore/rete.js) una stanza che sembra vuota si prende lo stesso, e un ufficio vuoto non conta mai
  se su un altro sto già parlando (`guarda` in js/net.js).
- **Su questo telefono**: «Costruisci la rosa» e gli scambi usano `prima-fissa` (il tasto sempre in vista, scorre solo il testo o la lista). Nei
  campetti più bassi di 52 px (in 7-12 a 360x640) 4 file di nomi non ci stanno: solo lì sono 3 (attaccante; centrocampisti; difensore e portiere
  affiancati, classe `tre` in `disponiCampo`). Da 52 px in su la formazione a 4 file resta com'è.
- **Fine partita in pochi** (`classificaCiSta` in core.js, vale per tutti i giochi): coi punti lunghi accanto il nome si spezzava in tre righe; allora
  i punti vanno sotto il nome.
- Guardate e a posto, a 360x640 coi nomi da 16 lettere: 11 e 12 coi Bot (le schermate dell'online), 2 e 12 sullo stesso telefono, dall'asta al podio.
- Prove in `prova-nel-browser/ritrovata/`: `prova.js` pr7 e pr8 (l'ospite salva il profilo col podio aperto), `quanti.js` (in quanti si vuole, foto e
  misure), `insieme.js` (due ospiti insieme, uno ricarica: `ospite`, `host`, `giornata`, `vuota` = la giornata con gli uffici che sembrano vuoti; rete vera ma in un canale di prova).

## 🐣 Prima asta, «Tu», «8 min» (23 dic 2026, novità v711, approvate dal proprietario)
- **La riga della prima asta** (`rigaPrima`): «Ti servono 5 calciatori: tieni almeno 1 credito per ognuno», per 15 secondi, al posto di «puoi arrivare
  a…» (stessa riga e stessa misura). Solo a chi non ha mai finito un'asta (statistiche del profilo o dell'ospite) e non ha ancora comprato nessuno.
- **«Tu»** (`.st-gio-tu`): una targhetta sul bordo del proprio riquadro nella giornata, sopra lo spazio dei nomi.
- **«8 min»** nella tessera di Trova la partita (misurati: 7-8 minuti fino al podio); la durata del gioco in alto è «8-15 min» (con gli amici si va fino a 15).

## 🏁 Tutti al podio insieme anche se chi tiene il tavolo esce nella giornata (27 dic 2026, il Cervello: «nessuna schermata deve restare ferma»)
- **La causa**: chi usciva diceva a tutti «non guido più le pagelle» (`passi.libero`) anche quando il tavolo passava a un altro, e il segno restava acceso: ognuno
  sfogliava le pagelle col suo conto e uno arrivava al podio circa 80 secondi dopo l'altro.
- **Ora** il segno parte solo se il tavolo non passa a nessuno; chi prende il tavolo lo spegne e guida lui (ha subito «Avanti ▶», col tempo che restava), gli altri
  leggono «Aspettiamo» col SUO nome e girano pagina con lui (`passoCapo`, `onEsci` e la ripresa in asta.js).
- Prova: scenario `tp` di D:/SG-trova-partita/strumenti/trova.js con chi tiene il tavolo che esce a giornata cominciata; si confrontano i secondi dei podi.
