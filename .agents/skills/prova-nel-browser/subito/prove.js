// 👤 IL TUO NOME SUBITO (21 dic 2026 sera, v680; il proprietario: «quando cerchi una partita il tuo nome non esce subito»).
// La rete finta ci mette 2 secondi a collegarsi: il mio gettone deve esserci dal primo disegno della schermata, e restare lo stesso
// (stesso nodo, stesso posto) quando la rete risponde. ×1 (misura i millisecondi). Con W.__soloMisura = 1 misura e basta (versione di prima).
//   sb1 Trova la partita · sb2 il link della Sala di un amico, poi il gioco lanciato nella Sala · sb3, sb5, sb6 il link di un gioco (Mini Asta, Linea del tempo, Balla) · sb4 codice sbagliato
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  function no(x) { if (W.__soloMisura) { (W.__noteSb = W.__noteSb || []).push(x); return; } A.no(x); }
  if (!W.scatta) W.scatta = async function () {};
  function lento(ms) { W.lentoBroker(0, ms); W.lentoBroker(1, ms); }
  // guarda il telefono a ogni fotogramma: quando compare la schermata (sel), quando compaio io (io) e se dopo sparisco, cambio nodo o mi sposto
  function spia(nome, sel, ioSel, posto) {
    var r = { nome: nome, t0: performance.now(), scher: null, io: null, spariti: 0, cambi: 0, mosso: 0, testi: {}, via: false }, nodo = null, x0 = null;
    (function giro() {
      if (r.via) return;
      var w = W.finestra(nome), t = performance.now() - r.t0;
      try {
        var d = w && w.document, s = d && d.querySelector(sel);
        if (s && r.scher == null) { r.scher = Math.round(t); r.prima = s.className + " «" + s.textContent.trim().slice(0, 70) + "»"; }
        if (d && d.body && /Collegamento in corso/.test(d.body.textContent)) r.testi.collegamento = 1;
        var e = d && d.querySelector(ioSel);
        if (e) {
          if (r.io == null) r.io = Math.round(t);
          if (nodo && nodo !== e) r.cambi++;
          var st = d.querySelector(".sl-stanza"); if (st) { var alt = [".sl-stanza", ".sl-colori", ".sl-attesa", ".sl-extra", ".piede"].map(function (q) { var z = d.querySelector(q); return z ? Math.round(z.getBoundingClientRect().height) : 0; }).join("/") + " x" + d.querySelectorAll(".sl-av").length + " {" + (d.querySelector(".sl-attesa") || d.body).innerText.slice(0, 130).replace(/\s+/g, " ") + " / " + ((d.querySelector(".piede") || {}).innerText || "").slice(0, 90) + "}" + ((d.querySelector(".sl-extra") || {}).textContent ? " «" + d.querySelector(".sl-extra").textContent.slice(0, 60) + "»" : ""); r.alt = r.alt || []; if (r.alt[r.alt.length - 1] !== alt) r.alt.push(alt); }
          nodo = e; var p = e.closest(posto) || e, b = p.getBoundingClientRect(), c = [b.left + b.width / 2, b.top + b.height / 2];
          if (t - r.io > 900) { if (!x0) x0 = c; r.mosso = Math.max(r.mosso, Math.round(Math.hypot(c[0] - x0[0], c[1] - x0[1]))); var pz = Math.round(c[0]) + "," + Math.round(c[1]); r.giro = r.giro || []; if (r.giro.length < 14 && (r.giro[r.giro.length - 1] || "").split("@")[0] !== pz) r.giro.push(pz + "@" + Math.round(t - r.io)); }
        } else if (r.io != null && s) r.spariti++;
      } catch (e2) {}
      requestAnimationFrame(giro);
    })();
    return r;
  }
  function dice(r) { return "schermata " + r.scher + " ms, il mio nome " + r.io + " ms (dopo " + (r.io == null ? "MAI" : r.io - (r.scher || 0)) + "), sparito per " + r.spariti + " disegni, rifatto " + r.cambi + " volte, spostato di " + r.mosso + " px (" + (r.giro || []).join(" ") + ")" + (r.testi.collegamento ? ", «Collegamento in corso…» visibile" : "") + (r.alt ? " [stanza/colori/riquadro/extra/piede: " + r.alt.join(" → ") + "]" : ""); }
  function giudica(r, cosa, px) {
    if (r.io == null) return no(cosa + ": il mio nome non compare mai");
    if (r.io - r.scher > 120) no(cosa + ": il mio nome arriva " + (r.io - r.scher) + " ms dopo la schermata (" + r.prima + ")");
    if (r.spariti || r.cambi) no(cosa + ": lampeggia (" + dice(r) + ")");
    if (r.mosso > px) no(cosa + ": mi sposto di " + r.mosso + " px (" + dice(r) + ")");
  }
  var IOS = ".sl-nome.tu", IOT = ".tp-posto.tu";

  COPIONE.aggiungi("sb1", { nome: "Trova la partita: il mio nome dal primo istante, mai rifatto né spostato quando risponde la rete", fai: async function () {
    lento(0); var P = await W.apriTel("Paky", { x: 0, hash: "trova", profilo: { nome: "IL PAPPONE", uid: "finto-paky" } }), C = P.SGCuore;
    await new Promise(function (r) { if (!C.aspettaGioco(C.giocoDa("astafanta"), r, { viva: function () { return true; } })) r(); setTimeout(r, 8000); });
    
    if (!await W.aspetta(function () { return /Trova la partita/.test(A.T(P)); }, 8000)) no("niente «Trova la partita»");
    lento(2000);
    W.clicca(P, /Trova la partita/, ".modo-grande"); await W.aspetta(function () { return P.document.querySelector(".tp-anno"); }, 8000); await W.dorme(400);
    var r = spia("Paky", ".tp-attesa:not(.tp-scelta)", IOT, ".tp-posto"); await W.scegliAnno(P);
    await W.dorme(300); await W.scatta("Paky", "sb1-subito");
    if (!await W.aspetta(function () { return /Si parte tra/.test(A.T(P)); }, 15000)) no("il tavolo non si apre («" + A.T(P).slice(0, 120) + "»)");
    await W.dorme(1500); r.via = true; await W.scatta("Paky", "sb1-tavolo"); lento(0);
    giudica(r, "Trova la partita", 2);
    if (!/Posto libero/.test(A.T(P)) && !W.__soloMisura) no("i posti vuoti non dicono «Posto libero»");
    // uscendo la schermata c'è subito, senza sfumare dal nero
    var buio = 0, su = false, te = performance.now(); (function g() { var s = P.document.querySelector(".schermata:not(.tp-attesa)"); if (s) { su = true; if (+P.getComputedStyle(s).opacity < 0.95) buio++; } if (performance.now() - te < 1200) requestAnimationFrame(g); })();
    P.SGCuore && P.document.querySelector(".tp-attesa .testa button, .tp-attesa .indietro, .tp-attesa [aria-label=Esci], .tp-attesa [aria-label=Indietro]").click(); await W.dorme(1300); await W.scatta("Paky", "sb1-uscita");
    if (!su) no("uscendo non arriva nessuna schermata"); if (buio) no("uscendo lo schermo resta scuro per " + buio + " disegni");
    if (false) no("i posti vuoti non dicono «Posto libero»");
    return dice(r) + (W.__noteSb ? " · " + W.__noteSb.join(" · ") : "");
  } });

  COPIONE.aggiungi("sb2", { nome: "Il link della Sala di un amico, poi il gioco nella Sala: il mio gettone subito", fai: async function () {
    lento(0); await W.apriTel("Paky", { x: 0, salaSempre: true }); var cod = await A.apriSala("Paky");
    lento(2000);
    var r = null, ap = W.apriTel("Giulia", { x: 430, hash: "sala=" + cod, salaSempre: true }); r = spia("Giulia", ".saletta-schermo, .link-avviso, .modulo-nota", IOS, ".sl-nome");
    var G = await ap; await W.aspetta(function () { return G.document.querySelector(IOS); }, 6000); await W.scatta("Giulia", "sb2-subito");
    if (!await W.aspetta(function () { return /Sei dentro/.test(A.T(G)); }, 15000)) no("Giulia non entra («" + A.T(G).slice(0, 120) + "»)");
    await W.dorme(1500); r.via = true; await W.scatta("Giulia", "sb2-dentro"); giudica(r, "la Sala", 4);
    if (G.document.querySelectorAll(IOS).length !== 1) no("io ci sono " + G.document.querySelectorAll(IOS).length + " volte");
    // un gioco della Sala
    var r2 = spia("Giulia", ".g-tris, .saletta-schermo[data-x]", ".saletta-schermo:not(.x) " + IOS, ".sl-nome");
    await A.salaLanciaGioco("Paky", "La Scalinata").catch(function () {});
    await W.dorme(6000); r2.via = true; lento(0);
    var coll = r2.testi.collegamento; if (coll) no("nel gioco della Sala si legge ancora «Collegamento in corso…»");
    return "Sala: " + dice(r) + " | gioco nella Sala: «Collegamento in corso…» " + (coll ? "visibile" : "mai") + (W.__noteSb ? " · " + W.__noteSb.join(" · ") : "");
  } });

  [["sb3", "astafanta"], ["sb5", "timeline"], ["sb6", "balla"]].forEach(function (Q) { COPIONE.aggiungi(Q[0], { nome: "Il link di un gioco (" + Q[1] + "): il mio gettone subito", fai: async function () {
    var es = [], guai = [], giochi = [[Q[1]]];
    for (var i = 0; i < giochi.length; i++) {
      var g = giochi[i]; lento(0);
      var P = await W.apriTel("Paky", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-paky" }, salaSempre: false }), nomeG = P.SGCuore.giocoDa(g[0]).nome, C;
      try { C = await W.apriStanza(P, nomeG); } catch (e) { no(g[0] + ": stanza non aperta (" + e.message.slice(0, 60) + ")"); }
      lento(2000);
      var ap = W.apriTel("Giulia", { x: 430, hash: "gioco=" + g[0] + "&stanza=" + C }), r = spia("Giulia", ".saletta-schermo, .link-avviso, .g-" + g[0], IOS, ".sl-nome"), G = await ap;
      await W.aspetta(function () { return G.document.querySelector(IOS); }, 6000); await W.scatta("Giulia", "sb3-" + g[0] + "-subito");
      if (!await W.aspetta(function () { return /Sei dentro/.test(A.T(G)); }, 15000)) no(g[0] + ": Giulia non entra («" + A.T(G).slice(0, 120) + "»)");
      await W.dorme(1300); r.via = true; await W.scatta("Giulia", "sb3-" + g[0] + "-dentro"); try { giudica(r, g[0], g[0] === "balla" ? 200 : 10);   /* (La Balla mette in saletta un riquadro suo, 'Si gioca con 5 round…': quando arriva la stanza si stringe) */ } catch (e) { guai.push(e.message.replace(/\[stanza.*/, "")); }
      if (!await W.aspetta(function () { return [].some.call(P.document.querySelectorAll(".sl-nome"), function (x) { return /^Giulia/.test(x.textContent); }); }, 4000)) guai.push(g[0] + ": Paky non vede Giulia («" + [].map.call(P.document.querySelectorAll(".sl-nome"), function (x) { return x.textContent; }).join(", ") + "»)");
      es.push(g[0] + ": " + dice(r));
    }
    if (guai.length) no(guai.join(" ### "));
    lento(0); return es.join(" | ") + (W.__noteSb ? " · " + W.__noteSb.join(" · ") : "");
  } }); });

  COPIONE.aggiungi("sb4", { nome: "Il codice sbagliato: dopo 8 secondi si legge «Non trovo…», non si resta su «Sto entrando…»", fai: async function () {
    lento(0); var G = await W.apriTel("Giulia", { x: 0, hash: "sala=ZZQX" });
    if (!await W.aspetta(function () { return /Non trovo la sala/.test(A.T(G)); }, 14000)) no("Sala: niente «Non trovo la sala» («" + A.T(G).slice(0, 120) + "»)");
    var L = await W.apriTel("Luca", { x: 430, hash: "gioco=astafanta&stanza=ZZQY" }), ok = await W.aspetta(function () { return /Non trovo|non c'è|non è|chiusa/i.test(A.T(L)); }, 16000);
    if (!ok) no("Mini Asta: niente avviso («" + A.T(L).slice(0, 120) + "»)");
    return "Sala e gioco lo dicono («" + A.T(L).slice(0, 90) + "»)";
  } });
})();
