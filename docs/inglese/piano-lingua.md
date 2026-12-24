# 🌍 Piano: una seconda lingua in Revel House

Studio del 24 dic 2026 (chat «Rilettura e verifiche», chiesto dal Cervello per il proprietario). **Solo studio: nessun file del gioco né del cuore è stato toccato, niente è acceso.** Decide il proprietario. Attrezzi e prove in `D:/SG-lingua-studio/`.

## In breve
- **Consiglio: strada A, «una porta per lingua».** L'app inglese è una seconda pagina (`revelhouse.it/en`) costruita dagli stessi file con le scritte cambiate. La pagina italiana e i suoi file restano gli stessi di oggi.
- **Si comincia con due giochi, Disegna e Indovina e L'Infiltrato**, più la parte comune che serve per giocarci: circa 1.700 scritte, 7.800 parole.
- **Online una stanza ha una lingua sola**, quella di chi la apre. Il link porta già alla porta giusta.
- Le parole e le carte in inglese sono la parte più avanti; mancano le scritte dell'app, che finora non ha tradotto nessuno.

## 1. Quante scritte ci sono

Contate con un programma (`conta.js`): frasi e parole diverse che chi gioca può leggere, file per file. Sono **stime**: su sette file di prova sfuggono soprattutto parole singole o tutte maiuscole (0-11% delle scritte più facili da riconoscere), e qualche voce contata non si legge mai. «A pezzi» = frasi spezzate con un nome o un numero in mezzo («Tocca a » + nome): sono le più delicate, perché in un'altra lingua cambia l'ordine.

**Tutta l'app: circa 14.200 scritte**, 3.250 nella parte comune e 11.000 nei giochi. Esclusi contenuti (parole, carte, domande) e diario delle novità.

### La parte comune

| Parte | Scritte | Parole | A pezzi | Serve subito? |
|---|---|---|---|---|
| Avvio, prima schermata, «Come giocate?», inizio e fine partita (`core.js`) | 236 | 912 | 54 | sì |
| Sala della serata (`sala.js`) | 208 | 1.032 | 73 | sì |
| Saletta, 3-2-1, tasti di fine (`saletta.js`) | 222 | 570 | 34 | sì |
| Nome, profilo, accesso (`profilo.js`) | 186 | 1.117 | 37 | sì |
| Sfide nella Sala, voto (`sala-sfide.js`, `sala-voto.js`) | 75 | 332 | 21 | sì |
| Rete, ripresa, scaricamento, preparazione, ricarica, indietro | 76 | 276 | 29 | sì |
| Gettone, Bot, Compagnia, amici online, «Scegliamo insieme», studio piatto | 167 | 564 | 23 | sì |
| **Totale da fare subito** | **1.170** | **4.803** | **271** | |
| Elenco dei giochi (nomi, descrizioni) | 211 | 1.968 | 0 | solo i giochi accesi |
| Trofei | 1.265 | 5.427 | 15 | no: dopo |
| Classifica, tornei, allenatori, numeri, avatar, città, trasloco | circa 600 | circa 2.350 | circa 80 | no: nascosti o dopo |

Fuori dal conto: privacy, regole d'uso e crediti (3 pagine), pagine per Google, nomi a caso degli ospiti («Panda Goloso»), parole per cercare le emoji, diario delle novità (non si traduce: in inglese se ne comincia uno nuovo).

### I sei giochi (comprese le regole di ognuno)

| Gioco | Scritte | Parole | A pezzi | Contenuti inglesi |
|---|---|---|---|---|
| 🎨 Disegna e Indovina | 206 | 1.257 | 56 | ✅ 1.903 parole (e 1.750 in spagnolo) |
| 🕵️ L'Infiltrato | 323 | 1.690 | 97 | ✅ 2.198 coppie |
| 📜 La Linea del Tempo | 317 | 1.747 | 110 | 🟡 1.783 carte; musica (37) e rap (2) non bastano |
| 🤥 La Balla Colossale | 248 | 1.271 | 46 | ⏳ assegnati alla loro chat: oggi non ancora nel progetto |
| 💡 Il Quiz | 190 | 1.113 | 58 | ⏳ come sopra (solo categorie internazionali) |
| 🎡 La Ruota Fortunata | 506 | 2.968 | 279 | ❌ da scrivere da zero |
| **Totale** | **1.790** | **10.046** | **646** | |

## 2. Cosa serve a ogni gioco oltre alle scritte

- **🎨 Disegna e Indovina: poco.**
  - Articoli a, an, the e plurali in -s, -es, -ies: oggi `norm` e `varianti` conoscono solo quelli italiani. In spagnolo -s, -es ed el, los, las.
  - Tenere separati «glass» e «glasses»; lo spagnolo legge la ñ come n.
  - Le parole stanno dentro il file del gioco: vanno prese dal file della lingua.
