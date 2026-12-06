// 🧩 LE FOTO DI «PREPARIAMO LA PARTITA» (6 dic 2026, proposta per il proprietario dal Cervello). Edge invisibile, nella stessa fila di
// prova.js (uno alla volta su tutto il PC). Il server della copia acceso sulla porta (D:/SG-prepara-prove/server.js).
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\prepara\foto.js --porta 8971 --dove D:\SG-prepara-prove\foto
//        [--var prima,A,B] [--mis 360x780,360x640] [--giochi timeline,astafanta,impostore] [--online 1] [--misura 1]
// --var: «prima» = com'è oggi; «A» e «B» = la proposta (A copertina appena accennata, B più presente): window.__prepara sul telefono.
// Per ogni gioco e misura: sullo stesso telefono (oggi «La sala» e le regole; dopo la schermata sola, in cima e in fondo), online
// la saletta con due amici e la finestra delle regole. --misura: il costo dello sfondo col computer rallentato ×4 (fotogrammi).
// Scrive diario.txt (anche: quanti schermi si scorrono nelle regole).
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8971), DOVE = arg.dove || "D:/SG-prepara-prove/foto";
const VARI = (arg.var || "prima,A,B").split(","), MISURE = (arg.mis || "360x780,360x640").split(",").map(m => m.split("x").map(Number));
const GIOCHI = (arg.giochi || "timeline,astafanta,impostore").split(",");
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt"); fs.appendFileSync(DIARIO, "\n==== " + new Date().toLocaleString("it-IT") + " · " + VARI.join(",") + " · " + GIOCHI.join(",") + "\n");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-prepara");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const AMICI = [["Giulia", "🦊"], ["Marco", "🐯"], ["Sara", "🦄"]];
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    for (const V of VARI) for (const [LW, LH] of MISURE) {
      const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
      const page = await ctx.newPage();
      page.on("pageerror", e => scriviD("❗ errore pagina: " + e.message));
      page.on("console", m => { if (m.type() === "error" && !/vibrate|favicon|404|ERR_|upload\.wikimedia/.test(m.text())) scriviD("❗ console: " + m.text().slice(0, 200)); });
      await page.goto(BASE + "/sw.js", { waitUntil: "load" });
      await page.evaluate(async () => { const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
        const t = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(t.split("// ===== ESEMPIO =====")[0]);
        window.COPIONE.aiuti.pulisci(); });
      const ev = (f, a) => page.evaluate(f, a);
      const foto = async (nome) => { await page.waitForTimeout(650); const f = path.join(DOVE, V + "-" + LH + "-" + nome + ".png"); await page.screenshot({ path: f, clip: { x: 0, y: 0, width: LW, height: LH } }); };
      // apre (o riapre) un telefono a misura vera, in alto a sinistra
      const tel = async (nome, x, opz) => {
        await ev(([n, x, V, o]) => window.apriTel(n, Object.assign({ x: x, salaSempre: true, senzaVecchiaSala: true, prima: w => { w.__prepara = V === "prima" ? "no" : V; } }, o || {})), [nome, x, V, opz || null]);
        if (!await ev(([n, sel]) => window.aspetta(() => { const w = window.finestra(n); return w && w.document.querySelector(sel); }, 20000), [nome, (opz && opz.hash) ? ".saletta-schermo, .schermata" : ".home [data-gioco]"])) throw new Error("la home di " + nome + " non arriva");
        await ev(([n, w0, h0, x]) => { const f = document.getElementById("tel-" + n); f.style.transform = x ? "scale(.5)" : "none"; f.style.width = w0 + "px"; f.style.height = h0 + "px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); }, [nome, LW, LH, x]);
        await page.waitForTimeout(300);
      };
      for (const G of GIOCHI) {
        await ev(() => window.COPIONE.aiuti.pulisci());
        await tel("Luca", 0);
        // ---- sullo stesso telefono: 4 giocatori (io e tre amici), poi le regole
        await ev(G => { const w = window.finestra("Luca"), C = w.SGCuore, g = C.giocoDa(G);
          C.gruppo.splice(0, C.gruppo.length); const io = w.SGNube && w.SGNube.profilo ? w.SGNube.profilo() : null;
          C.gruppo.push({ nome: (io && io.nome) || "Luca", emoji: "🙂" }, { nome: "Giulia", emoji: "🦊" }, { nome: "Marco", emoji: "🐯" }, { nome: "Sara", emoji: "🦄" });
          C.schermataSala(g, { modo: "telefono" }); }, G);
        await page.waitForTimeout(500);
        if (V === "prima") {
          await foto(G + "-1-giocatori");
          await ev(() => window.clicca(window.finestra("Luca"), /Avanti/));
        }
        // le regole (oggi una schermata a parte; nella proposta la stessa): aspetto il gioco arrivato
        const ok = await ev(() => window.aspetta(() => window.finestra("Luca").document.querySelector(".sg-dal-gioco"), 20000));
        if (!ok) { scriviD("NO " + G + ": le regole non arrivano · " + (await ev(() => window.testo(window.finestra("Luca")).slice(0, 300)))); continue; }
        await page.waitForTimeout(500);
        const sc = await ev(() => { const d = window.finestra("Luca").document, C = d.querySelector(".schermata > .contenuto"); return C ? { h: C.scrollHeight, c: C.clientHeight } : null; });
        await foto(G + (V === "prima" ? "-2-regole" : "-1-prepara"));
        if (sc && sc.h > sc.c + 6) {
          scriviD(V + " " + LH + " " + G + ": le regole scorrono " + (sc.h / sc.c).toFixed(1) + " schermi (" + sc.h + " px in " + sc.c + ")");
          if (sc.h > sc.c * 1.6) { await ev(() => { const C = window.finestra("Luca").document.querySelector(".schermata > .contenuto"); C.scrollTop = Math.round((C.scrollHeight - C.clientHeight) / 2); }); await foto(G + (V === "prima" ? "-2b-regole-meta" : "-1b-prepara-meta")); }
          await ev(() => { const C = window.finestra("Luca").document.querySelector(".schermata > .contenuto"); C.scrollTop = C.scrollHeight; });
          await foto(G + (V === "prima" ? "-3-regole-fondo" : "-2-prepara-fondo"));
        } else scriviD(V + " " + LH + " " + G + ": le regole stanno tutte nello schermo");
        // «⚙️ Altre regole» aperte (la proposta, dopo il «vai»)
        if (V !== "prima" && await ev(() => { const b = window.finestra("Luca").document.querySelector(".schermata.pp .pp-altre-t"); if (b) b.click(); return !!b; })) {
          await page.waitForTimeout(500);
          await ev(() => { const C = window.finestra("Luca").document.querySelector(".schermata > .contenuto"); C.scrollTop = C.scrollHeight; });
          await foto(G + "-1c-altre-aperte");
          await ev(() => { const d = window.finestra("Luca").document, b = d.querySelector(".schermata.pp .pp-altre-t"); if (b) b.click(); d.querySelector(".schermata > .contenuto").scrollTop = 0; });
        }
        // il costo dello sfondo, col computer rallentato ×4 (3 s fermi: lo sfondo animato gira sotto)
        if (arg.misura && G === GIOCHI[0]) {
          await ev(() => { const C = window.finestra("Luca").document.querySelector(".schermata > .contenuto"); C.scrollTop = 0; });
          await page.waitForTimeout(500);
          const cdp = await ctx.newCDPSession(page); await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
          const m = await ev(() => new Promise(fine => { const w = window.finestra("Luca"); let prima = performance.now(), n = 0, lunghi = 0, tot = 0, max = 0; const t0 = prima;
            function passo() { const ora = performance.now(), dt = ora - prima; prima = ora; if (n) { tot += dt; if (dt > 50) lunghi++; if (dt > max) max = dt; } n++;
              if (ora - t0 > 3000) fine({ n, lunghi, media: Math.round(tot / Math.max(1, n - 1)), max: Math.round(max) }); else w.requestAnimationFrame(passo); }
            w.requestAnimationFrame(passo); }));
          // e lo scorrimento delle regole, 30 px a fotogramma
          const s2 = await ev(() => new Promise(fine => { const w = window.finestra("Luca"), C = w.document.querySelector(".schermata > .contenuto"); let prima = performance.now(), n = 0, lunghi = 0, max = 0;
            function passo() { const ora = performance.now(), dt = ora - prima; prima = ora; if (n) { if (dt > 50) lunghi++; if (dt > max) max = dt; } n++; C.scrollTop += 30;
              if (C.scrollTop + C.clientHeight >= C.scrollHeight - 2 || n > 200) fine({ n, lunghi, max: Math.round(max) }); else w.requestAnimationFrame(passo); }
            w.requestAnimationFrame(passo); }));
          await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
          scriviD("  ×4 " + V + " " + LH + " fermo 3 s: " + m.n + " fotogrammi, " + m.media + " ms in media, " + m.lunghi + " oltre 50 ms, il più lungo " + m.max + " ms · scorrendo: " + s2.n + " fotogrammi, " + s2.lunghi + " oltre 50 ms, il più lungo " + s2.max + " ms");
        }
        // un giocatore nuovo (solo la proposta, solo il primo gioco): il foglio del «+»
        if (V !== "prima" && G === GIOCHI[0]) {
          if (await ev(() => window.clicca(window.finestra("Luca"), /^＋$|^\+$/, ".pp-piu"))) { await page.waitForTimeout(400); await foto(G + "-3-aggiungi"); await ev(() => { const x = window.finestra("Luca").document.querySelector(".pp-velo"); if (x) x.click(); }); }
        }
        if (arg.online === "0") continue;
        // ---- online: la saletta con due amici, poi la finestra delle regole
        await tel("Luca", 0);
        await ev(G => { const w = window.finestra("Luca"); w.SGCuore.sceltoModo(w.SGCuore.giocoDa(G), { modo: "online" }); }, G);
        // (coi telefoni finti il codice arriva subito e la Sala si disegna sopra «Arriva il gioco…»: il gioco lo faccio partire io, come farebbe la rete vera)
        const cod = await ev(() => window.aspetta(() => { const w = window.finestra("Luca"); const c = w.SGCuore.sala && w.SGCuore.sala.codice; return c && /^[A-Z0-9]{4}$/.test(c) ? c : null; }, 20000));
        const inGioco = () => ev(() => window.aspetta(() => [].some.call(window.finestra("Luca").document.querySelectorAll(".sl-regole"), b => /Regole/.test(b.textContent)), 5000));
        if (cod && !await inGioco()) { await ev(G => { const w = window.finestra("Luca"); w.SGCuore.salaPreparaGioco(w.SGCuore.giocoDa(G)); }, G); await inGioco(); }
        if (!cod) { scriviD("NO " + G + " online: niente saletta · " + (await ev(() => window.testo(window.finestra("Luca")).slice(0, 300)))); continue; }
        for (let i = 0; i < 2; i++) await tel(AMICI[i][0], 400 + i * 200, { hash: "sala=" + cod });
        await ev(() => window.aspetta(() => window.finestra("Luca").document.querySelectorAll(".saletta-schermo .sl-fig").length >= 3, 15000));
        await page.waitForTimeout(1500);
        await foto(G + (V === "prima" ? "-4-saletta" : "-4-saletta"));
        await ev(() => { const b = window.finestra("Luca").document.querySelector(".sl-regole"); if (b) b.click(); });
        await page.waitForTimeout(700);
        await foto(G + "-5-finestra-regole");
        const sf = await ev(() => { const d = window.finestra("Luca").document, C = d.querySelector(".pp-finestra .pp-corpo, .sl-foglio-corpo"); return C ? { h: C.scrollHeight, c: C.clientHeight } : null; });
        if (sf && sf.h > sf.c + 6) { scriviD(V + " " + LH + " " + G + " finestra regole: scorre " + (sf.h / sf.c).toFixed(1) + " volte");
          await ev(() => { const C = window.finestra("Luca").document.querySelector(".pp-finestra .pp-corpo, .sl-foglio-corpo"); C.scrollTop = C.scrollHeight; }); await foto(G + "-6-finestra-fondo"); }
        for (const n of ["Giulia", "Marco"]) await ev(n => { const f = document.getElementById("tel-" + n); if (f) f.remove(); }, n);
      }
      await ctx.close();
    }
  } finally { await browser.close(); lascia(); }
  scriviD("fine");
  process.exit(0);
})().catch(e => { scriviD("ERRORE " + (e && e.stack || e)); lascia(); process.exit(1); });
