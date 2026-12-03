// ↻ PROVE DEL «TIRA GIÙ PER RICARICARE» CON LA CONFERMA (3 dic 2026, js/cuore/ricarica.js). Profili finti, mai account veri.
// Uso (dopo copione-prova.js): await COPIONE.carica("ricarica/prove.js"); await COPIONE.prova("rg1")
// Con Edge invisibile: prova.js --porta <porta> --carica ricarica/prove.js --prova rg1,rg2,rg3
// Il dito si finge con TouchEvent veri (Touch, touchstart/touchmove/touchend) mandati all'elemento sotto il dito.
// La ricarica vera non parte mai: w.__SG_RICARICA conta le volte.
// rg1 home: tirando giù dalla cima scende la freccina ↻ (nessuna vibrazione mentre si trascina), oltre la soglia diventa lampone,
//     lasciando esce «🔄 Vuoi ricaricare la pagina?» con «Ricarica» (lampone, prima) e «Annulla»; Annulla chiude senza ricaricare,
//     Ricarica ricarica; un tiro corto non apre niente; in su e poi in giù (scorrimento normale) niente; pagina scesa niente;
//     una lista interna scesa niente; sopra un foglio aperto niente; su un pezzo che usa il dito (touch-action:none) niente;
//     con un campo dove si scrive niente.
// rg2 la Sala e la saletta del Tris (online, Paky e Giulia): il gesto c'è in tutte e due, per l'host e per chi entra.
// rg3 in partita: Tris (nella lista dei giochi senza dito) sì; lo stesso Tris tolto dalla lista no; la schermata di fine sì.
// Con W.__scattaTira(w, nome) (lo mette foto.js) le foto nei momenti giusti.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  function no(p) { throw new Error(p); }
  function pausa(ms) { return W.dorme(ms); }

  // ---- il dito finto ----
  function tocco(w, el, tipo, x, y) {
    var t = new w.Touch({ identifier: 7, target: el, clientX: x, clientY: y, pageX: x, pageY: y, screenX: x, screenY: y, radiusX: 8, radiusY: 8, force: 0.5 });
    var giu = tipo === "touchend" || tipo === "touchcancel";
    var ev = new w.TouchEvent(tipo, { touches: giu ? [] : [t], targetTouches: giu ? [] : [t], changedTouches: [t], bubbles: true, cancelable: true, composed: true });
    el.dispatchEvent(ev);
    return ev;
  }
  // il dito parte da (x, y0) e scende a scatti fino a y0 + dy (passi = le y in mezzo); restituisce il touchend (o null se resta giù)
  async function tira(w, x, y0, dy, o) {
    o = o || {};
    var el = o.el || w.document.elementFromPoint(x, y0) || w.document.body;
    tocco(w, el, "touchstart", x, y0);
    var tappe = o.tappe || [10, 30, 60, 90, 120, 150, dy];
    for (var i = 0; i < tappe.length; i++) { if (tappe[i] > dy) continue; tocco(w, el, "touchmove", x + (o.dx || 0), y0 + tappe[i]); await pausa(16); }
    if (o.resta) return null;
    return tocco(w, el, "touchend", x + (o.dx || 0), y0 + dy);
  }
  function freccina(w) { return w.document.querySelector(".sg-tira"); }
  function vista(w) { var f = freccina(w); return !!f && +f.style.opacity > 0.3; }
  function pronta(w) { var f = freccina(w); return !!f && f.classList.contains("pronta"); }
  function finestra(w) { return w.document.querySelector(".conferma-sfondo"); }
  function testoFinestra(w) { var f = finestra(w); return f ? f.innerText.replace(/\s+/g, " ").trim() : ""; }
  function chiudiFinestre(w) { [].forEach.call(w.document.querySelectorAll(".conferma-sfondo"), function (x) { x.remove(); }); }
  function spiaVibra(w) { w.__vibrate = 0; try { w.navigator.vibrate = function () { w.__vibrate++; return true; }; } catch (e) {} }
  function spiaRicarica(w) { w.__ricaricato = 0; w.__SG_RICARICA = function () { w.__ricaricato++; }; }
  async function scatta(w, nome) { if (W.__scattaTira && W.__tiraPrefisso) await W.__scattaTira(w, W.__tiraPrefisso + nome); }
  // il telefono a misura (L x H), come un telefono vero
  async function misura(nome, L, H) {
    var f = document.getElementById("tel-" + nome), w = W.finestra(nome);
    f.style.width = L + "px"; f.style.height = H + "px";
    void w.document.documentElement.offsetHeight; w.dispatchEvent(new w.Event("resize"));
    await pausa(600); w.scrollTo(0, 0);
  }

  // il gesto intero: tira oltre la soglia e controlla freccina, finestra e tasti. Restituisce "" o il perché
  async function gestoCompleto(w, x, y, chi) {
    chiudiFinestre(w);
    spiaVibra(w);
    var r = await tira(w, x, y, 70, { resta: true });
    if (!vista(w)) return chi + ": tirando giù di 70 px la freccina non scende";
    if (pronta(w)) return chi + ": a metà la freccina è già lampone";
    await scatta(w, "meta");
    var el = w.document.elementFromPoint(x, y) || w.document.body;
    for (var k = 90; k <= 170; k += 20) { tocco(w, el, "touchmove", x, y + k); await pausa(16); }
    if (!pronta(w)) return chi + ": oltre la soglia la freccina non diventa lampone";
    await scatta(w, "pronta");
    if (w.__vibrate) return chi + ": il telefono vibra mentre si trascina (" + w.__vibrate + ")";
    var fine = tocco(w, el, "touchend", x, y + 170);
    if (!fine.defaultPrevented) return chi + ": il tocco finale non è fermato (sotto partirebbe un click)";
    if (!await W.aspetta(function () { return finestra(w); }, 2000)) return chi + ": lasciando oltre la soglia non esce la finestra";
    if (!/Vuoi ricaricare la pagina\?/.test(testoFinestra(w))) return chi + ": la finestra dice «" + testoFinestra(w) + "»";
    var tasti = [].map.call(finestra(w).querySelectorAll("button"), function (b) { return b; });
    if (tasti.length !== 2 || !/^Ricarica$/.test(tasti[0].innerText.trim()) || !/^Annulla$/.test(tasti[1].innerText.trim())) return chi + ": i tasti sono «" + tasti.map(function (b) { return b.innerText.trim(); }).join(" | ") + "»";
    if (!tasti[0].classList.contains("btn-primario")) return chi + ": «Ricarica» non è il tasto lampone";
    if (!finestra(w).classList.contains("oro")) return chi + ": la finestra non ha i colori dell'app";
    await pausa(800);   // (il tasto del sì si accende dopo un attimo)
    var bg = w.getComputedStyle(tasti[0]).backgroundImage + " " + w.getComputedStyle(tasti[0]).backgroundColor;
    if (!/224, 34, 90|200, 23, 79/.test(bg)) return chi + ": «Ricarica» non è lampone (" + bg.slice(0, 80) + ")";
    await scatta(w, "finestra");
    if (vista(w)) return chi + ": con la finestra aperta la freccina è ancora giù";
    return "";
  }

  COPIONE.__tira = { gestoCompleto: gestoCompleto, chiudiFinestre: chiudiFinestre, spiaRicarica: spiaRicarica, misura: misura };

  COPIONE.aggiungi("rg1", { nome: "Tira giù per ricaricare: home (freccina, finestra, quando NON parte)", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 });
    if (!await W.aspetta(function () { return w.document.querySelector(".tessera"); }, 6000)) no("la home non si apre («" + A.T(w).slice(0, 160) + "»)");
    await pausa(500);
    spiaRicarica(w);
    if (!w.SGCuore.tiraGiu) no("il pezzo js/cuore/ricarica.js non c'è");
    var y0 = 300, x0 = 180;
    if (w.getComputedStyle(w.document.documentElement).overscrollBehaviorY !== "none") no("su html manca overscroll-behavior-y: none");
    if (w.getComputedStyle(w.document.body).overscrollBehaviorY !== "none") no("su body manca overscroll-behavior-y: none");
    var e = await gestoCompleto(w, x0, y0, "home"); if (e) no(e);
    // Annulla: chiude, niente ricarica
    var t = finestra(w).querySelectorAll("button"); t[1].click();
    await pausa(200);
    if (finestra(w)) no("«Annulla» non chiude la finestra");
    if (w.__ricaricato) no("«Annulla» ha ricaricato");
    // Ricarica
    e = await gestoCompleto(w, x0, y0, "home 2"); if (e) no(e);
    finestra(w).querySelector("button.btn-primario").click();
    await pausa(200);
    if (w.__ricaricato !== 1) no("«Ricarica» non ricarica (" + w.__ricaricato + ")");
    chiudiFinestre(w);
    // un tiro corto: la freccina torna su e niente finestra
    await tira(w, x0, y0, 80);
    await pausa(400);
    if (finestra(w)) no("un tiro corto (80 px) apre la finestra");
    if (vista(w)) no("dopo un tiro corto la freccina resta giù");
    // scorrimento normale: prima in su, poi in giù oltre la soglia → niente
    var el = w.document.elementFromPoint(x0, y0);
    tocco(w, el, "touchstart", x0, y0); tocco(w, el, "touchmove", x0, y0 - 20);
    for (var k = 0; k <= 200; k += 25) { tocco(w, el, "touchmove", x0, y0 + k); await pausa(16); }
    if (vista(w)) no("in su e poi in giù (uno scorrimento) la freccina scende");
    tocco(w, el, "touchend", x0, y0 + 200); await pausa(300);
    if (finestra(w)) no("in su e poi in giù si apre la finestra");
    // di lato
    await tira(w, x0, y0, 160, { dx: 120, tappe: [10, 40, 80, 160] }); await pausa(300);
    if (finestra(w)) no("un trascinamento di lato apre la finestra");
    // la pagina scesa: niente (se la home scorre)
    var se = w.document.scrollingElement, scesa = "la home non scorre: pagina scesa non provata";
    if (se.scrollHeight > se.clientHeight + 40) {
      w.scrollTo(0, 120); await pausa(100);
      await tira(w, x0, y0, 180); await pausa(300);
      if (finestra(w)) no("con la pagina scesa si apre la finestra");
      w.scrollTo(0, 0); await pausa(100); scesa = "pagina scesa provata";
    }
    // una lista interna scesa: niente; in cima: sì
    var sc = w.document.createElement("div");
    sc.style.cssText = "position:relative;height:200px;overflow-y:auto;background:#222";
    sc.innerHTML = "<div style='height:900px'>lista</div>";
    var cont = w.document.querySelector("#app > *");
    cont.insertBefore(sc, cont.firstChild); await pausa(50);
    sc.scrollTop = 80; await pausa(50);
    var rs = sc.getBoundingClientRect();
    await tira(w, 180, rs.top + 30, 180, { el: sc.firstChild }); await pausa(300);
    if (finestra(w)) no("con una lista interna scesa si apre la finestra");
    sc.scrollTop = 0; await pausa(50);
    await tira(w, 180, rs.top + 30, 180, { el: sc.firstChild }); await pausa(300);
    if (!finestra(w)) no("con la lista interna in cima la finestra non si apre");
    chiudiFinestre(w);
    // su un pezzo che usa il dito da sé (touch-action:none): niente
    sc.style.touchAction = "none"; sc.scrollTop = 0;
    await tira(w, 180, rs.top + 30, 180, { el: sc.firstChild }); await pausa(300);
    if (finestra(w)) no("su un pezzo con touch-action:none si apre la finestra");
    sc.remove();
    // sopra un foglio aperto: niente (un velo a tutto schermo sul body, come i fogli della Sala)
    var velo = w.document.createElement("div"); velo.className = "sl-velo prova";
    velo.style.cssText = "position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.5)";
    w.document.body.appendChild(velo); await pausa(50);
    await tira(w, x0, y0, 180, { el: w.document.querySelector("#app > *") }); await pausa(300);
    if (finestra(w) || vista(w)) no("con un foglio aperto il gesto parte");
    await tira(w, x0, y0, 180, { el: velo }); await pausa(300);
    if (finestra(w) || vista(w)) no("tirando giù sul foglio il gesto parte");
    velo.remove();
    // un campo dove si scrive: niente
    var inp = w.document.createElement("input"); inp.style.cssText = "position:relative;width:200px;height:40px";
    cont.insertBefore(inp, cont.firstChild); inp.focus(); await pausa(50);
    await tira(w, x0, y0, 180, { el: inp }); await pausa(300);
    if (finestra(w)) no("tirando giù su un campo si apre la finestra");
    await tira(w, x0, y0, 180, { el: w.document.querySelector("#app > *") }); await pausa(300);
    if (finestra(w)) no("con la tastiera aperta (campo attivo) si apre la finestra");
    inp.remove();
    // e alla fine di nuovo sì
    e = await gestoCompleto(w, x0, y0, "home 3"); if (e) no(e);
    chiudiFinestre(w);
    return "freccina che scende (niente vibrazione), lampone oltre la soglia, finestra «Vuoi ricaricare la pagina?» con Ricarica lampone e Annulla; niente con tiro corto, in su e poi giù, di lato, pagina o lista scesa, touch-action:none, foglio aperto, campo attivo; " + scesa;
  } });

  COPIONE.aggiungi("rg2", { nome: "Tira giù per ricaricare: la Sala e la saletta (host e chi entra)", fai: async function () {
    var S0 = await A.salaConAmici(["Giulia"]), S = S0.S, P = S0.w.Paky, G = S0.w.Giulia;
    spiaRicarica(P); spiaRicarica(G);
    await pausa(600);
    var e = await gestoCompleto(P, 180, 360, "Sala, Paky"); if (e) no(e);
    chiudiFinestre(P);
    e = await gestoCompleto(G, 180, 360, "Sala, Giulia"); if (e) no(e);
    chiudiFinestre(G);
    var C = await A.lanciaDallaSala("Paky", S, "Tris");
    if (!await W.aspetta(function () { return A.vm(C).avvId && A.dentro(G); }, 8000)) no("Giulia non entra nella saletta del Tris");
    await pausa(600);
    if (!P.document.querySelector(".saletta-schermo")) no("Paky non è nella saletta");
    e = await gestoCompleto(P, 180, 400, "saletta, Paky"); if (e) no(e);
    chiudiFinestre(P);
    e = await gestoCompleto(G, 180, 400, "saletta, Giulia"); if (e) no(e);
    chiudiFinestre(G);
    if (P.__ricaricato || G.__ricaricato) no("qualcuno ha ricaricato senza toccare Ricarica");
    if (!P.document.querySelector(".saletta-schermo") || !G.document.querySelector(".saletta-schermo")) no("dopo il gesto non si è più nella saletta");
    return "Sala e saletta del Tris: freccina e finestra per Paky e per Giulia";
  } });

  COPIONE.aggiungi("rg3", { nome: "Tira giù per ricaricare: in partita (Tris sì, gioco fuori lista no, fine sì)", fai: async function () {
    var S0 = await A.salaConAmici(["Giulia"]), S = S0.S, P = S0.w.Paky, G = S0.w.Giulia;
    var C = await A.lanciaDallaSala("Paky", S, "Tris");
    if (!await W.aspetta(function () { return A.vm(C).avvId && A.dentro(G); }, 8000)) no("Giulia non entra nella saletta del Tris");
    W.clicca(P, /Comincia/, ".sl-go");
    if (!await W.aspetta(function () { return A.vm(C).fase === "gioco" && P.document.querySelector(".tr-cella") && G.document.querySelector(".tr-cella"); }, 8000)) no("il Tris non comincia");
    await pausa(700);
    spiaRicarica(P); spiaRicarica(G);
    var s = P.document.querySelector("#app > *");
    if (!/(^|\s)g-tris(\s|$)/.test(s.className)) no("la schermata del Tris non ha il segno del gioco (" + s.className + ")");
    var cella = P.document.querySelector(".tr-cella").getBoundingClientRect();
    var e = await gestoCompleto(P, cella.left + cella.width / 2, cella.top + cella.height / 2, "Tris, Paky"); if (e) no(e);
    chiudiFinestre(P);
    if (A.vm(C).board.filter(Boolean).length) no("il gesto sulla casella ha fatto una mossa");
    e = await gestoCompleto(G, 180, 200, "Tris, Giulia"); if (e) no(e);
    chiudiFinestre(G);
    // lo stesso gioco tolto dalla lista: niente gesto in partita (come Ruota, dischi, disegno, campo…)
    var lista = P.SGCuore.tiraGiu.GIOCHI_SI; delete lista.tris;
    await tira(P, 180, 200, 200); await pausa(400);
    if (vista(P) || finestra(P)) no("in un gioco fuori dalla lista il gesto parte");
    lista.tris = 1;
    // fino alla fine: la schermata di fine del Tris ha il gesto
    if (!await A.trisFinoAllaFine(C, "Paky", "Giulia")) no("il Tris non finisce");
    if (!await W.aspetta(function () { return A.tastiFineDi(P); }, 5000)) no("a fine partita mancano i tasti");
    await pausa(800);
    e = await gestoCompleto(P, 180, 200, "fine del Tris"); if (e) no(e);
    chiudiFinestre(P);
    if (P.__ricaricato || G.__ricaricato) no("qualcuno ha ricaricato senza toccare Ricarica");
    return "Tris in partita: freccina e finestra (nessuna mossa dal gesto); fuori lista niente; fine partita sì";
  } });
})();

