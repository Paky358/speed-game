// riassume un .cpuprofile: il tempo per funzione (self) e per funzione con quello che chiama (totale), coi file e le righe
const fs = require("fs"), P = JSON.parse(fs.readFileSync(process.argv[2], "utf8")), N = +(process.argv[3] || 30);
const byId = {}; P.nodes.forEach(n => byId[n.id] = n);
const dt = {}; for (let i = 0; i < P.samples.length; i++) dt[P.samples[i]] = (dt[P.samples[i]] || 0) + (P.timeDeltas[i + 1] || 0);
const par = {}; P.nodes.forEach(n => (n.children || []).forEach(c => par[c] = n.id));
function nome(n) { const f = n.callFrame; return (f.functionName || "(anonima)") + " " + (f.url || "").split("/").pop().split("?")[0] + ":" + (f.lineNumber + 1); }
const self = {}, tot = {}; let T = 0;
P.nodes.forEach(n => { const t = dt[n.id] || 0; T += t; const k = nome(n); self[k] = (self[k] || 0) + t; const vis = {}; for (let x = n; x; x = byId[par[x.id]]) { const kk = nome(x); if (vis[kk]) continue; vis[kk] = 1; tot[kk] = (tot[kk] || 0) + t; } });
const ms = x => (x / 1000).toFixed(0) + " ms";
console.log("totale " + ms(T));
console.log("— proprio:"); Object.entries(self).sort((a, b) => b[1] - a[1]).slice(0, N).forEach(([k, v]) => console.log("  " + ms(v).padStart(9) + "  " + k));
console.log("— con quello che chiama:"); Object.entries(tot).sort((a, b) => b[1] - a[1]).slice(0, N).forEach(([k, v]) => console.log("  " + ms(v).padStart(9) + "  " + k));
