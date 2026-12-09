// 🚂🎪 LA RUOTA COME IN TV, giro 2 (8 dic 2026, il proprietario ha detto sì a due punti della lista D:/SG-ruota-prove/cruci-scotti):
// 1) «Express come in TV: 3 spicchi Express, e finisce quando chiami una consonante che non c'è, senza Bancarotta»;
// 2) «più giochi veloci col pulsante tra le manche» (il Triplete NON torna).
// Uso: prova.js --porta P --carica ruota-cruci/prove-tv2.js --prova cr6,cr7 --rifai
// cr6 il motore: 3 spicchi Express (4, 11, 20, lontani tra loro; spento = nessuno); sull'Express una consonante o una vocale che
//     non c'è, la soluzione sbagliata, il tempo scaduto e la rinuncia fanno scendere: turno perso, i soldi della manche RESTANO,
//     nessuna Bancarotta; col Jolly (lettera o soluzione sbagliata) si gioca ancora, come sempre.
// cr7 i giochi veloci: prima della manche 1 solo la frase lampo; prima di ogni altra manche DUE giochi: uno a tema (GiraMondo,
//     animali, canzoni, feste, libri: tutti diversi, in ordine sparso, con le frasi della loro categoria) e poi la frase lampo.
//     Chi vince quello a tema prende 1.000 ma la manche la comincia chi vince la frase lampo; le finestre che spiegano lo dicono;
//     due giochi nella stessa manche hanno chiavi diverse (k); niente Triplete; le prove vecchie (__RUOTA_SCALETTA) come prima;
//     le regole parlano dei 3 Express senza Bancarotta e dei giochi a tema.
(function () {
  "use strict";
  var W = window;
  function no(p) { throw new Error("NO: " + p); }
  async function ruota() {
    var w = await W.apriTel("Paky", { x: 0 }); if (!w.__RUOTA && w.SGCuore && w.SGCuore.scaricaGioco) await w.SGCuore.scaricaGioco(w.SGCuore.giocoDa("ruota"));
    return w;
  }
  var gg = [{ id: "a", nome: "Paky" }, { id: "b", nome: "Luca" }, { id: "c", nome: "Bea" }];

  COPIONE.aggiungi("cr6", { nome: "Ruota come in TV: 3 spicchi Express, un errore fa scendere senza Bancarotta", fai: async function () {
    var w = await ruota(), R = w.__RUOTA, L = [];
    var P = R.creaPartita(gg, 2, { prenota: false, express: true, veloce: false, mistero: false, cruci: false });
    var pos = P.spicchi.map(function (s, i) { return s.s === "express" ? i : -1; }).filter(function (i) { return i >= 0; });
    if (pos.join(",") !== "4,11,20") no("gli spicchi Express sono in " + pos.join(","));
    if (R.spicchiDi(false).some(function (s) { return s.s === "express"; })) no("con l'Express spento c'è ancora uno spicchio Express");
    if (R.spicchiDi(true).filter(function (s) { return s.s === "bancarotta"; }).length !== 2) no("le Bancarotta non sono più 2");
    L.push("3 Express in 4, 11, 20");
    // sull'Express: un errore → si scende
    function sullExpress(jolly) {
      var Q = R.creaPartita(gg, 2, { prenota: false, express: true, veloce: false, mistero: false, cruci: false });
      Q.nuovaManche(); Q.turno = 0; var p = Q.giocatori[0]; p.soldi = 3000; p.jolly = jolly ? 1 : 0;
      Q.spicchio = 11; Q.fase = "sceltaexp"; if (!Q.sceltaExpress(true) || Q.fase !== "express" || !Q.exp) no("non si sale sull'Express (" + Q.fase + ")");
      return Q;
    }
    function nonCe(Q, lista) { return lista.split("").filter(function (x) { return Q.occ(x) === 0 && !Q.chiamate[x]; })[0]; }
    function controlla(Q, cosa, jolly) {
      var p = Q.giocatori[0];
      if (p.soldi !== 3000) no(cosa + ": i soldi della manche sono " + p.soldi + " invece di 3.000");
      if (p.stat.bancarotte) no(cosa + ": conta una Bancarotta");
      if (Q.exp) no(cosa + ": si è ancora sull'Express");
      if (/Bancarotta/i.test(Q.msg)) no(cosa + ": il messaggio parla di Bancarotta: " + Q.msg);
      if (!/Fine dell'Express/.test(Q.msg)) no(cosa + ": il messaggio non dice che l'Express è finito: " + Q.msg);
      if (jolly ? Q.turno !== 0 || Q.fase !== "gira" || p.jolly !== 0 : Q.turno === 0) no(cosa + (jolly ? " col Jolly: turno " + Q.turno + ", fase " + Q.fase : ": il turno non passa"));
    }
    var Q = sullExpress(); var c = nonCe(Q, "QZXJKWYHBF"); if (!c) no("nessuna consonante assente");
    Q.consonante(c); controlla(Q, "consonante che non c'è");
    Q = sullExpress(true); Q.consonante(nonCe(Q, "QZXJKWYHBF")); controlla(Q, "consonante che non c'è", true);
    Q = sullExpress(); var v = nonCe(Q, "AEIOU");
    if (v) { if (!Q.compra() || Q.fase !== "vocale") no("non si compra la vocale sull'Express (" + Q.fase + ")"); if (Q.giocatori[0].soldi !== 2700) no("la vocale costa " + (3000 - Q.giocatori[0].soldi)); Q.giocatori[0].soldi = 3000; Q.vocale(v); controlla(Q, "vocale che non c'è"); L.push("vocale che non c'è ok"); }
    Q = sullExpress(); Q.risolvi(); Q.soluzione("NON È QUESTA LA FRASE"); controlla(Q, "soluzione sbagliata");
    Q = sullExpress(); Q.rinuncia(true); controlla(Q, "tempo scaduto");
    Q = sullExpress(true); Q.rinuncia(false); controlla(Q, "rinuncia (il Jolly non salva)");
    L.push("errore sull'Express = turno perso, soldi tenuti, niente Bancarotta (Jolly: si gioca ancora)");
    // la consonante giusta resta come prima
    Q = sullExpress(); var giusta = "NRTLSCDMPVGBFZ".split("").filter(function (x) { return Q.occ(x) > 0; })[0], n = Q.occ(giusta);
    Q.consonante(giusta); if (Q.fase !== "express" || Q.giocatori[0].soldi !== 3000 + 1000 * n) no("la consonante giusta sull'Express: fase " + Q.fase + ", soldi " + Q.giocatori[0].soldi);
    return L.join(" · ");
  } });

  COPIONE.aggiungi("cr7", { nome: "Ruota come in TV: due giochi veloci prima di ogni manche (uno a tema + la frase lampo)", fai: async function () {
    var w = await ruota(), R = w.__RUOTA, L = [], TEMI = R.TEMI;
    delete w.__RUOTA_SCALETTA;
    var cbT = { cb: { telefono: false, myId: "a" } };
    function gioca(P, vince) {   // chiude il gioco veloce aperto: vince (id) o nessuno
      if (P.fase === "spiega") P.dopoSpiega();
      if (P.fase !== "lampo") no("non si è nel gioco veloce (" + P.fase + ")");
      if (vince) { P.lampo.chi = vince; P.lampoSoluzione(vince, P.lampo.frase); } else P.lampoNessuno();
      if (P.fase !== "lampofine") no("il gioco veloce non finisce (" + P.fase + ")");
    }
    var sc = R.creaPartita(gg, 4, { prenota: true }).scaletta.slice().sort().join(",");
    if (sc !== R.SCALETTA.slice().sort().join(",")) no("nella scaletta ci sono " + sc + " invece di " + R.SCALETTA.join(","));
    for (var giro = 0; giro < 3; giro++) {
      var P = R.creaPartita(gg, 4, { prenota: true, express: true, veloce: true, mistero: true, cruci: true }), visti = [], tot = 0;
      for (var m = 1; m <= 4; m++) {
        P.nuovaManche();
        var v = P.vista();
        if (!v.lampo) no("manche " + m + ": niente gioco veloce");
        if (m === 1) {
          if (v.lampo.tipo !== "classica" || v.lampo.poi) no("manche 1: il primo gioco è " + v.lampo.tipo + (v.lampo.poi ? " e ne segue un altro" : ""));
          gioca(P, "b"); tot++;
          if (!/comincia la manche/.test(P.msg)) no("manche 1: la frase lampo non dice chi comincia: " + P.msg);
          P.dopoLampo(); if (P.lampo || P.turno !== 1) no("manche 1: dopo la frase lampo non comincia Luca (turno " + P.turno + ", lampo " + !!P.lampo + ")");
        } else {
          var t = v.lampo.tipo, sp = R.testoSpiega(cbT, Object.assign({}, v, { spg: { t: "lampo:" + t } }));   // (nelle prove le finestre sono spente: la si chiede a mano)
          if (t === "classica" || t === "triplete" || t === "cruci" || R.SCALETTA.indexOf(t) < 0) no("manche " + m + ": il primo gioco è «" + t + "»");
          if (!v.lampo.poi) no("manche " + m + ": il gioco a tema non sa che dopo c'è la frase lampo");
          if (visti.indexOf(t) >= 0) no("manche " + m + ": " + t + " di nuovo");
          visti.push(t);
          if (TEMI[t] && TEMI[t].c.indexOf(P.lampo.cat) < 0) no(t + ": la frase «" + P.lampo.frase + "» è della categoria " + P.lampo.cat);
          if (!sp || !sp.righe || !/Poi la frase lampo/.test(sp.righe.join(" "))) no("la finestra di " + t + " non dice che poi c'è la frase lampo: " + JSON.stringify(sp));
          var k1 = v.lampo.k, prima = P.giocatori[2].totale;
          gioca(P, "c"); tot++;
          if (P.giocatori[2].totale !== prima + 1000) no(t + ": chi vince non prende 1.000");
          if (/comincia la manche/.test(P.msg)) no(t + ": il messaggio dice che comincia la manche: " + P.msg);
          P.dopoLampo();
          v = P.vista();
          if (!v.lampo || v.lampo.tipo !== "classica" || v.lampo.poi) no("manche " + m + ": dopo " + t + " non c'è la frase lampo (" + (v.lampo && v.lampo.tipo) + ")");
          if (v.lampo.k === k1) no("manche " + m + ": i due giochi veloci hanno la stessa chiave " + k1);
          sp = R.testoSpiega(cbT, Object.assign({}, v, { spg: { t: "lampo:classica" } })); if (!/comincia la manche/.test(sp.righe.join(" "))) no("la finestra della frase lampo non dice che comincia la manche");
          if (m === 2) gioca(P, null); else gioca(P, "a");
          tot++;
          P.dopoLampo();
          if (P.lampo) no("manche " + m + ": dopo due giochi veloci ce n'è un terzo");
          if (m !== 2 && P.turno !== 0) no("manche " + m + ": comincia " + P.turno + " invece di chi ha vinto la frase lampo");
          if (m === 2 && P.turno !== 2) no("manche 2: nessuno vince la frase lampo, comincia " + P.turno + " invece di chi ha vinto il gioco a tema");
        }
        P.fase = "finemanche";
      }
      if (tot !== 7) no("in 4 manche " + tot + " giochi veloci invece di 7");
      L.push(visti.join("+"));
    }
    // le prove vecchie: un gioco veloce per manche, dalla scaletta
    w.__RUOTA_SCALETTA = ["classica", "mondo"];
    P = R.creaPartita(gg, 2, { prenota: true, express: true, veloce: false, mistero: false, cruci: false });
    P.nuovaManche(); gioca(P, "a"); P.dopoLampo(); P.fase = "finemanche"; P.nuovaManche();
    if (P.lampo.tipo !== "mondo" || P.lampo.poi) no("con __RUOTA_SCALETTA la manche 2 non ha solo il GiraMondo");
    gioca(P, "b"); P.dopoLampo(); if (P.lampo || P.turno !== 1) no("con __RUOTA_SCALETTA dopo il GiraMondo non comincia la manche chi l'ha vinto");
    delete w.__RUOTA_SCALETTA;
    L.push("prove vecchie come prima");
    // le regole
    var g = w.SGCuore.giocoDa("ruota"), reg = (g.regole || []).join(" ");
    var rEx = (g.regole || []).filter(function (r) { return /<b>Express<\/b>/.test(r); }).join(" ");
    if (!/3 spicchi Express/.test(rEx) || /Bancarotta/.test(rEx)) no("le regole dell'Express non sono aggiornate");
    ["Regno degli Animali", "round musicale", "Ruota delle feste", "biblioteca", "due giochi senza ruota"].forEach(function (x) { if (reg.indexOf(x) < 0) no("le regole non parlano di «" + x + "»"); });
    if (/Triplete/.test(reg)) no("le regole parlano del Triplete");
    L.push("regole aggiornate");
    return L.join(" · ");
  } });
})();
