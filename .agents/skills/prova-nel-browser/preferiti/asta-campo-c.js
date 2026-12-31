// ⚽ I CALCIATORI NUOVI IN CAMPO (31 dic 2026, il proprietario: «Facciamo C, ma con le teste ingrandite solo del 10%»). Si carica DOPO asta-pallone.js:
//   --carica preferiti/asta-pallone.js,preferiti/asta-campo-c.js --prova cc1,cc2
// cc1: l'interruttore: spento per chi gioca, acceso per IL PAPPONE o con sg-campo-c = "1"; con "0" spento anche per lui.
// cc2: acceso e spento, in ogni scena di 4 giornate: nessun errore, pallone e calciatori negli stessi posti (cambia solo il disegno).
(function () {
  "use strict";
  var W = window, no = COPIONE.aiuti.no;
  COPIONE.aggiungi("cc1", { nome: "⚽ i calciatori nuovi: spenti per chi gioca, accesi solo per IL PAPPONE o per prova", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }); await W.__motoreCampo.motore(w);
    var S = w.SGAstaAspetto, chi = function (n) { return { nomeProfilo: function () { return n; } }; }, ls = w.localStorage;
    ls.removeItem("sg-campo-c"); delete w.__CAMPO_C;
    if (S.campoNuovo()) no("acceso ancora prima di cominciare");
    if (S.campoPer(chi("Paky")) || S.campoPer(chi("")) || S.campoPer(null)) no("acceso per chi gioca");
    if (!S.campoPer(chi("IL PAPPONE"))) no("spento per IL PAPPONE");
    ls.setItem("sg-campo-c", "1"); if (!S.campoPer(chi("Paky"))) no("sg-campo-c 1 non accende");
    ls.setItem("sg-campo-c", "0"); if (S.campoPer(chi("IL PAPPONE"))) no("sg-campo-c 0 non spegne");
    ls.removeItem("sg-campo-c");
    return "spento per Paky e per gli ospiti, acceso per IL PAPPONE, si accende e si spegne a mano";
  } });
  COPIONE.aggiungi("cc2", { nome: "⚽ i calciatori nuovi: stesse scene e stessi posti di prima, nessun errore", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }), F = await W.__motoreCampo.motore(w), tutte = await W.__motoreCampo.scene(w, F, 4), d = w.document;
    if (tutte.length < 30) no("poche scene (" + tutte.length + ")");
    var box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:412px;height:800px;z-index:99999;background:#0b0f1c"; d.body.appendChild(box);
    var el = function (tag, a) { var e = d.createElement(tag); if (a && a.class) e.className = a.class; return e; };
    var az = F.campo(el, box); az.ps = true; az.misura(); var err = [], lista, fig = 0;
    function giro(nuovo) {
      w.SGAstaAspetto.campoNuovo(nuovo); lista = [];
      az.figureCb = function (l) { (l || []).forEach(function (f) { lista.push([f.x, f.y, f.un].map(function (n) { return typeof n === "number" ? n.toFixed(2) : "?"; }).join()); }); };
      az.misuraCb = function (cosa, x, y) { if (cosa === "palla") lista.push("palla " + x.toFixed(1) + "," + y.toFixed(1)); };
      tutte.forEach(function (o) { for (var p = 0; p <= 1.0001; p += 0.1) { try { az.foto(o.sc, Math.min(1, p)); } catch (e) { if (err.length < 3) err.push(o.sc.tipo + " " + p.toFixed(1) + ": " + e.message); } } });
      return lista;
    }
    var a = giro(false), b = giro(true); az.figureCb = az.misuraCb = null; w.SGAstaAspetto.campoNuovo(false); box.remove();
    if (err.length) no("errori: " + err.join(" / "));
    fig = a.length; if (fig < 1000) no("pochi posti misurati (" + fig + ")");
    var div = a.filter(function (x, i) { return x !== b[i]; }).length; if (a.length !== b.length || div) no("posti diversi: " + div + " su " + a.length + " / " + b.length);
    return tutte.length + " scene, " + fig + " posti (calciatori e pallone) uguali acceso e spento, nessun errore";
  } });
})();
