// 🏅 L'albo d'oro della Mini Asta (12 dic 2026): la parte di js/nube.js (scriviScheda, classificaCampo, oraServer), provata con un
// Firebase FINTO (niente account veri):
//   node .agents/skills/prova-nel-browser/classifica/prova-albo-nube.js js/nube.js
// an1 scriviScheda: unisce i campi alla MIA scheda pubblica (merge), { __piu } = aggiungi, { __ora } = l'ora del server anche dentro una mappa.
// an2 classificaCampo: in ordine dal numero più alto, al massimo n, «sopra» = solo quelli col numero più alto; via i cancellati; le ore del
//     server tornano in millisecondi; per un minuto non rilegge; dopo uno scriviScheda sì.
// an3 oraServer: l'ora dalla data del sito (non dal telefono), chiesta una volta; se il sito non risponde null e si riprova la volta dopo.
"use strict";
const fs = require("fs");
let errori = 0;
function ok(cond, msg) { console.log((cond ? "  OK  " : "  NO  ") + msg); if (!cond) errori++; }
const INC = n => ({ __inc: n }), ORA_SRV = { __ts: 1 };
function carica(schede) {
  const letture = { query: 0, doc: 0 }, scritte = [];
  const user = { uid: "U0", email: "prova@sg.local" };
  const docs = { "profili/U0": { uid: "U0", nome: "Prova" } };
  (schede || []).forEach((d, i) => { docs["pubblici/" + (d.uid || "S" + i)] = d; });
  function ref(p) { return { path: p, get: () => Promise.resolve({ exists: !!docs[p], data: () => docs[p] }), set: (d, o) => { scritte.push({ p, d, o }); return Promise.resolve(); }, update: () => Promise.resolve(), delete: () => Promise.resolve() }; }
  function query(c, st) {
    st = st || {};
    return {
      orderBy(f, dir) { return query(c, Object.assign({}, st, { ord: [f, dir] })); },
      where(f, op, v) { return query(c, Object.assign({}, st, { dove: (st.dove || []).concat([[f, op, v]]) })); },
      limit(n) { return query(c, Object.assign({}, st, { n })); },
      startAfter(d) { return query(c, Object.assign({}, st, { dopo: d.id })); },
      get() {
        let l = Object.keys(docs).filter(k => k.startsWith(c + "/")).map(k => ({ id: k.split("/")[1], k }));
        (st.dove || []).forEach(([f, op, v]) => { if (st.ord && st.ord[0] !== f) throw new Error("un campo solo"); l = l.filter(x => { const y = docs[x.k][f]; return typeof y === "number" && (op === ">" ? y > v : op === ">=" ? y >= v : op === "<=" ? y <= v : op === "<" ? y < v : false); }); });
        if (st.ord) { const f = st.ord[0]; l = l.filter(x => typeof docs[x.k][f] === "number").sort((a, b) => st.ord[1] === "desc" ? docs[b.k][f] - docs[a.k][f] : docs[a.k][f] - docs[b.k][f]); }
        if (st.dopo) l = l.slice(l.findIndex(x => x.id === st.dopo) + 1);
        if (st.n) l = l.slice(0, st.n);
        letture.query++; letture.doc += Math.max(1, l.length);
        return Promise.resolve({ docs: l.map(x => ({ id: x.id, ref: ref(x.k), data: () => { const d = JSON.parse(JSON.stringify(docs[x.k])); Object.keys(d).forEach(k => { if (d[k] && d[k].ts && d[k].ts.__ms) { const ms = d[k].ts.__ms; d[k].ts = { toMillis: () => ms }; } }); return d; } })), empty: !l.length });
      }
    };
  }
  const coll = c => Object.assign(query(c), { doc: id => ref(c + "/" + id) });
  let cb = null;
  const firebase = { initializeApp() {}, auth: Object.assign(() => ({ currentUser: user, onAuthStateChanged(f) { cb = f; setTimeout(() => f(user)); }, signOut: () => Promise.resolve() }), { EmailAuthProvider: {} }),
    firestore: Object.assign(() => ({ collection: coll }), { FieldValue: { increment: INC, serverTimestamp: () => ORA_SRV, delete: () => null, arrayUnion: x => x, arrayRemove: x => x } }) };
  const window = { addEventListener() {}, firebase };
  new Function("window", "firebase", fs.readFileSync(process.argv[2] || "js/nube.js", "utf8"))(window, firebase);
  global.SGNube = window.SGNube;
  return new Promise(r => setTimeout(r, 30)).then(() => ({ N: window.SGNube, letture, scritte, docs }));
}
(async () => {
  console.log("an1 · scriviScheda");
  { const { N, scritte } = await carica([]);
    await N.scriviScheda({ aV: { __piu: 1 }, aS: 98915, aRs: { p: 49.5, q: 84, k: ["a|b|P|6|"], ts: { __ora: 1 } } });
    const s = scritte[0] || {};
    ok(s.p === "pubblici/U0", "scrive nella MIA scheda pubblica (" + s.p + ")");
    ok(s.o && s.o.merge === true, "unisce i campi (merge), non cancella il resto della scheda");
    ok(s.d && s.d.aV && s.d.aV.__inc === 1, "{ __piu: 1 } = aggiungi 1");
    ok(s.d && s.d.aRs && s.d.aRs.ts === ORA_SRV && s.d.aRs.p === 49.5 && Array.isArray(s.d.aRs.k), "dentro la mappa: l'ora del server, il resto com'è");
    ok(s.d && s.d.aS === 98915, "i numeri restano numeri");
  }
  console.log("an2 · classificaCampo");
  { const l = [];
    for (let i = 0; i < 12; i++) l.push({ uid: "S" + i, nome: "G" + i, aS: 1000 * (40 + i), aRs: { p: 20 + i, ts: { __ms: 1765000000000 + i } } });
    l.push({ uid: "SX", nome: "Via", aS: 999999, cancellato: true }); l.push({ uid: "SN", nome: "Senza" });
    const { N, letture } = await carica(l);
    const r = await N.classificaCampo("aS", 5);
    ok(r.map(x => x.uid).join() === "S11,S10,S9,S8,S7", "i primi 5 dal più alto; il cancellato letto e tolto, poi si legge oltre; chi non ha il campo fuori (" + r.map(x => x.uid).join() + ")");
    ok(r[0].aRs.ts === 1765000000011, "l'ora del server torna in millisecondi (" + r[0].aRs.ts + ")");
    const q0 = letture.query; await N.classificaCampo("aS", 5);
    ok(letture.query === q0, "la seconda volta entro un minuto non rilegge");
    const s = await N.classificaCampo("aS", 30, { sopra: 1000 * 48 });
    ok(s.map(x => x.uid).join() === "S11,S10,S9", "«sopra 48.000»: solo i 3 col numero più alto (" + s.map(x => x.uid).join() + ")");
    await N.scriviScheda({ aS: 1 }); const q1 = letture.query; await N.classificaCampo("aS", 5);
    ok(letture.query > q1, "dopo aver scritto la mia scheda si rilegge");
  }
  console.log("an4 · i limiti e le pagine dopo (chi manomette non ruba i posti)");
  { const l = [];
    for (let i = 0; i < 20; i++) l.push({ uid: "B" + i, nome: "Buono" + i, aW: 2970e6 + 90000 - i * 1000, ok: i % 2 === 0 });   // (i dispari non passano il controllo)
    for (let i = 0; i < 8; i++) l.push({ uid: "F" + i, nome: "Futuro" + i, aW: 2975e6 + i });   // (settimane future: fuori dai limiti)
    for (let i = 0; i < 8; i++) l.push({ uid: "Z" + i, nome: "Assurdo" + i, aW: 2970e6 + 999999 - i });   // (numeri oltre il massimo credibile)
    const { N, letture } = await carica(l);
    const r = await N.classificaCampo("aW", 5, { min: 2970e6, max: 2970e6 + 160999, valido: x => x.ok });
    ok(r.map(x => x.uid).join() === "B0,B2,B4,B6,B8", "5 buoni della settimana, nessun futuro né assurdo, i dispari scartati e letti i successivi (" + r.map(x => x.uid).join() + ")");
    ok(letture.query === 2, "2 pagine lette (" + letture.query + ")");
    const r2 = await N.classificaCampo("aW", 5, { min: 2970e6, max: 2970e6 + 160999, valido: x => x.ok });
    ok(r2.length === 5 && letture.query === 2, "la seconda volta niente letture");
    const r3 = await N.classificaCampo("aW", 3, { min: 2970e6, max: 2970e6 + 160999, valido: () => false, pagine: 2 });
    ok(r3.length === 0 && letture.query === 4, "nessuno buono: si ferma alle pagine dette (" + letture.query + ")");
  }
  console.log("an3 · oraServer");
  { const vero = Date.parse("Mon, 15 Dec 2026 08:00:00 GMT"); let chieste = 0, rotto = false;
    global.fetch = (u, o) => { chieste++; if (rotto) return Promise.reject(new Error("rete")); return Promise.resolve({ headers: { get: k => k === "Date" ? new Date(vero + (Date.now() - t0)).toUTCString() : null } }); };
    const t0 = Date.now();
    const { N } = await carica([]);
    ok(N.oraNota() === null, "prima di chiederla l'ora non si sa (null)");
    const o = await N.oraServer();
    ok(Math.abs(o - vero) < 1600, "l'ora è quella del sito, non quella del telefono (scarto " + Math.round(o - vero) + " ms)");
    await N.oraServer(); ok(chieste === 1, "chiesta una volta sola (" + chieste + ")");
    ok(Math.abs(N.oraNota() - vero) < 1600, "poi si sa subito (oraNota)");
    rotto = true; chieste = 0;
    const { N: N2 } = await carica([]);
    // (nube.js è nuovo: lo scarto non c'è ancora)
    const o2 = await N2.oraServer(); ok(o2 === null && N2.oraNota() === null, "sito che non risponde: null");
    rotto = false; const o3 = await N2.oraServer(); ok(Math.abs(o3 - vero) < 1600 && chieste === 2, "la volta dopo si riprova e arriva");
  }
  console.log(errori ? "— " + errori + " NO" : "— tutto OK");
  process.exit(errori ? 1 : 0);
})();
