// 🧰 CREA UN GIOCO NUOVO IN UN COLPO (4 dic 2026, chiesto dal proprietario: «un codice fisso per la creazione di ogni
// gioco nuovo, così da risparmiare token a ogni creazione»).
// Dalla cartella del progetto:
//   "C:\Program Files\nodejs\node.exe" .agents/skills/nuovo-gioco/crea-gioco.js <id> "<Nome>" [opzioni]
//     --giocatori 2-10        quanti giocatori (min-max; «2» = 2-2, gioco a due)                  di partenza 2-10
//     --categoria festa       carte | sfida | festa | mini | parole                               di partenza festa
//     --modi online,locale    online = ognuno dal suo telefono; locale = sullo stesso telefono   di partenza online,locale
//     --icona 🎲              l'emoji del gioco                                                   di partenza 🎲
//     --descrizione "…"       due righe per chi gioca (tessera, «Come giocate?»)
//     --frase "…"  --durata "10 min"   la frase corta e la durata della pagina del gioco (SG.presenta)
//     --ritardatari partita   partita | turno | mano (chi arriva a partita cominciata)            di partenza partita
//     --difficolta 1          1-3 (pesa i punti nel torneo)                                       di partenza 1
//     --cartella D:/SG-<id>-prove   la cartella di lavoro col LEGGIMI (fuori dal progetto)
//   "C:\Program Files\nodejs\node.exe" .agents/skills/nuovo-gioco/crea-gioco.js --togli <id>
//     toglie un gioco creato con questo programma e mai salvato (sbagliato nome o opzioni): file, righe, prove.
//     Non tocca un gioco già salvato in git (a meno di --forza) né la cartella di lavoro fuori dal progetto.
// Cosa fa:
//   1. js/games/<id>.js dallo scheletro (scheletro-gioco.js): online e sullo stesso telefono, una schermata vuota con «🏁 Fine»;
//   2. js/elenco-giochi.js: il pezzo del gioco e la sua riga in SG.presenta; poi rifà le schede (elenco-giochi.js);
//   3. js/core.js: l'id in CAT_GIOCO, in GIOCHI_ONLINE (se si gioca online) e in GIOCHI_NASCOSTI (si nasce nascosti:
//      lo vede solo IL PAPPONE finché non lo approva);
//   4. le prove di base: .agents/skills/prova-nel-browser/<id>/prove.js (passano già sul gioco vuoto) e docs/giochi/<id>.md (il file
//      delle decisioni del gioco, come vuole AGENTS.md);
//   5. la cartella di lavoro col LEGGIMI (originale, scelte, prove, foto, il testo per Gemini della copertina);
//   6. stampa la lista corta di quello che resta da fare a mano.
// Se qualcosa va storto a metà rimette tutto com'era. Niente npm: solo quello che c'è già in Node.
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process"), vm = require("vm");
const ROOT = path.resolve(__dirname, "../../..");
const QUI = __dirname;
const F = {
  core: path.join(ROOT, "js/core.js"),
  elenco: path.join(ROOT, "js/elenco-giochi.js"),
  scheletro: path.join(QUI, "scheletro-gioco.js"),
  prove: path.join(QUI, "prove-scheletro.js"),
  schede: path.join(QUI, "elenco-giochi.js")
};
const CATEGORIE = ["carte", "sfida", "festa", "mini", "parole"];
const MARCA = "🧰 creato il";

function esci(msg) { console.log("❌ " + msg); process.exit(1); }
function leggi(f) { return fs.readFileSync(f, "utf8"); }
function oggi() { const d = new Date(), m = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"]; return d.getDate() + " " + m[d.getMonth()] + " " + d.getFullYear(); }
function js(s) { return JSON.stringify(String(s)).slice(1, -1); }   // il testo dentro "…" di un file .js
// lavora riga per riga tenendo gli a capo del file (CRLF o LF)
function righe(testo) { const crlf = /\r\n/.test(testo); return { crlf, r: testo.split(/\r?\n/) }; }
function unisci(o) { return o.r.join(o.crlf ? "\r\n" : "\n"); }

// ---- gli argomenti ----
const argv = process.argv.slice(2), opz = {}, pos = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith("--")) { const k = a.slice(2); if (["forza"].includes(k)) opz[k] = true; else opz[k] = argv[++i]; }
  else pos.push(a);
}

