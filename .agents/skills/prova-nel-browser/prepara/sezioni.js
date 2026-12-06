// 🧩 «PREPARIAMO LA PARTITA»: le sezioni delle regole di ogni gioco (per decidere cosa resta in vista e cosa va in «⚙️ Altre regole»).
// Edge invisibile nella fila di prova.js. Server della copia acceso (D:/SG-prepara-prove/server.js).
// Uso: node .agents/skills/prova-nel-browser/prepara/sezioni.js --porta 8971 [--giochi a,b,c] [--mis 360x780] [--esce D:/SG-prepara-prove/sezioni.txt]
//      [--foto D:/SG-prepara-prove/sezioni-foto]  (una foto per gioco e modo: «Altre regole» chiuse e aperte)
// «parte aperto» = «⚙️ Altre regole» aperte da sole all'apertura (aperte non si scorre).
// Per ogni gioco, sullo stesso telefono in 4 (o online se il gioco è solo online), con window.__prepara = "tutti": ogni riquadro
// (titolino, altezza, se sta in vista o in «Altre regole»), quanto si scorre con «Altre regole» chiuse e aperte.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8971), ESCE = arg.esce || "D:/SG-prepara-prove/sezioni.txt";
const [LW, LH] = (arg.mis || "360x780").split("x").map(Number);
const GIOCHI = (arg.giochi || "arena,balla,biliardo,chidinoi,dadoveviene,drop4,garapesca,hockey,horto,navale,pallamatta,patata,pecoranera,prezzo,quiz,scalinata,scopa2v2,scopone,stima,taboo,tombola,tris,trisgigante,unaparola").split(",");
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "sezioni-prepara");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const righe = [];
function scrivi(r) { righe.push(r); console.log(r); }
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 1, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => scrivi("❗ errore pagina: " + e.message));
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => { const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      const t = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(t.split("// ===== ESEMPIO =====")[0]);
      window.COPIONE.aiuti.pulisci(); });
    const ev = (f, a) => page.evaluate(f, a);
    for (const G of GIOCHI) {
      await ev(() => window.COPIONE.aiuti.pulisci());
      await ev(n => window.apriTel(n, { x: 0, salaSempre: true, senzaVecchiaSala: true, prima: w => { w.__prepara = "tutti"; } }), "Luca");
      if (!await ev(() => window.aspetta(() => { const w = window.finestra("Luca"); return w && w.document.querySelector(".home [data-gioco]"); }, 20000))) { scrivi("NO " + G + ": la home non arriva"); continue; }
      await ev(([w0, h0]) => { const f = document.getElementById("tel-Luca"); f.style.transform = "none"; f.style.width = w0 + "px"; f.style.height = h0 + "px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); }, [LW, LH]);
      const modi = await ev(G => { const w = window.finestra("Luca"), C = w.SGCuore, g = C.giocoDa(G); if (!g) return null;
        const l = (C.modiDi(g) || []).filter(x => x.modo && !/eliminaz|comp/.test(x.modo)).map(x => x.modo + (x.amici ? "*" : ""));
        return l; }, G);
      if (!modi) { scrivi("NO " + G + ": gioco non trovato"); continue; }
      for (const MM of modi) {
      const M = MM.replace("*", ""), amici = MM.endsWith("*");
      await ev(([G, M, amici]) => { const w = window.finestra("Luca"), C = w.SGCuore, g = C.giocoDa(G);
        [].forEach.call(w.document.querySelectorAll(".sg-dal-gioco"), b => b.classList.add("vecchio"));
        C.gruppo.splice(0, C.gruppo.length);
        const io = w.SGNube && w.SGNube.profilo ? w.SGNube.profilo() : null;
        const n = Math.min(4, g.giocatoriMax || 10);
        [[(io && io.nome) || "Luca", "🙂"], ["Giulia", "🦊"], ["Marco", "🐯"], ["Sara", "🦄"]].slice(0, n).forEach(p => C.gruppo.push({ nome: p[0], emoji: p[1] }));
        if (amici) C.schermataSala(g, { modo: M }); else C.schermataPreGioco(g, { modo: M });
      }, [G, M, amici]);
      const come = M;
      const ok = await ev(() => window.aspetta(() => window.finestra("Luca").document.querySelector(".schermata .sg-dal-gioco:not(.vecchio)"), 20000));
      if (!ok) { scrivi("NO " + G + " " + M + ": le regole non arrivano · " + (await ev(() => window.testo(window.finestra("Luca")).slice(0, 200)))); continue; }
      await page.waitForTimeout(1500);   // (le categorie fitte si misurano quando il carattere è arrivato)
      const d = await ev(() => {
        const D = window.finestra("Luca").document, S = D.querySelector(".schermata.pp") || D.querySelector(".schermata"), C = S.querySelector(".contenuto");
        const box = S.querySelector(".sg-dal-gioco"), A = box && box.querySelector(":scope > .pp-altre");
        const tit = r => { const e = r.querySelector(":scope > .etichetta, :scope > details > summary.etichetta"); return e ? e.textContent.replace(/\s+/g, " ").trim() : "(senza titolino)"; };
        const misura = () => ({ h: C.scrollHeight, c: C.clientHeight });
        const parte = !!(A && A.classList.contains("aperta"));
        if (parte) A.querySelector(".pp-altre-t").click();
        C.scrollTop = 0;
        const chiuso = misura();
        let aperto = null, nA = A ? A.querySelector(".pp-altre-n").textContent : "";
        if (A) { A.querySelector(".pp-altre-t").click(); aperto = misura(); }
        const sez = [].map.call(box.querySelectorAll(".pp-riq"), r => {
          if (r.classList.contains("pp-altre")) return null;
          const cs = r.ownerDocument.defaultView.getComputedStyle(r);
          return { t: tit(r), h: r.offsetHeight, a: !!r.closest(".pp-altre"), via: r.hidden || cs.display === "none" };
        }).filter(Boolean);
        if (A) A.querySelector(".pp-altre-t").click();
        return { sez, chiuso, aperto, nA, parte, gente: !!S.querySelector(".pp-gente") };
      });
      if (arg.foto) {
        fs.mkdirSync(arg.foto, { recursive: true });
        const tel = await page.$("#tel-Luca");
        await ev(() => { const S = window.finestra("Luca").document.querySelector(".schermata.pp") || window.finestra("Luca").document.querySelector(".schermata"); const C = S.querySelector(".contenuto"); C.scrollTop = 0; });
        await page.waitForTimeout(250); await tel.screenshot({ path: path.join(arg.foto, G + "-" + M + "-chiuso.png") });
        const haA = await ev(() => { const D = window.finestra("Luca").document, A = D.querySelector(".sg-dal-gioco:not(.vecchio) > .pp-altre"); if (!A) return false; A.querySelector(".pp-altre-t").click(); return true; });
        if (haA) { await page.waitForTimeout(400); await tel.screenshot({ path: path.join(arg.foto, G + "-" + M + "-aperto.png") }); }
      }
      scrivi("\n## " + G + " (" + come + ")  · chiuso " + d.chiuso.h + "/" + d.chiuso.c + (d.chiuso.h > d.chiuso.c + 6 ? " SCORRE ×" + (d.chiuso.h / d.chiuso.c).toFixed(2) : " sta") + (d.parte ? " · PARTE APERTO" : "") + (d.aperto ? " · aperto " + d.aperto.h : " · niente Altre regole") + (d.nA ? " · «" + d.nA.trim() + "»" : ""));
      d.sez.forEach(s => scrivi("   " + (s.a ? "  ⚙️ " : "👁 ") + (s.via ? "(nascosta) " : "") + s.t + " · " + s.h + " px"));
      }
    }
  } finally {
    fs.writeFileSync(ESCE, righe.join("\n") + "\n");
    await browser.close(); lascia();
  }
})().catch(e => { console.error(e); lascia(); process.exit(1); });
