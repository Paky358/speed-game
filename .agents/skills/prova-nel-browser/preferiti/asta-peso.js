// =========================================================================================================================
// 📦 L'Asta · ogni tema si scarica solo quando si sceglie o si gioca (25 dic 2026). Dopo preferiti/asta.js.
// al1 Stesso telefono: aprendo L'Asta non arriva nessuna storia in prova; toccando un tema arriva la sua; senza rete «↻ Riprova», poi si parte.
// al2 Online, un tema acceso e uno in prova: l'ospite prende la storia dalla saletta; chi arriva senza rete gioca lo stesso e al racconto aspetta e poi lo vede.
// al3 Online: chi ospita ricarica a metà partita; la storia del suo tema arriva prima e la partita riprende dove era.
// =========================================================================================================================
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, T = A.T;
  function vm(C) { return W.vmDi(C) || {}; }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function vis(e) { return !!e && e.getClientRects().length > 0; }
  var STORIE = /asta-(zombie|rapina-frasi|scuderia-frasi|naufraghi-frasi|superpoteri|pirati|gladiatori|marte|pizza|natale)[^/]*\.js/;
  function arrivati(w) { return qa(w, "script").map(function (s) { return s.getAttribute("src") || ""; }).filter(function (s) { return STORIE.test(s) && s.indexOf("js/asta-") < 0; }).map(function (s) { return s.replace(/^.*data\/asta-|\.js.*$/g, ""); }); }
  function solo(w, re, dove) { var a = arrivati(w), f = a.filter(function (x) { return !re.test(x); }); if (f.length) no(dove + ": sono arrivate storie che non servono (" + f.join(", ") + ")"); return a; }
  // la rete dei temi che cade: i pezzi asta-t-* non arrivano finché w.__giu è vero
  function reteTemi(w) {
    var C = w.SGCuore, vero = C.caricaPezzo; w.__giu = true; w.__chiesti = 0;
    C.caricaPezzo = function (n) { if (/^asta-t-/.test(n)) { w.__chiesti++; if (w.__giu) return new w.Promise(function (ok, ko) { setTimeout(function () { ko(new w.Error("senza rete")); }, 50); }); } return vero(n); };
  }
  function passo(w) { var c = q(w, ".zb-corpo"); return c ? c.textContent.replace(/\s+/g, " ").trim() : ""; }

  COPIONE.aggiungi("al1", { nome: "📦 Stesso telefono: arriva solo la storia del tema scelto; senza rete «Riprova», poi si parte", fai: async function () {
    var x = [];
    for (var V of [["IL PAPPONE", /Gladiatori/, "gladiatori", /L'Arma/i], ["Bea", /Banca/, "rapina", /Round 1/i]]) {
      var P = await W.apriTel(V[0], { x: 0, pa: true, soloVisibili: true, prima: function (w) { w.__temaDalGioco = true; } });
      var tess = await W.aspetta(function () { return A.tessera(P, "L'Asta"); }, 6000); if (!tess) no("non trovo la tessera");
      tess.click(); await W.dorme(400); if (!W.clicca(P, /Su questo telefono/, ".modo-grande")) no("non c'è «Su questo telefono»");
      if (!await W.aspetta(function () { return q(P, ".sala-riga input") && (P.SG_ASTA_TEMI || []).length; }, 5000)) no("la sala non si apre");
      if (P.SG_ASTA_TEMI.length !== 4) no("temi con le carte già qui: " + P.SG_ASTA_TEMI.map(function (t) { return t.id; }).join(", "));
      while (qa(P, ".sala-riga input").length < 2) { if (!W.clicca(P, /Aggiungi giocatore/)) break; await W.dorme(80); }
      qa(P, ".sala-riga input").forEach(function (c, k) { c.value = [V[0], "Giulia"][k] || ""; c.dispatchEvent(new P.Event("input", { bubbles: true })); });
      await W.dorme(150); qa(P, ".schermata .piede button").filter(function (b) { return /Avanti/.test(b.textContent) && !b.disabled; })[0].click();
      if (!await W.aspetta(function () { return /Crediti a testa/i.test(T(P)); }, 4000)) no("le regole non si aprono"); await W.dorme(400);
      solo(P, /^zombie$/, "aperte le regole"); reteTemi(P);
      qa(P, ".cat-chip").filter(function (c) { return V[1].test(c.textContent); })[0].click(); await W.dorme(200);
      if (P.__chiesti !== 1) no("toccando il tema la storia non è stata chiesta");
      W.clicca(P, /Comincia|Gioca|▶/, ".piede button");
      if (!await W.aspetta(function () { return /non arriva: controlla la rete/.test(T(P)); }, 5000)) no("senza rete non c'è «Riprova»: «" + T(P).slice(0, 120) + "»");
      P.__giu = false; if (V[0] === "Bea") { if (!W.clicca(P, /Riprova/)) no("manca il tasto Riprova"); }   // (l'altra volta riparte da sola)
      if (!await W.aspetta(function () { return V[3].test(T(P)) && !/Riprova/.test(T(P)); }, 9000)) no("tornata la rete non si parte: «" + T(P).slice(0, 120) + "»");
      var a = solo(P, new RegExp("^(zombie|" + V[2] + "(-frasi)?)$"), "cominciata"); x.push(V[0] + ": " + a.join("+"));
      var t0 = (P.__t && P.SG_ASTA_TEMI.filter(function (t) { return t.id === V[2]; })) || []; if (t0.length !== 1) no("il tema c'è " + t0.length + " volte");
    }
    var err = W.erroriTel ? W.erroriTel() : []; if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return x.join(" · ");
  } });

  async function finoA(C, P, altri, fase) {   // tutti passano: si arriva in fretta alla fase voluta
    var fino = Date.now() + 200000;
    while (Date.now() < fino && vm(C).fase !== fase) {
      var v = vm(C);
      if (v.fase === "scelta") { var ch = v.giocatori.filter(function (g) { return g.id === v.sceglieId; })[0].nome; if (ch === P.nome) { var c = qa(P.w(), ".as-carta:not([disabled])")[0]; if (c) c.click(); } else W.reteDi(ch).invia({ t: "scegli", idx: 0, n: v.nScelta, nome: v.tavolo[0].nome }); await W.dorme(300); continue; }
      if (v.fase === "asta" && v.asta) {
        var n = v.asta.n, ld = v.asta.leaderId;
        altri.forEach(function (nome) { if (A.mioId(nome) !== ld) W.reteDi(nome).invia({ t: "passa", n: n }); });
        if (ld !== "host") { var b = qa(P.w(), ".sa-piede .btn").filter(function (y) { return /^Passo$/.test(y.textContent) && vis(y); })[0]; if (b) b.click(); }
        await W.dorme(300); if (P.fermati && P.fermati(vm(C))) return; continue;
      }
      W.clicca(P.w(), /Vedi le carte|Avanti/); await W.dorme(250); if (P.fermati && P.fermati(vm(C))) return;
    }
    if (vm(C).fase !== fase) no("non si arriva a «" + fase + "» (fase " + vm(C).fase + ")");
  }
  COPIONE.aggiungi("al2", { nome: "📦 Online: un tema acceso e uno in prova; un ospite senza rete dei temi gioca lo stesso e il racconto lo aspetta", fai: async function () {
    var x = [];
    for (var V of [["Paky", "scuderia"], ["IL PAPPONE", "pirati"]]) {
      var P = await W.apriTel(V[0], { x: 0, pa: true, soloVisibili: true, prima: function (w) { w.__imp = { formato: "temi", tema: V[1], crediti: 15, round: "normali", maledetta: false }; w.__astaZombieSeme = 777; } });
      var C = await W.apriStanza(P, "L'Asta");
      var G = await W.apriTel("Giulia", { hash: "gioco=asta&stanza=" + C, x: 380, prima: function (w) { w.__astaRoundSpeciali = false; } });
      var L = await W.apriTel("Luca", { hash: "gioco=asta&stanza=" + C, x: 760, prima: function (w) { var iv = setInterval(function () { if (w.SGCuore && w.SGCuore.caricaPezzo && w.SGCuore.ricaricaSeNuova) { clearInterval(iv); reteTemi(w); } }, 1); } });
      if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 3; }, 12000)) no("non entrano tutti");
      if (!await W.aspetta(function () { return G["SG_ASTA_" + V[1].toUpperCase()]; }, 6000)) no("in saletta a Giulia non arriva la storia di " + V[1]);
      if (!L.__chiesti) no("il telefono di Luca non ha chiesto la storia");
      var re = new RegExp("^" + V[1] + "(-frasi)?$"); solo(G, re, "Giulia"); if (arrivati(L).length) no("la rete finta di Luca non tiene");
      W.clicca(P, /Comincia/);
      await finoA(C, { nome: V[0], w: function () { return P; } }, ["Giulia", "Luca"], "racconto");
      if (!await W.aspetta(function () { return passo(G) && passo(G) === passo(P); }, 5000)) no("Giulia non vede il racconto");
      if (!await W.aspetta(function () { return /Arriva «|non arriva: controlla/.test(T(L)); }, 5000)) no("Luca senza storia vede: «" + T(L).slice(0, 120) + "»");
      var av = qa(P, ".zb-nav")[1]; av.click(); await W.dorme(300); L.__giu = false;
      if (!await W.aspetta(function () { return passo(L) && passo(L) === passo(P); }, 9000)) no("tornata la rete Luca non vede il racconto: «" + T(L).slice(0, 120) + "»");
      solo(L, re, "Luca"); x.push(V[1] + ": ospite, ospite senza rete e chi ospita allo stesso passo");
    }
    var err = W.erroriTel ? W.erroriTel() : []; if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return x.join(" · ");
  } });

  COPIONE.aggiungi("al3", { nome: "📦 Online: chi ospita ricarica a metà asta e a metà racconto, la partita riprende col suo tema", fai: async function () {
    var x = [], pr = function (w) { w.__imp = { formato: "temi", tema: "gladiatori", crediti: 15, round: "normali", maledetta: false }; w.__astaZombieSeme = 777; };
    var P = await W.apriTel("IL PAPPONE", { x: 0, pa: true, soloVisibili: true, prima: pr }), C = await W.apriStanza(P, "L'Asta");
    await W.apriTel("Giulia", { hash: "gioco=asta&stanza=" + C, x: 380 });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 2; }, 12000)) no("Giulia non entra");
    W.clicca(P, /Comincia/);
    var chi = { nome: "IL PAPPONE", w: function () { return W.finestra("IL PAPPONE"); }, fermati: function (v) { return v.roundIdx === 1 && v.fase === "scelta"; } };
    await finoA(C, chi, ["Giulia"], "racconto"); chi.fermati = null;
    if (vm(C).roundIdx !== 1) no("non sono al secondo round"); var ses = vm(C).sessione, kit = JSON.stringify(vm(C).giocatori.map(function (g) { return g.kit.map(function (c) { return c.nome; }); }));
    async function ricarica(dove) {
      await W.ricarica("IL PAPPONE", { pa: true, soloVisibili: true, prima: pr });
      var w = W.finestra("IL PAPPONE");
      if (!await W.aspetta(function () { return w.SG_ASTA_GLADIATORI && w.__t && (q(w, ".as-carta") || q(w, ".zb") || q(w, ".as-testa-round")); }, 20000)) { if (W.clicca(w, /Riprendi|Rientra|Continua/)) await W.aspetta(function () { return w.SG_ASTA_GLADIATORI && (q(w, ".as-testa-round") || q(w, ".zb")); }, 15000); }
      await W.dorme(1200); var v = vm(C);
      if (v.sessione !== ses || v.temaId !== "gladiatori") no(dove + ": dopo la ricarica la partita è un'altra (" + v.temaId + ", " + v.fase + ") «" + T(w).slice(0, 140) + "»");
      solo(w, /^(zombie|gladiatori(-frasi)?)$/, dove); return v;   // (zombie: le regole ricordate della prova dicono lo Zombie, il tema lo cambia la spia)
    }
    var v = await ricarica("a metà asta"); if (v.roundIdx !== 1 || JSON.stringify(v.giocatori.map(function (g) { return g.kit.map(function (c) { return c.nome; }); })) !== kit) no("le carte dopo la ricarica non sono le stesse");
    x.push("a metà asta riprende dal round 2 con le stesse carte");
    await finoA(C, chi, ["Giulia"], "racconto"); await W.dorme(500);
    qa(chi.w(), ".zb-nav")[1].click(); await W.dorme(300); qa(chi.w(), ".zb-nav")[1].click(); await W.dorme(500);
    var p = vm(C).racconto.p; v = await ricarica("a metà racconto");
    if (v.fase !== "racconto" || v.racconto.p !== p) no("il racconto non riprende dal passo " + p);
    if (!await W.aspetta(function () { return passo(chi.w()) && passo(chi.w()) === passo(W.finestra("Giulia")); }, 6000)) no("dopo la ricarica i due telefoni sono diversi");
    x.push("a metà racconto riprende dal passo " + p);
    var err = W.erroriTel ? W.erroriTel() : []; if (err.length) no("errori: " + err.slice(0, 3).join(" / "));
    return x.join(" · ");
  } });
})();