// rgf (le FOTO, con foto.js qui accanto): home, saletta e Tris in partita, a ogni misura di W.__misureTira (di partenza 360x780 e 360x640):
//     la freccina a metà, la freccina lampone (oltre la soglia) e la finestra. Controlla le stesse cose di rg1-rg3.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti;
  function no(p) { throw new Error(p); }
  COPIONE.aggiungi("rgf", { nome: "Tira giù per ricaricare: le foto (home, saletta, Tris)", fai: async function () {
    var R = COPIONE.__tira, mis = W.__misureTira || [[360, 780], [360, 640]], e;
    // la home
    var H = await W.apriTel("Paky", { x: 0 });
    if (!await W.aspetta(function () { return H.document.querySelector(".tessera"); }, 6000)) no("la home non si apre");
    R.spiaRicarica(H);
    for (var j = 0; j < mis.length; j++) {
      await R.misura("Paky", mis[j][0], mis[j][1]);
      W.__tiraPrefisso = "0-home-" + mis[j].join("x") + "-";
      e = await R.gestoCompleto(H, 180, Math.round(mis[j][1] * 0.45), "home " + mis[j].join("x")); if (e) no(e);
      R.chiudiFinestre(H);
    }
    if (H.__ricaricato) no("la home ha ricaricato");
    var S0 = await A.salaConAmici(["Giulia"]), S = S0.S, P = S0.w.Paky, G = S0.w.Giulia;
    R.spiaRicarica(P); R.spiaRicarica(G);
    // la Sala dell'host (una schermata del core, come la home)
    for (var i = 0; i < mis.length; i++) {
      await R.misura("Paky", mis[i][0], mis[i][1]);
      W.__tiraPrefisso = "1-sala-" + mis[i].join("x") + "-";
      e = await R.gestoCompleto(P, 180, Math.round(mis[i][1] * 0.45), "Sala " + mis[i].join("x")); if (e) no(e);
      R.chiudiFinestre(P);
    }
    var C = await A.lanciaDallaSala("Paky", S, "Tris");
    if (!await W.aspetta(function () { return A.vm(C).avvId && A.dentro(G); }, 8000)) no("Giulia non entra nella saletta del Tris");
    for (i = 0; i < mis.length; i++) {
      await R.misura("Giulia", mis[i][0], mis[i][1]);
      W.__tiraPrefisso = "2-saletta-" + mis[i].join("x") + "-";
      e = await R.gestoCompleto(G, 180, Math.round(mis[i][1] * 0.45), "saletta " + mis[i].join("x")); if (e) no(e);
      R.chiudiFinestre(G);
    }
    W.clicca(P, /Comincia/, ".sl-go");
    if (!await W.aspetta(function () { return A.vm(C).fase === "gioco" && P.document.querySelector(".tr-cella"); }, 8000)) no("il Tris non comincia");
    for (i = 0; i < mis.length; i++) {
      await R.misura("Paky", mis[i][0], mis[i][1]);
      W.__tiraPrefisso = "3-tris-" + mis[i].join("x") + "-";
      var c = P.document.querySelector(".tr-cella").getBoundingClientRect();
      e = await R.gestoCompleto(P, c.left + c.width / 2, c.top + c.height / 2, "Tris " + mis[i].join("x")); if (e) no(e);
      R.chiudiFinestre(P);
    }
    W.__tiraPrefisso = null;
    if (P.__ricaricato || G.__ricaricato) no("qualcuno ha ricaricato");
    return "foto della Sala, della saletta (chi entra) e del Tris a " + mis.map(function (m) { return m.join("x"); }).join(" e ");
  } });
})();
