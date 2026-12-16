// i conti dei meme di Memata: quanti, categorie, riquadri, doppioni, e la simulazione delle ripetizioni (stessa pesca del gioco)
const fs = require("fs"); const s = fs.readFileSync(process.argv[2] + "/data/memata.js", "utf8"); const w = {}; new Function("window", s)(w); const L = w.SG_MEMATA;
const out = []; const p = x => out.push(x);
p("Meme: " + L.length);
const cat = {}; L.forEach(m => { const k = (m[6] && m[6].k) || "?"; cat[k] = (cat[k] || 0) + 1; }); p("Categorie: " + JSON.stringify(cat));
const rq = {}; L.forEach(m => { const n = m[4] ? m[4].length : 2; rq[n] = (rq[n] || 0) + 1; }); p("Riquadri per meme: " + JSON.stringify(rq));
p("Didascalia sopra: " + L.filter(m => m[6] && m[6].s).length);
const ids = {}, nomi = {}; L.forEach(m => { ids[m[0]] = (ids[m[0]] || 0) + 1; const n = m[5].toLowerCase().replace(/[^a-z0-9]/g, ""); (nomi[n] = nomi[n] || []).push(m[0]); });
p("Id doppi: " + Object.keys(ids).filter(k => ids[k] > 1).join(", "));
p("Nomi doppi (stesso nome, foto diverse): " + Object.keys(nomi).filter(k => nomi[k].length > 1).map(k => k + "=" + nomi[k].join("/")).join(" · "));
const piccoli = L.filter(m => Math.min(m[2], m[3]) < 300).map(m => m[0] + " " + m[2] + "x" + m[3]); p("Immagini piccole (<300 px): " + piccoli.length + " " + piccoli.slice(0, 10).join(", "));
const alti = L.filter(m => m[3] / m[2] > 1.6).map(m => m[0] + " " + m[5]); p("Meme molto alti (alt/larg > 1,6): " + alti.length + " · es. " + alti.slice(0, 6).join(" · "));
const tanti = L.filter(m => m[4] && m[4].length >= 6).map(m => m[0] + "(" + m[4].length + ") " + m[5]); p("Meme con 6+ riquadri: " + tanti.length + " · " + tanti.slice(0, 8).join(" · "));
// riquadri minuscoli (meno di 6% della larghezza in altezza): scritte piccole per forza
const mini = L.filter(m => m[4] && m[4].some(q => q[3] < 50 || q[2] < 120)).map(m => m[0] + " " + m[5]); p("Meme con almeno un riquadro minuscolo (alto <5% o largo <12%): " + mini.length + " · es. " + mini.slice(0, 8).join(" · "));
// nomi di marchi o giochi nei nomi (i nomi non si vedono nel gioco: viaggia solo l'id)
const marchi = L.filter(m => /uno |pokemon|pokémon|spongebob|mario|minecraft|fortnite|among us|disney|marvel|simpsons|star wars|harry potter|lego|nike|apple|iphone|mcdonald|coca|pepsi|netflix|tiktok|instagram|facebook|twitter|whatsapp|google|windows|playstation|xbox|nintendo/i.test(m[5])).map(m => m[5]);
p("Nomi interni con marchi o personaggi protetti (NON si vedono nel gioco; l'immagine sì): " + marchi.length + " · es. " + marchi.slice(0, 15).join(" · "));
// la simulazione: stessa pesca del gioco (peso famoso, memoria 70%, categoria a sorte con peso radice, mai la stessa di fila)
function sim(N, partite, giri, cambi, cambiOspite) {
  const conti = {}; L.forEach(m => { const k = m[6] && m[6].k; if (k) conti[k] = (conti[k] || 0) + 1; });
  const pool = Object.keys(conti).filter(k => conti[k] >= 8);
  const ricorda = Math.min(1500, Math.floor(L.length * 0.7));
  const mem = {}; const getMem = h => mem[h] = mem[h] || [];
  let primaRip = null, rip = 0, tot = 0, ripCat = 0;
  const visti = new Set();
  for (let g = 0; g < partite; g++) {
    const host = cambiOspite ? "h" + (g % 3) : "h0"; let usciti = getMem(host); const inP = {};
    // amici: le viste degli altri due (600 a testa) se cambia l'ospite
    const amici = new Set(); if (cambiOspite) ["h0", "h1", "h2"].filter(x => x !== host).forEach(x => getMem(x).slice(0, 600).forEach(i => amici.add(i)));
    function pesca(cond, tutti, am) {
      const c = []; let t = 0;
      L.forEach((m, i) => { if (inP[m[0]]) return; if (!tutti && usciti.indexOf(m[0]) >= 0) return; if (cond && !cond(m, i)) return; if (!tutti && !am && amici.size && amici.has(m[0])) return; const wt = Math.pow(1 + i / 150, -1.6); c.push([m, wt]); t += wt; });
      if (!c.length) { if (!tutti && !am && amici.size) return pesca(cond, tutti, true); if (cond || tutti) return null; usciti.length = 0; return pesca(cond, true); }
      let r = Math.random() * t; for (const x of c) { r -= x[1]; if (r <= 0) return x[0]; } return c[c.length - 1][0];
    }
    let catP = null;
    for (let gi = 1; gi <= giri; gi++) {
      const altre = pool.filter(k => k !== catP); let tt = 0; altre.forEach(k => tt += Math.sqrt(conti[k])); let r = Math.random() * tt; for (const k of altre) { r -= Math.sqrt(conti[k]); if (r <= 0) { catP = k; break; } }
      const nc = m => (m[6] && m[6].k) === catP;
      const quanti = gi === giri ? 1 : N + (gi === 1 ? cambi : 0);
      for (let q = 0; q < quanti; q++) {
        let m = gi === giri ? (pesca((x, i) => nc(x) && i < 250) || pesca(nc, true) || pesca(null)) : (pesca(nc) || pesca(nc, true) || pesca(null));
        const daTutti = usciti.indexOf(m[0]) >= 0;
        inP[m[0]] = 1; usciti = usciti.filter(x => x !== m[0]); usciti.unshift(m[0]); if (usciti.length > ricorda) usciti.length = ricorda; mem[host] = usciti;
        tot++; if (visti.has(m[0])) { rip++; if (daTutti) ripCat++; if (primaRip == null) primaRip = g + 1; } visti.add(m[0]);
      }
    }
  }
  return { primaRip, rip, tot, ripCat };
}
for (const [N, cambi, cambia] of [[3, 2, false], [5, 3, false], [8, 4, false], [5, 3, true]]) {
  const r = [10, 30, 60].map(P => { let a = 0, b = 0, pr = 0; for (let k = 0; k < 20; k++) { const x = sim(N, P, 3, cambi, cambia); a += x.rip; b += x.tot; pr += x.primaRip || P + 1; } return P + " partite: " + (100 * a / b).toFixed(1) + "% meme già visti nel gruppo (primo già visto in media alla partita " + (pr / 20).toFixed(1) + ")"; });
  p("Simulazione in " + N + (cambia ? " con l'ospite che cambia (3 telefoni a giro)" : " con lo stesso ospite") + ", 3 round, " + cambi + " cambi di meme: " + r.join(" · "));
}
console.log(out.join("\n"));
