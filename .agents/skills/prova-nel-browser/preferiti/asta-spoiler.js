// PROVA DEGLI SPOILER DELLA GIORNATA DEL FANTA (2 nov 2026, il proprietario: «gli spoiler sistemali già adesso»).
// Uso (dopo copione-prova.js): await COPIONE.carica("preferiti/asta-spoiler.js"); await COPIONE.prova("sp1")
//
// sp1 Per ogni azione (cross, angolo, uno-due, contropiede, pallonetto, tiro da fuori, slalom, punizione, tap-in, da centrocampo
//     e le scene da finale) e 300 semi: la stessa azione col gol, la parata, il palo, la traversa, il fuori, l'alto e il salvataggio
//     sulla linea. Fino a quando il pallone prende strade diverse, TUTTI (giocatori, portiere, difensori: dove sono e cosa fanno)
//     devono essere identici, e anche il rallentatore e la telecamera: niente difensore che c'è solo quando salva, niente passettino del portiere che dice da che parte va,
//     niente uscita del portiere solo nei gol. In più: le occasioni da centrocampo esistono (non solo i gol).
//     (12 dic 2026, il proprietario: «quando viene ammonito parte da più lontano e ci mette più tempo»: sp1 guardava solo i tiri della stessa scena
//     (gol, parata, palo…), mai un fallo col cartellino contro lo stesso fallo senza, né i tempi. Ora anche i FALLI: per ogni modo di fare fallo,
//     tutto quello che in campo si vede uguale (la stessa scena: giallo, rosso, senza cartellino, «già ammonito» col rosso o che si salva; il
//     pressing anche col tiro e col gol) è identico fino al contatto (fischio, cartellino, tiro) e ha gli stessi tempi di annuncio, pausa e azione.)
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  async function motore(w) {   // il file del gioco con le funzioni di dentro portate fuori (solo per la prova), dentro il telefono w
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), fuori = {};
    var aggancio = "function costruisciMazzoFanta(n) {";
    if (src.indexOf(aggancio) < 0) no("non trovo il mazzo del fanta nel file del gioco");
    src = src.replace(aggancio, "FUORI.scena = scena; FUORI.nomeSotto = nomeSottoPiedi; FUORI.tempi = tempiEv; FUORI.comeVista = comeVista; " + aggancio);
    new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, fuori);
    return fuori;
  }
  function dove(pts, t, n) {   // dove sta a quel momento (fra un punto e l'altro, in linea retta)
    if (!pts.length) return null;
    if (t <= pts[0][0]) return pts[0].slice(1, n);
    for (var i = 1; i < pts.length; i++) if (t <= pts[i][0]) { var a = pts[i - 1], b = pts[i], k = b[0] > a[0] ? (t - a[0]) / (b[0] - a[0]) : 1; return a.slice(1, n).map(function (v, j) { return v + (b[j + 1] - v) * k; }); }
    return pts[pts.length - 1].slice(1, n);
  }
  function posa(pose, t) { var q = {}; pose.forEach(function (p) { if (p[0] <= t) q = p[1]; }); return JSON.stringify(q); }
  function diversi(a, b) { if (!a || !b) return a !== b; for (var i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 1e-6) return true; return false; }
  COPIONE.aggiungi("sp1", { nome: "Fanta, la giornata: fino al tiro ogni azione è identica qualunque cosa succeda (niente spoiler)", fai: async function (opz) {   // (opz.solo: ["muro"] = solo quelle azioni, per rifare in fretta un pezzo)
    var w = await W.apriTel("Paky", { x: 0 }), M = await motore(w), ko = [], prove = 0, nomiVisti = 0;
    var SCENE = ["cross", "angolo", "unodue", "contro", "pallonetto", "fuori", "slalom", "punizione", "tapin", "centrocampo", "mischia", "testa", "incrocio", "miracolo", "assedio", "ultimo",
      "secondopalo", "presa", "tuffo", "vuota", "tre", "filtrante", "rasoterra", "giro", "muro", "corta", "volee",
      "pressing", "laterale", "papera", "glt", "ribattuta", "fuga", "rimessa", "rimessalunga", "cambio", "fascia", "adue", "tikitaka", "sponda", "centrovuota", "lampo", "raddoppio", "girata", "velo", "rubata", "toccata", "recupero", "spalla", "finta", "riprova", "pugno", "fuga+lancio"];   // (2 dic 2026: la fuga che parte dal lancio lungo del portiere)   // (22 nov 2026, gruppo 2: la punizione dalla fascia in porta, la punizione a due, il tiki-taka, la sponda, la porta vuota da centrocampo, il gol lampo)   // (22 nov 2026: il cambio di gioco; le varianti del gruppo 1 sono dentro le scene di sempre, dal seme: angolo corto, finta, dribbling, cross… o tiro, scavetto, palo-palo…)   // (15 nov 2026: la fuga da centrocampo, le rimesse)   // (14 nov 2026 sera: anche la ribattuta, col gol e parata) (11-12 nov 2026: le azioni nuove; la punizione sotto la barriera è dentro «punizione», un seme su cinque)
    var ESITI = ["gol", "parata", "palo", "traversa", "fuori", "alto", "linea"];
    if (opz && opz.solo) SCENE = opz.solo;
    SCENE.forEach(function (v) {
      for (var seme = 1; seme <= 300; seme++) {
        var et = { tira: "Tira", passa: "Passa", para: "Para" }, op = { verso: 1, lato: seme % 2 ? 1 : -1, seme: seme * 7919, lento: true, lancio: v.indexOf("+lancio") > 0 }, v1 = v.split("+")[0];
        var sc = ESITI.map(function (es) { return M.scena(es === "gol" ? "gol" : "occ", v1, es, null, et, op); });
        prove++;
        sc.forEach(function (s, i) {
          if (!i) return;
          var g = sc[0], qui = v + " seme " + seme + " gol/" + ESITI[i];
          var cam = function (x) { return JSON.stringify([x.lento && x.lento[0], x.lento && x.lento[2], x.zoomFine, x.tz]); };
          if (cam(s) !== cam(g)) ko.push(qui + ": rallentatore o telecamera diversi " + cam(g) + " / " + cam(s));
          if (s.attori.length !== g.attori.length) { ko.push(qui + ": " + g.attori.length + " giocatori in campo contro " + s.attori.length); return; }
          var tPalla = 1;   // quando il pallone prende un'altra strada
          for (var t = 0; t <= 1; t += 0.0025) if (diversi(dove(g.palla, t, 4), dove(s.palla, t, 4))) { tPalla = t; break; }
          // 🏷️ (14 nov 2026) il nome di chi ha il pallone: fino al tiro compare e svanisce uguale (chi e quanto si vede)
          var tNomi = Math.min(tPalla, g.paf != null ? g.paf : 1, s.paf != null ? s.paf : 1, g.rete != null ? g.rete : 1, s.rete != null ? s.rete : 1), tutti = function () { return true; };
          for (var tn = 0; tn < tNomi - 0.0025; tn += 0.0025) { var na = M.nomeSotto(g, tn, tutti), nb = M.nomeSotto(s, tn, tutti); if (JSON.stringify(na && [na.i, Math.round(na.al * 1000)]) !== JSON.stringify(nb && [nb.i, Math.round(nb.al * 1000)])) { ko.push(qui + ": il nome di chi ha il pallone diverso a " + tn.toFixed(3) + " (" + JSON.stringify(na) + " / " + JSON.stringify(nb) + ")"); break; } if (na) nomiVisti++; }
          for (t = 0; t < tPalla - 0.0025; t += 0.0025) {
            for (var k = 0; k < g.attori.length; k++) {
              var a = g.attori[k], b = s.attori[k];
              if (a.sq !== b.sq || a.chi !== b.chi || diversi(dove(a.pts, t, 3), dove(b.pts, t, 3)) || posa(a.pose, t) !== posa(b.pose, t)) {
                ko.push(qui + ": " + (a.sq === "pD" ? "il portiere" : a.sq === "D" ? "un difensore" : "un giocatore") + " (n° " + k + ") diverso a " + t.toFixed(3) + ", il pallone solo da " + tPalla.toFixed(3)); t = 2; break;
              }
            }
          }
        });
      }
    });
    // 🟨 (12 dic 2026) i FALLI: per ogni modo, i casi che si vedono con la stessa scena (comeVista) identici fino al contatto, e coi tempi uguali
    var CONTATTO = { entrata: 0.5, pressing: 0.5, maglia: 0.5 }, perFam = {};   // (dove si vede già l'esito: l'entrata pulita o il fallo, il pallone rubato in pressing, la maglia che si toglie o no; come in es2)
    var COME = ["entrata", "tattico", "proteste", "simula", "reazione", "ultimo", "pressing", "gomitata", "spintoni", "maglia", "tempo", "manoc"], falli = 0;
    COME.forEach(function (c) {
      var casi = [{ t: "amm", come: c }, { t: "esp", come: c }, { t: "rec", come: c, nv: 1 }].concat(c === "entrata" || c === "pressing" ? [{ t: "esp", come: c, dg: 1 }, { t: "rec", come: c, dg: 1, nv: 1 }] : []);   // (il «già ammonito» c'è solo come entrata o in pressing)
      if (c === "ultimo") casi = casi.filter(function (e) { return e.t !== "rec"; });   // (il fallo da ultimo uomo senza cartellino non esiste)
      for (var seme = 1; seme <= 120; seme++) {
        var fam = {};
        casi.forEach(function (e) {
          var cd = M.comeVista(e), sc = null;   // (la scena che si vede: il furto pulito in pressing è un'entrata, tranne col «già ammonito»)
          try { sc = M.scena(e.t, null, "gol", null, { fallo: "Chi" }, { verso: 1, lato: seme % 2 ? 1 : -1, seme: seme * 7919, lento: true, come: cd }); } catch (er) { ko.push("fallo " + c + " " + e.t + ": " + (er && er.message)); return; }
          (fam[cd] = fam[cd] || []).push({ e: e, sc: sc, T: M.tempi(e).slice(0, 3).join("/") });
        });
        if (c === "pressing") ["gol", "occ"].forEach(function (tt) { var sc = M.scena(tt, "pressing", tt === "gol" ? "gol" : "parata", null, { tira: "Chi", para: "Para" }, { verso: 1, lato: seme % 2 ? 1 : -1, seme: seme * 7919, lento: true, come: "pressing" }); (fam.pressing = fam.pressing || []).push({ e: { t: tt }, sc: sc, T: M.tempi({ t: tt }).slice(0, 3).join("/") }); });
        // (chi guarda sa già che è ammonito: il secondo giallo e il «si salva» devono stare nella STESSA scena. Il difetto del 12 dic: col
        //  pressing il secondo giallo era il pressing e il «si salva» un'entrata)
        var famDg = Object.keys(fam).filter(function (k) { return fam[k].some(function (z) { return z.e.dg; }); });
        if (famDg.length > 1 && seme === 1) ko.push("fallo " + c + ": il «già ammonito» in due scene diverse (" + famDg.join(", ") + ")");
        Object.keys(fam).forEach(function (k) {
          var l = fam[k], g = l[0];
          for (var i = 1; i < l.length; i++) {
            var s = l[i], qui = "fallo " + c + " (" + k + ") seme " + seme + " " + g.e.t + (g.e.dg ? "-dg" : "") + "/" + s.e.t + (s.e.dg ? "-dg" : "") + (s.e.nv ? "-senza" : ""); falli++;
            if (g.T !== s.T) { ko.push(qui + ": tempi diversi " + g.T + " / " + s.T); continue; }
            if (s.sc.attori.length !== g.sc.attori.length) { ko.push(qui + ": " + g.sc.attori.length + " in campo contro " + s.sc.attori.length); continue; }
            var fin = Math.min.apply(null, [g.sc, s.sc].map(function (z) { return Math.min(z.fischi && z.fischi.length ? z.fischi[0] : 1, z.dunque != null ? z.dunque : 1, z.calcio != null ? z.calcio : 1, CONTATTO[k] != null ? CONTATTO[k] : 1); }));
            for (var t = 0; t < fin - 0.01; t += 0.0025) {
              for (var q = 0; q < g.sc.attori.length; q++) {
                var a = g.sc.attori[q], b = s.sc.attori[q];
                if (a.sq !== b.sq || diversi(dove(a.pts, t, 3), dove(b.pts, t, 3)) || posa(a.pose, t) !== posa(b.pose, t)) { var kf = c + "/" + k + " " + g.e.t + (g.e.dg ? "-dg" : "") + "~" + s.e.t + (s.e.dg ? "-dg" : "") + (s.e.nv ? "-senza" : ""); if (!perFam[kf]) { perFam[kf] = 1; ko.push(qui + ": diverso a " + t.toFixed(3) + " (contatto a " + fin.toFixed(3) + ")"); } else perFam[kf]++; t = 2; break; }
              }
            }
          }
        });
      }
    });
    // le occasioni da centrocampo ci sono (prima solo i gol): se ne contano nella giornata vera? (rare: si guarda solo che la scena regga)
    if (ko.length) no(ko.length + " differenze prima del tiro: " + ko.slice(0, 14).join(" · "));
    if (nomiVisti < 1000) no("il nome di chi ha il pallone non compare quasi mai (" + nomiVisti + ")");
    return SCENE.length + " azioni × 300 semi × 7 esiti (" + prove * 6 + " confronti): prima che il pallone cambi strada tutti identici, anche il nome di chi ha il pallone; falli: " + falli + " confronti identici fino al contatto, stessi tempi";
  } });
})();
