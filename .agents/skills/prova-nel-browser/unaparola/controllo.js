// 🚀 UNA PAROLA SOLA, CONTROLLO PRIMA DEL LANCIO (22 dic 2026). Si carica dopo ordine-ripasso/rip.js (W.misuraTel, W.scatta) e
// si lancia con ordine-ripasso/foto.js. Partite intere ×1 dal «Come ti chiami?» alla rivincita, con foto a ogni cambio.
// «upmisto»: W.__pfOpz.quali = [{ nome, host, amici, ospiti, regole, misure, turni (dopo, si smette), arriva, ricarica:{nome,turno}, indietro:true, rivincita:true } | { locale:[nomi], … }]
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  var IND = ["ESTATE", "SPIAGGIA", "CASA", "LAVORO", "STRAORDINARIAMENTE", "ROSSO", "VELOCE", "INTERNAZIONALE", "NOTTE", "AMICI", "FREDDO", "PRECIPITEVOLISSIMEV", "MUSICA", "STRADA", "GRANDE", "SCUOLA", "CUCINA", "VIAGGIO", "SOLDI", "DOTTORE", "CIELO", "TERRA", "BAMBINO", "GIARDINO", "FERRO", "LEGNO", "ACQUA", "FUOCO"];
  function vis(e) { if (!e || !e.getClientRects().length) return false; var r = e.getBoundingClientRect(), cs = e.ownerDocument.defaultView.getComputedStyle(e); return r.width > 2 && r.height > 2 && cs.visibility !== "hidden" && +cs.opacity > .05; }
  function guai(w) {
    var pb = [], d = w.document;
    [].forEach.call(d.querySelectorAll(".schermata *, .conferma-sfondo *"), function (e) {
      if (!vis(e) || e.childElementCount || !e.textContent.trim()) return;
      var r = e.getBoundingClientRect(), cs = w.getComputedStyle(e), tx = e.textContent.trim().slice(0, 24);
      if (r.right > w.innerWidth + 1 || r.left < -1 || r.bottom > w.innerHeight + 1) pb.push("FUORI «" + tx + "»");
      else if (e.scrollWidth > e.clientWidth + 2 && /hidden|clip|ellipsis/.test(cs.overflow + cs.overflowX + cs.textOverflow)) pb.push("TAGLIATO «" + tx + "»");
      if (parseFloat(cs.fontSize) < 10) pb.push("PICCOLO " + cs.fontSize + " «" + tx + "»");
    });
    [].forEach.call(d.querySelectorAll(".up-carta"), function (c) { if (c.scrollHeight > c.clientHeight + 3 && !c.classList.contains("coperta")) pb.push("CARTA STRETTA «" + c.textContent.slice(0, 24) + "»"); });
    [".up-scena", ".up-carte", ".up-palco"].forEach(function (q) { var s = d.querySelector(q); if (s && s.scrollHeight > s.clientHeight + 2) pb.push("SFORA " + q + " " + s.scrollHeight + "/" + s.clientHeight); });
    return pb.filter(function (x, i, l) { return l.indexOf(x) === i; }).slice(0, 10);
  }
  async function gioca(o) {
    var run = o.nome, L = W.__pfLog, T0 = Date.now(), nf = 0, x = 0, C = null, alias = {}, note = [], fasi = [], ult = null, morti = {};
    function ts() { return +((Date.now() - T0) / 1000).toFixed(1); }
    function nota(s) { note.push(ts() + "s " + s); console.log("[pf] " + run + " " + ts() + "s " + s); }
    function V() { return (C && A.vm(C)) || {}; }
    var nomi = o.locale ? ["Paky"] : [o.host || "Paky"].concat(o.amici || []);
    async function foto(n, cosa) {
      var w = W.finestra(n); if (!w || !w.document) return; var v = V(), g = guai(w), file = run + "-" + String(++nf).padStart(3, "0") + "-" + n + "-" + String(cosa).replace(/[^\w-]/g, "");
      L.push({ file: file, t: ts(), passo: v.passo || v.fase, turno: v.turno, guai: g, testo: (w.document.body.innerText || "").replace(/\s+/g, " ").slice(0, 400) }); await W.scatta(n, file);
    }
    function prepara(w) { try { w.localStorage.setItem("sg-unaparola-regole", JSON.stringify(o.regole || { stile: "punti", giri: 1, mazzi: ["facile", "media"] })); } catch (e) {} }
    async function apri(n, opz) {
      var osp = (o.ospiti || []).indexOf(n) >= 0, m = (o.misure || {})[n] || [360, 640];
      var w = await W.apriTel(n, Object.assign({ x: x, prima: prepara }, opz || {}, osp ? { profilo: false } : {}));
      W.misuraTel(n, m[0], m[1], x); x += m[0] + 14;
      // lampeggi: tanti nodi tolti insieme
      var tolti = 0, tm = null; new w.MutationObserver(function (ms) { ms.forEach(function (q) { [].forEach.call(q.removedNodes, function (y) { if (y.nodeType === 1) tolti += 1 + y.getElementsByTagName("*").length; }); }); if (!tm) tm = setTimeout(function () { if (tolti > 60) L.push({ flash: tolti, n: n, t: ts(), passo: V().passo }); tolti = 0; tm = null; }, 120); }).observe(w.document.body, { childList: true, subtree: true });
      if (osp) {
        if (!await W.aspetta(function () { return w.document.querySelector(".bp-come .bp-gioca"); }, 12000)) throw new Error("NO: " + n + " niente «Come ti chiami?»");
        var c = w.document.querySelector(".bp-come .bp-ing-nome"), v = o.nomiOspiti && o.nomiOspiti[n]; if (v) { c.value = v; c.dispatchEvent(new w.Event("input", { bubbles: true })); }
        alias[c.value.trim()] = n; await W.dorme(600); await foto(n, "come-ti-chiami"); w.document.querySelector(".bp-come .bp-gioca").click(); await W.dorme(900); await foto(n, "entrato");
      } else alias[n] = n;
      return w;
    }
    function tel(id) { var p = (V().players || []).filter(function (q) { return q.id === id; })[0]; return p ? alias[p.nome] || null : null; }
    function ruolo(n) { var v = V(); if (!v.players) return ""; return tel(v.chi) === n ? "indovina" : (v.scrittori || []).some(function (id) { return tel(id) === n; }) ? "scrive" : "guarda"; }
    function parola(n) { var w = W.finestra(n), p = w && w.document.querySelector(".up-palco .up-parola"); return p ? p.textContent.replace(/^✅ /, "") : ""; }
    function batti(w, i, s) { i.value = s; i.dispatchEvent(new w.Event("input", { bubbles: true })); }
    var fatte = {}, kk = {}, fa = {};
    async function fotoCambi() {
      for (var i = 0; i < nomi.length; i++) {
        var n = nomi[i], w = W.finestra(n), v = V(); if (!w || morti[n]) continue; var s = w.document.querySelector(".up-scena"), av = w.document.querySelector(".up-avviso.su");
        var girate = s && v.passo === "svela" ? w.document.querySelectorAll(".up-carta.aperta,.up-carta.canc").length : 0, nasc = w.document.querySelector(".up-parola.nascosta") ? "attesa" : "";
        var k = [v.fase, "t" + v.turno, v.passo, ruolo(n), girate ? "g" + girate : "", nasc, w.document.querySelector(".up-fatto") ? "scritto" : ""].filter(Boolean).join("-");
        if (kk[n] !== k) { kk[n] = k; fa[n] = Date.now(); continue; }
        if (fatte[n + k] || Date.now() - fa[n] < 350 || (v.turno > (o.fotoTurni || 3) && v.passo !== "esito" && v.fase === "gioco")) continue; fatte[n + k] = 1; await foto(n, k);
      }
    }
    if (o.locale) return locale();

    var wP = await apri(nomi[0], { x: 0 }); C = await W.apriStanza(wP, "Una parola sola"); await foto(nomi[0], "saletta-da-solo");
    for (var i = 1; i < nomi.length; i++) { await apri(nomi[i], { hash: "gioco=unaparola&stanza=" + C }); var q = i + 1; if (!await W.aspetta(function () { return (V().players || []).length >= q; }, 12000)) throw new Error("NO: " + nomi[i] + " non entra"); }
    await W.dorme(1500); for (i = 0; i < nomi.length; i++) await foto(nomi[i], "saletta");
    var tC = Date.now(); if (!await W.aspetta(function () { return W.clicca(wP, /Comincia/); }, 8000)) throw new Error("NO: niente Comincia");
    if (!await W.aspetta(function () { return V().fase === "gioco"; }, 15000)) throw new Error("NO: non comincia"); nota("Comincia → gioco " + ((Date.now() - tC) / 1000).toFixed(1) + "s");
    var parole = [], esiti = {}, scritti = {}, iInd = 0, visti = {}, fatto = {}, riv = 0, fine = Date.now() + 900000;
    var orologio = setInterval(function () {
      var v = V(), k = v.fase + "|" + v.turno + "|" + v.passo; if (k !== ult) { ult = k; fasi.push({ t: ts(), k: k }); }
      if (v.fase !== "gioco" || !v.players) return;
      // spoiler: chi indovina non deve avere nella pagina la parola prima della risposta
      var chi = tel(v.chi), altri = nomi.filter(function (n) { return ruolo(n) === "scrive"; }), p = altri.length ? parola(altri[0]) : "", w = chi && W.finestra(chi);
      if (w && p && p.length > 3 && ["scrivi", "controllo", "svela", "indovina"].indexOf(v.passo) >= 0) { scritti[v.turno] = p; if ((w.document.body.innerText || "").toUpperCase().indexOf(p.toUpperCase()) >= 0 && !visti[k]) { visti[k] = 1; nota("⚠️ SPOILER? " + chi + " ha «" + p + "» nella pagina (" + v.passo + ")"); } }
      if (v.passo === "risposta") nomi.forEach(function (n) { var vw = W.finestra(n), e = vw && vw.document.querySelector(".up-verdetto.si,.up-verdetto.no"); if (e) { esiti[v.turno] = esiti[v.turno] || {}; if (!esiti[v.turno][n]) esiti[v.turno][n] = Date.now() - T0; } });
    }, 60);
    async function mossa(n) {
      var w = W.finestra(n), v = V(), r = ruolo(n), k = n + v.turno + v.passo; if (!w || morti[n]) return;
      if (v.passo === "scrivi" && r === "scrive") {
        var ii = w.document.querySelector(".up-zona .up-input"); if (!ii) return; fatto[k + "n"] = fatto[k + "n"] || Date.now() + 1500 + Math.random() * 3500; if (Date.now() < fatto[k + "n"]) return;
        var s = IND[iInd++ % IND.length], j = nomi.indexOf(n);
        if (v.turno === 1) s = ["", "Sole", "Soli", "Mare"][j] || s;                    // un doppione
        if (v.turno === 2) s = j % 2 ? "PANE" : "PANINO";                                 // doppioni e quasi uguali
        if (v.turno === 3 && !fatto.nv) { fatto.nv = 1; batti(w, ii, "due parole"); await foto(n, "scrive-due-parole"); s = parola(n) + "NE"; batti(w, ii, s); await foto(n, "scrive-non-vale"); }
        batti(w, ii, s.slice(0, 20)); ii.parentNode.querySelector(".up-invia").click(); fatto[k + "n"] = 0;
      } else if (v.passo === "controllo" && r === "scrive" && !fatto[k]) {
        fatto[k] = 1; await W.dorme(900);
        if (v.turno === 2 && !fatto.sim) { fatto.sim = 1; var c = w.document.querySelectorAll(".up-carta.tocca"); if (c.length > 1) { [c[0], c[1]].forEach(function (b) { b.dispatchEvent(new w.PointerEvent("pointerdown", { bubbles: true, cancelable: true })); }); await W.dorme(700); await foto(n, "simili-toccati"); } }
        var b = w.document.querySelector(".up-ok"); if (b && !b.disabled) b.click();
      } else if (v.passo === "indovina" && r === "indovina" && !fatto[k]) {
        fatto[k] = 1; await W.dorme(2500); var p = scritti[v.turno] || "BOH", m = v.turno % 4;
        var inp = w.document.querySelector(".up-azione .up-input"); if (!inp) return nota("⚠️ " + n + " non ha il campo della risposta");
        if (m === 3) { w.document.querySelector(".up-passo").click(); return; }
        batti(w, inp, m === 2 ? "Scaldabagno" : p); await foto(n, "risposta-scritta"); inp.parentNode.querySelector(".up-invia").click();
      } else if (v.passo === "stella" && r === "indovina" && !fatto[k] && v.turno % 4 !== 0) {
        fatto[k] = 1; await W.dorme(1500); var t = w.document.querySelector(".up-carta.tocca"); if (t) t.dispatchEvent(new w.PointerEvent("pointerdown", { bubbles: true, cancelable: true }));
      } else if (v.passo === "esito" && !fatto[k]) {
        fatto[k] = 1; if (parole.indexOf(v.parola) >= 0 && nomi.indexOf(n) === 0) nota("⚠️ parola ripetuta " + v.parola); if (nomi.indexOf(n) === 0) parole.push(v.parola);
        await W.dorme(2500); var a = w.document.querySelector(".up-ok"); if (a && !a.disabled) a.click();
      }
    }
    while (Date.now() < fine) {
      var v = V();
      if (o.ricarica && v.turno === o.ricarica.turno && v.passo === "scrivi" && !fatto.ric) { fatto.ric = 1; var tr = Date.now(); await W.ricarica(o.ricarica.nome); if (await W.aspetta(function () { var w = W.finestra(o.ricarica.nome); return w && w.document.querySelector(".up-scena"); }, 20000)) nota(o.ricarica.nome + " ricarica e torna in " + ((Date.now() - tr) / 1000).toFixed(1) + "s"); else nota("⚠️ dopo la ricarica non torna"); W.misuraTel(o.ricarica.nome, o.misure[o.ricarica.nome][0], o.misure[o.ricarica.nome][1], parseInt(document.getElementById("tel-" + o.ricarica.nome).style.left)); await foto(o.ricarica.nome, "dopo-ricarica"); }
      if (o.indietro && v.turno === 1 && v.passo === "scrivi" && !fatto.ind) { fatto.ind = 1; var u = nomi[1], wu = W.finestra(u), ia = wu.SGCuore.indietro.azione(); if (!ia) nota("⚠️ indietro in partita non fa niente"); else { ia(); await W.dorme(500); await foto(u, "indietro-in-partita"); if (!wu.document.querySelector(".conferma-sfondo")) nota("⚠️ indietro senza domanda"); var ib = wu.SGCuore.indietro.azione(); if (ib) ib(); await W.dorme(400); if (wu.document.querySelector(".conferma-sfondo")) nota("⚠️ indietro non chiude la domanda"); if (!wu.document.querySelector(".up-scena")) nota("⚠️ indietro ha perso la partita"); } }
      if (o.arriva && v.turno === o.arriva.turno && !fatto.arr) { fatto.arr = 1; nomi.push(o.arriva.nome); await apri(o.arriva.nome, { hash: "gioco=unaparola&stanza=" + C }); await W.dorme(1500); await foto(o.arriva.nome, "arriva-tardi"); }
      if (o.turni && v.turno > o.turni) break;
      if (v.fase === "fine") {
        await W.dorme(2500); for (i = 0; i < nomi.length; i++) await foto(nomi[i], "fine" + riv); if (!o.rivincita || riv++) break;
        var tR = Date.now(); if (!W.clicca(wP, /Rivincita|Nuova partita/)) { nota("⚠️ niente rivincita"); break; }
        await W.dorme(1500); await foto(nomi[0], "rivincita"); await W.aspetta(function () { return V().fase === "gioco" || W.clicca(wP, /Comincia/); }, 10000);
        if (!await W.aspetta(function () { return V().fase === "gioco"; }, 15000)) { nota("⚠️ la rivincita non parte"); break; } nota("rivincita in " + ((Date.now() - tR) / 1000).toFixed(1) + "s"); await W.dorme(1500); for (i = 0; i < nomi.length; i++) await foto(nomi[i], "rivincita-gioco"); break;
      }
      await Promise.all(nomi.map(mossa)); await fotoCambi(); await W.dorme(80);
    }
    clearInterval(orologio); if (Date.now() >= fine) nota("⚠️ tempo scaduto a " + ult);
    var sc = Object.keys(esiti).map(function (t) { var l = Object.keys(esiti[t]).map(function (n) { return esiti[t][n]; }); return Math.max.apply(null, l) - Math.min.apply(null, l); });
    var tempi = fasi.slice(0, -1).map(function (f, z) { return f.k.split("|").slice(1).join(" ") + " " + (fasi[z + 1].t - f.t).toFixed(1); });
    L.push({ run: run, note: note, tempi: tempi, scarti: sc, parole: parole, errori: W.erroriTel() });
    return ts() + "s · " + note.join(" ; ") + " · scarti ms " + sc.join(",") + " · tempi " + tempi.join(", ") + " · errori " + W.erroriTel().join("/");

    async function locale() {
      var m = (o.misure || {}).Paky || [360, 640], P = await W.apriTel("Paky", { x: 0, prima: prepara }), g = null; W.misuraTel("Paky", m[0], m[1], 0);
      P.__loc = o.locale; var gi = P.SG.giochi ? null : null;
      await foto("Paky", "home"); g = await W.aspetta(function () { return [].filter.call(P.document.querySelectorAll(".tessera"), function (t) { return /Una parola sola/.test(t.textContent); })[0]; }, 8000); if (!g) throw new Error("NO: niente tessera");
      g.click(); await W.dorme(900); await foto("Paky", "come-giocate"); if (W.clicca(P, /Come si gioca/)) { await W.dorme(700); await foto("Paky", "regole"); P.SGCuore.indietro.azione()(); await W.dorme(600); }
      if (!W.clicca(P, /Su questo telefono/i, ".modo-grande") && !W.clicca(P, /Su questo telefono/i)) throw new Error("NO: niente «Su questo telefono»"); await W.dorme(1000); await foto("Paky", "chi-gioca");
      var ri = function () { return P.document.querySelectorAll(".sala-riga input"); };   // (la lista vera sta sotto la schermata «Prepariamo la partita»)
      for (var y = 0; y < 12 && ri().length < o.locale.length; y++) { [].slice.call(P.document.querySelectorAll("button")).filter(function (b) { return /Aggiungi giocatore/.test(b.textContent); })[0].click(); await W.dorme(150); }
      o.locale.forEach(function (nn, h) { batti(P, ri()[h], nn); }); await W.dorme(700); await foto("Paky", "chi-gioca-pieno");
      for (var z = 0; z < 8 && !P.document.querySelector(".up-scena"); z++) {
        [].slice.call(P.document.querySelectorAll("input[type=text]")).filter(vis).forEach(function (c, h) { if (!c.value && o.locale[h]) batti(P, c, o.locale[h]); });
        if (!W.clicca(P, /^\s*(▶ ?)?(Gioca|Comincia|Avanti|Si gioca|Via)/)) { nota("nessun tasto avanti: " + [].filter.call(P.document.querySelectorAll("button"), vis).map(function (b) { return b.textContent.trim(); }).join(" | ").slice(0, 300)); var piu = [].filter.call(P.document.querySelectorAll("button"), vis).filter(function (b) { return /\+|Aggiungi/.test(b.textContent); })[0]; if (piu) piu.click(); }
        await W.dorme(1000); await foto("Paky", "avvio" + z);
      }
      if (!P.document.querySelector(".up-scena")) return "NO: il gioco non parte · " + note.join(" ; ");
      var seg = "", turni = 0, ultimo = "", n = 0, fino = Date.now() + 400000, ind = 0;
      while (Date.now() < fino) {
        var tx = (P.document.body.innerText || "").replace(/\s+/g, " "); if (!P.document.querySelector(".up-scena")) break;
        if (tx.slice(0, 160) !== ultimo) { ultimo = tx.slice(0, 160); await W.dorme(550); tx = P.document.body.innerText.replace(/\s+/g, " "); await foto("Paky", "loc-" + (++n)); }
        var ins = [].filter.call(P.document.querySelectorAll(".up-azione .up-input"), vis);
        if (/Scrivi (DUE|un) indi/.test(tx)) { seg = P.document.querySelector(".up-parola").textContent; ins.forEach(function (c) { batti(P, c, IND[ind++ % IND.length]); }); await foto("Paky", "loc-scritto"); W.clicca(P, /^Fatto/); }
        else if (ins.length && /Che parola è/.test(tx)) { turni++; batti(P, ins[0], turni === 2 ? "Scaldabagno" : seg); await W.dorme(500); W.clicca(P, /Rispondi/); }
        else if (/Quale indizio ti ha aiutato/.test(tx)) { var ca = P.document.querySelector(".up-carta.tocca"); if (ca) ca.dispatchEvent(new P.PointerEvent("pointerdown", { bubbles: true, cancelable: true })); }
        else W.clicca(P, /^(✍️ Si comincia|Sono |✅ Fatto|Avanti ▶|Fine partita)/, ".up-azione button");
        await W.dorme(600);
      }
      await W.dorme(1500); await foto("Paky", "loc-fine"); L.push({ run: run, note: note, errori: W.erroriTel() });
      return ts() + "s locale · " + note.join(" ; ") + " · errori " + W.erroriTel().join("/");
    }
  }
  COPIONE.aggiungi("upmisto", { nome: "Una parola sola: controllo prima del lancio", fai: async function () {
    clearInterval(W.__autoConferma);   // (i telefoni finti dicono «sì» da soli alle domande: qui il tasto indietro si prova davvero)
    var base = W.__pfOpz, out = [], log = [];
    for (var i = 0; i < base.quali.length; i++) {
      try { Object.keys(W.BR.tel).forEach(function (n) { try { W.spegni(n); } catch (e) {} }); } catch (e) {} await W.dorme(i ? 1200 : 0); W.BR.mem = {}; W.__pfLog = [];   // (memoria pulita: la partita di prima ripartiva da sola)
      try { W.__pfOpz = base.quali[i]; out.push(base.quali[i].nome + ": " + (base.quali[i].scen ? await COPIONE.prova(base.quali[i].scen) : await gioca(base.quali[i]))); console.log("[pf] " + out[out.length - 1]); } catch (e) { out.push(base.quali[i].nome + " NO " + e.message); }
      log.push({ nome: base.quali[i].nome, log: W.__pfLog });
    }
    W.__pfOpz = base; W.__pfLog = log; return out.join("\n");
  } });
})();
