# 🃏 Scopa, Scopa 2 vs 2 e Scopone (id `scopa`, `scopa2v2`, `scopone`)

Il tavolo, il conto a fine mano e il riepilogo sono comuni (stanno nel file della Scopa).

## Decisioni già prese dal proprietario (non si toccano)
- I tempi delle carte sono definitivi (`TEMPI` in js/games/scopa.js), panno viola e sponda di noce, al massimo 4 carte per fila in tavola.
- Primo tocco = la carta si alza e si vede cosa prende, secondo tocco = si gioca.
- Il conto a fine mano a passi (Carte, Denari, Settebello, Primiera, Scope; un tocco lo fa correre), poi il riepilogo a riquadri.

## ⏱️ 30 secondi per giocare la carta, online (23 dic 2026)
Il proprietario: «direi anche meno di 60 secondi, per me possiamo fare anche 30». Una regola sola per Scopa in due, in tre, 2 vs 2 e
Scopone (prima: 60 secondi in tre e nello Scopone, nessun limite in due e nel 2 vs 2). I tempi delle carte (`TEMPI`) non c'entrano.
- **Chi è di turno ha 30 secondi**, contati da quando la carta di prima è arrivata (e a distribuzione finita). Poi la carta la gioca il Bot
  (livello medio) e si va avanti; il posto resta suo e dal turno dopo gioca di nuovo lui.
- **Si vede solo alla fine**: negli ultimi 10 secondi «Tocca a te! · 7», e agli altri «Luca · 7» nello stesso punto. Cambia solo il numero:
  niente lampeggio, suoni o vibrazioni. Chi guarda soltanto non vede i secondi.
- **Chi è stato sostituito** legge «Hai aspettato troppo: ha giocato il Bot», gli altri «Luca ha aspettato troppo: ha giocato il Bot».
- **Due turni saltati di fila**: il Bot gioca svelto al posto suo («Il Bot gioca per te: tocca lo schermo per tornare») finché non tocca
  lo schermo o rientra nella partita.
- **In due, se l'altro esce**: accanto a «Chiudi la partita» c'è «Continua col Bot»; se rientra riprende il suo posto.
- Com'è fatto: `orologioTurno` e `segnoTempo` in js/games/scopa.js, usati da tutti e tre i giochi. Il tempo lo tiene chi ospita; nella
  foto vanno i secondi che mancano (`tempo.r`), mai un'ora. Le prove lo accorciano con `window.__scopaTurno` (sul telefono di chi ospita).

## Quarto giro (23 dic 2026, ordinato dal proprietario tramite il Cervello: solo difetti chiari)
- **Chi ricarica la pagina durante il conto finale** ritrova il riepilogo com'è (prima le carte uscivano enormi e senza grafica: lo stile lo
  metteva solo il tavolo; ora anche `fineSmazzata`, `renderFine` della 2 vs 2 e `fine` dello Scopone).
- **Torneo: chi tiene la partita ricarica durante il conto**: il risultato arriva lo stesso al tabellone (prima il torneo restava fermo: la
  partita ripresa credeva di averlo già dato). A partita finita ripresa la classifica si ridà sempre; se era già partita la riconosce il core
  (`risultatoDato`: niente XP doppi) e nel torneo la ripete solo al tabellone, dove una partita già decisa non cambia.
- **Il ritorno dopo due turni saltati, in tre**: rifatto 10 volte di fila (5 ricaricando la pagina), 10 su 10 gioca lui.

## Terzo giro della notte (23 dic 2026, ordinato dal proprietario tramite il Cervello: solo difetti chiari)
- **Nel torneo il conto si vede tutto**: il risultato arriva al tabellone solo a conto finito e dopo 3,5 secondi di riepilogo (`dopoIlConto` in
  js/games/scopa.js, usato nella Scopa a due e contro il Bot). Prima la Sala riportava tutti al tabellone, col vincitore già scritto, dopo 2-3
  secondi di conto. Se chi tiene la partita esce, mette via il telefono o ricomincia, il risultato parte subito; al massimo dopo 45 secondi.
- **Fine partita nel torneo**: niente «Nuova partita», si legge «Tra poco si torna al tabellone…»; se è pari si rigioca da soli dopo 12 secondi
  (prima restava tutto fermo finché qualcuno non toccava).
