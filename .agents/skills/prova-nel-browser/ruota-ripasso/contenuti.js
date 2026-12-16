// Conti e controlli sui contenuti della Ruota (sola lettura). Uso: node contenuti.js  -> scrive fogli/contenuti.json
const fs = require("fs"), C = require("./carica.js");
const OUT = "D:/SG-ruota-ripasso/fogli/";
const ACC = { "À": "A", "È": "E", "É": "E", "Ì": "I", "Ò": "O", "Ù": "U" };
const base = ch => ACC[ch] || ch;
const solo = t => String(t || "").toUpperCase().split("").map(base).filter(c => /[A-Z]/.test(c)).join("");
const COL = 12, RIGHE = 4;
function righe(frase) { const out = []; let riga = ""; frase.split(" ").forEach(w => { if (!riga) riga = w; else if ((riga + " " + w).length <= COL) riga += " " + w; else { out.push(riga); riga = w; } }); if (riga) out.push(riga); return out; }
const corta = x => { const s = solo(x.f); return s.length >= 8 && s.length <= 13 && String(x.f).split(" ").length <= 3 && !/[JKWXY]/.test(s); };
const media = x => { if (x._m !== undefined) return x._m; return (x._m = media0(x)); };
const media0 = x => { const n = solo(x.f).length; return n >= 10 && n <= 20; };
const lampoOk = x => !!x.l || media(x);
const solo0 = solo;
const TEMI = { animali: ["Animali"], musica: ["Canzoni italiane"], feste: ["Feste e tradizioni"], libri: ["Libri e romanzi"] };

const W = C.vmFrasi();
let F = [];
["ruota-frasi.js", "ruota-nuove-a.js", "ruota-nuove-b.js", "ruota-nuove-c.js"].forEach(f => F = F.concat(C.frasiDa(f)));
const TEMPO = W.SG_RUOTA_TEMPO, MONDO = W.SG_RUOTA_MONDO, CRUCI = W.SG_RUOTA_CRUCI;
const rTempo = C.righeSpeciali("ruota-speciali.js", "SG_RUOTA_TEMPO"), rMondo = C.righeSpeciali("ruota-speciali.js", "SG_RUOTA_MONDO"), rCruci = C.righeSpeciali("ruota-speciali.js", "SG_RUOTA_CRUCI");
// come frasi() del gioco: aggiunge le frasi del tempo come categoria ANNO x, gruppo "tempo"
const TUTTE = F.map(x => ({ ...x, g: undefined })).concat(TEMPO.map((x, i) => ({ c: "ANNO " + Math.abs(x.anno) + (x.anno < 0 ? " A.C." : ""), f: x.f, l: 0, g: "tempo", file: "ruota-speciali.js", riga: rTempo[i] })));
const R = {};
R.tot = F.length; R.totConTempo = TUTTE.length;
R.perFile = {}; F.forEach(x => R.perFile[x.file] = (R.perFile[x.file] || 0) + 1);
const cat = {}; F.forEach(x => { const o = cat[x.c] = cat[x.c] || { tot: 0, l: 0, lampo: 0, manche: 0 }; o.tot++; if (x.l) o.l++; if (lampoOk(x)) o.lampo++; if (!x.l) o.manche++; });
R.categorie = Object.entries(cat).map(([c, o]) => ({ c, ...o })).sort((a, b) => b.tot - a.tot);
R.nCategorie = R.categorie.length;
R.l1 = F.filter(x => x.l).length; R.lampoConTempo = TUTTE.filter(lampoOk).length; R.lampoTempo = TUTTE.filter(x => x.g === 'tempo' && lampoOk(x)).length; R.lampoMediaNonL1 = F.filter(x => !x.l && media(x)).length; R.corteTotale = TUTTE.filter(corta).length; R.lampo = F.filter(lampoOk).length; R.manche = TUTTE.filter(x => !x.l).length; R.mancheSoloTempoEscluso = F.filter(x => !x.l).length;
R.lampoSolo = F.filter(x => lampoOk(x) && x.l && !media(x)).length; R.lampoMediaNonL = F.filter(x => !x.l && media(x)).length;
R.corte = F.filter(corta).length;
R.temi = {}; Object.entries(TEMI).forEach(([k, cs]) => R.temi[k] = { tot: F.filter(x => cs.includes(x.c)).length, lampo: F.filter(x => cs.includes(x.c) && lampoOk(x)).length, l1: F.filter(x => cs.includes(x.c) && x.l).length, mancheOk: F.filter(x => cs.includes(x.c) && !x.l).length });
R.speciali = { tempo: TEMPO.length, mondo: MONDO.length, cruci: CRUCI.length, paesiMondo: new Set(MONDO.map(x => x.paese)).size, temiCruci: new Set(CRUCI.map(x => x.c)).size };

