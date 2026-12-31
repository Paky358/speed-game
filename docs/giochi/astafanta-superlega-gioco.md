# 🌍 Mini Asta: le «Grandi d'Europa» (nome provvisorio) — il gioco

Questo file è della chat che costruisce il modo nel gioco. I dati (le 30 squadre, le quotazioni, gli stemmi) li fa un'altra chat:
`docs/giochi/astafanta-superlega.md` e `data/fanta-superlega-2026.js`, sul ramo `superlega`.

## Le decisioni del proprietario (29 dic 2026 sera, col Cervello)
- «Vai, fai cominciare a costruire la Superlega»: un modo nuovo della Mini Asta, costruito SPENTO e nascosto.
- Si gioca identico alla Mini Asta di oggi (un'asta, una giornata di 10 partite, stessa durata), ma con un gruppo di **30 squadre** dei 5 grandi
  campionati, stagione 2026-27. A ogni partita il gioco ne pesca **20**: «così la Superlega è sempre varia… una volta può uscire il Como, una volta
  la Lazio, una volta il Tottenham».
- «Mettiamo in un posto che si vede dove ci sono le 20 squadre che partecipano».
- Inter, Napoli, Milan e Juventus ci sono sempre; le altre 16 a caso tra le 26, con almeno 2 squadre per paese.
- Il nome nell'app NON è deciso: sta in UN punto solo (`SL.nome` / `SL.corto` in js/games/asta.js, oggi «Grandi d'Europa» / «Europa»). Nei testi per
  chi gioca mai «Superlega», «Champions» né «UEFA».
- Per ora NIENTE album, figurine, pacchetti e trofei nuovi (vedi in fondo cosa servirebbe).

## Com'è fatto (29 dic 2026, ramo `superlega-gioco`)
- **Il gruppo è quello che c'è nel file** (29 dic sera, il Cervello: si allarga a circa 41 squadre, 10 italiane, 10 inglesi, 6 francesi, 8 spagnole, 7 tedesche): il gioco legge `SQUADRE30` (o, se manca, le squadre di `SQUADRE.squadre`) e i paesi da `LEGHE`; niente «30» scritto nel codice. La pesca ne prende sempre 20.
- **Interruttore** `SUPERLEGA = false` in js/games/asta.js: spento per tutti. Spento, la scelta non c'è, la stagione «superlega-2026» non si può
  usare (una foto che la dicesse gioca oggi) e la Mini Asta resta identica (prove sl1, sp1, st0, st1, st4, so5, gs0). `window.__superlega = true` la
  accende solo per prove e foto.
- **Una «stagione» in più** (`SL.id = "superlega-2026"`, pezzo `asta-superlega` = `data/fanta-superlega-2026.js`, che si scarica solo quando la si
  sceglie), fuori da `ELENCO_STAGIONI`: album, schede delle facce e «Trova la partita» non la vedono. `usaStagione` non mette i dati interi ma la
  **vista delle 20** (`vistaSL`: listone, squadre con la forza e campo solo di quelle 20): l'asta, la giornata, i Bot, le pagelle leggono 20 squadre
  come in Serie A e non cambiano.
- **La pesca** (`slPesca(seme)`): le 4 fisse, poi le altre in ordine a caso col seme, prima 2 per ogni paese che non ne ha ancora 2, poi le altre fino
  a 20. Il seme lo decide chi tiene la partita (`im.slSeme` nelle regole, `st.slSeme` nella partita): le 20 viaggiano nella foto (`vm.venti`) e nella
  copia per il vice, mai `Math.random` sui telefoni degli altri. Chi rientra, chi riprende la partita e chi guarda ha le stesse 20 (prove sl3, sl4).
  Conti su 3.000 semi: ognuna delle altre 26 esce dal 59% al 66% delle volte.
- **Una partita, altre 20**: sullo stesso telefono, appena si comincia, le regole ricordate prendono un seme nuovo (la volta dopo «Prepariamo la
  partita» ne mostra altre 20); online la rivincita ripesca.
