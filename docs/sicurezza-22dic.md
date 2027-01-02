# 🔒 Controllo di sicurezza e di tenuta di Revel House (22 dic 2026, notte)

Chat «🖥️ Server per il lancio», su ordine del proprietario tramite il Cervello. Fatto **in sola lettura**: nessun file del gioco cambiato, nessuna regola di Firebase toccata, nessun attacco al sito o al database veri. Le uniche letture dal sito vero sono quelle innocue senza accesso (la scheda pubblica del proprietario, quella di Sery e il peso delle pagine).

## In 5 righe (da leggere all'amico)
1. **Dove sta tutto.** Il sito è statico su GitHub Pages (revelhouse.it). Profili e classifiche stanno in **Firebase di Google** (Authentication + Firestore), piano gratuito «Spark». Le partite online passano da due server MQTT pubblici e gratuiti (HiveMQ ed EMQX). Non abbiamo un server nostro.
2. **Dati personali: quasi niente.** Non c'è un'email o un telefono veri: si entra con nome e password, e l'email è finta («nome@sg.local»). Il profilo lo legge solo il suo padrone. La scheda pubblica (nome, gettone, punti) la leggono solo gli utenti col profilo; gli ospiti, da stasera, solo quelle del proprietario e di Sery.
3. **Il punto più serio** era nella pulizia dei testi scritti dagli altri giocatori nelle classifiche: in chiusura la notte del 22-23 dic.
4. **Tenuta.** Il primo limite è la quota gratuita di Firebase: 20.000 salvataggi e 50.000 letture al giorno per tutta l'app, circa 2.000-3.000 persone al giorno. Chiunque può anche consumarla apposta con un programmino. Si chiude con App Check e, quando serve, con il piano a consumo (Blaze) e un avviso di spesa.
5. **Classifiche.** I punti li calcola il telefono, quindi chi sa farlo può gonfiare i suoi numeri. Solo i punti degli Allenatori hanno un freno nelle regole di Firebase. Non ci sono soldi veri in gioco: il danno è di immagine, non di denaro.

---