// ---- le modifiche, con la copia di prima per tornare indietro ----
const copie = new Map();
function scrivi(f, testo) { if (!copie.has(f)) copie.set(f, fs.existsSync(f) ? leggi(f) : null); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, testo); }
function togliFile(f) { if (!fs.existsSync(f)) return; if (!copie.has(f)) copie.set(f, leggi(f)); fs.unlinkSync(f); }
function rimetti() {
  for (const [f, t] of copie) { try { if (t === null) { if (fs.existsSync(f)) fs.unlinkSync(f); } else fs.writeFileSync(f, t); } catch (e) {} }
}
function rifaiSchede() {
  const r = cp.spawnSync(process.execPath, [F.schede], { cwd: ROOT, encoding: "utf8" });
  return { ok: r.status === 0, testo: ((r.stdout || "") + (r.stderr || "")).trim() };
}

// ---- in core.js: aggiunge o toglie una voce in un oggetto scritto su una riga (var NOME = { … };) ----
function rigaDi(o, re) { const i = o.r.findIndex(l => re.test(l)); return i; }
function aggiungiInRiga(o, re, voce, commento) {
  const i = rigaDi(o, re); if (i < 0) return false;
  const l = o.r[i], j = l.indexOf(" };"); if (j < 0) return false;
  const vuoto = /\{\s*$/.test(l.slice(0, j));
  o.r[i] = l.slice(0, j) + (vuoto ? " " : ", ") + voce + l.slice(j) + (commento ? "   // " + commento : "");
  return true;
}
function togliDaRiga(o, re, id) {
  const i = rigaDi(o, re); if (i < 0) return false;
  let l = o.r[i];
  const prima = l;
  l = l.replace(new RegExp(",\\s*" + id + ":\\s*(?:1|\"[a-z]+\")(?=[,\\s}])"), "");
  l = l.replace(new RegExp("(\\{\\s*)" + id + ":\\s*(?:1|\"[a-z]+\"),\\s*"), "$1");
  l = l.replace(new RegExp("\\s*// " + id + ": nato nascosto \\(crea-gioco\\.js[^)]*\\)"), "");
  o.r[i] = l;
  return l !== prima;
}

// ---- l'id è già usato da qualche parte? ----
function giaUsato(id) {
  const dove = [];
  if (fs.existsSync(path.join(ROOT, "js/games", id + ".js"))) dove.push("js/games/" + id + ".js");
  if (fs.existsSync(path.join(ROOT, ".agents/skills/prova-nel-browser", id))) dove.push("la cartella delle prove .agents/skills/prova-nel-browser/" + id);
  if (fs.existsSync(path.join(ROOT, "docs/giochi", id + ".md"))) dove.push("docs/giochi/" + id + ".md");
  const el = leggi(F.elenco), co = leggi(F.core);
  if (new RegExp("pezzo\\(\"" + id + "\"").test(el)) dove.push("un pezzo in js/elenco-giochi.js");
  if (new RegExp("scheda\\(\"" + id + "\"").test(el)) dove.push("una scheda in js/elenco-giochi.js");
  if (new RegExp("^\\s*" + id + ":\\s*\\[", "m").test(el)) dove.push("SG.presenta in js/elenco-giochi.js");
  const cat = co.slice(co.indexOf("var CAT_GIOCO = {"), co.indexOf("};", co.indexOf("var CAT_GIOCO = {")));
  if (new RegExp("[{,\\s]" + id + ":\\s*\"").test(cat)) dove.push("CAT_GIOCO in js/core.js");
  // (un gioco registrato da un altro file con lo stesso id: es. astafanta dentro asta.js)
  if (new RegExp("scheda\\(\"[^\"]+\",[^\\n]*\"id\":\"" + id + "\"").test(el) || new RegExp("id:\\s*\"" + id + "\"").test(fs.readdirSync(path.join(ROOT, "js/games")).map(f => leggi(path.join(ROOT, "js/games", f))).join("\n"))) dove.push("un SG.registra in js/games/");
  return dove;
}

// =========================================================
//  --togli <id>
// =========================================================
if (opz.togli) {
  const id = String(opz.togli).trim();
  const gioco = path.join(ROOT, "js/games", id + ".js");
  if (!fs.existsSync(gioco)) esci("non c'è js/games/" + id + ".js");
  if (leggi(gioco).indexOf(MARCA) < 0) esci("js/games/" + id + ".js non è stato creato con crea-gioco.js: non lo tolgo");
  const salvato = cp.spawnSync("git", ["ls-files", "--error-unmatch", "js/games/" + id + ".js"], { cwd: ROOT }).status === 0;
  if (salvato && !opz.forza) esci("js/games/" + id + ".js è già salvato in git: non lo tolgo (se è proprio quello che vuoi: --forza)");
  try {
    const el = righe(leggi(F.elenco));
    el.r = el.r.filter(l => !new RegExp("^\\s*pezzo\\(\"" + id + "\",").test(l));
    const k = el.r.findIndex(l => new RegExp("^\\s*" + id + ":\\s*\\[").test(l));
    if (k >= 0) {
      el.r.splice(k, 1);
      // era l'ultima voce di SG.presenta: la virgola della voce di prima non serve più
      if (/^\s*\}\);/.test(el.r[k] || "") && /\],\s*$/.test(el.r[k - 1] || "")) el.r[k - 1] = el.r[k - 1].replace(/\],(\s*)$/, "]$1");
    }
    scrivi(F.elenco, unisci(el));
    const co = righe(leggi(F.core));
    togliDaRiga(co, /^\s*var GIOCHI_ONLINE = \{/, id);
    togliDaRiga(co, /^\s*var GIOCHI_NASCOSTI = \{/, id);
    const ic = co.r.findIndex(l => /^\s*var CAT_GIOCO = \{/.test(l));
    for (let i = ic + 1; i < co.r.length && !/^\s*\};/.test(co.r[i]); i++) {
      co.r[i] = co.r[i].replace(new RegExp(",\\s*" + id + ":\\s*\"[a-z]+\"(?=[,\\s]|$)"), "").replace(new RegExp("^(\\s*)" + id + ":\\s*\"[a-z]+\",\\s*"), "$1");
    }
    scrivi(F.core, unisci(co));
    togliFile(gioco);
    const doc = path.join(ROOT, "docs/giochi", id + ".md");
    if (fs.existsSync(doc) && leggi(doc).indexOf(MARCA) >= 0 && cp.spawnSync("git", ["ls-files", "--error-unmatch", "docs/giochi/" + id + ".md"], { cwd: ROOT }).status !== 0) togliFile(doc);
    const pr = path.join(ROOT, ".agents/skills/prova-nel-browser", id, "prove.js");
    if (fs.existsSync(pr) && leggi(pr).indexOf("crea-gioco.js") >= 0) { togliFile(pr); try { fs.rmdirSync(path.dirname(pr)); } catch (e) {} }
    const s = rifaiSchede();
    if (!s.ok) throw new Error("le schede non si rifanno:\n" + s.testo);
    console.log("✅ Tolto «" + id + "»: js/games/" + id + ".js, il pezzo e la frase in js/elenco-giochi.js, le voci in js/core.js, le prove e docs/giochi/" + id + ".md. " + s.testo.replace(/^✅ /, ""));
    const cart = opz.cartella || ("D:/SG-" + id + "-prove");
    if (fs.existsSync(cart)) console.log("   (la cartella di lavoro " + cart + " resta: se non serve, cancellala a mano)");
    process.exit(0);
  } catch (e) { rimetti(); esci("non ho tolto niente (tutto rimesso com'era): " + e.message); }
}

