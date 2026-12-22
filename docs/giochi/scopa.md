# 🃏 Scopa, Scopa 2 vs 2 e Scopone (id `scopa`, `scopa2v2`, `scopone`)

Il tavolo, il conto a fine mano e il riepilogo sono comuni (stanno nel file della Scopa).

## Decisioni già prese dal proprietario (non si toccano)
- I tempi delle carte sono definitivi (`TEMPI` in js/games/scopa.js), panno viola e sponda di noce, al massimo 4 carte per fila in tavola.
- Primo tocco = la carta si alza e si vede cosa prende, secondo tocco = si gioca.
- Il conto a fine mano a passi (Carte, Denari, Settebello, Primiera, Scope; un tocco lo fa correre), poi il riepilogo a riquadri.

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

## Da decidere (proposte, 22 dic 2026)
- La Scopa in tre ha ancora il tavolo verde di prima e la tabella semplice, senza il conto a passi: portarla al tavolo viola delle altre?
- Scopa in tre, «Pareggio!» con la coppa anche per chi è ultimo: meglio «Pareggio tra Peppe e Gina».
- Online in due la Scopa non ha un tempo per giocare (nello Scopone e in tre dopo 60 secondi gioca il Bot).
- Scopa 2 vs 2 online: nessun tempo per chi non gioca.
- Primiera: nella Scopa a chi manca un seme non vale; nella Scopa a coppie e nello Scopone sì. Da rendere uguale?


## Studio della classificata, 22 dic: da decidere

Solo carta: nel gioco non è cambiato niente. Il proprietario: «prima ne parliamo». Le scelte segnate ✅ sono consigli, non decisioni.

**In breve, il consiglio:** una classifica sola «🃏 Scopa» per tutti i modi, partite a 11 punti rese più svelte, «🔎 Trova la partita» prima in 2 e le coppie con gli amici, punti come gli Allenatori ma con meno perdita in cima, dieci gradini propri coi nomi delle carte.

### Com'è la Scopa oggi (letto nel codice)
- **In 2**: chi non gioca la carta blocca la partita, non c'è nessun tempo. Se l'altro esce si aspetta finché chi tiene la partita non chiude. Se sparisce chi la tiene, nessuno la porta avanti.
- **2 vs 2**: se uno esce gioca un Bot al posto suo e la partita passa a un altro se sparisce chi la tiene. Anche qui, però, chi è presente ma non gioca la blocca.
- **Scopone**: ha già tutto (60 secondi per giocare, poi una carta la gioca il Bot). Anche la Scopa in 3 ha i 60 secondi, ma non passa a un altro se sparisce chi la tiene.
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

### 2) Quanto dura e a quanti punti
Misurato con 1.000 partite finte per caso (Scopone 150) coi motori veri e i tempi veri del tavolo. **Stima**: 4,5 secondi per pensare ogni carta; non sono tempi presi da persone vere.

| Punti | Scopa in 2 | 2 vs 2 | Scopone | Vince il più bravo (in 2) | Pari |
|---|---|---|---|---|---|
| Una mano | 4 min | 4 min | 4 min | 64 su 100 | 12 su 100 |
| 7 | 10 min | 9 min | 5 min | 70 | mai |
| **11** | **15 min** (1 su 10 oltre 19) | **14 min** | **8 min** | **73** | mai |
| 21 | 29 min | 27 min | 15 min | 79 | mai |

(Il «più bravo» è il Bot difficile contro il medio. In 2 vs 2 a 11 vince solo 61 volte su 100, nello Scopone 92.)

- ✅ **A 11, ma svelta**: 20 secondi per giocare la carta e fine mano di pochi secondi (oggi quasi 20 di conto, poi fino a 12 di attesa). La Scopa in 2 passa da circa 15 a circa 13-14 minuti; con gente veloce circa 10. È la partita che tutti conoscono e i trofei contano già da 11.
- A 7: 9-10 minuti, come la Mini Asta, ma «a 7» non è la Scopa di nessuno. È il ripiego se a 11 troppi escono a metà.
- Una mano: velocissima, ma un pari ogni 8 e molta fortuna. A 21: più giusta, troppo lunga per chi arriva dal telefono.
- **Con gli amici** ✅ valgono le partite a 11 o più; quelle più corte si giocano ma non danno punti.

### 3) Punti e gradini
A due non ci sono i posti di mezzo che attutiscono: o vinci o perdi. Conti su 3.000 persone finte per tipo.

