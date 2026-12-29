/* =========================================================
   DATI — le 22 squadre STRANIERE del modo nuovo della Mini Asta (il gruppo di 30 squadre forti d'Europa, stagione 2026-27):
   stemma, prima maglia, seconda maglia, sigla di 3 lettere e nome corto. 29 dicembre 2026.
   ⚠️ NON è collegato al gioco: nessuno lo carica. Serve alla chat che mette insieme i dati (data/fanta-superlega-2026.js) e a quella che
   costruisce il modo: le tabelle di `squadre20` hanno la STESSA forma di quelle delle stagioni passate (data/fanta-2017.js), si copiano così.
   Le 8 italiane (Inter, Napoli, Milan, Juventus, Roma, Lazio, Atalanta, Como) non ci sono: hanno già tutto nel gioco.

   • Gli stemmi: carte/asta-stemmi/<Squadra>.webp (lato lungo 192 px, il filo chiaro intorno, 6-17 KB: come quelli di Serie A).
     Da dove vengono: docs/giochi/astafanta-stemmi-fonti.tsv (solo Wikipedia/Wikimedia, scaricati il 29 dic 2026).
   • Le maglie: i colori e il disegno delle divise 2026-27 come li mostra Wikipedia in inglese (riquadro delle divise di ogni squadra, letto
     il 29 dic 2026) e come li descrivono le schede della raccolta; nella forma di js/asta-maglie.js (b, r, man, col, pol, pip, trama…),
     più tre chiavi nuove aggiunte lì: palo (la banda al centro di PSG e Lione), diag (la diagonale del Monaco), sfuma (la maglia che sfuma).
   • La SECONDA maglia è quella da mettere a chi gioca in trasferta quando le due prime maglie si confondono (`coloriVicini` del gioco).
     Per 15 squadre è la seconda divisa vera; per 7 è la TERZA vera, perché la seconda vera (quasi sempre nera) si confonde proprio con le
     squadre con cui serve (Chelsea nera contro Inter e Atalanta nerazzurre; Newcastle blu notte e Aston Villa nera contro la Juventus; Monaco
     vinaccia contro le squadre rosse; Barcellona nera contro le nerazzurre; Atlético e Athletic nere contro Milan e Leverkusen rossonere).
     Le sette seconde vere non scelte stanno in `maglie3` (non servono al gioco: sono lì se il proprietario le preferisce).
   Decisioni e dubbi: docs/giochi/astafanta-superlega-stemmi.md
   ========================================================= */
