// ⚽ Mini Asta — le MAGLIE DI TRASFERTA di tutte le squadre (30 dic 2026, chat «🛡️ Stemmi e maglie», dal Cervello).
// NON è collegato al gioco: è il file dei dati pronto da unire per la regola nuova del proprietario:
//   «chi gioca in casa tiene la prima maglia, chi è in trasferta cambia quando si confondono, e la maglia di trasferta NON è mai tutta
//    bianca o anonima: se il Milan gioca fuori casa, fagli il bianco ma con i dettagli rossi, deve capire che il colore principale, vediamo di lasciarlo».
// Va caricato DOPO data/fanta-superlega-squadre.js e data/fanta-nazionali-squadre.js: le seconde e le terze delle straniere e delle nazionali
// restano scritte lì (una volta sola) e qui si raccolgono. Qui sono scritte le seconde e le terze VERE 2026-27 delle 20 italiane (ITALIANE).
//
// Alla fine, per OGNI squadra (20 italiane, 92 straniere, 20 nazionali e il Messico di riserva):
//   D.squadre[nome] = { gruppo: "club" | "nazionali", prima: [colore, dettagli], seconda, terza, chiara, scura, ordine: [...] }
//   ogni maglia = { c: [maglia, dettagli, pantaloncini], calz, num, m: { il disegno per js/asta-maglie.js }, n: "a parole",
//                   vera: 1 (divisa vera di quest'anno) | 0 (proposta nostra), simile: 1 se il suo colore è vicino a quello della prima,
//                   simileRighe: 1 se la prima è a righe e il suo colore è vicino all'altro colore, anonima: 1 se è una divisa vera quasi tutta bianca senza i colori della squadra }
//   seconda / terza = le divise VERE (manca = null). chiara / scura = le maglie di RISERVA proposte da noi, coi colori della squadra nei dettagli
//   (manca la chiara se la prima è già chiara, manca la scura se la prima è già scura).
//   ordine = TUTTE le maglie che ci sono, in ordine di preferenza per la trasferta: prima le vere che non somigliano alla prima, poi le riserve,
//   poi le vere «anonime», in fondo quelle che somigliano alla prima. Il gioco prende la prima della lista che non si confonde con chi gioca in casa.
window.SG_FANTA_TRASFERTA = {
  aggiornate: "30 dicembre 2026",
  // ---- le 20 italiane: seconda e terza vere 2026-27 (c = [maglia, dettagli, pantaloncini]) ----
  PRIME_ITA: {   // i due colori della prima maglia, copiati dal gioco (servono solo per le maglie di riserva)
    "Napoli": ["#12a0d7", "#075d8c"], "Juventus": ["#202020", "#d9d9d9"], "Inter": ["#0b4ea2", "#0d0d1a"], "Atalanta": ["#1d6fc0", "#111111"], "Roma": ["#8e1f2f", "#f0b323"],
    "Milan": ["#d0161c", "#141414"], "Como": ["#0b4ea2", "#7fb3ea"], "Lazio": ["#7dc8ec", "#e8f6ff"], "Torino": ["#7a1c13", "#b5651d"], "Sassuolo": ["#0b8a47", "#111111"],
    "Fiorentina": ["#5b2a86", "#a77fd6"], "Bologna": ["#a2142a", "#1b2f5c"], "Cagliari": ["#a6192e", "#0b2559"], "Parma": ["#e9e6dc", "#1a1a1a"], "Venezia": ["#f26522", "#0b6b3a"],
    "Udinese": ["#202020", "#d9d9d9"], "Monza": ["#d7141f", "#f4f4f4"], "Genoa": ["#ae1e2e", "#0a2240"], "Lecce": ["#f2d200", "#d9001a"], "Frosinone": ["#ffd400", "#0b46a6"]
  },
  RIGHE_ITA: { "Juventus": 1, "Inter": 1, "Atalanta": 1, "Milan": 1, "Sassuolo": 1, "Bologna": 1, "Udinese": 1, "Lecce": 1 },   // le prime maglie a righe: contano tutti e due i colori
  ITALIANE: {
    "Napoli": {
      seconda: { c: ["#fbfbf8", "#2b9fd9", "#fbfbf8"], calz: "#fbfbf8", num: "#1f6fb5", n: "bianca a righine azzurre sottili, collo a V e polsini azzurri",
        m: { b: "#fbfbf8", trama: { t: "righine", c: "#9fd3f0" }, col: { t: "v", c: "#2b9fd9" }, pol: [["#2b9fd9", 2.2]] } },
      terza: { c: ["#b5121b", "#f4f4f4", "#b5121b"], calz: "#b5121b", num: "#ffffff", n: "rossa a tinta unita (come nel 1986-87), colletto a polo e polsini bianchi e celesti",
        m: { b: "#b5121b", col: { t: "polo", c: "#f4f4f4", f: "#8fd0f0" }, pol: [["#f4f4f4", 1.4], ["#8fd0f0", 1.2]] } } },
    "Juventus": {
      seconda: { c: ["#f0a8bd", "#111111", "#111111"], calz: "#111111", num: "#111111", n: "rosa con la trama zebrata tono su tono, strisce sulle spalle, collo e polsini neri",
        m: { b: "#f0a8bd", trama: { t: "diag", c: "#e793ad" }, spalla: "#111111", col: { t: "tondo", c: "#111111" }, pol: [["#111111", 2]] } },
      terza: { c: ["#0d0d0d", "#c9a24b", "#0d0d0d"], calz: "#0d0d0d", num: "#c9a24b", n: "nera con le strisce sulle spalle e i dettagli oro",
        m: { b: "#0d0d0d", spalla: "#c9a24b", col: { t: "tondo", c: "#0d0d0d", f: "#c9a24b" }, pol: [["#c9a24b", 1.2]] } } },
    "Inter": {
      seconda: { c: ["#fbfbf8", "#1b2a5c", "#fbfbf8"], calz: "#1b2a5c", num: "#1b2a5c", n: "bianca a righine blu sottili (stile baseball), collo a V e polsini blu",
        m: { b: "#fbfbf8", trama: { t: "righine", c: "#1b2a5c" }, col: { t: "v", c: "#1b2a5c" }, pol: [["#1b2a5c", 2]] } },
      terza: { c: ["#48494b", "#f5e625", "#111111"], calz: "#111111", num: "#f5e625", n: "grigio ferro con la fascia nera sul petto orlata d'azzurro, numero giallo",
        m: { b: "#48494b", oriz: [["#111111", 29, 0, 13, 1], ["#2f6bd6", 42, 0, 1.6, 1]], col: { t: "tondo", c: "#48494b", f: "#2f6bd6" }, pol: [["#111111", 2]] } } },
    "Atalanta": {
      seconda: { c: ["#fbfbf8", "#2457c5", "#fbfbf8"], calz: "#fbfbf8", num: "#2457c5", n: "bianca con gli scacchi blu e neri sulle spalle e in alto sul petto, polsini blu e neri",
        m: { b: "#fbfbf8", oriz: [["#2457c5", 19, 0, 7, 1], ["#111111", 26, 0, 3.6, 1]], spalla: "#2457c5", col: { t: "tondo", c: "#fbfbf8", f: "#2457c5" }, pol: [["#2457c5", 2.2], ["#111111", 1.2]] } },
      terza: { c: ["#c9ae85", "#111111", "#c9ae85"], calz: "#c9ae85", num: "#111111", n: "beige con la trama tono su tono, collo a V e polsini neri e azzurri",
        m: { b: "#c9ae85", trama: { t: "rombi", c: "#bda178" }, col: { t: "v", c: "#111111", f: "#5ab4e6" }, pol: [["#111111", 1.6], ["#5ab4e6", 1.2]] } } },
    "Roma": {
      seconda: { c: ["#f3efe4", "#8e1f2f", "#f3efe4"], calz: "#f3efe4", num: "#8e1f2f", n: "panna con la banda rossa orlata di giallo sul petto, collo e polsini rossi e gialli",
        m: { b: "#f3efe4", oriz: [["#f0b323", 28, 0, 3.6, 1], ["#a31f2d", 31.6, 0, 8, 1], ["#f0b323", 39.6, 0, 1.6, 1]], col: { t: "tondo", c: "#a31f2d", f: "#f0b323" }, pol: [["#a31f2d", 1.6], ["#f0b323", 1.2]] } },
      terza: { c: ["#2e2e30", "#f0b323", "#111111"], calz: "#4a4a4e", num: "#f2b600", n: "grigio scurissimo con la trama a foglie, strisce nere sulle spalle, bordi neri, gialli e rossi",
        m: { b: "#2e2e30", trama: { t: "rombi", c: "#3b3b3e" }, spalla: "#111111", col: { t: "tondo", c: "#111111", f: "#f0b323" }, pol: [["#111111", 1.4], ["#f0b323", 1], ["#b0222e", 1]] } } },
    "Milan": {
      seconda: { c: ["#f6f3ea", "#8e1b26", "#f6f3ea"], calz: "#f6f3ea", num: "#8e1b26", n: "bianco sporco con la trama ad ala tono su tono, collo e polsini rosso scuro, dettagli oro",
        m: { b: "#f6f3ea", trama: { t: "fili", c: "#e9e5d8" }, col: { t: "tondo", c: "#8e1b26", f: "#c9a646" }, pol: [["#8e1b26", 1.6]] } },
      terza: { c: ["#0b0b0d", "#ff2a3c", "#1c1c1f"], calz: "#1c1c1f", num: "#ff2a3c", n: "nera coi bordi rosso acceso",
        m: { b: "#0b0b0d", pip: "#ff2a3c", col: { t: "tondo", c: "#0b0b0d", f: "#ff2a3c" }, pol: [["#ff2a3c", 1.3]] } } },
    "Como": {
      seconda: { c: ["#fbfbf8", "#14234b", "#fbfbf8"], calz: "#fbfbf8", num: "#14234b", n: "bianca con le strisce sulle spalle, il collo a V e i bordi delle maniche blu scuro",
        m: { b: "#fbfbf8", spalla: "#14234b", col: { t: "v", c: "#14234b" }, pol: [["#14234b", 2.2]] } },
      terza: { c: ["#0d0d0f", "#f4f4f4", "#0d0d0f"], calz: "#0d0d0f", num: "#f4f4f4", n: "nera con le onde grigio scuro sul davanti (l'acqua del lago), strisce bianche sulle spalle",
        m: { b: "#0d0d0f", oriz: ["#2e2f33", 20, 13, 6, 6], spalla: "#f4f4f4", col: { t: "tondo", c: "#0d0d0f" } } } },
    "Lazio": {
      seconda: { c: ["#fbfbf8", "#14214a", "#14214a"], calz: "#14214a", num: "#14214a", n: "bianca a righine in diagonale celesti e blu, collo a V e polsini blu e celesti, pantaloncini e calzettoni blu scuro",
        m: { b: "#fbfbf8", trama: { t: "diag", c: "#87c6e8", c2: "#14214a" }, col: { t: "v", c: "#14214a", f: "#87c6e8" }, pol: [["#14214a", 1.4], ["#87c6e8", 1.2]] } },
      terza: { c: ["#101a3a", "#c8a24a", "#101a3a"], calz: "#101a3a", num: "#c8a24a", n: "blu notte con la trama a mosaico tono su tono, colletto a polo e dettagli oro",
        m: { b: "#101a3a", trama: { t: "rombi", c: "#1b2a55" }, col: { t: "polo", c: "#101a3a", f: "#c8a24a" }, pol: [["#c8a24a", 1.2]] } } },
    "Torino": {
      seconda: { c: ["#fbfbf8", "#7a1f2b", "#fbfbf8"], calz: "#fbfbf8", num: "#7a1f2b", n: "bianca con la banda in diagonale rossa e granata, colletto a polo e polsini granata",
        m: { b: "#fbfbf8", tracolla: [["#7a1f2b", 11], ["#d0202a", 6, -2.5]], col: { t: "polo", c: "#7a1f2b" }, pol: [["#7a1f2b", 2]] } },
      terza: { c: ["#14213d", "#35c4c4", "#14213d"], calz: "#14213d", num: "#35c4c4", n: "blu scuro con la trama in rilievo, collo e polsini granata, scritte turchesi",
        m: { b: "#14213d", trama: { t: "rombi", c: "#1d2e55" }, col: { t: "tondo", c: "#14213d", f: "#8a2433" }, pol: [["#8a2433", 1.8]] } } },
    "Sassuolo": {
      seconda: { c: ["#fbfbf8", "#009a4e", "#fbfbf8"], calz: "#fbfbf8", num: "#009a4e", n: "bianca coi narcisi grigio chiaro tono su tono, fianchi e bordi delle maniche verdi, collo nero",
        m: { b: "#f4f5f3", trama: { t: "rombi", c: "#dfe1e3" }, palo: [["#009a4e", 23, 26.4], ["#009a4e", 73.6, 77]], col: { t: "tondo", c: "#151515", f: "#009a4e" }, pol: [["#009a4e", 1.8]] } },
      terza: { c: ["#1f4fd1", "#f4f4f4", "#111111"], calz: "#1f4fd1", num: "#ffffff", n: "blu acceso a righine bianche sottili, colletto bianco",
        m: { b: "#1f4fd1", trama: { t: "righine", c: "#dfe6fa" }, col: { t: "polo", c: "#f4f4f4" }, pol: [["#f4f4f4", 1.2]] } } },
    "Fiorentina": {
      seconda: { c: ["#fbfbf8", "#4b2a85", "#fbfbf8"], calz: "#fbfbf8", num: "#4b2a85", n: "bianca col collo a V, i polsini e le righe sui fianchi viola",
        m: { b: "#fbfbf8", palo: [["#4b2a85", 23.8, 26.2], ["#4b2a85", 73.8, 76.2]], col: { t: "v", c: "#4b2a85" }, pol: [["#4b2a85", 2.2]] } },
      terza: { c: ["#1f3fa6", "#f4f4f4", "#1f3fa6"], calz: "#1f3fa6", num: "#ffffff", n: "blu con le linee tono su tono, collo a V e polsini rossi, bianchi e blu notte",
        m: { b: "#1f3fa6", trama: { t: "rombi", c: "#2b4fbd" }, col: { t: "v", c: "#c8102e", f: "#f4f4f4" }, pol: [["#c8102e", 1.2], ["#f4f4f4", 1], ["#101a3a", 1]] } } },
    "Bologna": {
      seconda: { c: ["#fbfbf8", "#1b2f5c", "#1b2f5c"], calz: "#fbfbf8", num: "#1b2f5c", n: "bianca coi polsini larghi blu, il filo rosso sulle spalle e sui fianchi, colletto a polo",
        m: { b: "#fbfbf8", pip: "#c8102e", palo: [["#c8102e", 24, 25.8], ["#c8102e", 74.2, 76]], col: { t: "polo", c: "#fbfbf8", f: "#c8102e" }, pol: [["#1b2f5c", 3], ["#c8102e", 1]] } },
      terza: { c: ["#c9a74a", "#1b2f5c", "#c9a74a"], calz: "#c9a74a", num: "#1b2f5c", n: "oro con la trama tono su tono, collo, polsini e fianchi blu scuro col filo rosso",
        m: { b: "#c9a74a", trama: { t: "rombi", c: "#bc9a3f" }, palo: [["#1b2f5c", 23.4, 26.6], ["#1b2f5c", 73.4, 76.6]], col: { t: "tondo", c: "#1b2f5c", f: "#c8102e" }, pol: [["#1b2f5c", 2.2], ["#c8102e", 0.9]] } } },
    "Cagliari": {
      seconda: { c: ["#fbfbf8", "#a6192e", "#fbfbf8"], calz: "#fbfbf8", num: "#0b2559", n: "bianca con le strisce rosse e blu sulle spalle, collo a V e polsini rossi e blu",
        m: { b: "#fbfbf8", spalla: "#a6192e", pip: "#0b2559", col: { t: "v", c: "#0b2559", f: "#a6192e" }, pol: [["#0b2559", 1.6], ["#a6192e", 1.2]] } },
      terza: { c: ["#c8b088", "#151515", "#c8b088"], calz: "#c8b088", num: "#151515", n: "color sabbia con le spirali tono su tono e le maniche nere",
        m: { b: "#c8b088", trama: { t: "rombi", c: "#bba37b" }, rag: 1, man: "#151515", col: { t: "tondo", c: "#151515" } } } },
    "Parma": {
      seconda: { c: ["#ffd200", "#1f3fa6", "#ffd200"], calz: "#ffd200", num: "#1f3fa6", n: "gialla con le fasce blu per traverso sul davanti, collo e polsini blu",
        m: { b: "#ffd200", oriz: ["#1f3fa6", 14, 17, 8.5, 5], col: { t: "v", c: "#1f3fa6" }, pol: [["#1f3fa6", 2]] } },
      terza: { c: ["#111111", "#ff5c8a", "#111111"], calz: "#111111", num: "#ff5c8a", n: "nera col colletto a polo e i polsini rosa acceso",
        m: { b: "#111111", col: { t: "polo", c: "#ff5c8a" }, pol: [["#ff5c8a", 2]] } } },
    "Venezia": {
      seconda: { c: ["#f2eee0", "#f07a1a", "#f2eee0"], calz: "#f2eee0", num: "#151515", n: "bianco panna con una manica arancione e l'altra verde, collo a V nero",
        m: { b: "#f2eee0", man: ["#f07a1a", "#1f7a4a"], col: { t: "v", c: "#151515", f: "#f07a1a" } } },
      terza: { c: ["#b01c24", "#151515", "#b01c24"], calz: "#b01c24", num: "#c9a646", n: "rosso scuro a scacchi tono su tono, spalle nere, colletto a polo nero col filo oro",
        m: { b: "#b01c24", trama: { t: "scacchi", c: "#98151c" }, spalla: "#151515", col: { t: "polo", c: "#151515", f: "#c9a646" } } } },
    "Udinese": {
      seconda: { c: ["#1e4a9a", "#f2e53a", "#1e4a9a"], calz: "#1e4a9a", num: "#f4f4f4", n: "blu con la trama a rombi tono su tono, collo a V e polsini col filo giallo e argento",
        m: { b: "#1e4a9a", trama: { t: "rombi", c: "#173c82" }, col: { t: "v", c: "#1e4a9a", f: "#f2e53a" }, pol: [["#f2e53a", 1], ["#c9ccd2", 1]] } },
      terza: { c: ["#efe8d6", "#151515", "#efe8d6"], calz: "#efe8d6", num: "#151515", n: "color crema coi fianchi neri e i bordini oro sulle maniche",
        m: { b: "#efe8d6", palo: [["#151515", 20.5, 27], ["#151515", 73, 79.5]], col: { t: "tondo", c: "#efe8d6", f: "#151515" }, pol: [["#c9a646", 1.1]] } } },
    "Monza": {
      seconda: { c: ["#fbfbf8", "#d7141f", "#fbfbf8"], calz: "#fbfbf8", num: "#d7141f", n: "bianca con la trama a onde tono su tono, collo e polsini rossi",
        m: { b: "#fbfbf8", trama: { t: "fili", c: "#ecebe6" }, col: { t: "tondo", c: "#d7141f" }, pol: [["#d7141f", 2]] } },
      terza: { c: ["#111111", "#e0001b", "#111111"], calz: "#111111", num: "#f4f4f4", n: "nera con una riga rossa orlata di bianco dall'alto in basso su un lato del petto",
        m: { b: "#111111", palo: [["#f4f4f4", 63.6, 72.4], ["#e0001b", 65, 71]], retro: { palo: 0 }, col: { t: "tondo", c: "#111111" } } } },
    "Genoa": {
      seconda: { c: ["#fbfbf8", "#c8102e", "#fbfbf8"], calz: "#fbfbf8", num: "#14213d", n: "bianca col collo a V e i polsini rossi e blu",
        m: { b: "#fbfbf8", col: { t: "v", c: "#c8102e", f: "#14213d" }, pol: [["#c8102e", 1.4], ["#14213d", 1.4]] } },
      terza: { c: ["#7a1021", "#0f1c3f", "#0f1c3f"], calz: "#0f1c3f", num: "#c9a227", n: "a fasce per traverso rosso scuro e blu notte, dettagli oro",
        m: { b: "#0f1c3f", oriz: ["#7a1021", 8, 22, 11, 5], retro: { oriz: ["#7a1021", 8, 22, 11, 5] }, col: { t: "tondo", c: "#0f1c3f", f: "#c9a227" } } } },
    "Lecce": {
      seconda: { c: ["#fbfbf8", "#d9001a", "#fbfbf8"], calz: "#fbfbf8", num: "#111a3a", n: "bianca con la striscia gialla e rossa per traverso sul petto, strisce blu sulle spalle, collo e polsini gialli e rossi",
        m: { b: "#fbfbf8", oriz: [["#f2d200", 30, 0, 3.2, 1], ["#d9001a", 33.2, 0, 3.2, 1], ["#111a3a", 36.4, 0, 1.4, 1]], spalla: "#111a3a", col: { t: "tondo", c: "#d9001a", f: "#f2d200" }, pol: [["#d9001a", 1.2], ["#f2d200", 1.2]] } },
      terza: { c: ["#111a3a", "#f6d32d", "#111a3a"], calz: "#111a3a", num: "#f6d32d", n: "blu notte con le strisce gialle sulle spalle, collo e polsini rossi e gialli",
        m: { b: "#111a3a", trama: { t: "fili", c: "#1c2852" }, spalla: "#f6d32d", col: { t: "tondo", c: "#d9001a", f: "#f6d32d" }, pol: [["#d9001a", 1.2], ["#f6d32d", 1.2]] } } },
    "Frosinone": {
      seconda: { c: ["#f2efe6", "#101c3d", "#f2efe6"], calz: "#f2efe6", num: "#101c3d", n: "bianco panna col colletto a polo e i polsini blu scuro e gialli",
        m: { b: "#f2efe6", trama: { t: "fili", c: "#e6e2d5" }, col: { t: "polo", c: "#101c3d", f: "#ffd400" }, pol: [["#101c3d", 1.4], ["#ffd400", 1]] } },
      terza: { c: ["#101c3d", "#f7d117", "#111111"], calz: "#111111", num: "#f7d117", n: "blu scuro col collo a V e i polsini gialli, pantaloncini e calzettoni neri",
        m: { b: "#101c3d", col: { t: "v", c: "#f7d117", f: "#0b46a6" }, pol: [["#f7d117", 1.4]] } } }
  },
  // ---- le divise vere che nel file dei club non ci sono: il Betis lì ha come maglia di trasferta una bianca nostra (quale2 "bianca"), che qui diventa la sua riserva chiara ----
  VERE: {
    "Betis": { seconda: { c: ["#0a8a4a", "#c9a646", "#0a8a4a"], calz: "#0a8a4a", num: "#c9a646", n: "verde in due toni col disegno a fiori, scritte e bordi oro (somiglia alla prima, che è a righe verdi e bianche)",
      m: { b: "#0a8a4a", trama: { t: "rombi", c: "#0b6b3a" }, col: { t: "tondo", c: "#0a8a4a", f: "#c9a646" }, pol: [["#c9a646", 1]] } } }
  },
  // ---- le maglie di riserva scritte a mano (dove quella fatta da sola non va bene): nome -> { chiara: {...} | 0, scura: {...} | 0 } ----
  RISERVE: {
  },
  squadre: {}
};
(function (D) {
  function rgb(c) { var x = parseInt(String(c).slice(1), 16); return [x >> 16, x >> 8 & 255, x & 255]; }
  function dist(a, b) { a = rgb(a); b = rgb(b); return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1]) + (a[2] - b[2]) * (a[2] - b[2])); }
  function luce(c) { c = rgb(c); return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }
  D.vicini = function (a, b) { return dist(a, b) < 120; };   // la stessa misura del gioco (coloriVicini)
  var BIANCO = "#f6f4ee", NERO = "#16181d", NOTTE = "#141d3c";
  // la maglia di riserva fatta da sola: chiara = bianca con maniche, colletto e numero del colore della squadra (i polsini dell'altro colore);
  // scura = nera o blu notte (quella più lontana dal colore della squadra) con gli stessi dettagli
  function riserva(p, scura) {
    var a = p[0], b = p[1] || p[0], fondo = scura ? (dist(a, NOTTE) > dist(a, NERO) ? NOTTE : NERO) : BIANCO;
    if (scura && luce(a) < 0.3) a = luce(b) < 0.3 ? "#e9e6dc" : b;      // il colore della squadra è scuro: sui dettagli va l'altro
    if (!scura && luce(a) > 0.8) a = b;
    if (dist(b, fondo) < 90) b = a;
    var num = a;                                                          // il numero deve leggersi: un giallo sul bianco no, allora l'altro colore (o il nero)
    if (!scura && luce(a) > 0.6) num = luce(b) < 0.6 ? b : NERO;
    return { c: [fondo, a, scura ? fondo : a], calz: fondo, num: num, vera: 0,
      m: { b: fondo, man: a, col: { t: "v", c: a, f: b }, pol: b === a ? [[fondo, 1.2]] : [[b, 1.8]] },
      n: (scura ? (fondo === NERO ? "nera" : "blu notte") : "bianca") + " con le maniche, il collo a V e il numero del colore della squadra" + (num !== a ? " (il numero dell'altro colore, perché si legga)" : "") };
  }
  function metti(nome, gruppo, prima, seconda, terza, righe) {
    var s = { gruppo: gruppo, prima: prima, righe: righe ? 1 : 0, seconda: seconda || null, terza: terza || null, chiara: null, scura: null, ordine: [] }, R = D.RISERVE[nome] || {};
    if (R.chiara !== 0 && (R.chiara || luce(prima[0]) <= 0.8)) s.chiara = R.chiara || riserva(prima, 0);
    if (R.scura !== 0 && (R.scura || luce(prima[0]) >= 0.3)) s.scura = R.scura || riserva(prima, 1);
    var peso = {};
    ["seconda", "terza", "chiara", "scura"].forEach(function (k, i) {
      var m = s[k]; if (!m) return;
      m.vera = i < 2 ? 1 : 0;
      m.simile = D.vicini(prima[0], m.c[0]) ? 1 : 0;                              // il suo colore è vicino al colore principale della prima
      m.simileRighe = righe && prima[1] && D.vicini(prima[1], m.c[0]) ? 1 : 0;     // la prima è a righe e il suo colore è vicino all'altro colore delle righe
      peso[k] = m.simile * 8 + m.simileRighe * 4 + (m.anonima ? 2 : 0) + (m.vera ? 0 : 1) + i / 10;
      s.ordine.push(k);
    });
    // l'ordine di preferenza: prima le divise vere che non somigliano alla prima, poi le riserve, poi le vere quasi tutte bianche, in fondo quelle che somigliano alla prima
    s.ordine.sort(function (x, y) { return peso[x] - peso[y]; });
    D.squadre[nome] = s;
  }
  function daTabelle(G, gruppo) {
    if (!G) return; var T = G.squadre20;
    G.ordine.concat(G.riserve || []).forEach(function (q) {
      var v2 = T.quale2[q] === "terza", due = { c: T.colori2[q], calz: T.calz2[q], num: T.numero2[q] || null, m: T.maglie2[q], n: (G.ALTRE && G.ALTRE[q] && G.ALTRE[q].n2) || (G.note2 && G.note2[q]) || "" },
        tre = T.maglie3[q] ? { c: T.colori3[q], calz: (T.calz3 && T.calz3[q]) || T.colori3[q][2] || T.colori3[q][0], num: T.numero3[q] || null, m: T.maglie3[q], n: (G.ALTRE && G.ALTRE[q] && G.ALTRE[q].n3) || (G.note3 && G.note3[q]) || "" } : null;
      if (T.quale2[q] === "bianca") { D.RISERVE[q] = D.RISERVE[q] || {}; D.RISERVE[q].chiara = due; metti(q, gruppo, T.colori[q], (D.VERE[q] || {}).seconda, tre, T.righe[q]); return; }
      metti(q, gruppo, T.colori[q], v2 ? tre : due, v2 ? due : tre, T.righe[q]);   // dove il gioco usa la terza come maglia di trasferta, qui tornano al loro posto vero
    });
  }
  var SC = window.SG_FANTA_SUPERLEGA_SQUADRE && window.SG_FANTA_SUPERLEGA_SQUADRE.scure;   // la maglia scura di Parma e Lazio già approvata dal proprietario (29 dic)
  if (SC) Object.keys(SC.maglie).forEach(function (q) { D.RISERVE[q] = D.RISERVE[q] || {}; if (D.RISERVE[q].scura == null) D.RISERVE[q].scura = { c: SC.colori[q], calz: SC.calz[q], num: SC.numero[q], m: SC.maglie[q], n: SC.note[q] }; });
  Object.keys(D.ITALIANE).forEach(function (q) { var I = D.ITALIANE[q]; metti(q, "club", D.PRIME_ITA[q], I.seconda, I.terza, D.RIGHE_ITA[q]); });
  daTabelle(window.SG_FANTA_SUPERLEGA_SQUADRE, "club");
  daTabelle(window.SG_FANTA_NAZIONALI_SQUADRE, "nazionali");
  // ---- una PROPOSTA di scelta (la regola vera la scrive la chat del gioco): che maglia mette «fuori» in casa di «casa»? ----
  // "prima" se le due prime non si confondono; se no, tra le maglie che non si confondono con chi è in casa (se è a righe: con nessuno dei due colori,
  // quando si può) una divisa VERA, la più lontana dal colore di casa; se di vere non ce ne sono, la prima riserva dell'ordine.
  D.scegli = function (casa, fuori) {
    var C = D.squadre[casa], F = D.squadre[fuori]; if (!C || !F) return "prima";
    if (!D.vicini(C.prima[0], F.prima[0])) return "prima";
    var due = C.righe && C.prima[1];
    function va(k, tutti) { var c = F[k].c[0]; return !D.vicini(C.prima[0], c) && !(tutti && due && D.vicini(C.prima[1], c)); }
    var l = F.ordine.filter(function (k) { return va(k, 1); }); if (!l.length) l = F.ordine.filter(function (k) { return va(k, 0); });
    if (!l.length) return F.ordine[0] || "prima";
    var vere = l.filter(function (k) { return F[k].vera && !F[k].anonima && !F[k].simile; });
    if (!vere.length) return l[0];
    return vere.sort(function (x, y) { return dist(C.prima[0], F[y].c[0]) - dist(C.prima[0], F[x].c[0]); })[0];
  };
})(window.SG_FANTA_TRASFERTA);
