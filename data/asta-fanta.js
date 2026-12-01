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
  // 1 dic 2026: quotazioni del listone di oggi; chi scende sotto la soglia passa nel gruppo X, chi risale torna all'asta; fasce rifatte (stesse dimensioni di A e B)
  // 10 nov 2026: le fasce rifatte sulle quotazioni di oggi (A i più quotati, poi B, poi C: stesse dimensioni di prima, i 10 nuovi aggiunti dove cadono)
  // ---------- PORTIERI ----------
  P: {
    A: [
      "Mandas (Lazio)", "Svilar (Roma)", "Butez (Como)",
      "Maignan (Milan)", "Skorupski (Bologna)", "Caprile (Cagliari)"
    ],
    B: [
      "Vicario (Juventus)", "Milinkovic-Savic V. (Napoli)", "Palmisani (Frosinone)",
      "Carnesecchi (Atalanta)", "Bijlow (Genoa)", "Stankovic F. (Venezia)",
      "Perri (Torino)", "Martinez Jo. (Inter)", "Meret (Napoli)",
      "Daffara (Parma)"
    ],
    C: [
      "Gollini (Roma)", "Okoye (Udinese)", "Provedel (Inter)",
      "De Gea (Fiorentina)", "Falcone (Lecce)", "Tornqvist (Monza)",
      "Corvi (Parma)", "Muric (Sassuolo)", "Thiam (Monza)"
    ]
  },

  // ---------- DIFENSORI ----------
  D: {
    A: [
      "Dimarco (Inter)", "Ramon (Como)", "Wesley (Roma)",
      "Bremer (Juventus)", "Carlos Augusto (Inter)", "Hermoso (Roma)",
      "Miranda J. (Bologna)", "Gila (Milan)", "Tavares N. (Lazio)",
      "Kaiki (Como)", "Jimenez A. (Fiorentina)", "Hainaut (Venezia)",
      "Balerdi (Roma)", "Molina N. (Roma)", "Kamara H. (Udinese)",
      "Bisseck (Inter)", "Mangas (Monza)", "Belghali (Torino)"
    ],
    B: [
      "N'Dicka (Roma)", "Oyono A. (Frosinone)", "Rrahmani (Napoli)",
      "Tiago Gabriel (Lecce)", "Casale (Bologna)", "Couto (Como)",
      "Bastoni (Inter)", "Bracaglia (Frosinone)", "Mancini (Roma)",
      "Akanji (Inter)", "Goglichidze (Monza)", "Provstgaard (Lazio)",
      "Theate (Bologna)", "Lulli (Roma)", "Di Lorenzo (Napoli)",
      "Pavlovic (Milan)", "Doig (Sassuolo)", "Floriani Mussolini (Lazio)",
      "Abankwah (Udinese)", "Ghilardi (Roma)", "Comuzzo (Torino)",
      "Kalulu (Juventus)", "Coco (Torino)", "Gatti (Juventus)",
      "Zortea (Bologna)", "Alaba (Udinese)", "Birindelli (Monza)",
      "Chalobah T. (Como)", "Ehizibue (Genoa)", "Kempf (Como)",
      "Kouadio (Monza)", "Ostigard (Genoa)", "Pedraza (Lazio)",
      "Solet (Udinese)", "De Winter (Milan)", "Doekhi (Lazio)",
      "Ismajli (Torino)", "Terzic (Frosinone)", "Tomori (Milan)",
      "Calvani (Frosinone)", "Gallo (Lecce)"
    ],
    C: [
      "Leysen F. (Sassuolo)", "Spence (Inter)", "Valeri (Parma)",
      "Valle (Como)", "Veiga D. (Lecce)", "Spinazzola (Napoli)",
      "Cabal (Juventus)", "Monterisi (Frosinone)", "Scalvini (Atalanta)",
      "Ze Pedro (Cagliari)", "Celik (Juventus)", "Stones (Inter)",
      "Sutalo J. (Lazio)", "Vasquez (Genoa)", "Bellanova (Atalanta)",
      "Favasuli (Napoli)", "Olivera (Napoli)", "Joao Mario (Fiorentina)",
      "Leite (Lazio)", "Darmian (Bologna)", "Delprato (Parma)",
      "Kolasinac (Atalanta)", "Lucumi (Juventus)", "Marin R. (Napoli)",
      "Mazzocchi (Venezia)", "Mina (Cagliari)", "Cambiaso (Juventus)",
      "Cinquegrano (Sassuolo)", "Fortini (Torino)", "Obert (Cagliari)",
      "Valdepenas (Fiorentina)", "Vojvoda (Udinese)", "Zappacosta (Atalanta)",
      "Beukema (Napoli)", "Comert (Torino)", "Palma (Udinese)"
    ],
    // X = SOLO IN CAMPO (10 nov 2026, il proprietario): fuori dall'asta per la quotazione bassa (da 4 in giù), ma giocano nella giornata
    // con la loro squadra, con faccia e numero. Il mazzo dell'asta pesca solo da A, B e C
    X: [
      "Diego Carlos (Parma)", "Dodo (Fiorentina)", "Dragusin (Fiorentina)",
      "Juan Jesus (Venezia)", "Siebert (Lecce)", "Bartesaghi (Milan)",
      "Bernasconi (Atalanta)", "Holm (Bologna)", "Idzes (Sassuolo)",
      "Estupinan (Milan)", "Badiashile (Napoli)", "Heggem (Bologna)",
      "Gabbia (Milan)", "Kristensen T. (Atalanta)", "Pavard (Inter)",
      "Rensch (Roma)", "Buongiorno (Napoli)", "Hien (Atalanta)",
      "Marusic (Lazio)", "Vitik (Bologna)", "Kossounou (Atalanta)"
    ]
  },

  // ---------- CENTROCAMPISTI ----------
  C: {
    A: [
      "Rabiot (Milan)", "Paz N. (Como)", "Pulisic (Milan)",
      "Mora (Roma)", "Calhanoglu (Inter)", "De Bruyne (Napoli)",
      "Zaccagni (Lazio)", "Isaksen (Lazio)", "Baturina (Como)",
      "Calo (Frosinone)", "McTominay (Napoli)", "Moreira (Milan)",
      "Orsolini (Bologna)", "Schmid (Frosinone)", "Mastantuono (Fiorentina)",
      "Barella (Inter)"
    ],
    B: [
      "Taylor K. (Lazio)", "Frattesi (Lazio)", "Zielinski (Inter)",
      "Bernardeschi (Bologna)", "Ekkelenkamp (Udinese)", "Politano (Napoli)",
      "Da Cunha (Como)", "Diouf (Inter)", "Messias (Genoa)",
      "Pobega (Bologna)", "Kone M. (Roma)", "Zalewski (Atalanta)",
      "Sucic P. (Inter)", "Zhegrova (Juventus)", "Cristante (Roma)",
      "Njie (Fiorentina)", "Coulibaly L. (Lecce)", "Koopmeiners (Juventus)",
      "Cissè A. (Milan)", "Zaniolo (Udinese)", "Alajbegovic (Juventus)",
      "Cambiaghi (Bologna)", "Conceicao (Juventus)", "Pisilli (Roma)",
      "Mandragora (Torino)", "Modric (Milan)", "Matic (Sassuolo)",
      "Masini (Frosinone)", "Adzic (Sassuolo)", "Baldanzi (Genoa)",
      "Dele-Bashiru (Lazio)", "Lobotka (Napoli)", "Mbangula (Bologna)",
      "McKennie (Juventus)", "Romano (Cagliari)", "Adopo (Cagliari)",
      "Belahyane (Lazio)"
    ],
    C: [
      "Ellertsson (Genoa)", "Gilmour (Napoli)", "Liberali (Como)",
      "Elmas (Atalanta)", "Caqueret (Como)", "Gonzalez N. (Juventus)",
      "Bakola (Sassuolo)", "Cancellieri (Lazio)", "Goncalves P. (Fiorentina)",
      "Hutchinson (Milan)", "Kessie (Atalanta)", "Fabbian (Parma)",
      "Samardzic (Atalanta)", "El Shaarawy (Genoa)", "Vergara (Napoli)",
      "Ferguson (Bologna)", "Fitz-Jim (Torino)", "Vlasic (Torino)",
      "Cacciamani (Torino)", "Chukwueze (Milan)", "Ederson D.S. (Atalanta)",
      "Gaetano (Atalanta)", "Gudmundsson A. (Lazio)", "Perrone (Como)",
      "Saelemaekers (Milan)", "Akinsanmiro (Monza)", "Braganca (Torino)",
      "Karlstrom (Udinese)", "Atta (Fiorentina)", "Cichella (Frosinone)",
      "Colpani (Monza)", "Douglas Luiz (Juventus)", "Perez K. (Venezia)",
      "Zambo Anguissa (Napoli)", "Frendrup (Genoa)", "Milla (Como)",
      "Musah (Milan)", "Piotrowski (Udinese)", "Volpato (Sassuolo)",
      "Basic (Venezia)", "Fagioli (Fiorentina)", "Jones C. (Inter)",
      "Thorstvedt (Sassuolo)", "Mkhitaryan (Inter)", "Winks (Cagliari)",
      "Rowe (Atalanta)", "Almqvist (Parma)", "Sierro (Parma)",
      "Monteiro J. (Lecce)", "Ndour (Fiorentina)", "Busio (Venezia)",
      "Locatelli (Juventus)", "De Roon (Roma)", "Odgaard (Bologna)",
      "Fadera (Cagliari)", "Zerbin (Frosinone)", "Gineitis (Torino)"
    ],
    // X = SOLO IN CAMPO (10 nov 2026, il proprietario): fuori dall'asta per la quotazione bassa (da 5 in giù), ma giocano nella giornata
    // con la loro squadra, con faccia e numero. Il mazzo dell'asta pesca solo da A, B e C
    X: [
      "Rodriguez Je. (Como)", "Pasalic (Atalanta)", "Fazzini (Cagliari)",
      "Casadei (Torino)", "Pellegrini Lo. (Roma)", "Thuram K. (Juventus)",
      "Bernabe (Parma)", "Kone I. (Sassuolo)"
    ]
  },

  // ---------- ATTACCANTI ----------
  A: {
    A: [
      "Malen (Roma)", "Thuram (Inter)", "Martinez L. (Inter)",
      "Douvikas (Como)", "Krstovic (Atalanta)", "Esposito F.P. (Inter)",
      "Soule (Roma)", "Varela G. (Monza)", "Hojlund (Napoli)",
      "Noslin (Lazio)"
    ],
    B: [
      "Woltemade (Juventus)", "Adams C. (Torino)", "Esposito Se. (Sassuolo)",
      "Ramos G. (Milan)", "Osmajic (Genoa)", "Simeone (Torino)",
      "Ghedjemis (Frosinone)", "Kvernadze (Frosinone)", "Maldini (Cagliari)",
      "Dybala (Roma)", "Raimondo (Frosinone)", "De Ketelaere (Atalanta)",
      "Kolo Muani (Juventus)", "Castro S. (Roma)", "Pinamonti (Lazio)",
      "Robinson J. (Monza)", "Lauriente (Sassuolo)", "Pellegrino M. (Fiorentina)",
      "Romero D. (Parma)", "Berardi (Sassuolo)", "Kean (Como)",
      "Lontani (Parma)", "Mendy P. (Cagliari)", "Lang (Napoli)",
      "Mota (Monza)", "Davis K. (Udinese)", "Scamacca (Atalanta)"
    ],
    C: [
      "Yildiz (Juventus)", "Adams A. (Venezia)", "Bonny (Inter)",
      "Diao (Como)", "Kulenovic (Torino)", "Raspadori (Atalanta)",
      "N'Dri (Lecce)", "Nzola (Cagliari)", "Bowie (Sassuolo)",
      "Beto (Fiorentina)", "Birligea (Frosinone)", "Fatah (Lecce)",
      "Bobcek (Frosinone)", "Dovbyk (Bologna)", "Piccoli (Bologna)",
      "Boga (Juventus)", "Zeballos (Monza)", "Santos A. (Napoli)",
      "Yeboah J. (Venezia)", "Elphege (Parma)", "Toure E. (Parma)",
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
