// 🧩 IL CRUCIRUOTA COME UN CRUCIVERBA VERO (28 nov 2026, il proprietario: «le parole si devono incastrare tra di loro…
// una lettera posizionata in un punto preciso fa indovinare anche altre parole»).
// Per ogni tema di data/ruota-speciali.js (SG_RUOTA_CRUCI) cerca lo schema migliore: le 4 parole in orizzontale e in
// verticale, tutte collegate, ognuna incrocia almeno un'altra, nessuna lettera che ne tocca un'altra per sbaglio (ogni fila
// di 2 o più lettere, in riga o in colonna, è una delle parole), dentro il tabellone del telefono (al massimo 12 di largo e
// 9 di alto). Negli incroci la stessa lettera (accenti compresi).
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\ruota-cruci\schemi.js [--scrivi] [--mostra]
//   --scrivi  rimette in data/ruota-speciali.js ogni tema con lo schema (campo s: [[x, y, "o"|"v"], …] come p; w, h)
//   --mostra  stampa tutti gli schemi (· = casella nera)
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../../../..");
const FILE = path.join(ROOT, "data/ruota-speciali.js");
const W_MAX = 12, H_MAX = 9;
global.window = {}; require(FILE);
const C = window.SG_RUOTA_CRUCI;
const args = process.argv.slice(2);

