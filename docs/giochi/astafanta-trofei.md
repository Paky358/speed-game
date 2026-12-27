# ⚽ Mini Asta del Fanta: i trofei

Spostato da AGENTS.md il 4 dic 2026 parola per parola: niente è stato tolto né riassunto. Le decisioni nuove su questo argomento si scrivono qui (in fondo, con la data), non in AGENTS.md.

- **I trofei della Mini Asta** (24 nov 2026, novità v427; la lista del proprietario: le idee di Gemini controllate sul gioco vero con le simulazioni, coi 20 crediti veri, D:/SG-asta-prove/trofei/LEGGIMI.md).
  - **Dove stanno.** Sotto `astafanta`, la pagina della Mini Asta; le statistiche in `stat.astafanta`. Le coppe vecchie del fanta («Rosa al Completo», «Re del Fantacalcio») restano sotto `asta`.
  - **Come si scrivono.** In trofei.js le righe nascono da una lista corta (blocco «🏆 LA MINI ASTA FANTACALCIO»): `[grp, icona, nome, stat, "B1 A5 O15 D40", descrizione per 1, per {n}, 1 = nel Platino]`.
    - Ogni livello è una riga a sé: righe con lo stesso `grp`, nomi «…», «… II», «… III», la soglia nella descrizione. Il nome fa da chiave per avviso e premi: dev'essere diverso a ogni livello.
    - **La pagina è come quella degli altri giochi** (25 nov 2026, novità v429; il proprietario: «divisi tra bronzo, argento, oro, diamante, non per categorie»): sezioni per livello, un trofeo per riga col suo contatore, 👑 accanto al nome di quelli del Platino. NIENTE schede a famiglie né chip coi livelli (la v427-428 le aveva: bocciate). `fam` serve solo a ordinare la lista.
  - **Il Platino «Leggenda della Mini Asta»** = il primo livello dei trofei con `plat` (👑), non tutti (`platinato` e `verPlatino`). Ogni gioco che segna `plat` usa questa regola.
  - **I conti** li fa asta.js (`contaTrofeiFanta`, `salvaTrofeiFanta`) dai dati della giornata e delle rose: classifica, prezzi, crediti avanzati, figurine, stagione.
    - Record con `recs`: `fvMax`, `puntiMax`, `golMax`, `marcatoriMax`, `porFvMax`, `filaMax`, `squadreDiverse`, `derbySquadre`, `stagioni*`.
    - Segni per stagione (`st_`, `sv_`, `sm_`) e date con `sets`.
    - Gol per squadra: `golSq<Squadra>`.
  - **REGOLA ANTI-SPOILER: i contatori della Mini Asta si salvano SOLO sul podio** (`podioRivela` → `opz.onPodio`), una volta per sessione, mai per chi guarda né nella prova. Prima la Mini Asta online salvava le coppe all'inizio della giornata, e «🏆 Al Primo Posto sbloccato!» poteva svelare chi vinceva.
  - **Le tappe.**
    - Tappa 1 (v427): 90 trofei che si contano dalla giornata e dalle rose.
    - Tappa 2 (v428): gli altri 19, coi contatori che tiene chi tiene la partita. Stanno in `g.tr` (`trDi`): `rialzi` (in `rilanciaFanta`/`rilanciaO`), `ufficio` (il d'ufficio), `b007`/`spareggi` (`trofeoBusta`), `ruote`, `scambi` con `con`/`dati`/`presi` (in `faiScambio`, chiavi `chiaveCalc`). Gli affari a 1 credito sono `g.st.affari`. Vanno nella foto solo a fine partita (`tr` in `vmFanta`, `trFoto`). Il gufo si conta dai tocchi che ha il telefono (`R.gufi`): il podio passa `R` a `onPodio`.
  - **Le prove** (in `preferiti/asta-trofei.js`; la spia è `W.__spiaProgressi`/`W.__statFinte` in telefoni-finti.js):
    - tf1: online in 3 più chi guarda; niente prima del podio, una volta sola, anche ricaricando.
    - tf2: stesso telefono.
    - tf3: la pagina.
    - Senza browser: `D:/SG-asta-prove/trofei/prova-conta.js`.
- **🏛️ «Dominio Storico» si può vincere** (27 dic 2026, il proprietario col Cervello; novità v835). Chiedeva di vincere una partita da 3 giornate con una stagione passata, ma le 3 giornate sono spente dal 16 nov: era impossibile. Ora è **«Vinci 10 partite con una stagione passata»** (oro come prima): contano tutte le stagioni passate insieme, anche sullo stesso telefono e coi Bot come gli altri trofei delle vittorie. Contatore nuovo `vintePassate` (parte da zero per tutti; il vecchio `dominio` non lo aveva nessuno). Prove: si1 (la vittoria si conta una volta, solo a chi vince) e tf3 (la pagina, 9 / 10 e 10 / 10).
  - **Restano impossibili**, sempre per le 3 giornate spente, altri quattro: «Muro Invalicabile», «Maratoneta» (4 livelli), «Triplete!» e «Triplete della Vergogna». Non toccati: li decide il proprietario.
