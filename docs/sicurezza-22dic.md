# 🔒 Controllo di sicurezza e di tenuta di Revel House (22 dic 2026, notte)

Chat «🖥️ Server per il lancio», su ordine del proprietario tramite il Cervello. Fatto **in sola lettura**: nessun file del gioco cambiato, nessuna regola di Firebase toccata, nessun attacco al sito o al database veri. Le uniche letture dal sito vero sono quelle innocue senza accesso (la scheda pubblica del proprietario, quella di Sery e il peso delle pagine).

## In 5 righe (da leggere all'amico)
1. **Dove sta tutto.** Il sito è statico su GitHub Pages (revelhouse.it). Profili e classifiche stanno in **Firebase di Google** (Authentication + Firestore), piano gratuito «Spark». Le partite online passano da due server MQTT pubblici e gratuiti (HiveMQ ed EMQX). Non abbiamo un server nostro.
2. **Dati personali: quasi niente.** Non c'è un'email o un telefono veri: si entra con nome e password, e l'email è finta («nome@sg.local»). Il profilo lo legge solo il suo padrone. La scheda pubblica (nome, gettone, punti) la leggono solo gli utenti col profilo; gli ospiti, da stasera, solo quelle del proprietario e di Sery.
3. **Il punto più serio** è nelle classifiche. Un utente esperto può nascondere un pezzo di codice nella sua scheda al posto dell'emoji: chi apre la classifica lo esegue sul proprio telefono, e lui può prendergli il profilo. Si chiude con una correzione piccola, da fare subito.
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

### G1. Codice nascosto nelle classifiche: chi guarda può perdere il profilo
- **Cosa può succedere.** Un utente col profilo scrive nella **sua** scheda pubblica, al posto dell'emoji, un pezzo di codice e poi toglie il gettone. Tutti quelli che aprono le classifiche lo eseguono sul proprio telefono senza toccare niente. Quel codice può:
  - leggere la password dell'app tenuta nel telefono e la copia dell'accesso, quindi prendersi il profilo di chi guarda;
  - cambiargli monete, trofei e nome;
  - mandare richieste o messaggi a suo nome.
- **Dove si apre**:
  - la classifica dei 🏆 Trofei, quella di tutti (js/cuore/classifica.js:38, usata alla riga 191: basta mettersi in cima con un numero di trofei inventato);
  - la pagina di quel giocatore (classifica.js:321, più i numeri non controllati alle righe 325 e 343);
  - una **richiesta di amicizia** mandata apposta a una persona (classifica.js:278);
  - la classifica degli ⚽ Allenatori (js/cuore/allenatori.js:296);
  - i record della Mini Asta (js/games/asta.js:459).

  In tutti questi punti l'emoji o il numero della scheda di un altro finisce nella pagina **così com'è**: non c'è un limite di lunghezza e niente lo pulisce.
- **Online c'è un caso simile ma più debole.** In Disegna e Indovina il numero del giro arriva da chi tiene la partita e va nella pagina senza controllo (js/games/scarabocchio.js:1133 e 1235). Si apre solo a chi conosce il codice della stanza e si finge l'host (vedi M3).
- **Quanto è probabile.** Oggi bassa: serve qualcuno che sappia usare gli strumenti del browser e che abbia voglia di farlo. Sale con il pubblico di TikTok, perché un ragazzino esperto basta. L'effetto è il più pesante di tutta la lista.
- **Come si chiude.**
  - Una funzione sola per «pulire» il testo, usata per ogni emoji che arriva da un altro (6 punti), e i numeri degli altri trasformati sempre in numero (`Number(...)`). Meglio ancora: l'emoji messa come testo e non come pagina.
  - In più, una regola di Firebase che vieti un'emoji più lunga di 16 caratteri e un nome più lungo di 20.
  - **Lavoro**: circa 1 ora più le prove per il codice, 10 minuti in console per la regola. **Da fare per primo, prima della prossima uscita.**
- **Altri due punti da tenere a mente:**
  - Arena (js/games/arena.js:45): un'«emoji» sconosciuta entra così com'è, ma tagliata a 16 caratteri. Bastano per un piccolo disegno, difficilmente per un attacco.
  - Scopone (js/games/scopone.js:1497 e 1634): nomi non puliti nel tavolo vecchio, oggi spento (`TAVOLO_PIATTO`). Vanno sistemati prima di riaccenderlo.

---

## 🟠 MEDIO