- **🕵️ L'Infiltrato: poco.**
  - Il controllo «l'indizio contiene la tua parola» toglie l'ultima vocale (`radice`): in inglese servono i plurali in -s.
  - Le frasi della rivelazione («era / eri / erano») sono composte a pezzi: vanno riscritte intere.
- **📜 La Linea del Tempo: medio.**
  - «a.C.» diventa «BC», in inglese e spagnolo coi loro modi («a. C.»); anche i secoli («il Novecento») e gli intervalli di anni.
  - Le foto si trovano col titolo della carta: quelle inglesi hanno già il loro elenco.
  - Categorie diverse: musica e rap da rifare, «Made in Italy» da decidere.
  - Caricare insieme le carte di due lingue le mescolerebbe: una lingua alla volta.
- **🤥 La Balla Colossale: medio, il più delicato dei cinque.** Se il confronto sbaglia, una risposta vera passa per balla.
  - Confronto delle risposte scritte (`norm`, `radice`, `NUMERI`, `eLaVerita`): articoli, numeri in lettere («three» = 3), plurali, grafie inglesi e americane («color / colour»).
  - L'articolo minuscolo (`ART`), che impedisce di riconoscere la risposta vera, vale solo per gli articoli italiani.
  - Tre raccolte: 1.281 notizie, 205 della Balla Finale e 140 domande su di voi.
- **💡 Il Quiz: poco nel gioco, molto nei contenuti.**
  - Si risponde toccando: nessun confronto di testi scritti.
  - Le sfide «smista» (8 temi) e «abbina» (9 temi) vanno fatte a parte.
  - Le categorie solo italiane devono sparire dalla scelta, senza lasciare buchi.
- **🎡 La Ruota Fortunata: tanto, è quasi un gioco nuovo.**
  - 6.523 frasi da scrivere da zero, più 192 date, 274 «GiraMondo» e 274 cruciverba con lo schema da rifare.
  - Le lettere più frequenti (`FREQ_C`, `FREQ_V`), usate dai Bot e dal giro finale, sono quelle dell'italiano.
  - Accenti: l'inglese quasi non ne ha (più semplice); lo spagnolo vuole il tasto Ñ e gli accenti acuti, che oggi il gioco trasforma in quelli italiani.
  - 279 frasi a pezzi: il numero più alto dei sei.

**Per tutti:** le parole inglesi e spagnole sono spesso di lunghezza diversa, quindi tasti e riquadri vanno rivisti con le foto. Il punto delle migliaia diventa virgola in inglese (1,000). La memoria delle cose già uscite va tenuta divisa per lingua.

## 3. Le strade per l'interruttore

### A. Una porta per lingua (consigliata)
La pagina di oggi resta italiana; accanto ce n'è una inglese, `revelhouse.it/en`. Quando si costruisce il sito, un programma prende gli stessi file, cambia le scritte con un elenco «italiano → inglese», mette i contenuti di `data/en/` al posto di quelli italiani e scrive file a parte.
- **Dove si sceglie:** una riga «🌍 English» nella prima schermata e nel Profilo, che apre l'altra porta. L'app ricorda la scelta. Mai cambiare lingua da sola guardando quella del telefono: al massimo proporlo una volta.
- **Contenuti:** chi gioca in italiano non scarica niente dell'inglese, e viceversa.
- **Pro:** i file italiani restano identici; nessun rallentamento; un errore nell'inglese non arriva agli italiani; il link inglese apre subito in inglese; Google trova una pagina inglese vera; lo spagnolo è un'altra porta uguale.
- **Contro:** a ogni pubblicazione ci sono due app da costruire; una frase italiana cambiata va ritradotta; le frasi a pezzi vanno sistemate una per una, qualche volta anche nel gioco.
- **Rischio per chi gioca in italiano: molto basso.** Resta quello delle poche frasi da ricucire nel gioco e della riga «🌍 English».
- **Già provato:** in una copia fuori dal progetto ho segnato in automatico 5.667 scritte (sei giochi e parte comune): tutti i 30 file restano leggibili dal programma. Circa 15 scritte sono usate anche come nomi interni e vanno saltate. **Non provato:** giocarci davvero.

### B. L'interruttore dentro l'app
Ogni scritta nel codice diventa «prendi la frase nella lingua scelta»; si cambia dal Profilo.
- **Pro:** una sola app; è la strada classica; si cambia al volo.
- **Contro:** si toccano migliaia di punti in file che funzionano, compresi online e saletta, mentre altre chat ci lavorano. Prima di pubblicare va riprovato tutto anche in italiano.
- **Rischio per chi gioca in italiano: il più alto dei tre.**

### C. Il traduttore sopra le scritte
L'app resta italiana e un pezzo nuovo cambia le frasi mentre compaiono, come già succede sul computer con «Tocca» → «Clicca».
- **Pro:** si parte in fretta; spento non fa niente; file dei giochi quasi intatti.
- **Contro:** le frasi con nomi e numeri sfuggono; può tradurre per sbaglio quello che scrive un amico in chat; non vede le scritte disegnate (la Ruota, per esempio); può far balenare l'italiano; lavora di continuo e pesa sui telefoni lenti.
- **Rischio per chi gioca in italiano: basso.** Il rischio è un inglese mezzo rotto.

