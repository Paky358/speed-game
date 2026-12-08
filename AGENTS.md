# SPeeD GAME — istruzioni per chi lavora sul progetto (Claude, Codex, ecc.)

## Con chi parli
- Il proprietario **non è un programmatore** e parla **italiano**: rispondi sempre in italiano semplice, senza gergo tecnico e senza nomi di file o funzioni se puoi evitarli. Spiega cosa cambia **per chi gioca**, non come è fatto.
- Decidi e fai; racconta dopo, in breve. Chiedi solo quando una scelta cambia davvero il gioco.
- Testi dell'app: si dice "avatar" (mai "omino"); numeri grandi sempre col punto delle migliaia (1.000, 10.000).

## Cos'è
Una web app di party game da telefono (tanti giochi, uno per file), in JavaScript semplice: niente framework, niente npm, niente passaggio di compilazione per sviluppare.
- `index.html` carica i file dell'app (per provare basta servire la cartella con un qualsiasi server statico).
- **Il cuore e i giochi che si scaricano**: `js/core.js` più i suoi pezzi in `js/cuore/`, che si parlano con `window.SGCuore` (`cuore.X(…)`; una cosa nuova va nei blocchi «AI PEZZI DEL CUORE» / «al cuore»). I giochi NON stanno in `index.html`: in `js/elenco-giochi.js` ci sono i **pezzi** (i file di ogni gioco) e le **schede** (nome, icona, giocatori, modi…: le riscrive `.agents/skills/nuovo-gioco/elenco-giochi.js`, da rifare quando cambiano); il gioco arriva al primo tocco (`cuore.aspettaGioco(g, fn)` prima di `g.avvia`, `g.impostazioni`, `g.regole`). Per intero: `docs/struttura.md`.
- `js/net.js`: collegamento tra telefoni (broker MQTT pubblico, host-autoritativo). `js/studio.js`: lo studio del game show. `js/omino.js`: gli avatar. `js/nube.js`: profili su Firebase.
- `js/compagnia.js` (`SGCompagnia`): le Compagnie (memoria, link fisso, tessere della home, "Le tue compagnie", foglio nome ed emoji) e "Giocato di recente". Il core gli passa i suoi aiuti con `SGCompagnia.collega(api)` in `avviaApp`.
- `js/games/*.js`: un gioco per file, si registra con `SG.registra({...})` (vedi `docs/COME-SI-AGGIUNGE-UN-GIOCO.md`).
- `data/`: liste di contenuti e **`data/novita.js`** (il diario delle novità). `parole/`: vocabolario di Nomi, Cose e Città. `css/styles.css`.
- **Dove sta il resto**: le decisioni di ogni gioco in `docs/giochi/<id>.md` (tabella in fondo); l'online in `docs/online.md`; Revel House in `docs/revel-house.md`; stile, gettoni e Studio TV in `docs/stile.md`; prima schermata e «Come giocate?» in `docs/home.md`; le regole fisse per intero in `docs/regole-comuni.md`; le prove in `docs/prove.md`; com'è fatta l'app in `docs/struttura.md`.

