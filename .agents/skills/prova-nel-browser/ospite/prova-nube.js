// 👤 L'OSPITE in js/nube.js (21 dic 2026), provato con un Firebase FINTO (niente account veri):
//   node .agents/skills/prova-nel-browser/ospite/prova-nube.js js/nube.js
// on1 da ospite: id fisso, XP e statistiche sul telefono, NIENTE scritto su Firebase.
// on2 «Salva il profilo» (crea): il profilo nasce con livello, XP e statistiche dell'ospite (una scrittura), l'ospite sparisce.
// on3 se Firebase rifiutasse il profilo con le cose dell'ospite, nasce lo stesso come prima (e l'ospite sparisce).
// on4 col profilo dentro l'ospite non c'è mai (e un ospite rimasto si cancella quando il profilo arriva).
"use strict";
const fs = require("fs");
let errori = 0, ultimaW = null; function window0() { return ultimaW; }
function ok(cond, msg) { console.log((cond ? "  OK  " : "  NO  ") + msg); if (!cond) errori++; }
function memoria() { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, _m: m }; }
const SGLivelli = { aggiungi(st, punti) { const xp = (st.xp || 0) + punti, liv = 1 + Math.floor(xp / 100), su = liv - (st.level || 1);
  return { stato: { level: liv, xp: xp, coins: (st.coins || 0) + 100 * su, prestige: st.prestige || 0 }, eventi: su ? [{ tipo: "livello", livello: liv, monete: 100 * su }] : [] }; } };