// =========================================================
//  crea <id> "<Nome>"
// =========================================================
const id = String(pos[0] || "").trim(), nome = String(pos[1] || "").trim();
if (!id || !nome) esci("uso: crea-gioco.js <id> \"<Nome>\" [--giocatori 2-10] [--categoria festa] [--modi online,locale] [--icona 🎲] [--descrizione \"…\"] [--frase \"…\"] [--durata \"10 min\"] [--ritardatari partita]");
if (!/^[a-z][a-z0-9]{1,19}$/.test(id)) esci("l'id «" + id + "» non va bene: solo lettere minuscole e numeri, da 2 a 20, la prima una lettera (es. stime, quiz2)");
const dove = giaUsato(id); if (dove.length) esci("l'id «" + id + "» c'è già: " + dove.join(", "));
const gm = String(opz.giocatori || "2-10").match(/^(\d+)(?:-(\d+))?$/); if (!gm) esci("--giocatori va scritto come 2-10 (o 2)");
const MIN = +gm[1], MAX = +(gm[2] || gm[1]);
if (MIN < 1 || MAX < MIN || MAX > 20) esci("--giocatori: da 1 a 20, il primo numero non più grande del secondo");
const cat = String(opz.categoria || "festa"); if (!CATEGORIE.includes(cat)) esci("--categoria: una tra " + CATEGORIE.join(", "));
const modi = String(opz.modi || "online,locale").split(",").map(s => s.trim()).filter(Boolean);
if (!modi.length || modi.some(m => !["online", "locale"].includes(m))) esci("--modi: online, locale o tutti e due (online,locale)");
const ONLINE = modi.includes("online"), LOCALE = modi.includes("locale");
const rit = String(opz.ritardatari || "partita"); if (!["partita", "turno", "mano"].includes(rit)) esci("--ritardatari: partita, turno o mano");
const diff = +(opz.difficolta || 1); if (![1, 2, 3].includes(diff)) esci("--difficolta: 1, 2 o 3");
const icona = String(opz.icona || "🎲"), descr = String(opz.descrizione || "QUI: due righe per chi gioca.");
const frase = String(opz.frase || (opz.descrizione ? descr : "QUI: una frase corta per la pagina del gioco.")), durata = String(opz.durata || "10 min");
const aDue = MAX <= 2, RISERVA = !aDue;   // (mai la riserva nei giochi a due: l'unico amico è l'avversario)
const cartella = opz.cartella || ("D:/SG-" + id + "-prove");
const data = oggi();