### Online, se due telefoni hanno lingue diverse
Parole, carte e molti messaggi li manda chi tiene la partita: due lingue nella stessa stanza darebbero schermate mescolate. In più, in Disegna chi vede «cat» e scrive «gatto» sbaglierebbe.
- **Regola proposta: la stanza ha la lingua di chi la apre, e vale per tutti.**
- Col **link** non c'è niente da fare: porta già alla porta giusta (il link si forma dalla pagina in cui sei).
- Col **codice scritto a mano**, se la stanza è dell'altra lingua, l'app lo dice e propone di aprirla: «Questa partita è in inglese. Entri?». È un pezzo nuovo, da provare bene; serve che anche la pagina italiana lo sappia dire.
- Profili, amici, livelli e monete restano in comune: stesso nome e stessa password.
- Ognuno la sua lingua nella stessa partita: possibile più avanti solo in giochi senza parole (Tris, Quattro in Fila, Biliardo). Per ora no.

## 4. I passi, dal più sicuro

Le ore sono **stime grezze del lavoro di una chat**, non promesse, e non contano l'attesa per le persone.

| | Passo | Cosa vede chi gioca in italiano | Lavoro |
|---|---|---|---|
| 0 | Il proprietario sceglie la strada e i primi giochi | niente | una risposta |
| 1 | Il programma che costruisce la porta inglese, provato solo sul PC. Si ferma se manca una traduzione; controlla che i file italiani escano identici | niente | medio, 1-2 ore |
| 2 | Le scritte della parte comune (1.170) e dei due giochi (529): scritte da uno, rilette da un altro | niente | medio, 2-3 ore |
| 3 | Disegna in inglese: articoli, plurali, le frasi a pezzi, foto su telefono piccolo e grande | niente | piccolo, circa 1 ora |
| 4 | L'Infiltrato in inglese: controllo degli indizi, frasi della rivelazione, foto | niente | piccolo, circa 1 ora |
| 5 | Partite intere di prova in inglese e batteria italiana completa; privacy e regole d'uso in inglese | niente | medio, 2 ore |
| 6 | **Porta nascosta online**: c'è, ma nessun tasto la mostra. La provano 2-3 persone che parlano inglese da sempre | niente | qualche giorno di attesa |
| 7 | La lingua della stanza per chi scrive il codice, poi il tasto «🌍 English» | una riga nuova | piccolo, ma tocca la Sala: prove lunghe |
| 8 | La Linea del Tempo (prima musica e rap), poi il Quiz, poi la Balla: uno alla volta, quando i contenuti sono pronti | niente | medio, 1-2 ore l'uno più i contenuti |
| 9 | Lo spagnolo, stessa macchina: scritte nuove e parole di Disegna già pronte | niente | medio |
| 10 | La Ruota | niente | grande: contenuti da zero |

**Ci si può fermare dopo ogni passo** senza lasciare niente a metà per chi gioca in italiano. Nella porta inglese si vedono solo i giochi pronti: mai un gioco mezzo tradotto.

**Il costo che resta:** ogni frase nuova o cambiata nei giochi accesi in inglese va tradotta prima di aggiornare quella porta. Se manca, la porta inglese resta alla versione di prima e quella italiana esce lo stesso. I contenuti nuovi italiani, invece, non vanno rifatti ogni volta (deciso dal proprietario il 24 dic).

## 5. Cosa deve decidere il proprietario
1. **La strada:** A, una porta per lingua (consigliata), B o C.
2. **Da quali giochi:** consigliati Disegna e L'Infiltrato, contenuti pronti e poche regole di lingua.
3. **Chi legge l'inglese prima di aprirlo a tutti:** servono 2-3 persone madrelingua. Senza, conviene fermarsi al passo 5.

## Note per chi lo farà
- La pagina inglese come file accanto a quella italiana (`en.html`, che su GitHub Pages risponde anche a `/en`), non in una cartella: immagini e suoni hanno indirizzi relativi e in una cartella si romperebbero. Da provare anche l'app installata, che vuole la sua scheda.
- I file inglesi col suffisso nel nome (`cuore-en.<impronta>.js`): il service worker riconosce un file dal nome e con lo stesso nome le due lingue si cancellerebbero a vicenda dal telefono.
- `data/en/` e `data/es/` oggi non finiscono nel sito: `costruisci-versione-online.sh` prende solo i file messi direttamente in `data/`.
- L'elenco delle traduzioni va legato al file e alla frase, non alla sola frase: la stessa parola italiana può volere due parole inglesi.
- `aGioco` («a Tris», «alla Scalinata») e i nomi dei giochi inglesi vanno scelti con la regola dei nomi protetti e un controllo sui marchi.
- Le chiavi interne (id, statistiche, trofei, messaggi tra telefoni) non si traducono mai.
