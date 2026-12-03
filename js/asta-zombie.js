// 🧟 L'ASTA DEI TEMI · IL RACCONTO DI SOPRAVVIVENZA (3 dic 2026, il proprietario: «votare chi ha fatto l'asta migliore non ha senso»).
// Al posto del voto finale del tema «Sopravvivenza Zombie» un racconto, come quelli dell'Arena: notti e giorni corti, a ogni fase
// un'emergenza mette alla prova un posto del kit (🔪 arma, 🏠 rifugio, 🚗 trasporto, 🤝 compagno) e ognuno se la cava, si salva
// per un pelo (perde l'oggetto, resta ferito, il compagno scappa) o è fuori. L'ultimo che resta vince.
// Solo regole e frasi, niente disegno: gira anche fuori dal browser (simulazioni: D:\SG-asta-prove\zombie\sim.js).
// Chi tiene la partita calcola tutto il racconto col seme e lo manda a tutti: tutti vedono gli stessi momenti.
(function (radice) {
  "use strict";

  // ---------------- il caso col seme ----------------
  function caso(seme) {
    var s = seme >>> 0;
    return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function pesca(R, l) { return l[Math.floor(R() * l.length)]; }
  function mescola(R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  // ---------------- i posti e le emergenze ----------------
  var POSTI = ["arma", "rifugio", "trasporto", "compagno"];   // nell'ordine dei 4 round del tema
  var EMERGENZE = {
    orda: { posto: "arma", nome: "L'orda", e: "🧟" },
    fuga: { posto: "trasporto", nome: "La fuga", e: "🏃" },
    fame: { posto: "compagno", nome: "La fame", e: "🥫" },
    notte: { posto: "rifugio", nome: "Il buio", e: "🌙" },
    assedio: { posto: "rifugio", nome: "L'assedio", e: "🚪" },
    ferita: { posto: "compagno", nome: "La ferita", e: "🩸" },
    panico: { posto: "compagno", nome: "Il panico", e: "😱" }
  };
  var DI_GIORNO = ["orda", "fuga", "fame"], DI_NOTTE = ["notte", "assedio", "panico", "ferita"];
  var VAL = { A: 3, B: 2, C: 1 };

  // ---------------- i numeri dell'equilibrio (tarati con le partite simulate) ----------------
  var N = {
    ok: { A: 0.90, B: 0.62, C: 0.34, "": 0.30 },     // l'oggetto ti salva
    male: { A: 0.02, B: 0.10, C: 0.22, "": 0.34 },   // sei fuori (il resto: te la cavi, ma perdi qualcosa)
    ferito: 0.10,          // chi è ferito: tanto di meno «ok» e tanto di più «fuori»
    sale: 0.035,            // a ogni fase l'apocalisse peggiora: tanto di meno «ok» e di più «fuori»
    pesante: 0.08,         // le cose pesanti rallentano nelle fughe
    rumore: 2,             // le cose rumorose attirano: attenzione in più (si sceglie chi viene messo alla prova)
    attSceso: 0.5,         // a ogni fase l'attenzione cala di metà
    pesoBase: 0.5, pesoForza: 0.08, pesoAtt: 0.45,   // chi viene messo alla prova: chi ha poco passa inosservato
    quanti: 0.85,          // quanti vengono messi alla prova a ogni fase (sui vivi)
    grazia: 2,             // nelle prime fasi nessuno è fuori (al massimo si salva per un pelo)
    maledetta: 1,          // 🧨 chi ha la carta maledetta: un po' di attenzione in più, sempre
    fasi: 10               // al massimo 5 giorni e 5 notti; poi l'elicottero
  };

  // ---------------- il kit di un giocatore dalle sue carte ----------------
  // giocatori: [{ id, nome, kit: [carte] }]; tema: il tema dell'Asta (le carte di ogni round = un posto); F: le frasi (SG_ASTA_ZOMBIE)
  function postoDi(tema, nome) {
    for (var r = 0; r < tema.round.length && r < POSTI.length; r++) {
      var R0 = tema.round[r];
      for (var k in VAL) if ((R0[k] || []).some(function (c) { return c.nome === nome; })) return { posto: POSTI[r], tier: k };
    }
    return null;
  }
  function kitDi(g, tema, F) {
    var k = { arma: [], rifugio: [], trasporto: [], compagno: [] }, mal = [];
    (g.kit || []).forEach(function (c) {
      [c].concat(c.bonus ? [c.bonus] : []).forEach(function (x) {
        if (x.maledetta) { mal.push(x.nome); return; }
        var p = postoDi(tema, x.nome); if (!p) return;
        var info = (F.ogg || {})[x.nome] || {};
        k[p.posto].push({ nome: x.nome, emoji: x.emoji, tier: p.tier, tag: info.tag || "", uff: !!x.uff });
      });
    });
    POSTI.forEach(function (p) { k[p].sort(function (a, b) { return VAL[b.tier] - VAL[a.tier]; }); });   // prima la cosa migliore; le altre di riserva
    return { kit: k, mal: mal };
  }
  function forza(s) { var v = 0; POSTI.forEach(function (p) { if (s.kit[p][0]) v += VAL[s.kit[p][0].tier]; }); return v; }

  // ---------------- le frasi ----------------
  // ogni frase è «fatto ¦ battuta» (come nell'Arena): la battuta esce ogni tanto e mai due volte di fila
  function dividi(t) { var i = t.indexOf("¦"); return i < 0 ? [t.trim(), ""] : [t.slice(0, i).trim(), t.slice(i + 1).trim()]; }
  function scrivi(t, s) { return t.replace(/\{A\}/g, s.nome); }
  function frase(R, ctx, lista, s) {
    if (!lista || !lista.length) return null;
    var nuove = lista.filter(function (t) { return !ctx.usate[t]; }), t = pesca(R, nuove.length ? nuove : lista);
    ctx.usate[t] = 1;
    var pz = dividi(t), battuta = "";
    if (pz[1] && !ctx.b && R() < 0.34) battuta = scrivi(pz[1], s);
    ctx.b = battuta ? 1 : 0;
    return { fatto: scrivi(pz[0], s), battuta: battuta };
  }
  // le frasi per un oggetto (o «senza», quando il posto è vuoto) in un'emergenza: { ok: [], male: [], perde: [], ferito: [], scappa: [] }
  function frasiDi(F, ogg, emg) {
    var base = ogg ? ((F.ogg[ogg.nome] || {})[emg] || {}) : ((F.senza || {})[emg] || {});
    return base;
  }

  // ---------------- la partita ----------------
  // opz: { seme, tema, frasi } → { momenti, classifica, deciso, zaini }
  function gioca(giocatori, opz) {
    var F = opz.frasi, R = caso(opz.seme || 1), ctx = { usate: {}, b: 0 }, momenti = [], usciti = [];
    var S = giocatori.map(function (g, i) {
      var kk = kitDi(g, opz.tema, F);
      return { i: i, id: g.id, nome: g.nome, kit: kk.kit, mal: kk.mal, vivo: true, ferito: 0, att: kk.mal.length ? N.maledetta : 0, saltato: 0, persi: [], causa: null };
    });
    function vivi() { return S.filter(function (s) { return s.vivo; }); }
    var ultimi = [null, null];
    for (var f = 0; f < N.fasi && vivi().length > 1; f++) {
      var notte = f % 2 === 1, g = Math.floor(f / 2) + 1, ultima = f === N.fasi - 1;
      var tipi = (notte ? DI_NOTTE : DI_GIORNO).filter(function (t) { return ultimi.indexOf(t) < 0; });   // (mai la stessa emergenza del giorno o della notte di prima)
      var tipo = pesca(R, tipi); ultimi[notte ? 1 : 0] = tipo;
      var E = EMERGENZE[tipo];
      momenti.push({ k: "fase", notte: notte, g: g, ultima: ultima, tipo: tipo, nome: E.nome, e: E.e });
      // chi viene messo alla prova: chi non c'era nella fase di prima sempre; gli altri pesati (chi ha poco passa inosservato,
      // chi ha fatto rumore attira l'orda)
      var V = vivi(), n = Math.max(1, Math.min(V.length, Math.round(V.length * N.quanti))), scelti = [];
      V.forEach(function (s) { if (s.saltato >= 1) scelti.push(s); });
      var resto = V.filter(function (s) { return scelti.indexOf(s) < 0; });
      while (scelti.length < n && resto.length) {
        var tot = 0, w = resto.map(function (s) { var x = N.pesoBase + N.pesoForza * forza(s) + N.pesoAtt * s.att; tot += x; return x; }), r = R() * tot, j = 0;
        for (; j < resto.length - 1; j++) { r -= w[j]; if (r < 0) break; }
        scelti.push(resto.splice(j, 1)[0]);
      }
      V.forEach(function (s) { s.saltato = scelti.indexOf(s) < 0 ? s.saltato + 1 : 0; });
      scelti = mescola(R, scelti);
      scelti.forEach(function (s) {
        if (!s.vivo) return;
        var ogg = s.kit[E.posto][0] || null, tier = ogg ? ogg.tier : "";
        var pOk = N.ok[tier] - N.sale * f - (s.ferito ? N.ferito : 0);
        var pMale = N.male[tier] + N.sale * f + (s.ferito ? N.ferito : 0) + (tipo === "fuga" && ogg && /p/.test(ogg.tag) ? N.pesante : 0);
        // «fuori» non lascia mai nessuno: se sarebbe l'ultimo a uscire, si salva per un pelo
        var x = R(), es = x < pOk ? "ok" : x < pOk + pMale ? "male" : "cava";
        if (es === "male" && (vivi().length <= 1 || f < N.grazia)) es = "cava";   // (nella prima fase nessuno esce: prima si prendono i colpi)
        var fr = frasiDi(F, ogg, tipo), eff = null;
        if (es === "cava") {
          // come te la cavi: perdi l'oggetto, resti ferito, il compagno scappa (secondo le frasi che ci sono); chi è già ferito non
          // si ferisce due volte: se non può perdere niente, è fuori
          var modi = [];
          if (ogg && fr.perde && fr.perde.length) modi.push("perde");
          if (ogg && fr.scappa && fr.scappa.length) modi.push("scappa");
          if (!s.ferito && fr.ferito && fr.ferito.length) modi.push("ferito");
          if (!modi.length) es = vivi().length > 1 && f >= N.grazia ? "male" : "ok";   // (nelle fasi di grazia si salva comunque)
          else eff = pesca(R, modi);
        }
        var chiave = es === "cava" ? eff : es, testo = frase(R, ctx, fr[chiave], s);
        if (!testo) testo = { fatto: s.nome + (es === "male" ? " è fuori." : " se la cava."), battuta: "" };   // (non deve succedere: le prove lo controllano)
        var m = { k: "m", chi: s.i, tipo: tipo, posto: E.posto, ogg: ogg ? { nome: ogg.nome, emoji: ogg.emoji, tier: ogg.tier } : null,
          es: es, eff: eff, fatto: testo.fatto, battuta: testo.battuta, att: s.att >= 1 && s.causa ? s.causa : null };
        // le conseguenze: l'oggetto perso (o il compagno scappato) non torna; la ferita si ricorda (e si cura col compagno giusto)
        if (es === "male") { s.vivo = false; usciti.push(s.i); m.fuori = 1; s.quando = (notte ? "Notte " : "Giorno ") + g; }
        else if (eff === "perde" || eff === "scappa") { var via = s.kit[E.posto].shift(); via._p = E.posto; s.persi.push(via); if (s.causa === via.nome) s.causa = null; }   // (perso quello che faceva rumore: non è più lui ad attirarli)
        else if (eff === "ferito") s.ferito = 1;
        if (es === "ok" && tipo === "ferita" && s.ferito) { s.ferito = 0; m.cura = 1; }
        s.att *= N.attSceso;
        if (s.mal.length) s.att = Math.max(s.att, N.maledetta);   // 🧨 la carta maledetta attira gli zombie per tutto il racconto
        if (ogg && /r/.test(ogg.tag)) { s.att += N.rumore; s.causa = eff === "perde" || eff === "scappa" ? null : ogg.nome; }
        momenti.push(m);
      });
    }
    // all'alba: chi è ancora in piedi. Se sono più d'uno, l'elicottero ha un posto solo
    var V2 = vivi(), vince, elic = null;
    if (V2.length > 1) {
      var tot2 = 0, w2 = V2.map(function (s) { var x = 1 + forza(s) * 0.15 - s.ferito * 0.5; tot2 += x; return x; }), r2 = R() * tot2, j2 = 0;
      for (; j2 < V2.length - 1; j2++) { r2 -= w2[j2]; if (r2 < 0) break; }
      vince = V2[j2];
      elic = V2.filter(function (s) { return s !== vince; }).map(function (s) { return s.i; });
      V2.forEach(function (s) { if (s !== vince) { s.vivo = false; usciti.push(s.i); s.quando = "alba"; } });
    } else vince = V2[0];
    var fin = frase(R, ctx, elic ? (F.finale || {}).elicottero : (F.finale || {}).alba, vince) || { fatto: vince.nome + " vince.", battuta: "" };
    momenti.push({ k: "fine", chi: vince.i, elic: elic, fatto: fin.fatto.replace(/\{B\}/g, elic ? elic.map(function (i) { return S[i].nome; }).join(" e ") : ""), battuta: fin.battuta });
    // il momento che ha deciso: quello in cui è uscito l'ultimo rivale (o l'elicottero)
    var deciso = -1;
    if (!elic) for (var q = momenti.length - 1; q >= 0; q--) if (momenti[q].fuori) { deciso = q; break; }
    if (deciso < 0) deciso = momenti.length - 1;
    // la classifica: chi è uscito dopo sta più in alto
    var ordine = [vince.i].concat(usciti.slice().reverse().filter(function (i) { return i !== vince.i; }));
    var classifica = ordine.map(function (i, p) { return { id: S[i].id, nome: S[i].nome, pos: p + 1, quando: S[i] === vince ? null : S[i].quando || null }; });
    if (elic) classifica.forEach(function (c, p) { if (p > 0 && p <= elic.length) c.pos = 2; });   // (i rimasti a terra pari merito)
    var zaini = S.map(function (s) {
      return { chi: s.i, nome: s.nome, vivo: s === vince, ferito: s.ferito, posti: POSTI.map(function (p) {
        var x = s.kit[p][0], persi = s.persi.filter(function (o) { return o._p === p; });
        return { posto: p, ogg: x ? { nome: x.nome, emoji: x.emoji, tier: x.tier } : null, perso: persi.length ? { nome: persi[0].nome, emoji: persi[0].emoji, tier: persi[0].tier } : null };
      }) };
    });
    return { momenti: momenti, classifica: classifica, deciso: deciso, zaini: zaini, nomi: S.map(function (s) { return s.nome; }), ids: S.map(function (s) { return s.id; }) };
  }

  var API = { gioca: gioca, kitDi: kitDi, POSTI: POSTI, EMERGENZE: EMERGENZE, N: N, caso: caso };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else radice.SGAstaZombie = API;
})(typeof window !== "undefined" ? window : this);
