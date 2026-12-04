# 💡 Lo Sapevo! (id `quiz`)

🧰 creato il 4 dic 2026 con `.agents/skills/nuovo-gioco/crea-gioco.js`: 2-10 giocatori, categoria «parole», solo online, chi arriva tardi «turno». Nasce NASCOSTO (in `GIOCHI_NASCOSTI`: lo vede solo IL PAPPONE; niente novità finché è nascosto). «Lo Sapevo!» è il nome di lavoro.
Le decisioni su questo gioco (regole, scelte del proprietario, prove nuove) si scrivono qui, in fondo, con la data. Il lavoro di tutti i giorni (studio dei quiz di partenza, foto, video, copertina) sta in `D:/SG-quiz-prove/` (LEGGIMI.md lì e in `gioco/`).

- Il gioco: `js/games/quiz.js`. Le domande: `data/quiz-domande.js` (`SG_QUIZ_ARG` i 16 argomenti, `SG_QUIZ_DOM` le domande `[difficoltà 1-3, domanda, GIUSTA, sbagliata ×3]`), fatte da `D:/SG-quiz-prove/domande/fai-dati.js` (non si cambiano a mano).
- Le prove: `.agents/skills/prova-nel-browser/quiz/prove.js` (`quiz-b1,quiz-b2`). Foto e video di una partita: `quiz/foto.js --porta 8991 --dove … [--video]`.

## Come si gioca (4 dic 2026, deciso dal proprietario tramite il Cervello)
Il proprietario: la strada B (ruota con valori, ×2, puntate) era «troppa confusione». «Voglio che la ruota scelga argomenti… I poteri non devono andare solo a chi risponde bene… Ogni domanda vale gli stessi esatti punti. Per ogni categoria che esce sulla ruota… 3 domande. Un timer che parte da 500 e scala fino a 0… rispondono tutti… ognuno può lanciare dei malus agli altri… anche 3 malus insieme si possono dare» (ma la domanda mai illeggibile).
1. **La ruota** (`gira`, `fineGiro`): a ogni giro chi è di turno (a rotazione) la spinge col DITO (la ruota «si sveglia»: anello d'oro che pulsa); più forte la spinta più giri. Sceglie SOLO l'argomento: 8 spicchi presi a caso dai 16 argomenti a ogni partita, mai lo stesso due volte nella partita. Niente valori, ×2, puntate. Nessuno spinge in 9 s: gira da sola. Sotto la lancetta il nome dello spicchio che passa (tic a ogni spicchio).
2. **3 domande di fila** dell'argomento (`DOM_GIRO`), prima più facile, poi media, poi difficile (`ORDINE_D`), mai una già uscita nella partita; memoria delle uscite sul telefono di chi tiene la partita (`sg-quiz-uscite`, 5.000: prima le mai uscite, poi quelle uscite da più tempo).
3. **Rispondono TUTTI**, ognuno dal suo telefono, un tocco solo (niente ripensamenti). La domanda si legge 1,5 s, poi le 4 risposte e 15 s. Quando hanno risposto tutti si va subito al risultato.
4. **I punti** (`puntiPer`): ogni domanda vale uguale, 500 che scendono col tempo fino a 0 a passi di 10 (si vede il numero che scende). Sbagliata o nessuna risposta = 0, MAI punti in meno. Il tempo lo misura il telefono di chi risponde (la rete non pesa).
5. **Il risultato** (5,5 s): la giusta in verde, la mia sbagliata in rosso, sotto ogni risposta chi l'ha data; «✅ Giusta! +430» / «❌ Sbagliata: 0 punti» / «⏰ Tempo scaduto»; i «+430» salgono sui punteggi in alto.
6. **Quanto dura**: Corta 4 giri (12 domande), Normale 5 (15, di partenza, circa 8-10 minuti), Lunga 7 (21). Classifica: punti e giuste.

## I malus (4 dic 2026)
- **Arrivano a TUTTI allo stesso modo** (`dai`): uno a testa a ogni giro; dal 2° giro chi è ultimo (se non sono tutti pari) uno in più; al massimo 3 in mano (`MANO_MAX`). Se possibile uno che non si ha già. Nella foto della partita MAI le mani: ognuno riceve la sua con un messaggio privato (`mano`).
- **Si tirano** mentre la ruota gira, all'argomento, al conto prima della domanda e al risultato (non dopo l'ultima domanda): si tocca la carta, poi la persona. UNO a testa per domanda (`tirato`). Arrivano alla domanda dopo. Chi è stato colpito lo scopre solo quando parte la domanda («🧊 Luca ti ha tirato ghiaccio!», vibrazione); prima nessuno sa chi ha tirato a chi.
- **Sulla stessa persona al massimo 3 per domanda** (`COLPI_MAX`), tutti diversi: il 4° trova «Luca · pieno» (tasto spento, `pieni` nella foto).
- **La domanda resta SEMPRE leggibile**: i malus toccano solo le risposte, mai il testo della domanda (la prova lo controlla sul telefono di chi ne ha 3).
- I 6 malus: 🧊 **Ghiaccio** (2 risposte gelate, 3 tocchi per romperle), 🫧 **Schiuma** (sulle risposte, si toglie strofinando; un tocco dove è già pulito vale), 🌀 **Giostra** (le risposte cambiano posto al 33% e al 66% del tempo), 🐛 **Tarlo** (si mangia circa 4 lettere su 10 delle risposte, mai la prima), 🪞 **Specchio** (risposte allo specchio), ⏱️ **Fretta** (7 s invece di 15: i punti scendono il doppio più in fretta). A risultato le risposte tornano pulite per tutti.
- Un malus tirato a chi esce torna a chi l'aveva tirato. Sui punteggi in alto, durante la domanda, le icone dei malus ricevuti da ognuno (lo vedono tutti).

