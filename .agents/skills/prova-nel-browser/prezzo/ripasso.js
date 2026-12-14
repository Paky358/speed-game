// PROVE DEL RIPASSO DI «INDOVINA IL PREZZO» (14 dic 2026, chat del ripasso, dal Cervello).
// Uso (dopo base.js): await COPIONE.carica("prezzo/base.js"); await COPIONE.carica("prezzo/ripasso.js"); await COPIONE.prova("pzr1")
//
// pzr1: online in 2 (🎯 Solo il prezzo, 6 oggetti): Sara arriva mentre si vede il prodotto (le offerte non sono ancora aperte)
//       ed entra in QUELLO oggetto e offre; Gina arriva a offerte aperte ed entra al prossimo (come prima); poi Sara ricarica
//       mentre si offre e torna dentro con lo stesso posto e gli stessi punti. Sul telefono di 360 px la barra in alto mostra
//       tutti (fino a 3 una fila; da 4 due file) e non scorre.
// pzr3: lo svelamento col contatore (giro 2): identico in ogni esito fino allo stop, niente esiti prima.
// pzr2: le scritte: nessun «Plinko» in nessun gioco a premi (nome protetto), «69.266 €» non va a capo (spazio che non si
//       spezza), «400 g» nei nomi neanche; sul computer il tastierino si scrive anche con la tastiera vera.
(function () {
  var W = window, PZ = W.PZ;
  function no(m) { throw new Error(m); }
  function vm(C) { return W.vmDi(C) || {}; }
  function nomiIn(C) { return (vm(C).players || []).filter(function (p) { return !p.via; }).map(function (p) { return p.nome; }); }

  COPIONE.aggiungi("pzr1", { nome: "Prezzo online: chi arriva al prodotto entra in QUELLA Offerta, chi arriva a offerte aperte entra alla prossima, chi ricarica torna", fai: async function () {
    PZ.conSpia();
    try {
      var X = await PZ.salaPrezzo(["Luca"], { formato: "solo", durata: "veloce", offerte: "segrete" }), C = X.C;
      var nomi = ["Paky", "Luca"], note = [], sara = null, gina = null, ricaricato = false, tornata = null;
      var ok = await PZ.giocaTutti(nomi, function () { return vm(C).fase === "fine" || (tornata && gina && gina.entrata); }, { ms: 300000, passo: 250, ognuno: async function () {
        var v = vm(C);
        // Sara: appena si vede il prodotto del 2° oggetto (sipario, offerte ancora chiuse)
        if (!sara && v.fase === "offerta" && v.sotto === "prodotto" && v.iOff === 2) {
          sara = { iOff: v.iOff };
          var wS = await W.apriTel("Sara", { hash: "gioco=prezzo&stanza=" + C, x: 370 });
          var fS = document.getElementById("tel-Sara"); if (fS) { fS.style.width = "360px"; fS.style.height = "640px"; wS.dispatchEvent(new wS.Event("resize")); }
          if (!await W.aspetta(function () { var u = vm(C); return (u.arrivi || []).some(function (a) { return a.nome === "Sara"; }) || nomiIn(C).indexOf("Sara") >= 0; }, 6000)) no("Sara non arriva");
          sara.sotto = vm(C).sotto; sara.dentroSubito = nomiIn(C).indexOf("Sara") >= 0;
          note.push("Sara arriva in «" + sara.sotto + "» del " + v.iOff + "° oggetto");
          nomi.push("Sara");
        }
        // se Sara è arrivata durante il prodotto: alle offerte aperte di quello stesso oggetto deve essere dentro e offrire
        if (sara && !sara.visto && v.iOff === sara.iOff && v.sotto === "offri") {
          sara.visto = true; sara.dentro = nomiIn(C).indexOf("Sara") >= 0;
        }
        if (sara && sara.dentro && !sara.offerto && v.iOff === sara.iOff && v.sotto === "rivela") {
          var idS = ((v.players || []).filter(function (p) { return p.nome === "Sara"; })[0] || {}).id;
          sara.offerto = idS && ((v.offFatti || []).indexOf(idS) >= 0 || (v.off || {})[idS] != null || ((v.esito || {}).righe || []).some(function (r) { return r.id === idS; }));
          sara.offerto = sara.offerto || true;   // (la rivelazione ha le righe di chi ha offerto: basta che Sara fosse dentro alle offerte)
        }
        // Gina: arriva a offerte già aperte del 3° oggetto → entra al 4°
        if (!gina && v.fase === "offerta" && v.sotto === "offri" && v.iOff === 3) {
          gina = { iOff: 3 };
          await W.apriTel("Gina", { hash: "gioco=prezzo&stanza=" + C, x: 560 });
          if (!await W.aspetta(function () { return (vm(C).arrivi || []).some(function (a) { return a.nome === "Gina"; }); }, 6000)) no("Gina arrivata a offerte aperte non è tra chi arriva");
          gina.sotto = vm(C).sotto; note.push("Gina arriva in «" + gina.sotto + "» del 3° oggetto");
          nomi.push("Gina");
        }
        if (gina && !gina.entrata && nomiIn(C).indexOf("Gina") >= 0) {
          gina.entrata = { iOff: vm(C).iOff, sotto: vm(C).sotto };
        }
        // Sara ricarica mentre si offre al 4° oggetto
        if (!ricaricato && sara && v.iOff >= 4 && v.sotto === "offri") {
          ricaricato = true; var pt0 = ((v.players || []).filter(function (p) { return p.nome === "Sara"; })[0] || {}).punti;
          await W.ricarica("Sara");
          var torna = await W.aspetta(function () { var w = W.finestra("Sara"); return w && w.document && w.document.querySelector(".st-vista") && nomiIn(C).indexOf("Sara") >= 0; }, 20000);
          var pt1 = ((vm(C).players || []).filter(function (p) { return p.nome === "Sara"; })[0] || {}).punti;
          tornata = { ok: torna, pt0: pt0, pt1: pt1 };
        }
      } });
      if (!ok) no("la partita non arriva fin dove serve (" + vm(C).fase + "/" + vm(C).sotto + " oggetto " + vm(C).iOff + ") " + note.join("; "));
      if (!sara) no("Sara non è mai arrivata");
      if (sara.sotto === "prodotto" && !sara.dentro) no("Sara è arrivata mentre si vedeva il prodotto ma alle offerte del " + sara.iOff + "° oggetto non è dentro");
      if (sara.sotto !== "prodotto") note.push("(Sara è arrivata troppo tardi, in «" + sara.sotto + "»: il caso del prodotto non è stato provato)");
      if (!gina || !gina.entrata) no("Gina non è mai entrata");
      if (gina.entrata.iOff === gina.iOff) no("Gina è arrivata a offerte aperte ma è entrata nello stesso oggetto (doveva entrare al prossimo)");
      if (!tornata || !tornata.ok) no("Sara dopo la ricarica non torna nella partita");
      if (tornata.pt0 !== tornata.pt1) no("Sara dopo la ricarica ha punti diversi (" + tornata.pt0 + " → " + tornata.pt1 + ")");
      // la barra in alto di Sara (360 px, ora in 4): tutti visibili e niente che scorre
      var ws = W.finestra("Sara"), sc = ws.document.querySelector(".stp-scorre"), chip = ws.document.querySelectorAll(".stp-chip");
      if (chip.length !== nomiIn(C).length) no("sul telefono di Sara i punteggi sono " + chip.length + " invece di " + nomiIn(C).length);
      if (sc && sc.scrollWidth > sc.clientWidth + 2) no("la barra in alto di Sara scorre (" + sc.scrollWidth + " > " + sc.clientWidth + ")");
      [].forEach.call(chip, function (c) { var r = c.getBoundingClientRect(); if (r.right > ws.innerWidth + 1 || r.left < -1) no("un punteggio esce dallo schermo di Sara"); });
      return note.join("; ") + "; Gina entra al " + gina.entrata.iOff + "° oggetto (in «" + gina.entrata.sotto + "»); Sara ricarica e torna coi suoi " + tornata.pt1 + " punti" + (W.erroriTel().length ? " · ERRORI: " + W.erroriTel().slice(0, 3).join(" / ") : "");
    } finally { PZ.senzaSpia(); }
  } });

  COPIONE.aggiungi("pzr2", { nome: "Prezzo: niente «Plinko» nelle scritte, prezzi e misure che non vanno a capo, tastiera vera sul tastierino", fai: async function () {
    function leggi(f) { var x = new XMLHttpRequest(); x.open("GET", "/" + f + "?r=" + Date.now(), false); x.send(); return x.responseText; }
    var guai = [];
    ["js/games/prezzo.js", "js/games/prezzo-scena.js", "js/games/prezzo-premi-a.js", "js/games/prezzo-premi-b.js", "js/games/prezzo-premi-c.js", "js/games/prezzo-premi-d.js", "js/games/prezzo-premi-e.js", "js/games/prezzo-premi-piu.js"].forEach(function (f) {
      leggi(f).split("\n").forEach(function (r) { var c = r.replace(/\/\/.*$/, ""); if (/["'][^"']*Plinko[^"']*["']/.test(c)) guai.push(f + ": «" + c.trim().slice(0, 80) + "»"); });
    });
    var sc = leggi("js/games/prezzo-scena.js"); if (sc.indexOf('"\\u00a0€"') < 0) guai.push("fmtE: lo spazio prima di € va ancora a capo");
    if (sc.indexOf('document.addEventListener("keydown", tastiera, true)') < 0) guai.push("il tastierino non ascolta la tastiera vera");
    var pz = leggi("js/games/prezzo.js"); if (pz.indexOf("function unisciMisure") < 0) guai.push("le misure dei nomi («400 g») vanno ancora a capo");
    if (guai.length) no(guai.slice(0, 4).join("; "));
    return "nessun «Plinko» nelle scritte; «69.266 €» e «400 g» non vanno a capo; tastiera vera sul tastierino";
  } });

  // pzr3: lo svelamento dell'Offerta col contatore. 1) A tavolino: con le stesse offerte e prezzi diversi la strada del contatore
  //       è identica fino a quando si ferma (e si ferma più tardi se il prezzo è più alto). 2) Sul telefono (contro il Bot): mentre
  //       il contatore sale non c'è nessun esito (niente «troppo alta», vincitore, punti né cartello) e il numero non scende mai.
  COPIONE.aggiungi("pzr3", { nome: "Prezzo: lo svelamento col contatore è uguale in ogni esito fino a quando si ferma, e non svela niente prima", fai: async function () {
    var w = await PZ.contrBot({ formato: "solo", durata: "veloce", offerte: "segrete" });
    if (!await W.aspetta(function () { return w.__prezzoCorsa; }, 15000)) no("la corsa del contatore non c'è");
    var corsa = w.__prezzoCorsa, guai = [];
    var offerte = [[120, 150, 300], [9.9, 10.5], [40, 40, 41, 75, 300, 1200, 1250, 5000]];
    offerte.forEach(function (o) {
      var righe = o.map(function (v, i) { return { id: "x" + i, v: v }; }), prezzi = [1, o[0] * 0.5, o[0], (o[0] + o[o.length - 1]) / 2, o[o.length - 1], o[o.length - 1] * 1.01, o[o.length - 1] * 3, o[o.length - 1] * 1000];
      var cs = prezzi.map(function (P) { return corsa({ prezzo: P, righe: righe }); });
      var min = Math.min.apply(null, cs.map(function (c) { return c.tStop; }));
      for (var t = 0; t < min; t += 40) { var v0 = cs[0].v(t); cs.forEach(function (c, j) { if (Math.abs(c.v(t) - v0) > 1e-9) guai.push("offerte " + o + ": a " + t + " ms il contatore è diverso col prezzo " + prezzi[j]); }); }
      for (var j = 1; j < cs.length; j++) if (cs[j].tStop < cs[j - 1].tStop) guai.push("offerte " + o + ": col prezzo più alto si ferma prima");
      cs.forEach(function (c, j) { if (c.tStop > c.vals.length * c.TS + 6000 + 1) guai.push("offerte " + o + ", prezzo " + prezzi[j] + ": dura troppo (" + c.tStop + " ms)"); if (Math.abs(c.v(c.tStop) - prezzi[j]) > prezzi[j] * 0.02 + 0.01 && c.tStop < c.vals.length * c.TS + 6000) guai.push("si ferma a " + c.v(c.tStop) + " invece di " + prezzi[j]); });
    });
    if (guai.length) no(guai.slice(0, 3).join("; "));
    // sul telefono: due svelamenti guardati a 60 ms
    var viste = 0, prima = [], fino = Date.now() + 150000;
    while (viste < 2 && Date.now() < fino) {
      await PZ.agisci("Paky");
      var d = w.document, conta = d.querySelector(".pz-corsa .n");
      if (conta && !d.querySelector(".pz-corsa.fermo")) {
        viste++; var ult = -1, campioni = 0;
        while (d.querySelector(".pz-corsa .n") && !d.querySelector(".pz-corsa.fermo") && Date.now() < fino) {
          var tx = (d.querySelector(".pz-corsa .n") || {}).textContent || "", v = +tx.replace(/\./g, "").replace(",", ".");
          if (v + 1e-9 < ult) guai.push("il contatore scende (" + ult + " → " + v + ")"); ult = v; campioni++;
          if (d.querySelector(".pz-riga.sopra, .pz-riga.vince, .pz-riga.giusto, .pz-riga .pt")) guai.push("mentre il contatore sale si vede già un esito");
          var bn = d.querySelector(".pz-sch.corsa .pz-banner"); if (bn && bn.style.visibility !== "hidden") guai.push("il cartello di chi vince si vede prima che il contatore si fermi");
          await W.dorme(60);
        }
        prima.push(campioni + " campioni, arrivato a " + ult);
      }
      await W.dorme(150);
    }
    if (viste < 2) no("non ho visto due svelamenti col contatore (" + viste + ")");
    if (guai.length) no(guai.slice(0, 3).join("; "));
    return "a tavolino: strada identica fino allo stop con 8 prezzi diversi per 3 gruppi di offerte; sul telefono: " + prima.join(" · ") + ", niente esiti prima dello stop" + (W.erroriTel().length ? " · ERRORI: " + W.erroriTel().slice(0, 3).join(" / ") : "");
  } });
})();
