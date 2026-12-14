# 🎤 Rime a ritmo (id `rime`)

🧰 creato il 14 dic 2026 con `.agents/skills/nuovo-gioco/crea-gioco.js`: 1-10 giocatori, categoria «festa», solo sullo stesso telefono. Nasce NASCOSTO (in `GIOCHI_NASCOSTI`: lo vede solo IL PAPPONE).
Le decisioni su questo gioco (regole, scelte del proprietario, prove nuove) si scrivono qui, in fondo, con la data. Il lavoro di tutti i giorni (foto, copertina) sta in `D:/SG-rime-prove/`.

- Il gioco: `js/games/rime.js`. Le basi: `data/rime-basi.js`. Le parole: `data/rime-parole.js`. Le prove: `.agents/skills/prova-nel-browser/rime/prove.js` (`rime-b3`, `rime-t8`, `rime-t64`, `rime-l`, `rime-v`, `rime-p`); le foto: `rime/foto.js` → `D:/SG-rime-prove/foto`.

## Da dove nasce (14 dic 2026)
Il proprietario ne ha usato uno su un'altra app e ha mandato una foto: una griglia dove ogni riga è una «barra» di 4 colpi (3 rettangoli vuoti, nel quarto una parola), le righe a coppie che fanno rima (ogni coppia col suo colore), una pallina che rimbalza a tempo con la base, e chi gioca improvvisa una frase che si chiude con la parola sul quarto colpo. Si sceglie quante barre (8, 16, 32, 64); alla fine un riepilogo.
Le sue parole: «Non servono emoticon, bastano le parole», «è semplicemente una pallina che sbatte sulle parole», «mi bastano pure 2-3 bit giusto per avercelo pronto a breve e poche categorie», «possiamo farlo noi gratis e lo possiamo fare meglio». Per ora PRIVATO (nascosto), per le serate coi suoi amici. Il Tabellone lo aprirà dalla sua «casella delle rime».

## Come si gioca (deciso il 14 dic 2026)
- Un telefono solo, appoggiato o passato di mano. Prima della partita una schermata sola («🧩 Prepariamo la partita»): la base (nome, genere, BPM e quante volte al minuto salta la pallina; tocca per sentirla: 2 barre), quante barre (8, 16, 32, 64; di partenza 16), le parole (categoria), chi gioca, e con più di uno «Barre a testa» (2, 4, 8; di partenza **4** = due rime a testa). Le scelte restano per la volta dopo (sul telefono). Sotto le parole l'**anteprima delle prime 4 parole** che usciranno (le prime due rime, coi loro colori) e «🔀 Altre parole» per cambiarle; la partita parte proprio con quelle (chiesto dal proprietario tramite il Cervello il 14 dic 2026, dalla foto dell'app che usa, fatto a modo nostro).
- Poi un velo con «▶ Via» (sull'iPhone l'audio parte solo dopo un tocco; dà anche il tempo di appoggiare il telefono). Dopo il Via: 4 colpi di conto alla rovescia (una riga «4 3 2 1» con 4 tic), poi le barre.
- La griglia: ogni riga = una barra di 4 colpi, 3 rettangoli vuoti e nel quarto la parola; righe a coppie che fanno rima, ogni coppia un colore (sei colori a giro, dalle variabili `--n-*`). La riga in corso è grande e accesa, le altre più piccole e spente; si vedono le 2-3 già fatte sopra e 3-4 prossime sotto. La griglia sale da sola nella seconda metà dell'ultimo colpo di ogni barra (solo transform, niente scorrimento col dito).
- La pallina salta da un rettangolo al successivo: tocca il rettangolo esattamente sul colpo, sul quarto cade sulla parola, poi salta al primo della riga dopo (che intanto sale al suo posto).
- **La pallina sta DENTRO la riga accesa** (14 dic 2026, il Cervello dopo le foto: prima toccava il bordo alto dei rettangoli e a metà salto sembrava sulla barra di sopra): atterra al CENTRO del rettangolo, il salto è basso e non esce mai dall'altezza della riga; il rettangolo colpito si illumina un attimo, la parola sul quarto colpo di più (una luce dietro la scritta: solo opacity e transform). La prova controlla a ogni fotogramma che la pallina resti nella fascia della riga e che a ogni colpo sia al centro del rettangolo (entro 10 px).
- **L'orologio è quello dell'audio** (`ctx.currentTime` / `getOutputTimestamp`, col ritardo delle casse), mai i timer del telefono: i colpi della base sono programmati a T0 + n × colpo e la pallina si disegna da lì a ogni fotogramma. Dopo 64 barre niente sfasamento (prova `rime-t64`: a 90 rimbalzi scarto massimo 17 ms).
- In più giocatori: il turno passa ogni «Barre a testa»; sulle righe dove comincia un turno c'è il nome piccolo («🎤 Giulia», si vede 3-4 righe prima), e il nome in grande compare **un colpo prima** del cambio e resta per i primi due colpi. Sotto la griglia c'è sempre chi rappa adesso. Niente punti né voti (per ora).
- Pausa ⏸ (ferma l'audio e la pallina) e uscita ‹ con «Uscire dalla partita?» (anche il tasto indietro del telefono). Se l'app va in secondo piano la partita va in pausa da sola.
- Alla fine il colpo finale e la base che sfuma, poi il riepilogo: durata, barre, rime, chi ha fatto quante barre, le coppie uscite coi loro colori; «↻ Rifai» (stesse regole, parole nuove, di nuovo il «Via») e «🏁 Fine» (esce). La partita conta per il cuore (XP e numeri) con `t.risultato`, tutti allo stesso posto.

## La velocità delle basi (decisa il 14 dic 2026)
Il proprietario, con un'altra foto dell'app che usa (una base «150 BPM · Trap»): «con 150 bpm è molto facile per tutti. Con i 90 inizia a essere complicato perché devi essere più veloce. 150 secondo me è la velocità adatta».
- Una trap a 150 BPM si conta a metà tempo: la pallina rimbalza **~75 volte al minuto**. Quello che conta è quante volte al minuto rimbalza la pallina, non il numero sull'etichetta: nei dati di ogni base ci sono `bpm` (l'etichetta) e `rimbalzi` (la pallina; il gioco va con questi).
- Di partenza le basi LENTE (70-78 rimbalzi). Almeno due basi a quella velocità «facile per tutti»; una più veloce (~90 rimbalzi) solo se segnata **🔥 Difficile**.

