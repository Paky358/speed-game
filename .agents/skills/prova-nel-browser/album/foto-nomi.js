// ✍️ LE FOTO PRIMA/DOPO DEI NOMI SCRITTI GIUSTI (27 dic 2026): tabellone, rosa, figurina, catalogo, scheda, giornata e pagelle, su 360x640 e 412x915.
// Uso: "C:\Program Files\nodejs\node.exe" .agents\skills\prova-nel-browser\album\foto-nomi.js --porta 8957 --dove D:\SG-nomi-giusti\foto --cosa album|partita [--prima]
// (--prima: con la tabella vuota, cioè i nomi del listone). Stessa fila di prova.js. Profili e album FINTI.
const path = require("path"), fs = require("fs");
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const arg = {}; for (let i = 2; i < process.argv.length; i++) if (process.argv[i].startsWith("--")) { const v = process.argv[i + 1]; arg[process.argv[i].slice(2)] = (v === undefined || v.startsWith("--")) ? "1" : v; }
const BASE = "http://localhost:" + (arg.porta || 8957), DOVE = arg.dove, PRE = arg.prima ? "prima-" : "dopo-", CODA = "C:/Users/joetr/sg-strumenti/coda"; fs.mkdirSync(DOVE, { recursive: true });
let mio = null; function vivo(p) { try { process.kill(p, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function lascia() { if (mio) { try { fs.unlinkSync(mio); } catch (e) {} mio = null; } } process.on("exit", lascia);
async function turno() { mio = path.join(CODA, Date.now() + "-" + process.pid + ".lock"); fs.writeFileSync(mio, "foto-nomi"); for (;;) { const v = fs.readdirSync(CODA).filter(f => f.endsWith(".lock")).sort().filter(f => vivo(+f.split("-")[1].split(".")[0])); if (v[0] === path.basename(mio)) return; await new Promise(r => setTimeout(r, 1500)); } }
(async () => {
  await turno();
  const b = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows"] });
  try {
    const page = await (await b.newContext({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 2, serviceWorkers: "block" })).newPage();
    page.on("pageerror", e => console.log("❗ " + e.message));
    await page.goto(BASE + "/sw.js"); page.setDefaultTimeout(60000);
    const ev = (f, x) => page.evaluate(f, x), foto = async (n, L, H) => { await page.screenshot({ path: path.join(DOVE, PRE + n + "-" + L + ".png"), clip: { x: 0, y: 0, width: L, height: H } }); console.log(PRE + n + " " + L); };
    await ev(async prima => {
      const pr = async u => { (0, eval)(await (await fetch("/.agents/skills/prova-nel-browser/" + u + "?" + Date.now())).text()); };
      await pr("copione-prova.js"); const tf = await (await fetch("/.agents/skills/prova-nel-browser/telefoni-finti.js")).text(); (0, eval)(tf.split("// ===== ESEMPIO =====")[0]);
      await COPIONE.carica("preferiti/asta.js"); await COPIONE.carica("preferiti/asta-nomi.js"); window.__stat = {}; window.__statFinte = (n, g) => g === "astafanta" ? window.__stat : {}; window.__primaNomi = prima;
      window.mis = (L, H) => { const f = document.getElementById("tel-Paky"); f.style.cssText = "position:absolute;left:0;top:0;border:0;transform:none;z-index:9999;width:" + L + "px;height:" + H + "px"; f.contentWindow.dispatchEvent(new Event("resize")); };
      window.vuota = w => { if (prima) { w.SG_NOMI_GIUSTI_VERI = w.SG_NOMI_GIUSTI; w.SG_NOMI_GIUSTI = {}; } };
    }, !!arg.prima);
    const TEL = [[360, 640], [412, 915]];
    if (arg.cosa === "album") {
      await ev(async () => { const w = await apriTel("Paky", { x: 0 }); await new Promise(ok => w.SGCuore.caricaPezzo("asta").then(ok, ok)); vuota(w); const o = window.__stat.al_oggi = {};
        const T = w.SG_NOMI_GIUSTI_VERI || w.SG_NOMI_GIUSTI; Object.keys(w.SG_FANTA_IDS).forEach(k => { const n = k.replace(/ \([^(]*\)$/, ""); if (T[n]) o["fc" + w.SG_FANTA_IDS[k]] = [2, 28, 9, 19, 1, 0, 3, 192, 231, 1, 1, 0, 0, 1, 105, "2026-11-12|Cagliari|1"]; }); });
      for (const [L, H] of TEL) for (const [sq, nome] of [["Juventus", "Yildiz"], ["Inter", "Calhanoglu"], ["Milan", "Modric"], ["Atalanta", "Kolasinac"]]) {
        await ev(async ([L, H, sq]) => { mis(L, H); const w = document.getElementById("tel-Paky").contentWindow, d = w.document, A = w.SGCuore.giochi.filter(y => y.id === "astafanta")[0].provaAlbum; if (!d.querySelector(".cat-ind")) { w.SGCuore.apriAlbum(); await aspetta(() => d.querySelector(".cat-cop[data-stag=oggi]"), 20000); d.querySelector(".cat-cop[data-stag=oggi]").click(); await aspetta(() => d.querySelector(".cat-lista .cat-sq") && !A.cat.apre, 20000); await dorme(2500); } d.querySelector(".cat-ind button[data-sq='" + sq + "']").click(); await dorme(2500); }, [L, H, sq]);
        await foto("album-" + sq, L, H);
        const ok = await ev(async ([sq, nome]) => { const d = document.getElementById("tel-Paky").contentWindow.document; const s = [].filter.call(d.querySelectorAll(".cat-sq"), x => x.__sq === sq)[0], c = [].filter.call(s.querySelectorAll(".lb-cas"), x => x.__c.nome === nome)[0]; if (!c) return false; c.click(); await dorme(1500); return true; }, [sq, nome]);
        if (!ok) { console.log("manca " + nome); continue; } await foto("figurina-" + nome, L, H);
        await ev(async () => { const d = document.getElementById("tel-Paky").contentWindow.document; const x = [].filter.call(d.querySelectorAll("button"), b => /Chiudi|✕/.test(b.textContent + (b.getAttribute("aria-label") || "")) && b.getClientRects().length).pop(); if (x) x.click(); await dorme(500); });
      }
    } else {
      await ev(async () => { const P = await apriTel("Paky", { x: 0, pa: true, prima: w => { w.__imp = { formato: "fanta", scambi: false }; } }); window.C = await apriStanza(P, "Mini Asta Fantacalcio"); await apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 700 }); await aspetta(() => (vmDi(C).giocatori || []).length === 2 && P.SG_NOMI_GIUSTI, 20000); vuota(P); mis(360, 640);
        P.__fantaMazzoProva = m => { mazzoSegni(P, m); const o = ["Modric", "Hojlund", "Milinkovic-Savic V.", "Calhanoglu", "Celik"]; m.sort((a, b) => { const i = o.indexOf(a.nome), j = o.indexOf(b.nome); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }); }; clicca(P, /Comincia/); await aspetta(() => vmDi(C).fase && vmDi(C).fase !== "lobby", 8000); });
      const visti = {}; let fine = 0; const t0 = Date.now();
      while (Date.now() - t0 < 200000 && fine < 3) {
        const s = await ev(() => { const v = vmDi(C), a = v.asta, d = document.getElementById("tel-Paky").contentWindow.document; return { fase: v.fase, n: a && a.nCarta, lead: a && a.leaderId, off: a && a.offerta, carta: d.querySelector(".st-schermo") ? d.querySelector(".st-schermo").textContent.slice(0, 40) : "", pag: !!d.querySelector(".st-pag.on, .st-pag"), podio: !!d.querySelector(".st-gradini"), pagelle: d.querySelectorAll(".st-pag .st-pf-int, .st-pag [class*=st-pf]").length }; });
        if (s.fase === "asta" && s.n != null && !visti["a" + s.n] && s.off != null) { visti["a" + s.n] = 1; await page.waitForTimeout(1300); if (Object.keys(visti).length <= 5) for (const [L, H] of TEL) { await ev(([L, H]) => mis(L, H), [L, H]); await page.waitForTimeout(500); await foto("tabellone-" + s.n, L, H); } }
        if (s.fase === "asta") await ev(() => { const v = vmDi(C), a = v.asta, W = window, P = W.finestra("Paky"); if (!a) return; const bt = (r) => [].filter.call(P.document.querySelectorAll(".st-piede .btn"), b => r.test(b.textContent) && b.getClientRects().length)[0]; const el = v.giocatori.filter(g => (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]).map(g => g.nome); if (!a.leaderId) { if (el.indexOf("Paky") >= 0) { const b = bt(/Lo prendo a/); if (b) b.click(); } else if (el.length) W.reteDi("Giulia").invia({ t: "rilancia", n: a.nCarta, prezzo: a.offerta, vista: a.offerta, vl: "", tk: 1 }); } else if (a.leaderId === "host") { if (el.indexOf("Giulia") >= 0) W.reteDi("Giulia").invia({ t: "passa", n: a.nCarta }); } else { const b = bt(/^Passo$/); if (b) b.click(); } });
        if (s.fase === "fine") {
          visti.f = (visti.f || 0) + 1; if (visti.f % 6 === 1 && visti.f < 60) await foto("giornata-" + String(visti.f).padStart(2, "0"), 412, 915);
          if (s.pag && s.pagelle && !visti["pg" + s.pagelle]) { visti["pg" + s.pagelle] = 1; await page.waitForTimeout(1500); for (const [L, H] of TEL) { await ev(([L, H]) => mis(L, H), [L, H]); await page.waitForTimeout(600); await foto("pagelle-" + s.pagelle, L, H); } }
          await ev(() => { const P = finestra("Paky"), bv = P.document.querySelector(".st-bar-vel"); if (bv && !bv.classList.contains("on")) bv.click(); const av = [].filter.call(P.document.querySelectorAll(".st-pag-av"), b => /Avanti|Mostra tutta/.test(b.textContent) && b.getClientRects().length)[0]; if (av && !av.disabled) av.click(); });
          if (s.podio) { fine++; if (fine === 1) await foto("podio", 412, 915); }
        }
        await page.waitForTimeout(350);
      }
    }
  } finally { await b.close(); lascia(); }
})().catch(e => { console.log("❗ " + e.message); process.exit(1); });