// ---- quante partite (simulazione sul modello del gioco) ----
// mazzi: manche (non l), lampo (lampoOk), temi, mondo, cruci. Pool condiviso per indice (P.usate), memoria delle viste condivisa.
function sim(seed) {
  let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const seen = new Set(), seenSp = new Set(); const rip = { manche: null, lampo: null, animali: null, musica: null, feste: null, libri: null, mondo: null, cruci: null, tutte: null };
  const mark = (k, g) => { if (rip[k] == null) rip[k] = g; };
  for (let g = 1; g <= 320; g++) {
    const usate = new Set(), catU = new Set();
    function pesca(filtro, k) {
      const ok = (x, i) => !usate.has(i) && (!filtro || filtro(x));
      let cand = []; TUTTE.forEach((x, i) => { if (ok(x, i) && !seen.has(i) && !catU.has(x.g || x.c)) cand.push(i); });
      if (!cand.length) TUTTE.forEach((x, i) => { if (ok(x, i) && !seen.has(i)) cand.push(i); });
      if (!cand.length) { mark(k, g); TUTTE.forEach((x, i) => { if (ok(x, i)) cand.push(i); }); }
      const i = cand[Math.floor(rnd() * cand.length)]; usate.add(i); catU.add(TUTTE[i].g || TUTTE[i].c); seen.add(i); return i;
    }
    const sp = (k, lista) => { let c = []; lista.forEach((_, i) => { if (!seenSp.has(k + i)) c.push(i); }); if (!c.length) { mark(k, g); c = lista.map((_, i) => i); } const i = c[Math.floor(rnd() * c.length)]; seenSp.add(k + i); };
    // scaletta: 3 dei 5 temi in ordine sparso
    const sc = ["mondo", "animali", "musica", "feste", "libri"].sort(() => rnd() - 0.5).slice(0, 3);
    pesca(lampoOk, "lampo"); // lampo prima della manche 1
    pesca(x => !x.l, "manche");   // manche 1
    sc.forEach((t, m) => {
      if (t === "mondo") sp("mondo", MONDO); else pesca(x => lampoOk(x) && TEMI[t].includes(x.c), t);
      pesca(lampoOk, "lampo");
      if (m === 0) pesca(x => !x.l, "manche"); // manche 2
      if (m === 1) sp("cruci", CRUCI);       // manche 3 cruci
      if (m === 2) pesca(x => !x.l, "manche"); // manche 4
    });
    if (Object.values(rip).every((v, i) => v != null || Object.keys(rip)[i] === "tutte")) break;
  }
  rip.tutte = Math.min(...Object.entries(rip).filter(([k]) => k !== "tutte").map(([, v]) => v == null ? 999 : v));
  return rip;
}
const risult = []; for (let k = 0; k < 6; k++) risult.push(sim(12345 + k * 7919));
const med = a => { a = a.filter(v => v != null).sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : null; };
R.simulazione = {}; Object.keys(risult[0]).forEach(k => R.simulazione[k] = { mediana: med(risult.map(r => r[k])), min: Math.min(...risult.map(r => r[k] == null ? 999 : r[k])), n: risult.filter(r => r[k] != null).length });
// stime semplici
R.stime = { mancheDeck: R.manche, lampoDeck: R.lampo, mancheUnione: TUTTE.filter(x => !x.l || lampoOk(x)).length, perPartita: { manche: 3, lampo: 4, tema: 0.6, mondo: 0.6, cruci: 1 } };
const stimaPart = {};
stimaPart.manche = Math.floor(R.manche / 3); stimaPart.lampo = Math.floor(R.lampo / 4);
stimaPart.unione_7 = Math.floor(R.stime.mancheUnione / 7);
Object.keys(TEMI).forEach(k => stimaPart[k] = Math.floor(R.temi[k].lampo / (0.6 + 0.0)) ); // un tema esce 3 volte su 5 per partita: 0,6 frasi tema a partita (più le lampo normali)
stimaPart.mondo = Math.floor(MONDO.length / 0.6); stimaPart.cruci = CRUCI.length;
R.stimaPartite = stimaPart;

