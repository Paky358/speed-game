/* =========================================================
   DATI — le 20 squadre di Serie A per «⚽ La giornata dopo l'asta» (Asta Fantacalcio)
   gf / gs = gol fatti e subiti a partita nella stagione 2025/26 (le neopromosse Venezia, Monza e Frosinone: un po' sotto la media);
   rigori = i rigoristi di quest'anno in ordine, punizioni = chi batte le punizioni, angoli = chi batte i calci d'angolo (22 ott 2026:
   Fantacalcio.it confrontato con altri siti di fantacalcio della stagione 2026/27 e con chi ha davvero battuto nelle prime giornate;
   solo calciatori che giocano davvero in quella squadra quest'anno; 2 nov 2026, col proprietario: al posto di chi non è all'asta
   Gallo al Lecce, Messias agli angoli del Genoa, tolti Ilic, Neres, Basic e Perez K.),
   21 dic 2026, il proprietario: «su Fantalab invece sono tutte aggiornate le cose»: rigori, punizioni e angoli come li dà Fantalab, nel suo
   ordine, saltando chi nel gioco non c'è (Pessina, Rovella, Cataldi, Ilic, Neres, Nicolussi Caviglia, Mitaj, Berisha M., Ciurria); il Monza
   resta com'era: senza Pessina non avrebbe un rigorista all'asta),
   ognuno con [nome, rigori segnati, rigori tirati] l'anno scorso (per la sua percentuale).
   Per aggiornarli: chiedere a Claude "aggiorna le statistiche" (insieme alle quotazioni).
   ========================================================= */
window.SG_FANTA_SQUADRE = {
  aggiornate: "22 ottobre 2026; tiratori 21 dicembre 2026 (Fantalab)",
  media: { gf: 1.22, gs: 1.18 },
  squadre: {
    "Atalanta": { gf: 1.29, gs: 0.95, rigori: [["Kessiè",0,0],["Scamacca",2,2],["Samardzic",0,0]], punizioni: ["De Ketelaere","Krstovic"], angoli: ["Zalewski","Elmas","Gaetano"] },
    "Bologna": { gf: 1.16, gs: 1.21, rigori: [["Orsolini",4,6],["Dovbyk",0,0],["Bernardeschi",1,1]], punizioni: ["Orsolini","Bernardeschi"], angoli: ["Orsolini","Bernardeschi","Ferguson"] },
    "Cagliari": { gf: 0.97, gs: 1.39, rigori: [["Maldini",0,0],["Fazzini",0,0],["Deiola",0,0]], punizioni: ["Fazzini","Maldini"], angoli: ["Fazzini","Obert","Maldini"] },
    "Como": { gf: 1.68, gs: 0.76, rigori: [["Da Cunha",4,4],["Douvikas",1,1],["Baturina",0,0]], punizioni: ["Paz N.","Milla"], angoli: ["Paz N.","Milla","Da Cunha"] },
    "Fiorentina": { gf: 1.13, gs: 1.32, rigori: [["Mastantuono",0,0],["Pellegrino M.",1,1],["Goncalves P.",0,0]], punizioni: ["Mastantuono","Fagioli"], angoli: ["Fagioli","Mastantuono","Goncalves P."] },
    "Frosinone": { gf: 0.95, gs: 1.45, rigori: [["Schmid",0,0],["Calò",0,0],["Bobcek",0,0]], punizioni: ["Calò","Ghedjemis"], angoli: ["Calò","Kvernadze","Ghedjemis"] },
    "Genoa": { gf: 1.05, gs: 1.34, rigori: [["Colombo",1,2],["Ostigard",0,0],["Vitinha O.",0,0]], punizioni: ["Baldanzi","Messias"], angoli: ["Baldanzi","Messias"] },
    "Inter": { gf: 2.24, gs: 0.92, rigori: [["Calhanoglu",4,5],["Zielinski",1,1],["Martinez L.",0,0]], punizioni: ["Dimarco","Calhanoglu"], angoli: ["Calhanoglu","Dimarco","Zielinski"] },
    "Juventus": { gf: 1.58, gs: 0.89, rigori: [["Yildiz",1,2],["Kolo Muani",0,0],["Woltemade",0,0]], punizioni: ["Yildiz","Douglas Luiz"], angoli: ["Yildiz","Cambiaso","Locatelli"] },
    "Lazio": { gf: 1.03, gs: 1.05, rigori: [["Zaccagni",0,1],["Taylor K.",0,0],["Pinamonti",0,1]], punizioni: ["Zaccagni"], angoli: ["Zaccagni","Taylor K."] },
    "Lecce": { gf: 0.76, gs: 1.32, rigori: [["Geubbels",0,0],["Stulic",1,1],["Pierotti",0,0]], punizioni: ["Gallo"], angoli: ["Gallo"] },
    "Milan": { gf: 1.39, gs: 0.92, rigori: [["Pulisic",0,1],["Ramos G.",0,0],["Modric",0,0]], punizioni: ["Modric","Pulisic"], angoli: ["Modric","Pulisic","Bartesaghi"] },
    "Monza": { gf: 0.95, gs: 1.45, rigori: [["Varela G.",0,0],["Cutrone",0,0],["Ngonge",0,0]], punizioni: ["Colpani","Ngonge","Zeballos"], angoli: ["Birindelli","Forson O.","Colpani"] },
    "Napoli": { gf: 1.58, gs: 0.95, rigori: [["De Bruyne",3,3],["Hojlund",1,1],["Politano",0,0]], punizioni: ["De Bruyne","Politano"], angoli: ["De Bruyne","Politano"] },
    "Parma": { gf: 0.68, gs: 1.21, rigori: [["Bernabè",0,0],["Valeri",0,0],["Sierro",0,0]], punizioni: ["Bernabè"], angoli: ["Bernabè","Valeri"] },
    "Roma": { gf: 1.53, gs: 0.82, rigori: [["Malen",3,4],["Dybala",0,1],["Soulè",0,0]], punizioni: ["Dybala","Soulè"], angoli: ["Dybala","Soulè","Wesley"] },
    "Sassuolo": { gf: 1.24, gs: 1.32, rigori: [["Berardi",2,3],["Esposito Se.",1,1],["Laurientè",0,0]], punizioni: ["Berardi","Laurientè"], angoli: ["Berardi","Laurientè","Doig"] },
    "Torino": { gf: 1.13, gs: 1.66, rigori: [["Vlasic",5,5],["Kulenovic",0,0],["Mandragora",1,1]], punizioni: ["Vlasic","Mandragora"], angoli: ["Vlasic","Fitz-Jim","Mandragora"] },
    "Udinese": { gf: 1.16, gs: 1.26, rigori: [["Davis K.",4,4],["Zaniolo",0,0],["Ekkelenkamp",0,0]], punizioni: ["Zaniolo","Ekkelenkamp"], angoli: ["Kamara H.","Ekkelenkamp","Vojvoda"] },
    "Venezia": { gf: 0.95, gs: 1.45, rigori: [["Busio",0,0],["Adams A.",0,0],["Yeboah J.",0,0]], punizioni: ["Busio","Basic"], angoli: ["Busio","Perez K.","Basic"] }
  }
};
