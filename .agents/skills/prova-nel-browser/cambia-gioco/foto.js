// 🎮 LE FOTO DI «CAMBIA GIOCO DALLA SALETTA» (14 dic 2026, #81 del registro). Edge invisibile, nella stessa fila di prova.js
// (uno alla volta su tutto il PC). Profili finti (telefoni-finti.js), mai account veri. Il server della copia acceso sulla porta.
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\cambia-gioco\foto.js --porta 8981 --dove D:\SG-cambia-gioco-prove\foto --nome prima
//        [--mis 360x640,412x915] [--giochi quiz,tris]
// Per ogni gioco e misura: Paky apre il gioco «Online» (la Sala nasce e si va dritti nella saletta del gioco), entra Giulia; foto della
// saletta di Paky, poi Paky tocca ‹ (foto della domanda), poi (se c'è) «Cambia gioco» (foto di Paky e di Giulia).
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8981), DOVE = arg.dove || "D:/SG-cambia-gioco-prove/foto", NOME = arg.nome || "foto";
const MISURE = (arg.mis || "360x640,412x915").split(",").map(m => m.split("x").map(Number));
const GIOCHI = (arg.giochi || "quiz").split(",");
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt"); fs.appendFileSync(DIARIO, "\n==== " + new Date().toLocaleString("it-IT") + " · " + NOME + " · " + GIOCHI.join(",") + "\n");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-cambia-gioco");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    for (const [LW, LH] of MISURE) for (const G of GIOCHI) {
      const ctx = await browser.newContext({ viewport: { width: Math.max(1400, 2 * MISURE[0][0] + 40), height: Math.max(1000, MISURE[0][1]) }, deviceScaleFactor: 2, serviceWorkers: "block" });
      const page = await ctx.newPage();
      page.on("pageerror", e => scriviD("❗ errore pagina: " + e.message));
      await page.goto(BASE + "/sw.js", { waitUntil: "load" });
      await page.evaluate(async () => { const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
        const t = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(t.split("// ===== ESEMPIO =====")[0]);
        window.COPIONE.aiuti.pulisci(); clearInterval(window.__autoConferma); window.__autoConferma = null; window.__siFermo = true; });
      const ev = (f, a) => page.evaluate(f, a);
      const foto = async (nome, x) => { await page.waitForTimeout(700); const f = path.join(DOVE, NOME + "-" + LW + "x" + LH + "-" + G + "-" + nome + ".png"); await page.screenshot({ path: f, clip: { x: x || 0, y: 0, width: LW, height: LH } }); };
      const tel = async (nome, x, opz) => {
        await ev(([n, x, o]) => window.apriTel(n, Object.assign({ x: x, salaSempre: true, senzaVecchiaSala: true }, o || {})), [nome, x, opz || null]);
        if (!await ev(([n, sel]) => window.aspetta(() => { const w = window.finestra(n); return w && w.document.querySelector(sel); }, 20000), [nome, (opz && opz.hash) ? ".saletta-schermo, .schermata" : ".home [data-gioco]"])) throw new Error("la home di " + nome + " non arriva");
        await ev(([n, w0, h0, x]) => { const f = document.getElementById("tel-" + n); f.style.transform = "none"; f.style.left = x + "px"; f.style.top = "0px"; f.style.width = w0 + "px"; f.style.height = h0 + "px";
          const d = f.contentWindow.document; if (!d.getElementById("senza-entrata")) { const st = d.createElement("style"); st.id = "senza-entrata"; st.textContent = ".schermata{animation:none!important} .sl-av,.sl-nome{transition:none!important}"; d.head.appendChild(st); }
          f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); }, [nome, LW, LH, x]);
        await page.waitForTimeout(300);
      };
      await tel("Paky", 0);
      await ev(G => { const w = window.finestra("Paky"); w.SGCuore.sceltoModo(w.SGCuore.giocoDa(G), { modo: "online" }); }, G);
      const cod = await ev(() => window.aspetta(() => { const w = window.finestra("Paky"); const c = w.SGCuore.sala && w.SGCuore.sala.codice; return c && /^[A-Z0-9]{4}$/.test(c) ? c : null; }, 20000));
      if (!cod) { scriviD("NO " + G + ": la Sala non nasce"); await ctx.close(); continue; }
      const nelGioco = () => ev(G => window.aspetta(() => { const w = window.finestra("Paky"); return w.SGCuore.sala && w.SGCuore.sala.gioco === G && w.document.querySelector(".saletta-schermo .sl-go"); }, 8000), G);
      if (!await nelGioco()) { await ev(G => { const w = window.finestra("Paky"); w.SGCuore.salaPreparaGioco(w.SGCuore.giocoDa(G)); }, G); await nelGioco(); }
      await tel("Giulia", LW + 20, { hash: "sala=" + cod });
      await ev(() => window.aspetta(() => window.finestra("Paky").document.querySelectorAll(".saletta-schermo .sl-fig").length >= 2, 15000));
      await page.waitForTimeout(1500);
      await foto("1-saletta-paky");
      await foto("1-saletta-giulia", LW + 20);
      // il ‹ di Paky
      await ev(() => { const w = window.finestra("Paky"); const b = w.document.querySelector(".saletta-schermo .testa [aria-label='Indietro']"); if (b) b.click(); });
      await page.waitForTimeout(900);
      const dom = await ev(() => { const f = window.finestra("Paky").document.querySelector(".conferma-sfondo"); return f ? f.innerText.replace(/\s+/g, " ").trim() : "(nessuna domanda)"; });
      scriviD(LW + "x" + LH + " " + G + " · ‹ di Paky: " + dom);
      await foto("2-indietro-paky");
      await ev(() => { const f = window.finestra("Paky").document.querySelector(".conferma-sfondo"); if (f) f.remove(); });
      // «Cambia gioco» (se c'è)
      const c = await ev(() => { const w = window.finestra("Paky"); const b = [].filter.call(w.document.querySelectorAll(".saletta-schermo button"), b => /Cambia gioco/.test(b.textContent))[0]; if (b) b.click(); return !!b; });
      scriviD(LW + "x" + LH + " " + G + " · tasto «Cambia gioco» nella saletta: " + (c ? "sì" : "no"));
      if (c) {
        await page.waitForTimeout(1800);
        await foto("3-cambia-paky");
        await foto("3-cambia-giulia", LW + 20);
      }
      await ctx.close();
    }
  } finally { await browser.close(); lascia(); }
  scriviD("fine");
  process.exit(0);
})().catch(e => { scriviD("ERRORE " + (e && e.stack || e)); lascia(); process.exit(1); });
