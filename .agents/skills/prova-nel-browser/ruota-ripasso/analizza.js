// legge foto/prima/<run>/<run>-diario.json e scrive fogli/tempi-<run>.md: durate delle scene, cosa fa ogni giocatore, guai, vibrazioni, lampeggi, note
const fs = require("fs"), path = require("path");
const run = process.argv[2], dir = "D:/SG-ruota-ripasso/foto/prima/" + run;
const L = JSON.parse(fs.readFileSync(path.join(dir, run + "-diario.json"), "utf8"));
const fine = L[L.length - 1], F = fine.fasi || [], out = [], tot = fine.totale;
const NOMI = { gira: "tocca a uno: girare (o comprare/risolvere)", girando: "la ruota gira", consonante: "scelta della consonante", vocale: "scelta della vocale", risolvi: "si scrive la soluzione", finemanche: "fine manche", express: "Express", sceltaexp: "Express sì o no", mistero: "Mistero", vgiro: "giro finale: la ruota", vlettera: "giro finale: lettera", vdecidi: "giro finale: risolvo?", fine: "classifica finale", lampo: "gioco veloce: lettere che escono", lampofine: "gioco veloce: soluzione", spiega: "finestra che spiega" };
function nome(f) { const p = f.split(":"); if (p[0] === "spiega") return "finestra che spiega (" + p.slice(1).join(" ") + ")"; if (p[0] === "lampo" || p[0] === "lampofine") return (NOMI[p[0]] || p[0]) + " [" + p[1] + (p[2] ? ", qualcuno scrive" : "") + "]"; return NOMI[p[0]] || p[0]; }
const righe = [];
for (let i = 0; i < F.length - 1; i++) righe.push({ t: F[i].t, f: F[i].f, m: F[i].m, tm: F[i].tm, dur: +(F[i + 1].t - F[i].t).toFixed(1), resta: F[i].resta });
out.push("# Tempi della partita " + run + " (dal primo momento di gioco alla classifica: " + Math.round(tot) + " s = " + (tot / 60).toFixed(1) + " min)\n");
// somme per scena
const S = {}; righe.forEach(r => { const k = nome(r.f); S[k] = S[k] || { n: 0, s: 0, max: 0, tempo: r.resta }; S[k].n++; S[k].s += r.dur; S[k].max = Math.max(S[k].max, r.dur); });
out.push("## Scene: quante volte e quanto durano\n| scena | volte | secondi in tutto | media | più lunga | tempo concesso online | % partita |\n|---|---|---|---|---|---|---|");
Object.keys(S).sort((a, b) => S[b].s - S[a].s).forEach(k => out.push("| " + k + " | " + S[k].n + " | " + Math.round(S[k].s) + " | " + (S[k].s / S[k].n).toFixed(1) + " | " + S[k].max.toFixed(1) + " | " + (S[k].tempo ? Math.round(S[k].tempo / 1000) + " s" : "—") + " | " + Math.round(100 * S[k].s / tot) + "% |"));
// per manche
const M = {}; righe.forEach(r => { M[r.m] = M[r.m] || { s: 0, tm: {} }; M[r.m].s += r.dur; M[r.m].tm[r.tm] = 1; });
out.push("\n## Per manche (giochi veloci prima compresi)\n| manche | tipo | secondi |\n|---|---|---|");
Object.keys(M).forEach(m => out.push("| " + m + " | " + Object.keys(M[m].tm).join("/") + " | " + Math.round(M[m].s) + " |"));
// attività
out.push("\n## Cosa fa ogni telefono (campioni ogni 0,25 s)\ngioca = tocca a lui (ruota, tastiera, tasti); prenota = gioco veloce, può premere; legge = finestra che spiega; lasò = può solo bloccare «La so!»; guarda = niente da fare\n| telefono | gioca | prenota | legge | lasò | guarda | % senza niente da fare | % che può solo guardare o «La so!» |\n|---|---|---|---|---|---|---|---|");
const att = fine.att || {};
Object.keys(att).forEach(n => {
  const s = { gioca: 0, prenota: 0, legge: 0, laso: 0, guarda: 0 }; Object.values(att[n]).forEach(x => Object.keys(s).forEach(k => s[k] += x[k] || 0));
  const t = Object.values(s).reduce((a, b) => a + b, 0) || 1;
  out.push("| " + n + " | " + Object.keys(s).map(k => Math.round(s[k] / 4) + " s").join(" | ") + " | " + Math.round(100 * s.guarda / t) + "% | " + Math.round(100 * (s.guarda + s.laso) / t) + "% |");
});
const p0 = Object.keys(att)[0];
if (p0) { out.push("\n### " + p0 + ", fase per fase (secondi)\n| fase | gioca | prenota | legge | lasò | guarda |\n|---|---|---|---|---|---|"); Object.keys(att[p0]).forEach(f => { const x = att[p0][f]; out.push("| " + f + " | " + ["gioca", "prenota", "legge", "laso", "guarda"].map(k => ((x[k] || 0) / 4).toFixed(1)).join(" | ") + " |"); }); }
// guai
const G = {}; (fine.guai || []).forEach(x => x.g.forEach(g => { const k = g.replace(/\(.*?\)|\d{3,}/g, "#"); (G[k] = G[k] || []).push(x.file); }));
out.push("\n## Guai visti nelle foto (" + (fine.guai || []).length + " foto con almeno uno)\n| guaio | foto | esempi |\n|---|---|---|");
Object.keys(G).sort((a, b) => G[b].length - G[a].length).forEach(k => out.push("| " + k.replace(/\|/g, "/") + " | " + G[k].length + " | " + G[k].slice(0, 3).join(", ") + " |"));
// vibrazioni
const V = {}; (fine.vib || []).forEach(v => { const k = (v.f || "?") + " " + v.p; V[k] = (V[k] || 0) + 1; });
out.push("\n## Vibrazioni (" + (fine.vib || []).length + " in tutto, su tutti i telefoni)\n" + Object.keys(V).sort((a, b) => V[b] - V[a]).map(k => "- " + k + ": " + V[k]).join("\n"));
let raff = 0; const byN = {}; (fine.vib || []).forEach(v => { (byN[v.n] = byN[v.n] || []).push(v.t); }); Object.values(byN).forEach(l => { for (let i = 2; i < l.length; i++) if (l[i] - l[i - 2] < 1) raff++; });
out.push("- raffiche (3 vibrazioni in meno di 1 s sullo stesso telefono): " + raff);
// lampeggi
out.push("\n## Schermo rifatto tutto insieme (più di 60 pezzi tolti in un colpo)\n" + (fine.flash || []).map(x => "- " + x.t + " s · " + x.n + " · fase " + x.f + " · " + x.nodi + " pezzi").join("\n"));
out.push("\n## Note\n" + (fine.note || []).map(s => "- " + s).join("\n") + "\n- errori della pagina: " + ((fine.errori || []).length ? fine.errori.join(" / ") : "nessuno"));
out.push("\n## Classifica\n" + (fine.classifica || []).map(r => "- " + r.nome + " " + r.punti).join("\n"));
out.push("\n## Linea delle scene\n| t (s) | manche | scena | durata |\n|---|---|---|---|");
righe.forEach(r => out.push("| " + r.t + " | " + r.m + " | " + nome(r.f) + " | " + r.dur + " |"));
fs.writeFileSync("D:/SG-ruota-ripasso/fogli/tempi-" + run + ".md", out.join("\n"));
console.log("scritto fogli/tempi-" + run + ".md · " + Math.round(tot) + " s · guai " + (fine.guai || []).length + " · vib " + (fine.vib || []).length);
