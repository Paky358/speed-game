// RIPASSO di 😂 Memata (16 dic 2026, chat del ripasso avviata dal Cervello). NON cambia il gioco.
// Una partita intera online giocata da sola (copiato da quello di Parole in Codice), con:
//  - foto di ogni telefono scelto a ogni cambio di schermata (W.scatta, da foto.js), più i momenti speciali;
//  - W.__ripFasi: il cronometro visto da chi tiene la partita (scrivi / vota k / rivela passo / avanti / fine / ripresa);
//  - W.__ripAtt: cosa fa ognuno ogni 250 ms (scrive, aspetta = ha consegnato, vota, votato, autore, rivela, guarda, fuori);
//  - W.__ripGuai: tagli, cose fuori, scorrimento, scritte del meme minuscole, numeri senza punto, «Tocca» sul computer;
//  - W.__ripVib, W.__ripFlash (lampeggi), W.__ripNote (ricariche, uscite, cambio di chi tiene la partita, spoiler).
// W.__pfOpz = { nome, amici:[...], misure:{nome:[L,A]|"*"}, foto:[nomi], imp:{giri,tempo,cambi,cat}, ritmo:{scrivi:[ms,ms], vota:[ms,ms]},
//   lunghi:true (didascalie lunghe), tardi:{nome,giro,quando}, ricarica:{nome,giro,quando}, esce:{nome,giro,via},
//   cambiaHost:{giro,quando}, fermo:{nome,giri:[..]} (non scrive e non vota), cambia:[nomi che usano «Cambia meme»], pc:true }
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  function no(p) { throw new Error("NO: " + p); }
  if (!W.scatta) W.scatta = async function () {};
  W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  };
  var CORTI = ["io", "lunedì", "il capo", "la pizza", "quando arriva il venerdì", "mia zia", "il gruppo di famiglia", "io alle 3 di notte"];
  var LUNGHI = ["quando il prof dice che la verifica è facile e poi scopri che erano tre pagine fronte e retro",
    "mia madre che entra in camera senza bussare proprio mentre sto facendo la cosa più imbarazzante della mia vita",
    "il gruppo di famiglia alle sette di mattina con quaranta buongiorno e le foto dei fiori di zia Carmela",
    "io che dico solo cinque minuti e poi sono le quattro di notte e sto guardando video di gente che pulisce tappeti"];
  function vis(e) { if (!e || !e.getClientRects().length) return false; var r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; var w = e.ownerDocument.defaultView, cs = w.getComputedStyle(e); return cs.visibility !== "hidden" && +cs.opacity > 0.05; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function tocca(w, b) { var Ev = w.PointerEvent || w.MouseEvent; ["pointerdown", "pointerup"].forEach(function (tipo) { b.dispatchEvent(new Ev(tipo, { bubbles: true, cancelable: true, pointerId: 5, pointerType: "touch", isPrimary: true })); }); }
  function campo(w) { var c = w && w.document && w.document.querySelector(".me-campo"); return c && c.offsetParent ? c : null; }
  function bottone(w, re, sel) { return w && [].filter.call(w.document.querySelectorAll(sel || "button"), function (b) { return re.test(b.textContent) && vis(b) && !b.disabled; })[0] || null; }

  // ---- i guai di uno schermo ----
  function guai(w, pc) {
    var d = w.document, pb = [];
    try {
      var sch = d.querySelector(".schermata") || d.body;
      sch.querySelectorAll("*").forEach(function (e) {
        if (!vis(e) || e.childElementCount || !e.textContent.trim()) return;
        if (e.closest(".me-q") || /(^| )emo( |$)/.test(e.className)) return;   // (le scritte del meme si controllano a parte)
        var r = e.getBoundingClientRect(), cs = w.getComputedStyle(e), nm = String(e.className || e.tagName).split(" ")[0];
        if (r.right > w.innerWidth + 1 || r.left < -1 || r.bottom > w.innerHeight + 1 || r.top < -1) pb.push("FUORI " + nm + "«" + e.textContent.trim().slice(0, 18) + "»");
        else if (e.scrollWidth > e.clientWidth + 2 && /hidden|clip|ellipsis/.test(cs.overflow + cs.overflowX + cs.textOverflow)) pb.push("TAGLIATO " + nm + "«" + e.textContent.trim().slice(0, 18) + "»");
      });
      // le scritte sul meme: grandezza più piccola e se escono dal loro riquadro
      var qs = d.querySelectorAll(".me-q .me-qt"), min = 99, escono = [];
      [].forEach.call(qs, function (x) { if (!vis(x) || !x.textContent.trim()) return; var f = parseFloat(w.getComputedStyle(x).fontSize); if (f < min) min = f; var q = x.closest(".me-q").getBoundingClientRect(), r = x.getBoundingClientRect(); if (r.height > q.height + 3 || r.width > q.width + 3) escono.push(x.textContent.slice(0, 20)); });
      if (min < 99) { W.__ripFont = W.__ripFont || {}; var kk = w.innerWidth + "x" + w.innerHeight; W.__ripFont[kk] = Math.min(W.__ripFont[kk] || 99, min); if (min < 9) pb.push("SCRITTA DEL MEME PICCOLA " + min.toFixed(1) + "px"); }
      if (escono.length) pb.push("SCRITTA FUORI DAL RIQUADRO «" + escono.slice(0, 2).join(" / ") + "»");
      var im = d.querySelector(".me-img"); if (im && vis(im) && !(im.complete && im.naturalWidth)) pb.push("IMMAGINE NON ARRIVATA");
      var se = d.scrollingElement; if (se && se.scrollHeight > w.innerHeight + 2) pb.push("SCORRE " + se.scrollHeight);
      sch.querySelectorAll("*").forEach(function (e) { if (!vis(e) || e.closest(".me-campo")) return; var cs = w.getComputedStyle(e); if ((cs.overflowY === "auto" || cs.overflowY === "scroll") && e.scrollHeight > e.clientHeight + 4 && e.clientHeight > 30) pb.push("SCORRE-DENTRO " + String(e.className).split(" ")[0]); });
      var tx = (d.body.innerText || "").replace(/\s+/g, " ");
      var num = (tx.match(/(?<![\d.,:])\d{4,}(?![\d.,])/g) || []).filter(function (x) { return !/^(1[0-9]|20)\d\d$/.test(x); });
      if (num.length) pb.push("NUMERI SENZA PUNTO " + num.slice(0, 4).join(","));
      if (pc) { var m = tx.match(/\b[Tt]occa(?! a te| a [A-Z]| ai | agli |re)[^.!?]{0,30}/g); if (m) pb.push("TOCCA SUL COMPUTER «" + m.slice(0, 2).join(" / ") + "»"); }
    } catch (e) { pb.push("(controllo: " + e.message + ")"); }
    return pb.filter(function (x, i, l) { return l.indexOf(x) === i; }).slice(0, 10);
  }

  COPIONE.aggiungi("mrip", { nome: "Ripasso Memata: partita intera con foto e tempi", fai: async function () {
    var o = W.__pfOpz || {}, run = o.nome || "r", amici = o.amici || ["Luca", "Giulia"];
    var misure = o.misure || { Paky: [360, 640] }, fotoDi = (o.foto || Object.keys(misure).filter(function (n) { return n !== "*"; })).slice();
    var imp = Object.assign({ giri: 3, tempo: 75, cambi: 3 }, o.imp || {});
    var ritmo = Object.assign({ scrivi: [25000, 60000], vota: [1500, 5000] }, o.ritmo || {});
    W.__pfLog = W.__pfLog && o.continua ? W.__pfLog : [];
    if (o.memoria) Object.keys(o.memoria).forEach(function (n) { var m = W.BR.mem[n] = W.BR.mem[n] || { l: {}, s: {} }; Object.assign(m.l, o.memoria[n]); });
    W.__ripFasi = []; W.__ripAtt = {}; W.__ripGuai = []; W.__ripNote = []; W.__ripVib = []; W.__ripFlash = []; W.__ripFont = {}; W.__ripMemi = [];
    var HOST = o.host || "Paky", T0 = Date.now(), nf = 0, xFoto = 0, hostNome = HOST, C = null, morto = {}, giocano = [];
    function ts() { return +((Date.now() - T0) / 1000).toFixed(1); }
    function nota(s) { W.__ripNote.push(ts() + " s · " + s); console.log("[pf] " + run + " " + ts() + "s " + s); }
    function V() { return (C && A.vm(C)) || {}; }
    var posX = {};
    function metti(nome) { var m = misure[nome] || misure["*"]; if (!m) return; if (posX[nome] == null) { posX[nome] = xFoto; xFoto += m[0] + 16; } W.misuraTel(nome, m[0], m[1], posX[nome]); }
    function chiDi(nome) { return ((V().players || []).filter(function (p) { return p.nome === nome; }))[0] || null; }
    function nomeDi(id) { var p = ((V().players || []).filter(function (x) { return x.id === id; }))[0]; return p ? p.nome : null; }
    function spia(nome) {
      var w = W.finestra(nome); if (!w || w.__ripSpia) return; w.__ripSpia = 1;
      try { Object.defineProperty(w.navigator, "vibrate", { configurable: true, value: function (p) { var v = V(); W.__ripVib.push({ t: ts(), n: nome, stato: v.stato, giro: v.giro, p: JSON.stringify(p) }); return true; } }); } catch (e) {}
      try {
        var tolti = 0, tm = null, chi = {};
        new w.MutationObserver(function (ms) {
          ms.forEach(function (m) { [].forEach.call(m.removedNodes, function (x) { if (x.nodeType === 1 && x.childElementCount > 0) { var nn = 1 + x.getElementsByTagName("*").length; tolti += nn; var c = (x.className && x.className.baseVal == null ? String(x.className) : x.tagName).split(" ")[0] + "<" + ((m.target.className && String(m.target.className).split(" ")[0]) || m.target.tagName); chi[c] = (chi[c] || 0) + nn; } }); });
          if (!tm) tm = setTimeout(function () { if (tolti > 40) { var v = V(); W.__ripFlash.push({ t: ts(), n: nome, stato: v.stato, k: v.voto ? v.voto.k : null, passo: v.riv ? v.riv.passo : null, nodi: tolti, chi: JSON.stringify(chi) }); } tolti = 0; chi = {}; tm = null; }, 120);
        }).observe(w.document.body, { childList: true, subtree: true });
      } catch (e) {}
    }
    async function apri(nome, opz) {
      // (23 dic 2026) o.ospiti: chi arriva senza profilo passa da «Come ti chiami?» (col nome del suo telefono, così gli aiuti lo trovano)
      var osp = (o.ospiti || []).indexOf(nome) >= 0;
      var w = await W.apriTel(nome, Object.assign({ x: 3000 }, opz || {}, osp ? { profilo: false } : {}));
      metti(nome); spia(nome);
      if (osp) {
        if (!await W.aspetta(function () { return w.document.querySelector(".bp-come .bp-gioca"); }, 12000)) no(nome + ": niente «Come ti chiami?»");
        await W.dorme(600); await foto(nome, "ospite-come-ti-chiami");
        var campo = w.document.querySelector(".bp-come .bp-ing-nome"); campo.value = nome; campo.dispatchEvent(new w.Event("input", { bubbles: true }));
        w.document.querySelector(".bp-come .bp-gioca").click(); await W.dorme(900); await foto(nome, "ospite-dopo-gioca");
      }
      return w;
    }
    function io(nome) { var w = W.finestra(nome), d = w && w.document; return d; }
    function ruoloDi(nome, v) {
      var w = W.finestra(nome); if (!w || morto[nome]) return "fuori";
      var p = chiDi(nome), d = w.document, tx = "";
      if (v.fase === "lobby") return "saletta";
      if (v.fase === "fine") return "fine";
      if (!p || p.via) return "guarda";
      if (v.stato === "ripresa") return "ripresa";
      if (v.stato === "scrivi") { if (p.fatto) return "aspetta"; return campo(w) ? "scrive" : "guarda"; }
      if (v.stato === "vota") {
        try { tx = d.querySelector(".me-scena").innerText; } catch (e) {}
        if (/È il tuo/i.test(tx)) return "autore";
        var vb = [].filter.call(d.querySelectorAll(".me-voto"), function (b) { return vis(b); });
        if (!vb.length) return "guarda";
        if (d.querySelector(".me-voto.scelto")) return "votato";
        if (vb.every(function (b) { return b.disabled || /spento/.test(b.className); })) return "guarda";
        return "vota";
      }
      if (v.stato === "rivela") return v.riv && v.riv.finito ? "avanti" : "rivela";
      return v.stato || "?";
    }
    async function foto(nome, cosa) {
      var w = W.finestra(nome); if (!w || !w.document || morto[nome]) return;
      var v = V(), file = run + "-" + String(++nf).padStart(3, "0") + "-" + nome + "-" + String(cosa).replace(/[^\w-]/g, "");
      var g = guai(w, o.pc); if (g.length) W.__ripGuai.push({ file: file, t: ts(), g: g });
      W.__pfLog.push({ file: file, nome: nome, t: ts(), fase: v.fase, stato: v.stato, giro: v.giro, ruolo: ruoloDi(nome, v), testo: (w.document.body.innerText || "").replace(/\s+/g, " ").slice(0, 400), guai: g });
      try { var gns = [].slice.call(w.document.querySelectorAll(".me-gente .me-gn")); if (gns.length && w.getComputedStyle(w.document.querySelector(".me-gente")).display !== "none") nota("✂️ nomi (" + nome + " " + cosa + "): " + gns.map(function (e) { var rg = w.document.createRange(); rg.selectNodeContents(e); return e.textContent + " " + e.clientWidth + "/" + Math.round(rg.getBoundingClientRect().width) + " " + w.getComputedStyle(e).fontSize + (e.classList.contains("due") ? " due" : ""); }).join(" · ")); } catch (e) {}
      await W.scatta(nome, file);
    }

    // ================= l'avvio =================
    var wP = await apri(HOST, { x: 0, prima: function (w) { w.__MEMATA_IMP = imp; } });
    C = await W.apriStanza(wP, "Memata");
    for (var i = 0; i < amici.length; i++) {
      await apri(amici[i], { hash: "gioco=memata&stanza=" + C });
      var quanti = i + 2;
      if (!await W.aspetta(function () { return (V().players || []).length >= quanti; }, 10000)) no(amici[i] + " non entra");
    }
    giocano = [HOST].concat(amici);
    await W.dorme(1500);
    for (var j = 0; j < fotoDi.length; j++) if (W.finestra(fotoDi[j])) await foto(fotoDi[j], "saletta");
    var tC = Date.now();
    if (!await W.aspetta(function () { return W.clicca(wP, /Comincia/); }, 8000)) no("niente «Comincia»");
    if (!await W.aspetta(function () { return V().fase === "gioco" && V().stato === "scrivi"; }, 20000)) no("la partita non comincia (" + V().fase + ")");
    nota("dal «Comincia» al primo meme: " + ((Date.now() - tC) / 1000).toFixed(1) + " s · " + giocano.length + " giocatori · regole " + JSON.stringify(imp));

    // ================= il cronometro e le attività =================
    var ultF = null, tick = 0;
    function passoDi(v) {
      if (v.fase !== "gioco") return v.fase;
      if (v.stato === "vota") return "vota-" + (v.voto ? v.voto.k : "?");
      if (v.stato === "rivela") return v.riv ? (v.riv.finito ? "avanti" : "rivela-" + v.riv.passo) : "rivela";
      return v.stato;
    }
    var idF = setInterval(function () {
      var v = V(); if (!v.fase) return;
      var f = passoDi(v), key = f + "|" + v.giro + "|" + (v.rip || 0);
      if (key !== ultF) { ultF = key; W.__ripFasi.push({ t: ts(), f: f, giro: v.giro, cat: v.cat, n: (v.players || []).filter(function (p) { return !p.via; }).length, resta: v.resta }); }
      // ⚠️ spoiler: chi ha scritto il meme che si vota, nella foto per tutti
      if (v.stato === "vota" && v.voto && /"id"|"nome"|autore/.test(JSON.stringify(v.voto)) && W.__ripNote.join().indexOf("SPOILER autore") < 0) nota("⚠️ SPOILER autore nella foto del voto");
      if (v.stato === "scrivi" && /"rec"|"testi"/.test(JSON.stringify(v)) && W.__ripNote.join().indexOf("SPOILER testi") < 0) nota("⚠️ SPOILER testi nella foto mentre si scrive");
      if (++tick % 2) return;
      giocano.concat(fotoDi).filter(function (n, i, l) { return l.indexOf(n) === i; }).forEach(function (n) {
        var w = W.finestra(n); if (!w || !w.document || morto[n]) return;
        var s = ruoloDi(n, v), a = W.__ripAtt[n] = W.__ripAtt[n] || {};
        a[s] = (a[s] || 0) + 1;
      });
    }, 125);

    // ================= le foto a ogni cambio di schermata =================
    var fk = {}, fFatte = {};
    function chiaveFoto(n, idx) {
      var v = V(), w = W.finestra(n), x = "";
      try { if (w.document.querySelector(".conferma-sfondo")) x += "domanda"; if (w.document.documentElement.classList.contains("tastiera") || w.document.querySelector(".me-scena.scrive")) x += "tastiera"; } catch (e) {}
      var r = ruoloDi(n, v), p = passoDi(v);
      if (/^vota-/.test(p)) p = +p.slice(5) < 1 ? p : "vota";          // (si fotografa solo il primo meme votato e poi uno qualunque)
      if (/^rivela-/.test(p) && idx > 0) p = "rivela";                  // (la rivelazione passo per passo solo sul primo telefono)
      return [p, r, v.giro === v.giri ? "ultimo" : "", x].join("|");
    }
    async function fotoCambi() {
      for (var i = 0; i < fotoDi.length; i++) {
        var n = fotoDi[i]; if (!W.finestra(n) || morto[n]) continue;
        var k = chiaveFoto(n, i), s = fk[n];
        if (!s || s.k !== k) { fk[n] = { k: k, da: Date.now() }; continue; }
        if (fFatte[n + "#" + k]) continue;
        if (Date.now() - s.da < 450) continue;
        fFatte[n + "#" + k] = 1;
        await foto(n, k.split("|").filter(Boolean).join("-"));
      }
    }

    // ================= chi gioca: scrive e vota dal suo telefono =================
    var piano = {}, quanteParole = 0;
    function testiPer(nome, n, giro) {
      var lungo = o.lunghi && (nome.length >= 12 || (giocano.indexOf(nome) % 2 === 1));
      var out = [];
      for (var k = 0; k < n; k++) out.push(lungo ? LUNGHI[(giro + k + nome.length) % LUNGHI.length].slice(0, 88) : CORTI[(giro * 3 + k + nome.length) % CORTI.length]);
      return out;
    }
    async function scriviDa(nome, giro) {
      var w = W.finestra(nome); if (!w || !campo(w)) return false;
      // «🔄 Cambia meme» (una volta, chi è nella lista, nel round 1)
      if (o.cambia && o.cambia.indexOf(nome) >= 0 && giro === 1 && !piano["c" + nome]) {
        piano["c" + nome] = 1; var cb = w.document.querySelector(".me-cambia");
        if (cb && vis(cb) && !cb.disabled) { var im0 = (w.document.querySelector(".me-img") || {}).src; tocca(w, cb); var okC = await W.aspetta(function () { var im = w.document.querySelector(".me-img"); return im && im.src !== im0; }, 6000); nota(nome + " tocca «🔄 Cambia meme»: " + (okC ? "meme nuovo" : "⚠️ stesso meme")); await W.dorme(1500); }
      }
      var chips = [].filter.call(w.document.querySelectorAll(".me-chip"), vis), n = Math.max(1, chips.length);
      var testi = testiPer(nome, n, giro);
      for (var k = 0; k < n; k++) {
        if (n > 1) { var ch = w.document.querySelectorAll(".me-chip")[k]; if (ch) tocca(w, ch); await W.dorme(150); }
        var c = campo(w); if (!c) break;
        c.value = testi[k]; c.dispatchEvent(new w.Event("input", { bubbles: true })); quanteParole++;
        await W.dorme(250);
      }
      var bi = bottone(w, /Invia/); if (bi) tocca(w, bi);
      var ok = await W.aspetta(function () { var p = chiDi(nome); return p && p.fatto; }, 3000);
      if (!ok) { var f = w.document.querySelector(".me-primario"); if (f && vis(f)) tocca(w, f); ok = await W.aspetta(function () { var p = chiDi(nome); return p && p.fatto; }, 3000); }
      if (!ok) nota("⚠️ " + nome + " ha scritto ma «Invia» non consegna (" + ((w.document.querySelector(".me-primario") || {}).textContent || "") + ")");
      return ok;
    }

    // ================= il pilota =================
    var speciali = {}, fino = Date.now() + (o.ms || 1500000), quando = {}, chiaveGiro = "", chiaveVoto = "", votoQuando = {};
    function momento(s, v) { return s && v.giro >= s.giro && (!s.quando || s.quando === (v.stato === "rivela" ? "rivela" : v.stato)); }
    while (Date.now() < fino) {
      await fotoCambi();
      var v = V();
      if (v.fase === "fine") break;
      if (v.fase !== "gioco") { await W.dorme(200); continue; }
      // ---- i momenti speciali ----
      if (o.tardi && !speciali.tardi && momento(o.tardi, v)) {
        speciali.tardi = 1; var nT = o.tardi.nome; nota(nT + " arriva a partita cominciata (round " + v.giro + ", " + v.stato + ")");
        var tT = Date.now(); await apri(nT, { hash: "gioco=memata&stanza=" + C }); if (fotoDi.indexOf(nT) < 0) fotoDi.push(nT);
        await W.aspetta(function () { var w = W.finestra(nT); return w && w.document.querySelector(".me-scena"); }, 15000);
        nota(nT + " vede la partita dopo " + ((Date.now() - tT) / 1000).toFixed(1) + " s («" + ((W.finestra(nT).document.querySelector(".me-scena") || {}).innerText || "").replace(/\s+/g, " ").slice(0, 120) + "»)");
        await W.dorme(1200); await foto(nT, "arriva-tardi"); await W.dorme(2500); await foto(nT, "arriva-tardi-4s");
        var nTv = nT; (async function () { if (await W.aspetta(function () { return chiDi(nTv) && !chiDi(nTv).via; }, 400000)) { giocano.push(nTv); nota(nTv + " entra in gioco al round " + V().giro + " (" + ts() + " s)"); } })();
        continue;
      }
      if (o.ricarica && !speciali.ricarica && momento(o.ricarica, v)) {
        speciali.ricarica = 1; var nr = o.ricarica.nome, tR = Date.now(); nota(nr + " ricarica la pagina (round " + v.giro + ", " + v.stato + ")");
        var testoPrima = (campo(W.finestra(nr)) || {}).value || "";
        await W.ricarica(nr, {}); metti(nr); W.finestra(nr).__ripSpia = 0; spia(nr);
        var okR = await W.aspetta(function () { var w = W.finestra(nr); return w && w.document.querySelector(".me-scena") && w.document.querySelector(".me-titolo") && w.document.querySelector(".me-titolo").textContent.trim(); }, 25000);
        nota(nr + (okR ? " torna nella partita dopo " + ((Date.now() - tR) / 1000).toFixed(1) + " s" : " NON torna in 25 s") + (testoPrima ? " · testo prima «" + testoPrima.slice(0, 30) + "» dopo «" + ((campo(W.finestra(nr)) || {}).value || "").slice(0, 30) + "»" : ""));
        await W.dorme(500); await foto(nr, "dopo-ricarica"); await W.dorme(2500); await foto(nr, "dopo-ricarica-3s");
        continue;
      }
      if (o.esce && !speciali.esce && momento(o.esce, v)) {
        speciali.esce = 1; var ne = o.esce.nome, we = W.finestra(ne); nota(ne + " esce dalla partita col ‹ (round " + v.giro + ", " + v.stato + ")");
        var bx = we.document.querySelector("[aria-label='Esci']"); if (bx) bx.click(); else nota("niente ‹ (aria-label Esci)");
        await W.dorme(900); await foto(ne, "esce-domanda");
        nota("la domanda: «" + ((we.document.querySelector(".conferma-sfondo") || {}).innerText || "nessuna").replace(/\s+/g, " ").slice(0, 120) + "»");
        await W.dorme(1500); await foto(ne, "esce-fuori");
        morto[ne] = 1; var neV = ne, via = o.esce.via || 15000;
        (async function () {
          await W.dorme(via); var tE = Date.now(); morto[neV] = 0; await apri(neV, { hash: "gioco=memata&stanza=" + C });
          var okE = await W.aspetta(function () { var w = W.finestra(neV); return w && w.document.querySelector(".me-scena"); }, 25000);
          await W.dorme(1500); await foto(neV, "rientra");
          nota(neV + (okE ? " rientra dal link dopo " + ((Date.now() - tE) / 1000).toFixed(1) + " s" : " NON rientra in 25 s") + " · round " + V().giro + " " + V().stato + " · " + (chiDi(neV) ? (chiDi(neV).via ? "via" : "in gioco") : "guarda/prossimo"));
        })();
        continue;
      }
      if (o.cambiaHost && !speciali.cambia && momento(o.cambiaHost, v)) {
        speciali.cambia = 1; var vecchio = V(), tH = Date.now(); nota(HOST + " (chi tiene la partita) sparisce: telefono spento (round " + v.giro + ", " + v.stato + ")");
        W.congela(HOST); W.spegni(HOST); morto[HOST] = 1; giocano = giocano.filter(function (n) { return n !== HOST; });
        var nuovo = await W.aspetta(function () { var x = V(); return x.tiene && x.tiene !== vecchio.tiene && x.fase ? nomeDi(x.tiene) : null; }, 60000);
        if (!nuovo) no("nessuno prende la partita dopo 60 s");
        hostNome = nuovo; nota("la partita la tiene " + nuovo + " dopo " + ((Date.now() - tH) / 1000).toFixed(1) + " s");
        await W.dorme(1500); var vis2 = fotoDi.filter(function (n) { return n !== HOST; }); for (var q = 0; q < vis2.length; q++) await foto(vis2[q], "dopo-cambio-host");
        continue;
      }
      // ---- chi deve fare cosa ----
      try {
        if (v.stato === "scrivi") {
          var kg = v.partita + "|" + v.giro; if (kg !== chiaveGiro) { chiaveGiro = kg; quando = {}; W.__ripMemi.push({ giro: v.giro, cat: v.cat, t: ts() }); }
          for (var a = 0; a < giocano.length; a++) {
            var n = giocano[a]; if (morto[n] || quando[n] === -1) continue;
            if (o.fermo && o.fermo.nome === n && (!o.fermo.giri || o.fermo.giri.indexOf(v.giro) >= 0)) continue;
            var p = chiDi(n); if (!p || p.via || p.fatto) continue;
            if (!campo(W.finestra(n))) continue;
            if (quando[n] == null) quando[n] = Date.now() + rnd(ritmo.scrivi[0], ritmo.scrivi[1]);
            if (Date.now() >= quando[n]) { quando[n] = -1; await scriviDa(n, v.giro); }
          }
        } else if (v.stato === "vota" && v.voto) {
          var kv = v.partita + "|" + v.giro + "|" + v.voto.k; if (kv !== chiaveVoto) { chiaveVoto = kv; votoQuando = {}; }
          for (var b = 0; b < giocano.length; b++) {
            var nv = giocano[b]; if (morto[nv] || votoQuando[nv] === -1) continue;
            if (o.fermo && o.fermo.nome === nv && (!o.fermo.giri || o.fermo.giri.indexOf(v.giro) >= 0)) continue;
            if (votoQuando[nv] == null) votoQuando[nv] = Date.now() + rnd(ritmo.vota[0], ritmo.vota[1]);
            if (Date.now() < votoQuando[nv]) continue;
            var wv = W.finestra(nv); if (!wv) continue;
            var bt = [].filter.call(wv.document.querySelectorAll(".me-voto"), function (x) { return vis(x) && !x.disabled && !/spento/.test(x.className); });
            if (!bt.length) { votoQuando[nv] = -1; continue; }
            var sc = (b + v.voto.k + v.giro) % 4; tocca(wv, bt[sc === 0 ? 2 : sc === 1 ? 1 : 0] || bt[0]); votoQuando[nv] = -1;
          }
        }
      } catch (e) { nota("pilota: " + e.message); }
      await W.dorme(150);
    }
    var fineT = ts();
    await W.dorme(1500);
    for (var z = 0; z < fotoDi.length; z++) await foto(fotoDi[z], "fine");
    await W.dorme(4000);
    // 📥 quanto ci mette «Salva tutti» a essere pronto (le foto di tutti i meme) su chi è nelle foto
    var tS = Date.now(), okS = await W.aspetta(function () { return fotoDi.every(function (n) { var w = W.finestra(n), b = w && w.document.querySelector("button.me-salva"); return !b || /Salva tutti|Pronti/.test(b.textContent); }); }, 30000);
    nota("📥 Salva tutti pronto " + (okS ? "dopo " + ((Date.now() - tS) / 1000 + 5.5).toFixed(1) + " s dalla fine" : "NON pronto in 35 s") + " · meme della partita " + ((V().tutti || []).length));
    // 👥 la riga «Avete giocato con» del cuore: c'è? (piena = ha persone da proporre; nascosta = non ci stava)
    for (z = 0; z < fotoDi.length; z++) { try { var wr = W.finestra(fotoDi[z]), rb = wr && wr.document.querySelector(".ft-rec"), H0 = wr.innerHeight;
      var info = rb ? ("piena " + !!rb._pieno + ", " + (rb.hidden ? "NASCOSTA" : "si vede")) : "manca";
      if (rb && rb._pieno && rb.hidden) { rb.hidden = false; var sc = wr.document.documentElement.scrollHeight, alti = [].slice.call(wr.document.querySelectorAll(".schermata *")).filter(function (e) { var o = wr.getComputedStyle(e).overflowY; return (o === "auto" || o === "scroll") && e.scrollHeight > e.clientHeight + 1; }).map(function (e) { return (e.className || e.tagName) + " " + e.scrollHeight + ">" + e.clientHeight; }); info += " · con la riga: pagina " + sc + "/" + H0 + ", fondo " + Math.round(rb.parentNode.getBoundingClientRect().bottom) + ", scorrono: " + (alti.join(" | ") || "nessuno"); rb.hidden = true; }
      nota("👥 riga Avete giocato con (" + fotoDi[z] + "): " + info); } catch (e) { nota("👥 riga: errore " + e.message); } }
    for (z = 0; z < fotoDi.length; z++) await foto(fotoDi[z], "fine-dopo");
    // 🔍 il meme della serata a tutto schermo (sul primo telefono delle foto)
    try { var w0 = W.finestra(fotoDi[0]), mz = w0 && w0.document.querySelector(".me-serata .me-meme"); if (mz) { mz.click(); await W.dorme(1200); await foto(fotoDi[0], "fine-grande"); var x0 = w0.document.querySelector(".me-grande-x"); if (x0) x0.click(); } } catch (e) {}
    clearInterval(idF);
    var vf = V(), viste = {};
    giocano.concat(fotoDi).forEach(function (n) { try { viste[n] = JSON.parse(((W.BR.mem[n] || {}).l || {})["sg-memata-uscite"] || "[]").length; } catch (e) {} });
    W.__pfLog.push({ run: run, fasi: W.__ripFasi, att: W.__ripAtt, guai: W.__ripGuai, note: W.__ripNote, vib: W.__ripVib, flash: W.__ripFlash, font: W.__ripFont, memi: W.__ripMemi, viste: viste, totale: fineT, classifica: vf.classifica, serata: vf.serata ? { nome: vf.serata.nome, pt: vf.serata.pt, rec: vf.serata.rec && vf.serata.rec[0] } : null, errori: W.erroriTel() });
    if (vf.fase !== "fine") no("la partita non arriva alla fine (fase " + vf.fase + ")");
    return nf + " foto · " + fineT + " s · " + JSON.stringify((vf.classifica || []).map(function (r) { return r.nome.slice(0, 6) + ":" + r.punti; })) + " · " + (W.erroriTel().length ? "ERRORI: " + W.erroriTel().slice(0, 4).join(" / ") : "nessun errore");
  } });
})();

