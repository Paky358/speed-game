// 🎤 Rime a ritmo — le basi (14 dic 2026).
// Per ora tre basi SUONATE DAL CODICE (cassa, rullante, piatti e un basso): niente file, niente diritti.
//
// ⏱️ LA VELOCITÀ (il proprietario, 14 dic 2026: «con 150 bpm è molto facile per tutti. Con i 90 inizia a essere complicato
// perché devi essere più veloce. 150 secondo me è la velocità adatta», con la foto di una base «150 BPM · Trap»).
// Una trap a 150 BPM si conta a metà tempo: la pallina rimbalza ~75 volte al minuto. Quello che conta è «rimbalzi»:
// i rimbalzi della pallina al minuto (= i colpi di una barra). «bpm» è solo l'etichetta della base, come la scrive l'autore.
// Di partenza le basi LENTE (70-78 rimbalzi); una più veloce (~90) solo se segnata «🔥 Difficile».
//
// 👉 AGGIUNGERE UNA BASE VERA = una riga qui sotto + il file in suoni/rime/ (mp3 o ogg, ~1 MB):
//   { id: "notte", nome: "Notte", icona: "🌙", genere: "Trap", bpm: 150, rimbalzi: 75, file: "suoni/rime/notte.mp3",
//     primoColpo: 0.12, battute: 16, licenza: "CC0 · autore · https://link-della-pagina" },
//   - primoColpo: i secondi dall'inizio del file al primo colpo (la prima cassa);
//   - battute: quante barre da 4 rimbalzi si ripetono in loop dal primo colpo (il file si ripete pulito da lì);
//     senza «battute» il file suona una volta sola (deve durare più della partita più lunga).
//   - difficile: true = più veloce, il gettone lo dice.
// Le parti delle basi suonate: 16 passi per barra (4 per rimbalzo). x = colpo, o = piatto aperto, . = niente.
window.SGRimeBasi = [
  { id: "trap", nome: "Trap", icona: "🌙", genere: "Trap", bpm: 150, rimbalzi: 75,
    cassa:   "x......x..x.....", rullante: "........x.......", piatti: "xxxxxxx.xxxxxxxo",
    basso:   "x......x..x.....", note: [41.2, 41.2, 49, 36.71] },
  { id: "notte", nome: "Notte", icona: "🌌", genere: "Trap", bpm: 140, rimbalzi: 70,
    cassa:   "x.....x.x.......", rullante: "........x.......", piatti: "x.x.x.x.x.xxx.xo",
    basso:   "x.....x.x.......", note: [43.65, 43.65, 38.89, 49] },
  { id: "difficile", nome: "Difficile", icona: "🔥", genere: "Boom bap", bpm: 90, rimbalzi: 90, difficile: true,
    cassa:   "x.....x...x.....", rullante: "....x.......x...", piatti: "x.x.x.x.x.x.x.xo",
    basso:   "x.....x...x...x.", note: [55, 55, 43.65, 49] }
];
