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
    const PR = { ms: 1600, scuoti: 1100, chiama: 2600 };
    await ev(p => (async () => { const Z = await TB.stanza(["Giulia", "Luca", "Marco"], { fermo: true, nc: { Paky: 2, Giulia: 6, Luca: 1, Marco: 3 }, prova: p }); window.__C = Z.C; })(), PR);
    await dorme(1200);
    await due("Paky", "saletta-host");
    await due("Giulia", "saletta-amico");
    await ev(() => window.clicca(window.finestra("Paky"), /Comincia/));
    await finoA(v => (v.estr || []).length >= 9, 60000);
    // Luca e Marco segnano col dito; Giulia lascia i numeri «da segnare» (luccicano)
    await ev(() => ["Luca", "Marco", "Paky"].forEach(n => window.finestra(n).document.querySelectorAll(".tb-cc.da").forEach(d => d.click())));
    await dorme(400);
    await due("Luca", "gioco-1-cartella");
    await due("Marco", "gioco-3-cartelle");
    await due("Giulia", "gioco-6-cartelle");
    await due("Paky", "gioco-host-2-cartelle");
    await ev(() => window.clicca(window.finestra("Giulia"), /Tabellone/)); await dorme(400);
    await due("Giulia", "tabellone");
    await ev(() => window.clicca(window.finestra("Giulia"), /Cartelle/));
    // chi chiama a voce: il suo telefono (numero e smorfia in grande, «Detto!») e quello di un altro (aspetta)
    const vc = await finoA(v => v.chiama && (v.detto || 0) < v.chiama.n, 30000);
    if (vc) {
      const chi = (vc.players.filter(p => p.id === vc.chiama.id)[0] || {}).nome, tel = chi === "IL PAPPONE" ? "Paky" : chi;
      const altro = ["Giulia", "Luca", "Marco", "Paky"].filter(n => n !== tel)[0];
      await dorme(PR.scuoti + 150);
      await scatta(tel, PRE + "chiama-chi-dice-il-numero-412x915", 412, 915);
      await scatta(altro, PRE + "chiama-gli-altri-aspettano-360x640", 360, 640);
    }
    // sbirciare le cartelle degli amici
    await ev(() => { const b = window.finestra("Giulia").document.querySelector(".tb-vicino"); if (b) b.click(); }); await dorme(500);
    await due("Giulia", "sbircia-amici");
    await ev(() => { const x = window.finestra("Giulia").document.querySelector(".tb-spia .tb-esci"); if (x) x.click(); });
    // arrivano Tom (tardi) e Dina (guarda col link)
    const C = await ev(() => window.__C);
    await ev(([c, p]) => window.apriTel("Tom", { hash: "gioco=tombola&stanza=" + c, x: 1500, prima: TB.prima(p) }), [C, PR]);
    await ev(([c, p]) => window.apriTel("Dina", { hash: "gioco=tombola&stanza=" + c + "&guarda=1", x: 1650, prima: TB.prima(p) }), [C, PR]);
    await dorme(5000);
    await due("Tom", "arriva-tardi");
    await due("Dina", "guarda-col-link");
    // il primo premio: la festa sul telefono di chi vince (e di uno che non vince)
    const vp = await finoA(v => (v.premi || []).some(p => p.w), 90000);
    if (vp) {
      const p = vp.premi.filter(p => p.w)[0], vinc = (vp.players.filter(x => x.id === p.w[0].id)[0] || {}).nome;
      const tel = vinc === "IL PAPPONE" ? "Paky" : vinc;
      await dorme(PR.scuoti + 250);
      if (tel) await scatta(tel, PRE + "festa-" + p.t + "-chi-vince-412x915", 412, 915);
      const altro = ["Giulia", "Luca", "Marco", "Paky"].filter(n => n !== tel)[0];
      await scatta(altro, PRE + "festa-" + p.t + "-gli-altri-360x640", 360, 640);
    }
    // a metà: tutti i premi fino alla cinquina
    await finoA(v => (v.premi || []).filter(p => p.w).length >= 4, 150000);
    await dorme(PR.scuoti + 300);
    await due("Giulia", "dopo-la-cinquina");
    await finoA(v => v.fase === "fine", 240000);
    await dorme(1500);
    await due("Giulia", "classifica");
    await due("Paky", "classifica-host");
    // il cartellone: telefono, tablet, TV
    await ev(() => TB.apriCartellone("Bea", { x: 0, prima: TB.prima({ ms: 0, scuoti: 1100 }) }));
    for (let i = 0; i < 7; i++) { await ev(() => { const b = window.finestra("Bea").document.querySelector(".tb-estrai"); if (b && !b.disabled) b.click(); }); await dorme(1500); }
    await ev(() => { const w = window.finestra("Bea"); const a = [].find.call(w.document.querySelectorAll(".tb-pr"), x => /Ambo/.test(x.textContent)); if (a) a.click(); });
    await dorme(2800);
    await due("Bea", "cartellone", [[360, 640], [412, 915], [820, 1180], [1280, 720], [1920, 1080]]);
    await ev(() => { const b = window.finestra("Bea").document.querySelector(".tb-estrai"); if (b) b.click(); });
    await dorme(500);
    await due("Bea", "cartellone-si-scuote", [[412, 915], [1280, 720]]);
  } finally {
    await browser.close(); lascia();
  }
})().catch(e => { scriviD("❗ " + (e && e.stack || e)); lascia(); process.exit(1); });
