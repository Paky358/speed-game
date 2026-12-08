// 💻 IL GIRO DEI GIOCHI SUL COMPUTER (7 dic 2026, chat «💻 Tutti i giochi belli sul computer»).
// Apre ogni gioco a misura di computer (mouse vero di Playwright: pointerType "mouse"), sceglie il modo più facile
// (contro il Bot, se no sullo stesso telefono; i giochi solo online con 2 amici-telefono), lo fa andare avanti da solo
// cliccando a caso tra le cose cliccabili (pesando i tasti, mai «Esci»), e fotografa: a-come, b-prepara, c-inizio, d-meta, e-fine.
// Uso: node giro.js --porta 8982 --dove D:/SG-computer-prove/giro2/prima --mis 1366x768,1920x1080 [--giochi tris,scopa] [--passi 70] [--veloce 2] [--seme 7]
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8982), DOVE = arg.dove || "D:/SG-computer-prove/giro2/foto";
const MIS = (arg.mis || "1366x768,1920x1080").split(",").map(s => s.split("x").map(Number));
const TUTTI = "timeline,asta,astafanta,nomicose,impostore,sipero,scalinata,horto,patata,hockey,tris,trisgigante,drop4,scopa,scopa2v2,scopone,blackjack,poker,ruota,ordine,scarabocchio,balla,calciobiliardo,pallamatta,biliardo,lunghezza,chidinoi,prezzo,unaparola,dadoveviene,memata,muro,pecoranera,arena,stima,quiz";
const GIOCHI = (arg.giochi || TUTTI).split(",");
const ONLINE = { ordine: 1, scarabocchio: 1, chidinoi: 1, memata: 1, muro: 1, quiz: 1 };
if (arg.online) arg.online.split(",").forEach(g => ONLINE[g] = 1);   // --online blackjack: anche questi giochi online (con gli amici)
const MISURA = arg.js ? fs.readFileSync(arg.js, "utf8") : null;   // --js file: a ogni foto, il risultato del file (eseguito nel telefono di chi gioca) in un .txt accanto
const PASSI = +(arg.passi || 70), SEME = +(arg.seme || 7), VEL = +(arg.veloce || 1);
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt");
const scrivi = s => { console.log(s); fs.appendFileSync(DIARIO, s + "\n"); };
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "giro-computer");
  let detto = false;
  for (;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
// il caso uguale a ogni giro (le stesse partite prima e dopo, finché i tempi vanno uguali)
const INIT = (process.argv.includes("--stretto") ? "" : "window.__pcLargo=true;") + "(function(){var s=" + SEME + ">>>0;Math.random=function(){s=(s+0x6D2B79F5)>>>0;var t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};})();";
// in ogni telefono: le cose cliccabili (il più esterno con la manina), visibili e non coperte
const AIUTI = function () {
  var NO = /(^|\s)(Esci|Indietro|Annulla|Chiudi|Abbandona|Cambia gioco|Lascia|Ricarica|Regole|Come si gioca|Profilo|Novità|Trofei|Classifica|Installa|Basta così|Smetti|Arrenditi|Ritirati|Mi arrendo|Esci dalla|Torna|Home|Condividi|WhatsApp|Copia|Invita|Foto)\b|^\s*[‹✕×⚙]|🏠|📸|⚙️/i;
  window.GIRO = {
    cand: function (w) {
      var d = w.document, out = [], Wd = w.innerWidth, Hd = w.innerHeight;
      var tutti = d.body.querySelectorAll("*");
      for (var i = 0; i < tutti.length; i++) {
        var e = tutti[i], tag = e.tagName;
        if (tag === "HTML" || tag === "BODY" || tag === "svg" || e.closest("svg") && tag !== "svg") continue;
        var cs = w.getComputedStyle(e);
        var cliccabile = cs.cursor === "pointer" || tag === "BUTTON" || tag === "CANVAS";
        if (!cliccabile) continue;
        if (tag !== "CANVAS" && e.parentElement && w.getComputedStyle(e.parentElement).cursor === "pointer" && tag !== "BUTTON") continue;
        if (tag !== "BUTTON" && e.closest("button")) continue;
        if (e.disabled || cs.visibility === "hidden" || cs.display === "none" || cs.pointerEvents === "none") continue;
        var r = e.getBoundingClientRect(); if (r.width < 6 || r.height < 6) continue;
        var cx = Math.max(r.left + 2, Math.min(r.right - 2, r.left + r.width / 2)), cy = Math.max(r.top + 2, Math.min(r.bottom - 2, r.top + r.height / 2));
        if (cx < 0 || cy < 0 || cx > Wd || cy > Hd) continue;
        var h = d.elementFromPoint(cx, cy); if (!h || !(h === e || e.contains(h))) continue;
        var t = (e.innerText || e.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim();
        if (NO.test(t)) continue;
        if (e.closest(".menu-sotto,.sg-targa,.st-faccine,.faccine,.sl-faccine,.ricarica-freccia,.st-reaz,.tl-faccine")) continue;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "A") continue;
        out.push({ x: cx, y: cy, w: r.width, h: r.height, t: t.slice(0, 40), tag: tag, btn: tag === "BUTTON" || /\bbtn\b/.test(e.className && e.className.baseVal == null ? e.className : ""), cv: tag === "CANVAS" });
      }
      return out;
    },
    // un campo vuoto da riempire (testo o numero)
    campo: function (w) {
      var c = [].slice.call(w.document.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=range]):not([readonly]):not([disabled]),textarea:not([readonly]):not([disabled])"));
      for (var i = 0; i < c.length; i++) { var e = c[i], r = e.getBoundingClientRect(); if (r.width < 10 || r.height < 6 || e.value) continue; if (w.getComputedStyle(e).visibility === "hidden") continue; return { x: r.left + r.width / 2, y: r.top + r.height / 2, num: e.type === "number" || e.inputMode === "numeric" || e.inputMode === "decimal" }; }
      return null;
    },
    impronta: function (w) { return (w.document.body.innerText || "").replace(/\s+/g, " ").slice(0, 600); },
    fine: function (w) { var t = w.document.body.innerText || ""; return !!w.document.querySelector(".ft-primo") || /Rivincita|Gioca ancora|Nuova partita|Classifica finale/.test(t); }
  };
};
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding"] });
  try {
    const ctx = await browser.newContext({ viewport: { width: Math.max(3060, 1940 + (+arg.amici || 0) * 370), height: 1100 }, deviceScaleFactor: 1, serviceWorkers: "block" });
    await ctx.addInitScript({ content: INIT });
    if (arg.init) await ctx.addInitScript({ content: fs.readFileSync(arg.init, "utf8") });   // --init file: uno script in più in ogni pagina (anche nei telefoni)
    if (VEL > 1) { const V = require("C:/Users/joetr/sg-strumenti/veloce.js"); await ctx.addInitScript({ content: V.testoIniziale(VEL, Date.now()) }); }
    const page = await ctx.newPage();
    let errori = [];
    page.on("pageerror", e => errori.push(e.message));
    page.on("console", m => { if (m.type() === "error" && !/favicon|Failed to load resource|ERR_/.test(m.text())) errori.push("console: " + m.text().slice(0, 160)); });
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    if (VEL > 1) { const V = require("C:/Users/joetr/sg-strumenti/veloce.js"); await V.animazioni(ctx, page, VEL); }
    await page.evaluate(async (aiuti) => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      const t = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js?" + Date.now())).text(); (0, eval)(t.split("// ===== ESEMPIO =====")[0]);
      (0, eval)("(" + aiuti + ")()");
    }, AIUTI.toString());
    const ev = (f, a) => page.evaluate(f, a), dorme = ms => page.waitForTimeout(ms);
    let caso = SEME * 7919 + 13; const rnd = () => { caso = (caso * 1103515245 + 12345) % 2147483648; return caso / 2147483648; };
    for (const [L, H] of MIS) {
      for (const g of GIOCHI) {
        const nome = "Pc", amici = [];
        errori = [];
        const cartella = path.join(DOVE, g); fs.mkdirSync(cartella, { recursive: true });
        const foto = async (scena) => { await dorme(700); await page.screenshot({ path: path.join(cartella, scena + "-" + L + "x" + H + ".png"), clip: { x: 0, y: 0, width: L, height: H } }); if (MISURA) { const r = await ev(([n, src]) => { try { const w = document.getElementById("tel-" + n).contentWindow; return JSON.stringify(w.eval(src), null, 1); } catch (e) { return "ERRORE " + e.message; } }, ["Pc", MISURA]).catch(e => "ERRORE " + e.message); fs.writeFileSync(path.join(cartella, scena + "-" + L + "x" + H + ".txt"), String(r)); } };
        const apri = async (n, opz, l, h, x) => ev(async ([n, opz, l, h, x]) => {
          COPIONE.aiuti.pulisci && n === "Pc" && COPIONE.aiuti.pulisci();
          const w = await apriTel(n, Object.assign({ x: x }, opz)); const f = document.getElementById("tel-" + n);
          f.style.cssText = "position:absolute;left:" + x + "px;top:0;border:0;background:#000;transform:none;width:" + l + "px;height:" + h + "px;z-index:9";
          w.dispatchEvent(new w.Event("resize")); return true;
        }, [n, opz, l, h, x]);
        const clicTesto = (n, re) => ev(([n, src, fl]) => { const w = document.getElementById("tel-" + n).contentWindow; const c = GIRO.cand(w).filter(c => new RegExp(src, fl).test(c.t)); return c[0] || null; }, [n, re.source, re.flags]);
        const mouse = async (n, x, y) => { const off = n === "Pc" ? 0 : await ev(n => parseFloat(document.getElementById("tel-" + n).style.left), n); await page.mouse.click(off + x, y); };
        const tocca = async (n, re) => { const c = await clicTesto(n, re); if (!c) return false; await mouse(n, c.x, c.y); return c.t; };
        try {
          await apri(nome, { senzaVecchiaSala: true }, L, H, 0);
          if (arg.css) await ev(([n, css]) => { const d = document.getElementById("tel-" + n).contentWindow.document, st = d.createElement("style"); st.textContent = "@media (hover:hover) and (pointer:fine) and (min-width:900px) and (min-aspect-ratio:5/4){" + css + "}"; d.head.appendChild(st); }, [nome, fs.readFileSync(arg.css, "utf8")]);
          await dorme(1500);
          const t0 = await ev(([n, id]) => { const w = document.getElementById("tel-" + n).contentWindow; const t = w.document.querySelector('.tessera[data-gioco="' + id + '"]'); if (!t) return null; t.scrollIntoView({ block: "center" }); const r = t.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, [nome, g]);
          if (!t0) { scrivi("❗ " + g + " " + L + "x" + H + ": niente tessera"); continue; }
          await dorme(400); await page.mouse.click(t0.x, t0.y); await dorme(2200);
          await foto("a-come");
          let modo;
          if (ONLINE[g]) {
            modo = await tocca(nome, /Online/);
            await dorme(2500);
            await foto("b-regole");
            if (await tocca(nome, /Apri la stanza/)) await dorme(3500);
            const cod = await ev(n => { const w = document.getElementById("tel-" + n).contentWindow; const m = (w.document.body.innerText || "").match(/\b[A-HJ-NP-Z2-9]{4}\b/g); return m ? m[m.length - 1] : null; }, nome);
            const codice = await ev(() => Object.keys(ufficio(0).retained).filter(k => k.endsWith("/stato")).map(k => k.split("/")[2]));
            scrivi("   " + g + " codice letto: " + cod + " stanze: " + JSON.stringify(codice).slice(0, 80));
            const cc = (codice || []).map(s => (s.match(/([A-Z0-9]{4})$/) || [])[1]).filter(Boolean);
            const COD = cc.length ? cc[cc.length - 1] : cod;
            for (const [i, a] of ["Luca", "Giulia", "Marta", "Ciro", "Anna", "Bea"].slice(0, arg.amici ? +arg.amici : g === "muro" ? 3 : 2).entries()) {
              await apri(a, { hash: "gioco=" + g + "&stanza=" + COD }, 360, 740, 1940 + i * 370);
              amici.push(a); await dorme(1800);
            }
            for (let k = 0; k < 30; k++) { const n = await ev(n => { const m = (document.getElementById("tel-" + n).contentWindow.document.body.innerText || "").match(/(d+) in sala/); return m ? +m[1] : 0; }, nome); if (n >= amici.length + 1) break; await dorme(500); }   // aspetto che tutti siano in saletta
            await dorme(1500);
            await foto("b-prepara");
            if (arg.amici) for (const [i, a] of amici.entries()) await page.screenshot({ path: path.join(cartella, "b-amico" + (i + 1) + "-" + L + "x" + H + ".png"), clip: { x: 1940 + i * 370, y: 0, width: 360, height: 740 } }).catch(() => {});
            await tocca(nome, /Comincia|Si parte|Gioca|Iniziamo|Via\b/);
          } else {
            modo = (arg.modo ? await tocca(nome, new RegExp(arg.modo, "i")) : null) || await tocca(nome, /Contro (il|i) Bot|Da solo|col Bot/) || await tocca(nome, /Su questo telefono|stesso telefono|Un telefono/i);
            await dorme(2200);
            await foto("b-prepara");
            // sullo stesso telefono: almeno 3 giocatori
            for (let k = 0; k < (+arg.quanti || 3); k++) { const n = await ev(n => document.getElementById("tel-" + n).contentWindow.document.querySelectorAll(".pp-gente .pp-g, .sala-riga, .pp-fila > *").length, nome); if (n >= (+arg.quanti || 3)) break; if (!await tocca(nome, /Aggiungi|＋/)) break; await dorme(500); }
            await tocca(nome, /^(▶\s*)?(Gioca|Via|Comincia|Inizia|Si parte|Iniziamo|Pronti)/i) || await tocca(nome, /Gioca|Comincia|Si parte/);
          }
          scrivi("▶ " + g + " " + L + "x" + H + " modo: " + modo);
          await dorme(3500);
          await foto("c-inizio");
          const visti = {}; let prima = "", fermo = 0, fatta = false, metaFatta = false, passi = 0;
          const tel = [nome].concat(amici);
          let quandoN = 0, quandoP = 0;
          for (passi = 0; passi < PASSI; passi++) {
            for (const n of tel) {
              const st = await ev(n => { const f = document.getElementById("tel-" + n); if (!f) return null; const w = f.contentWindow; return { c: GIRO.cand(w), campo: GIRO.campo(w), imp: GIRO.impronta(w), fine: GIRO.fine(w) }; }, n);
              if (!st) continue;
              if (n === nome && st.fine) { fatta = true; break; }
              if (n === nome) { if (st.imp === prima) fermo++; else { fermo = 0; prima = st.imp; } }
              const off = n === nome ? 0 : 1940 + (amici.indexOf(n)) * 370;
              if (st.campo && rnd() < 0.7) {
                await page.mouse.click(off + st.campo.x, st.campo.y);
                await page.keyboard.type(st.campo.num ? String(10 + Math.floor(rnd() * 90)) : ["mare", "pizza", "Roma", "gatto", "sole"][Math.floor(rnd() * 5)], { delay: 15 });
                await page.keyboard.press("Enter");
                continue;
              }
              if (!st.c.length) continue;
              const pesi = st.c.map(c => { const k = n + "|" + c.t + "|" + Math.round(c.x / 20) + "|" + Math.round(c.y / 20); const v = visti[k] || 0; let p = (c.btn ? 3 : 1) / (1 + v * 1.5); if (c.cv) p = fermo > 4 ? 4 : 0.6; if (/^(\+|−|-)\d|^\d+$/.test(c.t)) p *= 0.4; return { c, k, p }; });
              let tot = pesi.reduce((a, b) => a + b.p, 0), r = rnd() * tot, sc = pesi[0];
              for (const q of pesi) { r -= q.p; if (r <= 0) { sc = q; break; } }
              visti[sc.k] = (visti[sc.k] || 0) + 1;
              const c = sc.c;
              if (c.cv) {   // tela: un trascinamento col mouse (fionda, racchetta, ruota, disegno)
                const x0 = off + c.x + (rnd() - 0.5) * c.w * 0.5, y0 = c.y + (rnd() - 0.5) * c.h * 0.5, a = rnd() * Math.PI * 2, d = 60 + rnd() * 120;
                await page.mouse.move(x0, y0); await page.mouse.down();
                for (let s = 1; s <= 8; s++) { await page.mouse.move(x0 + Math.cos(a) * d * s / 8, y0 + Math.sin(a) * d * s / 8); await dorme(16); }
                await page.mouse.up();
              } else await page.mouse.click(off + c.x, c.y);
            }
            if (fatta) break;
                        await dorme(450);
            if (arg.quando && quandoN < 2) {   // --quando SEL: una foto (e una seconda 6 passi dopo) quando SEL si vede sul telefono di chi gioca
              const vede = await ev((o) => { const f = document.getElementById("tel-" + o.n); const e = f && f.contentWindow.document.querySelector(o.s); return !!(e && e.offsetParent); }, { n: nome, s: arg.quando });
              if (vede && (quandoN === 0 || passi >= quandoP + 6)) { await foto("g-quando" + (quandoN || "")); quandoN++; quandoP = passi; }
            }
            if (!metaFatta && passi >= Math.floor(PASSI * 0.35)) { await foto("d-meta"); metaFatta = true; }
          }
          if (!metaFatta) await foto("d-meta");
          await foto("e-fine");
          scrivi("   " + g + " " + L + "x" + H + ": " + (fatta ? "finita" : "non finita") + " dopo " + passi + " passi" + (errori.length ? " · ERRORI: " + errori.slice(0, 4).join(" | ") : ""));
          // le schermate degli amici (solo online)
          for (const [i, a] of amici.entries()) await page.screenshot({ path: path.join(cartella, "f-amico" + (i + 1) + "-" + L + "x" + H + ".png"), clip: { x: 1940 + i * 370, y: 0, width: 360, height: 740 } }).catch(() => {});
        } catch (e) { scrivi("❗ " + g + " " + L + "x" + H + ": " + e.message.slice(0, 200)); }
        await ev(() => { document.querySelectorAll("iframe").forEach(f => f.remove()); }).catch(() => {});
      }
    }
  } finally { await browser.close(); lascia(); }
})();
