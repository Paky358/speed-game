// 🏟️ L'Arena · il motore della partita (2 dic 2026).
// Solo regole, niente disegno: chi tiene la partita calcola una fase alla volta (il bagno di sangue, un giorno, una notte)
// e manda a tutti gli eventi. Lo stato è un oggetto semplice (si salva per la ripresa e passa al vice).
// Gira anche fuori dal browser (simulazioni: D:\SG-arena-prove\motore\sim.js).
(function (radice) {
  "use strict";

  // ---------------- il caso col seme (lo stato del caso sta nella partita: P.rs) ----------------
  function R(P) { P.rs = (P.rs + 0x6D2B79F5) >>> 0; var t = P.rs; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function prob(P, p) { return R(P) < p; }
  function pesca(P, lista) { return lista[Math.floor(R(P) * lista.length)]; }
  function pescaPeso(P, lista, peso) {
    var tot = 0, i, w = [];
    for (i = 0; i < lista.length; i++) { w.push(Math.max(0, peso(lista[i]))); tot += w[i]; }
    if (tot <= 0) return null;
    var r = R(P) * tot;
    for (i = 0; i < lista.length; i++) { r -= w[i]; if (r < 0) return lista[i]; }
    return lista[lista.length - 1];
  }
  function mescola(P, a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R(P) * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  // ---------------- la mappa: i luoghi e i sentieri ----------------
  var POSTI = ["forz", "vetta", "vulc", "bosco", "lago", "palude", "rovine", "grotte", "relitto"];
  var ARCHI = [["forz", "vetta"], ["forz", "bosco"], ["forz", "lago"], ["forz", "rovine"], ["forz", "grotte"], ["vetta", "bosco"], ["vetta", "vulc"],
    ["vulc", "lago", "ponte"], ["bosco", "palude"], ["palude", "rovine"], ["grotte", "relitto"], ["lago", "relitto"]];
  // acqua, cibo, nascondersi, riparo, oggetti (0-3); freddo di notte, vista lontano, gas, malattia
  var LUOGO = {
    forz: { acqua: 0, cibo: 1, nasc: 0, riparo: 0, ogg: 3 },
    vetta: { acqua: 0, cibo: 0, nasc: 1, riparo: 1, ogg: 0, freddo: 1, vista: 1 },
    vulc: { acqua: 0, cibo: 0, nasc: 1, riparo: 1, ogg: 2, gas: 1 },
    bosco: { acqua: 1, cibo: 3, nasc: 2, riparo: 2, ogg: 1 },
    lago: { acqua: 3, cibo: 2, nasc: 0, riparo: 0, ogg: 0 },
    palude: { acqua: 2, cibo: 1, nasc: 3, riparo: 0, ogg: 0, malattia: 1 },
    rovine: { acqua: 0, cibo: 0, nasc: 2, riparo: 2, ogg: 2 },
    grotte: { acqua: 1, cibo: 0, nasc: 3, riparo: 3, ogg: 1 },
    relitto: { acqua: 0, cibo: 2, nasc: 1, riparo: 1, ogg: 3 }
  };
  // le 12 pedane intorno al Forziere: dove scappa chi non corre alle armi
  var PEDANA = ["vetta", "vetta", "lago", "lago", "lago", "grotte", "grotte", "rovine", "rovine", "bosco", "bosco", "vetta"];

  // ---------------- gli oggetti ----------------
  var OGG = {
    coltello: { arma: 1.0 }, lancia: { arma: 1.3 }, ascia: { arma: 1.7 }, arco: { arma: 1.2, lontano: 1 }, pistola: { arma: 2.4, lontano: 1 },
    kit: { cura: 1 }, cibo: { cibo: 1 }, borraccia: { acqua: 1 }, corda: { utile: 1 }, tagliola: { trappola: 1 }
  };
  var DONI = ["coltello", "arco", "pistola", "kit", "cibo", "borraccia", "corda", "tagliola"];
  var BOTTINO = {
    forz: ["coltello", "coltello", "lancia", "lancia", "ascia", "ascia", "arco", "arco", "kit", "kit", "kit", "cibo", "cibo", "cibo", "borraccia", "borraccia", "borraccia", "corda", "corda", "tagliola", "tagliola"],
    relitto: ["pistola", "cibo", "cibo", "corda", "kit", "coltello"], rovine: ["coltello", "lancia", "tagliola", "corda", "ascia"],
    vulc: ["ascia", "pistola", "tagliola"], bosco: ["lancia", "cibo", "corda"], grotte: ["coltello", "kit", "borraccia"],
    vetta: ["corda"], lago: ["borraccia"], palude: ["cibo"]
  };
  var BANCHETTO = ["ascia", "arco", "pistola", "kit", "kit", "cibo", "cibo", "borraccia", "borraccia", "lancia"];

  // ---------------- i quattro tipi ----------------
  // forza in combattimento, voglia di attaccare, furbizia (agguati, trappole, nascondersi, rubare, tradire), fortuna, simpatia (alleanze)
  var TIPO = {
    forte: { forza: 3.0, aggr: .50, furbo: .2, fort: .2, simp: .3 },
    furbo: { forza: 2.3, aggr: .32, furbo: 1, fort: .3, simp: .4 },
    fortuna: { forza: 2.0, aggr: .26, furbo: .3, fort: .85, simp: .5 },
    simpa: { forza: 2.0, aggr: .18, furbo: .3, fort: .4, simp: 1 }
  };

  var MAX_GRUPPO = 4;

  // ---------------- la partita ----------------
  // lista: 24 sfidanti { nome, gen: "m"|"f", tipo: "forte"|"furbo"|"fortuna"|"simpa", cp: 0-11 } (due per coppia)
  function nuova(lista, opz) {
    opz = opz || {};
    var P = {
      v: 1, rs: (opz.seme >>> 0) || 1, f: 0, g: 0, tipo: "via", n: 0, fine: 0, vince: -1,
      pr: 1, crudo: opz.crudo !== false,
      s: [], posti: {}, rotti: [], gruppi: {}, gid: 0, alleanze: [], chiusi: [], fatti: {},
      ultimaVista: {}, storia: []
    };
    lista.forEach(function (x, i) {
      P.s.push({ i: i, nome: x.nome, gen: x.gen === "f" ? "f" : "m", tipo: TIPO[x.tipo] ? x.tipo : "simpa", cp: x.cp, vivo: 1, posto: "forz",
        hp: 3, sete: 0, fame: 0, ogg: [], nasc: 0, gruppo: -1, uccisi: 0, rancore: {}, riparo: "", morto: null, ped: x.cp });
    });
    POSTI.forEach(function (p) { P.posti[p] = { ogg: (BOTTINO[p] || []).slice(), trappole: [] }; });
    return P;
  }

  // ---------------- aiuti ----------------
  function vivi(P) { return P.s.filter(function (s) { return s.vivo; }); }
  function aperto(P, p) { return P.chiusi.indexOf(p) < 0; }
  function vicini(P, p) {
    var r = [];
    ARCHI.forEach(function (a) {
      var rotto = a[2] === "ponte" && P.rotti.indexOf("ponte") >= 0;
      if (rotto) return;
      if (a[0] === p && aperto(P, a[1])) r.push(a[1]);
      if (a[1] === p && aperto(P, a[0])) r.push(a[0]);
    });
    return r;
  }
  function distanze(P, da) {
    var d = {}; d[da] = 0; var coda = [da];
    while (coda.length) { var p = coda.shift(); vicini(P, p).forEach(function (q) { if (d[q] === undefined) { d[q] = d[p] + 1; coda.push(q); } }); }
    return d;
  }
  function verso(P, da, a) { // il primo passo da «da» verso «a» (o null)
    if (da === a) return null;
    var d = distanze(P, a), best = null;
    vicini(P, da).forEach(function (q) { if (d[q] !== undefined && (best === null || d[q] < d[best])) best = q; });
    return best;
  }
  function armaDi(s, lontano) {
    var b = null;
    s.ogg.forEach(function (o) { var x = OGG[o]; if (x && x.arma && (!lontano || x.lontano) && (!b || x.arma > OGG[b].arma)) b = o; });
    return b;
  }
  function potenza(s) {
    var t = TIPO[s.tipo], a = armaDi(s);
    return (t.forza + (a ? OGG[a].arma : 0)) * (.55 + .15 * s.hp);
  }
  function togli(s, o) { var k = s.ogg.indexOf(o); if (k >= 0) s.ogg.splice(k, 1); }
  function alleati(P, a, b) { return a.gruppo >= 0 && a.gruppo === b.gruppo; }
  // pos: dove sono tutti in quel momento (una cifra per sfidante, l'indice in POSTI; «9» = già fuori), per la mappa
  function ev(P, E, o) { o.n = ++P.n; o.f = P.f; o.imp = o.imp || 0; o.pos = P.s.map(function (s) { return s.vivo ? POSTI.indexOf(s.posto) : 9; }).join(""); E.push(o); return o.n; }

  function lasciaGruppo(P, s) {
    if (s.gruppo < 0) return;
    var g = P.gruppi[s.gruppo];
    if (g) {
      g.m = g.m.filter(function (i) { return i !== s.i; });
      if (g.m.length < 2) {
        P.alleanze.push({ m: g.tutti.slice(), da: g.nato, a: P.f });
        g.m.forEach(function (i) { P.s[i].gruppo = -1; });
        delete P.gruppi[s.gruppo];
      }
    }
    s.gruppo = -1;
  }
  function unisci(P, a, b) { // b entra nel gruppo di a (o nasce un gruppo)
    if (a.gruppo < 0) { var id = ++P.gid; P.gruppi[id] = { m: [a.i], tutti: [a.i], nato: P.f }; a.gruppo = id; }
    var g = P.gruppi[a.gruppo];
    if (b.gruppo >= 0) lasciaGruppo(P, b);
    g.m.push(b.i); if (g.tutti.indexOf(b.i) < 0) g.tutti.push(b.i); b.gruppo = a.gruppo;
  }
  function muore(P, E, s, da, come, o, extra) {
    if (!s.vivo) return;
    s.vivo = 0; s.hp = 0;
    s.morto = { f: P.f, n: P.n, da: da ? da.i : -1, come: come, o: o || "" }; // n: il momento che l'ha messo fuori (l'ultimo creato)
    P.posti[s.posto].ogg = P.posti[s.posto].ogg.concat(s.ogg); s.ogg = [];
    if (da) da.uccisi++;
    lasciaGruppo(P, s);
    // il compagno di coppia non dimentica
    P.s.forEach(function (c) { if (c.vivo && c.cp === s.cp && c.i !== s.i && da && da.i !== c.i) c.rancore[da.i] = { k: "compagno", n: extra && extra.n || 0, chi: s.i }; });
  }

  // ---------------- il combattimento ----------------
  // esiti: uccide, ferisce (la vittima scappa ferita), scappa (la vittima scappa illesa), respinge (chi attacca resta ferito), ribalta (chi attacca muore)
  function scontro(P, E, a, b, opz) {
    opz = opz || {};
    var pa = potenza(a) * (opz.sorpresa ? 1.6 : 1) * (opz.rancore ? 1.15 : 1), pb = potenza(b) * (b.nasc ? 1.1 : 1);
    var fb = TIPO[b.tipo].fort, arma = opz.arma || armaDi(a, opz.lontano) || "";
    var x = { lontano: opz.lontano ? 1 : 0 }, n;
    if (opz.lg) x.lg = opz.lg;
    if (opz.perche) x.perche = opz.perche;
    if (opz.chi !== undefined) x.chi = opz.chi; // vendetta: il compagno eliminato
    if (opz.ro) x.ro = opz.ro; // vendetta: la cosa rubata
    if (opz.sorpresa) x.sorp = 1;
    var vince = R(P) < pa / (pa + pb * (opz.sorpresa ? .6 : 1));
    if (vince) {
      var uccide = R(P) < (opz.lontano ? .55 : opz.via ? .78 : .62) * P.pr * (b.hp <= 1 ? 1.6 : 1) * (1 - .25 * fb) + (opz.sorpresa ? .2 : 0);
      if (uccide) {
        x.esito = "uccide";
        n = ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, p: a.posto, p2: b.posto, x: x, imp: 3 });
        muore(P, E, b, a, opz.k || "attacca", arma, { n: n });
        return "uccide";
      }
      if (R(P) < .65) {
        b.hp -= 1 + (R(P) < .3 ? 1 : 0);
        x.esito = "ferisce";
        n = ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, p: a.posto, p2: b.posto, x: x, imp: 2 });
        if (b.hp <= 0) { muore(P, E, b, a, "ferite", arma, { n: n }); x.esito = "uccide"; return "uccide"; }
        b.rancore[a.i] = { k: "ferito", n: n };
        if (!opz.lontano) scappa(P, b);
        return "ferisce";
      }
      x.esito = "scappa";
      n = ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, p: a.posto, p2: b.posto, x: x, imp: 1 });
      b.rancore[a.i] = { k: "attacco", n: n };
      if (!opz.lontano) scappa(P, b);
      return "scappa";
    }
    if (opz.lontano) { x.esito = "manca"; ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, p: a.posto, p2: b.posto, x: x, imp: 1 }); b.rancore[a.i] = { k: "attacco", n: P.n }; return "manca"; }
    if (R(P) < .18 * Math.min(1.5, P.pr)) {
      x.esito = "ribalta";
      var ab = armaDi(b) || "";
      n = ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, o2: ab, p: a.posto, x: x, imp: 3 });
      muore(P, E, a, b, "ribalta", ab, { n: n });
      return "ribalta";
    }
    x.esito = "respinge";
    a.hp -= 1;
    n = ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, p: a.posto, x: x, imp: 2 });
    if (a.hp <= 0) { muore(P, E, a, b, "ribalta", armaDi(b) || "", { n: n }); x.esito = "ribalta"; return "ribalta"; }
    b.rancore[a.i] = { k: "attacco", n: n };
    return "respinge";
  }
  function scappa(P, s) {
    var v = vicini(P, s.posto);
    if (v.length) { s.posto = pesca(P, v); s.nasc = 0; if (s.gruppo >= 0) lasciaGruppo(P, s); }
  }

  // ---------------- il regista ----------------
  // quanti dovrebbero essere ancora in gara alla fase f (0 = via, 1 = giorno 1, 2 = notte 1, …): così la partita dura 10-15 minuti
  function attesi(f) { if (f <= 0) return 24; return Math.max(1.6, 2 + 15 * Math.pow(Math.max(0, 1 - (f - 1) / 11), 1.1)); }
  function regola(P) {
    var n = vivi(P).length, t = attesi(P.f), d = n - t, pr = 1 + .055 * (P.f > 0 ? Math.min(P.f, 14) : 0);
    if (d > 0) pr *= Math.min(2.4, 1 + .11 * d); else pr *= Math.max(.35, Math.pow(.86, -d));
    P.pr = pr;
  }

  // ---------------- gli eventi speciali (la stretta) ----------------
  function chiudi(P, E, posti, tipo) {
    posti = posti.filter(function (p) { return aperto(P, p); });
    if (!posti.length) return;
    P.chiusi = P.chiusi.concat(posti);
    var dentro = vivi(P).filter(function (s) { return posti.indexOf(s.posto) >= 0; });
    var n = ev(P, E, { k: "speciale", x: { tipo: tipo, posti: posti }, a: dentro.map(function (s) { return s.i; }), imp: 3 });
    dentro.forEach(function (s) {
      var via = vicini(P, s.posto);
      var resta = !via.length || R(P) < (s.hp <= 1 ? .45 : .14) * (1 - .6 * TIPO[s.tipo].fort);
      if (resta) {
        var m = ev(P, E, { k: "stretta", a: [s.i], p: s.posto, x: { tipo: tipo, lg: n }, imp: 3 });
        muore(P, E, s, null, tipo, "", { n: m });
      } else {
        var da = s.posto; s.posto = pesca(P, via); s.nasc = 0;
        if (R(P) < .35) ev(P, E, { k: "fuga", a: [s.i], p: da, p2: s.posto, x: { tipo: tipo, lg: n }, imp: 1 });
      }
    });
    P.posti[posti[0]].trappole = [];
  }
  function speciali(P, E) {
    var n = vivi(P).length, giorno = P.tipo === "giorno", F = P.fatti;
    if (giorno && !F.banchetto && P.g >= 2 && P.g <= 3 && n >= 9 && (P.g === 3 || R(P) < .5)) {
      F.banchetto = 1;
      P.posti.forz.ogg = P.posti.forz.ogg.concat(BANCHETTO);
      ev(P, E, { k: "speciale", x: { tipo: "banchetto" }, p: "forz", imp: 3 });
      P.banchetto = P.f;
    }
    if (giorno && !F.mare && (n <= 13 || P.g >= 4)) { F.mare = 1; chiudi(P, E, ["palude", "relitto"], "mare"); return; }
    if (giorno && !F.eruzione && F.mare && (n <= 10 || P.g >= 5)) { F.eruzione = 1; chiudi(P, E, ["vulc"], "eruzione"); return; }
    if (giorno && !F.frana && F.eruzione && (n <= 8 || P.g >= 6)) { F.frana = 1; chiudi(P, E, ["vetta"], "frana"); return; }
    if (giorno && !F.nebbia && F.frana && (n <= 5 || P.g >= 7)) { F.nebbia = 1; chiudi(P, E, ["bosco", "grotte"], "nebbia"); return; }
    if (giorno && !F.ultima && F.nebbia && (n <= 3 || P.g >= 8)) { F.ultima = 1; chiudi(P, E, ["rovine", "lago"], "ultima"); return; }
    // le bestie: di notte, dalla seconda, una volta ogni tanto, in un posto con gente
    if (!giorno && P.g >= 2 && (F.bestie || 0) < 2 && R(P) < .22 * Math.min(1.6, P.pr)) {
      var pieni = POSTI.filter(function (p) { return p !== "forz" && aperto(P, p) && vivi(P).some(function (s) { return s.posto === p; }); });
      if (pieni.length) {
        F.bestie = (F.bestie || 0) + 1;
        var p = pesca(P, pieni), k = ev(P, E, { k: "speciale", x: { tipo: "bestie" }, p: p, imp: 3 });
        vivi(P).filter(function (s) { return s.posto === p; }).forEach(function (s) {
          var salvo = (s.riparo === p ? .5 : 0) + (s.nasc ? .2 : 0) + .3 * TIPO[s.tipo].fort;
          if (R(P) < salvo) return;
          if (R(P) < .42 * Math.min(1.5, P.pr)) { var m = ev(P, E, { k: "bestie", a: [s.i], p: p, x: { esito: "uccide", lg: k }, imp: 3 }); muore(P, E, s, null, "bestie", "", { n: m }); }
          else { s.hp -= 1; var mb = ev(P, E, { k: "bestie", a: [s.i], p: p, x: { esito: s.hp <= 0 ? "uccide" : "ferisce", lg: k }, imp: s.hp <= 0 ? 3 : 2 }); if (s.hp <= 0) muore(P, E, s, null, "bestie", "", { n: mb }); }
        });
      }
    }
  }

  // ---------------- il bagno di sangue ----------------
  function via(P, E) {
    var tutti = vivi(P), corre = [], scappano = [];
    tutti.forEach(function (s) {
      var t = TIPO[s.tipo], pc = .32 + .45 * t.aggr + .15 * t.fort;
      if (R(P) < pc) corre.push(s); else scappano.push(s);
    });
    // le coppie che scappano insieme si alleano (spesso)
    var perCp = {};
    scappano.forEach(function (s) { (perCp[s.cp] = perCp[s.cp] || []).push(s); });
    Object.keys(perCp).forEach(function (cp) {
      var c = perCp[cp];
      if (c.length === 2 && R(P) < .62) { unisci(P, c[0], c[1]); c[1].posto = c[0].posto = PEDANA[c[0].ped]; ev(P, E, { k: "via_insieme", a: [c[0].i, c[1].i], p: c[0].posto, imp: 2 }); c[0].fatto = c[1].fatto = 1; }
    });
    scappano.forEach(function (s) {
      if (s.fatto) return;
      s.posto = PEDANA[s.ped];
      var preso = R(P) < .35 + .3 * TIPO[s.tipo].fort ? prendi(P, s, "forz") : "";
      ev(P, E, { k: "via_scappa", a: [s.i], p: s.posto, o: preso, imp: preso && OGG[preso].arma ? 1 : 0 });
    });
    // al Forziere: si prende e ci si scontra
    mescola(P, corre).forEach(function (s) { var o = prendi(P, s, "forz"); s.preso = o; });
    var giri = 0;
    while (giri++ < 3) {
      var qui = corre.filter(function (s) { return s.vivo && s.posto === "forz"; });
      if (qui.length < 2) break;
      mescola(P, qui).forEach(function (a) {
        if (!a.vivo || a.posto !== "forz") return;
        var bers = qui.filter(function (b) { return b.vivo && b !== a && b.posto === "forz" && b.cp !== a.cp && !alleati(P, a, b); });
        if (!bers.length) return;
        var voglia = (.58 + .6 * TIPO[a.tipo].aggr) * (armaDi(a) ? 1.25 : .8) / giri;
        if (R(P) < voglia) scontro(P, E, a, pescaPeso(P, bers, function (b) { return 1 / potenza(b); }), { k: "via_scontro", via: true });
      });
    }
    corre.forEach(function (s) {
      if (!s.vivo) return;
      if (s.posto === "forz" && R(P) < .55) { var v = vicini(P, "forz"); s.posto = pesca(P, v); }
      if (s.preso && !s.evVia) ev(P, E, { k: "via_prende", a: [s.i], o: s.preso, p: s.posto, imp: OGG[s.preso].arma ? 1 : 0 });
      delete s.preso;
    });
    tutti.forEach(function (s) { delete s.fatto; });
  }
  function prendi(P, s, p) {
    var mucchio = P.posti[p].ogg;
    if (!mucchio.length) return "";
    var t = TIPO[s.tipo];
    var o = pescaPeso(P, mucchio, function (x) {
      var d = OGG[x];
      if (d.arma) return (armaDi(s) ? .3 : 1.6) * (1 + t.aggr);
      if (d.cura) return s.hp < 3 ? 2 : .6;
      if (d.trappola) return .4 + t.furbo;
      return .8;
    });
    if (!o) return "";
    mucchio.splice(mucchio.indexOf(o), 1);
    if (s.ogg.length >= 3) { // si tiene le cose migliori
      var peggio = s.ogg.reduce(function (m, x) { return (OGG[x].arma || .5) < (OGG[m].arma || .5) ? x : m; });
      togli(s, peggio); P.posti[p].ogg.push(peggio);
    }
    s.ogg.push(o);
    return o;
  }

  // ---------------- un giorno o una notte ----------------
  function muovi(P, E) {
    var notte = P.tipo === "notte";
    var gruppiFatti = {};
    vivi(P).forEach(function (s) {
      if (s.gruppo >= 0 && gruppiFatti[s.gruppo]) return;
      var t = TIPO[s.tipo], qui = s.posto;
      // di notte ci si muove poco
      if (notte && R(P) > .25) return;
      var opz = [qui].concat(vicini(P, qui));
      var dove = pescaPeso(P, opz, function (p) {
        if (!aperto(P, p)) return 0;
        var L = LUOGO[p], gente = vivi(P).filter(function (x) { return x.posto === p && x !== s && !alleati(P, s, x); }).length;
        var w = p === qui ? 1.6 : 1;
        w *= 1 + .9 * Math.max(0, s.sete - 1) * L.acqua / 3;
        w *= 1 + .5 * Math.max(0, s.fame - 2) * L.cibo / 3;
        if (s.hp <= 1) w *= 1 + .5 * (L.nasc + L.riparo) / 3;
        var caccia = t.aggr * P.pr * (armaDi(s) ? 1.3 : .7);
        w *= Math.max(.3, 1 + gente * (caccia - .35) * .5);
        if (P.banchetto === P.f && p === "forz") w *= 1 + 2.5 * t.aggr + .8 * t.fort;
        Object.keys(s.rancore).forEach(function (k) { var b = P.s[k]; if (b.vivo && b.posto === p) w *= 1.8; });
        if (L.gas) w *= .7;
        if (P.chiusi.length && p === "forz") w *= 1 + .25 * P.chiusi.length;
        return w;
      });
      if (dove && dove !== qui) {
        var chi = s.gruppo >= 0 ? P.gruppi[s.gruppo].m.map(function (i) { return P.s[i]; }) : [s];
        if (s.gruppo >= 0) gruppiFatti[s.gruppo] = 1;
        // il ponte: chi lo attraversa può trovarci qualcuno che taglia le corde
        var ponte = (qui === "vulc" && dove === "lago") || (qui === "lago" && dove === "vulc");
        if (ponte && P.rotti.indexOf("ponte") < 0) {
          var taglia = vivi(P).filter(function (x) { return (x.posto === qui || x.posto === dove) && chi.indexOf(x) < 0 && !alleati(P, x, s) && (armaDi(x) === "coltello" || armaDi(x) === "ascia") && TIPO[x.tipo].furbo >= .3; });
          if (taglia.length && R(P) < .5) {
            var c = pesca(P, taglia);
            P.rotti.push("ponte");
            var cade = chi.filter(function () { return R(P) > .45 * (1 + TIPO[s.tipo].fort) / 2; });
            var n = ev(P, E, { k: "ponte", a: [c.i], v: chi.map(function (x) { return x.i; }), m: cade.map(function (x) { return x.i; }), p: qui, p2: dove, imp: 3 });
            cade.forEach(function (x) { muore(P, E, x, c, "ponte", armaDi(c), { n: n }); });
            chi.forEach(function (x) { if (x.vivo) { x.hp = Math.max(1, x.hp - 1); x.rancore[c.i] = { k: "ponte", n: n }; } });
            return;
          }
        }
        chi.forEach(function (x) { x.posto = dove; x.nasc = 0; });
        if (R(P) < .18) ev(P, E, { k: "muove", a: chi.map(function (x) { return x.i; }), p: qui, p2: dove, imp: 0 });
      }
    });
  }

  function trappole(P, E) {
    vivi(P).forEach(function (s) {
      var T = P.posti[s.posto].trappole;
      for (var i = 0; i < T.length; i++) {
        var tr = T[i];
        if (tr.di === s.i || alleati(P, s, P.s[tr.di])) continue;
        if (R(P) < .3 * (1 - .55 * TIPO[s.tipo].furbo) * (1 - .3 * TIPO[s.tipo].fort)) {
          T.splice(i, 1);
          var di = P.s[tr.di];
          if (R(P) < .55 * P.pr || s.hp <= 1) { var n = ev(P, E, { k: "trappola", a: [tr.di], v: [s.i], p: s.posto, x: { esito: "uccide", lg: tr.n }, imp: 3 }); muore(P, E, s, di, "trappola", "tagliola", { n: n }); }
          else { s.hp -= 2; var m = ev(P, E, { k: "trappola", a: [tr.di], v: [s.i], p: s.posto, x: { esito: "ferisce", lg: tr.n }, imp: 2 }); if (s.hp <= 0) muore(P, E, s, di, "trappola", "tagliola", { n: m }); else s.rancore[tr.di] = { k: "trappola", n: m }; }
          return;
        }
      }
    });
  }

  function incontri(P, E) {
    var notte = P.tipo === "notte";
    POSTI.forEach(function (p) {
      var qui = mescola(P, vivi(P).filter(function (s) { return s.posto === p; }));
      if (qui.length < 2) return;
      qui.forEach(function (a) {
        if (!a.vivo || a.posto !== p || a.agito) return;
        var t = TIPO[a.tipo];
        var altri = qui.filter(function (b) { return b.vivo && b !== a && b.posto === p && !b.agito; });
        if (!altri.length) return;
        // tradire un alleato
        var amici = altri.filter(function (b) { return alleati(P, a, b); });
        var nVivi = vivi(P).length;
        if (amici.length && P.g >= 2) {
          var g = P.gruppi[a.gruppo], durata = P.f - g.nato;
          var pt = (.02 + .07 * t.furbo) * (nVivi <= 6 ? 3.2 : nVivi <= 10 ? 1.6 : 1) * Math.min(2, .5 + durata / 6) * P.pr * (notte ? 1.3 : 1);
          if (R(P) < pt) {
            var b = pesca(P, amici), lg = g.n || 0;
            lasciaGruppo(P, a);
            a.agito = 1;
            if (R(P) < .75) scontro(P, E, a, b, { k: "tradisce", sorpresa: true, lg: lg, perche: durata });
            else { var o = b.ogg.length ? pesca(P, b.ogg) : ""; if (o) { togli(b, o); a.ogg.push(o); } scappa(P, a); var n = ev(P, E, { k: "abbandona", a: [a.i], v: [b.i], o: o, p: p, x: { lg: lg, durata: durata }, imp: 2 }); b.rancore[a.i] = { k: "abbandona", n: n }; }
            return;
          }
        }
        var nemici = altri.filter(function (b) { return !alleati(P, a, b) && !b.nasc; });
        var nascosti = altri.filter(function (b) { return !alleati(P, a, b) && b.nasc; });
        if (nascosti.length && R(P) < .25 + .5 * t.furbo) nemici = nemici.concat(nascosti);
        if (!nemici.length) return;
        // vendetta
        var odiati = nemici.filter(function (b) { return a.rancore[b.i]; });
        if (odiati.length && R(P) < .55 * Math.min(1.6, P.pr)) {
          var v = pesca(P, odiati), r = a.rancore[v.i];
          a.agito = 1; v.agito = 1;
          scontro(P, E, a, v, { k: "vendetta", lg: r.n, perche: r.k, chi: r.chi, ro: r.o, rancore: true, sorpresa: notte && R(P) < .5 });
          delete a.rancore[v.i];
          return;
        }
        // attaccare
        var stessa = function (b) { return b.cp === a.cp ? .35 : 1; };
        var voglia = t.aggr * P.pr * (armaDi(a) ? 1.25 : .6) * (notte ? (.6 + .8 * t.furbo) : 1) * (a.hp <= 1 ? .4 : 1) * .62;
        if (R(P) < voglia) {
          var bersaglio = pescaPeso(P, nemici, function (b) { return stessa(b) / Math.pow(potenza(b), 1.3) * (TIPO[b.tipo].simp > .9 ? .7 : 1); });
          if (bersaglio) {
            a.agito = 1; bersaglio.agito = 1;
            scontro(P, E, a, bersaglio, { sorpresa: notte && R(P) < .25 + .5 * t.furbo });
            return;
          }
        }
        // allearsi
        var liberi = nemici.filter(function (b) { return !b.agito; });
        if (liberi.length && (a.gruppo < 0 || P.gruppi[a.gruppo].m.length < MAX_GRUPPO)) {
          var b2 = pesca(P, liberi);
          var pa = (.06 + .14 * t.simp + .1 * TIPO[b2.tipo].simp) * (b2.cp === a.cp ? 2.2 : 1) * (nVivi > 8 ? 1 : .35) * (a.rancore[b2.i] || b2.rancore[a.i] ? .1 : 1);
          if (b2.gruppo >= 0 && P.gruppi[b2.gruppo].m.length + (a.gruppo >= 0 ? P.gruppi[a.gruppo].m.length : 1) > MAX_GRUPPO) pa = 0;
          if (R(P) < pa) {
            if (b2.gruppo >= 0 && a.gruppo < 0) unisci(P, b2, a); else unisci(P, a, b2);
            var g2 = P.gruppi[a.gruppo];
            var n2 = ev(P, E, { k: "alleanza", a: [a.i, b2.i], m: g2.m.slice(), p: p, x: { coppia: b2.cp === a.cp ? 1 : 0 }, imp: 2 });
            if (!g2.n) g2.n = n2;
            a.agito = b2.agito = 1;
            return;
          }
        }
        // rubare
        if (R(P) < .07 * t.furbo * P.pr) {
          var ricchi = nemici.filter(function (b) { return b.ogg.length; });
          if (ricchi.length) {
            var c = pesca(P, ricchi), o = pesca(P, c.ogg);
            togli(c, o); a.ogg.push(o); a.agito = 1;
            var n3 = ev(P, E, { k: "ruba", a: [a.i], v: [c.i], o: o, p: p, imp: 2 });
            c.rancore[a.i] = { k: "ruba", n: n3, o: o };
          }
        }
      });
    });
  }

  function lontano(P, E) { // arco e pistola: anche il posto accanto
    vivi(P).forEach(function (a) {
      if (!a.vivo || a.agito) return;
      var arma = armaDi(a, true);
      if (!arma) return;
      if (R(P) > .14 * TIPO[a.tipo].aggr * 2 * P.pr) return;
      var bers = vivi(P).filter(function (b) { return vicini(P, a.posto).indexOf(b.posto) >= 0 && !alleati(P, a, b) && !b.nasc && b.cp !== a.cp; });
      if (!bers.length) return;
      var b = pesca(P, bers);
      a.agito = 1;
      scontro(P, E, a, b, { lontano: true, arma: arma });
    });
  }

  function attivita(P, E) {
    var notte = P.tipo === "notte";
    vivi(P).forEach(function (s) {
      var L = LUOGO[s.posto], t = TIPO[s.tipo], cose = [];
      // bere e mangiare
      if (L.acqua && s.sete >= 1) { s.sete = 0; if (L.malattia && R(P) < .18 * (1 - .5 * t.fort)) { s.hp -= 1; ev(P, E, { k: "natura", a: [s.i], p: s.posto, x: { causa: "malattia", esito: s.hp <= 0 ? "uccide" : "ferisce" }, imp: s.hp <= 0 ? 3 : 2 }); if (s.hp <= 0) muore(P, E, s, null, "malattia"); } else cose.push("beve"); }
      else if (s.sete >= 2 && s.ogg.indexOf("borraccia") >= 0) { s.sete = 0; togli(s, "borraccia"); cose.push("borraccia"); }
      if (!s.vivo) return;
      if (L.cibo && s.fame >= 2 && R(P) < .4 + .15 * L.cibo) { s.fame = 0; cose.push(s.posto === "lago" ? "pesca" : s.posto === "bosco" ? "caccia" : "mangia"); }
      else if (s.fame >= 3 && s.ogg.indexOf("cibo") >= 0) { s.fame = 0; togli(s, "cibo"); cose.push("mangia"); }
      if (s.hp <= 1 && s.ogg.indexOf("kit") >= 0) { s.hp = 3; togli(s, "kit"); ev(P, E, { k: "cura", a: [s.i], o: "kit", p: s.posto, imp: 1 }); }
      if (s.agito) return;
      // una cosa da fare
      var scelta = pescaPeso(P, ["cerca", "riparo", "nascondi", "trappola", "niente"], function (c) {
        if (c === "cerca") return notte ? .2 : .8 * (P.posti[s.posto].ogg.length ? 1.4 : .5) * (1 + t.fort);
        if (c === "riparo") return L.riparo && s.riparo !== s.posto ? (notte ? 1 : .5) * L.riparo / 2 : 0;
        if (c === "nascondi") return L.nasc ? (.3 + .7 * t.furbo) * L.nasc / 2 * (s.hp <= 1 ? 2 : 1) : 0;
        if (c === "trappola") return s.ogg.indexOf("tagliola") >= 0 ? .5 + 1.5 * t.furbo : 0;
        return .7;
      });
      if (scelta === "cerca") {
        var o = "";
        if (P.posti[s.posto].ogg.length && R(P) < .45 + .4 * t.fort) o = prendi(P, s, s.posto);
        if (o) ev(P, E, { k: "trova", a: [s.i], o: o, p: s.posto, imp: OGG[o].arma ? 1 : 0 });
        else if (cose.length && R(P) < .5) ev(P, E, { k: cose[0], a: [s.i], p: s.posto, imp: 0 });
      } else if (scelta === "riparo") { s.riparo = s.posto; ev(P, E, { k: "riparo", a: [s.i], p: s.posto, imp: 0 }); }
      else if (scelta === "nascondi") { s.nasc = 1; if (R(P) < .4) ev(P, E, { k: "nascondi", a: [s.i], p: s.posto, imp: 0 }); }
      else if (scelta === "trappola") { togli(s, "tagliola"); var n = ev(P, E, { k: "trappola_mette", a: [s.i], o: "tagliola", p: s.posto, imp: 1 }); P.posti[s.posto].trappole.push({ di: s.i, n: n }); }
      else if (cose.length && R(P) < .35) ev(P, E, { k: cose[0], a: [s.i], p: s.posto, imp: 0 });
    });
  }

  function corpo(P, E) {
    var notte = P.tipo === "notte";
    vivi(P).forEach(function (s) {
      var L = LUOGO[s.posto], t = TIPO[s.tipo];
      s.sete += notte ? .5 : 1; s.fame += notte ? .3 : .6;
      if (s.sete >= 4 && R(P) < .45) { s.hp -= 1; ev(P, E, { k: "natura", a: [s.i], p: s.posto, x: { causa: "sete", esito: s.hp <= 0 ? "uccide" : "ferisce" }, imp: s.hp <= 0 ? 3 : 1 }); if (s.hp <= 0) muore(P, E, s, null, "sete"); }
      else if (s.fame >= 6 && R(P) < .3) { s.hp -= 1; ev(P, E, { k: "natura", a: [s.i], p: s.posto, x: { causa: "fame", esito: s.hp <= 0 ? "uccide" : "ferisce" }, imp: s.hp <= 0 ? 3 : 1 }); if (s.hp <= 0) muore(P, E, s, null, "fame"); }
      if (!s.vivo) return;
      if (notte && L.freddo && s.riparo !== s.posto && R(P) < .45 * (1 - .4 * t.fort)) { s.hp -= 1; ev(P, E, { k: "natura", a: [s.i], p: s.posto, x: { causa: "freddo", esito: s.hp <= 0 ? "uccide" : "ferisce" }, imp: s.hp <= 0 ? 3 : 1 }); if (s.hp <= 0) muore(P, E, s, null, "freddo"); }
      else if (L.gas && R(P) < .1) { s.hp -= 1; ev(P, E, { k: "natura", a: [s.i], p: s.posto, x: { causa: "gas", esito: s.hp <= 0 ? "uccide" : "ferisce" }, imp: s.hp <= 0 ? 3 : 1 }); if (s.hp <= 0) muore(P, E, s, null, "gas"); }
      if (!s.vivo) return;
      if (notte && s.hp < 3 && s.riparo === s.posto && R(P) < .5) s.hp++;
      if (!notte) s.nasc = 0;
    });
  }

  function colore(P, E) { // chi non si è visto da un po' ha una riga sua (senza conseguenze)
    var visti = {};
    E.forEach(function (e) { (e.a || []).concat(e.v || []).forEach(function (i) { visti[i] = 1; }); });
    vivi(P).forEach(function (s) {
      if (visti[s.i]) return;
      var at = P.f - (P.ultimaVista[s.i] === undefined ? -1 : P.ultimaVista[s.i]);
      if (at >= 2 || R(P) < .2) ev(P, E, { k: "colore", a: [s.i], p: s.posto, x: { hp: s.hp, sete: s.sete >= 3 ? 1 : 0, solo: s.gruppo < 0 ? 1 : 0 }, imp: 0 });
    });
  }

  // il regista sceglie cosa si vede: tutti gli eventi importanti, più qualcuno di contorno per chi non si vede da un po'
  function scegli(P, E) {
    var maxF = P.tipo === "via" ? 18 : P.tipo === "notte" ? 7 : 11, minF = P.tipo === "notte" ? 3 : 5;
    E.forEach(function (e) { e.vis = e.imp >= 2 ? 1 : 0; });
    var nVis = E.filter(function (e) { return e.vis; }).length;
    var resto = E.filter(function (e) { return !e.vis; }).sort(function (a, b) {
      var pa = a.imp * 10 + attesa(P, a), pb = b.imp * 10 + attesa(P, b); return pb - pa;
    });
    for (var i = 0; i < resto.length; i++) {
      var at = attesa(P, resto[i]);
      if (nVis < minF || at >= 3 || ((resto[i].imp >= 1 || at >= 3) && nVis < maxF)) { resto[i].vis = 1; nVis++; }
    }
    E.forEach(function (e) { if (e.vis) (e.a || []).concat(e.v || []).forEach(function (i) { P.ultimaVista[i] = P.f; }); });
    return E;
  }
  function attesa(P, e) { var m = 0; (e.a || []).forEach(function (i) { m = Math.max(m, P.f - (P.ultimaVista[i] === undefined ? -1 : P.ultimaVista[i])); }); return m; }

  // i regali del pubblico: arrivano all'inizio del giorno
  function regali(P, E, lista) {
    var dati = [];
    (lista || []).forEach(function (r) {
      var s = P.s[r.a];
      if (!s || !s.vivo || DONI.indexOf(r.o) < 0) return;
      if (r.o === "kit" && s.hp < 3) s.hp = 3; else if (r.o === "borraccia") { s.sete = 0; s.hp = Math.min(3, s.hp + 1); } else if (r.o === "cibo") { s.fame = 0; s.hp = Math.min(3, s.hp + 1); }
      else { if (s.ogg.length >= 4) s.ogg.shift(); s.ogg.push(r.o); }
      dati.push({ a: s.i, o: r.o, da: r.da || "" });
    });
    if (dati.length) ev(P, E, { k: "regali", a: dati.map(function (d) { return d.a; }), x: { lista: dati }, imp: 2 });
  }

  // il duello degli ultimi due (al Forziere)
  function duello(P, E) {
    var d = vivi(P);
    d.forEach(function (s) { s.posto = "forz"; });
    var a = d[0], b = d[1];
    var pa = potenza(a) * (1 + .15 * TIPO[a.tipo].fort), pb = potenza(b) * (1 + .15 * TIPO[b.tipo].fort);
    var vA = R(P) < pa / (pa + pb), w = vA ? a : b, l = vA ? b : a;
    var arma = armaDi(w) || "";
    var n = ev(P, E, { k: "duello", a: [w.i], v: [l.i], o: arma, o2: armaDi(l) || "", p: "forz", imp: 3, vis: 1 });
    muore(P, E, l, w, "duello", arma, { n: n });
    P.fine = 1; P.vince = w.i;
  }

  // ---------------- una fase ----------------
  // regali: [{ a: indice dello sfidante, o: dono, da: nome di chi lo manda }] (si danno all'inizio del giorno)
  function fase(P, doni) {
    if (P.fine) return [];
    var E = [];
    P.s.forEach(function (s) { s.agito = 0; });
    var n0 = vivi(P).length;
    if (P.f === 0) { P.pr = 1; via(P, E); }
    else if (n0 === 2 && P.f >= 3) duello(P, E);
    else {
      regola(P);
      if (P.tipo === "giorno") regali(P, E, doni);
      speciali(P, E);
      muovi(P, E);
      trappole(P, E);
      incontri(P, E);
      lontano(P, E);
      attivita(P, E);
      corpo(P, E);
      colore(P, E);
    }
    var vv = vivi(P);
    if (!P.fine && vv.length <= 1) { P.fine = 1; P.vince = vv.length ? vv[0].i : ultimoMorto(P); }
    scegli(P, E);
    E.forEach(function (e) { if (e.vis === undefined) e.vis = 1; });
    P.storia = P.storia.concat(E.filter(function (e) { return e.imp >= 2; }).map(function (e) { return { n: e.n, f: e.f, k: e.k, a: e.a, v: e.v, x: e.x }; }));
    // avanti: via → giorno 1 → notte 1 → giorno 2 …
    P.f++;
    if (P.tipo === "via") { P.tipo = "giorno"; P.g = 1; }
    else if (P.tipo === "giorno") P.tipo = "notte";
    else { P.tipo = "giorno"; P.g++; }
    P.s.forEach(function (s) { delete s.agito; });
    return E;
  }
  function ultimoMorto(P) { var m = null; P.s.forEach(function (s) { if (s.morto && (!m || s.morto.f >= m.morto.f)) m = s; }); return m ? m.i : 0; }

  // ---------------- i premi a fine partita ----------------
  function premi(P) {
    var r = [];
    var killer = P.s.slice().sort(function (a, b) { return b.uccisi - a.uccisi; })[0];
    if (killer && killer.uccisi) r.push({ k: "eliminazioni", a: [killer.i], n: killer.uccisi });
    var al = P.alleanze.concat(Object.keys(P.gruppi).map(function (k) { var g = P.gruppi[k]; return { m: g.tutti, da: g.nato, a: P.f }; }));
    var lunga = al.sort(function (a, b) { return (b.a - b.da) - (a.a - a.da); })[0];
    if (lunga && lunga.a - lunga.da >= 2) r.push({ k: "alleanza", a: lunga.m, n: Math.ceil((lunga.a - lunga.da) / 2) });
    var trad = P.storia.filter(function (e) { return e.k === "tradisce" || e.k === "abbandona"; });
    if (trad.length) r.push({ k: "traditore", a: [trad[trad.length - 1].a[0]] });
    return r;
  }

  var M = { nuova: nuova, fase: fase, vivi: vivi, premi: premi, vicini: vicini, attesi: attesi, POSTI: POSTI, ARCHI: ARCHI, LUOGO: LUOGO, OGG: OGG, DONI: DONI, TIPO: TIPO };
  if (typeof module !== "undefined" && module.exports) module.exports = M; else radice.SGArenaMotore = M;
})(typeof window !== "undefined" ? window : this);
