// 🎞️ GLI SCATTI DELLA MINI ASTA (20 dic 2026, il proprietario: «ogni tanto, ma proprio ogni tanto, frame lag la mini asta»).
// Fa girare una partita intera in Edge invisibile col processore rallentato (×4 = telefono medio, ×6 = lento) e segna OGNI fotogramma
// più lungo di 50 ms e ogni blocco lungo (longtask) del telefono misurato, con cosa stava succedendo (fase, lotto, scena della giornata).
// Uso (server della copia acceso; un solo strumento alla volta sul PC: si mette in fila con prova.js):
//   "C:\Program Files\nodejs\node.exe" misura.js <porta> <rallenta> <uscita.json> <scenario> <file da caricare> [opzioni JSON]
//   es. ... misura.js 8981 4 D:/SG-asta-fluidita/t4.json tp "" '{"locali":["D:/SG-trova-partita/strumenti/trova.js"],"gente":[["Pap",0],["Giulia",300]],"subito":"Pap","fino":"fine"}'
// opzioni: misurato (nome del telefono, di partenza "Pap"), nascondi (gli altri telefoni invisibili, di partenza sì), dsf (2,6 = Galaxy S25).
// MAI con --veloce: si misurano fotogrammi.
const fs = require("fs"), path = require("path");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const PORTA = +process.argv[2], RATE = +(process.argv[3] || 4), OUT = process.argv[4], SCEN = process.argv[5];
const CARICA = (process.argv[6] || "").split(",").filter(Boolean);
const OPZ = process.argv[7] ? JSON.parse(process.argv[7]) : {};
const TIMEOUT = +(OPZ.timeout || 1500), MIS = OPZ.misurato || "Pap";
const LOCALI = (OPZ.locali || []).map(f => fs.readFileSync(f, "utf8"));

const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mioLock = null;
function vivo(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mioLock) { try { fs.unlinkSync(mioLock); } catch (e) {} mioLock = null; } }
process.on("exit", lascia); process.on("SIGINT", () => { lascia(); process.exit(130); });
async function turno() {
  try { fs.mkdirSync(CODA, { recursive: true }); } catch (e) {}
  mioLock = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mioLock, String(process.pid));
  for (let detto = false; ;) {
    const vivi = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => { const pid = +f.split("-")[1].split(".")[0]; if (vivo(pid)) return true; try { fs.unlinkSync(path.join(CODA, f)); } catch (e) {} return false; });
    if (vivi[0] === path.basename(mioLock)) return;
    if (!detto) { console.log("⏳ aspetto il mio turno…"); detto = true; }
    await new Promise(r => setTimeout(r, 2000));
  }
}

// il registratore: gira nella pagina delle prove, aggancia il telefono misurato appena c'è
const REG = `
(function () {
  var W = window, MIS = W.__misNome, NASC = W.__misNascondi;
  var R = W.__reg = { lunghi: [], lt: [], fasi: {}, tot: 0, piano: "", eventi: [], T0: performance.now(), agg: 0 };
  function host() { var f = document.querySelectorAll("iframe"); for (var i = 0; i < f.length; i++) { try { var w = f[i].contentWindow; if (w && w.__vmFanta && w.__stFanta && !w.__stFanta.morto) return w; } catch (e) {} } return null; }
  function dove() {
    var h = host(), v = null; try { v = h && h.__vmFanta(); } catch (e) {} if (!v && W.__misC) try { v = W.vmDi(W.__misC); if (v && !v.fase) v = null; } catch (e) {}
    if (!v) { var m = W.finestra(MIS); var s = m && m.document.querySelector("#app > .schermata"); return "fuori (" + (s ? s.className.split(" ").slice(0, 3).join(".") : "?") + ")"; }
    var x = v.fase || "?";
    if (v.asta && v.fase === "asta") x += " · lotto " + v.asta.nCarta + (v.asta.stato ? " " + v.asta.stato : "");
    if (v.fase === "giornata" || v.fase === "fine" || v.fase === "esito") x += " · " + R.piano;
    return x;
  }
  W.__misDove = dove;
  function aggancia(w) {
    if (w.__misAgg) return; w.__misAgg = 1; R.agg++;
    var vp = w.SG_PROVA_PIANO; w.SG_PROVA_PIANO = function (c) { R.piano = c; R.eventi.push([Math.round(performance.now() - R.T0), "piano " + c]); if (vp) try { vp.apply(this, arguments); } catch (e) {} };
    var ult = 0, cf = "", cft = 0;
    (function f(t) {
      if (ult) { var d = t - ult; R.tot++;
        if (!cft || t - cft > 1000) { cft = t; try { cf = dove(); } catch (e) { cf = "?"; } }
        var k = cf.split(" · ")[0]; R.fasi[k] = R.fasi[k] || { n: 0, l50: 0, l100: 0, max: 0, ms: 0 }; var F = R.fasi[k]; F.n++; F.ms += d;
        if (d > 50) { var dd; try { dd = dove(); } catch (e) { dd = cf; } F.l50++; if (d > 100) F.l100++; if (d > F.max) F.max = d; R.lunghi.push([Math.round(t - R.T0), Math.round(d), dd]); }
      }
      ult = t; w.requestAnimationFrame(f);
    })(0);
  }
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { var dd = "?"; try { dd = dove(); } catch (x) {} R.lt.push([Math.round(e.startTime - R.T0), Math.round(e.duration), dd]); }); }).observe({ entryTypes: ["longtask"] }); } catch (e) {}
  setInterval(function () {
    var w = W.finestra && W.finestra(MIS); if (w && w.document && w.document.body) aggancia(w);
    if (NASC) [].forEach.call(document.querySelectorAll("iframe[id^=tel-]"), function (f) { if (f.id !== "tel-" + MIS && f.style.visibility !== "hidden") f.style.visibility = "hidden"; });
  }, 300);
})();
`;