## Com'è fatta (per capire i punti sotto)
- **Accesso.** Firebase Authentication con email e password. L'email è `<nome>@sg.local` (js/nube.js, `emailDa`) e la password è di almeno 6 caratteri. Chi entra «senza password» ne ha una casuale di 28 caratteri, che l'app genera e tiene **in chiaro nel telefono** (js/cuore/profilo.js, `pwCasuale`, `mettiPwAuto`). Il telefono tiene anche una copia dell'accesso di Firebase (js/nube.js, `RISERVA_K`).
- **Firestore**, con le regole come risultano dalla copia nei documenti (docs/giochi/astafanta-classifica.md, docs/regole-comuni.md, docs/revel-house-trasloco.md, docs/giochi/astafanta-facce.md) e dal riassunto del Cervello:
  - `/profili/{uid}`: legge e scrive **solo il suo padrone**, senza altri limiti. Dentro ci sono livello, XP, Speed Coins, statistiche, trofei, amici, album, figurine, coppe e casa.
  - `/pubblici/{uid}`: la leggono gli utenti col profilo, più le due schede (proprietario e Sery) anche gli ospiti. La scrive solo il padrone, **senza limiti sui campi**, tranne i punti degli Allenatori (`al_astafanta`: al massimo +40 ogni 5 minuti, +200 in una volta, 920 a inizio mese, con l'ora del server).
  - `/richieste`: le amicizie, che legge e cancella solo chi le manda o le riceve.
  - `/traslochi`: pacchi cifrati fino a 1 MB, letti con il codice entro 2 ore; li crea un utente col profilo.
  - `/numeri`: contatori anonimi. **Li può scrivere chiunque, anche senza accesso**; li legge solo IL PAPPONE.
- **Online.** MQTT sui server pubblici, sul canale `seratagiochi/v1/<CODICE>/stato|azioni|meta`, più `seratagiochi/v1/u/<impronta>/…` per la presenza degli amici e `…/trova/…` per «Trova la partita». Non c'è nessuna password: i canali sono aperti a chiunque. Il codice della stanza è di 4 caratteri presi da 32 possibili.
- **Il sito.** È statico. Carica 4 librerie da altri siti (Firebase da gstatic.com, MQTT da cdnjs.cloudflare.com) senza «sigillo di controllo» (SRI). Non ha regole di sicurezza della pagina (Content-Security-Policy).

---

## 🔴 GRAVE

### G1. Testi degli altri giocatori nelle classifiche e nelle schede
- **Chiuso il 22 dic 2026** (la parte del codice; resta da mettere in console la regola di Firebase sulla lunghezza di nome ed emoji).

---

## 🟠 MEDIO

### M1. Chiunque può finire apposta la quota gratuita di Firebase
- **Cosa può succedere.** La quota gratuita è una sola per tutta l'app, e un programmino fatto apposta può consumarla in poco tempo (dettagli tolti: il progetto è pubblico). Fino alle 9 del mattino dopo niente salvataggi né classifiche, e chi deve entrare col profilo non ci riesce. **Si gioca lo stesso.**
- **Quanto è probabile.** Bassa: serve cattiveria, perché non si guadagna niente. Ma è facile, e il danno si vede da tutti.
- **Come si chiude.**
  - **Le facce dei calciatori, l'ordine e i Bot del proprietario come file del sito**: **FATTO il 23 dic 2026.** Il sito, a ogni pubblicazione e da solo ogni 2 ore, legge le due schede e scrive `schede-pub.json` (`costruisci-schede-pubbliche.js`); gli ospiti scaricano quel file e non leggono più Firebase (prima 2 letture a ingresso, ogni 6 ore; ora 0). Se il file manca o ha più di 8 ore, l'ospite legge Firebase come prima. I profili leggono come prima. **La lettura senza accesso delle due schede deve restare** nella regola: è da lì che il sito costruisce il file. Resta aperta la strada del programmino fatto apposta: la chiude App Check.
  - **App Check** (si accende dalla console, gratis, con reCAPTCHA): Firebase risponde solo all'app vera, non a un programmino. Mezza giornata insieme al proprietario, ed è da provare bene, perché se è sbagliato blocca tutti.
    - **2 gen 2027: passo 1 fatto** (studio e codice pronto, spento, non pubblicato). Costi, passi della console e cosa si romperebbe con l'obbligo: `docs/protezione-app-check.md`. Da sapere: prima di renderlo obbligatorio vanno spostati i 📊 Numeri, e oltre 10.000 verifiche al mese senza fatturazione Google smette di darne fino al mese dopo.
  - Nelle regole, un **limite di grandezza** alle schede e ai profili (per esempio niente campi lunghi). Circa 1 ora.
  - Col piano **Blaze** la quota non finisce più, ma si paga quello che si consuma: serve l'avviso di spesa, perché Firestore non si ferma da solo.

### M2. Una sera di successo esaurisce i salvataggi gratis (senza cattiveria)
- **Cosa può succedere.**
  - I «📊 Numeri» li manda **ogni telefono**, ospiti compresi, una volta ogni 10 minuti di gioco più quando l'app va in secondo piano: circa 5-10 salvataggi a persona a sera.
  - Con i profili (20-30 salvataggi a persona) si arriva al tetto di 20.000 salvataggi con circa 2.000-3.000 persone in un giorno. Prima di tutti gli altri limiti.
  - Oltre il tetto si gioca lo stesso, ma per quel giorno non si salvano punti, trofei, monete e album.
- **Quanto è probabile.** Media, se un video va forte.
- **Come si chiude.**
  - `CAMPIONE` in js/cuore/numeri.js da 1 a 5 o 10: si conta un telefono su N, e la pagina moltiplica già da sola. **1 riga.**
  - Per crescere davvero: Blaze (pochi euro al mese a 1.000 persone a sera, docs/server.md).

### M3. Online: tutto si può ascoltare, e chi ha il codice può rovinare la partita
- **Cosa può succedere.** I server postali sono pubblici e senza password.
  - **Chiunque può ascoltare tutto.** Con un programmino che si iscrive a `seratagiochi/v1/#` vede i codici di tutte le stanze aperte e quello che ci passa: nomi, risposte, disegni, parole segrete, l'identificativo Firebase di chi ha il profilo e i gettoni.
  - **Chi conosce il codice di una stanza** (o l'ha letto ascoltando) può fingersi chi ospita, mandando una «foto» falsa della partita. Può anche mandare mosse a nome di altri o lasciare un falso «l'host è andato via»: la partita si rompe o va storta.
  - Può anche mandare **inviti falsi** a un amico di cui conosce l'impronta.
  - Il codice di 4 caratteri resiste a chi tira a indovinare (circa un milione di combinazioni), ma non a chi ascolta tutto.
- **Dati personali**: niente email né telefono, solo nomi scelti e gettoni. L'identificativo Firebase non è segreto, e serve un profilo per leggerci la scheda.
- **Quanto è probabile.** Bassa, perché ci vuole uno che lo fa apposta. L'effetto è una partita rovinata, non dati rubati.
- **Come si chiude.**
  - Il nostro ufficio postale, già pronto (docs/server.md, circa 12 € al mese), con le regole scritte per impedire l'«ascolta tutto» (concedere solo `…/<codice>/stato` e `…/<codice>/azioni`, mai il `#`). È mezza giornata, più la prova di carico.
  - Contro chi si finge host anche con il codice: una chiave della stanza che solo l'host conosce e con cui firma le sue foto. È lavoro grande (2-3 giorni sul motore dell'online), da fare solo se capita davvero.

### M4. La scheda del proprietario letta da chi ha il profilo
- **Chiuso il 22 dic 2026** (la parte del codice: la scheda si legge per uid anche coi profili); resta da mettere in console la regola di Firebase della chiave.

### M5. Le classifiche si possono gonfiare
- **Cosa può succedere.** Il profilo è scritto **tutto** dal telefono del padrone, così come la scheda pubblica tranne i punti Allenatori. Chi sa usare gli strumenti del browser può:
  - darsi monete, XP, livello, trofei, figurine, coppe e record della Mini Asta;
  - mettersi primo nei 🏆 Trofei con un numero inventato (chi legge non scarta i numeri impossibili);
  - ritoccare la copia di un mese chiuso degli Allenatori (`alm_…`, che la regola non protegge).

  I **punti Allenatori** invece hanno un freno vero: al massimo +40 ogni 5 minuti e 920 a inizio mese, e chi legge scarta più di 60 partite al giorno. Chi bara sale al massimo come uno che vince sempre, cioè circa 2.400 punti al giorno: molto più di un giocatore vero, ma non all'infinito.
- **Quanto è probabile.** Media appena c'è un premio o una gara pubblica. Oggi non ci sono soldi in gioco.
- **Come si chiude.**
  - Alcuni tetti nelle regole: trofei non oltre quelli che esistono, nome di 20 caratteri al massimo, emoji corta, record entro numeri possibili. Circa 1-2 ore.
  - Chi legge che scarta anche i trofei impossibili: 15 minuti.
  - La soluzione vera (i punti calcolati da un server e non dal telefono) richiede Blaze e le Cloud Functions: lavoro grande, solo se arrivano premi veri.

---

## 🟡 PICCOLO

### P1. Password corte e nomi visibili
Si entra con nome e password, e i nomi si leggono nelle classifiche, quindi qualcuno può provare a indovinare le password corte (6 caratteri). Firebase blocca chi prova troppe volte dallo stesso posto, e chi è «senza password» ha 28 caratteri casuali. La password dell'app tenuta nel telefono è un rischio solo con G1, o per chi ha in mano il telefono sbloccato.
- **Come si chiude**: password di almeno 8 caratteri per quelle nuove (1 riga) e la protezione contro gli elenchi di email nella console.

### P2. I contatori anonimi si possono gonfiare
Chiunque, anche senza profilo, può far salire i 📊 Numeri: è scritto nei documenti come «limite onesto». Non legge e non tocca nient'altro.

### P3. Librerie prese da altri siti senza sigillo, e nessuna regola di pagina
Le librerie di Firebase e MQTT arrivano da gstatic.com e cdnjs.cloudflare.com senza «integrity». Se uno di quei siti venisse manomesso, il codice falso entrerebbe nell'app: è molto improbabile. Una «Content-Security-Policy» limiterebbe anche i danni di G1.
- **Come si chiude**: i sigilli `integrity` sulle 4 librerie, 30 minuti. Per la CSP prima va controllato che l'app non usi codice scritto dentro la pagina: mezza giornata.

### P4. Spam di richieste di amicizia
Un profilo può mandare tante richieste: ognuna è un salvataggio. È fastidio, non un danno. Si chiude con un limite nelle regole.

### P5. Chiavi o segreti nel progetto pubblico su GitHub: **niente trovato**
- Ho guardato i nomi dei file in tutta la storia e cercato nel codice e nella storia le forme tipiche delle chiavi (GitHub, Anthropic, Amazon, chiavi private): **nessuna**.
- L'unica chiave è quella di Firebase (`AIza…` in js/nube.js). È **pubblica per natura**: la sicurezza sta nelle regole, ed è scritta così anche nel codice.
- La chiave privata della pubblicazione su revelhouse.it è **fuori dal progetto** (`D:\SG-revel-prove\chiave\`, citata in docs/revel-house-trasloco.md; il file non l'ho aperto) e su GitHub sta tra i «Secrets».
- Le password usate nelle prove sono finte.

---

## 📈 Tenuta: quanta gente reggiamo oggi
| Cosa | Limite gratis | A persona | Regge circa |
|---|---|---|---|
| Firestore, salvataggi | 20.000 al giorno | col profilo 20-30 a sera; ospite 5-10 (i Numeri) | **2.000-3.000 persone al giorno**: è il primo che si rompe |
| Firestore, letture | 50.000 al giorno | col profilo 100-200 (quasi tutte classifiche); ospite 2 ogni 6 ore | 300-600 profili attivi, oppure circa 20.000 ospiti |
| Firestore, traffico | 10 GB al mese | ospite circa 70 KB ogni 6 ore (le due schede) | circa 150.000 aperture da ospite al mese |
| GitHub Pages | 100 GB al mese (limite «morbido»: prima scrivono) | prima visita circa 1,5 MB di codice compresso più le copertine (2-3 MB); dopo quasi niente, grazie alla memoria del telefono | circa 30.000-40.000 persone nuove al mese |
| Server MQTT pubblici | sconosciuto, nessuna garanzia («non per app vere») | circa 20.000 messaggi a persona a sera | non si sa: possono rallentarci o bloccarci senza avviso |

**Se un video va forte, si rompe in quest'ordine:**
1. **I salvataggi di Firebase** (M2). I giochi vanno, ma per quel giorno niente punti né trofei salvati. Rimedio subito: `CAMPIONE` dei Numeri a 10; poi Blaze.
2. **I server MQTT pubblici** se tante partite online girano insieme: rallentamenti o blocchi dell'online. Rimedio: accendere il nostro ufficio postale (pronto).
3. **Il traffico di GitHub Pages** oltre le 30.000-40.000 persone nuove al mese: GitHub prima scrive. Rimedio: un servizio gratuito con più traffico (per esempio Cloudflare Pages) davanti allo stesso progetto.

**Chi può consumarci apposta la quota**: vedi M1. Oggi può farlo chiunque con un programmino, anche senza profilo. App Check e le schede del proprietario come file del sito lo chiudono quasi del tutto.

---

## Ordine consigliato del lavoro
1. **G1** (chiuso il 22 dic 2026; manca la regola di Firebase).
2. **M2: `CAMPIONE` dei Numeri** (1 riga) prima del prossimo video.
3. **M4** chiuso il 22 dic 2026 (manca la regola della chiave); **M1**: le due schede come file del sito, fatto il 23 dic 2026 (resta App Check).
4. **App Check** insieme al proprietario: passo 1 fatto il 2 gen 2027 (`docs/protezione-app-check.md`).
5. M5 e P1-P4 con calma. M3 quando si accende il nostro ufficio postale.

## Cosa NON ho potuto verificare
- **Il testo vero delle regole di Firebase oggi**: ho usato le copie nei documenti e il riassunto del Cervello. Per `/richieste` ho solo gli appunti; le funzioni `al*` le ho lette dalla copia del 20 dic.
- **Se App Check è acceso** e come sono impostati Authentication (protezione contro gli elenchi di email, limiti alla creazione dei profili), le restrizioni della chiave e la zona del database: servono la console e l'account del proprietario.
- **I limiti veri dei server MQTT pubblici** e il traffico reale di GitHub Pages: non sono pubblici, oppure servono gli accessi.
- **Nessun attacco provato davvero**, né sul sito né sul database veri (per regola). G1 è confermato leggendo il codice, non eseguendolo.
- **js/games/lanterne.js** (di Mario) non l'ho aperto.
- 