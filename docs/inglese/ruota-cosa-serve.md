# La Ruota Fortunata in inglese: cosa serve al gioco

Scritto il 24 dic 2026 leggendo `js/games/ruota.js`, senza cambiare niente. Le frasi sono in `data/en/ruota-frasi.js`, spente.

## Funziona già così com'è
- **Vocali**: A E I O U, le stesse. La Y è già tra le consonanti, come nel gioco americano.
- **Lettere**: J K W X Y ci sono già nella tastiera e tra le consonanti che si chiamano.
- **Accenti**: in inglese non servono; le frasi usano solo A-Z, spazio e `' ? ! , . -`, tutti segni che il tabellone sa già mostrare. La soluzione si confronta guardando solo le lettere: `DON'T` e `DONT` sono uguali.
- **Tabellone**: 4 righe da 12 caselle, parole intere. Le frasi inglesi sono controllate con le stesse misure.
- **Memoria delle frasi viste**: è fatta di impronte del testo, quindi le due lingue non si confondono. Il limite di 9.000 però vale per la somma: chi gioca in tutte e due le lingue può arrivarci prima.

## Da cambiare (piccole cose nel motore)
| Cosa | Adesso | In inglese |
|---|---|---|
| Lettere preferite dai Bot (`FREQ_C`, `FREQ_V`) | frequenza dell'italiano: K, J, X, W, Y per ultime | consonanti T N R S H L D C G M Y P F W B K V J Z X Q, vocali E A O I U (contate sulle 3.391 frasi) |
| Frasi corte per la finale (`corta`) | scarta le frasi con J K W X Y | scartare solo J, Q, X, Z: K, W e Y in inglese sono comuni (la finale oggi è spenta) |
| Giochi veloci a tema (`TEMI`) | cercano le categorie per nome italiano | Animali → Animals, Canzoni italiane → Songs, Feste e tradizioni → Holidays and Traditions, Libri e romanzi → Books |
| «Il titolo di una canzone italiana» | scritto nel round musicale | «The title of a famous song» |
| Frasi di riserva (`FRASI_RISERVA`) | dieci frasi italiane nel codice | dieci frasi inglesi |
| Migliaia (`fmtN`) | 1.000 | 1,000 |
| Anni | «ANNO 79», «a.C.» | «YEAR 79», «BC» |
| Accenti accettati nelle frasi degli amici | À È É Ì Ò Ù | possono restare: non danno fastidio |

## Contenuti che mancano ancora
- **Giochi veloci a tema**: a posto, ogni tema ha più di 150 frasi (Animals 167, Songs 183, Books 175, Holidays and Traditions 167).
- **Gli altri giochi veloci**: pronti e spenti in `data/en/ruota-speciali.js` (Ruota del tempo 218, GiraMondo 260, cruciverba 321) e in `data/es/ruota-speciali.js` (215, 265, 323), nella stessa forma del file italiano. Vanno caricati insieme alle frasi della stessa lingua, al posto di quello italiano: le frasi della Ruota del tempo escono anche nelle manche normali.
- I **cruciverba** hanno già lo schema (fatto con lo stesso calcolo di `schemi.js`, al massimo 12 x 9). In spagnolo negli incroci la lettera è la stessa anche nell'accento, e ci sono parole con la Ñ.
- Il **GiraMondo** scrive nella categoria paese e parola (`Japan: TSUNDOKU`), anche con lettere straniere (Å, Ä, Ð, Ț): si vedono solo nella categoria, mai sul tabellone.

## Le scritte
Tutte le scritte del gioco (tasti, avvisi, regole, frasi del conduttore) stanno dentro il file del gioco, in italiano, spesso attaccate a pezzi («… compra una vocale», «✓ Compro la A»). Vanno raccolte in un elenco per lingua. È il lavoro più grosso e tocca il codice. Attenzione a:
- gli articoli e il genere, che in italiano sono scritti nel testo e in inglese spariscono;
- i tasti stretti sui telefoni piccoli, da rimisurare;
- «Tocca» → «Clicca» sul computer, che oggi lavora solo sulle parole italiane.

## Regole da decidere
- **La Y è una consonante?** Sì, come nel gioco americano. Va detto nelle regole, perché molti la pensano come mezza vocale.
- **Online tutti nella stessa lingua**: la frase è una sola per tutti, quindi la lingua è quella di chi tiene la partita e gli altri devono saperlo prima di entrare.
- **Il nome del gioco**: mai «Wheel of Fortune», che è un titolo protetto. Serve un nome nostro.
- **Grafia**: americana (COLOR), «soccer» per il calcio, come negli altri giochi già scritti in inglese.

## Il nome in inglese: cinque proposte
Lo decide il proprietario. Una ricerca veloce sul web (24 dic 2026) non ha trovato giochi, app o marchi con questi nomi esatti; prima di usarne uno va controllato nel registro ufficiale dei marchi (USPTO e TMview).
1. **Give It a Spin**: «dagli un giro» e anche «provaci»; allegro, si capisce subito. È il nostro consiglio.
2. **One More Spin**: «ancora un giro»; dice la voglia di rigiocare, ma ricorda un po' le slot machine.
3. **Wheel Talk**: gioca con «we'll talk»; la ruota e le parole insieme.
4. **Spin the Phrase**: il più chiaro, dice proprio cosa si fa; meno simpatico.
5. **Letter by Letter**: il tabellone che si scopre; non nomina la ruota.

Scartati perché già presi: «Lucky Letters», «Spin and Solve» e «Phrase Wheel» (marchi registrati negli Stati Uniti), «Round We Go» (un gioco da tavolo).

# La Ruota Fortunata in spagnolo: cosa serve al gioco

Scritto il 24 dic 2026, senza cambiare niente nel gioco. Le frasi (2.631) sono in `data/es/ruota-frasi.js`, spente: spagnolo comune a Spagna e America Latina. Vale tutto quello scritto sopra per l'inglese (scritte, migliaia, frasi di riserva); qui solo quello che è diverso.

| Cosa | Adesso | In spagnolo |
|---|---|---|
| La **Ñ** | non esiste: né tastiera, né tabellone, né ruota la conoscono | è una lettera a sé, una consonante in più da chiamare, con il suo tasto. Non va trattata come una N |
| Accenti | conosce solo À È É Ì Ò Ù; Á Í Ó Ú diventano À Ì Ò Ù, la Ü viene cambiata | servono Á É Í Ó Ú Ü così come sono. Chi chiama la A scopre anche la Á |
| Segni **¿** e **¡** | non ammessi nelle frasi | vanno mostrati già scoperti, come il punto interrogativo |
| Lettere preferite dai Bot | frequenza dell'italiano | consonanti L R N S D T C M P G B V H Y F J Q Z Ñ K W X, vocali A E O I U |
| Giochi veloci a tema | categorie italiane | Animales (158), Canciones (165), Fiestas y tradiciones (154), Libros (160) |
| «Il titolo di una canzone italiana» | scritto nel round musicale | «El título de una canción famosa» |

- **Un solo spagnolo per tutti**: si dà del tú; fuori le parole che valgono da una parte sola. Quando si scriveranno i tasti e le regole vale lo stesso criterio.
- **Il nome del gioco**: mai «La ruleta de la suerte» né «La rueda de la fortuna», che sono i titoli dei programmi. Serve un nome nostro, lo decide il proprietario.
