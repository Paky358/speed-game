// node analizza.js <run>: tempi delle fasi, chi tocca e chi guarda, attese lunghe, guai dello schermo, note
const fs = require("fs"), run = process.argv[2];
const d = JSON.parse(fs.readFileSync("D:/SG-asta-ripasso/foto/prima/" + run + "/" + run + "-diario.json", "utf8"));
const T = d.T || [], out = [];
const fin = (d.log || []).find(x => x.eventi) || {};
out.push("# " + run + " — durata " + (T.length ? (T[T.length - 1].t / 60).toFixed(1) : "?") + " min, " + T.length + " campioni");
// fasi
const fasi = []; let cur = null;
T.forEach((s, i) => { if (!cur || cur.f !== s.f) { if (cur) cur.fine = s.t; cur = { f: s.f, ini: s.t }; fasi.push(cur); } });
if (cur) cur.fine = T[T.length - 1].t;
const somma = {}; fasi.forEach(x => { somma[x.f] = (somma[x.f] || 0) + (x.fine - x.ini); });
out.push("\n## Tempo per fase (s)"); Object.keys(somma).forEach(k => out.push("- " + k + ": " + somma[k].toFixed(0) + " s (" + fasi.filter(x => x.f === k).length + " volte)"));
// lotti
const lotti = {}; T.forEach(s => { if (s.n && (s.f === "asta" || s.f === "busta" || s.f === "apri" || s.f === "ruota" || s.f === "esito")) { const l = lotti[s.n] = lotti[s.n] || { ini: s.t, fine: s.t, fasi: {} }; l.fine = s.t; l.fasi[s.f] = 1; } });
const dl = Object.keys(lotti).map(k => lotti[k].fine - lotti[k].ini);
if (dl.length) out.push("\n## Lotti: " + dl.length + ", medio " + (dl.reduce((a, b) => a + b, 0) / dl.length).toFixed(1) + " s, il più lungo " + Math.max(...dl).toFixed(1) + " s, il più corto " + Math.min(...dl).toFixed(1) + " s");
// chi tocca: per ogni nome, % del tempo con un tasto da toccare, per fase
const nomi = Object.keys((T[0] || {}).tocca || {});
out.push("\n## Con qualcosa da toccare (% del tempo)");
nomi.forEach(n => { const per = {}; T.forEach((s, i) => { if (!(n in s.tocca)) return; const dt = i ? s.t - T[i - 1].t : 0; const p = per[s.f] = per[s.f] || [0, 0]; p[1] += dt; if (s.tocca[n]) p[0] += dt; }); const tot = Object.values(per).reduce((a, p) => [a[0] + p[0], a[1] + p[1]], [0, 0]); out.push("- " + n + ": " + (100 * tot[0] / Math.max(1, tot[1])).toFixed(0) + "% · " + Object.keys(per).map(f => f + " " + (100 * per[f][0] / Math.max(1, per[f][1])).toFixed(0) + "%").join(", ")); });
// le attese più lunghe senza niente da toccare per Paky e per il primo ospite
nomi.slice(0, 3).forEach(n => { const tratti = []; let ini = null; T.forEach(s => { const t = s.tocca[n]; if (!t && ini == null) ini = s; if (t && ini != null) { tratti.push({ d: s.t - ini.t, da: ini.t, f: ini.f, s: ini.s }); ini = null; } }); if (ini) tratti.push({ d: T[T.length - 1].t - ini.t, da: ini.t, f: ini.f, s: ini.s }); tratti.sort((a, b) => b.d - a.d); out.push("\n## " + n + ": le 6 attese più lunghe senza niente da toccare"); tratti.slice(0, 6).forEach(x => out.push("- " + x.d.toFixed(0) + " s da " + x.da.toFixed(0) + " s (" + x.f + ") «" + (x.s || "").slice(0, 70) + "»")); });
// testi in alto: le schermate dopo l'asta (cambi del testo in alto dell'host, solo in fine)
out.push("\n## Dopo l'asta: cosa c'è in alto sull'host (cambi)"); let ult = ""; T.filter(s => s.f === "fine" || s.f === "scambi").forEach(s => { const k = (s.s || "").replace(/[0-9:,]+/g, "").slice(0, 30); if (k !== ult) { ult = k; out.push("- " + s.t.toFixed(0) + " s: «" + (s.s || "").slice(0, 80) + "» [" + s.tasti + "]"); } });
// guai
const G = d.guai || [], gr = {}; G.forEach(g => { const k = g.chi + " · " + g.fase + " · " + g.cosa.replace(/\(\d+>\d+\)/g, "").replace(/\d+ nodi/, "N nodi").slice(0, 90); gr[k] = gr[k] || { n: 0, t: g.t }; gr[k].n++; });
out.push("\n## Guai dello schermo (" + G.length + ")"); Object.keys(gr).sort((a, b) => gr[b].n - gr[a].n).slice(0, 40).forEach(k => out.push("- " + gr[k].n + "× (dal " + gr[k].t + " s) " + k));
out.push("\n## Eventi"); (fin.eventi || []).forEach(e => out.push("- " + e.t + " s " + e.e));
out.push("\n## Note"); (fin.note || []).forEach(e => out.push("- " + e));
out.push("\n## Errori"); (fin.errori || []).forEach(e => out.push("- " + e));
fs.writeFileSync("D:/SG-asta-ripasso/fogli/tempi-" + run + ".md", out.join("\n")); console.log(out.join("\n").slice(0, 6000));
