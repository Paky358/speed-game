# 🔊 Le voci d'ingresso della saletta

Progetto del 31 dic 2026 (chat «Voci d'ingresso», dal Cervello). **Stato: COSTRUITE il 31 dic 2026** dopo il sì del proprietario (ore 16:15: «pubblica le voci e lo shop»), con le 15 voci, i prezzi e il posto proposti qui sotto. Il motore è `js/cuore/voci.js` (interruttore unico `VOCI`: `false` = sparisce tutto).

## Deciso dal proprietario
1. Quando uno entra nella saletta online tra amici, su TUTTI i telefoni si sente la sua voce (voci nostre, fino a 2 secondi).
2. Se entrano in due insieme le voci non si accavallano: una dopo l'altra, nello stesso ordine su tutti i telefoni.
3. Toccando il PROPRIO gettone compare sopra «🔊 Ripeti voce»: si risente da tutti.
4. Lo shop delle voci: alcune gratis, le altre con Speed Coins, mai soldi veri. Si riapre SOLO questo pezzo di shop: avatar, casa e il resto restano congelati.
5. Si può registrare la propria voce, al massimo 3 secondi.
6. (31 dic, dopo la prima proposta) «per le voci da mettere nello shop mettiamone una quindicina per iniziare, mischiate tra femminili e maschili, e poi la possibilità di registrarne una sempre pagando speed coins. E per ogni registrazione è un pagamento nuovo».
   - Letta così dal Cervello, da far confermare a lui: si paga quando si CONFERMA, non a ogni tentativo. Prima si registra, si riascolta e si rifà gratis quante volte si vuole; il prezzo si vede sul tasto; se le Speed Coins non bastano il tasto dice quante ne mancano. La registrata nuova prende il posto di quella di prima. Le voci nostre comprate restano.

Voci tutte nostre: mai voci di persone vere, mai audio di meme altrui, niente marchi. L'unica voce «vera» è quella che il giocatore registra da sé.

## Confermato (posto, prezzi, regole)
- **Dove**: dal 2 gen 2027 nello **Shop**, voce del menu sotto (`docs/shop.md`); prima era una riga nel Profilo. Scorciatoia: in saletta, tocco sul mio gettone → «Ripeti voce» e «Cambia voce» (lo shop si apre come foglio SOPRA la saletta, non si esce dalla stanza). I colori restano sotto la fila come oggi.
- **Prezzi** (si parte con 1.000 Speed Coins; stima dalle regole di `js/livelli.js`, senza trofei e vincendo una partita su 4: con partite da 15 minuti se ne guadagnano 1.750 in 3 partite, 3.850 in 6, 7.600 in 12, cioè in media circa 640 a partita):

| Voce | Frase | Prezzo |
|---|---|---|
| Lo stadio | Entra in campooo! | gratis |
| La nonna | Ma hai mangiato?! | gratis |
| Il robot | Umano scarso rilevato. | gratis |
| Il capo | Zitti tutti, arriva il capo! | 500 |
| Il telecronista | Colpo di scena! | 500 |
| La stazione | Ci scusiamo per il ritardo. | 1.000 |
| In pescheria | Pesce frescooo! | 1.000 |
| La vicina | Abbassate il volumeee! | 1.000 |
| L'applauso | applauso e fischio | 1.500 |
| Il professore | Silenzio… oggi interrogo! | 1.500 |
| La strega | Adesso piangete… (risata) | 2.000 |
| Il maggiordomo | È arrivata Sua Eccellenza! | 2.000 |
| Ancora tu | Nooo! Ancora tu?! | 2.500 |
| Il tenore | Sono quiii! (cantato) | 3.000 |
| La tromba | tromba regale che si affloscia | 4.000 |
| **La tua voce** | registrata, fino a 3 secondi | 5.000 a ogni registrazione confermata |

  Perché 5.000: sono circa 8 partite da 15 minuti, una bella serata. È la cosa più cara dello shop, ma si può ricomprare; a 10.000 quasi nessuno la rifarebbe.

- **Di partenza** nessuno sceglie niente: vale «Lo stadio», così la funzione si sente da subito. Nello shop c'è anche «Nessuna voce».
- **Una volta per serata a testa**: la voce parte entrando nella Sala della serata (o nella stanza, se si entra da un link di stanza). NON riparte a ogni cambio di gioco, Rivincita, ricarica o rientro.
- **Freno di «Ripeti voce»**: non si può ripetere finché la propria voce è in coda o sta suonando (tasto spento). Lo controlla chi tiene la saletta, non il telefono di chi tocca.

## Come viaggia la voce scelta
- Il telefono di chi entra dice a chi ospita solo il NOME della voce (`v`), preso da una lista ammessa; un nome sconosciuto vale «nessuna voce». I file stanno nell'app (`suoni/voci/<nome>.mp3`, 14-21 KB l'uno) e si scaricano quando servono, non all'apertura.
- Chi ospita tiene la coda e manda a tutti un messaggio NON trattenuto (`inviaVeloce`): `__vo { n, id, v }`, con `n` = numero d'ordine. Ogni telefono suona in ordine di `n`, una voce alla volta, coda unica per tutta l'app. Niente `Math.random()` né ora dei telefoni.
- Il messaggio è non trattenuto, quindi chi arriva tardi non sente le voci vecchie. `__vo` va in `effimero()` di `js/net.js`: dopo un buco di rete non arrivano voci in ritardo.
- «Ripeti voce»: l'ospite manda `__voce`, chi ospita controlla il freno e la rimette in coda.
- Stesso ordine su tutti, ma NON lo stesso istante: ogni telefono ha la sua rete, può esserci qualche decimo di differenza (nella stessa stanza si può sentire un po' di eco).
- Chi arriva a partita cominciata: la sua voce non parte sopra il gioco, si sente al ritorno in saletta.
- Chi l'ha già fatta stasera lo ricordano TUTTI i telefoni (`sg-vo-dette`, per codice della Sala, id e nome, 12 ore): se cambia chi ospita, il nuovo non la rifà partire. Ogni pagina ha un suo nome di sessione (`s`), quindi i numeri di chi ospita adesso non si confondono con quelli di prima.
- «Trova la partita» (sconosciuti) e partite col Bot: nessuna voce.

## La voce registrata
- **Formato**: si registra dal microfono coi campioni grezzi (Web Audio) e si comprime con un codice nostro (ADPCM 4 bit, mono, 12-16 kHz), perché i formati di Android e iPhone non sempre si leggono a vicenda. Peso di 3 secondi: 18-24 KB, 24-32 KB come testo.
- **Taglio**: a 3 secondi si ferma da sola; il limite lo ricontrolla anche chi riceve (oltre 3 secondi o oltre il peso si taglia o si scarta). Via il silenzio iniziale, volume pareggiato alle altre.
- **Viaggio**: una volta sola per saletta, poi gli altri la tengono per impronta e «Ripeti voce» manda solo il nome. Le nostre stanze portano già messaggi fino a circa 60 KB; con la rete debole una registrata può arrivare un po' dopo: se non arriva in tempo la coda va avanti.
- **Dove si salva**: una stringa sola nel profilo su Firebase (`profili/{uid}`, documento da 1 MB al massimo, niente liste) più una copia sul telefono. Le regole di Firebase di oggi bastano (ognuno legge e scrive solo il suo profilo). Il profilo pesa circa 30 KB in più a ogni lettura.
- **Ospite senza profilo** (deciso, la strada più semplice): usa le 3 gratis (la scelta resta sul telefono, `sg-voce`) e ascolta tutte le altre. Per comprare o registrare gli si chiede di salvare il profilo: così una voce pagata non si perde col telefono. Le sue Speed Coins restano sul telefono e passano nel profilo con le regole di sempre.
- **Pagamento** (`SGNube.pagaVoce`): dentro una transazione si leggono le monete vere sul server e si salvano insieme pagamento e voce, o niente. Il doppio tocco e il «riprova» dopo un errore non fanno pagare due volte. Senza rete non si compra.
- **Chi riceve controlla**: lunghezza (32.004 lettere al massimo = 3 secondi), solo lettere ammesse, impronta uguale a quella annunciata, e la accetta solo se l'ha chiesta chi ospita. Diventa solo suono, con la forza pareggiata anche da chi ascolta.
- **Microfono**: il permesso si chiede solo al tocco su «Registra». Se è negato o manca (succede spesso nei browser dentro TikTok e Instagram): scritta chiara con cosa fare, nessun acquisto perso (si paga solo confermando la voce già registrata). Il microfono si spegne subito dopo.
- **Privacy, detto chiaro**: la registrata passa dal ponte pubblico che usano le nostre stanze; chi conosce il codice della stanza potrebbe ascoltarla. Prima di pubblicare va aggiunta una riga in `privacy.html` e sotto il tasto «Usa questa voce».
- Un amico può registrare parolacce o la voce di un altro: non c'è filtro. Per questo niente registrate con gli sconosciuti, e l'interruttore qui sotto.

## Suono e silenzioso
- I browser bloccano i suoni finché non si tocca lo schermo: chi apre un link e non ha ancora toccato niente non sente. Si legge «🔊 Tocca lo schermo per sentire le voci»; la voce aspetta 10 secondi il primo tocco, poi si butta (niente voci in ritardo).
- iPhone: di solito il tasto silenzioso zittisce questi suoni. Android: il silenzioso NON zittisce i suoni dei siti (contano i volumi dei media). Serve quindi l'interruttore «Voci d'ingresso: sì/no» sul telefono, in cima allo shop delle voci (oggi non c'è una pagina «Impostazioni» unica). Vale solo per chi lo spegne.
- Chi parla si vede anche senza suono: il suo gettone si illumina con 🔊.

## Dove sta e come si prova
`js/cuore/voci.js` (coda, suono, menu, shop, registrazione); agganci in `rete.js` (entrata e messaggi), `saletta-fila.js` e `saletta.js` (il tocco sul proprio gettone), `profilo.js` (la riga), `js/net.js` (`effimero`: mai voci in ritardo), `js/nube.js` (`pagaVoce`, `scegliVoce`), `privacy.html`. I file: `suoni/voci/`. Lanterne non si tocca.

Aggiungere una voce: il file in `suoni/voci/<id>.mp3` (al massimo 2 secondi) e una riga in `LISTA`. Chi ha l'app vecchia non la conosce e semplicemente non la sente.

**Prove, tutte MUTE** (motore del suono finto, che segna quando una voce partirebbe): `voci/prove.js` (vo1-vo7) e `voci/prova-nube.js` (il pagamento) in `.agents/skills/prova-nel-browser/`. **Dal PC non si possono provare**: il suono a orecchio, il microfono vero, i telefoni veri, l'iPhone.

## Le 15 voci
In `D:/SG-voci/pronte/` (originali in `originali/`, lavorazione in `strumenti/fai.js`): mono, da 1,4 a 2,0 secondi, 14-21 KB, forza pareggiata. 6 maschili (stadio, telecronista, pescheria, professore, maggiordomo, tenore), 6 femminili (nonna, capo, stazione, vicina, strega, ancora tu) e 3 a parte (robot, applauso, tromba). Fatte con ElevenLabs (31 dic 2026, circa 1.255 crediti); parole ricontrollate con la trascrizione automatica, NON ascoltate da nessuno. Foglio delle schermate: `D:/SG-voci/foglio-voci-saletta.png`.
