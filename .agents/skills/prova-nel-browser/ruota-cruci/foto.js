// 🧩 LE FOTO DEL CRUCIRUOTA (28 nov 2026): online in 3 (Paky tiene la partita, Giulia e Luca dal link) + Dina che guarda col link.
// Solo CruciRuota prima di ogni manche. Foto: mentre escono le lettere (chi aspetta, chi guarda), Giulia che prenota e scrive una
// parola (lei e chi aspetta, che vede le lettere dal vivo), la parola trovata, la fine del gioco veloce.
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\ruota-cruci\foto.js --porta 8977 --dove D:\cartella [--mis 360x780]
// (va anche su una copia vecchia del gioco: le parole una per riga). Stessa fila di prova.js.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8977), DOVE = arg.dove || path.join(__dirname, "foto"), MIS = (arg.mis || "360x780").split("x").map(Number);
fs.mkdirSync(DOVE, { recursive: true });
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia);
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-cruci");
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    await new Promise(r => setTimeout(r, 2000));
  }
}
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1900, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => console.log("❗ errore pagina: " + e.message));
    let nf = 0;
    await page.exposeFunction("__foto", async (nome, cosa) => {
      await page.evaluate(([n]) => { document.querySelectorAll("iframe").forEach(f => { const s = f.id === "tel-" + n; f.style.zIndex = s ? 9999 : 1; f.style.visibility = s ? "visible" : "hidden"; if (s) { f.__vec = f.__vec || f.style.left + "|" + f.style.top; f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; } }); }, [nome]);
      await page.waitForTimeout(150);
      const file = String(++nf).padStart(2, "0") + "-" + cosa + "-" + MIS.join("x") + ".png";
      await page.screenshot({ path: path.join(DOVE, file), clip: { x: 0, y: 0, width: MIS[0], height: MIS[1] } });
      await page.evaluate(() => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = "visible"; if (f.__vec) { const p = f.__vec.split("|"); f.style.left = p[0]; f.style.top = p[1]; delete f.__vec; } }); });
      console.log("📸 " + file);
    });
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    const r = await page.evaluate(async (MIS) => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("preferiti/ruota2.js");
      const W = window, A = window.COPIONE.aiuti;
      async function apri(nome, opz) { const w = await W.apriTel(nome, opz), f = document.getElementById("tel-" + nome); f.style.width = MIS[0] + "px"; f.style.height = MIS[1] + "px"; w.dispatchEvent(new w.Event("resize")); return w; }
      function tocca(w, b) { const Ev = w.PointerEvent || w.MouseEvent; ["pointerdown", "pointerup"].forEach(t => b.dispatchEvent(new Ev(t, { bubbles: true, cancelable: true, pointerId: 5, pointerType: "touch", isPrimary: true }))); b.click(); }
      const vis = (w, e) => e && e.getClientRects().length && w.getComputedStyle(e).visibility !== "hidden";
      const P = await apri("Paky", { x: 0, spiaRv: true, prima: w => { w.__impR = { manche: 3, prenota: true, express: true, veloce: false, mistero: false, finale: false }; w.__RUOTA_SCALETTA = ["cruci", "cruci", "cruci"]; } });
      const C = await W.apriStanza(P, "La Ruota della Fortuna");
      const G = await apri("Giulia", { hash: "gioco=ruota&stanza=" + C, x: 200 }), L = await apri("Luca", { hash: "gioco=ruota&stanza=" + C, x: 400 });
      await W.aspetta(() => A.contaDentro(W.vmDi(C) || {}) >= 3, 15000); await W.dorme(800);
      await W.aspetta(() => W.clicca(P, /Comincia/), 6000);
      const D = await apri("Dina", { hash: "gioco=ruota&stanza=" + C + "&guarda=1", x: 600 });
      const Q = await W.aspetta(() => { const x = P.__RUOTA && P.__RUOTA.ultima; return x && x.fase === "lampo" && x.lampo && x.lampo.n >= 1 ? x : null; }, 60000);
      if (!Q) return "la partita non arriva al CruciRuota";
      await W.aspetta(() => Q.lampo.n >= 9, 30000); await W.dorme(600);
      await window.__foto("Paky", "lettere-aspetta"); await window.__foto("Dina", "lettere-guarda");
      // Giulia prenota e scrive la parola con più lettere scoperte
      const bp = await W.aspetta(() => [].find.call(G.document.querySelectorAll(".ru-btn.prenoto"), b => vis(G, b) && !b.disabled), 4000); tocca(G, bp);
      if (!await W.aspetta(() => Q.lampo.chi && Q.lampo.chi !== "host", 5000)) return "Giulia non prenota";
      await W.dorme(700);
      const tab = Q.lampoTab(), rows = tab.split("|");
      // le caselle (indice nel testo) delle parole: con lo schema (nuovo) o una per riga (vecchio)
      let par;
      if (Q.lampo.par) par = Q.lampo.par.map(p => p.celle);
      else { par = []; let i = 0; rows.forEach(r => { const c = []; for (let j = 0; j < r.length; j++) c.push(i + j); par.push(c); i += r.length + 1; }); }
      const meglio = par.map(c => ({ c, noti: c.filter(i => tab.charAt(i) !== "_").length, buchi: c.filter(i => tab.charAt(i) === "_").length })).filter(x => x.buchi).sort((a, b) => b.noti / (b.noti + b.buchi) - a.noti / (a.noti + a.buchi))[0];
      const ui = G.__RUOTA && G.__RUOTA.ui();
      function cella(k) { const nuovo = tab.indexOf("#") >= 0; let r = 0, ini = 0; for (; r < rows.length; r++) { if (k < ini + rows[r].length) break; ini += rows[r].length + 1; } const x = k - ini, x0 = Math.floor((12 - rows[r].length) / 2); return ui.celle[r * 12 + x0 + x]; }
      let scritte = 0;
      for (const k of meglio.c) {
        if (tab.charAt(k) !== "_") continue;
        const d = cella(k); if (d) { d.click(); await W.dorme(80); }
        const Lt = Q.lampo.frase.charAt(k).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const b = [].find.call(G.document.querySelectorAll(".ru-qwerty .ru-btn.lettera"), x => x.textContent === Lt && !x.disabled && vis(G, x));
        if (b) { tocca(G, b); scritte++; await W.dorme(120); }
        if (scritte === 2) { await W.dorme(500); await window.__foto("Giulia", "scrive-chi"); await window.__foto("Luca", "scrive-aspetta"); }
      }
      await W.dorme(400); await window.__foto("Giulia", "scritta-chi");
      const ok = [].find.call(G.document.querySelectorAll(".ru-azioni button"), b => /Risolvi/.test(b.textContent) && !b.disabled && vis(G, b)); if (ok) tocca(G, ok);
      await W.dorme(1500); await window.__foto("Paky", "parola-trovata-aspetta"); await window.__foto("Dina", "parola-trovata-guarda");
      await W.aspetta(() => Q.fase === "lampofine", 90000, 300); await W.dorme(900);
      await window.__foto("Paky", "fine-aspetta"); await window.__foto("Giulia", "fine-chi");
      return "fatto · " + (Q.lampo.par ? "cruciverba" : "una per riga") + " «" + Q.lampo.cat + "»";
    }, MIS);
    console.log("✅ " + r);
  } catch (e) { console.log("❗ " + (e && e.stack || e)); }
  finally { await browser.close(); lascia(); }
})();
