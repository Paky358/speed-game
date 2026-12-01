// 🖥️ L'APP APERTA DAL COMPUTER (1 dic 2026, chat «🔎 Farsi trovare su Google»): chi arriva da Google al PC apre revelhouse.it a
// schermo largo. Scenario «pcf» per prova-nel-browser/prezzo/difetti/foto.js: la home, «Come giocate?» di alcuni giochi e quello
// che si vede dopo «Online», a 1366x768 e 1920x1080. Solo foto, nessun controllo.
//   node .agents/skills/prova-nel-browser/prezzo/difetti/foto.js <porta> <cartella> pcf pagine-google/pc-foto.js '{"dsf":1}'
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  if (!W.scatta) W.scatta = async function () {};
  function misura(nome, L, Al) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = "0px"; f.style.top = "0px";
    try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {}
  }
  var GIOCHI = [["L'Impostore", "infiltrato"], ["Mini Asta Fantacalcio", "mini-asta"], ["La Ruota della Fortuna", "ruota"], ["Pecora Nera", "tutti-d-accordo"]];
  var MIS = [[1366, 768], [1920, 1080]];
  COPIONE.aggiungi("pcf", { nome: "Foto: l'app dal computer", fai: async function () {
    var n = 0;
    for (var q = 0; q < MIS.length; q++) {
      var L = MIS[q][0], Al = MIS[q][1], tag = L + "x" + Al;
      for (var k = 0; k < GIOCHI.length; k++) {
        var gi = GIOCHI[k], nm = "P" + q + k;
        var P = await W.apriTel(nm, { x: 0, salaSempre: true });
        misura(nm, L, Al);
        await W.dorme(1500);
        if (k === 0) { await W.scatta(nm, tag + "-home"); n++; }
        var tess = await W.aspetta(function () { return A.tessera(P, gi[0]); }, 8000);
        if (!tess) { console.log("[pf] non trovo " + gi[0]); continue; }
        tess.click();
        await W.aspetta(function () { return P.document.querySelector(".modo-scelta"); }, 6000);
        await W.dorme(1200);
        await W.scatta(nm, tag + "-" + gi[1] + "-come-giocate"); n++;
        var on = [].find.call(P.document.querySelectorAll(".modo-grande"), function (b) { return /Online/.test(b.textContent); });
        if (on) { on.click(); await W.dorme(3500); await W.scatta(nm, tag + "-" + gi[1] + "-online"); n++; }
        var f = document.getElementById("tel-" + nm); if (f) f.remove();
      }
    }
    return n + " foto";
  } });
})();
