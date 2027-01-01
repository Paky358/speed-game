// 📣 IL GOL CHE FA RUMORE (1 gen 2027, interruttore GOL_RUMORE in asta.js): rete, curva e panchina dopo il gol.
// Uso: await COPIONE.carica("preferiti/asta-rumore.js"); await COPIONE.prova("rm1")
// rm1 Niente spoiler, pixel per pixel: la stessa azione col gol, la parata, il palo, la traversa e il fuori è la stessa immagine finché il pallone fa la stessa strada.
// rm2 Il gol buono che passa dal VAR e il gol annullato: la stessa immagine per tutta l'azione E per tutta l'attesa (la festa non dice niente prima della decisione).
// rm3 Esulta la parte giusta (curva e panchina di chi ha segnato, casa e ospiti), e dopo «annullato» quella di chi difendeva.
// rm4 I suoni: il fruscio dei fischi e della folla si crea ancora (1 gen 2027: l interruttore aveva lo stesso nome della sua memoria, e le prove mute non se ne accorgevano).
(function () {
  "use strict";
  var W = window, no = COPIONE.aiuti.no;
  async function prepara() {
    var w = await W.apriTel("Paky", { x: 0 }), F = {}; w.SGCuore.precarica("astafanta");
    if (!await W.aspetta(function () { return w.SG_FANTA_CALCIATORI && w.SG_FANTA_SQUADRE && w.SG_FANTA_STATISTICHE && w.SG_FANTA_RUOLI; }, 20000)) no("i dati del fanta non arrivano");
    var src = (await (await fetch("/js/games/asta.js?" + Date.now())).text()).replace(/\r\n/g, "\n"), ag = "  function costruisciMazzoFanta(n) {";
    if (src.split(ag).length !== 2) no("non trovo il mazzo del fanta");
    src = src.replace(ag, "FUORI.fruscio = rumore; FUORI.cl = classificaFanta; FUORI.lista = listaMomenti; FUORI.momento = momentoSerieA; FUORI.campo = campoAzioni; FUORI.taglio = taglioGiornata; FUORI.scena = scena; FUORI.carica = caricaSpalti; FUORI.SPALTI = SPALTI; FUORI.rumoreDi = rumoreDi; FUORI.festaCasa = festaCasa; FUORI.lungo = lungo;\n" + ag);
    new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    F.carica(); if (!await W.aspetta(function () { return F.SPALTI.stato === 2; }, 15000)) no("gli spalti non arrivano");
    var S = w.SGAstaAspetto; ["movimento", "inquadratura", "luci", "dettagli", "campoNuovo", "rumore"].forEach(function (k) { S[k](true); });
    var d = w.document, box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:412px;height:760px;z-index:99999"; d.body.appendChild(box);
    var az = F.campo(function (t, a) { var e = d.createElement(t); if (a && a.class) e.className = a.class; return e; }, box); az.ps = true; az.misura();
    var cv = box.querySelector("canvas"), ora = w.Date.now(); w.Date.now = function () { return ora; };   // (l'ora ferma: cambia solo quello che cambia nell'azione)
    return { w: w, F: F, az: az, cv: cv, foto: function (sc, p) { az.foto(sc, p); return cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data; } };
  }
  // quanti pixel distinguono le due scene SOLO con la novità accesa (quelli diversi anche da spenta non li ha aggiunti lei)
  function inPiu(X, a, b, p) {
    var S = X.w.SGAstaAspetto, f = function (on, s) { S.rumore(on); return X.foto(s, p).slice(); }, a1 = f(true, a), b1 = f(true, b), a0 = f(false, a), b0 = f(false, b), n = 0, d = function (x, y, i) { return Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 12; };
    for (var i = 0; i < a1.length; i += 4) if (d(a1, b1, i) && !d(a0, b0, i)) n++; S.rumore(true); return n;
  }
  function momenti(X, quante) {   // i momenti di giornate vere di Napoli-Milan, con la funzione che ne rifà la scena cambiando l'evento
    var F = X.F, w = X.w, mr = w.Math.random, xr = 1, out = []; w.Math.random = function () { xr = (xr * 1103515245 + 12345) % 2147483648; return xr / 2147483648; };
    var ROSE = [["Milinkovic-Savic V.|Napoli|P", "Di Lorenzo|Napoli|D", "Zambo Anguissa|Napoli|C", "Pulisic|Milan|C", "Hojlund|Napoli|A"], ["Maignan|Milan|P", "Tomori|Milan|D", "Modric|Milan|C", "Barella|Inter|C", "Thuram|Inter|A"]];
    try { for (var g = 0; g < quante; g++) {
      xr = 4242 + g * 7919; var gl = ROSE.map(function (r, i) { return { id: "g" + i, nome: "G" + i, crediti: 0, kit: r.map(function (k) { k = k.split("|"); return { nome: k[0], squadra: k[1], ruolo: k[2], prezzo: 1 }; }) }; });
      var SA = {}, righe = F.cl(gl, SA, 1, [[["Napoli", "Milan"]]]), lista = F.lista(SA, righe, function (r) { return r.gio; }, false); F.taglio(lista);
      lista.forEach(function (x) { if (x && x.e && x.P && x.e.t === "gol") out.push({ x: x, righe: righe }); });
    } } finally { w.Math.random = mr; }
    return out;
  }
  function scenaDi(X, M, cambia) {
    var x = {}, k, sc0 = null; for (k in M.x) x[k] = M.x[k]; x.e = {}; for (k in M.x.e) x.e[k] = M.x.e[k]; for (k in cambia) x.e[k] = cambia[k]; x.sc = null;
    var fc = {}, col = {}; M.righe.forEach(function (r) { fc[r.id] = null; col[r.id] = "#e0225a"; });
    X.F.momento({ righe: M.righe, fuori: {}, facce: fc, colP: col, gk: null, opz: {}, az: null, gioVel: 1, gufi: {}, soloScene: function (sc) { sc0 = sc; } }, x, 0, null); return sc0;
  }
  COPIONE.aggiungi("rm1", { nome: "Fanta, il gol che fa rumore: fino al tiro la stessa immagine in ogni esito", fai: async function () {
    var X = await prepara(), ko = [], foto = 0, V = ["cross", "angolo", "unodue", "contro", "pallonetto", "fuori", "slalom", "punizione", "tapin", "centrocampo", "mischia", "testa", "incrocio", "miracolo", "assedio", "ultimo", "secondopalo", "presa", "tuffo", "vuota", "tre", "filtrante", "rasoterra", "giro", "muro", "corta", "volee", "pressing", "laterale", "papera", "glt", "ribattuta", "fuga", "rimessa", "rimessalunga", "cambio", "fascia", "adue", "tikitaka", "sponda", "centrovuota", "lampo", "raddoppio", "girata", "velo", "rubata", "toccata", "recupero", "spalla", "finta", "riprova", "pugno", "fuga+lancio"];
    V.forEach(function (v, iv) { [-1, 1].forEach(function (ve) {
      var S = ["gol", "parata", "palo", "traversa", "fuori"].map(function (es) { var s = X.F.scena(es === "gol" ? "gol" : "occ", v, es, null, { tira: "T", passa: "P", para: "p" }, { verso: ve, lato: iv % 2 ? 1 : -1, seme: 7919 * (iv + 3), lento: true }); s.sqN = { A: iv % 2 ? "Milan" : "Napoli", D: iv % 2 ? "Napoli" : "Milan" }; s.sqCasa = "Napoli"; s.sqFuori = "Milan"; return s; });
      for (var p = 0.02; p < 1; p += 0.13) { for (var i = 1; i < S.length; i++) {
        var uguale = true; for (var t = 0; t <= p + 0.03; t += 0.005) { var a = X.F.lungo(S[0].palla, t, true), b = X.F.lungo(S[i].palla, t, true); if (Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) + Math.abs((a[3] || 0) - (b[3] || 0)) > 1e-4) { uguale = false; break; } }
        if (!uguale || (S[0].rete != null && p >= S[0].rete)) continue; foto++; var n = inPiu(X, S[0], S[i], p); if (n > 40) ko.push(v + " " + ve + " " + i + " a " + p.toFixed(2) + ": " + n + " pixel");
      } }
    }); });
    if (foto < 200) no("troppo pochi confronti: " + foto); if (ko.length) no(ko.length + " differenze: " + ko.slice(0, 8).join(" · ")); return "OK: " + foto + " confronti, la novità non aggiunge niente prima dell'esito";
  } });
  COPIONE.aggiungi("rm2", { nome: "Fanta, il gol che fa rumore: il gol annullato è identico a quello buono fino alla decisione del VAR", fai: async function () {
    var X = await prepara(), ko = [], foto = 0, quanti = 0;
    momenti(X, 30).forEach(function (M) {
      if (quanti >= 12) return; var A, B; try { A = scenaDi(X, M, { varOk: "fallo" }); B = scenaDi(X, M, { t: "ann", perche: "fallo", varOk: null }); } catch (e) { return; } if (!A || !B || A.rete == null || B.rete == null) return; quanti++;
      [A.rete - 0.05, A.rete + 0.03, A.rete + 0.1, A.rete + 0.2, 1, 1.4, 2.2, 3.5].forEach(function (p) { [A, B].forEach(function (s) { s.oltre = Math.max(0, p - 1); }); foto++; var n = inPiu(X, A, B, Math.min(1, p)); if (n > 40) ko.push(M.x.e.m + "' " + A.v + " a " + p.toFixed(2) + ": " + n + " pixel"); });
    });
    if (quanti < 8) no("pochi gol: " + quanti); if (ko.length) no(ko.length + " differenze: " + ko.slice(0, 8).join(" · ")); return "OK: " + quanti + " gol, " + foto + " confronti uguali, anche durante l'attesa del VAR";
  } });
  COPIONE.aggiungi("rm3", { nome: "Fanta, il gol che fa rumore: esulta la parte giusta", fai: async function () {
    var X = await prepara(), ko = [], visti = { c: 0, f: 0 };
    momenti(X, 30).forEach(function (M) {
      var s = scenaDi(X, M, {}); if (!s || s.rete == null || visti.c + visti.f > 40) return; var e = M.x.e, P = M.x.P, sq = s.sqN.A, casa = sq === P.c;
      if (X.F.rumoreDi(s, s.rete - 0.001)) ko.push("festa prima del gol"); var r = X.F.rumoreDi(s, s.rete + 0.05); if (!r || r.sq !== "A" || X.F.festaCasa(s, r) !== casa) ko.push(e.m + "' " + sq + ": esulta la parte sbagliata");
      visti[casa ? "c" : "f"]++; var pr = []; X.w.SG_PROVA_RIS = function (o) { pr.push(o); };
      var s2 = X.az.conStacco(s, 0.8); X.az.foto(s2, 1); X.w.SG_PROVA_RIS = null; pr.forEach(function (o) { var su = (o.o.braccia || 0) > 0.5; if (su !== (o.lr === "A")) ko.push(e.m + "' panchina " + o.s + " " + (su ? "esulta" : "ferma")); }); if (!pr.length) ko.push("nessuno in panchina");
      s.oltre = 3; if (!X.F.rumoreDi(s, 1)) ko.push("la festa si ferma prima della decisione"); s.spegne = 3; s.oltre = 3.6; if (X.F.rumoreDi(s, 1)) ko.push("dopo «annullato» chi aveva segnato esulta ancora"); s.oltre = 0; s.spegne = null;
      var s3 = {}; for (var k in s) s3[k] = s[k]; s3.dopoVar = { sq: "D", ph: 1.05, p: 1 }; var r3 = X.F.rumoreDi(s3, 1); if (!r3 || r3.sq !== "D") ko.push("dopo l'annullato non esulta chi difendeva");
    });
    if (!visti.c || !visti.f) no("mancano gol di casa o degli ospiti: " + JSON.stringify(visti)); if (ko.length) no(ko.length + ": " + ko.slice(0, 8).join(" · ")); return "OK: " + visti.c + " gol di casa, " + visti.f + " degli ospiti";
  } });
  COPIONE.aggiungi("rm4", { nome: "Fanta, il gol che fa rumore: il fruscio dei suoni si crea ancora", fai: async function () {
    var X = await prepara(), b = X.F.fruscio({ sampleRate: 100, createBuffer: function (c, n) { var d = new Float32Array(n); return { length: n, getChannelData: function () { return d; } }; } });
    if (!b || typeof b !== "object" || b.length !== 200 || !b.getChannelData(0).some(function (v) { return v; })) no("il fruscio non è un suono: " + String(b)); return "OK: il fruscio c è";
  } });
})();
