// LE FOTO DELLA «🎱 TOMBOLA» (4 dic 2026). Edge invisibile, uno strumento alla volta (stessa fila di prova.js).
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\tombola\foto.js --porta 8993 --dove D:\SG-tombola-prove\foto [--pre prefisso]
// (il server della copia acceso sulla porta). Partita online in 4 dalla stanza (cartelle: host 2, Giulia 6, Luca 1, Marco 3),
// a metà arrivano Tom (tardi) e Dina (guarda col link); il primo premio sul telefono di chi lo vince; la classifica; poi il
// cartellone sul telefono, sul tablet e sulla TV. Ogni foto su un telefono basso (360x640) e alto (412x915).
// Scrive diario.txt con le cose che escono dallo schermo e la pagina che scorre.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8993), DOVE = arg.dove || path.join(__dirname, "foto");
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-tombola");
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
    const ctx = await browser.newContext({ viewport: { width: 1900, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => scriviD("❗ errore pagina: " + e.message));
    page.on("console", m => { if (m.type() === "error" && !/vibrate|favicon|404/.test(m.text())) scriviD("❗ console: " + m.text().slice(0, 200)); });
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("preferiti/tombola.js");
      window.COPIONE.aiuti.pulisci();
    });
    const ev = (f, a) => page.evaluate(f, a);
    const dorme = ms => page.waitForTimeout(ms);
    const PRE = arg.pre || "";
    let nf = 0;
    async function scatta(nome, file, L, H) {
      await ev(([n, L, H]) => {
        document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; });
        const f = document.getElementById("tel-" + n); if (!f) return;
        f.__vec = f.__vec || f.style.cssText;
        f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = H + "px"; f.style.zIndex = 9999;
        f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize"));
      }, [nome, L, H]);
      await dorme(650);
      const ok = await ev(n => !!document.getElementById("tel-" + n), nome);
      if (ok) await page.screenshot({ path: path.join(DOVE, file + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
      const info = await ev(n => {
        const w = window.finestra(n); if (!w) return "(niente)";
        const d = w.document, tx = (d.body.innerText || "").replace(/\s+/g, " ").trim().slice(0, 200);
        const fuori = [];
        d.querySelectorAll(".tb-scena button, .tb-info, .tb-palco, .tb-pr, .tb-cart, .tb-tab, .tb-aspetta, .classifica li, .fine-tasti button, .tb-compra").forEach(e => {
          if (!e.offsetParent) return;
          const r = e.getBoundingClientRect();
          if (r.width && (r.right > w.innerWidth + 1 || r.left < -1 || r.bottom > w.innerHeight + 1 || r.top < -1)) fuori.push((e.className || e.tagName) + "«" + e.textContent.trim().slice(0, 20) + "»");
        });
        const scL = [].filter.call(d.querySelectorAll(".tb-scena"), c => c.offsetParent && c.scrollHeight > c.clientHeight + 2).map(c => "scena+" + (c.scrollHeight - c.clientHeight));
        const cc = d.querySelector(".tb-cc:not(.vuota)"), px = cc && cc.offsetParent ? " · casella " + Math.round(cc.getBoundingClientRect().width) + " px" : "";
        return tx + px + (scL.length ? " · ⚠️ SCORRE " + scL.join(",") : "") + (fuori.length ? " · ⚠️ FUORI: " + fuori.slice(0, 6).join(" | ") : "");
      }, nome);
      await ev(() => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = "visible"; if (f.__vec) { f.style.cssText = f.__vec; delete f.__vec; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } }); });
      await dorme(200);
      scriviD("📸 " + file + " · " + nome + " · " + info);
    }
    async function due(n, f, misure) {
      const k = String(++nf).padStart(2, "0");
      for (const m of misure || [[360, 640], [412, 915]]) await scatta(n, PRE + k + "-" + f + "-" + m[0] + "x" + m[1], m[0], m[1]);
    }
    fs.writeFileSync(DIARIO, "Tombola · " + new Date().toISOString() + "\n");
    const vm = () => ev(() => COPIONE.aiuti.vm(window.__C) || {});
    const finoA = async (cond, ms) => { const t = Date.now() + (ms || 60000); while (Date.now() < t) { const v = await vm(); if (cond(v)) return v; await dorme(150); } return null; };
    // (foto-nomi: i nomi lunghi nella fila dei premi e le cartelle sbirciate)
    const PR = { ms: 700, scuoti: 300, chiama: 150 };
    await ev(p => (async () => { const Z = await TB.stanza(["Mariagrazia", "Luca"], { nc: { Paky: 2, Mariagrazia: 6, Luca: 2 }, prova: p }); window.__C = Z.C; })(), PR);
    await finoA(v => (v.premi || []).filter(p => p.w).length >= 4, 150000);
    await dorme(PR.scuoti + 3500);
    await due("Luca", "dopo-premi-nomi-lunghi", [[360, 640], [412, 915]]);
    await due("Mariagrazia", "dopo-premi-6-cartelle", [[360, 640]]);
    await ev(() => { const w = window.finestra("Luca"); const b = w.document.querySelector(".tb-vicino"); if (b) b.click(); });
    await dorme(400);
    await ev(() => { const w = window.finestra("Luca"); const m = [].find.call(w.document.querySelectorAll(".tb-spia-nomi button"), x => /^Mariagrazia/.test(x.textContent)); if (m) m.click(); });
    await dorme(500);
    await due("Luca", "dopo-sbircia-6-cartelle", [[360, 640], [412, 915]]);
    await ev(() => { const w = window.finestra("Luca"); const m = [].find.call(w.document.querySelectorAll(".tb-spia-nomi button"), x => /^IL PAPPONE/.test(x.textContent)); if (m) m.click(); });
    await dorme(500);
    await due("Luca", "dopo-sbircia-2-cartelle", [[360, 640]]);
  } finally {
    await browser.close(); lascia();
  }
})().catch(e => { scriviD("❗ " + (e && e.stack || e)); lascia(); process.exit(1); });
