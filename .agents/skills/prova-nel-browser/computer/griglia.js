// Griglia di tutte le foto d-meta a 1920x1080 (la più nuova per ogni gioco), da lanciare nella cartella delle foto del giro (es. D:/SG-computer-prove/giro2, con prima/, dopo/, largo*/): node griglia.js --out x.png
const fs = require("fs"), path = require("path");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const out = process.argv[process.argv.indexOf("--out") + 1];
const giochi = fs.readdirSync("prima").filter(g => fs.statSync(path.join("prima", g)).isDirectory() && g !== "fogli");
const celle = giochi.map(g => { for (const d of ["largo6", "largo5", "largo4", "largo3", "largo2", "largo", "dopo", "prima"]) { const p = path.join(d, g, "d-meta-1920x1080.png"); if (fs.existsSync(p)) return [g, d, p]; } return null; }).filter(Boolean);
const img = p => "data:image/png;base64," + fs.readFileSync(p).toString("base64");
const html = `<!doctype html><meta charset=utf-8><style>body{margin:0;background:#0b0e1c;color:#fff;font:14px system-ui;padding:12px;width:${6 * 330}px}.g{display:grid;grid-template-columns:repeat(6,320px);gap:10px}.c b{display:block;font-size:13px;margin:2px 0}.c img{width:320px;display:block;border:1px solid #333}</style><div class=g>` + celle.map(([g, d, p]) => `<div class=c><b>${g} · ${d}</b><img src="${img(p)}"></div>`).join("") + `</div>`;
(async () => { const br = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu"] }); const pg = await br.newPage({ viewport: { width: 6 * 330 + 30, height: 800 } }); await pg.setContent(html); await pg.waitForTimeout(300); await pg.screenshot({ path: out, fullPage: true }); await br.close(); console.log(out, celle.length); })();