// ◀ il tasto «indietro» (cuore.indietro.azione()) e il ‹ in Memata: mentre si scrive (col campo aperto), mentre si vota, alla rivelazione
(function () {
  var W = window, A = COPIONE.aiuti;
  function I(w) { return w.SGCuore && w.SGCuore.indietro; }
  function fin(w) { var f = w.document.querySelector(".conferma-sfondo"); return f ? f.innerText.replace(/\s+/g, " ").trim() : ""; }
  function dentro(w) { return !!w.document.querySelector(".me-scena"); }
  async function indietro(w, nome, etich, out) {
    var a = null; try { a = I(w).azione(); } catch (e) {}
    if (!a) { out.push(etich + ": «indietro» non ha niente da fare (uscirebbe dall'app!) · nel gioco " + dentro(w)); return; }
    a(); await W.dorme(900); await W.scatta(nome, "ind-" + etich);
    out.push(etich + ": " + (fin(w) ? "domanda «" + fin(w).slice(0, 90) + "»" : "nessuna domanda") + " · campo col cursore " + (w.document.activeElement && /me-campo/.test(w.document.activeElement.className)) + " · nel gioco " + dentro(w));
    var r = [].find.call(w.document.querySelectorAll(".conferma-sfondo button"), function (b) { return /Resta|Annulla|No\b|Continua/.test(b.textContent); }); if (r) { r.click(); await W.dorme(500); }
  }
  COPIONE.aggiungi("mind", { nome: "Ripasso Memata: il tasto indietro e il ‹", fai: async function () {
    clearInterval(W.__autoConferma); W.__autoConferma = null;
    var out = [];
    var P = await W.apriTel("Paky", { x: 0, prima: function (w) { w.__MEMATA_IMP = { giri: 3, tempo: 45, cambi: 3 }; } }); W.misuraTel("Paky", 360, 640, 0);
    var C = await W.apriStanza(P, "Memata"), nomi = ["Giulia", "Luca"];
    for (var i = 0; i < nomi.length; i++) await W.apriTel(nomi[i], { hash: "gioco=memata&stanza=" + C, x: 3000 });
    W.misuraTel("Giulia", 360, 640, 380);
    await W.aspetta(function () { return ((A.vm(C) || {}).players || []).length >= 3; }, 15000);
    W.clicca(P, /Comincia/);
    var G = W.finestra("Giulia");
    await W.aspetta(function () { var c = G.document.querySelector(".me-campo"); return c && c.offsetParent; }, 20000); await W.dorme(3000);
    var c = G.document.querySelector(".me-campo"); c.focus(); c.value = "prova"; c.dispatchEvent(new G.Event("input", { bubbles: true })); await W.dorme(600);
    await W.scatta("Giulia", "ind-0-scrive");
    await indietro(G, "Giulia", "1-scrive-campo-aperto", out);
    await indietro(G, "Giulia", "2-scrive", out);
    await indietro(P, "Paky", "3-host-scrive", out);
    // tutti consegnano: si vota
    for (var k = 0; k < 3; k++) await W.MM.scrivi(W.finestra(["Paky", "Giulia", "Luca"][k]), null, true);
    await W.aspetta(function () { return (A.vm(C) || {}).stato === "vota"; }, 15000); await W.dorme(1200);
    await indietro(G, "Giulia", "4-vota", out);
    var bx = G.document.querySelector("[aria-label='Esci']"); out.push("il ‹ di Giulia: " + (bx ? "«" + bx.textContent + "»" : "non trovato"));
    if (bx) { bx.click(); await W.dorme(900); await W.scatta("Giulia", "ind-5-freccia"); out.push("dopo il ‹: " + (fin(G) ? "domanda «" + fin(G).slice(0, 90) + "»" : "nessuna domanda") + " · nel gioco " + dentro(G)); var r = [].find.call(G.document.querySelectorAll(".conferma-sfondo button"), function (b) { return /Resta|Annulla|No\b|Continua/.test(b.textContent); }); if (r) { r.click(); await W.dorme(500); } }
    var bxP = P.document.querySelector("[aria-label='Esci']"); if (bxP) { bxP.click(); await W.dorme(900); await W.scatta("Paky", "ind-6-freccia-host"); out.push("il ‹ dell'host: " + (fin(P) ? "domanda «" + fin(P).slice(0, 90) + "»" : "nessuna domanda")); }
    W.__autoConferma = setInterval(function () { document.querySelectorAll("iframe").forEach(function (fr) { try { var b = fr.contentWindow.document.querySelector(".conferma-sfondo .btn-rosso:not([disabled])"); if (b) b.click(); } catch (e) {} }); }, 100);
    return out.join(" | ");
  } });
})();

