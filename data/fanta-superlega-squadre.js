/* =========================================================
   DATI — le 92 squadre STRANIERE del modo nuovo della Mini Asta: TUTTE le squadre di Premier, Liga, Bundesliga e Ligue 1 2026-27,
   le 10 del «Resto d'Europa» (Benfica, Porto, Sporting Lisbona, Ajax, PSV, Feyenoord, Galatasaray, Fenerbahçe, Celtic, aggiunte la notte del 29 dic,
   e il Trabzonspor, aggiunto il 30 dic) e le 6 del «Resto del mondo» (Al-Nassr, Al-Hilal, Inter Miami, Santos, Flamengo, Al-Qadsiah: 30 dic, in fondo al file)
   (con le 20 di Serie A, che hanno già tutto nel gioco, il gruppo è di 112). Le 20 NAZIONALI sono un modo a parte: data/fanta-nazionali-squadre.js.
   stemma, prima maglia, seconda maglia, sigla di 3 lettere e nome corto. 29-30 dicembre 2026.
   ⚠️ NON è collegato al gioco: nessuno lo carica. Serve alla chat che mette insieme i dati (data/fanta-superlega-2026.js) e a quella che
   costruisce il modo: le tabelle di `squadre20` hanno la STESSA forma di quelle delle stagioni passate (data/fanta-2017.js), si copiano così.
   Le 20 italiane non ci sono: hanno già tutto nel gioco.
   Le prime 22, le 9 aggiunte la sera del 29 dic (Brighton, Leeds, Paris FC, Rennes, Betis, Siviglia, Real Sociedad, Friburgo, Augusta) e, in fondo al file,
   le ALTRE 45 (tutte quelle che mancavano dei 4 campionati, prese dalle classifiche del 29 dic): una scheda per squadra, che entra da sola nelle tabelle.

   • Gli stemmi: carte/asta-stemmi/<Squadra>.webp (lato lungo 192 px, il filo chiaro intorno, 6-17 KB: come quelli di Serie A).
     Da dove vengono: docs/giochi/astafanta-stemmi-fonti.tsv (solo Wikipedia/Wikimedia, scaricati il 29 dic 2026).
   • Le maglie: i colori e il disegno delle divise 2026-27 come li mostra Wikipedia in inglese (riquadro delle divise di ogni squadra, letto
     il 29 dic 2026), ricontrollati squadra per squadra su altre pagine pubbliche (sito del club, Footy Headlines…: D:\SG-superlega\stemmi-raccolta)
     e, per i casi dubbi, guardando le foto; nella forma di js/asta-maglie.js (b, r, man, col, pol, pip, trama…), più le chiavi nuove aggiunte lì:
     palo (fasce dritte dall'alto in basso), diag (la diagonale del Monaco), sfuma (la maglia che sfuma), retro (cosa cambia da dietro),
     trama "diag" (strisce spezzate in diagonale), oriz anche di più colori; con le altre 45: tracolla (la fascia in diagonale), chevron (la V sul petto),
     quarti (la maglia a quarti), trama "scacchi".
   • La SECONDA maglia è quella da mettere a chi gioca in trasferta quando le due prime maglie si confondono (`coloriVicini` del gioco).
     Di solito è la seconda divisa vera; è la TERZA vera (`quale2`) quando la seconda vera si confonde proprio con le squadre con cui serve
     (Chelsea nera contro Inter e Atalanta nerazzurre; Newcastle blu notte e Aston Villa nera contro la Juventus; Monaco vinaccia contro le
     squadre rosse; Barcellona nera contro le nerazzurre; Atlético e Athletic nere contro Milan e Leverkusen rossonere; Real Sociedad nera
     contro le nerazzurre). Il Betis in trasferta è in bianco coi bordi verdi (`quale2` = "bianca"): nessuna delle sue due divise andava bene. Le divise vere non scelte stanno in `maglie3` (non servono al gioco: sono lì se il proprietario le preferisce).
   Decisioni e dubbi: docs/giochi/astafanta-superlega-stemmi.md
   ========================================================= */
