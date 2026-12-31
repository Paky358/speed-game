// 🏅👤 I RECORD FATTI DA OSPITE (31 dic 2026): js/nube.js vero con un Firebase FINTO e un orologio finto (niente account veri).
//   node .agents/skills/prova-nel-browser/classifica/prova-albo-ospite.js js/nube.js
// ao1 salva il profilo subito: record di sempre e della settimana nella scheda, la copia nel profilo, l'ospite sparisce, niente in attesa
// ao2 il giorno dopo (stessa settimana): tutti e due   ao3 la settimana dopo: solo quello di sempre
// ao4 senza rete quando salva: resta in attesa e parte da solo alla prossima apertura; ao5 se intanto ne ha fatto uno più alto, quello resta
// ao6 dati vecchi (ospite senza record): niente scritto, nessun errore   ao7 entra in un profilo che c'era già: il record dell'ospite non passa
"use strict";
const fs = require("fs"), SRC = fs.readFileSync(process.argv[2] || "js/nube.js", "utf8"); let errori = 0;
const ok = (c, m) => { console.log((c ? "  OK  " : "  NO  ") + m); if (!c) errori++; }, dorme = ms => new Promise(r => setTimeout(r, ms));
const G = 864e5, T0 = Date.UTC(2026, 11, 31, 20, 0), FINE = Date.UTC(2027, 0, 3, 23, 0);   // (giovedì sera; la settimana finisce domenica a mezzanotte, ora di Roma)
function telefono(M, D) {   // M = la memoria del telefono, D = { ora, docs, scritte, giu }
  const FV = { increment: n => ({ __inc: n }), serverTimestamp: () => ({ __ts: 1 }) };
  const metti = (o, p, v) => { const a = p.split("."); a.slice(0, -1).forEach(k => { o = o[k] = o[k] || {}; }); o[a[a.length - 1]] = v; };
  const ref = p => ({ path: p, get: () => Promise.resolve({ exists: !!D.docs[p], data: () => JSON.parse(JSON.stringify(D.docs[p])) }),
    set: (d, o) => { if (D.giu && /^pubblici/.test(p)) return Promise.reject(new Error("unavailable")); D.scritte.push([p, d]); D.docs[p] = o ? Object.assign(D.docs[p] || {}, d) : JSON.parse(JSON.stringify(d)); return Promise.resolve(); },
    update: d => { D.docs[p] = D.docs[p] || {}; Object.keys(d).forEach(k => metti(D.docs[p], k, d[k])); return Promise.resolve(); } });
  let cb = null; const auth = { currentUser: null, onAuthStateChanged(f) { cb = f; setTimeout(() => f(D.user || null)); }, createUserWithEmailAndPassword(e) { D.user = { uid: "U1", email: e }; setTimeout(() => cb(D.user)); return Promise.resolve({ user: D.user }); }, signInWithEmailAndPassword(e) { D.user = { uid: "U9", email: e }; setTimeout(() => cb(D.user)); return Promise.resolve({ user: D.user }); } };
  const firebase = { initializeApp() {}, auth: Object.assign(() => auth, { EmailAuthProvider: {} }), firestore: Object.assign(() => ({ collection: c => ({ doc: id => ref(c + "/" + id) }) }), { FieldValue: FV }) };
  const ls = { getItem: k => (k in M ? M[k] : null), setItem: (k, v) => { M[k] = String(v); }, removeItem: k => { delete M[k]; } };
  const window = { addEventListener() {}, firebase }, Dt = class extends Date { static now() { return D.ora; } };
  const rete = () => Promise.resolve({ ok: true, headers: { get: () => new Date(D.ora).toUTCString() } });
  new Function("window", "firebase", "localStorage", "sessionStorage", "SGNube", "Date", "fetch", "with_", "var SGNube;" + SRC.replace(/window\.SGNube = \{/, "SGNube = window.SGNube = {"))(window, firebase, ls, ls, null, Dt, rete);
  return window.SGNube;
}
const rec = p => ({ p, q: 90, n: 2, t: T0, w: 2974, k: ["a|b|P|6|", "a|b|D|6|", "a|b|C|6|", "a|b|C|6|", "a|b|A|23|gol"], lv: "x" });
const albo = p => { const r = rec(p), t = JSON.stringify(r), z = (n, a, s) => ({ nome: n, testo: t, p, q: 90, w: r.w, fine: FINE, campi: { [a]: Object.assign({ ts: { __ora: 1 } }, r), [s]: p * 2000 } }); return { astafanta: { S: z("recS", "aRs", "aS"), W: z("recW", "aRw", "aW") } }; };
async function ospite(D, M, conRecord) { const N = telefono(M, D); await dorme(15); N.diventaOspite("Lontra"); if (conRecord) N.alboOspite("astafanta", albo(47).astafanta); return N; }
const nuovo = () => ({ ora: T0, docs: {}, scritte: [], giu: false, user: null });
(async () => {
  for (const [nome, dopo, sett] of [["ao1 subito", 6e4, true], ["ao2 il giorno dopo", G, true], ["ao3 la settimana dopo", 5 * G, false]]) {
    const D = nuovo(), M = {}; await ospite(D, M, true); D.ora = T0 + dopo; const N = telefono(M, D); await dorme(15);   // (l'app riaperta)
    await N.crea("Amico", "segreto9"); await dorme(40); const s = D.docs["pubblici/U1"] || {}, st = ((D.docs["profili/U1"] || {}).stat || {}).astafanta || {};
    ok(s.aRs && s.aRs.p === 47 && s.aRs.k.length === 5 && s.aS === 94000 && s.aRs.ts.__ts === 1, nome + ": il 47 di sempre è in classifica coi 5 calciatori e l'ora del server");
    ok(!!s.aRw === sett, nome + ": quello della settimana " + (sett ? "c'è" : "NON c'è (la sua settimana è finita)"));
    ok(st.recS && JSON.parse(st.recS).p === 47, nome + ": la copia nel profilo"); ok(!M["sg-ospite"] && !M["sg-albo-entra"], nome + ": l'ospite è sparito e niente resta in attesa");
  }
  { const D = nuovo(), M = {}, N = await ospite(D, M, true); D.giu = true; await N.crea("Amico", "segreto9"); await dorme(40);
    ok(!(D.docs["pubblici/U1"] || {}).aRs && !!M["sg-albo-entra"], "ao4 senza rete: non è in classifica ma resta in attesa"); D.giu = false; D.ora += G; telefono(M, D); await dorme(60);
    ok((D.docs["pubblici/U1"] || {}).aRs && D.docs["pubblici/U1"].aRs.p === 47 && !M["sg-albo-entra"], "ao4 alla prossima apertura entra da solo"); const n = D.scritte.length; telefono(M, D); await dorme(60); ok(D.scritte.length === n, "ao4 una volta sola"); }
  { const D = nuovo(), M = {}, N = await ospite(D, M, true); D.giu = true; await N.crea("Amico", "segreto9"); await dorme(40); D.giu = false;
    const st = D.docs["profili/U1"].stat.astafanta; st.recS = JSON.stringify(rec(50)); st.recW = JSON.stringify(rec(50)); D.docs["pubblici/U1"] = { aRs: rec(50), aRw: rec(50) }; telefono(M, D); await dorme(60);
    ok(D.docs["pubblici/U1"].aRs.p === 50 && D.docs["pubblici/U1"].aRw.p === 50 && !M["sg-albo-entra"], "ao5 il 50 fatto nel frattempo resta, il 47 non lo copre"); }
  { const D = nuovo(), M = {}, N = await ospite(D, M, false); await N.crea("Amico", "segreto9"); await dorme(40); ok(!!D.docs["profili/U1"] && !D.docs["pubblici/U1"] && !M["sg-albo-entra"], "ao6 ospite di prima, senza record: il profilo nasce e niente altro"); }
  { const D = nuovo(), M = {}; D.docs["profili/U9"] = { uid: "U9", nome: "Vecchio", moneteUnite: true, stat: { astafanta: { recS: JSON.stringify(rec(30)) } } }; const N = await ospite(D, M, true); await N.accedi("Vecchio", "x"); await dorme(60);
    ok(!D.docs["pubblici/U9"] && JSON.parse(D.docs["profili/U9"].stat.astafanta.recS).p === 30, "ao7 entrando in un profilo che c'era già il record dell'ospite non passa"); }
  console.log(errori ? "— " + errori + " NO" : "— tutto OK"); process.exit(errori ? 1 : 0);
})();
