// LE FOTO E IL VIDEO DI «💡 LO SAPEVO!» (4 dic 2026). Edge invisibile, uno strumento alla volta (stessa fila di prova.js).
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\quiz\foto.js --porta 8991 --dove D:\SG-quiz-prove\partita [--video]
// (il server della copia acceso sulla porta). Partita online in 4 (Paky tiene la partita, Giulia, Luca, Marco), Dina che guarda col
// link, Ugo che arriva a metà; 2 giri coi tempi VERI. Al 1° giro Paky, Giulia e Marco tirano a Luca 🧊 Ghiaccio, 🫧 Schiuma e
// 🌀 Giostra: le foto sono soprattutto di Luca (a 360x780 e 360x640); con --video la ruota, l'argomento, il conto e la prima
// domanda di Luca coi 3 malus (strofina, rompe il ghiaccio, risponde) diventano un video: video-luca.webm (+ foglio dei fotogrammi).
// Scrive diario.txt con le cose che escono dallo schermo, la pagina che scorre e i numeri senza il punto.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8991), DOVE = arg.dove || path.join(__dirname, "foto");
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-quiz");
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
      await window.COPIONE.carica("quiz/prove.js");
      window.COPIONE.aiuti.pulisci();
    });
    const ev = (f, a) => page.evaluate(f, a);
    const dorme = ms => page.waitForTimeout(ms);
    let nf = 0;
    async function scatta(nome, file, L, H) {
      await ev(([n, L, H]) => {
        document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; });
        const f = document.getElementById("tel-" + n); if (!f) return;
        f.__vec = f.__vec || f.style.cssText;
        f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = H + "px"; f.style.zIndex = 9999;
        f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize"));
      }, [nome, L, H]);
      await dorme(450);
      await page.screenshot({ path: path.join(DOVE, file + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
      const info = await ev(n => {
        const w = window.finestra(n); if (!w) return "(niente)";
        const d = w.document, tx = (d.body.innerText || "").replace(/\s+/g, " ").trim().slice(0, 220), fuori = [];
        d.querySelectorAll(".quiz-scena button, .quiz-chip, .quiz-q, .quiz-rnome, .quiz-rsotto, .quiz-esito, .quiz-vtit, .quiz-vnota, .quiz-anome, .classifica li, .fine-tasti button").forEach(e => {
          if (!e.offsetParent) return;
          const r = e.getBoundingClientRect();
          if (r.width && (r.right > w.innerWidth + 1 || r.left < -1 || r.bottom > w.innerHeight + 1 || r.top < -1)) fuori.push((e.className || e.tagName) + "«" + e.textContent.trim().slice(0, 20) + "»");
        });
        const scL = [].filter.call(d.querySelectorAll(".schermata, .schermata .contenuto, .quiz-scena, .quiz-v.on"), c => c.offsetParent && c.scrollHeight > c.clientHeight + 2).map(c => c.className.split(" ").slice(0, 2).join(".") + "+" + (c.scrollHeight - c.clientHeight));
        const num = (tx.match(/\b\d{4,}\b/g) || []).filter(x => !/^(1[0-9]|20)\d\d$/.test(x));
        return tx + (scL.length ? " · ⚠️ SCORRE " + scL.join(",") : "") + (fuori.length ? " · ⚠️ FUORI: " + fuori.slice(0, 6).join(" | ") : "") + (num.length ? " · ⚠️ NUMERI SENZA PUNTO: " + num.join(",") : "");
      }, nome);
      await ev(() => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = "visible"; if (f.__vec) { f.style.cssText = f.__vec; delete f.__vec; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } }); });
      await dorme(150);
      scriviD("📸 " + file + " · " + nome + " · " + info);
    }
    async function due(n, f, solo) {
      const k = String(++nf).padStart(2, "0");
      await scatta(n, k + "-" + f + "-780", 360, 780);
      if (!solo) await scatta(n, k + "-" + f + "-640", 360, 640);
    }
    fs.writeFileSync(DIARIO, "Lo Sapevo! in 4 + chi guarda + chi arriva tardi · " + new Date().toISOString() + "\n");
    const AMICI = ["Giulia", "Luca", "Marco"], NOMI = ["Paky"].concat(AMICI);
    await ev(a => (async () => {
      const prima = w => { w.__QUIZ_GIRI = 2; w.__QUIZ_TEMPI = { giro: 30000 }; };   // (la ruota aspetta la spinta: il tempo delle foto)
      const P = await window.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-il-pappone" }, prima });
      const C = await window.apriStanza(P, "Lo Sapevo!"); window.__C = C;
      for (let i = 0; i < a.length; i++) await window.apriTel(a[i], { hash: "gioco=quiz&stanza=" + C, x: 380 * (i + 1), prima });
    })(), AMICI);
    const vm = () => ev(() => COPIONE.aiuti.vm(window.__C) || {});
    const finoA = async (cond, ms) => { const t = Date.now() + (ms || 60000); while (Date.now() < t) { const v = await vm(); if (cond(v)) return v; await dorme(120); } return null; };
    const idDi = n => ev(n => { const p = (COPIONE.aiuti.vm(window.__C).players || []).filter(x => x.nome === (n === "Paky" ? "IL PAPPONE" : n))[0]; return p && p.id; }, n);
    await finoA(v => (v.players || []).length === 4, 15000);
    await dorme(800);
    await due("Paky", "saletta-host", true);
    await ev(() => window.clicca(window.finestra("Paky"), /Comincia/));
    await finoA(v => v.fase === "gioco" && v.passo === "ruota", 10000);
    await ev(c => window.apriTel("Dina", { hash: "gioco=quiz&stanza=" + c + "&guarda=1", x: 1520, prima: w => { w.__QUIZ_GIRI = 2; } }), await ev(() => window.__C));
    // i malus in mano (scelti per le foto): tre a Luca
    const mani = { Paky: "ghiaccio", Giulia: "schiuma", Marco: "giostra", Luca: "tarlo" };
    for (const n of Object.keys(mani)) { const id = await idDi(n); await ev(([id, t]) => window.finestra("Paky").__quizMani(id, [t]), [id, mani[n]]); }
    await dorme(900);
    await due("Paky", "g1-ruota-tocca-a-me");
    await due("Luca", "g1-ruota-luca");
    // Giulia sceglie la schiuma: i nomi a chi tirarla
    await ev(() => { const w = window.finestra("Giulia"); const c = [].find.call(w.document.querySelectorAll(".quiz-carta"), b => /Schiuma/.test(b.textContent)); if (c) c.click(); });
    await dorme(400);
    await due("Giulia", "g1-giulia-sceglie-luca");
    await ev(() => { const w = window.finestra("Giulia"), b = [].find.call(w.document.querySelectorAll(".quiz-ber"), x => /^Luca/.test(x.textContent)); if (b) b.click(); });
    await ev(() => window.PROVE_quiz.tira(window.finestra("Paky"), "ghiaccio", "Luca"));
    await ev(() => window.PROVE_quiz.tira(window.finestra("Marco"), "giostra", "Luca"));
    await dorme(600);
    await due("Giulia", "g1-giulia-ha-tirato", true);
    // il video: il telefono di Luca a 360x780, i fotogrammi del browser, poi un webm
    let cdp = null, frames = [];
    async function videoVia(n) {
      await ev(n => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; }); const f = document.getElementById("tel-" + n); f.__vec = f.style.cssText; f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = "360px"; f.style.height = "780px"; f.style.zIndex = 9999; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); }, n);
      await page.setViewportSize({ width: 360, height: 780 }); await dorme(400);
      cdp = await ctx.newCDPSession(page); frames = [];
      cdp.on("Page.screencastFrame", async f => { frames.push({ d: f.data, t: f.metadata.timestamp }); try { await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }); } catch (e) {} });
      await cdp.send("Page.startScreencast", { format: "jpeg", quality: 82, maxWidth: 540, maxHeight: 1170, everyNthFrame: 1 });
    }
    async function videoFine(nome) {
      await cdp.send("Page.stopScreencast"); await dorme(300);
      await page.setViewportSize({ width: 1900, height: 1000 });
      await ev(() => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = "visible"; if (f.__vec) { f.style.cssText = f.__vec; delete f.__vec; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } }); });
      await monta(browser, frames, path.join(DOVE, nome));
    }
    if (arg.video) { scriviD("⏺ video: via"); await videoVia("Luca"); scriviD("⏺ video: registra"); }
    // Paky spinge la ruota
    await ev(() => window.PROVE_quiz.spingi(window.finestra("Paky")));
    if (!arg.video) { await dorme(1600); await due("Luca", "g1-ruota-gira", true); }
    scriviD("⏺ spinta"); let v = await finoA(v => v.passo === "argomento", 15000); scriviD("⏺ argomento " + !!v);
    if (!arg.video) { await dorme(600); await due("Luca", "g1-argomento"); }
    v = await finoA(v => v.passo === "pronti", 10000);
    if (!arg.video) { await dorme(800); await due("Luca", "g1-pronti"); }
    v = await finoA(v => v.passo === "domanda", 10000); scriviD("⏺ domanda " + !!v);
    const g = await ev(() => window.finestra("Paky").__quizH().dom.g);
    if (!arg.video) { await dorme(400); await due("Luca", "d1-luca-legge", true); }
    await finoA(v => v.mostra === 0 || true, 100);
    await dorme(arg.video ? 2600 : 1700);
    if (!arg.video) { await due("Luca", "d1-luca-colpito"); await due("Paky", "d1-paky", true); await due("Dina", "d1-dina-guarda", true); }
    // gli altri rispondono (Paky giusto, Giulia e Marco sbagliano)
    await ev(g => { window.PROVE_quiz.rispondi(window.finestra("Paky"), g); }, g);
    await dorme(900);
    await ev(g => { window.PROVE_quiz.rispondi(window.finestra("Giulia"), (g + 1) % 4); }, g);
    // Luca strofina la schiuma col dito, piano, poi rompe il ghiaccio e risponde
    await ev(() => {
      const w = window.finestra("Luca"), c = w.document.querySelector(".quiz-schiuma"); if (!c) return;
      const r = c.getBoundingClientRect(); window.__sf = { w, c, r, k: 0 };
      c.dispatchEvent(new w.PointerEvent("pointerdown", { clientX: r.left + 10, clientY: r.top + 10, pointerId: 9, bubbles: true, isPrimary: true, button: 0 }));
    });
    for (let i = 0; i < 26; i++) {
      await ev(i => { const S = window.__sf; if (!S) return; const y = S.r.top + 10 + (i >> 1) * 26, x = (i & 1) ? S.r.right - 10 : S.r.left + 10; S.c.dispatchEvent(new S.w.PointerEvent("pointermove", { clientX: x, clientY: y, pointerId: 9, bubbles: true, isPrimary: true })); }, i);
      await dorme(arg.video ? 70 : 20);
      if (i === 9 && !arg.video) await due("Luca", "d1-luca-strofina", true);
    }
    await ev(() => { const S = window.__sf; if (S) S.c.dispatchEvent(new S.w.PointerEvent("pointerup", { clientX: S.r.right - 10, clientY: S.r.bottom - 10, pointerId: 9, bubbles: true, isPrimary: true })); });
    await dorme(700);
    // il ghiaccio: tre tocchi su una risposta gelata (se la giusta è gelata, quella)
    const gel = await ev(g => { const w = window.finestra("Luca"), bs = [].slice.call(w.document.querySelectorAll(".quiz-vdom.on .quiz-r")); return bs[g].querySelector(".quiz-gelo") ? g : bs.findIndex(b => b.querySelector(".quiz-gelo")); }, g);
    for (let k = 0; k < 3 && gel >= 0; k++) { await ev(i => window.finestra("Luca").document.querySelectorAll(".quiz-vdom.on .quiz-r")[i].click(), gel); await dorme(arg.video ? 380 : 150); if (k === 0 && !arg.video) await due("Luca", "d1-luca-ghiaccio", true); }
    await dorme(500);
    await ev(g => window.PROVE_quiz.rispondi(window.finestra("Luca"), g), g);
    await dorme(400);
    if (!arg.video) await due("Luca", "d1-luca-ha-risposto", true);
    await ev(g => window.PROVE_quiz.rispondi(window.finestra("Marco"), (g + 2) % 4), g);
    v = await finoA(v => v.passo === "risultato", 20000);
    await dorme(900);
    if (arg.video) { await dorme(3000); await videoFine("video-luca.webm"); }
    else { await due("Luca", "d1-risultato"); await due("Dina", "d1-risultato-dina", true); }
    // Ugo arriva a metà
    await ev(c => window.apriTel("Ugo", { hash: "gioco=quiz&stanza=" + c, x: 1140, prima: w => { w.__QUIZ_GIRI = 2; } }), await ev(() => window.__C));
    // il resto della partita: tutti rispondono (Paky e Luca giusti), al 2° giro Ugo è dentro
    let visti = {}, fotoG2 = false;
    for (let t = 0; t < 1800; t++) {
      v = await vm();
      if (v.fase !== "gioco") break;
      if (v.passo === "ruota" && v.giro === 2 && !fotoG2) { fotoG2 = true; await dorme(900); await due("Ugo", "g2-ugo-entra", true); await due("Luca", "g2-ruota-luca", true); }
      if (v.passo === "ruota" && !v.gira) { await ev(c => { const P = window.PROVE_quiz; const v = COPIONE.aiuti.vm(c); const p = (v.players || []).filter(x => x.id === v.chiGira)[0]; if (p) P.spingi(window.finestra(p.nome === "IL PAPPONE" ? "Paky" : p.nome)); }, await ev(() => window.__C)); }
      if (v.passo === "domanda" && v.dom && v.mostra === 0) {}
      if (v.passo === "domanda" && v.dom) {
        const gg = await ev(() => { const w = window.finestra("Paky"); const h = w.__quizH(); return h.dom ? h.dom.g : null; });
        for (const n of NOMI.concat(["Ugo"])) {
          const k = v.dom.k + n; if (visti[k]) continue;
          const ok = await ev(([n, i]) => window.PROVE_quiz.rispondi(window.finestra(n), i), [n, n === "Paky" || n === "Luca" ? gg : (gg + 1) % 4]);
          if (ok) visti[k] = 1;
        }
      }
      await dorme(250);
    }
    await finoA(v => v.fase === "fine", 30000);
    await dorme(1500);
    await due("Luca", "classifica");
    await due("Dina", "classifica-dina", true);
    const vv = await vm();
    scriviD("🏆 " + (vv.classifica || []).map(r => r.nome + " " + r.punti + " (" + r.giuste + " giuste)").join(", "));
  } catch (e) { scriviD("❗ " + (e && e.stack || e)); }
  finally { await browser.close(); lascia(); }
})();
async function monta(b, fr, out) {   // i fotogrammi del browser diventano un video webm (MediaRecorder su una tela, alla stessa velocità)
  if (!fr.length) return console.log("❗ niente fotogrammi");
  const VW = 540, VH = 1170, tieni = []; let ult = -1;
  for (const f of fr) if (f.t - ult >= 1 / 40) { tieni.push(f); ult = f.t; }
  const q = await b.newPage({ viewport: { width: VW, height: VH } }); await q.setContent("<body style=margin:0><canvas id=c width=" + VW + " height=" + VH + "></canvas></body>");
  const b64 = await q.evaluate(async ({ fr, VW, VH }) => {
    const c = document.getElementById("c"), x = c.getContext("2d");
    const imgs = await Promise.all(fr.map(f => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = "data:image/jpeg;base64," + f.d; })));
    const st = c.captureStream(30), rec = new MediaRecorder(st, { mimeType: "video/webm;codecs=vp8", videoBitsPerSecond: 3500000 }), parti = [];
    rec.ondataavailable = e => parti.push(e.data); x.drawImage(imgs[0], 0, 0, VW, VH); rec.start(200);
    const T0 = fr[0].t, inizio = performance.now();
    for (let k = 0; k < fr.length; k++) { const quando = (fr[k].t - T0) * 1000; while (performance.now() - inizio < quando) await new Promise(r => setTimeout(r, 4)); x.drawImage(imgs[k], 0, 0, VW, VH); }
    await new Promise(r => setTimeout(r, 900)); await new Promise(r => { rec.onstop = r; rec.stop(); });
    const blob = new Blob(parti, { type: "video/webm" }), buf = new Uint8Array(await blob.arrayBuffer()); let s = "";
    for (let i = 0; i < buf.length; i += 8192) s += String.fromCharCode.apply(null, buf.subarray(i, i + 8192));
    return btoa(s);
  }, { fr: tieni, VW, VH });
  fs.writeFileSync(out, Buffer.from(b64, "base64")); scriviD("🎬 " + out + " · " + Math.round((tieni[tieni.length - 1].t - tieni[0].t) * 10) / 10 + " s");
  await q.close();
  // per controllare a occhio: un fotogramma ogni 0,6 s in un foglio
  const scelti = []; let u2 = -1; for (const f of fr) if (f.t - u2 >= 0.6) { scelti.push(f); u2 = f.t; }
  const p2 = await b.newPage({ viewport: { width: 1400, height: 800 } });
  await p2.setContent("<body style='margin:0;background:#000;display:flex;flex-wrap:wrap;gap:4px'>" + scelti.map(f => "<div style='position:relative'><img src='data:image/jpeg;base64," + f.d + "' style='width:170px;display:block'><b style='position:absolute;left:2px;top:2px;color:#ff0;font:700 11px system-ui;background:#000a'>" + (f.t - fr[0].t).toFixed(1) + "</b></div>").join("") + "</body>");
  await p2.waitForTimeout(400); await p2.screenshot({ path: out.replace(/.webm$/, "-fotogrammi.png"), fullPage: true }); await p2.close();
}
