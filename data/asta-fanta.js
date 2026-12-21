/* =========================================================
   DATI — "Mini asta Fantacalcio" per il gioco "L'Asta"
   Calciatori divisi per RUOLO (P/D/C/A) e per FASCIA (A/B/C).
   Le fasce servono SOLO al motore per costruire un mazzo
   bilanciato: in partita NON si vedono mai, si mostra solo
   Nome · Squadra · Ruolo.
   Formato: "Nome (Squadra)".
   ========================================================= */
// 10 nov 2026: fuori dall'asta i difensori da 4 in giù e centrocampisti e attaccanti da 5 in giù (i portieri restano tutti). Stanno nel gruppo X
// di ogni ruolo: solo in campo, con faccia e numero. 11 nov 2026, il proprietario: «togli Camarda e inserisci Geubbels, così c'è un rigorista
// per ogni squadra»: Geubbels (1° rigorista del Lecce) resta all'asta come eccezione, Camarda passa nel gruppo X. Ogni squadra deve avere
// almeno un rigorista all'asta (prova pu1)
window.SG_FANTA_CALCIATORI = {
  // 21 dic 2026: quotazioni del listone di oggi, stesse regole del 1 dic
  // 9 dic 2026: quotazioni del listone di oggi, stesse regole del 1 dic
  // 1 dic 2026: quotazioni del listone di oggi; chi scende sotto la soglia passa nel gruppo X, chi risale torna all'asta; fasce rifatte (stesse dimensioni di A e B)
  // 10 nov 2026: le fasce rifatte sulle quotazioni di oggi (A i più quotati, poi B, poi C: stesse dimensioni di prima, i 10 nuovi aggiunti dove cadono)
  // ---------- PORTIERI ----------
  P: {
    A: [
      "Mandas (Lazio)", "Skorupski (Bologna)", "Butez (Como)",
      "Maignan (Milan)", "Svilar (Roma)", "Vicario (Juventus)"
    ],
    B: [
      "Caprile (Cagliari)", "Milinkovic-Savic V. (Napoli)", "Stankovic F. (Venezia)",
      "Daffara (Parma)", "Carnesecchi (Atalanta)", "Perri (Torino)",
      "Palmisani (Frosinone)", "Bijlow (Genoa)", "Martinez Jo. (Inter)",
      "Falcone (Lecce)"
    ],
    C: [
      "Provedel (Inter)", "Meret (Napoli)", "Gollini (Roma)",
      "Okoye (Udinese)", "Muric (Sassuolo)", "De Gea (Fiorentina)",
      "Tornqvist (Monza)", "Corvi (Parma)", "Thiam (Monza)"
    ]
  },

  // ---------- DIFENSORI ----------
  D: {
    A: [
      "Ramon (Como)", "Wesley (Roma)", "Dimarco (Inter)",
      "Bremer (Juventus)", "Miranda J. (Bologna)", "Tavares N. (Lazio)",
      "Carlos Augusto (Inter)", "Hainaut (Venezia)", "Gila (Milan)",
      "Balerdi (Roma)", "Mangas (Monza)", "Hermoso (Roma)",
      "Kaiki (Como)", "Jimenez A. (Fiorentina)", "Kamara H. (Udinese)",
      "Molina N. (Roma)", "Belghali (Torino)", "Oyono A. (Frosinone)"
    ],
    B: [
      "Provstgaard (Lazio)", "Lulli (Roma)", "Floriani Mussolini (Lazio)",
      "Bisseck (Inter)", "Casale (Bologna)", "Couto (Como)",
      "Abankwah (Udinese)", "Tomori (Milan)", "N'Dicka (Roma)",
      "Bracaglia (Frosinone)", "Rrahmani (Napoli)", "Tiago Gabriel (Lecce)",
      "Theate (Bologna)", "Pavlovic (Milan)", "Ghilardi (Roma)",
      "Goglichidze (Monza)", "Bastoni (Inter)", "Di Lorenzo (Napoli)",
      "Doig (Sassuolo)", "Mancini (Roma)", "Akanji (Inter)",
      "Comuzzo (Torino)", "Gatti (Juventus)", "Kalulu (Juventus)",
      "Zortea (Bologna)", "Monterisi (Frosinone)", "Darmian (Bologna)",
      "Birindelli (Monza)", "Coco (Torino)", "Kempf (Como)",
      "Kouadio (Monza)", "De Winter (Milan)", "Doekhi (Lazio)",
      "Valeri (Parma)", "Valle (Como)", "Mazzocchi (Venezia)",
      "Alaba (Udinese)", "Pedraza (Lazio)", "Ismajli (Torino)",
      "Terzic (Frosinone)", "Chalobah T. (Como)"
    ],
    C: [
      "Gallo (Lecce)", "Bellanova (Atalanta)", "Favasuli (Napoli)",
      "Ehizibue (Genoa)", "Ostigard (Genoa)", "Solet (Udinese)",
      "Leysen F. (Sassuolo)", "Spinazzola (Napoli)", "Joao Mario (Fiorentina)",
      "Spence (Inter)", "Cabal (Juventus)", "Celik (Juventus)",
      "Stones (Inter)", "Leite (Lazio)", "Cambiaso (Juventus)",
      "Delprato (Parma)", "Palma (Udinese)", "Idzes (Sassuolo)",
      "Carboni A. (Monza)", "Calvani (Frosinone)", "Veiga D. (Lecce)",
      "Scalvini (Atalanta)", "Ze Pedro (Cagliari)", "Vasquez (Genoa)",
      "Fortini (Torino)", "Siebert (Lecce)", "Olivera (Napoli)",
      "Kolasinac (Atalanta)", "Lucumi (Juventus)", "Marin R. (Napoli)",
      "Valdepenas (Fiorentina)", "Beukema (Napoli)", "Vojvoda (Udinese)",
      "Comert (Torino)"
    ],
    // X = SOLO IN CAMPO (10 nov 2026, il proprietario): fuori dall'asta per la quotazione bassa (da 4 in giù), ma giocano nella giornata
    // con la loro squadra, con faccia e numero. Il mazzo dell'asta pesca solo da A, B e C
    X: [
      "Sutalo J. (Lazio)", "Cinquegrano (Sassuolo)", "Juan Jesus (Venezia)",
      "Koulierakis (Roma)", "Obert (Cagliari)", "Zappacosta (Atalanta)",
      "Diego Carlos (Parma)", "Bartesaghi (Milan)", "Bernasconi (Atalanta)",
      "Heggem (Bologna)", "Badiashile (Napoli)", "Mina (Cagliari)",
      "Dragusin (Fiorentina)", "Holm (Bologna)", "Dodo (Fiorentina)",
      "Estupinan (Milan)", "Kristensen T. (Atalanta)", "Pavard (Inter)",
      "Rensch (Roma)", "Gabbia (Milan)", "Vitik (Bologna)",
      "Hien (Atalanta)", "Buongiorno (Napoli)", "Marusic (Lazio)",
      "Kossounou (Atalanta)"
    ]
  },

  // ---------- CENTROCAMPISTI ----------
  C: {
    A: [
      "Pulisic (Milan)", "Rabiot (Milan)", "Paz N. (Como)",
      "Zaccagni (Lazio)", "Mora (Roma)", "Isaksen (Lazio)",
      "Calhanoglu (Inter)", "De Bruyne (Napoli)", "Calo (Frosinone)",
      "Moreira (Milan)", "Schmid (Frosinone)", "Frattesi (Lazio)",
      "McTominay (Napoli)", "Barella (Inter)", "Messias (Genoa)",
      "Zalewski (Atalanta)"
    ],
    B: [
      "Baturina (Como)", "Orsolini (Bologna)", "Bernardeschi (Bologna)",
      "Taylor K. (Lazio)", "Ekkelenkamp (Udinese)", "Pobega (Bologna)",
      "Politano (Napoli)", "Zielinski (Inter)", "Da Cunha (Como)",
      "Diouf (Inter)", "Cristante (Roma)", "Koopmeiners (Juventus)",
      "Zaniolo (Udinese)", "Mastantuono (Fiorentina)", "Sucic P. (Inter)",
      "Kone M. (Roma)", "Coulibaly L. (Lecce)", "Cissè A. (Milan)",
      "Mandragora (Torino)", "Njie (Fiorentina)", "Conceicao (Juventus)",
      "Elmas (Atalanta)", "Alajbegovic (Juventus)", "Cambiaghi (Bologna)",
      "Kessie (Atalanta)", "Dele-Bashiru (Lazio)", "Zhegrova (Juventus)",
      "Masini (Frosinone)", "Adopo (Cagliari)", "Pisilli (Roma)",
      "Modric (Milan)", "Matic (Sassuolo)", "Mbangula (Bologna)",
      "McKennie (Juventus)", "Belahyane (Lazio)", "Gilmour (Napoli)",
      "Romano (Cagliari)"
    ],
    C: [
      "Lobotka (Napoli)", "Ferguson (Bologna)", "Zerbin (Frosinone)",
      "Baldanzi (Genoa)", "Ellertsson (Genoa)", "Hutchinson (Milan)",
      "Adzic (Sassuolo)", "Cancellieri (Lazio)", "Pessina (Monza)",
      "Liberali (Como)", "Caqueret (Como)", "Gonzalez N. (Juventus)",
      "Bakola (Sassuolo)", "Goncalves P. (Fiorentina)", "Fabbian (Parma)",
      "Samardzic (Atalanta)", "El Shaarawy (Genoa)", "Thorstvedt (Sassuolo)",
      "Vergara (Napoli)", "Fitz-Jim (Torino)", "Vlasic (Torino)",
      "Cacciamani (Torino)", "Chukwueze (Milan)", "Ederson D.S. (Atalanta)",
      "Gaetano (Atalanta)", "Gudmundsson A. (Lazio)", "Braganca (Torino)",
      "Akinsanmiro (Monza)", "Musah (Milan)", "Basic (Venezia)",
      "Traorè Hj. (Genoa)", "Volpato (Sassuolo)", "Gineitis (Torino)",
      "Saelemaekers (Milan)", "Perrone (Como)", "Karlstrom (Udinese)",
      "Atta (Fiorentina)", "Cichella (Frosinone)", "Zambo Anguissa (Napoli)",
      "Milla (Como)", "Odgaard (Bologna)", "Colpani (Monza)",
      "Douglas Luiz (Juventus)", "Perez K. (Venezia)", "Piotrowski (Udinese)",
      "Jones C. (Inter)", "Sierro (Parma)", "Frendrup (Genoa)",
      "Fagioli (Fiorentina)", "Almqvist (Parma)", "Winks (Cagliari)",
      "Rowe (Atalanta)", "Busio (Venezia)", "Casadei (Torino)",
      "Mkhitaryan (Inter)", "Monteiro J. (Lecce)", "De Roon (Roma)",
      "Fadera (Cagliari)", "Luis Henrique (Inter)", "Pasalic (Atalanta)",
      "Dominguez B. (Sassuolo)"
    ],
    // X = SOLO IN CAMPO (10 nov 2026, il proprietario): fuori dall'asta per la quotazione bassa (da 5 in giù), ma giocano nella giornata
    // con la loro squadra, con faccia e numero. Il mazzo dell'asta pesca solo da A, B e C
    X: [
      "Locatelli (Juventus)", "Brescianini (Fiorentina)", "Oulai (Fiorentina)",
      "Ndour (Fiorentina)", "Fazzini (Cagliari)", "Rodriguez Je. (Como)",
      "Bernabe (Parma)", "Pellegrini Lo. (Roma)", "Thuram K. (Juventus)",
      "Kone I. (Sassuolo)"
    ]
  },

  // ---------- ATTACCANTI ----------
  A: {
    A: [
      "Malen (Roma)", "Thuram (Inter)", "Martinez L. (Inter)",
      "Krstovic (Atalanta)", "Esposito F.P. (Inter)", "Douvikas (Como)",
      "Varela G. (Monza)", "Soule (Roma)", "Woltemade (Juventus)",
      "Noslin (Lazio)"
    ],
    B: [
      "Adams C. (Torino)", "Ghedjemis (Frosinone)", "Osmajic (Genoa)",
      "Esposito Se. (Sassuolo)", "Hojlund (Napoli)", "Pellegrino M. (Fiorentina)",
      "Raimondo (Frosinone)", "Maldini (Cagliari)", "Simeone (Torino)",
      "Kvernadze (Frosinone)", "Robinson J. (Monza)", "Dybala (Roma)",
      "De Ketelaere (Atalanta)", "Bonny (Inter)", "Ramos G. (Milan)",
      "Castro S. (Roma)", "Pinamonti (Lazio)", "Kolo Muani (Juventus)",
      "Lauriente (Sassuolo)", "Lang (Napoli)", "Romero D. (Parma)",
      "Lontani (Parma)", "Mota (Monza)", "Mendy P. (Cagliari)",
      "Diao (Como)", "Scamacca (Atalanta)", "Berardi (Sassuolo)"
    ],
    C: [
      "Kean (Como)", "Bobcek (Frosinone)", "Adams A. (Venezia)",
      "N'Dri (Lecce)", "Nzola (Cagliari)", "Boga (Juventus)",
      "Piccoli (Bologna)", "Kulenovic (Torino)", "Raspadori (Atalanta)",
      "Bowie (Sassuolo)", "Davis K. (Udinese)", "Yildiz (Juventus)",
      "Zeballos (Monza)", "Elphege (Parma)", "Beto (Fiorentina)",
      "Birligea (Frosinone)", "Fatah (Lecce)", "Geubbels (Lecce)",
      "Yeboah J. (Venezia)", "Dovbyk (Bologna)", "Santos A. (Napoli)",
      "Toure E. (Parma)"
    ],
    // X = SOLO IN CAMPO (10 nov 2026, il proprietario): fuori dall'asta per la quotazione bassa (da 5 in giù), ma giocano nella giornata
    // con la loro squadra, con faccia e numero. Il mazzo dell'asta pesca solo da A, B e C
    X: [
      "Giovane (Napoli)", "Colombo (Genoa)", "Kevin Carlos (Cagliari)",
      "Vitinha O. (Genoa)", "Gnonto (Fiorentina)", "Stulic (Lecce)",
      "Cutrone (Monza)", "Rrahmani Al. (Venezia)", "Ngonge (Monza)",
      "Camarda (Milan)", "Sulemana K. (Atalanta)"
    ]
  }
};
