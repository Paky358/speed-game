// LA FOTO DEL BIANCO dello Scarabocchio (29 nov 2026): fa girare la prova sb9 (sfondo nero, linea, tondo e secchiello bianchi)
// e fotografa chi disegna e chi guarda col link a 360x640 e 412x915.
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\scarabocchio-foto\foto-bianco.js --porta 8991 --dove D:\SG-scarabocchio-prove\bianco
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) arg[process.argv[i].slice(2)] = process.argv[i + 1];
const BASE = "http://localhost:" + (arg.porta || 8991), DOVE = arg.dove || path.join(__dirname, "bianco");
fs.mkdirSync(DOVE, { recursive: true });
(async () => {
  const b = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding"] });
  try {
    const p = await (await b.newContext({ viewport: { width: 1900, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" })).newPage();
    await p.goto(BASE + "/sw.js");
    const esito = await p.evaluate(async () => {
      const s = await (await fetch("/.agents/skills/prova-nel-browser/copione-prova.js?" + Date.now())).text(); (0, eval)(s);
      await COPIONE.carica("migliora/scarabocchio-ncc.js"); await COPIONE.carica("migliora/scarabocchio-2.js");
      return JSON.stringify(await COPIONE.prova("sb9"));
    });
    console.log(esito.slice(0, 300));
    const chi = await p.evaluate(() => window.__sb9);
    for (const [n, f] of [[chi, "disegna"], ["Dina", "guarda"]]) for (const [L, H] of [[360, 640], [412, 915]]) {
      await p.evaluate(([n, L, H]) => {
        document.querySelectorAll("iframe").forEach(x => { x.style.visibility = x.id === "tel-" + n ? "visible" : "hidden"; });
        const x = document.getElementById("tel-" + n); x.__v = x.__v || x.style.cssText;
        Object.assign(x.style, { left: "0px", top: "0px", transform: "none", width: L + "px", height: H + "px", zIndex: 9999 });
        x.contentWindow.dispatchEvent(new x.contentWindow.Event("resize"));
      }, [n, L, H]);
      await p.waitForTimeout(900);
      await p.screenshot({ path: path.join(DOVE, f + "-" + L + ".png"), clip: { x: 0, y: 0, width: L, height: H } });
      await p.evaluate(n => { const x = document.getElementById("tel-" + n); x.style.cssText = x.__v; delete x.__v; }, n);
      console.log("📸 " + f + "-" + L);
    }
  } finally { await b.close(); }
})();
