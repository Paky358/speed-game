// Segna nel file dei meme (data/memata.js) le cose decise meme per meme, nel 7° campo { s: 1, k: "categoria" }:
//   s = 1  → «didascalia sopra»: l'immagine ha già i sottotitoli suoi, il testo va nella fascia bianca in alto (30 nov 2026)
//   k      → la categoria del meme (vedi CATEGORIE in js/games/memata.js)
// node segna.js <data/memata.js> [--sopra sopra.json] [--cat categorie.json]
//   sopra.json = [id, id, …] (gli unici col «s»: chi non c'è lo perde); categorie.json = { id: "categoria", … }
// Tocca SOLO il 7° campo: id, misure, riquadri e nome restano come sono (una riga per meme, JSON).
const fs = require("fs");
const a = process.argv.slice(2), FILE = a[0];
function opz(n) { const i = a.indexOf(n); return i >= 0 ? JSON.parse(fs.readFileSync(a[i + 1], "utf8")) : null; }
const sopra = opz("--sopra"), cat = opz("--cat");
let s = fs.readFileSync(FILE, "utf8"); const crlf = /\r\n/.test(s);
const righe = s.replace(/\r\n/g, "\n").split("\n");
let nS = 0, nK = 0, tot = 0; const visti = {};
for (let i = 0; i < righe.length; i++) {
  const r = righe[i]; if (!r.startsWith("[\"")) continue;
  const virg = r.endsWith(","), m = JSON.parse(virg ? r.slice(0, -1) : r);
  tot++; visti[m[0]] = 1;
  const o = Object.assign({}, m[6] || {});
  if (sopra) { if (sopra.indexOf(m[0]) >= 0) o.s = 1; else delete o.s; }
  if (cat) { if (cat[m[0]]) o.k = cat[m[0]]; else delete o.k; }
  if (o.s) nS++; if (o.k) nK++;
  m.length = 6; if (Object.keys(o).length) m[6] = o;
  righe[i] = JSON.stringify(m) + (virg ? "," : "");
}
(sopra || []).forEach(id => { if (!visti[id]) console.log("⚠️ non c'è nel file: " + id); });
Object.keys(cat || {}).forEach(id => { if (!visti[id]) console.log("⚠️ categoria di un meme che non c'è: " + id); });
let out = righe.join("\n"); if (crlf) out = out.replace(/\n/g, "\r\n");
fs.writeFileSync(FILE, out);
console.log("meme " + tot + " · didascalia sopra " + nS + " · con la categoria " + nK);
