// 👕 I NUMERI SULLE MAGLIE GIRATE (27 dic 2026): misura quanto il numero (col bordo) sta lontano dai lati del busto, e fa il foglio di confronto.
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\album\foto-maglie.js --porta 8957 --dove D:\SG-nomi-giusti\foto --nome dopo [--misure 38/42,30,32]
// Stessa fila di prova.js. Caratteri: «computer» (Arial Black) e «telefono» (Arial grassetto, largo come quello di iPhone e Android).
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const CODA = "C:/Users/joetr/sg-strumenti/coda"; let mio = null; function vivo(p) { try { process.kill(p, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mio) { try { fs.unlinkSync(mio); } catch (e) {} mio = null; } } process.on("exit", lascia);
async function turno() { mio = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mio, "foto-maglie"); for (;;) { const v = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => vivo(+f.split("-")[1].split(".")[0])); if (v[0] === path.basename(mio)) return; await new Promise(r => setTimeout(r, 1000)); } }
(async () => {
  await turno(); const b = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu"] });
  try {
    const p = await (await b.newContext({ viewport: { width: 1500, height: 900 }, serviceWorkers: "block" })).newPage(); await p.goto("http://localhost:" + (arg.porta || 8957) + "/sw.js");
    const r = await p.evaluate(async misure => {
      window.SG = {}; for (const u of ["js/asta-maglie.js", "data/asta-fanta.js", "data/fanta-numeri.js", "data/fanta-campo.js", "data/nomi-giusti.js"]) (0, eval)(await (await fetch("/" + u + "?" + Date.now())).text());
      const A = window.SGAstaArte, src = await (await fetch("/js/asta-maglie.js")).text(), SAG = /var SAGOMA = "([^"]+)"/.exec(src)[1], N = window.SG_FANTA_NUMERI, out = [], K = 6;
      const dis = async (s) => { const im = new Image(); im.src = "data:image/svg+xml," + encodeURIComponent(s); await im.decode(); const c = document.createElement("canvas"); c.width = c.height = 100 * K; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0, 100 * K, 100 * K); return g.getImageData(0, 0, 100 * K, 100 * K).data; };
      const dentro = await dis("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' width='600' height='600'><path d='" + SAG + "' fill='#000'/></svg>"), bd = [];
      for (let y = 0; y < 100 * K; y++) { let a = -1, z = -1; for (let x = 0; x < 100 * K; x++) if (dentro[(y * 100 * K + x) * 4 + 3] > 128) { if (a < 0) a = x; z = x; } bd[y] = [a / K + 1.3, (z + 1) / K - 1.3]; }   // (1,3 = mezzo contorno: il lato che si vede)
      const testoN = (n) => { const s = A.magliaRetro("Napoli", n, ""), m = s.match(/<text [^>]*>[^<]*<\/text>/g); return m[m.length - 1]; };
      const cambia = (t, mis, tel, n) => { if (mis) { const q = mis.split("/"), fs = String(n).length > 1 || !q[1] ? q[0] : q[1]; t = t.replace(/font-size='[^']*'/, "font-size='" + fs + "'").replace(/ y='[^']*'/, " y='" + (mis.indexOf("/") > 0 ? 71 : (57.5 + fs * 0.358).toFixed(1)) + "'"); } return tel ? t.replace("Arial Black,Arial", "Arial").replace("font-weight='900'", "font-weight='700'") : t; };
      const righe = [];
      for (const mis of misure) for (const tel of [false, true]) {
        const marg = {}; let y0 = 99, y1 = 0;
        for (let n = 1; n <= 99; n++) { const d = await dis("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' width='600' height='600'>" + cambia(testoN(n), mis, tel, n) + "</svg>"); let m = 99; for (let y = 0; y < 100 * K; y++) { let a = -1, z = -1; for (let x = 0; x < 100 * K; x++) if (d[(y * 100 * K + x) * 4 + 3] > 60) { if (a < 0) a = x; z = x; } if (a >= 0) { m = Math.min(m, a / K - bd[y][0], bd[y][1] - (z + 1) / K); y0 = Math.min(y0, y / K); y1 = Math.max(y1, y / K); } } marg[n] = m; }
        const num = Object.keys(N).map(k => { const v = N[k]; return [k, +(Array.isArray(v) ? v[0] : v)]; }), fuori = num.filter(x => marg[x[1]] < 0), attac = num.filter(x => marg[x[1]] >= 0 && marg[x[1]] < 1.5), pegg = Object.keys(marg).sort((a, c) => marg[a] - marg[c]).slice(0, 6);
        righe.push((mis || "com'è nel gioco") + " · " + (tel ? "telefono" : "computer") + ": fuori dal busto " + fuori.length + " su " + num.length + ", attaccati al bordo " + attac.length + " · i più larghi " + pegg.map(n => n + " (" + marg[n].toFixed(1) + ")").join(", ") + " · 1 → " + marg[1].toFixed(1) + " · alto da " + y0.toFixed(1) + " a " + y1.toFixed(1) + (fuori.length ? " · es. " + fuori.slice(0, 5).map(x => x[0] + " " + x[1]).join(", ") : ""));
      }
      const di = nome => { const k = Object.keys(N).filter(x => x.indexOf(nome + " (") === 0)[0], v = N[k]; return [/\((.*)\)$/.exec(k)[1], +(Array.isArray(v) ? v[0] : v), ((window.SG_NOMI_GIUSTI || {})[nome] || nome).replace(/ \S{1,3}\.$/, "").toUpperCase()]; };
      const casi = [di("Mandas"), di("Provedel"), ["Napoli", 1, "MERET"], ["Juventus", 7, "PROVA"], di("Yildiz"), ["Inter", 99, "ÇALHANOĞLU"], ["Genoa", 88, "ØSTIGÅRD"], ["Atalanta", 44, "KOLAŠINAC"], ["Roma", 11, "ÇELİK"]];
      let h = "<body style='margin:0;background:#1a1d33;color:#fff;font:700 15px system-ui'>";
      for (const mis of misure) for (const tel of [false, true]) { h += "<div style='padding:5px 10px'>" + (mis || "nel gioco") + " · " + (tel ? "telefono" : "computer") + "</div><div style='display:flex;gap:6px;padding:0 10px'>"; for (const c of casi) { let s = A.magliaRetro(c[0], c[1], c[2]); const t = s.match(/<text [^>]*>[^<]*<\/text>/g).pop(); s = s.replace(t, cambia(t, mis, tel, c[1])); if (tel) s = s.replace(/Arial Black,Arial/g, "Arial").replace(/font-weight='900'/g, "font-weight='700'"); h += "<img width=155 height=155 src=\"data:image/svg+xml," + encodeURIComponent(s) + "\">"; } h += "</div>"; }
      document.open(); document.write(h); document.close(); await Promise.all([...document.images].map(i => i.decode())); return righe;
    }, arg.misure ? arg.misure.split(",") : [""]);
    r.forEach(x => console.log(x)); fs.mkdirSync(arg.dove, { recursive: true }); await p.screenshot({ path: path.join(arg.dove, "maglie-" + (arg.nome || "ora") + ".png"), fullPage: true });
  } finally { await b.close(); lascia(); }
})().catch(e => { console.log("❗ " + e.message); process.exit(1); });
