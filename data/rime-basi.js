// 🎤 Rime a ritmo — le basi (14 dic 2026).
// Per ora tre basi SUONATE DAL CODICE (cassa, rullante, piatti e un basso): niente file, niente diritti.
// Ogni base ha i suoi battiti al minuto (bpm): la pallina si aggancia all'orologio dell'audio con quelli.
//
// 👉 AGGIUNGERE UNA BASE VERA = una riga qui sotto + il file in suoni/rime/ (mp3 o ogg, ~1 MB):
//   { id: "notte", nome: "Notte", icona: "🌙", bpm: 92, file: "suoni/rime/notte.mp3", primoColpo: 0.12, battute: 16,
//     licenza: "CC0 · autore · https://link-della-licenza" },
//   - bpm: i battiti al minuto della base (scritti dall'autore o misurati);
//   - primoColpo: i secondi dall'inizio del file al primo colpo (la prima cassa);
//   - battute: quante battute da 4 colpi si ripetono in loop dal primo colpo (il file si ripete pulito da lì);
//     senza «battute» il file suona una volta sola (deve durare più della partita più lunga).
// Le parti delle basi suonate: 16 passi per battuta (4 per colpo). x = colpo, o = piatto aperto, . = niente.
window.SGRimeBasi = [
  { id: "classica", nome: "Classica", icona: "🥁", bpm: 90,
    cassa:   "x.....x...x.....", rullante: "....x.......x...", piatti: "x.x.x.x.x.x.x.xo",
    basso:   "x.....x...x...x.", note: [55, 55, 43.65, 49] },
  { id: "lenta", nome: "Lenta", icona: "🌙", bpm: 78,
    cassa:   "x......x..x.....", rullante: "........x.......", piatti: "xxx.xxx.xxxxx.xo",
    basso:   "x......x..x.....", note: [41.2, 41.2, 49, 36.71] },
  { id: "veloce", nome: "Veloce", icona: "⚡", bpm: 100,
    cassa:   "x...x...x...x...", rullante: "....x.......x...", piatti: "..x...x...x...xo",
    basso:   "x..x..x...x..x..", note: [49, 49, 58.27, 43.65] }
];
