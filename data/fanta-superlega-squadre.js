/* =========================================================
   DATI — le 31 squadre STRANIERE del modo nuovo della Mini Asta (il gruppo di 41 squadre forti d'Europa, stagione 2026-27):
   stemma, prima maglia, seconda maglia, sigla di 3 lettere e nome corto. 29 dicembre 2026.
   ⚠️ NON è collegato al gioco: nessuno lo carica. Serve alla chat che mette insieme i dati (data/fanta-superlega-2026.js) e a quella che
   costruisce il modo: le tabelle di `squadre20` hanno la STESSA forma di quelle delle stagioni passate (data/fanta-2017.js), si copiano così.
   Le 10 italiane (Inter, Napoli, Milan, Juventus, Roma, Lazio, Atalanta, Como, Bologna, Frosinone) non ci sono: hanno già tutto nel gioco.
   Le prime 22 più le 9 aggiunte la sera del 29 dic (Brighton, Leeds, Paris FC, Rennes, Betis, Siviglia, Real Sociedad, Friburgo, Augusta).

   • Gli stemmi: carte/asta-stemmi/<Squadra>.webp (lato lungo 192 px, il filo chiaro intorno, 6-17 KB: come quelli di Serie A).
     Da dove vengono: docs/giochi/astafanta-stemmi-fonti.tsv (solo Wikipedia/Wikimedia, scaricati il 29 dic 2026).
   • Le maglie: i colori e il disegno delle divise 2026-27 come li mostra Wikipedia in inglese (riquadro delle divise di ogni squadra, letto
     il 29 dic 2026), ricontrollati squadra per squadra su altre pagine pubbliche (sito del club, Footy Headlines…: D:\SG-superlega\stemmi-raccolta)
     e, per i casi dubbi, guardando le foto; nella forma di js/asta-maglie.js (b, r, man, col, pol, pip, trama…), più le chiavi nuove aggiunte lì:
     palo (fasce dritte dall'alto in basso), diag (la diagonale del Monaco), sfuma (la maglia che sfuma), retro (cosa cambia da dietro),
     trama "diag" (strisce spezzate in diagonale), oriz anche di più colori.
   • La SECONDA maglia è quella da mettere a chi gioca in trasferta quando le due prime maglie si confondono (`coloriVicini` del gioco).
     Di solito è la seconda divisa vera; è la TERZA vera (`quale2`) quando la seconda vera si confonde proprio con le squadre con cui serve
     (Chelsea nera contro Inter e Atalanta nerazzurre; Newcastle blu notte e Aston Villa nera contro la Juventus; Monaco vinaccia contro le
     squadre rosse; Barcellona nera contro le nerazzurre; Atlético e Athletic nere contro Milan e Leverkusen rossonere; Real Sociedad nera
     contro le nerazzurre). Il Betis in trasferta è in bianco coi bordi verdi (`quale2` = "bianca"): nessuna delle sue due divise andava bene. Le divise vere non scelte stanno in `maglie3` (non servono al gioco: sono lì se il proprietario le preferisce).
   Decisioni e dubbi: docs/giochi/astafanta-superlega-stemmi.md
   ========================================================= */
