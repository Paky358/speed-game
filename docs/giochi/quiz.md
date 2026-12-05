# 💡 Il Quiz (id `quiz`)

🧰 creato il 4 dic 2026 con `.agents/skills/nuovo-gioco/crea-gioco.js`: 2-10 giocatori, categoria «parole», solo online, chi arriva tardi «turno». Nasce NASCOSTO (in `GIOCHI_NASCOSTI`: lo vede solo IL PAPPONE; niente novità finché è nascosto). Il nome: «Lo Sapevo!» fino al 4 dic 2026 sera, poi **«Il Quiz»** (il proprietario: «Lo Sapevo mi piace, ma il quiz è più chiaro anche per i nuovi»); cambia solo quello che si legge, id e file restano `quiz`; «Si gioca al Quiz» lo fa `cuore.aGioco`.
Le decisioni su questo gioco (regole, scelte del proprietario, prove nuove) si scrivono qui, in fondo, con la data. Il lavoro di tutti i giorni (studio dei quiz di partenza, foto, video, copertina) sta in `D:/SG-quiz-prove/` (LEGGIMI.md lì e in `gioco/`).

- Il gioco: `js/games/quiz.js`. Le domande: `data/quiz-domande.js` (`SG_QUIZ_ARG` le 29 categorie, `SG_QUIZ_DOM` le domande `[difficoltà 1-3, domanda, GIUSTA, sbagliata ×3]`), fatte da `D:/SG-quiz-prove/domande/fai-dati.js` (non si cambiano a mano).
- Le prove: `.agents/skills/prova-nel-browser/quiz/prove.js` (`quiz-b1` … `quiz-b8`). Foto e video di una partita: `quiz/foto.js --porta 8991 --dove … [--video]`.

## Come si gioca (4 dic 2026 sera: le decisioni del Cervello col proprietario, al posto di quelle del mattino)
Riassunto completo in D:/SG-quiz-prove/DECISIONI.md. La versione con la RUOTA (spinta col dito, 8 spicchi) è messa da parte, non buttata: D:/SG-quiz-prove/gioco/quiz-con-ruota.js (e il commit f7537e2f del ramo `quiz`).
1. **Il voto della categoria** (`votazione`, `vota`, `scegli`): prima di ogni giro escono 3 categorie (`OPZ`) e tutti votano dal telefono (8 s, `T_BASE.voto`; se votano tutti si va avanti subito). Vince la più votata; a pari voti (o nessun voto) una a caso, con la luce che salta tra le pari 1-2 s (`H.luce`: `seq` e `dur`, uguale su tutti i telefoni). Le 3 categorie cambiano ogni volta (prima quelle mai proposte nella partita, `H.offerte`) e una categoria già giocata non torna (`H.usate`). Chi guarda vede il voto ma non vota.
2. **3 domande per categoria** (`DOM_GIRO`), prima più facile, poi media, poi difficile (`ORDINE_D`), mai una già uscita nella partita; memoria delle uscite sul telefono di chi tiene la partita (`sg-quiz-uscite`, 5.000). Corta 4 categorie (12 domande), Normale 5 (15, di partenza), Lunga 7 (21).
3. **Rispondono TUTTI**, ognuno dal suo telefono, un tocco solo. Domanda, risposte e malus arrivano insieme (i malus si mandano PRIMA, nella schermata dei poteri: sotto). Quando hanno risposto tutti si va subito al risultato.
4. **I punti** (`valore`): il valore resta FERMO a 500 per i primi 4 s (`T_BASE.fermo`; erano 6 fino al 5 dic 2026, il proprietario: «500 fermi per 4 secondi»), poi scende fino a 0 in 12 s (`scende`), a passi di 10. Sulla domanda si vede il NUMERO d'oro grande (dal 5 dic 2026 sera, al posto della lineetta: sotto). Giusta = + il valore in quel momento; SBAGLIATA = − il valore in quel momento (sbagliata subito = −500); nessuna risposta = 0. Il totale può andare sotto zero. Il tempo lo misura il telefono di chi risponde.
5. **Il risultato**: «✅ Giusta! +420» (verde), «❌ Sbagliata: −380» (rosso), «⏰ Nessuna risposta: 0 punti»; sotto ogni risposta chi l'ha data coi punti col segno; i fumetti sui punteggi in alto (rossi quelli in meno). Si vede anche chi ha tirato cosa a chi.
6. Classifica: punti e giuste.

