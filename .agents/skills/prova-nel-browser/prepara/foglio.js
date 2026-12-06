// 🧩 I FOGLI DI «PREPARIAMO LA PARTITA»: le foto di foto.js messe una accanto all'altra (oggi, proposta A, proposta B).
// Uso: "C:\Program Files\nodejs\node.exe" foglio.js --da D:\SG-prepara-prove\foto --a D:\SG-prepara-prove\fogli
// Per ogni gioco e misura un foglio con tre righe (Oggi · A · B); poi un foglio solo con lo sfondo A e B dei tre giochi.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const DA = arg.da || "D:/SG-prepara-prove/foto", A = arg.a || "D:/SG-prepara-prove/fogli";
fs.mkdirSync(A, { recursive: true });
// --giochi id:Nome,id:Nome (di partenza i tre della proposta); --righe prima,B (le righe del foglio; «B» si chiama «Dopo» se non c'è «A»)
const NOMI = {}; (arg.giochi || "timeline:La linea del tempo,astafanta:Mini Asta del Fanta,impostore:L'Infiltrato").split(",").forEach(x => { const [k, n] = x.split(":"); NOMI[k] = n || k; });
const RIGHE = (arg.righe || "prima,A,B").split(",");
const PASSI_PRIMA = [["1-giocatori", "Chi gioca («La sala»)"], ["2-regole", "Regole"], ["2b-regole-meta", "Regole (a metà)"], ["3-regole-fondo", "Regole (in fondo)"], ["4-saletta", "Online: la saletta"], ["5-finestra-regole", "Online: finestra regole"], ["6-finestra-fondo", "Finestra (in fondo)"]];
const PASSI_DOPO = [["1-prepara", "Prepariamo la partita"], ["1c-altre-aperte", "«Altre regole» aperte"], ["1b-prepara-meta", "(a metà)"], ["2-prepara-fondo", "(in fondo)"], ["3-aggiungi", "Il «+»: nuovo giocatore"], ["4-saletta", "Online: la saletta"], ["5-finestra-regole", "Online: finestra regole"], ["6-finestra-fondo", "Finestra (in fondo)"]];
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foglio-prepara");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const img = f => "data:image/png;base64," + fs.readFileSync(f).toString("base64");
function riga(tit, V, alto, G, passi, W) {
  const celle = passi.map(([k, t]) => { const f = path.join(DA, V + "-" + alto + "-" + G + "-" + k + ".png"); return fs.existsSync(f) ? `<div class="c"><div class="t">${t}</div><img src="${img(f)}" style="width:${W}px"></div>` : ""; }).join("");
  return celle ? `<div class="r"><div class="rt">${tit}</div><div class="rc">${celle}</div></div>` : "";
}
(async () => {
  await turno();
  const b = await chromium.launch({ channel: "msedge", headless: true });
  const p = await (await b.newContext({ viewport: { width: 2400, height: 1400 }, deviceScaleFactor: 1 })).newPage();
  const STILE = `<style>body{margin:0;background:#0b0d1a;font:700 20px system-ui;color:#f4f5fb}#g{display:inline-flex;flex-direction:column;gap:22px;padding:22px}
    h1{margin:0 0 4px;font-size:30px}.r{display:flex;gap:16px;align-items:flex-start}.rt{width:120px;flex:0 0 auto;font-size:24px;color:#ff6d97;padding-top:34px}
    .rc{display:flex;gap:14px}.c{display:flex;flex-direction:column;gap:6px}.c img{border-radius:12px;box-shadow:0 0 0 1px #2a3050;display:block}.t{font-size:17px;color:#a6acc8;height:24px}</style>`;
  const alti = [...new Set(fs.readdirSync(DA).map(f => (/^[^-]+-(\d+)-/.exec(f) || [])[1]).filter(Boolean))];
  for (const alto of alti) for (const G of Object.keys(NOMI)) {
    const W = 300, conA = RIGHE.indexOf("A") >= 0, corpo = RIGHE.map(V => V === "prima" ? riga("Prima", "prima", alto, G, PASSI_PRIMA, W) : riga(V === "B" && !conA ? "Dopo" : "Proposta " + V, V, alto, G, PASSI_DOPO, W)).join("");
    if (!corpo) continue;
    await p.setContent(`<html><body>${STILE}<div id="g"><h1>${NOMI[G]} · telefono 360×${alto}</h1>${corpo}</div></body></html>`);
    await p.waitForTimeout(300);
    const out = path.join(A, G + "-" + alto + ".png"); await (await p.$("#g")).screenshot({ path: out }); console.log("ok " + out);
  }
  // lo sfondo: A e B affiancati, la prima schermata di ogni gioco e la saletta
  if (RIGHE.indexOf("A") >= 0) for (const alto of alti) {
    let corpo = "";
    for (const V of ["A", "B"]) corpo += `<div class="r"><div class="rt">Sfondo ${V}</div><div class="rc">` + Object.keys(NOMI).map(G => ["1-prepara", "4-saletta"].map(k => { const f = path.join(DA, V + "-" + alto + "-" + G + "-" + k + ".png"); return fs.existsSync(f) ? `<div class="c"><div class="t">${NOMI[G]}${k === "4-saletta" ? " · saletta" : ""}</div><img src="${img(f)}" style="width:280px"></div>` : ""; }).join("")).join("") + `</div></div>`;
    await p.setContent(`<html><body>${STILE}<div id="g"><h1>Lo sfondo: A (appena accennata) e B (più presente) · 360×${alto}</h1>${corpo}</div></body></html>`);
    await p.waitForTimeout(300);
    const out = path.join(A, "sfondo-A-B-" + alto + ".png"); await (await p.$("#g")).screenshot({ path: out }); console.log("ok " + out);
  }
  await b.close(); lascia();
})();