## Le basi
- Per ora tre basi SUONATE DAL CODICE (cassa, rullante, piatti, un basso; nessun file e nessun diritto): 🌙 Trap (150 BPM, 75 rimbalzi, di partenza), 🌌 Notte (trap 140 BPM, 70 rimbalzi), 🔥 Difficile (boom bap 90 BPM, 90 rimbalzi). Il piatto grande ogni 8 barre.
- Una base vera = una riga in `data/rime-basi.js` (`bpm`, `file`, `primoColpo`, `battute` del loop, `licenza`) + il file in `suoni/rime/` (si copia da solo nella versione online). Requisiti del proprietario: gratis e SENZA diritti, licenza scritta chiara che permette di metterle in un'app (meglio CC0; «gratis su YouTube» non basta), leggere (~1 MB, al massimo 2), in loop pulito o lunghe 2-3 minuti. **Non si scarica niente senza il suo sì** (prima l'elenco delle candidate).

## Le parole
- `data/rime-parole.js`: coppie che fanno rima PERFETTA (dalla vocale accentata in poi), parole che tutti conoscono, al massimo 13 lettere, niente doppioni. Quattro categorie: 🎲 Un po' di tutto (109), 🍻 Serata tra amici (97), ⚽ Calcio (95), 🔥 Insulti tra amici (85: pesante, parolacce, sesso e prese in giro da adulti, ma SENZA insulti razzisti, contro gay e lesbiche o sulle disabilità — regola del proprietario). Scritte da un aiutante Sonnet e ricontrollate una per una (tolte bacio/spazio, Parma/calma e i plurali doppioni degli insulti).
- In una partita una parola non esce due volte. La memoria delle uscite (`sg-rime-uscite` sul telefono): si pesca prima quello che non è mai uscito, poi quello uscito da più tempo.
- «✍️ Le vostre parole»: due caselle (parola e rima) nelle regole, restano sul telefono (`sg-rime-vostre`), si cancellano con ✕, una coppia doppia non entra. Sono una categoria in più; se sono poche per le barre scelte, le altre le mette «Un po' di tutto».

## Per il Tabellone
`window.SGRime.giro(t, { barre: 8, categoria: "tutto", base: "trap", giocatori: ["Paky"], turno: 4, poi: function (esito) {…} })`: un giro corto dentro la schermata di chi lo chiama (`t.el`, `t.schermata`, `t.mostra`, `t.conferma`), col suo «▶ Via»; alla fine niente riepilogo: `poi({ finito: true, barre, durata, parole })`, se si esce prima `poi({ finito: false })`. Il file arriva al primo tocco: prima `SGCuore.aspettaGioco(SGCuore.giocoDa("rime"), fn)` (se il gioco è già arrivato `aspettaGioco` torna `false` e non chiama `fn`: allora si chiama subito). `SGRime.basi()` (con `rimbalzi` e `difficile`) e `SGRime.categorie()` dicono cosa c'è. Senza `base` si gioca con la prima (🌙 Trap, 75 rimbalzi).

## Il nome
«Rime a ritmo» è provvisorio.
