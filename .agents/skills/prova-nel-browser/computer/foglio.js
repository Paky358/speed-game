// Foglio PRIMA / DOPO: node foglio.js --out foglio.png --titolo "..." --righe "didascalia|prima.png|dopo.png;didascalia|prima.png|dopo.png"
// (una riga per momento: a sinistra PRIMA, a destra DOPO; le foto rimpicciolite alla stessa larghezza)
const fs = require("fs"), path = require("path");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) arg[process.argv[i].slice(2)] = process.argv[i + 1];
const righe = arg.righe.split(";").filter(Boolean).map(r => r.split("|"));
const LW = +(arg.larga || 900);
const img = p => p && fs.existsSync(p) ? "data:image/png;base64," + fs.readFileSync(p).toString("base64") : "";
const html = `<!doctype html><meta charset=utf-8><style>
body{margin:0;background:#0b0e1c;color:#f4f5fb;font:15px system-ui,Segoe UI,sans-serif;padding:18px;width:${LW * 2 + 60}px}
h1{font-size:24px;margin:0 0 12px}.r{display:grid;grid-template-columns:${LW}px ${LW}px;gap:20px;margin-bottom:18px}
.c b{display:block;margin-bottom:6px;font-size:16px}.c img{width:${LW}px;display:block;border-radius:8px;border:1px solid #2a3150}
.d{grid-column:1/-1;font-size:17px;font-weight:700;color:#ff6d97;margin-bottom:-8px}.vuoto{height:60px;border:1px dashed #444;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#888}
</style><h1>${arg.titolo || ""}</h1>` + righe.map(([d, a, b]) => `<div class=r><div class=d>${d}</div><div class=c><b>PRIMA</b>${img(a) ? `<img src="${img(a)}">` : "<div class=vuoto>—</div>"}</div><div class=c><b>DOPO</b>${img(b) ? `<img src="${img(b)}">` : "<div class=vuoto>—</div>"}</div></div>`).join("");
(async () => {
  const br = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu"] });
  const pg = await br.newPage({ viewport: { width: LW * 2 + 96, height: 800 } });
  await pg.setContent(html); await pg.waitForTimeout(300);
  await pg.screenshot({ path: arg.out, fullPage: true });
  await br.close(); console.log("foglio: " + arg.out);
})();