## La direzione del progetto (decisa il 13 ott 2026)
- SPeeD GAME è prima di tutto una **raccolta di party game per le serate con gli amici** (stesso telefono e online). Non deve diventare una copia di Habbo.
- Il "mondo" (città a piedi, casa, casinò, circolo, negozio, attività come pesca e scavi) è un **contorno**: si cura e si sistema, ma **non si allarga**. Niente edifici, negozi, mobili o attività nuove, a meno che il proprietario lo chieda espressamente.
- **Ogni gioco si avvia dalla prima schermata in al massimo due tocchi**, senza camminare né aspettare.
- Il lavoro nuovo va sui **giochi**: giochi nuovi, entrare in una partita online più in fretta, tornei, partite belle da guardare.
- **Regola per ogni gioco (decisa il 15 ott 2026): si prende il gioco originale e lo si migliora.** Prima si studia bene com'era il gioco base (regole, round, cosa piaceva, cosa criticavano), poi lo si rifà fedele nello spirito ma migliore: più online, più contenuti, niente punti deboli dell'originale.
- **Solo i giochi** (11 nov 2026, il proprietario dopo una serata vera in 8 e il parere del suo amico esperto: «la gente aprirà l'app solo ed esclusivamente per i minigiochi»; la Mini Asta, il gioco più amato, è quello dove l'avatar si vede meno): avatar, casa, shop e Speed Coins da spendere sono CONGELATI (restano come sono, niente lavoro nuovo: diventeranno un progetto a parte più avanti). Tutto il lavoro va sui giochi: difetti, tempi morti (le animazioni dello Studio TV si accorciano), giochi nuovi.
- In futuro la casa diventa la **vetrina dei successi** (trofei e cose vinte nei giochi): così spinge a giocare invece di essere un gioco a parte.
- **Lo Studio TV è SPENTO** (12 nov 2026, «così tutto è più fluido»): l'interruttore è la riga `pezzo("studio", …)` di `js/elenco-giochi.js` (`js/studio-piatto.js` = spento, per tutti; `js/studio.js` = lo studio di prima, non cancellato). I giochi che fanno qualcosa di diverso senza studio guardano `SGStudio.piatto`. → `docs/stile.md`
- **La prima schermata**: tessere dei giochi due per riga senza descrizione, menu sotto (Giochi · Novità · Trofei · Classifica · Profilo; MAI dentro le partite), la città spenta per tutti (`CITTA_VISIBILE = false`); «Come giocate?» coi riquadri a misura fissa (`modo-fissa`) e «📖 Come si gioca» sotto. → `docs/home.md`
- **🧩 Prepariamo la partita** (6 dic 2026): per i giochi della lista `GIOCHI` di `js/cuore/prepara.js` una schermata sola prima della partita: la stessa testata (copertina, nome, passo; nella saletta il codice della Sala GRANDE), sullo stesso telefono chi gioca in fila coi gettoni col «+» (niente «La sala»), le regole nei riquadri di vetro, le regole fini in «⚙️ Altre regole» che dicono quante sono cambiate. Le regole del gioco si creano con `cuore.faiRegole` (mai `g.impostazioni` diretto); chi gioca cambia e le scelte restano (`aiuti.giocatori` vivo, `aiuti.alCambioGiocatori(fn)`). → `docs/prepara.md`
- **Lo stile «🌙 Notte vivace»**: fondo blu notte, riquadri di vetro scuro, lampone #e0225a come colore guida, un solo tasto lampone pieno per schermata, colori SOLO nelle variabili `--o-*`/`--n-*`, carattere Plus Jakarta Sans (mai corsivo né grazie). **I gettoni al posto degli avatar** (`GETTONI = true`: emoji 3D e 2 colori, `SGGettone`; i giochi non cambiano). → `docs/stile.md`