(async () => {
  await turno();
  const b = await chromium.launch({ channel: "msedge", args: ["--mute-audio", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--autoplay-policy=no-user-gesture-required"] });
  try {
    const ctx = await b.newContext({ viewport: { width: +(OPZ.vw || 1000), height: +(OPZ.vh || 1000) }, deviceScaleFactor: +(OPZ.dsf || 2.6), serviceWorkers: "block" });
    const p = await ctx.newPage(); p.on("pageerror", e => console.log("errore della pagina: " + e.message));
    p.on("console", m => { if (m.type() === "log" && /^\[pf\]/.test(m.text())) console.log(m.text()); });
    await p.goto("http://localhost:" + PORTA + "/sw.js");
    const cdp = await ctx.newCDPSession(p);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: RATE });
    await p.evaluate(async ([carica, scen, opz, locali, reg, mis, nasc]) => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      window.scatta = async function () {}; window.__pfOpz = opz; window.__misNome = mis; window.__misNascondi = nasc;
      for (const c of carica) await window.COPIONE.carica(c); for (const s of locali) (0, eval)(s);
      (0, eval)(reg);
      window.__esito = null; window.COPIONE.prova(scen).then(r => { window.__esito = "OK · " + r; }, e => { window.__esito = "NO · " + (e && e.message || e); });
    }, [CARICA, SCEN, OPZ, LOCALI, REG, MIS, OPZ.nascondi !== false]);
    const fino = Date.now() + TIMEOUT * 1000; let esito = null, prof = 0;
    // opz.profilo = [inizio della fase (es. "fine"), secondi]: il profilo del processore in quel momento (dove va il tempo)
    while (Date.now() < fino) {
      esito = await p.evaluate(() => window.__esito); if (esito) { if (prof > 0) { const r = await cdp.send("Profiler.stop"); fs.writeFileSync(OUT.replace(/\.json$/, "") + ".cpuprofile", JSON.stringify(r.profile)); console.log("profilo: salvato (alla fine)"); } break; }
      if (OPZ.profilo && !prof) { const d = await p.evaluate(() => window.__misDove ? window.__misDove() : "").catch(() => ""); if (d.indexOf(OPZ.profilo[0]) === 0) { prof = Date.now(); await cdp.send("Profiler.enable"); await cdp.send("Profiler.setSamplingInterval", { interval: +(OPZ.campione || 500) }); await cdp.send("Profiler.start"); console.log("profilo: via (" + d + ")"); } }
      if (prof > 0 && Date.now() - prof > OPZ.profilo[1] * 1000) { const r = await cdp.send("Profiler.stop"); fs.writeFileSync(OUT.replace(/\.json$/, "") + ".cpuprofile", JSON.stringify(r.profile)); prof = -1; console.log("profilo: salvato"); }
      await p.waitForTimeout(1000);
    }
    const R = await p.evaluate(() => window.__reg);
    R.esito = esito || "tempo scaduto"; R.rallenta = RATE; R.opz = OPZ;
    fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(R));
    // il riassunto
    const l = R.lunghi, n100 = l.filter(x => x[1] > 100).length, peg = l.slice().sort((a, b) => b[1] - a[1]).slice(0, 12);
    console.log(`×${RATE} · ${SCEN} · ${(R.esito || "").slice(0, 160)}`);
    console.log(`fotogrammi ${R.tot}, sopra 50 ms ${l.length}, sopra 100 ms ${n100}, blocchi lunghi ${R.lt.length}`);
    Object.keys(R.fasi).forEach(k => { const F = R.fasi[k]; console.log(`  ${k}: ${F.n} fotogrammi in ${(F.ms / 1000).toFixed(0)} s, >50 ${F.l50}, >100 ${F.l100}, peggiore ${Math.round(F.max)} ms`); });
    console.log("i peggiori:"); peg.forEach(x => console.log(`  ${(x[0] / 1000).toFixed(1)} s · ${x[1]} ms · ${x[2]}`));
    await ctx.close();
  } finally { await b.close().catch(() => {}); lascia(); }
})();
