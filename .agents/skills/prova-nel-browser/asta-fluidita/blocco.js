// i blocchi più lunghi di un .cpuprofile (campioni di fila senza «idle») e dove va il tempo dentro ognuno
const fs = require("fs"), P = JSON.parse(fs.readFileSync(process.argv[2], "utf8")), QUANTI = +(process.argv[3] || 3), N = +(process.argv[4] || 18);
const byId = {}; P.nodes.forEach(n => byId[n.id] = n); const par = {}; P.nodes.forEach(n => (n.children || []).forEach(c => par[c] = n.id));
function nome(n) { const f = n.callFrame; return (f.functionName || "(anonima)") + " " + (f.url || "").split("/").pop().split("?")[0] + ":" + (f.lineNumber + 1); }
const S = P.samples, D = P.timeDeltas; let blocchi = [], i0 = null, t = 0, t0 = 0;
for (let i = 0; i < S.length; i++) { t += D[i] || 0; const idle = byId[S[i]].callFrame.functionName === "(idle)"; if (!idle && i0 === null) { i0 = i; t0 = t; } if (idle && i0 !== null) { blocchi.push({ a: i0, b: i, ms: (t - t0) / 1000, t0: t0 / 1000 }); i0 = null; } }
blocchi.sort((x, y) => y.ms - x.ms).slice(0, QUANTI).forEach(B => {
  const tot = {}; for (let i = B.a; i < B.b; i++) { const d = (D[i + 1] || 0) / 1000, vis = {}; for (let x = byId[S[i]]; x; x = byId[par[x.id]]) { const k = nome(x); if (vis[k]) continue; vis[k] = 1; tot[k] = (tot[k] || 0) + d; } }
  console.log("— blocco di " + B.ms.toFixed(0) + " ms a " + (B.t0 / 1000).toFixed(1) + " s dall'inizio del profilo");
  Object.entries(tot).sort((a, b) => b[1] - a[1]).slice(1, N).forEach(([k, v]) => console.log("   " + v.toFixed(0).padStart(6) + " ms  " + k));
});
