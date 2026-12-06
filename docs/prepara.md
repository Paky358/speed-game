# 🧩 Prepariamo la partita (dal 6 dic 2026, novità v538)

Il proprietario, tramite il Cervello: le schermate prima della partita erano «fatte male» e diverse da gioco a gioco. Ha scelto sulle foto (D:/SG-prepara-prove) lo sfondo B, il codice della Sala grande, «⚙️ Altre regole» chiuse, e ha detto «vai».

## Cosa vede chi gioca (solo i giochi della lista `GIOCHI` in `js/cuore/prepara.js`)
- **La stessa testata** in tutte le schermate dopo la pagina del gioco: ‹, la copertina piccola (`carte/giochi/<id>.jpg`), il nome, il passo («Prepariamo la partita», «Regole», «Regole della Sala»; nella saletta «Sala QWMV» col codice GRANDE, per tutti, anche per chi entra). Dietro, la copertina sfocata e scura solo in alto (sfondo B: una tela disegnata UNA volta, niente filtri che si ricalcolano; costo misurato 3-4 ms, una volta).
- **Sullo stesso telefono «La sala» non c'è più**: chi gioca è una fila di gettoni col «+» nella stessa schermata delle regole (`gente`). Il «+» apre un foglio dal basso (nome, l'animaletto, «Al volo» coi profili del telefono); toccando un gettone si cambia o si toglie. Gli amici senza profilo hanno il gettone dell'animaletto (`EMO`), il profilo il suo gettone. «Comincia» è spento finché manca qualcuno.
- **Le regole del gioco nei riquadri di vetro** (`regole`): i mattoncini comuni (`.etichetta`, `.modo-griglia/.modo-chip`, `.cat-griglia/.cat-chip`) diventano un riquadro per titolino; due scelte = un interruttore largo con la frase della scelta accesa sotto, tre o più = gettoni compatti, categorie 3 per riga con «Tutte». Il gioco non cambia: si spostano solo i suoi nodi. Lo stile scritto a mano sulle griglie si toglie.
- **«⚙️ Altre regole»**: in vista solo le scelte che cambiano di più la partita (il modo, le categorie o il tema, la durata, il numero di carte e di round); le regole fini in un riquadro chiuso che da chiuso dice quante sono cambiate da quelle di partenza («Altre regole · 2 cambiate»). Una regola sola resta in vista (non vale un tocco in più); se in vista non resterebbe niente, resta tutto in vista.
- **Chi gioca cambia, le scelte restano**: le regole non si ridisegnano più quando si aggiunge o si toglie qualcuno.

## Come funziona
- `GIOCHI` = l'interruttore per gioco: un gioco entra solo quando è finito e provato (mai un gioco a metà). Gruppo 1 (24 giochi coi soli mattoncini comuni) dal 6 dic; poi gli 11 da ritoccare e i 7 da rifare (elenco in D:/SG-prepara-prove/giochi-con-regole-loro.md). **Lanterne mai** (è di Mario).
- `VISTA[id] = { re: /…/ }`: i titolini che restano in vista (il resto va in «Altre regole»); `senza: true` = anche i riquadri senza titolino. Un gioco senza riga usa `VISTA_BASE`.
- **Le regole di partenza**: `cuore.faiRegole(g, box, imp, aiuti)` (core.js; anche nella Sala, nel torneo e nella stanza riaperta) chiama `cuore.prepara.crea`: il gioco disegna le sue regole UNA volta in un riquadro che non si vede, con la memoria del telefono spenta (getItem dà null, setItem e removeItem non scrivono), poi quelle vere. Le «firme» dei riquadri (scelte accese, campi, `.valore`) si confrontano per contare le cambiate.
- **`aiuti.giocatori` è VIVO** (sullo stesso telefono cambia al suo posto) e **`aiuti.alCambioGiocatori(fn)`** chiama `fn(giocatori)` a ogni cambio: il gioco che guarda quanti siete (es. Chi di Noi? rifà la stima) si aggiorna lì, senza ridisegnare. Fuori dalla schermata nuova `alCambioGiocatori` c'è lo stesso e non fa niente.
- Le scritte che il gioco mette nel riquadro di una sezione (una nota dopo le scelte) vanno con quella sezione: se una nota deve restare in vista, il gioco la mette dopo una sezione in vista (es. la stima di Chi di Noi? sotto «Domande per posto»).
- Un riquadro che il gioco svuota (titolino e scelte nascosti, es. «Si può sforare?» di Indovina il prezzo col formato «Come in TV») sparisce tutto, anche la frase della scelta (`vuoti`, classe `pp-vuoto`).
- Per le prove e le foto: `window.__prepara = "tutti"` (tutti i giochi), `"no"` (nessuno), `"A"` (lo sfondo della proposta A).

## Un gioco nuovo nella lista
1. `node .agents/skills/prova-nel-browser/prepara/sezioni.js --porta 8971 --giochi <id>`: le sezioni di ogni modo (titolino, altezza, in vista o in «Altre regole») e quanto si scorre a 360x780.
2. La riga in `VISTA`, l'id in `GIOCHI`; se il gioco guarda quanti siete, `aiuti.alCambioGiocatori`.
3. Le prove di quel gioco (le vecchie trovano ancora «La sala»: `vecchiaSala` in telefoni-finti.js mette la lista di prima, invisibile ma vera, dentro la fila; `apriTel(nome, { senzaVecchiaSala: true })` per le prove nuove) e le foto (`prepara/foto.js --var prima,B --giochi <id>`).

## Prove
pp1-pp5 in `.agents/skills/prova-nel-browser/prepara/prove.js` (stesso telefono, le scelte che restano, online col codice grande e la finestra, Contro il Bot e un gioco non ancora passato, Indovina il prezzo coi riquadri che spariscono). Le prove vecchie trovano «⚙️ Altre regole» già aperte (`vecchiaSala` le apre).
