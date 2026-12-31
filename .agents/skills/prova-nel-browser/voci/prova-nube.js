// 🔊 IL PAGAMENTO DELLE VOCI in js/nube.js (SGNube.pagaVoce), con un Firebase FINTO: node .agents/skills/prova-nel-browser/voci/prova-nube.js
"use strict";
const fs = require("fs"); let errori = 0; const ok = (c, m) => { console.log((c ? "  OK  " : "  NO  ") + m); if (!c) errori++; }, copia = x => JSON.parse(JSON.stringify(x));
async function carica(doc) {
  const docs = { "profili/U1": doc }, user = { uid: "U1" }, stato = { giu: false, prima: null };
  const metti = (d, u) => { for (const k in u) { const p = k.split("."); let o = d; while (p.length > 1) { const q = p.shift(); o = o[q] = o[q] || {}; } o[p[0]] = u[k] && u[k].piu != null ? (o[p[0]] || 0) + u[k].piu : u[k]; } };
  const ref = p => ({ path: p, get: () => Promise.resolve({ exists: !!docs[p], data: () => copia(docs[p]) }), set: () => Promise.resolve(), update: u => { if (docs[p]) metti(docs[p], u); return Promise.resolve(); }, onSnapshot: () => () => {} });
  const auth = { currentUser: user, onAuthStateChanged(f) { setTimeout(() => f(user)); } };
  const db = { collection: c => ({ doc: id => ref(c + "/" + id) }), runTransaction: async f => { if (stato.giu) throw new Error("unavailable"); for (let giro = 0; giro < 5; giro++) { const v = JSON.stringify(docs), scr = []; const r = await f({ get: x => x.get(), update: (x, u) => scr.push([x, u]) }); if (stato.prima) { const g = stato.prima; stato.prima = null; g(docs); } if (JSON.stringify(docs) !== v) continue; scr.forEach(([x, u]) => metti(docs[x.path], u)); return r; } throw new Error("contesa"); } };
  const firebase = { initializeApp() {}, auth: Object.assign(() => auth, { EmailAuthProvider: {} }), firestore: Object.assign(() => db, { FieldValue: { increment: n => ({ piu: n }), delete: () => null, arrayUnion: () => null, serverTimestamp: () => 0 } }) };
  const m = {}, localStorage = { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; } }, window = { addEventListener() {}, firebase, localStorage };
  global.localStorage = localStorage; new Function("window", "firebase", "localStorage", fs.readFileSync("js/nube.js", "utf8"))(window, firebase, localStorage); global.SGNube = window.SGNube;
  await new Promise(r => setTimeout(r, 40)); return { N: window.SGNube, docs, stato, d: () => docs["profili/U1"] };
}
(async () => {
  const { N, d, stato } = await carica({ uid: "U1", nome: "Paky", coins: 12000 });
  await N.pagaVoce({ id: "capo", prezzo: 500 }); ok(d().coins === 11500 && d().voci.scelta === "capo" && d().voci.mie.join() === "capo", "compra il capo: " + JSON.stringify(d()));
  await Promise.all([N.pagaVoce({ id: "capo", prezzo: 500 }), N.pagaVoce({ id: "tenore", prezzo: 3000 }), N.pagaVoce({ id: "tenore", prezzo: 3000 })]); ok(d().coins === 8500 && d().voci.mie.join() === "capo,tenore", "doppio tocco e già comprata: una volta sola (" + d().coins + ", " + d().voci.mie + ")");
  ok(N.profilo().coins === 8500 && N.profilo().voci.mie.length === 2, "sul telefono gli stessi numeri: " + N.profilo().coins);
  await N.pagaVoce({ reg: "AAAA", regK: "k1", prezzo: 5000 }); await N.pagaVoce({ reg: "AAAA", regK: "k1", prezzo: 5000 }); ok(d().coins === 3500 && d().voci.scelta === "reg" && d().voci.reg === "AAAA" && d().voci.mie.length === 2, "registrata: riprovare la stessa non ripaga (" + d().coins + ")");
  let e = await N.pagaVoce({ reg: "BBBB", regK: "k2", prezzo: 5000 }).then(() => null, x => x); ok(e && e.message === "pochi" && d().voci.reg === "AAAA" && d().coins === 3500, "nuova registrazione senza monete: no, e resta quella di prima");
  stato.giu = true; e = await N.pagaVoce({ id: "strega", prezzo: 2000 }).then(() => null, x => x); ok(e && d().coins === 3500 && N.profilo().coins === 3500, "senza rete: niente pagato, niente voce"); stato.giu = false;
  stato.prima = x => { x["profili/U1"].coins = 100; }; e = await N.pagaVoce({ id: "strega", prezzo: 2000 }).then(() => null, x => x); ok(e && e.message === "pochi" && d().coins === 100, "le monete spese intanto da un altro telefono contano");
  await N.scegliVoce("robot"); ok(d().voci.scelta === "robot" && d().voci.reg === "AAAA", "cambiare voce non tocca la registrata");
  ok(!JSON.stringify(d().voci).includes("[["), "niente liste dentro le liste"); console.log(errori ? "NO: " + errori : "TUTTO OK"); process.exit(errori ? 1 : 0);
})();
