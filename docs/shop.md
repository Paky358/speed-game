# 🛍️ Lo Shop

- **Una voce del menu sotto** (2 gen 2027, chat «🔊 Voci d'ingresso della saletta» dal Cervello). Il proprietario: «apriamo una categoria shop da mettere sotto e magari in quella categoria appunto possiamo mettere la voce di quando si entra in lobby e dobbiamo scegliere almeno un'altra cosa da metterci dentro»; «non voglio che lo shop sia dentro al profilo, è brutto».
- **Cosa vende**: solo cose da Speed Coins, MAI soldi veri. Per ora le voci d'ingresso (prezzi e regole identici: `docs/voci-saletta.md`). Il secondo scaffale deciso è «lo sfondo del nome» (la fascia dietro il nome in «Trova la partita» e in saletta): si aggiunge quando la fascia c'è. Avatar, casa e il resto restano fermi.
- **La pagina** (`js/cuore/shop.js`, interruttore `SHOP`): in alto a destra le Speed Coins, che scendono appena si compra; sotto gli scaffali. Con uno scaffale solo c'è il suo titolo, da due in su le linguette come nella Classifica. Uno scaffale in più = una riga in `SCAFFALI` (o `cuore.scaffaliShop.push`). Niente scaffale «in arrivo»: una linguetta vuota sembrava un buco.
- **L'ospite**: una riga in cima dice cosa può fare («Da ospite usi le cose gratis. Per comprare e tenere le Speed Coins salva il profilo.») col tasto «Salva il profilo», e dopo il salvataggio torna nello Shop.
- **In saletta** resta la scorciatoia: tocco sul mio gettone → «Cambia voce» (un foglio sopra la stanza).
- Prove: sh1-sh3 (e `shf` per le foto) in `prova-nel-browser/shop/prove.js`, vo4 e vo5 in `voci/prove.js`.