// 👥 niente meme ripetuti quando cambia chi ospita: partita 1 la ospita Paky (con Giulia, Sara); partita 2 la ospita Luca (mai visto
// niente) con Paky, Dina. Quanti dei meme della partita 1 tornano nella 2?
COPIONE.aggiungi("mviste", { nome: "Ripasso Memata: i meme visti da chi entra non tornano", fai: async function () {
  var W = window, base = W.__pfOpz || {}, ms = { "*": [360, 640] }, rit = { scrivi: [1500, 3000], vota: [300, 900] }, imp = { giri: 3, tempo: 45, cambi: 3 };
  W.__pfOpz = Object.assign({}, base, { nome: "v1", host: "Paky", amici: ["Giulia", "Sara"], misure: ms, foto: [], ritmo: rit, imp: imp });
  await COPIONE.prova("mrip");
  var memP = ((W.BR.mem.Paky || {}).l || {})["sg-memata-uscite"] || "[]", vistiP = JSON.parse(memP);
  ["Paky", "Giulia", "Sara"].forEach(function (n) { try { W.spegni(n); } catch (e) {} });
  await W.dorme(1500);
  var giri2 = [];
  W.__pfOpz = Object.assign({}, base, { nome: "v2", host: "Luca", amici: ["Paky", "Dina"], misure: ms, foto: [], ritmo: rit, imp: { giri: 5, tempo: 45, cambi: 3 }, continua: true, memoria: { Paky: { "sg-memata-uscite": memP } } });
  await COPIONE.prova("mrip");
  var visti2 = JSON.parse(((W.BR.mem.Luca || {}).l || {})["sg-memata-uscite"] || "[]");
  var rip = visti2.filter(function (id) { return vistiP.indexOf(id) >= 0; });
  return "partita 1 (ospita Paky): Paky ha visto " + vistiP.length + " meme · partita 2 (ospita Luca, 5 round, entra Paky): usciti " + visti2.length + " · GIÀ VISTI DA PAKY " + rip.length + (rip.length ? " (" + rip.join(", ") + ")" : "");
} });

