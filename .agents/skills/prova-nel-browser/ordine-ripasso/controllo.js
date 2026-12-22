// 🚀 CONTROLLO PRIMA DEL LANCIO (22 dic 2026, dal Cervello). Si carica dopo rip.js.
// «operc»: un ospite appena arrivato (telefono mai visto) trova Parole in Codice nella prima schermata e arriva alla saletta:
//   ogni schermata fotografata (W.__pfOpz.tel = [[nome, L, A], …]), i guai e il tasto indietro del telefono da ognuna.
(function () {
  "use strict";
  var W = window;
  function vis(e) { if (!e || !e.getClientRects().length) return false; var r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; }
  function fuori(w) {
    var pb = [];
    [].forEach.call(w.document.querySelectorAll(".schermata *, .conferma-sfondo *"), function (e) {
      if (!vis(e) || e.childElementCount || !e.textContent.trim()) return;
      var r = e.getBoundingClientRect(), cs = w.getComputedStyle(e), tx = e.textContent.trim().slice(0, 24);
      if (r.right > w.innerWidth + 1 || r.left < -1) pb.push("FUORI AI LATI «" + tx + "»");
      else if (e.scrollWidth > e.clientWidth + 2 && /hidden|clip|ellipsis/.test(cs.overflow + cs.overflowX + cs.textOverflow)) pb.push("TAGLIATO «" + tx + "»");
      if (parseFloat(cs.fontSize) < 10) pb.push("PICCOLO " + cs.fontSize + " «" + tx + "»");
    });
    return pb.filter(function (x, i, l) { return l.indexOf(x) === i; }).slice(0, 12);
  }
  COPIONE.aggiungi("operc", { nome: "Parole in Codice: un ospite nuovo dalla prima schermata alla saletta", fai: async function () {
    var o = W.__pfOpz || {}, out = [], tel = o.tel || [["Osp", 360, 640], ["Osq", 412, 915]];
    W.__pfLog = W.__pfLog || [];
    for (var i = 0; i < tel.length; i++) {
      var nome = tel[i][0], n = 0, t0 = Date.now();
      var w = await W.apriTel(nome, { x: 0, profilo: false, salaSempre: true, senzaVecchiaSala: true, cerca: "da=tiktok", prima: function (x) { x.__lancio = true; } });
      W.misuraTel(nome, tel[i][1], tel[i][2], 0);
      var F = async function (cosa) { await W.dorme(700); var g = fuori(w); W.__pfLog.push({ file: "perc-" + nome + "-" + (++n) + "-" + cosa, guai: g, t: Date.now() - t0 }); if (g.length) out.push(nome + " " + cosa + ": " + g.join(", ")); await W.scatta(nome, "perc-" + nome + "-" + n + "-" + cosa); };
      if (!await W.aspetta(function () { return w.document.querySelector(".bp-come .bp-gioca"); }, 12000)) { out.push(nome + ": niente «Come ti chiami?»"); continue; }
      await F("come-ti-chiami");
      w.document.querySelector(".bp-come .bp-gioca").click();
      var tess = await W.aspetta(function () { return [].filter.call(w.document.querySelectorAll(".tessera"), function (t) { return /Parole in Codice/.test(t.textContent); })[0]; }, 12000);
      await F("home"); if (!tess) { out.push(nome + ": niente tessera di Parole in Codice"); continue; }
      tess.scrollIntoView({ block: "center" }); await F("home-tessera");
      tess.click(); await F("come-giocate");
      if (W.clicca(w, /Come si gioca/)) {
        await F("come-si-gioca");
        var sc = [].filter.call(w.document.querySelectorAll("*"), function (e) { return vis(e) && e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(w.getComputedStyle(e).overflowY); }).pop();
        for (var k = 0; sc && k < 8 && sc.scrollTop + sc.clientHeight < sc.scrollHeight - 5; k++) { sc.scrollTop += sc.clientHeight - 60; await F("come-si-gioca-" + (k + 2)); }
        var a = w.SGCuore.indietro.azione(); if (a) a(); else out.push(nome + ": «indietro» dalle regole non fa niente"); await F("dopo-indietro");
      } else out.push(nome + ": niente «Come si gioca»");
      if (!W.clicca(w, /[Cc]on gli amici/, ".modo-grande") && !W.clicca(w, /apro io/)) { out.push(nome + ": niente «Con gli amici»"); continue; }
      await F("prepara");
      if (W.clicca(w, /Altre regole/)) {
        await F("altre-regole");
        var c = w.document.querySelector(".schermata .contenuto");
        for (k = 0; c && k < 6 && c.scrollTop + c.clientHeight < c.scrollHeight - 5; k++) { c.scrollTop += c.clientHeight - 60; await F("altre-regole-" + (k + 2)); }
      }
      if (!W.clicca(w, /Apri la stanza|Apri la [Ss]ala/)) out.push(nome + ": niente «Apri la stanza»: tasti " + [].filter.call(w.document.querySelectorAll("button"), vis).map(function (b) { return b.textContent.trim().slice(0, 30); }).join(" / "));
      await W.aspetta(function () { return w.document.querySelector(".sl-cod b"); }, 8000); await F("saletta-da-solo");
      var ind = w.SGCuore.indietro.azione(); if (ind) { ind(); await F("saletta-indietro"); } else out.push(nome + ": «indietro» in saletta non fa niente");
      out.push(nome + " fatto in " + n + " foto"); W.spegni(nome); await W.dorme(500);
    }
    W.__pfLog.push({ run: "perc", errori: W.erroriTel() });
    return out.join(" | ") + " · errori " + W.erroriTel().join(" / ");
  } });
  // «omisto»: il percorso e poi le partite in fila in un Edge solo
  COPIONE.aggiungi("omisto", { nome: "Parole in Codice: controllo prima del lancio", fai: async function () {
    var base = W.__pfOpz, out = [], log = [];
    for (var i = 0; i < base.quali.length; i++) {
      var q = base.quali[i]; try { Object.keys(W.BR.tel).forEach(function (n) { try { W.spegni(n); } catch (e) {} }); } catch (e) {}
      await W.dorme(1200); W.__pfOpz = q; W.__pfLog = [];
      try { out.push((q.nome || q.scen) + ": " + await COPIONE.prova(q.scen || "orip")); } catch (e) { out.push((q.nome || q.scen) + " NO " + e.message); }
      log.push({ nome: q.nome || q.scen, log: W.__pfLog }); W.__pfOpz = base;
    }
    W.__pfLog = log; return out.join("\n");
  } });
})();
