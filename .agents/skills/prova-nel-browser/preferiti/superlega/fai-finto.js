// IL FILE FINTO delle «Grandi d'Europa» per le prove (29 dic 2026): le squadre già raccolte dalla chat dei dati (il suo data/fanta-superlega-2026.js)
// più quelle che mancano, fatte coi calciatori di squadre di Serie A del passato (2025-26 e 2024-25) rinominati. SOLO PER LE PROVE: i nomi sono finti.
// Uso: node fai-finto.js <file dei dati veri, anche a metà> [uscita]   (di solito ../../../../../data/fanta-superlega-2026.js del ramo superlega)
const fs = require("fs"), path = require("path");
const VERO = process.argv[2], OUT = process.argv[3] || path.join(__dirname, "finto.js"), RADICE = path.join(__dirname, "../../../../..");
global.window = {}; require(path.resolve(VERO)); require(path.join(RADICE, "data/fanta-2025.js")); require(path.join(RADICE, "data/fanta-2024.js"));
const V = JSON.parse(JSON.stringify(window.SG_FANTA_STAGIONI["superlega-2026"])), S25 = window.SG_FANTA_STAGIONI["2025-26"], S24 = window.SG_FANTA_STAGIONI["2024-25"];
const TUTTE = [["Inter", "Italia", "INT"], ["Napoli", "Italia", "NAP"], ["Milan", "Italia", "MIL"], ["Juventus", "Italia", "JUV"], ["Roma", "Italia", "ROM"], ["Lazio", "Italia", "LAZ"], ["Atalanta", "Italia", "ATA"], ["Como", "Italia", "COM"],
  ["Man City", "Inghilterra", "MCI", "#98C6EB", "#FFFFFF"], ["Liverpool", "Inghilterra", "LIV", "#C8102E", "#FFFFFF"], ["Arsenal", "Inghilterra", "ARS", "#EF0107", "#FFFFFF"], ["Chelsea", "Inghilterra", "CHE", "#034694", "#FFFFFF"],
  ["Man United", "Inghilterra", "MUN", "#DA291C", "#000000"], ["Tottenham", "Inghilterra", "TOT", "#FFFFFF", "#132257"], ["Newcastle", "Inghilterra", "NEW", "#241F20", "#FFFFFF", 1], ["Aston Villa", "Inghilterra", "AVL", "#670E36", "#95BFE5"],
  ["PSG", "Francia", "PSG"], ["Marsiglia", "Francia", "OM", "#FFFFFF", "#2FAEE0"], ["Monaco", "Francia", "MON", "#E51B22", "#FFFFFF"], ["Lione", "Francia", "OL", "#FFFFFF", "#DA001A"],
  ["Real Madrid", "Spagna", "RMA", "#FFFFFF", "#FEBE10"], ["Barcellona", "Spagna", "BAR", "#A50044", "#004D98", 1], ["Atlético Madrid", "Spagna", "ATM", "#CB3524", "#FFFFFF", 1], ["Athletic Bilbao", "Spagna", "ATH", "#EE2523", "#FFFFFF", 1], ["Villarreal", "Spagna", "VIL", "#FFE667", "#005187"],
  ["Bayern", "Germania", "BAY", "#DC052D", "#FFFFFF"], ["Borussia Dortmund", "Germania", "BVB", "#FDE100", "#000000"], ["Bayer Leverkusen", "Germania", "B04", "#E32221", "#000000"], ["Lipsia", "Germania", "RBL", "#FFFFFF", "#DD0741"], ["Eintracht Francoforte", "Germania", "SGE", "#000000", "#E1000F"]];
const DONATORI = [[S25, "Bologna"], [S25, "Cagliari"], [S25, "Cremonese"], [S25, "Fiorentina"], [S25, "Genoa"], [S25, "Lecce"], [S25, "Parma"], [S25, "Pisa"], [S25, "Sassuolo"], [S25, "Torino"], [S25, "Udinese"], [S25, "Verona"],
  [S24, "Empoli"], [S24, "Monza"], [S24, "Venezia"], [S24, "Bologna"], [S24, "Fiorentina"], [S24, "Torino"]];
