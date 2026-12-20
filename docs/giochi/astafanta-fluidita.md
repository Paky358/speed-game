# 🎞️ Mini Asta: gli scatti (i fotogrammi lunghi)

## 20 dic 2026 — la caccia agli scatti (chat «🚪 Cambia gioco dalla saletta», su richiesta del Cervello)

Il proprietario (Galaxy S25): «noto che ogni tanto, ma proprio ogni tanto, frame lag la mini asta quando si gioca, ma è un problema che si può ovviare in qualche modo?».

### Come si misura
- Strumento: `.agents/skills/prova-nel-browser/asta-fluidita/misura.js` (Edge invisibile, processore rallentato ×4 = telefono medio, ×6 = telefono lento, schermo 412×915 a densità 2,6 come l'S25). Segna OGNI fotogramma più lungo di 50 ms del telefono misurato e ogni blocco lungo, con la fase (asta e lotto, esito, scambi, giornata con la scena: `m` = momento, `d` = azione, rosa, intervallo, pagelle…). Con `"profilo"` registra anche dove va il tempo del processore (`analizza.js`, `blocco.js` = i blocchi più lunghi e cosa c'è dentro).
- Partite: «🔎 Trova la partita» intera (Paky + Giulia + 2 personaggi, lo scenario `tp` della chat di Trova la partita, `D:/SG-trova-partita/strumenti/trova.js`) e una stanza tra amici in 4 con gli scambi (`asta-fluidita/amici.js`, scenario `am1`). MAI con `--veloce`.
- Attenzione: i telefoni finti stanno tutti nella stessa pagina, quindi anche i telefoni nascosti degli amici lavorano sullo stesso processore. Tra amici (4 telefoni) i numeri sono più pessimisti di un telefono vero; quelli di Trova la partita (2 telefoni) sono i più vicini al vero. I telefoni veri non sono stati misurati.

### Cosa si è trovato (prima)
- La giornata (le scene in campo) è dove si scatta: a ×4 un fotogramma su tre sopra i 50 ms, colpi fino a 1,2-3,9 s.
- **Le teste dei calciatori in campo** (40% del tempo della giornata): ogni testa è una fotina pronta, ma la telecamera cambia la misura di continuo e ogni misura un po' diversa ne rifaceva una nuova (4-5 tele ciascuna). A 400 teste la memoria si svuotava TUTTA e nel fotogramma dopo si rifacevano tutte insieme: lo scatto «ogni tanto». In più, a ogni azione entrano calciatori nuovi e le loro teste si facevano tutte nello stesso fotogramma.
- **La classifica delle rose a figurine**: quando la carta saliva, le sue figurine si disegnavano e diventavano foto (PNG) tutte insieme nello stesso fotogramma (0,7-1 s fermi a ×4).
- **L'apertura delle pagelle**: i simboli dei bonus si rimpicciolivano di mezzo pixel alla volta e a ogni passo il telefono rifaceva tutta la pagina.
- **L'orologio del mercato** riscriveva l'ora 4 volte al secondo anche se il secondo non cambiava.

### Cosa è cambiato (cambia solo COME si vede: giornata, punti, esiti, semi e scritte NON si toccano)
- Teste in campo (`testaBitmap`, `campo`): misure a gradini più larghi (sempre la più grande, si rimpicciolisce e resta nitida); la memoria butta via solo le teste usate meno di recente (100 alla volta, mai tutte); al massimo 2 teste nuove per fotogramma: le altre per qualche fotogramma usano la stessa testa già pronta a un'altra misura, o la testa semplice disegnata subito.
- Figurine della classifica delle rose: si preparano prima, nell'ordine in cui escono, una ogni 30 ms; la foto si fa fuori dal disegno (`toBlob`); quelle non ancora pronte quando sale la carta si fanno una per fotogramma.
- Pagelle (`misuraPv`): i simboli si misurano tutti insieme, con la misura giusta calcolata in proporzione e ricontrollata tutta insieme.
- Mercato (`tempoMerc`): l'ora si scrive solo quando cambia il secondo.

### Prima/dopo (solo la partita, non la home)
Fotogrammi lunghi per partita; «peggiore» = il fotogramma più lungo e in che momento.

| Partita | | sopra 50 ms | sopra 250 ms | sopra 500 ms | il peggiore |
|---|---|---|---|---|---|
| Trova la partita ×4 | prima | 1.294 | 135 | 29 | 1.203 ms (giornata, azione) |
| | dopo | 1.363 | 84 | 16 | 927 ms (intervallo, pagelle) |
| Trova la partita ×6 | prima | 935 | 305 | 125 | 1.893 ms (giornata, azione) |
| | dopo | 1.054 | 271 | 24 | 1.757 ms (intervallo, pagelle) |
| Tra amici ×4 | prima | 960 | 351 | 135 | 2.445 ms (giornata, azione) |
| | dopo | 1.024 | 275 | 35 | 1.278 ms (pagelle finali) |
| Tra amici ×6 | prima | 722 | 284 | 188 | 5.836 ms (giornata, momento) |
| | dopo | 1.123 | 363 | 232 | 3.695 ms (intervallo, pagelle) |

I fotogrammi «sopra 50 ms» crescono un poco perché la partita non si ferma più a lungo: gli stessi secondi si dividono in più fotogrammi. Gli scatti veri (sopra mezzo secondo) calano di 2-5 volte e il peggiore si dimezza. La riga «Tra amici ×6» non si può leggere bene: 4 telefoni finti nello stesso processore rallentato 6 volte sono come un telefono 24 volte più lento, quasi tutti i fotogrammi sono lunghi e i conti cambiano a caso da una partita all'altra; resta che il peggiore scende da 5,8 a 3,7 s.

### Lasciato com'era (e perché)
- **Il disegno del campo a ogni fotogramma** (i 22 calciatori disegnati di nuovo a ogni fotogramma, braccia e gambe comprese): su un telefono lento la giornata va a circa 25 fotogrammi al secondo. È «sempre», non «ogni tanto»; cambiarlo vuol dire rifare il motore delle scene.
- **Le pagelle** (intervallo e fine): mezzo secondo a ×4 (circa 0,1 s su un telefono veloce) quando si aprono, perché la pagina si prova a più misure per farci stare le rose. Succede al cambio di schermata; cambiarlo tocca le regole delle pagine (18 nov e 15 dic).
- **Il primo lotto dell'asta**: circa 1 s a ×4 la prima volta che le faccine diventano foto (una volta per partita).
- **L'apertura dell'app** e la prima schermata (fuori dalla partita).
