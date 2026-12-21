/* =========================================================
   DATI — il MODULO di ogni squadra per la Mini Asta Fantacalcio (11 nov 2026, deciso dal proprietario)
   Il proprietario: «ogni squadra ha il suo modulo… l'Inter gioca con due attaccanti, non ha senso mettergli tre attaccanti»;
   «io terrei la formazione più forte, il 3-5-2 con la formazione più forte possibile… con Lautaro e Thuram. E si prende
   l'overall di quella».
   - Il modulo è quello delle probabili formazioni e dell'ultima giornata prima della sosta di novembre (Fantacalcio.it,
     Fantamaster, Pazzidifanta; dove non erano d'accordo, quello di Fantacalcio.it o il più recente).
   - I numeri sono quanti difensori, centrocampisti e attaccanti ci sono negli 11 titolari CON I RUOLI DEL FANTACALCIO di
     Fantacalcio.it (gli esterni a tutta fascia spesso sono D, le ali e i trequartisti spesso C): così si sceglie la formazione
     più forte (i migliori per overall di ogni ruolo, anche se infortunati) e la si mette in campo al posto giusto.
     Almeno un attaccante (due nei moduli a due punte).
   - In campo ci sono i titolari (la formazione più forte) al loro posto. L'ultimo elenco (dove c'è) dice quali centrocampisti del
     fantacalcio giocano davanti, sulle fasce o da trequartisti (es. Pulisic e Moreira ai lati di Ramos nel Milan): vanno nei posti
     d'attacco, gli altri centrocampisti in mezzo (11 nov 2026, il proprietario: «il Milan con il 4-3-3, chi sta a destra e a sinistra?»).
     Addai (Como) gioca davanti ma non è nei nostri dati: al suo posto un altro centrocampista titolare. Odgaard (Bologna) è entrato il 1 dic 2026:
     non è tra i più forti, ma se è di qualcuno gioca davanti (ordineRuolo in js/games/asta.js usa questo elenco anche per i vostri che non sono titolari).
   - Con la difesa a tre, l'ultimo elenco dice quali difensori del fantacalcio sono gli esterni a tutta fascia (es. Dimarco nell'Inter):
     vanno sulle fasce, mai in mezzo alla difesa.
   Formato: "Squadra": ["modulo", difensori, centrocampisti, attaccanti, [centrocampisti che giocano davanti], [esterni a tutta fascia]]
   (più 1 portiere: 11)
   Per aggiornarli: chiedere a Claude "aggiorna i moduli" (insieme alle quotazioni).
   ========================================================= */
window.SG_FANTA_MODULI = {
  aggiornati: "21 dicembre 2026 (Fantalab, Guida all'Asta del 20 dic)",
  squadre: {
    "Atalanta": ["4-2-3-1", 4, 4, 2, ["Zalewski", "Elmas"]],
    "Bologna": ["3-4-3", 5, 4, 1, ["Orsolini", "Cambiaghi", "Odgaard"], ["Zortea", "Miranda J."]],   // (21 dic 2026: Fantalab 3-4-3 con Cambiaghi, Odgaard e Orsolini davanti, tutti centrocampisti: 5-5-0; da noi resta almeno un attaccante, la regola: 5-4-1, la punta al centro e due centrocampisti ai lati)
    "Cagliari": ["4-3-3", 4, 4, 2],
    "Como": ["4-2-3-1", 4, 4, 2, ["Paz N.", "Baturina"]],
    "Fiorentina": ["4-3-3", 4, 5, 1, ["Mastantuono", "Njie"]],
    "Frosinone": ["4-2-3-1", 4, 3, 3, ["Schmid"]],
    "Genoa": ["3-4-2-1", 4, 5, 1, ["Messias", "Baldanzi"], ["Ehizibue"]],
    "Inter": ["3-5-2", 4, 4, 2, [], ["Dimarco"]],
    "Juventus": ["4-2-3-1", 4, 4, 2, ["Conceicao", "McKennie"]],
    "Lazio": ["4-3-3", 4, 5, 1, ["Isaksen", "Zaccagni"]],
    "Lecce": ["4-3-3", 4, 4, 2],
    "Milan": ["3-4-2-1", 3, 6, 1, ["Pulisic", "Moreira"]],
    "Monza": ["3-4-2-1", 5, 2, 3, [], ["Mangas", "Birindelli"]],
    "Napoli": ["4-3-3", 4, 4, 2, ["Politano"]],
    "Parma": ["3-5-2", 5, 3, 2, [], ["Britschgi", "Valeri"]],
    "Roma": ["3-4-2-1", 5, 2, 3, [], ["Wesley", "Molina N."]],
    "Sassuolo": ["4-3-3", 4, 3, 3],
    "Torino": ["3-4-1-2", 4, 4, 2, ["Vlasic"], ["Belghali"]],
    "Udinese": ["3-4-2-1", 5, 4, 1, ["Zaniolo", "Ekkelenkamp"], ["Kamara H.", "Vojvoda"]],
    "Venezia": ["3-5-2", 5, 3, 2, [], ["Hainaut", "Mazzocchi"]]
  }
};