const ce = (q) => Object.keys(V.SQUADRE.squadre).indexOf(q) >= 0;
const sq = (k) => { const i = k.lastIndexOf(" ("); return i < 0 ? null : k.slice(i + 2, -1); }, ren = (k, a, b) => k.slice(0, k.lastIndexOf(" (")) + " (" + b + ")";
let d = 0;
V.SQUADRE30 = []; V.LEGHE = V.LEGHE || {}; V.SIGLE = V.SIGLE || {};
TUTTE.forEach(([q, lega, sig, c1, c2, righe]) => {
  V.SQUADRE30.push(q); V.LEGHE[q] = lega; V.SIGLE[q] = V.SIGLE[q] || sig;
  if (ce(q) || lega === "Italia") return;
  const [D, da] = DONATORI[d++];
  ["P", "D", "C", "A"].forEach((r) => Object.keys(D.CALCIATORI[r] || {}).forEach((t) => { (V.CALCIATORI[r][t] = V.CALCIATORI[r][t] || []).push(...D.CALCIATORI[r][t].filter((k) => sq(k) === da).map((k) => ren(k, da, q))); }));
  [["QUOTAZIONI", "valori"], ["STATISTICHE", "valori"], ["NUMERI"], ["ALTEZZE"], ["ASPETTO"], ["RUOLI"], ["IDS"], ["CAMPO", "calciatori"]].forEach(([a, b]) => {
    const src = b ? (D[a] || {})[b] || {} : D[a] || {}; if (!V[a]) V[a] = {}; if (b && !V[a][b]) V[a][b] = {}; const dst = b ? V[a][b] : V[a];
    Object.keys(src).forEach((k) => { if (sq(k) === da) dst[ren(k, da, q)] = src[k]; });
  });
  V.SQUADRE.squadre[q] = D.SQUADRE.squadre[da];
  if (D.MODULI && D.MODULI.squadre && D.MODULI.squadre[da]) V.MODULI.squadre[q] = D.MODULI.squadre[da];
  if (D.allenatori && D.allenatori[da]) V.allenatori[q] = D.allenatori[da];
  const T = V.squadre20; T.colori[q] = [c1, c2]; T.pant[q] = c1; T.calz[q] = c1; if (righe) T.righe[q] = 1; T.stadi[q] = "allo stadio del " + q;
  T.maglie[q] = { b: c1, col: { t: "tondo", c: c2 }, pol: [[c2, 2]] }; T.colori2 = T.colori2 || {}; T.colori2[q] = [c2, c1, c2];
});
V.squadre20.derby = [["Inter", "Milan"], ["Roma", "Lazio"], ["Inter", "Juventus"], ["Napoli", "Juventus"], ["Man City", "Man United"], ["Arsenal", "Tottenham"], ["Real Madrid", "Atlético Madrid"], ["Real Madrid", "Barcellona"], ["Bayern", "Borussia Dortmund"], ["PSG", "Marsiglia"]];
V.nome = "superlega 2026-27 (FINTO per le prove)"; delete V.FONTI;
fs.writeFileSync(OUT, "/* FINTO, solo per le prove (fai-finto.js). */\nwindow.SG_FANTA_STAGIONI = window.SG_FANTA_STAGIONI || {};\nwindow.SG_FANTA_STAGIONI[\"superlega-2026\"] = " + JSON.stringify(V) + ";\n");
const n = {}; ["P", "D", "C", "A"].forEach((r) => ["A", "B", "C", "X"].forEach((t) => (V.CALCIATORI[r][t] || []).forEach((k) => { n[sq(k)] = (n[sq(k)] || 0) + 1; })));
console.log("squadre", V.SQUADRE30.length, "con dati", Object.keys(V.SQUADRE.squadre).length, "calciatori per squadra", JSON.stringify(n), Math.round(fs.statSync(OUT).size / 1024) + " KB");
