# Nomi, Cose e Città in spagnolo: cosa c'è e cosa servirebbe

Fatto il 24 dic 2026. Pronto e SPENTO: `data/es/ncc-categorie.js` (78 categorie, come in italiano: 16 classiche, 18 da serata, 4 pacchetti da 10, 12 di umorismo nero, tutte con la stessa forma) più le lettere. Il vocabolario delle risposte accettate NON è fatto.

## Le lettere
- Normali: A B C D E F G H I J L M N O P R S T V
- In più, se l'host sceglie quelle difficili: K Q U Z
- Fuori: Ñ, W, X, Y (poche risposte)
- Oggi le lettere italiane sono scritte dentro il gioco: per usare queste il gioco deve leggere `SG_NCC_LETTERE`.

## Categorie rifatte
- «Musica italiana» → «Música en español»; «Canzone di Sanremo» → Baile; «Rapper o trapper» → Rapero o reguetonero.
- Il pacchetto «Fútbol» resta: vale in tutti i Paesi.

## Il vocabolario (da fare)
In italiano sono circa 11.600 parole in 16 elenchi (`parole/ncc.js`), uno per ogni categoria classica: nome di persona 1.379, città 1.312, cibo 1.120, oggetti 1.079, parola difficile 848, animale 830, marca 829, personaggio famoso 763, mestiere 671, film e serie 642, cantante 572, squadra o sport 457, abbigliamento 346, pianta 333, nazione 224, colore 221.
- Serve a una cosa sola: la risposta che è nell'elenco parte col pollice su. Senza elenco il gioco funziona lo stesso: guarda solo la lettera e decide il voto. Quindi si può accendere anche senza e aggiungerlo dopo.
- Un elenco sotto le 20 parole il gioco lo ignora.
- Non si traduce: si parte dalle parole spagnole e ogni cosa va messa con TUTTI i suoi nomi (patata e papa, coche carro e auto, fresa e frutilla), se no un Paese si vede bocciare la parola giusta.
- I nomi degli elenchi devono essere uguali, lettera per lettera, ai nomi delle 16 categorie classiche di questa lingua.
- Ordine consigliato: nazioni, colori, animali, cibo, città e nomi di persona; poi mestieri, oggetti, vestiti, piante; per ultimi quelli che invecchiano (film, cantanti, marche, famosi, squadre). «Palabra difícil» si può lasciare solo al voto.

## Cosa cambiare nel gioco
- **Gli articoli**: il gioco toglie solo quelli italiani. Servono el, la, los, las, un, una, unos, unas.
- **Il cognome**: per le persone famose vale anche la lettera del cognome, ma il gioco le riconosce dalle parole italiane del nome della categoria (personaggio, cantante, calciatore, allenatore, rapper, telecronista). Servono quelle nuove: Personaje famoso, Futbolista, Entrenador, Cantante, Rapero, Narrador…
- **Le categorie scelte l'ultima volta** il telefono se le ricorda col nome italiano: cambiando lingua ripartono da capo, va provato.
- **La Ñ**: il gioco toglie gli accenti e la fa diventare N («ñandú» varrebbe per la N): va trattata come lettera sua. Gli accenti normali vanno bene così.
- **La H muta e B/V**: «huevo» vale per la H, non per la U.

Non provato nel gioco né letto da un madrelingua.
