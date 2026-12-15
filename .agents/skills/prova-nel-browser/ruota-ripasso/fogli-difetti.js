// i fogli dei difetti: foto affiancate con la didascalia, in fogli/<nome>.png (Edge invisibile, in fila con le altre prove)
const fs = require("fs"), path = require("path");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const R = "D:/SG-ruota-ripasso/foto/prima/";
const FOGLI = [
  { nome: "foglio-1-nomi-tagliati", tit: "D1-D3 · Nomi e punti tagliati", foto: [
    ["o4/o4-138-Pierfrancesco-mistero-mistero-manche-altro-ru-m-ruota", "D1 · in 4 a 360x780: «Pierfrancesc», «Massimilianc», «5.30», «2.00»; Annamaria esce dallo schermo"],
    ["o4/o4-125-Massimiliano-consonante-mistero-manche-io-ru-m-lettere", "D1 · in 4 a 360x640: lo stesso mentre si sceglie la consonante"],
    ["o2/o2-003-Paky-spiega-normale-m1-lampoclassica-classica-io", "D2 · la presentazione: «Mariagiov…»"],
    ["o2/o2-021-Paky-gira-normale-m1-manche-io-ru-m-ruota", "D3 · Bancarotta: «−250» copre il nome («Mariagiovar»)"]] },
  { nome: "foglio-2-in-otto", tit: "D4 · In 8 amici: 4 giocano, 4 guardano 8 minuti", foto: [
    ["o8/o8-165-Paky-gira-mistero-manche-io-ru-m-ruota", "chi gioca (360x640, 3 giocatori)"],
    ["o8/o8-029-Ludovica-gira-normale-m1-manche-altro-ru-m-ruota", "chi guarda: per tutta la partita niente da fare (92% del tempo)"],
    ["o8/o8-149-Massimiliano-arriva-tardi", "arriva alla manche 2 con un posto libero: guarda fino alla fine"]] },
  { nome: "foglio-3-cambio-host-e-spazi", tit: "D5-D7 · Cambio di chi tiene la partita, spazi vuoti, ruota coperta", foto: [
    ["o8/o8-290-Mariagiovanna-dopo-cambio-host", "D5 · Paky è sparito: la spiegazione riparte e dice «comincia Paky»; poi 7 s di attesa sul suo turno"],
    ["o2/o2-020-Mariagiovanna-consonante-normale-m1-manche-io-ru-m-lettere", "D6 · 412x915, si sceglie la consonante: metà schermo vuoto, la ruota (e lo spicchio preso) spariscono"],
    ["o4/o4-021-Paky-lampofine-normale-m1-lampoclassica-classica-altro-ru-m-lampo", "D6 · 412x915, frase lampo: tabellone piccolo e mezzo schermo vuoto"],
    ["o2/o2-017-Paky-girando-normale-m1-manche-altro-ru-m-ruota", "D7 · mentre gira (360): «La so!» e le faccine sopra la ruota ingrandita"]] }
];
(async () => {
  const b = await chromium.launch({ channel: "msedge", args: ["--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1700, height: 1000 } });
  for (const F of FOGLI) {
    const html = "<body style='margin:0;background:#15161c;font:15px sans-serif;color:#fff'><h2 style='margin:12px 16px'>" + F.tit + "</h2><div style='display:flex;gap:14px;padding:0 14px 14px;align-items:flex-start'>" +
      F.foto.map(([f, d]) => { const pth = R + f + ".png"; if (!fs.existsSync(pth)) console.log("manca " + pth); return "<div style='width:400px'><img style='width:100%;border:1px solid #444' src='file:///" + pth + "'><div style='margin-top:6px;line-height:1.35'>" + d + "</div></div>"; }).join("") + "</div></body>";
    const tmp = "D:/SG-ruota-ripasso/fogli/_t.html"; fs.writeFileSync(tmp, html);
    await p.goto("file:///" + tmp); await p.waitForTimeout(400);
    await p.screenshot({ path: "D:/SG-ruota-ripasso/fogli/" + F.nome + ".png", fullPage: true });
    console.log("ok " + F.nome);
  }
  await b.close();
})();
