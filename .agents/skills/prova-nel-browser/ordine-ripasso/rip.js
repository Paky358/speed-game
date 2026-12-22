// RIPASSO di 🕵️ Parole in Codice (16 dic 2026, chat del ripasso avviata dal Cervello). NON cambia il gioco.
// Una partita intera online giocata da sola, con:
//  - foto di ogni telefono scelto a ogni cambio di schermata (W.scatta, da foto.js), più i momenti speciali;
//  - W.__ripFasi: il cronometro dei passi (indizio / indovina / suspense / attese / fine) visto da chi tiene la partita;
//  - W.__ripAtt: cosa fa ognuno ogni 250 ms (scrive = capo che deve dare l'indizio, indovina = tocca a lui girare, guarda);
//  - W.__ripGuai: tagli, cose fuori, scorrimento, parole delle carte piccole o schiacciate, «Tocca» sul computer;
//  - W.__ripVib, W.__ripFlash (lampeggi), W.__ripNote (ricariche, uscite, cambio di chi tiene la partita, spoiler).
// Il capo dà l'indizio DAL SUO TELEFONO (tocca le sue parole, scrive, «Invia»); chi indovina tocca la carta e «👆 Gira».
// W.__pfOpz = { nome, amici:[...], sq:{nome:squadra}, capi:[...], nsq, imp:{regole}, misure:{nome:[L,A]|"*"}, foto:[nomi],
//   tardi:{nome, turno}, ricarica:{nome, turno}, esce:{nome, turno, via}, cambiaHost:{turno}, fermo:{turno, ms} (il capo non
//   dà l'indizio: quanto resta ferma la partita), pc:true, ritmo:{capo:[min,max], ind:[min,max]}, mie:{nome:[parole]} }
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
  var INDIZI = ["QUOKKA", "ZEFIRO", "GNOMO", "YETI", "FIORDO", "WAFER", "OBLO", "JAZZ", "ZUAVO", "KIWI", "PUFFO", "VICHINGO", "BRADIPO", "KOALA", "SAMBA", "TANGO", "IGLOO", "LAMA", "OKAPI", "RAGU", "POLKA", "MAMBO", "GOLEM", "SFINGE", "TOTEM", "ZAINO"];
  function vis(e) { if (!e || !e.getClientRects().length) return false; var r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; var w = e.ownerDocument.defaultView, cs = w.getComputedStyle(e); return cs.visibility !== "hidden" && +cs.opacity > 0.05; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function carte(w) { return w ? w.document.querySelectorAll(".or-tab .or-carta") : []; }
  function chiaveDa(w) { return [].map.call(carte(w), function (b) { var m = / c(\d|n|x)(\s|$)/.exec(" " + b.className + " "); return m ? (/\d/.test(m[1]) ? +m[1] : m[1]) : null; }); }
  function bottone(w, re, sel) { return w && [].filter.call(w.document.querySelectorAll(sel || "button"), function (b) { return re.test(b.textContent) && vis(b) && !b.disabled; })[0] || null; }

  // ---- i guai di uno schermo ----
  function guai(w, pc) {
    var d = w.document, pb = [];
    try {
      var sch = d.querySelector(".schermata") || d.body;
      sch.querySelectorAll("*").forEach(function (e) {
        if (!vis(e) || e.childElementCount || !e.textContent.trim()) return;
        if (e.closest(".or-log") || e.closest(".or-chat")) return;   // (la chat scorre apposta)
        var r = e.getBoundingClientRect(), cs = w.getComputedStyle(e), nm = String(e.className || e.tagName).split(" ")[0];
        if (r.right > w.innerWidth + 1 || r.left < -1 || r.bottom > w.innerHeight + 1 || r.top < -1) pb.push("FUORI " + nm + "«" + e.textContent.trim().slice(0, 18) + "»");
        else if (e.scrollWidth > e.clientWidth + 2 && /hidden|clip|ellipsis/.test(cs.overflow + cs.overflowX + cs.textOverflow)) pb.push("TAGLIATO " + nm + "«" + e.textContent.trim().slice(0, 18) + "»");
      });
      // le parole delle carte: più larghe della carta (escono), piccole (sotto 11 px) o schiacciate (scaleX)
      var cs0 = carte(w);
      if (cs0.length) {
        var min = 99, schiac = [], fuori = [];
        [].forEach.call(cs0, function (b) {
          var x = b.querySelector(".or-w"); if (!x) return;
          var f = parseFloat(w.getComputedStyle(x).fontSize); if (f < min) min = f;
          if (/scaleX/.test(x.style.transform)) schiac.push(x.textContent);
          var rb = b.getBoundingClientRect(), rx = x.getBoundingClientRect();
          if (!/scaleX/.test(x.style.transform) && (rx.width > rb.width + 1)) fuori.push(x.textContent);
        });
        if (min < 11) pb.push("PAROLE PICCOLE " + min.toFixed(1) + "px");
        if (schiac.length) pb.push("PAROLE SCHIACCIATE " + schiac.slice(0, 3).join(","));
        if (fuori.length) pb.push("PAROLA FUORI DALLA CARTA " + fuori.slice(0, 3).join(","));
        var r0 = cs0[0].getBoundingClientRect(); W.__ripCarta = W.__ripCarta || {}; W.__ripCarta[w.innerWidth + "x" + w.innerHeight] = { L: Math.round(r0.width), A: Math.round(r0.height), font: +min.toFixed(1) };
      }
      var se = d.scrollingElement; if (se && se.scrollHeight > w.innerHeight + 2) pb.push("SCORRE " + se.scrollHeight);
      sch.querySelectorAll("*").forEach(function (e) { if (!vis(e) || e.closest(".or-log")) return; var cs = w.getComputedStyle(e); if ((cs.overflowY === "auto" || cs.overflowY === "scroll") && e.scrollHeight > e.clientHeight + 4 && e.clientHeight > 30) pb.push("SCORRE-DENTRO " + String(e.className).split(" ")[0]); });
      var tx = (d.body.innerText || "").replace(/\s+/g, " ");
      var num = (tx.match(/(?<![\d.,:])\d{4,}(?![\d.,])/g) || []).filter(function (x) { return !/^(1[0-9]|20)\d\d$/.test(x); });
      if (num.length) pb.push("NUMERI SENZA PUNTO " + num.slice(0, 4).join(","));
      if (pc) { var m = tx.match(/\b[Tt]occa(?! a te| a [A-Z]| ai | agli |re)[^.!?]{0,30}/g); if (m) pb.push("TOCCA SUL COMPUTER «" + m.slice(0, 2).join(" / ") + "»"); }
    } catch (e) { pb.push("(controllo: " + e.message + ")"); }
    return pb.filter(function (x, i, l) { return l.indexOf(x) === i; }).slice(0, 10);
  }

  COPIONE.aggiungi("orip", { nome: "Ripasso Parole in Codice: partita intera con foto e tempi", fai: async function () {
    var o = W.__pfOpz || {}, run = o.nome || "r", amici = o.amici || ["Luca", "Giulia", "Sara"];
    var misure = o.misure || { Paky: [360, 640] }, fotoDi = o.foto || Object.keys(misure).filter(function (n) { return n !== "*"; });
    var imp = Object.assign({ oro: true }, o.imp || {});
    var ritmo = Object.assign({ capo: [5000, 9000], ind: [1500, 3500] }, o.ritmo || {});
    W.__pfLog = W.__pfLog && o.continua ? W.__pfLog : []; if (o.memoria) Object.keys(o.memoria).forEach(function (n) { var m = W.BR.mem[n] = W.BR.mem[n] || { l: {}, s: {} }; Object.assign(m.l, o.memoria[n]); }); W.__ripFasi = []; W.__ripAtt = {}; W.__ripGuai = []; W.__ripNote = []; W.__ripVib = []; W.__ripFlash = []; W.__ripCarta = {};
    var HOST = o.host || "Paky", T0 = Date.now(), nf = 0, xFoto = 0, hostNome = HOST, C = null, morto = {}, giocano = [];
    function ts() { return +((Date.now() - T0) / 1000).toFixed(1); }
    function nota(s) { W.__ripNote.push(ts() + " s · " + s); console.log("[pf] " + run + " " + ts() + "s " + s); }
    // (22 dic) gli ospiti hanno un nome a caso: nella foto li chiamo col nome del loro telefono (W.__ripAlias[nome vero] = telefono)
    var alias = W.__ripAlias = {}, visto = W.__ripVisto = {};
    function V() {
      var v = (C && A.vm(C)) || {}; if (!Object.keys(alias).length || !v.players) return v;
      return Object.assign({}, v, { players: v.players.map(function (p) { return alias[p.nome] ? Object.assign({}, p, { nome: alias[p.nome] }) : p; }) });
    }
    async function entraOspite(nome, w) {   // «Come ti chiami?» → «▶ Gioca» (nome a caso, o o.nomiOspiti[telefono])
      if (!await W.aspetta(function () { return w.document.querySelector(".bp-come .bp-gioca, .bp-come .btn-primario"); }, 12000)) no(nome + ": niente «Come ti chiami?»");
      metti(nome); await W.dorme(600);
      var campo = w.document.querySelector(".bp-come .bp-ing-nome"), vuole = o.nomiOspiti && o.nomiOspiti[nome];
      if (vuole) { campo.value = vuole; campo.dispatchEvent(new w.Event("input", { bubbles: true })); }
      alias[campo.value.trim()] = nome; nota(nome + " è l'ospite «" + campo.value + "»");
      await foto(nome, "ospite-come-ti-chiami");
      w.document.querySelector(".bp-come .bp-gioca, .bp-come .btn-primario").click(); await W.dorme(900); await foto(nome, "ospite-dopo-gioca");
    }
    var posX = {};
    function metti(nome) { var m = misure[nome] || misure["*"]; if (!m) return; if (posX[nome] == null) { posX[nome] = xFoto; xFoto += m[0] + 16; } W.misuraTel(nome, m[0], m[1], posX[nome]); }
    function chiDi(nome) { return ((V().players || []).filter(function (p) { return p.nome === nome; }))[0] || null; }
    function nomeDi(id) { var p = ((V().players || []).filter(function (x) { return x.id === id; }))[0]; return p ? p.nome : null; }
    function spia(nome) {
      var w = W.finestra(nome); if (!w || w.__ripSpia) return; w.__ripSpia = 1;
      try { w.navigator.vibrate = function (p) { W.__ripVib.push({ t: ts(), n: nome, passo: V().passo, p: JSON.stringify(p) }); return true; }; } catch (e) {}
      try {
        var tolti = 0, tm = null;
        new w.MutationObserver(function (ms) {
          ms.forEach(function (m) { [].forEach.call(m.removedNodes, function (x) { if (x.nodeType === 1 && x.childElementCount > 0) tolti += 1 + x.getElementsByTagName("*").length; }); });
          if (!tm) tm = setTimeout(function () { if (tolti > 60) W.__ripFlash.push({ t: ts(), n: nome, fase: V().fase, passo: V().passo, nodi: tolti }); tolti = 0; tm = null; }, 120);
        }).observe(w.document.body, { childList: true, subtree: true });
      } catch (e) {}
    }
    async function apri(nome, opz) {
      var mie = o.mie && o.mie[nome], osp = (o.ospiti || []).indexOf(nome) >= 0; if (osp) opz = Object.assign({}, opz || {}, { profilo: false });
      var w = await W.apriTel(nome, Object.assign({ x: 3000 }, opz || {}, mie ? { prima: function (ww) { try { var pr = (opz && opz.prima); if (pr) pr(ww); } catch (e) {} } } : {}));
      if (mie) { try { w.SG.salvaListaProfilo("ordine", mie); } catch (e) { nota("parole di " + nome + " non salvate: " + e.message); } }
      metti(nome); spia(nome); if (osp && !Object.keys(alias).some(function (k) { return alias[k] === nome; })) await entraOspite(nome, w); return w;
    }
    function ruoloDi(nome, v) {
      var p = chiDi(nome); if (!p || v.fase !== "gioco") return v.fase === "fine" ? "fine" : "guarda";
      var capo = v.capo && v.capo[p.team] === p.id, mio = p.team === v.turno;
      if (p.gu) return "guarda";
      if (mio && capo && v.passo === "indizio" && !v.attesa) return "scrive";
      if (mio && !capo && v.passo === "indovina") return v.sospeso ? "suspense" : "indovina";
      if (v.sospeso) return "suspense";
      return "guarda";
    }
    async function foto(nome, cosa) {
      var w = W.finestra(nome); if (!w || !w.document || morto[nome]) return;
      var v = V(), file = run + "-" + String(++nf).padStart(3, "0") + "-" + nome + "-" + String(cosa).replace(/[^\w-]/g, "");
      var g = guai(w, o.pc); if (g.length) W.__ripGuai.push({ file: file, t: ts(), g: g });
      W.__pfLog.push({ file: file, nome: nome, t: ts(), fase: v.fase, passo: v.passo, turno: v.turno, ruolo: ruoloDi(nome, v), testo: (w.document.body.innerText || "").replace(/\s+/g, " ").slice(0, 400), guai: g });
      await W.scatta(nome, file);
    }

    // ================= l'avvio =================
    if (!W.__prepPO) await COPIONE.carica("preferiti/ordine.js");
    var wP = await apri(HOST, { x: 0, po: true, prima: function (w) { w.__imp = imp; } });
    C = await W.apriStanza(wP, "Parole in Codice");
    if (o.pool) { wP.SG_ORDINE_PAROLE = o.pool.slice(); nota("parole solo dal mazzo di prova: " + o.pool.length); }
    for (var i = 0; i < amici.length; i++) {
      await apri(amici[i], { hash: "gioco=ordine&stanza=" + C });
      var quanti = i + 2;
      if (!await W.aspetta(function () { return (V().players || []).length >= quanti; }, 10000)) no(amici[i] + " non entra");
    }
    giocano = [HOST].concat(amici);
    if (o.sq) {
      Object.keys(o.sq).forEach(function (n) { if (n !== HOST) W.reteDi(n).invia({ t: "squadra", s: o.sq[n] }); });
      if (!await W.aspetta(function () { return Object.keys(o.sq).every(function (n) { var p = chiDi(n); return p && p.team === o.sq[n]; }); }, 8000)) nota("le squadre non si sistemano come chiesto");
    }
    if (o.capi) {
      o.capi.forEach(function (n) { if (n !== HOST) W.reteDi(n).invia({ t: "capo" }); });
      await W.aspetta(function () { var c = V().capo || []; return o.capi.every(function (n, k) { return c[k] === (chiDi(n) || {}).id; }); }, 6000);
    }
    await W.dorme(1500);
    for (var j = 0; j < fotoDi.length; j++) if (W.finestra(fotoDi[j])) await foto(fotoDi[j], "saletta");
    if (o.soloSaletta) return "solo saletta: " + fotoDi.length + " foto";
    if (o.vsBotTasto) { var bb = bottone(wP, /contro il Bot/); if (bb) { bb.click(); await W.dorme(1200); for (j = 0; j < fotoDi.length; j++) await foto(fotoDi[j], "saletta-bot"); } else nota("⚠️ niente tasto «contro il Bot»"); }
    var tC = Date.now();
    if (!await W.aspetta(function () { return W.clicca(wP, /Comincia/); }, 8000)) no("niente «Comincia»");
    if (!await W.aspetta(function () { return V().fase === "gioco" && V().tab; }, 20000)) no("la partita non comincia (" + V().fase + ")");
    nota("dal «Comincia» al tabellone: " + ((Date.now() - tC) / 1000).toFixed(1) + " s · squadre " + JSON.stringify((V().players || []).map(function (p) { return p.nome + ":" + p.team + (V().capo.indexOf(p.id) >= 0 ? "👑" : ""); })));

    // ================= il cronometro e le attività =================
    var ultF = null, giro = 0;
    function passoDi(v) {
      if (v.fase !== "gioco") return v.fase;
      if (v.pres && v.presFino !== 0 && W.finestra(hostNome) && W.finestra(hostNome).document.querySelector(".or-pres:not(.via), .or-presenta")) return "presentazione";
      if (v.attesa) return "attesa" + (v.attesa.capo ? "-capo" : "") + (v.attesa.scad ? "-scaduta" : "");
      if (v.sospeso) return "suspense-" + (v.sospeso.lungo ? "lunga" : "breve");
      return v.passo;
    }
    var idF = setInterval(function () {
      var v = V(); if (!v.fase) return;
      var f = passoDi(v), key = f + "|" + v.turno + "|" + (v.nt || 0) + "|" + (v.sospeso ? v.sospeso.n : "");
      if (key !== ultF) { ultF = key; W.__ripFasi.push({ t: ts(), f: f, turno: v.turno, nt: v.nt || 0, ind: v.indizio ? v.indizio.parola + " " + v.indizio.n : null, girate: v.girate }); }
      // ⚠️ spoiler: i colori delle carte coperte nella foto per tutti (prima della fine)
      if (v.fase === "gioco" && v.tab && v.tab.some(function (c) { return !c.g && c.c != null; }) && W.__ripNote.indexOf("SPOILER colori") < 0) { W.__ripNote.push("SPOILER colori"); nota("⚠️ SPOILER: colori di carte coperte nella foto per tutti"); }
      if (v.fase === "gioco" && v.tab) giocano.forEach(function (n) {
        var w = W.finestra(n); if (!w || !w.document || morto[n]) return;
        var p = chiDi(n), capo = p && v.capo && v.capo.indexOf(p.id) >= 0;
        [].forEach.call(carte(w), function (b, i) {
          var g = / g(\s|$)/.test(" " + b.className);
          if (g) { var k = v.tab[i].w; visto[k] = visto[k] || {}; if (visto[k][n] == null) visto[k][n] = Date.now() - T0; }
          else if (!capo && p && !p.gu && / c(\d|n|x)(\s|$)/.test(" " + b.className) && !visto["!" + n]) { visto["!" + n] = 1; nota("⚠️ SPOILER nella pagina di " + n + ": " + v.tab[i].w + " è «" + b.className + "»"); }
        });
      });
      if (++giro % 2) return;
      giocano.forEach(function (n) {
        var w = W.finestra(n); if (!w || !w.document || morto[n]) return;
        var s = ruoloDi(n, v), a = W.__ripAtt[n] = W.__ripAtt[n] || {};
        a[s] = (a[s] || 0) + 1;
      });
    }, o.passo || 125);

    // ================= le foto a ogni cambio di schermata =================
    var fk = {}, fFatte = {};
    function chiaveFoto(n) {
      var v = V(), w = W.finestra(n), x = "";
      try { var c = w.document.querySelector(".or-cart.su"); x = c ? "cartello-" + (c.textContent.match(/[A-Za-zÀ-ù]+/) || [""])[0].slice(0, 8) : ""; if (w.document.querySelector(".conferma-sfondo")) x += "domanda"; if (w.document.querySelector(".or-scrive")) x += "tastiera"; } catch (e) {}
      var p = chiDi(n), mio = p && p.team === v.turno ? "mio" : "altro";
      return [o.denso && (v.nt || 0) < o.denso ? "t" + (v.nt || 0) + "g" + (v.girate || 0) : "", passoDi(v), ruoloDi(n, v), mio, x].join("|");
    }
    async function fotoCambi() {
      for (var i = 0; i < fotoDi.length; i++) {
        var n = fotoDi[i]; if (!W.finestra(n) || morto[n]) continue;
        var k = chiaveFoto(n), s = fk[n];
        if (!s || s.k !== k) { fk[n] = { k: k, da: Date.now() }; continue; }
        if (fFatte[n + "#" + k]) continue;
        if (Date.now() - s.da < 500) continue;
        fFatte[n + "#" + k] = 1;
        await foto(n, k.split("|").filter(Boolean).join("-"));
      }
    }

    // ================= il capo dal suo telefono =================
    function indizioBuono(w, usati) {
      var tab = V().tab || [];
      for (var i = 0; i < INDIZI.length; i++) if (usati.indexOf(INDIZI[i]) < 0 && !w.__ORDINE.erroreIndizio(INDIZI[i], tab)) return INDIZI[i];
      return null;
    }
    var usati = [], piano = {};
    async function daiIndizio(nome, nt) {
      var w = W.finestra(nome), v = V(), ch = chiaveDa(w), k = v.turno;
      var mie = []; ch.forEach(function (c, i) { if (c === k && !v.tab[i].g) mie.push(i); });
      if (!mie.length) { nota(nome + " (capo) non vede la mappa"); return false; }
      var n = Math.min(mie.length, nt % 4 === 3 ? 3 : nt % 3 === 1 ? 1 : 2), scelte = mie.slice(0, n);
      var p = indizioBuono(w, usati); if (!p) return false;
      // tocca il campo, segna le sue parole, scrive e «Invia»
      var inp = w.document.querySelector(".or-input");
      if (inp) { inp.focus(); inp.dispatchEvent(new w.FocusEvent("focus")); }
      await W.dorme(400);
      for (var s = 0; s < scelte.length; s++) { var b = carte(w)[scelte[s]]; if (b) b.click(); await W.dorme(350); }
      inp = w.document.querySelector(".or-input");
      if (inp) { inp.value = p; inp.dispatchEvent(new w.Event("input", { bubbles: true })); }
      await W.dorme(500);
      if (nt === 0 || nt === 1) await foto(nome, "capo-scrive");
      var inv = w.document.querySelector(".or-invia"); if (inv) inv.click();
      var ok = await W.aspetta(function () { var x = V(); return x.passo === "indovina" && x.indizio && x.indizio.parola === p; }, 4000);
      if (!ok) {   // (il numero? la parola?) si manda come prima, e lo si scrive
        var msg = (w.document.querySelector(".or-scr-msg") || {}).textContent || "";
        nota("⚠️ l'indizio dal telefono di " + nome + " non parte (" + msg.slice(0, 80) + "): lo mando dalla rete");
        var m = { t: "indizio", parola: p, n: n, l: scelte };
        var u = w.__ORDINE && w.__ORDINE.ui; if (u && u.cb && u.cb.sonoHost) u.cb.manda(m); else W.reteDi(nome).invia(m);
        ok = await W.aspetta(function () { var x = V(); return x.passo === "indovina" && x.indizio && x.indizio.parola === p; }, 5000);
      }
      usati.push(p);
      piano[v.nt || 0] = { giuste: scelte, capo: nome, n: n };
      return ok;
    }
    // chi indovina: tocca la carta (segna) e poi «👆 Gira …»; alcuni turni sbaglia apposta o passa
    async function giraUna(nome, i) {
      var w = W.finestra(nome); if (!w) return false;
      var b = carte(w)[i]; if (!b) return false;
      var v0 = V(), n0 = (v0.log || []).length;
      b.click(); await W.dorme(rnd(500, 1100));
      var bg = w.document.querySelector(".or-gira"); if (bg && !bg.disabled) bg.click();
      var ok = await W.aspetta(function () { var x = V(); return x.sospeso || (x.tab && x.tab[i].g); }, 3000);
      if (!ok) { nota("⚠️ " + nome + " tocca " + v0.tab[i].w + " e «Gira» ma non succede niente (" + ((w.document.querySelector(".or-gira") || {}).textContent || "niente tasto") + ")"); return false; }
      return true;
    }

    // ================= il pilota =================
    var k0 = "", agisciDa = 0, speciali = {}, fermoDa = 0, fino = Date.now() + (o.ms || 1500000), girPerTurno = {}, pres = true;
    while (Date.now() < fino) {
      await fotoCambi();
      var v = V();
      if (v.fase === "fine") break;
      if (v.fase !== "gioco") { await W.dorme(200); continue; }
      var nt = v.nt || 0;
      // ---- i momenti speciali ----
      if (o.tardi && !speciali.tardi && nt >= o.tardi.turno && v.passo === "indizio") {
        speciali.tardi = 1; var nT = o.tardi.nome; nota(nT + " arriva a partita cominciata (turno " + nt + ")");
        var tT = Date.now(); await apri(nT, { hash: "gioco=ordine&stanza=" + C }); giocano.push(nT); if (fotoDi.indexOf(nT) < 0 && o.fotoTardi !== false) fotoDi.push(nT);
        await W.aspetta(function () { var w = W.finestra(nT); return w && carte(w).length >= 20; }, 15000);
        nota(nT + " vede il tabellone dopo " + ((Date.now() - tT) / 1000).toFixed(1) + " s, squadra " + ((chiDi(nT) || {}).team));
        await W.dorme(1200); await foto(nT, "arriva-tardi"); await W.dorme(2500); await foto(nT, "arriva-tardi-4s");
        continue;
      }
      if (o.ricarica && !speciali.ricarica && nt >= o.ricarica.turno && v.passo === "indovina" && !v.sospeso) {
        speciali.ricarica = 1; var nr = o.ricarica.nome, tR = Date.now(); nota(nr + " ricarica la pagina mentre la squadra " + v.turno + " indovina (turno " + nt + ")");
        await W.ricarica(nr, {}); metti(nr); W.finestra(nr).__ripSpia = 0; spia(nr);
        var okR = await W.aspetta(function () { var w = W.finestra(nr); return w && carte(w).length >= 20; }, 25000);
        nota(nr + (okR ? " torna nella partita dopo " + ((Date.now() - tR) / 1000).toFixed(1) + " s" : " NON torna in 25 s"));
        await W.dorme(500); await foto(nr, "dopo-ricarica"); await W.dorme(2500); await foto(nr, "dopo-ricarica-3s");
        continue;
      }
      if (o.esce && !speciali.esce && nt >= o.esce.turno && v.passo === "indizio") {
        speciali.esce = 1; var ne = o.esce.nome, we = W.finestra(ne); nota(ne + " esce dalla partita col ‹");
        var bx = we.document.querySelector("[aria-label='Esci']"); if (bx) bx.click(); else nota("niente ‹ (aria-label Esci)");
        await W.dorme(900); await foto(ne, "esce-domanda");
        nota("la domanda: «" + ((we.document.querySelector(".conferma-sfondo") || {}).innerText || "nessuna").replace(/\s+/g, " ").slice(0, 120) + "»");
        await W.dorme(1500); await foto(ne, "esce-fuori");
        await W.dorme(o.esce.via || 12000);
        var tE = Date.now(); await apri(ne, { hash: "gioco=ordine&stanza=" + C });
        var okE = await W.aspetta(function () { var w = W.finestra(ne); return w && carte(w).length >= 20; }, 25000);
        await W.dorme(1500); await foto(ne, "rientra");
        nota(ne + (okE ? " rientra dal link dopo " + ((Date.now() - tE) / 1000).toFixed(1) + " s" : " NON rientra in 25 s") + " · squadra " + ((chiDi(ne) || {}).team) + (chiDi(ne) && chiDi(ne).gu ? " (guarda)" : ""));
        continue;
      }
      if (o.cambiaHost && !speciali.cambia && nt >= o.cambiaHost.turno && v.passo === "indizio" && !v.attesa) {
        speciali.cambia = 1; var vecchio = V(), tH = Date.now(); nota("Paky (chi tiene la partita) sparisce: telefono spento");
        W.congela("Paky"); W.spegni("Paky"); morto.Paky = 1; giocano = giocano.filter(function (n) { return n !== "Paky"; });
        var nuovo = await W.aspetta(function () { var x = V(); return x.hostId && x.hostId !== vecchio.hostId ? nomeDi(x.hostId) : null; }, 60000);
        if (!nuovo) no("nessuno prende la partita dopo 60 s");
        hostNome = nuovo; nota("la partita la tiene " + nuovo + " dopo " + ((Date.now() - tH) / 1000).toFixed(1) + " s");
        await W.dorme(1500); var vis2 = fotoDi.filter(function (n) { return n !== "Paky"; }); for (var q = 0; q < vis2.length; q++) await foto(vis2[q], "dopo-cambio-host");
        continue;
      }
      // ---- chi deve fare cosa ----
      if (v.attesa) {   // si aspetta qualcuno: se si può, un compagno fa il capo
        if (v.attesa.scad || v.attesa.usc) { for (var a = 0; a < giocano.length; a++) { var bc = bottone(W.finestra(giocano[a]), /Faccio io il capo/); if (bc) { nota(giocano[a] + " tocca «👑 Faccio io il capo»"); bc.click(); await W.dorme(800); await foto(giocano[a], "faccio-io-il-capo"); break; } } }
        await W.dorme(300); continue;
      }
      if (v.sospeso) { await W.dorme(150); continue; }
      var key = [nt, v.passo, v.girate, v.turno].join("|");
      if (key !== k0) { k0 = key; agisciDa = Date.now() + (v.passo === "indizio" ? rnd(ritmo.capo[0], ritmo.capo[1]) : rnd(ritmo.ind[0], ritmo.ind[1])); }
      if (Date.now() < agisciDa) { await W.dorme(120); continue; }
      agisciDa = Date.now() + 1500;
      try {
        if (v.passo === "indizio") {
          var capo = nomeDi(v.capo[v.turno]);
          if (!capo || morto[capo]) { await W.dorme(300); continue; }
          if (o.fermo && !speciali.fermo && nt >= o.fermo.turno) {   // ⏸️ il capo non dà l'indizio
            if (!fermoDa) { fermoDa = Date.now(); nota(capo + " (capo) non dà l'indizio"); await foto(capo, "capo-fermo"); var altro = giocano.filter(function (n) { return n !== capo; })[0]; await foto(altro, "aspetta-il-capo"); }
            if (Date.now() - fermoDa < (o.fermo.ms || 90000)) { await W.dorme(300); continue; }
            speciali.fermo = 1; nota("dopo " + ((Date.now() - fermoDa) / 1000).toFixed(0) + " s la partita è ancora ferma sull'indizio di " + capo + (V().nt !== nt ? " (NO: il turno è passato)" : "")); for (var z0 = 0; z0 < Math.min(2, fotoDi.length); z0++) await foto(fotoDi[z0], "fermo-dopo");
            continue;
          }
          if (fermoDa && !speciali.fermo) { speciali.fermo = 1; nota("il turno è andato avanti da solo dopo " + ((Date.now() - fermoDa) / 1000).toFixed(1) + " s"); continue; }
          await daiIndizio(capo, nt);
        } else if (v.passo === "indovina") {
          var pl = piano[nt], capoN = nomeDi(v.capo[v.turno]);
          var ind = ((v.players || []).filter(function (p) { return p.team === v.turno && p.id !== v.capo[v.turno] && !p.via && !p.gu && !morto[p.nome] && W.finestra(p.nome); }));
          if (!ind.length) { await W.dorme(300); continue; }
          var chi = ind[(v.girate || 0) % ind.length].nome;
          var chW = capoN && W.finestra(capoN) ? chiaveDa(W.finestra(capoN)) : null;
          if (!pl && chW) { pl = piano[nt] = { giuste: [], n: v.indizio ? v.indizio.n : 1 }; chW.forEach(function (c, i) { if (c === v.turno && !v.tab[i].g && pl.giuste.length < pl.n) pl.giuste.push(i); }); }
          var restano = pl ? pl.giuste.filter(function (i) { return !v.tab[i].g; }) : [];
          if (restano.length) { await giraUna(chi, restano[0]); }
          else {
            // finite le giuste: un turno su tre passa, uno gira una di nessuno, uno una degli altri (mai la nera)
            var modo = nt % 3, scelta = -1;
            if (modo === 0) { var bp = bottone(W.finestra(chi), /Basta così|Passo/); if (bp) { bp.click(); await W.dorme(400); bp = bottone(W.finestra(chi), /Passo|Sicuri/); if (bp) bp.click(); await W.aspetta(function () { return V().nt !== nt; }, 3000); if (V().nt !== nt) { await W.dorme(200); continue; } } modo = 1; }
            if (chW) chW.forEach(function (c, i) { if (scelta < 0 && !v.tab[i].g && (modo === 1 ? c === "n" : (c !== "n" && c !== "x" && c !== v.turno))) scelta = i; });
            if (scelta < 0 && chW) chW.forEach(function (c, i) { if (scelta < 0 && !v.tab[i].g && c !== "x") scelta = i; });
            if (scelta >= 0) await giraUna(chi, scelta);
          }
        }
      } catch (e) { nota("pilota: " + e.message); }
      await W.dorme(150);
    }
    var fineT = ts();
    await W.dorme(1500);
    for (var z = 0; z < fotoDi.length; z++) await foto(fotoDi[z], "fine");
    await W.dorme(4000);
    for (z = 0; z < fotoDi.length; z++) await foto(fotoDi[z], "fine-dopo");
    if (o.dopoFine) {
      var wh = W.finestra(hostNome), tastiF = [].filter.call(wh.document.querySelectorAll("button"), vis).map(function (b) { return b.textContent.trim(); }); nota("tasti a fine partita (" + hostNome + "): " + tastiF.join(" · "));
      for (z = 0; z < fotoDi.length; z++) {
        var wz = W.finestra(fotoDi[z]), bz = bottone(wz, /Cosa intendevi/);
        if (bz) { bz.click(); await W.dorme(900); await foto(fotoDi[z], "cosa-intendevi"); var bc2 = bottone(wz, /Chiudi|✕|Avanti|Torna/); if (bc2) { bc2.click(); await W.dorme(500); } }
      }
      var tabPrima = (V().tab || []).map(function (c) { return c.w; }), br = bottone(wh, /Rivincita|Altra partita|Nuova partita/);
      nota("rivincita: tasto «" + (br ? br.textContent.trim() : "non trovato") + "»");
      if (br) {
        var tV = Date.now(); br.click(); await W.dorme(1200);
        for (z = 0; z < fotoDi.length; z++) await foto(fotoDi[z], "rivincita-1");
        var b2 = bottone(wh, /Comincia|Stessi capi|Cambi/); if (V().fase !== "gioco" && b2) { b2.click(); }
        if (await W.aspetta(function () { return V().fase === "gioco" && V().tab && V().tab[0].w !== tabPrima[0]; }, 15000)) {
          var tab2 = V().tab.map(function (c) { return c.w; }); nota("seconda partita dopo " + ((Date.now() - tV) / 1000).toFixed(1) + " s; parole ripetute: " + (tab2.filter(function (w) { return tabPrima.indexOf(w) >= 0; }).join(", ") || "nessuna"));
          await W.dorme(700); for (z = 0; z < fotoDi.length; z++) await foto(fotoDi[z], "rivincita-inizio");
          await W.dorme(5000); for (z = 0; z < fotoDi.length; z++) await foto(fotoDi[z], "rivincita-tabellone");
        } else { nota("⚠️ la seconda partita non parte"); for (z = 0; z < fotoDi.length; z++) await foto(fotoDi[z], "rivincita-ferma"); }
      }
    }
    clearInterval(idF);
    var vf = V(), viste = {};
    giocano.concat(fotoDi).forEach(function (n) { try { viste[n] = Object.keys(JSON.parse(((W.BR.mem[n] || {}).l || {})["sg-ordine-uscite"] || "{}")).length; } catch (e) {} });
    W.__pfLog.push({ run: run, fasi: W.__ripFasi, att: W.__ripAtt, guai: W.__ripGuai, note: W.__ripNote, vib: W.__ripVib, flash: W.__ripFlash, carta: W.__ripCarta, viste: viste, totale: fineT, tab: vf.tab ? vf.tab.map(function (c) { return c.w; }) : null, fineCome: vf.fineCome || null, vince: vf.vince, visto: visto, errori: W.erroriTel() });
    if (vf.fase !== "fine" && !o.dopoFine) no("la partita non arriva alla fine (fase " + vf.fase + ")");
    return nf + " foto · " + fineT + " s · vince " + vf.vince + " (" + JSON.stringify(vf.fineCome || {}).slice(0, 80) + ") · " + (W.erroriTel().length ? "ERRORI: " + W.erroriTel().slice(0, 4).join(" / ") : "nessun errore");
  } });
})();
// 👥 niente parole ripetute quando cambia chi ospita: partita 1 la ospita Paky (con Giulia, Sara, Marco); partita 2 la ospita Luca
// (mai visto niente) con Paky, Dina, Ugo, e un mazzo ridotto: le 25 parole della partita 1 + 35 nuove. Nessuna della partita 1 deve tornare.
COPIONE.aggiungi("oviste", { nome: "Ripasso Parole in Codice: le parole viste da chi entra non tornano", fai: async function () {
  var W = window, base = W.__pfOpz || {}, ms = { "*": [360, 640] };
  W.__pfOpz = Object.assign({}, base, { nome: "v1", host: "Paky", amici: ["Giulia", "Sara", "Marco"], sq: { Paky: 0, Giulia: 0, Sara: 1, Marco: 1 }, capi: ["Paky", "Sara"], misure: ms, foto: ["Paky"] });
  await COPIONE.prova("orip");
  var L1 = W.__pfLog[W.__pfLog.length - 1], tab1 = (L1.tab || []).slice();
  var memP = ((W.BR.mem.Paky || {}).l || {})["sg-ordine-uscite"] || "{}";
  var tutte = (W.finestra("Paky").SG_ORDINE_PAROLE || []).filter(function (w) { return tab1.indexOf(w) < 0; });
  var nuove = tutte.filter(function (_, i) { return i % 37 === 5; }).slice(0, 35), pool = tab1.concat(nuove);
  ["Paky", "Giulia", "Sara", "Marco"].forEach(function (n) { try { W.spegni(n); } catch (e) {} });
  W.__pfOpz = Object.assign({}, base, { nome: "v2", host: "Luca", amici: ["Paky", "Dina", "Ugo"], sq: { Luca: 0, Paky: 0, Dina: 1, Ugo: 1 }, capi: ["Luca", "Dina"], misure: ms, foto: ["Luca"], continua: true, pool: pool, memoria: { Paky: { "sg-ordine-uscite": memP } } });
  await COPIONE.prova("orip");
  var L2 = W.__pfLog[W.__pfLog.length - 1], tab2 = (L2.tab || []).slice();
  var rip = tab2.filter(function (w) { return tab1.indexOf(w) >= 0; });
  return "partita 1 (ospita Paky): " + tab1.length + " parole · memoria di Paky " + Object.keys(JSON.parse(memP)).length + " · partita 2 (ospita Luca, entra Paky, mazzo di " + pool.length + "): RIPETUTE " + rip.length + (rip.length ? " (" + rip.join(", ") + ")" : "");
} });
// ◀ il tasto «indietro» (cuore.indietro.azione(), mai history.back() coi telefoni finti) e il ‹ in Parole in Codice
(function () {
  var W = window, A = COPIONE.aiuti;
  function I(w) { return w.SGCuore && w.SGCuore.indietro; }
  function fin(w) { var f = w.document.querySelector(".conferma-sfondo"); return f ? f.innerText.replace(/\s+/g, " ").trim() : ""; }
  function dentro(w) { return w.document.querySelectorAll(".or-tab .or-carta").length >= 20; }
  async function indietro(w, nome, etich, out) {
    var a = null; try { a = I(w).azione(); } catch (e) {}
    if (!a) { out.push(etich + ": «indietro» non ha niente da fare (uscirebbe dall'app!) · nel gioco " + dentro(w)); return; }
    a(); await W.dorme(900); await W.scatta(nome, "ind-" + etich);
    out.push(etich + ": " + (fin(w) ? "domanda «" + fin(w).slice(0, 90) + "»" : "nessuna domanda") + " · chat aperta " + !!w.document.querySelector(".or-chat.aperta, .chat-aperta") + " · campo col cursore " + !!w.document.querySelector(".or-scrive") + " · nel gioco " + dentro(w));
    var r = [].find.call(w.document.querySelectorAll(".conferma-sfondo button"), function (b) { return /Resta|Annulla|No\b|Continua/.test(b.textContent); }); if (r) { r.click(); await W.dorme(500); }
  }
  COPIONE.aggiungi("oind", { nome: "Ripasso Parole in Codice: il tasto indietro e il ‹", fai: async function () {
    clearInterval(W.__autoConferma); W.__autoConferma = null;
    var out = [];
    if (!W.__prepPO) await COPIONE.carica("preferiti/ordine.js");
    var P = await W.apriTel("Paky", { x: 0, po: true }); W.misuraTel("Paky", 360, 740, 0);
    var C = await W.apriStanza(P, "Parole in Codice"), nomi = ["Giulia", "Luca", "Sara"];
    for (var i = 0; i < nomi.length; i++) await W.apriTel(nomi[i], { hash: "gioco=ordine&stanza=" + C, x: 3000 });
    W.misuraTel("Giulia", 360, 740, 380);
    await W.aspetta(function () { return ((A.vm(C) || {}).players || []).length >= 4; }, 15000);
    W.reteDi("Luca").invia({ t: "squadra", s: 1 }); W.reteDi("Giulia").invia({ t: "squadra", s: 0 }); W.reteDi("Sara").invia({ t: "squadra", s: 1 });
    await W.dorme(1200); W.reteDi("Luca").invia({ t: "capo" }); await W.dorme(800);
    W.clicca(P, /Comincia/);
    await W.aspetta(function () { return dentro(W.finestra("Giulia")); }, 20000); await W.dorme(4000);
    var G = W.finestra("Giulia");
    out.push("ruoli: " + JSON.stringify(((A.vm(C) || {}).players || []).map(function (p) { return p.nome + p.team + ((A.vm(C).capo || []).indexOf(p.id) >= 0 ? "👑" : ""); })));
    // 1) la chat aperta
    var lg = G.document.querySelector(".or-log"); if (lg) lg.click(); await W.dorme(600); await W.scatta("Giulia", "ind-0-chat");
    await indietro(G, "Giulia", "1-chat-aperta", out);
    await indietro(G, "Giulia", "2-tabellone", out);
    // 3) il capo (Paky, host?) che scrive: il campo col cursore
    var v = A.vm(C), capoNome = ((v.players || []).filter(function (p) { return p.id === v.capo[v.turno]; })[0] || {}).nome, wc = W.finestra(capoNome);
    out.push("tocca ai " + v.turno + ", capo " + capoNome);
    if (wc) { W.misuraTel(capoNome, 360, 740, 760); var inp = wc.document.querySelector(".or-input"); if (inp) { inp.focus(); await W.dorme(500); } await W.scatta(capoNome, "ind-3-capo-prima"); await indietro(wc, capoNome, "3-capo-scrive", out); }
    await indietro(P, "Paky", "4-host", out);
    var bx = G.document.querySelector("[aria-label='Esci']"); out.push("il ‹ di Giulia: " + (bx ? "«" + bx.textContent + "»" : "non trovato"));
    if (bx) { bx.click(); await W.dorme(900); await W.scatta("Giulia", "ind-5-freccia"); out.push("dopo il ‹: " + (fin(G) ? "domanda «" + fin(G).slice(0, 90) + "»" : "nessuna domanda") + " · nel gioco " + dentro(G)); }
    W.__autoConferma = setInterval(function () { document.querySelectorAll("iframe").forEach(function (fr) { try { var b = fr.contentWindow.document.querySelector(".conferma-sfondo .btn-rosso:not([disabled])"); if (b) b.click(); } catch (e) {} }); }, 100);
    return out.join(" | ");
  } });
})();

