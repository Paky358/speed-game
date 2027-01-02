# 🛡️ La protezione: Firebase App Check (2 gen 2027)

Il proprietario, dopo il riassunto di `docs/sicurezza-22dic.md`: «iniziamo solo con la protezione». App Check fa rispondere Firebase solo all'app vera aperta su revelhouse.it, e non a un programma scritto da qualcuno.

**Stato:** passo 1 fatto (studio e codice, SPENTO, non pubblicato). Niente è stato toccato nelle console di Firebase e di Google.
- Il codice sta solo sul ramo `claude/saletta-gettoni-pubblica-dcd90e`, sul PC fisso. Si unisce col passo 2.
- L'interruttore è `CHIAVE` in `js/protezione.js`: vuota = spenta, l'app è quella di prima e non scarica niente.

## In breve
- **Costa 0 €, senza carta**, fino a 10.000 verifiche al mese. Oggi ne useremmo meno di 3.800 (una al giorno per ognuna delle 125 persone), in pratica molte meno.
- **Il passo 2 (guarda e basta) non rifiuta nessuno.** Il caso peggiore è un'attesa di 6 secondi per chi ha Google che non risponde, poi l'app va avanti come oggi.
- **Il passo 3 (obbligatoria) può lasciare fuori dal profilo qualcuno**: chi blocca reCAPTCHA o chi Google scambia per un robot. Giocare si gioca lo stesso.
- **Prima del passo 3 servono due lavori**: spostare i 📊 Numeri e dare un permesso al giro automatico di GitHub (sotto).