| Strada | Dal 1° al 3° gradino | 4°-6° | 7°-8° | 9°-10° | Per non scendere in cima |
|---|---|---|---|---|---|
| A. Identica agli Allenatori in 2 | +40 / −5 | +35 / −15 | +30 / −34 | +28 / −42 | vincerne 60 su 100 |
| B. Più lenta | +30 / −5 | +25 / −12 | +22 / −20 | +20 / −24 | 55 su 100 |
| ✅ C. Come A, ma in cima si perde meno | +40 / −5 | +35 / −15 | +30 / −28 | +28 / −32 | 53 su 100 |

- **Perché C**: nella Scopa la fortuna pesa, vincerne 60 su 100 contro gente forte è difficilissimo. A è più semplice (gli stessi numeri ovunque), ma in cima diventa un muro. B non dà la soddisfazione delle prime sere.
- **Quanto ci vuole con C** (soglie e protezioni degli Allenatori): il primo gradino in 3-4 partite, cioè una sera; il 4° in circa 15. A 3 partite al giorno, a fine mese: chi vince la metà è al 7°, chi ne vince 6 su 10 al 9°, chi ne vince 7 su 10 al 10°.
- **In coppia**: i due compagni prendono gli stessi punti. **In 3** (solo con gli amici): la scala a tre posti che c'è già.
- **Con gli amici gli stessi punti** (sua decisione del 22 dic per la Mini Asta). Le «prime 5 partite al giorno» NON ci sono più: tolte lo stesso giorno, con la v683. Se le vuole nella Scopa, è una scelta nuova.
- Perché una stanza privata valga serve almeno una persona vera per parte: due amici contro due Bot no.

**I gradini**
| Strada | Pro | Contro |
|---|---|---|
| ✅ Propri, coi nomi delle carte: Due, Tre, Quattro, Cinque, Sei, Fante, Cavallo, Re, Asso, **Settebello** | «sono un Cavallo» fa subito Scopa; i disegni delle carte li abbiamo già | nomi nuovi da imparare |
| Uguali agli Allenatori (Terza Categoria… Champions) | zero lavoro, stemmi pronti | «Serie B di Scopa» suona strano |

**Una classifica o tre?** ✅ Una sola «🃏 Scopa»: più piena, una linguetta in più nella Classifica, un grado solo da raccontare. Tre (in 2, coppie, Scopone) sono più giuste, ma mezze vuote e col menu di nuovo confuso. Contro della scelta: lo Scopone dura la metà e premia di più i bravi, quindi chi gioca solo a quello sale prima.

### 4) Chi esce, chi non gioca, chi perde la rete
| Caso | ✅ Consiglio | Altra strada |
|---|---|---|
| Non gioca la carta | 20 secondi (gli ultimi 5 si vedono), poi una carta la gioca il Bot; dopo 3 di fila conta come uscito | 60 secondi come lo Scopone: con sconosciuti è troppo |
| Esce, in 2 | per lui è una sconfitta; se non torna entro 60 secondi l'altro ha vinto, coi punti pieni | il Bot finisce la partita: altri 10 minuti contro nessuno |
| Esce, in coppia | per lui sconfitta anche se la coppia vince; il Bot gioca fino in fondo. Il compagno rimasto prende i punti se vince e non ne perde se perde | il compagno perde come sempre: paga la colpa di un altro |
| Perde la rete | intanto gioca il Bot; se torna entro 60 secondi in 2 (in coppia finché dura la partita) riprende il suo posto | si aspetta fermi: l'altro si annoia |
| Sparisce chi tiene la partita | passa subito a un altro, come nella Mini Asta | la partita si chiude e non vale: chi sta perdendo spegne il telefono |

Quello che fa il Bot al posto tuo non ti dà né punti né trofei.

### 5) I furbi
Due telefoni propri: il proprietario ha deciso di non pensarci per ora. Resta possibile, e in 2 è più facile che in 4.

### 6) Firebase
- **Cosa si salva**: come per gli Allenatori, i punti del mese nel profilo e il punteggio nella scheda pubblica. Niente archivi nuovi.
- **Regole nuove: non servono per partire.** Senza, però, i punti della Scopa non hanno la protezione che ha la Mini Asta (al massimo +40 ogni 5 minuti). Si può aggiungere dopo e la mette solo il proprietario. La Scopa deve usare un orologio suo: con quello della Mini Asta, una vittoria lì subito dopo una a Scopa potrebbe essere rifiutata.
- **Quanto costa**: una partita a 11 fa circa 8 salvataggi a persona (4 di fine mano per i trofei e circa 2 a fine partita ci sono già oggi, 2 nuovi per la classifica). Aprire la classifica: 10 letture, fino a 160 se non sei nei primi dieci; poi per 10 minuti niente.
- **Regge gratis?** Sì ai numeri di oggi. Il limite sono i 20.000 salvataggi al giorno: a 4 partite a testa, circa 600 persone al giorno se facessero solo quello. Salvando i trofei una volta a partita invece che a ogni mano si arriva a circa 1.000 (5 salvataggi a partita). Oltre il limite si gioca lo stesso, ma per quel giorno non si salvano i punti.

