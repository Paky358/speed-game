// 🧩 LE FOTO DEL CRUCIRUOTA COME IN TV (8 dic 2026): online in 3 (Paky tiene la partita, Giulia e Luca dal link) + Dina che guarda.
// 2 manche: la seconda è il cruciverba. Foto: la finestra, il tabellone coperto quando si gira, la consonante chiamata, Giulia che
// scrive tutte le parole (lei, chi aspetta, chi guarda), la fine della manche.
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\ruota-cruci\manche-foto.js --porta 8985 --dove D:\cartella [--mis 360x780] [--alti]
// (--alti: solo i cruciverba alti 9 righe, il caso peggiore sul telefono basso). Il gioco a volte si incastra prima di Giulia: si rifà.
// Stessa fila di prova.js.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8985), DOVE = arg.dove || path.join(__dirname, "foto"), MIS = (arg.mis || "360x780").split("x").map(Number);
fs.mkdirSync(DOVE, { recursive: true });
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia);
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-cruci-manche");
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
    const r = await page.evaluate(async ([MIS, ALTI]) => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("preferiti/ruota2.js");
      const W = window, A = window.COPIONE.aiuti;
      async function apri(nome, opz) { const w = await W.apriTel(nome, opz), f = document.getElementById("tel-" + nome); f.style.width = MIS[0] + "px"; f.style.height = MIS[1] + "px"; w.dispatchEvent(new w.Event("resize")); return w; }
      function tocca(w, b) { const Ev = w.PointerEvent || w.MouseEvent; ["pointerdown", "pointerup"].forEach(t => b.dispatchEvent(new Ev(t, { bubbles: true, cancelable: true, pointerId: 5, pointerType: "touch", isPrimary: true }))); b.click(); }
      const vis = (w, e) => e && e.getClientRects().length && w.getComputedStyle(e).visibility !== "hidden";
      const tasto = (w, re) => [].find.call(w.document.querySelectorAll(".ru-azioni button, button"), b => re.test(b.textContent) && !b.disabled && vis(w, b));
      const lettera = (w, L) => [].find.call(w.document.querySelectorAll(".ru-qwerty .ru-btn.lettera"), b => b.textContent === L && !b.disabled && vis(w, b));
      const P = await apri("Paky", { x: 0, spiaRv: true, spiega: true, prima: w => { w.__impR = { manche: 2, prenota: false, express: false, veloce: false, mistero: false, finale: false, cruci: true }; } });
      const C = await W.apriStanza(P, "La Ruota della Fortuna");
      if (ALTI) { await W.aspetta(() => P.SG_RUOTA_CRUCI, 10000); const l = P.SG_RUOTA_CRUCI, a = l.filter(x => x.h >= 9); l.splice(0, l.length, ...a); }
      const G = await apri("Giulia", { hash: "gioco=ruota&stanza=" + C, x: 200 }), L = await apri("Luca", { hash: "gioco=ruota&stanza=" + C, x: 400 });
      await W.aspetta(() => A.contaDentro(W.vmDi(C) || {}) >= 3, 15000); await W.dorme(800);
      await W.aspetta(() => W.clicca(P, /Comincia/), 6000);
      const D = await apri("Dina", { hash: "gioco=ruota&stanza=" + C + "&guarda=1", x: 600 });
      const Q = () => P.__RUOTA && P.__RUOTA.ultima, vm = () => W.vmDi(C) || {};
      await W.aspetta(() => (vm().giocatori || []).length === 3, 30000);
      const ID = { Paky: "host" }; (vm().giocatori || []).forEach(g => { if (g.nome !== "Paky") ID[g.nome] = g.id; });
      const nomeDi = id => Object.keys(ID).filter(n => ID[n] === id)[0];
      const az = (n, a, x) => { if (n === "Paky") { if (P.__cbR) P.__cbR.onMsg("host", { t: "azione", a, x }); } else W.reteDi(n).invia({ t: "azione", a, x }); };
      const avanti = () => { const k = vm().kAv; ["Paky", "Luca", "Giulia"].forEach(n => az(n, "avanti", k)); };
      // manche 1: chi è di turno risolve subito
      await W.aspetta(() => { const q = Q(); if (q && q.fase === "spiega") avanti(); return q && q.fase === "gira" && q.manche === 1 && !vm().sigla; }, 60000, 600);
      let chi = nomeDi(Q().giocatori[Q().turno].id); az(chi, "risolvi"); await W.dorme(300); az(chi, "soluzione", Q().frase);
      await W.aspetta(() => Q().fase === "finemanche", 8000); avanti();
      // la finestra del CruciRuota
      if (!await W.aspetta(() => Q().manche === 2 && Q().fase === "spiega", 15000)) return "non arriva la finestra";
      await W.dorme(1200); await window.__foto("Giulia", "finestra");
      avanti();
      await W.aspetta(() => Q().fase === "gira" && Q().cruci, 10000); await W.dorme(1500);
      // chi è di turno: la foto con la ruota che si sveglia, poi Luca deve chiamare una consonante
      chi = nomeDi(Q().giocatori[Q().turno].id);
      await window.__foto(chi, "gira-tocca"); await window.__foto("Dina", "gira-guarda");
      // si arriva a una consonante chiamata da chi è di turno (se esce uno spicchio speciale si rigira)
      let Lc = null;
      for (let k = 0; k < 20 && !Lc; k++) {
        const q = Q(); chi = nomeDi(q.giocatori[q.turno].id);
        if (q.fase === "gira") { az(chi, "gira", { f: 0.5, d: 1 }); await W.aspetta(() => Q().fase !== "girando" && Q().fase !== "gira" || Q().giocatori[Q().turno].id !== ID[chi], 14000, 300); await W.dorme(600); }
        if (Q().fase === "consonante") {
          await W.dorme(800); await window.__foto(chi, "consonante-chi");
          Lc = "NRTLSCDMPVGBFZ".split("").filter(x => Q().occ(x) > 1 && !Q().chiamate[x])[0] || "NRTLSCDMPVGBFZ".split("").filter(x => Q().occ(x) > 0 && !Q().chiamate[x])[0];
          az(chi, "lettera", Lc);
        }
      }
      await W.dorme(2500);
      await window.__foto("Paky", "lettera-aspetta"); await window.__foto("Dina", "lettera-guarda");
      // un'altra lettera che c'è (così le parole si leggono un po'), poi Giulia risolve
      for (let k = 0; k < 30; k++) {
        const q = Q(); if (q.fase !== "gira" && q.fase !== "consonante") { await W.dorme(500); continue; }
        const n = nomeDi(q.giocatori[q.turno].id);
        if (n === "Giulia" && q.fase === "gira" && Object.keys(q.chiamate).length >= 3) break;
        if (q.fase === "gira") {
          if (n === "Giulia" || Object.keys(q.chiamate).length < 3) { az(n, "gira", { f: 0.5, d: 1 }); await W.aspetta(() => Q().fase !== "girando", 14000, 300); await W.dorme(400); continue; }
          az(n, "risolvi"); await W.dorme(250); az(n, "soluzione", "SBAGLIATA"); await W.dorme(700); continue;
        }
        const lt = "NRTLSCDMPVGBFZ".split("").filter(x => q.occ(x) > 0 && !q.chiamate[x])[0] || "Q";
        az(n, "lettera", n === "Giulia" || Object.keys(q.chiamate).length < 3 ? lt : "QXWKJY".split("").filter(x => !q.chiamate[x])[0]); await W.dorme(1500);
      }
      if (nomeDi(Q().giocatori[Q().turno].id) !== "Giulia" || Q().fase !== "gira") return "non tocca a Giulia (fase " + Q().fase + ")";
      await W.dorme(1200);
      const br = tasto(G, /Risolvi/); if (!br) return "Giulia non ha Risolvi"; tocca(G, br);
      await W.aspetta(() => Q().fase === "risolvi", 4000); await W.dorme(600);
      await window.__foto("Giulia", "scrive-inizio");
      const tab = vm().tab, R = G.__RUOTA, ord = R.ordineBuchi(tab), buchi = []; for (let i = 0; i < tab.length; i++) if (tab.charAt(i) === "_") buchi.push(i);
      const seq = ord.map(b => buchi[b]), frase = Q().frase;
      for (let k = 0; k < seq.length; k++) {
        const b = lettera(G, frase.charAt(seq[k]).normalize("NFD").charAt(0)); if (b) { tocca(G, b); await W.dorme(90); }
        if (k === Math.floor(seq.length / 2)) { await W.dorme(700); await window.__foto("Giulia", "scrive-chi"); await window.__foto("Luca", "scrive-aspetta"); await window.__foto("Dina", "scrive-guarda"); }
      }
      await W.dorme(500); await window.__foto("Giulia", "scritto-tutto");
      const ok = tasto(G, /✓ Risolvi/); if (ok) tocca(G, ok);
      await W.aspetta(() => Q().fase === "finemanche" || Q().classifica, 8000); await W.dorme(1500);
      await window.__foto("Giulia", "fine-chi"); await window.__foto("Paky", "fine-aspetta");
      return "fatto · «" + Q().cat + "» · " + seq.length + " caselle scritte";
    }, [MIS, !!arg.alti]);
    console.log("✅ " + r);
  } catch (e) { console.log("❗ " + (e && e.stack || e)); }
  finally { await browser.close(); lascia(); }
})();
