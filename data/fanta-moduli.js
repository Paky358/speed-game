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
   Formato: "Squadra": ["modulo", difensori, centrocampisti, attaccanti, [centrocampisti che giocano davanti], [difensori esterni a tutta fascia],
     [centrocampisti esterni a tutta fascia]]
   (più 1 portiere: 11)
   - 🧩 (21 dic 2026, il proprietario: «al fantacalcio giocano in attacco a volte anche i centrocampisti, o a volte i difensori giocano a
     centrocampo… Dimarco oltre a essere listato difensore è listato anche esterno»; sulla forza: «Contali in attacco») moduli, numeri ed elenchi
     dalla «Guida all'Asta» di Fantalab (20 dic 2026, ruoli Classic), posto per posto come nelle sue formazioni. L'undici più forte si sceglie
     per posti: davanti gli attaccanti e i centrocampisti dell'elenco «davanti»; sulle fasce (difesa a tre) solo gli esterni degli elenchi;
     in mezzo gli altri centrocampisti; dietro i difensori. ATTACCO = chi gioca davanti, CENTROCAMPO = chi sta in mezzo e sulle fasce,
     DIFESA = il portiere e i difensori centrali (con la difesa a quattro tutti e quattro).
   Per aggiornarli: chiedere a Claude "aggiorna i moduli" (insieme alle quotazioni).
   ========================================================= */
window.SG_FANTA_MODULI = {
  aggiornati: "21 dicembre 2026 (Fantalab, Guida all'Asta del 20 dic)",
  squadre: {
    "Atalanta": ["4-2-3-1", 4, 4, 2, ["Zalewski", "Elmas"]],
    "Bologna": ["3-4-3", 5, 5, 0, ["Cambiaghi", "Odgaard", "Orsolini"], ["Miranda J.", "Zortea"]],   // (Fantalab: nessun attaccante, Cambiaghi, Odgaard e Orsolini davanti: in attacco contano loro, 21 dic 2026)
    "Cagliari": ["4-3-3", 4, 4, 2, ["Adopo"]],
    "Como": ["4-2-3-1", 4, 4, 2, ["Baturina", "Paz N."]],
    "Fiorentina": ["4-3-3", 4, 5, 1, ["Njie", "Mastantuono"]],
    "Frosinone": ["4-2-3-1", 4, 3, 3, ["Schmid"]],
    "Genoa": ["3-4-2-1", 4, 5, 1, ["Messias", "Baldanzi"], ["Ehizibue"], ["Ellertsson"]],
    "Inter": ["3-5-2", 4, 4, 2, [], ["Dimarco"], ["Diouf"]],
    "Juventus": ["4-2-3-1", 4, 4, 2, ["McKennie", "Conceicao"]],
    "Lazio": ["4-3-3", 4, 5, 1, ["Zaccagni", "Isaksen"]],
    "Lecce": ["4-3-3", 4, 4, 2, ["Monteiro J."]],
    "Milan": ["3-4-2-1", 3, 6, 1, ["Rabiot", "Pulisic"], [], ["Moreira", "Hutchinson"]],
    "Monza": ["3-4-2-1", 5, 2, 3, [], ["Mangas", "Birindelli"]],
    "Napoli": ["4-3-3", 4, 4, 2, ["Politano"]],
    "Parma": ["3-5-2", 5, 3, 2, [], ["Valeri", "Britschgi"]],
    "Roma": ["3-4-2-1", 5, 2, 3, [], ["Wesley", "Molina N."]],
    "Sassuolo": ["4-3-3", 4, 3, 3],
    "Torino": ["3-4-1-2", 4, 4, 2, ["Vlasic"], ["Belghali"], ["Cacciamani"]],
    "Udinese": ["3-4-2-1", 5, 4, 1, ["Ekkelenkamp", "Zaniolo"], ["Kamara H.", "Vojvoda"]],
    "Venezia": ["3-5-2", 5, 3, 2, [], ["Haps", "Hainaut"]]
  }
};
