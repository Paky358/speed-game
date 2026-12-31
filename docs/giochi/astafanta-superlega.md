# ⚽🌍 Mini Asta: la «superlega» 2026-27 (dati e facce, NON ancora nel gioco)

Il nome nell'app NON è deciso: nei testi per chi gioca non si scrive «Superlega», «Champions» né «UEFA» («superlega» solo nei nomi dei file).

## L'idea (decisa dal proprietario col Cervello, 29 dic 2026 sera)
- Il proprietario: «fagli scrivere nomi, numeri, tutto di quest'anno». Prima l'idea era un «Fanta Champions» con le 36 squadre della
  Champions: sostituita da questa.
- Una Mini Asta con solo squadre forti dei 5 grandi campionati, **stagione 2026-27** (quella in corso, una sola: niente anni mescolati).
- Un GRUPPO di **30 squadre**; a ogni partita il gioco ne pesca **20** (10 partite, come la giornata di Serie A), così non sono sempre le stesse;
  chi gioca vede in un posto chiaro quali sono le 20 di quella volta. Per il resto si gioca identico alla Mini Asta di oggi: un'asta, una giornata.
- Le 30: Italia 8 (Inter, Napoli, Milan, Juventus, Roma, Lazio, Atalanta, Como: **identiche al listone di oggi**, che non si tocca);
  Inghilterra 8 (Man City, Liverpool, Arsenal, Chelsea, Man United, Tottenham, Newcastle, Aston Villa); Francia 4 (PSG, Marsiglia, Monaco, Lione);
  Spagna 5 (Real Madrid, Barcellona, Atlético Madrid, Athletic Bilbao, Villarreal); Germania 5 (Bayern, Borussia Dortmund, Bayer Leverkusen,
  Lipsia, Eintracht Francoforte). Spagna e Germania le raccoglie la chat «🆕 Progetto nuovo»; Inghilterra, Francia e il file finale questa chat.

