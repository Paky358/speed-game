// ⏱️ QUANTO DURA UNA PARTITA DELLA RUOTA (8 dic 2026): contro 2 Bot (in 3), le regole di base (4 manche), sul telefono 360x780.
// Paky gioca da solo come in ruota-difetti/scene.js (RDF.pilota): giri, una vocale per manche, risolve quando sa. Caso fisso (--semi).
// Uso: node durata.js --porta 8985 [--semi 11,23] → per ogni seme: minuti totali, quanti giochi veloci, quanto tempo nei giochi veloci.
// Per confrontare prima e dopo: la stessa cosa sulla versione di prima (un'altra porta). Una prova alla volta su tutto il PC.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const SEMI = (arg.semi || "11,23").split(",").map(Number), PORTA = arg.porta || 8985;
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "ruota-durata");
  for (let detto = false;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    for (const seme of SEMI) {
      const ctx = await browser.newContext({ viewport: { width: 1200, height: 1000 }, deviceScaleFactor: 1, serviceWorkers: "block", hasTouch: true });
      await ctx.addInitScript({ content: "(function(){var s=" + seme + ">>>0;Math.random=function(){s=(s+0x6D2B79F5)>>>0;var t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};})();" });
      const page = await ctx.newPage();
      await page.goto("http://localhost:" + PORTA + "/sw.js", { waitUntil: "load" });
      const r = await page.evaluate(async () => {
        const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
        await window.COPIONE.carica("preferiti/ruota2.js");
        await window.COPIONE.carica("ruota-difetti/scene.js");
        const W = window, A = COPIONE.aiuti, RDF = W.RDF;
        A.pulisci && A.pulisci();
        const P = await W.apriTel("Paky", { x: 0, spiega: true });
        const f = document.getElementById("tel-Paky"); f.style.cssText = "position:absolute;left:0;top:0;border:0;width:360px;height:780px;z-index:99"; P.dispatchEvent(new P.Event("resize"));
        await W.dorme(800);
        const tess = await W.aspetta(() => A.tessera(P, "La Ruota della Fortuna"), 8000); if (!tess) return { err: "non trovo la Ruota" };
        tess.click(); await W.dorme(600);
        if (!await W.aspetta(() => W.clicca(P, /Contro i Bot/, ".modo-grande"), 6000)) return { err: "niente «Contro i Bot»" };
        await W.dorme(600);
        const ch2 = [].filter.call(P.document.querySelectorAll(".modo-chip"), x => /^2$/.test(x.textContent.trim())); if (ch2.length) ch2[ch2.length - 1].click();   // (2 Bot)
        await W.dorme(300);
        if (!W.clicca(P, /Comincia/)) return { err: "niente «Comincia»" };
        const t0 = Date.now(); let lampi = 0, kL = "", tLampo = 0, da = 0, manche = 0;
        if (!await W.aspetta(() => { const Q = P.__RUOTA && P.__RUOTA.ultima; return Q && Q.fase !== "lobby"; }, 60000)) return { err: "la partita non comincia" };
        const Q0 = P.__RUOTA.ultima, nomi = {}, tel = {};
        Q0.giocatori.forEach(g => { if (!g.bot) { nomi[g.id] = "Paky"; tel[g.id] = P; } });
        await RDF.pilota(P, tel, nomi, { ms: 1500000, ogni: async G => {
          const inL = G.fase === "lampo" || G.fase === "lampofine" || G.fase === "spiega" && G.spg && G.spg.poi === "lampo";
          if (inL && !da) da = Date.now(); if (!inL && da) { tLampo += Date.now() - da; da = 0; }
          if (G.lampo && G.fase === "lampo" && G.lampo.frase !== kL) { kL = G.lampo.frase; lampi++; }
          manche = Math.max(manche, G.manche || 0);
          if (G.fase === "fine" || G.classifica) return "basta";
        } });
        return { min: (Date.now() - t0) / 60000, lampi: lampi, minLampi: tLampo / 60000, manche: manche, mancheTot: Q0.mancheTot };
      });
      console.log("seme " + seme + ": " + (r.err ? "❗ " + r.err : r.min.toFixed(1) + " minuti · " + r.manche + " manche di " + r.mancheTot + " · " + r.lampi + " giochi veloci (" + r.minLampi.toFixed(1) + " minuti)"));
      await ctx.close();
    }
  } catch (e) { console.log("❗ " + (e && e.stack || e)); }
  finally { await browser.close(); lascia(); }
})();
