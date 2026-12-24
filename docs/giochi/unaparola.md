# ☝️ Una parola sola (`unaparola`)

## Controllo prima del lancio (22 dic 2026, dal Cervello per il proprietario)
Partite intere guardate a 360x640 e 412x915: in 4 con due ospiti dal link e uno che arriva tardi, in 3 (due indizi a testa), in 10, sullo stesso telefono, «Tutti insieme» fino a 13 parole. Regole, punti, tempi e parole NON sono cambiati.
- **Le carte degli indizi** (`staInRiga`): una parola lunga sta su una riga (prima perde lo spazio tra le lettere, poi scende fino a 1.02rem, MAI sotto); se non ci sta va a capo col trattino a una sillaba, mai una lettera da sola. Le parole di prova: STRAORDINARIAMENTE, INTERNAZIONALE, DOTTORE in 10 a 360.
- **Sotto la carta** il nome si accorcia, la nota («· doppione», «· non vale», «· simili») si legge sempre intera, senza faccina.
- **Indizi e risposte si vedono sempre in maiuscolo**, comunque li si scriva.
- **In 3** chi indovina legge «due indizi a testa».
- Chi arriva tardi legge in alto solo «✋ Entri al prossimo turno».
- «🤷 Passo» sta al centro, online come sullo stesso telefono.
- Prove: `.agents/skills/prova-nel-browser/unaparola/base.js` (up1-up6) e `controllo.js` (`upmisto`, le partite con le foto; ogni partita nel suo browser).

## 🔎 Rilettura delle parole (24 dic 2026, lavoro della notte ordinato dal proprietario tramite il Cervello)
600 rilette da un aiutante, che ne segnalava 27; decise a mano: 19 tolte, 0 spostate, 0 nuove. Ora sono 581.
- **Tolte** (non si ripropongono): foresta, cucinare, cantare, panettiere, uragano, lampadina, fotografia, marionetta, nuotare, sciare, pescare, fischiare, flirt, spumante, gossip, obbligo, capoufficio, testamento, paillettes. O chi indovina dice un'altra parola (bosco, fornaio, champagne) o c'è già la gemella nella lista.
- **Lasciate apposta** parole vicine ma con indizi diversi: patatine, mercato, ghiacciaio, gelateria, pizzaiolo, giardiniere, calciatore, cantante, ragnatela.
- Nessun annuncio nelle novità: il gioco è tra quelli «in arrivo», chi gioca non lo vede ancora.

## 🌍 Le parole in inglese e in spagnolo, SPENTE (24 dic 2026, dal Cervello)
- `data/en/unaparola-parole.js` e `data/es/unaparola-parole.js`, stessa forma e stesso nome di quello italiano: si caricano AL POSTO dell'italiano. Inglese americano; uno spagnolo solo per Spagna e America Latina. Restano fuori le cose che si chiamano in un modo diverso da un Paese all'altro e quelle con un sinonimo che chi indovina direbbe al suo posto. Escluse, col motivo: `docs/inglese/parole-fuori.md`, `docs/spagnolo/parole-fuori.md`.
- **Cosa serve al gioco per accenderle** (niente è stato toccato): `radice` e `forme` conoscono solo singolari e plurali italiani (in inglese -s, -es, -ies; in spagnolo -s, -es e -z/-ces); la ñ oggi si legge n; memoria delle parole uscite divisa per lingua.
- **Non provato:** nessuna partita con queste parole, nessun madrelingua le ha lette.
