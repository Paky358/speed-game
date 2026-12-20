# 🏅 Mini Asta: l'albo d'oro dei record

## Le decisioni del proprietario (12 dic 2026, sera; le sue parole tra virgolette)
- «un albo d'oro lo voglio assolutamente», «è una cosa che mi hanno chiesto in tanti». NON nella Compagnia («la compagnia non la uso quasi mai… Ogni sera creo una lobby nuova e gioco») e non nei Trofei: sta in **Classifica e amici → «🏅 Mini Asta»**.
- Si classifica il **punteggio più alto fatto in una giornata**, coi 5 calciatori che l'hanno fatto («andiamo sempre per punteggio»; «tutti vanno in classifica con i 5 giocatori con cui hai fatto quel punteggio»).
- Due classifiche, «una di tutti e una solo di quelli che hai tra gli amici», e due periodi, idea sua: «una classifica settimanale e una classifica di sempre».
- **A pari punti** decide la quotazione della rosa: va più su la rosa **MENO cara** (il verso l'ha lasciato scegliere al Cervello: «per evitare imbrogli è meglio dare a chi fa la rosa più scarsa?»; stessi punti con meno, e chi bara in due si fa una rosa da 100 e così non ci guadagna); a parità anche di quella, chi l'ha fatto prima. Si gira con UNA riga: `ALBO_SPAREGGIO = "meno"` (o `"piu"`) in js/games/asta.js; si salvano tutti e due i numeri d'ordine, quindi girarlo non riscrive i record di nessuno.
- Tutti ripartono da zero il giorno dell'uscita (i `puntiMax` vecchi restano per i trofei e non entrano). Vale **solo online con almeno 2 persone**, salvato sul podio, come coppe e figurine; non sullo stesso telefono, non in prova, non a chi guarda. Nessuna regola sul numero di giocatori: il conto del 12 dic (D:/SG-asta-prove/record/riassunto.txt, 1.000 giornate per 2, 3, 4, 6, 8, 10) dice che una squadra fa gli stessi punti in 2 come in 10 (media 31,4, il 99% sotto 41,5, massimo 47-52), la quotazione conta poco (le rose più care +2 punti) e chi bara in 2 non batte il record onesto.
- **Niente vittorie nelle righe** (13 dic 2026, il proprietario: «E che senso ha mettere il numero delle vittorie sotto? Secondo me fa solo confondere»): la classifica parla di una cosa sola, il record. Sotto il nome solo il giorno per intero («sabato 12 dic»); le vittorie non compaiono da nessuna parte (righe, formazione, avviso, spiegazione). Il conto `aV` si continua a salvare senza mostrarlo (non costa niente, può servire più avanti).

## Com'è fatto (12 dic 2026, novità v597; chat di riserva)
- **Dove sta**: nella scheda pubblica di ognuno (`pubblici/{uid}`, la leggono tutti, la scrive solo il padrone: le regole di Firebase di sempre, niente da cambiare nella console). Campi: `aRs` / `aRw` = il record di sempre / della settimana `{ p punti, q quotazione, n in quanti, t ora, w settimana, k: 5 testi «nome|squadra|ruolo|fantavoto|icone», ts ora del server }`; `aS` / `aW` = i numeri d'ordine con la rosa meno cara davanti (punti×2×1.000 + (999 − quotazione); `aW` ha davanti la settimana ×1.000.000) e `aSc` / `aWc` con la più cara davanti (punti×2×1.000 + quotazione): `ALBO_SPAREGGIO` sceglie quale si legge; `lv` = il giorno del listone usato; `aV` = le vittorie online in 2 o più, da quando c'è l'albo. Niente liste dentro le liste. Nel profilo la copia (`stat.astafanta.recS` / `recW`, in testo) per sapere sul podio se è un record senza leggere niente.
- **Accorgimenti del Cervello (12 dic sera)**: 1) lo spareggio si gira in un minuto (i due numeri d'ordine); 2) chi manomette non ruba i posti: si legge solo tra un minimo e un massimo sullo stesso campo (la settimana in corso; fino a 80 punti), un'ora del server nel futuro non vale, e se dopo i controlli ne restano meno di 30 si leggono i successivi (al massimo 4 pagine); 3) la quotazione è quella di quando il record è stato fatto (si controlla solo che sia credibile, da 5 a 300) e i calciatori valgono in qualunque gruppo del listone, anche U: un record buono resta buono e fermo al suo posto quando il listone si aggiorna.
- **Costi**: «Tutti» 30 letture (i primi 30; qualcuna in più solo se ci sono record da scartare); se non ci sei, al massimo 100 letture per sapere quanti hai sopra (oltre: «Sei oltre il 100° posto»). «Amici»: una lettura per amico. Per un minuto non si rilegge. Sul podio 1 scrittura nella scheda (solo se c'è un record o una vittoria) e il posto «3° della settimana» leggendo solo chi sta sopra (al massimo 30).
- **La settimana**: da lunedì a mezzanotte, ora di Roma, presa dall'ora del sito (la data della risposta del server, `SGNube.oraServer`), non dall'orologio del telefono; in più l'ora del server di Firebase (`ts`): chi legge scarta un record della settimana se quell'ora non è nella settimana dichiarata.
- **Contro i record finti** (`recordValido`): chi legge ricontrolla ogni riga: 5 calciatori veri del listone di oggi coi ruoli del gioco (1 P, 1 D, 2 C, 1 A), la quotazione rifatta dal listone, i punti = la somma dei 5 fantavoti, ognuno al massimo 25, il totale al massimo 80, in quanti da 2 a 12. Chi non passa non compare (e non toglie posti). Solo la Serie A di oggi: le stagioni passate non entrano.
- **La pagina**: due scelte (🌍 Tutti / 👥 Amici, 📅 Settimana / ♾️ Di sempre); ogni riga: posto, gettone e nome, punti, «in N» e il giorno del record (niente vittorie dal 13 dic). Toccando una riga la formazione: la schermata «🏆 Vince la giornata» (i 5 mezzi busti sul palco), ferma, ✕ «Chiudi», si chiude anche col tasto indietro.
- **Sul podio**: «🔥 Nuovo record! 49 punti» (il tuo primo / migliore di sempre / della settimana, e il posto se arriva in fretta), nella coda degli avvisi dei trofei.
- **Interruttori**: `ALBO` in js/games/asta.js (false = niente podio né pagina), `ALBO_ASTA` in js/cuore/classifica.js (la scheda).
- **Prove**: ab1-ab4 (`preferiti/asta-albo.js`), an1-an3 (`classifica/prova-albo-nube.js`, con Node).
- **Il segno del record nella saletta** (seconda tappa, 13 dic 2026; il proprietario: «Sì, fai partire la corona nella saletta»; novità v598): nella saletta online della Mini Asta, tra chi gioca, chi ha il record più alto DI SEMPRE ha il segno sul gettone, e sotto la saletta una riga corta «🏅 Giulia ha il record: 41,5» (a lui «🏅 Hai tu il record: 41,5»). Nessun altro numero sotto gli altri nomi. Il segno è 🏅 e non 👑: nella saletta di TUTTI i giochi il 👑 accanto al nome dice già chi tiene la partita, e il proprietario vuole un segno con un significato solo; 🏅 è lo stesso della scheda «🏅 Mini Asta» in Classifica (si cambia con una riga: `ALBO_SEGNO`). A pari record lo stesso spareggio della classifica (`ALBO_SPAREGGIO`, poi chi l'ha fatto prima). Nessuno ha un record: niente segno e niente riga (nessuno spazio vuoto). Solo online, solo in saletta (mai nell'asta, nella giornata o sul podio), non in prova, non sullo stesso telefono.
  - **Come**: niente letture nuove su Firebase. Ogni telefono manda a chi tiene la partita il suo record di sempre, preso dalla copia nel profilo (`stat.astafanta.recS`), con un messaggio `{ t: "ab" }` finché nella foto non vede il suo (`abp` nella foto: i punti che chi tiene la partita ha di lui; se manca o è diverso lo rimanda, al massimo ogni 4,5 s). Chi tiene la partita lo ricontrolla coi controlli della classifica (`recordValido`: 5 calciatori veri, punti = somma, al massimo 80…), sceglie e lo mette nella foto (`corona: { id, nome, p }`). Chi ricarica o prende il posto riparte senza record in mano: gli altri li rimandano da soli (provato: dopo 1 s il segno torna).
  - **La saletta comune** (js/cuore/saletta.js) ha solo un aggancio generico: `p.segno` (un'emoji) su un giocatore di `t.lobby` → un segno sul gettone (`.sl-segno`), che si cambia senza rifare la figura. Un gioco che non lo usa non ha niente di diverso (nemmeno l'elemento). La riga sotto arriva dal gioco in `extra`.
  - **Interruttore**: `ALBO_CORONA` in js/games/asta.js (false = la saletta di prima). Prove cr1, cr2 (`preferiti/asta-corona.js`).

---

# 🏆 La classifica degli allenatori (19 dic 2026, chat «📊 Numeri», dal Cervello)

**Aperta a tutti il 20 dic 2026** (novità v641, insieme a «🔎 Trova la partita»; il proprietario: «metti online per tutti quanti questa cosa di trovare la partita e i gradi di ogni allenatore»): `ALLENATORI = "tutti"`. L'avviso «⚠️ Firebase ha rifiutato i punti…» resta solo per IL PAPPONE; la regola di Firebase contro chi bara non c'è ancora (la mette il proprietario). Con l'apertura la Mini Asta chiama anche `partita({ …, amici: true })` (chat di «Trova la partita», `allenatoriAmici` in asta.js): a fine partita online tra amici (anche la stanza che ha toccato «🔎 Cercate altri allenatori») chi tiene la partita conta le persone vere col profilo ancora al tavolo, una per telefono (`amiciAl` nella foto); da 3 in su ogni telefono chiede i suoi punti col posto della classifica finale (Bot compresi). Mai in «Gioca coi Bot» né sullo stesso telefono.

## Le decisioni del proprietario (le sue parole tra virgolette, riportate dal Cervello)
- «la classifica da scalare mi piace tantissimo…»; «deve essere fatta veramente bene», «deve essere proprio bella da vedere». Il motivo per giocare da soli con «🔎 Trova la partita» (lancio su TikTok).
- **Mensile**, dieci gradini dal basso: Terza Categoria, Seconda Categoria, Prima Categoria, Promozione, Eccellenza, Serie D, Serie C, Serie B, Serie A, Champions.
- Punti per il posto: tanti al 1°, meno al 2°, meno al 3°, **l'ultimo perde punti**; chi esce a metà = ultimo.
- Contano **SOLO** le partite di «Trova la partita» (tavolo da 4): niente punti in stanza privata, in «Gioca coi Bot» o entrando in gruppo con gli amici. **Cambiato il 20 dic 2026**: le partite online tra amici danno punti, ma meno (vedi «👥 I punti anche tra amici, ma meno» qui sotto).
- Il grado si vede in saletta sotto il nome, in partita e nella Mini Asta (il proprio, «con i punti che ti mancano»).
- La voce «Classifica» del menu sotto diventa questa pagina: «togliere la classifica dei trofei» (resta raggiungibile da «👥 Amici e trofei»; la pagina Trofei non cambia).
- Una classifica per gioco in futuro; ora solo la Mini Asta.
- Proposta del Cervello (da confermare col proprietario): a inizio mese si scende di 2 gradini invece di ripartire da zero; i primi del mese nell'albo d'oro.

## I numeri (simulazione: D:/SG-allenatori/sim.js, risultati in sim-risultati.txt)
| Gradino | Punti per entrarci |
|---|---|
| Terza Categoria | 0 |
| Seconda Categoria | 80 |
| Prima Categoria | 180 |
| Promozione | 300 |
| Eccellenza | 430 |
| Serie D | 570 |
| Serie C | 720 |
| Serie B | 880 |
| Serie A | 1.050 |
| Champions | 1.400 (poi si continua a salire, per il primo posto del mese) |

| Dove sei | 1° | 2° | 3° | 4° |
|---|---|---|---|---|
| Terza → Prima | +40 | +25 | +10 | −5 |
| Promozione → Serie D | +35 | +18 | 0 | −15 |
| Serie C → Serie B | +30 | +10 | 0 | −34 |
| Serie A → Champions | +28 | +8 | 0 | −42 |

- **Protezioni**: sotto 0 non si va; fino a Prima Categoria il gradino raggiunto non si perde; dopo ogni promozione 3 partite in cui non si scende. A inizio mese si riparte 2 gradini più giù (per ogni mese passato), coi punti della soglia.
- **Il terzo non perde mai** (19 dic, il Cervello, dalle parole del proprietario: «tanti punti al primo, un po' di meno al secondo, un po' di meno al terzo, e l'ultimo li deve perdere»): nei gradini alti il 3° fa 0 e la difficoltà sta sul 4°.
- **Simulazione** (4.000 persone per tipo, 30 giorni; «bravo» = 1° il 40% delle volte, «medio» = 25% come contro 3 Bot): a 3 partite al giorno il bravo è in Serie A il giorno 21, Champions il 29%; il fortissimo (1° il 50%) Serie A il giorno 18, Champions 86%; il medio finisce in Serie C. A 10 al giorno il medio arriva in Serie A (59%) ma in Champions solo il 7%. A 1 al giorno tutti tra Eccellenza e Serie D: nessuno sprofonda.

## Com'è fatto
- **Il pezzo del cuore** `js/cuore/allenatori.js` (`SGCuore.allenatori`): `partita({ gioco, id, posto, posti, uscito, mostra, attesa })` a fine partita, una volta per `id` (anche chiamata due volte: niente punti doppi; senza id, una sola chiamata ogni 2 minuti); `mio(gioco)`, `etichetta(n)`, `classifica(gioco)`, `albo(gioco)`, `pagina()`, `rigaModo(g)`, `perJoin(gioco)`, `sottoNome(n)`, `mostraEsito(esito)`. Un gioco nuovo = una riga in `GIOCHI`.
- **I dati**: nel profilo privato `allenatori.<gioco> = { m: "2026-12", p punti, n partite, s partite di protezione, u: gli id delle ultime 20 partite, x gradino più alto }` (una lista di testi: niente liste dentro le liste); nella scheda pubblica `al_<gioco>` = mese×100.000 + punti (un campo solo per tutti i mesi, letto con minimo e massimo: nessun indice nuovo) e `alx_<gioco> = { m, n }`.
- **Le letture**: la classifica = i primi 10 del mese (10 letture, tenute 3 minuti; dal 19 dic, prima erano 50); se non ci sono, una lettura per ognuno che ho sopra, al massimo 150, per il mio posto (poi «oltre il 150°»); l'albo = i primi 3 di ogni mese chiuso (3 letture a mese, tenute sul telefono per sempre). Il mese è quello di Roma, dall'ora del sito.
- **Contro chi bara** (chi legge scarta le righe impossibili): più di 40 punti a partita oltre la partenza, più di 60 partite al giorno, il mese delle partite diverso da quello dei punti. La protezione vera è la regola di Firebase qui sotto («🔒 La regola di Firebase»).
- **Dove si vede**: la voce «Classifica» del menu sotto (`schermataAmici()` senza scheda → la pagina nuova, con «👥 Amici e trofei» in fondo per la classifica di prima); la riga «Allenatore di Eccellenza · ti mancano 115 punti per la Serie D» in «Come giocate?» della Mini Asta (sopra i riquadri); il grado nel «join» (`msg.al`, rete.js) e sotto il nome in saletta (`p.grado`, saletta.js: lo mette sul giocatore la Mini Asta, che è di «Trova la partita»); lo svelamento a fine partita (+N punti che contano, la barra che va al bordo, poi «🎉 Promosso in Serie D!» o «Retrocesso…», lo stesso ritmo qualunque sia l'esito).
- **La pagina è la lista, niente podio** (19 dic 2026, il proprietario, tramite il Cervello: «A me non è che fa molto impazzire in realtà il podio, cioè mi piace la classifica che si vede normale per tutti»): delle due proposte (foto 360x640 in D:/SG-allenatori/foto: A = la lista, B = il podio dei primi tre e poi la lista) resta la A, uguale per tutti; il podio è tolto dal codice (niente interruttore). I primi tre restano nella lista con 🥇🥈🥉.
- **Solo i primi dieci, più me** (19 dic 2026, sera; il Cervello ha proposto «la classifica mostra i primi dieci, più la tua riga con la tua posizione; i Bot hanno sempre meno punti del decimo», il proprietario: «Sì, i primi dieci più me, coi Bot sotto il decimo»). Il perché: in «Trova la partita» i tavoli si completano con circa 50 Bot fissi coi nomi da persona e nell'app per ora non si scrive che sono Bot; in classifica ci sono SOLO persone vere, quindi la lista è corta e i Bot stanno sempre sotto il decimo, così la loro assenza non salta all'occhio. La pagina: i primi dieci del mese (🥇🥈🥉 e gli stemmini) e sotto, staccata (⋯), la riga di chi guarda col suo posto vero («52°»), se non è già tra i dieci; niente altre righe, niente «vedi tutti», niente numero degli iscritti; se le persone sono meno di dieci si vedono quelle che ci sono. L'albo d'oro non cambia.
- **👥 I punti anche tra amici, ma meno** (20 dic 2026, notte; il proprietario: «noi siamo un party game, quindi principalmente uno dovrebbe giocarci tra amici e dovremmo invogliare al fatto di giocare tra amici… è chiaro che uno si può mettere d'accordo e salire. O facciamo che danno meno punti»; sui tre paletti proposti dal Cervello: «Sì, fallo fare così, solo il punto 2 cambia, non far contare solo le prime 3 partite, ma fai contare le prime 5.»). Una partita «tra amici» = stanza online privata (o tavolo amichevole) con almeno 3 persone vere col profilo, ognuna dal suo telefono; sullo stesso telefono e coi Bot non conta. Le regole: 1) **meno punti, nessuno perde**: 1° +20, 2° +10, tutti gli altri 0, su ogni gradino; mai punti tolti, nemmeno a chi esce a metà (prende 0); 2) **contano le prime 5 del giorno** (il giorno di Roma, come le altre cose giornaliere): dalla sesta 0 punti, e lo svelamento lo dice; 3) **con gli amici si sale fino alla Serie D**: mai oltre un punto sotto la soglia della Serie C (719); chi è già in Serie C o più su prende 0: dalla Serie C in su si sale solo con «🔎 Trova la partita». Tra amici non si retrocede, le 3 partite protette dopo una promozione non si consumano, e si può essere promossi (fino alla Serie D, con le sue 3 partite protette).
- **Com'è fatto (tra amici)**: lo stesso `partita({ gioco, id, posto, posti, uscito, amici: true })` (lo chiama la Mini Asta, chat di «Trova la partita»; senza `amici` tutto come prima; con meno di 3 posti non conta). Il contatore nel profilo privato, nello stesso oggetto: `ag` = il giorno, `an` = quante tra amici quel giorno (contano tutte, anche la sesta e chi esce; una volta per `id`). Interruttori in allenatori.js: `AMICI_PUNTI = [20, 10]`, `AMICI_GIORNO = 5`, `AMICI_FINO = 5` (la Serie D). Lo svelamento tra amici: in alto «👥 Classifica allenatori · tra amici · 1° posto» (o «sei uscito a metà»), poi i punti come sempre e, insieme all'annuncio, una riga piccola col perché: «Tra amici nessuno perde punti · partita 3 di 5 che contano oggi», oppure «Hai già fatto le 5 partite tra amici di oggi: da domani contano di nuovo», oppure «Con gli amici si arriva fino alla Serie D: dalla Serie C in su si sale con «🔎 Trova la partita»» (sempre più esiti, e arriva solo dopo i punti). Nella scheda «🪜 I gradini» la tabella dice «🔎 In «Trova la partita», a tavolo da 4…» e sotto una riga per gli amici.
- **La regola di Firebase va bene così** (20 dic): tra amici al massimo +20 in una volta, e la regola preparata ne lascia salire 40 ogni 5 minuti (+20 basta che siano passati due minuti e mezzo dall'ultima scrittura dei punti: una partita della Mini Asta dura di più); il tetto 719 sta sotto i 920 del mese nuovo; gli 0 punti passano sempre. Il testo preparato non cambia (provato in al8 con la copia in JS).
- **I punti del decimo per i Bot**: `cuore.allenatori.decimo(gioco)` → i punti del decimo di questo mese, oppure `null` se in classifica ci sono meno di dieci persone o il dato non è ancora arrivato (allora i Bot restano al primo gradino: lo decide «Trova la partita», che lo usa con questo nome). Non fa mai aspettare: dà quello che c'è in memoria (tenuto anche sul telefono, `sg-allenatori-decimo`, e valido solo nel mese giusto) e, se ha più di 10 minuti, lo rinfresca dietro le quinte con la stessa lettura della pagina (10 letture, più quelle del mio posto; al massimo un tentativo al minuto anche senza internet). Ogni volta che si apre la pagina si aggiorna anche lui.
- **Gli stemmi dei gradini** (19 dic 2026: li ha fatti il proprietario con Gemini, accesi con `STEMMI_FOTO = true`): `carte/allenatori/stemma-0.webp` … `stemma-9.webp`, 300x300, 119 KB in tutto. Dal più povero al più ricco: Terza grigio ferro, Seconda bronzo scuro, Prima bronzo lucido, Promozione verde, Eccellenza turchese con una stella, Serie D blu con l'alloro, Serie C viola e oro, Serie B lampone e oro, Serie A tutto oro con la corona, Champions ghiaccio e argento con cinque stelle e la corona. Il fondo bianco è tolto (anche l'alone a raggi della Champions: ritagliata lungo il bordo d'argento, la luce dietro è un'ombra azzurra leggera nel CSS, solo nello stemma grande); tutti con lo scudo largo il 70% del quadrato, in basso, e sopra lo stesso spazio per la corona, così nella lista non saltano. Si rifanno dagli originali con `D:/SG-allenatori/stemmi/ritaglia.js` (fogli di controllo `controlla.js`, `zoom.js`). Le misure: 104 px nel riquadro grande e nello svelamento, 38 nella scheda dei gradini, 36 in «Come giocate?», 20 nella lista, 16 sotto il nome in saletta. Se un'immagine non arriva torna lo scudetto col CSS col colore del gradino e la sigla.
- **Interruttore** `ALLENATORI` in allenatori.js: `"proprietario"` = solo IL PAPPONE (per tutti gli altri l'app è quella di prima: menu, «Come giocate?», join, nessun punto), `"tutti"`, `false`. Si apre a tutti insieme a «Trova la partita», quando lo dice il proprietario.
- **Prove** `prova-nel-browser/allenatori/prove.js`: al1 (un amico: tutto come prima), al2 (punti, niente doppi, scheda, svelamento, promozione), al3 (protezioni e mese nuovo), al4 (la pagina con 70 allenatori finti, albo, gradini, «Come giocate?»), al5 (le foto), al6 (la regola di Firebase copiata in JS: 60 partite vere, il mese nuovo, la prima volta, il 3° a zero, una vittoria troppo vicina rifiutata e sistemata dopo, le altre scritture, 8 trucchi), al8 (tra amici: 1° +20, 2° +10, 3° e 4° a 0, chi esce 0, la sesta del giorno 0, niente doppi, il giorno dopo, in due non conta, il tetto a 719, Serie C e A a 0, la promozione con la protezione, niente retrocessione, «Trova la partita» uguale, la copia della regola di Firebase, lo svelamento e la scheda dei gradini; foto amici-*.png), al7 (dieci più me staccato al 52°; io 6° tra i dieci senza riga staccata; in cinque si vedono cinque righe; `decimo` prima `null` e subito, poi il numero giusto con una lettura sola anche chiamato 50 volte, `null` con meno di dieci e col dato del mese prima).

## 🔒 La regola di Firebase contro chi bara (19 dic 2026, PUBBLICATA il 20 dic 2026)
**PUBBLICATA il 20 dic 2026**: l'ha messa il proprietario dalla console (risposta «Success»), col testo qui sotto. Nella stessa pubblicazione è entrata anche la regola dei «📊 Numeri» (`match /numeri/{id}`, docs/regole-comuni.md); `profili`, `richieste` e `traslochi` sono rimasti uguali. Il testo pubblicato ha la stessa logica di quello preparato il 19 dic, scritto senza `alOk` e senza la mappa vuota: la creazione (`allow create`, la scheda che non c'è ancora) passa da `alNuova`, l'aggiornamento (`allow update`) da `alVa`. Rifatto il conto caso per caso: per chi gioca è identico (anche la prima partita in assoluto su una scheda nuova, fino a 920 con l'ora del server).
Il proprietario ha detto sì (tramite il Cervello) e la mette LUI dalla console; nessuna chat tocca Firebase. **Prima la app, poi la regola**: la app che scrive `al_t` (l'ora del server) a ogni scrittura dei punti è online dal 19 dic sera (master, senza novità); la regola è stata messa dopo.
- **Cosa dice**: i punti `al_astafanta` di una scheda possono cambiare solo così: **giù** quanto si vuole (non aiuta a barare); **su** al massimo **40 punti ogni 5 minuti** passati dall'ultima volta (8 al minuto) e mai più di **200** in una volta; a un **mese nuovo** (o la prima volta) si riparte con al massimo **920** (Champions meno due gradini = 880, più una vittoria). Ogni cambio di punti deve portare `al_t` = l'ora del server; `al_t` non si può mettere a un'altra ora né togliere finché ci sono i punti. Non è il «−42…+40, una scrittura ogni 5 minuti» chiesto all'inizio, ma la stessa cosa detta in un modo che non blocca mai chi gioca davvero: con «una scrittura ogni 5 minuti» una partita persa o rifiutata lasciava la scheda indietro rispetto al telefono e da lì in poi ogni scrittura usciva dai limiti (bloccato per tutto il mese); così invece la partita dopo recupera da sola. Chi bara con un programma sale al massimo come uno che vince sempre, una partita ogni 5 minuti (e chi legge scarta più di 60 partite al giorno).
- **Le scritture di oggi che devono passare sempre** (la regola le guarda una a una): la scheda che si pubblica (nome, gettone, livello, trofei) e tutti i `scriviScheda` (record e vittorie della Mini Asta, la casa, la commessa) non toccano `al_astafanta` né `al_t` → passano; chi non ha mai giocato alla classifica (niente `al_astafanta`) → passa; la prima scheda di un profilo nuovo (il documento non c'è) → passa; la cancellazione dell'account (scheda cancellata o sostituita con `{ cancellato: true }`) → passa; la prima partita in assoluto → passa (fino a 920); il mese nuovo → passa; il 3° che fa 0 punti (punti uguali, ora nuova) → passa; una partita persa o uscito a metà → passa (giù); la app vecchia ancora aperta senza `al_t` → SOLO la scrittura dei punti è rifiutata (è un invio a parte, il resto della scheda non c'entra), e con la app nuova la partita dopo si sistema; oggi la classifica la usa solo IL PAPPONE.
- **Il testo VERO, pubblicato il 20 dic 2026** (nella scheda «Regole» di Firestore, al posto del vecchio blocco `match /pubblici/{uid}`: lettura per chi ha fatto l'accesso, scrittura solo del padrone):
```
    function alNuova(dopo) {
      return (!('al_t' in dopo) || dopo.al_t == request.time)
        && (!('al_astafanta' in dopo)
          || (dopo.al_astafanta is int && dopo.al_astafanta > 0
            && ('al_t' in dopo) && dopo.al_astafanta % 100000 <= 920));
    }
    function alVa(dopo, prima) {
      return alOra(dopo, prima) && (alUguale(dopo, prima) || alCambia(dopo, prima));
    }
    function alOra(dopo, prima) {
      return (!('al_t' in dopo) || dopo.al_t == request.time || ('al_t' in prima && dopo.al_t == prima.al_t))
        && (!('al_t' in prima) || !('al_astafanta' in dopo) || ('al_t' in dopo));
    }
    function alUguale(dopo, prima) {
      return !('al_astafanta' in dopo)
        || ('al_astafanta' in prima && dopo.al_astafanta == prima.al_astafanta);
    }
    function alCambia(dopo, prima) {
      return dopo.al_astafanta is int && dopo.al_astafanta > 0
        && ('al_t' in dopo) && dopo.al_t == request.time
        && (alMeseNuovo(dopo.al_astafanta, prima) || alStessoMese(dopo.al_astafanta, prima));
    }
    function alMese(x) {
      return x - x % 100000;
    }
    function alMeseNuovo(x, prima) {
      return x % 100000 <= 920
        && (!('al_astafanta' in prima) || !(prima.al_astafanta is int) || alMese(x) > alMese(prima.al_astafanta));
    }
    function alStessoMese(x, prima) {
      return ('al_astafanta' in prima) && (prima.al_astafanta is int)
        && alMese(x) == alMese(prima.al_astafanta)
        && (x <= prima.al_astafanta || alSale(x - prima.al_astafanta, prima));
    }
    function alSale(d, prima) {
      return d <= 200
        && ((!('al_t' in prima) && d <= 40)
          || (('al_t' in prima) && (prima.al_t is timestamp) && d * 7500 <= request.time.toMillis() - prima.al_t.toMillis()));
    }

    match /pubblici/{uid} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.auth.uid == uid && alNuova(request.resource.data);
      allow update: if request.auth != null && request.auth.uid == uid && alVa(request.resource.data, resource.data);
      allow delete: if request.auth != null && request.auth.uid == uid;
    }
```
- **La copia in JS** `regolaAl` in `prova-nel-browser/allenatori/prove.js` (al6, al8) segue il testo vero (dal 20 dic: scheda che non c'è → `alNuova`, scheda che c'è → `alVa`): se si cambia una, si cambia anche l'altra.
- **Come si controlla**: nel «Rules Playground» della console (niente account veri: un uid inventato, `prova-regola`) i casi che si possono simulare (una scheda normale passa, i punti senza l'ora o 99.999 punti no, leggere sì, senza accesso no); la scrittura vera dei punti col `request.time` il Playground non la sa fare, quindi la prova vera è una partita di «Trova la partita» di IL PAPPONE: se Firebase rifiuta i suoi punti, nella pagina «Classifica» compare «⚠️ Firebase ha rifiutato i punti della tua ultima partita» (`sg-allenatori-rifiuto`, solo IL PAPPONE) e nella lista è rimasto ai punti di prima.
- **Tornare indietro**: nella scheda «Regole» della console, a sinistra, l'elenco delle versioni pubblicate: si apre quella di prima e si ripubblica.