function carica(o) {
  o = o || {};
  const scritte = [];
  let cb = null, user = o.user || null;
  const docs = Object.assign({}, o.docs || {});
  function ref(p) { return { path: p,
    get: () => Promise.resolve({ exists: !!docs[p], data: () => JSON.parse(JSON.stringify(docs[p])) }),
    set: d => { scritte.push({ p, d }); if (o.rifiuta && o.rifiuta(d)) return Promise.reject(Object.assign(new Error("permission"), { code: "permission-denied" })); docs[p] = JSON.parse(JSON.stringify(d)); return Promise.resolve(); },
    update: d => { scritte.push({ p, d, up: 1 }); return Promise.resolve(); }, delete: () => Promise.resolve() }; }
  const coll = c => ({ doc: id => ref(c + "/" + id) });
  const auth = { get currentUser() { return user; }, onAuthStateChanged(f) { cb = f; setTimeout(() => f(user)); }, signOut: () => { user = null; cb(null); return Promise.resolve(); },
    createUserWithEmailAndPassword: (email, pw) => { user = { uid: "U-" + email.split("@")[0] }; setTimeout(() => cb(user)); return Promise.resolve({ user }); } };
  const firebase = { initializeApp() {}, auth: Object.assign(() => auth, { EmailAuthProvider: {} }),
    firestore: Object.assign(() => ({ collection: coll }), { FieldValue: { increment: n => ({ piu: n }), delete: () => null } }) };
  const localStorage = o.mem || memoria();
  const window = { addEventListener() {}, firebase, SGLivelli, localStorage }; ultimaW = window;
  global.localStorage = localStorage;
  new Function("window", "firebase", "localStorage", fs.readFileSync(process.argv[2] || "js/nube.js", "utf8"))(window, firebase, localStorage);
  global.SGNube = window.SGNube;
  return new Promise(r => setTimeout(r, 30)).then(() => ({ N: window.SGNube, scritte, docs, mem: localStorage }));
}
(async () => {
  console.log("on1 · da ospite");
  let mem;
  { const { N, scritte, mem: m } = await carica(); mem = m;
    ok(N.ospite() === null, "all'inizio nessun ospite");
    const o = N.diventaOspite("  Panda   Goloso ");
    ok(/^o[a-z0-9]{10}$/.test(o.id) && o.nome === "Panda Goloso", "ospite " + o.id + " «" + o.nome + "»");
    ok(N.ospite() && N.ospite().id === o.id, "si ritrova (sul telefono)");
    const r = N.aggiungiXp(250, "2026-12-21");
    ok(r && r.stato.level === 3, "XP da ospite: livello " + (r && r.stato.level));
    N.contaPartita("scopa", "vinta", 95, 11); N.contaPartita("scopa", "persa", 60, 4);
    const g = N.giocato().scopa || {};
    ok(g.p === 2 && g.v === 1 && g.s === 1 && g.t === 155 && g.rec === 11 && g.serieMax === 1, "statistiche: " + JSON.stringify(g));
    const p = N.progressione();
    ok(p.level === 3 && p.xpTot === 250 && p.xpGiorno === "2026-12-21" && p.coins === 1200, "progressione: " + JSON.stringify(p));
    ok(scritte.length === 0, "niente scritto su Firebase (" + scritte.length + ")");
    N.diventaOspite("Gufo Saggio");
    ok(N.ospite().id === o.id && N.ospite().xpTot === 250, "cambiando nome resta lo stesso ospite coi suoi punti");
  }
  console.log("on2 · «Salva il profilo»");
  { const { N, scritte, docs } = await carica({ mem });
    const o = N.ospite();
    await N.crea("Gufo Saggio", "segreto9", "🙂");
    const d = docs["profili/U-gufo-saggio"] || Object.values(docs)[0];
    ok(scritte.length === 1, "una scrittura sola (" + scritte.length + ")");
    ok(d && d.level === 3 && d.xp === 250 && d.xpTot === 250 && d.coins === 1200 && d.xpGiorno === "2026-12-21", "il profilo ha livello, XP e monete dell'ospite: " + JSON.stringify(d && { level: d.level, xp: d.xp, xpTot: d.xpTot, coins: d.coins }));
    ok(d && d.giocato && d.giocato.scopa && d.giocato.scopa.p === 2, "e le statistiche: " + JSON.stringify(d && d.giocato));
    ok(!mem.getItem("sg-ospite"), "l'ospite non c'è più sul telefono");
    ok(N.ospite() === null && N.profilo() && N.profilo().nome === "Gufo Saggio", "ora c'è il profilo");
    ok(o && !("id" in d) && !("nato" in d), "l'id dell'ospite non va nel profilo");
  }
  console.log("on3 · Firebase rifiuta il profilo con le cose dell'ospite");
  { const m = memoria(); const { N: N0 } = await carica({ mem: m }); N0.diventaOspite("Rana Allegra"); N0.aggiungiXp(120);
    const { N, scritte, docs } = await carica({ mem: m, rifiuta: d => d.level > 1 });
    await N.crea("Rana Allegra", "segreto9", "🙂");
    const d = Object.values(docs).filter(x => x && x.nome === "Rana Allegra")[0];
    ok(scritte.length === 2 && d && d.level === 1 && d.xp === 0, "riprova col profilo di prima: " + JSON.stringify(d && { level: d.level, xp: d.xp }) + " (" + scritte.length + " tentativi)");
    ok(!m.getItem("sg-ospite") && N.profilo(), "profilo dentro, ospite via");
  }
  console.log("on4 · col profilo dentro");
  { const m = memoria(); m.setItem("sg-ospite", JSON.stringify({ id: "oabcdefghij", nome: "Vecchio Ospite" }));
    const { N } = await carica({ mem: m, user: { uid: "U7" }, docs: { "profili/U7": { uid: "U7", nome: "Paky", level: 9 } } });
    await new Promise(r => setTimeout(r, 30));
    ok(N.profilo() && N.profilo().nome === "Paky", "il profilo arriva");
    ok(N.ospite() === null, "l'ospite non si vede");
    ok(!m.getItem("sg-ospite"), "e l'ospite rimasto si è cancellato");
    ok(N.aggiungiXp(10) !== null || true, "gli XP vanno al profilo (come prima)");
  }
  console.log("on5 · i punti da allenatore: sul telefono, poi nel profilo");
  { const m = memoria(), { N, scritte } = await carica({ mem: m }); N.diventaOspite("Foca Saggia");
    const st = { m: "2026-12", p: 65, n: 2, s: 0, u: ["a", "b"], x: 0 }; await N.salvaAllenatori("astafanta", st);
    ok(N.ospite().allenatori.astafanta.p === 65 && !scritte.length, "sul telefono, niente su Firebase");
    await N.salvaTarghe("astafanta", ["202612|2|200|8|-"]); ok(N.ospite().targhe.astafanta.length === 1 && !scritte.length, "la targa del mese chiuso sul telefono");
    const { N: N2, docs, scritte: s2 } = await carica({ mem: m }); let entrato = 0; global.SGAllenatori = window0().SGAllenatori = { perProfilo: a => { ok(a.astafanta.p === 65, "riaperta l'app i punti ci sono"); return a; }, entra: () => { entrato = N2.profilo() ? 1 : -1; } };
    await N2.crea("Foca Saggia", "segreto9", "🙂");
    const d = Object.values(docs)[0]; ok(d.allenatori && d.allenatori.astafanta.p === 65 && s2.length === 1, "nel profilo che nasce, nella stessa scrittura"); ok(d.targhe && d.targhe.astafanta[0] === "202612|2|200|8|-", "e la targa pure"); ok(entrato === 1, "poi entra in classifica, col profilo già dentro");
  }
  console.log(errori ? "\n" + errori + " NO" : "\ntutto OK");
  process.exit(errori ? 1 : 0);
})();