- **«Tocca lo schermo per tornare»**: se il «sono qui» si perde per strada, il telefono lo ripete (`segnoTempo`, `ST.tocco`).
- **I nomi lunghi nel riepilogo non vanno mai a capo** (due, tre, 2 vs 2, Scopone, a 360 e 412): `sistemaNomi` in `fineSmazzata` li sposta
  dentro il riquadro; le coppie stanno su due righe divise alla «e»; in tre il nome di mezzo sale di una riga. Le scritte non rimpiccioliscono.
- **«NOI» sopra il proprio mazzetto** (2 vs 2 e Scopone): non è più coperto dalle carte delle scope.
- **Scopa in 3 → Torneo** sul telefono corto: le scelte non finiscono più sotto i tasti; nella saletta del torneo il tasto del tabellone non
  copre più il codice (telefono stretto: solo la coppa).

## Partita intera di controllo (22 dic 2026, ordinata dal proprietario tramite il Cervello)
Corretti solo difetti di come si vede:
- **Fine partita sul telefono piccolo**: la fascia «Prova anche» tagliava i nomi e la riga «Carte»; nello Scopone l'ultima riga finiva sotto
  il tasto. `misura()` di `fineSmazzata` si rifà quando cambia l'altezza e, se non ci si sta, toglie una cosa per volta (fascia piccola,
  gettoni in festa, fascia, strada verso il traguardo). Le righe dei punti restano sempre intere.
