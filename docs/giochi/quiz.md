# 💡 Il Quiz (id `quiz`)

🧰 creato il 4 dic 2026 con `.agents/skills/nuovo-gioco/crea-gioco.js`: 2-10 giocatori, categoria «parole», solo online, chi arriva tardi «turno». Nasce NASCOSTO (in `GIOCHI_NASCOSTI`: lo vede solo IL PAPPONE; niente novità finché è nascosto). Il nome: «Lo Sapevo!» fino al 4 dic 2026 sera, poi **«Il Quiz»** (il proprietario: «Lo Sapevo mi piace, ma il quiz è più chiaro anche per i nuovi»); cambia solo quello che si legge, id e file restano `quiz`; «Si gioca al Quiz» lo fa `cuore.aGioco`.
Le decisioni su questo gioco (regole, scelte del proprietario, prove nuove) si scrivono qui, in fondo, con la data. Il lavoro di tutti i giorni (studio dei quiz di partenza, foto, video, copertina) sta in `D:/SG-quiz-prove/` (LEGGIMI.md lì e in `gioco/`).

- Il gioco: `js/games/quiz.js`. Le domande: `data/quiz-domande.js` (`SG_QUIZ_ARG` le 29 categorie, `SG_QUIZ_DOM` le domande `[difficoltà 1-3, domanda, GIUSTA, sbagliata ×3]`), fatte da `D:/SG-quiz-prove/domande/fai-dati.js` (non si cambiano a mano).
- Le prove: `.agents/skills/prova-nel-browser/quiz/prove.js` (`quiz-b1,quiz-b2,quiz-b3`). Foto e video di una partita: `quiz/foto.js --porta 8991 --dove … [--video]`.

## Come si gioca (4 dic 2026 sera: le decisioni del Cervello col proprietario, al posto di quelle del mattino)
Riassunto completo in D:/SG-quiz-prove/DECISIONI.md. La versione con la RUOTA (spinta col dito, 8 spicchi) è messa da parte, non buttata: D:/SG-quiz-prove/gioco/quiz-con-ruota.js (e il commit f7537e2f del ramo `quiz`).
1. **Il voto della categoria** (`votazione`, `vota`, `scegli`): prima di ogni giro escono 3 categorie (`OPZ`) e tutti votano dal telefono (8 s, `T_BASE.voto`; se votano tutti si va avanti subito). Vince la più votata; a pari voti (o nessun voto) una a caso, con la luce che salta tra le pari 1-2 s (`H.luce`: `seq` e `dur`, uguale su tutti i telefoni). Le 3 categorie cambiano ogni volta (prima quelle mai proposte nella partita, `H.offerte`) e una categoria già giocata non torna (`H.usate`). Chi guarda vede il voto ma non vota.
2. **3 domande per categoria** (`DOM_GIRO`), prima più facile, poi media, poi difficile (`ORDINE_D`), mai una già uscita nella partita; memoria delle uscite sul telefono di chi tiene la partita (`sg-quiz-uscite`, 5.000). Corta 4 categorie (12 domande), Normale 5 (15, di partenza), Lunga 7 (21).
3. **Rispondono TUTTI**, ognuno dal suo telefono, un tocco solo. Domanda, risposte e malus arrivano insieme. Quando hanno risposto tutti si va subito al risultato.
4. **I punti** (`valore`): il valore resta FERMO a 500 per i primi 4 s (`T_BASE.fermo`; erano 6 fino al 5 dic 2026, il proprietario: «500 fermi per 4 secondi»), poi scende fino a 0 in 12 s (`scende`), a passi di 10. Giusta = + il valore in quel momento; SBAGLIATA = − il valore in quel momento (sbagliata subito = −500); nessuna risposta = 0. Il totale può andare sotto zero. Il tempo lo misura il telefono di chi risponde.
5. **Il risultato**: «✅ Giusta! +420» (verde), «❌ Sbagliata: −380» (rosso), «⏰ Nessuna risposta: 0 punti»; sotto ogni risposta chi l'ha data coi punti col segno; i fumetti sui punteggi in alto (rossi quelli in meno). Si vede anche chi ha tirato cosa a chi.
6. Classifica: punti e giuste.

