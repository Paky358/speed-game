// 📜 Le foto della Linea del tempo sul computer (7 dic 2026): online, il computer tiene la partita con 2 amici-telefono.
// Si gioca coi tasti (mouse vero sul computer), a turno, con «✋ Rubala» e «👍 Passo»; foto a ogni momento nuovo del computer.
// Uso: node tl-foto.js --porta 8981 --dove D:/SG-computer-prove/giro2/tl/dopo --mis 1366x768,1920x1080 [--turni 12] [--ruba 1]
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8981), DOVE = arg.dove || "D:/SG-computer-prove/giro2/tl/dopo";
const MIS = (arg.mis || "1366x768,1920x1080").split(",").map(s => s.split("x").map(Number));
const TURNI = +(arg.turni || 12);
fs.mkdirSync(DOVE, { recursive: true });
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "tl-foto");
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    await new Promise(r => setTimeout(r, 2000));
  }
}
const INIT = (process.argv.includes("--stretto") ? "" : "window.__pcLargo=true;") + "(function(){var s=11>>>0;Math.random=function(){s=(s+0x6D2B79F5)>>>0;var t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};})();";
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 3060, height: 1100 }, deviceScaleFactor: 1, serviceWorkers: "block" });
    await ctx.addInitScript({ content: INIT });
    const page = await ctx.newPage();
    const errori = []; page.on("pageerror", e => errori.push(e.message));
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      const t = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(t.split("// ===== ESEMPIO =====")[0]);
    });
    const ev = (f, a) => page.evaluate(f, a), dorme = ms => page.waitForTimeout(ms);
    const X = { Pc: 0, Luca: 1940, Giulia: 2310 };
    for (const [L, H] of MIS) {
      const apri = (n, opz, l, h) => ev(async ([n, opz, l, h, x]) => {
        if (n === "Pc") COPIONE.aiuti.pulisci();
        const w = await apriTel(n, Object.assign({ x }, opz)); const f = document.getElementById("tel-" + n);
        f.style.cssText = "position:absolute;left:" + x + "px;top:0;border:0;background:#000;transform:none;width:" + l + "px;height:" + h + "px;z-index:9";
        w.dispatchEvent(new w.Event("resize")); return true;
      }, [n, opz, l, h, X[n]]);
      // il centro (in coordinate della pagina) del primo elemento che corrisponde, visibile
      const dove = (n, sel, re, ultimo) => ev(([n, sel, src, x0, ultimo]) => {
        const w = document.getElementById("tel-" + n).contentWindow;
        let l = [...w.document.querySelectorAll(sel)].filter(e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && !e.disabled && w.getComputedStyle(e).visibility !== "hidden" && !e.closest(".tl-nascosto") && (!src || new RegExp(src).test(e.innerText || "")); });
        if (!l.length) return null; const e = ultimo === "caso" ? l[Math.floor(Math.random() * l.length)] : ultimo ? l[l.length - 1] : l[0];
        e.scrollIntoView({ block: "nearest", inline: "nearest" });
        const r = e.getBoundingClientRect(); return { x: x0 + r.left + r.width / 2, y: r.top + r.height / 2 };
      }, [n, sel, re ? re.source : null, X[n], ultimo || false]);
      const clic = async (n, sel, re, ultimo) => { const p = await dove(n, sel, re, ultimo); if (!p) return false; await page.mouse.click(p.x, p.y); return true; };
      let k = 0; const foto = async (nome) => { await dorme(900); k++; await page.screenshot({ path: path.join(DOVE, String(k).padStart(2, "0") + "-" + nome + "-" + L + "x" + H + ".png"), clip: { x: 0, y: 0, width: L, height: H } }); console.log("📸 " + nome + " " + L + "x" + H); };
      await apri("Pc", { senzaVecchiaSala: true }, L, H); await dorme(1500);
      await clic("Pc", '.tessera[data-gioco="timeline"]'); await dorme(2000);
      await clic("Pc", "button,.modo-grande,[role=button]", /Online/); await dorme(2500);
      for (let i = 0; i < +(arg.carte || 3); i++) { await clic("Pc", "button", /^[\s+＋]+$/, true); await dorme(250); }
      if (arg.insieme) { await clic("Pc", "button,summary,[role=button],.pp-altre,div", /Altre regole/); await dorme(700); await clic("Pc", "button,[role=button],label,div", /Tutti insieme/, true); await dorme(500); }
      await clic("Pc", "button", /Apri la stanza/); await dorme(3500);
      const cod = await ev(() => Object.keys(ufficio(0).retained).filter(k => k.endsWith("/stato")).map(k => k.split("/")[2]).pop());
      for (const a of ["Luca", "Giulia"]) { await apri(a, { hash: "gioco=timeline&stanza=" + cod }, 360, 740); await dorme(2000); }
      await dorme(1500);
      await clic("Pc", "button", /Comincia|Si parte|Gioca/); await dorme(4000);
      const visti = {}; let fatti = 0, ultimo = "";
      for (let giro = 0; giro < 400 && fatti < TURNI; giro++) {
        for (const n of ["Pc", "Luca", "Giulia"]) {
          const st = await ev(n => { const d = document.getElementById("tel-" + n).contentWindow.document;
            const vis = e => e && e.getBoundingClientRect().width > 4 && !e.closest(".tl-nascosto");
            return { slot: [...d.querySelectorAll(".tl-slot")].filter(vis).length, sel: !!d.querySelector(".tl-slot.sel"), vota: vis(d.querySelector(".tl-vota")), esito: !!d.querySelector(".tl-esito"), fine: !!d.querySelector(".tl-fine,.ft-primo"), ev: d.querySelectorAll(".tl-asse .tl-ev:not(.fant)").length, conf: vis(d.querySelector(".tl-conferma")) }; }, n);
          const tipo = st.fine ? "fine" : st.esito ? "esito" : st.vota ? (st.sel ? "rubala-scelto" : "rubala") : st.slot ? (st.sel ? "scelto" : "turno") : "attesa";
          if (n === "Pc" && tipo + st.ev !== ultimo) {
            ultimo = tipo + st.ev;
            const chiave = tipo + "|" + (st.ev < 5 ? "poche" : st.ev < 9 ? "medie" : "tante");
            if (!visti[chiave]) { visti[chiave] = 1; await foto(tipo + "-" + st.ev + "carte"); }
          }
          if (tipo === "fine") { fatti = TURNI; break; }
          if (tipo === "turno") { await clic(n, ".tl-slot", null, n === "Pc" ? (fatti % 2 ? true : "caso") : "caso"); await dorme(500); continue; }
          if (tipo === "scelto") { if (await clic(n, ".tl-conferma")) { if (n === "Pc") fatti++; else fatti += 0.5; } await dorme(600); continue; }
          if (tipo === "rubala") { if (n === "Pc" && arg.ruba && !visti["ruba-fatto"]) { visti["ruba-fatto"] = 1; await clic(n, ".tl-slot", null, "caso"); await dorme(500); continue; } await clic(n, ".tl-vota .passo"); await dorme(400); continue; }
          if (tipo === "rubala-scelto") { await foto("rubala-scelto"); await clic(n, ".tl-vota .btn-rosso"); await dorme(400); continue; }
          if (tipo === "esito") { await clic(n, "button", /Avanti|⏩/); await dorme(300); continue; }
        }
        await dorme(500);
      }
      await foto("ultima");
      await ev(() => document.querySelectorAll("iframe").forEach(f => f.remove()));
    }
    if (errori.length) console.log("❗ errori: " + errori.slice(0, 5).join(" | "));
  } finally { await browser.close(); lascia(); }
})();