try {
  // ---- 1. il gioco, dallo scheletro ----
  const modiJs = LOCALE ? '[{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Vi passate il telefono", amici: true, min: ' + Math.max(MIN, 1) + ' }]' : "[]";
  const g = leggi(F.scheletro)
    .split("__ID__").join(id).split("__P__").join(id)
    .split("__NOME__").join(js(nome)).split("__ICONA__").join(js(icona)).split("__DESCR__").join(js(descr))
    .split("__MIN__").join(String(MIN)).split("__MAX__").join(String(MAX)).split("__POSTI__").join(String(MAX))
    .split("__RISERVA__").join(String(RISERVA)).split("__RITARDATARI__").join(rit).split("__DIFFICOLTA__").join(String(diff))
    .split("__MODI__").join(modiJs).split("__SOLO_ONLINE__").join(ONLINE && !LOCALE ? "soloOnline: true,\n    " : "")
    .split("__SOTTO_LOCALE__").join(LOCALE ? " e sullo stesso telefono" : "").split("__DATA__").join(data);
  if (/__[A-Z_]+__/.test(g)) throw new Error("nello scheletro è rimasto un segnaposto: " + g.match(/__[A-Z_]+__/)[0]);
  new vm.Script(g, { filename: "js/games/" + id + ".js" });   // (si legge? se no si ferma qui)
  scrivi(path.join(ROOT, "js/games", id + ".js"), g);

  // ---- 2. js/elenco-giochi.js: il pezzo e la frase della pagina del gioco ----
  const el = righe(leggi(F.elenco));
  let ultimo = -1; el.r.forEach((l, i) => { if (/^\s*pezzo\("/.test(l)) ultimo = i; });
  if (ultimo < 0) throw new Error("non trovo le righe pezzo( in js/elenco-giochi.js");
  el.r.splice(ultimo + 1, 0, '  pezzo("' + id + '", "js/games/' + id + '.js");   // ' + icona + " " + nome + " (" + data + ", crea-gioco.js)");
  const ip = el.r.findIndex(l => /^\s*SG\.presenta\(\{/.test(l));
  if (ip < 0) throw new Error("non trovo SG.presenta({ in js/elenco-giochi.js");
  let fp = ip + 1; while (fp < el.r.length && !/^\s*\}\);/.test(el.r[fp])) fp++;
  if (fp >= el.r.length) throw new Error("non trovo la fine di SG.presenta in js/elenco-giochi.js");
  if (/\]\s*$/.test(el.r[fp - 1])) el.r[fp - 1] = el.r[fp - 1].replace(/\]\s*$/, "],");
  el.r.splice(fp, 0, "    " + (id + ":").padEnd(17) + JSON.stringify([frase, durata]).replace('","', '", "'));
  scrivi(F.elenco, unisci(el));

  // ---- 3. js/core.js: categoria, online, nascosto ----
  const co = righe(leggi(F.core));
  const ic = co.r.findIndex(l => /^\s*var CAT_GIOCO = \{/.test(l));
  if (ic < 0) throw new Error("non trovo CAT_GIOCO in js/core.js");
  let messo = false;
  for (let i = ic + 1; i < co.r.length && !/^\s*\};/.test(co.r[i]); i++) {
    // la riga dove finisce l'ultima voce di questa categoria (una riga per categoria, con qualche eccezione)
    const m = [...co.r[i].matchAll(new RegExp('\\b[a-z0-9]+:\\s*"' + cat + '"', "g"))].pop();
    if (m) { var riga = i, fine = m.index + m[0].length; }
  }
  if (riga != null) { co.r[riga] = co.r[riga].slice(0, fine) + ", " + id + ': "' + cat + '"' + co.r[riga].slice(fine); messo = true; }
  if (!messo) throw new Error("non trovo la categoria «" + cat + "» in CAT_GIOCO");
  if (ONLINE && !aggiungiInRiga(co, /^\s*var GIOCHI_ONLINE = \{/, id + ": 1")) throw new Error("non trovo GIOCHI_ONLINE in js/core.js");
  if (!aggiungiInRiga(co, /^\s*var GIOCHI_NASCOSTI = \{/, id + ": 1", id + ": nato nascosto (crea-gioco.js, " + data + ")")) throw new Error("non trovo GIOCHI_NASCOSTI in js/core.js");
  scrivi(F.core, unisci(co));

  // ---- le schede (le scrive elenco-giochi.js: carica davvero il gioco nuovo, quindi è anche la prova che parte) ----
  const s = rifaiSchede();
  if (!s.ok) throw new Error("le schede non si rifanno:\n" + s.testo);
  if (!new RegExp("scheda\\(\"" + id + "\"").test(leggi(F.elenco))) throw new Error("dopo le schede il gioco nuovo non c'è: SG.registra non è partito?");

  // ---- 4. le prove di base ----
  const lista = [ONLINE && id + "-b1", ONLINE && id + "-b2", LOCALE && id + "-b3"].filter(Boolean).join(",");
  const pv = leggi(F.prove)
    .split("__ID__").join(id).split("__NOME__").join(js(nome)).split("__DATA__").join(data).split("__LISTA__").join(lista)
    .split("__MIN__").join(String(MIN)).split("__MAX__").join(String(MAX)).split("__ONLINE__").join(String(ONLINE))
    .split("__LOCALE__").join(String(LOCALE)).split("__RISERVA__").join(String(RISERVA));
  new vm.Script(pv, { filename: id + "/prove.js" });
  const filePr = path.join(ROOT, ".agents/skills/prova-nel-browser", id, "prove.js");
  if (fs.existsSync(filePr)) throw new Error(".agents/skills/prova-nel-browser/" + id + "/prove.js c'è già");
  scrivi(filePr, pv);

  // ---- 4b. il file delle decisioni del gioco (AGENTS.md: le decisioni di ogni gioco stanno in docs/giochi/<id>.md) ----
  scrivi(path.join(ROOT, "docs/giochi", id + ".md"), [
    "# " + icona + " " + nome + " (id `" + id + "`)",
    "",
    MARCA + " " + data + " con `.agents/skills/nuovo-gioco/crea-gioco.js`: " + MIN + (MAX !== MIN ? "-" + MAX : "") + " giocatori, categoria «" + cat + "», " + (ONLINE && LOCALE ? "online e sullo stesso telefono" : ONLINE ? "solo online" : "solo sullo stesso telefono") + ", chi arriva tardi «" + rit + "». Nasce NASCOSTO (in `GIOCHI_NASCOSTI`: lo vede solo IL PAPPONE).",
    "Le decisioni su questo gioco (regole, scelte del proprietario, prove nuove) si scrivono qui, in fondo, con la data. Il lavoro di tutti i giorni (studio dell'originale, foto, copertina) sta in `" + cartella + "/LEGGIMI.md`.",
    "",
    "- Il gioco: `js/games/" + id + ".js` (si scrive nelle parti «QUI»). Le prove: `.agents/skills/prova-nel-browser/" + id + "/prove.js` (`" + lista + "`).",
    ""
  ].join("\n"));

  // ---- 5. la cartella di lavoro col LEGGIMI (fuori dal progetto: non va in git) ----
  let leggimi = "";
  try {
    const fl = path.join(cartella, "LEGGIMI.md");
    if (fs.existsSync(fl)) leggimi = "(c'era già, non l'ho toccato)";
    else { fs.mkdirSync(cartella, { recursive: true }); fs.writeFileSync(fl, testoLeggimi()); leggimi = "creato"; }
  } catch (e) { leggimi = "NON creato (" + e.message + "): fallo a mano"; }

  // ---- 6. la lista corta ----
  const nodo = '"C:\\Program Files\\nodejs\\node.exe"';
  console.log([
    "✅ Creato «" + nome + "» (" + id + "): " + MIN + (MAX !== MIN ? "-" + MAX : "") + " giocatori, " + cat + ", " + (ONLINE && LOCALE ? "online e sullo stesso telefono" : ONLINE ? "solo online" : "solo sullo stesso telefono") + ", nascosto (lo vede solo IL PAPPONE).",
    "   js/games/" + id + ".js · js/elenco-giochi.js (pezzo, frase, scheda) · js/core.js (CAT_GIOCO" + (ONLINE ? ", GIOCHI_ONLINE" : "") + ", GIOCHI_NASCOSTI)",
    "   prove: .agents/skills/prova-nel-browser/" + id + "/prove.js (" + lista + ") · docs/giochi/" + id + ".md · cartella di lavoro: " + cartella + "/LEGGIMI.md " + leggimi,
    "",
    "DA FARE A MANO:",
    " 1. Studia il gioco originale e scrivilo nel LEGGIMI (§1): regole, round, cosa piaceva, cosa criticavano.",
    " 2. Scrivi il gioco nelle parti «QUI» di js/games/" + id + ".js (il resto è il contratto dell'online: non riscriverlo).",
    " 3. Regole, descrizione, frase e durata (" + (opz.frase ? "già scritte" : "oggi provvisorie") + "): in js/games/" + id + ".js e in SG.presenta di js/elenco-giochi.js.",
    " 4. Ogni volta che cambi nome, icona, giocatori o modi: " + nodo + " .agents/skills/nuovo-gioco/elenco-giochi.js",
    " 5. Prove (server statico sulla cartella del progetto, poi): " + nodo + " C:\\Users\\joetr\\sg-strumenti\\prova.js --porta 8991 --carica " + id + "/prove.js --prova " + lista,
    "    aggiornale quando il gioco ha le sue mosse (X.fine e i «QUI» nel file) e aggiungi le tue.",
    " 6. La copertina: il testo per Gemini è nel LEGGIMI (§5) → il proprietario la fa → carte/giochi/" + id + ".jpg (800x447).",
    aDue ? " 7. Gioco a due: per il torneo a eliminazione GIOCHI_ELIMINAZIONE (core.js), chi guarda (t.linkParams.guarda) e la partita col Bot trasmessa (t.trasmetti)." :
           " 7. Se serve: il Bot (SG.bot.prendi, nei tasti solo «Bot»), «Prova da solo» per IL PAPPONE (provaDaSolo: true), il «tira giù» (GIOCHI_SI in js/cuore/ricarica.js, solo se il gioco non trascina col dito).",
    " 8. Quando il proprietario lo approva: via da GIOCHI_NASCOSTI, la novità in cima a data/novita.js, la pagina per Google (.agents/skills/pagine-google), i trofei se li chiede.",
    " 9. Le decisioni del gioco in docs/giochi/" + id + ".md (e la sua riga nella tabella «Dove sono le decisioni di ogni gioco» in fondo ad AGENTS.md).",
    "10. A ogni salvataggio la riga nel diario di docs/cervello.md (nello stesso commit)."
  ].join("\n"));
} catch (e) {
  rimetti();
  esci("non ho creato niente (tutto rimesso com'era): " + e.message);
}

function testoLeggimi() {
  return [
    "# " + icona + " " + nome + " (id `" + id + "`)",
    "",
    "Creato il " + data + " con `.agents/skills/nuovo-gioco/crea-gioco.js`: " + MIN + (MAX !== MIN ? "-" + MAX : "") + " giocatori, categoria «" + cat + "», " +
      (ONLINE && LOCALE ? "online e sullo stesso telefono" : ONLINE ? "solo online" : "solo sullo stesso telefono") + ", chi arriva tardi: «" + rit + "». Nasce NASCOSTO (lo vede solo IL PAPPONE).",
    "Il gioco: `js/games/" + id + ".js` (si scrive nelle parti «QUI»). Le prove: `.agents/skills/prova-nel-browser/" + id + "/prove.js`.",
    "",
    "## 1. L'originale studiato",
    "Regola fissa del proprietario: si prende il gioco originale e lo si migliora. Prima di scrivere codice:",
    "- Il gioco originale (nome, chi l'ha fatto) e le sue regole: round, punti, quanto dura, quanti giocatori.",
    "- Cosa piaceva (recensioni, video, forum) e cosa criticavano: i punti deboli da non copiare.",
    "- Cosa facciamo meglio: più online, più contenuti, niente tempi morti.",
    "- MAI il nome, i disegni o i testi dell'originale nel gioco (nomi protetti: mai nelle scritte).",
    "",
    "## 2. Le scelte",
    "Una riga per scelta, con chi l'ha decisa e quando (le cose che cambiano il gioco le decide il proprietario: proposte A, B, C con le foto).",
    "- (vuoto)",
    "",
    "## 3. Le prove",
    "Server statico sulla cartella del progetto (porta 8991), poi:",
    "```",
    "\"C:\\Program Files\\nodejs\\node.exe\" C:\\Users\\joetr\\sg-strumenti\\prova.js --porta 8991 --carica " + id + "/prove.js --prova " + [ONLINE && id + "-b1", ONLINE && id + "-b2", LOCALE && id + "-b3"].filter(Boolean).join(","),
    "```",
    "- " + id + "-b1/b2/b3: le prove di base (online, chi guarda, chi arriva tardi, ripresa, riserva, stesso telefono). Vanno tenute verdi.",
    "- Le prove del gioco: aggiungile nello stesso file con altri nomi (" + id + "1, " + id + "2…).",
    "",
    "## 4. Le foto",
    "Partite intere fotografate (telefono piccolo 360x640, normale 360x780, grande 412x915), prima e dopo ogni cambio: in questa cartella.",
    "",
    "## 5. La copertina (testo per Gemini)",
    "La fa il proprietario con Gemini. File finale: `carte/giochi/" + id + ".jpg`, **800x447** (Gemini la fa 16:9, si rimpicciolisce). Regole e diario delle copertine: `D:/SG-copertine/LEGGIMI.md` (lì anche `tessera.ps1`, che mostra come la taglia la tessera).",
    "Riempi la parte «SOGGETTO» col cuore del gioco (l'oggetto o il momento che lo fa riconoscere subito), poi manda tutto il testo:",
    "",
    "```",
    "Crea un'immagine orizzontale 16:9, stile illustrazione 3D lucida e moderna da videogioco (come una copertina da app store), molto pulita, ad alta definizione. Spettacolare e divertente, NON un giocattolo.",
    "",
    "SCENA: sfondo blu notte molto scuro (#0d1020) con luci AVVOLGENTI viola, porpora e rosa lampone (#e0225a): fasci di luce morbidi, bagliori sfocati, qualche scintilla. Niente persone, niente mani.",
    "",
    "SOGGETTO (al centro, un po' a destra, ben dentro i bordi; il quarto in alto a sinistra resta solo sfondo e luci): QUI — " + (opz.descrizione ? "il gioco: «" + descr + "». " : "") + "descrivi l'oggetto principale del gioco, grande, e cosa sta succedendo.",
    "",
    "IMPORTANTE:",
    "- Nessuna scritta, nessuna lettera, nessun numero, nessun logo in tutta l'immagine (se servono scritte le mettiamo noi). MAI il nome del gioco.",
    "- Il quarto più basso dell'immagine è solo pavimento lucido scuro coi riflessi viola (sfuma nel buio): le cose importanti stanno sopra.",
    "- Tutto grande e leggibile anche quando l'immagine è piccola: forme semplici, colori pieni, contrasto forte.",
    "```",
    "",
    "## Diario",
    "- " + data + " · creato con crea-gioco.js (gioco vuoto con «🏁 Fine», prove di base verdi)."
  ].join("\n") + "\n";
}