## 1. Quale fornitore, costi e conti
**reCAPTCHA Enterprise**, con una chiave «a punteggio» (nessuna immagine da riconoscere).
- Per il web la pagina di App Check elenca solo questo, più i fornitori fatti in casa ([App Check](https://firebase.google.com/docs/app-check)). reCAPTCHA v3 c'è ancora, ma Firebase scrive di usare Enterprise per i lavori nuovi ([pagina v3](https://firebase.google.com/docs/app-check/web/recaptcha-provider)), e le vecchie chiavi «classic» non si creano più ([domande di Google](https://docs.cloud.google.com/recaptcha/docs/faq)).
- **Gratis 10.000 verifiche al mese, senza conto di fatturazione.** Con la fatturazione: da 10.001 a 100.000 sono 8 dollari fissi al mese, poi 1 dollaro ogni 1.000 ([costi](https://docs.cloud.google.com/recaptcha/docs/billing-information)).
- ⚠️ **Finite le 10.000 senza fatturazione, Google risponde con un errore fino al primo del mese dopo** ([limiti](https://docs.cloud.google.com/recaptcha/quotas)). A protezione obbligatoria chi non ha un gettone buono resterebbe senza profilo. Google avvisa per email prima; il rimedio è togliere l'obbligo.
- **Il gettone dura da 30 minuti a 7 giorni** (di partenza 1 ora: [guida](https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider)). Consiglio **7 giorni**. Più dura, meno verifiche si usano; in cambio un gettone copiato vale più a lungo. La libreria di solito lo rinnova a metà della durata: noi l'abbiamo spento, lo si rinnova solo quando è scaduto.

| Persone al giorno | Solo chi ha il profilo (come è fatto il codice) | Anche gli ospiti |
|---|---|---|
| 125 (oggi) | meno di 3.800 al mese anche se tutti avessero il profilo e il telefono non ricordasse niente | circa 2.500 |
| 1.000 | circa 2.500-9.000 (stima: 300 col profilo al giorno) | circa 15.000-20.000: **oltre il gratis** |

Il conto parte dai numeri veri dal 26 dic all'1 gen: 877 presenze in 7 giorni, metà telefoni nuovi, 13% di profili salvati. La riga dei 1.000 è una stima.

**Per questo gli ospiti non chiedono mai il gettone**: risparmiano anche 370 KB di programma di Google, che pesano a chi arriva da TikTok.

## 2. Cosa copre
| Servizio | Come lo chiama l'app | Con la protezione |
|---|---|---|
| **Firestore** (profili, schede, amicizie, classifiche) | con la libreria di Firebase (`js/nube.js`, `js/numeri-pagina.js`) | il gettone parte da solo |
| **Firestore, trasloco** | richieste fatte a mano (`js/trasloco.js`) | aggiunto a mano il gettone |
| **Firestore, 📊 Numeri** | richieste a mano (`js/cuore/numeri.js`, `pagine/conta.js`), anche dagli ospiti | col gettone solo se il telefono ce l'ha già: **con l'obbligo quelli degli ospiti sarebbero rifiutati** |
| **Accesso** (nome e password) | libreria; il rinnovo dell'accesso a mano in `nube.js` e `trasloco.js` | il gettone parte da solo. Per Google è ancora in prova («[Pre-GA](https://docs.cloud.google.com/identity-platform/docs/admin/app-check-integration)»), e il rinnovo non è tra le cose che protegge |
| **«🟢 Adesso»** (Realtime Database) | richieste a mano (`js/cuore/numeri.js`, `js/numeri-pagina.js`) | aggiunto il gettone, se c'è |

**Consiglio: rendere obbligatorio SOLO Firestore**, che è quello con la quota da difendere. Non l'Accesso (in prova: se sbaglia, nessuno entra) e non «Adesso» (lo usano gli ospiti, e al massimo si sporca un numero che vede solo il proprietario).

## 3. Chi parla con Firebase senza essere l'app, e cosa si romperebbe con l'obbligo
| Chi | Cosa succede | Come si sistema |
|---|---|---|
| **Il giro di GitHub ogni 2 ore** (`costruisci-schede-pubbliche.js`) | la lettura è rifiutata: tiene il file già online, che dopo 8 ore è vecchio, e allora gli ospiti leggono Firebase e scaricano il programma di Google | codice pronto: usa un «gettone di debug», la strada ufficiale per i computer che costruiscono ([guida](https://firebase.google.com/docs/app-check/web/debug-provider)). Sta solo nei segreti di GitHub (`APPCHECK_GIRO`) |
| **Gli ospiti che mandano i Numeri** | i conti non arrivano più: la pagina Numeri conterebbe solo chi ha il profilo | **da fare prima del passo 3**: spostare i Numeri sulla bacheca di «Adesso» (Realtime Database). Non consuma i 20.000 salvataggi al giorno, quindi aiuta anche M2. Serve una regola nuova di Firebase, col sì del proprietario |
| **Le pagine fatte per Google** (`pagine/conta.js`) | non si conta più chi le legge | stesso spostamento |
| **Il trasloco e la porta sul vecchio indirizzo** | il pacco è rifiutato | codice pronto; la chiave deve valere anche per `paky358.github.io` |
| **Chi ha l'app aperta da giorni, con la versione vecchia** | non manda il gettone: niente salvataggi finché non ricarica | per questo si aspettano 2-3 giorni; nella console sono le richieste «outdated client» |
| **Costruire il sito dal PC** | la lettura è rifiutata, si tiene il file già online | niente da fare |
| **Gli strumenti di prova** | usano Firebase finto | niente da fare |
| **La console di Firebase** usata dal proprietario | continua a funzionare | niente da fare |

## 4. Le prove sul PC
Su localhost la protezione è sempre spenta, anche con la chiave messa, e le prove usano profili finti: funzionano come prima. MAI mettere `localhost` tra i siti della chiave (lo scrive anche Google: chiunque potrebbe usare l'app dal suo computer).
Prova nuova: `.agents/skills/prova-nel-browser/protezione/prova.js` (sul ramo del codice).

## 5. Privacy e bollino
- Il bollino di reCAPTCHA si può nascondere se si scrive che il sito è protetto da reCAPTCHA ([domande di Google](https://docs.cloud.google.com/recaptcha/docs/faq)). È nascosto, e la frase «Sito protetto da reCAPTCHA» compare sotto «Privacy · Regole d'uso · Crediti», solo a protezione accesa.
- Dal 2 aprile 2026 non si mettono più i collegamenti alla privacy e ai termini di Google: il responsabile dei dati è il sito, Google li lavora per conto nostro (stessa pagina).
- reCAPTCHA mette un cookie tecnico (`_GRECAPTCHA`). Il testo per `privacy.html` è pronto sul ramo e va online insieme alla chiave, non prima.
- **Non verificato**: se per la legge italiana basti l'interesse legittimo alla sicurezza o serva un consenso. È una domanda da esperto di privacy.

## 6. Lanterne (di Mario)
I suoi file non sono stati aperti. Da fuori: gira dentro la stessa pagina e con lo stesso Firebase dell'app, quindi quello che passa dai salvataggi dell'app è già coperto. Se il gioco, o un suo attrezzo, chiama Firebase con richieste sue, con l'obbligo verrebbero rifiutate. **Va avvisato prima del passo 3** con una domanda sola: «Lanterne o i tuoi attrezzi leggono o scrivono Firebase per conto loro?».

## Il difetto trovato nel metodo pronto di Google
Nella versione della libreria che usiamo (10.12.2), se il programma di reCAPTCHA non si scarica (blocco della pubblicità, rete del lavoro) il gettone resta in attesa per sempre, e l'accesso al profilo fallisce dopo 30 secondi. Succede **anche nella modalità «guarda e basta»** (provato il 2 gen con un Firebase finto). Il nostro codice mette un tempo massimo di 6 secondi, poi va avanti senza, e per 10 minuti (1 ora se Google ha detto no) non ci riprova.

---

## Passo 2: la chiave (proprietario al PC)
**Parte A, Google Cloud**
1. Apri https://console.cloud.google.com/security/recaptcha con l'account di Firebase.
2. In alto controlla che il progetto sia **speed-game-33c5b**.
3. Se chiede di attivare «reCAPTCHA Enterprise API», clicca «Attiva». Se compaiono delle condizioni, leggile e decidi tu.
4. Crea una chiave. Nome: `Revel House app`. Tipo: **Web** (sito web).
5. Domini, due: `revelhouse.it` e `paky358.github.io`. Senza https e senza barre.
6. Crea la chiave e copia il suo codice (ID).

NON cliccare, nella parte A:
- «Abilita fatturazione», né mettere una carta;
- «Disattiva la verifica del dominio»;
- «Usa casella di controllo» (checkbox);
- `localhost` tra i domini.

**Parte B, Firebase**
1. Apri https://console.firebase.google.com, progetto **speed-game-33c5b**.
2. A sinistra «Sicurezza» → «App Check», scheda **App**.
3. Clicca sull'app web di Revel House (ce ne deve essere una sola: se sono di più, fermati e dillo in chat).
4. Scegli **reCAPTCHA Enterprise** e incolla il codice della chiave.
5. Durata del gettone: **7 giorni**.
6. Soglia di rischio, nelle impostazioni avanzate: **0,3**. Google consiglia 0,5; partiamo più larghi per non scambiare persone vere per robot, e la si alza dopo.
7. Salva.

NON cliccare, nella parte B: la scheda **API** e il tasto **«Applica»** (Enforce). Quello è il passo 3.

**Parte C, la chat**
1. Il codice della chiave va in chat (non è un segreto: si vede comunque nel sito).
2. Si mette in `CHIAVE`, si rifanno le prove, si pubblica insieme alla pagina della privacy.
3. Sul telefono: entra col tuo profilo e controlla che ci siano punti e trofei.
4. Dopo qualche ora, in App Check → API → Cloud Firestore si vedono le prime richieste «verificate».

## Passo 3: obbligatoria (dopo 2-3 giorni, NON insieme al passo 2)
Si fa solo se sono vere tutte queste cose:
- i Numeri sono stati spostati;
- Mario ha risposto;
- in App Check → API → **Cloud Firestore** le richieste verificate sono almeno 95 su 100 da due giorni. La soglia del 95 l'abbiamo scelta noi: Google dice «quasi tutte» ([guida](https://firebase.google.com/docs/app-check/monitor-metrics)).

Poi:
1. App Check → **App** → i tre puntini dell'app → «Gestisci token di debug» → aggiungine uno, nome `giro GitHub`, e copialo.
2. Su GitHub, nel progetto: Settings → Secrets and variables → Actions → «New repository secret». Nome `APPCHECK_GIRO`, incolla, salva. **Il token non va mai in chat né in un file**: lo incolli tu.
3. La chat rifà partire il giro e controlla che legga le schede.
4. App Check → **API** → **Cloud Firestore** → «Applica» (Enforce) → conferma. Ci mette fino a 15 minuti ([guida](https://firebase.google.com/docs/app-check/enable-enforcement)).
5. Subito dopo: entra col profilo dal telefono, guarda che un punto si salvi, apri la classifica.

NON cliccare «Applica» su **Authentication** né su **Realtime Database**.

## Marcia indietro
- **Dal passo 3**: App Check → API → Cloud Firestore → togli l'obbligo. Non serve pubblicare niente. Conta fino a un quarto d'ora (è il tempo che Google dichiara per accenderlo; per spegnerlo non lo scrive).
- **Dal passo 2**: `CHIAVE = ""` in `js/protezione.js` e si ripubblica. **Solo a obbligo tolto**, se no nessuno ha più il gettone.

## Cosa è provato e cosa no
**Provato, tutto finto** (sito costruito, profilo finto, risposte di Google finte):
- spenta: nessuna richiesta nuova, accesso e profilo come prima;
- accesa: un gettone solo, ricordato alle aperture dopo; sta su accesso, profilo, trasloco, Numeri e «Adesso»; l'ospite non scarica niente di Google;
- programma bloccato, programma muto, Google dice no, verifiche finite, scambio muto: il profilo si chiede sempre, al peggio dopo 6 secondi, e riaprendo subito;
- gettone scaduto o rifiutato: se ne prende uno nuovo, non a raffica;
- prove vicine: accesso che non si perde, trasloco tr1-tr6, ospite, Numeri nu1 e nu12.

**Provato sul Firebase vero** (una lettura sola, di una scheda pubblica): un gettone vuoto, finché non c'è l'obbligo, non viene rifiutato.

**NON provato, perché serve la chiave vera**:
- che Google dia davvero il gettone, e in quanto tempo;
- che punteggio prendono i telefoni veri, soprattutto dal browser dentro TikTok e Instagram;
- il gettone di debug del giro di GitHub;
- iPhone e Android veri;
- l'obbligo.
