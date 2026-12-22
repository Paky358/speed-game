// 🔢 OGNUNO IL SUO POSTO NELLA CLASSIFICA (13 dic 2026). Edge invisibile, nella fila di prova.js (uno alla volta).
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\classifica\posti.js --porta 8991 --dove D:\SG-asta-prove\posti\dopo
// Telefono «Luca» 360x780, profili FINTI (niente account veri): 70 schede, in fondo 12 a ZERO trofei con livelli diversi
// (prima erano tutti «55°»), due gemelli uguali in tutto (due numeri di fila: mai numeri ripetuti, 13 dic), un gruppo a pari trofei con metalli diversi.
// po1 (Generale): posti mai ripetuti, nemmeno tra i gemelli, a pari trofei prima i metalli più rari, poi Prestigio e livello, poi il nome.
// po2 (Trofei → 👥 Amici): le stesse regole con «tu» in mezzo a un pari merito. po3: non tra i primi 100 = «–» in fondo.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8991), DOVE = arg.dove || path.join(__dirname, "foto-posti");
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt"); fs.writeFileSync(DIARIO, "");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "posti-classifica");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
let errori = 0;
const no = m => { errori++; scriviD("  NO  " + m); }, si = m => scriviD("  OK  " + m);
const SCATOLA = "(function(w){var d=w.document;return [].slice.call(d.querySelectorAll('*')).find(function(e){return e.scrollHeight>e.clientHeight+20&&/auto|scroll/.test(w.getComputedStyle(e).overflowY);})||d.scrollingElement;})";
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1000, height: 900 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => no("errore pagina: " + e.message));
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => { const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      const t = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(t.split("// ===== ESEMPIO =====")[0]);
      window.COPIONE.aiuti.pulisci(); });
    const ev = (f, a) => page.evaluate(f, a);
    await ev(() => window.apriTel("Luca", { x: 0 }));
    if (!await ev(() => window.aspetta(() => { const w = window.finestra("Luca"); return w && w.document.querySelector(".home [data-gioco]"); }, 20000))) throw new Error("la home non arriva");
    await ev(() => { const f = document.getElementById("tel-Luca"); f.style.transform = "none"; f.style.width = "360px"; f.style.height = "780px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); });
    // le schede finte: 70 persone; Luca (tu) ha i trofei che ha il profilo finto
    await ev(() => {
      const w = window.finestra("Luca"), N = w.SGNube, ORA = Date.now();
      const tutte = [];
      function sch(i, nome, tr, liv, livello, prest) { return { uid: "F" + i, nome: nome, trofei: tr, liv: Object.assign({ platino: 0, diamante: 0, oro: 0, argento: 0, bronzo: 0 }, liv), livello: livello, prestigio: prest || 0, agg: ORA - 864e5, emoji: "🙂" }; }
      for (let i = 0; i < 50; i++) tutte.push(sch(i, "Giocatore " + (i + 1), 60 - i, { oro: Math.max(0, 5 - (i >> 3)), bronzo: 10 }, 30 - (i >> 1)));
      // pari trofei (8) con metalli diversi: Zeta ha un platino → davanti a tutti i suoi pari
      tutte.push(sch(50, "Alfa", 8, { bronzo: 8 }, 20), sch(51, "Zeta", 8, { platino: 1, bronzo: 7 }, 3), sch(52, "Beta", 8, { oro: 1, bronzo: 7 }, 5), sch(53, "Gamma", 8, { bronzo: 8 }, 20, 1));
      // in fondo a zero trofei, livelli diversi (prima tutti «59°»), più due gemelli uguali in tutto
      const z = ["Mr. Fletcher", "Anna", "Bruno", "Carla", "Dario", "Elisa", "Fabio", "Gina", "Ivo", "Lia"];
      z.forEach((n, k) => tutte.push(sch(60 + k, n, 0, {}, 6 + ((k * 7) % 10))));
      tutte.push(sch(70, "Gemello A", 0, {}, 1), sch(71, "Gemello B", 0, {}, 1));
      w.__tutte = tutte;
      const p = N.profilo(); if (p) p.level = 5;   // (Luca a zero trofei ma livello 5: non è gemello di nessuno)
      N.classificaGenerale = n => Promise.resolve(tutte.slice().sort((a, b) => b.trofei - a.trofei).slice(0, n || 100));
      N.richieste = () => Promise.resolve({ arrivate: [], inviate: [] });
    });
    async function leggi() {
      return ev(() => { const d = window.finestra("Luca").document;
        return [].slice.call(d.querySelectorAll(".am-corpo .am-riga")).map(x => ({ pos: x.querySelector(".am-pos").textContent, nome: x.querySelector(".am-nome").textContent.replace(" (tu)", ""), tu: x.classList.contains("io") })); });
    }
    function posN(p) { return p === "🥇" ? 1 : p === "🥈" ? 2 : p === "🥉" ? 3 : parseInt(p, 10) || 0; }
    function controlla(r, nome, gemelli) {
      const nums = r.map(x => posN(x.pos));
      const doppi = []; nums.forEach((n, i) => { if (i && n === nums[i - 1]) doppi.push(r[i - 1].nome + " e " + r[i].nome + " (" + r[i].pos + ")"); });
      const gem = doppi.filter(d => /Gemello A e Gemello B/.test(d));
      (doppi.length === gem.length && gem.length === (gemelli ? 1 : 0)) ? si(nome + ": nessun posto ripetuto" + (gemelli ? ", tranne i due gemelli uguali in tutto" : "")) : no(nome + ": posti ripetuti: " + doppi.join("; "));
      const salti = []; nums.forEach((n, i) => { if (i && n !== nums[i - 1] && n !== i + 1) salti.push(r[i].nome + " " + r[i].pos + " (atteso " + (i + 1) + ")"); });
      !salti.length ? si(nome + ": i posti vanno da 1 in giù senza buchi") : no(nome + ": posti sbagliati: " + salti.slice(0, 5).join("; "));
      return nums;
    }
    // ---- po1: Generale ----
    await ev(() => window.finestra("Luca").SGCuore.schermataAmici("generale"));
    if (!await ev(() => window.aspetta(() => window.finestra("Luca").document.querySelectorAll(".am-corpo .am-riga").length > 50, 10000))) no("le righe non arrivano");
    await page.waitForTimeout(600);
    const r1 = await leggi();
    scriviD("po1 Generale: " + r1.length + " righe · fondo: " + r1.slice(-13).map(x => x.pos + " " + x.nome).join(", "));
    controlla(r1, "po1", false);
    const gA = r1.findIndex(x => x.nome === "Gemello A"), gB = r1.findIndex(x => x.nome === "Gemello B");
    (gB === gA + 1 && posN(r1[gB].pos) === posN(r1[gA].pos) + 1) ? si("po1: i gemelli uguali in tutto hanno due numeri di fila (" + r1[gA].pos + ", " + r1[gB].pos + ")") : no("po1: gemelli " + (r1[gA] || {}).pos + " e " + (r1[gB] || {}).pos);
    const ordine = r1.map(x => x.nome);
    const i8 = ["Zeta", "Beta", "Gamma", "Alfa"].map(n => ordine.indexOf(n));
    (i8[0] < i8[1] && i8[1] < i8[2] && i8[2] < i8[3]) ? si("po1: a 8 trofei prima il platino, poi l'oro, poi il Prestigio, poi il resto") : no("po1: a 8 trofei l'ordine è " + ["Zeta", "Beta", "Gamma", "Alfa"].map((n, k) => n + "@" + i8[k]).join(" "));
    const zero = r1.filter(x => w0(x.nome));
    function w0(n) { return ["Mr. Fletcher", "Anna", "Bruno", "Carla", "Dario", "Elisa", "Fabio", "Gina", "Ivo", "Lia", "Gemello A", "Gemello B"].indexOf(n) >= 0; }
    const livZ = await ev(n => { const t = window.finestra("Luca").__tutte; return n.map(x => (t.find(s => s.nome === x) || {}).livello); }, zero.map(x => x.nome));
    livZ.every((l, i) => !i || l <= livZ[i - 1]) && livZ.length === 12 ? si("po1: a zero trofei prima chi ha il livello più alto (" + livZ.join(" ") + ")") : no("po1: a zero trofei i livelli non scendono: " + livZ.join(" "));
    await page.screenshot({ path: path.join(DOVE, "generale-cima.png"), clip: { x: 0, y: 0, width: 360, height: 780 } });
    await ev(S => { const w = window.finestra("Luca"), b = eval(S)(w); b.scrollTop = b.scrollHeight; }, SCATOLA);
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(DOVE, "generale-fondo.png"), clip: { x: 0, y: 0, width: 360, height: 780 } });
    // ---- po3: non tra i primi 100 → in fondo, senza numero ----
    await ev(() => { const w = window.finestra("Luca"), N = w.SGNube, t = w.__tutte, molti = [];
      for (let i = 0; i < 100; i++) molti.push(Object.assign({}, t[0], { uid: "M" + i, nome: "Forte " + i, trofei: 500 - i, livello: 40 }));
      N.classificaGenerale = n => Promise.resolve(molti.slice(0, n || 100)); w.SGCuore.schermataAmici("generale"); });
    await ev(() => window.aspetta(() => window.finestra("Luca").document.querySelector(".am-sep"), 8000));
    const r3 = await leggi();
    const ult = r3[r3.length - 1];
    (r3.length === 101 && ult.tu && ult.pos === "–" && posN(r3[99].pos) === 100) ? si("po3: fuori dai primi 100, «tu» in fondo con «–» dopo il 100°") : no("po3: righe " + r3.length + ", ultima " + JSON.stringify(ult) + ", 100ª " + (r3[99] || {}).pos);
    // ---- po2: Amici, «tu» a pari trofei coi tuoi amici ----
    const mio = await ev(() => { const w = window.finestra("Luca"), N = w.SGNube, p = N.profilo(), io = w.SGCuore.trofeiSbloccati ? Object.keys(w.SGCuore.trofeiSbloccati(p)).length : 0, t = w.__tutte;
      const amici = [Object.assign({}, t[60], { uid: "A1", nome: "Sotto", trofei: io, livello: 1 }), Object.assign({}, t[60], { uid: "A2", nome: "Sopra", trofei: io, livello: 99 }), Object.assign({}, t[0], { uid: "A3", nome: "Capo", trofei: io + 20 })];
      N.amici = () => amici.map(a => a.uid); N.schede = () => Promise.resolve(amici); w.SGCuore.schermataAmici("generale"); w.document.querySelectorAll(".cl-trofei .cl-sw button")[1].click(); return { io: io, liv: p.level };
    });
    await ev(() => window.aspetta(() => window.finestra("Luca").document.querySelectorAll(".am-corpo .am-riga").length >= 4, 8000));
    await page.waitForTimeout(500);
    const r2 = await leggi();
    scriviD("po2 Amici (tu: " + mio.io + " trofei, livello " + mio.liv + "): " + r2.map(x => x.pos + " " + x.nome + (x.tu ? " (tu)" : "")).join(", "));
    controlla(r2, "po2");
    const ord2 = r2.map(x => x.tu ? "tu" : x.nome).join(",");
    ord2 === "Capo,Sopra,tu,Sotto" ? si("po2: tu tra chi ha più livello e chi ne ha meno, a pari trofei") : no("po2: ordine " + ord2 + " (atteso Capo,Sopra,tu,Sotto)");
    await page.screenshot({ path: path.join(DOVE, "amici.png"), clip: { x: 0, y: 0, width: 360, height: 780 } });
  } finally { await browser.close(); lascia(); }
  scriviD(errori ? "\nNO: " + errori : "\nTUTTO OK");
  process.exit(errori ? 1 : 0);
})().catch(e => { scriviD("❗ " + e.message); lascia(); process.exit(2); });
