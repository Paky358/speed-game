// 🏙️ LE CITTÀ DELLE SQUADRE nell'album della Mini Asta (le immagini di Gemini). Le fa la chat «🏙️ Città delle squadre»: qui solo i dati,
//  il codice che li legge sta in js/games/asta.js (ALB_CITTA). Una città vale per la festa della squadra completa e per lo sfondo della
//  scheda del calciatore.
//  Per aggiungerne una:
//   1. l'immagine in carte/album/festa/<file>.webp (circa 1080 di larghezza, 9:16; la città nella fascia centrale, sotto scuro);
//   2. una riga qui: "Squadra": { file: "<file>", box: [x0, y0, x1, y1], r: altezza / larghezza }
//      box = dove sta il monumento nell'immagine, in frazioni (0 = sinistra / in alto, 1 = destra / in basso): nella scheda la carta ha
//      sempre la stessa misura, il piede del monumento va dietro la carta e la cima resta dentro il foglio; festaSotto: 1 = nella festa le
//      figurine stanno SOTTO il monumento (se no in alto, nel cielo);
//   3. le foto di controllo della scheda su 360x780 e 360x640 e della festa: node D:/SG-album-prove/citta/lavoro/foto-citta.js <porta> <altezza> <Squadra>
//      (la lista delle viste, i testi per Gemini e le foto stanno in D:/SG-album-prove/citta, LEGGIMI).
//  Due squadre della stessa città hanno viste diverse (la Lazio Castel Sant'Angelo, la Roma il Colosseo).
window.SG_ALBUM_CITTA = {
  Napoli: { file: "Napoli", box: [0.05, 0.49, 0.97, 0.72], r: 1376 / 768 },   // il Vesuvio col contorno azzurro e Castel dell'Ovo
  Roma: { file: "Roma", box: [0.22, 0.39, 0.84, 0.62], r: 2752 / 1536, festaSotto: 1 },   // il Colosseo coi fuochi giallorossi
  Lazio: { file: "Lazio", box: [0.38, 0.29, 0.94, 0.61], r: 1935 / 1080, festaSotto: 1 },   // Castel Sant'Angelo col contorno celeste, Ponte Sant'Angelo e la cupola di San Pietro
  Atalanta: { file: "Atalanta", box: [0.03, 0.325, 1, 0.64], r: 1935 / 1080, festaSotto: 1 },   // Città Alta di Bergamo col contorno blu: il Campanone, le cupole, le Mura e Porta San Giacomo
  Bologna: { file: "Bologna", box: [0.38, 0.27, 0.65, 0.64], r: 1935 / 1080, festaSotto: 1 },   // le Due Torri da via Rizzoli, l'Asinelli col contorno rosso e la Garisenda blu
  Cagliari: { file: "Cagliari", box: [0.14, 0.22, 0.86, 0.56], r: 1935 / 1080, festaSotto: 1 },   // il Bastione di Saint Remy col contorno rosso e blu (la scalinata, sotto, è il suo piede)
  Como: { file: "Como", box: [0.54, 0.32, 0.78, 0.60], r: 1935 / 1080, festaSotto: 1 },   // la cupola del Duomo col contorno azzurro sul lago, Brunate col faro
  Fiorentina: { file: "Fiorentina", box: [0.06, 0.37, 0.92, 0.57], r: 1935 / 1080, festaSotto: 1 },   // da piazzale Michelangelo: la Cupola col contorno viola, il campanile di Giotto, Palazzo Vecchio, il Ponte Vecchio
  Frosinone: { file: "Frosinone", box: [0.02, 0.34, 0.98, 0.58], r: 1935 / 1080, festaSotto: 1 },   // la città vecchia sul colle col campanile della Cattedrale, doppio contorno giallo e blu
  Genoa: { file: "Genoa", box: [0.64, 0.295, 0.92, 0.55], r: 1935 / 1080, festaSotto: 1 },   // la Lanterna sul suo scoglio dal Porto Antico, contorno rosso e blu (la Sampdoria avrà piazza De Ferrari)
  Inter: { file: "Inter", box: [0.40, 0.26, 0.98, 0.62], r: 1935 / 1080, festaSotto: 1 },   // il Duomo con la Madonnina da piazza del Duomo, contorno blu, la Galleria a sinistra (il Milan avrà il Castello Sforzesco)
  Juventus: { file: "Juventus", box: [0.60, 0.15, 0.88, 0.52], r: 1935 / 1080, festaSotto: 1 },   // la Mole col contorno bianco dal Monte dei Cappuccini, le Alpi e il Po (il Torino avrà la Gran Madre)
  Lecce: { file: "Lecce", box: [0.08, 0.17, 0.68, 0.55], r: 1935 / 1080, festaSotto: 1 },   // piazza del Duomo: il campanile a sinistra e la facciata barocca, contorno giallo e rosso
  Milan: { file: "Milan", box: [0.04, 0.315, 0.96, 0.66], r: 1935 / 1080, festaSotto: 1 },   // (2ª immagine, coi fuochi grandi ai lati della torre) il Castello Sforzesco con la Torre del Filarete da piazza Castello, contorno rosso, coriandoli rossi e neri
  Monza: { file: "Monza", box: [0.0, 0.355, 1.0, 0.60], r: 1935 / 1080, festaSotto: 1 },   // la Villa Reale col contorno rosso, le ali a ferro di cavallo, fuochi rossi e bianchi sopra il tetto
  Parma: { file: "Parma", box: [0.36, 0.225, 0.97, 0.69], r: 1935 / 1080, festaSotto: 1 },   // piazza Duomo: il Battistero col doppio contorno giallo e blu, il campanile con l'angelo, il Duomo
  Sassuolo: { file: "Sassuolo", box: [0.07, 0.39, 0.93, 0.61], r: 1935 / 1080, festaSotto: 1 },   // il Palazzo Ducale con le due torri e il contorno verde, le colline dietro, fuochi verdi sopra il tetto, pochi coriandoli
  Torino: { file: "Torino", box: [0.30, 0.19, 0.74, 0.565], r: 1935 / 1080, festaSotto: 1 },   // la Gran Madre col contorno granata di là dal Po, il ponte Vittorio Emanuele I, la collina (niente Superga)
  Udinese: { file: "Udinese", box: [0.16, 0.207, 0.88, 0.50], r: 1935 / 1080, festaSotto: 1 },   // il Castello sul colle col campanile dell'angelo, contorno bianco; sotto, piazza Libertà con la Loggia del Lionello e la torre dell'orologio
  Venezia: { file: "Venezia", box: [0.24, 0.145, 1.0, 0.64], r: 1935 / 1080, festaSotto: 1 },   // il bacino di San Marco: il campanile a sinistra e il Palazzo Ducale col contorno arancione, le gondole
  // stagioni passate
  Sampdoria: { file: "Sampdoria", box: [0.26, 0.135, 0.82, 0.595], r: 1935 / 1080, festaSotto: 1 }   // Genova, piazza De Ferrari: Palazzo Ducale con la torre e il contorno blu e rosso, la fontana (il Genoa ha la Lanterna)
};