// tante partite in un Edge solo: W.__pfOpz.serie = [opzioni di mrip, ...]; quali = ["mind", "mviste"]
COPIONE.aggiungi("mserie", { nome: "Ripasso Memata: più prove di fila", fai: async function () {
  var W = window, base = W.__pfOpz || {}, out = [];
  var lista = (base.serie || []).map(function (s) { return { sc: s.scenario || "mrip", o: s }; });
  for (var i = 0; i < lista.length; i++) {
    try { Object.keys(W.BR.tel).forEach(function (n) { try { W.spegni(n); } catch (e) {} }); } catch (e) {}
    await W.dorme(1500);
    W.__pfOpz = Object.assign({}, lista[i].o, { continua: i > 0 });
    try { out.push(lista[i].sc + "/" + (lista[i].o.nome || "") + ": " + await COPIONE.prova(lista[i].sc)); } catch (e) { out.push(lista[i].sc + " NO " + e.message); }
    console.log("[pf] " + out[out.length - 1]);
  }
  W.__pfOpz = base;
  return out.join(" ||| ");
} });

// ✋ chi arriva tardi: cosa vede, round per round (in o5 Bartolomeo è finito sulla home e non ha mai giocato)
// W.__pfOpz = { quando: "scrivi"|"vota"|"rivela", giri, foto: true }
COPIONE.aggiungi("mtardi", { nome: "Ripasso Memata: chi arriva tardi, schermo per schermo", fai: async function () {
  var W = window, A = COPIONE.aiuti, o = W.__pfOpz || {}, out = [], T0 = Date.now(), quando = o.quando || "scrivi";
  function ts() { return ((Date.now() - T0) / 1000).toFixed(1); }
  var P = await W.apriTel("Paky", { x: 0, prima: function (w) { w.__MEMATA_IMP = { giri: o.giri || 3, tempo: 45, cambi: 3 }; } }); W.misuraTel("Paky", 360, 640, 0);
  var C = await W.apriStanza(P, "Memata"), nomi = ["Paky", "Giulia", "Luca"];
  for (var i = 1; i < 3; i++) await W.apriTel(nomi[i], { hash: "gioco=memata&stanza=" + C, x: 3000 });
  await W.aspetta(function () { return ((A.vm(C) || {}).players || []).length >= 3; }, 15000);
  W.clicca(P, /Comincia/);
  await W.aspetta(function () { return (A.vm(C) || {}).stato === quando; }, 90000);
  if (quando === "scrivi") await W.dorme(3000);
  out.push(ts() + " Bartolomeo arriva (" + quando + ")");
  var B = await W.apriTel("Bartolomeo", { hash: "gioco=memata&stanza=" + C, x: 380 }); W.misuraTel("Bartolomeo", 360, 640, 380);
  var ult = "", nf = 0, fatti = {}, fino = Date.now() + 400000;
  while (Date.now() < fino) {
    var v = A.vm(C) || {}; B = W.finestra("Bartolomeo");
    var d = B && B.document, sc = d && d.querySelector(".me-scena"), tx = d ? ((sc || d.body).innerText || "").replace(/\s+/g, " ").slice(0, 110) : "(niente)";
    var k = (sc ? "gioco" : d && d.querySelector(".home, #home, .tessere, .giochi") ? "HOME" : "altro") + " | " + v.stato + " r" + v.giro + " | " + tx.slice(0, 60);
    if (k !== ult) { ult = k; out.push(ts() + " " + k + " · hash " + (B ? B.location.hash.slice(0, 50) : "") + " · in partita: " + JSON.stringify(((v.players || []).filter(function (p) { return p.nome === "Bartolomeo"; })[0] || {}).via) + " prossimi " + JSON.stringify((v.prossimi || []).map(function (x) { return x.nome; }))); if (o.foto) await W.scatta("Bartolomeo", "t" + String(++nf).padStart(2, "0")); }
    if (v.fase === "fine") break;
    // gli altri giocano svelti; Bartolomeo scrive se ha il campo
    if (v.stato === "scrivi") for (var j = 0; j < 4; j++) { var n = ["Paky", "Giulia", "Luca", "Bartolomeo"][j], w = W.finestra(n), c = w && w.document.querySelector(".me-campo"); var p = (v.players || []).filter(function (x) { return x.nome === n; })[0]; if (c && c.offsetParent && p && !p.fatto && !fatti[v.giro + n]) { fatti[v.giro + n] = 1; await W.MM.scrivi(w, null, true); } }
    if (v.stato === "vota" && v.voto) ["Paky", "Giulia", "Luca", "Bartolomeo"].forEach(function (n) { W.MM.vota(W.finestra(n), 2); });
    await W.dorme(300);
  }
  out.push("classifica " + JSON.stringify((A.vm(C).classifica || []).map(function (r) { return r.nome + ":" + r.punti; })) + " · errori " + W.erroriTel().join(" / "));
  console.log("[pf] " + out.join("\n[pf] "));
  return out.join(" || ");
} });