## I malus (4 dic 2026 sera)
- **4 a testa per tutta la partita** (3 nella Corta, `MANO_L`), uguali per tutti, NIENTE extra a chi è ultimo. Si hanno in mano dall'inizio (`daiMano`), a caso e di tipi diversi. Chi arriva tardi riceve i suoi quando entra. Nella foto della partita MAI le mani: ognuno riceve la sua con un messaggio privato (`mano`).
- **Quando si tirano**: dal 5 dic 2026 sera nella SCHERMATA DEI POTERI prima di ogni domanda tranne la prima della partita (sotto); prima si tiravano all'annuncio della categoria e al risultato. UNO a testa per domanda (`tirato`). Nei testi per chi gioca si chiamano «poteri».
- **I limiti**: sulla stessa persona al massimo 3 malus insieme (`COLPI_MAX`), tutti diversi; ognuno può colpire la stessa persona UNA volta sola per categoria (`colpitiCat`, si azzera a ogni categoria nuova): il bersaglio è spento, «già colpito: alla prossima categoria». L'host lo controlla anche se un telefono manda la mossa lo stesso.
- **Ogni malus porta il nome di chi l'ha lanciato** («🟢 Melma da Paky», `.quiz-colpi`).
- 📐 **LA REGOLA DEI MALUS** (5 dic 2026 sera, il proprietario: «solo i rettangoli… devono avere il ghiaccio… le bombe devono girare solo attorno alle domande, non pure sopra, sotto… se no che senso ha?»; scritta anche in cima a `MALUS` nel gioco): un malus agisce SOLO dentro i 4 riquadri delle risposte; non tocca MAI le parti vuote dello schermo, la domanda, i punteggi o il numero dei punti; la domanda resta sempre pulita e leggibile; un malus non fa MAI toccare una risposta per sbaglio. Prova quiz-b8 (`X.malusFuori`), foto di ognuno a 360x780 con `quiz/poteri-foto.js --giro malus`.
- I malus (prima del 5 dic 2026 sera ghiaccio, bombe, tarlo e specchio prendevano anche la domanda o tutto lo schermo):
  - 🟢 **Melma** (rifatta il 5 dic 2026, il proprietario: «non vorrei che la melma coprisse tutto lo schermo… copre solamente i riquadri, così puoi pulire la parte centrale per vedere subito le risposte»): UNA CHIAZZA PER RISPOSTA (`mettiMelma`, `chiazza`, `disegnaChiazza`), col bordo irregolare e 2-3 gocce che colano sotto il riquadro; la domanda si legge. Si toglie strofinando: quando il centro del riquadro (dove c'è la scritta, almeno metà riquadro: `K.z`) è pulito all'80% (`MELMA.basta`), quella chiazza va via con lo «splat». Un tocco fermo dove ERA già pulito (si guarda prima di pulire, `pulitoIn`) passa sotto, sul ghiaccio o sulla risposta: un tocco fermo sulla melma vera non risponde mai. Le chiazze stanno in `.quiz-risp` sopra i loro riquadri (`posChiazza`, `posMelma`): seguono la giostra e lo schermo che cambia misura. Prova quiz-b5; foto prima/dopo con `quiz/melma-foto.js` in D:/SG-quiz-prove/melma;
  - 💣 **Bombe**: tre bombe camminano SOLO sopra e tra i 4 riquadri delle risposte (`zonaBombe`), mai sulla domanda, sul numero o sotto l'ultima risposta; il tocco prende la bomba, MAI la risposta sotto: botto e fumo per 2 s (`T_BASE.fumo`), anche loro solo sulle risposte, poi un attimo di blocco;
  - 🧊 **Ghiaccio**: una lastra DENTRO ogni riquadro delle risposte (`D.gelo`, una per risposta), ognuna col suo conto: 4 tocchi rompono solo quella che tocchi, le altre restano chiuse, poi si risponde (il primo tocco non risponde mai; dopo la rottura un attimo di blocco). Dal 5 dic 2026 sera (il proprietario: «il ghiaccio deve coprire un po' la risposta, non essere così visibile») la lastra COPRE: ghiaccio smerigliato fitto e la scritta sotto sfocata (classe `gelo` sul riquadro): si intuisce la forma delle parole, non si legge. Ferma non si muove niente; a ogni tocco il lampo dove tocchi, la lastra che trema e le crepe; alla rottura sei cocci (`COCCI`) cadono e svaniscono dentro il riquadro (solo spostamenti e dissolvenze) e la scritta torna nitida. Foto con `quiz/poteri-foto.js --giro ghiaccio`;
  - 🌀 **Giostra**: le risposte cambiano posto due volte (dopo ogni scambio un attimo di blocco, così il dito non prende quella arrivata al suo posto);
  - 🐛 **Tarlo**: si mangia un po' di lettere delle risposte (la domanda resta intera);
  - 🪞 **Specchio**: le risposte allo specchio (la domanda resta dritta);
  - ⏱️ **Fretta**: metà del tempo (2 s fermo, poi giù in 6 s).
- Un malus tirato a chi esce torna a chi l'aveva tirato.

## Online
Host-autoritativo dal kit: `riprende` e `riserva`. Se chi tiene la partita ricarica, la partita riprende dal passo di prima (`riparti`): il voto si rifà; una domanda a metà si rifà con una domanda NUOVA e i suoi malus tornano in arrivo (mai punti dati due volte). Chi arriva tardi entra dalla categoria dopo con 0 punti e la sua mano di malus (`prossimi`). Chi guarda col link vede tutto (niente vassoio, niente tocchi, targhetta del core).
Solo online, 2-10, niente Bot e niente «stesso telefono» (rispondono tutti insieme, ognuno dal suo). Unica eccezione: la prova da solo di IL PAPPONE, qui sotto.

## 🧪 Prova da solo (5 dic 2026, il proprietario: «metti che a Quiz l'account IL PAPPONE può giocare anche da solo, così lo provo»)
- In «Come giocate?» solo IL PAPPONE vede «🧪 Prova da solo» (`modi` con `soloPer` e `diretto`, come in Parole in Codice; per gli altri il gioco resta solo online da 2 a 10). Si parte subito, senza saletta né rete (`imp.modo === "prova"` in `host`: la rete è finta, niente `t.ricorda`).
- Lui contro 3 Bot del gruppo fisso (`SG.bot.prendi`), con le regole vere e 15 domande (la Normale, fissa). I Bot (`pianificaBot`, una volta per passo): votano una categoria a caso; rispondono con tempi diversi, una volta su 10 per niente, giusto il 72%, 60% e 48% delle volte (`BOT_BRAVI`), più lenti se colpiti; ai momenti dei malus ne tirano uno il 45% delle volte (`BOT_TIRA`), a lui 7 volte su 10 (`BOT_A_TE`) e, su di lui, prima melma, bombe o ghiaccio (ogni Bot ne ha uno in mano: `BOT_VISTOSI`). Lui li tira a loro come agli amici. Le regole dei malus (una volta per categoria, al massimo 3) valgono anche per i Bot.
- Niente classifica della serata, XP, statistiche né trofei (`fine` non chiama `t.risultato`). A fine prova «↻ Un'altra prova» (ricomincia subito coi stessi Bot) e «🏠 Esci»; ‹ chiede «Uscire dalla prova?».
Per le prove: `window.__QUIZ_TEMPI` (tempi più corti), `window.__QUIZ_GIRI` (quante categorie), `window.__quizForza` (le domande per testo), `window.__quizOpz` (le 3 categorie del voto), `window.__quizH()`, `window.__quizMani(id, tipi)` e `window.__quizMossa(id, mossa)` sul telefono di chi tiene la partita.

## Le domande (4 dic 2026 notte: 2.935 in 29 categorie)
29 categorie (`SG_QUIZ_ARG`): Calcio, Altri sport, Storia, Geografia, Cinema, Serie e programmi TV, Musica italiana, Musica dal mondo, Scienza, Corpo umano e biologia, Animali e natura, Cucina, Italia e tradizioni, Tecnologia e invenzioni, Arte, Libri e scrittori, Videogiochi, Cartoni animati, Anni 80 90 e 2000, Personaggi famosi, Motori e viaggi, Diritto e leggi, Spazio e astronomia, Miti e leggende, Fumetti e supereroi, Moda e stile, Numeri e logica, Lingua e modi di dire, Giochi e passatempi. Da 52 a 135 domande l'una.
- **Le fonti**: le mie (le prime 12 categorie dal Muro, `data/muro-domande.js`, con le sbagliate che mancavano aggiunte; le altre nuove con la fonte, le 8 di sera controllate con una seconda fonte web) e, dal 4 dic 2026 notte, le 1.678 della chat di riserva in 24 file (`D:/SG-quiz-prove/domande-gemini`: scritte a memoria da aiutanti, solo fatti sicuri, rilette da un critico; il perché di ogni scelta in `critica/` lì): le prime 18 quella notte, poi animali, arte, cartoni, cucina, libri e lingua. Un file nuovo in quella cartella entra solo quando lo si scrive in `GEMINI` di `fai-dati.js`.
- **Il proprietario vuole TANTE categorie ma mai due quasi uguali**: per questo Musica → Musica italiana + Musica dal mondo, Cinema e TV → Cinema + Serie e programmi TV (anche i programmi e i cartoni della TV), Scienza e corpo umano → Scienza + Corpo umano e biologia (i pianeti di Scienza in Spazio), Numeri e matematica + la Logica della chat di riserva → Numeri e logica (da sola la Logica, senza i calcoli, non arrivava a 50); col terzo gruppo Arte, libri e parole → Arte + Libri e scrittori (le parole in Lingua e modi di dire, i miti in Miti, Dylan Dog e Paperino in Fumetti), Videogiochi e cartoni → Videogiochi + Cartoni animati (con i film d'animazione di Cinema e i cartoni della TV di Serie e programmi TV), Animali → Animali e natura, Lingua italiana → Lingua e modi di dire. Dove va ogni domanda divisa: `D:/SG-quiz-prove/domande/critica/sposta-unione.json` e `sposta-unione2.json`.
- **I doppioni** (stessa domanda, o stessa risposta con la domanda quasi uguale), anche nella stessa categoria: 85 tolti nella prima unione (`critica/via-unione-doppi.json`), altri 57 nella seconda (`via-unione2.json`, `via-unione2-doppi.json` e `via-unione2-rovesci.json`: anche la stessa cosa chiesta al contrario, «Quale dea greca corrisponde a Venere?» e «Come si chiama a Roma Afrodite?», e lo stesso titolo in due categorie); di solito la copia nuova, perché le mie hanno la fonte controllata. `fai-dati.js` stampa ancora 349 coppie «possibili» (stessa risposta, qualche parola uguale): sono domande diverse (Traviata e Rigoletto sono tutte e due di Verdi), guardate una per una; e avvisa se una domanda da togliere non si trova più (testo cambiato).
- Tutte rilette da controllori (`D:/SG-quiz-prove/domande/critica`: `via-*.json` tolte, `correggi-*.json` corrette, `sposta-*.json` spostate, col perché). Nel gioco una sbagliata TOGLIE punti: nel dubbio la domanda si toglie.
- Regole per chi scrive e controlla: `D:/SG-quiz-prove/domande/ISTRUZIONI.md` e `CATEGORIE-NUOVE.md` (vera e sicura, 3 sbagliate sicuramente sbagliate dello stesso tipo, non invecchia, corta, niente politica di oggi; niente fede né testi sacri, la storia e la tradizione sì: crociate, santi patroni).
- Il file si rifà SOLO con `node D:/SG-quiz-prove/domande/fai-dati.js` (`--doppi file.json` scrive le coppie possibili; `--zitto` non le stampa). Le versioni di prima: `fai-dati-24cat.js` (24 categorie) e `fai-dati-27cat.js` (27). `--elenco file.json` scrive tutte le domande con la loro fonte.

## I conti (partite finte, D:/SG-quiz-prove/sim/sim.js, risultati in risultati.txt)
- Chi tocca una risposta a caso appena vede la domanda perde: in media −3.742 a partita, sotto zero 98 volte su 100.
- Il più bravo non vince sempre: in un gruppo vero (sanno 62%, 56%, 50%, 44% delle domande) vince il 46% in 4 e il 31% in 8.
- I malus pesano poco sui punti, perché il valore resta fermo a 500 per i primi secondi: sono soprattutto divertimento. Con 6 s toglievano al più bravo circa 100 punti a partita; con 4 s (dal 5 dic 2026, `sim/sim-4s.js`, `risultati-4s.txt`) circa 190, e il più bravo del gruppo vero vince il 50% in 4 (era il 46%): conta un po' di più chi sa e risponde in fretta.

## Le prove
```
"C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8991 --carica quiz/prove.js --prova quiz-b1,quiz-b2,quiz-b3,quiz-b4,quiz-b5,quiz-b6
```
- quiz-b1: online in 4 + Dina che guarda + Ugo che arriva a metà: nascosto agli altri, il voto della prima categoria in parità (la luce), niente malus alla prima domanda, sbagliata subito = −500, TRE malus su Luca (🟢 💣 🧊) che coprono anche la domanda e non fanno mai toccare una risposta per sbaglio, il nome di chi li ha tirati, la stessa persona colpita due volte nella stessa categoria NON passa («già colpito»), alla categoria dopo sì; la categoria più votata; mai una categoria ripetuta; classifica sotto zero e nuova partita.
- quiz-b2: chi tiene la partita ricarica mentre si risponde (domanda rifatta, il malus resta), poi si spegne: un amico porta avanti fino alla classifica.
- quiz-b3: la prova da solo. Giulia non la vede; IL PAPPONE contro Matt, Angela e Rosa fino alla classifica (15 domande): i Bot votano, rispondono giusto e sbagliato, gli tirano i malus (melma, bombe o ghiaccio compresi), lui ne tira uno a un Bot; niente XP né statistiche; «Un'altra prova» ricomincia; ‹ esce.
- quiz-b4: la caccia ai difetti (sotto). quiz-b5: la melma a chiazze (sopra). quiz-b1 controlla anche quello che vede chi guarda (✓ e chi tira a chi, sotto).
- quiz-b6: i trofei (sotto): niente prima della classifica, una volta, coi numeri giusti, mai per chi guarda, e chi ricarica sulla classifica non salva di nuovo. In quiz-b3 la prova da solo non salva trofei.
- Niente `--veloce` necessario: le prove usano già tempi corti.

## La caccia ai difetti (5 dic 2026, chat «🔍 Il Quiz e Indovina il Numero, caccia ai difetti», chiesta dal Cervello)
Partite intere fotografate (in 2, 4 e 8; chi guarda col link, chi arriva tardi, l'host che ricarica; 360x640, 360x780, 412x915) con
`D:/SG-difetti-nuovi/caccia-quiz.js`; foto, diario e fogli prima/dopo in `D:/SG-difetti-nuovi` (LEGGIMI lì). Corretti solo i difetti oggettivi:
- il «+500 / −380» del risultato sta SOPRA il numero dei punti, dentro il suo riquadro (`.quiz-bolla`, largo almeno quanto il numero, mai più
  piccolo durante l'animazione): prima saliva sulla riga in alto e sui nomi vicini;
- in alto mai «Domanda 1 di 3» (lo dice già la riga accanto alla categoria) e, per chi guarda col link, mai «Guardi» (c'è la targhetta);
- all'annuncio della categoria chi gioca legge solo «3 domande» (i malus li spiega il vassoio); chi guarda legge anche dei malus;
- quando tirano un malus gli ALTRI le mie carte non si rifanno (il vassoio si ridisegna solo quando cambia qualcosa che vedo);
- dopo il mio tiro niente avviso «🎯 Tirato a…» sopra i punteggi: il vassoio dice già «✅ Malus tirato a…»;
- nella classifica stretta (da 7 in su, due colonne) il nome non si taglia: le giuste stanno accanto ai punti.
Le scelte rimaste sono state fatte il 5 dic 2026 (sotto): 500 fermi per 4 secondi; «💥 Ti hanno colpito!» resta dov'è, sopra i punteggi per 1,8 s;
chi guarda vede anche il gioco dei malus. Della parte comune (non del gioco): le pillole «🎉 Sei dentro!» e «… è tornato» coprono la riga in alto per 5 s.
Prova nuova **quiz-b4** (online in 7 + Dina che guarda): il +500 nel suo riquadro, niente scritte doppie, le carte ferme, la classifica stretta.

## Le scelte del 5 dic 2026 (il proprietario, tramite il Cervello)
- **500 fermi per 4 secondi**, non più 6 (`T_BASE.fermo` 4.000, la Fretta 2 s): le regole lo dicono («per i primi 4 secondi»).
- **«💥 Ti hanno colpito!»** resta dov'è, sopra i punteggi per 1,8 s.
- **Chi guarda col link vede anche il gioco dei malus**: sul punteggio di chi ha già risposto una ✓ verde (mai COSA ha risposto: le risposte
  arrivano solo col risultato; chi gioca la ✓ non ce l'ha, ha già il bordo verde), e all'inizio della domanda, per 2,6 s sopra i punteggi, chi ha
  tirato cosa a chi («🟢 Paky → Luca», `avviso(null, nodi)`, `.quiz-tiro`). Chi guarda non ha mai i malus sul suo schermo.
- Le domande di storia e tradizioni religiose (crociate, santi patroni…) restano.

## 🏆 I trofei (5 dic 2026, per adesso quelli della proposta: D:/SG-quiz-prove/trofei-proposta.md; il proprietario: «poi li facciamo bene»)
In `js/cuore/trofei.js` (gioco `quiz`), sei famiglie da 4 livelli (🥉 🥈 🥇 💎), il Platino quando si hanno tutti:
| | numero (`stat`) | 🥉 | 🥈 | 🥇 | 💎 |
|---|---|---|---|---|---|
| 🧠 | giuste (`giuste`) | Testa Fina 10 | Secchione 100 | Enciclopedia Vivente 400 | Il Professore 1.200 |
| ⚡ | giuste quando vale ancora 500 (`a500`) | Prontissimo 1 | Fulmine 10 | Saetta 40 | Più Veloce della Luce 120 |
| 💣 | malus tirati (`tiri`) | Dispettoso 5 | Rompiscatole 50 | Sabotatore 200 | Il Flagello 500 |
| 🏆 | vittorie, almeno in 3 (`vittorie`) | Primo della Classe 1 | Campione del Quiz 5 | Re del Quiz 15 | Leggenda del Quiz 30 |
| 🎯 | 3 giuste su 3 in una categoria (`catPerfette`) | Tre su Tre 1 | Specialista 10 | Esperto di Tutto 40 | So Tutto Io 120 |
| 🛡️ | giuste con un malus addosso (`sottoMalus`) | Nervi Saldi 1 | Mente Fredda 15 | Impassibile 60 | Inossidabile 180 |
- I numeri li conta chi tiene la partita (`piu`, `H.stat`; un malus conta quando arriva davvero alla domanda); nella foto vanno SOLO a fine partita
  (`stat`, `pid`), e ognuno salva i SUOI sulla classifica, una volta sola (`salvaTrofei`: `trofeiSalvati` e `ultimaPartitaTrofei`, anche se ricarica).
  Mai prima della classifica (niente spoiler), mai per chi guarda, mai nella prova da solo, solo col profilo; servono almeno 2 giocatori.
- ⚡ Con 4 s i numeri di «a500» sono scesi (prima 5 · 50 · 250 · 750): nelle partite finte (`D:/SG-quiz-prove/trofei/sim-trofei.js`, `risultati-4s.txt`)
  un giocatore medio ne fa 0,84 a partita (con 6 s 5,6), uno forte 2,4 (7,4), uno debole 0,4 (4,2). Gli altri numeri restano quelli della proposta.

## 🖼️ La copertina (5 dic 2026)
`carte/giochi/quiz.jpg` (800x447) = la scena di Gemini (D:/SG-copertine/quiz/v1-gemini.jpg) con le scritte nostre nel carattere dell'app
(«QUANTE ZAMPE HA UN RAGNO?», 6, 8 sulla verde, 10 sotto il ghiaccio, 4 sotto la melma, «500» sulla moneta) e tagliata con la finestra spostata a
destra e un po' più in alto (moneta intera, la domanda sotto la targhetta «Quiz & parole»). Lavoro e prima/dopo in D:/SG-copertine/quiz (sezione «quiz» del LEGGIMI lì).

## ⚡ La schermata dei poteri e il 500 che scende (5 dic 2026 sera, il proprietario tramite il Cervello)
- **Il 500 che scende** (`tempoDom`, `.quiz-riga`, `.quiz-pt`): al posto della lineetta un NUMERO d'oro grande sotto la domanda: 500 fermo per 4 s, poi giù di 10 in 10 (`valore`); sotto 300 arancio, sotto 120 rosso. Con la Fretta è rosso dall'inizio e «corre» (trema) mentre scende. Quando rispondi si ferma sul valore con la ✓ (è quello che prendi se è giusta); allo scadere «0». Si cambia solo il numero, mai la schermata; sta sopra i poteri (melma, bombe, ghiaccio non lo coprono).
- **La schermata dei poteri** (fase `poteri`: `vaiPoteri`, `controllaPoteri`, `passa`; sul telefono `vistaPot`, `aggiornaPot`, `cartePot`, `sceltaPot`, `tiriPot`, `vola`): 8 s (`T_BASE.poteri`) prima di ogni domanda tranne la prima della partita; al risultato e all'annuncio non si tira più (all'annuncio della 1ª categoria si vedono i propri poteri spenti: «si mandano dalla domanda 2»).
  - Ognuno vede i SUOI poteri grandi: immagine, nome e cosa fa (`desc`); quelli già usati spenti («Già usato»; la mano di partenza arriva col messaggio privato, `tutte`).
  - Tocca un potere → «A chi lo mandi?» coi gettoni degli altri; chi non si può colpire è spento col perché («Già colpito: alla prossima categoria», «Ha già 3 poteri», «Ha già la Melma»). «‹ Indietro» prima di scegliere la persona. Toccata la persona, il potere vola sul suo punteggio in alto (solo transform e opacità), anche sui telefoni degli altri.
  - Tutti vedono chi ha già mandato cosa a chi (riga sotto); chi guarda col link e chi ha finito i poteri lo vedono in grande, con «⏳ Scelgono: …».
  - «Non tiro» per chi non vuole mandarne. Quando hanno deciso tutti quelli che possono (`chiSceglie`), la domanda arriva dopo 1,2 s (`poteriTutti`). Se nessuno ha poteri da mandare (o nessuno può colpire nessuno) la schermata non c'è.
  - I Bot della prova da solo decidono qui, tra 0,9 e 4,4 s.
- **Le immagini** dei poteri: per ora le emoji 3D grandi (`carte/emoji-grandi/`); quelle di Gemini (testi in D:/SG-quiz-prove/poteri/gemini-poteri.md) andranno in `carte/quiz/poteri/<nome>.webp` e si accendono in `POTERI_IMG`. Se un'immagine non arriva in 1,5 s (o dà errore) si vede l'emoji del telefono (`immagine`, `precarica`): prima sulle tesserine dell'annuncio Giostra, Melma e Fretta potevano restare vuote.
- Prove: quiz-b7 (il numero, la schermata dei poteri online in 3 + chi guarda, «‹ Indietro», «Non tiro», chi ha finito i poteri, nessuna schermata senza poteri); b1-b6 tirano nella schermata dei poteri. Foto prima/dopo (prova da solo, online in 3 + chi guarda, 360x780 e 360x640) con `quiz/poteri-foto.js --giro solo|online|immagini` in D:/SG-quiz-prove/poteri (`prima`, `dopo`, `immagini`).
