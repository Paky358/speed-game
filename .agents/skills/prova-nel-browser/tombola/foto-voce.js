// LE FOTO DELLO STRUMENTO «🎙️ VOCE DELLA TOMBOLA» (5 dic 2026) e la prova del giro intero fino ai file del gioco.
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\tombola\foto-voce.js --porta 8997 --dove D:\SG-tombola-prove\voce\foto
// (il server della copia acceso sulla porta; stessa fila di prova.js). Microfono finto (toni, mai voci vere).
// Foto a 360x780 e 412x915: la scheda dell'1, mentre registra, registrata, il 90, il Tombolino, l'elenco, «solo il numero».
// Poi «📤 Manda al computer» → il .wav → D:\SG-tombola-prove\voce\importa.mjs in una cartella di prova → gli MP3 si aprono nel
// browser (decodeAudioData) e durano quanto le voci registrate. Scrive diario.txt.
const path = require("path"), fs = require("fs"), { execFileSync } = require("child_process");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8997), DOVE = arg.dove || "D:/SG-tombola-prove/voce/foto";
const GIRO = "D:/SG-tombola-prove/voce/prova-finta/giro";
fs.mkdirSync(DOVE, { recursive: true });
const DIARIO = path.join(DOVE, "diario.txt");
function scriviD(r) { fs.appendFileSync(DIARIO, r + "\n"); console.log(r); }
const CODA = "C:/Users/joetr/sg-strumenti/coda";
let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "foto-voce-tombola");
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
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--autoplay-policy=no-user-gesture-required"] });
  let errori = 0;
  try {
    const ctx = await browser.newContext({ viewport: { width: 1900, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    const page = await ctx.newPage();
    page.on("pageerror", e => { errori++; scriviD("❗ errore pagina: " + e.message); });
    page.on("console", m => { if (m.type() === "error" && !/vibrate|favicon|404|wakeLock|WakeLock/.test(m.text())) scriviD("❗ console: " + m.text().slice(0, 200)); });
    await page.goto(BASE + "/sw.js", { waitUntil: "load" });
    await page.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await window.COPIONE.carica("preferiti/tombola.js"); await window.COPIONE.carica("preferiti/tombola-voce.js");
      window.COPIONE.aiuti.pulisci();
    });
    const ev = (f, a) => page.evaluate(f, a);
    const dorme = ms => page.waitForTimeout(ms);
    let nf = 0;
    async function scatta(file, L, H) {
      await ev(([L, H]) => {
        const f = document.getElementById("tel-Voce"); if (!f) return;
        f.__vec = f.__vec || f.style.cssText;
        f.style.left = "0px"; f.style.top = "0px"; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = H + "px"; f.style.zIndex = 9999;
        f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize"));
      }, [L, H]);
      await dorme(700);
      await page.screenshot({ path: path.join(DOVE, file + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
      const info = await ev(() => {
        const w = window.finestra("Voce"), d = w.document, r = d.querySelector(".tv"); if (!r) return "(niente strumento)";
        const fuori = [];
        r.querySelectorAll("button, .tv-num b, .tv-nap, .tv-ita, .tv-stato p").forEach(e => {
          if (!e.offsetParent || e.closest("[hidden]")) return; const q = e.getBoundingClientRect();
          if (q.width && (q.right > w.innerWidth + 1 || q.left < -1 || q.bottom > w.innerHeight + 1 || q.top < -1)) fuori.push((e.className || e.tagName) + "«" + e.textContent.trim().slice(0, 20) + "»");
        });
        const nb = d.querySelector(".tv-num b"), nh = nb ? Math.round(nb.getBoundingClientRect().height) : 0, fs = nb ? parseFloat(nb.style.fontSize) : 0;
        const nap = d.querySelector(".tv-nap"), np = nap ? Math.round(parseFloat(nap.style.fontSize)) : 0;
        const bt = [].filter.call(r.querySelectorAll(".tv-tasti .tv-b"), b => b.offsetParent).map(b => Math.round(b.getBoundingClientRect().height));
        return "numero " + fs.toFixed(0) + " px (alto " + nh + " su " + w.innerHeight + ") · napoletano " + np + " px · tasti " + bt.join("/") + " px" + (fuori.length ? " · ⚠️ FUORI: " + fuori.join(" | ") : "") +
          " · «" + (r.innerText || "").replace(/\s+/g, " ").slice(0, 150) + "»";
      });
      scriviD("📸 " + file + " · " + info);
    }
    async function due(f) { const k = String(++nf).padStart(2, "0"); for (const m of [[360, 780], [412, 915]]) await scatta(k + "-" + f + "-" + m[0] + "x" + m[1], m[0], m[1]); }
    fs.writeFileSync(DIARIO, "Voce della Tombola · " + new Date().toISOString() + "\n");
    await ev(() => (async () => {
      window.__wav = null;
      const P = await window.apriTel("Voce", { x: 0, profilo: TV.PAPPONE, prima: TV.prima("sg-tv-foto", { scarica: function (w, fine) { window.__wav = w; fine(); } }) });
      await window.aspetta(() => COPIONE.aiuti.tessera(P, "Tombola"), 6000);
      await TV.apriDalProfilo(P);
    })());
    await dorme(600);
    await due("scheda-1");
    // mentre registra
    await ev(() => (async () => { const P = window.finestra("Voce"); await TV.tocca(P, /Registra/); await window.aspetta(() => /Registro/.test(TV.statoTx(P)), 5000); P.__parla(0.9); })());
    await dorme(500); await due("registra-numero");
    await ev(() => (async () => { const P = window.finestra("Voce"); await window.dorme(1100); await TV.tocca(P, /Ora il modo di dire/); P.__parla(1.2, 190); })());
    await dorme(400); await due("registra-detto");
    await ev(() => (async () => { const P = window.finestra("Voce"); await window.dorme(1300); await TV.tocca(P, /Fatto/); await TV.attendiFermo(P); })());
    await due("scheda-1-fatta");
    // il 2 solo col numero (avviso), il 90, il tombolino, l'elenco
    await ev(() => (async () => { const P = window.finestra("Voce"); await TV.tocca(P, /Avanti: 2/); await TV.tocca(P, /Registra/); await window.aspetta(() => /Registro/.test(TV.statoTx(P)), 5000);
      await window.dorme(250); P.__parla(0.6); await window.dorme(1000); await TV.tocca(P, /Stop/); await TV.attendiFermo(P); })());
    await due("solo-numero");
    for (const [i, nome] of [[89, "scheda-90"], [76, "scheda-77"], [95, "tombolino"]]) { await ev(i => window.finestra("Voce").SGTombolaVoce._aperto().vai(i), i); await dorme(300); await due(nome); }
    await ev(() => window.finestra("Voce").document.querySelector(".tv-conto").click()); await dorme(300); await due("elenco");
    await ev(() => { const x = window.finestra("Voce").document.querySelector(".tv-elenco .tv-x"); if (x) x.click(); });
    // il giro intero: altre due schede (3 e l'Ambo), poi il file per il computer
    await ev(() => (async () => {
      const P = window.finestra("Voce"), V = P.SGTombolaVoce;
      V._aperto().vai(2); await window.dorme(300); await TV.registraNumero(P, 0.7, 600, 1.3);
      V._aperto().vai(90); await window.dorme(300); await TV.tocca(P, /Registra/); await window.aspetta(() => /Registro/.test(TV.statoTx(P)), 5000);
      await window.dorme(250); P.__parla(0.5, 220); await window.dorme(900); await TV.tocca(P, /Fatto/); await TV.attendiFermo(P);
      P.document.querySelector(".tv-conto").click(); await window.dorme(300); await TV.tocca(P, /Manda al computer/);
      await window.aspetta(() => window.__wav, 5000);
    })());
    const wav = await ev(async () => { const w = window.__wav; if (!w) return null; const b = new Uint8Array(await w.blob.arrayBuffer()); let s = ""; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return { nome: w.nome, b64: btoa(s), quante: w.quante }; });
    if (!wav) throw new Error("il file per il computer non c'è");
    const dal = path.join(GIRO, "dal-telefono"), usc = path.join(GIRO, "uscita");
    fs.rmSync(GIRO, { recursive: true, force: true }); fs.mkdirSync(dal, { recursive: true });
    fs.writeFileSync(path.join(dal, wav.nome), Buffer.from(wav.b64, "base64"));
    scriviD("📤 " + wav.nome + " · " + wav.quante + " pezzi · " + Math.round(Buffer.from(wav.b64, "base64").length / 1024) + " KB");
    const out = execFileSync("C:/Program Files/nodejs/node.exe", ["D:/SG-tombola-prove/voce/importa.mjs", dal, "--uscita", usc, "--lavoro", GIRO], { encoding: "utf8" });
    scriviD("🛠️ importa.mjs: " + out.trim().replace(/\s+/g, " "));
    const mp3 = fs.readdirSync(path.join(usc, "suoni/tombola/nonno")).filter(f => /\.mp3$/.test(f)).sort();
    global.window = {}; require(path.join(usc, "data/tombola-nonno.js")); const man = global.window.SG_TOMBOLA_NONNO;
    const dur = await ev(async (l) => {
      const c = new OfflineAudioContext(1, 1, 22050), r = {};
      for (const [k, b64] of l) { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); try { const a = await c.decodeAudioData(u.buffer); r[k] = Math.round(a.duration * 1000) + " ms a " + a.sampleRate + " Hz"; } catch (e) { r[k] = "❌ " + e.message; } }
      return r;
    }, mp3.map(f => [f, fs.readFileSync(path.join(usc, "suoni/tombola/nonno", f)).toString("base64")]));
    scriviD("🎧 gli MP3 aperti dal browser: " + Object.keys(dur).map(k => k + " " + dur[k]).join(" · "));
    scriviD("📋 elenco del gioco: n=" + man.n.slice(0, 4) + "… d=" + man.d.slice(0, 4) + "… dn=" + man.dn.slice(0, 3).join("/") + " dd=" + man.dd.slice(0, 3).join("/") + " premi=" + JSON.stringify(man.p));
    const pesi = mp3.map(f => fs.statSync(path.join(usc, "suoni/tombola/nonno", f)).size), tot = pesi.reduce((a, b) => a + b, 0);
    scriviD("⚖️ " + mp3.length + " MP3, " + (tot / 1024).toFixed(1) + " KB (in media " + (tot / mp3.length / 1024).toFixed(1) + " KB l'uno)");
    await ev(() => { try { window.finestra("Voce").indexedDB.deleteDatabase("sg-tv-foto"); } catch (e) {} });
  } catch (e) { errori++; scriviD("❌ " + (e && e.stack || e)); }
  finally { await browser.close(); lascia(); }
  scriviD(errori ? "⚠️ " + errori + " errori" : "✅ fatto");
  process.exit(errori ? 1 : 0);
})();