// ---- controlli ----
const piu12 = [], no4 = [], corteSotto9 = [], usoRighe = { 1: 0, 2: 0, 3: 0, 4: 0, ">4": 0 }, usoRigheLampo = { 1: 0, 2: 0, 3: 0, 4: 0, ">4": 0 }, grandi4 = [];
TUTTE.forEach(x => {
  const w = x.f.split(" "); const lung = w.map(p => solo(p).length);
  const maxp = Math.max(...w.map(p => p.length));
  if (maxp > 12) piu12.push({ ...x, parola: w.find(p => p.length === maxp) });
  const rr = righe(x.f); const n = rr.length; x.nr = n; usoRighe[n > 4 ? ">4" : n]++; if (lampoOk(x)) usoRigheLampo[n > 4 ? ">4" : n]++;
  if (n > 4 || rr.some(r => r.length > 12)) no4.push({ ...x, righe: rr });
  if (solo(x.f).length < 9) corteSotto9.push(x);
  if (n === 4 && rr.every(r => r.length >= 9)) grandi4.push(x);
});
R.piu12 = piu12.map(strip); R.no4 = no4.map(strip); R.sotto9 = corteSotto9.map(strip); R.usoRighe = usoRighe; R.usoRigheLampo = usoRigheLampo;
R.nGrandi4Piene = grandi4.length;
// righe piene: righe con >=10 caselle usate
R.frasi3o4Piene = TUTTE.filter(x => { const rr = righe(x.f); return rr.length >= 3 && rr.filter(r => r.length >= 9).length >= 3; }).length;
function strip(x) { return { c: x.c, f: x.f, file: x.file, riga: x.riga, ...(x.parola ? { parola: x.parola } : {}), ...(x.righe ? { righe: x.righe } : {}) }; }

