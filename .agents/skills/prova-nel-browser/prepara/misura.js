// 🧩 QUANTO COSTA LO SFONDO DELLA COPERTINA (6 dic 2026). Edge invisibile, nella fila delle prove (uno alla volta su tutto il PC).
// Uso: "C:\Program Files\nodejs\node.exe" misura.js --porta 8971 [--dove D:\SG-prepara-prove] [--giro 3]
// Sullo stesso telefono (360x780), «Prepariamo la partita» della Linea del tempo, computer rallentato ×4. Per A e per B: la stessa
// schermata con lo sfondo e senza (nascosto), a turno, «giro» volte, 3 s fermi ogni volta (sotto gira lo sfondo animato dell'app),
// poi lo scorrimento delle regole con e senza. Dice anche quanto ci mette a disegnare la tela (una volta sola). Scrive misura.txt.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8971), DOVE = arg.dove || "D:/SG-prepara-prove", GIRI = +(arg.giro || 3);
const OUT = path.join(DOVE, "misura.txt"); fs.writeFileSync(OUT, "Costo dello sfondo · " + new Date().toLocaleString("it-IT") + " · computer rallentato ×4, Edge senza scheda grafica\n");
const scrivi = r => { fs.appendFileSync(OUT, r + "\n"); console.log(r); };
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia);
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "misura-prepara");
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    await new Promise(r => setTimeout(r, 2000));
  }
}
const med = a => { const b = a.slice().sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : 0; };
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    for (const V of ["A", "B"]) {
      const ctx = await browser.newContext({ viewport: { width: 800, height: 900 }, deviceScaleFactor: 2, serviceWorkers: "block" });
      const page = await ctx.newPage();
      const ev = (f, a) => page.evaluate(f, a);
      await page.goto(BASE + "/sw.js", { waitUntil: "load" });
      await ev(async () => { const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
        const t = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(t.split("// ===== ESEMPIO =====")[0]);
        window.COPIONE.aiuti.pulisci(); });
      await ev(V => window.apriTel("Luca", { x: 0, prima: w => { w.__prepara = V; } }), V);
      await ev(() => window.aspetta(() => window.finestra("Luca").document.querySelector(".home [data-gioco]"), 20000));
      await ev(() => { const f = document.getElementById("tel-Luca"); f.style.transform = "none"; f.style.width = "360px"; f.style.height = "780px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); });
      await ev(() => { const w = window.finestra("Luca"), C = w.SGCuore; C.gruppo.splice(0, C.gruppo.length); C.gruppo.push({ nome: "Luca", emoji: "🙂" }, { nome: "Giulia", emoji: "🦊" }, { nome: "Marco", emoji: "🐯" });
        C.schermataSala(C.giocoDa("timeline"), { modo: "telefono" }); });
      await ev(() => window.aspetta(() => { const d = window.finestra("Luca").document; return d.querySelector(".sg-dal-gioco") && d.querySelector(".pp-tela"); }, 20000));
      await page.waitForTimeout(3000);   // (che tutto sia arrivato: immagini, gettoni)
      const disegno = await ev(() => window.finestra("Luca").__ppMs || []);
      const cdp = await ctx.newCDPSession(page); await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      const fermo = (con) => ev(con => new Promise(fine => {
        const w = window.finestra("Luca"), a = w.document.querySelector(".pp-amb"); if (a) a.style.display = con ? "" : "none";
        let prima = 0, l = [], t0 = 0;
        function passo(ts) { if (prima) l.push(ts - prima); else t0 = ts; prima = ts; if (ts - t0 > 3000) fine(l); else w.requestAnimationFrame(passo); }
        setTimeout(() => w.requestAnimationFrame(passo), 400);
      }), con);
      const scorri = (con) => ev(con => new Promise(fine => {
        const w = window.finestra("Luca"), a = w.document.querySelector(".pp-amb"), C = w.document.querySelector(".schermata > .contenuto"); if (a) a.style.display = con ? "" : "none";
        C.scrollTop = 0; let prima = 0, l = [], giu = 1;
        function passo(ts) { if (prima) l.push(ts - prima); prima = ts; C.scrollTop += 24 * giu;
          if (C.scrollTop + C.clientHeight >= C.scrollHeight - 2) giu = -1; if (giu < 0 && C.scrollTop <= 0 || l.length > 160) fine(l); else w.requestAnimationFrame(passo); }
        setTimeout(() => w.requestAnimationFrame(passo), 400);
      }), con);
      const R = { con: [], senza: [], sc: [], ss: [] };
      for (let i = 0; i < GIRI; i++) { R.con = R.con.concat(await fermo(true)); R.senza = R.senza.concat(await fermo(false)); R.sc = R.sc.concat(await scorri(true)); R.ss = R.ss.concat(await scorri(false)); }
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
      const d = l => "fotogrammi " + l.length + " · mediana " + med(l).toFixed(1) + " ms · oltre 50 ms: " + l.filter(x => x > 50).length;
      scrivi("\nSfondo " + V + " (disegnare la tela, una volta: " + disegno.join(", ") + " ms senza rallentare)");
      scrivi("  fermo, CON lo sfondo:   " + d(R.con));
      scrivi("  fermo, SENZA lo sfondo: " + d(R.senza));
      scrivi("  scorrendo, CON:         " + d(R.sc));
      scrivi("  scorrendo, SENZA:       " + d(R.ss));
      await ctx.close();
    }
  } finally { await browser.close(); lascia(); }
  process.exit(0);
})().catch(e => { scrivi("ERRORE " + (e && e.stack || e)); lascia(); process.exit(1); });
