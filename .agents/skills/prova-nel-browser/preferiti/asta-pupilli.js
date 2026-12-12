// PROVA DEI PUPILLI DELLA MINI ASTA (12 dic 2026, lavoro E; il proprietario: «ora i giocatori diventano dei pupilli»).
// Uso (dopo copione-prova.js): await COPIONE.carica("preferiti/asta-pupilli.js"); await COPIONE.prova("pu1")
// Con Edge invisibile: prova.js --porta 8991 --carica preferiti/asta-pupilli.js --prova pu1 --timeout 1500
//
// pu1 Online in 3 con profili finti che hanno già giocato (le partite di prima sono nelle statistiche):
//     Paky: Bastoni-tipo C [5 volte, 90 crediti, 2 gol] e un attaccante A [3, 40, 1]; Giulia: lo stesso attaccante A [4, 30, 0] e il
//     centrocampista C a 2 volte (ancora non pupillo); Luca: niente pupilli salvati, ma l'album sa che ha preso 3 volte il difensore D a più di 1
//     credito (il conto parte da lì). I primi 3 calciatori del mazzo sono C, A e D (aggancio __fantaMazzoProva).
//     All'asta, su tutti i telefoni: C «⭐ Pupillo di Paky: 5 volte, 90 crediti, 2 gol»; A «⚔️ Conteso: pupillo di Paky e Giulia»; D «⭐ Pupillo di
//     Luca: 3 volte, 45 crediti, 1 gol»; gli altri calciatori senza segno; l'asta non si ferma (i tempi sono quelli di sempre).
//     Giulia compra C, A e D a 5 crediti. Nel finale la ⭐ sta SOLO sul mezzo busto di A nella rosa di Giulia. Sul podio si salva: Giulia A [5, 35]
//     e C [3, 25] (alla terza partita C diventa suo pupillo), D [1, 5]; Luca scrive il conto ripreso dall'album (D [3, 45, 1]) e «puIn»;
//     Paky ha preso tutto a 1 credito: niente conti nuovi. W.__puFase: "pupillo" / "conteso" mentre le carte sono in vista (per le foto).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function visibile(e) { return !!e && e.getClientRects().length > 0; }
  function bott(w, sel, re) { return qa(w, sel).filter(function (b) { return re.test(b.textContent) && visibile(b); })[0] || null; }
  function idDi(nome) { return nome === "Paky" ? "host" : A.mioId(nome); }
  function manda(nome, m) { if (nome === "Paky") return false; var r = W.reteDi(nome); if (!r) return false; r.invia(m); return true; }
  function pill(w) { var p = q(w, ".st-pup"); return p && p.classList.contains("on") ? p.textContent : ""; }
  function primo(lista) { var m = /^(.*) \((.*)\)$/.exec(lista[0]); return { nome: m[1], squadra: m[2] }; }

  async function pu1() {
    var NOMI = ["Paky", "Giulia", "Luca"], N = 3, x = [], IMP = { formato: "fanta" };
    var STAT = { Paky: {}, Giulia: {}, Luca: {} }, SALVA = {};
    W.__statFinte = function (nome, g) { return g === "astafanta" ? STAT[nome] || {} : null; };
    W.__spiaProgressi = function (nome, a) { if (a[1] === "astafanta") SALVA[nome] = a; };
    W.__puFase = "";
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = IMP; } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    if (!await W.aspetta(function () { return P.__astaPup && P.SG_FANTA_CALCIATORI; }, 15000)) no("il gioco non è pronto su Paky");
    var db = P.SG_FANTA_CALCIATORI, XC = primo(db.C.A), XA = primo(db.A.A), XD = primo(db.D.A);
    XC.ruolo = "C"; XA.ruolo = "A"; XD.ruolo = "D";
    var id = function (c) { return P.__astaPup.idAlbum(c); }, iC = id(XC), iA = id(XA), iD = id(XD);
    STAT.Paky = { puIn: 1, pu: {} }; STAT.Paky.pu[iC] = [5, 90, 2]; STAT.Paky.pu[iA] = [3, 40, 1];
    STAT.Giulia = { puIn: 1, pu: {} }; STAT.Giulia.pu[iA] = [4, 30, 0]; STAT.Giulia.pu[iC] = [2, 20, 0];
    var vx = [3, 45, 12, 20, 0, 0, 3, 180, 190, 1, 0, 0, 0, 1, 60, "", 0, 0, 0, 0, 0, 0, 0, 0, 0];
    STAT.Luca = { al_oggi: {} }; STAT.Luca.al_oggi[iD] = vx;
    // i primi 3 del mazzo: C, A, D (al posto del primo di ogni ruolo)
    P.__fantaMazzoProva = function (m) {
      [XD, XA, XC].forEach(function (X) {
        for (var i = m.length - 1; i >= 0; i--) if (m[i].nome === X.nome) m.splice(i, 1);
        for (var j = 0; j < m.length; j++) if (m[j].ruolo === X.ruolo) { m.splice(j, 1); break; }
        m.unshift({ nome: X.nome, squadra: X.squadra, ruolo: X.ruolo, tier: "A" });
      });
    };
    for (var i = 1; i < N; i++) await W.apriTel(NOMI[i], { hash: "gioco=astafanta&stanza=" + C, x: 185 * i });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === N; }, 12000)) no("non sono entrati in 3");
    W.clicca(P, /Comincia/);
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    var gv = vm(C).giocatori, puOf = function (n) { var g = gv.filter(function (g) { return g.nome === n; })[0]; return g && g.pu ? g.pu.map(function (p) { return p.join(","); }).join(" | ") : "-"; };
    x.push("pupilli nella foto: Paky " + puOf("Paky") + " · Giulia " + puOf("Giulia") + " · Luca " + puOf("Luca"));
    if (!/,5,90,2/.test(puOf("Paky")) || !/,4,30,0/.test(puOf("Giulia")) || !/,3,45,1/.test(puOf("Luca"))) no("i pupilli nella foto non sono quelli giusti: " + x[0]);
    if (/,2,20,0/.test(puOf("Giulia"))) no("C a 2 volte è già pupillo di Giulia");
    var tel = NOMI.map(function (n) { return W.finestra(n); }), L = tel[2];
    var ATTESI = [[XC.nome, /^⭐ Pupillo di Paky: 5 volte, 90 crediti, 2 gol$/, "pupillo"], [XA.nome, /^⚔️ Conteso: pupillo di Paky e Giulia$/, "conteso"], [XD.nome, /^⭐ Pupillo di Luca: 3 volte, 45 crediti, 1 gol$/, "luca"]];
    var fino = Date.now() + 900000, visti = {}, controllate = {}, senza = 0, durate = [];
    while (Date.now() < fino && vm(C).fase !== "fine") {
      var v = vm(C), a = v.asta;
      if (v.fase !== "asta" || !a) { await W.dorme(200); continue; }
      var k = a.nCarta + "|" + a.offerta + "|" + a.leaderId;
      if (!controllate[a.nCarta]) {
        controllate[a.nCarta] = 1;
        var att = ATTESI.filter(function (e) { return e[0] === a.carta.nome; })[0];
        if (!await W.aspetta(function () { return tel.every(function (w) { var s = q(w, ".st-nome"); return s && s.textContent === a.carta.nome; }); }, 5000)) no("la carta " + a.carta.nome + " non arriva su tutti");
        await W.dorme(450);
        var testi = tel.map(pill);
        if (att) {
          if (!testi.every(function (s) { return att[1].test(s); })) no("carta " + a.carta.nome + ": il segno è «" + testi.join("» / «") + "»");
          x.push(a.carta.nome + ": «" + testi[2] + "» su tutti");
          W.__puFase = att[2]; durate.push(a.durata); await W.dorme(1600); W.__puFase = "";   // (il tempo per la foto: l'asta va avanti da sola)
        } else { if (testi.some(Boolean)) no("carta " + a.carta.nome + " senza pupilli ma col segno «" + testi.join(" / ") + "»"); senza++; durate.push(a.durata); }
        v = vm(C); a = v.asta; if (v.fase !== "asta" || !a) continue; k = a.nCarta + "|" + a.offerta + "|" + a.leaderId;
      }
      if (visti[k]) { await W.dorme(200); continue; }
      visti[k] = 1;
      var elegg = v.giocatori.filter(function (g) { return (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; }).map(function (g) { return g.nome; });
      if (!a.leaderId) {
        var am = v.giocatori.filter(function (g) { return g.nome !== "Paky" && elegg.indexOf(g.nome) >= 0 && g.max >= 5; })[0];
        if (am) { if (!manda(am.nome, { t: "rilancia", n: a.nCarta, prezzo: 5, vista: 1 })) delete visti[k]; }
        else if (elegg.indexOf("Paky") >= 0) { var bt = bott(P, ".st-piede .btn", /Lo prendo a/); if (bt) bt.click(); else delete visti[k]; }
      } else elegg.forEach(function (n) { if (idDi(n) === a.leaderId) return; if (n === "Paky") { var bp = bott(P, ".st-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: a.nCarta }); });
      await W.dorme(250);
    }
    if (vm(C).fase !== "fine") no("il fanta online non finisce");
    if (Object.keys(controllate).length < 3) no("le carte controllate sono poche");
    var tempi = durate.filter(function (d, j, l) { return l.indexOf(d) === j; });
    x.push(senza + " carte senza segno; il tempo dei rilanci è sempre " + tempi.join("/") + " ms");
    var cl = vm(C).classifica || [], rG = cl.filter(function (r) { return r.nome === "Giulia"; })[0];
    if (!rG || [XC.nome, XA.nome, XD.nome].some(function (nm) { return !rG.kit.some(function (c) { return c.nome === nm && c.prezzo === 5; }); })) no("Giulia non ha comprato C, A e D a 5");
    for (i = 0; i < tel.length; i++) { var w = tel[i]; if (!await W.aspetta(function () { return q(w, ".st-rivela"); }, 20000)) no("niente classifica delle rose su " + NOMI[i]); W.clicca(w, /Salta/); }
    if (!await W.aspetta(function () { return tel.every(function (w) { return q(w, ".st-bar-vel"); }); }, 10000)) no("la giornata non parte");
    tel.forEach(function (w) { var b = q(w, ".st-bar-vel"); if (b && !b.classList.contains("on")) b.click(); });
    // il finale: la ⭐ solo su A nella rosa di Giulia
    var visteRose = {}, fino2 = Date.now() + 400000;
    while (Date.now() < fino2 && !q(P, ".st-gradini")) {
      var bi = bott(P, ".st-pag.on:not(.st-bf) .st-pag-av", /Avanti/); if (bi && !bi.__toccato) { bi.__toccato = 1; bi.click(); }
      tel.forEach(function (w, j) {
        var p = q(w, ".st-pag.st-bf.on"), nm = p && p.querySelector(".st-bf-nome"); if (!nm || qa(w, ".st-bf-c.on").length < 5) return;
        var celle = qa(w, ".st-bf-c"), stelle = celle.map(function (c, i2) { return c.classList.contains("pu") ? i2 + ":" + c.querySelector(".st-bf-n").textContent : null; }).filter(Boolean);
        visteRose[nm.textContent + "@" + NOMI[j]] = stelle.join(",") || "-";
      });
      await W.dorme(150);
    }
    var ko = Object.keys(visteRose).filter(function (k2) { var chi = k2.split("@")[0], s2 = visteRose[k2]; return chi === "Giulia" ? !/^4:[^,]+$/.test(s2) : s2 !== "-"; });   // (l'attaccante è l'ultimo dei 5)
    if (!Object.keys(visteRose).length) no("nel finale non ho visto le rose");
    if (ko.length) no("le ⭐ nel finale: " + ko.map(function (k2) { return k2 + " → " + visteRose[k2]; }).join(" · ") + " (attesa solo " + XA.nome + " per Giulia)");
    x.push("finale: ⭐ solo su " + XA.nome + " nella rosa di Giulia (" + Object.keys(visteRose).length + " rose viste sui 3 telefoni)");
    // il podio: cosa si salva
    if (!await W.aspetta(function () { return SALVA.Giulia && SALVA.Luca && SALVA.Paky; }, 20000)) no("sul podio non salvano tutti (" + Object.keys(SALVA).join(", ") + ")");
    function pu(nome) { var o = {}; (SALVA[nome][4] || []).forEach(function (s) { if (/^pu\./.test(s[0])) o[s[0].slice(3)] = s[1].join(","); else if (s[0] === "puIn") o.puIn = s[1]; }); return o; }
    var sG = pu("Giulia"), sL = pu("Luca"), sP = pu("Paky");
    if (!/^5,35,\d+$/.test(sG[iA] || "")) no("Giulia A: " + sG[iA] + " (atteso 5,35,gol)");
    if (!/^3,25,\d+$/.test(sG[iC] || "")) no("Giulia C: " + sG[iC] + " (atteso 3,25,gol)");
    if (!/^1,5,\d+$/.test(sG[iD] || "")) no("Giulia D: " + sG[iD] + " (atteso 1,5,gol)");
    if (sG.puIn) no("Giulia aveva già il conto: non doveva riscrivere «puIn»");
    if (sL[iD] !== "3,45,1" || sL.puIn !== 1) no("Luca: il conto ripreso dall'album non c'è (" + JSON.stringify(sL) + ")");
    if (Object.keys(sP).length) no("Paky ha preso tutto a 1 credito ma salva dei conti: " + JSON.stringify(sP));
    var nuovo = { puIn: 1, pu: {} }; Object.keys(STAT.Giulia.pu).forEach(function (k2) { nuovo.pu[k2] = STAT.Giulia.pu[k2]; }); Object.keys(sG).forEach(function (k2) { if (k2 !== "puIn") nuovo.pu[k2] = sG[k2].split(",").map(Number); });
    var pg = P.__astaPup.pupilliDa(P.__astaPup.puVoci(nuovo)).map(function (p) { return p[0]; });
    if (pg.indexOf(iC) < 0 || pg.indexOf(iA) < 0) no("dopo la partita C e A non sono tutti e due pupilli di Giulia (" + pg.join(", ") + ")");
    x.push("podio: Giulia A " + sG[iA] + ", C " + sG[iC] + " (alla terza partita è pupillo), D " + sG[iD] + "; Luca dall'album D " + sL[iD] + " e puIn; Paky niente (tutto a 1)");
    return x.join(" · ");
  }
  COPIONE.aggiungi("pu1", { nome: "Mini Asta online in 3: i pupilli (segno sulla carta, Conteso, ⭐ nel finale, il conto salvato sul podio)", fai: pu1 });
})();
