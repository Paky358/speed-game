# ⚽ Mini Asta — il modo nuovo con le squadre d'Europa: stemmi e maglie delle 22 straniere

29 dic 2026, chat «🛡️ Stemmi e maglie» (dal Cervello). Il nome del modo NON è deciso: nei testi per chi gioca non si scrive «Superlega», «Champions» né «UEFA».
Niente di questo è online e niente è collegato al gioco: il proprietario guarda i fogli e decide.

## Cosa c'è e dove
- **Ramo**: `claude/superlega-stemmi-807660` (salvato su GitHub; NON unito a `lavori-in-corso`).
- **Gli stemmi**: `carte/asta-stemmi/<Squadra>.webp`, 22 file nuovi, col nome ESATTO che usa il gioco (Man City, Man United, Bayern, Lipsia, Lione, Marsiglia, Barcellona, Atlético Madrid, Athletic Bilbao, Borussia Dortmund, Bayer Leverkusen, Eintracht Francoforte…). Stessa forma di quelli di Serie A: lato lungo 192 px, il filo chiaro intorno, da 6 a 17 KB l'uno (255 KB in tutto), fatti con lo stesso attrezzo (`D:/SG-stemmi/fai-stemmi.js`). I 16 che la chat del gioco aveva già fatto sono identici a questi, byte per byte.
- **Da dove vengono**: solo Wikipedia/Wikimedia, lo stemma che la pagina in inglese di ogni squadra mostra il 29 dic 2026. Squadra, file e pagina in `docs/giochi/astafanta-stemmi-fonti.tsv` (le ultime 22 righe); gli originali in `D:/SG-superlega/fogli-stemmi/orig/`.
- **Le maglie, le sigle e i nomi corti**: `data/fanta-superlega-squadre.js` (`window.SG_FANTA_SUPERLEGA_SQUADRE`), file nuovo che nessuno carica. Dentro `squadre20` le tabelle hanno la stessa forma delle stagioni passate (`colori`, `righe`, `pant`, `calz`, `maglie`, `numero`), più le stesse per la seconda maglia (`colori2`, `calz2`, `maglie2`, `numero2`).
- **Tre disegni nuovi nel motore delle maglie** (`js/asta-maglie.js`, 7 righe): `palo` (la banda dritta al centro: PSG, Lione), `diag` (la diagonale del Monaco), `sfuma` (la maglia che sfuma verso l'orlo: Man City). Chi non li usa non cambia: le 35 maglie di oggi escono identiche. Da dietro la banda al centro non c'è (ci stanno nome e numero).
- **I fogli**: `D:\SG-superlega\fogli-stemmi\` (1-inghilterra, 2-francia, 3-spagna, 4-germania, 5-coppie-che-contano, 6-tutte-le-coppie, 7-sigle-e-tutte-le-maglie). Si rifanno con `node D:/SG-superlega/fogli-stemmi/lavoro/fogli.js <cartella del progetto> D:/SG-superlega/fogli-stemmi`.

## Le decisioni
- **I colori e il disegno** vengono dal riquadro delle divise 2026-27 di ogni squadra su Wikipedia in inglese (letto il 29 dic 2026, solo letto) e dalle schede della raccolta (`D:\SG-superlega\raccolta\`). Sono maglie «alla nostra maniera», come quelle di Serie A: colori veri, righe, maniche, colletto e polsini; niente sponsor, scritte o marchi.
- **La seconda maglia serve a non confondersi**, non a fare collezione: è quella che mette chi gioca in trasferta quando le due prime maglie sono vicine (la regola del gioco di oggi, `coloriVicini` sul primo colore). Per 15 squadre è la seconda divisa vera. Per 7 è la **terza** vera, perché la seconda vera (quasi sempre nera) si confonde proprio con le squadre con cui dovrebbe servire:
  Chelsea (la nera contro Inter e Atalanta nerazzurre → la bianca a righine rosse), Newcastle (la blu notte contro la Juventus → la lilla), Aston Villa (la nera contro Juventus e Newcastle → la celeste), Monaco (la vinaccia contro le squadre rosse → la verde menta), Barcellona (la nera contro le nerazzurre → la turchese), Atlético Madrid e Athletic Bilbao (le nere contro Milan e Leverkusen → la grigia a righine rosse e la celeste).
  Le sette seconde vere non scelte sono comunque nel file (`maglie3`, `colori3`) e nei fogli, in piccolo a destra: se il proprietario le preferisce si scambiano.
- **Controllo fatto con un programma** (`lavoro/scontri.js`): tra le 30 squadre ci sono 190 incroci (casa/trasferta) in cui le prime maglie si confondono; in tutti la seconda maglia risolve, nessuno resta senza soluzione. Le italiane non hanno una seconda maglia: giocano in bianco come oggi.
- **Le sigle** (3 lettere, tutte diverse tra loro e dalle italiane). Dove si può sono le prime tre lettere del nome, come per le italiane (INT, NAP, MIL…): LIV, ARS, CHE, TOT, NEW, AST, MAR, MON, LIO, BAR, VIL, BAY. Le altre:
  - Man City **CIT** e Man United **UTD** (MCI e MUN si confondono a colpo d'occhio);
  - Athletic Bilbao **BIL** (ATH sarebbe stata in mezzo ad ATA dell'Atalanta e ATM dell'Atlético);
  - Lipsia **RBL**, come è scritto sul suo stemma (LIP sarebbe stata in mezzo a LIV e LIO);
  - Borussia Dortmund **BVB**, come sul suo stemma; Bayer Leverkusen **LEV** (BAY è il Bayern); Eintracht Francoforte **EIN**; Real Madrid **RMA**; Atlético Madrid **ATM**; PSG **PSG**.
  La chat dei dati aveva MCI, MUN, ATH, LIP, SGE, AVL, OM, OL: se il proprietario preferisce quelle si cambiano in una riga.
- **I nomi corti** (per gli spazi stretti): City, United, Villa, Real, Atlético, Athletic, Dortmund, Leverkusen, Eintracht; gli altri restano interi. Il nome intero all'italiana: Manchester City, Manchester United, Paris Saint-Germain, Olympique Marsiglia, Olympique Lione, Bayern Monaco.
- **Il numero e il nome sulla schiena**: bianchi sulle maglie scure e quasi neri su quelle chiare (lo fa già il motore), tranne dove la squadra ha il suo colore: blu notte per City, Tottenham, Atlético, Villarreal e Lipsia, oro per il Barcellona, verde scurissimo per il Real, nero per l'Athletic e per il Monaco (sulla diagonale il bianco non si leggeva).

## Per la chat che costruisce il modo
- Per disegnare la seconda maglia col motore di oggi basta registrarla con un altro nome: `SGAstaArte.stagione(maglie + le maglie2 con la chiave "<Squadra>|2", numero + i numero2 con la stessa chiave)` e poi `SGAstaArte.magliaSrc("Real Madrid|2")` (così sono fatti i fogli).
- In campo, la seconda: `{ a: colori2[0], b: colori2[1], righe: false, pant: colori2[2], calz: calz2 }`.
- Proposta di regola: chi è in trasferta e ha la prima maglia vicina a quella di casa mette la seconda; se non ha una seconda (le italiane) la bianca di oggi.
- Due coppie che per la regola di oggi NON si confondono ma hanno gli stessi due colori a righe: **Bayer Leverkusen – Eintracht Francoforte** e **Milan – Eintracht Francoforte** (il gioco guarda solo il primo colore: rosso contro nero). Se si vuole la seconda maglia anche lì, la regola deve guardare anche l'altra riga quando tutte e due le squadre sono a righe.

## I dubbi rimasti
- **Newcastle**: lo stemma è quello nuovo del 2026 (il file di Wikipedia si chiama «2026 crest»): è entrato quest'anno, se cambia ancora va riscaricato.
- **Marsiglia**: stemma nuovo del 2026 (il cerchio blu con la M), preso dalla pagina di oggi.
- **Tottenham**: Wikipedia mostra ancora il gallo con la scritta «Tottenham Hotspur» sotto; sulle maglie la squadra usa il gallo da solo. Tenuto quello di Wikipedia.
- **Liverpool**: lo stemma intero (con le fiamme e i cancelli), non l'uccello da solo che sta sulle maglie.
- **Man City, calzettoni della prima maglia**: le fonti non sono d'accordo (bianchi, celesti o blu scuro); messi bianchi.
- **Atlético Madrid, calzettoni**: Wikipedia li dà blu (di solito sono rossi); messi blu.
- **Newcastle, prima maglia**: riga nera al centro, righe nere più larghe delle bianche, maniche bianche coi bordi neri e celesti (così nel disegno di Wikipedia, guardato ingrandito). In casa del Newcastle la Juventus gioca in bianco, come farebbe oggi contro l'Udinese: bianco contro righe bianche e nere, non è l'ideale.
- **Eintracht Francoforte in trasferta contro Juventus e Newcastle**: la sua seconda è bianca, contro due squadre a righe bianche e nere non è l'ideale (la terza vera è grigio chiaro: non migliora). Resta così.
- Le maglie del PSG e del Lione da dietro non hanno la banda al centro (ci stanno nome e numero): non è detto che quelle vere siano così. Il Monaco tiene la diagonale anche dietro, a specchio.
- I codici dei colori sono «a occhio» sulle divise vere (Wikipedia li dà approssimati): se un colore non convince si cambia in una riga del file.