- **La giornata**: le 10 partite col sorteggio di sempre (le ultime giornate non si ripetono), con in più le squadre di paesi diversi: circa una
  giornata su 4 può avere UNA partita tra due squadre dello stesso paese (`SL_STESSO = 0.25`: i derby possono capitare), mai di più. Su 400
  giornate: 73 con una partita tra squadre dello stesso paese, nessuna con due.
- **Sigle**: dove il nome non ci sta (barra della partita, risultati, figurine) la sigla del file (`SIGLE`: «MCI», «RMA»…) al posto delle prime 3 lettere.
- **Stemmi**: quelli veri delle 30 li porta la chat dei dati (`carte/asta-stemmi/<Squadra>.webp`, i nomi con spazi e accenti vanno bene). Finché uno
  manca, nell'elenco c'è un tondino coi due colori della squadra e la sigla.
- **L'asta**: stessi crediti e stesse regole di oggi, le fasce A/B/C dal file.
- **Sul podio**: niente trofei, album, figurine, pacchetti, pupilli, albo d'oro né classifica degli allenatori (si salva niente).

## Dove si vedono le 20 (due proposte da scegliere: `SL_PROPOSTA`)
- In «Prepariamo la partita», nel riquadro della stagione: il tasto «🌍 Europa» dopo «Oggi»; scelto, al posto della fascia dell'anno le 20 di questa
  partita e «🔀 Pesca altre 20» (lo tocca solo chi tiene la partita, prima di cominciare). Toccando l'elenco si apre il foglio con nome e stemma di tutte,
  per paese (✕ «Chiudi», anche col tasto indietro del telefono).
- Durante l'asta e la giornata la scritta in alto («🌍 Grandi d'Europa · 20 squadre ›», al posto di «⚽ Serie A 2017-18») si tocca e apre lo stesso foglio.
- **Proposta A** («griglia»): 5 stemmi per riga, la sigla piccola sotto. **Proposta B** («per paese»): una riga per paese, il nome del paese e gli
  stemmi in fila. Fogli: `D:/SG-superlega-gioco-prove/fogli/` (360x640, 412x915, computer), accanto a com'è oggi la scelta della stagione.

## Cosa aspetta i dati veri
- Il file vero (`data/fanta-superlega-2026.js` del ramo `superlega`): finché non c'è, per provare si mette nella cartella il finto
  (`.agents/skills/prova-nel-browser/preferiti/superlega/finto.js`, fatto da `fai-finto.js`: le squadre già raccolte più le altre fatte con calciatori
  di Serie A del passato rinominati), SENZA salvarlo. Il ramo di questo lavoro ha la riga `pezzo("asta-superlega", …)`: per costruire il sito serve
  prima il file vero (si unisce il ramo `superlega`).
- Gli stemmi delle 30 (la chat dei dati). Quello che serve al gioco è scritto in `D:\SG-superlega\raccolta\SERVE-AL-GIOCO.md`.

## Cosa servirebbe per album, figurine, pacchetti e trofei (da decidere)
- Album: le figurine dei 30 club (le facce le fa già il motore), una chiave d'album sua (`al_superlega2026`), la pagina delle squadre straniere e le città
  dietro le carte (oggi solo italiane).
- Pacchetti: un pacchetto suo o lo stesso del giorno; le figurine che escono solo dalle 20 della partita o da tutte le 30.
- Trofei e albo d'oro: separati da quelli della Serie A, o insieme; la classifica degli allenatori a parte.

## Prove
`prova.js --porta <porta> --carica preferiti/asta.js,preferiti/asta-superlega.js --prova sl0,sl1,sl2,sl3,sl4` (sl9 = le foto delle proposte).

