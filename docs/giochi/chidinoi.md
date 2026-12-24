# 🫵 Chi di Noi?

## 22 dic 2026 · Partite intere di controllo (chat del controllo della notte)
- **Le frasi vanno bene per tutti**: coi gettoni non si sa se chi gioca è un lui o una lei, e tutto usciva al maschile («È arrivato Giulia»). Le frasi di `data/chidinoi-1…5.js` sono scritte senza maschile né femminile riferito a chi è sotto torchio: quelle nuove si scrivono così, senza `{o|a}` (il segno resta riconosciuto; coi gettoni diventa «o/a»).
- **I gettoni nei tondini si vedono interi** (`segnaGt`, classe `cn-gt`): i ritagli erano fatti per le facce degli avatar e per le foto vere, che restano come prima.
- **«Che faccia fa…?» coi gettoni**: il gettone non cambia espressione e le quattro carte erano uguali; la figura della carta è la faccina. Con la foto vera o gli avatar resta la faccia col costume.
- **Emoji dal 2020 in poi** (🩴 🪣 🥸 🪩 🫠…): dove il telefono o il computer non le conosce (Android vecchi, Windows 10) uscivano quadratini vuoti anche tra gli adesivi: `vedi()` in `js/chidinoi-arte.js` ne mostra una più vecchia, solo lì. Una nuova emoji recente va aggiunta alla lista `NUOVE`.
- Nomi lunghi interi nella sfilata, nome del posto su due righe se non ci sta, scritte più piccole portate da 10 a 11-11,5 punti.
- **I personaggi delle carte** (`{ chi: "vigile", faccia: "sonno" }`, circa 800 carte): con gli avatar spenti erano gettoni a caso (un vigile panda). Coi gettoni la figura è fatta di due emoji, chi è e che faccia fa (`CHI_EMOJI` in `js/chidinoi-arte.js`); un personaggio nuovo va aggiunto anche lì.
- **La Voce non parla della persona sbagliata**: in «Chi di noi…?», nelle battute e nei disegni l'accordo non è su chi sta sotto torchio («Su Paky non ci sono dubbi» dopo aver scelto tutti Massimiliano): lì escono solo le frasi senza `{P}` e senza «carta».
- **In 7 o più**: la classifica tra un posto e l'altro è su una colonna sola (su due i nomi diventavano «M…», «L…»); i nomi lunghissimi sotto le facce si stringono di un filo invece di tagliarsi.
- **Medaglie finali** come nel resto dell'app: contano i posti da gara (dopo due secondi a pari merito c'è il 4°, senza bronzo).
- Tempi misurati a ×1 (robot che rispondono in 3-6 secondi): in 3 giocatori 13 minuti e 37, in 8 giocatori 15 minuti.
- **👋 Da ospite nuovo sul telefono piccolo** (24 dic 2026, lavoro approvato dal proprietario tramite il Cervello; dalla tessera in poi, senza profilo): nelle regole il +100 di «Tutti d'accordo» dice «non nel gran finale» (era già così nel gioco).

## 24 dic 2026 · Le voci rilette una per una (lavoro della notte ordinato dal Cervello)
- Chi segna e chi decide sono aiutanti diversi, poi riletto da Claude: 1.623 voci (domande, carte, riserve, premi, missioni e frasi della Voce), 130 corrette e 8 tolte, ne restano 1.615. Elenco coi motivi in `D:/SG-rilettura/chidinoi/decisi/`.
- I difetti trovati, da non rifare: **la carta deve rispondere alla domanda** (a «chi?» una persona, a «che faccia fa?» una reazione), si capisce letta una volta, le quattro carte dicono quattro cose diverse, niente maschile per chi è sotto torchio o per chi viene votato. Una carta al massimo 34 lettere, una riserva 40.

## 🇬🇧🇪🇸 24 dic 2026 · In inglese americano e in spagnolo, SPENTO (dal Cervello: «iniziamo a fare l'inglese o lo spagnolo, sui giochi»)
- `data/en/chidinoi-1…5.js` e `data/es/chidinoi-1…5.js`: stessa forma, stesse chiavi e stesse figure degli italiani, tutte le voci (20 posti, 536 domande con 2.144 carte, 350 «scrivi», 245 disegni, 276 «Chi di noi», 108 missioni, 40 frasi della Voce). Nessuna lasciata fuori: le cose solo italiane sono rifatte (sagra → county fair / feria del pueblo, Ferragosto → July 4th / en plenas vacaciones, Sanremo, briscola, Befana…).
- Mai maschile o femminile per chi è sotto torchio e per chi viene votato. In spagnolo «ustedes», mai «vosotros», e niente parole volgari in un Paese solo (chaqueta, coger, pico…).
- **Cosa serve al gioco prima di accenderlo**: le scritte del gioco; `nomeCorto` toglie solo le paroline italiane davanti al posto; la Voce scarta le frasi con `{P}` o «carta» con una regola scritta in italiano (in inglese la parola è «card»); il jolly si chiama «joker» / «comodín»; lo spagnolo è un po' più lungo (carte fino a 36 lettere, riserve fino a 42). Se in italiano si cambia una voce, va cambiata anche qui (stessa chiave).
- Non provato in partita, non letto da un madrelingua vero. Metodo e attrezzi in `D:/SG-carte-lingue/` (REGOLE.md; `unisci.js en|es` rifà i file).
