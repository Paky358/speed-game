// 🎱 BILIARDO, la stecca degli altri liscia (9 dic 2026, novità della stecca a scatti). Telefoni finti, profili finti.
// Uso: "C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8988 --carica biliardo/stecca.js --prova bi12 --rifai
// bi12 Online in 2 + Bea che guarda, con la rete LENTA e A SCATTI (ogni messaggio 120-320 ms, a gruppetti, in ordine):
//      chi tira gira la stecca col dito per 2,4 s passando da π a −π (la mira che parte ha l'angolo «girato», come può capitare),
//      poi si ferma, poi torna un po' indietro, poi tira. Sugli altri due telefoni, fotogramma per fotogramma, la stecca che si vede:
//      - scivola: quasi mai ferma mentre l'altro gira, e nessun fotogramma salta più di 3 passi normali;
//      - va sempre dalla stessa parte del dito (mai indietro, mai il giro lungo da π a −π) e arriva dove è arrivato il dito;
//      - sta indietro di poco (meno di 0,6 s);
//      e il tiro: dopo, le palle sono uguali su tutti e tre (il tiro parte dal colpo registrato, non dalla stecca vista).
// Con il gioco di prima (server con la cartella «sopra») la stessa prova misura i salti di allora: W.__provaStecca({ prima: true }).
// La usa anche D:/SG-tavoli-prove/biliardo/stecca-video.js (video e grafico prima e dopo).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, vm = A.vm, no = A.no;
  var PAP = "IL PAPPONE";
  function BI(w) { return w && w.__BI; }
  function st(w) { return BI(w) && BI(w).stato ? BI(w).stato() : null; }
  function puo(w) { return !!(BI(w) && BI(w).puoi && BI(w).puoi()); }
  function fermo(w, n) { var s = st(w); return s && !s.anim && !s.attesa && (n == null || s.n === n); }
  function giro(d) { while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; }
  function errori(w) { return (w.__err || []).filter(function (e) { return !/404|carte\/giochi|Failed to load resource/.test(e); }); }
  async function apriStanza(w) {
    var tess = await W.aspetta(function () { return A.tessera(w, "Biliardo"); }, 8000);
    if (!tess) no("non trovo la tessera «Biliardo»");
    tess.click(); await W.dorme(500);
    var bm = await W.aspetta(function () { return [].find.call(w.document.querySelectorAll(".modo-grande, .modo-scelta button, button"), function (b) { return /apro io/.test(b.textContent); }); }, 8000);
    if (!bm) no("in «Come giocate?» non c'è «apro io»");
    bm.click(); await W.dorme(500);
    if (!await W.aspetta(function () { return W.clicca(w, /Apri la stanza/); }, 5000)) no("non trovo «Apri la stanza»");
    var C = await W.aspetta(function () { var b = w.document.querySelector(".sl-cod b"); return b && /^[A-Z0-9]{4}$/.test(b.textContent) ? b.textContent : null; }, 8000);
    if (!C) no("la stanza non ha il codice");
    return C;
  }
  // la rete lenta e a scatti: ogni messaggio 120-320 ms, sempre in ordine (come la rete vera: a gruppetti)
  function reteLenta(on) {
    if (!on) { Object.defineProperty(W.BR, "ritardo", { value: 4, writable: true, configurable: true, enumerable: true }); return; }
    var ultimo = 0;
    Object.defineProperty(W.BR, "ritardo", { configurable: true, enumerable: true, set: function () {},
      get: function () { var t = performance.now(), arr = Math.max(ultimo + 1, t + 120 + Math.random() * 200); ultimo = arr; return arr - t; } });
  }
  // la stecca che si vede su un telefono (col gioco di prima: l'ultima mira arrivata, così com'era)
  function vista(w) { var b = BI(w); if (!b) return null; if (b.miraVista) return b.miraVista(); var u = b.ui(); return u && u.miraLive ? u.miraLive.m : null; }
  function ev(w, cv, tipo, x, y) { cv.dispatchEvent(new w.PointerEvent(tipo, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 7, pointerType: "touch", isPrimary: true })); }
  // il dito gira intorno alla bianca: passi × di radianti, ogni 16 ms
  async function arco(w, t0, passi, di) {
    var ui = BI(w).ui(), g = ui.geo, r = ui.scena.getBoundingClientRect(), bx = r.left + g.OX + ui.ctrl.cx * g.W, by = r.top + g.OY + ui.ctrl.cy * g.W, rr = Math.min(160, g.W * 0.55);
    var pt = function (t) { return [bx + rr * Math.cos(t), by + rr * Math.sin(t)]; }, p = pt(t0);
    ev(w, ui.cvV, "pointerdown", p[0], p[1]); await W.dorme(40);
    for (var i = 1; i <= passi; i++) { p = pt(t0 + di * i); ev(w, ui.cvV, "pointermove", p[0], p[1]); await W.dorme(16); }
    ev(w, ui.cvV, "pointerup", p[0], p[1]);
  }
  // le misure di una traccia (k = colonna): solo il primo arco, da prima che parta a quando l'altro telefono l'ha finito
  function analizza(tr, k, tA, tB, tot, dur) {
    var pts = tr.filter(function (x) { return x[k] != null; }); if (pts.length < 10) return { niente: true };
    var u = [], prev = null;
    pts.forEach(function (x) { var v = x[k]; u.push(prev == null ? v : u[u.length - 1] + giro(v - prev)); prev = v; });
    var iA = 0; while (iA + 1 < pts.length && pts[iA + 1][0] < tA) iA++;
    var iB = iA; while (iB + 1 < pts.length && pts[iB + 1][0] < tB) iB++;
    var a0 = u[iA], dir = tot > 0 ? 1 : -1, d5 = Math.abs(tot) * 0.05;
    var inizio = -1, fine = -1, indietro = 0, metaT = null;
    for (var i = iA + 1; i <= iB; i++) {
      var fatto = (u[i] - a0) * dir;
      if (inizio < 0 && fatto > d5) inizio = i;
      if (fatto < Math.abs(tot) - d5) fine = i;
      if (metaT == null && fatto >= Math.abs(tot) / 2) metaT = pts[i][0];
      var dd = (u[i] - u[i - 1]) * dir; if (dd < 0) indietro += -dd;
    }
    var om = Math.abs(tot) / dur, fermi = 0, n = 0, salto = 0;
    for (var j = Math.max(inizio, iA + 1); inizio > 0 && j <= fine; j++) {
      var dt = Math.max(1, pts[j][0] - pts[j - 1][0]), dv = (u[j] - u[j - 1]) * dir; n++;
      if (Math.abs(dv) < 1e-5) fermi++;
      salto = Math.max(salto, dv / (om * dt));
    }
    return { viaggio: (u[iB] - a0) * dir, indietro: indietro, fermi: n ? fermi / n : 1, salto: salto, fotogrammi: n, meta: metaT, fine: pts[iB][k] };
  }

  // la prova (o le misure per le foto): o.prima = il gioco di prima (niente controlli, solo numeri); o.video = registra la stecca di chi riceve
  W.__provaStecca = async function (o) {
    o = o || {};
    var P = await W.apriTel(PAP, { x: 0 }), C = await apriStanza(P);
    var G = await W.apriTel("Giulia", { x: 185, hash: "gioco=biliardo&stanza=" + C });
    if (!await W.aspetta(function () { return vm(C).avvId || (vm(C).players || []).length === 2; }, 10000)) no("Giulia non entra");
    var Bea = await W.apriTel("Bea", { x: 370, hash: "gioco=biliardo&stanza=" + C + "&guarda=1" });
    await W.dorme(800);
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/, ".sl-go") || W.clicca(P, /Comincia/); }, 8000)) no("non trovo «Comincia»");
    if (!await W.aspetta(function () { return vm(C).fase === "gioco" && [P, G, Bea].every(function (w) { return st(w) && fermo(w); }); }, 15000)) no("la partita non parte su tutti");
    var v = vm(C), chi = v.turno, Sx = [P, G][chi], Rx = [P, G][1 - chi], nS = chi ? "Giulia" : PAP, nR = chi ? PAP : "Giulia";
    if (!await W.aspetta(function () { return puo(Sx); }, 8000)) no(nS + " non può tirare");
    reteLenta(true);
    var tr = [], vai = true, rec = null, ris = {};
    try {
      await W.dorme(700);
      var ui = BI(Sx).ui(), orig = ui.cb.onMira;
      ui.cb.onMira = function (m) { if (m) m.a = Math.atan2(Math.sin(m.a), Math.cos(m.a)); return orig.apply(this, arguments); };   // (l'angolo «girato» tra −π e π)
      ui.ctrl.a = Math.PI - 0.9;
      if (o.video) rec = W.__registraStecca(Rx, o.video);
      (function camp() {
        if (!vai) return;
        var mR = vista(Rx), mB = vista(Bea), t = performance.now();
        var uR = BI(Rx).ui(), L = uR && uR.miraLive, secco = !!(L && L.buf && L.buf.length && L.base != null && Rx.performance.now() - L.base > L.buf[L.buf.length - 1].t);
        tr.push([t, BI(Sx).ui().ctrl.a, mR ? mR.a : null, mB ? mB.a : null, secco, L ? Math.round(L.rit || 0) : null]);
        if (rec) rec.fotogramma(mR);
        requestAnimationFrame(camp);
      })();
      await W.dorme(400);
      var a0 = ui.ctrl.a, tA = performance.now();
      await arco(Sx, a0 + 1.9, 150, 0.012);   // 1,8 radianti in 2,4 s, passando da π a −π
      var tB = performance.now(), dito1 = giro(ui.ctrl.a - a0);
      await W.dorme(1300);
      var tC = performance.now();
      await arco(Sx, a0 - 1.2, 40, -0.015);   // poi un po' indietro, più svelto
      await W.dorme(1300);
      vai = false;
      var fineS = ui.ctrl.a;
      if (rec) ris.video = await rec.ferma();
      // le misure
      var tot = 150 * 0.012, dur = tB - tA, sM = analizza(tr, 1, tA, tC, tot, dur), mis = [["chi tiene la partita", 2], ["chi guarda", 3]].map(function (q, i) {
        var m = analizza(tr, q[1], tA, tC, tot, dur), chiN = i === 0 ? nR : "Bea";
        if (m.niente) { if (!o.prima) no(chiN + ": la stecca dell'altro non si vede"); return m; }
        m.chi = chiN; m.ritardo = m.meta != null && sM.meta != null ? m.meta - sM.meta : null;
        var ult = vista(i === 0 ? Rx : Bea);
        m.arriva = ult ? Math.abs(giro(ult.a - fineS)) : 9;
        return m;
      });
      mis[0].chi = nR + " (" + (chi ? "riceve da chi apre la partita" : "riceve dal telefono di chi la tiene") + ")";
      ris.mis = mis; ris.tr = tr; ris.tA = tA; ris.tB = tB; ris.tC = tC; ris.dito = dito1; ris.dito2 = sM; ris.secchi = tr.filter(function (q) { return q[0] > tA + 500 && q[0] < tB && q[4]; }).length;   // (mentre il dito gira: nella pausa dopo è giusto che non arrivi niente) ris.rit = tr.filter(function (q) { return q[5] != null; }).map(function (q) { return q[5]; });
      if (!o.prima) mis.forEach(function (m) {
        if (m.fermi > Math.max(0.05, sM.fermi + 0.02)) no(m.chi + ": la stecca resta ferma nel " + Math.round(m.fermi * 100) + "% dei fotogrammi mentre l'altro gira (il dito: " + Math.round(sM.fermi * 100) + "%) · " + testoMis(m));
        if (m.salto > 3) no(m.chi + ": un fotogramma salta " + m.salto.toFixed(1) + " passi normali · " + testoMis(m));
        if (m.indietro > 0.01) no(m.chi + ": la stecca torna indietro di " + m.indietro.toFixed(3) + " rad mentre il dito va avanti");
        if (Math.abs(m.viaggio - tot) > 0.03) no(m.chi + ": la stecca gira di " + m.viaggio.toFixed(2) + " rad, il dito di " + tot.toFixed(2) + " (il giro lungo?)");
        if (m.ritardo == null || m.ritardo > 600) no(m.chi + ": la stecca sta indietro di " + Math.round(m.ritardo) + " ms");
        if (m.arriva > 0.002) no(m.chi + ": alla fine la stecca non è dove si è fermato il dito (" + m.arriva.toFixed(4) + ")");
      });
      // il tiro: dal colpo registrato, le palle uguali su tutti
      var n0 = vm(C).n, c = await new Promise(function (res) { BI(Sx).pensa("difficile", res); });
      if (!c || !BI(Sx).tira(c)) no("il tiro non parte");
      if (!await W.aspetta(function () { var x = vm(C); return x.n !== n0 || x.fase === "fine"; }, 30000)) no("l'host non accetta il tiro");
      var n1 = vm(C).n;
      if (!await W.aspetta(function () { return [P, G, Bea].every(function (w) { return fermo(w, n1); }); }, 30000)) no("dopo il tiro i telefoni non si fermano");
      var b0 = st(P).b; [[G, "Giulia"], [Bea, "Bea"]].forEach(function (x) { if (st(x[0]).b !== b0) no("dopo il tiro le palle non sono uguali su " + x[1]); });
      [[P, PAP], [G, "Giulia"], [Bea, "Bea"]].forEach(function (x) { var e = errori(x[0]); if (e.length) no(x[1] + ", errori: " + e.slice(0, 2).join(" / ")); });
    } finally { vai = false; reteLenta(false); if (rec && !rec.fermato) try { await rec.ferma(); } catch (e) {} }
    return ris;
  };
  function testoMis(m) {
    return m.chi + ": ferma nel " + Math.round(m.fermi * 100) + "% dei fotogrammi, salto più grande " + m.salto.toFixed(1) + " passi, indietro " + m.indietro.toFixed(3) + " rad, gira " + m.viaggio.toFixed(2) + " rad, " + Math.round(m.ritardo) + " ms dietro al dito";
  }
  W.__testoStecca = testoMis;

  COPIONE.aggiungi("bi12", { nome: "Biliardo online con la rete lenta: la stecca dell'altro scivola liscia (niente salti, mai il giro lungo), il tiro uguale su tutti", fai: async function () {
    var r = await W.__provaStecca({});
    var rr = r.rit || []; return r.mis.map(testoMis).join(" · ") + " · il dito: fermo " + Math.round(r.dito2.fermi * 100) + "%, " + Math.round(r.dito2.fotogrammi) + " fotogrammi · mentre il dito gira, senza il pezzo dopo già arrivato: " + r.secchi + " fotogrammi · indietro di " + (rr.length ? Math.min.apply(null, rr) + "-" + Math.max.apply(null, rr) : "?") + " ms · il tiro: palle uguali su tutti";
  } });
})();
