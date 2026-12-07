// I fogli del giro: un foglio per gioco, una riga per misura (1366x768 e 1920x1080), le foto a-come … e-fine (+ amici).
// node fogli-giro.js --dentro D:/SG-computer-prove/giro2/prima [--giochi tris,scopa]
const fs = require("fs"), path = require("path");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) arg[process.argv[i].slice(2)] = process.argv[i + 1];
const D = arg.dentro, OUT = path.join(D, "fogli"); fs.mkdirSync(OUT, { recursive: true });
const giochi = (arg.giochi ? arg.giochi.split(",") : fs.readdirSync(D).filter(f => fs.statSync(path.join(D, f)).isDirectory() && f !== "fogli"));
const b64 = p => "data:image/png;base64," + fs.readFileSync(p).toString("base64");
(async () => {
  const br = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu"] });
  const pg = await br.newPage({ viewport: { width: 2000, height: 900 } });
  for (const g of giochi) {
    const dir = path.join(D, g); if (!fs.existsSync(dir)) continue;
    const file = fs.readdirSync(dir).filter(f => f.endsWith(".png")).sort();
    const mis = [...new Set(file.map(f => f.replace(/^.*-(\d+x\d+)\.png$/, "$1")))].sort((a, b) => parseInt(a) - parseInt(b));
    let html = `<!doctype html><meta charset=utf-8><style>body{margin:0;background:#0b0e1c;color:#eee;font:14px system-ui;padding:10px;width:1980px}h1{margin:0 0 8px;font-size:22px}.r{display:flex;gap:8px;margin-bottom:10px;align-items:flex-start}.c{width:384px}.c img{width:384px;border:1px solid #333}.c.am{width:150px}.c.am img{width:150px}.c b{display:block;font-size:13px;color:#ff6d97}</style><h1>${g}</h1>`;
    for (const m of mis) {
      html += `<div class=r>` + file.filter(f => f.endsWith("-" + m + ".png")).map(f => `<div class="c${/amico/.test(f) ? " am" : ""}"><b>${f.replace(".png", "")}</b><img src="${b64(path.join(dir, f))}"></div>`).join("") + `</div>`;
    }
    await pg.setContent(html); await pg.waitForTimeout(150);
    await pg.screenshot({ path: path.join(OUT, g + ".png"), fullPage: true });
    console.log("foglio " + g);
  }
  await br.close();
})();
