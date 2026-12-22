// fogli di miniature: node fogli.js <run> [perFoglio=12] [filtro regex sul nome] [tutte]
// sceglie la prima foto di ogni momento per ogni telefono (o tutte con "tutte"), le mette in griglia con l'etichetta e fa una foto del foglio
const fs = require("fs"), path = require("path");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const run = process.argv[2], per = +(process.argv[3] || 12), filtro = process.argv[4] ? new RegExp(process.argv[4]) : null, tutte = process.argv[5] === "tutte";
const dir = (process.env.DIR || "D:/SG-ordine-ripasso/" + (process.env.BASE || "foto/prima")) + "/" + run;
let files = fs.readdirSync(dir).filter(f => f.endsWith(".png")).sort();
if (filtro) files = files.filter(f => filtro.test(f));
if (!tutte) { const visti = {}; files = files.filter(f => { const m = /^[^-]+-\d+-([^-]+)-(.+?)(-fg)?\.png$/.exec(f); if (!m) return true; if (m[3]) return false; const k = m[1] + "|" + m[2]; if (visti[k] && !/fine/.test(f)) { visti[k]++; return visti[k] <= 2; } visti[k] = 1; return true; }); }
(async () => {
  const b = await chromium.launch({ channel: "msedge", args: ["--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1800, height: 1000 } });
  const outDir = "D:/SG-ordine-ripasso/fogli/miniature"; fs.mkdirSync(outDir, { recursive: true });
  for (let i = 0; i < files.length; i += per) {
    const g = files.slice(i, i + per);
    const html = "<body style='margin:0;background:#222;font:13px sans-serif;color:#fff'><div style='display:flex;flex-wrap:wrap;gap:6px;padding:6px'>" +
      g.map(f => "<div style='width:" + Math.floor(1780 / Math.min(per, 6)) + "px'><div>" + f.replace(".png", "") + "</div><img style='width:100%' src='file:///" + path.join(dir, f).replace(/\\/g, "/") + "'></div>").join("") + "</div></body>";
    const tmp = path.join(outDir, "_t.html"); fs.writeFileSync(tmp, html);
    await p.goto("file:///" + tmp.replace(/\\/g, "/")); await p.waitForTimeout(300);
    const out = path.join(outDir, run + (process.argv[4] ? "-" + process.argv[4].replace(/[^A-Za-z0-9]/g, "") : "") + "-" + String(i / per + 1).padStart(2, "0") + ".png");
    await p.screenshot({ path: out, fullPage: true });
  }
  console.log(files.length + " foto in " + Math.ceil(files.length / per) + " fogli");
  await b.close();
})();
