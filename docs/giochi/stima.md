# 🎯 Indovina il Numero (id `stima`)

🧰 creato il 4 dic 2026 con `.agents/skills/nuovo-gioco/crea-gioco.js`: 3-10 giocatori (da 2 dal 6 dic 2026, vedi in fondo), categoria «parole», online e sullo stesso telefono, chi arriva tardi «turno». Nasce NASCOSTO (in `GIOCHI_NASCOSTI`: lo vede solo IL PAPPONE). **Visibile a tutti dal 6 dic 2026** (novità v537).
Le decisioni su questo gioco (regole, scelte del proprietario, prove nuove) si scrivono qui, in fondo, con la data. Il lavoro di tutti i giorni (studio dell'originale, foto, copertina) sta in `D:/SG-stima-prove/LEGGIMI.md`.

- Il gioco: `js/games/stima.js`. Le domande: `data/stima-domande.js` (vere, con le due fonti nel commento sotto ognuna) e `data/stima-gruppo.js`,
  fatte da `D:/SG-stima-prove/domande/fai-dati.js` (non si cambiano a mano). Le prove: `.agents/skills/prova-nel-browser/stima/prove.js`
  (`stima-b1` … `stima-b9`). Foto e video di una partita: `stima/foto.js --porta 8991 --dove … [--mis 360x780,360x640,412x915] [--video]`.

## Come si gioca (4 dic 2026, chiesto dal proprietario tramite il Cervello: «costruisci direttamente»)
1. **La stima segreta**: tutti la domanda, ognuno dà il suo NUMERO in segreto (45 s online; sullo stesso telefono ci si passa il telefono).
   Nella foto della partita solo CHI ha fatto (`fattiS`), mai i numeri.
2. **Le stime in fila** (`lineaDa`): dalla più alta alla più bassa, stime uguali = una riga sola coi nomi. Quote ×2 in mezzo, ×3, ×4 verso i capi (`quote`).
3. **Le fiche**: ognuno ne punta 2 (anche la sua, anche tutte e due sulla stessa; un tocco ne mette una, la terza sposta la prima), 25 s.
   Quelle degli altri si vedono solo alla rivelazione.
4. **Il numero vero sale** (5,6 s, `ANIM`): una linea azzurra sale tra le stime a passo di logaritmo, la stima più vicina PER ORA si accende
   (tic), poi si ferma: la più vicina d'oro, chi è entro l'1% ha «🎯 Centro!». Sotto i punti e «💡 Lo sapevi?». I punti in alto cambiano
   solo quando il numero si ferma (`rivFatta`).
5. **Punti** (`esitoVero`): la stima più vicina +300 (a pari distanza tutti), 🎯 Centro entro l'1% +200, ogni fiche sulla stima vincente
   100 × la quota. **Domande sul gruppo** (`esitoGruppo`, interruttore «Domande su di noi» nelle regole, acceso di partenza): «Che
   percentuale di noi…?», una percentuale in segreto, niente fiche, vince chi va più vicino alla MEDIA: +300, +150, +50 (a pari distanza
   lo stesso posto). **L'ultima domanda vale doppio** (×2 in alto).
6. 5, 7 (di partenza) o 10 domande; con le domande sul gruppo 1 su 7 (2 da 7 giocatori, 3 da 10: `quanteGruppo`), mai l'ultima.

## Il numero (4 dic 2026; misurato coi video in D:/SG-stima-prove/video, foglio 5) — fino al 5 dic 2026: ora c'è la colonna, vedi in fondo
La freccia sulla scala che va da 1 a 10.000.000 (`creaInput`): si trascina, si ferma sulla 2ª cifra che conta; **fermi un attimo
(0,26 s) la scala si ingrandisce** (lente ×10, poi ×100: `LENTI`), dove i segni sono larghi la 3ª cifra; **‹ ›** muovono la 3ª cifra
(tenute premute corrono sempre più in fretta, come i tasti della Linea del tempo). La 3ª cifra è lampone nel numero. Per le percentuali
la stessa scala da 0 a 100%, senza lente. Online allo scadere vale la stima che c'è (se si è toccata la scala).

## Le domande
- Vere: domanda, risposta INTERA, unità, curiosità «Lo sapevi?», DUE fonti indipendenti d'accordo (Wikipedia conta una), mai anni
  (e, fino al 22 dic 2026, mai percentuali) come risposta, niente morti, guerre, politica, religione, soldi di persone vere. Regole per chi le scrive:
  `D:/SG-stima-prove/domande/ISTRUZIONI.md`. Memoria delle uscite sul telefono di chi tiene la partita (`sg-stima-uscite`): prima le
  mai uscite, mai due della stessa categoria di fila; quando finiscono, le uscite da più tempo.
- Quante (5 dic 2026): **303 vere** e 137 sul gruppo. Scritte da aiutanti Sonnet con le ricerche, ognuna con due fonti, rilette da un critico
  Sonnet (tiene da 4 a 7 su 10) e da me a campione; massimo 3 domande dello stesso tipo. Tutte quelle nel gioco stanno in
  `D:/SG-stima-prove/domande/critica/vere-tutte.jsonl` (da lì `node fai-dati.js critica/vere-tutte.jsonl`), l’elenco corto in `gia-usate.txt`.
- Sul gruppo: «Che percentuale di noi…?», divertenti, mai imbarazzanti per uno solo (critico: `D:/SG-stima-prove/domande/critica/`).
- **Il giro 2 delle domande** (dal 6 dic 2026 sera, chiesto dal proprietario tramite il Cervello: «dobbiamo aggiungere più domande»). Tutto in
  `D:/SG-stima-prove/domande/giro2/` (LEGGIMI): scrittori e critici Sonnet coi modelli (`MODELLO-scrittore.md`, `MODELLO-critico.md`), poi le
  scelte di Claude in `scelte/` e `approvate.txt`; `node unisci.js` le mette in `vere-tutte.jsonl` e nel gioco. **Il tono** (il proprietario: «domande
  un po' più chill, divertenti, curiosità interessanti… quante api in un alveare»): curiosità che fanno dire «davvero?!» (animali, corpo,
  cibo, vita di tutti i giorni, record buffi), al massimo una misura secca su dieci. **Il massimo della colonna** lo scrive un aiutante che
  NON vede la risposta (`MODELLO-massimi.md`), poi Claude toglie quelli ridicoli: quelli scritti da chi conosce la risposta erano troppo
  stretti (le risposte finivano tutte in cima). Pezzo 1 (6 dic 2026 sera): 318 vere e 206 sul gruppo.
  **Il controllo di ogni pezzo** (il Cervello, 6 dic): «fa dire "davvero?!" o fa sorridere?», se no fuori. Fuori sempre: misure di edifici
  e oggetti, capitoli e versi, unità di misura, numeri tecnici (8 del pezzo 1 tolte dai dati, tenute in `giro2/tolte/tono.jsonl`). I record di
  animali, natura e persone vanno sempre bene; nel dubbio si tiene. **I massimi alla cieca** mettevano la risposta quasi sempre in fondo
  (31 nuove su 69 nel 10% più basso): `massimi/correggi-p2.js <pN-massimi.cieca.txt> <pN-massimi.txt>` cambia quelli fuori da 4-25 volte la
  risposta con un rapporto preso a giro da quelli delle domande di prima, e dice dove cadono le risposte. Pezzo 2 (6 dic 2026 sera): 387 vere.
  Pezzo 3 (6 dic 2026 sera): 428 vere (scienza e meteo, record buffi di cibo e di persone, spettacolo e Italia).
  Pezzo 4 (6 dic 2026 sera): 460 vere (giochi e arte, storia, scienza e corpo).
  Pezzo 5 (6 dic 2026 notte): 522 vere (lotti grandi misti; massimi calcolati col codice da massimi/auto.js, con lo stesso andamento delle domande di prima, e quelli di età e altezze ritoccati a mano).

## Online
Host-autoritativo dal modello: `riprende` e `riserva` (la stima e le fiche già date restano: a chi rientra le rimanda `mia`), chi arriva tardi
entra alla domanda dopo con 0 punti (`prossimi`), chi guarda col link vede tutto senza scala (targhetta del core). Il proprietario prova
da solo (`provaDaSolo` e `PROVA_PROP`). Niente Bot: il gioco sono le stime degli amici e le fiche sulle loro stime (deciso 4 dic 2026).
I trofei: vedi «Il nome e i trofei» qui sotto.
Prove: `window.__stimaDomande` (quante domande) e `window.__stimaForza` (quali, per testo) sul telefono di chi tiene la partita.

## Il nome e i trofei (4 dic 2026, sera)
- **«Indovina il Numero»** (il proprietario: «un nome banale e riconoscibile, tipo quiz»; scelto dal Cervello, nella famiglia di
  «Indovina il prezzo» e «Indovina il Paese»; TMview «Contiene», 4 dic 2026: nessun marchio). Cambia solo quello che si legge: id, file e chiavi restano `stima`. «a Indovina il Numero» lo fa `cuore.aGioco`.
- **I trofei** (i quattro proposti nel resoconto, approvati dal proprietario tramite il Cervello; 16 righe in `js/cuore/trofei.js`, `gioco: "stima"`):
  🎯 Centro! (`centri`: la stima entro l'1%, 1/5/15/40) · 🪙 Scommettitore (`ficheGiuste`: fiche sulla stima più vicina, 5/25/100/300) ·
  🦅 Occhio di Falco (`vittorie`, 1/5/20/50; il 🏆 della proposta è diventato 🦅: la coppa è già il segno delle vittorie in tante pagine) ·
  👥 Ci Conosco Bene (`primiGruppo`: primo nelle domande su di voi, 1/5/20/50). Contano SOLO le partite finite con almeno 3 persone
  (`statDellaFine`, mai le prove da solo del proprietario), si salvano a fine partita una volta sola (`salvaTrofei`: `trofeiSalvati[pid]`
  e `ultimaPartitaTrofei`), mai per chi guarda né nelle prove. Online i conti li fa chi tiene la partita e li manda nella foto della fine
  (`vm.stat`, `vm.pid`): ognuno salva i suoi; sullo stesso telefono si salva solo chi ha il nome del profilo. Finché il gioco è nascosto i
  trofei non si vedono: le pagine dei trofei leggono `cuore.giochi`, che non ha i giochi nascosti (solo IL PAPPONE li vede).
  Anche i totali per livello in cima alla pagina dei trofei (🥉 🥈 🥇 💎) contano solo i giochi che uno vede (`vedo` in
  `js/cuore/trofei.js`, 4 dic 2026): prima contavano anche i trofei dei giochi nascosti. Prova stima-b4.

## La caccia ai difetti (5 dic 2026, chat «🔍 Il Quiz e Indovina il Numero, caccia ai difetti», chiesta dal Cervello)
Partite intere fotografate (in 3, 4 e 8, con una domanda sul gruppo; chi guarda col link, chi arriva tardi, l'host che ricarica; 360x640,
360x780, 412x915) con `D:/SG-difetti-nuovi/caccia-stima.js`; foto e fogli prima/dopo in `D:/SG-difetti-nuovi` (LEGGIMI lì). Corretti:
- **indizio prima del tempo**: mentre il numero (o la media) sale, sotto c'era già il riquadro VERO dei punti, nascosto ma alto quanto
  le sue righe («🎯 Centro!», una riga per ogni fiche giusta…): le stime si stringevano di più quando c'erano tanti vincitori. Ora sotto c'è
  un riquadro nascosto UGUALE per ogni esito (`segnaposto`: la risposta, un vincitore, «Lo sapevi?»; sul gruppo la media e fino a 3 medaglie)
  e quando il numero si ferma arriva quello vero (`scopri`: lo spazio si allarga o si stringe in 0,3 s);
- chi arriva tardi legge «✋ Entri alla domanda 2» (o «alla prossima partita» all'ultima), prima «✋ Entri alla prossima · Do…» tagliato;
  chi guarda col link non legge «Guardi» in alto (c'è la targhetta);
- i nomi nei punteggi in alto e sulle righe delle stime non si tagliano più («IL PAPPO…», «IL / PAPPO»): si rimpiccioliscono
  (`adattaNomi`, `adattaRighe`, anche quando lo schermo cambia misura);
- nella domanda sul gruppo le scritte coi nomi («Luca 52%», «IL PAPPONE 71%») non finiscono più una sopra l'altra: le file si
  decidono misurando le scritte in pixel (`fileScritte`), mai fuori dallo schermo; la linea tratteggiata della media passa sotto le scritte.
- sulla scala del numero l'«1» in fondo finiva sulla scritta «Trascina sulla scala…»: la scala finisce 9 px più su (`YB`).
Prova nuova **stima-b5** (online in 3 + Dina che guarda + Ugo che arriva a metà; Philae, una domanda sul gruppo, i Mondiali);
stima-b1 aggiornata (la scritta di chi arriva tardi).

## La colonna (5 dic 2026, chat «🎯 La colonna di Indovina il Numero», chiesta dal Cervello; NON per tutti: il gioco resta nascosto)
Il proprietario ha scelto la proposta A sui fogli (D:/SG-stima-prove/grafica/fogli): «mi piace A la colonna, senza le figure di C,
facciamo solo una colonna. E che comunque sia bella, soddisfacente da riempire… vibrazioni quando la fai salire e la fai scendere, un
suono carino che ti dia soddisfazione». Al posto della freccia sulla scala e della lente (`creaInput`, tolto):
- **La scala di ogni domanda** (`scalaDi`): da 1 al numero più ASSURDO che una persona potrebbe dire per quella domanda: il campo `m` dei
  dati, scritto da `fai-dati.js` (scelto col seme tra metà, lo stesso e il doppio del massimo di buon senso di
  D:/SG-stima-prove/grafica/massimi-303.md, sempre un numero tondo e almeno 1,25 volte la risposta). La curva è UNA per tutte le domande
  (`NODI`, da D:/SG-stima-prove/grafica/curva-finale.json) e dipende solo dal massimo, mai dalla risposta: su tutte le domande la risposta
  cade a ogni altezza (dal 10 al 90%), quindi la colonna non dice dov'è. Il massimo viaggia nella foto (`vm.q.mx`): tutti i telefoni hanno la
  stessa scala di chi tiene la partita. Le domande su di noi: la colonna da 0 a 100% (lineare). Una domanda senza `m`: la scala di prima.
- **Le tacche** (`taccheDi`): solo dalla scala; le scritte 1, il massimo, poi i numeri tondi che ci stanno (mai due a meno di 2,2 volte la
  loro altezza), le tacche piccole a 9 px almeno. Forti (il colpo pieno): 1, 10, 100, 1.000… e il massimo; nelle percentuali le decine.
- **Il dito** (`creaColonna`): conta solo l'altezza; la colonna si riempie di lampone fin lì e accanto c'è il numero grande alla stessa
  altezza (la 3ª cifra accesa); 3 cifre dove un passo della 3ª è largo almeno 4 px, se no 2. **Fermo un attimo** (0,26 s) arriva «🔍
  Precisione» (solo dove la 3ª cifra è stretta): il dito sposta la 3ª cifra, un passo ogni 10 px (`PX_FINE`). **‹ ›** spostano la 3ª cifra
  (1% nelle percentuali), tenute premute corrono; dal tocco vuoto partono da 1 (o da 50%), mai dal mezzo della scala.
- **La soddisfazione** (`tacca`, `scatto`, `toc`): un tic di vibrazione a ogni tacca passata, su e giù, MAI due a meno di 70 ms
  (`VIB_MS`): leggero 8 ms, pieno 24 ms sulle tacche forti (se arriva troppo presto si rimanda, non si perde); il suono a scatti come un
  cricchetto (al massimo uno ogni 38 ms), più acuto più è alta la colonna; quando si lascia il «toc». Niente quando il dito si appoggia
  soltanto; al primo tocco di ‹ › vibra solo il tasto (il cuore). **Su iPhone il browser non vibra: lì c'è solo il suono.**
- **Le fiche e la rivelazione** (`creaLinea`): la stessa colonna stretta con la scala della domanda; ogni stima è un puntino alla sua altezza
  vera, la sua riga accanto (spostata solo quanto serve perché non si tocchino: `sistema`, col filo). Il numero vero RIEMPIE la colonna
  d'azzurro (5,6 s), col cricchetto piano mentre sale; la scritta della scala vicina al numero sparisce (prima sbucava dietro); i puntini
  sotto il pieno si accendono (nelle domande su di noi solo quelli di chi vince, alla fine: vince chi è più vicino alla media, sopra o sotto).
- **Le scelte C e D** (5 dic 2026, decise dal Cervello sulla caccia ai difetti): C, sulle righe il nome sta SOTTO il numero, sempre intero
  (le righe un po' più alte: fino a 46 px; si rimpicciolisce un poco e, con tanti nomi sulla stessa stima, va su due righe: `adattaRighe`);
  il numero non finisce mai sotto le fiche (prima si accavallano le fiche, poi si stringe). D, mentre il numero o la media sale sotto non resta
  uno spazio vuoto: la colonna prende tutta l'altezza (uguale per ogni esito: il riquadro nascosto di prima è chiuso) e quando si ferma
  arriva il riquadro dei punti e la colonna si accorcia in 0,3 s.
- **La copertina** (5 dic 2026): quella di Gemini fatta dal proprietario col testo della colonna, coi numeri sui cartellini scritti col
  carattere dell'app e la finestra spostata perché la colonna non tocchi la pillola della categoria (D:/SG-copertine/stima, `numeri.js`,
  LEGGIMI di D:/SG-copertine): `carte/giochi/stima.jpg`.
- Corretto per strada: dalla 2ª domanda le righe delle fiche non si toccavano più su un telefono vero (`bloccato` restava sulla
  schermata: le prove non se ne accorgevano perché `.click()` passa lo stesso).
Prova nuova **stima-b6** (la colonna: scala della domanda anche nella foto, tacche forti, il dito zitto, vibrazioni mai a meno di 60 ms e
forti sui tondi, il suono che sale e scende, il «toc», la precisione, ‹ ›, la domanda su di noi 0-100%, la rivelazione, e su tutte le
domande il massimo e dove cade la risposta); stima-b5 controlla le righe accanto alla colonna e la scritta «Trascina su e giù».
Foto prima/dopo (online in 4 + chi guarda, 360x780, 360x640, 412x915): D:/SG-stima-prove/colonna (`prima/`, `dopo/`, i fogli prima-dopo).

## Si gioca da 2 (6 dic 2026, il proprietario tramite il Cervello: «fallo aprire a 2 il più in fretta possibile perché lo volevo provare»)
- **Da 2 a 10**, online e sullo stesso telefono (`MIN` 2, il modo «Su questo telefono» `min: 2`; schede rifatte: la tessera dice 2–10, la
  Sala e «Chi gioca?» partono in 2). Se in 2 uno esce del tutto la partita finisce, come prima (`VIVI` 2).
- **Le fiche in 2**: due stime in fila, tutte e due ×2 (`quote`): «mi fido del mio numero o del suo?».
- **Una stima sola in fila** (le stime uguali, o uno solo ha dato il numero; anche in 3 o più): niente fiche, non c'è niente da scegliere,
  si va dritti al numero vero (`chiudiStima`). La riga ha i due nomi e chi l'ha data prende +300 (e il Centro se c'è).
- **Le domande su di noi solo da 3**: in 2 la media è sempre a metà strada tra le due stime, quindi sarebbero SEMPRE pari (+300 a
  tutti e due). Per questo in 2 non escono: la partita che comincia in 2 non le sceglie (`MIN_GRUPPO` 3) e una che arriva quando in
  partita si è in 2 (uno è uscito) diventa una domanda vera (`unaVera`). Nelle regole «Domande su di noi (da 3 giocatori)» e la riga
  «In due non ci sono: sareste sempre pari». La regola dei punti, se mai si giocasse in 2 (es. in 3 con uno solo che non risponde):
  il secondo prende 0, come in Indovina il prezzo (`esitoGruppo`: conta chi gioca la domanda, presente o che ha dato il numero);
  da 3 in su come prima (+300, +150, +50).
- **I trofei solo da 3 in su** (`MIN_TROFEI` 3, `statDellaFine`): in 2 non si salva niente.
Prove nuove **stima-b7** (online in 2: la domanda su di noi che diventa vera, le stime uguali senza fiche, le stime diverse ×2 e ×2,
Dina guarda, Ugo arriva a metà e in 3 la domanda su di noi resta), **stima-b8** (online in 2: l'host ricarica, niente domande su di noi,
niente trofei), **stima-b9** (sullo stesso telefono in 2, la tessera 2–10).

## La grafica B «La colonna a colori» (6 dic 2026, scelta dal proprietario tra le proposte A/B/C; il gioco resta nascosto)
Accesa per tutti: `GRAFICA = "B"` in js/games/stima.js ("oggi" = com'era; per le foto `window.__stimaGrafica` = "oggi" | "A" | "B" | "C").
- La scena prende il colore della categoria (12 colori in `CATG`, con la sua emoji 3D) e cambia piano a ogni domanda (`tingi`, solo opacity).
- La colonna si riempie col colore della categoria e l'emoji galleggia sul pieno come una boa (`.stima-boa`); il numero su un tabellone a
  led d'oro; la risposta vera sale d'oro.
- **Il bordo chiaro della colonna** (chiesto dal proprietario): 2,5 px quasi bianco più un anello scuro fuori, così la colonna si stacca
  dal fondo anche quando ha il suo stesso colore (l'Italia blu sul blu). Vale per la colonna da riempire e per quella stretta della
  risposta. Foto delle 12 categorie prima/dopo: D:/SG-stima-grafica-prove/fogli (colonna-12-riempi, colonna-12-sale, colonna-prima-dopo;
  programma `colonne.js`).
- I punteggi tutti in vista (da 5 su due righe; da 7 il nome sopra e i punti sotto), chi aspetta vede l'emoji grande, la classifica è
  un podio. Lo sfondo di Gemini (`carte/stima/fondo.webp`, testo in D:/SG-stima-grafica-prove/gemini-fondo.md) per ora non c'è: solo il
  colore. Foto delle partite intere: D:/SG-stima-grafica-prove/finale (`foto-partita.js`).
- **Le righe «fitte»** (6 dic 2026): accanto alla colonna, quando le righe da 28 px non ci stanno (in 7-10 sul telefono basso, nella
  schermata della risposta col suo riquadro) il numero e il nome vanno sulla stessa riga, più bassa (`fitta` in `creaLinea`, classe
  `.fitta`); il nome si rimpicciolisce, le fiche si accavallano, mai la seconda riga. Prima le righe si coprivano e i nomi sparivano.
- **I nomi in alto** si rifanno anche quando cambiano le colonne o la larghezza (prima solo quando cambiavano i nomi: chi arrivava a
  partita in corso lasciava «IL PAPPO…»), e scendono fino a 0,44rem prima di tagliarsi.

## 👀 Visibile a tutti (6 dic 2026, novità v537, il proprietario tramite il Cervello)
- Fuori da `GIOCHI_NASCOSTI` (js/core.js) insieme al Quiz; pagina per Google revelhouse.it/giochi/indovina-il-numero/ (testo in `.agents/skills/pagine-google/testi-quiz.js`). Prove: stima-b1 vuole la tessera anche per chi non è IL PAPPONE; stima-b4 riscritta (i trofei si vedono a tutti); qv1 e qv2 in `prova-nel-browser/visibili/prove.js` (tessera, «Come giocate?», Sala, «Chi gioca?», «Scegliamo insieme», trofei).

## 🔄 Il giro 4 delle domande, le percentuali, il calcio e le fiche da 4 in su (21-22 dic 2026, il proprietario tramite il Cervello)
Il proprietario: «quel gioco è veramente noioso ogni volta che lo gioco», «le domande sono troppo scontate», «quelle interessanti sulle
curiosità non mi sono mai uscite», «magari potremmo fare domande anche inerenti alle percentuali»; sul lavoro pronto: «le idee mi piacciono».
- **Le domande vere sono 356**: 222 tenute dal ripasso delle 284 (11 riscritte), 66 percentuali sugli italiani, 68 di calcio. Le 62 scartate
  (compiti di scienze, misure secche, doppioni) stanno con il motivo in `D:/SG-stima-prove/domande/giro4/ripasso/scartate.md`. Tutto il
  lavoro in `D:/SG-stima-prove/domande/giro4/` (LEGGIMI): `node giro4/unisci4.js` e poi `node fai-dati.js critica/vere-tutte.jsonl`.
- **Cade la vecchia regola «mai percentuali come risposta»** (22 dic 2026): le percentuali vere si fanno, sempre «quanti … su 100», su cose di tutti
  i giorni. Bastano DUE pagine d'accordo o UNA ufficiale (Istat, Istituto Superiore di Sanità): 28 hanno solo quella ufficiale. Restano tutte le altre
  regole. Anche il calcio (prima tolto come «sport da tifosi») ora c'è, da numeri chiusi e per chi fa il fantacalcio.
- **La percentuale vera sullo schermo**: campo `p` nei dati e nella foto; la colonna va dritta da 0 a 100 (`scalaDi`, la stessa delle domande su
  di noi ma senza il segno %, perché la domanda dice «su 100»), dal tocco vuoto parte da 50; 🎯 Centro entro **1 punto** (`tolleranza`).
- **I temi** (`c`): uno per domanda, col suo colore e la sua emoji 3D; nuovi 🦁 Animali, ⚽ Calcio, 🛵 Gli italiani; 🌿 Natura e 🏅 Sport hanno cambiato
  emoji. La scelta dei temi nelle regole della partita NON c'è (non decisa).
- **⭐ Il sorteggio sa quali sono belle**: ogni domanda ha un voto (`v`: 3 bella, 2 buona, 1 passabile; oggi 104, 193, 59). Due posti su tre vanno alle
  belle (sempre la prima e l'ultima), le passabili escono di rado (`RARA`); mai due dello stesso tema di fila e al massimo due dello stesso
  tema (tre in 10 domande). Le regole delle già viste restano: prima le mai viste da nessuno, poi quelle viste solo dagli amici, poi le più
  vecchie. Sullo stesso telefono le belle bastano per circa 21 partite da 7. Prova veloce: `node giro4/simula.js <cartella del gioco>`.
- **Una domanda è «vista» solo quando compare** (`segnaVista`, su ogni telefono, anche sullo stesso telefono): prima chi ospitava le segnava tutte
  all'inizio, e uscendo alla 2ª si bruciavano anche le altre.
- **I tempi**: 35 secondi per stimare («portiamoli a 35»), 15 per puntare.
- **Le fiche solo da 4 in su** («toglile a 2 e 3 giocatori»; `MIN_FICHE`): in 2 e in 3 dalla stima si passa subito al numero vero, senza quote. Conta
  chi c'è a quella domanda: se si diventa 4 a metà partita, dalla domanda dopo si punta. I trofei delle fiche dicono «si punta da 4 in su».
- **Da decidere (proposta, non fatta)**: in 2 e in 3 senza fiche capita il pari al primo posto (simulato: in 2 circa 12 partite da 7 su 100, in 3 circa 14). In 3
  +150 al secondo più vicino lo dimezza (7 su 100) e nessuno resta a zero; in 2 si potrebbe fare una domanda di spareggio.
Prove: stima-b1, b3, b7, b9 aggiornate, **stima-b11** nuova (in 2: percentuale vera, 35 s, niente fiche, viste solo quando compaiono). Foto in 2: `stima/foto.js --due`.

## 24 dicembre 2026, notte: tutti i numeri ricontrollati sul web (dal Cervello)
- Ricontrollate tutte le 356 domande vere: 23 corrette, nessuna tolta. **I numeri sbagliati erano solo quelli che invecchiano**: 9 percentuali Istat (ora dati 2025) e i vegetariani (Eurispes 2026: 5 su 100, prima 7). Le altre 13 sono curiosità false o superate (Edison non ha più il primato dei brevetti) e domande scritte meglio (Ben Smith si fermò per un infortunio: non «di fila»).
- **Da rifare una volta l'anno, tra novembre e dicembre** (quando escono l'Annuario Istat e i dati nuovi): le domande del tema «italiani». Le domande nuove su dati e record si scrivono con l'anno dentro («In un sondaggio del 2025…», «nel 2008 era…»): così non invecchiano.
- Le correzioni sono sia in `data/stima-domande.js` sia in `D:/SG-stima-prove/domande/critica/vere-tutte.jsonl` (nel gioco la domanda corretta tiene il suo id: chi l'ha già vista non la rivede).