function perm(a) { if (a.length < 2) return [a]; const r = []; a.forEach((x, i) => perm(a.slice(0, i).concat(a.slice(i + 1))).forEach(p => r.push([x].concat(p)))); return r; }
function key(x, y) { return x + "," + y; }
// una griglia: celle { lettera, dir: { o, v } }
function puoi(G, w, x, y, d) {
  const dx = d === "o" ? 1 : 0, dy = d === "v" ? 1 : 0, n = w.length;
  let incroci = 0;
  const prima = G.get(key(x - dx, y - dy)), dopo = G.get(key(x + dx * n, y + dy * n));
  if (prima || dopo) return -1;
  for (let i = 0; i < n; i++) {
    const cx = x + dx * i, cy = y + dy * i, c = G.get(key(cx, cy));
    if (c) {
      if (c.l !== w[i] || c[d]) return -1;   // (lettera diversa, o già una parola nello stesso verso)
      incroci++;
    } else {   // casella nuova: ai lati (di traverso) niente lettere
      const a = G.get(key(cx + dy, cy + dx)), b = G.get(key(cx - dy, cy - dx));
      if (a || b) return -1;
    }
  }
  return incroci;
}
function metti(G, w, x, y, d) {
  const dx = d === "o" ? 1 : 0, dy = d === "v" ? 1 : 0, fatte = [];
  for (let i = 0; i < w.length; i++) {
    const k = key(x + dx * i, y + dy * i); let c = G.get(k);
    if (!c) { c = { l: w[i] }; G.set(k, c); fatte.push(k); }
    c[d] = 1;
  }
  return function togli() { for (let i = 0; i < w.length; i++) { const c = G.get(key(x + dx * i, y + dy * i)); if (c) delete c[d]; } fatte.forEach(k => G.delete(k)); };
}
function bbox(G) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; G.forEach((c, k) => { const [x, y] = k.split(",").map(Number); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }); return { x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }; }
// il controllo finale: ogni fila di 2+ lettere (riga o colonna) è esattamente una parola messa
function verifica(parole, pos) {
  const G = new Map();
  parole.forEach((w, i) => { const [x, y, d] = pos[i]; for (let j = 0; j < w.length; j++) { const k = key(x + (d === "o" ? j : 0), y + (d === "v" ? j : 0)); const c = G.get(k); if (c && c !== w[j]) return; G.set(k, w[j]); } });
  const b = bbox(G), trovate = [];
  for (const d of ["o", "v"]) {
    const A = d === "o" ? b.h : b.w, B = d === "o" ? b.w : b.h;
    for (let a = 0; a < A; a++) {
      let s = "", st = null;
      for (let q = 0; q <= B; q++) {
        const x = b.x0 + (d === "o" ? q : a), y = b.y0 + (d === "o" ? a : q), l = q < B ? G.get(key(x, y)) : null;
        if (l) { if (!s) st = [x, y]; s += l; }
        else { if (s.length >= 2) trovate.push(st[0] + "," + st[1] + "," + d + "," + s); s = ""; }
      }
    }
  }
  const attese = parole.map((w, i) => pos[i][0] + "," + pos[i][1] + "," + pos[i][2] + "," + w).sort();
  return JSON.stringify(trovate.sort()) === JSON.stringify(attese);
}
function cerca(parole) {
  let meglio = null;
  const n = parole.length;
  perm(parole.map((w, i) => i)).forEach(ord => {
    ["o", "v"].forEach(d0 => {
      const G = new Map(), pos = [];
      if (d0 === "v" && parole[ord[0]].length > H_MAX) return;
      const t0 = metti(G, parole[ord[0]], 0, 0, d0); pos[ord[0]] = [0, 0, d0];
      (function passo(k, incr) {
        if (k === n) {
          const b = bbox(G); if (b.w > W_MAX || b.h > H_MAX) return;
          const P = parole.map((w, i) => [pos[i][0] - b.x0, pos[i][1] - b.y0, pos[i][2]]);
          // ogni parola incrocia almeno un'altra
          const conta = parole.map(() => 0);
          parole.forEach((w, i) => parole.forEach((u, j) => { if (i < j && pos[i][2] !== pos[j][2]) { const [x, y, d] = P[i], [x2, y2] = P[j]; const ix = d === "o" ? [x2, y] : [x, y2]; const ii = d === "o" ? ix[0] - x : ix[1] - y, jj = d === "o" ? ix[1] - y2 : ix[0] - x2; if (ii >= 0 && ii < w.length && jj >= 0 && jj < u.length && w[ii] === u[jj]) { conta[i]++; conta[j]++; } } }));
          if (conta.some(c => !c)) return;
          if (!verifica(parole, P)) return;
          const no = P.filter(p => p[2] === "o").length;
          // il punteggio: più incroci, più piccolo, parole orizzontali e verticali mescolate, più largo che alto (il telefono)
          const sc = incr * 12 - b.w * b.h * 0.35 - Math.abs(no - n / 2) * 6 - Math.max(0, b.h - 7) * 6 - (b.w < b.h ? 4 : 0);
          if (!meglio || sc > meglio.sc) meglio = { sc, P, w: b.w, h: b.h, incr };
          return;
        }
        const i = ord[k], w = parole[i];
        // tutte le posizioni che incrociano una lettera già messa
        const prove = new Set();
        G.forEach((c, kk) => {
          const [cx, cy] = kk.split(",").map(Number);
          for (let j = 0; j < w.length; j++) if (w[j] === c.l) {
            if (!c.o && w.length <= W_MAX) prove.add((cx - j) + "," + cy + ",o");
            if (!c.v && w.length <= H_MAX) prove.add(cx + "," + (cy - j) + ",v");
          }
        });
        prove.forEach(p => {
          const [x, y, d] = p.split(","), X = +x, Y = +y;
          const nc = puoi(G, w, X, Y, d); if (nc < 1) return;
          const t = metti(G, w, X, Y, d); pos[i] = [X, Y, d];
          const b = bbox(G);
          if (b.w <= W_MAX && b.h <= H_MAX) passo(k + 1, incr + nc);
          t();
        });
      })(1, 0);
      t0();
    });
  });
  return meglio;
}
function disegna(parole, S) {
  const g = []; for (let y = 0; y < S.h; y++) g.push(Array(S.w).fill("·"));
  parole.forEach((w, i) => { const [x, y, d] = S.P[i]; for (let j = 0; j < w.length; j++) g[y + (d === "v" ? j : 0)][x + (d === "o" ? j : 0)] = w[j]; });
  return g.map(r => r.join(" ")).join("\n");
}
const fuori = [];
C.forEach((it, n) => {
  const S = cerca(it.p);
  if (!S) { fuori.push(it.c + ": " + it.p.join(", ")); return; }
  it.s = S.P; it.w = S.w; it.h = S.h; it._incr = S.incr;
  if (args.includes("--mostra")) console.log("\n#" + n + " " + it.c + " (" + S.w + "x" + S.h + ", incroci " + S.incr + ")\n" + disegna(it.p, S));
});
console.log("\nTemi: " + C.length + " · con lo schema: " + (C.length - fuori.length) + " · senza: " + fuori.length);
fuori.forEach(f => console.log("  ✗ " + f));
const ok = C.filter(x => x.s);
console.log("altezza: " + [...new Set(ok.map(x => x.h))].sort().join(",") + " · incroci: " + [...new Set(ok.map(x => x._incr))].sort().join(","));
if (args.includes("--scrivi")) {
  const testo = fs.readFileSync(FILE, "utf8");
  const a = testo.indexOf("window.SG_RUOTA_CRUCI = ["), b = testo.indexOf("];", a);
  const righe = C.filter(x => x.s).map(x => "  { c: " + JSON.stringify(x.c) + ", p: " + JSON.stringify(x.p) + ", w: " + x.w + ", h: " + x.h + ", s: " + JSON.stringify(x.s) + " }");
  fs.writeFileSync(FILE, testo.slice(0, a) + "window.SG_RUOTA_CRUCI = [\n" + righe.join(",\n") + "\n" + testo.slice(b));
  console.log("scritto: " + righe.length + " schemi in data/ruota-speciali.js");
}