## Il gruppo si allarga: 41 squadre (29 dic, sera)
Il proprietario: «ne aggiungiamo di più, se troviamo altre squadre forti». Si aggiungono le più in alto nella classifica di oggi (ESPN) tra quelle
che non c'erano: Inghilterra **Brighton** (3ª) e **Leeds** (6ª); Francia **Paris FC** (3ª) e **Rennes** (6ª); Italia **Frosinone** (7ª) e **Bologna** (8ª),
già nel listone; Spagna Betis, Siviglia, Real Sociedad e Germania Friburgo, Augusta (dall'altra chat). Il gruppo diventa di **41 squadre**:
Italia 10, Inghilterra 10, Francia 6, Spagna 8, Germania 7 (elenco in `D:\SG-superlega\raccolta\SQUADRE-AGGIUNTE.md`). Quante se ne pescano
per partita resta da decidere col gioco (oggi l'idea era 20).
Le 4 nuove di questa chat sono state raccolte da quattro aiutanti per squadra (portieri e difensori · centrocampisti · attaccanti · dati di squadra
e formazione tipo), messe insieme con `strumenti\unisci.js`, poi un controllo finale per squadra: Rennes 28, Brighton 32, Leeds 24,
Paris FC 26 calciatori, nessun errore di squadra, ruolo o numero (dubbi: Wieffer del Brighton difensore o centrocampista; il nome del portiere
n. 50 del Rennes, Meuraillon o Meuraillo).

## Le squadre complete e il secondo giro del motore (29 dic 2026, notte)
Il Cervello: ogni squadra almeno 2 portieri, 6 difensori, 6 centrocampisti e 4 attaccanti veri; le italiane dal listone di oggi così com'è.
- **Il listone della Serie A NON cambia.** Dove il listone non basta (7 italiane) i calciatori veri che mancano vanno SOLO in campo (gruppo X:
  giocano nella giornata, non vanno all'asta), così all'asta delle italiane ci sono gli stessi di oggi. Trovati da un cercatore
  (`raccolta/aggiunte-italia.json`): Lazio Motta (P) e Serra (A); Como Sanchez R. (P) e Addai (A); Milan Torriani (P); Juventus Neto (P);
  Bologna Pessina (P), Enem e Lo Monaco (A); Atalanta Sportiello (P); Frosinone Desplanches (P), Cittadini (D), Hasa (C). Dubbi: Serra e Lo Monaco
  sono della Primavera, senza presenze; i vice di Lazio e Frosinone non sono sicuri; ruoli e nomi da ricontrollare su Fantacalcio.it (non si lascia leggere).
- **Restano corte Lazio (3 attaccanti) e Milan (2)**: in prima squadra non ci sono altre punte; gli esterni (Zaccagni, Isaksen, Chukwueze,
  Cissè A.) sono centrocampisti nel listone. Se il proprietario vuole, se ne sposta uno in attacco SOLO nella superlega.
- **Inglesi con 3 attaccanti** (`raccolta/aggiunte-inghilterra.json`): all'Arsenal si aggiunge Harriman-Annous (punta dell'Under 21, 0 presenze:
  solo in campo); Ndiaye (Man City), Kudus (Tottenham) e Pedro Neto (Chelsea) passano da centrocampisti ad attaccanti (giocano nel tridente; nel
  fantasy della Premier restano centrocampisti: scelta di gioco, da confermare).
- **Spagna e Germania**: rilette le 15 squadre aggiornate dalla loro chat (maglie, altezze, stagione scorsa); tolto Gorka Carrera (Real Sociedad, 0 partite).
- **Stemmi** di Betis, Siviglia, Real Sociedad, Friburgo e Augusta fatti (`carte/asta-stemmi/`): ora ci sono tutti e 41.
- **Il motore rifatto** (6.000 giornate, un giro di correzione di squadra in più): 1,51 gol a squadra a partita, scarto tra squadre 0,075,
  nessuna lega favorita. Rispetto al salvataggio di prima cambiano 255 quotazioni, solo 8 di 3 crediti o più (soprattutto portieri).
- **La pagina per il proprietario**: `D:\SG-superlega\per-il-proprietario.md` (i 30 più cari, le italiane prima e dopo, i nomi poco famosi
  che costano come un campione coi numeri che lo spiegano). Niente è cambiato a mano: decide lui.

## La prova col motore vero (29 dic 2026, sera: PROPOSTA)
Il Cervello col proprietario («su come bilanciarla pensaci tu»): chiudere il bilanciamento col motore vero, senza aspettare la chat del gioco.
Il motore della giornata di oggi (`js/games/asta.js`, lo stesso codice) gira senza browser coi dati della superlega
(`D:\SG-superlega\strumenti\sim-motore.js`): 4.000-6.000 giornate a prova, ogni giornata 20 squadre (Inter, Napoli, Milan, Juventus sempre, le
altre 16 a caso con almeno 2 per paese), accoppiamenti a caso, 10 rose finte da 5. Per confronto la stessa prova con la Serie A del gioco.
- **Cosa fa il motore**: i gol di una squadra vengono per il 70% dalla forza della rosa (quotazioni degli 11 migliori, reparto contro reparto) e per
  il 30% dai gol veri fatti e subiti; chi segna si pesca tra i calciatori della squadra, di più chi costa di più; anche il voto sale un po' con la quotazione.
- **Gol troppi, sistemato**: coi gol di quest'anno così com'erano il motore faceva 2,05 gol a squadra a partita (la Serie A del gioco 1,50). Ora i gol
  fatti e subiti di ogni squadra si dividono per i gol a partita della sua lega e si portano sulla media della Serie A del gioco (1,22 e 1,18); le
  italiane coi gol di quest'anno (classifica di Wikipedia, 20 dic), non più dell'anno scorso. Adesso 1,49. In `SQUADRE.squadre[x].veri` i numeri veri.
- **Nessuna lega favorita**: a parità di quotazione il fantavoto è uguale in tutti e cinque i campionati (scarti di pochi centesimi).
- **Le squadre forti favorite due volte, corretto**: la quotazione viene dai gol veri (che contano già la forza della squadra) e il motore dà in più i gol
  della squadra forte. A ogni squadra una correzione in crediti trovata col motore in 4 giri (`correzione-squadre.js` → `sim/correzione.json`, la legge
  genera.js; portieri a parte, al massimo ±6 crediti ai portieri e ±4 agli altri). Scarto tipico tra squadre da 0,122 a 0,079 fantapunti (la Serie A
  del gioco ha 0,125). Non si toglie del tutto: alzare le quotazioni di una squadra la rende anche più forte nel motore.
- **Cosa cambia nelle quotazioni**: 672 su 1.007, 195 di 3 crediti o più. Salgono i portieri e i difensori delle squadre che subiscono poco (Inter,
  Roma, Barcellona, Bayern, Arsenal) e l'Inter in tutto (all'asta da 328 a 372); scendono Liverpool, Tottenham, Siviglia, Real Sociedad, Newcastle
  (Virgil 11 → 6, Wirtz 23 → 18, Oyarzabal 26 → 20). Restano le differenze dei rigoristi (Raphinha rende più di Lamine Yamal, stessa quotazione): segnalate, non toccate.
- Il foglio con prima e dopo: `D:\SG-superlega\quotazioni-controllo.md` (in fondo «La prova col MOTORE VERO»). Quando il gioco della superlega
  ci sarà, la stessa prova si rifà col gioco vero (il sorteggio delle 20 squadre potrebbe essere diverso).

## I dubbi chiusi dai cercatori (29 dic 2026, sera)
Tre cercatori (Inghilterra in due, Francia) sui dubbi delle 16 squadre di questa chat: 207 voci, 175 chiuse. Le correzioni sicure entrano da sole
(`verifica/dubbi-*-esito.json`, lette da genera.js): altezze, valori di mercato, assist, la stagione scorsa di chi aveva giocato in due squadre, le scritte
sulle maglie (il nome nel gioco resta quello di prima: cambia solo la scritta, es. Rúben Dias con «RÚBEN»). Wieffer del Brighton resta **difensore**
(come nel fantasy della Premier). Il portiere n. 50 del Rennes resta **Meuraillon** (comunicato del club; UEFA e Ligue 1 scrivono «Meuraillo»).
Restano dubbi: De Cuyper (Brighton) D o C (gioca alto a sinistra), qualche altezza con fonti discordi, valori di mercato del Rennes che Transfermarkt
non lascia leggere. I dubbi in tutto da 365 a 132.

## Dove sta il lavoro
- Raccolta (un file per squadra, con le fonti di ogni dato): `D:\SG-superlega\raccolta\<lega>-<squadra>.json`; istruzioni date agli aiutanti in
  `D:\SG-superlega\ISTRUZIONI.md`; diari degli aiutanti in `D:\SG-superlega\diari\`.
- Il file dei dati: `data/fanta-superlega-2026.js` (`window.SG_FANTA_STAGIONI["superlega-2026"]`, stesse forme delle stagioni del passato),
  NON collegato al gioco. Si rifà con `D:\SG-superlega\strumenti\genera.js <cartella del progetto>` (mai a mano); i conti in `D:\SG-superlega\conti.md`.
- I fogli delle facce: `D:\SG-superlega\fogli\<file>.png` (`strumenti\fogli.js`: teste disegnate col motore vero, bordo giallo = da controllare).

## Le quotazioni: un metro solo per tutti, italiani compresi (PROPOSTA)
Il proprietario (29 dic sera, tramite il Cervello): «una roba bella bilanciata, pure se bilanciarla vuol dire cambiare le quotazioni degli italiani».
Quindi nella superlega TUTTI hanno una quotazione rifatta con la stessa regola; **il listone della Serie A resta com'è e vale solo nella Mini Asta di Serie A.**
Si rifà con `D:\SG-superlega\strumenti\genera.js` (la regola sta in `strumenti\metro.js`); il foglio di controllo per il proprietario è
`D:\SG-superlega\quotazioni-controllo.md` (`strumenti\controllo-quot.js`). I numeri della regola sono anche nel file dei dati, alla voce `METRO`.

1. **La regola si ricava dalla Serie A di oggi.** Per i 291 calciatori all'asta del listone (quotazione vera di fantacalcio.it, 21 dic 2026) si sono
   raccolti i numeri di campionato di quest'anno (16 giornate: presenze, gol, assist; portieri gol subiti; aiutanti, `raccolta\parti\seriea-*.json`,
   dai tabellini ESPN e dai dati della Lega; i gol di ogni squadra tornano con la classifica) e della stagione scorsa (fantacalcio.it 2025-26).
   Da questi si ricava, ruolo per ruolo, quanto pesano sulla quotazione (minimi quadrati con un piccolo freno):
   - **le voci:** gol a partita, assist a partita (portieri: gol subiti a partita), quanta parte delle partite ha giocato in tutto, e quanta quest'anno;
   - **la stagione scorsa conta a metà:** una partita dell'anno scorso vale mezza partita di quest'anno. Così chi è forte e ha giocato poco per un
     infortunio non crolla (provato anche 0, ¼, ¾ e 1: con ½ la regola resta precisa quasi come con 0 e i casi come Kane, Lautaro e Yildiz non crollano);
     conta solo se l'anno scorso giocava in uno dei 5 grandi campionati con almeno 5 presenze;
   - con poche partite i numeri si avvicinano alla media del ruolo (come 3 partite in più alla media).
   Quanto è precisa sulla Serie A: in media sbaglia di ±2,5 crediti i portieri, ±2,7 i difensori, ±2,8 i centrocampisti, ±3,5 gli attaccanti.
2. **Il peso della lega.** Un gol vale uguale dappertutto, ma dove si segna di più un gol conta un po' meno: gol, assist e gol subiti si moltiplicano per
   (gol a partita della Serie A ÷ gol a partita di quella lega), in questa stagione, dalle classifiche ESPN del 29 dic (gol fatti di tutte le squadre ÷ partite):
   | Lega | Gol a partita per squadra | Peso |
   |---|---|---|
   | Italia | 1,556 | 1 |
   | Inghilterra | 1,397 | 1,114 |
   | Francia | 1,460 | 1,066 |
   | Spagna | 1,523 | 1,022 |
   | Germania | 1,750 | 0,889 |
   La stagione scorsa usa il peso della lega in cui giocava (con i gol a partita di quest'anno).
3. **La scala del listone.** La stessa regola dà un punteggio a tutti; poi, ruolo per ruolo, i punteggi si mettono in fila e prendono i prezzi del listone
   nello stesso ordine e nella stessa proporzione: il più caro della superlega vale quanto il più caro del listone (attaccanti 40, centrocampisti 32,
   difensori 23, portieri 19) e ci sono, in proporzione, tanti cari, medi e da poco quanti in Serie A (i crediti all'asta sono gli stessi). Le fasce
   A/B/C escono da queste quotazioni, con le proporzioni del listone. Chi va solo in campo (X) si decide coi numeri: gli italiani come nel listone, gli
   stranieri se quasi non hanno giocato.
4. **Il controllo** (`quotazioni-controllo.md`): i 40 più cari, i 10 più cari per ruolo, squadra italiana per squadra italiana «in Serie A valeva X,
   qui vale Y», confronti tra uno straniero e l'italiano coi numeri più simili, e i casi che a occhio non tornano (segnalati, NON aggiustati a mano:
   per esempio Thuram 39 → 30, Gila 16 → 6, Raimondo 20 → 28, e gli infortunati di quest'anno che con i numeri dell'anno scorso varrebbero di più).
   Le italiane all'asta scendono un po' in totale (Inter 328 → 293), perché nello stesso listone ci sono più campioni.
5. **Il bilanciamento vero si chiude quando il gioco c'è:** si fanno giocare al motore tante giornate e si controlla che chi costa di più faccia davvero
   più punti. Fino ad allora queste quotazioni sono una PROPOSTA.

Prima (29 dic pomeriggio) gli stranieri avevano una quotazione dal modello delle quotazioni finali di fantacalcio.it di 11 stagioni (`strumenti\fit.js`)
e gli italiani tenevano quella del listone: superata da questa regola unica.

## I nomi e gli stemmi
- Un nome per squadra uguale ovunque (dati, SQUADRE, stemmi): Man City, Man United, Newcastle, Aston Villa, Tottenham, Arsenal, Chelsea,
  Liverpool, PSG, Marsiglia, Monaco, Lione, Bayern, Borussia Dortmund, Bayer Leverkusen, Lipsia, Eintracht Francoforte, Real Madrid,
  Barcellona, Atlético Madrid, Athletic Bilbao, Villarreal; sigle tutte diverse (`SIGLE`), le leghe in `LEGHE`.
- Il nome del calciatore è quello scritto sulla maglia, con gli accenti del nome vero («HRADECKY» → Hrádecký); l'iniziale solo quando lo stesso
  cognome c'è in un'altra squadra delle 30 (come nel listone: Fernandes B. del Man United, Fernandes M. del Tottenham).
- Ogni dato ha la sua fonte in `FONTI` (calciatore per calciatore; per la squadra `#Nome`: stemma, colori, classifica).
- Stemmi delle 22 straniere: `carte/asta-stemmi/<Squadra>.webp` (192 px, dagli SVG di Wikipedia, `D:\SG-superlega\strumenti\fai-stemmi.js`;
  foglio di prova `D:\SG-superlega\stemmi-webp\foglio.png`).

## I controlli (29 dic 2026)
- Doppio controllo di squadra, ruolo, numero e nome, riga per riga, su una rosa ufficiale di oggi (aiutanti Sonnet, `D:\SG-superlega\verifica\`):
  Inghilterra 222 righe, Francia + Aston Villa 133, Spagna 132, Germania 139.
- Tolti: Richarlison (Tottenham: ceduto al Trabzonspor, annunciato il 25 dic, già fuori dalla lista del campionato); Oermann (Leverkusen, in
  prestito al Wolfsburg dal 1° gennaio), Akhomach e Pitarch (tolti dalla raccolta di Spagna e Germania). Entrato Hamache (Villarreal).
  De Carvalho (Lione) non c'è: ceduto ad Al Diriyah a settembre.
- **Dal 1-2 gennaio il mercato riapre: le rose si ricontrollano prima di pubblicare.**
- Milan e Lazio hanno 2 attaccanti, come nel listone di oggi (un centrocampista fa il terzo davanti): lasciati così.
- Borussia Dortmund non ha tirato rigori in campionato: rigorista l'attaccante più quotato (Guirassy).

## I dubbi (da guardare)
- Le scritte sulle maglie non controllate una per una per molti calciatori; alcune altezze dove le fonti non sono d'accordo.
- Rigoristi, punizioni e angoli ricavati dalle cronache e dai numeri: indicativi. Colori delle maglie approssimati; vestito dei mister non controllato.
- Aspetti incerti (`dc: 1`, bordo giallo nei fogli): l'elenco è in `conti.md`.
- Gli stemmi vengono da Wikipedia (sono marchi delle squadre, non immagini libere): vanno bene per provare, da decidere prima di pubblicare.
- Archie Gray (Tottenham) messo difensore: le fonti lo danno centrocampista, quest'anno gioca terzino.
- Ben Seghir (Leverkusen, zero presenze): il 29 dic una notizia dice che andrà in prestito.
- Il proprietario deve dire sì alle facce (`D:\SG-superlega\fogli\`, un foglio per squadra) prima che qualcosa vada online.

## Tutte le squadre dei campionati, la base e il livello (30 dic 2026)
Il proprietario (dal Cervello, 29 dic notte): «la Superlega avrà TUTTE le squadre dei 5 campionati 2026-27; di base il gioco parte con le più forti e chi vuole toglie una squadra e ne mette un'altra», più un sesto gruppo «Resto d'Europa» (Benfica, Porto, Sporting, Ajax, PSV, Feyenoord, Galatasaray, Fenerbahçe, Celtic) che «entra solo se il livello della squadra lo merita o se la sceglie chi gioca».
- Nel file `data/fanta-superlega-2026.js`:
  - `BASE`: le squadre da cui il gioco pesca di base. Sono le 41 di prima più le squadre del Resto d'Europa di livello 1; per il Resto d'Europa non vale il minimo di 2 squadre.
  - `LIVELLI`: squadra → 1, 2 o 3. `FORZA`: la forza nel motore. `LIVELLI_COME`: la spiegazione in una riga. `PAESI`: il paese vero delle squadre del Resto d'Europa, la cui `LEGHE` è «Resto d'Europa».
  - Le squadre fuori dalla base entrano solo se le sceglie chi gioca. Il gioco deve tenere dentro `CALCIATORI` solo le squadre scelte.
- **Come si calcola il livello.**
  1. Il motore vero della giornata (lo stesso di asta.js, fatto girare senza browser) gioca 3.000 giornate. Ogni giornata ha 20 squadre a caso tra TUTTE, così ognuna incontra forti e deboli.
  2. Per ogni squadra si prende la differenza reti a partita (gol fatti meno gol subiti): è la sua forza.
  3. Livello 1 se la forza è da +0,30 in su, livello 3 se è sotto −0,30, livello 2 in mezzo.
  4. Il 30 dic, con 78 squadre, ne sono uscite 22 di livello 1, 23 di livello 2 e 33 di livello 3.
- **Il livello è di QUEST'ANNO.** Juventus, Liverpool, Man United e Newcastle vanno male e sono di livello 3, ma restano nella base.
- **Il Resto d'Europa, cosa cambia nei conti.**
  - I gol dei calciatori pesano come il campionato: peso di lega × la radice del coefficiente UEFA del paese diviso la media dei 5 grandi. Così Portogallo vale 0,88, Olanda 0,80, Turchia 0,78 e Scozia 0,56.
  - I gol di squadra si dividono per i gol a partita del loro campionato, poi si pesano col coefficiente pieno: i fatti × il rapporto, i subiti ÷ il rapporto.
  - Prima, col peso più leggero, il Fenerbahçe veniva più forte del Marsiglia.
- **Squadre nuove fuori dalla base.** La correzione di squadra del motore si calcola per loro da un giro con tutte (`SOLO_NUOVE`) e non cambia quella delle 41 di base. I loro prezzi stanno sulla stessa scala, con lo stesso punto in classifica dei calciatori della base.
- **Le prove con le 78 squadre.** Nessun calciatore costa 0. Le squadre deboli costano poco: per esempio il Parma ha in media 6,7, il Fulham 5,1, l'Inter 17.
- Le 10 italiane in più (Torino, Monza, Cagliari, Genoa, Sassuolo, Lecce, Fiorentina, Udinese, Venezia, Parma) vengono dal listone di oggi così com'è. Torino, Parma e Fiorentina hanno pochi calciatori in alcuni reparti.
- **Il correttivo delle squadre nuove: un passo solo (30 dic mattina).** Ripetuto più volte, il correttivo di squadra si gonfiava da solo per le squadre nuove. Succedeva così: se i calciatori rendono più del prezzo, il prezzo sale; la squadra diventa più forte nel motore e rende ancora di più. Udinese, Monza e Torino erano arrivate al tetto e risultavano più forti del Napoli. Ora per le squadre fuori dalla base il correttivo si calcola una volta sola da zero, con un giro di 4.000 giornate con tutte le squadre. Il livello si calcola dopo, con un altro giro da 4.000.
- **La prova con le squadre deboli messe a mano (30 dic).** Le Havre e Parma, sempre in campo insieme alla base per 6.000 giornate:
  - i loro calciatori costano da 4 a 21 crediti, nessuno a zero;
  - rendono 1-2 crediti meno del loro prezzo;
  - solo i portieri del Parma rendono 5 crediti meno, perché la squadra subisce più di 2 gol a partita.
- **Il controllo dei campionati (30 dic).** Nella prova finale sulla base (6.000 giornate) nessun campionato è avvantaggiato: lo scarto medio è fra −0,03 e +0,03 per ogni lega.
- **Stemmi e facce delle squadre nuove.** Ci sono 34 stemmi nuovi in `carte/asta-stemmi/`, presi da Wikipedia: sono marchi, vale quanto scritto sopra. I fogli delle facce delle 22 squadre nuove di Inghilterra e Francia sono in `D:\SG-superlega\fogli\`.

## Tutte e 105 (30 dic 2026, ore 8)
- Nel file ci sono tutte le squadre dei 5 campionati 2026-27 più il Resto d'Europa: 20 Italia, 20 Inghilterra, 18 Francia, 20 Spagna, 18 Germania e 9 del Resto d'Europa. Nessun calciatore costa 0.
- **Livelli:** 26 di livello 1, 29 di livello 2, 50 di livello 3. Sono calcolati su 8.000 giornate con tutte le squadre. Al confine (±0,30) una squadra può cambiare livello da un giro all'altro.
- **Base:** 45 squadre, le 41 di prima più Benfica, Porto, PSV e Fenerbahçe, il Resto d'Europa di livello 1.
- **Prova finale sulla base (6.000 giornate):** lo scarto per lega va da −0,03 a +0,03, quindi nessun campionato è avvantaggiato.
- **Squadre da proporre al proprietario per la base.** Sono fuori dalla base ma sono più forti della più debole della base del loro paese:

| Paese | La più debole della base | Più forti di lei, fuori dalla base |
|---|---|---|
| Francia | Lione (−0,08) | Nizza (+0,31, livello 1), Lens, Brest, Lilla |
| Germania | Eintracht (−0,25) | Stoccarda, Elversberg, Mainz |
| Inghilterra | Man United (−0,56) | Brentford, Hull, Bournemouth, Nottingham, Everton, Sunderland |
| Spagna | Real Sociedad (−0,70) | Alavés, Espanyol, Osasuna, Rayo, Elche, Racing, Levante, Deportivo, Celta |
| Italia | — | nessuna più forte della Juventus (−0,37) |

- **Il giro per le squadre che arrivano.** `bash D:/SG-superlega/strumenti/giro-nuove.sh`, lanciato dalla cartella del progetto. Fa tutto da solo:
  - il file del gioco;
  - il correttivo in un passo solo, per chi non ce l'ha;
  - i livelli, su 8.000 giornate;
  - gli stemmi;
  - il controllo dei campionati.

## 🌎 Il Resto del mondo (30 dic 2026, mattina)
- È il settimo gruppo, `LEGHE` = «Resto del mondo», col paese vero in `PAESI`. Come il Resto d'Europa non ha un minimo nella pesca: entra nella base solo una squadra di livello 1, le altre solo se le sceglie chi gioca.
- **I club.** Li ha scelti un aiutante con le notizie di oggi, prendendo quelli dove giocano i campioni che mancavano:
  - Al-Nassr: Ronaldo, Mané, João Félix, Coman;
  - Al-Hilal: Theo, Milinković-Savić, Neves, Watkins, Martinelli;
  - Inter Miami: Messi, Suárez, De Paul, Casemiro;
  - Santos: Neymar, Coutinho;
  - Flamengo: Arrascaeta, Paquetá, Jorginho;
  - Al-Qadsiah: Reijnders, Retegui, Nacho.
  
  Il Trabzonspor (Salah, Onana) è turco e va nel Resto d'Europa. Il primo club da aggiungere, se ne serve uno in più, è il Chicago Fire di Lewandowski.
- **Il peso dei campionati.** Fuori dall'UEFA non c'è un coefficiente, quindi il livello è una STIMA da verificare: Brasile 0,80, Argentina 0,72, Arabia Saudita 0,62, Stati Uniti 0,60. Anche i gol a partita sono stime. I campionati di Brasile e Stati Uniti sono finiti: per loro valgono i numeri della stagione 2026 e la rosa di oggi.
- **Prima prova** (8.000 giornate con tutte): Al-Nassr −0,45 e Inter Miami −1,06, tutti e due di livello 3.
- **Tutti e 6 i club (30 dic, ore 9:40)**, raccolti, controllati e corretti col controllo finale. Le squadre sono 111. Livelli: Flamengo 1 (+0,79), Al-Hilal 2, Al-Qadsiah 2, Al-Nassr 3, Santos 3, Inter Miami 3.
- **Flamengo nella base: da decidere.** Con la regola del Resto d'Europa il Flamengo, di livello 1, entra nella base. Ma il peso del campionato brasiliano (0,80) è una stima: va deciso col proprietario.
- **Diógenes (portiere del Santos) è stato tolto.** Risulta disperso in mare dopo un incidente del 29 dicembre e non mi sembrava giusto tenerlo in un gioco.

## 🌍 Il modo «Nazionali» (30 dic 2026)
- **Il file.** È a parte, `data/fanta-nazionali-2026.js` (`SG_FANTA_STAGIONI["nazionali-2026"]`), e non si mescola mai coi club. Lo crea `D:/SG-superlega/strumenti/genera-nazionali.js`, partendo dalle schede in `D:\SG-superlega\raccolta\nazionali\` (una per nazionale, compito `compiti/nazionale.md`).
- **I calciatori.** Ogni convocato è lo stesso calciatore del suo club: stessa faccia, stessi numeri di stagione, stessa quotazione. Cambiano la squadra («Donnarumma (Italia)») e il numero di maglia, che è quello in nazionale.
  - `CLUB` dice il club di ognuno.
  - `R4` il ruolo classico P/D/C/A.
  - `NON_TROVATI` i convocati che nei nostri club non ci sono (pochi: Ricci, Kumbedi, Nübel).
- **Le fasce A/B/C** hanno le stesse proporzioni della Superlega.
- **La forza per il motore.** Sui club della base si misura come i gol fatti e subiti a partita dipendono dalla quotazione media dei loro 11 migliori (1 P, 4 D, 3 C, 3 A). La stessa riga si applica agli 11 migliori di ogni nazionale.
- **Rigoristi, punizioni, angoli, modulo, formazione tipo, ct, colori e ranking** sono presi dalla scheda.
- **Tutte e 20 fatte (30 dic, ore 10:30).** Dalla più forte alla più debole nel motore: Spagna, Francia, Inghilterra, Portogallo, Italia, Germania, Brasile, Olanda, Croazia, Belgio, Argentina, Marocco, Norvegia, Danimarca, Uruguay, Svizzera, Colombia, Senegal, Stati Uniti, Giappone.
- **I 119 convocati che giocano in club che non abbiamo** (`STIMATI`) hanno una quotazione stimata: il quarto più basso del loro ruolo tra i convocati della stessa nazionale. Non hanno faccia disegnata.

## 🎲 La pesca delle 20 e i calciatori forti (30 dic 2026)
- Il proprietario sul Flamengo: «teniamolo a scelta». Tutto il gruppo «Resto del mondo» si mette solo a mano (✕ e elenco): non si pesca mai da solo, nemmeno con «Pesca altre 20».
- Il proprietario: «la gente vuole i bei nomi oltre le belle squadre, quindi mi raccomando anche in questo caso drop rate dei forti e famosi un poco poco più alto».
- Le 20: si pesca da tutta la base (44 squadre senza il Resto del mondo), con un peso leggero: 1, +0,5 se è di livello 1, +0,7 se è tra le famose (`SL_FAMOSE`: Inter, Milan, Juventus, Napoli, Roma, Real Madrid, Barcellona, Atlético, Bayern, Dortmund, Man City, Man United, Liverpool, Arsenal, Chelsea, Tottenham, PSG, Marsiglia, Benfica, Porto). Le 4 fisse e il minimo di 2 per i 5 paesi grandi restano. Prima si pescava solo tra le squadre di livello 1 (Liverpool, Man United, Dortmund non uscivano mai). Decide il seme di chi tiene la partita: le stesse 20 su ogni telefono.
- I calciatori all'asta di Europa e Nazionali: lo stesso peso che la Mini Asta usa già negli anni passati della Serie A (`PESCA_PASSATA`: fascia A 43%, al massimo un calciatore di fascia C per ruolo).
- Prova sl19: 1.000 pesche, le famose e le forti più spesso, tutte le squadre della base escono, il Resto del mondo mai.
