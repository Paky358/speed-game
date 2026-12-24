// 🎞️ PARTITA INTERA DI CONTROLLO (23 dic 2026, prima del lancio su TikTok): il motore comune. Partite vere a ×1 su telefoni finti affiancati
//   (412x915 e 360x640), una foto a ogni momento e ogni ~1,5 s, e il registro: quanto resta ferma ogni schermata, cosa esce o si taglia.
//   Un gioco = un file accanto (quiz.js, timeline.js): module.exports = { prova: nome → async (M) => {…} }.
//   node motore.js --gioco quiz --porta 8995 --dove <cartella> [--giro ospite,due]
const fs = require("fs"), path = require("path");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; process.argv.slice(2).forEach((a, i, L) => { if (a.startsWith("--")) arg[a.slice(2)] = L[i + 1] && !L[i + 1].startsWith("--") ? L[i + 1] : true; });
const BASE = "http://localhost:" + (arg.porta || 8995), G = require("./" + arg.gioco + ".js");
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
const vivo = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } };
const lascia = () => { if (mioLock) try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; };
process.on("exit", lascia); process.on("SIGINT", () => process.exit(130));
const fila = () => fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => vivo(+f.split("-")[1].split(".")[0]));
async function turno() {   // una prova alla volta su tutto il PC
  mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "partita-intera");
  while (fila()[0] !== path.basename(mioLock)) await new Promise(r => setTimeout(r, 2000));
}
async function giro(nome, fn) {
  await turno();
  const DOVE = path.join(arg.dove, nome); fs.rmSync(DOVE, { recursive: true, force: true }); fs.mkdirSync(DOVE, { recursive: true });
  const t0 = Date.now(), sec = () => ((Date.now() - t0) / 1000).toFixed(1).padStart(6, "0");
  const scrivi = r => { fs.appendFileSync(path.join(DOVE, "diario.txt"), sec() + " " + r + "\n"); };
  const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  let finito = false;
  try {
    const page = await (await browser.newContext({ viewport: { width: (G.telefoni || 4) > 4 ? 2340 : 1560, height: 920 }, deviceScaleFactor: 1.5, serviceWorkers: "block" })).newPage();
    page.on("pageerror", e => scrivi("❗ errore pagina: " + e.message));
    page.on("console", m => { if (m.type() === "error" && !/vibrate|favicon/.test(m.text())) scrivi("❗ console: " + m.text().slice(0, 200)); });
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async f => { (0, eval)(await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text()); await window.COPIONE.aiuti.carica(); for (const x of f) await window.COPIONE.carica(x); window.COPIONE.aiuti.pulisci(); }, G.carica || []);
    const ev = (f, a) => page.evaluate(f, a), dorme = ms => page.waitForTimeout(ms), tel = [];
    // il registro dentro la pagina: la schermata di ogni telefono ogni 100 ms (scritte che si vedono, senza cifre)
    await ev(() => {
      window.__REG = {};
      window.__firma = w => { const d = w.document; let s = "", n = ""; const it = d.createTreeWalker(d.body, 4); let x; while ((x = it.nextNode())) { const p = x.parentElement; if (!x.nodeValue.trim() || !p || !p.offsetParent || /SCRIPT|STYLE/.test(p.tagName)) continue; const c = w.getComputedStyle(p); if (c.visibility === "hidden" || +c.opacity < .05) continue; s += x.nodeValue.trim() + "|"; } return s; };
      setInterval(() => { document.querySelectorAll("iframe").forEach(f => { try { const w = f.contentWindow; if (!w.document || !w.document.body) return; const s = window.__firma(w), senza = s.replace(/\d/g, ""), R = window.__REG[f.id] = window.__REG[f.id] || { l: [], u: null }; if (senza !== R.u) { R.u = senza; R.l.push([Date.now(), s.slice(0, 260)]); } } catch (e) {} }); }, 100);
    });
    const guai = n => ev(n => {
      const w = window.finestra(n), d = w.document, W = w.innerWidth, H = w.innerHeight, out = [];
      const nm = e => "«" + (e.textContent || "").replace(/\s+/g, " ").trim().slice(0, 34) + "» " + String(e.className && e.className.baseVal == null ? e.className : "").slice(0, 26);
      const all = [].filter.call(d.querySelectorAll("body *"), e => { if (!e.offsetParent && w.getComputedStyle(e).position !== "fixed") return false; if (e.closest("svg") || e.classList.contains("emo")) return false; const c = w.getComputedStyle(e); return c.visibility !== "hidden" && +c.opacity > .1; });
      const foglie = all.filter(e => [].some.call(e.childNodes, k => k.nodeType === 3 && k.nodeValue.trim()));
      const rt = e => { let L = 1e9, T = 1e9, R = -1e9, B = -1e9; [].forEach.call(e.childNodes, k => { if (k.nodeType !== 3 || !k.nodeValue.trim()) return; const s = d.createRange(); s.selectNode(k); const r = s.getBoundingClientRect(); if (!r.width) return; L = Math.min(L, r.left); T = Math.min(T, r.top); R = Math.max(R, r.right); B = Math.max(B, r.bottom); }); return { left: L, top: T, right: R, bottom: B, width: R - L, height: B - T }; };
      const oriz = e => { for (let p = e.parentElement; p; p = p.parentElement) { const c = w.getComputedStyle(p); if (/auto|scroll/.test(c.overflowX + c.overflowY) && (p.scrollWidth > p.clientWidth + 2 || p.scrollHeight > p.clientHeight + 2)) return true; } return false; };
      const top = [];
      foglie.forEach(e => {
        const r = rt(e); if (r.width < 2 || r.height < 2) return;
        const c = w.getComputedStyle(e), f = parseFloat(c.fontSize), sc = oriz(e);
        if (!sc && (r.left < -1 || r.right > W + 1 || r.bottom > H + 1 || r.top < -1)) out.push("fuori schermo " + nm(e));
        if (e.scrollWidth > e.clientWidth + 1 && /hidden|clip/.test(c.overflowX) && e.clientWidth) out.push("tagliato " + nm(e));
        for (let p = e.parentElement, k = 0; p && k < 4 && p !== d.body; p = p.parentElement, k++) { const pc = w.getComputedStyle(p); if (/hidden|clip/.test(pc.overflowX + pc.overflowY)) { const q = p.getBoundingClientRect(); if (q.width && (r.left < q.left - 2 || r.right > q.right + 2 || r.top < q.top - 3 || r.bottom > q.bottom + 3)) { out.push("tagliato dal riquadro " + nm(e)); break; } } }
        if (f < 10.5) out.push("piccola " + f.toFixed(1) + " " + nm(e)); if (f > 44) out.push("grande " + f.toFixed(0) + " " + nm(e));
        if (r.top < H && r.bottom > 0) top.push([e, r]);
      });
      for (let i = 0; i < top.length; i++) for (let j = i + 1; j < top.length; j++) { const a = top[i], b = top[j]; if (a[0].contains(b[0]) || b[0].contains(a[0])) continue; const ox = Math.min(a[1].right, b[1].right) - Math.max(a[1].left, b[1].left), oy = Math.min(a[1].bottom, b[1].bottom) - Math.max(a[1].top, b[1].top); if (ox > 4 && oy > 5) { const m = d.elementFromPoint(Math.max(a[1].left, b[1].left) + ox / 2, Math.max(a[1].top, b[1].top) + oy / 2); if (m && (a[0].contains(m) || b[0].contains(m) || m.contains(a[0]) && m.contains(b[0]))) out.push("si toccano " + nm(a[0]) + " + " + nm(b[0])); } }
      const g = d.querySelector(".schermata:not(.home)"); if (g && g.scrollHeight > g.clientHeight + 4) out.push("la schermata scorre di " + (g.scrollHeight - g.clientHeight));
      return out.filter((x, i, L) => L.indexOf(x) === i).slice(0, 10);
    }, n).catch(e => ["(controllo: " + e.message.slice(0, 80) + ")"]);
    let nf = 0, occupato = Promise.resolve(); const giaDetto = {};
    const M = {
      page, ev, dorme, scrivi, tel, DOVE,
      // apre un telefono al posto k (0, 2 e 4 grandi 412x915, 1, 3 e 5 piccoli 360x640; fino a 6 se il gioco ha «telefoni: 6»)
      apri: async (n, k, opz, primaSrc) => {
        const x = [0, 416, 780, 1196, 1560, 1976][k], big = k % 2 === 0;
        await ev(async ([n, opz, src, x, L, H]) => { if (src) opz.prima = (0, eval)("(" + src + ")"); opz.x = x; opz.spiega = true; opz.senzaVecchiaSala = true; const p = window.apriTel(n, opz), f = document.getElementById("tel-" + n); Object.assign(f.style, { transform: "none", width: L + "px", height: H + "px", left: x + "px" }); await p; }, [n, opz || {}, primaSrc && primaSrc.toString(), x, big ? 412 : 360, big ? 915 : 640]);
        if (!tel[k]) tel[k] = n; scrivi("📱 si apre " + n + " (" + (big ? "412x915" : "360x640") + ")");
      },
      // la foto: coppie di telefoni (A = 0 e 1, B = 2 e 3)
      foto: (nome, quali) => (occupato = occupato.then(async () => {
        const k = String(++nf).padStart(3, "0");
        for (const c of (quali || "ABC")) { const i = "ABC".indexOf(c) * 2; if (!tel[i] && !tel[i + 1]) continue; await page.screenshot({ path: path.join(DOVE, k + c + "-" + sec() + "-" + nome + ".jpg"), type: "jpeg", quality: 82, clip: { x: i * 390, y: 0, width: 776, height: 916 } }); }
        for (const n of tel) if (n) for (const g of await guai(n)) { const z = n + g.replace(/\d+/g, "#"); if (giaDetto[z]) continue; giaDetto[z] = 1; scrivi("⚠️ foto " + k + " " + n + ": " + g); }
      }).catch(e => scrivi("foto: " + e.message.slice(0, 100)))),
      // («indietro» in un telefono muove la cronologia di tutti e quattro: la conferma può uscire anche sugli altri)
      restaTutti: () => ev(() => { [].forEach.call(document.querySelectorAll("iframe"), f => { const b = [].find.call(f.contentDocument.querySelectorAll("button"), b => b.offsetParent && /^\s*Resta/.test(b.textContent)); if (b) b.click(); }); }),
      clicca: (n, re, sel) => ev(([n, s, f, sel]) => window.clicca(window.finestra(n), new RegExp(s, f), sel || undefined), [n, re.source, re.flags, sel]),
      aspetta: async (f, a, ms, che) => { const t = Date.now(); for (;;) { const r = await ev(f, a); if (r) return r; if (Date.now() - t > (ms || 10000)) throw new Error("aspettavo " + (che || f.toString().slice(0, 90))); await dorme(100); } },
      // l'ospite prende il nome del suo telefono (gli aiuti dei giochi trovano i telefoni per nome); la foto del nome a caso c'è già
      nomeOspite: n => ev(n => { const w = window.finestra(n), c = w.document.querySelector(".bp-come .bp-ing-nome"); if (c) { c.value = n; c.dispatchEvent(new w.Event("input", { bubbles: true })); } }, n),
      testo: n => ev(n => window.testo(window.finestra(n)).replace(/\s+/g, " "), n)
    };
    try { await fn(M); finito = true; } catch (e) { scrivi("💥 " + e.message); await M.foto("errore"); }
    await occupato;
    const R = await ev(() => window.__REG), righe = [];
    Object.keys(R).forEach(k => R[k].l.forEach((x, i, L) => { const d = (i + 1 < L.length ? L[i + 1][0] : Date.now()) - x[0]; righe.push([((x[0] - t0) / 1000).toFixed(1), k.slice(4), (d / 1000).toFixed(1), x[1]]); }));
    righe.sort((a, b) => a[0] - b[0]); fs.writeFileSync(path.join(DOVE, "ferme.txt"), righe.map(r => r[0].padStart(6) + "  " + r[1].padEnd(9) + (r[2] > 2 ? " ⏸" : "  ") + r[2].padStart(5) + " s  " + r[3]).join("\n"));
    const er = await ev(() => window.erroriTel()); scrivi(er.length ? "❗ errori telefoni: " + er.slice(0, 6).join(" / ") : "nessun errore nei telefoni");
    scrivi(finito ? "✅ giro finito" : "❌ giro interrotto"); console.log(nome + (finito ? " finito" : " INTERROTTO") + " in " + sec() + " s, foto " + nf);
  } finally { await browser.close(); lascia(); }
}
(async () => { for (const g of String(arg.giro || Object.keys(G.giri).join(",")).split(",")) try { await giro(g, G.giri[g]); } catch (e) { console.log(g + " INTERROTTO " + e.stack); } })().catch(e => { console.log("💥 " + e.stack); process.exit(1); });