window.SG_FANTA_SUPERLEGA_SQUADRE = {
  aggiornate: "30 dicembre 2026",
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
  // le sigle: 3 lettere, tutte diverse tra loro e dalle 20 italiane (che nel gioco sono le prime tre lettere del nome: INT NAP MIL JUV ROM LAZ ATA COM BOL FRO TOR SAS FIO CAG PAR VEN UDI MON GEN LEC). Dove si può sono le prime tre lettere del nome,
  // come per le italiane; le due di Manchester sono CIT e UTD (MCI e MUN si confondono a colpo d'occhio); l'Athletic è BIL (ATH stava tra ATA e ATM);
  // il Lipsia è RBL come sul suo stemma (LIP stava tra LIV e LIO); il Dortmund è BVB come sul suo stemma; il Leverkusen è LEV (BAY è il Bayern);
  // il Paris FC è PFC (PAR non dice quale delle due di Parigi); la Real Sociedad è RSO (REA sarebbe il Real Madrid). Il Friburgo è SCF come sul suo stemma (FRI somigliava troppo a FRO, il Frosinone);
  // il Monaco è ASM come sul suo stemma (MON è il Monza, che nel gioco prende le prime tre lettere). Con le 20 italiane e le altre 45 in fondo le sigle sono 96, tutte diverse
  SIGLE: {
    "Man City": "CIT", "Liverpool": "LIV", "Arsenal": "ARS", "Chelsea": "CHE", "Man United": "UTD", "Tottenham": "TOT", "Newcastle": "NEW", "Aston Villa": "AST", "Brighton": "BRI", "Leeds": "LEE",
    "PSG": "PSG", "Marsiglia": "MAR", "Monaco": "ASM", "Lione": "LIO", "Paris FC": "PFC", "Rennes": "REN",
    "Real Madrid": "RMA", "Barcellona": "BAR", "Atlético Madrid": "ATM", "Athletic Bilbao": "BIL", "Villarreal": "VIL", "Betis": "BET", "Siviglia": "SIV", "Real Sociedad": "RSO",
    "Bayern": "BAY", "Borussia Dortmund": "BVB", "Bayer Leverkusen": "LEV", "Lipsia": "RBL", "Eintracht Francoforte": "EIN", "Friburgo": "SCF", "Augusta": "AUG"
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
      "Brighton": "#f4f4f4", "Leeds": "#ffd500",
      "PSG": "#f4f4f4", "Marsiglia": "#262a40", "Monaco": "#c2efe5", "Lione": "#cc1438", "Paris FC": "#a9cdeb", "Rennes": "#f4f4f4",
      "Real Madrid": "#162e32", "Barcellona": "#8adbd5", "Atlético Madrid": "#f4f4f4", "Athletic Bilbao": "#5cc8f2", "Villarreal": "#cfcfcf",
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

/* =========================================================
   LE ALTRE 45 (sera del 29 dic 2026): tutte le squadre che mancavano dei 4 campionati stranieri 2026-27, una scheda per squadra.
   lega, sigla, nomi [corto, intero] · c1 [maglia, secondo colore] (righe: 1 = a righe), pant, calz, num (colore del numero, se serve), m1 = il disegno,
   n1 = com'è a parole · c2 [maglia, dettagli, pantaloncini], calz2, quale2 (quale divisa vera è), num2, m2, n2 = la maglia di trasferta ·
   c3, num3, m3, n3 = l'altra divisa vera (non serve al gioco). In fondo le schede entrano nelle tabelle di sopra, con la stessa forma delle prime 31.
   ========================================================= */
(function (D) {
  var T = D.squadre20;
  D.ALTRE = {
    // ---------------- INGHILTERRA ----------------
    "Brentford": { lega: "Inghilterra", sigla: "BRE", nomi: ["Brentford", "Brentford"],
      c1: ["#e30613", "#f4f4f4"], righe: 1, pant: "#141414", calz: "#141414", num: "#17171b",
      m1: { b: "#e30613", r: ["#f7f7f5", 8.5, 8.5], man: "righe", col: { t: "tondo", c: "#161616", f: "#f2b233" }, pol: [["#161616", 1.5], ["#f2b233", 0.8]] },
      n1: "righe rosse e bianche, collo e polsini neri col filo giallo miele",
      c2: ["#ffed29", "#141414", "#ffed29"], calz2: "#ffed29", quale2: "terza",
      m2: { b: "#ffed29", trama: { t: "fili", c: "#e6d200" }, col: { t: "tondo", c: "#161616" }, pol: [["#161616", 1.6]] },
      n2: "gialla a righine tono su tono, collo e polsini neri",
      c3: ["#101b3d", "#efe6cc", "#101b3d"], num3: "#efe6cc",
      m3: { b: "#101b3d", trama: { t: "fili", c: "#efe6cc" }, col: { t: "tondo", c: "#efe6cc" }, pol: [["#efe6cc", 1.4]] },
      n3: "blu notte gessata crema, collo e polsini crema" },
    "Hull City": { lega: "Inghilterra", sigla: "HUL", nomi: ["Hull", "Hull City"],
      c1: ["#f5a12d", "#141414"], righe: 1, pant: "#f4f4f4", calz: "#141414", num: "#ffffff",
      m1: { b: "#161616", r: ["#f5a12d", 10, 10], man: "righe", retro: { palo: [["#161616", 33, 67]] }, col: { t: "polo", c: "#f7f7f5" }, pol: [["#f7f7f5", 1.8]] },
      n1: "righe larghe ambra e nere (nera al centro), colletto a polo e polsini bianchi; dietro il riquadro nero per il numero",
      c2: ["#305cde", "#f4f4f4", "#f4f4f4"], calz2: "#305cde", quale2: "terza",
      m2: { b: "#305cde", rag: 1, col: { t: "polo", c: "#f7f7f5", f: "#d9b45a" }, pol: [["#f7f7f5", 1.6], ["#d9b45a", 0.7]] },
      n2: "blu vivo, colletto a polo e polsini bianchi col filo oro",
      c3: ["#f4f4f4", "#141414", "#141414"],
      m3: { b: "#f8f8f6", spalla: "#161616", pip: "#f5a12d", col: { t: "tondo", c: "#161616" }, pol: [["#161616", 1.4], ["#f5a12d", 0.7]] },
      n3: "bianca con le barre nere e ambra sulle spalle, collo nero" },
    "Bournemouth": { lega: "Inghilterra", sigla: "BOU", nomi: ["Bournemouth", "Bournemouth"],
      c1: ["#c8102e", "#141414"], righe: 1, pant: "#141414", calz: "#141414", num: "#ffffff",
      m1: { b: "#c8102e", r: ["#161616", 10, 10], man: "righe", pip: "#d2a84c", col: { t: "tondo", c: "#161616", f: "#d2a84c" }, pol: [["#d2a84c", 1]] },
      n1: "righe larghe rosse e nere anche dietro, filetti oro",
      c2: ["#f1ebdd", "#141414", "#141414"], calz2: "#f1ebdd", quale2: "terza",
      m2: { b: "#f1ebdd", pip: "#161616", col: { t: "polo", c: "#161616" }, pol: [["#161616", 1.2]] },
      n2: "crema, colletto a polo nero",
      c3: ["#800080", "#f4f4f4", "#800080"],
      m3: { b: "#800080", trama: { t: "diag", c: "#a341a3", c2: "#f4f4f4" }, pip: "#f4f4f4", col: { t: "tondo", c: "#800080", f: "#f4f4f4" } },
      n3: "viola col disegno a zig-zag, filetti bianchi" },
    "Nottingham Forest": { lega: "Inghilterra", sigla: "NOT", nomi: ["Forest", "Nottingham Forest"],
      c1: ["#d70926", "#f4f4f4"], pant: "#f4f4f4", calz: "#d70926",
      m1: { b: "#d70926", trama: { t: "rombi", c: "#b00a20" }, pip: "#ffffff", col: { t: "v", c: "#d70926", f: "#ffffff" } },
      n1: "rossa col disegno tono su tono, collo a V, strisce bianche sulle spalle",
      c2: ["#8fc3ea", "#14213d", "#14213d"], calz2: "#14213d", quale2: "terza", num2: "#14213d",
      m2: { b: "#8fc3ea", trama: { t: "diag", c: "#ffffff", c2: "#e6f2fb" }, pip: "#9aa3ad", col: { t: "tondo", c: "#14213d" }, pol: [["#14213d", 1.4]] },
      n2: "azzurra con le pennellate bianche, bordi blu notte",
      c3: ["#0a3023", "#e01a2c", "#0a3023"],
      m3: { b: "#0a3023", pip: "#e01a2c", col: { t: "tondo", c: "#0a3023", f: "#e01a2c" }, pol: [["#e01a2c", 0.9]] },
      n3: "verde scurissimo coi filetti rossi" },
    "Everton": { lega: "Inghilterra", sigla: "EVE", nomi: ["Everton", "Everton"],
      c1: ["#00339a", "#f4f4f4"], pant: "#f4f4f4", calz: "#00339a",
      m1: { b: "#00339a", col: { t: "tondo", c: "#f7f7f5", f: "#f2a900" }, pol: [["#f7f7f5", 1.5], ["#f2a900", 0.6]] },
      n1: "blu reale, collo tondo e bordi bianchi col filo ambra",
      c2: ["#7e9f85", "#1f3d2b", "#1f3d2b"], calz2: "#b5cfb0", quale2: "terza",
      m2: { b: "#7e9f85", col: { t: "tondo", c: "#1f3d2b", f: "#f28c28" }, pol: [["#1f3d2b", 1.4], ["#f28c28", 0.6]] },
      n2: "verde salvia, collo e bordi verde scuro col filo arancione",
      c3: ["#f4f4f4", "#f2a900", "#14206b"],
      m3: { b: "#f8f8f6", trama: { t: "fili", c: "#8a97c9" }, man: "#f8f8f6", col: { t: "v", c: "#f2a900", f: "#00339a" }, pol: [["#f2a900", 1], ["#00339a", 0.8]] },
      n3: "bianca a righine sottili, maniche bianche, collo a V ambra e blu" },
    "Sunderland": { lega: "Inghilterra", sigla: "SUN", nomi: ["Sunderland", "Sunderland"],
      c1: ["#e30613", "#f4f4f4"], righe: 1, pant: "#141414", calz: "#141414", num: "#ffffff",
      m1: { b: "#e30613", r: ["#f7f7f5", 10, 10], man: "righe", retro: { palo: [["#e30613", 33, 67]] }, col: { t: "polo", c: "#f7f7f5" }, pol: [["#e30613", 1.2]] },
      n1: "righe larghe rosse e bianche, colletto a polo bianco; dietro il riquadro rosso per il numero",
      c2: ["#ff9fbf", "#141414", "#ff9fbf"], calz2: "#ff9fbf", quale2: "seconda", num2: "#17171b",
      m2: { b: "#ff9fbf", oriz: ["#161616", 0, 1, 21.5, 1], retro: { oriz: ["#161616", 0, 1, 21.5, 1] }, col: { t: "polo", c: "#161616" } },
      n2: "rosa con la fascia nera larga su spalle e petto alto, colletto a polo nero",
      c3: ["#16307a", "#b87333", "#16307a"],
      m3: { b: "#16307a", trama: { t: "rombi", c: "#2a4aa0" }, pip: "#b87333", col: { t: "tondo", c: "#16307a", f: "#b87333" } },
      n3: "blu col disegno a vetrata tono su tono, segni color rame" },
    "Coventry": { lega: "Inghilterra", sigla: "COV", nomi: ["Coventry", "Coventry City"],
      c1: ["#62b5e5", "#f4f4f4"], righe: 1, pant: "#14213d", calz: "#62b5e5", num: "#14213d",
      m1: { b: "#62b5e5", r: ["#f7f7f5", 10, 10], oro: "#14213d", man: "#62b5e5", retro: { r: 0, oro: 0 }, col: { t: "tondo", c: "#14213d" }, pol: [["#14213d", 1.2]] },
      n1: "righe larghe celesti e bianche con le righine blu notte, maniche celesti; dietro tutta celeste",
      c2: ["#4a2370", "#f0562e", "#4a2370"], calz2: "#4a2370", quale2: "terza",
      m2: { b: "#4a2370", sfuma: "#f0562e", man: "#4a2370", col: { t: "tondo", c: "#2c1447" }, pol: [["#2c1447", 1.2]] },
      n2: "viola che in basso diventa arancio-rosso, maniche viola",
      c3: ["#f5f3f1", "#14213d", "#f5f3f1"],
      m3: { b: "#f5f3f1", palo: [["#ff6f61", 25, 27.4], ["#ff6f61", 72.6, 75]], man: "#f5f3f1", col: { t: "v", c: "#14213d", f: "#ff6f61" }, pol: [["#14213d", 1.2]] },
      n3: "crema, fianchi corallo, collo a V blu notte" },
    "Fulham": { lega: "Inghilterra", sigla: "FUL", nomi: ["Fulham", "Fulham"],
      c1: ["#f4f4f4", "#141414"], pant: "#141414", calz: "#f4f4f4",
      m1: { b: "#f8f8f6", pip: "#161616", col: { t: "tondo", c: "#f8f8f6", f: "#d0102a" }, pol: [["#161616", 1.6], ["#d0102a", 0.7]] },
      n1: "bianca, strisce nere sulle spalle, polsini neri bordati di rosso",
      c2: ["#d0102a", "#141414", "#d0102a"], calz2: "#d0102a", quale2: "seconda",
      m2: { b: "#d0102a", trama: { t: "scacchi", c: "#161616" }, retro: { trama: 0 }, man: "#d0102a", pip: "#f7f7f5", col: { t: "tondo", c: "#f7f7f5" }, pol: [["#161616", 1.2]] },
      n2: "a scacchi rossi e neri, maniche rosse, colletto e strisce sulle spalle bianchi; dietro rossa (la celeste, troppo chiara, si confondeva con le maglie bianche)",
      c3: ["#7fcbef", "#ff4fa3", "#7fcbef"],
      m3: { b: "#7fcbef", oriz: ["#ff4fa3", 30, 7, 0.9, 6], retro: { oriz: ["#ff4fa3", 66, 6, 0.9, 3] }, col: { t: "tondo", c: "#7fcbef", f: "#ff4fa3" }, pol: [["#ff4fa3", 0.9]] },
      n3: "celeste con le linee rosa per traverso (dietro solo in basso)" },
    "Crystal Palace": { lega: "Inghilterra", sigla: "CRY", nomi: ["Palace", "Crystal Palace"],
      c1: ["#f4f4f4", "#1b458f"], pant: "#f4f4f4", calz: "#f4f4f4",
      m1: { b: "#f8f8f6", tracolla: [["#1b458f", 12], ["#d0103a", 6, -3.6]], man: "#f8f8f6", pip: "#d0103a", col: { t: "tondo", c: "#f8f8f6", f: "#d0103a" }, pol: [["#d0103a", 0.9], ["#1b458f", 0.9]] },
      n1: "bianca con la fascia in diagonale rossa e blu (dietro senza), strisce rosse sulle spalle, polsini rossi e blu",
      c2: ["#1b458f", "#d0103a", "#1b458f"], calz2: "#1b458f", quale2: "terza",
      m2: { b: "#1b458f", tracolla: [["#d0103a", 9, -33], ["#d0103a", 9, -11], ["#d0103a", 9, 11], ["#d0103a", 9, 33]], retro: { tracolla: [["#d0103a", 9, -33], ["#d0103a", 9, -11], ["#d0103a", 9, 11], ["#d0103a", 9, 33]], tracollaSx: 1 },
        man: "#1b458f", spalla: "#14213d", col: { t: "tondo", c: "#14213d", f: "#d0103a" }, pol: [["#14213d", 1.4], ["#d0103a", 0.6]] },
      n2: "righe rosse e blu in diagonale, spalle e bordi blu notte",
      c3: ["#161616", "#d0103a", "#161616"],
      m3: { b: "#161616", pip: "#d0103a", col: { t: "tondo", c: "#161616", f: "#d0103a" }, pol: [["#d0103a", 0.8], ["#1b458f", 0.8]] },
      n3: "nera coi filetti rossi e blu" },
    "Ipswich": { lega: "Inghilterra", sigla: "IPS", nomi: ["Ipswich", "Ipswich Town"],
      c1: ["#0333a0", "#f4f4f4"], pant: "#f4f4f4", calz: "#0333a0",
      m1: { b: "#0333a0", palo: [["#f7f7f5", 25, 27.6], ["#f7f7f5", 72.4, 75]], man: "#0333a0", col: { t: "tondo", c: "#14213d" }, pol: [["#14213d", 1.2]] },
      n1: "blu coi fianchi bianchi, collo e bordi blu notte",
      c2: ["#f7ebc8", "#141414", "#141414"], calz2: "#141414", quale2: "seconda",
      m2: { b: "#f7ebc8", oriz: [["#161616", 26, 5, 0.7, 12], ["#c8102e", 28.5, 5, 0.7, 12]], man: "#f7ebc8", col: { t: "tondo", c: "#161616", f: "#c8102e" }, pol: [["#161616", 1.5], ["#c8102e", 0.6]] },
      n2: "crema a righine per traverso nere e rosse (solo davanti), collo e polsini neri",
      c3: ["#161616", "#c9a646", "#161616"], num3: "#c9a646",
      m3: { b: "#161616", trama: { t: "rombi", c: "#2b2b2b" }, col: { t: "tondo", c: "#161616", f: "#c9a646" }, pol: [["#c9a646", 0.8]] },
      n3: "nera col disegno tono su tono, filetti oro" },

    // ---------------- SPAGNA ----------------
    "Alavés": { lega: "Spagna", sigla: "ALA", nomi: ["Alavés", "Alavés"],
      c1: ["#1a4fa3", "#f4f4f4"], righe: 1, pant: "#1a4fa3", calz: "#f4f4f4", num: "#12224f",
      m1: { b: "#1a4fa3", r: ["#f7f7f5", 9, 9], man: "#1a4fa3", spalla: "#1a4fa3", col: { t: "polo", c: "#1a4fa3", f: "#f7f7f5" }, pol: [["#f7f7f5", 0.9]] },
      n1: "righe larghe blu e bianche, maniche e spalle blu, colletto a polo blu col filo bianco",
      c2: ["#4fcfc0", "#141414", "#4fcfc0"], calz2: "#4fcfc0", quale2: "terza",
      m2: { b: "#4fcfc0", trama: { t: "rombi", c: "#7adfd2" }, col: { t: "v", c: "#161616" }, pol: [["#161616", 0.8], ["#4fcfc0", 0.5], ["#161616", 0.8]] },
      n2: "verde acqua col disegno tono su tono, collo a V e righe ai polsini neri",
      c3: ["#161616", "#e59aae", "#161616"], num3: "#e59aae",
      m3: { b: "#161616", trama: { t: "rombi", c: "#2a2a2a" }, col: { t: "tondo", c: "#161616", f: "#e59aae" }, pol: [["#e59aae", 1.3]] },
      n3: "nera, collo e polsini rosa" },
    "Espanyol": { lega: "Spagna", sigla: "ESP", nomi: ["Espanyol", "Espanyol"],
      c1: ["#1f5fc4", "#f4f4f4"], righe: 1, pant: "#141414", calz: "#1f5fc4", num: "#12224f",
      m1: { b: "#1f5fc4", r: ["#f7f7f5", 4.6, 4.6], oro: "#161616", man: "righe", col: { t: "tondo", c: "#161616" }, pol: [["#161616", 1]] },
      n1: "righe strette blu e bianche col filo nero, collo nero",
      c2: ["#c6f135", "#141414", "#c6f135"], calz2: "#c6f135", quale2: "terza", num2: "#17171b",
      m2: { b: "#e8f03a", sfuma: "#a8e63a", pip: "#161616", col: { t: "polo", c: "#c6f135", f: "#161616" }, pol: [["#161616", 1]] },
      n2: "dal giallo al verde lime, dettagli neri",
      c3: ["#c8102e", "#1f5fc4", "#c8102e"],
      m3: { b: "#c8102e", col: { t: "tondo", c: "#c8102e", f: "#f7f7f5" }, pol: [["#1f5fc4", 1.2], ["#f7f7f5", 0.9]] },
      n3: "rossa, righe blu e bianche alle maniche" },
    "Rayo Vallecano": { lega: "Spagna", sigla: "RAY", nomi: ["Rayo", "Rayo Vallecano"],
      c1: ["#f4f4f4", "#e30613"], pant: "#f4f4f4", calz: "#f4f4f4",
      m1: { b: "#f8f8f6", tracolla: [["#c9a646", 10.8], ["#e30613", 9]], tracollaSx: 1, rag: 1, man: "#14141f", col: { t: "tondo", c: "#f8f8f6", f: "#e30613" }, pol: [["#c9a646", 0.9]] },
      n1: "bianca con la fascia rossa in diagonale bordata d'oro (nella maglia vera è un fulmine), maniche scure",
      c2: ["#f1c463", "#6e1a2e", "#f1c463"], calz2: "#f1c463", quale2: "terza", num2: "#6e1a2e",
      m2: { b: "#f1c463", tracolla: [["#6e1a2e", 9]], tracollaSx: 1, rag: 1, man: "#6e1a2e", col: { t: "tondo", c: "#6e1a2e" } },
      n2: "oro con la fascia e le maniche granata",
      c3: ["#d50f25", "#141414", "#d50f25"],
      m3: { b: "#d50f25", tracolla: [["#f7f7f5", 9]], tracollaSx: 1, rag: 1, man: "#161616", col: { t: "tondo", c: "#161616" } },
      n3: "rossa con la fascia bianca, maniche nere" },
    "Racing Santander": { lega: "Spagna", sigla: "RAC", nomi: ["Racing", "Racing Santander"],
      c1: ["#f4f4f4", "#368f28"], pant: "#141414", calz: "#368f28",
      m1: { b: "#f8f8f6", trama: { t: "fili", c: "#dcdcd6" }, pip: "#368f28", col: { t: "polo", c: "#368f28" }, pol: [["#368f28", 1.2], ["#161616", 0.6]] },
      n1: "bianca a righine tono su tono, colletto a polo verde, profili verdi e neri",
      c2: ["#2d422c", "#c9a646", "#2d422c"], calz2: "#1c2e1b", quale2: "seconda", num2: "#c9a646",
      m2: { b: "#2d422c", trama: { t: "rombi", c: "#3a5639" }, col: { t: "polo", c: "#2d422c", f: "#c9a646" }, pol: [["#c9a646", 0.8]] },
      n2: "verde bottiglia a due toni, dettagli oro",
      c3: ["#161616", "#2fa84f", "#2fa84f"],
      m3: { b: "#161616", col: { t: "tondo", c: "#161616", f: "#2fa84f" }, pol: [["#2fa84f", 1.2]] },
      n3: "nera coi bordi verde acceso" },
    "Deportivo": { lega: "Spagna", sigla: "DEP", nomi: ["Deportivo", "Deportivo La Coruña"],
      c1: ["#1f52a8", "#f4f4f4"], righe: 1, pant: "#1f52a8", calz: "#1f52a8", num: "#ffffff",
      m1: { b: "#f7f7f5", r: ["#1f52a8", 10, 10], man: "#1f52a8", retro: { b: "#1f52a8", r: 0 }, col: { t: "tondo", c: "#f7f7f5" }, pol: [["#f7f7f5", 1.4]] },
      n1: "righe larghe bianche e blu (tre bianche e due blu), maniche blu, colletto e polsini bianchi; dietro blu",
      c2: ["#161616", "#1f52a8", "#161616"], calz2: "#161616", quale2: "seconda",
      m2: { b: "#161616", col: { t: "tondo", c: "#161616", f: "#1f52a8" }, pol: [["#1f52a8", 2]] },
      n2: "nera coi polsini blu spessi",
      c3: ["#f4f4f4", "#1f52a8", "#f4f4f4"],
      m3: { b: "#f8f8f6", tracolla: [["#1f52a8", 7]], tracollaX: 1, man: "#f8f8f6", col: { t: "tondo", c: "#f8f8f6", f: "#1f52a8" }, pol: [["#1f52a8", 1]] },
      n3: "bianca con la grande croce blu a X sul davanti" },
    "Osasuna": { lega: "Spagna", sigla: "OSA", nomi: ["Osasuna", "Osasuna"],
      c1: ["#c8102e", "#14213d"], pant: "#14213d", calz: "#141414",
      m1: { b: "#c8102e", trama: { t: "rombi", c: "#b00e28" }, col: { t: "polo", c: "#14213d" }, pol: [["#14213d", 1.8]] },
      n1: "rossa col disegno tono su tono, colletto a polo e polsini blu notte",
      c2: ["#f0efeb", "#9cc3e0", "#f0efeb"], calz2: "#f0efeb", quale2: "seconda", num2: "#14213d",
      m2: { b: "#f0efeb", oriz: ["#9cc3e0", 33, 1, 12, 1], man: "#f0efeb", col: { t: "tondo", c: "#14213d" }, pol: [["#9cc3e0", 1.2], ["#14213d", 0.6]] },
      n2: "crema con la fascia azzurra sul petto, collo blu notte",
      c3: ["#161616", "#3a3a3a", "#f4f4f4"],
      m3: { b: "#161616", trama: { t: "rombi", c: "#2e2e2e" }, col: { t: "tondo", c: "#3a3a3a" }, pol: [["#3a3a3a", 1.4]] },
      n3: "nera col disegno a cubi tono su tono" },
    "Valencia": { lega: "Spagna", sigla: "VAL", nomi: ["Valencia", "Valencia"],
      c1: ["#f4f4f4", "#141414"], pant: "#141414", calz: "#141414",
      m1: { b: "#f8f8f6", col: { t: "v", c: "#8a1c2b" }, pol: [["#8a1c2b", 1.4]] },
      n1: "bianca, collo a V e polsini granata",
      c2: ["#14213d", "#f26a21", "#14213d"], calz2: "#14213d", quale2: "seconda", num2: "#f26a21",
      m2: { b: "#14213d", col: { t: "tondo", c: "#f26a21" }, pol: [["#f26a21", 1.3]] },
      n2: "blu notte, collo e polsini arancioni",
      c3: ["#f29bc1", "#8a1c2b", "#8a1c2b"], num3: "#8a1c2b",
      m3: { b: "#f29bc1", palo: [["#e77aad", 44, 56], ["#8a1c2b", 25, 27.2], ["#8a1c2b", 72.8, 75]], man: "#f29bc1", col: { t: "tondo", c: "#f29bc1", f: "#8a1c2b" }, pol: [["#8a1c2b", 0.8]] },
      n3: "rosa a due toni, fianchi granata" },
    "Getafe": { lega: "Spagna", sigla: "GET", nomi: ["Getafe", "Getafe"],
      c1: ["#1446c8", "#1b2540"], pant: "#1446c8", calz: "#1446c8",
      m1: { b: "#1446c8", trama: { t: "rombi", c: "#2458da" }, col: { t: "v", c: "#1b2540", f: "#f7f7f5" }, pol: [["#1b2540", 2]] },
      n1: "blu col disegno tono su tono, collo a V e polsini larghi blu scurissimo",
      c2: ["#7b0018", "#f4f4f4", "#7b0018"], calz2: "#7b0018", quale2: "seconda",
      m2: { b: "#7b0018", trama: { t: "rombi", c: "#8f1028" }, pip: "#f7f7f5", col: { t: "v", c: "#7b0018", f: "#f7f7f5" }, pol: [["#f7f7f5", 1.4]] },
      n2: "granata coi bordi bianchi",
      c3: ["#c2daff", "#14213d", "#c2daff"],
      m3: { b: "#c2daff", col: { t: "v", c: "#14213d" }, pol: [["#14213d", 1.4]] },
      n3: "celeste ghiaccio, collo e polsini blu notte" },
    "Celta Vigo": { lega: "Spagna", sigla: "CEL", nomi: ["Celta", "Celta Vigo"],
      c1: ["#8ac3ee", "#f2ebd9"], pant: "#f4f4f4", calz: "#8ac3ee",
      m1: { b: "#8ac3ee", trama: { t: "fili", c: "#a6d2f3" }, col: { t: "tondo", c: "#f2ebd9", f: "#c8102e" }, pol: [["#f2ebd9", 1.5], ["#c8102e", 0.6]] },
      n1: "celeste, collo e polsini crema col filo rosso",
      c2: ["#14203f", "#f2ebd9", "#14203f"], calz2: "#14203f", quale2: "seconda",
      m2: { b: "#14203f", rag: 1, man: "#f2ebd9", pip: "#c8102e", col: { t: "tondo", c: "#14203f", f: "#8ac3ee" }, pol: [["#14203f", 1.2]] },
      n2: "blu notte con le spalle e le maniche crema, filetto rosso",
      c3: ["#d30430", "#14203f", "#14203f"],
      m3: { b: "#d30430", palo: [["#14203f", 45.5, 54.5], ["#8ac3ee", 47.6, 52.4]], man: "#d30430", col: { t: "polo", c: "#14203f" }, pol: [["#14203f", 1.4]] },
      n3: "rossa con la banda al centro celeste e blu notte" },
    "Levante": { lega: "Spagna", sigla: "LVT", nomi: ["Levante", "Levante"],
      c1: ["#661424", "#222730"], righe: 1, pant: "#222730", calz: "#222730",
      m1: { b: "#661424", r: ["#222730", 7.2, 7.2], man: "#661424", col: { t: "polo", c: "#eeeae0", f: "#661424" }, pol: [["#eeeae0", 1.6]] },
      n1: "sette righe granata e blu notte, maniche granata, colletto a polo e polsini bianco sporco",
      c2: ["#149a5c", "#661424", "#149a5c"], calz2: "#149a5c", quale2: "terza",
      m2: { b: "#149a5c", palo: [["#222730", 59, 60.6], ["#8a1c33", 61.2, 62.8]], retro: { palo: 0 }, man: "#149a5c", col: { t: "v", c: "#149a5c", f: "#c8102e" }, pol: [["#c8102e", 0.8], ["#1f3f9e", 0.8]] },
      n2: "verde con la doppia riga blu e granata sotto lo stemma",
      c3: ["#eeeae0", "#17171a", "#eeeae0"], num3: "#17171a",
      m3: { b: "#eeeae0", r: ["#17171a", 7.2, 7.2], man: "righe", col: { t: "polo", c: "#eeeae0", f: "#661424" }, pol: [["#eeeae0", 1.6]] },
      n3: "sette righe bianco sporco e nere" },
    "Elche": { lega: "Spagna", sigla: "ELC", nomi: ["Elche", "Elche"],
      c1: ["#f4f4f4", "#00874b"], pant: "#f4f4f4", calz: "#f4f4f4", num: "#00874b",
      m1: { b: "#f8f8f6", oriz: ["#00874b", 34, 1, 11, 1], man: "#f8f8f6", col: { t: "tondo", c: "#f8f8f6", f: "#161616" }, pol: [["#161616", 1.2]] },
      n1: "bianca con la fascia verde larga sul petto, bordi neri",
      c2: ["#4b1f7a", "#c9a646", "#4b1f7a"], calz2: "#4b1f7a", quale2: "seconda", num2: "#c9a646",
      m2: { b: "#4b1f7a", trama: { t: "rombi", c: "#5d2e90" }, col: { t: "tondo", c: "#4b1f7a", f: "#c9a646" } },
      n2: "viola col disegno tono su tono, numeri oro",
      c3: ["#141414", "#1f9d55", "#141414"],
      m3: { b: "#111111", sfuma: "#1f9d55", col: { t: "tondo", c: "#111111" } },
      n3: "nera che sfuma nel verde" },
    "Malaga": { lega: "Spagna", sigla: "MAL", nomi: ["Malaga", "Malaga"],
      c1: ["#6ec1e4", "#f4f4f4"], righe: 1, pant: "#103e9e", calz: "#f4f4f4", num: "#14224f",
      m1: { b: "#6ec1e4", r: ["#f7f7f5", 10, 10], oro: "#14224f", man: "#f7f7f5", retro: { r: 0, oro: 0, man: "#6ec1e4" }, col: { t: "polo", c: "#14224f" }, pol: [["#2e9b4f", 0.9], ["#6b2d8f", 0.9]] },
      n1: "righe larghe celesti e bianche col filo blu, colletto a polo blu notte, polsini verdi e viola; dietro celeste",
      c2: ["#d98e8c", "#7a1f2b", "#f4f4f4"], calz2: "#f4f4f4", quale2: "seconda",
      m2: { b: "#d98e8c", rag: 1, man: "#f1e6d2", col: { t: "v", c: "#7a1f2b" } },
      n2: "rosa antico con le maniche crema, collo a V rosso scuro",
      c3: ["#161616", "#ff3ea5", "#161616"], num3: "#ff3ea5",
      m3: { b: "#161616", pip: "#ff3ea5", col: { t: "tondo", c: "#161616", f: "#ff3ea5" }, pol: [["#ff3ea5", 0.8]] },
      n3: "nera coi dettagli rosa acceso" },

    // ---------------- GERMANIA ----------------
    "Elversberg": { lega: "Germania", sigla: "ELV", nomi: ["Elversberg", "Elversberg"],
      c1: ["#f4f4f4", "#141414"], pant: "#f4f4f4", calz: "#f4f4f4", num: "#17171b",
      m1: { b: "#f8f8f6", quarti: ["#161616", 0], man: ["#161616", "#f8f8f6"], col: { t: "tondo", c: "#f8f8f6", f: "#c2a878" } },
      n1: "a quattro riquadri bianchi e neri, una manica nera e una bianca",
      c2: ["#ff3b1f", "#f4f4f4", "#ff3b1f"], calz2: "#ff3b1f", quale2: "terza",
      m2: { b: "#ff3b1f", trama: { t: "rombi", c: "#ff6a4d" }, col: { t: "tondo", c: "#ff3b1f", f: "#f7f7f5" } },
      n2: "rosso-arancio acceso col disegno a puntini",
      c3: ["#161616", "#c9a24b", "#161616"], num3: "#c9a24b",
      m3: { b: "#161616", trama: { t: "diag", c: "#c9a24b", c2: "#c9a24b" }, col: { t: "tondo", c: "#161616", f: "#c9a24b" }, pol: [["#c9a24b", 1.2]] },
      n3: "nera a righine oro in diagonale" },
    "Hoffenheim": { lega: "Germania", sigla: "HOF", nomi: ["Hoffenheim", "Hoffenheim"],
      c1: ["#1c63b7", "#f4f4f4"], pant: "#1c63b7", calz: "#1c63b7",
      m1: { b: "#1c63b7", trama: { t: "fili", c: "#3079cf" }, rag: 1, man: "#f7f7f5", col: { t: "v", c: "#0e1f4d" }, pol: [["#0e1f4d", 1.2]] },
      n1: "blu con le maniche bianche che partono dal collo, collo a V blu notte",
      c2: ["#b7b5e8", "#6d66ac", "#6d66ac"], calz2: "#b7b5e8", quale2: "terza",
      m2: { b: "#b7b5e8", palo: [["#6d66ac", 41, 59], ["#6d66ac", 35.5, 38], ["#6d66ac", 62, 64.5]], man: "#b7b5e8", col: { t: "tondo", c: "#b7b5e8", f: "#ece6d6" }, pol: [["#ece6d6", 1]] },
      n2: "lilla con la banda viola al centro e due righe ai lati",
      c3: ["#ece6d6", "#0e1f4d", "#ece6d6"],
      m3: { b: "#ece6d6", trama: { t: "diag", c: "#ddd5c1", c2: "#f6f2e8" }, col: { t: "tondo", c: "#0e1f4d" } },
      n3: "color avorio a pennellate tono su tono, collo blu notte" },
    "Werder Brema": { lega: "Germania", sigla: "WER", nomi: ["Werder", "Werder Brema"],
      c1: ["#009a59", "#f4f4f4"], righe: 1, pant: "#f4f4f4", calz: "#009a59", num: "#0b5a36",
      m1: { b: "#f8f8f6", palo: [["#009a59", 30, 42], ["#009a59", 58, 70]], man: "#009a59", col: { t: "tondo", c: "#009a59" }, pol: [["#f8f8f6", 1]] },
      n1: "bianca con due righe verdi larghe, maniche verdi",
      c2: ["#ff7070", "#006f6f", "#006f6f"], calz2: "#ff7070", quale2: "terza", num2: "#006f6f",
      m2: { b: "#ff7070", trama: { t: "rombi", c: "#ff8c8c" }, pip: "#006f6f", col: { t: "tondo", c: "#006f6f" }, pol: [["#006f6f", 1]] },
      n2: "corallo coi dettagli verde petrolio",
      c3: ["#004432", "#f28c28", "#004432"],
      m3: { b: "#004432", trama: { t: "fili", c: "#0a5a45" }, col: { t: "tondo", c: "#004432", f: "#f28c28" }, pol: [["#f28c28", 0.7], ["#f7f7f5", 0.7]] },
      n3: "verde scuro a righine tono su tono, bordi arancio e bianchi" },
    "Colonia": { lega: "Germania", sigla: "COL", nomi: ["Colonia", "Colonia"],
      c1: ["#f4f4f4", "#e30613"], pant: "#f4f4f4", calz: "#f4f4f4", num: "#e30613",
      m1: { b: "#f8f8f6", pip: "#e30613", col: { t: "v", c: "#e30613", f: "#161616" }, pol: [["#e30613", 1.5], ["#161616", 0.6]] },
      n1: "bianca, strisce rosse sulle spalle, collo a V e polsini rossi col filo nero",
      c2: ["#0d1452", "#e30613", "#0d1452"], calz2: "#0d1452", quale2: "terza",
      m2: { b: "#0d1452", tracolla: [["#f7f7f5", 9], ["#e30613", 5]], man: "#0d1452", pip: "#f7f7f5", col: { t: "tondo", c: "#f7f7f5", f: "#e30613" }, pol: [["#f7f7f5", 1.3], ["#e30613", 0.5]] },
      n2: "blu notte con la pennellata rossa e bianca in diagonale, collo e polsini bianchi",
      c3: ["#e30613", "#f4f4f4", "#e30613"],
      m3: { b: "#e30613", trama: { t: "fili", c: "#f7f7f5" }, col: { t: "v", c: "#f7f7f5" }, pol: [["#f7f7f5", 1.2]] },
      n3: "rossa a righine bianche sottili, collo bianco" },
    "Magonza": { lega: "Germania", sigla: "MAG", nomi: ["Magonza", "Magonza"],
      c1: ["#e30613", "#f4f4f4"], pant: "#e30613", calz: "#e30613",
      m1: { b: "#e30613", trama: { t: "rombi", c: "#c90510" }, col: { t: "tondo", c: "#f7f7f5" }, pol: [["#f7f7f5", 1.5]] },
      n1: "rossa col disegno a rombi tono su tono, collo e polsini bianchi",
      c2: ["#44474c", "#e8b49a", "#44474c"], calz2: "#44474c", quale2: "terza", num2: "#e8b49a",
      m2: { b: "#44474c", trama: { t: "rombi", c: "#53575d" }, col: { t: "v", c: "#e8b49a" }, pol: [["#e8b49a", 1.4]] },
      n2: "grigio antracite, collo a V e polsini color arenaria",
      c3: ["#f4f4f4", "#e30613", "#f4f4f4"], num3: "#e30613",
      m3: { b: "#f8f8f6", palo: [["#e30613", 25, 27.4], ["#e30613", 72.6, 75]], man: "#f8f8f6", col: { t: "tondo", c: "#e30613" } },
      n3: "bianca coi fianchi e il collo rossi" },
    "Stoccarda": { lega: "Germania", sigla: "STO", nomi: ["Stoccarda", "Stoccarda"],
      c1: ["#f4f4f4", "#e32219"], pant: "#f4f4f4", calz: "#f4f4f4",
      m1: { b: "#f8f8f6", oriz: ["#e32219", 34, 1, 9, 1], man: "#f8f8f6", col: { t: "tondo", c: "#f8f8f6", f: "#e32219" }, pol: [["#e32219", 6]] },
      n1: "bianca con l'anello rosso sul petto, maniche rosse dalla metà in giù",
      c2: ["#d2a564", "#141414", "#d2a564"], calz2: "#d2a564", quale2: "terza", num2: "#17171b",
      m2: { b: "#d2a564", oriz: ["#161616", 34, 1, 9, 1], man: "#d2a564", col: { t: "tondo", c: "#161616" }, pol: [["#161616", 1.6]] },
      n2: "oro con l'anello nero sul petto, collo e polsini neri",
      c3: ["#e32219", "#f4f4f4", "#e32219"],
      m3: { b: "#e32219", oriz: ["#f7f7f5", 34, 1, 9, 1], man: "#e32219", col: { t: "v", c: "#f7f7f5", f: "#e32219" }, pol: [["#f7f7f5", 1.2]] },
      n3: "rossa con l'anello bianco sul petto" },
    "Amburgo": { lega: "Germania", sigla: "AMB", nomi: ["Amburgo", "Amburgo"],
      c1: ["#f4f4f4", "#0a3a8c"], pant: "#e2001a", calz: "#0a3a8c",
      m1: { b: "#f6f9fd", pip: "#0a3a8c", col: { t: "tondo", c: "#0a3a8c", f: "#161616" }, pol: [["#0a3a8c", 1.2], ["#161616", 0.7]] },
      n1: "bianca, collo e polsini blu e neri (pantaloncini rossi, calzettoni blu)",
      c2: ["#c8102e", "#0e1a4a", "#0e1a4a"], calz2: "#0e1a4a", quale2: "terza",
      m2: { b: "#c8102e", r: ["#0e1a4a", 10, 10], man: "#c8102e", retro: { r: 0 }, pip: "#efe9dc", col: { t: "tondo", c: "#f7f7f5", f: "#0e1a4a" }, pol: [["#f7f7f5", 1.2], ["#0e1a4a", 0.5]] },
      n2: "righe larghe rosse e blu notte, maniche rosse; dietro rossa",
      c3: ["#1f4fb4", "#f4f4f4", "#141414"],
      m3: { b: "#1f4fb4", pip: "#f7f7f5", col: { t: "v", c: "#f7f7f5", f: "#161616" }, pol: [["#f7f7f5", 1.2], ["#161616", 0.6]] },
      n3: "blu reale, collo a V e polsini bianchi e neri" },
    "Paderborn": { lega: "Germania", sigla: "PAD", nomi: ["Paderborn", "Paderborn"],
      c1: ["#141414", "#1e6fd0"], pant: "#141414", calz: "#141414",
      m1: { b: "#161616", palo: [["#1e6fd0", 25, 26.6], ["#1e6fd0", 73.4, 75]], rag: 1, man: "#161616", pip: "#1e6fd0", col: { t: "v", c: "#161616", f: "#1e6fd0" }, pol: [["#1e6fd0", 0.9]] },
      n1: "nera coi profili blu",
      c2: ["#5ccfd6", "#14213d", "#5ccfd6"], calz2: "#5ccfd6", quale2: "terza", num2: "#14213d",
      m2: { b: "#5ccfd6", trama: { t: "diag", c: "#9be5e9", c2: "#3fb6c0" }, pip: "#14213d", col: { t: "tondo", c: "#14213d" } },
      n2: "turchese col disegno tono su tono (nella vera un pavone), bordi blu scuro",
      c3: ["#d0101f", "#c9a646", "#d0101f"], num3: "#c9a646",
      m3: { b: "#d0101f", trama: { t: "fili", c: "#c9a646" }, pip: "#c9a646", col: { t: "tondo", c: "#c9a646" } },
      n3: "rossa a righine oro, collo oro" },
    "Schalke 04": { lega: "Germania", sigla: "S04", nomi: ["Schalke", "Schalke 04"],
      c1: ["#0a4ba8", "#f4f4f4"], pant: "#f4f4f4", calz: "#0a4ba8",
      m1: { b: "#0a4ba8", trama: { t: "rombi", c: "#083a86" }, sfuma: "#07306e", rag: 1, pip: "#7fc4ea", col: { t: "tondo", c: "#0a4ba8", f: "#f7f7f5" } },
      n1: "blu reale che scurisce verso il basso, strisce azzurre sulle spalle",
      c2: ["#abff00", "#0a4ba8", "#0a4ba8"], calz2: "#abff00", quale2: "terza", num2: "#0a4ba8",
      m2: { b: "#abff00", trama: { t: "fili", c: "#98e600" }, rag: 1, pip: "#f7f7f5", col: { t: "tondo", c: "#f7f7f5", f: "#0a4ba8" }, pol: [["#f7f7f5", 0.9], ["#0a4ba8", 0.9]] },
      n2: "verde lime a righine tono su tono, bordi bianchi e blu",
      c3: ["#f4f4f4", "#14213d", "#14213d"],
      m3: { b: "#f8f8f6", rag: 1, pip: "#14213d", col: { t: "polo", c: "#14213d" }, pol: [["#14213d", 1.2]] },
      n3: "bianca, colletto a polo e bordi blu scuro" },
    "Union Berlino": { lega: "Germania", sigla: "UNI", nomi: ["Union", "Union Berlino"],
      c1: ["#e30613", "#f4f4f4"], pant: "#e30613", calz: "#e30613",
      m1: { b: "#e30613", trama: { t: "diag", c: "#c4040f", c2: "#c4040f" }, pip: "#f7f7f5", col: { t: "v", c: "#e30613", f: "#f7f7f5" }, pol: [["#f7f7f5", 1.3]] },
      n1: "rossa col disegno tono su tono, collo a V bordato di bianco, strisce e polsini bianchi",
      c2: ["#f5efd8", "#d8c690", "#f5efd8"], calz2: "#f5efd8", quale2: "terza", num2: "#17171b",
      m2: { b: "#f5efd8", trama: { t: "diag", c: "#ecd98a", c2: "#f2e3a6" }, pip: "#d8c690", col: { t: "tondo", c: "#f5efd8", f: "#d8c690" } },
      n2: "crema con le sfumature giallo e oro chiaro, numero nero",
      c3: ["#35373a", "#e30613", "#141414"],
      m3: { b: "#35373a", trama: { t: "fili", c: "#161616" }, pip: "#e30613", col: { t: "v", c: "#35373a", f: "#e30613" }, pol: [["#e30613", 0.8], ["#161616", 0.8]] },
      n3: "grigio antracite gessato nero, filetti rossi" },
    "Mönchengladbach": { lega: "Germania", sigla: "BMG", nomi: ["Gladbach", "Borussia Mönchengladbach"],
      c1: ["#f4f4f4", "#0b6b45"], pant: "#f4f4f4", calz: "#f4f4f4", num: "#17171b",
      m1: { b: "#f8f8f6", tracolla: [["#0b6b45", 11]], man: "#f8f8f6", col: { t: "tondo", c: "#0b6b45", f: "#161616" }, pol: [["#0b6b45", 1.3]] },
      n1: "bianca con la fascia verde in diagonale (nella vera è fatta di piccoli rombi), collo verde e nero",
      c2: ["#161616", "#a9743f", "#161616"], calz2: "#161616", quale2: "seconda", num2: "#a9743f",
      m2: { b: "#161616", palo: [["#0f5a3c", 25, 28], ["#0f5a3c", 72, 75]], man: "#161616", col: { t: "tondo", c: "#161616", f: "#0f5a3c" }, pol: [["#a9743f", 1]] },
      n2: "nera coi fianchi verde scuro e i bordi bronzo (la turchese, troppo chiara, si confondeva con le maglie bianche)",
      c3: ["#a9d9da", "#0f4a50", "#0f4a50"], num3: "#0f4a50",
      m3: { b: "#a9d9da", man: "#0f4a50", col: { t: "tondo", c: "#0f4a50" } },
      n3: "turchese chiaro con le maniche e il collo petrolio scuro" },

    // ---------------- FRANCIA ----------------
    "Lilla": { lega: "Francia", sigla: "LIL", nomi: ["Lilla", "Lilla"],
      c1: ["#e01e26", "#221f64"], pant: "#221f64", calz: "#221f64",
      m1: { b: "#e01e26", chevron: [["#221f64", 10.5], ["#f7f7f5", 7.5]], man: "#e01e26", col: { t: "tondo", c: "#e01e26", f: "#221f64" } },
      n1: "rossa con la V bianca bordata di blu sul petto (dietro senza)",
      c2: ["#f4f4f4", "#221f64", "#f4f4f4"], calz2: "#f4f4f4", quale2: "seconda", num2: "#221f64",
      m2: { b: "#f8f8f6", trama: { t: "rombi", c: "#e9e9e3" }, col: { t: "polo", c: "#221f64" }, pol: [["#221f64", 1.4], ["#e01e26", 0.6]] },
      n2: "bianca, colletto a polo e polsini blu col filo rosso",
      c3: ["#191970", "#c0c4c8", "#191970"], num3: "#c0c4c8",
      m3: { b: "#191970", palo: [["#e01e26", 26, 27], ["#e01e26", 73, 74]], man: "#191970", col: { t: "polo", c: "#191970", f: "#e01e26" } },
      n3: "blu notte coi gigli rossi sui fianchi, numeri argento" },
    "Lorient": { lega: "Francia", sigla: "LOR", nomi: ["Lorient", "Lorient"],
      c1: ["#f26a21", "#141414"], pant: "#f4f4f4", calz: "#f4f4f4",
      m1: { b: "#f26a21", trama: { t: "rombi", c: "#f6853f" }, col: { t: "tondo", c: "#f7f7f5", f: "#161616" }, pol: [["#f7f7f5", 0.8], ["#f26a21", 0.5], ["#161616", 0.8]] },
      n1: "arancione col disegno a triangoli tono su tono, collo e polsini a righine bianche e nere",
      c2: ["#1f4e9e", "#0b1233", "#0b1233"], calz2: "#0b1233", quale2: "terza",
      m2: { b: "#1f4e9e", oriz: [["#7fc4ea", 30, 14, 0.9, 4], ["#9fe0b0", 37, 14, 0.9, 4]], man: "#0b1233", col: { t: "polo", c: "#0b1233" } },
      n2: "blu con le linee azzurre e verde chiaro sul davanti, maniche blu notte",
      c3: ["#fffae4", "#141414", "#fffae4"],
      m3: { b: "#fffae4", trama: { t: "rombi", c: "#f0e6c4" }, col: { t: "tondo", c: "#161616" }, pol: [["#e9dcb0", 1.6]] },
      n3: "crema coi motivi a fiori tono su tono, collo nero" },
    "Brest": { lega: "Francia", sigla: "BRS", nomi: ["Brest", "Brest"],
      c1: ["#e30613", "#f4f4f4"], pant: "#e30613", calz: "#e30613",
      m1: { b: "#e30613", trama: { t: "fili", c: "#c4040f" }, col: { t: "tondo", c: "#f7f7f5" } },
      n1: "rossa a righine tono su tono, collo bianco",
      c2: ["#0c1150", "#f2d21f", "#0c1150"], calz2: "#0c1150", quale2: "terza", num2: "#f2d21f",
      m2: { b: "#0c1150", pip: "#f2d21f", col: { t: "polo", c: "#0c1150", f: "#f2d21f" }, pol: [["#f2d21f", 0.8]] },
      n2: "blu notte coi filetti oro",
      c3: ["#f4f4f4", "#00003a", "#00003a"],
      m3: { b: "#f8f8f6", col: { t: "tondo", c: "#f8f8f6", f: "#00003a" } },
      n3: "bianca, scritte blu scuro" },
    "Lens": { lega: "Francia", sigla: "LEN", nomi: ["Lens", "Lens"],
      c1: ["#ffd100", "#e30613"], pant: "#e30613", calz: "#e30613", num: "#e30613",
      m1: { b: "#ffd100", trama: { t: "fili", c: "#f0c000" }, col: { t: "tondo", c: "#e30613", f: "#ffd100" }, pol: [["#e30613", 1.5]] },
      n1: "gialla, collo e polsini rossi",
      c2: ["#161616", "#1fa864", "#161616"], calz2: "#161616", quale2: "seconda",
      m2: { b: "#161616", trama: { t: "rombi", c: "#2c2c2c" }, pip: "#1fa864", col: { t: "tondo", c: "#161616", f: "#1fa864" }, pol: [["#1fa864", 1.2]] },
      n2: "nera col disegno tono su tono, strisce e bordi verdi",
      c3: ["#f4f4f4", "#e30613", "#f4f4f4"],
      m3: { b: "#f8f8f6", tracolla: [["#e30613", 12], ["#ffd100", 6, -3.6]], man: "#f8f8f6", pip: "#ffd100", col: { t: "tondo", c: "#e30613", f: "#ffd100" }, pol: [["#e30613", 0.9], ["#ffd100", 0.9]] },
      n3: "bianca con la fascia in diagonale rossa e gialla" },
    "Nizza": { lega: "Francia", sigla: "NIZ", nomi: ["Nizza", "Nizza"],
      c1: ["#e30613", "#141414"], righe: 1, pant: "#141414", calz: "#141414", num: "#ffffff",
      m1: { b: "#e30613", r: ["#161616", 6, 6], man: "righe", col: { t: "v", c: "#161616" }, pol: [["#161616", 1.2]] },
      n1: "righe rosse e nere sottili anche dietro e sulle maniche, collo a V nero",
      c2: ["#d2b76e", "#141414", "#141414"], calz2: "#141414", quale2: "terza", num2: "#17171b",
      m2: { b: "#d2b76e", palo: [["#161616", 25, 28], ["#161616", 72, 75]], man: "#d2b76e", col: { t: "polo", c: "#161616" }, pol: [["#161616", 1.2]] },
      n2: "oro chiaro coi fianchi, il colletto e i bordi neri",
      c3: ["#f4f4f4", "#141414", "#f4f4f4"],
      m3: { b: "#f8f8f6", col: { t: "polo", c: "#f8f8f6", f: "#161616", f2: "#e30613" }, pol: [["#161616", 0.8], ["#e30613", 0.8]] },
      n3: "bianca coi dettagli neri e rossi" },
    "Tolosa": { lega: "Francia", sigla: "TOL", nomi: ["Tolosa", "Tolosa"],
      c1: ["#3c0082", "#f4f4f4"], pant: "#3c0082", calz: "#3c0082",
      m1: { b: "#3c0082", palo: [["#b9a0d8", 27.8, 30.2], ["#f7f7f5", 28.4, 29.6], ["#b9a0d8", 36.2, 38.6], ["#f7f7f5", 36.8, 38], ["#b9a0d8", 44.6, 47], ["#f7f7f5", 45.2, 46.4],
        ["#b9a0d8", 53, 55.4], ["#f7f7f5", 53.6, 54.8], ["#b9a0d8", 61.4, 63.8], ["#f7f7f5", 62, 63.2], ["#b9a0d8", 69.8, 72.2], ["#f7f7f5", 70.4, 71.6]],
        retro: { palo: 0 }, man: "#3c0082", col: { t: "tondo", c: "#f7f7f5", f: "#b9a0d8" }, pol: [["#f7f7f5", 1.3]] },
      n1: "viola con sei righe sottili bianche bordate di lilla (dietro senza), collo e polsini bianchi",
      c2: ["#f4f4f4", "#e83e8c", "#f4f4f4"], calz2: "#f4f4f4", quale2: "seconda", num2: "#4a1a7a",
      m2: { b: "#f8f8f6", trama: { t: "fili", c: "#e83e8c" }, sfuma: "#d58ad0", man: "#f8f8f6", col: { t: "tondo", c: "#f8f8f6", f: "#e83e8c" } },
      n2: "bianca a righine rosa, in basso sfuma nel rosa e viola" },
    "Le Mans": { lega: "Francia", sigla: "LEM", nomi: ["Le Mans", "Le Mans"],
      c1: ["#d7141a", "#ffcc00"], righe: 1, pant: "#d7141a", calz: "#d7141a", num: "#17171b",
      m1: { b: "#d7141a", r: ["#ffcc00", 6.5, 6.5], palo: [["#e8d9b0", 40.25, 59.75]], man: "#ffcc00", pip: "#d7141a", col: { t: "tondo", c: "#d7141a" } },
      n1: "righe rosse e gialle con la fascia beige al centro, maniche gialle",
      c2: ["#00514b", "#f4f4f4", "#00514b"], calz2: "#00514b", quale2: "terza",
      m2: { b: "#00514b", trama: { t: "scacchi", c: "#f7f7f5" }, retro: { trama: 0 }, man: "#00514b", spalla: "#c9a646", col: { t: "tondo", c: "#00514b", f: "#c9a646" } },
      n2: "a scacchi verdi e bianchi, maniche verde scuro, spalle oro; dietro verde",
      c3: ["#ffd500", "#d7141a", "#ffd500"], num3: "#d7141a",
      m3: { b: "#ffd500", oriz: [["#d7141a", 35, 1, 13, 1], ["#f0d9a0", 41, 1, 1, 1]], man: "#ffd500", pip: "#d7141a", col: { t: "tondo", c: "#d7141a" } },
      n3: "gialla con la fascia rossa sul petto divisa da una riga chiara" },
    "Troyes": { lega: "Francia", sigla: "TRO", nomi: ["Troyes", "Troyes"],
      c1: ["#1a4fb4", "#f4f4f4"], pant: "#1a4fb4", calz: "#1a4fb4",
      m1: { b: "#1a4fb4", trama: { t: "rombi", c: "#2c62c8" }, col: { t: "tondo", c: "#1a4fb4", f: "#f7f7f5" }, pol: [["#f7f7f5", 0.9]] },
      n1: "blu col disegno tono su tono, filetti bianchi",
      c2: ["#8fd3c1", "#006d50", "#8fd3c1"], calz2: "#006d50", quale2: "terza", num2: "#006d50",
      m2: { b: "#8fd3c1", trama: { t: "diag", c: "#b9e8dc", c2: "#63b9a4" }, col: { t: "tondo", c: "#006d50" }, pol: [["#006d50", 1.3]] },
      n2: "verde acqua a onde in tre toni, collo e polsini verde scuro",
      c3: ["#f4f4f4", "#f6c9ae", "#f4f4f4"],
      m3: { b: "#f8f8f6", sfuma: "#f6c9ae", col: { t: "tondo", c: "#f8f8f6", f: "#e9a98a" } },
      n3: "bianca coi toni caldi del tramonto in basso" },
    "Strasburgo": { lega: "Francia", sigla: "STR", nomi: ["Strasburgo", "Strasburgo"],
      c1: ["#1246c8", "#f4f4f4"], pant: "#f4f4f4", calz: "#1246c8",
      m1: { b: "#1246c8", oriz: ["#0b2a7a", 33, 1, 12, 1], man: "#1246c8", pip: "#f7f7f5", col: { t: "tondo", c: "#0b2a7a", f: "#f7f7f5" }, pol: [["#f7f7f5", 0.9]] },
      n1: "blu con la fascia larga blu più scuro sul petto, filetti bianchi",
      c2: ["#faf7f0", "#7fc4ea", "#faf7f0"], calz2: "#faf7f0", quale2: "seconda", num2: "#1246c8",
      m2: { b: "#faf7f0", oriz: [["#7fc4ea", 27, 1, 3.4, 1], ["#1246c8", 32.6, 1, 3.4, 1]], man: "#faf7f0", pip: "#7fc4ea", col: { t: "polo", c: "#7fc4ea" }, pol: [["#7fc4ea", 1.3]] },
      n2: "bianco crema con due fasce azzurra e blu in alto sul petto, colletto a polo azzurro",
      c3: ["#14204a", "#0a0a0a", "#0a0a0a"],
      m3: { b: "#14204a", r: ["#0a0a0a", 7, 7], man: "righe", pip: "#f7f7f5", col: { t: "polo", c: "#0a0a0a", f: "#14204a" } },
      n3: "righe blu notte e nere" },
    "Auxerre": { lega: "Francia", sigla: "AUX", nomi: ["Auxerre", "Auxerre"],
      c1: ["#f4f4f4", "#1f4fbf"], pant: "#f4f4f4", calz: "#f4f4f4", num: "#1f4fbf",
      m1: { b: "#f8f8f6", pip: "#1f4fbf", col: { t: "polo", c: "#14214a" }, pol: [["#14214a", 1.4]] },
      n1: "bianca, striscia blu dalla spalla al polsino, colletto a polo e polsini blu notte",
      c2: ["#161616", "#f4f4f4", "#161616"], calz2: "#161616", quale2: "seconda",
      m2: { b: "#161616", banda: ["#f7f7f5", "#1f4fbf", "#1f4fbf"], retro: { banda: 0 }, man: "#161616", col: { t: "tondo", c: "#161616", f: "#f7f7f5" }, pol: [["#f7f7f5", 1.2], ["#7fc4ea", 0.5]] },
      n2: "nera con la fascia bianca e blu sul petto (dietro senza)",
      c3: ["#1e5aa8", "#14214a", "#1e5aa8"],
      m3: { b: "#1e5aa8", palo: [["#f7f7f5", 40.4, 59.6], ["#14214a", 41.4, 58.6]], man: "#1e5aa8", col: { t: "tondo", c: "#14214a", f: "#f7f7f5" }, pol: [["#14214a", 1.3], ["#f7f7f5", 0.5]] },
      n3: "blu con la banda larga blu notte al centro bordata di bianco" },
    "Angers": { lega: "Francia", sigla: "ANG", nomi: ["Angers", "Angers"],
      c1: ["#141414", "#f4f4f4"], righe: 1, pant: "#141414", calz: "#141414", num: "#17171b",
      m1: { b: "#f7f7f5", r: ["#161616", 7.5, 7.5], man: "#161616", col: { t: "tondo", c: "#f7f7f5" } },
      n1: "righe bianche e nere, maniche nere, collo bianco",
      c2: ["#1f4fb5", "#d7182a", "#1f4fb5"], calz2: "#1f4fb5", quale2: "terza",
      m2: { b: "#1f4fb5", chevron: [["#c9a227", 10], ["#d7182a", 7.4]], man: "#1f4fb5", col: { t: "polo", c: "#1f4fb5", f: "#c9a227" } },
      n2: "blu con la V rossa bordata d'oro sul petto",
      c3: ["#f4f4f4", "#c0c4c8", "#f4f4f4"],
      m3: { b: "#f8f8f6", pip: "#c0c4c8", col: { t: "tondo", c: "#f8f8f6", f: "#c0c4c8" }, pol: [["#c0c4c8", 1]] },
      n3: "bianca coi profili argento" },
    "Le Havre": { lega: "Francia", sigla: "HAV", nomi: ["Le Havre", "Le Havre"],
      c1: ["#8ed6f9", "#0d2142"], pant: "#0d2142", calz: "#0d2142",
      m1: { b: "#0d2142", meta: ["#8ed6f9", "#0d2142"], man: "#0d2142", col: { t: "v", c: "#0d2142", f: "#8ed6f9" } },
      n1: "metà celeste e metà blu notte, maniche blu notte",
      c2: ["#2e2427", "#8ed6f9", "#2e2427"], calz2: "#2e2427", quale2: "terza",
      m2: { b: "#2e2427", trama: { t: "fili", c: "#4f7f96" }, col: { t: "v", c: "#2e2427", f: "#f1e9d8" }, pol: [["#f1e9d8", 0.8], ["#8ed6f9", 0.8]] },
      n2: "marrone scuro a righine celesti, bordi panna e celesti",
      c3: ["#f0f7ef", "#0d2142", "#f0f7ef"],
      m3: { b: "#f0f7ef", palo: [["#0d2142", 25, 27.4], ["#0d2142", 72.6, 75]], man: "#f0f7ef", col: { t: "v", c: "#f0f7ef", f: "#0d2142" }, pol: [["#0d2142", 0.9]] },
      n3: "quasi bianca coi fianchi e i bordi blu notte" },
    // ---- il «Resto d'Europa» (29 dic 2026): 9 squadre fuori dai cinque campionati ----
    "Benfica": { lega: "Resto d'Europa", sigla: "BEN", nomi: ["Benfica", "Benfica"],
      c1: ["#e30613", "#f4f4f4"], pant: "#f4f4f4", calz: "#e30613",
      m1: { b: "#e30613", pip: "#f7f7f5", col: { t: "tondo", c: "#f7f7f5" }, pol: [["#f7f7f5", 1.4]] },
      n1: "rossa, colletto, polsini e strisce sulle spalle bianchi",
      c2: ["#f4f4f4", "#e30613", "#f4f4f4"], calz2: "#f4f4f4", quale2: "seconda", num2: "#c8102e",
      m2: { b: "#f8f8f6", pip: "#e30613", col: { t: "polo", c: "#e30613" }, pol: [["#e30613", 1.4]] },
      n2: "bianca, colletto a polo, polsini e strisce sulle spalle rossi",
      c3: ["#161616", "#c8102e", "#161616"],
      m3: { b: "#161616", trama: { t: "diag", c: "#c8102e", c2: "#e84a8a" }, col: { t: "tondo", c: "#161616", f: "#c8102e" } },
      n3: "nera col disegno rosso e rosa" },
    "Porto": { lega: "Resto d'Europa", sigla: "POR", nomi: ["Porto", "Porto"],
      c1: ["#1a3fd0", "#f4f4f4"], righe: 1, pant: "#1a3fd0", calz: "#1a3fd0", num: "#d0102a",
      m1: { b: "#f7f7f5", r: ["#1a3fd0", 16, 16], man: "#1a3fd0", retro: { r: 0 }, col: { t: "tondo", c: "#f7f7f5", f: "#1a3fd0" }, pol: [["#f7f7f5", 1.8]] },
      n1: "righe larghe bianche e blu (bianca al centro), maniche blu col polsino bianco, colletto bianco; dietro bianca col numero rosso",
      c2: ["#520d28", "#e9dcc0", "#520d28"], calz2: "#520d28", quale2: "seconda", num2: "#e9dcc0",
      m2: { b: "#520d28", trama: { t: "fili", c: "#440a20" }, col: { t: "polo", c: "#520d28", f: "#e9dcc0" }, pol: [["#e9dcc0", 0.8]] },
      n2: "vinaccia scuro (il colore del vino Porto) a righine tono su tono, dettagli crema",
      c3: ["#bae0e3", "#1a3fd0", "#bae0e3"],
      m3: { b: "#bae0e3", col: { t: "v", c: "#1a3fd0", f: "#f7f7f5" }, pol: [["#1a3fd0", 1.2], ["#f7f7f5", 0.5]] },
      n3: "celeste chiaro, collo e polsini blu col filo bianco" },
    "Sporting Lisbona": { lega: "Resto d'Europa", sigla: "SPO", nomi: ["Sporting", "Sporting Lisbona"],
      c1: ["#00804c", "#f4f4f4"], righe: 1, pant: "#141414", calz: "#00804c", num: "#17171b",
      m1: { b: "#f8f8f6", oriz: ["#00804c", 12, 14, 7, 6], retro: { oriz: ["#00804c", 12, 14, 7, 6] }, col: { t: "v", c: "#00804c" } },
      n1: "fasce bianche e verdi per traverso (anche su maniche e schiena), colletto verde, pantaloncini neri",
      c2: ["#d3b06c", "#141414", "#d3b06c"], calz2: "#d3b06c", quale2: "seconda", num2: "#17171b",
      m2: { b: "#d3b06c", pip: "#161616", col: { t: "v", c: "#d3b06c", f: "#161616" }, pol: [["#161616", 1.4]] },
      n2: "oro coi profili e i polsini neri",
      c3: ["#004f2f", "#d3b06c", "#004f2f"], num3: "#d3b06c",
      m3: { b: "#004f2f", col: { t: "tondo", c: "#004f2f", f: "#d3b06c" } },
      n3: "verde scuro coi dettagli oro (la maglia dei 120 anni)" },
    "Ajax": { lega: "Resto d'Europa", sigla: "AJA", nomi: ["Ajax", "Ajax"],
      c1: ["#f4f4f4", "#c8102e"], pant: "#f4f4f4", calz: "#f4f4f4",
      m1: { b: "#f8f8f6", palo: [["#c8102e", 34, 66]], man: "#f8f8f6", pip: "#c8102e", col: { t: "tondo", c: "#f8f8f6" } },
      n1: "bianca con la fascia rossa larga al centro (anche dietro), strisce rosse sulle spalle",
      c2: ["#161616", "#c9895f", "#161616"], calz2: "#161616", quale2: "seconda", num2: "#c9895f",
      m2: { b: "#161616", col: { t: "v", c: "#161616", f: "#c9895f" }, pol: [["#c9895f", 0.9]] },
      n2: "nera coi dettagli arancio spento",
      c3: ["#cbdeef", "#1c2c5b", "#cbdeef"],
      m3: { b: "#cbdeef", col: { t: "tondo", c: "#1c2c5b" }, pol: [["#1c2c5b", 1.2]] },
      n3: "celeste chiaro coi dettagli blu scuro" },
    "PSV": { lega: "Resto d'Europa", sigla: "PSV", nomi: ["PSV", "PSV Eindhoven"],
      c1: ["#e2001a", "#f4f4f4"], righe: 1, pant: "#141414", calz: "#f4f4f4", num: "#17171b",
      m1: { b: "#e2001a", r: ["#f7f7f5", 8.5, 8.5], man: "#e2001a", col: { t: "tondo", c: "#161616" }, pol: [["#161616", 1.3]] },
      n1: "righe rosse e bianche, maniche rosse, collo e polsini neri, pantaloncini neri",
      c2: ["#00245a", "#2fb8e6", "#00245a"], calz2: "#00245a", quale2: "terza",
      m2: { b: "#00245a", trama: { t: "rombi", c: "#0a3a80" }, col: { t: "tondo", c: "#00245a", f: "#2fb8e6" }, pol: [["#2fb8e6", 1]] },
      n2: "blu notte col disegno tono su tono, bordi azzurri",
      c3: ["#f4f4f4", "#ff7a1a", "#f4f4f4"],
      m3: { b: "#f8f8f6", col: { t: "v", c: "#ff7a1a" }, pol: [["#ff7a1a", 1.2]] },
      n3: "bianca col collo a V e i polsini arancio" },
    "Feyenoord": { lega: "Resto d'Europa", sigla: "FEY", nomi: ["Feyenoord", "Feyenoord"],
      c1: ["#e30613", "#f4f4f4"], righe: 1, pant: "#141414", calz: "#141414", num: "#17171b",
      m1: { b: "#f7f7f5", meta: ["#e30613", "#f7f7f5"], man: ["#f7f7f5", "#e30613"], pip: "#161616", col: { t: "tondo", c: "#161616" } },
      n1: "metà rossa e metà bianca con le maniche scambiate (bianca dalla parte rossa, rossa dalla parte bianca), collo e strisce sulle spalle neri",
      c2: ["#8fc4e8", "#e30613", "#8fc4e8"], calz2: "#8fc4e8", quale2: "seconda", num2: "#17171b",
      m2: { b: "#8fc4e8", col: { t: "polo", c: "#161616", f: "#e30613" }, pol: [["#161616", 1.6], ["#e30613", 0.8]] },
      n2: "azzurro cielo, colletto a polo e polsini neri, dettagli rossi",
      c3: ["#1f2240", "#f28c28", "#1f2240"], num3: "#f28c28",
      m3: { b: "#1f2240", trama: { t: "rombi", c: "#2a2e55" }, col: { t: "tondo", c: "#1f2240", f: "#f28c28" }, pol: [["#f28c28", 0.8]] },
      n3: "blu notte col disegno tono su tono, dettagli arancioni" },
    "Galatasaray": { lega: "Resto d'Europa", sigla: "GAL", nomi: ["Gala", "Galatasaray"],
      c1: ["#ffb300", "#b8142e"], righe: 1, pant: "#b8142e", calz: "#8b0e2c", num: "#ffffff",
      m1: { b: "#b8142e", meta: ["#fdb52a", "#b8142e"], man: ["#b8142e", "#fdb52a"], retro: { meta: 0, man: ["#b8142e", "#fdb52a"] }, col: { t: "tondo", c: "#b8142e" } },
      n1: "metà gialla e metà rossa con le maniche scambiate (rossa dalla parte gialla); dietro tutta rossa con una manica gialla",
      c2: ["#35363a", "#6e2c6b", "#161616"], calz2: "#161616", quale2: "seconda",
      m2: { b: "#35363a", col: { t: "tondo", c: "#6e2c6b" }, pol: [["#6e2c6b", 1.4]] },
      n2: "grigio molto scuro, collo e polsini viola",
      c3: ["#f4f4f4", "#a32638", "#f4f4f4"],
      m3: { b: "#f8f8f6", col: { t: "tondo", c: "#a32638", f: "#ffb300" }, pol: [["#a32638", 0.9], ["#ffb300", 0.9]] },
      n3: "bianca, collo e polsini rossi e gialli" },
    "Fenerbahçe": { lega: "Resto d'Europa", sigla: "FNB", nomi: ["Fenerbahçe", "Fenerbahçe"],
      c1: ["#ffe500", "#0b1f4d"], righe: 1, pant: "#0b1f4d", calz: "#0b1f4d", num: "#ffffff",
      m1: { b: "#0b1f4d", r: ["#ffe500", 7, 11], man: "#ffe500", pip: "#0b1f4d", col: { t: "tondo", c: "#0b1f4d", f: "#f7f7f5" }, pol: [["#f7f7f5", 0.8], ["#0b1f4d", 2]] },
      n1: "righe gialle larghe e blu notte più strette (blu al centro), maniche gialle col polsino blu, profili bianchi",
      c2: ["#0c1633", "#f4f4f4", "#0c1633"], calz2: "#0c1633", quale2: "terza",
      m2: { b: "#0c1633", trama: { t: "rombi", c: "#16224a" }, pip: "#f7f7f5", col: { t: "v", c: "#0c1633" } },
      n2: "blu notte col disegno tono su tono, strisce bianche sulle spalle",
      c3: ["#f4f0e2", "#f3e59a", "#f4f0e2"],
      m3: { b: "#f4f0e2", r: ["#f3e59a", 9, 9], man: "#f4f0e2", col: { t: "tondo", c: "#f4f0e2" } },
      n3: "righe morbide bianco sporco e giallo pallido" },
    "Celtic": { lega: "Resto d'Europa", sigla: "CLT", nomi: ["Celtic", "Celtic"],
      c1: ["#018749", "#f4f4f4"], righe: 1, pant: "#f4f4f4", calz: "#f4f4f4", num: "#17171b",
      m1: { b: "#f8f8f6", oriz: ["#018749", 14, 17, 8.5, 5], retro: { oriz: ["#018749", 14, 17, 8.5, 5] }, man: "#f8f8f6", pol: [["#f8f8f6", 2.4], ["#018749", 3.6]], pip: "#018749", col: { t: "tondo", c: "#f8f8f6" } },
      n1: "cinque fasce verdi e bianche per traverso (anche dietro), maniche bianche con una fascia verde sola, colletto bianco, pantaloncini bianchi",
      c2: ["#161616", "#114b40", "#161616"], calz2: "#161616", quale2: "seconda", num2: "#ffffff",
      m2: { b: "#161616", r: ["#114b40", 8.5, 8.5], man: "#114b40", col: { t: "v", c: "#161616", f: "#f7f7f5" } },
      n2: "righe nere e verde scuro, collo a V",
      c3: ["#f4eedc", "#183f1f", "#183f1f"], num3: "#183f1f",
      m3: { b: "#f4eedc", col: { t: "tondo", c: "#f4eedc", f: "#183f1f" }, pol: [["#c9a646", 0.8], ["#183f1f", 0.8]] },
      n3: "bianco panna coi bordi oro e verde scuro" },
    // ---- il Trabzonspor entra nel «Resto d'Europa» (30 dic 2026) ----
    "Trabzonspor": { lega: "Resto d'Europa", sigla: "TRA", nomi: ["Trabzon", "Trabzonspor"],
      c1: ["#6a1832", "#8cc4ec"], righe: 1, pant: "#6a1832", calz: "#6a1832", num: "#ffffff",
      m1: { b: "#6a1832", r: ["#8cc4ec", 12, 12], man: "#6a1832", col: { t: "v", c: "#6a1832", f: "#8cc4ec" }, pol: [["#8cc4ec", 1.2]] },
      n1: "righe molto larghe bordeaux e azzurre (bordeaux al centro), maniche bordeaux col polsino azzurro",
      c2: ["#9ccbf0", "#6a1832", "#9ccbf0"], calz2: "#9ccbf0", quale2: "seconda", num2: "#6a1832",
      m2: { b: "#9ccbf0", col: { t: "v", c: "#6a1832", f: "#f7f7f5" }, pol: [["#6a1832", 1], ["#f7f7f5", 0.5]] },
      n2: "azzurra, collo a V e polsini bordeaux",
      c3: ["#141414", "#8cc4ec", "#141414"], num3: "#8cc4ec",
      m3: { b: "#141414", col: { t: "polo", c: "#141414", f: "#8cc4ec" }, pol: [["#8cc4ec", 1]] },
      n3: "nera coi dettagli azzurri" },
    // ---- il «Resto del mondo» (30 dic 2026): i club dove giocano i campioni rimasti fuori dall'Europa ----
    "Al-Nassr": { lega: "Resto del mondo", sigla: "NAS", nomi: ["Al-Nassr", "Al-Nassr"],
      c1: ["#ffe000", "#101a44"], pant: "#101a44", calz: "#ffe000", num: "#101a44",
      m1: { b: "#ffe000", pip: "#101a44", col: { t: "tondo", c: "#101a44", f: "#ffe000" }, pol: [["#101a44", 1.2], ["#ffe000", 0.5], ["#101a44", 0.6]] },
      n1: "gialla, colletto, polsini e strisce sulle spalle blu scuro, pantaloncini blu scuro",
      c2: ["#00122c", "#f3e6a0", "#00122c"], calz2: "#00122c", quale2: "seconda", num2: "#f3e6a0",
      m2: { b: "#00122c", trama: { t: "righine", c: "#2a5a9a" }, pip: "#f3e6a0", col: { t: "tondo", c: "#00122c", f: "#f3e6a0" }, pol: [["#f3e6a0", 0.8]] },
      n2: "blu notte a righe tono su tono, dettagli giallo pallido",
      c3: ["#f2f0e9", "#c9a646", "#f2f0e9"], num3: "#c9a646",
      m3: { b: "#f2f0e9", pip: "#c9a646", col: { t: "tondo", c: "#f2f0e9", f: "#c9a646" }, pol: [["#c9a646", 0.9]] },
      n3: "bianco sporco coi dettagli oro" },
    "Al-Hilal": { lega: "Resto del mondo", sigla: "HIL", nomi: ["Al-Hilal", "Al-Hilal"],
      c1: ["#1447d4", "#f4f4f4"], pant: "#1447d4", calz: "#1447d4",
      m1: { b: "#1447d4", trama: { t: "diag", c: "#0c2f96" }, col: { t: "tondo", c: "#f7f7f5" }, pol: [["#f7f7f5", 1.6]] },
      n1: "blu acceso col disegno a onde tono su tono (le dune), colletto e polsini bianchi",
      c2: ["#f4f4f4", "#6fc7ee", "#f4f4f4"], calz2: "#f4f4f4", quale2: "seconda", num2: "#14213d",
      m2: { b: "#f8f8f6", trama: { t: "diag", c: "#6fc7ee", c2: "#a9e0f7" }, retro: { trama: 0 }, palo: [["#14213d", 24, 26], ["#14213d", 74, 76]], col: { t: "v", c: "#14213d" } },
      n2: "bianca col grande vortice azzurro sul davanti, collo a V e fianchi blu scuro; dietro bianca",
      c3: ["#0a1030", "#8fd3f4", "#0a1030"], num3: "#8fd3f4",
      m3: { b: "#0a1030", col: { t: "tondo", c: "#0a1030", f: "#8fd3f4" } },
      n3: "blu notte coi dettagli azzurro chiaro" },
    "Inter Miami": { lega: "Resto del mondo", sigla: "MIA", nomi: ["Miami", "Inter Miami"],
      c1: ["#f7b5cd", "#141414"], pant: "#f7b5cd", calz: "#f7b5cd", num: "#17171b",
      m1: { b: "#f7b5cd", r: ["#f08fb8", 11, 11], man: "#f7b5cd", pip: "#161616", col: { t: "tondo", c: "#161616" }, pol: [["#161616", 0.8]] },
      n1: "rosa a righe larghe rosa su rosa, colletto, polsini e strisce sulle spalle neri, numero nero",
      c2: ["#161616", "#f7b5cd", "#161616"], calz2: "#161616", quale2: "seconda", num2: "#f7b5cd",
      m2: { b: "#161616", pip: "#4a4a4a", col: { t: "polo", c: "#161616" } },
      n2: "nera col colletto a polo, strisce grigio scuro sulle spalle, scritte rosa",
      c3: ["#f1eee6", "#f7b5cd", "#f1eee6"], num3: "#17171b",
      m3: { b: "#f1eee6", trama: { t: "rombi", c: "#dcd6c6" }, col: { t: "tondo", c: "#f1eee6", f: "#f7b5cd" }, pol: [["#f7b5cd", 0.6], ["#39c6c0", 0.6], ["#161616", 0.6]] },
      n3: "bianco sporco col disegno tono su tono, bordi rosa, turchese e neri" },
    "Santos": { lega: "Resto del mondo", sigla: "SAN", nomi: ["Santos", "Santos"],
      c1: ["#f4f4f4", "#141414"], pant: "#f4f4f4", calz: "#f4f4f4",
      m1: { b: "#f8f8f6", col: { t: "tondo", c: "#e9dcc0", f: "#161616" }, pol: [["#c9a646", 0.6]] },
      n1: "tutta bianca, colletto beige col filo nero, polsini col filo oro",
      c2: ["#111111", "#f4f4f4", "#111111"], calz2: "#111111", quale2: "terza", num2: "#ffffff",
      m2: { b: "#111111", trama: { t: "righine", c: "#3a3a3a" }, pip: "#f7f7f5", col: { t: "polo", c: "#111111", f: "#f7f7f5" } },
      n2: "tutta nera col colletto a polo dal bordo bianco",
      c3: ["#f4f4f4", "#141414", "#141414"], num3: "#c9a646",
      m3: { b: "#f8f8f6", r: ["#111111", 9, 9], man: "righe", col: { t: "polo", c: "#111111", f: "#c9a646" }, pol: [["#111111", 1.4]] },
      n3: "righe bianche e nere (bianca al centro), colletto a polo nero col filo oro" },
    "Flamengo": { lega: "Resto del mondo", sigla: "FLA", nomi: ["Flamengo", "Flamengo"],
      c1: ["#d7141a", "#141414"], righe: 1, pant: "#f4f4f4", calz: "#d7141a", num: "#ffffff",
      m1: { b: "#161616", oriz: ["#d7141a", 25, 34, 17, 2], retro: { oriz: ["#d7141a", 25, 34, 17, 2] }, man: "#161616", pip: "#d7141a", col: { t: "polo", c: "#161616", f: "#d7141a" } },
      n1: "fasce larghe nere e rosse per traverso (due rosse, anche dietro), maniche nere, strisce rosse sulle spalle, pantaloncini bianchi",
      c2: ["#f4f4f4", "#d7141a", "#141414"], calz2: "#f4f4f4", quale2: "seconda", num2: "#17171b",
      m2: { b: "#f8f8f6", oriz: [["#d7141a", 36, 0, 6.5, 1], ["#161616", 42.5, 0, 6.5, 1]], pip: "#d7141a", col: { t: "tondo", c: "#f8f8f6", f: "#d7141a" }, pol: [["#d7141a", 0.8], ["#161616", 0.8]] },
      n2: "bianca con la fascia rossa e nera sul petto, strisce rosse sulle spalle, pantaloncini neri",
      c3: ["#e0202a", "#f4f4f4", "#141414"], num3: "#ffffff",
      m3: { b: "#e0202a", trama: { t: "diag", c: "#c2141e" }, pip: "#f7f7f5", col: { t: "tondo", c: "#e0202a", f: "#161616" } },
      n3: "rossa chiara col disegno a onde tono su tono" },
    "Al-Qadsiah": { lega: "Resto del mondo", sigla: "QAD", nomi: ["Al-Qadsiah", "Al-Qadsiah"],
      c1: ["#e0141c", "#f6c800"], pant: "#e0141c", calz: "#e0141c", num: "#f6c800",
      m1: { b: "#e0141c", pip: "#f6c800", col: { t: "tondo", c: "#e0141c", f: "#f6c800" }, pol: [["#f6c800", 1]] },
      n1: "rossa a tinta unita, strisce sulle spalle e polsini gialli",
      c2: ["#f4f4f4", "#e0141c", "#f4f4f4"], calz2: "#f4f4f4", quale2: "seconda", num2: "#e0141c",
      m2: { b: "#f8f8f6", pip: "#e0141c", col: { t: "polo", c: "#e0141c" }, pol: [["#e0141c", 1]] },
      n2: "bianca, colletto a polo, polsini e strisce sulle spalle rossi",
      c3: ["#0b1440", "#e0141c", "#0b1440"], num3: "#f6c800",
      m3: { b: "#0b1440", trama: { t: "fili", c: "#e0141c" }, retro: { trama: 0 }, man: "#e0141c", pip: "#f6c800", col: { t: "v", c: "#0b1440", f: "#f6c800" } },
      n3: "blu notte a righine rosse sul davanti, maniche rosse, dettagli gialli" }
  };
  Object.keys(D.ALTRE).forEach(function (n) {
    var a = D.ALTRE[n];
    D.ordine.push(n); D.LEGHE[n] = a.lega; D.SIGLE[n] = a.sigla; D.NOMI[n] = a.nomi;
    T.colori[n] = a.c1; if (a.righe) T.righe[n] = 1; T.pant[n] = a.pant; T.calz[n] = a.calz; T.maglie[n] = a.m1; if (a.num) T.numero[n] = a.num;
    T.colori2[n] = a.c2; T.calz2[n] = a.calz2; T.quale2[n] = a.quale2; T.maglie2[n] = a.m2; if (a.num2) T.numero2[n] = a.num2;
    if (a.m3) { T.maglie3[n] = a.m3; T.colori3[n] = a.c3; if (a.num3) T.numero3[n] = a.num3; }
  });
  // ---- le TERZE vere 2026-27 che mancavano alle prime squadre (30 dic 2026, per le maglie di trasferta: data/fanta-trasferta-maglie.js) ----
  // c = [maglia, dettagli, pantaloncini]. Il Tolosa non ne ha ancora una (esce a marzo 2027). calz3 e note3 nascono qui.
  var TERZE = {
    "Man City": { c: ["#fbfbf8", "#1c2c5b", "#1c2c5b"], calz: "#fbfbf8", num: "#1c2c5b", n: "bianca con la banda blu notte e celeste dall'alto in basso al centro, collo a V blu notte, pantaloncini blu notte",
      m: { b: "#fbfbf8", palo: [["#1c2c5b", 42, 50], ["#7fb8e6", 50, 58]], retro: { palo: 0 }, col: { t: "v", c: "#1c2c5b" }, pol: [["#1c2c5b", 1.6]] } },
    "Arsenal": { c: ["#faf7b4", "#13223f", "#13223f"], calz: "#13223f", num: "#13223f", n: "giallo pallido coi fulmini tono su tono, strisce sulle spalle e fianchi blu notte, collo e polsini bordeaux",
      m: { b: "#faf7b4", trama: { t: "diag", c: "#efe98c" }, spalla: "#13223f", palo: [["#13223f", 22.8, 26.2], ["#13223f", 73.8, 77.2]], col: { t: "tondo", c: "#7a1f36", f: "#13223f" }, pol: [["#7a1f36", 1.6]] } },
    "Man United": { c: ["#f3efe2", "#6e1a2a", "#f3efe2"], calz: "#f3efe2", num: "#6e1a2a", n: "avorio con le rose tono su tono, collo e bordi bordeaux, strisce verde scuro sulle spalle",
      m: { b: "#f3efe2", trama: { t: "rombi", c: "#e7e0cd" }, spalla: "#14432f", col: { t: "tondo", c: "#6e1a2a" }, pol: [["#6e1a2a", 1.8]] } },
    "Tottenham": { c: ["#5b2a86", "#f4f4f4", "#5b2a86"], calz: "#5b2a86", num: "#ffffff", n: "viola a righine più scure, colletto a polo viola scuro col filo bianco",
      m: { b: "#5b2a86", trama: { t: "righine", c: "#3d1a5e" }, col: { t: "polo", c: "#3d1a5e", f: "#f4f4f4" }, pol: [["#3d1a5e", 1.6]] } },
    "Marsiglia": { c: ["#aebbed", "#1a2250", "#aebbed"], calz: "#aebbed", num: "#1a2250", n: "color lavanda coi rami d'ulivo tono su tono, colletto, polsini e fianchi blu notte",
      m: { b: "#aebbed", trama: { t: "rombi", c: "#a0aee5" }, palo: [["#1a2250", 22.8, 26.2], ["#1a2250", 73.8, 77.2]], col: { t: "polo", c: "#1a2250" }, pol: [["#1a2250", 2]] } },
    "Lione": { c: ["#0a0a0a", "#ff5fa2", "#0a0a0a"], calz: "#0a0a0a", num: "#ffffff", n: "nera coi cerchi tono su tono (un disco in vinile), strisce e polsini rosa, blu e gialli",
      m: { b: "#0a0a0a", trama: { t: "rombi", c: "#1d1d20" }, spalla: "#ff5fa2", pip: "#f6d32d", col: { t: "tondo", c: "#0a0a0a" }, pol: [["#ff5fa2", 1], ["#3a7bff", 1], ["#f6d32d", 1]] } },
    "Real Madrid": { c: ["#d6336c", "#f4f0e4", "#d6336c"], calz: "#d6336c", num: "#f4f0e4", n: "rosa acceso con la trama tono su tono, collo a V, polsini alti e strisce sulle spalle color avorio",
      m: { b: "#d6336c", trama: { t: "rombi", c: "#c72a60" }, spalla: "#f4f0e4", col: { t: "v", c: "#f4f0e4" }, pol: [["#f4f0e4", 2.6]] } },
    "Villarreal": { c: ["#12a5a0", "#e6ff1a", "#12a5a0"], calz: "#12a5a0", num: "#e6ff1a", n: "turchese con le onde tono su tono, collo, polsini e filo sulle spalle giallo fluo",
      m: { b: "#12a5a0", trama: { t: "fili", c: "#0e9691" }, pip: "#e6ff1a", col: { t: "tondo", c: "#e6ff1a" }, pol: [["#e6ff1a", 1.8]] } },
    "Borussia Dortmund": { c: ["#843daf", "#e8ff00", "#843daf"], calz: "#843daf", num: "#e8ff00", n: "viola acceso a righine tono su tono, collo a V e polsini giallo fluo",
      m: { b: "#843daf", trama: { t: "righine", c: "#7632a1" }, col: { t: "v", c: "#e8ff00" }, pol: [["#e8ff00", 1.4]] } },
    "Bayer Leverkusen": { c: ["#fbfbf8", "#111111", "#fbfbf8"], calz: "#fbfbf8", num: "#111111", n: "bianca coi leoni tono su tono, collo e polsini neri e rossi",
      m: { b: "#fbfbf8", trama: { t: "rombi", c: "#ecece8" }, col: { t: "tondo", c: "#111111", f: "#e32219" }, pol: [["#111111", 1.4], ["#e32219", 1.2]] } },
    "Lipsia": { c: ["#0e1a45", "#2b5cff", "#0e1a45"], calz: "#0e1a45", num: "#ffffff", n: "blu notte col davanti pieno di segni blu elettrico e rossi, collo a V; dietro a tinta unita",
      m: { b: "#0e1a45", trama: { t: "diag", c: "#2b5cff", c2: "#e0203a" }, retro: { trama: 0 }, col: { t: "v", c: "#0e1a45" } } },
    "Eintracht Francoforte": { c: ["#b9c3cc", "#2b5fb8", "#8fc3e8"], calz: "#9aa0a6", num: "#111111", n: "grigio-azzurro chiaro coi riccioli blu sui fianchi, collo e polsini blu, strisce nere sulle spalle, numero nero",
      m: { b: "#b9c3cc", spalla: "#111111", palo: [["#2b5fb8", 22.8, 26.4], ["#2b5fb8", 73.6, 77.2]], col: { t: "tondo", c: "#2b5fb8" }, pol: [["#2b5fb8", 2]] } }
  };
  T.calz3 = { "Chelsea": "#f0d104", "Everton": "#f4f4f4", "Hull City": "#f4f4f4", "Valencia": "#f29bc1", "Betis": "#1f4fd8", "Racing Santander": "#161616", "Amburgo": "#f4f4f4", "Schalke 04": "#f4f4f4", "Rennes": "#f4c2cf" };
  T.numero3["Barcellona"] = "#c9a646"; T.numero3["Aston Villa"] = "#ffffff";   // la seconda vera (nera e viola) ha numero e nome oro   // i calzettoni delle maglie scritte in maglie3, dove non sono del colore dei pantaloncini (controllo del 30 dic)
  D.note3 = {};
  // le seconde maglie delle prime 31 dette a parole (le stesse dei commenti nelle tabelle in alto), per chi le vuole leggere dal file delle maglie di trasferta
  D.note2 = {
    "Man City": "nera e oro (le api di Manchester)",
    "Liverpool": "bianca coi filetti rossi",
    "Arsenal": "blu notte col disegno giallo spento, filetti gialli e rossi",
    "Chelsea": "(la terza) bianca a righine rosse sottili, polsini blu",
    "Man United": "tutta blu reale, collo a V col bordo rosso, strisce rosse sulle spalle",
    "Tottenham": "blu notte con le strisce spezzate rosa e arancio in diagonale, maniche blu",
    "Newcastle": "(la terza) lilla, filetti viola scuro",
    "Aston Villa": "(la terza) celeste, collo e polsini bordeaux",
    "Brighton": "bianca a righine blu sottili, collo blu",
    "Leeds": "gialla, collo a V e polsini blu notte",
    "PSG": "bianca con la banda larga rossa che sfuma nel blu, collo a V e polsini blu notte; dietro bianca",
    "Marsiglia": "blu mare scuro col disegno azzurro (le onde vere rese coi rombi), polsini azzurri alti; dietro liscia",
    "Monaco": "(la terza) verde menta a righe color panna; dietro liscia",
    "Lione": "rosso lampone a righine tono su tono, polsini alti e filo sulle spalle bordeaux",
    "Paris FC": "celeste, colletto a polo e polsini blu notte",
    "Rennes": "bianca con la croce nera, collo a V e polsini neri; dietro tutta bianca",
    "Real Madrid": "verde scurissimo, bordi chiari",
    "Barcellona": "(la terza) turchese metà scura e metà chiara; dietro tutta chiara",
    "Atlético Madrid": "(la terza) grigio chiaro a righe rosse e blu per traverso",
    "Athletic Bilbao": "(la terza) celeste con le linee bianche in diagonale",
    "Villarreal": "grigio chiaro con le maniche azzurre, filetti gialli",
    "Betis": "bianca coi bordi verdi, come la bianca delle italiane: la seconda vera (verde scuro) sparisce sul prato, la terza (blu e nera) si confonde con le nerazzurre",
    "Siviglia": "rossa, colletto a polo e polsini neri, strisce bianche sulle spalle",
    "Real Sociedad": "(la terza) rosso cremisi, profili bianchi e verdi",
    "Bayern": "bianca, colletto a polo blu, bordi blu e rossi",
    "Borussia Dortmund": "nera col disegno grigio, colletto bianco",
    "Bayer Leverkusen": "grigio-azzurro chiarissimo, maniche azzurro-blu",
    "Lipsia": "rossa col disegno, collo tondo e polsini blu scuro e gialli",
    "Eintracht Francoforte": "bianca, collo a V col bordo nero, strisce nere sulle spalle",
    "Friburgo": "bianca a righine rosse sottili",
    "Augusta": "verde petrolio, filetti oro"
  };
  var NOTE3 = {   // le terze che c'erano già, dette a parole
    "Liverpool": "(la terza) nera col disegno granata, strisce argento sulle spalle",
    "Chelsea": "nera, bordi giallo oro",
    "Newcastle": "blu notte, bordi celesti",
    "Aston Villa": "nera a zigzag tono su tono, oro",
    "Brighton": "(la terza) verde petrolio, bordi turchesi",
    "Leeds": "(la terza) grigio carbone, strisce argento",
    "PSG": "(la terza) nera con la banda stretta rossa e verde",
    "Monaco": "vinaccia, colletto a polo, scritte oro",
    "Paris FC": "(la terza) crema, collo a V blu e rosso scuro",
    "Rennes": "(la terza) rosa, collo e polsini neri",
    "Barcellona": "nera che sfuma nel viola",
    "Atlético Madrid": "nera, profili giallo acceso",
    "Athletic Bilbao": "nera, bordi rossi e bianchi",
    "Betis": "(la terza) righe blu elettrico e nere, filetti verde acceso",
    "Siviglia": "(la terza) nera, bordi rosa salmone e lilla",
    "Real Sociedad": "(la seconda) nera, filetti bianchi",
    "Bayern": "(la terza) blu-viola scuro a pennellate rosa, bordi rosso-arancio",
    "Friburgo": "(la terza) nera che sfuma nel bordeaux",
    "Augusta": "(la terza) granata, colletto e polsini verde scuro"
  };
  Object.keys(NOTE3).forEach(function (n) { D.note3[n] = NOTE3[n]; });
  Object.keys(TERZE).forEach(function (n) { var a = TERZE[n]; T.maglie3[n] = a.m; T.colori3[n] = a.c; T.calz3[n] = a.calz; T.numero3[n] = a.num; D.note3[n] = a.n; });
  // ---- le maglie SCURE IN PIÙ di Parma e Lazio (29 dic 2026, il sì del proprietario dal Cervello): SOLO per il modo nuovo ----
  // Nel gioco di oggi le italiane in trasferta mettono il bianco, e così resta (le maglie di oggi non cambiano). Nel modo nuovo Parma (bianca) e Lazio
  // (celeste chiaro) in casa di una squadra chiara non staccano nemmeno in bianco: lì mettono questa. Stessa forma delle altre tabelle
  // (colori = [maglia, dettagli, pantaloncini]). Non sono divise vere di quest'anno: il gialloblù a fasce è la maglia storica di trasferta del Parma, il blu notte coi bordi celesti è della Lazio.
  D.scure = {
    colori: { "Parma": ["#1c3f94", "#f6c800", "#1c3f94"], "Lazio": ["#14213d", "#72bfee", "#14213d"] },
    righe: { "Parma": 1 },
    calz: { "Parma": "#1c3f94", "Lazio": "#14213d" },
    maglie: {
      "Parma": { b: "#1c3f94", oriz: ["#f6c800", 14, 17, 8.5, 5], col: { t: "v", c: "#f6c800" }, pol: [["#f6c800", 2]] },
      "Lazio": { b: "#14213d", rag: 1, col: { t: "polo", c: "#72bfee" }, pol: [["#72bfee", 3]] }
    },
    numero: { "Parma": "#f6c800", "Lazio": "#ffffff" },
    note: { "Parma": "gialloblù: blu con le fasce gialle per traverso sul davanti, collo a V e polsini gialli; dietro blu col numero giallo",
      "Lazio": "blu notte col colletto a polo e i polsini celesti, come la maglia di casa a colori rovesciati" }
  };
  // l'ordine: lega per lega (prima le 31 del primo giro, poi le altre)
  var per = ["Inghilterra", "Francia", "Spagna", "Germania", "Resto d'Europa", "Resto del mondo"], tutte = D.ordine;
  D.ordine = [];
  per.forEach(function (l) { tutte.forEach(function (n) { if (D.LEGHE[n] === l) D.ordine.push(n); }); });
})(window.SG_FANTA_SUPERLEGA_SQUADRE);
