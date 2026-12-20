# ⚽ Mini Asta del Fanta (id `astafanta`, codice in js/games/asta.js): indice e regole generali

Spostato da AGENTS.md il 4 dic 2026 parola per parola: niente è stato tolto né riassunto. Le decisioni nuove su questo argomento si scrivono qui (in fondo, con la data), non in AGENTS.md.

## I file della Mini Asta
- **docs/giochi/astafanta.md** (questo): le regole generali (RIALZO DA SOLI, niente «A chiamata», due giochi in un motore, la regola per chi aggiorna il listone).
- **docs/giochi/astafanta-asta.md**: l'asta (busta chiusa, ruotina dello spareggio, figurine oro/argento/bronzo, overall e listone, banditore, scatti delle buste, all'asta solo chi gioca, maxischermo, scambi a fine asta e chi è pronto, orologio, riga «🆚», rilanci lisci, rombo nei campetti, dopo la serata vera, ripasso del telefono piccolo, lo stadio del fantacalcio).
- **docs/giochi/astafanta-giornata.md**: la giornata, regole e conti (giornata online sincronizzata, Zona Cesarini, voti giusti, porta inviolata, giornata da TV e maglie vere, squadre vere con overall, moduli e titolari, ogni scritta ha più di un esito, chi subisce il rigore, minimo d'attacco, pagine e bonus delle pagelle, fine del fantacalcio).
- **docs/giochi/astafanta-azioni.md**: le azioni in campo (prospettiva, stadio, piazzati, terzini, telecamera larga e vicina, azioni nuove dei gruppi 1-3, ritocchi, parata alta, fuorigioco e guardalinee, difesa in linea, lati del campo, azione del rigore, pressing, tutti in area, nome del portiere, scheda e quadretti, doppioni e campetti, velocità sola, nessuno nascosto, parate vere, tifosi e suoni).
- **docs/giochi/astafanta-facce.md**: le facce e i tagli dei calciatori.
- **docs/giochi/astafanta-trofei.md**: i trofei della Mini Asta.
- **docs/giochi/astafanta-bot.md**: 🤖 i Bot (stesso telefono e online, il Bot al posto di chi esce, le persone vere per i premi): «🔎 Trova la partita», pezzi 1-3.
- **docs/giochi/astafanta-album.md**: l'album delle figurine, lo scaffale, il catalogo, la scheda «con te», il libro a pagine (spento) e i pacchetti.
- **docs/giochi/astafanta-classifica.md**: 🏅 l'albo d'oro dei record (il punteggio più alto di una giornata coi 5 calciatori; settimana e di sempre, tutti e amici; in Classifica e amici → «🏅 Mini Asta»).
- **docs/giochi/astafanta-fluidita.md**: 🎞️ gli scatti (20 dic 2026): come si misurano i fotogrammi lunghi, cosa è stato sistemato (teste in campo, figurine della classifica, orologio del mercato, pagelle) e cosa è rimasto com’era.
- L'Asta coi temi (stesso motore, js/games/asta.js): docs/giochi/asta.md.

## Le regole generali

- **L'Asta: RIALZO DA SOLI sempre permesso** (regola fissa del proprietario, 13 e 16 ott 2026: "te lo dirò per sempre"). Chi ha già l'offerta più alta può rialzare di nuovo se stesso, anche più volte di fila (due tocchi = +2): è strategia (es. per togliere a un avversario i crediti per offrire). Vale per temi e fantacalcio, stesso telefono e online. MAI rimettere il blocco "non si rilancia contro sé stesso".
- L'Asta, fantacalcio: NIENTE «📣 A chiamata» (deciso dal proprietario il 16 ott 2026: tutti chiamerebbero un top per reparto).
- **L'Asta e la Mini Asta Fantacalcio sono due giochi** (29 ott 2026, il proprietario: «due giochi separati in prima schermata… il motore dell'asta non va copiato due volte»): tessere `asta` (temi) e `astafanta` (fanta), un motore solo in asta.js (`giocoAsta(f)` registra tutti e due). Il formato lo dicono le regole (`formatoDi`: le regole ricordate di prima, anche nella Sala e nella ripresa, vincono), se no la tessera (`t._formato`). La stanza del fanta si apre col nome `astafanta` (il codice porta al fanta); un link vecchio `gioco=asta` di un fanta apre il fanta (la foto dell'host dice il formato). Coppe e statistiche restano TUTTE sotto `asta`, anche quelle del fanta: coppe proprie del fanta solo con la lista del proprietario. Sullo stesso telefono chi ha il nome del profilo ha il suo avatar (`ominoLocale`). Prove dv1 (`preferiti/asta-divisa.js`) e 223g.
- **📒 REGOLA PER CHI AGGIORNA IL LISTONE** (29 nov 2026, per l'album e i pacchetti; l'album ha TUTTA la rosa: gruppi A, B, C, X e data/fanta-campo.js):
  - **Chi ESCE dalla squadra** (ceduto, svincolato) si SPOSTA nel gruppo **`U`** («usciti») del suo ruolo in data/asta-fanta.js. MAI cancellato e MAI nel gruppo X, che ora è rosa dell'album. Faccia, numero, squadra e quotazione restano: l'album lo tiene al suo posto («💎 Introvabile» / «📦 Solo nei pacchetti») e i pacchetti lo possono ancora dare.
  - **Chi ENTRA** si scrive dove serve (asta o campo) e ANCHE in fondo alla sua squadra in **data/album-arrivi.js**: prende il primo posto libero della squadra nell'album, nell'ordine scritto lì.
  - data/album-oggi.js e data/album-<anno>.js NON si rifanno mai.
  - **REGOLA FISSA: nell'album c'è SOLO chi c'è nel gioco** (il proprietario, 29 nov 2026: «è perfetta sta cosa»): chi va all'asta (gruppi A, B, C), chi gioca solo in campo e ha la faccia (gruppo X e data/fanta-campo.js) e gli usciti (U). MAI rose complete prese da Wikipedia o Transfermarkt: col catalogo una squadra più corta non sembra incompleta.
