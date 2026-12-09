// 🎡 LA RUOTA SUL COMPUTER, A DUE COLONNE (8 dic 2026, il proprietario ha scelto la proposta B della chat del computer:
// D:/SG-computer-prove/ruota-proposte). Una partita contro 2 Bot, 3 manche (la seconda è il CruciRuota), caso fisso.
//
//  Le foto:     node ruota-pc.js --porta 8985 --dove DIR --mis 1366x768,1920x1080
//               i momenti: gira (tocca a me), girando, consonante (la tastiera), lampo, lampo-scrivo, cruci-gira, cruci-consonante,
//               cruci-scrivo, finemanche, fine. Accanto a ogni foto un .json con le misure (ruota, tabellone, tastiera, sovrapposizioni).
//  Il telefono: node ruota-pc.js --tel 8985,8986 --mis 360x780,360x640
//               (8986 = la versione di prima) la stessa partita sulle due: nei momenti gira, consonante e lampo la posizione e la
//               misura di OGNI elemento della Ruota devono essere identiche (il telefono non cambia).
// Una prova alla volta su tutto il PC: si mette in fila nella coda di prova.js.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const MIS = (arg.mis || "1366x768,1920x1080").split(",").map(s => s.split("x").map(Number));
const TEL = arg.tel ? arg.tel.split(",") : null, DOVE = arg.dove || path.join(__dirname, "ruota-foto"), SEME = +(arg.seme || 11), MAX = +(arg.max || 300);
if (!TEL) fs.mkdirSync(DOVE, { recursive: true });
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  fs.mkdirSync(CODA, { recursive: true }); mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, "ruota-pc");
  for (let detto = false;;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ in fila dietro: " + vivi[0]); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}
const INIT = "(function(){var s=" + SEME + ">>>0;Math.random=function(){s=(s+0x6D2B79F5)>>>0;var t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};})();";
// nel telefono: le misure (foto) o la disposizione di ogni elemento della Ruota (telefono)
const MISURA = function () {
  var d = document, r = function (e) { if (!e) return null; var b = e.getBoundingClientRect(); if (!b.width && !b.height) return null; return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; };
  var vis = function (e) { return e && e.getClientRects().length && getComputedStyle(e).visibility !== "hidden" && +getComputedStyle(e).opacity > 0.05; };
  var al = d.querySelector(".ru-alto"), pa = d.querySelector(".ru-piatto-alto"), kb = d.querySelector(".ru-qwerty");
  var kbOn = kb && vis(kb) && [].some.call(kb.querySelectorAll(".ru-btn"), function (b) { return vis(b); });
  var tab = r(d.querySelector(".ru-tab")), ruota = pa && vis(pa) && al && vis(al) ? r(pa) : null, kbR = kbOn ? r(kb) : null, bar = r(d.querySelector(".st-barra.on"));
  var sopra = function (a, b) { return !!(a && b && a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]); };
  var punti = r(d.querySelector(".ru-punti"));
  return { W: innerWidth, H: innerHeight, ruota: ruota, tab: tab, punti: punti, kb: kbR, barra: bar, fuori: [tab, punti, kbR, ruota].some(function (x) { return x && (x[0] < -2 || x[1] < -2 || x[0] + x[2] > innerWidth + 2 || x[1] + x[3] > innerHeight + 2); }),
    sovrapposti: { tabRuota: sopra(tab, ruota), puntiRuota: sopra(punti, ruota), kbRuota: sopra(kbR, ruota), kbTab: sopra(kbR, tab), kbPunti: sopra(kbR, punti) },
    testo: (d.body.innerText || "").replace(/\s+/g, " ").slice(0, 200) };
}.toString();
const DISPOSIZIONE = function () {
  var d = document, out = [];
  try { d.getAnimations().forEach(function (a) { try { a.pause(); a.currentTime = 0; } catch (e) {} }); } catch (e) {}
  d.querySelectorAll(".st-vista *").forEach(function (e) {
    if (e.closest(".ru-facc, .ru-bolla, .ru-coriandoli, .st-coriandoli, .ru-dondola, .ru-lancetta")) return;   // (il disco che gira e la linguetta: il loro riquadro cambia con l'angolo a cui si ferma)
    var b = e.getBoundingClientRect(); if (!b.width && !b.height) return;
    var cl = typeof e.className === "string" ? e.className.split(/\s+/).filter(function (c) { return c && !/^(on|su|giu|anim|acceso|sel|vis)/.test(c); }).slice(0, 3).join(".") : "";
    out.push(e.tagName.toLowerCase() + (cl ? "." + cl : "") + " " + [b.left, b.top, b.width, b.height].map(function (v) { return Math.round(v); }).join(","));
  });
  return out;
}.toString();
// la partita: contro 2 Bot, 3 manche; ogni momento chiama __momento(nome) (una volta sola)
async function partita(page, porta, L, H, momenti) {
  return page.evaluate(async ([L, H, MAX, momenti]) => {
    const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
    await window.COPIONE.carica("preferiti/ruota2.js");
    await window.COPIONE.carica("ruota-difetti/scene.js");
    const W = window, A = COPIONE.aiuti, RDF = W.RDF;
    A.pulisci && A.pulisci();
    const P = await W.apriTel("Paky", { x: 0, senzaVecchiaSala: false, prima: w => { w.__RUOTA_SCALETTA = ["classica", "mondo"]; } });
    const f = document.getElementById("tel-Paky");
    f.style.cssText = "position:absolute;left:0;top:0;border:0;background:#000;transform:none;width:" + L + "px;height:" + H + "px;z-index:99";
    P.dispatchEvent(new P.Event("resize"));
    await W.dorme(800);
    const tess = await W.aspetta(() => A.tessera(P, "La Ruota della Fortuna"), 8000); if (!tess) return "❗ non trovo la Ruota";
    tess.click(); await W.dorme(600);
    if (!await W.aspetta(() => W.clicca(P, /Contro i Bot/, ".modo-grande"), 6000)) return "❗ niente «Contro i Bot»";
    await W.dorme(600);
    const ch = [].filter.call(P.document.querySelectorAll(".modo-chip"), x => /^3$/.test(x.textContent.trim()))[0]; if (ch) ch.click();   // (3 manche: la seconda è il CruciRuota)
    const ch2 = [].filter.call(P.document.querySelectorAll(".modo-chip"), x => /^2$/.test(x.textContent.trim())); if (ch2.length) ch2[ch2.length - 1].click();   // (2 Bot)
    await W.dorme(300);
    if (!W.clicca(P, /Comincia/)) return "❗ niente «Comincia»";
    if (!await W.aspetta(() => { const Q = P.__RUOTA && P.__RUOTA.ultima; return Q && Q.fase !== "lobby"; }, 60000)) return "❗ la partita non comincia";
    await W.dorme(300); P.dispatchEvent(new P.Event("resize")); await W.dorme(300);
    const Q0 = P.__RUOTA.ultima, nomi = {}, tel = {}; let mio = null;
    Q0.giocatori.forEach(g => { if (!g.bot) { nomi[g.id] = "Paky"; tel[g.id] = P; mio = g.id; } });
    const got = {}, t0 = Date.now();
    const foto = async (k, ritardo) => { if (got[k] || momenti.indexOf(k) < 0) return; got[k] = 1; if (ritardo) await W.dorme(ritardo); await W.__momento(k); };
    try {
      await RDF.pilota(P, tel, nomi, { ms: (MAX + 30) * 1000, ogni: async G => {
        const g = G.giocatori[G.turno], mioT = g && g.id === mio, Lm = G.lampo, c = G.cruci ? "cruci-" : "";
        if (G.fase === "lampo" && Lm && !Lm.chi && Lm.n >= 3) await foto("lampo", 400);
        if (G.fase === "lampo" && Lm && Lm.chi === mio) await foto("lampo-scrivo", 900);
        if (G.fase === "gira" && mioT && P.document.querySelector(".ru-alto.tocca .ru-piatto-alto")) await foto(c + "gira", 900);
        if (G.fase === "girando" && mioT && !G.cruci) await foto("girando", 1300);
        if (G.fase === "consonante" && mioT) await foto(c + "consonante", 700);
        if (G.fase === "risolvi" && mioT && G.cruci) await foto("cruci-scrivo", 1500);
        if (G.fase === "finemanche") await foto(c + "finemanche", 1500);
        if (G.fase === "fine" || G.classifica) { await foto("fine", 2500); return "basta"; }
        if (momenti.every(k => got[k])) return "basta";
        if (Date.now() - t0 > MAX * 1000) return "basta";
      } });
    } catch (e) { return "❗ " + e.message + " · momenti: " + Object.keys(got).join(","); }
    return "fine · momenti: " + Object.keys(got).join(",");
  }, [L, H, MAX, momenti]);
}
(async () => {
  await turno();
  const browser = await chromium.launch({ channel: "msedge", headless: !arg.vedi, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  let tuttoOk = true;
  try {
    for (const [L, H] of MIS) {
      if (!TEL) {   // ---- le foto sul computer ----
        const ctx = await browser.newContext({ viewport: { width: Math.max(1940, L + 20), height: Math.max(1100, H + 20) }, deviceScaleFactor: 1, serviceWorkers: "block" });
        await ctx.addInitScript({ content: INIT });
        const page = await ctx.newPage();
        page.on("pageerror", e => console.log("❗ errore pagina: " + e.message));
        await page.exposeFunction("__momento", async k => {
          const nome = k + "-" + L + "x" + H;
          await page.waitForTimeout(150);
          await page.screenshot({ path: path.join(DOVE, nome + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
          const m = await page.evaluate(src => { try { return document.getElementById("tel-Paky").contentWindow.eval("(" + src + ")()"); } catch (e) { return { err: e.message }; } }, MISURA);
          fs.writeFileSync(path.join(DOVE, nome + ".json"), JSON.stringify(m, null, 1));
          const sv = Object.keys(m.sovrapposti || {}).filter(x => m.sovrapposti[x]);
          console.log("📸 " + nome + " · ruota " + JSON.stringify(m.ruota) + " tab " + JSON.stringify(m.tab) + " kb " + JSON.stringify(m.kb) + (sv.length ? " ❗ si coprono: " + sv.join(",") : "") + (m.fuori ? " ❗ esce dallo schermo" : ""));
        });
        await page.goto("http://localhost:" + (arg.porta || 8985) + "/sw.js", { waitUntil: "load" });
        const r = await partita(page, arg.porta, L, H, ["gira", "girando", "consonante", "lampo", "lampo-scrivo", "cruci-gira", "cruci-consonante", "cruci-scrivo", "finemanche", "cruci-finemanche", "fine"]);
        console.log("✅ " + L + "x" + H + " " + r);
        await ctx.close();
      } else {      // ---- il telefono: la stessa partita sulle due versioni ----
        const lay = {};
        for (const porta of TEL) {
          const ctx = await browser.newContext({ viewport: { width: 1940, height: 1100 }, deviceScaleFactor: 1, serviceWorkers: "block", hasTouch: true });
          await ctx.addInitScript({ content: INIT });
          const page = await ctx.newPage(); lay[porta] = {};
          await page.exposeFunction("__momento", async k => {
            await page.waitForTimeout(300);
            lay[porta][k] = await page.evaluate(src => document.getElementById("tel-Paky").contentWindow.eval("(" + src + ")()"), DISPOSIZIONE);
          });
          await page.goto("http://localhost:" + porta + "/sw.js", { waitUntil: "load" });
          const r = await partita(page, porta, L, H, ["gira", "consonante", "lampo"]);
          console.log("   " + porta + " " + L + "x" + H + " " + r);
          await ctx.close();
        }
        const [a, b] = TEL; let diff = 0, conti = 0, dett = [];
        Object.keys(lay[a]).forEach(k => {
          if (!lay[b][k]) { dett.push(k + ": manca su " + b); diff++; return; }
          conti++;
          const A1 = lay[a][k], B1 = lay[b][k];
          if (A1.length !== B1.length) { diff++; dett.push(k + ": " + A1.length + " elementi contro " + B1.length); }
          for (let i = 0; i < Math.min(A1.length, B1.length); i++) if (A1[i] !== B1[i]) { diff++; if (dett.length < 6) dett.push(k + ": «" + A1[i] + "» ≠ «" + B1[i] + "»"); break; }
        });
        const ok = diff === 0 && conti >= 3; if (!ok) tuttoOk = false;
        console.log((ok ? "pcr OK · " : "pcr NO · ") + L + "x" + H + ": la Ruota sul telefono identica in " + conti + " momenti" + (dett.length ? ": " + dett.join(" ; ") : ""));
      }
    }
  } catch (e) { console.log("❗ " + (e && e.stack || e)); tuttoOk = false; }
  finally { await browser.close(); lascia(); }
  if (TEL) console.log(tuttoOk ? "— telefono identico" : "— il telefono è CAMBIATO");
})();