window.SG_FANTA_SUPERLEGA_SQUADRE = {
  aggiornate: "29 dicembre 2026",
  // i nomi sono ESATTAMENTE quelli che usa il gioco (anche nei nomi dei file degli stemmi)
  ordine: ["Man City", "Liverpool", "Arsenal", "Chelsea", "Man United", "Tottenham", "Newcastle", "Aston Villa",
    "PSG", "Marsiglia", "Monaco", "Lione",
    "Real Madrid", "Barcellona", "Atlético Madrid", "Athletic Bilbao", "Villarreal",
    "Bayern", "Borussia Dortmund", "Bayer Leverkusen", "Lipsia", "Eintracht Francoforte"],
  LEGHE: {
    "Man City": "Inghilterra", "Liverpool": "Inghilterra", "Arsenal": "Inghilterra", "Chelsea": "Inghilterra", "Man United": "Inghilterra", "Tottenham": "Inghilterra", "Newcastle": "Inghilterra", "Aston Villa": "Inghilterra",
    "PSG": "Francia", "Marsiglia": "Francia", "Monaco": "Francia", "Lione": "Francia",
    "Real Madrid": "Spagna", "Barcellona": "Spagna", "Atlético Madrid": "Spagna", "Athletic Bilbao": "Spagna", "Villarreal": "Spagna",
    "Bayern": "Germania", "Borussia Dortmund": "Germania", "Bayer Leverkusen": "Germania", "Lipsia": "Germania", "Eintracht Francoforte": "Germania"
  },
  // le sigle: 3 lettere, tutte diverse tra loro e dalle italiane (INT NAP MIL JUV ROM LAZ ATA COM). Dove si può sono le prime tre lettere del nome,
  // come per le italiane; le due di Manchester sono CIT e UTD (MCI e MUN si confondono a colpo d'occhio); l'Athletic è BIL (ATH stava tra ATA e ATM);
  // il Lipsia è RBL come sul suo stemma (LIP stava tra LIV e LIO); il Dortmund è BVB come sul suo stemma; il Leverkusen è LEV (BAY è il Bayern)
  SIGLE: {
    "Man City": "CIT", "Liverpool": "LIV", "Arsenal": "ARS", "Chelsea": "CHE", "Man United": "UTD", "Tottenham": "TOT", "Newcastle": "NEW", "Aston Villa": "AST",
    "PSG": "PSG", "Marsiglia": "MAR", "Monaco": "MON", "Lione": "LIO",
    "Real Madrid": "RMA", "Barcellona": "BAR", "Atlético Madrid": "ATM", "Athletic Bilbao": "BIL", "Villarreal": "VIL",
    "Bayern": "BAY", "Borussia Dortmund": "BVB", "Bayer Leverkusen": "LEV", "Lipsia": "RBL", "Eintracht Francoforte": "EIN"
  },
  // [il nome corto (dove lo spazio è poco: al massimo 10 lettere), il nome intero all'italiana]
  NOMI: {
    "Man City": ["City", "Manchester City"], "Liverpool": ["Liverpool", "Liverpool"], "Arsenal": ["Arsenal", "Arsenal"], "Chelsea": ["Chelsea", "Chelsea"],
    "Man United": ["United", "Manchester United"], "Tottenham": ["Tottenham", "Tottenham"], "Newcastle": ["Newcastle", "Newcastle"], "Aston Villa": ["Villa", "Aston Villa"],
    "PSG": ["PSG", "Paris Saint-Germain"], "Marsiglia": ["Marsiglia", "Olympique Marsiglia"], "Monaco": ["Monaco", "Monaco"], "Lione": ["Lione", "Olympique Lione"],
    "Real Madrid": ["Real", "Real Madrid"], "Barcellona": ["Barcellona", "Barcellona"], "Atlético Madrid": ["Atlético", "Atlético Madrid"], "Athletic Bilbao": ["Athletic", "Athletic Bilbao"], "Villarreal": ["Villarreal", "Villarreal"],
    "Bayern": ["Bayern", "Bayern Monaco"], "Borussia Dortmund": ["Dortmund", "Borussia Dortmund"], "Bayer Leverkusen": ["Leverkusen", "Bayer Leverkusen"], "Lipsia": ["Lipsia", "Lipsia"], "Eintracht Francoforte": ["Eintracht", "Eintracht Francoforte"]
  },
  squadre20: {
    // ---------- LA PRIMA MAGLIA ----------
    // i due colori (il primo è la maglia in campo e lo sfondo del maxischermo; con `righe` il secondo è l'altra riga)
    colori: {
      "Man City": ["#7ab5e4", "#ffffff"], "Liverpool": ["#bf1128", "#f4f4f4"], "Arsenal": ["#e3102a", "#f4f4f4"], "Chelsea": ["#1f4fcf", "#d6b25e"],
      "Man United": ["#da1a26", "#f4f4f4"], "Tottenham": ["#f4f4f4", "#131f53"], "Newcastle": ["#1b1b1b", "#f4f4f4"], "Aston Villa": ["#6b1730", "#a9d0ee"],
      "PSG": ["#1d3a9f", "#e11b2a"], "Marsiglia": ["#f4f4f4", "#2a8fd8"], "Monaco": ["#e2001a", "#f4f4f4"], "Lione": ["#f4f4f4", "#1c3fae"],
      "Real Madrid": ["#f4f4f4", "#173b3a"], "Barcellona": ["#1d4aa8", "#a8163f"], "Atlético Madrid": ["#d81e2c", "#f4f4f4"], "Athletic Bilbao": ["#e2231a", "#f4f4f4"], "Villarreal": ["#ffe512", "#0f1d55"],
      "Bayern": ["#dc052d", "#f4f4f4"], "Borussia Dortmund": ["#fde100", "#141414"], "Bayer Leverkusen": ["#e32219", "#141414"], "Lipsia": ["#f4f4f4", "#dd0741"], "Eintracht Francoforte": ["#1b1b1b", "#d8141e"]
    },
    righe: { "Newcastle": 1, "Barcellona": 1, "Atlético Madrid": 1, "Athletic Bilbao": 1, "Bayer Leverkusen": 1, "Eintracht Francoforte": 1 },
    pant: {
      "Man City": "#f4f4f4", "Liverpool": "#bf1128", "Arsenal": "#f4f4f4", "Chelsea": "#1f4fcf", "Man United": "#f4f4f4", "Tottenham": "#131f53", "Newcastle": "#141414", "Aston Villa": "#a9d0ee",
      "PSG": "#1d3a9f", "Marsiglia": "#f4f4f4", "Monaco": "#e2001a", "Lione": "#1c3fae",
      "Real Madrid": "#f4f4f4", "Barcellona": "#0f1a4f", "Atlético Madrid": "#1d3fbf", "Athletic Bilbao": "#141414", "Villarreal": "#ffe512",
      "Bayern": "#dc052d", "Borussia Dortmund": "#141414", "Bayer Leverkusen": "#141414", "Lipsia": "#dd0741", "Eintracht Francoforte": "#141414"
    },
    calz: {
      "Man City": "#f4f4f4", "Liverpool": "#bf1128", "Arsenal": "#e3102a", "Chelsea": "#f4f4f4", "Man United": "#141414", "Tottenham": "#f4f4f4", "Newcastle": "#141414", "Aston Villa": "#a9d0ee",
      "PSG": "#1d3a9f", "Marsiglia": "#f4f4f4", "Monaco": "#e2001a", "Lione": "#f4f4f4",
      "Real Madrid": "#f4f4f4", "Barcellona": "#0f1a4f", "Atlético Madrid": "#1d3fbf", "Athletic Bilbao": "#141414", "Villarreal": "#ffe512",
      "Bayern": "#dc052d", "Borussia Dortmund": "#fde100", "Bayer Leverkusen": "#141414", "Lipsia": "#dd0741", "Eintracht Francoforte": "#141414"
    },
    // il disegno della maglia (js/asta-maglie.js)
    maglie: {
      "Man City": { b: "#7fb8e6", sfuma: "#d3eafa", col: { t: "tondo", c: "#ffffff", f: "#7fb8e6" }, pol: [["#ffffff", 1.6]] },   // celeste che schiarisce verso l'orlo, collo e polsini bianchi
      "Liverpool": { b: "#bf1128", trama: { t: "rombi", c: "#cf2d42" }, pip: "#ffffff", col: { t: "v", c: "#bf1128", f: "#ffffff" }, pol: [["#ffffff", 1.2]] },   // rosso pieno col disegno tono su tono, filetti bianchi
      "Arsenal": { b: "#e3102a", man: "#f6f4ef", pip: "#f6f4ef", col: { t: "tondo", c: "#e3102a", f: "#f6f4ef" }, pol: [["#e3102a", 1.2], ["#f6f4ef", 0.9], ["#e3102a", 1.2]] },   // rossa con le maniche bianche
      "Chelsea": { b: "#1f4fcf", trama: { t: "rombi", c: "#2c5cd9" }, col: { t: "tondo", c: "#1f4fcf", f: "#d6b25e" }, pol: [["#d6b25e", 1]] },   // blu a due toni, filetti oro
      "Man United": { b: "#da1a26", pip: "#f6f4ef", col: { t: "polo", c: "#f6f4ef", f: "#da1a26" }, pol: [["#f6f4ef", 1.4], ["#141414", 0.8]] },   // rossa col colletto bianco
      "Tottenham": { b: "#f7f7f5", col: { t: "tondo", c: "#f7f7f5", f: "#131f53" }, pol: [["#131f53", 1.3]] },   // bianca, filetti blu notte
      "Newcastle": { b: "#161616", r: ["#f4f4f2", 8, 5.6], man: "#f4f4f2", pip: "#7fd0ee", col: { t: "tondo", c: "#161616", f: "#7fd0ee" }, pol: [["#161616", 1.7], ["#7fd0ee", 0.9]] },   // righe nere e bianche, maniche bianche, filetti celesti
      "Aston Villa": { b: "#6b1730", pip: "#a9d0ee", col: { t: "tondo", c: "#a9d0ee" }, pol: [["#a9d0ee", 2.2]] },   // bordeaux tutta intera, collo e polsini celesti
      "PSG": { b: "#1d3a9f", palo: [["#ffffff", 38.2, 61.8], ["#e11b2a", 40.8, 59.2]], col: { t: "tondo", c: "#1d3a9f", f: "#ffffff" }, pol: [["#e11b2a", 1], ["#ffffff", 0.8]] },   // blu con la banda rossa bordata di bianco al centro
      "Marsiglia": { b: "#f8f8f6", col: { t: "tondo", c: "#2a8fd8", f: "#d8b25a" }, pol: [["#2a8fd8", 1.3], ["#d8b25a", 0.8]] },   // bianca, collo e polsini azzurri e oro
      "Monaco": { b: "#e2001a", diag: "#f7f7f5", man: "#f7f7f5", col: { t: "tondo", c: "#f7f7f5", f: "#e2001a" }, pol: [["#f7f7f5", 1.4], ["#e2001a", 0.8]] },   // la diagonale rossa e bianca, maniche bianche
      "Lione": { b: "#f8f8f6", man: "#1c3fae", palo: [["#d6001c", 45.8, 50], ["#1c3fae", 50, 54.2]], pip: "#d6001c", col: { t: "v", c: "#1c3fae", f: "#d6001c" }, pol: [["#d6001c", 1.1]] },   // bianca, maniche blu, la striscia rossa e blu al centro
      "Real Madrid": { b: "#fbfbf9", pip: "#f08fa8", col: { t: "tondo", c: "#fbfbf9", f: "#173b3a" }, pol: [["#173b3a", 0.9], ["#f08fa8", 0.9]] },   // bianca, strisce rosa sulle spalle, bordi verde scurissimo
      "Barcellona": { b: "#1d4aa8", r: ["#a8163f", 8.6, 8.6], man: "righe", col: { t: "tondo", c: "#0f1a4f" }, pol: [["#0f1a4f", 1.8]] },   // righe blu e granata
      "Atlético Madrid": { b: "#f7f7f5", r: ["#d81e2c", 7.2, 7.2], man: "righe", col: { t: "tondo", c: "#d81e2c", f: "#1d3fbf" }, pol: [["#1d3fbf", 2]] },   // righe bianche e rosse larghe, polsini blu
      "Athletic Bilbao": { b: "#e2231a", r: ["#f7f7f5", 5.4, 5.4], man: "righe", col: { t: "v", c: "#141414", f: "#e2231a" }, pol: [["#141414", 1.5]] },   // righe rosse e bianche strette, collo e polsini neri
      "Villarreal": { b: "#ffe512", col: { t: "v", c: "#0f1d55" }, pol: [["#0f1d55", 1.8]] },   // gialla, collo a V e polsini blu scuro
      "Bayern": { b: "#dc052d", pip: "#ffffff", col: { t: "tondo", c: "#dc052d", f: "#ffffff" }, pol: [["#ffffff", 1.2]] },   // tutta rossa, strisce bianche sulle spalle
      "Borussia Dortmund": { b: "#fde100", col: { t: "tondo", c: "#141414", f: "#fde100" }, pol: [["#141414", 1.7]] },   // gialla, collo e polsini neri
      "Bayer Leverkusen": { b: "#141414", r: ["#e32219", 6.4, 8.6], man: "#141414", col: { t: "tondo", c: "#141414", f: "#e32219" }, pol: [["#e32219", 1.6]] },   // righe rosse larghe sul nero
      "Lipsia": { b: "#f8f8f6", trama: { t: "fili", c: "#f3b6c2" }, pip: "#dd0741", col: { t: "tondo", c: "#dd0741" }, pol: [["#dd0741", 1.7]] },   // bianca con la trama rossa leggera, collo e polsini rossi
      "Eintracht Francoforte": { b: "#141414", r: ["#d8141e", 9.4, 3], man: "#141414", pip: "#ffffff", col: { t: "tondo", c: "#141414", f: "#ffffff" }, pol: [["#ffffff", 1.3]] }   // nera con le righine rosse, filetti bianchi
    },
    // il colore del numero e del nome sulla schiena (chi non c'è: bianco sulle maglie scure, quasi nero su quelle chiare, sempre col bordo)
    numero: {
      "Man City": "#1c2c5b", "Tottenham": "#131f53", "Aston Villa": "#cfe6f8", "Marsiglia": "#1f6fc4", "Monaco": "#17171b", "Lione": "#1c3fae", "Real Madrid": "#173b3a",
      "Barcellona": "#f2c84b", "Atlético Madrid": "#1b2a6b", "Athletic Bilbao": "#17171b", "Villarreal": "#0f1d55", "Lipsia": "#0c2043"
    },

    // ---------- LA SECONDA MAGLIA (in trasferta, quando le prime si confondono) ----------
    // [la maglia, i dettagli, i pantaloncini]: la forma che la chat dei dati usa già
    colori2: {
      "Man City": ["#141414", "#e9c46a", "#141414"], "Liverpool": ["#f4f4f4", "#bf1128", "#bf1128"], "Arsenal": ["#0d1b5c", "#f2c230", "#0d1b5c"], "Chelsea": ["#f4f4f4", "#1f4fcf", "#f4f4f4"],
      "Man United": ["#1a2fd0", "#f4f4f4", "#1a2fd0"], "Tottenham": ["#111a4a", "#f08a3c", "#111a4a"], "Newcastle": ["#cbc3e3", "#3a3266", "#cbc3e3"], "Aston Villa": ["#a9d0ee", "#6b1730", "#6b1730"],
      "PSG": ["#f4f4f4", "#e11b2a", "#f4f4f4"], "Marsiglia": ["#262a40", "#5fb3bf", "#262a40"], "Monaco": ["#c2efe5", "#6fbfae", "#c2efe5"], "Lione": ["#ef5a66", "#8c2b4c", "#8c2b4c"],
      "Real Madrid": ["#162e32", "#e8e4d0", "#162e32"], "Barcellona": ["#8adbd5", "#19b6c6", "#8adbd5"], "Atlético Madrid": ["#d9d9d9", "#d2313c", "#d9d9d9"], "Athletic Bilbao": ["#5cc8f2", "#35a9dc", "#5cc8f2"], "Villarreal": ["#cfcfcf", "#1e80f0", "#cfcfcf"],
      "Bayern": ["#f4f4f4", "#0a1a5c", "#0a1a5c"], "Borussia Dortmund": ["#151515", "#fde100", "#151515"], "Bayer Leverkusen": ["#d8e6e5", "#587185", "#587185"], "Lipsia": ["#dd0741", "#0c2043", "#dd0741"], "Eintracht Francoforte": ["#f4f4f4", "#141414", "#141414"]
    },
    calz2: {
      "Man City": "#e9c46a", "Liverpool": "#f4f4f4", "Arsenal": "#0d1b5c", "Chelsea": "#f4f4f4", "Man United": "#1a2fd0", "Tottenham": "#111a4a", "Newcastle": "#cbc3e3", "Aston Villa": "#6b1730",
      "PSG": "#f4f4f4", "Marsiglia": "#262a40", "Monaco": "#c2efe5", "Lione": "#ef5a66",
      "Real Madrid": "#162e32", "Barcellona": "#8adbd5", "Atlético Madrid": "#e8e8e8", "Athletic Bilbao": "#5cc8f2", "Villarreal": "#cfcfcf",
      "Bayern": "#f4f4f4", "Borussia Dortmund": "#151515", "Bayer Leverkusen": "#587185", "Lipsia": "#dd0741", "Eintracht Francoforte": "#f4f4f4"
    },
    // quale divisa vera è: "seconda" o "terza" (per chi legge; il gioco non la usa)
    quale2: {
      "Man City": "seconda", "Liverpool": "seconda", "Arsenal": "seconda", "Chelsea": "terza", "Man United": "seconda", "Tottenham": "seconda", "Newcastle": "terza", "Aston Villa": "terza",
      "PSG": "seconda", "Marsiglia": "seconda", "Monaco": "terza", "Lione": "seconda",
      "Real Madrid": "seconda", "Barcellona": "terza", "Atlético Madrid": "terza", "Athletic Bilbao": "terza", "Villarreal": "seconda",
      "Bayern": "seconda", "Borussia Dortmund": "seconda", "Bayer Leverkusen": "seconda", "Lipsia": "seconda", "Eintracht Francoforte": "seconda"
    },
    maglie2: {
      "Man City": { b: "#141414", trama: { t: "rombi", c: "#2c2616" }, col: { t: "tondo", c: "#141414", f: "#e9c46a" }, pol: [["#e9c46a", 1.5]] },   // nera e oro (le api di Manchester)
      "Liverpool": { b: "#f7f7f5", pip: "#bf1128", col: { t: "v", c: "#f7f7f5", f: "#bf1128" }, pol: [["#bf1128", 1.4]] },   // bianca coi filetti rossi
      "Arsenal": { b: "#0d1b5c", trama: { t: "rombi", c: "#1a2b7a" }, pip: "#f2c230", col: { t: "tondo", c: "#0d1b5c", f: "#f2c230" }, pol: [["#f2c230", 1.1], ["#d8203a", 1]] },   // blu notte col disegno, filetti gialli e rossi
      "Chelsea": { b: "#f7f7f5", trama: { t: "fili", c: "#e2606c" }, col: { t: "tondo", c: "#f7f7f5", f: "#1f4fcf" }, pol: [["#1f4fcf", 1.7]] },   // (la terza) bianca a righine rosse sottili, polsini blu
      "Man United": { b: "#1a2fd0", pip: "#f6f4ef", col: { t: "v", c: "#1a2fd0", f: "#f6f4ef" }, pol: [["#e0202e", 1.1], ["#f6f4ef", 0.9]] },   // tutta blu reale, filetti bianchi e rossi
      "Tottenham": { b: "#111a4a", trama: { t: "rombi", c: "#f08a3c" }, col: { t: "tondo", c: "#111a4a", f: "#f08a3c" }, pol: [["#f08a3c", 1.3]] },   // blu notte col disegno arancio in diagonale
      "Newcastle": { b: "#d3c8e6", pip: "#3a3266", col: { t: "v", c: "#d3c8e6", f: "#3a3266" }, pol: [["#3a3266", 1.3]] },   // (la terza) lilla, filetti viola scuro
      "Aston Villa": { b: "#b5d6f0", pip: "#6b1730", col: { t: "tondo", c: "#6b1730" }, pol: [["#6b1730", 1.8]] },   // (la terza) celeste, collo e polsini bordeaux
      "PSG": { b: "#f7f7f5", palo: [["#1d2f6f", 43.4, 56.6], ["#e11b2a", 45.2, 54.8]], col: { t: "tondo", c: "#f7f7f5", f: "#1d2f6f" }, pol: [["#1d2f6f", 1], ["#e11b2a", 0.8]] },   // bianca con la striscia rossa e blu al centro
      "Marsiglia": { b: "#262a40", trama: { t: "rombi", c: "#3d7884" }, col: { t: "tondo", c: "#262a40", f: "#5fb3bf" }, pol: [["#5fb3bf", 1.4]] },   // blu mare scuro col disegno da carta nautica
      "Monaco": { b: "#c2efe5", trama: { t: "fili", c: "#ffffff" }, col: { t: "tondo", c: "#9fdccd" }, pol: [["#9fdccd", 1.5]] },   // (la terza) verde menta chiaro
      "Lione": { b: "#ef5a66", trama: { t: "fili", c: "#d9414f" }, col: { t: "tondo", c: "#ef5a66", f: "#8c2b4c" }, pol: [["#8c2b4c", 1.3]] },   // rosso corallo a righine tono su tono
      "Real Madrid": { b: "#162e32", pip: "#e8e4d0", col: { t: "polo", c: "#162e32", f: "#e8e4d0" }, pol: [["#e8e4d0", 1]] },   // verde scurissimo, bordi chiari
      "Barcellona": { b: "#8adbd5", palo: [["#19b6c6", 37, 63]], man: ["#8adbd5", "#19b6c6"], col: { t: "tondo", c: "#1b2a6b" }, pol: [["#1b2a6b", 1.2]] },   // (la terza) turchese a due toni
      "Atlético Madrid": { b: "#d9d9d9", oriz: ["#d2313c", 27, 8, 1, 7], col: { t: "polo", c: "#1b2a6b", f: "#d2313c" }, pol: [["#1b2a6b", 1], ["#d2313c", 0.9]] },   // (la terza) grigio chiaro a righine rosse per traverso
      "Athletic Bilbao": { b: "#5cc8f2", trama: { t: "rombi", c: "#72d1f5" }, col: { t: "tondo", c: "#35a9dc" }, pol: [["#35a9dc", 1.5]] },   // (la terza) celeste
      "Villarreal": { b: "#cfcfcf", rag: 1, man: "#1e80f0", col: { t: "tondo", c: "#cfcfcf", f: "#ffe512" } },   // grigio chiaro con le maniche azzurre
      "Bayern": { b: "#f8f8f6", pip: "#0a1a5c", col: { t: "v", c: "#0a1a5c", f: "#dc052d" }, pol: [["#0a1a5c", 1.1], ["#dc052d", 0.9]] },   // bianca, bordi blu e rossi
      "Borussia Dortmund": { b: "#151515", trama: { t: "rombi", c: "#2b2b2b" }, col: { t: "v", c: "#151515", f: "#fde100" }, pol: [["#fde100", 1.3]] },   // nera col disegno grigio, bordi gialli
      "Bayer Leverkusen": { b: "#d8e6e5", rag: 1, man: "#8aa3b5", col: { t: "tondo", c: "#d8e6e5", f: "#587185" }, pol: [["#587185", 1.2]] },   // grigio-azzurro chiarissimo, maniche grigio-blu
      "Lipsia": { b: "#dd0741", trama: { t: "rombi", c: "#e8204f" }, col: { t: "v", c: "#0c2043", f: "#f2c230" }, pol: [["#0c2043", 1.7]] },   // rossa col disegno, collo e polsini blu scuro
      "Eintracht Francoforte": { b: "#f8f8f6", trama: { t: "fili", c: "#e2e2de" }, pip: "#141414", col: { t: "tondo", c: "#f8f8f6", f: "#141414" }, pol: [["#141414", 1.4]] }   // bianca, strisce nere sulle spalle
    },
    numero2: {
      "Man City": "#e9c46a", "Liverpool": "#bf1128", "Arsenal": "#f2c230", "Chelsea": "#1f4fcf", "Newcastle": "#3a3266", "Aston Villa": "#6b1730",
      "PSG": "#1d2f6f", "Marsiglia": "#d8b25a", "Monaco": "#17453d", "Lione": "#f7efe0", "Real Madrid": "#e8e4d0", "Barcellona": "#1b2a6b", "Atlético Madrid": "#1b2a6b",
      "Villarreal": "#0f1d55", "Bayern": "#0a1a5c", "Borussia Dortmund": "#fde100", "Bayer Leverkusen": "#2c3e50"
    },

    // ---------- le sette seconde divise VERE che non abbiamo scelto (il gioco non le usa) ----------
    maglie3: {
      "Aston Villa": { b: "#141414", trama: { t: "rombi", c: "#3a3a3a" }, pip: "#d9b04a", col: { t: "tondo", c: "#141414", f: "#d9b04a" }, pol: [["#7a1f3a", 1], ["#d9b04a", 0.9], ["#a9d0ee", 0.8]] },   // nera a zigzag tono su tono, oro
      "Chelsea": { b: "#151515", trama: { t: "fili", c: "#3a3a3a" }, col: { t: "tondo", c: "#151515", f: "#f0d104" }, pol: [["#f0d104", 1.3]] },   // nera, bordi giallo oro
      "Newcastle": { b: "#14233d", pip: "#ffffff", col: { t: "v", c: "#14233d", f: "#8fd3f0" }, pol: [["#8fd3f0", 1.5]] },   // blu notte, bordi celesti
      "Monaco": { b: "#4a2a33", trama: { t: "fili", c: "#6a3f4a" }, col: { t: "tondo", c: "#4a2a33", f: "#cfa85a" }, pol: [["#cfa85a", 1.1]] },   // vinaccia, scritte oro
      "Barcellona": { b: "#141416", sfuma: "#7a2bd6", col: { t: "tondo", c: "#141416", f: "#7a2bd6" }, pol: [["#7a2bd6", 1.2]] },   // nera che sfuma nel viola
      "Atlético Madrid": { b: "#161616", trama: { t: "rombi", c: "#262626" }, col: { t: "tondo", c: "#161616", f: "#d4f000" }, pol: [["#d4f000", 1.4]] },   // nera, profili giallo acceso
      "Athletic Bilbao": { b: "#161616", pip: "#e2231a", col: { t: "tondo", c: "#161616", f: "#e2231a" }, pol: [["#e2231a", 1.5]] }   // nera, bordi rossi
    },
    colori3: {
      "Aston Villa": ["#141414", "#d9b04a", "#141414"], "Chelsea": ["#151515", "#f0d104", "#151515"], "Newcastle": ["#14233d", "#8fd3f0", "#0c192c"], "Monaco": ["#4a2a33", "#cfa85a", "#4a2a33"],
      "Barcellona": ["#141416", "#7a2bd6", "#7a2bd6"], "Atlético Madrid": ["#161616", "#d4f000", "#161616"], "Athletic Bilbao": ["#161616", "#e2231a", "#e2231a"]
    },
    numero3: { "Aston Villa": "#d9b04a", "Chelsea": "#f0d104", "Monaco": "#cfa85a", "Atlético Madrid": "#d4f000" }
  }
};
