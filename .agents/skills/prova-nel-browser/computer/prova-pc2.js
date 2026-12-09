// Prova di Revel House sul computer, giro 2 (7 dic 2026, «💻 Tutti i giochi belli sul computer»).
// node prova-pc2.js [--prima 8982] [--dopo 8981] [--giochi timeline,scopa] [--solo pc4,pc5]
//  pc4: sul TELEFONO (360x640, 360x780, 412x915) i giochi toccati sono identici a prima, elemento per elemento: la prima schermata
//       della partita (contro il Bot o sullo stesso telefono, col caso fermo: le stesse carte) e, nella Linea del tempo, il posto scelto.
//  pc5: la Linea del tempo sul COMPUTER (1366x768, 1920x1080): la linea in orizzontale (le carte da sinistra a destra, l'anno sopra,
//       tutti i punti sulla stessa riga), il posto si sceglie col mouse e resta in vista, la rotellina la fa scorrere di lato
//       (e non scorre la pagina), sul telefono la stessa linea è in verticale.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const PRIMA = +(arg.prima || 8982), DOPO = +(arg.dopo || 8981);
const GIOCHI = (arg.giochi || "timeline").split(",");
const SOLO = arg.solo ? arg.solo.split(",") : null, fa = n => !SOLO || SOLO.includes(n);
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia);
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "prova-pc2");
  for (let detto = false;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const INIT = (process.argv.includes("--stretto") ? "" : "window.__pcLargo=true;") + "(function(){var s=5>>>0;Math.random=function(){s=(s+0x6D2B79F5)>>>0;var t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};})();";
const esiti = [];
function esito(n, ok, t) { esiti.push(ok); console.log(n + (ok ? " OK · " : " NO · ") + t); }
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding"] });
  try {
    async function pagina(porta) {
      const ctx = await browser.newContext({ viewport: { width: 1940, height: 1100 }, deviceScaleFactor: 1, serviceWorkers: "block" });
      await ctx.addInitScript({ content: INIT });
      const page = await ctx.newPage();
      page.on("pageerror", e => console.log("❗ errore pagina (" + porta + "): " + e.message));
      await page.goto("http://localhost:" + porta + "/sw.js", { waitUntil: "load" });
      await page.evaluate(async () => {
        const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
        const t = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(t.split("// ===== ESEMPIO =====")[0]);
      });
      return page;
    }
    // ogni volta si riparte col caso fermo (stesse carte prima e dopo)
    const apri = (page, L, H, o) => page.evaluate(async ([L, H, o, INIT]) => {
      window.COPIONE.aiuti.pulisci(); document.querySelectorAll("iframe").forEach(f => f.remove());
      const w = await apriTel("Pc", Object.assign({ x: 0, senzaVecchiaSala: true, prima: w => { (0, w.eval)(INIT); } }, o || {}));
      const f = document.getElementById("tel-Pc");
      f.style.cssText = "position:absolute;left:0;top:0;border:0;background:#000;transform:none;width:" + L + "px;height:" + H + "px;z-index:9";
      w.dispatchEvent(new w.Event("resize"));
    }, [L, H, o || null, INIT]);
    const tess = (page, id) => page.evaluate(id => { const w = document.getElementById("tel-Pc").contentWindow, t = w.document.querySelector('.tessera[data-gioco="' + id + '"]'); if (t) { t.scrollIntoView(); t.click(); } return !!t; }, id);
    const clic = (page, re) => page.evaluate(([s, f]) => clicca(document.getElementById("tel-Pc").contentWindow, new RegExp(s, f)), [re.source, re.flags]);
    const disposizione = page => page.evaluate(() => {
      const w = document.getElementById("tel-Pc").contentWindow, d = w.document, out = [];
      try { d.getAnimations().forEach(a => { try { a.pause(); a.currentTime = 0; } catch (e) {} }); } catch (e) {}
      d.querySelectorAll("#app *").forEach(e => {
        if (e.closest(".tl-timer,.st-timer,canvas")) return;   // (la barra del tempo scende: dipende dall'istante della foto)
        const r = e.getBoundingClientRect(); if (!r.width && !r.height) return;
        const cl = typeof e.className === "string" ? e.className.split(/\s+/).filter(c => c && !/^(su|giu|acceso|sel|on|vis|anim|poco)/.test(c)).slice(0, 3).join(".") : "";
        out.push(e.tagName.toLowerCase() + (cl ? "." + cl : "") + " " + [r.left, r.top, r.width, r.height].map(v => Math.round(v * 10) / 10).join(","));
      });
      return { righe: out, col: w.SG.colonna ? w.SG.colonna() : 600, pc: w.SG.computer ? w.SG.computer() : false };
    });
    const avvia = async (pg, g) => {
      await tess(pg, g); await pg.waitForTimeout(1800);
      if (!await clic(pg, /Contro (il|i) Bot|col Bot|Da solo/)) await clic(pg, /Su questo telefono/);
      await pg.waitForTimeout(1800);
      await clic(pg, /^(▶\s*)?(Comincia|Gioca|Via|Inizia|Si parte)/); await pg.waitForTimeout(3500);
    };
    // ---------- pc4: il telefono identico ----------
    if (fa("pc4")) {
      const pagP = await pagina(PRIMA), pagD = await pagina(DOPO);
      let diff = 0, conti = 0, dett = [];
      for (const g of GIOCHI) for (const [L, H] of [[360, 640], [360, 780], [412, 915]]) {
        const scene = g === "timeline" ? ["partita", "posto"] : ["partita"];
        const ris = { partita: [], posto: [] };
        for (const pg of [pagP, pagD]) {
          await apri(pg, L, H); await pg.waitForTimeout(1500);
          await avvia(pg, g);
          ris.partita.push(await disposizione(pg));
          if (scene.includes("posto")) {
            await pg.evaluate(() => { const s = document.getElementById("tel-Pc").contentWindow.document.querySelectorAll(".tl-slot"); if (s.length) s[s.length - 1].click(); });
            await pg.waitForTimeout(900);
            ris.posto.push(await disposizione(pg));
          }
        }
        for (const sc of scene) {
          const [a, b] = ris[sc]; conti++;
          const sa = new Set(a.righe), sb = new Set(b.righe);
          const solo = a.righe.filter(x => !sb.has(x)).concat(b.righe.filter(x => !sa.has(x)).map(x => "+" + x));
          if (b.col !== 600 || b.pc) { diff++; dett.push(g + " " + L + "x" + H + " " + sc + ": colonna " + b.col + (b.pc ? ", crede di essere un computer" : "")); }
          if (solo.length) { diff++; dett.push(g + " " + L + "x" + H + " " + sc + ": " + solo.length + " elementi diversi, es. " + solo.slice(0, 4).join(" | ")); }
          console.log("   " + g + " " + L + "x" + H + " " + sc + ": " + a.righe.length + " elementi, diversi " + solo.length);
        }
      }
      esito("pc4", diff === 0, "sul telefono " + GIOCHI.join(", ") + " identici in " + conti + " schermate" + (dett.length ? ": " + dett.join(" ; ") : ""));
      await pagP.context().close(); await pagD.context().close();
    }
    // ---------- pc5: la Linea del tempo in orizzontale sul computer ----------
    if (fa("pc5")) {
      const pg = await pagina(DOPO); let ok = true; const t = [];
      for (const [L, H] of [[1366, 768], [1920, 1080], [412, 915]]) {
        const pc = L > 900;
        await apri(pg, L, H); await pg.waitForTimeout(1500); await avvia(pg, "timeline");
        const m = await pg.evaluate(() => {
          const w = document.getElementById("tel-Pc").contentWindow, d = w.document, z = d.querySelector(".tl-scroll"), asse = z && z.querySelector(".tl-asse");
          if (!asse) return { err: "niente linea" };
          const pezzi = [...asse.children].map(e => e.getBoundingClientRect());
          const punti = [...asse.querySelectorAll(".punto,.tl-slot .piu")].map(e => e.getBoundingClientRect()).filter(r => r.width > 0).map(r => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 }));
          return { dir: w.getComputedStyle(asse).flexDirection, n: pezzi.length, aDestra: pezzi.every((r, i) => !i || r.left >= pezzi[i - 1].right - 1), sotto: pezzi.every((r, i) => !i || r.top >= pezzi[i - 1].bottom - 1),
            yMin: Math.min(...punti.map(p => p.y)), yMax: Math.max(...punti.map(p => p.y)), app: w.getComputedStyle(d.getElementById("app")).maxWidth, pc: w.SG.computer() };
        });
        if (m.err) { ok = false; t.push(L + "x" + H + ": " + m.err); continue; }
        const buona = pc ? (m.dir === "row" && m.aDestra && m.yMax - m.yMin < 1.5 && m.pc) : (m.dir === "column" && m.sotto && !m.pc);
        if (!buona) ok = false;
        let r = L + "x" + H + ": " + (m.dir === "row" ? "orizzontale" : "verticale") + ", " + m.n + " pezzi" + (pc ? ", punti sulla stessa riga (scarto " + (m.yMax - m.yMin).toFixed(1) + " px), colonna " + m.app : "");
        if (pc) {
          // il posto si sceglie col MOUSE: l'ultimo «+» (a destra)
          const p = await pg.evaluate(() => { const s = [...document.getElementById("tel-Pc").contentWindow.document.querySelectorAll(".tl-slot .piu")].pop().getBoundingClientRect(); return { x: s.left + s.width / 2, y: s.top + s.height / 2 }; });
          await pg.mouse.click(p.x, p.y); await pg.waitForTimeout(900);
          const s = await pg.evaluate(() => { const w = document.getElementById("tel-Pc").contentWindow, d = w.document, z = d.querySelector(".tl-scroll"), sel = d.querySelector(".tl-slot.sel"), c = d.querySelector(".tl-conferma");
            if (!sel) return { sel: false }; const zr = z.getBoundingClientRect(), r = sel.getBoundingClientRect(), cr = c && c.getBoundingClientRect();
            return { sel: true, dentro: r.left >= zr.left - 1 && r.right <= zr.right + 1, fant: !!sel.querySelector(".fant"), conf: !!(cr && cr.width > 20 && !c.closest(".tl-nascosto")) }; });
          if (!s.sel || !s.dentro || !s.fant || !s.conf) ok = false;
          r += "; col mouse il posto scelto " + (s.sel ? (s.dentro ? "si vede intero" : "ESCE dalla linea") + (s.fant ? " con la carta" : " SENZA la carta") + (s.conf ? " e «Mettila qui»" : " e NIENTE «Mettila qui»") : "NON si sceglie");
          // la rotellina: con una linea più lunga dello schermo la fa scorrere di lato, la pagina resta ferma
          await pg.evaluate(() => { const d = document.getElementById("tel-Pc").contentWindow.document; d.querySelector(".tl-asse").style.paddingRight = "2600px"; d.querySelector(".tl-scroll").scrollLeft = 0; });
          await pg.waitForTimeout(200);
          const zr = await pg.evaluate(() => { const r = document.getElementById("tel-Pc").contentWindow.document.querySelector(".tl-scroll").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
          await pg.mouse.move(zr.x, zr.y);
          for (let i = 0; i < 4; i++) { await pg.mouse.wheel(0, 120); await pg.waitForTimeout(60); }
          await pg.waitForTimeout(400);
          const ro = await pg.evaluate(() => { const w = document.getElementById("tel-Pc").contentWindow, z = w.document.querySelector(".tl-scroll"); return { l: z.scrollLeft, t: z.scrollTop, pag: w.scrollY, ric: /ricaricare la pagina/i.test(w.document.body.innerText) }; });
          if (!(ro.l > 200) || ro.t !== 0 || ro.pag !== 0 || ro.ric) ok = false;
          r += "; rotellina: la linea va a destra di " + Math.round(ro.l) + " px (giù " + ro.t + ", pagina " + ro.pag + (ro.ric ? ", «Vuoi ricaricare»!" : "") + ")";
        }
        t.push(r);
      }
      esito("pc5", ok, "Linea del tempo: " + t.join(" ; "));
    }
    // ---------- pc6: «Clicca» al posto di «Tocca» solo sul computer ----------
    if (fa("pc6")) {
      const pg = await pagina(DOPO); let ok = true; const t = [];
      for (const [L, H] of [[1366, 768], [412, 915]]) {
        const pc = L > 900;
        await apri(pg, L, H); await pg.waitForTimeout(2500);
        // una scritta nuova che compare nell'app (come quelle dei giochi): sul computer diventa «Clicca», sul telefono resta
        await pg.evaluate(() => { const d = document.getElementById("tel-Pc").contentWindow.document, x = d.createElement("div"); x.id = "prova-clic"; x.textContent = "Tocca di nuovo ‹ per uscire"; d.getElementById("app").appendChild(x); const y = d.createElement("div"); y.id = "prova-mon"; y.textContent = "🪙 1.000"; d.getElementById("app").appendChild(y); });
        await pg.waitForTimeout(300);
        const tx = await pg.evaluate(() => document.getElementById("tel-Pc").contentWindow.document.getElementById("prova-clic").textContent);
        const mon = await pg.evaluate(() => document.getElementById("tel-Pc").contentWindow.document.getElementById("prova-mon").textContent);
        // (questo PC ha Windows 10, che la moneta 🪙 non la conosce: sul computer diventa 💰, sul telefono resta)
        if (mon !== (pc ? "💰 1.000" : "🪙 1.000")) ok = false;
        const buono = pc ? tx === "Clicca di nuovo ‹ per uscire" : tx === "Tocca di nuovo ‹ per uscire";
        if (!buono) ok = false; t.push(L + "x" + H + ": «" + (tx || "niente scritta") + "» «" + mon + "»");
      }
      const prove = await pg.evaluate(() => { const f = document.getElementById("tel-Pc").contentWindow.SG.cliccaTesto, c = [["Tocca la buca", "Clicca la buca"], ["Tocca a te!", "Tocca a te!"], ["Se no tocca all'altro", "Se no tocca all'altro"], ["nessuno la tocca", "nessuno la tocca"], ["una palla tocca la sponda", "una palla tocca la sponda"], ["Trascina col dito", "Trascina col mouse"], ["con un tocco", "con un clic"], ["due tocchi = +2", "due tocchi = +2"], ["Se tocchi la buca", "Se clicchi la buca"], ["a chi tocca?", "a chi tocca?"], ["Nuvola · tocca a ritmo!", "Nuvola · clicca a ritmo!"]]; return c.filter(x => f(x[0]) !== x[1]).map(x => x[0] + " → " + f(x[0])); });
      if (prove.length) ok = false;
      esito("pc6", ok, "«Clicca» solo sul computer: " + t.join(" ; ") + (prove.length ? " ; SBAGLIATE: " + prove.join(" | ") : " ; 11 frasi di prova giuste (il turno e la palla che tocca restano)"));
    }
  } finally { await browser.close(); lascia(); }
  console.log("— " + esiti.filter(x => x).length + " OK, " + esiti.filter(x => !x).length + " NO su " + esiti.length);
})();
