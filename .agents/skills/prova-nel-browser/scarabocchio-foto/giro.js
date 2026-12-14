// LA PARTITA A GIRI DI «🎨 DISEGNA E INDOVINA» (13 dic 2026: a ogni giro si sceglie tutti insieme). Edge invisibile, stessa fila di prova.js.
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\scarabocchio-foto\giro.js --porta 8994 --dove D:\SG-disegna-prove\foto\dopo --n 4 --secondi 40 [--pre d-]
// (il server della copia acceso sulla porta). Online in N, 2 giri, parole difficili: al giro 1 Luca non sceglie (ha una parola a caso),
// al 2° turno arriva Tom (disegna dal giro 2) e Dina guarda col link; al giro 2 Sara sceglie e spegne il telefono prima del suo turno.
// Controlla: parole mai doppie nel giro né già uscite, la parola mai nella foto della partita, «ci sei quasi» solo a chi l'ha scritto,
// la 🔥 accanto ai trattini e «+50%» nei punti, 4 s tra un disegno e l'altro, la galleria intera per tutti (anche Tom e Dina).
// Foto su 360x640, 412x915, la tastiera aperta e il computer; scrive diario-N.txt (❌ = problema).
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8991), DOVE = arg.dove || path.join(__dirname, "foto");
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario-" + (arg.n || 4) + ".txt"); const T0 = Date.now(); const tlog = x => scriviD("⏱ " + ((Date.now() - T0) / 1000).toFixed(1) + "s · " + x);
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-scarabocchio");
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
      await window.COPIONE.carica("migliora/scarabocchio-ncc.js");
      window.COPIONE.aiuti.pulisci();
    });
    const ev = (f, a) => page.evaluate(f, a);
    const dorme = ms => page.waitForTimeout(ms);
    const N = +(arg.n || 4), PRE = arg.pre || "n" + N + "-", SEC = +(arg.secondi || 30);
    let nf = 0;
    async function scatta(nome, file, L, H, tastiera) {
      await ev(([n, L, H, tk]) => {
        document.querySelectorAll("iframe").forEach(f => { f.style.visibility = f.id === "tel-" + n ? "visible" : "hidden"; });
        const f = document.getElementById("tel-" + n); if (!f) return;
        f.__vec = f.__vec || f.style.cssText;
        f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = H + "px"; f.style.zIndex = 9999;
        const w = f.contentWindow;
        if (tk) { const c = w.document.querySelector(".sb-inp"); if (c && c.offsetParent) c.focus(); w.document.documentElement.classList.add("tastiera"); }
        w.dispatchEvent(new w.Event("resize"));
      }, [nome, L, H, !!tastiera]);
      await dorme(700);
      const ok = await ev(n => !!document.getElementById("tel-" + n), nome);
      if (ok) await page.screenshot({ path: path.join(DOVE, file + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
      const info = await ev(n => {
        const w = window.finestra(n); if (!w) return "(niente)";
        const d = w.document, tx = (d.body.innerText || "").replace(/\s+/g, " ").trim().slice(0, 240);
        const fuori = [];
        const cv = d.querySelector(".sb-cv"), cr = cv && cv.offsetParent ? cv.getBoundingClientRect() : null;
        d.querySelectorAll(".sb-scena button, .sb-scena input, .sb-centro, .sb-giro, .sb-tempo, .sb-sopra, .sb-gente, .sb-basso, .sb-chat, .classifica li, .fine-tasti button, .sl-targa, .sb-scelte button").forEach(e => {
          if (!e.offsetParent) return;
          const r = e.getBoundingClientRect();
          if (!r.width) return;
          if (r.right > w.innerWidth + 1 || r.left < -1 || r.bottom > w.innerHeight + 1 || r.top < -1) fuori.push((e.className || e.tagName) + "«" + e.textContent.trim().slice(0, 20) + "»");
          else if (e.scrollWidth > e.clientWidth + 2 && /hidden|clip/.test(getComputedStyle(e).overflow + getComputedStyle(e).textOverflow)) fuori.push("tagliato " + (e.className || e.tagName) + "«" + e.textContent.trim().slice(0, 24) + "»");
        });
        // cose che coprono la lavagna (tranne quelle che ci stanno sopra apposta)
        const copre = [];
        if (cr) d.querySelectorAll(".sb-strumenti, .sb-gente, .sb-chat, .sb-scrivi, .sb-basso, .sl-targa, .sb-barra").forEach(e => {
          if (!e.offsetParent) return; const r = e.getBoundingClientRect();
          const ix = Math.min(r.right, cr.right) - Math.max(r.left, cr.left), iy = Math.min(r.bottom, cr.bottom) - Math.max(r.top, cr.top);
          if (ix > 4 && iy > 4) copre.push(e.className.split(" ")[0] + " " + Math.round(iy) + "px");
        });
        const scL = [].filter.call(d.querySelectorAll(".schermata, .schermata .contenuto, .sb-scena"), c => c.offsetParent && c.scrollHeight > c.clientHeight + 2).map(c => c.className.split(" ").slice(0, 2).join(".") + "+" + (c.scrollHeight - c.clientHeight));
        if (d.scrollingElement && d.scrollingElement.scrollHeight > w.innerHeight + 2) scL.push("pagina+" + (d.scrollingElement.scrollHeight - w.innerHeight));
        const num = (tx.match(/\b\d{4,}\b/g) || []).filter(x => !/^20\d\d$/.test(x));
        return "[lavagna " + (cr ? Math.round(cr.width) + "x" + Math.round(cr.height) : "-") + "] " + tx + (scL.length ? " · ⚠️ SCORRE " + scL.join(",") : "") + (copre.length ? " · ⚠️ COPRE LA LAVAGNA: " + copre.join(", ") : "") + (fuori.length ? " · ⚠️ FUORI: " + fuori.slice(0, 6).join(" | ") : "") + (num.length ? " · ⚠️ NUMERI SENZA PUNTO: " + num.join(",") : "");
      }, nome);
      await ev(() => { document.querySelectorAll("iframe").forEach(f => { f.style.visibility = "visible"; if (f.__vec) { f.style.cssText = f.__vec; delete f.__vec; const w = f.contentWindow; if (w) { w.document.documentElement.classList.remove("tastiera"); const c = w.document.querySelector(".sb-inp"); if (c) c.blur(); w.dispatchEvent(new w.Event("resize")); } } }); });
      await dorme(250);
      scriviD("📸 " + file + " · " + nome + " · " + info);
    }
    async function due(n, f, tk) {
      if (!n) return;
      const k = String(++nf).padStart(2, "0");
      if (arg.solo !== "412") await scatta(n, PRE + k + "-" + f + "-360", 360, 640);
      if (arg.solo !== "360") await scatta(n, PRE + k + "-" + f + "-412", 412, 915);
      if (tk && arg.solo !== "412") await scatta(n, PRE + k + "-" + f + "-tastiera", 360, 340, true);
    }
    async function pc(n, f) { if (!n) return; const k = String(++nf).padStart(2, "0"); await scatta(n, PRE + k + "-" + f + "-pc", 1440, 900); }
    async function sporco(n) { return ev(n => { const w = window.finestra(n); if (!w) return -1; const c = w.document.querySelector(".sb-cv"); if (!c) return -1; const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let k = 0; for (let i = 0; i < d.length; i += 64) if (d[i] < 200) k++; return k; }, n); }
    fs.writeFileSync(DIARIO, "Scarabocchio in " + N + " · " + new Date().toISOString() + "\n");
    const AMICI = ["Giulia", "Luca", "Sara", "Marco", "Ugo", "Rita", "Teo", "Nina", "Elia"].slice(0, N - 1), NOMI = ["Paky"].concat(AMICI);
    const vm = () => ev(() => COPIONE.aiuti.vm(window.__C) || {});
    const finoA = async (cond, ms) => { const t = Date.now() + (ms || 60000); while (Date.now() < t) { const v = await vm(); if (cond(v)) return v; await dorme(200); } return null; };
    const nomeDi = id => ev(id => { if (id === "host") return "Paky"; const nn = ["Giulia", "Luca", "Sara", "Marco", "Ugo", "Rita", "Teo", "Nina", "Elia", "Tom"]; for (const n of nn) if (COPIONE.aiuti.mioId(n) === id) return n; return null; }, id);
    // la stanza, con le regole della prova
    await ev(([a, sec]) => (async () => {
      const W = window, A = COPIONE.aiuti;
      const P = await W.apriTel("Paky", { x: 0, fintiM: true, prima: w => { w.__imp = { giri: 2, secondi: sec, difficili: true }; } });
      const C = await W.apriStanza(P, "Scarabocchio");
      for (let i = 0; i < a.length; i++) { await W.apriTel(a[i], { hash: "gioco=scarabocchio&stanza=" + C, x: 160 * (i + 1), fintiM: true }); const n = a[i]; await W.aspetta(() => (A.vm(C).players || []).some(p => p.nome === n), 8000); }
      window.__C = C;
    })(), [AMICI, SEC]);
    await dorme(1200);
    await due("Paky", "saletta-host");
    await due(AMICI[0], "saletta-amico");
    await ev(() => window.clicca(window.finestra("Paky"), /Comincia/)); tlog("Comincia toccato");
    const indovina = (n, x) => ev(([n, x]) => { const w = window.finestra(n); if (!w) return; const inp = w.document.querySelector(".sb-inp"), f = w.document.querySelector(".sb-scrivi"); if (!inp || inp.disabled) return; inp.value = x; f.dispatchEvent(new w.Event("submit", { cancelable: true, bubbles: true })); }, [n, x]);
    const gesto = (n, punti) => ev(([n, punti]) => (async () => {
      const w = window.finestra(n), cv = w.document.querySelector(".sb-cv"), r = cv.getBoundingClientRect(), Ev = w.PointerEvent || w.MouseEvent;
      const e = (tipo, p) => cv.dispatchEvent(new Ev(tipo, { bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", isPrimary: true, clientX: r.left + p[0] / 1000 * r.width, clientY: r.top + p[1] / 1200 * r.height }));
      e("pointerdown", punti[0]); for (let i = 1; i < punti.length; i++) { e("pointermove", punti[i]); await new Promise(q => setTimeout(q, 15)); } e("pointerup", punti[punti.length - 1]);
    })(), [n, punti]);
    // ---- la partita nuova: scelta del giro tutti insieme, poi i disegni uno dopo l'altro ----
    let scattoFuoco = false, turni = 0, tardi = false, giocano = NOMI.slice(), ultTurno = 0, giroVisto = 0, tPunti = 0, problemi = 0, usciti = [];
    const paroleGiro = {}, tutteParole = [];
    const KO = x => { problemi++; scriviD("❌ " + x); };
    const parolaInVm = async p => ev(p => { const v = COPIONE.aiuti.vm(window.__C); const s = JSON.stringify(v).toLowerCase(); return !!p && s.indexOf('"' + p.toLowerCase() + '"') >= 0; }, p);
    const tocca = (n, i) => ev(([n, i]) => { const w = window.finestra(n); const b = w && w.document.querySelectorAll(".sb-scelte button")[i]; if (!b) return false; b.click(); return true; }, [n, i]);
    for (;;) {
      const v = await finoA(v => v.fase === "fine" || v.fase === "scelte" || (v.fase === "disegno" && v.turno !== ultTurno), 60000);
      if (!v) { KO("partita ferma (nessuna fase nuova in 60 s)"); break; }
      if (v.fase === "fine") break;
      if (v.fase === "scelte") {
        if (v.giro === giroVisto) { await dorme(300); continue; }
        giroVisto = v.giro; tlog("giro " + v.giro + ": scelta tutti insieme (" + (v.sceglie || []).length + " scelgono)");
        if (tPunti) { scriviD("   dai punti alla scelta del giro: " + ((Date.now() - tPunti) / 1000).toFixed(1) + " s"); }
        await dorme(700);
        // le parole di ognuno: mai doppie
        const viste = {};
        for (const n of giocano.filter(n => usciti.indexOf(n) < 0)) {
          const ws = await ev(n => { const w = window.finestra(n); return w ? [].map.call(w.document.querySelectorAll(".sb-scelte button"), b => b.firstChild ? b.firstChild.textContent : b.textContent) : []; }, n);
          if (ws.length !== 3) { if (!(tardi && n === "Tom" && v.giro === 1)) KO(n + " non vede 3 parole (" + ws.length + ")"); continue; }
          ws.forEach(w => { if (viste[w]) KO("parola doppia nel giro: «" + w + "» a " + viste[w] + " e " + n); viste[w] = n; if (tutteParole.indexOf(w) >= 0) KO("parola già uscita nella partita: «" + w + "»"); });
          paroleGiro[n] = ws;
          for (const w of ws) if (await parolaInVm(w)) KO("la parola «" + w + "» è nella foto che vedono tutti");
        }
        Object.keys(viste).forEach(w => tutteParole.push(w));
        scriviD("   parole del giro: " + Object.keys(paroleGiro).map(n => n + "=" + paroleGiro[n].join("/")).join(" · "));
        if (v.giro === 1) { await due("Paky", "g1-scelta-host"); await due(AMICI[0], "g1-scelta-amico"); await pc(AMICI[0], "g1-scelta"); }
        if (v.giro === 2) { await due("Dina", "g2-scelta-guarda"); }
        // chi sceglie: tutti tranne Luca al giro 1 (sceglie il tempo per lui); al giro 2 Sara sceglie e poi esce prima del suo turno
        const sceglitori = giocano.filter(n => usciti.indexOf(n) < 0 && !(v.giro === 1 && n === "Luca"));
        for (const n of sceglitori) { await tocca(n, await ev(n => { const w = window.finestra(n); const bs = w ? [].slice.call(w.document.querySelectorAll(".sb-scelte button")) : []; const i = bs.findIndex(b => b.querySelector(".sb-fuoco")); return i >= 0 ? i : 0; }, n)); await dorme(250); if (n === AMICI[0] && v.giro === 1) { await dorme(300); await due(n, "g1-scelto-aspetta"); } }
        const t0 = Date.now();
        if (v.giro === 2 && giocano.indexOf("Sara") >= 0) { await ev(() => window.spegni("Sara")); usciti.push("Sara"); scriviD("   Sara spegne il telefono (ha già scelto)"); }
        const vd = await finoA(v => v.fase === "disegno", 30000);
        scriviD("   dalla scelta dell'ultimo al primo disegno: " + ((Date.now() - t0) / 1000).toFixed(1) + " s" + (v.giro === 1 ? " (Luca non ha scelto: aspetta il tempo)" : ""));
        continue;
      }
      // si disegna
      ultTurno = v.turno; turni++;
      const dis = await nomeDi(v.disegnatore);
      if (tPunti) scriviD("   dai punti al disegno dopo: " + ((Date.now() - tPunti) / 1000).toFixed(1) + " s (punti 4 s)");
      await dorme(500);
      const parola = await ev(n => { const e = window.finestra(n).document.querySelector(".sb-centro b"); return e ? e.textContent : null; }, dis);
      const fuoco = !!v.fuoco;
      scriviD("— turno " + turni + " (giro " + v.giro + "): disegna " + dis + " «" + parola + "»" + (fuoco ? " 🔥" : "") + (paroleGiro[dis] && paroleGiro[dis].map(x => x.toLowerCase()).indexOf(String(parola).toLowerCase()) < 0 ? " ❌ NON È TRA LE SUE" : ""));
      if (await parolaInVm(parola)) KO("la parola «" + parola + "» nella foto della partita");
      if (usciti.indexOf(dis) >= 0) { const v2 = await finoA(x => x.turno !== v.turno || x.fase !== "disegno", 25000); scriviD("   " + dis + " era già spento ma chi ospita non lo sapeva ancora: il turno finisce da solo " + (v2 ? "(ok)" : "❌ NON finisce")); if (!v2) KO("il turno di chi è uscito non finisce"); continue; }
      if (turni === 1) { await due(dis, "t1-tua-parola"); }
      if (fuoco && !scattoFuoco) { await dorme(1800); const fb = await ev(n => { const w = window.finestra(n); return !!(w && w.document.querySelector(".sb-fuoco-bar")); }, NOMI.filter(n=>n!==dis)[0]); scriviD("   🔥 accanto ai trattini per chi indovina: " + fb); if (!fb) KO("niente 🔥 accanto ai trattini"); await due(NOMI.filter(n=>n!==dis)[0], "t" + turni + "-fuoco-bar"); }
      await gesto(dis, [[200, 700], [230, 760], [260, 830], [300, 900], [360, 960], [430, 1000], [520, 1010], [600, 990], [660, 940], [700, 860], [710, 780], [700, 700]]);
      await gesto(dis, [[820, 220], [880, 260], [900, 330], [860, 400], [790, 410], [740, 350], [750, 270], [820, 220]]);
      await dorme(800);
      const altri = giocano.filter(n => n !== dis && usciti.indexOf(n) < 0).concat(tardi && dis !== "Tom" && giocano.indexOf("Tom") < 0 ? ["Tom"] : []);
      if (turni === 2 && !tardi) {
        tardi = true;
        await ev(c => window.apriTel("Tom", { hash: "gioco=scarabocchio&stanza=" + c, x: 1500, fintiM: true }), await ev(() => window.__C));
        await ev(c => window.apriTel("Dina", { hash: "gioco=scarabocchio&stanza=" + c + "&guarda=1", x: 1650 }), await ev(() => window.__C));
        await dorme(5000);
        await due("Tom", "t2-arriva-tardi"); await due("Dina", "t2-guarda");
        altri.push("Tom"); giocano.push("Tom");
      }
      if (turni === 1) {
        await indovina(altri[0], "casa"); await dorme(150);
        await indovina(altri[0], parola && parola.length > 3 ? parola.slice(0, -1) + "x" : "boh"); await dorme(1100);   // la seconda, scritta di fretta: deve partire
        const qv = await ev(([a, b, d]) => [a, b, d].map(n => { const w = window.finestra(n); return !!(w && w.document.querySelector(".sb-quasi")); }), [altri[0], altri[1], dis]);
        scriviD("   «ci sei quasi» in grande: " + altri[0] + "=" + qv[0] + " · " + altri[1] + "=" + qv[1] + " · chi disegna=" + qv[2]);
        if (parola && parola.length > 3 && !qv[0]) KO("il cartello «ci sei quasi» non compare a chi l'ha scritto");
        if (qv[1] || qv[2]) KO("il cartello «ci sei quasi» lo vede anche un altro");
        await scatta(altri[0], PRE + "t1-quasi-360", 360, 640);
        await scatta(altri[0], PRE + "t1-quasi-412", 412, 915);
        await scatta(altri[0], PRE + "t1-quasi-tastiera", 360, 340, true);
        await scatta(altri[0], PRE + "t1-quasi-pc", 1440, 900);
        await due(altri[1], "t1-quasi-un-altro");
        await due(dis, "t1-disegna");
        await pc(dis, "t1-disegna");
        await finoA(v => /_/.test(v.indizio || "") && (v.indizio.match(/[^_ ]/g) || []).length > 0, SEC * 1000 * 0.5);
        await dorme(400); await due(altri[0], "t1-con-lettera");
        scriviD("   indizio: «" + (await ev(() => COPIONE.aiuti.vm(window.__C).indizio)) + "» per «" + parola + "»");
      }
      await indovina(altri[0], parola); await dorme(900);
      if (turni <= 2) { await due(altri[0], "t" + turni + "-ha-indovinato"); await due(dis, "t" + turni + "-disegna-dopo-primo"); }
      for (const n of altri.slice(1)) await indovina(n, parola);
      const vp = await finoA(v => v.fase === "punti" || v.fase === "fine", SEC * 1000 + 5000);
      tPunti = Date.now(); tlog("turno " + turni + ": punti");
      await dorme(500);
      if (vp && turni <= 2) await due("Paky", "t" + turni + "-punti");
      if (vp && fuoco && !scattoFuoco) { scattoFuoco = true; const ri = await ev(() => { const w = window.finestra("Paky"); return w ? (w.document.body.innerText.match(/🔥[^\n]*/)||[""])[0] : ""; }); scriviD("   riga dei punti: «" + ri + "»"); if (!/50%/.test(ri)) KO("nei punti manca la riga 🔥 +50%"); await due("Paky", "t" + turni + "-punti-fuoco"); }
      if (turni > 20) break;
    }
    await finoA(v => v.fase === "fine", 30000); tlog("classifica finale");
    await dorme(3000);
    await due("Paky", "fine-host"); await due(AMICI[0], "fine-amico"); await due("Tom", "fine-tardi"); await due("Dina", "fine-guarda");
    await pc(AMICI[0], "fine-amico");
    const gal = await ev(() => ["Paky", "Giulia", "Tom", "Dina"].map(n => { const w = window.finestra(n); return n + "=" + (w ? w.document.querySelectorAll(".sb-gal button").length : "-"); }).join(" "));
    scriviD("   disegni in galleria: " + gal + " (turni " + turni + ")");
    await ev(n => { const w = window.finestra(n); const b = w && w.document.querySelector(".sb-gal button"); if (b) b.click(); }, "Tom");
    await dorme(600); await due("Tom", "fine-galleria-aperta");
    scriviD(problemi ? "❌ PROBLEMI: " + problemi : "✅ nessun problema trovato dai controlli");
    scriviD("✅ fine, turni: " + turni);
  } catch (e) { scriviD("❗ " + (e && e.stack || e)); }
  finally { await browser.close(); lascia(); }
})();
