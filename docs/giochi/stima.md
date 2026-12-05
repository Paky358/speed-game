# 🎯 Indovina il Numero (id `stima`)

🧰 creato il 4 dic 2026 con `.agents/skills/nuovo-gioco/crea-gioco.js`: 3-10 giocatori, categoria «parole», online e sullo stesso telefono, chi arriva tardi «turno». Nasce NASCOSTO (in `GIOCHI_NASCOSTI`: lo vede solo IL PAPPONE).
Le decisioni su questo gioco (regole, scelte del proprietario, prove nuove) si scrivono qui, in fondo, con la data. Il lavoro di tutti i giorni (studio dell'originale, foto, copertina) sta in `D:/SG-stima-prove/LEGGIMI.md`.

- Il gioco: `js/games/stima.js`. Le domande: `data/stima-domande.js` (vere, con le due fonti nel commento sotto ognuna) e `data/stima-gruppo.js`,
  fatte da `D:/SG-stima-prove/domande/fai-dati.js` (non si cambiano a mano). Le prove: `.agents/skills/prova-nel-browser/stima/prove.js`
  (`stima-b1,stima-b2,stima-b3,stima-b4`). Foto e video di una partita: `stima/foto.js --porta 8991 --dove … [--video]`.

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

## Il numero (4 dic 2026; misurato coi video in D:/SG-stima-prove/video, foglio 5)
La freccia sulla scala che va da 1 a 10.000.000 (`creaInput`): si trascina, si ferma sulla 2ª cifra che conta; **fermi un attimo
(0,26 s) la scala si ingrandisce** (lente ×10, poi ×100: `LENTI`), dove i segni sono larghi la 3ª cifra; **‹ ›** muovono la 3ª cifra
(tenute premute corrono sempre più in fretta, come i tasti della Linea del tempo). La 3ª cifra è lampone nel numero. Per le percentuali
la stessa scala da 0 a 100%, senza lente. Online allo scadere vale la stima che c'è (se si è toccata la scala).

## Le domande
- Vere: domanda, risposta INTERA, unità, curiosità «Lo sapevi?», DUE fonti indipendenti d'accordo (Wikipedia conta una), mai anni né
  percentuali come risposta, niente morti, guerre, politica, religione, soldi di persone vere. Regole per chi le scrive:
  `D:/SG-stima-prove/domande/ISTRUZIONI.md`. Memoria delle uscite sul telefono di chi tiene la partita (`sg-stima-uscite`): prima le
  mai uscite, mai due della stessa categoria di fila; quando finiscono, le uscite da più tempo.
- Quante (5 dic 2026): **303 vere** e 137 sul gruppo. Scritte da aiutanti Sonnet con le ricerche, ognuna con due fonti, rilette da un critico
  Sonnet (tiene da 4 a 7 su 10) e da me a campione; massimo 3 domande dello stesso tipo. Tutte quelle nel gioco stanno in
  `D:/SG-stima-prove/domande/critica/vere-tutte.jsonl` (da lì `node fai-dati.js critica/vere-tutte.jsonl`), l’elenco corto in `gia-usate.txt`.
- Sul gruppo: «Che percentuale di noi…?», divertenti, mai imbarazzanti per uno solo (critico: `D:/SG-stima-prove/domande/critica/`).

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