// caratteri
const caratteri = {}; TUTTE.forEach(x => x.f.split("").forEach(ch => { if (!/[A-Z ]/.test(ch)) caratteri[ch] = (caratteri[ch] || 0) + 1; }));
R.caratteriNonAZ = caratteri;
const sosp = [];
TUTTE.forEach(x => {
  const m = [];
  if (/[’‘`´]/.test(x.f)) m.push("apostrofo diverso");
  if (/[“”«»"]/.test(x.f)) m.push("virgolette");
  if (/  /.test(x.f)) m.push("doppio spazio");
  if (/^\s|\s$/.test(x.f)) m.push("spazio a inizio/fine");
  if (/[a-zàèéìòù]/.test(x.f)) m.push("minuscole");
  if (/[A-Z]'(?:\s|$)/.test(x.f) && /[EAOIU]'(\s|$)/.test(x.f)) m.push("accento scritto con apostrofo (E')");
  if (/[^A-ZÀÈÉÌÒÙ' ]/.test(x.f)) m.push("segni: " + [...new Set(x.f.replace(/[A-ZÀÈÉÌÒÙ' ]/g, "").split(""))].join(""));
  if (/(^|\s)'|'(\s|$)/.test(x.f)) m.push("apostrofo isolato");
  if (/Ò|À|Ù|Ì/.test("")) {}
  // accento sbagliato: É dove ci vuole È (es. È/É) o parole che finiscono per vocale accentata sbagliata
  if (/(^| )(PERCHE|CAFFE|CITTA|PIU|GIA|COSI|PERO|PUO|NE|CIO|SARA|FARA|ANDRA|VERRA|DARA|STARA|DIRA|AVRA|SARO|FARO|TV)( |$)/.test(x.f)) { const mm = x.f.match(/(^| )(PERCHE|CAFFE|CITTA|PIU|GIA|COSI|PERO|PUO|CIO|SARA|FARA|ANDRA|VERRA|DARA|STARA|DIRA|AVRA|SARO|FARO)( |$)/); if (mm) m.push("accento mancante? " + mm[2]); }
  if (/(PERCHÈ|PERCHE')/.test(x.f)) m.push("PERCHÈ (giusto PERCHÉ)");
  if (/\b(CAFFÉ|CITTÁ|PIÚ|COSÍ)\b/.test(x.f)) m.push("accento grave/acuto sbagliato");
  if (m.length) sosp.push({ ...strip(x), problemi: m });
});
R.caratteriSospetti = sosp;
// ---- doppioni ----
const chiave = f => solo(f);
const per = {}; TUTTE.forEach(x => { (per[chiave(x.f)] = per[chiave(x.f)] || []).push(x); });
R.doppioniEsatti = Object.values(per).filter(a => a.length > 1).map(a => a.map(strip));
// quasi doppioni: Jaccard su parole + lev
const par = TUTTE.map(x => new Set(x.f.split(/[ ']/).filter(w => w.length > 2)));
function lev(a, b) { const m = a.length, n = b.length; if (Math.abs(m - n) > 6) return 99; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
const quasi = [];
for (let i = 0; i < TUTTE.length; i++) for (let j = i + 1; j < TUTTE.length; j++) {
  if (chiave(TUTTE[i].f) === chiave(TUTTE[j].f)) continue;
  const A = par[i], B = par[j]; if (!A.size || !B.size) continue;
  let inter = 0; A.forEach(w => { if (B.has(w)) inter++; });
  const jac = inter / (A.size + B.size - inter);
  if (jac >= 0.6) { const l = lev(chiave(TUTTE[i].f), chiave(TUTTE[j].f)); quasi.push({ a: strip(TUTTE[i]), b: strip(TUTTE[j]), jaccard: +jac.toFixed(2), lev: l, lampoManche: (lampoOk(TUTTE[i]) !== lampoOk(TUTTE[j])) }); }
  else { const A2 = chiave(TUTTE[i].f), B2 = chiave(TUTTE[j].f); if (jac >= 0.3 && Math.abs(A2.length - B2.length) <= 4 && A2.length > 12) { const l = lev(A2, B2); if (l <= 3) quasi.push({ a: strip(TUTTE[i]), b: strip(TUTTE[j]), jaccard: +jac.toFixed(2), lev: l }); } }
}
R.quasiDoppioni = quasi;
// stessa frase in categorie diverse (esatti) e frasi del tempo/mondo uguali alle altre
R.mondoTempoVsFrasi = [];
const setF = new Map(F.map(x => [chiave(x.f), x]));
TEMPO.forEach((x, i) => { const o = setF.get(chiave(x.f)); if (o) R.mondoTempoVsFrasi.push({ tipo: "tempo", f: x.f, riga: rTempo[i], altra: strip(o) }); });
MONDO.forEach((x, i) => { const o = setF.get(chiave(x.f)); if (o) R.mondoTempoVsFrasi.push({ tipo: "mondo", f: x.f, riga: rMondo[i], altra: strip(o) }); });
// mondo: parole doppie, paesi
const pm = {}; MONDO.forEach((x, i) => (pm[x.parola.toUpperCase()] = pm[x.parola.toUpperCase()] || []).push({ paese: x.paese, parola: x.parola, f: x.f, riga: rMondo[i] }));
R.mondoParoleDoppie = Object.values(pm).filter(a => a.length > 1);
const fm = {}; MONDO.forEach((x, i) => (fm[chiave(x.f)] = fm[chiave(x.f)] || []).push({ paese: x.paese, parola: x.parola, f: x.f, riga: rMondo[i] }));
R.mondoFrasiDoppie = Object.values(fm).filter(a => a.length > 1);
const pt = {}; TEMPO.forEach((x, i) => (pt[chiave(x.f)] = pt[chiave(x.f)] || []).push({ anno: x.anno, f: x.f, riga: rTempo[i] }));
R.tempoDoppie = Object.values(pt).filter(a => a.length > 1);
R.mondoPiu12 = MONDO.filter(x => x.f.split(" ").some(w => w.length > 12)).map(x => x.f);
R.mondoNo4 = MONDO.filter(x => righe(x.f.toUpperCase()).length > 4).map(x => x.f);
R.tempoPiu12 = TEMPO.filter(x => x.f.split(" ").some(w => w.length > 12)).map(x => x.f);
R.tempoNo4 = TEMPO.filter(x => righe(x.f.toUpperCase()).length > 4).map(x => x.f);
R.mondoParolaLunga = MONDO.filter(x => x.parola.length > 12).map(x => x.parola);
R.mondoPaesi = {}; MONDO.forEach(x => R.mondoPaesi[x.paese] = (R.mondoPaesi[x.paese] || 0) + 1);
// cruci
const cruciProb = [], paroleSch = {}, temiC = {}, cruciPiccoli = [];
CRUCI.forEach((it, i) => {
  (temiC[it.c] = temiC[it.c] || []).push(rCruci[i]);
  const p = []; if (it.p.length !== it.s.length) p.push("parole e posizioni diverse"); if (it.p.length !== 4) p.push("parole: " + it.p.length);
  // griglia coerente
  const g = Array.from({ length: it.h }, () => Array(it.w).fill("#")); let err = false;
  it.p.forEach((w, k) => { const s = it.s[k]; w = w.toUpperCase(); for (let j = 0; j < w.length; j++) { const y = s[1] + (s[2] === "v" ? j : 0), x = s[0] + (s[2] === "o" ? j : 0); if (y >= it.h || x >= it.w) { err = true; p.push("fuori griglia: " + w); break; } if (g[y][x] !== "#" && g[y][x] !== w[j]) { err = true; p.push("incrocio sbagliato: " + w); break; } g[y][x] = w[j]; } });
  const incroci = it.p.reduce((n, w, k) => n, 0);
  let nInc = 0; const cnt = {}; it.p.forEach((w, k) => { const s = it.s[k]; for (let j = 0; j < w.length; j++) { const y = s[1] + (s[2] === "v" ? j : 0), x = s[0] + (s[2] === "o" ? j : 0); cnt[y + "," + x] = (cnt[y + "," + x] || 0) + 1; } }); nInc = Object.values(cnt).filter(v => v > 1).length;
  if (nInc === 0) p.push("nessun incrocio");
  if (it.w > 12) p.push("larghezza " + it.w + " > 12");
  if (it.h > 9) p.push("altezza " + it.h + " > 9");
  it.p.forEach(w => { (paroleSch[w.toUpperCase()] = paroleSch[w.toUpperCase()] || []).push({ tema: it.c, riga: rCruci[i] }); if (/[^A-ZÀ-Ù]/i.test(w)) p.push("carattere strano in " + w); });
  it.nInc = nInc;
  if (p.length) cruciProb.push({ riga: rCruci[i], c: it.c, p: it.p, problemi: p });
});
R.cruciProblemi = cruciProb;
R.cruciIncroci = CRUCI.reduce((o, it) => { o[it.nInc] = (o[it.nInc] || 0) + 1; return o; }, {});
R.cruciParoleDoppie = Object.entries(paroleSch).filter(([, a]) => a.length > 1).map(([w, a]) => ({ parola: w, in: a }));
R.cruciTemiDoppi = Object.entries(temiC).filter(([, a]) => a.length > 1).map(([c, a]) => ({ tema: c, righe: a }));
R.cruciParoleTotali = Object.keys(paroleSch).length; R.cruciParoleLunghezze = (() => { const o = {}; CRUCI.forEach(it => it.p.forEach(w => o[w.length] = (o[w.length] || 0) + 1)); return o; })();
// parole del cruci uguali ad un'altra frase del Mondo? (indizio: parola del mondo uguale a una cruci)
// ---- marchi / giochi / TV (lista da rivedere a mano) ----
const MARCHI = /\b(MONOPOLY|RISIKO|CLUEDO|SCARABEO|TABOO|PICTIONARY|CODENAMES|UNO|JENGA|TRIVIAL|CATAN|LEGO|BARBIE|PLAYMOBIL|COCA|PEPSI|FANTA|NUTELLA|KINDER|BARILLA|FERRERO|MULINO BIANCO|NETFLIX|AMAZON|GOOGLE|FACEBOOK|INSTAGRAM|TIKTOK|WHATSAPP|YOUTUBE|SPOTIFY|APPLE|IPHONE|SAMSUNG|FIAT|FERRARI|LAMBORGHINI|VESPA|NIKE|ADIDAS|GUCCI|PRADA|ARMANI|DISNEY|PIXAR|NINTENDO|MARIO|POKEMON|PLAYSTATION|XBOX|FORTNITE|MINECRAFT|STAR WARS|HARRY POTTER|SANREMO|AMICI|X FACTOR|MASTERCHEF|GRANDE FRATELLO|ISOLA DEI FAMOSI|TERESA|MEDIASET|RAI|STRISCIA|LOTTO|SUPERENALOTTO|RUOTA DELLA FORTUNA|CHI VUOL ESSERE|MILIONARIO|AFFARI TUOI|CARRAMBA|MAGLIANA|PAPERINO|TOPOLINO|PAPERON|PINOCCHIO|ASTERIX|SIMPSON|SPONGEBOB|NUTELLA|AUDI|BMW|MERCEDES|ZARA|IKEA|DECATHLON|ENEL|TIM|VODAFONE|BIALETTI|MOKA|PANDORO|SAMSUNG|WINDOWS|MICROSOFT|ANDROID|POSTE|ESSELUNGA|CONAD|COOP|LIDL|EUROSPIN|TRENITALIA|ITALO|ALITALIA|RYANAIR|AIRBNB|BOOKING|UBER|GLOVO|DELIVEROO|TINDER|PAYPAL|ROLEX|SWATCH|NESCAFÉ|NESCAFE|LAVAZZA|ILLY|NUTELLA|OREO|PRINGLES|DORITOS|HARIBO|MENTOS|TIC TAC|BACI PERUGINA|PERUGINA|ROCHER|RAFFAELLO|CHEERIOS|SMARTIES|M&M|SNICKERS|MARS|TWIX|BOUNTY|DUPLO|ORO SAIWA|SAIWA|PAN DI STELLE|TIRAMISÙ|MACCHINA FOTOGRAFICA|GAME BOY|TAMAGOTCHI|FURBY|CUBO DI RUBIK|RUBIK|TETRIS|PAC-MAN|PACMAN|SUPER MARIO|ZELDA|SONIC|FIFA|DUOLINGO|ALEXA|SIRI|ZOOM|SKYPE|TWITTER|LINKEDIN|TELEGRAM|SNAPCHAT|PINTEREST|WIKIPEDIA|BLABLACAR|LOUIS VUITTON|CHANEL|DIOR|VERSACE|DOLCE|GABBANA|BENETTON|DIESEL|LEVI'S|LEVIS|CONVERSE|REEBOK|PUMA|FILA|KAPPA|DUCATI|MASERATI|ALFA ROMEO|LANCIA|PEUGEOT|RENAULT|TOYOTA|FORD|TESLA)\b/;
const marchi = []; TUTTE.forEach(x => { const m = (x.f.toUpperCase().match(MARCHI) || x.c.toUpperCase().match(MARCHI)); if (m) marchi.push({ ...strip(x), trovato: m[0] }); });
R.marchiCandidati = marchi;
// categorie con "TV" "Programmi" ecc.
R.categorieTV = R.categorie.filter(o => /TV|televis|film|serie|cartoni|giochi|brand|marchi|programmi/i.test(o.c)).map(o => o.c);
fs.writeFileSync(OUT + "contenuti.json", JSON.stringify(R, null, 1));
// elenco completo per la lettura
fs.writeFileSync(OUT + "elenco-frasi.txt", TUTTE.map((x, i) => `${x.file.replace("ruota-", "").replace(".js", "")}:${x.riga}\t${x.c}\t${x.l ? "L " : ""}${x.f}`).join("\n"));
console.log(JSON.stringify({ tot: R.tot, cat: R.nCategorie, l1: R.l1, lampo: R.lampo, manche: R.manche, corte: R.corte, temi: R.temi, speciali: R.speciali, sim: R.simulazione, stima: R.stimaPartite, piu12: R.piu12.length, no4: R.no4.length, sotto9: R.sotto9.length, usoRighe: R.usoRighe, usoRigheLampo: R.usoRigheLampo, doppi: R.doppioniEsatti.length, quasi: R.quasiDoppioni.length, sosp: R.caratteriSospetti.length, marchi: R.marchiCandidati.length, cruciProb: R.cruciProblemi.length, caratteri: R.caratteriNonAZ }, null, 1));