## Pubblicare = mettere su `master`
- `bash costruisci-versione-online.sh` crea `dist/` (`index.html` piccolo, il cuore, lo stile, le novità e un file per ogni pezzo dei giochi, tutti con l'impronta nel nome). Ogni push su `master` fa partire la pubblicazione su GitHub Pages: https://paky358.github.io/speed-game/
- Quindi **mettere qualcosa su `master` vuol dire metterlo online per tutti**: fallo solo quando il proprietario lo chiede ("pubblica").
- **🏠 Revel House**: l'app si chiama **Revel House** (https://revelhouse.it). Nei testi per chi gioca «Revel House»; il codice interno (`SG`, `sg-*`, nomi dei file) NON si rinomina. L'interruttore `FASE` in `.github/workflows/deploy.yml` si cambia SOLO quando lo dice il proprietario. I nomi nuovi dei giochi (27 nov 2026): cambia solo quello che si legge, id, chiavi e file restano; «Si gioca a…» con `cuore.aGioco`. I giochi nascosti stanno in `GIOCHI_NASCOSTI` (core.js). Trasloco, pagine per Google, accesso che non si perde: `docs/revel-house.md`.
- **Lanterne è di Mario** (il gioco di Mario De Viva, amico del proprietario, che ha l'accesso al progetto su GitHub). Dal 5 nov 2026 (il proprietario: «non dobbiamo pubblicare ed unire più noi i file di Lanterne di Mario») i suoi file li unisce e li pubblica SOLO la chat di Mario, da sola. Le nostre chat NON toccano, NON uniscono a mano e NON pubblicano i file di Lanterne (`js/games/lanterne.js`, `carte/lanterne/`, `carte/giochi/lanterne.jpg`, `dist/carte/lanterne/`) e non li mettono nei propri salvataggi: file di Lanterne non salvati trovati nella cartella si lasciano lì. Chi pubblica prima unisce comunque `origin/master` nel suo ramo (git non lascia sovrascrivere: se il push viene rifiutato, si unisce e si riprova): i cambi che Mario ha già pubblicato entrano così, e si tengono come sono.
- Ogni novità visibile va scritta in cima a `data/novita.js` (numero `v` +1), con parole per chi gioca.
- Messaggi di commit in italiano, dicendo cosa cambia per chi gioca.

## 🧠 Il Cervello e il suo registro (dal 26 ott 2026)
- La chat «🧠 Cervello» tiene il quadro di tutto il progetto in `docs/cervello.md`: limiti di consumo e regola del momento, cosa è online e cosa no, le chat aperte, la lista di tutte le cose da fare, il diario delle chat. Prima di cominciare un lavoro grande, guardare lì i limiti e la lista.
- **Il Cervello NON lavora mai** (regola fissa del proprietario, 8 nov 2026: «se lavori occupi memoria nella chat e io poi devo crearmi un nuovo cervello»): niente raccolte, fogli, foto, codice né aiutanti che producono. Fa solo registro, prompt per le altre chat, controlli e consigli; ogni lavoro, anche piccolo, va a una chat apposta.
- **Il lavoro della notte (regola fissa del proprietario, 5 nov 2026):** quando il proprietario affida al Cervello un lavoro da fare di notte, il Cervello lo gestisce da solo e pensa PRIMA a tutto quello che serve, perché la mattina il lavoro dev'essere pronto. Avvia TUTTE le chat della notte nel turno in cui il proprietario sta ancora scrivendo: dopo, da un turno svegliato da un avviso (un'altra chat che finisce), l'app non lascia aprire chat nuove. Il 5 nov lo studio TV non è partito e il PC è rimasto acceso 6 ore a vuoto. I lavori indipendenti partono insieme, in cartelle diverse. Quelli in fila vanno nella stessa chat («finito A, fai B»). Quello che non si può fare di notte si dice prima che vada a dormire.
- **Quando una chat finisce un lavoro, salva o pubblica, scrive una riga nel diario di docs/cervello.md; i limiti e la lista delle cose da fare stanno lì.** La riga va in cima al diario (formato: `data ora · chat · salvato / PUBBLICATO · cosa (novità vN) · salvataggio`) e si mette nello stesso commit dei propri file. Le altre parti del registro le aggiorna solo il Cervello.

## Due computer (PC fisso e portatile)
Il proprietario lavora con Claude da due computer, tenuti allineati da GitHub. Quando il PC fisso è acceso gli scrive anche dal portatile (Remote Control): il lavoro allora resta sul PC fisso.
- Si lavora sul ramo **`lavori-in-corso`**, mai direttamente su `master` (che è il sito online). Se il ramo manca, crealo da `master`.
- All'inizio di ogni sessione: `git fetch` e porta `lavori-in-corso` alla versione di GitHub. Se l'altro computer aveva salvato qualcosa, dillo in una riga.
- "Salva il lavoro" (e comunque prima di chiudere o cambiare computer): commit e push di `lavori-in-corso`. Il sito non cambia.
- "Pubblica": costruisci, prova, unisci `lavori-in-corso` in `master` e fai il push di tutti e due.
- La memoria di Claude è diversa su ogni computer: le decisioni importanti si scrivono qui o in `data/novita.js`.
- Il portatile è lento (processore A4, 4 GB): prove nel browser leggere, e chiudi i server di prova quando non servono.

## Regole fisse (valgono ovunque)
- **Le decisioni su un gioco si scrivono nel suo file `docs/giochi/<id>.md`, non qui; qui solo le regole che valgono per tutti.** Un gioco che non ha ancora il file: lo si crea (titolo, poi le decisioni con la data e le parole del proprietario tra virgolette). Una regola comune nuova: una riga qui, il testo intero in `docs/regole-comuni.md`; le cose dell'online in `docs/online.md`.
- **Niente scorrimento per giocare** e niente titolo in alto nei giochi: il tavolo prima di tutto. I giochi a tutto schermo usano `height: var(--alt)` (l'altezza vera dello schermo, misurata da core.js).
- **🖥️ Sul computer** (7 dic 2026, novità v548): solo con mouse, schermo largo (da 900 px) e in orizzontale la colonna dei giochi è `--col` = altezza × 0,78 (da 600 a 920 px) e la prima schermata e le `.scelta-giochi` sono larghe (4-5 tessere per riga): blocco «🖥️ REVEL HOUSE SUL COMPUTER» in fondo a css/styles.css. Telefoni e tablet NON cambiano. MAI zoom né transform sulla colonna (il mouse deve colpire dove clicca). Un gioco non scrive 600 fisso: usa `SG.colonna()` (600 sul telefono). Prove pc1-pc3 e foto in `prova-nel-browser/computer/` (prova-pc.js confronta il telefono con una copia senza modifiche sulla porta 8973).
  - **Giro 2** (7 dic 2026, chat «💻 Tutti i giochi belli sul computer»):
    - `SG.computer()` in core.js è LA domanda «sono sul computer?» (la stessa media del blocco CSS): ogni gioco la usa, mai un controllo suo.
    - **Le scritte.** Sul computer `testiComputer()` (core.js) cambia le scritte mentre compaiono: «Tocca …» → «Clicca …», «un tocco» → «un clic», «col dito» → «col mouse» (`cliccaTesto`). Restano il turno («Tocca a te», «tocca all'altro») e «una palla tocca la sponda»; «tocca a ritmo» diventa «clicca a ritmo». Se il computer non conosce la moneta 🪙 (emoji del 2020: Windows 10 la mostra come un quadratino vuoto) lì diventa 💰 (`monetaNo` in core.js: si prova a disegnarla).
    - **La colonna larga.** Un gioco che la vuole la chiede con `#app:has(> .schermata.g-<id> …){max-width:var(--col-largo)}` dentro la stessa media.
    - **I ritocchi del giro**, tutti dentro la media del computer: i giochi senza studio (`.st-vista` di studio-piatto.js) larghi quanto la colonna; le griglie di Tris (fino a 640 px) e Quattro in Fila (fino a 680) crescono con lo schermo; il tavolo del Black Jack (`.bj-wrap`) largo quanto la colonna; in Indovina il Paese la foto resta grande mentre si scrive (niente tastiera del telefono).
    - **Le versioni larghe, ACCESE** (8 dic 2026, novità v554; il proprietario: «Sì, sì, vai, miglioralo per PC come meglio credi»). Interruttore `PC_LARGO` in ognuno (false = la colonna di prima): la Linea del tempo in ORIZZONTALE (timeline.js: blocco «🖥️ SUL COMPUTER» nel suo stile, `orizz()`, `centraLinea`, `rotellaOrizz`: la rotellina la porta a destra e a sinistra; le carte della linea si misurano sull'altezza libera con le unità del contenitore, `cqh` su `.tl-scroll`: larghe fino a 360 px, foto 16:10 sopra, scritte fino a 22 px; dietro lo sfondo di Gemini `carte/linea/sfondo-computer.webp` (1920 di larghezza, sotto i 150 KB) col velo scuro, SOLO se il file c'è: `sfondoPc`); la Scopa, la Scopa a coppie e lo Scopone a tavolo largo (scopa.js: fino a 6 carte per fila in tavola, la mano dello Scopone su una fila sola, quando lo spazio è più largo che alto ×1,1); il Poker col tavolo ovale in orizzontale (poker.js). Parole in Codice col tabellone largo (ordine.js: `#app:has(> .schermata.g-ordine .or-tab)`, carte di traverso, parole fino a 30 px in `adattaScritte`; la saletta resta nella colonna) (novità v555); lo stadio della Mini Asta largo (asta.js: maxischermo, squadre e tasti in una fascia di `--col-largo`, le rose di tutti insieme, 4 per fila, 6 da 9 in su, `formaGriglia`; novità v555; la giornata resta a tutta larghezza e le pagelle stanno al centro, grandi, novità v556); Disegna e Indovina con la lavagna alta quanto lo schermo e a destra strumenti, chat e giocatori (scarabocchio.js, classe `pc`; novità v557). Il Black Jack largo (`PC_LARGO` in blackjack.js) resta SPENTO: col tavolo largo il posto di chi gioca finiva fuori dal panno. Per le foto e le prove `window.__pcLargo = true` accende anche gli interruttori spenti.
    - **Strumenti** in `prova-nel-browser/computer/`: `giro.js` apre ogni gioco e lo fa andare avanti da solo col mouse, fotografando inizio, metà e fine (`--stretto` = versioni larghe spente; i giochi solo online con due amici finti); `fogli-giro.js` i fogli prima/dopo; `prova-pc2.js` (pc4 = telefono identico nei giochi toccati, pc5 = la Linea in orizzontale, pc6 = le scritte «Clicca»); `tl-foto.js`, `foglio.js`.
- **Niente lampeggio**: a ogni mossa si aggiorna solo la parte che cambia, mai tutta la schermata.
- Vibrazione: MAI mentre si scorre né al semplice appoggio del dito (era quello il fastidio). SÌ quando si tocca per scegliere e SÌ nei momenti di gioco che contano, per renderli più vivi: rivelazione dei voti, jolly riuscito, tanti punti, zero punti, vittoria (chiarito dal proprietario il 15 ott 2026). Brevi, mai a raffica.
- **↻ Tira giù per ricaricare, con la conferma** (v506): il «tira giù» del telefono è SPENTO in tutta l'app; al suo posto ↻ e «🔄 Vuoi ricaricare la pagina?». Nelle partite solo nei giochi di `GIOCHI_SI` in js/cuore/ricarica.js (quelli che non trascinano il dito): un gioco nuovo si aggiunge lì solo dopo aver controllato che non trascina niente. → `docs/regole-comuni.md`
- **◀ Il tasto «indietro» del telefono** (v527, js/cuore/indietro.js): chiude fogli e finestre, poi fa il ‹ del core, nei giochi la loro uscita: MAI una partita persa per un tocco. Un gioco nuovo: l'uscita in alto a sinistra come ‹ (o aria-label «Esci»), il ✕ dei suoi fogli con aria-label «Chiudi», i pannelli «tocca per chiudere» in `TOCCA_PER_CHIUDERE`. → `docs/regole-comuni.md`
- **Account del proprietario: IL PAPPONE.** Coi giochi che hanno `provaDaSolo: true` può giocare da solo (un gioco si aggiunge solo dopo averlo provato con un giocatore); tenendo premuta una tessera riordina i giochi per tutti. → `docs/regole-comuni.md`
- **Bot**: nei tasti, nelle regole e nei menu sempre **"Bot"** («🤖 Gioca col Bot», «Contro il Bot»), MAI «gioca con Matt» o un altro nome; in partita i bot del gruppo fisso (`SG.bot.prendi(n, { livello, escludi })` in js/cuore/bot.js, con emoji e colore fissi), mai nomi inventati dal gioco. → `docs/regole-comuni.md`
- Scene animate grandi: animare solo transform/opacity, sfondi e luci su canvas.
- **Sopra le cose che si muovono o si ridisegnano spesso le faccine vanno in FOTO, mai come SVG** (l'apertura delle buste della Mini Asta scattava su tutti i telefoni). → `docs/giochi/astafanta-asta.md`
- **Le immagini ferme le fa Gemini** (regola fissa del proprietario, 3 dic 2026: «se nello sfondo l'immagine non si deve muovere, facciamolo fare a Gemini che lo fa meglio»). Sfondi dei temi, copertine e scene di fondo NON si disegnano col codice. La chat prepara il testo da dare a Gemini (misure, dove resta lo spazio libero, niente scritte) e il posto dove mettere il file; il proprietario la genera e la manda. Finché non arriva, sotto c'è un fondo scuro semplice. Col codice si disegna solo quello che si muove o cambia durante la partita.
- **MAI nelle scritte il nome di un gioco protetto** (Pictionary, Codenames, Taboo, Red Flags…) né di programmi di altri. → `docs/revel-house.md`
- **Ogni scritta ha più di un esito** (il proprietario, 14 nov 2026: «se un'azione con una scritta ha come risultato sempre la stessa cosa, vuol dire che è uno spoiler»): ogni annuncio deve poter finire in almeno due modi, e fino all'esito scene, tempi e scritte sono identiche. **Niente spoiler**: online nessuno vede come va a finire prima degli altri. → `docs/giochi/astafanta-giornata.md`
- **Online, quello che vedono tutti lo decide chi tiene la partita**: frasi, scene e ordini col seme, MAI `Math.random()` per una cosa che vedono tutti; MAI l'ora dei telefoni presa così com'è (gli orologi sono diversi: nella foto i secondi che mancano, o l'ora di chi tiene la partita convertita). → `docs/online.md`, `docs/giochi/astafanta-giornata.md`
- **Online, nessuna schermata resta ferma**: ogni attesa di un tocco ha un tempo (`t.contoAvanti`); le eccezioni volute dal proprietario sono scritte nel file del gioco. MAI chiudere la partita su `onErrore`. Chi tiene la partita è `t.mioId` (mai `"host"` scritto fisso). → `docs/online.md`
- **Nel Firestore vero niente liste dentro le liste**: un dato salvato nel profilo è al massimo una lista di numeri o testi (un pacchetto della Mini Asta non si apriva mai; i telefoni finti lo accettano). → `docs/giochi/astafanta-album.md`
- **L'Asta: RIALZO DA SOLI sempre permesso** (regola fissa del proprietario, 13 e 16 ott 2026: "te lo dirò per sempre"): chi ha già l'offerta più alta può rialzare se stesso, anche più volte di fila; temi e fantacalcio, stesso telefono e online. MAI rimettere il blocco "non si rilancia contro sé stesso". → `docs/giochi/asta.md`
- **Mini Asta: NIENTE «📣 A chiamata»** (16 ott 2026: tutti chiamerebbero un top per reparto). → `docs/giochi/astafanta.md`
- **Mini Asta: chi aggiorna il listone** sposta chi esce nel gruppo `U` (MAI cancellato, MAI nel gruppo X) e scrive chi entra anche in data/album-arrivi.js; nell'album c'è SOLO chi c'è nel gioco. I calciatori del listone non si aggiungono né si tolgono senza il sì del proprietario. → `docs/giochi/astafanta.md`
- **Mini Asta: le scene nuove cambiano solo COME si vede**: la giornata e i punti non cambiano, e fino al tiro tutto è uguale in ogni esito (prova sp1). Coppe, figurine e pacchetti si salvano SOLO sul podio, solo online con almeno 2 persone. → `docs/giochi/astafanta-azioni.md`, `docs/giochi/astafanta-album.md`

## Giochi online (ognuno dal suo telefono)
- **Un gioco nuovo parte SEMPRE dal kit** (4 dic 2026, il proprietario: «un codice fisso per la creazione di ogni gioco nuovo, così da risparmiare token»): `"C:\Program Files\nodejs\node.exe" .agents/skills/nuovo-gioco/crea-gioco.js <id> "<Nome>" --giocatori 2-10 --categoria festa --modi online,locale` crea il gioco vuoto (nascosto), le sue righe nell'elenco e in core.js, le prove di base già verdi, `docs/giochi/<id>.md` e il LEGGIMI di lavoro col testo per Gemini della copertina; poi si scrive solo nelle parti «QUI». In cima alla skill `nuovo-gioco` la carta di una pagina coi punti da non dimenticare; l'esempio di gioco completo resta `modello-gioco-online.js`.
- La prima schermata di ogni gioco è «Come giocate?» (i modi in `modi`; «Online» lo aggiunge il core per i giochi di `GIOCHI_ONLINE` e apre la Sala della serata). L'host tiene lo stato e manda a tutti una foto (vm) con gli id dei giocatori e la `fase`; gli altri mandano solo le mosse; chi rientra torna con lo stesso id. A fine partita `t.risultato` e i tasti di `t.tastiFine` (mai disegnati a mano). I messaggi che cominciano con «__» sono del core.
- Sala della serata, Compagnia, host che cambia, ripresa (`riprende`, `riserva`), chi guarda e chi arriva tardi (`ritardatari`), «Chi vince resta», «Scegliamo insieme», amici online: tutto in `docs/online.md`.

## Aiutanti (agenti e workflow)
- **Il modello si scrive sempre** (`model`): **Sonnet** o **Haiku** per ricerche, controlli, liste, prove e foto; **Opus** solo dove serve la massima precisione (codice delicato: online, rete, il motore di un gioco); **Fable** solo se il proprietario chiede la perfezione totale. Deciso dal proprietario il 12 ott 2026 e ribadito il 22 ott («aiutanti Opus solo per le cose veramente complicate», «se serve prendi aiutanti Sonnet o Haiku»). Un aiutante senza `model` diventa Opus.
- **Pochi alla volta** (1-3; in un workflow al massimo 4-5 Sonnet insieme), niente revisore separato per ogni pezzo: una revisione finale sola. Prima di un lavoro grande guardare quanto resta del limite settimanale: «non possiamo sprecare il 40% settimanale in meno di 24 ore» (22 ott).
- **Gli aiutanti non toccano quello che non è loro**: MAI chiudere processi altrui (mai `taskkill /IM node.exe` o simili: il 22 ott ha spento le prove e i server di prova delle altre chat), mai sovrascrivere file che non hanno creato (nemmeno nelle cartelle di appoggio), nessun file del progetto se il compito è solo leggere. Nel prompt scrivere sempre «non modificare nessun file» e «ferma solo i processi che hai avviato tu».

## Trofei
Lista `TROFEI` in js/cuore/trofei.js (`{ gioco, livello, icona, nome, desc, stat, meta }`) più i contatori nei giochi, salvati con `SGNube.salvaProgressi(...)`. Le liste arrivano dal proprietario: prima di aggiungerle, controllare che si possano davvero ottenere e che i numeri non siano esagerati.
- I trofei di un gioco (le liste del proprietario, i conti) si scrivono nel file del gioco (es. `docs/giochi/astafanta-trofei.md`).

## Procedure dettagliate (skill)
In `.agents/skills/` ci sono le procedure passo passo: leggi quella giusta prima di cominciare.
- `nuovo-gioco`: creare un gioco nuovo o portarlo all'online (file da toccare, contratto, controlli finali).
- `prova-nel-browser`: provare l'app con un profilo finto e amici finti.
- `trofei`: aggiungere o cambiare trofei.
- `contenuti`: scrivere liste di parole, carte, domande e avvenimenti.
- Le skill che portano una decisione su un gioco la fanno scrivere in `docs/giochi/<id>.md`, non qui.

In `docs/appunti-claude.md` ci sono gli appunti di Claude sul progetto (decisioni prese gioco per gioco, come provare, il mini-server di prova in PowerShell): su un computer nuovo, leggili e salvali nella memoria.

## Come provare
Non ci sono test automatici: si prova nel browser. Per l'online si sostituiscono `SGNet.ospita/entra` con dei finti che registrano i messaggi, e `SGNube.profilo` con un profilo finto: **mai** usare password o account veri.
- **Edge invisibile** (solo sul PC fisso): `"C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta <porta> --prova <scenari> --rifai`. UNA prova alla volta su tutto il PC (se un altro sta provando si aspetta in fila). **`--veloce 3`** (al massimo 5) per le prove con timer lunghi, MAI con quelle che misurano millisecondi, fotogrammi, orologi o processore; un NO a ×N si rifà a ×1. Dopo una modifica si prova solo il pezzo toccato più 2-3 prove vicine; la batteria lunga, a ×1, solo prima di pubblicare. Per intero: `docs/prove.md` e la skill `prova-nel-browser`.

## Dove sono le decisioni di ogni gioco
Ogni gioco ha (o avrà) il suo file `docs/giochi/<id>.md`, con l'id di `js/elenco-giochi.js`. Le decisioni più vecchie, gioco per gioco, sono anche in `docs/appunti-claude.md`.

| Gioco | id | File |
|---|---|---|
| 🔨 L'Asta (temi: Zombie, Colpo in Banca) | `asta` | `docs/giochi/asta.md` |
| ⚽ Mini Asta del Fanta | `astafanta` | `docs/giochi/astafanta.md` (indice) → `-asta`, `-giornata`, `-azioni`, `-facce`, `-trofei`, `-album`; anche `docs/diario-stagione-2017.md` |
| 📜 La linea del tempo | `timeline` | `docs/giochi/timeline.md`; anche `docs/diario-linea-tempo-16nov.md` |
| 🎡 La Ruota Fortunata | `ruota` | `docs/giochi/ruota.md`; senza studio in `docs/stile.md`; anche `docs/ruota-giro3-piano.md` |
| 🏷️ Indovina il prezzo | `prezzo` | `docs/giochi/prezzo.md` |
| 📡 Stessa Lunghezza d'Onda | `lunghezza` | `docs/giochi/lunghezza.md` |
| 🤨 Una Vita Perfetta… Quasi | `sipero` | `docs/giochi/sipero.md` |
| 😂 Memata | `memata` | `docs/giochi/memata.md` |
| 🤥 La Balla Colossale | `balla` | `docs/giochi/balla.md`; anche `docs/balla/` |
| 🃏 Black Jack | `blackjack` | `docs/giochi/blackjack.md` |
| 🕵️ Parole in Codice | `ordine` | `docs/giochi/ordine.md` |
| 🕵️ L'Infiltrato | `impostore` | `docs/giochi/impostore.md` |
| 🍹 Indovina il Paese | `dadoveviene` | `docs/giochi/dadoveviene.md` |
| 🐑 Tutti d'Accordo | `pecoranera` | `docs/giochi/pecoranera.md` |
| 🎱 Biliardo (nascosto) | `biliardo` | `docs/giochi/biliardo.md` |
| 🎯 Indovina il Numero (nascosto) | `stima` | `docs/giochi/stima.md` |
| 💡 Il Quiz (nascosto) | `quiz` | `docs/giochi/quiz.md` |
| 🧺 Tombola (nascosta) | `tombola` | `docs/giochi/tombola.md`; la voce del nonno anche in `D:/SG-tombola-prove/voce/` |
| ⚽ Calcio a Dischi | `calciobiliardo` | `docs/giochi/calciobiliardo.md` |
| 🎨 Disegna e Indovina | `scarabocchio` | `docs/giochi/scarabocchio.md` |
| 🧱 Il Muro | `muro` | `docs/muro/` |
| 🏮 Lanterne | `lanterne` | di Mario: le nostre chat non lo toccano |
| ✍️ Nomi, Cose e Città · 🪜 La Scalinata · 🐎 Al Galoppo! · 🎯 Palla a Pendolo · 💣 La Patata Bollente · 🏒 Air Hockey · ⭕ Tris · ❌ Tris Gigante · 🟡 Quattro in Fila · 🚢 Battaglia Navale · 🃏 Scopa, Scopa 2 vs 2, Scopone · ♠️ Poker · 🤐 Taboo · 🔴 Palla Matta · 🎣 Gara di pesca · 🫵 Chi di Noi? · ☝️ Una parola sola · 🧺 Tombola · 🏟️ L'Arena | `nomicose`, `scalinata`, `horto`, `pendolo`, `patata`, `hockey`, `tris`, `trisgigante`, `drop4`, `navale`, `scopa`, `scopa2v2`, `scopone`, `poker`, `taboo`, `pallamatta`, `garapesca`, `chidinoi`, `unaparola`, `tombola`, `arena` | ancora nessun file: si crea `docs/giochi/<id>.md` alla prima decisione |