### 7) Il lavoro, a tappe
| Tappa | Cosa | Misura |
|---|---|---|
| 1 | La Scopa in 2 solida: tempo per giocare, uscite, rientro, partita che passa a un altro. Serve anche senza classifica. Il tempo per giocare anche nel 2 vs 2 | media, delicata |
| 2 | Gli Allenatori aperti a più giochi: punti, nomi e disegni propri; sezione «🃏 Scopa» nella Classifica | piccola |
| 3 | I punti a fine partita, con gli amici, in tutti i modi | piccola |
| 4 | «Trova la partita» resa comune a tutti i giochi e accesa sulla Scopa in 2, coi suoi personaggi; prima solo per IL PAPPONE | grande |
| 5 | Cercare in coppia, 2 vs 2 e Scopone | media, solo se c'è gente |

- Dopo la tappa 3 è già una cosa da pubblicare: classifica vera tra amici, senza aspettare la 4.
- **Si riusa**: mesi, soglie, protezioni, schermata dei punti, pagina della classifica, primi di ogni mese, bacheca per incontrarsi, schermata dell'attesa.
- **Da rifare**: i nomi e i punti (oggi uno solo per tutti i giochi) e la ricerca dell'avversario.
- **Calcio a Dischi**: le tappe 2 e 4 servono pari pari, e così le regole delle coppie. Ha già 30 secondi per tirare e lì i gradini del calcio, coi loro stemmi, stanno benissimo. Va misurata la durata di una partita.
- **Tris**: partite brevissime e spesso pari: servirebbe «al meglio di 5» e meno punti. ✅ Lasciarlo per ultimo.

### ⚠️ Trovato studiando: i primi del mese degli Allenatori si perdono (da sistemare prima del 1° gennaio)
Letto nel codice, non provato. Il punteggio di ognuno sta in un posto solo per tutti i mesi: con la prima partita di gennaio quello di dicembre viene coperto. In «♾️ Di sempre» quindi sparirebbe chi era sul podio e ha già rigiocato, e ogni telefono potrebbe mostrare un podio diverso. Si sistema conservando a parte il punteggio del mese appena finito. Vale per la Mini Asta di oggi e per la Scopa di domani.

### Le domande per il proprietario
1. **Trova la partita**: partiamo solo con la Scopa in 2, e le coppie intanto con gli amici?
2. **Quando non c'è nessuno**: anche nella Scopa in 2, dove l'avversario è uno solo, giochi contro un personaggio senza che sia scritto?
3. **Durata**: partite a 11 (circa 13-14 minuti) o a 7 (circa 9)?
4. **Classifica**: una sola «Scopa» per tutti i modi, o una per ciascuno?
5. **Gradini**: coi nomi delle carte, dal Due al Settebello, o gli stessi degli Allenatori?
6. **Chi esce in 2**: dopo 60 secondi l'altro ha vinto coi punti pieni, va bene?

I conti: `D:/SG-scopa-classificata/` (`durata.js`, `durata.txt`, `punti.js`, `punti.txt`; nel file dei punti la strada C qui sopra si chiama «D»).

### Cosa stonerebbe in classificata, visto giocando le partite di controllo (22 dic 2026)
- **Chi esce in 2**: l'altro legge «ha lasciato la partita. Se rientra, si riprende da qui» e ha solo «Chiudi la partita»: niente tempo, niente vittoria da sola.
- **Chi non gioca**: in 2 e nel 2 vs 2 si aspetta senza fine. Nello Scopone dopo 60 secondi si va avanti (provato), ma un minuto fermi è lungo.
- **Il Bot al posto di chi esce** (2 vs 2, Scopone): entra subito, bravura media, e chi esce può tornare al suo posto col link (provato). La coppia però è cambiata a metà.
- **Pareggi**: «Una mano» può finire pari; a punti, se si arriva pari oltre il traguardo, si gioca un'altra mano.
- **Punti da raggiungere**: li sceglie chi apre (una mano, 7, 11, 21 o da 1 a 99): in classificata deve essere uno solo.
- **Primiera**: nella Scopa chi non ha un seme non la vince, nel 2 vs 2 e nello Scopone conta solo la somma: due regole diverse per una classifica sola.
- **Chi ospita tiene la partita sul suo telefono**: se ricarica torna in circa un secondo (provato), se sparisce in 2 la partita si ferma.
- **Il conto a fine mano** dura circa 20 secondi e chi vince o perde lo vede solo lì: bello con gli amici, lungo se ripetuto con sconosciuti.
- **Messaggi e reazioni**: con sconosciuti servono solo frasi pronte.
