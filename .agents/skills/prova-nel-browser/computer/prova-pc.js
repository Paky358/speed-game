// Prova di Revel House sul computer (7 dic 2026). node prova-pc.js
//  pc1: sul telefono (360x640, 360x780, 412x915) la posizione e la misura di OGNI elemento sono identiche a prima
//       (8973 = copia senza modifiche, 8972 = con), in prima schermata, «Come giocate?» della Scopa, Air Hockey col Bot, saletta;
//       e SG.colonna() = 600, la regola del computer spenta.
//  pc2: sul computer (1366x768, 1920x1080) l'Air Hockey col MOUSE: la racchetta va dove si clicca e dove si trascina.
//  pc3: sul computer la rotellina in cima alla prima schermata non fa partire «Vuoi ricaricare la pagina?».
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia);
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "prova-pc");
  for (let detto = false;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const esiti = [];
function esito(n, ok, t) { esiti.push(ok); console.log(n + (ok ? " OK · " : " NO · ") + t); }
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding"] });
  try {
    async function pagina(porta) {
      const ctx = await browser.newContext({ viewport: { width: 1940, height: 1100 }, deviceScaleFactor: 1, serviceWorkers: "block" });
      const page = await ctx.newPage();
      page.on("pageerror", e => console.log("❗ errore pagina (" + porta + "): " + e.message));
      await page.goto("http://localhost:" + porta + "/sw.js", { waitUntil: "load" });
      await page.evaluate(async () => {
        const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
        const t = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(t.split("// ===== ESEMPIO =====")[0]);
        window.COPIONE.aiuti.pulisci();
      });
      return page;
    }
    const apri = (page, L, H, o) => page.evaluate(async ([L, H, o]) => {
      window.COPIONE.aiuti.pulisci(); document.querySelectorAll("iframe").forEach(f => f.remove());
      const w = await apriTel("Pc", Object.assign({ x: 0 }, o || {}));
      const f = document.getElementById("tel-Pc");
      f.style.cssText = "position:absolute;left:0;top:0;border:0;background:#000;transform:none;width:" + L + "px;height:" + H + "px;z-index:9";
      w.dispatchEvent(new w.Event("resize"));
    }, [L, H, o || null]);
    const W = "document.getElementById('tel-Pc').contentWindow";
    const tess = (page, id) => page.evaluate(id => { const w = document.getElementById("tel-Pc").contentWindow, t = w.document.querySelector('.tessera[data-gioco="' + id + '"]'); if (t) { t.scrollIntoView(); t.click(); } return !!t; }, id);
    const clic = (page, re) => page.evaluate(([s, f]) => clicca(document.getElementById("tel-Pc").contentWindow, new RegExp(s, f)), [re.source, re.flags]);
    // la «fotografia» della disposizione: ogni elemento visibile dell'app con posizione e misura (arrotondate al decimo)
    const disposizione = page => page.evaluate(() => {
      const w = document.getElementById("tel-Pc").contentWindow, d = w.document, out = [];
      d.querySelectorAll("#app *").forEach(e => { if (e.children.length === 0 && /^[A-Z2-9]{4}$/.test((e.textContent || "").replace(/s/g, ""))) e.textContent = "ABCD"; });   // (il codice della stanza è a caso)
      try { d.getAnimations().forEach(a => { try { a.pause(); a.currentTime = 0; } catch (e) {} }); } catch (e) {}   // (le animazioni ferme allo stesso punto: le faccine che galleggiano)
      d.querySelectorAll("#app *, body > .menu-sotto").forEach(e => {
        const r = e.getBoundingClientRect(); if (!r.width && !r.height) return;
        const cl = typeof e.className === "string" ? e.className.split(/\s+/).filter(c => c && !/^(su|giu|acceso|sel|on|vis|anim)/.test(c)).slice(0, 3).join(".") : "";
        out.push(e.tagName.toLowerCase() + (cl ? "." + cl : "") + " " + [r.left, r.top, r.width, r.height].map(v => Math.round(v * 10) / 10).join(","));
      });
      const tt = d.querySelector(".pp-tt"); return { tit: tt ? tt.innerText.split(String.fromCharCode(10)).join(" / ") : "", righe: out, col: w.SG.colonna ? w.SG.colonna() : 600, mw: w.getComputedStyle(d.getElementById("app")).maxWidth };
    });
    // ---------- pc1: il telefono identico ----------
    const pagP = await pagina(8973), pagD = await pagina(8972);
    let diff = 0, conti = 0, dett = [];
    for (const [L, H] of [[360, 640], [360, 780], [412, 915]]) {
      for (const scena of ["home", "come", "hockey", "saletta"]) {
        const ris = [];
        for (const pg of [pagP, pagD]) {
          await apri(pg, L, H, scena === "saletta" ? { salaSempre: true } : null); await pg.waitForTimeout(1600);
          if (scena !== "home") { await tess(pg, scena === "hockey" ? "hockey" : "scopa"); await pg.waitForTimeout(1600); }
          if (scena === "hockey") { await clic(pg, /Contro il Bot/); await pg.waitForTimeout(1500); await clic(pg, /Gioca|Via|Comincia|Inizia/); await pg.waitForTimeout(2500); }
          if (scena === "saletta") { await pg.evaluate(() => { const w = document.getElementById("tel-Pc").contentWindow; if (w.SGNet) w.SGNet.nuovoCodice = n => (n === 6 ? "ABCDEF" : "ABCD"); }); await clic(pg, /^\W*Online/); await pg.waitForTimeout(3000); }
          ris.push(await disposizione(pg));
        }
        const [a, b] = ris; conti++;
        const sa = new Set(a.righe), sb = new Set(b.righe);
        const solo = a.righe.filter(x => !sb.has(x)).concat(b.righe.filter(x => !sa.has(x)).map(x => "+" + x));
        // (nella saletta il codice della stanza è a caso: le sue lettere possono avere larghezze diverse)
        const vere = solo.filter(x => !/sl-cod|codice|sala-cod/.test(x));
        if (b.col !== 600 || b.mw !== "600px") { diff++; dett.push(L + "x" + H + " " + scena + ": colonna " + b.col + " " + b.mw); }
        if (vere.length) { diff++; dett.push(L + "x" + H + " " + scena + ": " + vere.length + " elementi diversi, es. " + vere.slice(0, 4).join(" | ")); }
        if (a.tit !== b.tit) console.log("      titoli: «" + a.tit + "» / «" + b.tit + "»");
        console.log("   " + L + "x" + H + " " + scena + ": " + a.righe.length + " elementi, diversi " + vere.length + (solo.length !== vere.length ? " (+" + (solo.length - vere.length) + " del codice a caso)" : ""));
      }
    }
    esito("pc1", diff === 0, "telefono identico in " + conti + " schermate (360x640, 360x780, 412x915)" + (dett.length ? ": " + dett.join(" ; ") : ""));
    // ---------- pc2: Air Hockey col mouse ----------
    const centro = (page, vic) => page.evaluate((vic) => {   // il centro della racchetta blu (pixel azzurri nella metà di sotto, lontano dai bordi)
      const w = document.getElementById("tel-Pc").contentWindow, cv = [].slice.call(w.document.querySelectorAll("#app canvas")).sort((a, b) => b.width * b.height - a.width * a.height)[0], r = cv.getBoundingClientRect();
      const c = cv.getContext("2d"), dpr = cv.width / r.width, img = c.getImageData(0, 0, cv.width, cv.height).data;
      let sx = 0, sy = 0, n = 0;
      for (let y = Math.round(cv.height * .5); y < cv.height * .93; y += 2) for (let x = Math.round(cv.width * .1); x < cv.width * .9; x += 2) {
        const i = (y * cv.width + x) * 4, R = img[i], G = img[i + 1], B = img[i + 2];
        if (R > 235 && G > 235 && B > 235 && (!vic || Math.hypot(r.left + x / dpr - vic[0], r.top + y / dpr - vic[1]) < 95)) { sx += x; sy += y; n++; }   // l'anello bianco della racchetta (il disco è sopra, nella metà dell'avversario all'inizio)
      }
      return n ? { x: r.left + sx / n / dpr, y: r.top + sy / n / dpr, n, r: { l: r.left, t: r.top, w: r.width, h: r.height } } : { n: 0, r: { l: r.left, t: r.top, w: r.width, h: r.height } };
    }, vic || null);
    let ok2 = true, t2 = [];
    for (const [L, H] of [[1366, 768], [1920, 1080]]) {
      await apri(pagD, L, H); await pagD.waitForTimeout(1500);
      await tess(pagD, "hockey"); await pagD.waitForTimeout(1500); await clic(pagD, /Contro il Bot/); await pagD.waitForTimeout(1500); await clic(pagD, /Gioca|Via|Comincia|Inizia/); await pagD.waitForTimeout(2500);
      const p0 = await centro(pagD); const R = p0.r;
      const bers = [[R.l + R.w * .3, R.t + R.h * .72], [R.l + R.w * .7, R.t + R.h * .85], [R.l + R.w * .5, R.t + R.h * .62]];
      let peggio = 0;
      // un clic: la racchetta salta lì; poi si trascina tenendo premuto fino al punto dopo
      await pagD.mouse.move(bers[0][0], bers[0][1]); await pagD.mouse.down(); await pagD.waitForTimeout(250);
      let p = await centro(pagD, bers[0]); peggio = Math.max(peggio, Math.hypot(p.x - bers[0][0], p.y - bers[0][1]));
      for (const b of bers.slice(1)) { await pagD.mouse.move(b[0], b[1], { steps: 12 }); await pagD.waitForTimeout(250); p = await centro(pagD, b); peggio = Math.max(peggio, Math.hypot(p.x - b[0], p.y - b[1])); }
      await pagD.mouse.up();
      const tr = await pagD.evaluate(() => { const w = document.getElementById("tel-Pc").contentWindow, a = w.document.getElementById("app"), cs = w.getComputedStyle(a); return cs.transform + " zoom " + (cs.zoom || 1) + " col " + w.SG.colonna(); });
      t2.push(L + "x" + H + ": campo " + Math.round(R.w) + "x" + Math.round(R.h) + ", racchetta al massimo a " + peggio.toFixed(1) + " px dal mouse (" + tr + ")");
      if (!(peggio < 8) || !p0.n) ok2 = false;
    }
    esito("pc2", ok2, "Air Hockey col mouse: " + t2.join(" ; "));
    // ---------- pc3: la rotellina ----------
    await apri(pagD, 1366, 768); await pagD.waitForTimeout(1500);
    await pagD.mouse.move(683, 300);
    for (let i = 0; i < 8; i++) { await pagD.mouse.wheel(0, -400); await pagD.waitForTimeout(80); }
    for (let i = 0; i < 3; i++) { await pagD.mouse.wheel(0, 300); await pagD.waitForTimeout(80); await pagD.mouse.wheel(0, -900); await pagD.waitForTimeout(80); }
    await pagD.waitForTimeout(600);
    const ric = await pagD.evaluate(() => /ricaricare la pagina/i.test(document.getElementById("tel-Pc").contentWindow.document.body.innerText));
    const col = await pagD.evaluate(() => { const w = document.getElementById("tel-Pc").contentWindow; return w.getComputedStyle(w.document.getElementById("app")).maxWidth; });
    esito("pc3", !ric, "rotellina in cima alla prima schermata a 1366x768: " + (ric ? "è comparso «Vuoi ricaricare la pagina?»" : "niente «Vuoi ricaricare»") + " (prima schermata larga " + col + ")");
  } finally { await browser.close(); lascia(); }
  console.log("— " + esiti.filter(x => x).length + " OK, " + esiti.filter(x => !x).length + " NO su " + esiti.length);
})();
