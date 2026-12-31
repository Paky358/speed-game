// 🎬 LE AZIONI NUOVE E LA TELECRONACA DI PROVA (31 dic 2026). Uso: prova.js --porta <porta> --carica preferiti/asta-azioni-nuove.js --prova na1,na2,na3
// na1 Online in 2 dall'asta al podio, azioni nuove accese da chi tiene la partita (Giulia ha l'interruttore spento: deve vedere le stesse): sui due
//     telefoni le stesse azioni con lo stesso esito e la stessa classifica; la voce (accesa per tutti i calciatori, solo nella prova) parte SOLO quando
//     la scritta del gol è già sullo schermo, mai prima, con lo stesso urlo sui due telefoni; nessun errore.
// na2 Gli interruttori: azioni nuove accese per tutti (stesso telefono e online), voce solo per IL PAPPONE; i file delle voci ci sono e sono piccoli.
// na3 Come na1 ma con gli interruttori veri: due giocatori qualsiasi, voce mai.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function visibile(e) { return !!e && e.getClientRects().length > 0; }
  function vm(C) { return W.vmDi(C) || {}; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && visibile(b); })[0] || null; }
  function idDi(n) { return n === "Paky" ? "host" : A.mioId(n); }
  function manda(n, m) { var r = W.reteDi(n); if (!r) return false; r.invia(m); return true; }
  function spia(w, nuove) {
    if (nuove != null) w.__AZIONI_NUOVE = nuove; if (nuove != null) w.__VOCE_GOL = true; w.__VOCE_DI = new w.Proxy({}, { get: function (o, k) { return typeof k === "string" && / \(/.test(k) ? "thuram" : undefined; } });
    w.__az = []; w.__annT = []; w.__voci = []; var v = null;
    w.SG_PROVA_ANN = function (o) { w.__annT.push(Date.now()); w.__az.push([o.m, o.c + "-" + o.f, o.et, o.v, o.esito].join("|")); };
    Object.defineProperty(w, "__voceGol", { configurable: true, get: function () { return v; }, set: function (n) {
      v = n; var u = n[n.length - 1], voce = { chi: u[0], urlo: u[1], ora: u[2], dura: u[3], tempo: u[4], subito: scritta(w) }; w.__voci.push(voce); w.setTimeout(function () { voce.dopo = scritta(w); }, 250);
    } });
  }
  function scritta(w) { return qa(w, ".st-msg.on, .st-tv.on").map(function (e) { return e.textContent.trim(); }).join(" | "); }
  COPIONE.aggiungi("na1", { nome: "🎬 Mini Asta online in 2, dall'asta al podio: azioni nuove uguali sui due telefoni, la voce solo a gol già scritto", fai: function () { return online(2, false); } });
  COPIONE.aggiungi("na3", { nome: "🎬 come na1 ma con gli interruttori veri (azioni nuove per tutti, voce spenta): due giocatori qualsiasi, dall'asta al podio", fai: function () { return online(null, null); } });
  async function online(nP, nG) {
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "fanta" }; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    var G = await W.apriTel("Giulia", { hash: "gioco=astafanta&stanza=" + C, x: 185 }); G = W.finestra("Giulia"); spia(P, nP); spia(G, nG);
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 2; }, 20000)) no("Giulia non entra");
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    var fino = Date.now() + 600000, visti = {};
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C), a = v.asta, k = a && a.nCarta + "|" + a.offerta + "|" + a.leaderId;
      if (v.fase !== "asta" || !a || visti[k]) { await W.dorme(200); continue; }
      visti[k] = 1;
      var el = v.giocatori.filter(function (g) { return (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; }).map(function (g) { return g.nome; });
      if (!a.leaderId) { var pr = v.giocatori.filter(function (g) { return el.indexOf(g.nome) >= 0 && g.max >= a.offerta; })[0]; if (pr) { if (pr.nome === "Paky") { var bt = bott(P, ".st-piede .btn", /Lo prendo a/); if (bt) bt.click(); } else if (!manda(pr.nome, { t: "rilancia", n: a.nCarta, prezzo: a.offerta, vista: a.offerta })) delete visti[k]; } }
      else el.forEach(function (n) { if (idDi(n) === a.leaderId) return; if (n === "Paky") { var bp = bott(P, ".st-piede .btn", /^Passo$/); if (bp) bp.click(); } else if (!manda(n, { t: "passa", n: a.nCarta })) delete visti[k]; });
      await W.dorme(250);
    }
    if (vm(C).fase !== "fine") no("l'asta non finisce");
    var tel = [P, G];
    for (var i = 0; i < 2; i++) { var w = tel[i]; if (await W.aspetta(function () { return q(w, ".st-rivela"); }, 20000)) W.clicca(w, /Salta/); }
    var fino2 = Date.now() + 600000;
    while (Date.now() < fino2 && !tel.every(function (x) { return q(x, ".st-gradini"); })) { var bi = bott(P, ".st-pag.on .st-pag-av", /Avanti/); if (bi && !bi.__t) { bi.__t = 1; bi.click(); } await W.dorme(300); }
    if (!tel.every(function (x) { return q(x, ".st-gradini"); })) no("il podio non arriva su tutti e due");
    var ko = [], aP = P.__az, aG = G.__az, NUOVE = /\|(raddoppio|girata|velo|rubata|toccata|recupero|spalla|finta|riprova|pugno)\|/;
    if (aP.length < 5) ko.push("solo " + aP.length + " azioni");
    if (aP.filter(function (x) { return NUOVE.test(x); }).length < 1 && nP) ko.push("nessuna azione nuova: la prova non dice niente");
    if (aP.join() !== aG.join()) ko.push("azioni diverse: Paky " + aP.length + ", Giulia " + aG.length + ", " + aP.filter(function (x) { return aG.indexOf(x) < 0; }).slice(0, 3).join(" ; ") + " / " + aG.filter(function (x) { return aP.indexOf(x) < 0; }).slice(0, 3).join(" ; "));
    var nn = aP.filter(function (x) { return NUOVE.test(x); }).length, pv = P.__voci, gv = G.__voci, f = function (l) { return l.map(function (x) { return x.chi + x.urlo; }).join(); };
    if (!nP && pv.length + gv.length) ko.push("la voce si sente anche senza IL PAPPONE");
    if (f(pv) !== f(gv)) ko.push("voci diverse: " + f(pv) + " / " + f(gv));
    pv.concat(gv).forEach(function (x) { if (!/GOL|DOPPIETTA|TRIPLETTA|POKER|CONVALIDATO/i.test(x.subito + " " + (x.dopo || ""))) ko.push("la voce di " + x.chi + " senza la scritta del gol: «" + x.subito + "» poi «" + x.dopo + "»"); });
    // ⏱️ la voce finisce prima della scritta dell'azione dopo, e mai due insieme
    tel.forEach(function (w, i) { w.__voci.forEach(function (x, j) { var dopo = w.__annT.filter(function (t) { return t > x.ora; })[0], pr = w.__voci[j + 1]; if (x.dura > x.tempo) ko.push("voce più lunga del tempo: " + x.dura + " su " + x.tempo); if (dopo && x.ora + x.dura > dopo) ko.push((i ? "Giulia" : "Paky") + ": la voce di " + x.chi + " finisce " + (x.ora + x.dura - dopo) + " ms dopo l'annuncio"); if (pr && x.ora + x.dura > pr.ora) ko.push("due voci insieme"); }); });
    var err = W.erroriTel(); if (err.length) ko.push("errori: " + err.slice(0, 3).join(" | "));
    var r = aP.length + " azioni uguali sui due telefoni, " + nn + " nuove (" + aP.filter(function (x) { return NUOVE.test(x); }).map(function (x) { return x.split("|").slice(3).join(" "); }).join(", ") + "), voci " + pv.length + " e " + gv.length + (pv[0] ? " (la prima con «" + (pv[0].subito || pv[0].dopo) + "»)" : "") + ", durata/tempo " + pv.map(function (x) { return x.dura + "/" + x.tempo; }).join(" ") + ", podio su tutti e due";
    if (ko.length) no(ko.join(" / ") + " — " + r);
    return r;
  }
  COPIONE.aggiungi("na2", { nome: "🎬 azioni nuove per tutti, voce solo per IL PAPPONE; i file delle voci ci sono e sono piccoli", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), F = {}, ag = "  function costruisciMazzoFanta(n) {", ko = [], tot = 0;
    if (src.split(ag).length !== 2) no("gancio");
    delete w.__AZIONI_NUOVE; delete w.__VOCE_GOL;
    new w.Function("SG", "FUORI", src.replace(ag, "FUORI.az = azioniNuovePer; FUORI.vo = voceGolPer; FUORI.di = VOCE_DI; FUORI.u = VOCE_U; FUORI.sc = voceScelta;\n" + ag))({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    var chi = function (n) { return { nomeProfilo: function () { return n; } }; };
    [["Paky", false], ["", false], ["IL PAPPONE", true]].forEach(function (c) { if (!!F.vo(chi(c[0])) !== c[1]) ko.push("la voce per «" + c[0] + "»: " + F.vo(chi(c[0]))); if (!F.az(chi(c[0]), false) || !F.az(chi(c[0]), true)) ko.push("azioni nuove spente per «" + c[0] + "»"); });
    if (F.vo(null)) ko.push("voce accesa senza profilo");
    var f = Object.keys(F.di).map(function (k) { return F.di[k]; }); F.u.forEach(function (u) { if (f.indexOf(u[0]) < 0) f.push(u[0]); });
    var min = 9e9, conta = {}; Object.keys(F.di).forEach(function (chi) { for (var ms = 600; ms <= 5000; ms += 50) for (var m = 1; m <= 30; m++) { var pz = F.sc({ voceMs: ms, e: { chi: chi, m: m, t: "gol", v: "cross" }, m: m, p: m % 10, P: { c: "Inter", f: "Roma" }, chi: [] }), d = 0; if (!pz) continue; pz.forEach(function (q) { d += q[2] - q[1]; }); if (d * 1000 > ms - 150) ko.push("voce di " + d + " s in " + ms + " ms"); min = Math.min(min, ms); if (ms === 3000) conta[pz[0].join()] = 1; } });
    for (var i = 0; i < f.length; i++) { var r = await fetch("/suoni/telecronaca/" + f[i] + ".mp3"); if (!r.ok) { ko.push("manca " + f[i]); continue; } var n = (await r.arrayBuffer()).byteLength; tot += n; if (n > 40000) ko.push(f[i] + " pesa " + n); }
    if (ko.length) no(ko.join(" / "));
    return "azioni per tutti, voce solo IL PAPPONE; " + f.length + " file, " + Math.round(tot / 1024) + " KB in tutto; la voce parte da " + min + " ms di tempo in su, a 3 s " + Object.keys(conta).length + " urli diversi";
  } });
})();
