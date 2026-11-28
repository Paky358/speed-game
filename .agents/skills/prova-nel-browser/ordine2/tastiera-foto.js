// LE FOTO DEL CAPO CHE SCRIVE CON LA TASTIERA APERTA (Parole in Codice, 28 nov 2026). Edge invisibile, nella stessa fila di prova.js.
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\ordine2\tastiera-foto.js --porta 8996 --dove D:\SG-codice-prove\dopo
// (il server della copia acceso sulla porta). Per ogni telefono di O2K.TELEFONI la foto della parte che si vede con la tastiera
// aperta (sotto, in grigio, il posto della tastiera) e le misure nel diario.txt. Profili finti, mai account veri.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) arg[process.argv[i].slice(2)] = process.argv[i + 1];
const BASE = "http://localhost:" + (arg.porta || 8996), DOVE = arg.dove || path.join(__dirname, "foto-tastiera");
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-tastiera");
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    await new Promise(r => setTimeout(r, 2000));
  }
}
(async () => {
  await turno();
  fs.writeFileSync(DIARIO, "Parole in Codice, il capo che scrive con la tastiera aperta · " + BASE + "\n");
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1700, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => scriviD("❗ errore pagina: " + e.message));
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("ordine2/tabellone.js"); await window.COPIONE.carica("ordine2/tastiera.js");
      window.COPIONE.aiuti.pulisci();
    });
    const ev = (f, a) => page.evaluate(f, a);
    await ev(() => O2K.apri());
    const T = await ev(() => O2K.TELEFONI);
    // la foto: il telefono di Giulia in alto a sinistra, sopra gli altri; sotto la parte che si vede, il posto della tastiera
    async function foto(file, L, vede, pieno) {
      await ev(([L, vede, pieno]) => {
        document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-Giulia" ? "visible" : "hidden"; });
        const f = document.getElementById("tel-Giulia"); f.__vec = f.__vec || { l: f.style.left, t: f.style.top, tr: f.style.transform, z: f.style.zIndex };
        f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.zIndex = 9999;
        let k = document.getElementById("kb-finta"); if (!k) { k = document.createElement("div"); k.id = "kb-finta"; document.body.appendChild(k); }
        k.style.cssText = "position:fixed;left:0;z-index:9998;background:#2b2b2b;color:#bbb;font:700 14px sans-serif;display:flex;align-items:center;justify-content:center";
        k.style.top = vede + "px"; k.style.width = L + "px"; k.style.height = (pieno - vede) + "px"; k.textContent = pieno > vede ? "⌨️ tastiera" : "";
      }, [L, vede, pieno]);
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(DOVE, file + ".png"), clip: { x: 0, y: 0, width: L, height: pieno } });
      await ev(() => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = "visible"; if (f.__vec) { f.style.left = f.__vec.l; f.style.top = f.__vec.t; f.style.transform = f.__vec.tr; f.style.zIndex = f.__vec.z; delete f.__vec; } }); const k = document.getElementById("kb-finta"); if (k) k.remove(); });
    }
    // senza tastiera, com'è prima di toccare il campo
    await ev(() => O2K.misuraTel("Giulia", 360, 780)); await page.waitForTimeout(500);
    await foto("00-senza-tastiera-360x780", 360, 780, 780);
    for (let i = 0; i < T.length; i++) {
      const [L, pieno, vede, nome] = T[i];
      const su = await ev(([L, p, v]) => O2K.apre(L, p, v), [L, pieno, vede]);
      const R = await ev(() => O2K.misura());
      const f = String(i + 1).padStart(2, "0") + "-" + L + "x" + pieno + "-vede-" + vede;
      await foto(f, L, vede, pieno);
      scriviD("📸 " + f + " (" + nome + ") · tastiera " + (su ? "sì" : "NO") + " · tabellone " + R.tab + " px · caselle min " + R.minCasella + " px · scritte da " + R.fontMin + " px · file di numeri " + R.fileNumeri + " · casella " + (R.casella == null ? "—" : R.casella) + " · " +
        (R.sopra.length ? "⚠️ SOVRAPPOSTE " + R.sopra.length + ": " + R.sopra.slice(0, 5).join(", ") : "nessuna sovrapposta") + " · " + (R.dentro.length ? "⚠️ FUORI DALLA CASELLA " + R.dentro.length : "tutte dentro") +
        (R.coperte ? " · ⚠️ " + R.coperte + " sotto la barra" : "") + (R.scorre ? " · scorre (" + R.fuori + " da scorrere)" : "") + " · squadre " + (R.squadre ? "sì" : "no") + " · «Sei il capo» " + (R.ruolo ? "sì" : "no") + " · autocomplete=" + R.auto);
      // il pannellino dei numeri aperto (se c'è la casella), sui primi due telefoni
      if (i < 2 && R.casella != null) {
        await ev(() => { const w = window.finestra("Giulia"); w.document.querySelector(".or-sotto .or-numbox").click(); });
        await page.waitForTimeout(300);
        const P = await ev(() => O2K.misura());
        await foto(f + "-numeri", L, vede, pieno);
        scriviD("📸 " + f + "-numeri · pannellino " + (P.pannello ? "aperto " + P.pannelloSu + "-" + P.pannelloGiu + " px" : "NON aperto") + (P.pannelloSu < 0 ? " ⚠️ esce in alto" : ""));
        await ev(() => { const w = window.finestra("Giulia"); w.document.querySelector(".or-sotto .or-numbox").click(); });
        await page.waitForTimeout(200);
      }
    }
    await ev(() => O2K.chiude(360, 780));
    await foto("09-tastiera-chiusa-360x780", 360, 780, 780);
    const R = await ev(() => O2K.misura());
    scriviD("📸 09-tastiera-chiusa · file di numeri " + R.fileNumeri + " · casella " + R.casella + " · squadre " + (R.squadre ? "sì" : "no") + " · tastiera " + (R.tastiera ? "ancora su" : "giù"));
  } finally { await browser.close(); }
})().catch(e => { scriviD("ERRORE " + (e && e.stack || e)); process.exit(1); });