## I malus (4 dic 2026 sera)
- **4 a testa per tutta la partita** (3 nella Corta, `MANO_L`), uguali per tutti, NIENTE extra a chi è ultimo. Si hanno in mano dall'inizio (`daiMano`), a caso e di tipi diversi. Chi arriva tardi riceve i suoi quando entra. Nella foto della partita MAI le mani: ognuno riceve la sua con un messaggio privato (`mano`).
- **Quando si tirano** (`puoTirare`): PRIMA della domanda, durante l'annuncio della categoria (5 s, per la domanda 1 del giro) e durante il risultato della domanda prima (per la 2 e la 3). Alla PRIMA domanda della partita nessuno lancia malus (all'annuncio della prima categoria il vassoio è spento: «Alla prima domanda niente malus»). UNO a testa per domanda (`tirato`).
- **I limiti**: sulla stessa persona al massimo 3 malus insieme (`COLPI_MAX`), tutti diversi; ognuno può colpire la stessa persona UNA volta sola per categoria (`colpitiCat`, si azzera a ogni categoria nuova): il bersaglio è spento, «già colpito: alla prossima categoria». L'host lo controlla anche se un telefono manda la mossa lo stesso.
- **Ogni malus porta il nome di chi l'ha lanciato** («🟢 Melma da Paky», `.quiz-colpi`).
- **I malus coprono anche la domanda**, ma non fanno MAI toccare una risposta per sbaglio:
  - 🟢 **Melma** (rifatta il 5 dic 2026, il proprietario: «non vorrei che la melma coprisse tutto lo schermo… copre solamente i riquadri, così puoi pulire la parte centrale per vedere subito le risposte»): UNA CHIAZZA PER RISPOSTA (`mettiMelma`, `chiazza`, `disegnaChiazza`), col bordo irregolare e 2-3 gocce che colano sotto il riquadro; la domanda si legge. Si toglie strofinando: quando il centro del riquadro (dove c'è la scritta, almeno metà riquadro: `K.z`) è pulito all'80% (`MELMA.basta`), quella chiazza va via con lo «splat». Un tocco fermo dove ERA già pulito (si guarda prima di pulire, `pulitoIn`) passa sotto, sul ghiaccio o sulla risposta: un tocco fermo sulla melma vera non risponde mai. Le chiazze stanno in `.quiz-risp` sopra i loro riquadri (`posChiazza`, `posMelma`): seguono la giostra e lo schermo che cambia misura. Prova quiz-b5; foto prima/dopo con `quiz/melma-foto.js` in D:/SG-quiz-prove/melma;
  - 💣 **Bombe**: tre bombe camminano sullo schermo; il tocco prende la bomba, MAI la risposta sotto: esplosione e fumo per 2 s (`T_BASE.fumo`), poi un attimo di blocco;
  - 🧊 **Ghiaccio**: le risposte si leggono, ma il ghiaccio si rompe con 4 tocchi (dopo la rottura un attimo di blocco);
  - 🌀 **Giostra**: le risposte cambiano posto due volte (dopo ogni scambio un attimo di blocco, così il dito non prende quella arrivata al suo posto);
  - 🐛 **Tarlo**: si mangia un po' di lettere della domanda e delle risposte;
  - 🪞 **Specchio**: domanda e risposte allo specchio;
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
- I malus pesano poco sui punti (al più bravo tolgono circa 100 punti a partita, quasi niente sulla vittoria), perché il valore resta fermo a 500 per 6 s: sono soprattutto divertimento.

## Le prove
```
"C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8991 --carica quiz/prove.js --prova quiz-b1,quiz-b2,quiz-b3
```
- quiz-b1: online in 4 + Dina che guarda + Ugo che arriva a metà: nascosto agli altri, il voto della prima categoria in parità (la luce), niente malus alla prima domanda, sbagliata subito = −500, TRE malus su Luca (🟢 💣 🧊) che coprono anche la domanda e non fanno mai toccare una risposta per sbaglio, il nome di chi li ha tirati, la stessa persona colpita due volte nella stessa categoria NON passa («già colpito»), alla categoria dopo sì; la categoria più votata; mai una categoria ripetuta; classifica sotto zero e nuova partita.
- quiz-b2: chi tiene la partita ricarica mentre si risponde (domanda rifatta, il malus resta), poi si spegne: un amico porta avanti fino alla classifica.
- quiz-b3: la prova da solo. Giulia non la vede; IL PAPPONE contro Matt, Angela e Rosa fino alla classifica (15 domande): i Bot votano, rispondono giusto e sbagliato, gli tirano i malus (melma, bombe o ghiaccio compresi), lui ne tira uno a un Bot; niente XP né statistiche; «Un'altra prova» ricomincia; ‹ esce.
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
Restano da scegliere (non toccati): i «6 secondi a 500», gli avvisi «💥 Ti hanno colpito!» sopra i punteggi per 1,8 s, le risposte di chi guarda
in fondo allo schermo. Della parte comune (non del gioco): le pillole «🎉 Sei dentro!» e «… è tornato» coprono la riga in alto per 5 s.
Prova nuova **quiz-b4** (online in 7 + Dina che guarda): il +500 nel suo riquadro, niente scritte doppie, le carte ferme, la classifica stretta.