window.SG_FANTA_SUPERLEGA_SQUADRE = {
  aggiornate: "29 dicembre 2026",
  // i nomi sono ESATTAMENTE quelli che usa il gioco (anche nei nomi dei file degli stemmi)
  ordine: ["Man City", "Liverpool", "Arsenal", "Chelsea", "Man United", "Tottenham", "Newcastle", "Aston Villa", "Brighton", "Leeds",
    "PSG", "Marsiglia", "Monaco", "Lione", "Paris FC", "Rennes",
    "Real Madrid", "Barcellona", "Atlético Madrid", "Athletic Bilbao", "Villarreal", "Betis", "Siviglia", "Real Sociedad",
    "Bayern", "Borussia Dortmund", "Bayer Leverkusen", "Lipsia", "Eintracht Francoforte", "Friburgo", "Augusta"],
  LEGHE: {
    "Man City": "Inghilterra", "Liverpool": "Inghilterra", "Arsenal": "Inghilterra", "Chelsea": "Inghilterra", "Man United": "Inghilterra", "Tottenham": "Inghilterra", "Newcastle": "Inghilterra", "Aston Villa": "Inghilterra", "Brighton": "Inghilterra", "Leeds": "Inghilterra",
    "PSG": "Francia", "Marsiglia": "Francia", "Monaco": "Francia", "Lione": "Francia", "Paris FC": "Francia", "Rennes": "Francia",
    "Real Madrid": "Spagna", "Barcellona": "Spagna", "Atlético Madrid": "Spagna", "Athletic Bilbao": "Spagna", "Villarreal": "Spagna", "Betis": "Spagna", "Siviglia": "Spagna", "Real Sociedad": "Spagna",
    "Bayern": "Germania", "Borussia Dortmund": "Germania", "Bayer Leverkusen": "Germania", "Lipsia": "Germania", "Eintracht Francoforte": "Germania", "Friburgo": "Germania", "Augusta": "Germania"
  },
  // le sigle: 3 lettere, tutte diverse tra loro e dalle italiane (INT NAP MIL JUV ROM LAZ ATA COM BOL FRO). Dove si può sono le prime tre lettere del nome,
  // come per le italiane; le due di Manchester sono CIT e UTD (MCI e MUN si confondono a colpo d'occhio); l'Athletic è BIL (ATH stava tra ATA e ATM);
  // il Lipsia è RBL come sul suo stemma (LIP stava tra LIV e LIO); il Dortmund è BVB come sul suo stemma; il Leverkusen è LEV (BAY è il Bayern);
  // il Paris FC è PFC (PAR non dice quale delle due di Parigi); la Real Sociedad è RSO (REA sarebbe il Real Madrid). Il Friburgo è FRI: somiglia a FRO (Frosinone), vedi i dubbi
  SIGLE: {
    "Man City": "CIT", "Liverpool": "LIV", "Arsenal": "ARS", "Chelsea": "CHE", "Man United": "UTD", "Tottenham": "TOT", "Newcastle": "NEW", "Aston Villa": "AST", "Brighton": "BRI", "Leeds": "LEE",
    "PSG": "PSG", "Marsiglia": "MAR", "Monaco": "MON", "Lione": "LIO", "Paris FC": "PFC", "Rennes": "REN",
    "Real Madrid": "RMA", "Barcellona": "BAR", "Atlético Madrid": "ATM", "Athletic Bilbao": "BIL", "Villarreal": "VIL", "Betis": "BET", "Siviglia": "SIV", "Real Sociedad": "RSO",
    "Bayern": "BAY", "Borussia Dortmund": "BVB", "Bayer Leverkusen": "LEV", "Lipsia": "RBL", "Eintracht Francoforte": "EIN", "Friburgo": "FRI", "Augusta": "AUG"
  },
  // [il nome corto (dove lo spazio è poco: al massimo 10 lettere), il nome intero all'italiana]
  NOMI: {
    "Man City": ["City", "Manchester City"], "Liverpool": ["Liverpool", "Liverpool"], "Arsenal": ["Arsenal", "Arsenal"], "Chelsea": ["Chelsea", "Chelsea"],
    "Man United": ["United", "Manchester United"], "Tottenham": ["Tottenham", "Tottenham"], "Newcastle": ["Newcastle", "Newcastle"], "Aston Villa": ["Villa", "Aston Villa"],
    "Brighton": ["Brighton", "Brighton"], "Leeds": ["Leeds", "Leeds United"],
    "PSG": ["PSG", "Paris Saint-Germain"], "Marsiglia": ["Marsiglia", "Olympique Marsiglia"], "Monaco": ["Monaco", "Monaco"], "Lione": ["Lione", "Olympique Lione"],
    "Paris FC": ["Paris FC", "Paris FC"], "Rennes": ["Rennes", "Rennes"],
    "Real Madrid": ["Real", "Real Madrid"], "Barcellona": ["Barcellona", "Barcellona"], "Atlético Madrid": ["Atlético", "Atlético Madrid"], "Athletic Bilbao": ["Athletic", "Athletic Bilbao"], "Villarreal": ["Villarreal", "Villarreal"],
    "Betis": ["Betis", "Real Betis"], "Siviglia": ["Siviglia", "Siviglia"], "Real Sociedad": ["Sociedad", "Real Sociedad"],
    "Bayern": ["Bayern", "Bayern Monaco"], "Borussia Dortmund": ["Dortmund", "Borussia Dortmund"], "Bayer Leverkusen": ["Leverkusen", "Bayer Leverkusen"], "Lipsia": ["Lipsia", "Lipsia"], "Eintracht Francoforte": ["Eintracht", "Eintracht Francoforte"],
    "Friburgo": ["Friburgo", "Friburgo"], "Augusta": ["Augusta", "Augusta"]
  },
  squadre20: {
    // ---------- LA PRIMA MAGLIA ----------
    // i due colori (il primo è la maglia in campo e lo sfondo del maxischermo; con `righe` il secondo è l'altra riga)
    colori: {
      "Man City": ["#7ab5e4", "#ffffff"], "Liverpool": ["#9a182e", "#f4f4f4"], "Arsenal": ["#e3102a", "#f4f4f4"], "Chelsea": ["#1f4fcf", "#d6b25e"],
      "Man United": ["#da1a26", "#f4f4f4"], "Tottenham": ["#f4f4f4", "#131f53"], "Newcastle": ["#1b1b1b", "#f4f4f4"], "Aston Villa": ["#6b1730", "#a9d0ee"],
      "Brighton": ["#1348c8", "#f4f4f4"], "Leeds": ["#f4f4f4", "#1d428a"],
      "PSG": ["#1d3a9f", "#e11b2a"], "Marsiglia": ["#f4f4f4", "#2a8fd8"], "Monaco": ["#e2001a", "#f4f4f4"], "Lione": ["#f4f4f4", "#1c3fae"],
      "Paris FC": ["#14194a", "#9fc9ee"], "Rennes": ["#e30613", "#141414"],
      "Real Madrid": ["#f4f4f4", "#173b3a"], "Barcellona": ["#1d4aa8", "#a8163f"], "Atlético Madrid": ["#d81e2c", "#f4f4f4"], "Athletic Bilbao": ["#e2231a", "#f4f4f4"], "Villarreal": ["#ffe512", "#0f1d55"],
      "Betis": ["#2f9b57", "#f4f4f4"], "Siviglia": ["#f4f4f4", "#e20000"], "Real Sociedad": ["#1c4fb3", "#f4f4f4"],
      "Bayern": ["#dc052d", "#f4f4f4"], "Borussia Dortmund": ["#fde100", "#141414"], "Bayer Leverkusen": ["#e32219", "#141414"], "Lipsia": ["#f4f4f4", "#dd0741"], "Eintracht Francoforte": ["#1b1b1b", "#d8141e"],
      "Friburgo": ["#e30613", "#f4f4f4"], "Augusta": ["#f0e6d6", "#6e1414"]
    },
    righe: { "Newcastle": 1, "Barcellona": 1, "Atlético Madrid": 1, "Athletic Bilbao": 1, "Bayer Leverkusen": 1, "Eintracht Francoforte": 1, "Betis": 1, "Real Sociedad": 1 },
    pant: {
      "Man City": "#f4f4f4", "Liverpool": "#9a182e", "Arsenal": "#f4f4f4", "Chelsea": "#1f4fcf", "Man United": "#f4f4f4", "Tottenham": "#131f53", "Newcastle": "#141414", "Aston Villa": "#a9d0ee",
      "Brighton": "#1348c8", "Leeds": "#f4f4f4",
      "PSG": "#1d3a9f", "Marsiglia": "#f4f4f4", "Monaco": "#e2001a", "Lione": "#1c3fae", "Paris FC": "#14194a", "Rennes": "#141414",
      "Real Madrid": "#f4f4f4", "Barcellona": "#0f1a4f", "Atlético Madrid": "#1c2a63", "Athletic Bilbao": "#141414", "Villarreal": "#ffe512",
      "Betis": "#f4f4f4", "Siviglia": "#f4f4f4", "Real Sociedad": "#f4f4f4",
      "Bayern": "#dc052d", "Borussia Dortmund": "#141414", "Bayer Leverkusen": "#141414", "Lipsia": "#dd0741", "Eintracht Francoforte": "#141414",
      "Friburgo": "#e30613", "Augusta": "#6e1414"
    },
    calz: {
      "Man City": "#f4f4f4", "Liverpool": "#9a182e", "Arsenal": "#e3102a", "Chelsea": "#f4f4f4", "Man United": "#141414", "Tottenham": "#f4f4f4", "Newcastle": "#141414", "Aston Villa": "#a9d0ee",
      "Brighton": "#1348c8", "Leeds": "#f4f4f4",
      "PSG": "#1d3a9f", "Marsiglia": "#f4f4f4", "Monaco": "#e2001a", "Lione": "#f4f4f4", "Paris FC": "#14194a", "Rennes": "#141414",
      "Real Madrid": "#f4f4f4", "Barcellona": "#0f1a4f", "Atlético Madrid": "#1c2a63", "Athletic Bilbao": "#141414", "Villarreal": "#ffe512",
      "Betis": "#2f9b57", "Siviglia": "#141414", "Real Sociedad": "#f4f4f4",
      "Bayern": "#f4f4f4", "Borussia Dortmund": "#fde100", "Bayer Leverkusen": "#141414", "Lipsia": "#dd0741", "Eintracht Francoforte": "#141414",
      "Friburgo": "#e30613", "Augusta": "#ede6dc"
    },
    // il disegno della maglia (js/asta-maglie.js)
    maglie: {
      "Man City": { b: "#7fb8e6", sfuma: "#eaf5fd", col: { t: "tondo", c: "#ffffff", f: "#7fb8e6" }, pol: [["#ffffff", 1.6]] },   // celeste che schiarisce fin quasi al bianco verso l'orlo, collo e polsini bianchi
      "Liverpool": { b: "#9a182e", trama: { t: "rombi", c: "#b84a5c" }, pip: "#ffffff", col: { t: "tondo", c: "#9a182e", f: "#ffffff" }, pol: [["#ffffff", 1.2]] },   // rosso scuro col disegno tono su tono, collo tondo, filetti bianchi
      "Arsenal": { b: "#e3102a", man: "#f6f4ef", pip: "#f6f4ef", col: { t: "tondo", c: "#9b1027" }, pol: [["#9b1027", 2.2]] },   // rossa con le maniche bianche, collo e polsini rosso scuro
      "Chelsea": { b: "#1f4fcf", trama: { t: "rombi", c: "#2c5cd9" }, col: { t: "polo", c: "#1f4fcf", f: "#d6b25e" }, pol: [["#d6b25e", 1]] },   // blu a due toni, colletto a polo, filetti oro
      "Man United": { b: "#da1a26", pip: "#f6f4ef", col: { t: "polo", c: "#f6f4ef", f: "#161616" }, pol: [["#f6f4ef", 1.4], ["#141414", 0.8]] },   // rossa col colletto a polo bianco e nero
      "Tottenham": { b: "#f7f7f5", palo: [["#131f53", 24.6, 27.8], ["#131f53", 72.2, 75.4]], man: "#f7f7f5", col: { t: "tondo", c: "#f7f7f5", f: "#131f53" }, pol: [["#131f53", 1.3]] },   // bianca, fianchi e filetti blu notte
      "Newcastle": { b: "#161616", r: ["#f4f4f2", 9, 6.5], palo: [["#161616", 57.4, 58.3], ["#f4f4f2", 63.4, 64], ["#f4f4f2", 66.8, 68], ["#161616", 72.2, 72.8], ["#161616", 41.7, 42.6], ["#f4f4f2", 36, 36.6], ["#f4f4f2", 32, 33.2], ["#161616", 27.2, 27.8]],
        man: "righe", retro: { palo: [["#f4f4f2", 33, 67]] }, pip: "#3fb8e8", col: { t: "tondo", c: "#161616", f: "#3fb8e8" }, pol: [["#161616", 1.7], ["#3fb8e8", 0.9]] },   // righe nere e bianche a codice a barre, maniche a righe, filetti celesti; dietro il riquadro bianco per nome e numero
      "Aston Villa": { b: "#6b1730", pip: "#a9d0ee", col: { t: "polo", c: "#a9d0ee", f: "#6b1730" }, pol: [["#a9d0ee", 2.2]] },   // bordeaux tutta intera, colletto a polo e polsini celesti
      "Brighton": { b: "#1348c8", trama: { t: "fili", c: "#e4ecff" }, col: { t: "tondo", c: "#ffffff" } },   // blu a righine bianche sottili, collo bianco
      "Leeds": { b: "#f8f8f6", oriz: [["#1d428a", 24, 12, 0.9, 6], ["#ffcd00", 30, 12, 0.9, 5]], pip: "#1d428a", col: { t: "tondo", c: "#1d428a", f: "#ffcd00" }, pol: [["#1d428a", 1.6], ["#ffcd00", 0.8]] },   // bianca a righine blu e gialle per traverso, collo e polsini blu e gialli
      "PSG": { b: "#1d3a9f", palo: [["#ffffff", 33.6, 66.4], ["#e11b2a", 38, 62]], retro: { palo: 0 }, col: { t: "v", c: "#1d3a9f", f: "#ffffff" }, pol: [["#e11b2a", 1], ["#ffffff", 0.8]] },   // blu con la banda rossa larga bordata di bianco al centro; dietro blu
      "Marsiglia": { b: "#f8f8f6", col: { t: "tondo", c: "#2a8fd8", f: "#d8b25a" }, pol: [["#2a8fd8", 1.3], ["#d8b25a", 0.8]] },   // bianca, collo e polsini azzurri e oro
      "Monaco": { b: "#e2001a", diag: "#f7f7f5", man: "#f7f7f5", retro: { diag: 0, b: "#f7f7f5" }, col: { t: "polo", c: "#e2001a", f: "#f7f7f5" }, pol: [["#e2001a", 1.8]] },   // la diagonale rossa e bianca, maniche bianche, colletto a polo e polsini rossi; dietro tutta bianca
      "Lione": { b: "#f8f8f6", man: "#1c3fae", spalla: "#1c3fae", palo: [["#d6001c", 45.8, 50], ["#1c3fae", 50, 54.2]], retro: { palo: 0 }, pip: "#d6001c", col: { t: "tondo", c: "#c9a24a" }, pol: [["#c9a24a", 1.4]] },   // bianca, maniche e spalle blu col filo rosso, la striscia rossa e blu al centro, collo e polsini oro
      "Paris FC": { b: "#14194a", spalla: "#9fc9ee", col: { t: "tondo", c: "#9fc9ee" }, pol: [["#9fc9ee", 1.6]] },   // blu notte, fasce celesti sulle spalle, collo e polsini celesti
      "Rennes": { b: "#e30613", col: { t: "tondo", c: "#141414" }, pol: [["#141414", 2.2]] },   // rossa, collo e polsini neri
      "Real Madrid": { b: "#fbfbf9", spalla: "#ea8aa6", col: { t: "tondo", c: "#173b3a" }, pol: [["#173b3a", 2]] },   // bianca, fasce rosa sulle spalle, collo tondo e polsini verde scurissimo
      "Barcellona": { b: "#1d4aa8", r: ["#a8163f", 8.6, 8.6], man: "righe", col: { t: "tondo", c: "#0f1a4f" }, pol: [["#0f1a4f", 1.8]] },   // righe blu e granata
      "Atlético Madrid": { b: "#d81e2c", r: ["#f7f7f5", 7.2, 7.2], man: "righe", retro: { r: 0, man: "#d81e2c" }, col: { t: "v", c: "#1c2a63", f: "#f7f7f5" }, pol: [["#1c2a63", 2]] },   // righe rosse e bianche larghe (la rossa al centro), collo e polsini blu scuro; dietro rossa
      "Athletic Bilbao": { b: "#e2231a", r: ["#f7f7f5", 5.4, 5.4], man: "righe", retro: { r: 0, man: "#e2231a" }, pip: "#141414", col: { t: "v", c: "#141414", f: "#e2231a" }, pol: [["#141414", 1.5]] },   // righe rosse e bianche strette, collo, polsini e filo sulle spalle neri; dietro rossa
      "Villarreal": { b: "#ffe512", palo: [["#0f1d55", 24.6, 27.4], ["#0f1d55", 72.6, 75.4]], man: "#ffe512", spalla: "#0f1d55", col: { t: "v", c: "#0f1d55" }, pol: [["#0f1d55", 1.8]] },   // gialla, collo a V, spalle, polsini e fianchi blu scuro
      "Betis": { b: "#2f9b57", r: ["#f7f7f5", 5.2, 4.2], man: "#2f9b57", retro: { r: 0, b: "#f7f7f5" }, col: { t: "polo", c: "#f7f7f5", f: "#2f9b57" }, pol: [["#f7f7f5", 1.4]] },   // righe verdi e bianche strette, maniche verdi, colletto a polo bianco; dietro bianca
      "Siviglia": { b: "#fbfbf9", pip: "#e20000", col: { t: "v", c: "#e20000", f: "#d9b45a" }, pol: [["#e20000", 1.5], ["#d9b45a", 0.6]] },   // bianca, collo a V e polsini rossi col filo oro
      "Real Sociedad": { b: "#f7f7f5", r: ["#1c4fb3", 7, 7.5], man: "#f7f7f5", retro: { r: 0 }, col: { t: "v", c: "#17357e", f: "#f7f7f5" }, pol: [["#1c4fb3", 3.2]] },   // righe bianche e blu, maniche bianche col bordo blu; dietro bianca
      "Bayern": { b: "#dc052d", trama: { t: "righine", c: "#5a0014" }, pip: "#ffffff", col: { t: "tondo", c: "#ffffff", f: "#d4af5a" }, pol: [["#d4af5a", 1.3]] },   // rossa a righe tono su tono, strisce bianche sulle spalle, polsini oro
      "Borussia Dortmund": { b: "#fde100", col: { t: "tondo", c: "#141414", f: "#ffffff" }, pol: [["#141414", 1.7], ["#ffffff", 0.6]] },   // gialla, collo e polsini neri col filo bianco
      "Bayer Leverkusen": { b: "#141414", r: ["#e32219", 9, 12], man: "#141414", spalla: "#141414", col: { t: "tondo", c: "#141414" }, pol: [["#141414", 1], ["#e32219", 4]] },   // nera con due righe rosse larghe, spalle nere, fondo manica rosso
      "Lipsia": { b: "#f8f8f6", trama: { t: "fili", c: "#ee8fa3" }, pip: "#dd0741", col: { t: "tondo", c: "#dd0741" }, pol: [["#dd0741", 1.7]] },   // bianca a righine rosse sottili, collo e polsini rossi
      "Eintracht Francoforte": { b: "#141414", palo: [["#d8141e", 26.6, 27.8], ["#d8141e", 30.2, 30.8], ["#d8141e", 33.4, 35.6], ["#d8141e", 38.6, 39.2], ["#d8141e", 42, 44.4], ["#d8141e", 47.4, 48.2], ["#d8141e", 51.8, 52.6], ["#d8141e", 55.6, 58], ["#d8141e", 60.8, 61.4], ["#d8141e", 64.4, 66.6], ["#d8141e", 69.2, 69.8], ["#d8141e", 72.2, 73.4]],
        man: "#141414", pip: "#ffffff", col: { t: "tondo", c: "#141414", f: "#d8141e" }, pol: [["#d8141e", 1.1], ["#141414", 1.3], ["#d8141e", 1.1], ["#141414", 1.3], ["#d8141e", 1.1]] },   // nera a righe rosse larghe e strette (codice a barre), maniche con le righe rosse per traverso
      "Friburgo": { b: "#e30613", palo: [["#f7f7f5", 34, 35], ["#f7f7f5", 37.6, 39.6], ["#f7f7f5", 43, 43.8], ["#f7f7f5", 46.2, 48.8], ["#f7f7f5", 52.4, 53.2], ["#f7f7f5", 56, 58.6], ["#f7f7f5", 61, 61.8], ["#f7f7f5", 64.4, 66]], retro: { palo: 0 },
        rag: 1, man: "#e30613", col: { t: "tondo", c: "#e30613", f: "#f7f7f5" } },   // rossa a righe bianche irregolari sul davanti, maniche e schiena rosse
      "Augusta": { b: "#ede6dc", trama: { t: "rombi", c: "#e2d8ca" }, col: { t: "v", c: "#7a1a1f", f: "#1f5a3c" }, pol: [["#7a1a1f", 1.3], ["#1f5a3c", 0.9]] }   // crema a effetto marmo, collo e polsini rosso scuro e verde
    },
    // il colore del numero e del nome sulla schiena (chi non c'è: bianco sulle maglie scure, quasi nero su quelle chiare, sempre col bordo)
    numero: {
      "Man City": "#1c2c5b", "Tottenham": "#131f53", "Newcastle": "#161616", "Aston Villa": "#cfe6f8", "Leeds": "#1d428a", "Marsiglia": "#1f6fc4", "Monaco": "#17171b", "Lione": "#1c3fae", "Real Madrid": "#173b3a",
      "Barcellona": "#f2c84b", "Atlético Madrid": "#ffffff", "Athletic Bilbao": "#ffffff", "Villarreal": "#0f1d55", "Betis": "#0f4a2a", "Siviglia": "#e20000", "Real Sociedad": "#14285f",
      "Lipsia": "#dd0741", "Augusta": "#6e1414"
    },

    // ---------- LA SECONDA MAGLIA (in trasferta, quando le prime si confondono) ----------
    // [la maglia, i dettagli, i pantaloncini]: la forma che la chat dei dati usa già
    colori2: {
      "Man City": ["#141414", "#e9c46a", "#141414"], "Liverpool": ["#f4f4f4", "#bf1128", "#bf1128"], "Arsenal": ["#0d1b5c", "#f2c230", "#0d1b5c"], "Chelsea": ["#f4f4f4", "#1f4fcf", "#f4f4f4"],
      "Man United": ["#1a2fd0", "#f4f4f4", "#1a2fd0"], "Tottenham": ["#111a4a", "#e0457b", "#111a4a"], "Newcastle": ["#cbc3e3", "#3a3266", "#3a3266"], "Aston Villa": ["#a9d0ee", "#6b1730", "#6b1730"],
      "Brighton": ["#f4f4f4", "#1348c8", "#f4f4f4"], "Leeds": ["#ffd500", "#14213d", "#14213d"],
      "PSG": ["#f4f4f4", "#e11b2a", "#f4f4f4"], "Marsiglia": ["#262a40", "#5fb3bf", "#262a40"], "Monaco": ["#c2efe5", "#6fbfae", "#c2efe5"], "Lione": ["#cc1438", "#7a1230", "#7a1230"],
      "Paris FC": ["#a9cdeb", "#14194a", "#a9cdeb"], "Rennes": ["#f4f4f4", "#141414", "#f4f4f4"],
      "Real Madrid": ["#162e32", "#e8e4d0", "#162e32"], "Barcellona": ["#8adbd5", "#19b6c6", "#8adbd5"], "Atlético Madrid": ["#d9d9d9", "#d2313c", "#d9d9d9"], "Athletic Bilbao": ["#5cc8f2", "#35a9dc", "#5cc8f2"], "Villarreal": ["#cfcfcf", "#1e80f0", "#cfcfcf"],
      "Betis": ["#f4f4f4", "#2f9b57", "#f4f4f4"], "Siviglia": ["#e20001", "#141414", "#e20001"], "Real Sociedad": ["#b61d2f", "#f4f4f4", "#b61d2f"],
      "Bayern": ["#f4f4f4", "#0a1a5c", "#0a1a5c"], "Borussia Dortmund": ["#151515", "#f4f4f2", "#151515"], "Bayer Leverkusen": ["#d8e6e5", "#5f8fb5", "#587185"], "Lipsia": ["#dd0741", "#0c2043", "#dd0741"], "Eintracht Francoforte": ["#f4f4f4", "#141414", "#141414"],
      "Friburgo": ["#f4f4f4", "#e30613", "#f4f4f4"], "Augusta": ["#016c76", "#d9b45a", "#016c76"]
    },
    calz2: {
      "Man City": "#e9c46a", "Liverpool": "#f4f4f4", "Arsenal": "#0d1b5c", "Chelsea": "#f4f4f4", "Man United": "#1a2fd0", "Tottenham": "#111a4a", "Newcastle": "#cbc3e3", "Aston Villa": "#6b1730",
      "Brighton": "#1348c8", "Leeds": "#ffd500",
      "PSG": "#f4f4f4", "Marsiglia": "#262a40", "Monaco": "#c2efe5", "Lione": "#cc1438", "Paris FC": "#a9cdeb", "Rennes": "#f4f4f4",
      "Real Madrid": "#162e32", "Barcellona": "#8adbd5", "Atlético Madrid": "#d9d9d9", "Athletic Bilbao": "#5cc8f2", "Villarreal": "#cfcfcf",
      "Betis": "#2f9b57", "Siviglia": "#e20001", "Real Sociedad": "#b61d2f",
      "Bayern": "#f4f4f4", "Borussia Dortmund": "#151515", "Bayer Leverkusen": "#587185", "Lipsia": "#dd0741", "Eintracht Francoforte": "#f4f4f4",
      "Friburgo": "#f4f4f4", "Augusta": "#016c76"
    },
    // quale divisa vera è: "seconda" o "terza" (per chi legge; il gioco non la usa)
    quale2: {
      "Man City": "seconda", "Liverpool": "seconda", "Arsenal": "seconda", "Chelsea": "terza", "Man United": "seconda", "Tottenham": "seconda", "Newcastle": "terza", "Aston Villa": "terza",
      "Brighton": "seconda", "Leeds": "seconda",
      "PSG": "seconda", "Marsiglia": "seconda", "Monaco": "terza", "Lione": "seconda", "Paris FC": "seconda", "Rennes": "seconda",
      "Real Madrid": "seconda", "Barcellona": "terza", "Atlético Madrid": "terza", "Athletic Bilbao": "terza", "Villarreal": "seconda",
      "Betis": "bianca", "Siviglia": "seconda", "Real Sociedad": "terza",
      "Bayern": "seconda", "Borussia Dortmund": "seconda", "Bayer Leverkusen": "seconda", "Lipsia": "seconda", "Eintracht Francoforte": "seconda",
      "Friburgo": "seconda", "Augusta": "seconda"
    },
    maglie2: {
      "Man City": { b: "#141414", trama: { t: "rombi", c: "#2c2616" }, col: { t: "tondo", c: "#141414", f: "#e9c46a" }, pol: [["#e9c46a", 1.5]] },   // nera e oro (le api di Manchester)
      "Liverpool": { b: "#f7f7f5", pip: "#bf1128", col: { t: "v", c: "#f7f7f5", f: "#bf1128" }, pol: [["#bf1128", 1.4]] },   // bianca coi filetti rossi
      "Arsenal": { b: "#0d1b5c", trama: { t: "rombi", c: "#6f6a3a" }, pip: "#f2c230", col: { t: "tondo", c: "#0d1b5c", f: "#f2c230" }, pol: [["#f2c230", 1.1], ["#d8203a", 1]] },   // blu notte col disegno giallo spento, filetti gialli e rossi
      "Chelsea": { b: "#f7f7f5", trama: { t: "fili", c: "#e2606c" }, col: { t: "tondo", c: "#f7f7f5", f: "#1f4fcf" }, pol: [["#1f4fcf", 1.7]] },   // (la terza) bianca a righine rosse sottili, polsini blu
      "Man United": { b: "#1a2fd0", pip: "#e0202e", col: { t: "v", c: "#1a2fd0", f: "#e0202e" }, pol: [["#e0202e", 1.1], ["#f6f4ef", 0.9]] },   // tutta blu reale, collo a V col bordo rosso, strisce rosse sulle spalle
      "Tottenham": { b: "#111a4a", trama: { t: "diag", c: "#e0457b", c2: "#f08a3c" }, man: "#111a4a", col: { t: "tondo", c: "#111a4a" } },   // blu notte con le strisce spezzate rosa e arancio in diagonale, maniche blu
      "Newcastle": { b: "#d3c8e6", pip: "#3a3266", col: { t: "v", c: "#d3c8e6", f: "#3a3266" }, pol: [["#3a3266", 1.3]] },   // (la terza) lilla, filetti viola scuro
      "Aston Villa": { b: "#b5d6f0", pip: "#6b1730", col: { t: "tondo", c: "#6b1730" }, pol: [["#6b1730", 1.8]] },   // (la terza) celeste, collo e polsini bordeaux
      "Brighton": { b: "#f7f7f5", trama: { t: "fili", c: "#3f6fe0" }, pip: "#1348c8", col: { t: "tondo", c: "#1348c8" } },   // bianca a righine blu sottili, collo blu
      "Leeds": { b: "#ffd500", col: { t: "v", c: "#14213d", f: "#ffffff" }, pol: [["#14213d", 1.4], ["#ffffff", 0.7]] },   // gialla, collo a V e polsini blu notte
      "PSG": { b: "#f7f7f5", palo: [["#1d2f6f", 37, 63], ["#3a2f7a", 38.6, 61.4], ["#e11b2a", 41.4, 58.6]], retro: { palo: 0 }, col: { t: "v", c: "#1d2f6f" }, pol: [["#1d2f6f", 1.8]] },   // bianca con la banda larga rossa che sfuma nel blu, collo a V e polsini blu notte; dietro bianca
      "Marsiglia": { b: "#262a40", trama: { t: "rombi", c: "#3d7884" }, retro: { trama: 0 }, col: { t: "tondo", c: "#262a40", f: "#5fb3bf" }, pol: [["#5fb3bf", 2.4]] },   // blu mare scuro col disegno azzurro (le onde vere rese coi rombi), polsini azzurri alti; dietro liscia
      "Monaco": { b: "#c2efe5", trama: { t: "fili", c: "#f6f1dc" }, retro: { trama: 0 }, col: { t: "tondo", c: "#9fdccd" }, pol: [["#9fdccd", 1.5]] },   // (la terza) verde menta a righe color panna; dietro liscia
      "Lione": { b: "#cc1438", trama: { t: "fili", c: "#b01030" }, pip: "#7a1230", col: { t: "tondo", c: "#cc1438", f: "#7a1230" }, pol: [["#7a1230", 2.4]] },   // rosso lampone a righine tono su tono, polsini alti e filo sulle spalle bordeaux
      "Paris FC": { b: "#a9cdeb", pip: "#14194a", col: { t: "polo", c: "#14194a" }, pol: [["#14194a", 2.4]] },   // celeste, colletto a polo e polsini blu notte
      "Rennes": { b: "#f8f8f6", croce: ["#141414", "#141414"], retro: { croce: 0 }, col: { t: "v", c: "#141414" }, pol: [["#141414", 2.4]] },   // bianca con la croce nera, collo a V e polsini neri; dietro tutta bianca
      "Real Madrid": { b: "#162e32", pip: "#e8e4d0", col: { t: "polo", c: "#162e32", f: "#e8e4d0" }, pol: [["#e8e4d0", 1]] },   // verde scurissimo, bordi chiari
      "Barcellona": { b: "#8adbd5", meta: ["#19b6c6", "#8adbd5"], man: ["#8adbd5", "#19b6c6"], retro: { meta: 0 }, col: { t: "v", c: "#1f3fb5" }, pol: [["#1f3fb5", 1.2]] },   // (la terza) turchese metà scura e metà chiara; dietro tutta chiara
      "Atlético Madrid": { b: "#d9d9d9", oriz: [["#d2313c", 27, 16, 1.3, 3], ["#1b2a6b", 35, 16, 1.3, 3]], col: { t: "polo", c: "#1b2a6b", f: "#d2313c" }, pol: [["#1b2a6b", 1], ["#d2313c", 0.9]] },   // (la terza) grigio chiaro a righe rosse e blu per traverso
      "Athletic Bilbao": { b: "#5cc8f2", trama: { t: "diag", c: "#e6f7ff", c2: "#e6f7ff" }, col: { t: "tondo", c: "#5cc8f2", f: "#141414" }, pol: [["#35a9dc", 1.5]] },   // (la terza) celeste con le linee bianche in diagonale
      "Villarreal": { b: "#cfcfcf", rag: 1, man: "#1e80f0", pip: "#ffe512", col: { t: "tondo", c: "#1e80f0", f: "#ffe512" }, pol: [["#cfcfcf", 1.4]] },   // grigio chiaro con le maniche azzurre, filetti gialli
      "Betis": { b: "#f4f4f4", col: { t: "tondo", c: "#2f9b57" }, pol: [["#2f9b57", 2.4]] },   // bianca coi bordi verdi, come la bianca delle italiane: la seconda vera (verde scuro) sparisce sul prato, la terza (blu e nera) si confonde con le nerazzurre
      "Siviglia": { b: "#e20001", pip: "#f4f4f2", col: { t: "polo", c: "#141414", f: "#e8d9b5" }, pol: [["#141414", 1.6], ["#e8d9b5", 0.7]] },   // rossa, colletto a polo e polsini neri, strisce bianche sulle spalle
      "Real Sociedad": { b: "#b61d2f", col: { t: "tondo", c: "#b61d2f", f: "#f4f4f2" }, pol: [["#f4f4f2", 0.9], ["#1f7a45", 0.9]] },   // (la terza) rosso cremisi, profili bianchi e verdi
      "Bayern": { b: "#f8f8f6", pip: "#0a1a5c", col: { t: "polo", c: "#0a1a5c", f: "#dc052d", f2: "#ffffff" }, pol: [["#0a1a5c", 1.1], ["#dc052d", 0.9]] },   // bianca, colletto a polo blu, bordi blu e rossi
      "Borussia Dortmund": { b: "#151515", trama: { t: "rombi", c: "#2b2b2b" }, col: { t: "polo", c: "#f4f4f2" }, pol: [["#151515", 1.2], ["#f4f4f2", 0.6]] },   // nera col disegno grigio, colletto bianco
      "Bayer Leverkusen": { b: "#d8e6e5", rag: 1, man: "#5f8fb5", col: { t: "tondo", c: "#d8e6e5", f: "#587185" }, pol: [["#2f5f85", 1.2]] },   // grigio-azzurro chiarissimo, maniche azzurro-blu
      "Lipsia": { b: "#dd0741", trama: { t: "rombi", c: "#e8204f" }, col: { t: "tondo", c: "#0c2043", f: "#f2c230" }, pol: [["#f2c230", 1], ["#0c2043", 1.1]] },   // rossa col disegno, collo tondo e polsini blu scuro e gialli
      "Eintracht Francoforte": { b: "#f8f8f6", trama: { t: "fili", c: "#e2e2de" }, pip: "#141414", col: { t: "v", c: "#f8f8f6", f: "#141414" }, pol: [["#141414", 1.4]] },   // bianca, collo a V col bordo nero, strisce nere sulle spalle
      "Friburgo": { b: "#f8f8f6", trama: { t: "fili", c: "#e8707a" }, col: { t: "tondo", c: "#f8f8f6", f: "#e30613" } },   // bianca a righine rosse sottili
      "Augusta": { b: "#016c76", trama: { t: "rombi", c: "#0a7882" }, col: { t: "tondo", c: "#016c76", f: "#d9b45a" }, pol: [["#d9b45a", 0.9]] }   // verde petrolio, filetti oro
    },
    numero2: {
      "Man City": "#e9c46a", "Liverpool": "#bf1128", "Arsenal": "#f2c230", "Chelsea": "#1f4fcf", "Newcastle": "#3a3266", "Aston Villa": "#6b1730", "Brighton": "#1348c8", "Leeds": "#14213d",
      "PSG": "#1d2f6f", "Marsiglia": "#d8b25a", "Monaco": "#17453d", "Lione": "#f7efe0", "Paris FC": "#14194a", "Rennes": "#141414",
      "Real Madrid": "#e8e4d0", "Barcellona": "#1b2a6b", "Atlético Madrid": "#1b2a6b", "Villarreal": "#0f1d55", "Betis": "#0f4a2a",
      "Bayern": "#0a1a5c", "Borussia Dortmund": "#fde100", "Bayer Leverkusen": "#2c3e50", "Lipsia": "#ffd200", "Friburgo": "#e30613", "Augusta": "#d9b45a"
    },

    // ---------- le divise VERE che non abbiamo scelto come seconda (il gioco non le usa) ----------
    maglie3: {
      "Liverpool": { b: "#111111", trama: { t: "rombi", c: "#3a1018" }, retro: { trama: 0 }, pip: "#c9ccd0", col: { t: "tondo", c: "#111111" } },   // (la terza) nera col disegno granata, strisce argento sulle spalle
      "PSG": { b: "#111111", palo: [["#7a1a2a", 46.4, 53.6], ["#1f5a3c", 48.6, 51.4]], retro: { palo: 0 }, col: { t: "tondo", c: "#111111", f: "#e11b2a" } },   // (la terza) nera con la banda stretta rossa e verde
      "Bayern": { b: "#1f1440", trama: { t: "diag", c: "#c2338a", c2: "#e86aa8" }, pip: "#f0502a", col: { t: "tondo", c: "#1f1440", f: "#f0502a" } },   // (la terza) blu-viola scuro a pennellate rosa, bordi rosso-arancio
      "Aston Villa": { b: "#141414", trama: { t: "rombi", c: "#3a3a3a" }, pip: "#d9b04a", col: { t: "v", c: "#141414", f: "#d9b04a" }, pol: [["#7a1f3a", 1], ["#d9b04a", 0.9], ["#a9d0ee", 0.8]] },   // nera a zigzag tono su tono, oro
      "Chelsea": { b: "#151515", trama: { t: "fili", c: "#3a3a3a" }, col: { t: "tondo", c: "#151515", f: "#f0d104" }, pol: [["#f0d104", 1.3]] },   // nera, bordi giallo oro
      "Newcastle": { b: "#14233d", pip: "#ffffff", col: { t: "v", c: "#14233d", f: "#8fd3f0" }, pol: [["#8fd3f0", 1.5]] },   // blu notte, bordi celesti
      "Brighton": { b: "#00587e", pip: "#2fd0d6", col: { t: "v", c: "#00587e", f: "#2fd0d6" }, pol: [["#2fd0d6", 1.3]] },   // (la terza) verde petrolio, bordi turchesi
      "Leeds": { b: "#2b2d30", trama: { t: "rombi", c: "#3a3d41" }, pip: "#c9ccd0", col: { t: "tondo", c: "#2b2d30", f: "#c9ccd0" } },   // (la terza) grigio carbone, strisce argento
      "Monaco": { b: "#4a2a33", col: { t: "polo", c: "#4a2a33", f: "#cfa85a" }, pol: [["#cfa85a", 1.1]] },   // vinaccia, colletto a polo, scritte oro
      "Paris FC": { b: "#ede5d3", pip: "#3d4f7a", col: { t: "v", c: "#3d4f7a", f: "#8c2b2b" }, pol: [["#3d4f7a", 1.2], ["#8c2b2b", 0.8]] },   // (la terza) crema, collo a V blu e rosso scuro
      "Rennes": { b: "#f4c2cf", col: { t: "tondo", c: "#141414", f: "#f4c2cf" }, pol: [["#141414", 1.6], ["#f4c2cf", 0.7]] },   // (la terza) rosa, collo e polsini neri
      "Barcellona": { b: "#141416", sfuma: "#7a2bd6", col: { t: "tondo", c: "#141416", f: "#7a2bd6" }, pol: [["#7a2bd6", 1.2]] },   // nera che sfuma nel viola
      "Atlético Madrid": { b: "#161616", col: { t: "tondo", c: "#161616", f: "#d4f000" }, pol: [["#d4f000", 1.4]] },   // nera, profili giallo acceso
      "Athletic Bilbao": { b: "#161616", pip: "#e2231a", col: { t: "tondo", c: "#161616", f: "#e2231a" }, pol: [["#e2231a", 1.2], ["#f4f4f2", 0.8]] },   // nera, bordi rossi e bianchi
      "Betis": { b: "#0e0e14", r: ["#1f4fd8", 7, 7], man: "righe", col: { t: "tondo", c: "#0e0e14", f: "#b6f23a" }, pol: [["#b6f23a", 0.9]] },   // (la terza) righe blu elettrico e nere, filetti verde acceso
      "Siviglia": { b: "#121212", pip: "#f4937f", col: { t: "tondo", c: "#121212", f: "#f4937f" }, pol: [["#c3a6e0", 1], ["#f4937f", 0.9]] },   // (la terza) nera, bordi rosa salmone e lilla
      "Real Sociedad": { b: "#151515", col: { t: "tondo", c: "#151515", f: "#f4f4f2" }, pol: [["#f4f4f2", 0.9]] },   // (la seconda) nera, filetti bianchi
      "Friburgo": { b: "#0b0b0b", sfuma: "#7a1022", col: { t: "tondo", c: "#0b0b0b" } },   // (la terza) nera che sfuma nel bordeaux
      "Augusta": { b: "#5c111b", trama: { t: "rombi", c: "#6a1a25" }, col: { t: "polo", c: "#1f5a3c" }, pol: [["#1f5a3c", 1.6]] }   // (la terza) granata, colletto e polsini verde scuro
    },
    colori3: {
      "Liverpool": ["#111111", "#7a1022", "#111111"], "PSG": ["#111111", "#e11b2a", "#111111"], "Bayern": ["#1f1440", "#e0457b", "#1f1440"],
      "Aston Villa": ["#141414", "#d9b04a", "#141414"], "Chelsea": ["#151515", "#f0d104", "#151515"], "Newcastle": ["#14233d", "#8fd3f0", "#0c192c"], "Brighton": ["#00587e", "#2fd0d6", "#00587e"],
      "Leeds": ["#2b2d30", "#c9ccd0", "#2b2d30"], "Monaco": ["#4a2a33", "#cfa85a", "#4a2a33"], "Paris FC": ["#ede5d3", "#3d4f7a", "#ede5d3"], "Rennes": ["#f4c2cf", "#141414", "#141414"],
      "Barcellona": ["#141416", "#7a2bd6", "#7a2bd6"], "Atlético Madrid": ["#161616", "#d4f000", "#161616"], "Athletic Bilbao": ["#161616", "#e2231a", "#e2231a"],
      "Betis": ["#0e0e14", "#1f4fd8", "#0b0b0f"], "Siviglia": ["#121212", "#f4937f", "#121212"], "Real Sociedad": ["#151515", "#f4f4f4", "#151515"],
      "Friburgo": ["#0b0b0b", "#7a1022", "#0b0b0b"], "Augusta": ["#5c111b", "#1f5a3c", "#5c111b"]
    },
    numero3: { "Liverpool": "#c9ccd0", "PSG": "#f2e24a", "Aston Villa": "#d9b04a", "Chelsea": "#f0d104", "Monaco": "#cfa85a", "Atlético Madrid": "#d4f000", "Paris FC": "#14194a", "Rennes": "#141414", "Siviglia": "#f4937f" }
  }
};
