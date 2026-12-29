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

## Dove sta il lavoro
- Raccolta (un file per squadra, con le fonti di ogni dato): `D:\SG-superlega\raccolta\<lega>-<squadra>.json`; istruzioni date agli aiutanti in
  `D:\SG-superlega\ISTRUZIONI.md`; diari degli aiutanti in `D:\SG-superlega\diari\`.
- Il file dei dati: `data/fanta-superlega-2026.js` (`window.SG_FANTA_STAGIONI["superlega-2026"]`, stesse forme delle stagioni del passato),
  NON collegato al gioco. Si rifà con `D:\SG-superlega\strumenti\genera.js <cartella del progetto>` (mai a mano); i conti in `D:\SG-superlega\conti.md`.
- I fogli delle facce: `D:\SG-superlega\fogli\<file>.png` (`strumenti\fogli.js`: teste disegnate col motore vero, bordo giallo = da controllare).

## Le quotazioni dei calciatori stranieri: una PROPOSTA (da guardare col proprietario)
Il listone della Serie A usa la quotazione di fantacalcio.it, che segue i bonus del fantacalcio (gol, assist, partite giocate), non la fama.
Per gli stranieri la stessa scala si ottiene col **modello delle quotazioni finali di fantacalcio.it** di 11 stagioni (2015-16 … 2025-26,
3.399 calciatori con almeno 10 partite a voto, `D:\SG-stagione-lavoro\raccolta\fc*.txt`, `strumenti\fit.js`), una formula per ruolo:
- Portieri: 13,92 − 7,36 × gol subiti a partita + 8,21 × quota di partite giocate (errore medio ±2,0)
- Difensori: −1,17 + 45,28 × gol a partita + 19,94 × assist a partita + 8,99 × quota di partite giocate (±2,3)
- Centrocampisti: −1,49 + 41,11 × gol a partita + 23,08 × assist a partita + 9,49 × quota (±2,7)
- Attaccanti: −1,94 + 37,01 × gol a partita + 28,53 × assist a partita + 9,79 × quota (±3,4)
**I numeri: 2/3 quest'anno e 1/3 l'anno scorso.** La quotazione di quest'anno (mezza stagione) pesa 2/3, quella del 2025-26 1/3,
ma solo se l'anno scorso giocava in uno dei 5 grandi campionati con almeno 5 presenze (altrimenti conta solo quest'anno). Prova:
lo stesso modello sui numeri dell'anno scorso dà per gli italiani di oggi quasi le quotazioni vere (in media −2,9 i portieri, −0,6 i difensori,
+0,9 i centrocampisti, −1,2 gli attaccanti), ma chi va forte quest'anno sale molto (Zaccagni da 10 a 27): per questo pesa di più quest'anno.
Con mezza stagione i numeri ballano: gol e assist si contano come se ci fossero 3 partite in più alla media del ruolo (chi ha giocato poco
si avvicina alla media). Tetto: portieri 22, difensori 30, centrocampisti 36, attaccanti 45 (in Serie A il più alto oggi è Malen, 40).
Chi in campionato non ha giocato va solo in campo (gruppo X), come difensori fino a 4 e centrocampisti e attaccanti fino a 5.
Fasce A/B/C: sulle 30 squadre insieme, con le stesse proporzioni del listone di oggi; gli italiani tengono il gruppo X che hanno nel listone;
ogni squadra ha almeno un portiere all'asta. Conti dell'ultima volta (30 squadre, 761 calciatori):

I più cari (proposta): Mbappé 43, Lamine Yamal 42, Haaland 41, Kane e Schick 40 (come Malen, il più alto della Serie A), Raphinha 39,
João Pedro 37, Olise 35, Gouiri 34, Fermín 31. L'elenco intero e i conti squadra per squadra sono in `D:\SG-superlega\conti.md`.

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
