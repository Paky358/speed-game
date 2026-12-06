// 🎱 BILIARDO, palla 8 (4 dic 2026, ramo biliardo). Le prove nel browser coi telefoni finti (profili finti, mai account veri).
// Uso (Edge invisibile, il server della copia acceso sulla porta):
//   "C:\Program Files\nodejs\node.exe" C:\Users\joetr\sg-strumenti\prova.js --porta 8987 --carica biliardo/prove.js --prova bi0,bi1,bi2,bi3,bi4,bi5 --rifai
// bi0 Visibile a tutti (dal 6 dic 2026 sera): la tessera «Biliardo» c'è per IL PAPPONE e per Giulia (prima era nascosta: GIOCHI_NASCOSTI).
// bi1 Contro il Bot: IL PAPPONE tira col dito finto (il colpo che sceglierebbe un Bot bravo), il Bot tira da solo; mai due che tirano;
//     si arriva alla fine (o a 60 tiri) senza errori, la fine dice chi ha vinto.
// bi2 Online in 2 + Bea che guarda col link: a ogni tiro può tirare solo chi tocca; dopo ogni tiro le palle sono nello STESSO posto
//     su tutti e tre i telefoni (il tiro si calcola una volta sola); la fine uguale su tutti; «Rivincita» riporta in saletta.
// bi3 Le misure: in partita su 360x640, 360x780 e 412x915 niente scorre, il tavolo intero tra i nomi in alto e i comandi in basso
//     (anche per chi guarda, con la targhetta).
// bi4 Online: l'host ricarica a metà partita e la partita riprende dove era (stesse palle, stesso turno) per tutti.
// bi5 Sullo stesso telefono in 2: «passa il telefono», chi tira cambia, il tiro sbagliato passa il turno.
// bi7 Il ⚙️: le scelte Gioco, Regolamento, Buche; le righe che non servono spariscono; Palla 9 con le buche strette contro il Bot
//     fino alla fine (9 palle a rombo, la 9 al centro in alto, le buche strette disegnate e nella fisica, si colpisce la più bassa).
// bi8 Palla 10 contro il Bot: 10 palle, la buca si dice a ogni tiro (l'etichetta «🔟 Qui»), fino alla fine.
// bi9 Online all'inglese con le buche strette in 2 + Bea che guarda: il riassunto della saletta lo dice, stesse palle e stesse buche
//     su tutti; un fallo apposta dà «✌️ 2 tiri» all'altro (lo vedono tutti), poi si gioca uguale.
// bi10 Da bar contro il Bot: dopo un fallo apposta il Bot ha la bianca sotto la linea e la mette davvero lì.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, vm = A.vm, no = A.no;
  var aggiungi = function (n, o) {
    var fai = o.fai;
    o.fai = async function () { try { return await fai.apply(this, arguments); } catch (e) { if (e && e.stack && !/^NO|NO:/.test(String(e.message))) e.message += " ⟪" + String(e.stack).split("\n").slice(1, 3).join(" ← ").replace(/\s+/g, " ") + "⟫"; throw e; } };
    return COPIONE.aggiungi(n, o);
  };
  var PAP = "IL PAPPONE";
  function errori(w) { return (w.__err || []).filter(function (e) { return !/404|carte\/giochi|Failed to load resource/.test(e); }); }
  function BI(w) { return w && w.__BI; }
  function st(w) { return BI(w) && BI(w).stato ? BI(w).stato() : null; }
  function puo(w) { return !!(BI(w) && BI(w).puoi && BI(w).puoi()); }
  function pensa(w, liv) { return new Promise(function (res) { BI(w).pensa(liv || "difficile", function (c) { res(c); }); }); }
  function fermo(w, n) { var s = st(w); return s && !s.anim && !s.attesa && (n == null || s.n === n); }
  async function apriGioco(w, modo) {
    var tess = await W.aspetta(function () { return A.tessera(w, "Biliardo"); }, 8000);
    if (!tess) no("non trovo la tessera «Biliardo» («" + T(w).slice(0, 80) + "»)");
    tess.click(); await W.dorme(500);
    var bm = await W.aspetta(function () { return [].find.call(w.document.querySelectorAll(".modo-grande, .modo-scelta button, button"), function (b) { return modo.test(b.textContent); }); }, 8000);
    if (!bm) no("in «Come giocate?» non c'è " + modo + " («" + T(w).slice(0, 100) + "»)");
    bm.click(); await W.dorme(500);
  }
  async function comincia(w) {
    for (var k = 0; k < 6 && !w.document.querySelector(".bi-scena"); k++) {
      var b = [].find.call(w.document.querySelectorAll(".schermata .piede button, .schermata button"), function (x) { return /Comincia|Gioca|Inizia|Avanti|▶/.test(x.textContent) && !x.disabled; });
      if (b) b.click(); await W.dorme(700);
    }
    if (!await W.aspetta(function () { return w.document.querySelector(".bi-scena") && st(w); }, 8000)) no("la partita non parte («" + T(w).slice(0, 100) + "») errori: " + (w.__err || []).slice(0, 4).join(" / "));
  }
  // tocca una scelta del ⚙️ (il titolo grande del riquadro)
  function chip(w, testo) {
    var c = [].find.call(w.document.querySelectorAll(".modo-chip"), function (b) { var t = b.querySelector(".mt"); return t && t.textContent.trim() === testo && b.offsetParent; });
    if (!c) no("nel ⚙️ non c'è la scelta «" + testo + "»");
    c.click(); return c;
  }
  function riga(w, titolo) { var e = [].find.call(w.document.querySelectorAll(".etichetta"), function (x) { return x.textContent.trim() === titolo; }); return e && e.style.display !== "none" ? e : null; }
  async function apriStanza(w, scelte) {
    await apriGioco(w, /apro io/);
    if (scelte) { await W.aspetta(function () { return w.document.querySelector(".modo-chip"); }, 5000); scelte.forEach(function (t) { chip(w, t); }); }
    if (!await W.aspetta(function () { return W.clicca(w, /Apri la stanza/); }, 5000)) no("non trovo «Apri la stanza» («" + T(w).slice(0, 100) + "»)");
    var C = await W.aspetta(function () { var b = w.document.querySelector(".sl-cod b"); return b && /^[A-Z0-9]{4}$/.test(b.textContent) ? b.textContent : null; }, 8000);
    if (!C) no("la stanza non ha il codice");
    return C;
  }
  // gioca online (o finché `quanti` tiri): tels = [host, ospite], guardano = altri telefoni. Dopo ogni tiro le palle uguali ovunque
  async function giocaOnline(C, tels, guardano, quanti, dopo) {
    var tutti = tels.concat(guardano || []), fino = Date.now() + 420000, tiri = [], ultimo = -1, animPrima = null;
    function visto(n) { if (animPrima) tutti.forEach(function (w, k) { if (st(w).nAnim <= animPrima[k]) no("tiro " + n + ": sul telefono " + k + " il tiro non si è visto muovere"); }); }
    while (Date.now() < fino && tiri.length < (quanti || 999)) {
      var v = vm(C);
      if (v.fase === "fine") break;
      if (v.fase !== "gioco" || v.n === ultimo) { await W.dorme(150); continue; }
      // tutti fermi sullo stesso tiro
      if (!await W.aspetta(function () { return tutti.every(function (w) { return fermo(w, v.n); }); }, 25000))
        no("dopo il tiro " + v.n + " i telefoni non si fermano: " + tutti.map(function (w) { var s = st(w); return s ? s.n + (s.anim ? "a" : "") + (s.attesa ? "q" : "") : "-"; }).join(" "));
      var b0 = st(tels[0]).b;
      tutti.forEach(function (w, k) { if (st(w).b !== b0) no("tiro " + v.n + ": le palle non sono uguali sul telefono " + k + " (" + diff(st(w).b, b0) + ")"); });
      visto(v.n);
      // solo chi tocca può tirare
      await W.dorme(200);
      tutti.forEach(function (w, k) { var deve = k === v.turno && k < 2; if (puo(w) !== deve) no("tiro " + v.n + ": il telefono " + k + (deve ? " non può tirare ma tocca a lui" : " può tirare ma tocca al " + v.turno)); });
      var w = tels[v.turno], c = await pensa(w, "difficile");
      if (!c) no("nessun colpo pensato");
      ultimo = v.n; animPrima = tutti.map(function (x) { return st(x).nAnim; });
      if (!BI(w).tira(c)) no("tira() rifiutato al tiro " + v.n);
      tiri.push(v.turno);
      if (!await W.aspetta(function () { var x = vm(C); return x.n !== ultimo || x.fase === "fine"; }, 30000)) no("l'host non ha accettato il tiro " + ultimo);
      if (dopo) await dopo(tiri.length, vm(C));
    }
    // l'ultimo tiro: tutti fermi e uguali
    var vf = vm(C);
    await W.aspetta(function () { return tutti.every(function (w) { return fermo(w, vf.n); }); }, 25000);
    var bf = st(tels[0]).b; tutti.forEach(function (w, k) { if (st(w).b !== bf) no("alla fine le palle non sono uguali sul telefono " + k); });
    visto(vf.n);
    return tiri;
  }
  function diff(a, b) { var d = []; for (var i = 0; i < 16; i++) if (a.substr(i * 4, 4) !== b.substr(i * 4, 4)) d.push(i); return "palle " + d.join(","); }
  // il tavolo tra i nomi in alto e i comandi in basso; niente scorre
  function misureOk(w, nome) {
    var d = w.document, ui = BI(w).ui(); if (!ui || !ui.geo) return nome + ": niente tavolo";
    var g = ui.geo, B = BI(w).B, bordo = (B.CU + B.LE) * g.W;
    var top = g.OY - bordo, bot = g.OY + 2 * g.W + bordo, sx = g.OX - bordo, dx = g.OX + g.W + bordo;
    if (d.documentElement.scrollHeight > w.innerHeight + 1) return nome + ": la pagina scorre";
    var hud = ui.hud.getBoundingClientRect(), pan = ui.pan.getBoundingClientRect();
    if (hud.bottom > top + 1) return nome + ": i nomi in alto coprono il tavolo (" + hud.bottom.toFixed(0) + " > " + top.toFixed(0) + ")";
    var basso = pan; var tg = d.querySelector(".sg-targa, .targa-guarda, .gu-targa");
    if (getComputedStyle(ui.pan).display !== "none" && pan.height > 0 && pan.top < bot - 1) return nome + ": i comandi coprono il tavolo (" + pan.top.toFixed(0) + " < " + bot.toFixed(0) + ")";
    if (tg && tg.getBoundingClientRect().height > 0 && tg.getBoundingClientRect().top < bot - 1) return nome + ": la targhetta di chi guarda copre il tavolo";
    if (sx < -1 || dx > w.innerWidth + 1 || bot > w.innerHeight + 1) return nome + ": il tavolo esce dallo schermo";
    if (g.W < 120) return nome + ": tavolo troppo piccolo (" + g.W + ")";
    return "";
  }
  async function misura(w, nome, L, H) {
    var f = document.getElementById("tel-" + nome); f.style.width = L + "px"; f.style.height = H + "px";
    void w.document.documentElement.offsetHeight; w.dispatchEvent(new w.Event("resize")); await W.dorme(700);
    return misureOk(w, nome + " " + L + "x" + H);
  }

  // ---------- bi0: visibile a tutti (dal 6 dic 2026 sera; prima nascosto) ----------
  aggiungi("bi0", { nome: "Biliardo visibile a tutti: la tessera c'è per IL PAPPONE e per Giulia", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0 }), G = await W.apriTel("Giulia", { x: 185 });
    if (!await W.aspetta(function () { return A.tessera(P, "Biliardo"); }, 8000)) no("IL PAPPONE non vede la tessera");
    if (!await W.aspetta(function () { return A.tessera(G, "Biliardo"); }, 8000)) no("Giulia non vede la tessera del Biliardo");
    return "la vedono tutti";
  } });

  // ---------- bi1: contro il Bot ----------
  aggiungi("bi1", { nome: "Biliardo contro il Bot: si gioca fino in fondo", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0 });
    await apriGioco(P, /Contro il Bot/); await comincia(P);
    var fino = Date.now() + 480000, tiri = { io: 0, bot: 0 }, ultimo = -1, s;
    while (Date.now() < fino && tiri.io + tiri.bot < 60) {
      s = st(P); if (!s) no("il tavolo è sparito");
      if (s.fase === "fine") break;
      if (s.fase !== "gioco" || s.anim || s.attesa || s.n === ultimo) { await W.dorme(150); continue; }
      if (s.turno === 0) {
        await W.dorme(250); s = st(P); if (s.anim || s.turno !== 0 || s.n === ultimo) continue;
        if (!puo(P)) no("tocca a IL PAPPONE ma non può tirare (tiro " + s.n + ")");
        var c = await pensa(P, "difficile"); ultimo = s.n;
        if (!BI(P).tira(c)) no("tira() rifiutato"); tiri.io++;
      } else {
        if (puo(P)) no("tocca al Bot ma IL PAPPONE può tirare");
        ultimo = s.n; tiri.bot++;
      }
      if (!await W.aspetta(function () { var x = st(P); return x && (x.n !== ultimo || x.fase !== "gioco"); }, 40000)) no("il tiro " + ultimo + " non finisce (turno " + s.turno + ")");
    }
    s = st(P);
    var er = errori(P); if (er.length) no("errori: " + er.slice(0, 3).join(" / "));
    var fine = s.fase === "fine";
    if (fine) { await W.dorme(2500); if (!/vinto|vince|Vince|Hai perso/i.test(T(P))) no("la fine non dice chi ha vinto («" + T(P).slice(0, 120) + "»)"); }
    return (fine ? "finita, vince " + (s.vincitore === 0 ? "IL PAPPONE" : "il Bot") + " («" + s.motivo + "»)" : "non finita") + " · tiri IL PAPPONE " + tiri.io + ", Bot " + tiri.bot;
  } });

  // ---------- bi2: online in 2 + chi guarda ----------
  aggiungi("bi2", { nome: "Biliardo online in 2 + Bea che guarda: stesse palle su tutti, fine uguale", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0 }), C = await apriStanza(P);
    var G = await W.apriTel("Giulia", { x: 185, hash: "gioco=biliardo&stanza=" + C });
    if (!await W.aspetta(function () { return vm(C).avvId || (vm(C).players || []).length === 2; }, 10000)) no("Giulia non entra (" + JSON.stringify(vm(C)).slice(0, 200) + ")");
    var Bea = await W.apriTel("Bea", { x: 370, hash: "gioco=biliardo&stanza=" + C + "&guarda=1" });
    await W.dorme(800);
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/, ".sl-go") || W.clicca(P, /Comincia/); }, 8000)) no("non trovo «Comincia»");
    if (!await W.aspetta(function () { return vm(C).fase === "gioco"; }, 12000)) no("la partita non parte");
    if (!await W.aspetta(function () { return [P, G, Bea].every(function (w) { return st(w); }); }, 10000)) no("il tavolo non c'è su tutti: " + [P, G, Bea].map(function (w) { return !!st(w); }));
    var tiri = await giocaOnline(C, [P, G], [Bea]);
    var v = vm(C); if (v.fase !== "fine") no("la partita non finisce (" + tiri.length + " tiri)");
    await W.dorme(2500);
    [[P, PAP], [G, "Giulia"], [Bea, "Bea"]].forEach(function (x) {
      if (!/vinto|vince|Vince|perso/i.test(T(x[0]))) no(x[1] + ": la fine non dice chi ha vinto («" + T(x[0]).slice(0, 100) + "»)");
      var e = errori(x[0]); if (e.length) no(x[1] + ", errori: " + e.slice(0, 2).join(" / "));
    });
    // la rivincita: tutti in saletta
    if (!W.clicca(P, /Rivincita|Nuova partita/)) no("l'host non ha «Rivincita»");
    if (!await W.aspetta(function () { return vm(C).fase === "lobby" || vm(C).fase === "gioco"; }, 10000)) no("dopo «Rivincita» non si torna in saletta (" + vm(C).fase + ")");
    // la seconda partita: i tiri si vedono muovere su tutti (come la prima)
    var gara1 = st(P).gara;
    await W.aspetta(function () { return W.clicca(P, /Comincia/, ".sl-go") || vm(C).fase === "gioco"; }, 10000);
    if (!await W.aspetta(function () { return vm(C).fase === "gioco" && [P, G, Bea].every(function (w) { var s = st(w); return s && s.fase === "gioco" && s.gara !== gara1; }); }, 15000)) no("la rivincita non parte su tutti");
    var tiri2 = await giocaOnline(C, [P, G], [Bea], 4);
    return "rivincita: altri " + tiri2.length + " tiri visti da tutti · prima partita: tiri " + tiri.length + " (" + tiri.filter(function (q) { return !q; }).length + " IL PAPPONE, " + tiri.filter(Boolean).length + " Giulia) · vince " + (v.vincitore === 0 ? PAP : "Giulia") + " («" + v.motivo + "»)";
  } });

  // ---------- bi3: le misure ----------
  aggiungi("bi3", { nome: "Biliardo: il tavolo intero e niente scorre su 360x640, 360x780 e 412x915", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0 }), C = await apriStanza(P);
    var G = await W.apriTel("Giulia", { x: 185, hash: "gioco=biliardo&stanza=" + C });
    if (!await W.aspetta(function () { return vm(C).avvId || (vm(C).players || []).length === 2; }, 10000)) no("Giulia non entra");
    var Bea = await W.apriTel("Bea", { x: 370, hash: "gioco=biliardo&stanza=" + C + "&guarda=1" });
    await W.dorme(800);
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/, ".sl-go") || W.clicca(P, /Comincia/); }, 8000)) no("non trovo «Comincia»");
    if (!await W.aspetta(function () { return [P, G, Bea].every(function (w) { return st(w); }); }, 12000)) no("il tavolo non c'è su tutti");
    var esiti = [];
    for (var m of [[360, 640], [360, 780], [412, 915], [320, 568]]) for (var x of [[P, PAP], [G, "Giulia"], [Bea, "Bea"]]) {
      var r = await misura(x[0], x[1], m[0], m[1]); if (r) no(r);
      esiti.push(x[1].split(" ")[0] + " " + m[0] + "x" + m[1] + " W" + BI(x[0]).ui().geo.W);
    }
    return esiti.join(" · ");
  } });

  // ---------- bi4: l'host ricarica ----------
  aggiungi("bi4", { nome: "Biliardo online: l'host ricarica e la partita riprende uguale", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0 }), C = await apriStanza(P);
    var G = await W.apriTel("Giulia", { x: 185, hash: "gioco=biliardo&stanza=" + C });
    if (!await W.aspetta(function () { return vm(C).avvId || (vm(C).players || []).length === 2; }, 10000)) no("Giulia non entra");
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/, ".sl-go") || W.clicca(P, /Comincia/); }, 8000)) no("non trovo «Comincia»");
    if (!await W.aspetta(function () { return vm(C).fase === "gioco" && st(G); }, 12000)) no("la partita non parte");
    await giocaOnline(C, [P, G], [], 4);
    var prima = vm(C); if (prima.fase !== "gioco") return "finita in 4 tiri: niente da riprendere";
    await W.aspetta(function () { return fermo(P, prima.n) && fermo(G, prima.n); }, 20000);
    var bPrima = st(P).b, nPrima = prima.n, tPrima = prima.turno;
    await W.dorme(2500);   // (la partita si ricorda)
    P = await W.ricarica(PAP);
    if (!await W.aspetta(function () { return st(P) && st(P).n === nPrima; }, 20000)) no("dopo la ricarica l'host non è tornato al tiro " + nPrima + " (" + JSON.stringify(st(P) && { n: st(P).n, fase: st(P).fase }) + ", «" + T(P).slice(0, 100) + "»)");
    var s = st(P); if (s.b !== bPrima) no("dopo la ricarica le palle sono cambiate (" + diff(s.b, bPrima) + ")");
    if (s.turno !== tPrima) no("dopo la ricarica il turno è cambiato");
    await W.aspetta(function () { return fermo(G, nPrima) && vm(C).fase === "gioco"; }, 15000);
    if (st(G).b !== bPrima) no("Giulia dopo la ricarica dell'host ha altre palle");
    var tiri = await giocaOnline(C, [P, G], [], 4);
    var e = errori(P).concat(errori(G)); if (e.length) no("errori: " + e.slice(0, 2).join(" / "));
    return "ripresa al tiro " + nPrima + ", poi altri " + tiri.length + " tiri";
  } });

  // ---------- bi6: il torneo a eliminazione ----------
  // ogni telefono tira quando può (il colpo del Bot bravo), tocca «Comincia» nella sua saletta e «Avanti ▶» alla fine della partita col Bot
  async function guida(tels, finito, ms) {
    var fino = Date.now() + ms, tiri = 0;
    tels.forEach(function (w) { w.__biOcc = false; });
    while (Date.now() < fino && !finito()) {
      for (var k = 0; k < tels.length; k++) {
        var w = tels[k];
        if (w.__biOcc) continue;
        var go = w.document.querySelector(".sl-go:not([disabled])"); if (go && /Comincia/.test(go.textContent)) { go.click(); continue; }
        var av = [].find.call(w.document.querySelectorAll(".bi-fine.on button"), function (b) { return /^Avanti ▶$/.test(b.textContent.trim()); }); if (av) { av.click(); continue; }
        if (puo(w)) {
          w.__biOcc = true; tiri++;
          (function (w) { BI(w).pensa("difficile", function (c) { if (puo(w)) BI(w).tira(c); setTimeout(function () { w.__biOcc = false; }, 600); }); })(w);
        }
      }
      await W.dorme(250);
    }
    return tiri;
  }
  aggiungi("bi6", { nome: "Biliardo nel torneo a eliminazione in 3 col Bot: partita vera online, partita col Bot, campione", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0, salaSempre: true }), S = await A.apriSalaNuova(PAP);
    var G = await W.apriTel("Giulia", { hash: "sala=" + S, x: 185, salaSempre: true }), L = await W.apriTel("Luca", { hash: "sala=" + S, x: 370, salaSempre: true });
    if (!await W.aspetta(function () { return (vm(S).membri || []).length === 3; }, 10000)) no("nella Sala non sono in 3");
    await A.apriSceltaTn(P, "Biliardo");
    A.chipTn(P, "Gioca col Bot");
    var E = await A.viaTn(P, S);
    if (!E.bot) no("il torneo non ha il Bot");
    var t0 = E.turni[0], pb = t0.filter(function (p) { return p.b === "bot"; })[0], pv = t0.filter(function (p) { return p.b && p.b !== "bot"; })[0];
    if (!pb || !pv) no("primo turno strano: " + JSON.stringify(t0));
    var chiB = A.nomeTn(E, pb.a), wB = W.finestra(chiB);
    if (!await W.aspetta(function () { return wB.document.querySelector(".bi-scena") && st(wB); }, 12000)) no(chiB + " non ha la partita col Bot («" + T(wB).slice(0, 80) + "»)");
    if (!await W.aspetta(function () { var v = vm(pb.stanza); return v && v.b; }, 10000)) no("la partita col Bot non si trasmette");
    var tiri = await guida([P, G, L], function () { var e = A.tn(S); return e && e.finito; }, 840000);
    var Ef = A.tn(S); if (!Ef || !Ef.finito) no("il torneo non finisce (" + tiri + " tiri)");
    if (!Ef.campione) no("il torneo non ha il campione");
    [P, G, L].forEach(function (w, k) { var e = errori(w); if (e.length) no(["IL PAPPONE", "Giulia", "Luca"][k] + ", errori: " + e.slice(0, 2).join(" / ")); });
    return "partita vera " + A.nomeTn(E, pv.a) + "–" + A.nomeTn(E, pv.b) + ", " + chiB + " col Bot " + E.bot.nome + "; " + tiri + " tiri; campione " + A.nomeTn(Ef, Ef.campione);
  } });

  // gioca contro il Bot fino alla fine (o a max tiri): IL PAPPONE tira col colpo del Bot bravo. ogni(s) a ogni turno suo
  async function controBot(P, max, ogni) {
    var fino = Date.now() + 540000, tiri = { io: 0, bot: 0 }, ultimo = -1, s;
    while (Date.now() < fino && tiri.io + tiri.bot < max) {
      s = st(P); if (!s) no("il tavolo è sparito");
      if (s.fase === "fine") break;
      if (s.fase !== "gioco" || s.anim || s.attesa || s.n === ultimo) { await W.dorme(150); continue; }
      if (s.turno === 0) {
        await W.dorme(250); s = st(P); if (s.anim || s.turno !== 0 || s.n === ultimo) continue;
        if (!puo(P)) no("tocca a IL PAPPONE ma non può tirare (tiro " + s.n + ")");
        var c = ogni ? await ogni(s) : null; if (!c) c = await pensa(P, "difficile");
        ultimo = s.n; if (!BI(P).tira(c)) no("tira() rifiutato"); tiri.io++;
      } else { if (puo(P)) no("tocca al Bot ma IL PAPPONE può tirare"); ultimo = s.n; tiri.bot++; }
      if (!await W.aspetta(function () { var x = st(P); return x && (x.n !== ultimo || x.fase !== "gioco"); }, 40000)) no("il tiro " + ultimo + " non finisce (turno " + s.turno + ")");
    }
    s = st(P); var er = errori(P); if (er.length) no("errori: " + er.slice(0, 3).join(" / "));
    if (s.fase === "fine") { await W.dorme(2500); if (!/vinto|vince|Vince|Hai perso/i.test(T(P))) no("la fine non dice chi ha vinto («" + T(P).slice(0, 120) + "»)"); }
    return { s: s, tiri: tiri };
  }
  function contaPalle(s) { var b = W.__biB.decStato(s.b), n = 0; for (var i = 1; i < 16; i++) if (b.on[i]) n++; return n; }
  // un colpo apposta sbagliato: piano, dalla parte opposta alla palla più vicina (non tocca niente: fallo)
  function falloApposta(w) {
    var s = st(w), B = BI(w).B, b = B.decStato(s.b), ui = BI(w).ui(), cx = ui.ctrl.cx, cy = ui.ctrl.cy, best = 9, a = 0;
    for (var i = 1; i < 16; i++) if (b.on[i]) { var d = Math.hypot(b.x[i] - cx, b.y[i] - cy); if (d < best) { best = d; a = Math.atan2(cy - b.y[i], cx - b.x[i]); } }
    return { a: a, p: 0.02, ex: 0, ey: 0 };
  }
  async function bilBot(P, scelte) {
    await apriGioco(P, /Contro il Bot/);
    await W.aspetta(function () { return P.document.querySelector(".modo-chip"); }, 5000);
    (scelte || []).forEach(function (t) { chip(P, t); });
    await comincia(P);
    W.__biB = BI(P).B;
  }

  // ---------- bi7: il ⚙️ e la palla 9 con le buche strette ----------
  aggiungi("bi7", { nome: "Biliardo: il ⚙️ (gioco, regolamento, buche) e la Palla 9 con le buche strette contro il Bot", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0 });
    await apriGioco(P, /Contro il Bot/);
    await W.aspetta(function () { return P.document.querySelector(".modo-chip"); }, 5000);
    ["Gioco", "Regolamento", "Buche", "La nera", "Regola della sponda"].forEach(function (t) { if (!riga(P, t)) no("nel ⚙️ manca la riga «" + t + "»"); });
    chip(P, "Da bar"); await W.dorme(100);
    if (riga(P, "La nera") || riga(P, "Regola della sponda")) no("con «Da bar» si vedono ancora «La nera» o «La sponda»");
    chip(P, "All'inglese"); await W.dorme(100);
    if (!riga(P, "La nera") || riga(P, "Regola della sponda")) no("con «All'inglese»: la nera sì, la sponda no");
    chip(P, "Palla 9"); await W.dorme(100);
    if (riga(P, "Regolamento") || riga(P, "La nera") || !riga(P, "Regola della sponda")) no("con la Palla 9 si vedono il regolamento o la nera (o manca la sponda)");
    chip(P, "Strette");
    await comincia(P); W.__biB = BI(P).B;
    var s = st(P), B = BI(P).B;
    if (contaPalle(s) !== 9) no("nel rombo " + contaPalle(s) + " palle");
    if (B.tavoloOra() !== "strette" || !(B.BUCHE[0].r < 0.055)) no("le buche non sono strette (" + B.tavoloOra() + ")");
    var centro = BI(P).ui().centro.textContent.trim(); if (centro.indexOf("9") !== 0) no("in alto al centro non c'è la 9 («" + centro + "»)");
    var colpi = 0;
    var r = await controBot(P, 70, async function (s2) {
      if (!s2.apertura) { var l = B.legali({ b: B.decStato(s2.b), reg: BI(P).ui().vm.reg }, 0); if (l.length !== 1 || l[0] !== B.piuBassa(B.decStato(s2.b))) no("si può colpire prima: " + l); colpi++;
        if (colpi === 1 && !/Colpisci (la |l')\d/.test(T(P))) no("in alto non dice quale palla colpire («" + T(P).slice(0, 120) + "»)"); }
      return null;
    });
    return (r.s.fase === "fine" ? "finita: «" + r.s.motivo + "»" : "non finita") + " · tiri IL PAPPONE " + r.tiri.io + ", Bot " + r.tiri.bot;
  } });

  // ---------- bi8: palla 10 ----------
  aggiungi("bi8", { nome: "Biliardo: Palla 10 contro il Bot, la buca a ogni tiro", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0 });
    await bilBot(P, ["Palla 10"]);
    var s = st(P); if (contaPalle(s) !== 10) no("nel triangolo " + contaPalle(s) + " palle");
    var etichette = 0;
    var r = await controBot(P, 70, async function (s2) {
      if (!s2.apertura) { await W.dorme(300); var e = P.document.querySelector(".bi-etic.on"); if (e && /🔟 Qui/.test(e.textContent)) etichette++; }
      return null;
    });
    if (!etichette) no("l'etichetta della buca «🔟 Qui» non compare mai");
    return (r.s.fase === "fine" ? "finita: «" + r.s.motivo + "»" : "non finita") + " · etichetta della buca vista " + etichette + " volte · tiri " + (r.tiri.io + r.tiri.bot);
  } });

  // ---------- bi9: online all'inglese, buche strette ----------
  aggiungi("bi9", { nome: "Biliardo online all'inglese con le buche strette: riassunto, stesse buche, i due tiri dopo il fallo", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0 }), C = await apriStanza(P, ["All'inglese", "Strette"]);
    var G = await W.apriTel("Giulia", { x: 185, hash: "gioco=biliardo&stanza=" + C });
    if (!await W.aspetta(function () { return vm(C).avvId || (vm(C).players || []).length === 2; }, 10000)) no("Giulia non entra");
    var Bea = await W.apriTel("Bea", { x: 370, hash: "gioco=biliardo&stanza=" + C + "&guarda=1" });
    await W.dorme(1200);
    if (!/all'inglese/.test(T(G)) || !/buche strette/.test(T(G))) no("nella saletta di Giulia il riassunto non dice «all'inglese» e «buche strette» («" + T(G).slice(0, 200) + "»)");
    if (!await W.aspetta(function () { return W.clicca(P, /Comincia/, ".sl-go") || W.clicca(P, /Comincia/); }, 8000)) no("non trovo «Comincia»");
    if (!await W.aspetta(function () { return [P, G, Bea].every(function (w) { return st(w) && st(w).fase === "gioco"; }); }, 12000)) no("il tavolo non c'è su tutti");
    [[P, PAP], [G, "Giulia"], [Bea, "Bea"]].forEach(function (x) { var B = BI(x[0]).B; if (B.tavoloOra() !== "strette") no(x[1] + ": le buche non sono strette"); });
    var tiri = await giocaOnline(C, [P, G], [Bea], 2);
    // finché non tocca all'host
    for (var k = 0; k < 8 && vm(C).fase === "gioco" && vm(C).turno !== 0; k++) tiri = tiri.concat(await giocaOnline(C, [P, G], [Bea], 1));
    if (vm(C).fase !== "gioco") return "finita prima del fallo (" + tiri.length + " tiri)";
    var v0 = vm(C); await W.aspetta(function () { return puo(P); }, 10000);
    if (!BI(P).tira(falloApposta(P))) no("il fallo apposta non parte");
    if (!await W.aspetta(function () { return vm(C).n !== v0.n; }, 20000)) no("il fallo non arriva");
    var v1 = vm(C); if (v1.turno !== 1 || v1.tiri !== 2) no("dopo il fallo: turno " + v1.turno + ", tiri " + v1.tiri + " («" + (v1.msg && v1.msg.testo) + "»)");
    if (!await W.aspetta(function () { return [P, G, Bea].every(function (w) { return fermo(w, v1.n) && /2 tiri/.test(T(w)); }); }, 20000)) no("«2 tiri» non si legge su tutti: " + [P, G, Bea].map(function (w) { return /2 tiri/.test(T(w)); }));
    var dopo = await giocaOnline(C, [P, G], [Bea], 3);
    return "riassunto ok, buche strette su tutti, fallo → «✌️ 2 tiri a Giulia», poi " + dopo.length + " tiri uguali (prima " + tiri.length + ")";
  } });

  // ---------- bi10: da bar ----------
  aggiungi("bi10", { nome: "Biliardo da bar contro il Bot: dopo il fallo la bianca sotto la linea", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0 });
    await bilBot(P, ["Da bar"]);
    var B = BI(P).B, fatto = false, visto = null;
    var r = await controBot(P, 40, async function (s) {
      if (s.apertura || fatto) return null;
      fatto = true;
      // dopo il fallo guardo dove il Bot mette la bianca: la prima immagine del suo tiro
      (async function () {
        var n0 = s.n + 1; await W.aspetta(function () { var x = st(P); return x && x.n === n0 && x.turno === 1; }, 20000);
        var x = st(P); if (x.mano !== "linea") visto = "dopo il fallo la mano è «" + x.mano + "»";
        await W.aspetta(function () { var y = st(P); return y && y.anim; }, 30000);
        var y = st(P), b = B.decStato(y.b); if (!visto) visto = b.y[0] >= B.LINEA - 0.001 ? "ok" : "il Bot ha messo la bianca sopra la linea (y " + b.y[0].toFixed(3) + ")";
      })();
      return falloApposta(P);
    });
    await W.aspetta(function () { return visto; }, 20000);
    if (visto !== "ok") no(visto || "non ho visto il tiro del Bot dopo il fallo");
    return "fallo → il Bot mette la bianca sotto la linea · " + (r.s.fase === "fine" ? "finita" : "tiri " + (r.tiri.io + r.tiri.bot));
  } });

  // ---------- bi11: la mira riparte da dov'era (4 dic 2026, il proprietario: «la stecca riparte da dov'era e non da dove tocchi») ----------
  aggiungi("bi11", { nome: "Biliardo: il dito appoggiato ovunque gira la stecca da dov'era, come una manopola (niente salti)", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0 });
    await bilBot(P, []);
    var righe = [];
    function giro(d) { while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; }
    function a() { return BI(P).ui().ctrl.a; }
    function dove() { var ui = BI(P).ui(), g = ui.geo, r = ui.scena.getBoundingClientRect(); return { ui: ui, cv: ui.cvV, bx: r.left + g.OX + ui.ctrl.cx * g.W, by: r.top + g.OY + ui.ctrl.cy * g.W, rr: Math.min(160, g.W * 0.55) }; }
    function ev(q, tipo, x, y) { q.cv.dispatchEvent(new P.PointerEvent(tipo, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 7, pointerType: "touch", isPrimary: true })); }
    function pt(q, r, t) { return [q.bx + r * Math.cos(t), q.by + r * Math.sin(t)]; }
    // giù in un punto, fermo, poi un arco di «passi» × «di» radianti, poi su: quanto ha girato la stecca
    async function arco(q, r, t0, passi, di, nota) {
      var p = pt(q, r, t0), a0 = a(); ev(q, "pointerdown", p[0], p[1]); await W.dorme(60);
      if (Math.abs(giro(a() - a0)) > 1e-6) no(nota + ": appoggiando il dito la stecca salta di " + giro(a() - a0).toFixed(3));
      for (var i = 1; i <= passi; i++) { p = pt(q, r, t0 + di * i); ev(q, "pointermove", p[0], p[1]); await W.dorme(16); }
      ev(q, "pointerup", p[0], p[1]); await W.dorme(30);
      var d = giro(a() - a0); if (Math.abs(d - passi * di) > 0.01) no(nota + ": il dito gira di " + (passi * di).toFixed(2) + ", la stecca di " + d.toFixed(3));
      return d;
    }
    async function mioTurno(senzaMano) {
      return await W.aspetta(function () { var s = st(P); return s && s.fase === "gioco" && !s.anim && !s.attesa && puo(P) && (!senzaMano || !BI(P).ui().vm.mano); }, 2000);
    }
    if (!await W.aspetta(function () { var s = st(P); return s && !s.anim && puo(P); }, 30000)) no("non tocca mai a IL PAPPONE");
    await W.dorme(400);
    // 1. all'apertura (bianca in mano): lontano dalla bianca, lontano dalla direzione della mira
    var q = dove(), a0 = a();
    await arco(q, q.rr, a0 + 1.9, 10, 0.03, "dito lontano");
    // 2. alzato e riappoggiato dall'altra parte: riparte da dov'era
    await arco(q, q.rr * 0.9, a0 - 2.2, 10, -0.02, "dito riappoggiato altrove");
    // 3. un tocco senza muovere il dito
    var a2 = a(), p = pt(q, q.rr, a0 + 3); ev(q, "pointerdown", p[0], p[1]); await W.dorme(120); ev(q, "pointerup", p[0], p[1]); await W.dorme(30);
    if (a() !== a2) no("un tocco senza muovere il dito cambia la mira");
    righe.push("apertura: nessun salto, gira quanto il dito");
    // 4. la rotella c'è ancora
    var ui = BI(P).ui(), rb = ui.rot.getBoundingClientRect(), a3 = a(), rev = function (t, x) { ui.rot.dispatchEvent(new P.PointerEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: rb.top + rb.height / 2, pointerId: 8 })); };
    rev("pointerdown", rb.left + rb.width / 2); rev("pointermove", rb.left + rb.width / 2 + 40); rev("pointerup", rb.left + rb.width / 2 + 40);
    if (Math.abs(giro(a() - a3) - 40 * 0.0011) > 1e-4) no("la rotella non ritocca più la mira (" + giro(a() - a3).toFixed(4) + ")");
    // 5. a metà partita (senza bianca in mano): il dito sopra la bianca non la fa girare, e uscendo non salta
    var fino = Date.now() + 150000, fatto = false;
    while (Date.now() < fino && !fatto) {
      var s = st(P); if (s && s.fase !== "gioco") break;
      if (await mioTurno(true)) { fatto = true; break; }
      if (await mioTurno(false)) { var c = await pensa(P, "difficile"); var n0 = st(P).n; BI(P).tira(c); await W.aspetta(function () { var x = st(P); return x && x.n !== n0; }, 40000); }
    }
    if (fatto) {
      await W.dorme(300); q = dove(); var a4 = a();
      ev(q, "pointerdown", q.bx + 4, q.by - 3); await W.dorme(20);
      ev(q, "pointermove", q.bx - 6, q.by + 7); await W.dorme(20); ev(q, "pointermove", q.bx + 9, q.by + 3); await W.dorme(20);
      if (Math.abs(giro(a() - a4)) > 1e-6) no("col dito sopra la bianca la stecca gira (" + giro(a() - a4).toFixed(3) + ")");
      var t5 = a4 + 2.5; p = pt(q, 60, t5); ev(q, "pointermove", p[0], p[1]); await W.dorme(20);
      if (Math.abs(giro(a() - a4)) > 1e-6) no("uscendo da sopra la bianca la stecca salta (" + giro(a() - a4).toFixed(3) + ")");
      for (var i = 1; i <= 8; i++) { p = pt(q, 60, t5 + 0.025 * i); ev(q, "pointermove", p[0], p[1]); await W.dorme(16); }
      ev(q, "pointerup", p[0], p[1]); await W.dorme(30);
      if (Math.abs(giro(a() - a4) - 0.2) > 0.01) no("vicino alla bianca il dito gira di 0,20, la stecca di " + giro(a() - a4).toFixed(3));
      await arco(q, q.rr, a4 + 1.2, 10, 0.02, "a metà partita");
      righe.push("a metà partita: sopra la bianca ferma, uscendo niente salti");
    } else righe.push("(a metà partita non è toccato a IL PAPPONE senza la bianca in mano)");
    var er = errori(P); if (er.length) no("errori: " + er.slice(0, 2).join(" / "));
    return righe.join(" · ");
  } });

  // ---------- bi5: stesso telefono ----------
  aggiungi("bi5", { nome: "Biliardo sullo stesso telefono in 2: si passa il telefono", fai: async function () {
    var P = await W.apriTel(PAP, { x: 0 });
    await apriGioco(P, /Su questo telefono/);
    if (!await W.aspetta(function () { return P.document.querySelector(".sala-riga input"); }, 5000)) no("niente lista dei nomi («" + T(P).slice(0, 80) + "»)");
    while (P.document.querySelectorAll(".sala-riga input").length < 2) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); }
    [].forEach.call(P.document.querySelectorAll(".sala-riga input"), function (c, k) { c.value = ["Paky", "Giulia"][k] || ""; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    await comincia(P);
    var visti = [], ultimo = -1, passa = 0, fino = Date.now() + 200000;
    while (Date.now() < fino && visti.length < 8) {
      var s = st(P); if (s.fase !== "gioco") break;
      if (s.anim || s.attesa || s.n === ultimo) { await W.dorme(150); continue; }
      await W.dorme(400);
      var pv = P.document.querySelector(".bi-passa.on"); if (pv) { passa++; pv.click(); await W.dorme(300); }
      if (!puo(P)) { await W.dorme(300); if (!puo(P)) no("sullo stesso telefono non si può tirare (tiro " + s.n + ", «" + T(P).slice(0, 80) + "»)"); }
      visti.push(s.turno);
      var c = await pensa(P, visti.length % 2 ? "facile" : "difficile"); ultimo = s.n;
      if (!BI(P).tira(c)) no("tira() rifiutato");
      if (!await W.aspetta(function () { var x = st(P); return x.n !== ultimo || x.fase !== "gioco"; }, 30000)) no("il tiro non finisce");
    }
    if (visti.indexOf(1) < 0) no("tira sempre lo stesso: " + visti.join(""));
    var er = errori(P); if (er.length) no("errori: " + er.slice(0, 2).join(" / "));
    return "turni " + visti.join("") + " · passa il telefono " + passa + " volte";
  } });
})();
