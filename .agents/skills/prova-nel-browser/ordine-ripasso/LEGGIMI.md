# Ripasso di Parole in Codice (16 dic 2026): partite intere fotografate e misurate
- `rip.js`: gli scenari (dopo `preferiti/ordine.js`, che spia le regole dell'host):
  - «orip»: una partita intera online con amici finti. Opzioni JSON: `nome`, `host`, `amici`, `sq` (squadre), `capi`, `imp` (regole), `misure` (anche "*"), `foto`, `tardi`, `ricarica`, `esce`, `cambiaHost`, `fermo {turno, ms}` (un capo che non dà l'indizio), `pc`, `ritmo`, `mie` (le parole vostre), `pool` (mazzo ridotto), `memoria`, `continua`.
  - Il capo scrive l'indizio dalla sua schermata (segna le parole, scrive, Invia); chi indovina tocca la carta e poi Gira; ogni tanto passa o sbaglia, mai la nera.
  - Registra: scene (`W.__ripFasi`), cosa fa ognuno ogni 250 ms (`W.__ripAtt`), guai dello schermo (`W.__ripGuai`: tagli, cose fuori, parole piccole o schiacciate, scorrimento, numeri senza punto, «Tocca» sul computer), vibrazioni, lampeggi, misure delle carte, spoiler dei colori nella foto, viste.
  - «oviste»: due partite con ospite diverso e mazzo di 60: dice se tornano parole già viste.
  - «oind»: il tasto indietro del telefono e il ‹. «oflash»: cosa si rifà sugli altri telefoni quando uno esce, arriva, rientra. «oextra»: più scenari in fila. «oserie»: più partite orip in un solo Edge.
- `foto.js <porta> <cartella> <scenario> "" '<opzioni JSON>'`: Edge invisibile in fila con le altre prove.
- `giro.sh <porta> <prima|dopo> o4 o6 o6t o9 pc` e `giro2.sh`: le partite del ripasso (prima = copia ferma, dopo = con le correzioni). `analizza.js <cartella>` / `analizza2.js` (oserie): scene, tempi, attività. `fogli.js`: miniature. `fogli-difetti.js <json>`: i fogli dei difetti. `server.js <porta> <cartella>`: server di prova.
- I percorsi puntano a D:/SG-ordine-ripasso. Risultati e riassunto: D:/SG-ordine-ripasso/fogli/riassunto.md