// tante partite in un Edge solo (niente fila tra una e l altra): W.__pfOpz.serie = [opzioni di orip, ...]
COPIONE.aggiungi("oserie", { nome: "Ripasso Parole in Codice: più partite di fila", fai: async function () {
  var W = window, base = W.__pfOpz || {}, out = [];
  for (var i = 0; i < base.serie.length; i++) {
    try { Object.keys(W.BR.tel).forEach(function (n) { try { W.spegni(n); } catch (e) {} }); } catch (e) {}
    await W.dorme(1500);
    W.__pfOpz = Object.assign({}, base.serie[i], { continua: i > 0 });
    try { out.push(await COPIONE.prova("orip")); } catch (e) { out.push(base.serie[i].nome + " NO " + e.message); }
  }
  W.__pfOpz = base;
  return out.join(" ||| ");
} });
// 🔦 cosa si ridisegna sugli altri telefoni quando uno esce e quando uno arriva (i «lampeggi» di o6)
COPIONE.aggiungi("oflash", { nome: "Ripasso Parole in Codice: cosa si rifà quando uno esce o arriva", fai: async function () {
  var W = window, A = COPIONE.aiuti, out = [];
  if (!W.__prepPO) await COPIONE.carica("preferiti/ordine.js");
  var P = await W.apriTel("Paky", { x: 0, po: true }); W.misuraTel("Paky", 360, 640, 0);
  var C = await W.apriStanza(P, "Parole in Codice"), nomi = ["Giulia", "Luca", "Sara", "Marco"];
  for (var i = 0; i < nomi.length; i++) await W.apriTel(nomi[i], { hash: "gioco=ordine&stanza=" + C, x: 3000 });
  W.misuraTel("Giulia", 360, 640, 380);
  await W.aspetta(function () { return ((A.vm(C) || {}).players || []).length >= 5; }, 15000);
  W.clicca(P, /Comincia/);
  await W.aspetta(function () { return W.finestra("Giulia").document.querySelectorAll(".or-tab .or-carta").length >= 20; }, 20000); await W.dorme(5000);
  ["Luca", "Sara", "Marco"].forEach(function (n, j) { W.misuraTel(n, 360, 640, 760 + 380 * j); });
  var G = W.finestra("Giulia"), tolti = [];
  ["Paky", "Sara", "Marco"].forEach(function (n) { var w = W.finestra(n); new w.MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.removedNodes, function (x) { if (x.nodeType === 1 && x.getElementsByTagName("*").length > 3) tolti.push(n + ":" + String(x.className || x.tagName).split(" ")[0] + "(" + (1 + x.getElementsByTagName("*").length) + ")"); }); }); }).observe(w.document.body, { childList: true, subtree: true }); });
  new G.MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.removedNodes, function (x) { if (x.nodeType === 1) tolti.push(String(x.className || x.tagName).split(" ")[0] + "(" + (1 + x.getElementsByTagName("*").length) + ")" + "<" + String((m.target.className || m.target.tagName)).split(" ")[0]); }); }); }).observe(G.document.body, { childList: true, subtree: true });
  var L = W.finestra("Luca"), bx = L.document.querySelector("[aria-label='Esci']"); out.push("‹ di Luca " + (bx ? "trovato" : "NON trovato")); if (bx) bx.click(); await W.dorme(3000);
  out.push("Luca esce (in partita: " + JSON.stringify(((A.vm(C) || {}).players || []).filter(function (p) { return p.nome === "Luca"; }).map(function (p) { return p.via; })) + ") → sul telefono di Giulia tolti: " + tolti.slice(0, 25).join(", ")); tolti.length = 0;
  await W.apriTel("Dina", { hash: "gioco=ordine&stanza=" + C, x: 3000 }); await W.dorme(4000);
  out.push("Dina arriva → tolti: " + tolti.slice(0, 25).join(", ")); tolti.length = 0;
  await W.apriTel("Luca", { hash: "gioco=ordine&stanza=" + C, x: 3000 }); await W.dorme(4000);
  out.push("Luca rientra → tolti: " + tolti.slice(0, 25).join(", "));
  return out.join(" ||| ");
} });
// le prove piccole tutte in un Edge: indietro, ridisegni, parole viste
COPIONE.aggiungi("oextra", { nome: "Ripasso Parole in Codice: indietro, ridisegni, viste", fai: async function () {
  var W = window, out = [], quali = (W.__pfOpz && W.__pfOpz.quali) || ["oind", "oflash", "oviste"];
  for (var i = 0; i < quali.length; i++) {
    try { Object.keys(W.BR.tel).forEach(function (n) { try { W.spegni(n); } catch (e) {} }); } catch (e) {}
    await W.dorme(1500);
    try { out.push(quali[i] + ": " + await COPIONE.prova(quali[i])); } catch (e) { out.push(quali[i] + " NO " + e.message); }
  }
  console.log("[pf] " + out.join("\n[pf] "));
  return out.join(" ##### ");
} });
