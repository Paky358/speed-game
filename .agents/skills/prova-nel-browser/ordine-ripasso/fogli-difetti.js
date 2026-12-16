// i fogli delle foto affiancate con la didascalia, in fogli/<nome>.png: node fogli-difetti.js <fogli.json>
// fogli.json = [ { nome, tit, foto: [ [percorso da D:/SG-ordine-ripasso/foto/ senza .png, didascalia], ... ] }, ... ]
const fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const R = "D:/SG-ordine-ripasso/foto/", FOGLI = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
(async () => {
  const b = await chromium.launch({ channel: "msedge", args: ["--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1700, height: 1000 } });
  for (const F of FOGLI) {
    const w = F.larga || 400;
    const html = "<body style='margin:0;background:#15161c;font:15px sans-serif;color:#fff'><h2 style='margin:12px 16px'>" + F.tit + "</h2><div style='display:flex;flex-wrap:wrap;gap:14px;padding:0 14px 14px;align-items:flex-start'>" +
      F.foto.map(([f, d]) => { const pth = R + f + ".png"; if (!fs.existsSync(pth)) console.log("manca " + pth); return "<div style='width:" + (/pc-|1366/.test(f) ? 820 : w) + "px'><img style='width:100%;border:1px solid #444' src='file:///" + pth + "'><div style='margin-top:6px;line-height:1.35'>" + d + "</div></div>"; }).join("") + "</div></body>";
    const tmp = "D:/SG-ordine-ripasso/fogli/_t.html"; fs.writeFileSync(tmp, html);
    await p.goto("file:///" + tmp); await p.waitForTimeout(500);
    await p.screenshot({ path: "D:/SG-ordine-ripasso/fogli/" + F.nome + ".png", fullPage: true });
    console.log("ok " + F.nome);
  }
  fs.unlinkSync("D:/SG-ordine-ripasso/fogli/_t.html");
  await b.close();
})();