## Coi dati veri (29 dic 2026 sera)
- Portato nel ramo `superlega-gioco` il file dei dati del ramo `superlega` (salvataggio b7186252: 41 squadre, 1.041 calciatori) e i suoi stemmi; il ramo `superlega` non è stato toccato. Il file e gli stemmi NON sono nel salvataggio di questo ramo: arrivano col ramo dei dati quando si uniscono.
- Prove coi dati veri: sl0 (gruppo di 41; le 37 non fisse escono dal 41% al 47% delle partite; 80 giornate su 400 con una partita tra squadre dello stesso paese, mai due), sl2 (19 stemmi veri su 20 nella pesca provata), sl3 online OK.
- Le italiane non hanno i colori nel file: il gioco usa quelli della Serie A di oggi (va bene così).
- Mancano ancora gli stemmi di Augusta, Friburgo, Betis, Real Sociedad e Siviglia: al loro posto il tondino coi colori e la sigla.
- Dalla revisione dell'online (Opus): sistemati la rivincita (le 20 che si vedono sono quelle che si giocano), chi tiene la partita e ricarica (riparte subito con le sue 20), le fasce oro/argento/bronzo (calcolate su tutto il gruppo), la pesca delle carte come oggi, mai in «Trova la partita».
- Dalle foto della giornata coi nomi lunghi: la banda del gol in basso usa la sigla quando il nome è troppo lungo («⚽ GOL · SGE», «AVL 2-4 SGE»); solo in questo modo, la Serie A non cambia. Da guardare: la scheda all'asta («BVB VS COM» piccolo).

## Il ramo completo (29-30 dic 2026)
- Uniti nel ramo `superlega-gioco` il ramo dei dati `superlega` (dcf9ca48: quotazioni ribilanciate) e quello degli stemmi `claude/superlega-stemmi-807660` (b5b24868: 31 stemmi, prima e seconda maglia, sigle). I due rami non sono stati toccati. Ora il ramo si costruisce da solo.
- Il pezzo `asta-superlega` porta due file: i dati (`data/fanta-superlega-2026.js`) e le squadre della chat degli stemmi (`data/fanta-superlega-squadre.js`); quando ci sono tutti e due vincono maglie, sigle, paesi e nomi interi del secondo (`slSquadre`).
- **Le sigle**: quelle della chat degli stemmi (CIT, UTD, BIL, RBL, EIN, AST, MAR, LIO…), ma **Friburgo SCF** (FRI si confondeva con FRO del Frosinone). Tutte e 41 diverse (prova sl5).
- **La maglia di chi è in trasferta** (`slFuori`, solo in questo modo; la Serie A resta «in bianco quando i primi colori si confondono»):
  - chi è fuori cambia quando la sua maglia è vicina al primo colore di casa; se chi è in casa è a righe, anche al secondo (così Milan–Eintracht coi colori scambiati e Juventus/Newcastle contro una maglia bianca); se è lui a righe, quando il suo secondo colore è vicino al primo di casa;
  - prova in ordine la seconda maglia, l'altra divisa e la bianca, e mette la prima lontana (120) da tutti e due i colori di casa; se nessuna lo è, la più lontana, ma solo se è meglio della sua (Real Madrid–Juventus: la Juve resta a righe invece di andare in bianco contro il bianco);
  - le italiane non hanno la seconda: vanno in bianco come oggi.
  - Su 1.640 partite possibili tra le 41, chi è fuori cambia in circa 480: circa 276 con la seconda, 106 con l'altra divisa, 97 in bianco.
  - La maglia disegnata della seconda è quella vera (`«Squadra|2»`, `«Squadra|3»` in `SGAstaArte.stagione`).
- **Difetto trovato e chiuso**: in questo modo le italiane perdevano le righe in campo (Inter, Milan, Juve…), perché la tabella delle righe aveva solo le straniere; ora tengono quelle di oggi.
- **La carta all'asta coi nomi lunghi**: se «squadra 🆚 avversario» non ci sta, prima l'avversario in sigla, poi la squadra in sigla («BVB 🆚 COM») a grandezza normale, e solo dopo si rimpicciolisce (solo in questo modo).
- Prove nuove: sl5 (maglie e sigle), sl6 (online in 2, 3, 4 con chi guarda e chi ricarica, fino al podio), sl7 (stesso telefono in 3 fino al podio), sl8 (coi Bot fino al podio).

