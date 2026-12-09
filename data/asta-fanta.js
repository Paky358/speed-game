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
  // 9 dic 2026: quotazioni del listone di oggi, stesse regole del 1 dic
  // 1 dic 2026: quotazioni del listone di oggi; chi scende sotto la soglia passa nel gruppo X, chi risale torna all'asta; fasce rifatte (stesse dimensioni di A e B)
  // 10 nov 2026: le fasce rifatte sulle quotazioni di oggi (A i più quotati, poi B, poi C: stesse dimensioni di prima, i 10 nuovi aggiunti dove cadono)
  // ---------- PORTIERI ----------
  P: {
    A: [
      "Mandas (Lazio)", "Svilar (Roma)", "Skorupski (Bologna)",
      "Butez (Como)", "Maignan (Milan)", "Vicario (Juventus)"
    ],
    B: [
      "Caprile (Cagliari)", "Milinkovic-Savic V. (Napoli)", "Carnesecchi (Atalanta)",
      "Palmisani (Frosinone)", "Stankovic F. (Venezia)", "Bijlow (Genoa)",
      "Perri (Torino)", "Martinez Jo. (Inter)", "Meret (Napoli)",
      "Daffara (Parma)"
    ],
    C: [
      "Falcone (Lecce)", "Gollini (Roma)", "Provedel (Inter)",
      "Okoye (Udinese)", "De Gea (Fiorentina)", "Tornqvist (Monza)",
      "Corvi (Parma)", "Muric (Sassuolo)", "Thiam (Monza)"
    ]
  },

  // ---------- DIFENSORI ----------
  D: {
    A: [
      "Wesley (Roma)", "Dimarco (Inter)", "Ramon (Como)",
      "Bremer (Juventus)", "Carlos Augusto (Inter)", "Hermoso (Roma)",
      "Miranda J. (Bologna)", "Hainaut (Venezia)", "Kaiki (Como)",
      "Gila (Milan)", "Tavares N. (Lazio)", "Jimenez A. (Fiorentina)",
      "Balerdi (Roma)", "Mangas (Monza)", "Molina N. (Roma)",
      "Kamara H. (Udinese)", "Belghali (Torino)", "Bisseck (Inter)"
    ],
    B: [
      "Oyono A. (Frosinone)", "N'Dicka (Roma)", "Casale (Bologna)",
      "Couto (Como)", "Bracaglia (Frosinone)", "Provstgaard (Lazio)",
      "Lulli (Roma)", "Floriani Mussolini (Lazio)", "Rrahmani (Napoli)",
      "Tiago Gabriel (Lecce)", "Goglichidze (Monza)", "Theate (Bologna)",
      "Bastoni (Inter)", "Mancini (Roma)", "Akanji (Inter)",
      "Di Lorenzo (Napoli)", "Pavlovic (Milan)", "Doig (Sassuolo)",
      "Abankwah (Udinese)", "Comuzzo (Torino)", "Gatti (Juventus)",
      "Tomori (Milan)", "Ghilardi (Roma)", "Kalulu (Juventus)",
      "Zortea (Bologna)", "Birindelli (Monza)", "Coco (Torino)",
      "Alaba (Udinese)", "Ehizibue (Genoa)", "Kempf (Como)",
      "Kouadio (Monza)", "Pedraza (Lazio)", "De Winter (Milan)",
      "Doekhi (Lazio)", "Ismajli (Torino)", "Terzic (Frosinone)",
      "Chalobah T. (Como)", "Ostigard (Genoa)", "Solet (Udinese)",
      "Gallo (Lecce)", "Leysen F. (Sassuolo)"
    ],
    C: [
      "Valeri (Parma)", "Spinazzola (Napoli)", "Monterisi (Frosinone)",
      "Bellanova (Atalanta)", "Favasuli (Napoli)", "Joao Mario (Fiorentina)",
      "Darmian (Bologna)", "Calvani (Frosinone)", "Spence (Inter)",
      "Valle (Como)", "Veiga D. (Lecce)", "Cabal (Juventus)",
      "Scalvini (Atalanta)", "Ze Pedro (Cagliari)", "Celik (Juventus)",
      "Stones (Inter)", "Sutalo J. (Lazio)", "Vasquez (Genoa)",
      "Leite (Lazio)", "Cambiaso (Juventus)", "Fortini (Torino)",
      "Siebert (Lecce)", "Olivera (Napoli)", "Delprato (Parma)",
      "Kolasinac (Atalanta)", "Lucumi (Juventus)", "Marin R. (Napoli)",
      "Mazzocchi (Venezia)", "Cinquegrano (Sassuolo)", "Valdepenas (Fiorentina)",
      "Beukema (Napoli)", "Palma (Udinese)", "Juan Jesus (Venezia)",
      "Idzes (Sassuolo)", "Carboni A. (Monza)", "Koulierakis (Roma)"
    ],
    // X = SOLO IN CAMPO (10 nov 2026, il proprietario): fuori dall'asta per la quotazione bassa (da 4 in giù), ma giocano nella giornata
    // con la loro squadra, con faccia e numero. Il mazzo dell'asta pesca solo da A, B e C
    X: [
      "Mina (Cagliari)", "Obert (Cagliari)", "Vojvoda (Udinese)",
      "Zappacosta (Atalanta)", "Comert (Torino)", "Diego Carlos (Parma)",
      "Dragusin (Fiorentina)", "Bartesaghi (Milan)", "Bernasconi (Atalanta)",
      "Holm (Bologna)", "Heggem (Bologna)", "Dodo (Fiorentina)",
      "Estupinan (Milan)", "Badiashile (Napoli)", "Gabbia (Milan)",
      "Kristensen T. (Atalanta)", "Pavard (Inter)", "Rensch (Roma)",
      "Hien (Atalanta)", "Vitik (Bologna)", "Buongiorno (Napoli)",
      "Marusic (Lazio)", "Kossounou (Atalanta)"
    ]
  },

  // ---------- CENTROCAMPISTI ----------
  C: {
    A: [
      "Rabiot (Milan)", "Paz N. (Como)", "Pulisic (Milan)",
      "Mora (Roma)", "Calhanoglu (Inter)", "Zaccagni (Lazio)",
      "De Bruyne (Napoli)", "Isaksen (Lazio)", "Calo (Frosinone)",
      "Moreira (Milan)", "Baturina (Como)", "Orsolini (Bologna)",
      "Schmid (Frosinone)", "Frattesi (Lazio)", "McTominay (Napoli)",
      "Mastantuono (Fiorentina)"
    ],
    B: [
      "Bernardeschi (Bologna)", "Barella (Inter)", "Taylor K. (Lazio)",
      "Zielinski (Inter)", "Ekkelenkamp (Udinese)", "Messias (Genoa)",
      "Pobega (Bologna)", "Politano (Napoli)", "Da Cunha (Como)",
      "Diouf (Inter)", "Zalewski (Atalanta)", "Sucic P. (Inter)",
      "Cristante (Roma)", "Koopmeiners (Juventus)", "Kone M. (Roma)",
      "Njie (Fiorentina)", "Coulibaly L. (Lecce)", "Cissè A. (Milan)",
      "Alajbegovic (Juventus)", "Zhegrova (Juventus)", "Zaniolo (Udinese)",
      "Cambiaghi (Bologna)", "Masini (Frosinone)", "Adopo (Cagliari)",
      "Conceicao (Juventus)", "Pisilli (Roma)", "Modric (Milan)",
      "Elmas (Atalanta)", "Kessie (Atalanta)", "Mandragora (Torino)",
      "Matic (Sassuolo)", "Baldanzi (Genoa)", "Dele-Bashiru (Lazio)",
      "Mbangula (Bologna)", "McKennie (Juventus)", "Romano (Cagliari)",
      "Belahyane (Lazio)"
    ],
    C: [
      "Ellertsson (Genoa)", "Gilmour (Napoli)", "Hutchinson (Milan)",
      "Adzic (Sassuolo)", "Lobotka (Napoli)", "Liberali (Como)",
      "Caqueret (Como)", "Gonzalez N. (Juventus)", "Bakola (Sassuolo)",
      "Goncalves P. (Fiorentina)", "Cancellieri (Lazio)", "Fabbian (Parma)",
      "Samardzic (Atalanta)", "El Shaarawy (Genoa)", "Vergara (Napoli)",
      "Ferguson (Bologna)", "Fitz-Jim (Torino)", "Vlasic (Torino)",
      "Cacciamani (Torino)", "Chukwueze (Milan)", "Ederson D.S. (Atalanta)",
      "Gaetano (Atalanta)", "Gudmundsson A. (Lazio)", "Saelemaekers (Milan)",
      "Braganca (Torino)", "Zerbin (Frosinone)", "Perrone (Como)",
      "Akinsanmiro (Monza)", "Karlstrom (Udinese)", "Atta (Fiorentina)",
      "Cichella (Frosinone)", "Colpani (Monza)", "Douglas Luiz (Juventus)",
      "Perez K. (Venezia)", "Zambo Anguissa (Napoli)", "Milla (Como)",
      "Musah (Milan)", "Piotrowski (Udinese)", "Basic (Venezia)",
      "Jones C. (Inter)", "Sierro (Parma)", "Traorè Hj. (Genoa)",
      "Frendrup (Genoa)", "Volpato (Sassuolo)", "Fagioli (Fiorentina)",
      "Mkhitaryan (Inter)", "Almqvist (Parma)", "Thorstvedt (Sassuolo)",
      "Winks (Cagliari)", "Rowe (Atalanta)", "Monteiro J. (Lecce)",
      "Busio (Venezia)", "Locatelli (Juventus)", "De Roon (Roma)",
      "Odgaard (Bologna)", "Fadera (Cagliari)", "Gineitis (Torino)",
      "Casadei (Torino)", "Brescianini (Fiorentina)", "Oulai (Fiorentina)",
      "Luis Henrique (Inter)"
    ],
    // X = SOLO IN CAMPO (10 nov 2026, il proprietario): fuori dall'asta per la quotazione bassa (da 5 in giù), ma giocano nella giornata
    // con la loro squadra, con faccia e numero. Il mazzo dell'asta pesca solo da A, B e C
    X: [
      "Ndour (Fiorentina)", "Rodriguez Je. (Como)", "Pasalic (Atalanta)",
      "Fazzini (Cagliari)", "Pellegrini Lo. (Roma)", "Thuram K. (Juventus)",
      "Bernabe (Parma)", "Kone I. (Sassuolo)"
    ]
  },

  // ---------- ATTACCANTI ----------
  A: {
    A: [
      "Malen (Roma)", "Thuram (Inter)", "Martinez L. (Inter)",
      "Douvikas (Como)", "Krstovic (Atalanta)", "Esposito F.P. (Inter)",
      "Soule (Roma)", "Varela G. (Monza)", "Noslin (Lazio)",
      "Woltemade (Juventus)"
    ],
    B: [
      "Hojlund (Napoli)", "Adams C. (Torino)", "Osmajic (Genoa)",
      "Ghedjemis (Frosinone)", "Esposito Se. (Sassuolo)", "Maldini (Cagliari)",
      "Ramos G. (Milan)", "Simeone (Torino)", "Kvernadze (Frosinone)",
      "Dybala (Roma)", "Pellegrino M. (Fiorentina)", "Raimondo (Frosinone)",
      "De Ketelaere (Atalanta)", "Robinson J. (Monza)", "Castro S. (Roma)",
      "Pinamonti (Lazio)", "Kolo Muani (Juventus)", "Lauriente (Sassuolo)",
      "Lang (Napoli)", "Romero D. (Parma)", "Berardi (Sassuolo)",
      "Lontani (Parma)", "Mota (Monza)", "Kean (Como)",
      "Mendy P. (Cagliari)", "Bonny (Inter)", "Diao (Como)"
    ],
    C: [
      "Bobcek (Frosinone)", "Davis K. (Udinese)", "Scamacca (Atalanta)",
      "Yildiz (Juventus)", "Adams A. (Venezia)", "N'Dri (Lecce)",
      "Kulenovic (Torino)", "Raspadori (Atalanta)", "Nzola (Cagliari)",
      "Bowie (Sassuolo)", "Boga (Juventus)", "Beto (Fiorentina)",
      "Birligea (Frosinone)", "Piccoli (Bologna)", "Fatah (Lecce)",
      "Zeballos (Monza)", "Yeboah J. (Venezia)", "Dovbyk (Bologna)",
      "Santos A. (Napoli)", "Elphege (Parma)", "Toure E. (Parma)",
      "Geubbels (Lecce)"
    ],
    // X = SOLO IN CAMPO (10 nov 2026, il proprietario): fuori dall'asta per la quotazione bassa (da 5 in giù), ma giocano nella giornata
    // con la loro squadra, con faccia e numero. Il mazzo dell'asta pesca solo da A, B e C
    X: [
      "Colombo (Genoa)", "Kevin Carlos (Cagliari)", "Giovane (Napoli)",
      "Vitinha O. (Genoa)", "Gnonto (Fiorentina)", "Stulic (Lecce)",
      "Cutrone (Monza)", "Rrahmani Al. (Venezia)", "Ngonge (Monza)",
      "Camarda (Milan)", "Sulemana K. (Atalanta)"
    ]
  }
};
