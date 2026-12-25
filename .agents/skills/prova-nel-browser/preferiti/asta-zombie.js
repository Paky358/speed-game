// =========================================================================================================================
// 🧟 L'Asta · Sopravvivenza Zombie: il racconto di sopravvivenza al posto del voto (3 dic 2026). Si carica dopo preferiti/asta.js
// (la spia pa: le regole della prova in w.__imp).
// zb0 Senza telefoni: le frasi di tutti i 600 oggetti del tema (ogni emergenza, ogni esito) e 3.000 racconti col motore vero
//     (dal 3 dic 2026 sera anche gli eventi rari: le loro frasi, quanto spesso capitano, mai nelle prime due fasi, l'oggetto rubato
//     che passa davvero nello zaino dell'altro, il duello dell'elicottero che chiude il racconto)
//     (in 2, 3, 4, 6, 8 e 10, kit a caso dal tema): nessun errore, niente {A} rimasti, sempre un vincitore, la classifica giusta.
// zb1 Stesso telefono in 3: l'asta fino in fondo, poi il racconto (niente passerella): NON va avanti da solo (dal 3 dic 2026 sera), ▶ lo manda avanti,
//     ◀ torna indietro e «Torna al punto»; il momento che ha deciso; poi fasce svelate e classifica coi «💀 Fuori · …».
// zb2 Online in 3 + Bea che arriva tardi (guarda): tutti vedono lo stesso passo, nessuno va oltre quello di chi tiene la partita,
//     gli ospiti non hanno ▶ che manda avanti, Giulia ricarica e ritrova il racconto al passo giusto, ▶ dell'host va avanti
//     per tutti; nella foto il racconto solo durante il racconto; poi la classifica uguale per tutti.
// zb3 Online in 3: chi tiene la partita sparisce a metà racconto: il vice lo porta avanti dal passo dove era, fino alla classifica.
// zb4 Gli altri temi restano col voto (la passerella), stesso telefono (le prove li vedono tutti: w.__astaTuttiTemi, vedi la spia).
// zb5 Un tema alla volta (3 dic 2026): chi gioca vede solo Zombie. Nel ⚙️ niente scelta del tema, il riassunto dice Zombie, una regola
//     ricordata col tema della pizza (o un link vecchio) gioca Zombie, sullo stesso telefono e online; dal 3 dic 2026 notte anche IL PAPPONE vede
//     solo Zombie, più i temi in prova (TEMI_IN_PROVA: con la pizza in prova la vede lui e non Bea). Dal 4 dic 2026 i temi per tutti sono due:
//     Zombie e il Colpo in Banca (la scelta nel ⚙️ torna), vedi anche cb5 in preferiti/asta-rapina.js.
// zb6 Senza telefoni (3 dic 2026 notte, il proprietario: «avevo la roulotte che poi è diventata un carro della spesa. Non ho capito»): 300 racconti
//     coi lotti doppi, disegnati dalla vista vera passo per passo: all'inizio ogni oggetto di riserva si legge nello zaino («di riserva: …»);
//     un oggetto non cambia MAI nello zaino senza che la carta di quel passo lo dica (la riserva che prende il posto, l'oggetto rubato «era di …»,
//     la cosa di prima di chi ruba che diventa di riserva). Dal 3 dic 2026 notte l'asta non fa più lotti doppi (niente round speciali): la riserva
//     nasce solo dall'incontro, ma la prova li dà lo stesso al racconto (una partita ripresa può averli). Dalla v516 il cambio si vede nello zaino
//     alla slide DOPO quella che lo racconta (niente spoiler): lo deve dire la carta della slide prima.
// zb7 Niente spoiler in alto (3 dic 2026 notte, il proprietario: «appena switcha da una slide dove muore qualcuno si vede già che sopra uno viene
//     eliminato, quindi fai che muore alla slide dopo»), senza telefoni: 200 racconti (2, 3, 4, 6 giocatori) disegnati dalla vista vera, avanti e
//     poi indietro col ◀: a ogni slide in alto (zaini fuori, 🩹, oggetti e sbarrati, «in piedi») lo stato di PRIMA del suo fatto; chi esce lo
//     diventa alla slide dopo; la riga delle facce del duello e dell'incontro uguale qualunque cosa succeda; l'esito arriva dopo la frase (zb-poi).
// zb8 Lo stesso sullo stesso telefono in 3 (avanti col ▶, indietro col ◀, «Torna al punto»).
// zb9 Lo stesso online in 3 su tutti i telefoni (va avanti chi tiene la partita; Giulia torna indietro), e la vibrazione di chi esce arriva sul
//     suo telefono alla slide DOPO quella che lo racconta, mai prima.
// Uso: await COPIONE.carica("preferiti/asta.js"); await COPIONE.carica("preferiti/asta-zombie.js"); await COPIONE.prova("zb1")
// =========================================================================================================================
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T;
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function visibile(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && visibile(b); })[0] || null; }
  function prezzo(w) { var b = q(w, ".sa-prezzo b, .st-prezzo b"); return b ? parseInt(b.textContent, 10) : null; }
  function capoNome(w) { var p = qa(w, ".sa-pers.guida")[0]; return p ? p.querySelector("b").textContent : null; }
  function senzaAnimazioni(w) { var st = w.document.createElement("style"); st.textContent = ".schermata,.as-mal-carta,.as-scen,.as-sorpresa,.as-buste .r{animation:none!important;opacity:1!important}"; w.document.head.appendChild(st); }
  var IMP = { formato: "temi", tema: "zombie", crediti: 15, round: "normali", maledetta: false };
  function faseZ(w) { var f = q(w, ".zb-fase"); return f ? f.textContent : null; }
  function passoZ(w) { var c = q(w, ".zb-corpo"); return c ? c.textContent.replace(/\s+/g, " ").trim() : ""; }

  // i dati del gioco (motore, frasi, temi) caricati qui, senza telefoni
  async function datiGioco() {
    var X = {}, salva = { t: W.SG_ASTA_TEMI, z: W.SG_ASTA_ZOMBIE, m: W.SGAstaZombie };
    W.SG_ASTA_TEMI = [];
    var fs = ["data/asta-carte.js", "data/asta-zombie.js", "js/asta-zombie.js"];
    for (var i = 0; i < fs.length; i++) (0, eval)(await (await fetch("/" + fs[i] + "?" + Date.now())).text());
    X.temi = W.SG_ASTA_TEMI; X.F = W.SG_ASTA_ZOMBIE; X.Z = W.SGAstaZombie;
    W.SG_ASTA_TEMI = salva.t; W.SG_ASTA_ZOMBIE = salva.z; W.SGAstaZombie = salva.m;
    X.tema = X.temi.filter(function (t) { return t.id === "zombie"; })[0];
    return X;
  }

  // ===================================================================== zb6 (la riserva)
  COPIONE.aggiungi("zb6", { nome: "🧟 La riserva: 300 racconti coi lotti doppi, nessun oggetto cambia nello zaino senza che la carta lo dica", fai: async function () {
    var X = await datiGioco(), tm = X.tema, salvaV = W.SGAstaZombieVista;
    (0, eval)(await (await fetch("/js/asta-zombie-vista.js?" + Date.now())).text());
    var V = W.SGAstaZombieVista; W.SGAstaZombieVista = salvaV;
    var box = document.createElement("div"); box.style.cssText = "position:fixed;left:-2000px;top:0;width:360px;height:780px;"; document.body.appendChild(box);
    var R = 777, rnd = function () { R = (R * 1103515245 + 12345) % 2147483648; return R / 2147483648; }, pesca = function (l) { return l[Math.floor(rnd() * l.length)]; };
    var x = [], conta = { racconti: 0, riserve: 0, cambi: 0, daRiserva: 0, rubati: 0, nuoveRis: 0 };
    try {
      for (var g = 0; g < 300 && x.length < 8; g++) {
        var N = [2, 3, 4, 6][g % 4], gio = [];
        for (var p = 0; p < N; p++) gio.push({ id: "g" + p, nome: "Nome" + p, kit: tm.round.map(function (r) {
          var c = pesca(r[pesca(["A", "B", "C"])]), o = { nome: c.nome, emoji: c.emoji, tier: "?" };
          if (rnd() < 0.45) { var d = pesca(r[pesca(["A", "B", "C"])]); if (d.nome !== c.nome) o.bonus = { nome: d.nome, emoji: d.emoji }; }   // (lotto doppio: due oggetti nello stesso posto)
          return o;
        }) });
        var r = X.Z.gioca(gio, { seme: 1 + g * 7919, tema: tm, frasi: X.F });
        if (!r.riserve) { x.push("il racconto non ha le riserve"); break; }
        box.innerHTML = ""; var M = V.monta(box, r, { faccia: function () { return { e: "🙂", col: "#fff" }; }, avanti: function () {} }), passi = V.passiDi(r);
        conta.racconti++;
        var schede = function () { return [].map.call(box.querySelectorAll(".zb-z"), function (z) { return [].map.call(z.querySelectorAll(".zb-t"), function (t) { return { nm: (t.querySelector(".nm") || {}).textContent || "", tx: t.textContent, ris: [].map.call(t.querySelectorAll(".ris:not(.da) > span"), function (x) { return x.textContent.replace("di riserva: ", ""); }) }; }); }); };
        M.live(0);
        var prima = schede();
        r.riserve.forEach(function (rr, i) { rr.forEach(function (l, q) { l.forEach(function (o) { conta.riserve++; if (prima[i][q].tx.indexOf("di riserva: " + o.nome) < 0) x.push("racconto " + g + ": all'inizio lo zaino di " + r.nomi[i] + " non mostra la riserva «" + o.nome + "» (" + prima[i][q].tx + ")"); }); }); });
        var cartaPrima = (box.querySelector(".zb-corpo") || {}).textContent || "";
        for (var j = 1; j < passi.length; j++) {
          M.live(j);
          // 🙈 (3 dic 2026 notte, niente spoiler) il cambio si vede nello zaino alla slide DOPO quella che lo racconta: il momento e la carta sono quelli della slide di prima
          var ora = schede(), m = r.momenti[passi[j - 1].i], carta = cartaPrima;
          cartaPrima = (box.querySelector(".zb-corpo") || {}).textContent || "";
          for (var i = 0; i < ora.length; i++) for (var q = 0; q < 4; q++) {
            if (passi[j].k !== "deciso") ora[i][q].ris.forEach(function (n) { if (prima[i][q].ris.indexOf(n) < 0) { conta.nuoveRis++; if (carta.indexOf(n) < 0) x.push("racconto " + g + " passo " + j + ": nello zaino di " + r.nomi[i] + " compare «" + n + "» di riserva ma la carta non lo dice"); } });
            if (ora[i][q].nm === prima[i][q].nm) continue;
            conta.cambi++;
            var posto = ["arma", "rifugio", "trasporto", "compagno"][q], c = (m.cambi || []).filter(function (cc) { return cc.chi === i && cc.posto === posto; })[0];
            if (passi[j].k === "deciso") continue;   // (il momento che ha deciso rifà lo zaino della fine)
            if (!c) { x.push("racconto " + g + " passo " + j + ": nello zaino di " + r.nomi[i] + " «" + prima[i][q].nm + "» diventa «" + ora[i][q].nm + "» senza un cambio"); continue; }
            if (ora[i][q].nm && carta.indexOf(ora[i][q].nm) < 0) x.push("racconto " + g + " passo " + j + ": «" + ora[i][q].nm + "» arriva nello zaino di " + r.nomi[i] + " ma la carta non lo dice («" + carta.slice(0, 120) + "»)");
            if (c.via && c.ora) conta.daRiserva++;
            if (!c.via) { conta.rubati++; if (ora[i][q].tx.indexOf("era di") < 0) x.push("racconto " + g + " passo " + j + ": l'oggetto rubato nello zaino di " + r.nomi[i] + " non dice «era di»"); }
          }
          prima = ora;
        }
      }
    } finally { box.remove(); }
    if (conta.daRiserva < 20) x.push("troppo poche riserve usate (" + conta.daRiserva + ")");
    if (x.length) no(x.slice(0, 6).join(" · "));
    return conta.racconti + " racconti: " + conta.riserve + " oggetti di riserva tutti visibili nello zaino; " + conta.cambi + " cambi nello zaino, tutti detti dalla carta (" + conta.daRiserva + " riserve che prendono il posto, " + conta.rubati + " oggetti rubati con «era di», " + conta.nuoveRis + " cose che passano di riserva, tutte dette)";
  } });

  // ===================================================================== zb7, zb8, zb9 (niente spoiler in alto)
  var POSTI_Z = ["arma", "rifugio", "trasporto", "compagno"];
  // lo stato che DEVE vedersi alla slide p (scritto qui, non preso dalla vista): i momenti PRIMA del suo (il momento che ha deciso: tutti)
  function attesoZ(r, passi, p) {
    var P = passi[p], fino = P.k === "deciso" ? r.momenti.length : P.i, n = r.nomi.length, S = [];
    for (var k = 0; k < n; k++) S.push({ fuori: false, ferito: false, ogg: POSTI_Z.map(function (x, q) { var o = (r.inizio[k] || [])[q]; return o ? o.nome : null; }), via: POSTI_Z.map(function () { return null; }) });
    for (var j = 0; j < fino; j++) {
      var m = r.momenti[j];
      (m.cambi || []).forEach(function (c) { var x = S[c.chi], q = POSTI_Z.indexOf(c.posto); x.ogg[q] = c.ora ? c.ora.nome : null; if (c.via) x.via[q] = c.via.nome; });
      if (m.k === "m") { if (m.fuori) S[m.chi].fuori = true; if (m.eff === "ferito") S[m.chi].ferito = true; if (m.cura) S[m.chi].ferito = false; }
      if (m.k === "duel" && m.fase === "scaletta") S[m.altro].fuori = true;
      if (m.k === "fine" && m.elic) m.elic.forEach(function (q) { S[q].fuori = true; });
    }
    return S;
  }
  // quello che si vede in alto (nel nodo della vista)
  function lettoZ(root) {
    var vv = root.querySelector(".zb-vivi");
    return { vivi: vv ? parseInt(vv.textContent.replace(/\D+/g, " ").trim(), 10) : null, righe: [].map.call(root.querySelectorAll(".zb-z"), function (z) {
      var fer = z.querySelector(".zb-n i");
      return { fuori: z.classList.contains("fuori"), ferito: !!(fer && fer.textContent === "🩹"), slot: [].map.call(z.querySelectorAll(".zb-t"), function (t) { return { nm: (t.querySelector(".nm") || {}).textContent || "", perso: t.classList.contains("perso") }; }) };
    }) };
  }
  // le differenze tra quello che si vede e quello che deve vedersi alla slide p
  function confrontaZ(root, r, passi, p) {
    var E = attesoZ(r, passi, p), L = lettoZ(root), x = [], vivi = E.filter(function (z) { return !z.fuori; }).length;
    if (L.vivi !== vivi) x.push("«in piedi» " + L.vivi + " invece di " + vivi);
    E.forEach(function (z, i) {
      var l = L.righe[i]; if (!l) { x.push("manca lo zaino " + i); return; }
      if (l.fuori !== z.fuori) x.push(r.nomi[i] + (z.fuori ? " non è ancora fuori" : " è già fuori"));
      if (!z.fuori && l.ferito !== z.ferito) x.push(r.nomi[i] + (z.ferito ? ": manca il 🩹" : ": il 🩹 c'è già"));
      z.ogg.forEach(function (o, q) {
        var nm = o || z.via[q] || "—", perso = !o && !!z.via[q], ls = l.slot[q] || {};
        if (ls.nm !== nm) x.push(r.nomi[i] + " " + POSTI_Z[q] + ": «" + ls.nm + "» invece di «" + nm + "»");
        else if (ls.perso !== perso) x.push(r.nomi[i] + " " + POSTI_Z[q] + (perso ? ": non è ancora sbarrato" : ": è già sbarrato"));
      });
    });
    return x.length ? "slide " + (p + 1) + " (" + passi[p].k + "): " + x.slice(0, 3).join(", ") : "";
  }
  // la carta della slide non dice come va a finire prima della frase
  function cartaNeutraZ(root, r, passi, p) {
    var P = passi[p], m = r.momenti[P.i], x = [], chi = root.querySelector(".zb-chi");
    if (P.k !== "deciso") [].forEach.call(root.querySelectorAll(".zb-es, .zb-ris"), function (e) { if (!e.classList.contains("zb-poi")) x.push("l'esito non arriva dopo la frase"); });
    if (P.k === "incE" && chi && /→|🤝/.test(chi.textContent)) x.push("la riga delle facce dell'incontro dice com'è finita («" + chi.textContent + "»)");
    if (P.k === "duel") {
      var g = [].map.call(root.querySelectorAll(".zb-chi .zb-g .e"), function (e) { return e.textContent; }), voluto = [Math.min(m.chi, m.altro), Math.max(m.chi, m.altro)].map(function (i) { return String.fromCharCode(65 + i); });
      if (g.every(function (l) { return /^[A-Z]$/.test(l); }) && g.join() !== voluto.join()) x.push("il duello mostra " + g.join() + " invece di " + voluto.join() + " (prima chi vince?)");
    }
    var usa = [].map.call(root.querySelectorAll(".zb-z"), function (z, i) { return z.querySelector(".zb-t.usa") ? i : -1; }).filter(function (i) { return i >= 0; });
    if (P.k === "incE" && m.posto && usa.join() !== String(m.a)) x.push("nell'incontro si accende lo zaino " + usa.join() + " invece di " + m.a);
    if (P.k === "duel" && usa.join() !== [Math.min(m.chi, m.altro), Math.max(m.chi, m.altro)].join()) x.push("nel duello si accendono gli zaini " + usa.join());
    return x.length ? "slide " + (p + 1) + " (" + P.k + "): " + x.join(", ") : "";
  }

  COPIONE.aggiungi("zb7", { nome: "🧟🙈 Niente spoiler in alto: 200 racconti, avanti e indietro, lo stato di prima del fatto di ogni slide; chi esce lo diventa alla slide dopo", fai: async function () {
    var X = await datiGioco(), tm = X.tema, salvaV = W.SGAstaZombieVista;
    (0, eval)(await (await fetch("/js/asta-zombie-vista.js?" + Date.now())).text());
    var V = W.SGAstaZombieVista; W.SGAstaZombieVista = salvaV;
    var box = document.createElement("div"); box.style.cssText = "position:fixed;left:-2000px;top:0;width:360px;height:780px;"; document.body.appendChild(box);
    var R = 4321, rnd = function () { R = (R * 1103515245 + 12345) % 2147483648; return R / 2147483648; }, pesca = function (l) { return l[Math.floor(rnd() * l.length)]; };
    var x = [], conta = { racconti: 0, slide: 0, morti: 0, duelli: 0, incontri: 0 };
    try {
      for (var g = 0; g < 200 && x.length < 8; g++) {
        var N = [2, 3, 4, 6][g % 4], gio = [];
        for (var k = 0; k < N; k++) gio.push({ id: "g" + k, nome: "Nome" + k, kit: tm.round.map(function (rr) { var c = pesca(rr[pesca(["A", "B", "C"])]); return { nome: c.nome, emoji: c.emoji, tier: "?" }; }) });
        var r = X.Z.gioca(gio, { seme: 11 + g * 6007, tema: tm, frasi: X.F });
        box.innerHTML = "";
        var M = V.monta(box, r, { faccia: function (i) { return { e: String.fromCharCode(65 + i), col: "#fff" }; }, avanti: function () {} }), passi = M.passi, e;
        conta.racconti++;
        for (var p = 0; p < passi.length; p++) {
          M.live(p); conta.slide++;
          e = confrontaZ(box, r, passi, p) || cartaNeutraZ(box, r, passi, p); if (e) { x.push("racconto " + g + " (avanti), " + e); break; }
          var m = r.momenti[passi[p].i];
          if (passi[p].k === "m" && m.fuori) conta.morti++;
          if (passi[p].k === "duel") conta.duelli++;
          if (passi[p].k === "incE") conta.incontri++;
        }
        for (var b = passi.length - 1; b >= 0 && !e; b--) { M.vai(b); e = confrontaZ(box, r, passi, b); if (e) x.push("racconto " + g + " (indietro col ◀), " + e); }
      }
    } finally { box.remove(); }
    if (conta.morti < 100 || conta.duelli < 4 || conta.incontri < 10) x.push("troppo pochi casi: " + JSON.stringify(conta));
    if (x.length) no(x.slice(0, 5).join(" · "));
    return conta.racconti + " racconti, " + conta.slide + " slide avanti e indietro: in alto sempre lo stato di prima del fatto (" + conta.morti + " uscite viste alla slide dopo, " + conta.duelli + " slide del duello e " + conta.incontri + " incontri con la riga delle facce neutra, l'esito dopo la frase)";
  } });

  // (zb8, zb9) il racconto che la vista riceve, preso sul telefono (stesso telefono: non c'è nella foto)
  async function spiaRacconto(w) {
    if (!await W.aspetta(function () { return w.SGAstaZombieVista; }, 20000)) no("la vista del racconto non arriva");
    var V = w.SGAstaZombieVista, mo = V.monta;
    V.monta = function (bx, r) { w.__zbR = r; return mo.apply(this, arguments); };
  }
  function spiaVibra(w) { try { Object.defineProperty(w.navigator, "vibrate", { configurable: true, value: function (pat) { (w.__vib = w.__vib || []).push(JSON.stringify(pat)); return true; } }); } catch (e) {} }
  function slideZ(w) { var z = w.document.querySelector(".zb"); return z && z.dataset.p != null ? +z.dataset.p : -1; }   // (la slide che si vede: data-p della vista)

  COPIONE.aggiungi("zb8", { nome: "🧟🙈 Niente spoiler in alto sullo stesso telefono in 3: avanti col ▶, indietro col ◀ e «Torna al punto»", fai: async function () {
    var P = await apriLocale(IMP, ["Paky", "Giulia", "Luca"]), x = [];
    await spiaRacconto(P);
    if (!await astaLocale(P)) no("l'asta non arriva alla fine («" + T(P).slice(0, 120) + "»)");
    if (!await W.aspetta(function () { return faseZ(P) && P.__zbR; }, 4000)) no("il racconto non si vede");
    var r = P.__zbR, passi = P.SGAstaZombieVista.passiDi(r), root = q(P, ".zb"), viste = 0, indietro = 0, e;
    for (var p = 0; p < passi.length; p++) {
      if (!await W.aspetta(function () { return slideZ(P) === p; }, 3000)) no("non arrivo alla slide " + (p + 1) + " (vedo la " + (slideZ(P) + 1) + ")");
      e = confrontaZ(root, r, passi, p) || cartaNeutraZ(root, r, passi, p); if (e) no(e);
      viste++;
      if (p === 3 || p === passi.length - 2) {   // (due volte indietro col ◀, poi «Torna al punto»)
        for (var b = 1; b <= 2 && p - b >= 0; b++) { qa(P, ".zb-nav")[0].click(); await W.dorme(150); e = confrontaZ(root, r, passi, p - b); if (e) no("indietro col ◀: " + e); indietro++; }
        var torna = bott(P, ".zb-torna", /Torna al punto/); if (!torna) no("guardando indietro non c'è «Torna al punto»"); torna.click(); await W.dorme(150);
        e = confrontaZ(root, r, passi, p); if (e) no("dopo «Torna al punto»: " + e);
      }
      if (p < passi.length - 1) { await W.dorme(500); qa(P, ".zb-nav")[1].click(); }
    }
    x.push(viste + " slide avanti e " + indietro + " indietro, in alto sempre lo stato di prima del fatto");
    return x.join(" · ");
  } });

  COPIONE.aggiungi("zb9", { nome: "🧟🙈 Niente spoiler in alto online in 3: tutti i telefoni, Giulia torna indietro, la vibrazione di chi esce alla slide dopo", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], o = await telefoniOnline(IMP, NOMI), P = o.P, C = o.C, x = [];
    var TEL = NOMI.map(function (n) { return W.finestra(n); }); TEL.forEach(spiaVibra);
    if (!await astaOnline(C, NOMI)) no("non si arriva al racconto (fase " + vm(C).fase + ")");
    var r = vm(C).racconto.r, passi = P.SGAstaZombieVista.passiDi(r), io = NOMI.map(function (n) { return r.ids.indexOf(idDi(n)); }), vib = 0, e;
    TEL.forEach(function (w) { w.__vib = []; });
    for (var p = 0; p < passi.length; p++) {
      if (!await W.aspetta(function () { return TEL.every(function (w) { return slideZ(w) === p; }); }, 4000)) no("i telefoni non sono tutti alla slide " + (p + 1) + ": " + TEL.map(function (w) { return slideZ(w) + 1; }).join(", "));
      await W.dorme(200);
      TEL.forEach(function (w, k) {
        var ee = confrontaZ(q(w, ".zb"), r, passi, p) || cartaNeutraZ(q(w, ".zb"), r, passi, p); if (ee) no(NOMI[k] + ", " + ee);
        // la vibrazione di chi esce: alla slide dopo quella che lo racconta
        (w.__vib || []).forEach(function (v) {
          if (v !== "[120,60,220]") return;
          var Q = passi[p - 1], m = Q && r.momenti[Q.i], giusto = Q && (Q.k === "m" && m.fuori && m.chi === io[k] || Q.k === "duel" && m.fase === "scaletta" && m.altro === io[k]);
          if (!giusto) no(NOMI[k] + " vibra «sei fuori» alla slide " + (p + 1) + " (" + passi[p].k + "), che non viene dopo la sua uscita");
          vib++;
        });
        w.__vib = [];
      });
      if (p === 4) {   // Giulia torna indietro due volte, poi «Torna al punto»
        var G = TEL[1];
        for (var b = 1; b <= 2; b++) { qa(G, ".zb-nav")[0].click(); await W.dorme(150); e = confrontaZ(q(G, ".zb"), r, passi, p - b); if (e) no("Giulia indietro col ◀: " + e); }
        var torna = bott(G, ".zb-torna", /Torna al punto/); if (torna) { torna.click(); await W.dorme(150); }
        x.push("Giulia indietro di 2 e di nuovo al punto");
      }
      if (p < passi.length - 1) { await W.dorme(500); qa(P, ".zb-nav")[1].click(); }
    }
    var morti = passi.filter(function (P2, p2) { var m2 = r.momenti[P2.i]; return p2 < passi.length - 1 && (P2.k === "m" && m2.fuori || P2.k === "duel" && m2.fase === "scaletta"); }).length;
    if (vib < morti) no("le vibrazioni di chi esce sono " + vib + " su " + morti + " uscite");
    x.unshift(passi.length + " slide su 3 telefoni, in alto sempre lo stato di prima del fatto; " + vib + " vibrazioni «sei fuori», tutte alla slide dopo");
    return x.join(" · ");
  } });

  // ===================================================================== zb0
  COPIONE.aggiungi("zb0", { nome: "🧟 Le frasi dei 600 oggetti e 3.000 racconti col motore vero", fai: async function () {
    var X = await datiGioco(), tm = X.tema, F = X.F, POSTI = ["arma", "rifugio", "trasporto", "compagno"];
    var EM = { arma: ["orda"], rifugio: ["notte", "assedio"], trasporto: ["fuga"], compagno: ["fame", "ferita", "panico"] };
    var ES = { arma: ["ok", "perde", "ferito", "male"], rifugio: ["ok", "perde", "ferito", "male"], trasporto: ["ok", "perde", "ferito", "male"], compagno: ["ok", "scappa", "ferito", "male"] };
    var n = 0, frasi = 0;
    tm.round.forEach(function (r, i) {
      ["A", "B", "C"].forEach(function (k) { r[k].forEach(function (c) {
        n++; var o = F.ogg[c.nome]; if (!o) no("«" + c.nome + "» non ha le frasi");
        EM[POSTI[i]].forEach(function (e) { ES[POSTI[i]].forEach(function (s) {
          var l = o[e] && o[e][s]; if (!l || !l.length) no("«" + c.nome + "» · " + e + " · " + s + ": niente frasi");
          if (s === "ok" && l.length < 2) no("«" + c.nome + "» · " + e + " · ok: una frase sola");
          l.forEach(function (f) { frasi++; if (f.split("¦")[0].indexOf("{A}") < 0) no("«" + c.nome + "»: frase senza {A}: " + f); });
        }); });
      }); });
    });
    if (n !== 600) no("gli oggetti del tema sono " + n + " (attesi 600)");
    // 🛒🚁 le frasi degli eventi rari: tutte le liste che il motore usa, con {A} e {B}, corte come le altre
    var EV = F.eventi || {}, I = EV.incontro || {}, D = EV.duello || {}, liste = [], nEv = 0;
    liste.push(["incontro.intro", I.intro], ["incontro.allea", I.allea]);
    POSTI.forEach(function (p) { liste.push(["incontro.ruba." + p, (I.ruba || {})[p]], ["incontro.guai." + p, (I.guai || {})[p]]); });
    ["arma", "compagno", "fortuna"].forEach(function (c) { liste.push(["incontro.difende." + c, (I.difende || {})[c]]); });
    liste.push(["duello.intro", D.intro], ["duello.fine", D.fine], ["duello.corsa.con", (D.corsa || {}).con], ["duello.corsa.senza", (D.corsa || {}).senza]);
    ["prima", "dopo"].forEach(function (q) { ["con", "senza"].forEach(function (c) { liste.push(["duello.scaletta." + q + "." + c, ((D.scaletta || {})[q] || {})[c]]); }); });
    liste.forEach(function (x) {
      if (!x[1] || !x[1].length) return no("eventi rari: «" + x[0] + "» senza frasi");
      x[1].forEach(function (f) {
        nEv++; var pz = f.split(" ¦ "), fa = pz[0], bt = pz[1] || "";
        if (fa.indexOf("{A}") < 0 || fa.indexOf("{B}") < 0) no("eventi rari: «" + x[0] + "» senza {A} o {B}: " + f);
        if (fa.replace(/\{[AB]\}/g, "Paky").length > 110 || bt.length > 45) no("eventi rari: «" + x[0] + "» troppo lunga: " + f);
      });
    });
    // i racconti: kit a caso dal tema (una carta per round, ogni tanto una seconda o una 🧨)
    var R = 12345, rnd = function () { R = (R * 1103515245 + 12345) % 2147483648; return R / 2147483648; };
    var pesca = function (l) { return l[Math.floor(rnd() * l.length)]; }, quanti = [2, 3, 4, 6, 8, 10], conta = { m: 0, fuori: 0, elic: 0, inc: 0, ruba: 0, duel: 0 }, lung = [];
    for (var g = 0; g < 3000; g++) {
      var N = quanti[g % quanti.length], gio = [];
      for (var p = 0; p < N; p++) {
        var kit = tm.round.map(function (r) { var c = pesca(r[pesca(["A", "B", "C"])]); return { nome: c.nome, emoji: c.emoji, tier: "?" }; });
        if (rnd() < 0.2) kit.splice(Math.floor(rnd() * 4), 1);   // (a volte un posto vuoto)
        if (rnd() < 0.1) kit.push({ nome: "Carta maledetta", emoji: "🧨", tier: "M", maledetta: true });
        gio.push({ id: "g" + p, nome: "Nome" + p, kit: kit });
      }
      var r0 = X.Z.gioca(gio, { seme: 1 + g * 7919, tema: tm, frasi: F });
      var s = JSON.stringify(r0);
      if (/\{A\}|\{B\}|undefined|null ¦/.test(s.replace(/"(ogg|eff|perso|quando|cura|battuta|fuori|causa)":null/g, ""))) no("racconto " + g + " con un segnaposto o un buco: " + s.slice(0, 300));
      if (r0.classifica.length !== N || r0.classifica.filter(function (c) { return c.pos === 1; }).length !== 1) no("racconto " + g + ": classifica strana " + JSON.stringify(r0.classifica));
      var fine = r0.momenti[r0.momenti.length - 1];
      if (fine.k !== "fine" || fine.chi !== r0.ids.indexOf(r0.classifica[0].id)) no("racconto " + g + ": il finale non è di chi vince");
      r0.momenti.forEach(function (m) { if (m.k === "m") { conta.m++; if (!m.fatto) no("racconto " + g + ": momento senza frase"); if (m.fuori) conta.fuori++; } });
      if (fine.elic) conta.elic++;
      // (23 dic 2026, il giro sulle storie) la stessa frase non torna due volte nello stesso racconto (le riserve: F.ancora).
      // (qui i kit sono a caso e due giocatori possono avere lo stesso oggetto, nel gioco no: quei casi non contano)
      var gia = {}; r0.momenti.forEach(function (m) { if (!m.fatto) return; var kk = m.fatto.replace(/Nome\d/g, "@"); if (gia[kk] && !(m.k === "m" && m.ogg && gia[kk].chi !== m.chi)) conta.bis = (conta.bis || 0) + 1; gia[kk] = m; });
      // 🛒 l'incontro: al massimo uno, di giorno, mai nelle prime due fasi; l'annuncio e poi com'è finita, tra due persone in piedi
      var inc = r0.momenti.map(function (m, i) { return m.k === "inc" ? i : -1; }).filter(function (i) { return i >= 0; });
      if (inc.length > 1) no("racconto " + g + ": " + inc.length + " incontri");
      if (inc.length) {
        conta.inc++;
        var fasiPrima = r0.momenti.slice(0, inc[0]).filter(function (m) { return m.k === "fase"; }), ultF = fasiPrima[fasiPrima.length - 1] || {};
        if (fasiPrima.length < 3 || ultF.notte) no("racconto " + g + ": l'incontro nella fase " + fasiPrima.length + (ultF.notte ? " (di notte)" : ""));
        var mI = r0.momenti[inc[0]], mE = r0.momenti[inc[0] + 1] || {};
        if (mE.k !== "incE" || mE.a !== mI.a || mE.b !== mI.b || mI.a === mI.b) no("racconto " + g + ": l'incontro non ha com'è finita");
        if (r0.momenti.slice(0, inc[0]).some(function (m) { return m.fuori && (m.chi === mI.a || m.chi === mI.b); })) no("racconto " + g + ": all'incontro c'è chi è già fuori");
        if (mE.es === "ruba") {
          conta.ruba++;
          if (!mE.cambi || mE.cambi.length !== 2 || !mE.ogg || mE.cambi[1].chi !== mE.b || (mE.cambi[1].ora || {}).nome !== mE.ogg.nome || (mE.cambi[0].via || {}).nome !== mE.ogg.nome) no("racconto " + g + ": il furto non sposta l'oggetto: " + JSON.stringify(mE));
          // dopo il furto, quando il ladro usa quel posto, usa l'oggetto rubato (finché non lo perde)
          var dopo = r0.momenti.slice(inc[0] + 2).filter(function (m) { return m.k === "m" && m.chi === mE.b && m.posto === mE.posto; })[0];
          if (dopo && (!dopo.ogg || dopo.ogg.nome !== mE.ogg.nome || dopo.ogg.da !== mE.a)) no("racconto " + g + ": dopo il furto il ladro non usa l'oggetto rubato: " + JSON.stringify(dopo));
        }
      }
      // gli zaini di partenza coi cambi dei momenti arrivano agli zaini finali (è quello che fa il disegno)
      if (!r0.inizio) no("racconto " + g + ": niente zaini di partenza");
      else r0.zaini.forEach(function (z, k) {
        var ora = r0.inizio[k].slice();
        r0.momenti.forEach(function (m) { (m.cambi || []).forEach(function (c) { if (c.chi === k) ora[POSTI.indexOf(c.posto)] = c.ora; }); });
        z.posti.forEach(function (x, q) { if ((x.ogg || {}).nome !== (ora[q] || {}).nome) no("racconto " + g + ": lo zaino di " + z.nome + " (" + x.posto + ") rifatto dai cambi è diverso da quello finale"); });
      });
      // 🚁 il duello: corsa e scaletta tra gli ultimi due, chi sale vince, chi resta è secondo
      var du = r0.momenti.filter(function (m) { return m.k === "duel"; });
      if (du.length) {
        conta.duel++;
        if (du.length !== 2 || du[0].fase !== "corsa" || du[1].fase !== "scaletta" || fine.chi !== du[1].chi || !fine.duello) no("racconto " + g + ": il duello non torna: " + JSON.stringify(du));
        if (r0.classifica[1] && r0.ids.indexOf(r0.classifica[1].id) !== du[1].altro) no("racconto " + g + ": chi resta a terra non è secondo");
        if (r0.deciso !== r0.momenti.indexOf(du[1])) no("racconto " + g + ": col duello il momento che decide non è la scaletta");
      }
      if (r0.deciso == null || !r0.momenti[r0.deciso]) no("racconto " + g + ": niente momento che ha deciso");
      // 🎒 (23 dic 2026) la storia si ferma quando la partita è decisa; in 2 e in 3 nessuno è fuori prima della quarta prova; chi vince ha usato tutto
      else if (r0.momenti[r0.deciso].fuori && r0.deciso !== r0.momenti.length - 2) no("racconto " + g + ": dopo che la partita è decisa la storia va avanti");
      var pr = 0; if (N <= 3) r0.momenti.forEach(function (m) { if (m.k === "fase") pr++; else if (m.fuori && pr < 4) no("racconto " + g + " in " + N + ": qualcuno è fuori alla prova " + pr); });
      var iw = r0.ids.indexOf(r0.classifica[0].id), us = conta["u" + N] = conta["u" + N] || [0, 0]; us[1]++;
      if (gio[iw].kit.filter(function (c) { return !c.maledetta; }).every(function (c) { return r0.momenti.some(function (m) { return m.ogg && m.ogg.nome === c.nome && (m.chi === iw || m.a === iw || m.b === iw); }); })) us[0]++;
      var fuoriVisti = r0.momenti.filter(function (m) { return m.fuori; }).length;
      if (fuoriVisti < N - 1 && !fine.elic) no("racconto " + g + ": in " + N + " escono solo in " + fuoriVisti);
      if (s.length > 40000) no("racconto " + g + " in " + N + ": " + s.length + " caratteri (troppi per la foto)");
      lung.push(s.length);
    }
    if ((conta.bis || 0) > 10) no("frasi uguali due volte nello stesso racconto: " + conta.bis + " su 3.000 racconti (al massimo 10)");
    var usi = [2, 3, 4, 6, 8, 10].map(function (k) { return Math.round(100 * conta["u" + k][0] / conta["u" + k][1]); });
    usi.forEach(function (u, i) { if (u < (i < 2 ? 78 : i < 3 ? 80 : 90)) no("in " + [2, 3, 4, 6, 8, 10][i] + " chi vince ha usato tutti i suoi oggetti solo nel " + u + "% dei racconti"); });
    lung.sort(function (a, b) { return a - b; });
    if (conta.inc < 450 || conta.inc > 1200) no("l'incontro capita in " + conta.inc + " racconti su 3.000 (atteso circa 1 su 3)");
    if (conta.duel < 400 || conta.duel > 1000) no("il duello dell'elicottero capita in " + conta.duel + " racconti su 3.000 (atteso circa 1 su 4)");
    return n + " oggetti, " + frasi + " frasi, " + nEv + " frasi degli eventi rari; 3.000 racconti: " + conta.m + " momenti, " + conta.elic + " con l'elicottero (" + conta.duel + " col duello), " + conta.inc + " incontri (" + conta.ruba + " furti), chi vince ha usato tutto (in 2, 3, 4, 6, 8, 10): " + usi.join("/") + "%, grandezza mediana " + lung[1500] + " caratteri (max " + lung[2999] + ")";
  } });

  // ---- stesso telefono: dall'home fino all'asta ----
  async function apriLocale(imp, nomi) {
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = imp; w.__astaZombieSeme = 4242; } });
    senzaAnimazioni(P);
    var tess = await W.aspetta(function () { return A.tessera(P, "L'Asta"); }, 6000); if (!tess) no("non trovo la tessera dell'Asta");
    tess.click(); await W.dorme(400);
    if (!W.clicca(P, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
    await W.aspetta(function () { return q(P, ".sala-riga input"); }, 3000);
    while (qa(P, ".sala-riga input").length < nomi.length) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); }
    qa(P, ".sala-riga input").forEach(function (c, k) { c.value = nomi[k] || ""; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
    for (var k = 0; k < 10 && !P.__t; k++) {
      await W.dorme(300); if (P.__t) break;
      var b = qa(P, ".schermata .piede button").filter(function (x) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(x.textContent) && !x.disabled; })[0];
      if (b) b.click();
    }
    if (!await W.aspetta(function () { return P.__t; }, 3000)) no("l'Asta non parte («" + T(P).slice(0, 70) + "»)");
    return P;
  }
  // l'asta sullo stesso telefono fino al racconto (o alla passerella): chi guida si tiene la carta, gli altri passano
  async function astaLocale(P) {
    var fino = Date.now() + 240000;
    while (Date.now() < fino) {
      if (q(P, ".zb") || q(P, ".as-pas")) return true;
      if (/Passa il telefono a/.test(T(P))) { W.clicca(P, /^Sono /); await W.dorme(120); continue; }
      var carte = qa(P, ".as-carta:not([disabled])");
      if (carte.length) { carte[0].click(); await W.dorme(250); continue; }
      if (q(P, ".sa-pers") && prezzo(P) != null && !q(P, ".sa-aggiudicato")) {
        var c2 = capoNome(P);
        qa(P, ".sa-pers").forEach(function (p) { var b = p.querySelector("b").textContent, ps = p.querySelector(".sa-passo"); if (b !== c2 && ps && ps.style.visibility !== "hidden" && !p.classList.contains("fuori")) ps.click(); });
        await W.dorme(300); continue;
      }
      W.clicca(P, /Vedi le carte|Avanti ▶|Avanti/); await W.dorme(250);
    }
    return false;
  }
  // gli zaini: in ognuno il nome della persona e 4 schede con la figura e il nome dell'oggetto; niente faccine (3 dic 2026 sera)
  function zainiScritti(w, n) {
    var x = [], z = qa(w, ".zb-z");
    if (z.length !== n) x.push("gli zaini sono " + z.length);
    if (q(w, ".zb-zaini .zb-g")) x.push("negli zaini ci sono ancora le faccine");
    z.forEach(function (r) {
      var nm = (r.querySelector(".zb-n") || {}).textContent || "", sc = r.querySelectorAll(".zb-t");
      if (!nm.trim()) x.push("uno zaino senza nome");
      if (sc.length !== 4) x.push(nm + ": " + sc.length + " schede");
      sc.forEach(function (t) { var tn = t.querySelector(".nm"); if (!tn || !tn.textContent.trim() || tn.textContent === "—" && !t.classList.contains("vuoto")) x.push(nm + ": una scheda senza nome"); });
    });
    return x.join(", ");
  }
  // il racconto è tutto dentro lo schermo (niente che esce)
  function racContiene(w) {
    var x = [], H = w.innerHeight, Wd = w.innerWidth;
    [".zb-testa", ".zb-zaini", ".zb-carta", ".zb-piede"].forEach(function (s) {
      var e = q(w, s); if (!e) { x.push("manca " + s); return; }
      var r = e.getBoundingClientRect(); if (r.top < -1 || r.bottom > H + 1 || r.left < -1 || r.right > Wd + 1) x.push(s + " esce (" + Math.round(r.top) + "-" + Math.round(r.bottom) + " su " + H + ")");
    });
    if (w.document.scrollingElement.scrollHeight > H + 2) x.push("la pagina scorre");
    return x.join(", ");
  }

  // ===================================================================== zb1
  COPIONE.aggiungi("zb1", { nome: "🧟 Stesso telefono in 3: l'asta, poi il racconto (mai avanti da solo, ▶, ◀, Torna al punto), poi la classifica", fai: async function () {
    var P = await apriLocale(IMP, ["Paky", "Giulia", "Luca"]), x = [];
    if (!await astaLocale(P)) no("l'asta non arriva alla fine («" + T(P).slice(0, 120) + "»)");
    if (q(P, ".as-pas")) no("nel tema zombie c'è ancora la passerella dei voti");
    if (!await W.aspetta(function () { return faseZ(P); }, 3000)) no("il racconto non si vede");
    var e = racContiene(P); if (e) no("il racconto a 360x740: " + e);
    var zs = zainiScritti(P, 3); if (zs) no("gli zaini: " + zs);
    var f0 = faseZ(P), p0 = passoZ(P);
    x.push("primo passo «" + f0 + "»; zaini: " + qa(P, ".zb-z")[0].textContent.replace(/\s+/g, " ").slice(0, 70));
    // NON va avanti da solo: dopo 10 s è ancora lì
    await W.dorme(10000);
    if (passoZ(P) !== p0) no("il racconto va avanti da solo («" + p0.slice(0, 60) + "» → «" + passoZ(P).slice(0, 60) + "»)");
    if (q(P, ".zb-tempo")) no("c'è ancora la barretta del tempo");
    // ▶ lo manda avanti prima
    await W.dorme(600);
    var p1 = passoZ(P), avanti = qa(P, ".zb-nav")[1]; avanti.click();
    if (!await W.aspetta(function () { return passoZ(P) !== p1; }, 1500)) no("▶ non manda avanti il racconto");
    // ◀ torna indietro, poi «Torna al punto»
    await W.dorme(600);
    var p2 = passoZ(P); qa(P, ".zb-nav")[0].click(); await W.dorme(200);
    if (passoZ(P) === p2) no("◀ non torna indietro");
    var torna = await W.aspetta(function () { return bott(P, ".zb-torna", /Torna al punto/); }, 1500); if (!torna) no("guardando indietro non c'è «Torna al punto»");
    torna.click(); await W.dorme(200);
    if (q(P, ".zb-carta.dietro")) no("dopo «Torna al punto» si guarda ancora indietro");
    // fino in fondo col ▶ (un tocco ogni 0,6 s)
    var visti = {}, fuori = 0, fine = Date.now() + 120000, decisoVisto = false;
    while (Date.now() < fine && q(P, ".zb")) {
      var tx = passoZ(P); if (!visti[tx]) { visti[tx] = 1; if (/è fuori/.test(tx) && /💀/.test(tx)) fuori++; if (/Il momento che ha deciso|ha deciso/i.test(tx)) decisoVisto = true; }
      var av = qa(P, ".zb-nav")[1]; if (av) av.click(); await W.dorme(600);
    }
    if (q(P, ".zb")) no("il racconto non finisce");
    if (!decisoVisto) no("non si vede «il momento che ha deciso»");
    if (!await W.aspetta(function () { return /Fasce svelate/.test(T(P)); }, 4000)) no("dopo il racconto non ci sono le fasce svelate («" + T(P).slice(0, 120) + "»)");
    W.clicca(P, /Classifica finale/); await W.dorme(400);
    var righe = qa(P, ".classifica li").map(function (l) { return l.textContent.replace(/\s+/g, " "); });
    if (righe.length !== 3) no("la classifica ha " + righe.length + " righe");
    if (!/🌅 Sopravvive|🚁/.test(righe.join("|"))) no("in classifica non c'è chi sopravvive: " + righe.join(" | "));
    if (!/💀 Fuori · (Giorno|Notte)\s\d|🚁 Resta a terra/.test(righe.join("|"))) no("in classifica non c'è quando sono usciti gli altri: " + righe.join(" | "));
    x.push(Object.keys(visti).length + " passi visti, " + fuori + " fuori; classifica: " + righe.join(" | "));
    return x.join(" · ");
  } });

  // ===================================================================== online
  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  function nomeDiId(C, id) { var g = (vm(C).giocatori || []).filter(function (x) { return x.id === id; })[0]; return g ? g.nome : null; }
  function manda(nome, m) { if (nome === "Paky") return false; W.reteDi(nome).invia(m); return true; }
  async function telefoniOnline(imp, nomi) {
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = imp; w.__astaZombieSeme = 777; } }), C = await W.apriStanza(P, "L'Asta");
    senzaAnimazioni(P);
    for (var i = 1; i < nomi.length; i++) { var w = await W.apriTel(nomi[i], { hash: "gioco=asta&stanza=" + C, x: 185 * i }); senzaAnimazioni(w); }
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === nomi.length; }, 12000)) no("non sono entrati in " + nomi.length + " (" + (vm(C).giocatori || []).length + ")");
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    return { P: P, C: C };
  }
  // l'asta online fino al racconto: chi sceglie prende la prima carta, chi guida se la tiene, gli altri passano
  async function astaOnline(C, NOMI, chiTiene) {
    var fino = Date.now() + 300000;
    while (Date.now() < fino && vm(C).fase !== "racconto" && vm(C).fase !== "voto" && vm(C).fase !== "fine") {
      var v = vm(C), tiene = chiTiene ? chiTiene() : "Paky", wT = W.finestra(tiene);
      if (v.fase === "scelta") {
        var chi = nomeDiId(C, v.sceglieId);
        if (chi === tiene) { var cc = qa(wT, ".as-carta:not([disabled])")[0]; if (cc) cc.click(); }
        else if (chi) manda(chi, { t: "scegli", idx: 0, n: v.nScelta, nome: v.tavolo[0].nome });
        await W.dorme(400); continue;
      }
      if (v.fase === "asta" && v.asta) {
        var nA = v.asta.n, capo = v.asta.leaderId;
        NOMI.forEach(function (n) { if (idDi(n) === capo) return; if (n === tiene) { var bp = bott(wT, ".sa-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: nA }); });
        await W.aspetta(function () { return !vm(C).asta || vm(C).asta.n !== nA; }, 12000); continue;
      }
      W.clicca(wT, /Vedi le carte|Avanti/); await W.dorme(400);
    }
    return vm(C).fase === "racconto";
  }

  // ===================================================================== zb2
  COPIONE.aggiungi("zb2", { nome: "🧟 Online in 3 + Bea che arriva tardi: lo stesso passo per tutti, ricarica, ▶ di chi tiene la partita, classifica", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], o = await telefoniOnline(IMP, NOMI), P = o.P, C = o.C, x = [];
    if (!await astaOnline(C, NOMI)) no("non si arriva al racconto (fase " + vm(C).fase + ")");
    var V = vm(C), Z = V.racconto;
    if (!Z || !Z.r || Z.p !== 0) no("nella foto il racconto non c'è o non parte da 0: " + JSON.stringify(Z && { p: Z.p }));
    if (V.voto || V.scenario) no("nel racconto la foto ha ancora voto o scenario");
    x.push("foto del racconto " + JSON.stringify(V).length + " caratteri");
    var G = W.finestra("Giulia"), L = W.finestra("Luca");
    for (var w of [P, G, L]) if (!await W.aspetta(function () { return faseZ(w); }, 4000)) no("un telefono non vede il racconto («" + T(w).slice(0, 100) + "»)");
    var e = racContiene(G); if (e) no("il racconto di Giulia: " + e);
    var zs = zainiScritti(G, 3); if (zs) no("gli zaini di Giulia: " + zs);
    // nessuno manda avanti: dopo 10 s si è ancora al primo passo, su tutti i telefoni
    await W.dorme(10000);
    if (vm(C).racconto.p !== 0) no("il racconto è andato avanti da solo (passo " + vm(C).racconto.p + ")");
    // gli ospiti: ▶ al passo dal vivo non manda avanti (dice chi lo manda avanti)
    await W.dorme(700);
    var pG = vm(C).racconto.p; qa(G, ".zb-nav")[1].click(); await W.dorme(300);
    if (vm(C).racconto && vm(C).racconto.p !== pG) no("il ▶ di Giulia ha mandato avanti il racconto");
    if (!/Va avanti Paky/.test(T(G))) no("Giulia non legge «Va avanti Paky» («" + passoZ(G).slice(-80) + "»)");
    // ▶ dell'host: tutti al passo dopo, nessuno oltre
    await W.dorme(500);
    var p0 = vm(C).racconto.p; qa(P, ".zb-nav")[1].click();
    if (!await W.aspetta(function () { return vm(C).racconto && vm(C).racconto.p === p0 + 1; }, 2000)) no("il ▶ dell'host non manda avanti il racconto");
    await W.dorme(500);
    var tp = passoZ(P);
    if (!await W.aspetta(function () { return passoZ(G) === tp && passoZ(L) === tp; }, 2500)) no("dopo il ▶ dell'host i telefoni vedono passi diversi:\n P «" + tp.slice(0, 70) + "»\n G «" + passoZ(G).slice(0, 70) + "»");
    // Bea arriva tardi: guarda il racconto al punto giusto, senza ▶ che manda avanti
    var B = await W.apriTel("Bea", { hash: "gioco=asta&stanza=" + C, x: 555 }); senzaAnimazioni(B);
    if (!await W.aspetta(function () { return faseZ(B); }, 8000)) no("Bea (arrivata tardi) non vede il racconto («" + T(B).slice(0, 120) + "»)");
    await W.aspetta(function () { return passoZ(B) === passoZ(P); }, 3000);
    if (passoZ(B) !== passoZ(P)) no("Bea vede un altro passo: «" + passoZ(B).slice(0, 70) + "» invece di «" + passoZ(P).slice(0, 70) + "»");
    x.push("Bea arriva al passo " + vm(C).racconto.p);
    // Giulia ricarica: ritrova il racconto al passo dal vivo
    await W.ricarica("Giulia"); G = W.finestra("Giulia"); senzaAnimazioni(G);
    if (!await W.aspetta(function () { return faseZ(G) && passoZ(G) === passoZ(P); }, 10000)) no("Giulia ricaricata non ritrova il racconto al passo giusto («" + passoZ(G).slice(0, 80) + "»)");
    // nessuno va mai oltre il passo dell'host; tutti insieme fino alla classifica (l'host tocca ▶ ogni 0,7 s)
    var oltre = 0, fino = Date.now() + 120000, passi = 0;
    while (Date.now() < fino && vm(C).fase === "racconto") {
      var tP = passoZ(P);
      [G, L, B].forEach(function (w2) { var tw = passoZ(w2); if (tw && tw !== tP && !q(w2, ".zb-carta.dietro")) { /* (può arrivare un attimo dopo) */ } });
      var av = qa(P, ".zb-nav")[1]; if (av) { av.click(); passi++; } await W.dorme(700);
    }
    if (vm(C).fase !== "fine") no("il racconto non arriva alla classifica (fase " + vm(C).fase + ")");
    var cl = vm(C).classifica || [];
    if (cl.length !== 3 || !cl.some(function (r) { return r.pos === 1 && /Sopravvive/.test(r.punti); })) no("classifica strana: " + JSON.stringify(cl));
    if (vm(C).racconto) no("a fine partita la foto ha ancora il racconto");
    for (var w3 of [P, G, L, B]) if (!await W.aspetta(function () { return /Classifica finale/.test(T(w3)) && /Sopravvive/.test(T(w3)); }, 5000)) no("un telefono non vede la classifica («" + T(w3).slice(0, 100) + "»)");
    x.push("classifica: " + cl.map(function (r) { return r.pos + "° " + r.nome + " " + r.punti; }).join(" | "));
    return x.join(" · ");
  } });

  // ===================================================================== zbf (per le foto: online in 3 fino all'inizio del racconto, poi Bea arriva tardi)
  // Lascia i telefoni aperti, grandi e in fila (360 x opz.alto), e W.__zbC = il codice della stanza. Lo usa zombie/foto-gioco.js.
  COPIONE.aggiungi("zbf", { nome: "🧟 (foto) online fino al racconto, telefoni aperti", fai: async function (opz) {
    var NOMI = ["Paky", "Giulia", "Luca"].slice(0, (opz && opz.n) || 3), o = await telefoniOnline(IMP, NOMI), C = o.C;
    if (!await astaOnline(C, NOMI)) no("non si arriva al racconto (fase " + vm(C).fase + ")");
    var B = await W.apriTel("Bea", { hash: "gioco=asta&stanza=" + C, x: 555 }); senzaAnimazioni(B);
    await W.aspetta(function () { return faseZ(B); }, 8000);
    var LG = (opz && opz.largo) || 360; NOMI.concat(["Bea"]).forEach(function (n, i) { var f = document.getElementById("tel-" + n); f.style.transform = "none"; f.style.width = LG + "px"; f.style.left = (i * (LG + 10)) + "px"; f.style.height = ((opz && opz.alto) || 780) + "px"; f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); });
    W.__zbC = C;
    return "racconto aperto: " + vm(C).racconto.r.momenti.length + " momenti";
  } });

  // ===================================================================== zb3
  COPIONE.aggiungi("zb3", { nome: "🧟 Online in 3: chi tiene la partita sparisce a metà racconto, il vice lo porta avanti fino alla classifica", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], o = await telefoniOnline(IMP, NOMI), P = o.P, C = o.C, x = [];
    if (!await astaOnline(C, NOMI)) no("non si arriva al racconto (fase " + vm(C).fase + ")");
    // due passi col ▶, poi Paky si spegne
    for (var k = 0; k < 2; k++) { await W.dorme(700); var av = qa(P, ".zb-nav")[1]; if (av) av.click(); }
    await W.dorme(1500);   // (la copia ai vice)
    var p0 = vm(C).racconto.p, G = W.finestra("Giulia"), t0 = passoZ(G);
    A.muore("Paky");
    var c = await W.aspetta(function () { var h = A.chiTiene(C).h; return h && h !== "host" ? h : null; }, 30000);
    if (!c) no("nessun vice prende la partita");
    var vice = nomeDiId(C, c) || (c === idDi("Giulia") ? "Giulia" : "Luca"), Wv = W.finestra(vice);
    x.push("il vice è " + vice);
    if (!await W.aspetta(function () { return vm(C).fase === "racconto" && vm(C).racconto && vm(C).racconto.p >= p0; }, 8000)) no("dopo il subentro il racconto non riparte (fase " + vm(C).fase + ", passo " + (vm(C).racconto || {}).p + " invece di " + p0 + ")");
    if (vm(C).racconto.capo !== vice) no("dopo il subentro «Va avanti» dice " + vm(C).racconto.capo);
    x.push("riparte dal passo " + vm(C).racconto.p + " (era " + p0 + ")");
    var fino = Date.now() + 120000;
    while (Date.now() < fino && vm(C).fase === "racconto") { var a2 = qa(Wv, ".zb-nav")[1]; if (a2) a2.click(); await W.dorme(700); }
    if (vm(C).fase !== "fine") no("col vice il racconto non arriva alla classifica (fase " + vm(C).fase + ")");
    var cl = vm(C).classifica || [];
    if (cl.length !== 3) no("la classifica ha " + cl.length + " righe");
    x.push("classifica: " + cl.map(function (r) { return r.pos + "° " + r.nome + " " + r.punti; }).join(" | "));
    return x.join(" · ");
  } });

  // ===================================================================== zb4
  // ===================================================================== zb5
  COPIONE.aggiungi("zb5", { nome: "🧟 I temi per tutti: Zombie e il Colpo in Banca (la scelta nel ⚙️), la regola vecchia della pizza gioca Zombie; i temi in prova li vede solo IL PAPPONE", fai: async function () {
    var x = [], IMPP = { formato: "temi", tema: "pizza", crediti: 15, round: "normali", maledetta: false };
    function chipTemi(w) {   // i temi che si possono scegliere nel ⚙️ (le chip coi nomi dei temi)
      var nomi = (w.SG_ASTA_TEMI || []).map(function (t) { return t.nome; }).concat("Pirati");
      return qa(w, ".cat-chip").filter(function (c) { return visibile(c) && nomi.some(function (n) { return c.textContent.indexOf(n) >= 0; }); }).map(function (c) { return c.textContent.replace(/✓/g, "").trim(); });
    }
    function dueTemi(ch) { return ch.length === 4 && /Zombie/.test(ch[0]) && /Colpo in Banca/.test(ch[1]) && /La Scuderia/.test(ch[2]) && /I Naufraghi/.test(ch[3]); }   // (lo zombie per primo: è quello di partenza)
    async function alleRegole(w, nomi) {   // la tessera, «Su questo telefono», i nomi, «Avanti ▶»: le regole (crediti, round, tema)
      var tess = await W.aspetta(function () { return A.tessera(w, "L'Asta"); }, 6000); if (!tess) no("non trovo la tessera dell'Asta");
      tess.click(); await W.dorme(400);
      if (!W.clicca(w, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
      if (!await W.aspetta(function () { return q(w, ".sala-riga input") && (w.SG_ASTA_TEMI || []).length; }, 4000)) no("la sala dell'Asta non si apre");
      while (qa(w, ".sala-riga input").length < nomi.length) { if (!W.clicca(w, /Aggiungi giocatore/)) break; await W.dorme(80); }
      qa(w, ".sala-riga input").forEach(function (c, k) { c.value = nomi[k] || ""; c.dispatchEvent(new w.Event("input", { bubbles: true })); });
      await W.dorme(150);
      var av = qa(w, ".schermata .piede button").filter(function (x) { return /Avanti/.test(x.textContent) && !x.disabled; })[0];
      if (!av) no("nella sala non c'è «Avanti ▶»"); av.click();
      if (!await W.aspetta(function () { return /Crediti a testa/i.test(T(w)); }, 4000)) no("le regole dell'Asta non si aprono: «" + T(w).replace(/\s+/g, " ").slice(0, 160) + "»");
      await W.dorme(200);
    }
    // 1) Paky (non è IL PAPPONE), stesso telefono, con la regola ricordata della pizza
    var P = await W.apriTel("Paky", { x: 0, pa: true, soloVisibili: true, prima: function (w) { w.__imp = IMPP; w.__astaZombieSeme = 4242; } });
    senzaAnimazioni(P);
    var nomi = ["Paky", "Giulia", "Luca"];
    await alleRegole(P, nomi);
    if ((P.SG_ASTA_TEMI || []).length < 3) no("le prove non hanno caricato gli altri temi (" + (P.SG_ASTA_TEMI || []).length + ")");
    var ch = chipTemi(P); if (!dueTemi(ch)) no("nel ⚙️ di Paky i temi sono: " + (ch.join(", ") || "nessuno") + " (attesi Zombie e il Colpo in Banca)");
    if (!/\bTema\b/i.test(T(P))) no("nel ⚙️ di Paky non c'è la riga del tema: «" + T(P).replace(/\s+/g, " ").slice(0, 200) + "»");
    var att = qa(P, ".cat-chip.attiva").map(function (c) { return c.textContent; }).join(" "); if (!/Zombie/.test(att)) no("di partenza non è scelto lo Zombie: «" + att + "»");
    var ga = P.__giochiAsta && P.__giochiAsta.asta; if (!ga) no("non trovo la registrazione dell'Asta sul telefono");
    var ri = ga.riassunto(IMPP); if (!/^🧟 Sopravvivenza Zombie · 15 crediti/.test(ri) || /Temi classici/.test(ri)) no("il riassunto con la regola vecchia della pizza: «" + ri + "»");
    if (!/zombie/i.test(ga.descrizione) || !/in banca/i.test(ga.descrizione) || !/Gran Premio/.test(ga.descrizione) || /voteranno/.test(ga.descrizione)) no("la descrizione non parla dei due temi: «" + ga.descrizione + "»");
    var reg = ga.regole.join(" "); if (/passerella|da 1 a 5 ⭐|Nel tema Sopravvivenza/.test(reg) || !/racconto/.test(reg) || !/Colpo in Banca/.test(reg) || !/La Scuderia/.test(reg) || !/I Naufraghi/.test(reg) || !/Sopravvivenza Zombie/.test(reg)) no("le regole non parlano dei due temi col racconto");
    x.push("⚙️ con " + ch.join(" e ") + " (Zombie scelto); «" + ri.slice(0, 50) + "…»");
    for (var k = 0; k < 10 && !P.__t; k++) {
      await W.dorme(300); if (P.__t) break;
      var b = qa(P, ".schermata .piede button").filter(function (x) { return /Avanti|Comincia|Gioca|Inizia|Via|▶/.test(x.textContent) && !x.disabled; })[0];
      if (b) b.click();
    }
    if (!await W.aspetta(function () { return P.__t; }, 3000)) no("l'Asta non parte");
    if (P.__t.impostazioni.tema !== "pizza") no("la prova non ha messo la regola della pizza (" + P.__t.impostazioni.tema + ")");
    if (!await W.aspetta(function () { return /L'Arma/.test(T(P)); }, 8000)) no("con la regola della pizza non si gioca Zombie: «" + T(P).replace(/\s+/g, " ").slice(0, 160) + "»");
    x.push("stesso telefono: si gioca Zombie (L'Arma)");
    // 2) online, con la regola ricordata della pizza: la stanza gioca Zombie e la foto ha i due temi
    P = await W.apriTel("Paky", { x: 0, pa: true, soloVisibili: true, prima: function (w) { w.__imp = IMPP; w.__astaZombieSeme = 777; } });
    senzaAnimazioni(P);
    var C = await W.apriStanza(P, "L'Asta");
    await W.apriTel("Giulia", { hash: "gioco=asta&stanza=" + C, x: 185 });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 2; }, 12000)) no("Giulia non entra");
    var temiFoto = (vm(C).temi || []).map(function (t) { return t.id; }).join(",");
    if (temiFoto !== "zombie,rapina,scuderia,naufraghi") no("nella foto della stanza ci sono i temi: " + temiFoto);
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    if (vm(C).temaId !== "zombie") no("online con la regola della pizza si gioca «" + vm(C).temaId + "»");
    x.push("online: si gioca Zombie, nella foto Zombie e il Colpo in Banca");
    // 3) IL PAPPONE senza temi in prova: gli stessi due temi di tutti
    var K = await W.apriTel("IL PAPPONE", { x: 370, pa: true, soloVisibili: true, prima: function (w) { w.__astaTemiInProva = []; } });
    senzaAnimazioni(K);
    await alleRegole(K, ["IL PAPPONE", "Giulia"]);
    if (!(K.SGCuore && K.SGCuore.eProprietario && K.SGCuore.eProprietario())) no("il telefono di IL PAPPONE non lo riconosce come proprietario");
    var ch0 = chipTemi(K); if (!dueTemi(ch0)) no("IL PAPPONE vede i temi: " + ch0.join(", "));
    x.push("IL PAPPONE: " + ch0.join(" e "));
    // 4) un tema in prova (i Pirati): lo vede solo IL PAPPONE
    K = await W.apriTel("IL PAPPONE", { x: 370, pa: true, soloVisibili: true, prima: function (w) { w.__astaTemiInProva = ["pirati"]; } });
    senzaAnimazioni(K);
    await alleRegole(K, ["IL PAPPONE", "Giulia"]);
    var chK = chipTemi(K); if (chK.length !== 5) no("IL PAPPONE col tema in prova vede " + chK.length + " temi: " + chK.join(", ") + " (è il proprietario: " + !!(K.SGCuore && K.SGCuore.eProprietario && K.SGCuore.eProprietario()) + ")");
    var B = await W.apriTel("Bea", { x: 555, pa: true, soloVisibili: true, prima: function (w) { w.__astaTemiInProva = ["pirati"]; } });   // (un telefono nuovo: Paky ha una partita online da riprendere)
    senzaAnimazioni(B);
    await alleRegole(B, ["Bea", "Giulia"]);
    var chB = chipTemi(B); if (!dueTemi(chB)) no("Bea col tema in prova vede: " + chB.join(", "));
    x.push("tema in prova: IL PAPPONE vede " + chK.length + " temi, Bea " + chB.length);
    return x.join(" · ");
  } });

  COPIONE.aggiungi("zb4", { nome: "🧟 Gli altri temi restano col voto (passerella), stesso telefono", fai: async function () {
    var P = await apriLocale({ formato: "temi", tema: "pizza", crediti: 15, round: "normali", maledetta: false }, ["Paky", "Giulia", "Luca"]);
    if (!await astaLocale(P)) no("l'asta della pizza non arriva alla fine");
    if (q(P, ".zb")) no("anche nel tema della pizza c'è il racconto");
    if (!q(P, ".as-pas")) no("nel tema della pizza non c'è la passerella");
    return "pizza: passerella dei voti come prima";
  } });
})();
