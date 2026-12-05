// 🎱 BILIARDO: le foto della mira (prima/dopo) e il video del dito che gira la stecca (4 dic 2026). Edge invisibile, nella fila di prova.js.
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\biliardo\foto-mira.js --porta 8987 --dove D:\SG-biliardo-prove\mira --tag prima|dopo
//      [--mis 360x780] [--video 1 = anche il video mira-dito.webm: il dito appoggiato lontano gira la stecca, si alza, si riappoggia altrove]
// Una partita contro il Bot come IL PAPPONE (profilo finto); le palle si mettono a mano e la stecca punta la 3 con un taglio.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8987), DOVE = arg.dove || "D:/SG-biliardo-prove/mira";
const MIS = String(arg.mis || "360x780").split(",").map(s => s.split("x").map(Number));
fs.mkdirSync(DOVE, { recursive: true });
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-biliardo");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const dorme = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  const diario = [];
  try {
    const [L0, H0] = MIS[0];
    const ctx = await browser.newContext({ viewport: arg.video ? { width: L0, height: H0 } : { width: 1000, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => diario.push("❗ errore pagina: " + e.message));
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      const tf = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(tf.split("// ===== ESEMPIO =====")[0]);
      const w = await window.apriTel("IL PAPPONE", { x: 0 });
      const f = document.getElementById("tel-IL PAPPONE"); f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.zIndex = 9999;
      const A = window.COPIONE.aiuti;
      const tess = await window.aspetta(() => A.tessera(w, "Biliardo"), 8000); tess.click(); await window.dorme(500);
      const bm = await window.aspetta(() => [].find.call(w.document.querySelectorAll(".modo-grande, button"), b => /Contro il Bot/.test(b.textContent)), 8000); bm.click(); await window.dorme(600);
      for (let k = 0; k < 6 && !w.document.querySelector(".bi-scena"); k++) {
        const b = [].find.call(w.document.querySelectorAll(".schermata button"), x => /Comincia|Gioca|Inizia|Avanti|▶/.test(x.textContent) && !x.disabled); if (b) b.click(); await window.dorme(600);
      }
      await window.aspetta(() => w.__BI && w.__BI.stato(), 8000);
    });
    async function misura(L, H) {
      await page.evaluate(async ([L, H]) => {
        const f = document.getElementById("tel-IL PAPPONE"); f.style.width = L + "px"; f.style.height = H + "px";
        const w = f.contentWindow; void w.document.documentElement.offsetHeight; w.dispatchEvent(new w.Event("resize")); await new Promise(r => setTimeout(r, 600));
      }, [L, H]);
    }
    async function foto(nome, L, H) { const f = path.join(DOVE, nome + "-" + L + "x" + H + ".png"); await page.screenshot({ path: f, clip: { x: 0, y: 0, width: L, height: H } }); console.log("📸 " + f); }
    async function fermo() { await page.waitForFunction(() => { const w = document.getElementById("tel-IL PAPPONE").contentWindow, s = w.__BI && w.__BI.stato(); return s && !s.anim && !s.attesa && (s.fase !== "gioco" || w.__BI.puoi()); }, null, { timeout: 90000 }); await dorme(400); }
    // le palle a mano, la stecca sulla 3 con un taglio (la lente si accende)
    async function sistema() {
      await page.evaluate(() => { const w = document.getElementById("tel-IL PAPPONE").contentWindow, ui = w.__BI.ui();
        const st = ui.st, b = ui.b; const metti = (i, x, y) => { st.x[i] = b.x[i] = x; st.y[i] = b.y[i] = y; st.on[i] = b.on[i] = true; };
        for (let i = 1; i < 16; i++) { st.on[i] = b.on[i] = false; }
        metti(3, 0.36, 0.95); metti(11, 0.74, 0.6); metti(8, 0.56, 0.4); metti(6, 0.18, 0.48); metti(14, 0.82, 1.28); metti(2, 0.3, 1.75); metti(0, 0.5, 1.55);
        ui.ctrl.cx = 0.5; ui.ctrl.cy = 1.55; ui.ctrl.a = Math.atan2(0.95 - 1.55, 0.36 + 0.02 - 0.5);
        ui.banner.classList.remove("on"); ui.banner.style.display = "none"; w.__BI.ridisegna(); });
    }
    await fermo();
    const tag = arg.tag || "prima";
    for (const [L, H] of MIS) { await misura(L, H); await sistema(); await dorme(500); await foto("mira-" + tag, L, H); }

    if (arg.video) {
      await misura(L0, H0); await sistema(); await dorme(400);
      // dove sono la bianca e il tavolo sullo schermo
      const q = await page.evaluate(() => { const ui = document.getElementById("tel-IL PAPPONE").contentWindow.__BI.ui(), g = ui.geo, r = ui.scena.getBoundingClientRect();
        return { bx: r.left + g.OX + ui.ctrl.cx * g.W, by: r.top + g.OY + ui.ctrl.cy * g.W, OX: r.left + g.OX, OY: r.top + g.OY, W: g.W }; });
      // il dito che si vede nel video (un cerchio bianco sopra il telefono; il tocco vero va al gioco)
      await page.evaluate(() => { const d = document.createElement("div"); d.id = "dito"; d.style.cssText = "position:fixed;z-index:99999;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;background:rgba(255,255,255,.28);border:2px solid rgba(255,255,255,.9);box-shadow:0 0 12px rgba(0,0,0,.5);pointer-events:none;display:none;left:0;top:0"; document.body.appendChild(d); });
      const dito = (x, y, su) => page.evaluate(([x, y, su]) => { const d = document.getElementById("dito"); d.style.left = x + "px"; d.style.top = y + "px"; d.style.display = su ? "none" : "block"; }, [x, y, su]);
      const angolo = () => page.evaluate(() => document.getElementById("tel-IL PAPPONE").contentWindow.__BI.ui().ctrl.a);
      const P = (r, t) => [q.bx + r * Math.cos(t), q.by + r * Math.sin(t)];
      async function giro(r, t0, t1, ms) {   // dito giù lontano, fermo un attimo (la stecca non salta), poi gira lungo un arco, poi su
        let [x, y] = P(r, t0); await dito(x, y); await page.mouse.move(x, y); await page.mouse.down();
        const a0 = await angolo(); await dorme(700); const a1 = await angolo();
        if (Math.abs(a1 - a0) > 1e-6) diario.push("❗ appoggiando il dito la stecca è saltata di " + (a1 - a0).toFixed(3) + " rad");
        const n = Math.round(ms / 40);
        for (let i = 1; i <= n; i++) { [x, y] = P(r, t0 + (t1 - t0) * i / n); await dito(x, y); await page.mouse.move(x, y); await dorme(40); }
        const a2 = await angolo(); let da = a2 - a1; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
        diario.push("dito a " + Math.round(r) + " px: girato di " + (t1 - t0).toFixed(2) + " rad, la stecca di " + da.toFixed(2));
        await dorme(500); await page.mouse.up(); await dito(x, y, true); await dorme(600);
      }
      const frames = [], cdp = await ctx.newCDPSession(page);
      cdp.on("Page.screencastFrame", async f => { frames.push({ d: f.data, t: f.metadata.timestamp }); try { await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }); } catch (e) {} });
      await cdp.send("Page.startScreencast", { format: "jpeg", quality: 85, maxWidth: L0 * 2, maxHeight: H0 * 2, everyNthFrame: 1 });
      await dorme(800);
      const tm = Math.atan2(-0.6, -0.12);   // la direzione della mira
      await giro(Math.min(200, q.W * 0.68), tm - 0.55, tm - 0.2, 1600);   // lontano, in alto a sinistra: gira piano
      await giro(Math.min(190, q.W * 0.64), tm + 0.75, tm + 0.45, 1400);  // ripreso altrove, a destra: riparte da dov'era
      // un tocco senza muovere il dito: la mira non cambia
      { const [x, y] = P(150, tm + 2.4), a0 = await angolo(); await dito(x, y); await page.mouse.move(x, y); await page.mouse.down(); await dorme(350); await page.mouse.up(); await dito(x, y, true);
        if (Math.abs(await angolo() - a0) > 1e-6) diario.push("❗ un tocco senza muovere il dito ha cambiato la mira"); else diario.push("un tocco senza muovere il dito: la mira non cambia"); await dorme(600); }
      await giro(70, tm + Math.PI + 0.3, tm + Math.PI + 0.05, 900);   // vicino alla bianca, dietro la stecca: gira più in fretta
      await dorme(800);
      await cdp.send("Page.stopScreencast");
      await monta(frames, L0 * 2, H0 * 2);
    }
    const err = await page.evaluate(() => (document.getElementById("tel-IL PAPPONE").contentWindow.__err || []).filter(e => !/404|carte\/giochi|Failed to load/.test(e)));
    if (err.length) diario.push("❗ errori del telefono: " + err.slice(0, 4).join(" / "));
  } catch (e) { diario.push("❗ " + (e && e.stack || e)); }
  async function monta(fr, L, A) {   // i fotogrammi diventano un webm (MediaRecorder su una tela, alla stessa velocità)
    const t0 = fr[0].t, q = await browser.newPage({ viewport: { width: L, height: A } }); await q.setContent("<canvas id=c width=" + L + " height=" + A + "></canvas>");
    const b64 = await q.evaluate(async fr => { const c = document.getElementById("c"), x = c.getContext("2d"), imgs = await Promise.all(fr.map(f => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = "data:image/jpeg;base64," + f.d; })));
      const st = c.captureStream(30), rec = new MediaRecorder(st, { mimeType: "video/webm;codecs=vp8", videoBitsPerSecond: 3000000 }), parti = []; rec.ondataavailable = e => parti.push(e.data); x.drawImage(imgs[0], 0, 0); rec.start(); const T0 = fr[0].t, inizio = performance.now();
      for (let k = 0; k < fr.length; k++) { const quando = (fr[k].t - T0) * 1000; while (performance.now() - inizio < quando) await new Promise(r => setTimeout(r, 4)); x.drawImage(imgs[k], 0, 0); }
      await new Promise(r => setTimeout(r, 800)); await new Promise(r => { rec.onstop = r; rec.stop(); }); const blob = new Blob(parti, { type: "video/webm" }), buf = new Uint8Array(await blob.arrayBuffer()); let s = ""; for (let i = 0; i < buf.length; i += 32768) s += String.fromCharCode.apply(null, buf.subarray(i, i + 32768)); return btoa(s); }, fr);
    const f = path.join(DOVE, "mira-dito.webm"); fs.writeFileSync(f, Buffer.from(b64, "base64")); console.log("🎬 " + f + " · " + fr.length + " fotogrammi, " + Math.round((fr[fr.length - 1].t - t0) * 10) / 10 + " s");
    await q.close();
  }
  await browser.close();
  console.log(diario.join("\n") || "nessun errore");
  lascia();
})();