## La scelta a mano e la griglia (30 dic 2026, decisioni del proprietario)
- **La griglia (proposta A)**: scelta dal proprietario; la B (per paese) è tolta dal codice (`slProp()` dà sempre "A").
- **La scelta a mano** (il proprietario: «chi vuole giocare entra e gioca direttamente; chi si vuole mettere a scegliere le squadre deve farlo comodamente premendo una X sullo stemma, ad esempio del Siviglia. Al posto del Siviglia vuole il Frosinone, fa entrare il Frosinone»):
  - di base si parte subito con le 20 pescate tra le più forti (`slForti`: quelle col `LIVELLO` 1 nel file, quando ci sarà; finché non c'è, tutte quelle dei 5 campionati);
  - ogni stemma della griglia ha una piccola ✕ («Cambia <squadra>»): apre l'elenco di TUTTE le squadre, coi 6 gruppi in alto (il paese della squadra tolta già scelto) e la ricerca; quella toccata prende il posto; sempre 20 esatte;
  - la lista scelta sta nelle regole (`slScelte`): vince sul seme, resta la volta dopo (anche alla rivincita) e online la vede tutta la stanza (`vm.venti`); la fa chi tiene la partita (sono le sue regole);
  - «↩ Torna alle più forti» toglie la scelta e rimette le 20 pescate; «🔀 Pesca altre 20» pesca da capo (e toglie la scelta).
- **Il sesto gruppo «Resto d'Europa»** (Benfica, Porto, Sporting Lisbona, Ajax, PSV, Feyenoord, Galatasaray, Fenerbahçe, Celtic; i dati arrivano dalle altre chat): nella pesca di base non ha il minimo di 2 squadre; si aggiunge a mano o entra se il suo livello lo merita (senza `LIVELLO` nel file non entra da solo).
- Dalle foto coi nomi lunghi: «allo Metropolitano» e simili (l'articolo dei dati era sempre «allo») ora seguono il nome (`slArticolo`: «al Metropolitano», «all'Anfield», «allo Stamford Bridge», «alla Cartuja»; senza le parentesi); la radio con due stadi lunghi dice «Gol su due campi!», con uno solo lungo lascia lo stadio; in saletta la riga delle regole dice «🌍 Grandi d'Europa» e non «superlega-2026»; mentre arrivano i dati «Arrivano le squadre di Grandi d'Europa».
- Prove nuove: sl10 (la ✕, l'elenco, la ricerca, «Torna alle più forti», la scelta che resta), sl11 (online con le squadre scelte: tutti, anche chi guarda, le stesse 20).

## 30 dic 2026 (mattina presto)
- Le squadre scelte a mano restano sul telefono anche dopo una ricarica intera dell'app (`sg-fanta-europa-scelte`): toccando di nuovo «Europa» ci sono le stesse 20, con «Torna alle più forti». La stagione invece si sceglie ogni volta, come tutte le altre regole della Mini Asta (che dopo una ricarica non si ricordano). Prova sl12.
- Unito di nuovo il ramo degli stemmi (b7f027bc: le 85 straniere con stemma, maglie e sigle, Resto d'Europa compreso; tutte e 105 le sigle diverse) e il ramo dei dati (8c55c6de: rose complete, quotazioni rifatte). I dati hanno ancora 41 squadre e niente `LIVELLO`: il gioco usa solo quelle del file dei dati, quindi l'elenco con la ricerca ne mostra 41. Quando arriva il file con tutte le squadre e il livello: unirlo, la pesca di base prende già solo dal livello 1 (`slForti`), e rifare sl0, sl10 (l'elenco a 105 su 360x640), sl6.

## 30 dic 2026: online IN PROVA, solo IL PAPPONE
- Il proprietario (dal Cervello): «voglio gli aggiornamenti online al mio risveglio… hai il mio permesso per pubblicare»; il modo nuovo online IN PROVA, visibile SOLO a IL PAPPONE (come i temi in prova de L'Asta), per tutti gli altri la Mini Asta identica.
- `SL_PROVA = true` in js/games/asta.js: il tasto «Europa» lo vede solo IL PAPPONE (`slVede`); chi entra nella sua stanza gioca le sue 20 (`slAccetta`). I dati (pezzo `asta-superlega`, 1,9 MB) arrivano solo toccando «Europa». false = spento anche per lui.
- La pesca di base: livello 1 della `BASE` più Inter, Napoli, Milan, Juventus (oggi 26 su 107), almeno 2 per campionato grande; i gruppi nuovi del file (es. «Resto del mondo») entrano da soli nell'elenco (`slPaesi`), senza minimo.
- Con «Europa» gli anni vanno su tre righe: un filo di spazio tra le righe (solo con 13 gettoni), così ogni gettone prende il dito per 46 px.
- Prove: sl0-sl14 verdi a ×1 con 107 squadre (sl13: solo IL PAPPONE vede il tasto, ospite e profilo qualsiasi no e non scaricano niente; sl14: partita intera online ospitata da lui, senza l'interruttore delle prove). Batteria della Mini Asta: rosse solo pa0, pa1, pa3, nr0, nr1, nr2, dv1, so1, so3, so4 (rosse uguali anche sulla versione online: prove vecchie, L'Asta dei temi nascosta e «Trova la partita» cambiata) e gs1 (rossa anche online: il mezzo secondo che il proprietario non ha ancora deciso).

## 30 dic 2026: il modo «Nazionali» (in prova, solo IL PAPPONE)
- Il proprietario: «le nazionali sono chiaramente a parte e mettiamo 20 nazionali che si sfidano nella stessa giornata come fossero squadre di campionato».
- Nella riga «Stagione», accanto a «Europa», la voce «Nazionali» (`NZ` in js/games/asta.js, id `nazionali-2026`, pezzo `asta-nazionali` = data/fanta-nazionali-2026.js + data/fanta-nazionali-squadre.js). La vede solo chi vede Europa (`slVede`); i dati si scaricano solo toccandola.
- Lo stesso motore di Europa (`eSL` vale per tutti e due, `eNZ` solo per le nazionali): le 20 sono SEMPRE tutte, niente pesca, niente ✕, niente elenco da cambiare; mai mescolate coi club. Nella giornata niente regola «paesi diversi» (è solo per i club).
- I convocati che giocano in club che non abbiamo (`STIMATI`, 119) hanno il prezzo stimato e una faccia fatta a caso dal gioco (come chi non ha la faccia nelle stagioni passate): mai un buco.
- Il «Gol in…» delle nazionali: «in Brasile», «negli Stati Uniti». Il modulo scritto come «4-3-3» nel file si legge come quelli del gioco.
- Album, pacchetti e trofei fuori, come per Europa.
- Prove: sl15 (stesso telefono in 3), sl16 (Bot), sl17 (online in 2-3-4 con chi guarda e chi ricarica, IL PAPPONE ospita), sl13 (solo IL PAPPONE vede «Europa» e «Nazionali», gli altri non scaricano niente).

## 30 dic 2026: la riga «Stagione» con le voci nuove
- Il proprietario dal suo Galaxy (412): «c'è un po' di confusione nelle scritte» («Nazionali» finiva sopra «25-26»).
- Chi vede Europa e Nazionali ha «Oggi», «Europa» e «Nazionali» su una PRIMA riga loro, gettoni larghi quanto la scritta (stessa misura delle scritte degli anni); sotto gli anni 6 per riga, con la distanza tra le righe di sempre. Il tocco da 46 px viene dall'area di tocco. Per tutti gli altri la riga è identica a prima.
- Prove: so5 (anche: niente accavallato, scritte intere, 6 per riga, niente vuoto in più), sl18 (le foto a 360, 393, 412, stesso telefono e saletta). Foglio prima/dopo: D:/SG-superlega-gioco-prove/fogli/riga-stagione-360.png, -393, -412.

## 31 dic 2026: la top 20 fissa e «📋 Le mie liste»
- **La top 20** (il proprietario: «quando mettiamo europa lasciamo e scegliamo una top 20 fissa», «si possono cambiare ma se clicchi europa esce la top 20 scelta da noi», «diamo priorità alla serie A […] dato che il Fanta per adesso è principalmente in Italia», «va bene aggiungi l'atalanta»). In quest'ordine: Inter, Napoli, Milan, Juventus, Como, Roma, Lazio, Atalanta, Arsenal, Chelsea, Liverpool, Manchester City, Manchester United, Tottenham, Real Madrid, Barcellona, Atletico Madrid, Bayern Monaco, Borussia Dortmund, Paris Saint-Germain (`SL_TOP`). Ci sono tutte nei dati, con stemma, maglia e calciatori.
  - OGNI tocco su «Europa» le rimette (anche dopo averle cambiate o dopo una ricarica: la memoria dell'ultima scelta a mano, `sg-fanta-europa-scelte`, non c'è più: al suo posto le liste).
  - Poi chi ospita le cambia come prima: ✕ su uno stemma, «🔀 Pesca altre 20»; «↩ Top 20» (prima «Torna alle più forti») le rimette. La rivincita tiene quelle che c'erano (se erano pescate, ne pesca altre).
- **«📋 Le mie liste»** (il proprietario: «oltre ad aggiungere pesca altre 20, possiamo aggiungere un tasto le mie liste, così magari ognuno si può creare la lista con le 20 squadre che sceglie lui»): usarne una, crearla (20 squadre per paese o con la ricerca, poi il nome), rinominarla, cancellarla (con la conferma), «Salva queste 20 come lista».
  - Al massimo 5 liste, nomi fino a 20 lettere e tutti diversi. Il nome entra nella pagina solo come testo.
  - Nel profilo (`liste.europa`), così si ritrovano su ogni telefono; da ospite sul telefono (`sg-fanta-europa-liste`), e quando fa il profilo ci entrano. Ogni lista è UN testo solo, «Inter,Napoli,…|Nome»: nel Firestore vero niente liste dentro le liste (i nomi interi e non le sigle: nel file dei calciatori Monza/Monaco e Werder/Brentford hanno la stessa sigla, le distingue solo il file delle squadre). Una squadra che un giorno uscisse dal gioco si vede scritta nella lista e al suo posto entra la prima della top 20 che manca.
- **Chi entra** vede nelle regole della saletta «Europa» acceso e le 20 di chi ospita (dalla foto, `SL_OSP`), senza tasti; cambiano subito a ogni scelta. Prima vedeva «Oggi». Il nome della lista resta a chi l'ha fatta.
- Chi vedeva «Europa» quella notte: solo IL PAPPONE (aperta a tutti poche ore dopo, qui sotto).
- Prove: sl2, sl10 aggiornate; sl12 (le liste col profilo), sl20 (da ospite, poi nel profilo), sl21 (online in 2, com'è adesso; `--opz '{"tutti":1}'` col tasto per tutti).

## 31 dic 2026: «Europa» APERTA A TUTTI (novità v855), le Nazionali no
- Il proprietario: «dopo questi aggiusti apri a tutti la modalità europa, quella delle nazionali ce la studiamo un altro po».
- `SUPERLEGA = true` in js/games/asta.js: la voce «Europa» accanto a «Oggi» per tutti, anche da ospite senza profilo. `NZ_TUTTI = false`: le «Nazionali» le vede ancora solo IL PAPPONE (`nzVede`); chi entra nella sua stanza vede la voce solo mentre lui ospita lì (`voceNZ`) e la gioca, come prima. `window.__superlega` accende tutto e due solo per le prove; `SGSuperlega` c'è solo con quello.
- Per chi non vede le Nazionali la prima riga dice «Oggi» ed «Europa», sotto gli anni 6 per riga. I dati (1,9 MB) arrivano solo toccando «Europa».
- Una riga in «📖 Come si gioca». Fuori da «Trova la partita» e dalla classifica degli allenatori, come prima.
- **Restano da decidere** (non bloccano): figurine, pacchetti, trofei e albo d'oro in Europa (oggi niente, scritto nelle regole e nella novità); il nome («Grandi d'Europa», nella riga «Europa»); le quotazioni degli stranieri, che sono una nostra proposta; gli stemmi, marchi delle società; il Flamengo e il «Resto del mondo», che entrano solo a mano.
- Prove: sl1 e sl13 (chi vede cosa), sl22 (la saletta di tutti), so5 (la riga), **sl23** (nuova: due ospiti senza profilo, 412x915, coi tasti veri, dalle 20 nostre al podio) e **sl24** (nuova: le Nazionali viste da chi entra da IL PAPPONE).