## Online
Host-autoritativo dal kit: `riprende` e `riserva`. Se chi tiene la partita ricarica, la partita riprende dal passo di prima (`riparti`): una domanda a metà si rifà con una domanda NUOVA e i suoi malus tornano in arrivo (mai punti dati due volte). Chi arriva tardi entra al giro dopo con 0 punti (`prossimi`) e riceve i malus del giro come gli altri. Chi guarda col link vede tutto (niente vassoio, niente tocchi, targhetta del core).
Solo online e niente Bot (deciso dal Cervello: il gioco sono gli amici che si tirano i malus); niente «stesso telefono» (rispondono tutti insieme, ognuno dal suo).
Per le prove: `window.__QUIZ_TEMPI` (tempi più corti), `window.__QUIZ_GIRI` (quanti giri), `window.__quizForza` (le domande per testo), `window.__quizH()` e `window.__quizMani(id, tipi)` sul telefono di chi tiene la partita.

## Le domande (4 dic 2026)
16 argomenti (`SG_QUIZ_ARG`): Calcio, Altri sport, Storia, Geografia, Cinema e TV, Musica, Scienza e corpo umano, Animali e natura, Cucina, Italia e tradizioni, Tecnologia e invenzioni, Arte libri e parole, Videogiochi e cartoni, Anni 80 90 e 2000, Personaggi famosi, Motori e viaggi. Almeno 60 per argomento.
- I primi 12 vengono dal Muro (`data/muro-domande.js`) con le risposte sbagliate che mancavano aggiunte da aiutanti; gli ultimi 4 sono nuovi (70 l'uno, con la fonte).
- Tutte rilette da controllori (D:/SG-quiz-prove/domande/critica: `via-*.json` tolte, `correggi-*.json` corrette, col perché). Regole per chi scrive e controlla: `D:/SG-quiz-prove/domande/ISTRUZIONI.md` (vera e sicura, 3 sbagliate sicuramente sbagliate dello stesso tipo, non invecchia, corta, niente politica, gossip, morti tragiche).
- Una domanda nuova si aggiunge nei file di `D:/SG-quiz-prove/domande/` e si rifà il file con `fai-dati.js`.

## Le prove
```
"C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8991 --carica quiz/prove.js --prova quiz-b1,quiz-b2
```
- quiz-b1: online in 4 + Dina che guarda + Ugo che arriva a metà: nascosto agli altri, ruota col dito, TRE malus su Luca (🧊 🫧 🌀) con la domanda leggibile, strofina, ghiaccio, giostra, tarlo; al 2° giro altri 3 (🐛 🪞 ⏱️) e il 4° bloccato; i punti; classifica e nuova partita.
- quiz-b2: chi tiene la partita ricarica mentre si risponde (domanda rifatta, il malus resta), poi si spegne: un amico porta avanti fino alla classifica.
- Niente `--veloce` necessario: le prove usano già tempi corti.