### M1. Chiunque può finire apposta la quota gratuita di Firebase
- **Cosa può succedere.**
  - La quota Spark (50.000 letture, 20.000 salvataggi, 1 GB di spazio, 10 GB al mese di traffico) è **una sola per tutta l'app**.
  - **Anche senza profilo** un programmino può chiedere decine di migliaia di volte la scheda del proprietario, aperta da stasera agli ospiti: ogni volta sono 64 KB. In pochi minuti finisce la quota di letture del giorno e un terzo del traffico del mese.
  - Con un profilo qualunque può fare lo stesso con tutte le schede.
  - Con un profilo può riempire lo spazio a colpi di traslochi da 1 MB, o di profili e schede gonfiati fino a 1 MB l'uno (i profili si creano liberamente).
  - Il risultato, fino alle 9 del mattino dopo (quando la quota si azzera): niente salvataggi né classifiche, e chi deve entrare col profilo non ci riesce. **Si gioca lo stesso**, perché i giochi e l'online non passano da Firebase.
- **Quanto è probabile.** Bassa: serve cattiveria, perché non si guadagna niente. Ma è facile, e il danno si vede da tutti.
- **Come si chiude.**
  - **Le facce dei calciatori, l'ordine e i Bot del proprietario come file del sito** invece che come lettura di Firebase. Si rigenerano quando lui li cambia. Così gli ospiti non leggono più niente da Firebase e le due schede si possono richiudere. Circa 1-2 ore.
  - **App Check** (si accende dalla console, gratis, con reCAPTCHA): Firebase risponde solo all'app vera, non a un programmino. Mezza giornata insieme al proprietario, ed è da provare bene, perché se è sbagliato blocca tutti.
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

### M4. Una finta «scheda del proprietario» per chi ha il profilo
- **Cosa può succedere.** Chi ha il profilo prende ordine dei giochi, nomi dei Bot e facce dei calciatori **cercando per nome** la scheda con chiave «il-pappone» (js/core.js, `schedaDelProprietario` → `cercaNome`; lo stesso per Sery). Il campo `chiave` però lo scrive ognuno nella propria scheda come vuole.
  - Un impostore che si mette la stessa chiave può far arrivare ai profili **i suoi** nomi dei Bot (che poi tutti vedono in partita, anche brutti), il suo ordine e le sue facce.
  - Allo stesso modo può farsi trovare al posto di un altro in «👥 Amici → cerca».
  - Chi si rinomina «IL PAPPONE» nel **suo** profilo apre sul **suo** telefono le cose del proprietario (giochi nascosti, ordine). Ai dati degli altri non arriva: i Numeri restano chiusi, perché la regola guarda l'email vera.
- **Quanto è probabile.** Bassa.
- **Come si chiude.**
  - Anche i profili leggono le due schede per identificativo, come gli ospiti: gli identificativi sono già nel gioco da stasera. Circa 30 minuti.
  - Una regola che vieti una chiave diversa da quella del proprio accesso (`request.resource.data.chiave + '@sg.local' == request.auth.token.email`). 10 minuti in console.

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
1. **G1, la pulizia delle emoji e dei numeri** (1 ora più le prove) e la regola sulla lunghezza dell'emoji e del nome. Prima di tutto.
2. **M2: `CAMPIONE` dei Numeri** (1 riga) prima del prossimo video.
3. **M4 e M1**: le due schede del proprietario per identificativo anche ai profili, poi come file del sito; la regola della chiave.
4. **App Check** insieme al proprietario.
5. M5 e P1-P4 con calma. M3 quando si accende il nostro ufficio postale.

## Cosa NON ho potuto verificare
- **Il testo vero delle regole di Firebase oggi**: ho usato le copie nei documenti e il riassunto del Cervello. Per `/richieste` ho solo gli appunti; le funzioni `al*` le ho lette dalla copia del 20 dic.
- **Se App Check è acceso** e come sono impostati Authentication (protezione contro gli elenchi di email, limiti alla creazione dei profili), le restrizioni della chiave e la zona del database: servono la console e l'account del proprietario.
- **I limiti veri dei server MQTT pubblici** e il traffico reale di GitHub Pages: non sono pubblici, oppure servono gli accessi.
- **Nessun attacco provato davvero**, né sul sito né sul database veri (per regola). G1 è confermato leggendo il codice, non eseguendolo.
- **js/games/lanterne.js** (di Mario) non l'ho aperto.
- Non ho guardato uno per uno tutti i numeri che arrivano dall'online in ogni gioco: lo stesso difetto di Disegna e Indovina potrebbe esserci in qualche altro posto, da cercare insieme a G1.
