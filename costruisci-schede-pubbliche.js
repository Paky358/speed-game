// 📄 LE DUE SCHEDE PUBBLICHE COME FILE DEL SITO (23 dic 2026, dal Cervello col sì del proprietario: «le facce dei calciatori, l'ordine
// dei giochi e i Bot diventano file del sito invece di essere letti da Firebase a ogni ingresso»).
// Lo lancia costruisci-versione-online.sh: legge la scheda pubblica di IL PAPPONE e quella di chi fa le facce (per uid, la stessa lettura
// che oggi fa ogni ospite) e scrive dist/schede-pub.json con SOLO quello che serve all'app: l'ordine dei giochi, i Bot e le facce dei
// calciatori (niente nomi, livelli, record o altro). L'ospite legge il file (js/core.js, schedaOspite) e non più Firebase.
// Il sito si ricostruisce a ogni pubblicazione e da solo ogni 2 ore (.github/workflows/deploy.yml, schedule): così una modifica del
// proprietario arriva agli ospiti come oggi. Se Firebase non risponde si tiene il file che è già online (con la sua ora: dopo 8 ore l'app
// torna a leggere Firebase); se manca anche quello il file non c'è ed esce con errore: il giro automatico allora si ferma e resta online
// il sito di prima (SCHEDE_OBBLIGO in costruisci-versione-online.sh), una pubblicazione normale va avanti (gli ospiti leggono Firebase).
// Uso: node costruisci-schede-pubbliche.js dist/schede-pub.json
"use strict";
const fs = require("fs");
const OUT = process.argv[2] || "dist/schede-pub.json";
const core = fs.readFileSync(__dirname + "/js/core.js", "utf8");
const uidDi = nome => (new RegExp("var " + nome + " = \"([A-Za-z0-9]+)\"").exec(core) || [])[1] || null;
const UID = { p: uidDi("UID_PROPRIETARIO"), s: uidDi("UID_AIUTO_FACCE") };
const CAMPI = { p: ["ordineGiochi", "bot", "fantaAspetto"], s: ["fantaAspetto"] };
const BASE = "https://firestore.googleapis.com/v1/projects/speed-game-33c5b/databases/(default)/documents/pubblici/";
const ONLINE = "https://revelhouse.it/schede-pub.json";

// dal formato di Firestore (REST) ai dati semplici, come li dà l'app
function val(v) {
  if (!v || typeof v !== "object") return null;
  if ("nullValue" in v) return null;
  if ("booleanValue" in v) return v.booleanValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return Number(v.doubleValue);
  if ("stringValue" in v) return v.stringValue;
  if ("timestampValue" in v) return Date.parse(v.timestampValue);
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(val);
  if ("mapValue" in v) return mappa(v.mapValue.fields || {});
  return null;
}
function mappa(f) { const o = {}; Object.keys(f).forEach(k => { o[k] = val(f[k]); }); return o; }

async function scarica(url) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
  try { const r = await fetch(url, { signal: ctl.signal }); if (!r.ok) throw new Error("risposta " + r.status); return await r.json(); }
  finally { clearTimeout(t); }
}
// il file che è già online, se è buono (stessi uid, le tre cose dentro)
async function quelloOnline() {
  const x = await scarica(ONLINE + "?x=" + Date.now());
  if (!(x && x.v === 1 && x.t > 0 && x.u && x.u.p === UID.p && x.u.s === UID.s && x.p && x.s && Array.isArray(x.p.bot) && x.p.fantaAspetto)) throw new Error("il file online non è buono");
  return x;
}
async function leggi(chi) {
  const uid = UID[chi]; if (!uid) throw new Error("manca l'uid " + chi + " in js/core.js");
  const url = BASE + uid + "?" + CAMPI[chi].map(c => "mask.fieldPaths=" + c).join("&");
  const d = mappa((await scarica(url)).fields || {}), x = {};
  CAMPI[chi].forEach(c => { if (c in d) x[c] = d[c]; });
  if (chi === "p" && !(Array.isArray(x.bot) && x.fantaAspetto)) throw new Error("nella scheda mancano i Bot o le facce");
  return x;
}

(async () => {
  try {
    const [p, s] = await Promise.all([leggi("p"), leggi("s")]);
    const file = { v: 1, t: Date.now(), u: { p: UID.p, s: UID.s }, p, s };
    fs.writeFileSync(OUT, JSON.stringify(file));
    console.log("Schede pubbliche nel file " + OUT + " (" + Math.round(fs.statSync(OUT).size / 1024) + " KB: " + Object.keys(p).join(", ") + " · " + Object.keys(s).join(", ") + ")");
  } catch (e) {
    try {
      const x = await quelloOnline();
      fs.writeFileSync(OUT, JSON.stringify(x));
      console.log("Schede pubbliche: Firebase non risponde (" + (e && e.message) + "), tengo il file già online (di " + Math.round((Date.now() - x.t) / 60000) + " minuti fa)");
    } catch (e2) {
      try { fs.unlinkSync(OUT); } catch (x) {}
      console.log("Schede pubbliche: niente file (" + (e && e.message) + "; " + (e2 && e2.message) + ")");
      process.exitCode = 1;
    }
  }
})();
