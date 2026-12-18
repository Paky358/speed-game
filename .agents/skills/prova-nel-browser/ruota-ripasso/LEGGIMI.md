# Ripasso della Ruota Fortunata (15 dic 2026): partite intere fotografate e misurate
Niente cambia nel gioco: sono solo strumenti di prova.
- `rip.js`: gli scenari (dopo `preferiti/ruota2.js`, che spia le regole dell'host):
  - «rip»: una partita intera online, col Bot o sullo stesso telefono, con amici finti che giocano con ritmo umano. Opzioni JSON: `modo`, `host`, `amici`, `guarda`, `tardi`, `ricarica`, `esce`, `cambiaHost`, `fermo`, `misure`, `foto`, `imp` (regole), `lunghe`, `pool` (mazzo ridotto), `pc`, `ritmo`, `continua`.
  - Registra: le scene (`W.__ripFasi`), cosa fa ognuno ogni 250 ms (`W.__ripAtt`), i guai dello schermo (`W.__ripGuai`: scritte tagliate, cose fuori, ruota tagliata, scorrimento, numeri senza punto, «Tocca» sul computer), vibrazioni, lampeggi, frasi uscite, spoiler nella foto.
  - «rviste»: partita 1 ospitata da Paky con Giulia, partita 2 ospitata da Luca con Paky; dice se tornano frasi già viste (con DIAG: le viste degli amici dell'host e le memorie).
  - «rind»: il tasto «indietro» del telefono (con `cuore.indietro.azione()`, MAI `history.back()`: i telefoni finti hanno una storia sola e si porterebbe a casa un altro telefono) e il ‹ in alto.
- `foto.js <porta> <cartella> <scenario> "" '<opzioni JSON>'`: Edge invisibile in fila con le altre prove, foto dei telefoni e diario JSON.
- `giro.sh o2|o4|o8|s3|pc|rind|rviste`: le partite del ripasso. `analizza.js <run>`: scene, tempi, attività. `somme.js`: durata vera contro «tutti usano tutto il tempo». `fogli.js <run>`: fogli di miniature. `fogli-difetti.js`: i fogli dei difetti. `server.js <porta> <cartella>`: server di prova.
- I percorsi puntano a D:/SG-ruota-ripasso. Risultati e riassunto: D:/SG-ruota-ripasso/fogli/riassunto.md
