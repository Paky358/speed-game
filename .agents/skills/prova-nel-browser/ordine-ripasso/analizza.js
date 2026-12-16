// tempi e attività di una partita del ripasso: node analizza.js <cartella con <nome>-diario.json>
const fs = require("fs"), path = require("path");
const dir = process.argv[2], f = fs.readdirSync(dir).find(x => x.endsWith("-diario.json"));
const L = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")), R = L[L.length - 1];
const out = [];
out.push("# " + f + " · durata " + R.totale + " s (" + (R.totale / 60).toFixed(1) + " min) · fine " + JSON.stringify(R.fineCome));
// durata di ogni scena (dalla sequenza dei passi)
const sc = {};
R.fasi.forEach((x, i) => { const nx = R.fasi[i + 1]; const d = (nx ? nx.t : R.totale) - x.t; const k = x.f; (sc[k] = sc[k] || []).push(d); });
out.push("\n| scena | volte | media s | min | max | totale s |\n|---|---|---|---|---|---|");
Object.keys(sc).forEach(k => { const a = sc[k], s = a.reduce((p, c) => p + c, 0); out.push(`| ${k} | ${a.length} | ${(s / a.length).toFixed(1)} | ${Math.min(...a).toFixed(1)} | ${Math.max(...a).toFixed(1)} | ${s.toFixed(0)} |`); });
const turni = new Set(R.fasi.filter(x => x.f !== "fine").map(x => x.nt)).size;
out.push("\nturni: " + turni + " · indizi: " + [...new Set(R.fasi.filter(x => x.ind).map(x => x.ind))].join(", "));
out.push("\n| telefono | scrive (capo) | indovina | suspense | guarda | campioni |\n|---|---|---|---|---|---|");
Object.keys(R.att).forEach(n => { const a = R.att[n], t = Object.values(a).reduce((p, c) => p + c, 0); const pc = k => Math.round(100 * (a[k] || 0) / t) + "%"; out.push(`| ${n} | ${pc("scrive")} | ${pc("indovina")} | ${pc("suspense")} | ${pc("guarda")} | ${t} |`); });
out.push("\nnote:\n" + R.note.map(x => "- " + x).join("\n"));
out.push("\nguai (" + R.guai.length + " foto):");
const g = {}; R.guai.forEach(x => x.g.forEach(y => { const k = y.replace(/«.*»/, "«…»").replace(/\d+(\.\d)?px/, "Npx"); (g[k] = g[k] || []).push(x.file); }));
Object.keys(g).forEach(k => out.push("- " + k + " ×" + g[k].length + " (es. " + g[k][0] + ")"));
out.push("\nvibrazioni: " + R.vib.length + " · " + R.vib.slice(0, 12).map(v => v.t + "s " + v.n + " " + v.p).join(" / "));
out.push("lampeggi (>60 nodi rifatti): " + R.flash.length + " · " + R.flash.slice(0, 10).map(v => v.t + "s " + v.n + " " + v.passo + " " + v.nodi).join(" / "));
out.push("carta (misure): " + JSON.stringify(R.carta));
out.push("viste segnate (parole in memoria per telefono): " + JSON.stringify(R.viste));
out.push("errori: " + (R.errori.length ? R.errori.join(" / ") : "nessuno"));
console.log(out.join("\n"));
