// 🎤 Rime a ritmo — le basi (14 dic 2026).
// Due basi VERE in file (CC0, scaricate da OpenGameArt il 14 dic 2026 col sì del proprietario) e due SUONATE DAL CODICE
// (cassa, rullante, piatti e un basso). Le basi in file hanno ANCHE la loro parte suonata dal codice: è la riserva,
// suona lei se il file non arriva (rete che salta, telefono che non lo legge).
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
//   - segno: il file comincia con un tratto muto con un colpetto «segno» secondi prima del primo colpo (mai suonato):
//     il gioco lo cerca e da lì sa dov'è il primo colpo con ogni decodificatore (al posto di primoColpo).
// Come si prepara un file (strumenti in D:/SG-rime-prove/LEGGIMI.md): il giro tagliato a barre intere, rallentato se serve
// con un ricampionamento pulito, gli ultimi 30 ms che sfumano nell'inizio (niente scatto), 0,2 s muti col segno a 0,1 s,
// mp3 col codificatore di Windows (128 o 112 kbps), sotto 1 MB.
// Le parti delle basi suonate: 16 passi per barra (4 per rimbalzo). x = colpo, o = piatto aperto, . = niente.
window.SGRimeBasi = [
  // «Mystery Go Brrrr» di Fupi (CC0, https://opengameart.org/content/mystery-go-brrrr): era a 160 BPM, rallentata a 150
  // (un semitono scarso più grave); il giro = 16 barre dal colpo 120 al 248 dell'originale. 826 KB.
  { id: "trap", nome: "Trap", icona: "🌙", genere: "Trap", bpm: 150, rimbalzi: 75,
    file: "suoni/rime/mystery-go-brrrr.mp3", segno: 0.1, battute: 16, licenza: "CC0 · Fupi · https://opengameart.org/content/mystery-go-brrrr",
    cassa:   "x......x..x.....", rullante: "........x.......", piatti: "xxxxxxx.xxxxxxxo",
    basso:   "x......x..x.....", note: [41.2, 41.2, 49, 36.71] },
  // «Coins» di Holizna, dalla raccolta «Gamer Beats» (CC0, https://opengameart.org/content/gamer-beats-collection): era a 160 BPM,
  // rallentata a 150 come la Trap; il giro = 16 barre dal colpo 128 al 256 dell'originale (si ripete quasi identico). 827 KB.
  { id: "arcade", nome: "Arcade", icona: "🕹️", genere: "Hip hop", bpm: 150, rimbalzi: 75,
    file: "suoni/rime/coins.mp3", segno: 0.1, battute: 16, licenza: "CC0 · Holizna · https://opengameart.org/content/gamer-beats-collection",
    cassa:   "x.....x...x.....", rullante: "........x.......", piatti: "x.x.x.x.x.x.x.xo",
    basso:   "x.....x...x.....", note: [36.71, 36.71, 43.65, 41.2] },
  // «Hard Mode» di Holizna, dalla stessa raccolta: 150 BPM già giusta (non toccata); il giro = 16 barre dal colpo 184 al 312. 825 KB.
  { id: "boss", nome: "Boss", icona: "👾", genere: "Trap", bpm: 150, rimbalzi: 75,
    file: "suoni/rime/hard-mode.mp3", segno: 0.1, battute: 16, licenza: "CC0 · Holizna · https://opengameart.org/content/gamer-beats-collection",
    cassa:   "x.....x.x.....x.", rullante: "........x.......", piatti: "xxxxxxxxxxxxxxxo",
    basso:   "x.....x.x.....x.", note: [41.2, 41.2, 36.71, 46.25] },
  { id: "notte", nome: "Notte", icona: "🌌", genere: "Trap", bpm: 140, rimbalzi: 70,
    cassa:   "x.....x.x.......", rullante: "........x.......", piatti: "x.x.x.x.x.xxx.xo",
    basso:   "x.....x.x.......", note: [43.65, 43.65, 38.89, 49] },
  // «Try me!» di iamoneabe (CC0, https://opengameart.org/content/try-me): 174 BPM, fatta per ripetersi, il giro = tutto il
  // brano (24 barre). Lasciata alla sua velocità (portarla a 150 l'avrebbe resa quasi 3 semitoni più grave). 933 KB.
  { id: "sprint", nome: "Sprint", icona: "⚡", genere: "Trap", bpm: 174, rimbalzi: 87, difficile: true,
    file: "suoni/rime/try-me.mp3", segno: 0.1, battute: 24, licenza: "CC0 · iamoneabe · https://opengameart.org/content/try-me",
    cassa:   "x.........x.....", rullante: "........x.......", piatti: "x.x.x.x.x.x.x.xo",
    basso:   "x.........x.....", note: [38.89, 38.89, 46.25, 41.2] },
  { id: "difficile", nome: "Difficile", icona: "🔥", genere: "Boom bap", bpm: 90, rimbalzi: 90, difficile: true,
    cassa:   "x.....x...x.....", rullante: "....x.......x...", piatti: "x.x.x.x.x.x.x.xo",
    basso:   "x.....x...x...x.", note: [55, 55, 43.65, 49] }
];