- **Niente spoiler**: «+… XP · hai vinto» aspetta la fine del conto (js/cuore/trofei.js, `prossimoAvviso`: finché c'è il tavolo `.sc-terra`);
  nella Scopa a coppie il punteggio in alto resta quello di prima finché il conto non è finito.
- **Nomi lunghi** nel riepilogo sempre interi (`.fs-testa.fuori`); niente rettangolo scuro dietro i tasti di fine online.
- **«Tocca a te!» nella Scopa a coppie** restava acceso 2-4 secondi mentre giocavano gli altri (`toggle` con un valore non definito): ora si
  accende solo al tuo turno.
- **Ai lati dello Scopone** un nome lungo si spezzava in quattro righe («Mar/iagi/ova/nna»): resta in verticale e la cartina «ultima»
  scende un poco. Il fumetto dell'avversario di destra non copre più il suo gettone.
- **Scopa in tre**: i nomi in testa alla tabella finale stanno sopra i loro numeri (prima erano spostati a sinistra).

## Primiera, Scopa in tre e pareggi (23 dic 2026, approvati dal proprietario tramite il Cervello)
- **PRIMIERA, UNA REGOLA SOLA** per Scopa in due, in tre, 2 vs 2 e Scopone: ci vuole **almeno una carta per ogni seme**. A chi ne manca uno
  (nelle coppie: alla coppia) non va, anche se la sua somma è più alta; la prende chi ha tutti i semi; se non li ha nessuno, o a pari
  valore, non va a nessuno. Perché: è la regola più diffusa in Italia (la primiera è «una carta per seme»: https://www.pagat.com/it/fishing/scopone.html ,
  https://www.pinkblog.it/2017/12/31/come-si-gioca-a-scopone-regole-consigli ). Prima nel 2 vs 2 e nello Scopone contava solo la somma.
  Nel conto e nel riepilogo si legge «manca un seme». Com'è fatto: `vincePrimiera` in js/games/scopa.js, usata da tutti: mai un conto a parte.
- **SCOPA IN TRE COME LE ALTRE**: panno viola e sponda di noce, i due avversari ai lati (gli stessi posti del 2 vs 2) ognuno col suo mazzetto,
  la carta che parte al secondo tocco, il conto a passi con tre mazzetti e il riepilogo a riquadri con tre colonne (io verde, poi rosso e
  azzurro). Tempi (`TEMPI`) e misure delle altre, niente ingrandito. Il tavolo verde di prima resta solo dietro l'interruttore `TAVOLO_PIATTO`.
- **PAREGGI**: in tre «Pareggio tra Peppe e Gina» (o «tra te e Gina»; tutti pari: «Pareggio tra tutti e tre!» 🤝). La coppa 🏆 la vede solo
  chi è tra i primi (e chi guarda), gli altri 😮, in tutte le versioni; in due e a coppie il pareggio è di tutti: «Pareggio!» 🤝.
- **Il conto non resta sul tavolo nuovo**: se la mano dopo comincia mentre su un telefono rimasto indietro il conto corre ancora, si toglie (`fermaConto`).

## Studio della classificata, 22 dic: da decidere

Solo carta: nel gioco non è cambiato niente. Il proprietario: «prima ne parliamo». Le scelte segnate ✅ sono consigli, non decisioni.

**DECISO dal proprietario (22 dic 2026): la classificata è UNA MANO SOLA.** «la partita si gioca praticamente una mano la classificata… se no a 11 non te ne vai mai». I conti qui sotto sono rifatti su una mano.

**In breve, il consiglio per il resto:** una classifica sola «🃏 Scopa» per tutti i modi, «🔎 Trova la partita» prima in 2 e le coppie con gli amici, a pari punti vince chi ha il settebello, circa metà dei punti della Mini Asta e nessun limite al giorno, dieci gradini propri coi nomi delle carte.

### Com'è la Scopa oggi (letto nel codice)
- **In 2**: chi non gioca la carta blocca la partita, non c'è nessun tempo. Se l'altro esce si aspetta finché chi tiene la partita non chiude. Se sparisce chi la tiene, nessuno la porta avanti.
- **2 vs 2**: se uno esce gioca un Bot al posto suo e la partita passa a un altro se sparisce chi la tiene. Anche qui, però, chi è presente ma non gioca la blocca.
- **Scopone**: ha già tutto (dal 23 dic 30 secondi per giocare, poi una carta la gioca il Bot: uguale in tutte le Scope). La Scopa in 3 però non passa a un altro se sparisce chi la tiene.
- «Trova la partita» oggi è scritta dentro la Mini Asta: si riusa, ma va prima resa comune.

### 1) Come si trova l'avversario
| Strada | Pro | Contro |
|---|---|---|
| ✅ A. Trova la partita solo in 2; coppie e Scopone con gli amici | una fila sola, ci si incontra più facilmente | chi vuole le coppie deve avere gli amici |
| B. Tre file: in 2, 2 vs 2, Scopone | c'è tutto subito | poca gente divisa in tre: quasi sempre nessuno |
| C. Una fila sola, il gioco lo decide quanti siete | si riempie prima | uno cerca la Scopa in 2 e si trova in 4 |

- **Coppie, quando si apriranno**: ✅ da solo (compagno a caso) o con un amico (la coppia resta insieme e cerca due avversari). Solo con l'amico = chi è solo resta fuori; solo a caso = non giochi col tuo amico.
- **Attesa**: ✅ appena arriva l'avversario si parte, al massimo 25 secondi come nella Mini Asta. Più corta (10-15) = si trovano meno persone; senza limite = si resta a guardare lo schermo.
- **Se non c'è nessuno**: ✅ come nella Mini Asta gioca uno dei personaggi, e non lo si scrive. Le altre strade: «riprova più tardi» (onesto, ma chi arriva da un video se ne va) o continuare a cercare mentre fai altro (bello, ma lavoro grande).
- **Da pesare**: nella Mini Asta il personaggio è uno dei quattro, qui è TUTTO l'avversario. Se uno scopre che ha scalato contro i Bot ci resta peggio. Minimo: mai scrivere che è una persona, e in classifica solo persone vere, coi personaggi sempre sotto il decimo.

### 2) Una mano sola: durata, pari, chi è di mano
Misurato coi motori veri: 20.000 mani finte per la Scopa in 2 e per il 2 vs 2, 2.000 per lo Scopone. Giocano i Bot, non persone. **Stima**: 4,5 secondi per pensare ogni carta.

| Una mano, stessa bravura | Scopa in 2 | 2 vs 2 | Scopone |
|---|---|---|---|
| Durata coi tempi di oggi | 3,7 min | 3,6 min | 4 min |
| Con la fine mano svelta | 3,5 min (veloci 2,6 · lenti 5) | 3,3 min (2,4 · 4,8) | 3,8 min (2,8 · 5,4) |
| Finisce pari | **11 su 100** | **11 su 100** | **6 su 100** |
| Vince chi gioca per primo | 45 su 100 | 45 su 100 | **25 su 100** |
| Vince il mazziere (gioca per ultimo) | 44 su 100 | 44 su 100 | **69 su 100** |

**Quanto conta la bravura**, tolti i pari: il Bot difficile batte il medio 62 volte su 100 in 2, 54 nel 2 vs 2, 77 nello Scopone. In una mano la fortuna pesa: il più bravo si vede su tante partite, non su una.

**Se finisce pari**
| Strada | Pro | Contro |
|---|---|---|
| ✅ A. Vince chi ha il settebello | decide sempre, si spiega in una riga, tutti sanno per cosa giocano | il settebello pesa due volte |
| B. Più carte, poi più denari, poi la primiera, poi il settebello | decide sempre; le carte bastano 9 volte su 10 | quattro regole; si può perdere per una carta |
| C. Pari vero, 3 punti a testa | il più onesto, niente da costruire | una partita su 9 finisce senza vincitore |
| D. Spareggio corto, 3 carte a testa | suspense | circa 40 secondi in più (stima), regola nuova da costruire, può finire pari anche quello |

Nessuna di queste premia di più il bravo: nei pari A e B sono quasi testa o croce. Nella scelta conta solo quanto è chiaro. Va scritto prima di cominciare e fatto vedere nel conto finale.

**Chi è di mano**
- **In 2 e nel 2 vs 2 non cambia niente** (45 contro 44). Il mazziere fa più spesso l'ultima presa (65 volte su 100), ma chi gioca per primo recupera. ✅ Si sorteggia lo stesso, così nessuno pensa a un trucco.
- **Nello Scopone cambia tutto**: la coppia del mazziere vince 69 volte su 100, l'altra 25. Il sorteggio è giusto alla lunga, ma la singola partita la decide lui. Strade: ✅ **due mani, una per coppia da mazziere** (circa 7-8 minuti); una mano col sorteggio (corta, ma si sente ingiusta); lo Scopone fuori dalla classificata.

**Con gli amici** ✅ vale ogni partita finita, di una mano o più lunga, sempre con gli stessi punti.

### 3) Punti e gradini
A due o vinci o perdi. Con partite da 3-4 minuti se ne fanno tante: coi numeri della Mini Asta si arriverebbe in cima in pochi giorni. Conti su 3.000 persone finte per tipo, con le soglie e le protezioni degli Allenatori.

| Strada | Dal 1° al 3° gradino | 4°-6° | 7°-8° | 9°-10° |
|---|---|---|---|---|
| A. I numeri della Mini Asta | +40 / −5 | +35 / −15 | +30 / −34 | +28 / −42 |
| ✅ B. Circa la metà, e in cima si perde meno | +20 / −3 | +18 / −8 | +15 / −14 | +14 / −16 |
| C. Un quarto | +10 / −1 | +9 / −4 | +8 / −7 | +7 / −8 |

**Dove si è a fine mese** (chi vince 50, 55 o 60 partite su 100)
| Partite al giorno | A | ✅ B | C |
|---|---|---|---|
| 5 (circa 20 min) | 7° · 8° · 9° | 7° · 7° · 8° | 5° · 6° · 6° |
| 10 (circa 40 min) | 8° · 9° · 10° | 8° · 9° · 9° | 7° · 7° · 8° |
| 20 (oltre un'ora) | 8° · 9° · 10° | 8° · 9° · 10° | 8° · 9° · 9° |

- **Perché B**: il primo gradino arriva dopo circa 9 partite, una mezz'ora abbondante: una serata. Con A ne bastano 4, un quarto d'ora. Con C ne servono 18.
- **Quante partite al giorno contano?** Nella Mini Asta il limite delle 5 non c'è più dal 22 dic (v683): contano tutte. Strade per la Scopa: ✅ **tutte, coi punti dimezzati** (una regola in meno, nessuno si sente dire «per oggi basta»); **le prime 10** (più pari fra chi ha tempo e chi no, ma dopo mezz'ora si smette); **le prime 5** (troppo poche: 20 minuti).
- **Contro di «tutte»**: chi gioca molto sale di più. Chi vince solo la metà però si ferma all'8°-9° anche con 20 o 40 partite al giorno: in cima serve vincere.
- **In coppia**: i due compagni prendono gli stessi punti. **In 3** (solo con gli amici): la scala a tre posti che c'è già, coi numeri di B.
- **Con gli amici gli stessi punti** (sua decisione del 22 dic per la Mini Asta), se c'è almeno una persona vera per parte: due amici contro due Bot no.
- **Dopo la partita** ✅ «🔁 Un'altra» con lo stesso avversario, se vogliono tutti e due: a 3 minuti e mezzo a partita non si può aspettare ogni volta 25 secondi.

**I gradini**
| Strada | Pro | Contro |
|---|---|---|
| ✅ Propri, coi nomi delle carte: Due, Tre, Quattro, Cinque, Sei, Fante, Cavallo, Re, Asso, **Settebello** | «sono un Cavallo» fa subito Scopa; i disegni delle carte li abbiamo già | nomi nuovi da imparare |
| Uguali agli Allenatori (Terza Categoria… Champions) | zero lavoro, stemmi pronti | «Serie B di Scopa» suona strano |

**Una classifica o tre?** ✅ Una sola «🃏 Scopa»: più piena, una linguetta in più nella Classifica, un grado solo da raccontare. Tre (in 2, coppie, Scopone) sono più giuste, ma mezze vuote e col menu di nuovo confuso. Contro della scelta: lo Scopone premia di più i bravi, quindi chi è forte e gioca solo a quello sale prima.

### 4) Chi esce, chi non gioca, chi perde la rete
| Caso | ✅ Consiglio | Altra strada |
|---|---|---|
| Non gioca la carta | 20 secondi (gli ultimi 5 si vedono), poi una carta la gioca il Bot; dopo 3 di fila conta come uscito | 60 secondi come lo Scopone: con sconosciuti è troppo |
| Esce, in 2 | per lui è una sconfitta; se non torna entro 60 secondi l'altro ha vinto, coi punti pieni | il Bot finisce la mano: due o tre minuti contro nessuno |
| Esce, in coppia | per lui sconfitta anche se la coppia vince; il Bot gioca fino in fondo. Il compagno rimasto prende i punti se vince e non ne perde se perde | il compagno perde come sempre: paga la colpa di un altro |
| Perde la rete | intanto gioca il Bot; se torna entro 60 secondi in 2 (in coppia finché dura la partita) riprende il suo posto | si aspetta fermi: l'altro si annoia |
| Sparisce chi tiene la partita | passa subito a un altro, come nella Mini Asta | la partita si chiude e non vale: chi sta perdendo spegne il telefono |

Quello che fa il Bot al posto tuo non ti dà né punti né trofei.

### 5) I furbi
Due telefoni propri: il proprietario ha deciso di non pensarci per ora. Resta possibile, e in 2 è più facile che in 4.

### 6) Firebase
- **Cosa si salva**: come per gli Allenatori, i punti del mese nel profilo e il punteggio nella scheda pubblica. Niente archivi nuovi.
- **Regole nuove: non servono per partire.** Senza, però, i punti della Scopa non hanno la protezione che ha la Mini Asta (al massimo +40 ogni 5 minuti). Coi punti dimezzati (+20 ogni 3-4 minuti) quella stessa protezione andrebbe bene così com'è, con quelli pieni no. Si può aggiungere dopo e la mette solo il proprietario. La Scopa deve usare un orologio suo: con quello della Mini Asta, una vittoria lì subito dopo una a Scopa potrebbe essere rifiutata.
- **Quanto costa**: una mano fa circa 5 salvataggi a persona (1 per i trofei e circa 2 a fine partita ci sono già oggi, 2 nuovi per la classifica). Aprire la classifica: 10 letture, fino a 160 se non sei nei primi dieci; poi per 10 minuti niente.
- **Regge gratis?** Sì ai numeri di oggi, ma le partite corte pesano: 10 al giorno sono 50 salvataggi a testa, e il limite è 20.000. Quindi circa 400 persone al giorno, se facessero solo quello. ✅ Mettendo tutto insieme a fine partita (2 salvataggi invece di 5) si arriva a circa 1.000: va fatto subito, non dopo. Oltre il limite si gioca lo stesso, ma per quel giorno non si salvano i punti.

### 7) Il lavoro, a tappe
| Tappa | Cosa | Misura |
|---|---|---|
| 1 | La Scopa in 2 solida: tempo per giocare, fine mano svelta, uscite, rientro, partita che passa a un altro. Serve anche senza classifica. Il tempo per giocare anche nel 2 vs 2 | media, delicata |
| 2 | Gli Allenatori aperti a più giochi: punti, nomi e disegni propri; sezione «🃏 Scopa» nella Classifica | piccola |
| 3 | I punti a fine partita, con gli amici, in tutti i modi | piccola |
| 4 | «Trova la partita» resa comune a tutti i giochi e accesa sulla Scopa in 2, coi suoi personaggi; prima solo per IL PAPPONE | grande |
| 5 | Cercare in coppia, 2 vs 2 e Scopone | media, solo se c'è gente |

- Dopo la tappa 3 è già una cosa da pubblicare: classifica vera tra amici, senza aspettare la 4.
- **Si riusa**: mesi, soglie, protezioni, schermata dei punti, pagina della classifica, primi di ogni mese, bacheca per incontrarsi, schermata dell'attesa.
- **Da rifare**: i nomi e i punti (oggi uno solo per tutti i giochi) e la ricerca dell'avversario.
- **Calcio a Dischi**: le tappe 2 e 4 servono pari pari, e così le regole delle coppie. Ha già 30 secondi per tirare e lì i gradini del calcio, coi loro stemmi, stanno benissimo. Va misurata la durata di una partita.
- **Tris**: partite brevissime e spesso pari: servirebbe «al meglio di 5» e meno punti. ✅ Lasciarlo per ultimo.

### Le domande per il proprietario
1. **Trova la partita**: partiamo solo con la Scopa in 2, e le coppie intanto con gli amici?
2. **Quando non c'è nessuno**: anche nella Scopa in 2, dove l'avversario è uno solo, giochi contro un personaggio senza che sia scritto?
3. ~~A 11 o a 7?~~ **Chiusa: una mano sola** (22 dic). Al suo posto: **se finisce pari**, 11 volte su 100, vince chi ha il settebello?
4. **Lo Scopone**: due mani, una per coppia da mazziere, visto che in una sola il mazziere vince 69 volte su 100?
5. **Partite al giorno**: contano tutte con metà dei punti, o solo le prime 10?
6. **Classifica**: una sola «Scopa» per tutti i modi, o una per ciascuno?
7. **Gradini**: coi nomi delle carte, dal Due al Settebello, o gli stessi degli Allenatori?
8. **Chi esce in 2**: dopo 60 secondi l'altro ha vinto coi punti pieni, va bene?

I conti: `D:/SG-scopa-classificata/` (una mano: `mano.js`, `mano.txt`, `punti-mano.js`, `punti-mano.txt`, dove la strada B si chiama «M» e la C «Q»; le partite a 7, 11 e 21: `durata.txt`, `punti.txt`).

### Cosa stonerebbe in classificata, visto giocando le partite di controllo (22 dic 2026)
- **Chi esce in 2**: l'altro legge «ha lasciato la partita. Se rientra, si riprende da qui» e ha solo «Chiudi la partita»: niente tempo, niente vittoria da sola.
- **Chi non gioca**: ✅ deciso il 23 dic: 30 secondi ovunque, poi gioca il Bot (vedi «⏱️ 30 secondi»).
- **Il Bot al posto di chi esce** (2 vs 2, Scopone): entra subito, bravura media, e chi esce può tornare al suo posto col link (provato). La coppia però è cambiata a metà.
- **Pareggi**: «Una mano» può finire pari; a punti, se si arriva pari oltre il traguardo, si gioca un'altra mano.
- **Punti da raggiungere**: li sceglie chi apre (una mano, 7, 11, 21 o da 1 a 99): in classificata deve essere uno solo.
- **Primiera**: dal 23 dic la regola è una sola in tutti i modi (almeno una carta per seme).
- **Chi ospita tiene la partita sul suo telefono**: se ricarica torna in circa un secondo (provato), se sparisce in 2 la partita si ferma.
- **Il conto a fine mano** dura circa 20 secondi e chi vince o perde lo vede solo lì: bello con gli amici, lungo se ripetuto con sconosciuti.
- **Messaggi e reazioni**: con sconosciuti servono solo frasi pronte.

## Ripasso della notte da ospite nuovo (24 dic 2026)
- Partite intere su 360×640 di Scopa (Bot, in tre, online), 2 vs 2 e Scopone (Bot e online), con nomi lunghi. Strumenti e foto in `D:/SG-carte-notte/` (`giri.sh`).
- **Il gettone da ospite**: `mioAvatar` guardava solo il profilo; ora chiede anche `SGCuore.gettoneOspite()` (core.js). Un gioco nuovo usa `t.mioOmino`; se legge `SGNube.profilo()` da solo, da ospite esce un gettone di riserva.
- **Il fumetto di chi sta in alto** (`fumettoSedia`): se esce a destra si accosta; se coprirebbe la targa va sotto (classe `sotto`).
- Ancora del proprietario: la Scopa nel torneo dalla saletta.
