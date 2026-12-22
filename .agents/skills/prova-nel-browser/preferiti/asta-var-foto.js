// 📺 FOTO «FUORIGIOCO?» E RECUPERO DOPO UN ANGOLO (22 dic 2026). Da caricare dopo preferiti/asta.js: le foto finiscono in window.__vfFoto
// vf1: in tante giornate finte prende le azioni col fuorigioco e disegna il fermo immagine del VAR a 360 di larghezza; la scritta deve
//      coprire meno calciatori possibile. Poi il quarto uomo dopo un calcio d'angolo: nessun cartellino «🚩 ▶».
(function () {
  "use strict";
  var W = window, no = COPIONE.aiuti.no;
  COPIONE.aggiungi("vf1", { nome: "📺 Mini Asta: «FUORIGIOCO?» al suo posto e niente cartellino dell'angolo nel recupero", fai: async function (opz) {
    var w = await W.apriTel("Paky", { x: 0 }), d = w.document, F = {}, foto = [], scene = [], ang = null, testi = [];
    w.SGCuore.precarica("astafanta");
    if (!await W.aspetta(function () { return w.SG_FANTA_CALCIATORI && w.SG_FANTA_SQUADRE && w.SG_FANTA_STATISTICHE && w.SG_FANTA_RUOLI; }, 20000)) no("i dati del fanta non arrivano");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), ag = "  function costruisciMazzoFanta(n) {";
    new w.Function("SG", "FUORI", src.replace(ag, "FUORI.cl = classificaFanta; FUORI.lista = listaMomenti; FUORI.momento = momentoSerieA; FUORI.campo = campoAzioni; " + ag))({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    var box = d.createElement("div"); box.style.cssText = "position:fixed;left:0;top:0;width:360px;height:420px;z-index:99999"; d.body.appendChild(box);
    var az = F.campo(function (t, a) { var e = d.createElement(t); if (a && a.class) e.className = a.class; return e; }, box); az.ps = true; az.misura();
    var L = w.SG_FANTA_CALCIATORI, cv = az.__cv || d.querySelector("canvas.st-az");
    for (var g = 0; g < 60 && (scene.length < (opz && opz.quante || 6) || !ang); g++) {
      var usati = {}, gl = [0, 1, 2, 3].map(function (i) { return { id: "g" + i, nome: "G" + i, crediti: 0, kit: ["P", "D", "C", "C", "A"].map(function (r) { for (;;) { var T = L[r]["ABC"[Math.floor(Math.random() * 3)]] || [], m = /^(.*) \((.*)\)$/.exec(T[Math.floor(Math.random() * T.length)] || ""); if (m && !usati[m[0]] && !(r === "P" && usati[m[2]])) { usati[m[0]] = 1; if (r === "P") usati[m[2]] = 1; return { nome: m[1], squadra: m[2], ruolo: r, q: 1 }; } } }) }; });
      var SA = {}, righe = F.cl(gl, SA, 1, null), facce = {}, colP = {}; righe.forEach(function (r, i) { facce[r.id] = null; colP[r.id] = ["#e0225a", "#ffd24a", "#4fd8ff", "#3ee0a8"][i]; });
      F.lista(SA, righe, function (r) { return r.gio; }, false).forEach(function (x) {
        if (!x || !x.e || x.sp) return; var fg = x.e.perche === "fuorigioco" || x.e.varOk === "fuorigioco";
        try { F.momento({ righe: righe, fuori: {}, facce: facce, colP: colP, gk: null, opz: {}, az: az, gioVel: 1, gufi: {}, soloScene: function (sc) { if (fg && sc.varT != null && scene.length < (opz && opz.quante || 6)) scene.push(sc); if (!ang && /angolo/.test(sc.v || "")) ang = sc; } }, x, 0, null); } catch (er) { no("errore: " + er.message); }
      });
      await W.dorme(0);
    }
    if (!scene.length) no("nessuna azione col fuorigioco"); if (!ang) no("nessun angolo");
    scene.forEach(function (sc) { for (var k = 0; k <= 100; k += 2) az.foto(sc, k / 100); az.fotoVar(sc); foto.push(cv.toDataURL("image/png")); });
    az.foto(ang, 0.02); foto.push(cv.toDataURL("image/png")); az.ultSc = ang;
    var P0 = w.CanvasRenderingContext2D.prototype, f0 = P0.fillText; P0.fillText = function (t) { testi.push(String(t)); return f0.apply(this, arguments); };
    var ok = az.recupero(5); await W.dorme(1500); P0.fillText = f0; foto.push(cv.toDataURL("image/png"));
    W.__vfFoto = foto; if (!ok) no("il recupero non si disegna");
    if (testi.some(function (t) { return /🚩/.test(t); })) no("il cartellino dell'angolo è acceso nel recupero");
    return scene.length + " fermi immagine del VAR, 1 angolo, 1 recupero";
  } });
})();