// ✋+‹ come in o5: Bartolomeo arriva al round 1; quando parte il round 2 Luca esce col ‹. Il clic automatico sulle conferme
// del copione si spegne (opz.auto=false) per vedere se Bartolomeo riceve una domanda sua.
COPIONE.aggiungi("mtardi2", { nome: "Ripasso Memata: chi arriva tardi mentre un altro esce", fai: async function () {
  var W = window, A = COPIONE.aiuti, o = W.__pfOpz || {}, out = [], T0 = Date.now();
  function ts() { return ((Date.now() - T0) / 1000).toFixed(1); }
  if (o.auto === false) { clearInterval(W.__autoConferma); W.__autoConferma = null; }
  var P = await W.apriTel("Paky", { x: 0, prima: function (w) { w.__MEMATA_IMP = { giri: 3, tempo: 45, cambi: 3 }; } });
  var C = await W.apriStanza(P, "Memata"), nomi = ["Paky", "Giulia", "Luca", "Sara"];
  for (var i = 1; i < 4; i++) await W.apriTel(nomi[i], { hash: "gioco=memata&stanza=" + C, x: 3000 });
  await W.aspetta(function () { return ((A.vm(C) || {}).players || []).length >= 4; }, 15000);
  W.clicca(P, /Comincia/);
  await W.aspetta(function () { return (A.vm(C) || {}).stato === "scrivi"; }, 30000); await W.dorme(2000);
  await W.apriTel("Bartolomeo", { hash: "gioco=memata&stanza=" + C, x: 380 }); W.misuraTel("Bartolomeo", 360, 640, 380);
  out.push(ts() + " Bartolomeo arriva");
  // (D13) la spia: quando il telefono di Bartolomeo riceve un «indietro» (popstate) e quanto è lunga la cronologia condivisa dei telefoni finti
  (function () { var B0 = W.finestra("Bartolomeo"); B0.addEventListener("popstate", function () { out.push(ts() + " POPSTATE su Bartolomeo (nessuno ha toccato il suo telefono) · cronologia " + B0.history.length); }); var L0 = W.finestra("Luca"); L0.addEventListener("popstate", function () { out.push(ts() + " popstate su Luca"); }); })();
  var ult = "", fatti = {}, uscito = false, fino = Date.now() + 300000, nf = 0;
  while (Date.now() < fino) {
    var v = A.vm(C) || {}, B = W.finestra("Bartolomeo"), d = B && B.document;
    var dom = d && d.querySelector(".conferma-sfondo"), sc = d && d.querySelector(".me-scena");
    var k = (sc ? "gioco" : "NON-GIOCO") + " | " + v.stato + " r" + v.giro + (dom ? " | DOMANDA «" + dom.innerText.replace(/\s+/g, " ").slice(0, 80) + "»" : "") + " | " + (d ? ((sc || d.body).innerText || "").replace(/\s+/g, " ").slice(0, 50) : "");
    if (k.replace(/⏱ \d+/, "") !== ult) { ult = k.replace(/⏱ \d+/, ""); out.push(ts() + " " + k); if (o.foto) await W.scatta("Bartolomeo", "t2-" + String(++nf).padStart(2, "0")); }
    if (v.fase === "fine") break;
    if (!uscito && v.giro === 2 && v.stato === "scrivi") {
      uscito = true; var L = W.finestra("Luca"), bx = L.document.querySelector("[aria-label='Esci']"); bx.click(); await W.dorme(400);
      var ok = [].find.call(L.document.querySelectorAll(".conferma-sfondo button"), function (b) { return /Esci/.test(b.textContent); }); if (ok) ok.click();
      out.push(ts() + " Luca esce col ‹ (" + (ok ? "conferma" : "senza domanda") + ")"); nomi = nomi.filter(function (n) { return n !== "Luca"; });
    }
    if (v.stato === "scrivi") nomi.concat(["Bartolomeo"]).forEach(function (n) { var w = W.finestra(n), c = w && w.document.querySelector(".me-campo"), p = (v.players || []).filter(function (x) { return x.nome === n; })[0]; if (c && c.offsetParent && p && !p.fatto && !fatti[v.giro + n]) { fatti[v.giro + n] = 1; W.MM.scrivi(w, null, true); } });
    if (v.stato === "vota" && v.voto) nomi.concat(["Bartolomeo"]).forEach(function (n) { W.MM.vota(W.finestra(n), 2); });
    await W.dorme(250);
  }
  out.push("classifica " + JSON.stringify((A.vm(C).classifica || []).map(function (r) { return r.nome + ":" + r.punti; })));
  console.log("[pf] " + out.join("\n[pf] "));
  return out.join(" || ");
} });
