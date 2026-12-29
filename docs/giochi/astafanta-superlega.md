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
Con mezza stagione i numeri ballano: gol e assist si contano come se ci fossero 3 partite in più alla media del ruolo (chi ha giocato poco
si avvicina alla media). Tetto: portieri 22, difensori 30, centrocampisti 36, attaccanti 45 (in Serie A il più alto oggi è Malen, 40).
Chi in campionato non ha giocato va solo in campo (gruppo X), come difensori fino a 4 e centrocampisti e attaccanti fino a 5.
Fasce A/B/C: sulle 30 squadre insieme, con le stesse proporzioni del listone di oggi.
