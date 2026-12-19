// 🎲 COSA CONTA DAVVERO NELLA GIORNATA (19 dic 2026, il proprietario: «non toccherei manco le percentuali, perché è giusto che pure chi si fa la rosa
// più forte perde… ad esempio se prendo l'attaccante della Juve che gioca contro l'Inter e l'Inter ha la difesa forte, segna di meno… Però contano
// effettivamente davvero? Questa è la mia domanda.»). Solo una MISURA, il gioco non cambia: il motore vero della giornata (una giornata, «Oggi», 4
// squadre) gioca da solo tante volte con rose fatte a caso dal mazzo vero, e per ogni calciatore comprato si segna cosa ha fatto (fantavoto, voto,
// gol) e le cose che chi fa l'asta può guardare: l'avversario, casa o trasferta, rigori, punizioni, angoli, la forza della sua squadra, la quotazione.
// La forza delle squadre (attacco = gol fatti, difesa = gol subiti) si misura dalle stesse giornate simulate (così è quella che usa davvero il motore).
// Uso: await COPIONE.carica("preferiti/asta-fortuna.js"); await COPIONE.prova("fo1")   (--opz n=4000: quante giornate)
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  function media(l, f) { var s = 0, n = 0; l.forEach(function (x) { var v = f(x); if (v != null && !isNaN(v)) { s += v; n++; } }); return n ? s / n : NaN; }
  function r2(x) { return isNaN(x) ? "—" : (Math.round(x * 100) / 100).toFixed(2).replace(".", ","); }
  COPIONE.aggiungi("fo1", { nome: "🎲 Cosa conta davvero nella giornata: avversario, casa, rigori, punizioni, angoli, squadra, quotazione (motore vero, da solo)", fai: async function (opz) {
    var N = (opz && +opz.n) || 4000, w = await W.apriTel("Paky", { x: 0 });
    await w.SG.scaricaGioco("astafanta");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), ag = "function costruisciMazzoFanta(n) {";
    src = src.replace(ag, "FUORI.mazzo = costruisciMazzoFanta; FUORI.cl = classificaFanta; FUORI.slot = FANTA_SLOT; FUORI.val = valoreCalc; FUORI.rig = rigoristaN; FUORI.tir = tiratoriDi; FUORI.norm = normNome; " + ag);
    var F = {}; new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    function caso(a) { return Math.floor(Math.random() * a); }
    function batte(c, tipo) { return F.tir(c.squadra, tipo).some(function (t, i) { return i === 0 && F.norm(t.nome) === F.norm(c.nome); }); }
    var rec = [], gio = [], fatti = {}, subiti = {}, partite = {}, t0 = Date.now();
    for (var i = 0; i < N; i++) {
      var m = F.mazzo(4), g = [0, 1, 2, 3].map(function (k) { return { id: "g" + k, nome: "G" + k, crediti: 0, kit: [] }; });
      ["P", "D", "C", "A"].forEach(function (r) {
        var l = m.filter(function (c) { return c.ruolo === r; }); for (var j = l.length - 1; j > 0; j--) { var z = caso(j + 1), t = l[j]; l[j] = l[z]; l[z] = t; }
        var s = F.slot[r] || 1, k = 0; g.forEach(function (x) { for (var u = 0; u < s; u++) if (l[k]) x.kit.push(Object.assign({ prezzo: 1 }, l[k++])); });
      });
      var SA = {}, righe = F.cl(g, SA, 1, null);
      SA.partite.forEach(function (P) { [[P.c, P.gc, P.gf], [P.f, P.gf, P.gc]].forEach(function (x) { fatti[x[0]] = (fatti[x[0]] || 0) + x[1]; subiti[x[0]] = (subiti[x[0]] || 0) + x[2]; partite[x[0]] = (partite[x[0]] || 0) + 1; }); });
      var primi = righe.filter(function (r) { return r.pos === 1; }), G = { vince: primi.length === 1 ? primi[0].id : null, rose: {} };
      righe.forEach(function (r) {
        G.rose[r.id] = { val: 0, pl: [] };
        r.kit.forEach(function (c, k) {
          var cal = r.gio.cal[k], P = SA.partite.filter(function (x) { return x.c === c.squadra || x.f === c.squadra; })[0]; if (!P || !cal) return;
          var casa = P.c === c.squadra, o = { ru: c.ruolo, sq: c.squadra, avv: casa ? P.f : P.c, casa: casa, val: F.val(c), rig: F.rig(c) === 1, pun: batte(c, "punizioni"), ang: batte(c, "angoli"),
            fv: cal.fv, v: cal.v, gol: cal.ev.filter(function (e) { return e.t === "gol"; }).length, rigG: cal.ev.filter(function (e) { return e.t === "gol" && e.rs; }).length };
          rec.push(o); G.rose[r.id].val += o.val; G.rose[r.id].pl.push(o);
        });
      });
      gio.push(G);
    }
    var sq = Object.keys(partite), att = {}, dif = {}; sq.forEach(function (s) { att[s] = fatti[s] / partite[s]; dif[s] = subiti[s] / partite[s]; });
    function terzi(mappa) { var l = sq.slice().sort(function (a, b) { return mappa[b] - mappa[a]; }), t = Math.round(l.length / 3); return { alto: l.slice(0, t), basso: l.slice(-t) }; }
    var tA = terzi(att), tD = terzi(dif);   // tA.alto = i 6-7 attacchi che segnano di più; tD.alto = le difese che subiscono di più (le più deboli)
    var out = [], ruoli = { A: "attaccante", C: "centrocampista", D: "difensore", P: "portiere" };
    function riga(nome, l1, l2, n1, n2) { return nome + ": " + n1 + " fv " + r2(media(l1, function (x) { return x.fv; })) + " (gol " + r2(media(l1, function (x) { return x.gol; })) + ", voto " + r2(media(l1, function (x) { return x.v; })) + ", " + l1.length + ") · " + n2 + " fv " + r2(media(l2, function (x) { return x.fv; })) + " (gol " + r2(media(l2, function (x) { return x.gol; })) + ", voto " + r2(media(l2, function (x) { return x.v; })) + ", " + l2.length + ")"; }
    ["A", "C"].forEach(function (ru) { var l = rec.filter(function (x) { return x.ru === ru; });
      out.push("AVVERSARIO " + ruoli[ru] + " — " + riga("", l.filter(function (x) { return tD.basso.indexOf(x.avv) >= 0; }), l.filter(function (x) { return tD.alto.indexOf(x.avv) >= 0; }), "contro le difese più forti", "contro le più deboli")); });
    ["D", "P"].forEach(function (ru) { var l = rec.filter(function (x) { return x.ru === ru; });
      out.push("AVVERSARIO " + ruoli[ru] + " — " + riga("", l.filter(function (x) { return tA.alto.indexOf(x.avv) >= 0; }), l.filter(function (x) { return tA.basso.indexOf(x.avv) >= 0; }), "contro gli attacchi più forti", "contro i più deboli")); });
    ["A", "C", "D", "P"].forEach(function (ru) { var l = rec.filter(function (x) { return x.ru === ru; }); out.push("CASA " + ruoli[ru] + " — " + riga("", l.filter(function (x) { return x.casa; }), l.filter(function (x) { return !x.casa; }), "in casa", "fuori")); });
    [["rig", "RIGORISTA (il primo)"], ["pun", "PUNIZIONI (il primo)"], ["ang", "ANGOLI (il primo)"]].forEach(function (k) { ["A", "C"].forEach(function (ru) { var l = rec.filter(function (x) { return x.ru === ru; }); var si = l.filter(function (x) { return x[k[0]]; }); if (si.length > 50) out.push(k[1] + " " + ruoli[ru] + " — " + riga("", si, l.filter(function (x) { return !x[k[0]]; }), "sì", "no") + (k[0] === "rig" ? " · gol su rigore a partita " + r2(media(si, function (x) { return x.rigG; }))  : "")); }); });
    ["A", "C"].forEach(function (ru) { var l = rec.filter(function (x) { return x.ru === ru; }); out.push("SQUADRA " + ruoli[ru] + " — " + riga("", l.filter(function (x) { return tA.alto.indexOf(x.sq) >= 0; }), l.filter(function (x) { return tA.basso.indexOf(x.sq) >= 0; }), "nelle squadre che segnano di più", "in quelle che segnano di meno")); });
    ["D", "P"].forEach(function (ru) { var l = rec.filter(function (x) { return x.ru === ru; }); out.push("SQUADRA " + ruoli[ru] + " — " + riga("", l.filter(function (x) { return tD.basso.indexOf(x.sq) >= 0; }), l.filter(function (x) { return tD.alto.indexOf(x.sq) >= 0; }), "nelle difese più forti", "nelle più deboli")); });
    ["A", "C", "D", "P"].forEach(function (ru) { var l = rec.filter(function (x) { return x.ru === ru; }).sort(function (a, b) { return b.val - a.val; }), t = Math.floor(l.length / 3);
      out.push("QUOTAZIONE " + ruoli[ru] + " — top (≥" + l[t - 1].val + ") fv " + r2(media(l.slice(0, t), function (x) { return x.fv; })) + " gol " + r2(media(l.slice(0, t), function (x) { return x.gol; })) + " · medi fv " + r2(media(l.slice(t, 2 * t), function (x) { return x.fv; })) + " gol " + r2(media(l.slice(t, 2 * t), function (x) { return x.gol; })) + " · scarsi (≤" + l[2 * t].val + ") fv " + r2(media(l.slice(2 * t), function (x) { return x.fv; })) + " gol " + r2(media(l.slice(2 * t), function (x) { return x.gol; }))); });
    // il quadro: su N giornate, quante volte vince la rosa che vale di più e quante quella con gli avversari migliori
    var mGS = media(sq, function (s) { return dif[s]; }), mGF = media(sq, function (s) { return att[s]; }), vV = 0, vM = 0, vE = 0, n = 0, uguali = 0, vUlt = 0;
    gio.forEach(function (G) { if (!G.vince) return; n++;
      var ids = Object.keys(G.rose), byV = ids.slice().sort(function (a, b) { return G.rose[b].val - G.rose[a].val; });
      function match(id) { return G.rose[id].pl.reduce(function (s, x) { return s + (x.ru === "A" || x.ru === "C" ? dif[x.avv] - mGS : mGF - att[x.avv]); }, 0); }
      var byM = ids.slice().sort(function (a, b) { return match(b) - match(a); });
      if (byV[0] === G.vince) vV++; if (byM[0] === G.vince) vM++; if (byV[0] === byM[0]) { uguali++; if (byV[0] === G.vince) vE++; } if (byV[3] === G.vince) vUlt++; });
    out.push("QUADRO su " + n + " giornate a 4 (senza pari): vince la rosa che vale di più " + Math.round(vV / n * 1000) / 10 + "%, l'ultima per valore " + Math.round(vUlt / n * 1000) / 10 + "%, quella con gli avversari migliori " + Math.round(vM / n * 1000) / 10 + "% (a caso sarebbe 25%); quando sono la stessa rosa (" + uguali + " volte) vince " + Math.round(vE / Math.max(1, uguali) * 100) + "%");
    out.push("forza vista nelle giornate: attacchi da " + r2(Math.min.apply(null, sq.map(function (s) { return att[s]; }))) + " a " + r2(Math.max.apply(null, sq.map(function (s) { return att[s]; }))) + " gol a partita, difese da " + r2(Math.min.apply(null, sq.map(function (s) { return dif[s]; }))) + " a " + r2(Math.max.apply(null, sq.map(function (s) { return dif[s]; }))) + " subiti; " + rec.length + " calciatori-partita in " + Math.round((Date.now() - t0) / 1000) + " s");
    return out.join(" ‖ ");
  } });
})();
