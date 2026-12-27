// PROVE DELL'INGRESSO FACILE E DEL COLORE IN SALETTA (7 dic 2026, chat «🚪 Ingresso facile»).
// Uso: await COPIONE.carica("emoji/gettone.js"); await COPIONE.carica("emoji/ingresso.js"); await COPIONE.prova("gt6")
// ⚠️ (21 dic 2026) gt6-gt9 provano l'ingresso del 7 dic, sostituito da «Come ti chiami?» e dall'ospite (ospite/prove.js, os1-os5):
//    il primo ingresso non crea più il profilo su Firebase e non ha emoji e colori da scegliere. Non valgono più (danno NO).
// gt6:  l'ingresso in un tocco: nome, emoji e colore già scelti a caso (col 🎲), niente password; «▶ Gioca» = dentro; la password
//       la tiene il telefono; ricaricando si entra; se la sessione sparisce si rientra da soli (niente «Bentornato»).
// gt7:  dal link di un amico: l'ingresso dice chi ti aspetta e con «▶ Gioca» si è nella stanza (un tocco).
// gt8:  il nome a caso è già di un altro: se ne prende un altro senza dirlo; un nome scritto a mano già preso: lo si dice.
// gt9:  «🔒 Metti una password» nel profilo (poi si entra con nome e password da un altro telefono); «Esci» senza password avvisa.
// gt10: il colore in saletta in 4 (Linea del tempo): i pallini, uno libero si prende, due sullo stesso colore insieme = vince il
//       primo, chi ricarica lo tiene, il colore arriva anche nella partita; il colore del profilo non cambia.
// gt11: il colore nella Sala: si cambia nella Sala, vale anche nel gioco della Sala, e se la Sala passa al vice resta.
// gt12: sullo stesso telefono e nei duelli non c'è la fila dei colori; a partita cominciata nemmeno.
// gt13: il profilo ricordato: chiudi e riapri, ricarica, link di un amico (mai l'ingresso); «Esci» senza password →
//       «🔑 Rientra come …» (un tocco); «Esci» con la password → «🔑 Entra come …» → Bentornato (basta la password).
// gt14: il promemoria della password: pallino sul «Profilo», «Metti una password» in cima, la riga con trofei e pacchetti.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  function vm(C) { return W.vmDi(C) || {}; }
  var NOME_OK = /^[A-Z][a-zA-Zàèéìòù-]+ [A-Z][a-zàèéìòù]+$/;   // (anche «T-Rex», «Yo-yo»)
  function ing(w) { return w.document.querySelector(".bp-ingresso"); }
  function nomeIng(w) { var i = w.document.querySelector(".bp-ing-nome"); return i ? i.value : ""; }
  function coloreOn(w) { var b = w.document.querySelector(".bp-ing-col.on"); return b ? b.getAttribute("aria-label") : null; }
  function emojiIng(w) { var g = w.document.querySelector(".bp-ing-gettone .gtp"); return g ? g.getAttribute("data-gt") : null; }
  function home(w) { return w.document.querySelector(".tessera"); }
  // la fila dei colori della saletta di un telefono: { mio, presi: { colore: nome }, liberi: n }
  function fila(w) {
    var r = w.document.querySelector(".sl-colori:not([hidden])"); if (!r) return null;
    var o = { mio: null, presi: {}, liberi: 0, n: 0 };
    [].forEach.call(r.querySelectorAll(".sl-col"), function (b) {
      o.n++;
      var a = b.getAttribute("aria-label") || "", col = a.split(":")[0];
      if (b.classList.contains("mio")) o.mio = col;
      else if (b.classList.contains("preso")) o.presi[col] = (a.match(/: di (.*)$/) || [])[1] || "?";
      else o.liberi++;
    });
    return o;
  }
  function pallino(w, colore) { return [].find.call(w.document.querySelectorAll(".sl-colori .sl-col"), function (b) { return (b.getAttribute("aria-label") || "").split(":")[0] === colore; }); }
  // il colore con cui un telefono disegna il gettone di «nome» nella saletta (dal piedistallo: --gt)
  function coloreDi(w, nome) {
    var av = A.avatarDi(w, nome), s = av && (av.querySelector(".gtp:not(.gtp-libero)") || av.querySelector("svg.gettone"));
    if (!s) return null;
    var c = (s.getAttribute("style") || "").replace(/^.*--gt:\s*/, "").replace(/;.*$/, "").trim();
    var x = w.SGGettone.COLORI.filter(function (y) { return y.c === c; })[0];
    return x ? x.n : c;
  }
  function fermaSi() { clearInterval(W.__autoConferma); W.__autoConferma = null; }
  function riprendiSi() { if (W.__autoConferma) return; W.__autoConferma = setInterval(function () { document.querySelectorAll("iframe").forEach(function (fr) { try { var b = fr.contentWindow.document.querySelector(".conferma-sfondo .btn-rosso:not([disabled])"); if (b) b.click(); } catch (e) {} }); }, 100); }

  COPIONE.aggiungi("gt6", { nome: "Ingresso in un tocco: tutto a caso col 🎲, niente password, «▶ Gioca» e si è dentro", fai: async function () {
    var P = await W.apriTel("Nuovo", { x: 0, profilo: false });
    if (!await W.aspetta(function () { return ing(P); }, 8000)) no("senza profilo non si apre l'ingresso («" + T(P).slice(0, 80) + "»)");
    var d = P.document;
    if (d.querySelector(".bp-ingresso input[type=password]")) no("nell'ingresso c'è un campo password");
    var n0 = nomeIng(P), e0 = emojiIng(P), c0 = coloreOn(P);
    if (!NOME_OK.test(n0) || n0.length > 16) no("il nome a caso è strano: «" + n0 + "»");
    if (!e0) no("non c'è il gettone grande con l'emoji");
    if (!c0) no("nessun colore scelto");
    if (d.querySelectorAll(".bp-ing-col").length !== 20) no("i colori non sono 20 (" + d.querySelectorAll(".bp-ing-col").length + ")");
    // i 🎲: il nome, l'emoji, il colore
    var nomi = {}, emo = {}, col = {};
    var dN = d.querySelector(".bp-ing-campo .sl-dado"), dE = [].find.call(d.querySelectorAll(".bp-ing-tasto"), function (b) { return /Emoji/.test(b.textContent); }), dC = d.querySelector(".bp-ing-coldado");
    if (!dN || !dE || !dC) no("manca un 🎲 (nome " + !!dN + ", emoji " + !!dE + ", colore " + !!dC + ")");
    for (var i = 0; i < 6; i++) {
      dN.click(); var n = nomeIng(P); if (!NOME_OK.test(n) || n.length > 16) no("nome a caso strano: «" + n + "»"); nomi[n] = 1;
      dE.click(); emo[emojiIng(P)] = 1;
      dC.click(); col[coloreOn(P)] = 1;
    }
    if (Object.keys(nomi).length < 4 || Object.keys(emo).length < 4 || Object.keys(col).length < 3) no("i 🎲 propongono poco: nomi " + Object.keys(nomi).length + ", emoji " + Object.keys(emo).length + ", colori " + Object.keys(col).length);
    // un colore toccato
    var bViola = [].find.call(d.querySelectorAll(".bp-ing-col"), function (b) { return b.getAttribute("aria-label") === "Viola"; }); bViola.click();
    if (coloreOn(P) !== "Viola") no("toccato Viola, è segnato " + coloreOn(P));
    var nome = nomeIng(P), em = emojiIng(P), tocchi = 0;
    tocchi++; if (!W.clicca(P, /Gioca/, ".bp-gioca")) no("non c'è «▶ Gioca»");
    if (!await W.aspetta(function () { return home(P); }, 8000)) no("toccato «▶ Gioca» non arriva la home («" + T(P).slice(0, 80) + "»)");
    var fp = P.__fp, g = fp && fp.gettone, auto = JSON.parse(P.localStorage.getItem("sg-accesso-auto") || "{}"), pw = Object.keys(auto).map(function (k) { return auto[k]; })[0] || "";
    if (!fp || fp.nome !== nome) no("il profilo non ha il nome scelto (" + (fp && fp.nome) + " invece di " + nome + ")");
    if (!g || g.e !== em || g.c[0] !== "viola") no("il gettone del profilo non è quello scelto: " + JSON.stringify(g));
    if (pw.length < 20) no("la password tenuta dal telefono è corta o non c'è");
    var conto = W.BR.conti[Object.keys(W.BR.conti)[0]];
    if (!conto || conto.pwd !== pw) no("la password del conto non è quella tenuta dal telefono");
    // ricarica: dentro senza domande
    P = await W.ricarica("Nuovo");
    if (!await W.aspetta(function () { return home(P); }, 8000)) no("ricaricando non si entra");
    // la sessione sparisce (es. Firebase la butta): si rientra da soli con la password del telefono, niente «Bentornato»
    await P.SGNube.esci();
    var visto = false;
    P = await W.ricarica("Nuovo", { prima: function (w) { new w.MutationObserver(function () { if (w.document.querySelector(".bp-bentornato, .bp-ingresso")) visto = true; }).observe(w.document, { childList: true, subtree: true }); } });
    if (!await W.aspetta(function () { return home(P); }, 8000)) no("senza sessione non si rientra da soli («" + T(P).slice(0, 80) + "»)");
    if (visto) no("senza sessione si è visto «Bentornato» o l'ingresso");
    if (!P.__fp || P.__fp.nome !== nome) no("rientrato con un altro profilo");
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    return "«" + nome + "» " + em + " viola in " + tocchi + " tocco, password lunga tenuta dal telefono, si rientra da soli; 🎲: " + Object.keys(nomi).slice(0, 4).join(", ");
  } });

  COPIONE.aggiungi("gt7", { nome: "Ingresso dal link di un amico: chi ti aspetta, «▶ Gioca» e si è nella stanza", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0 }), C = await W.apriStanza(P, "Tris");
    var L = await W.apriTel("Luca", { hash: "gioco=tris&stanza=" + C, x: 185, profilo: false });
    if (!await W.aspetta(function () { return ing(L); }, 8000)) no("dal link non si apre l'ingresso («" + T(L).slice(0, 80) + "»)");
    var inv = L.document.querySelector(".bp-invito"); if (!inv || !/Tris/.test(inv.textContent)) no("l'ingresso non dice chi ti aspetta («" + (inv && inv.textContent) + "»)");
    if (vm(C).avvId) no("Luca è entrato nella stanza prima di toccare «Gioca»");
    var nome = nomeIng(L);
    if (!W.clicca(L, /Gioca/, ".bp-gioca")) no("non c'è «▶ Gioca»");
    if (!await W.aspetta(function () { return vm(C).avvId && JSON.stringify(vm(C)).indexOf("\"" + nome + "\"") >= 0; }, 8000)) no("toccato «Gioca», " + nome + " non entra nel Tris («" + T(L).slice(0, 80) + "»)");
    if (!await W.aspetta(function () { return A.avatarDi(P, nome); }, 4000)) no("nella saletta dell'host non c'è " + nome);
    return nome + ": link → «▶ Gioca» (1 tocco) → nel Tris " + C;
  } });

  COPIONE.aggiungi("gt8", { nome: "Ingresso: il nome a caso già preso cambia da solo; quello scritto a mano già preso si dice", fai: async function () {
    var P = await W.apriTel("Nuovo", { x: 0, profilo: false });
    if (!await W.aspetta(function () { return ing(P); }, 8000)) no("non si apre l'ingresso");
    var preso = nomeIng(P); W.contoFinto(preso, "altrui1");
    if (!W.clicca(P, /Gioca/, ".bp-gioca")) no("non c'è «▶ Gioca»");
    if (!await W.aspetta(function () { return home(P); }, 8000)) no("col nome a caso già preso non si entra («" + T(P).slice(0, 100) + "»)");
    if (!P.__fp || P.__fp.nome === preso || !NOME_OK.test(P.__fp.nome)) no("il nome usato è «" + (P.__fp && P.__fp.nome) + "» (quello preso era «" + preso + "»)");
    // a mano: «Gufo Saggio» è già di un altro
    W.contoFinto("Gufo Saggio", "altrui2");
    var Q = await W.apriTel("Altro", { x: 185, profilo: false });
    if (!await W.aspetta(function () { return ing(Q); }, 8000)) no("non si apre l'ingresso (2)");
    var c = Q.document.querySelector(".bp-ing-nome"); c.value = "Gufo Saggio"; c.dispatchEvent(new Q.Event("input", { bubbles: true }));
    W.clicca(Q, /Gioca/, ".bp-gioca");
    var av = await W.aspetta(function () { var x = Q.document.querySelector(".bp-ingresso .bp-avviso"); return x && /già preso/.test(x.textContent) && x.textContent; }, 6000);
    if (!av) no("il nome scritto a mano già preso non si dice («" + T(Q).slice(0, 120) + "»)");
    if (Q.__fp) no("col nome già preso si è creato un profilo");
    return "a caso: «" + preso + "» preso → entrato come «" + P.__fp.nome + "»; a mano: «" + av + "»";
  } });

  COPIONE.aggiungi("gt9", { nome: "Profilo senza password: «🔒 Metti una password», poi si entra da un altro telefono; «Esci» avvisa", fai: async function () {
    var P = await W.apriTel("Nuovo", { x: 0, profilo: false });
    if (!await W.aspetta(function () { return ing(P); }, 8000)) no("non si apre l'ingresso");
    var nome = nomeIng(P); W.clicca(P, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return home(P); }, 8000)) no("non arriva la home");
    // «Esci» senza password: l'avviso, con «Prima metto la password»
    fermaSi();
    try {
      if (!await W.aspetta(function () { return W.clicca(P, /Profilo/, ".menu-sotto button, nav button, button"); }, 4000)) no("non trovo «Profilo»");
      if (!await W.aspetta(function () { return P.document.querySelector(".st-password.da-fare"); }, 4000)) no("nel profilo non c'è «🔒 Metti una password» acceso");
      if (!W.clicca(P, /Esci dal profilo/)) no("non c'è «Esci dal profilo»");
      var box = await W.aspetta(function () { return P.document.querySelector(".conferma-sfondo"); }, 3000);
      if (!box || !/non ha ancora una password/.test(box.textContent) || !/Prima metto la password/.test(box.textContent)) no("«Esci» senza password non avvisa («" + (box && box.textContent) + "»)");
      await W.dorme(800);
      if (!W.clicca(P, /Prima metto la password/)) no("non si tocca «Prima metto la password»");
    } finally { riprendiSi(); }
    var campo = await W.aspetta(function () { return P.document.querySelector(".bp-password input[autocomplete=new-password]"); }, 4000);
    if (!campo) no("non si apre «Metti una password»");
    if (P.document.querySelector(".bp-password input[autocomplete=current-password]:not(.bp-nome-nascosto)") && P.document.querySelector(".bp-password input[autocomplete=current-password]").offsetParent) no("chiede la password di adesso a chi non l'ha mai avuta");
    campo.value = "segreto9"; campo.dispatchEvent(new P.Event("input", { bubbles: true }));
    W.clicca(P, /Salva la password/);
    if (!await W.aspetta(function () { return P.document.querySelector(".st-password:not(.da-fare)"); }, 5000)) no("dopo «Salva» il profilo non dice «Cambia la password» («" + T(P).slice(0, 100) + "»)");
    var auto = JSON.parse(P.localStorage.getItem("sg-accesso-auto") || "{}");
    if (Object.keys(auto).length) no("il telefono tiene ancora la password messa dall'app");
    var k = Object.keys(W.BR.conti).filter(function (x) { return W.BR.conti[x].profilo.nome === nome; })[0];
    if (!k || W.BR.conti[k].pwd !== "segreto9") no("la password del conto non è cambiata");
    // un altro telefono: «🔑 Ho già un profilo», nome e password
    var Q = await W.apriTel("AltroTel", { x: 185, profilo: false });
    if (!await W.aspetta(function () { return ing(Q); }, 8000)) no("non si apre l'ingresso sull'altro telefono");
    if (!W.clicca(Q, /Ho già un profilo/)) no("non c'è «🔑 Ho già un profilo»");
    var cc = await W.aspetta(function () { return Q.document.querySelectorAll(".bp-entra input.link-campo").length >= 2 && Q.document.querySelectorAll(".bp-entra input.link-campo"); }, 4000);
    if (!cc) no("non si apre «Entra col tuo profilo»");
    cc[0].value = nome; cc[1].value = "segreto9";
    W.clicca(Q, /^Entra/);
    if (!await W.aspetta(function () { return home(Q) && Q.__fp && Q.__fp.nome === nome; }, 8000)) no("sull'altro telefono non si entra col nome e la password nuova");
    return nome + ": «Esci» avvisa, «Metti una password» (solo la nuova), poi dentro da un altro telefono";
  } });

  COPIONE.aggiungi("gt10", { nome: "Colore in saletta in 4: pallini, uno libero si prende, due insieme = vince il primo, ricarica, partita", fai: async function () {
    var gt = function (e, c) { return { gettone: { g: 1, e: e, c: [c] } }; };
    var P = await W.apriTel("Paky", { x: 0, profilo: gt("⚡", "oro") }), C = await W.apriStanza(P, "La linea del tempo");
    var G = await W.apriTel("Giulia", { hash: "gioco=timeline&stanza=" + C, x: 185, profilo: gt("🦊", "blu") });
    var L = await W.apriTel("Luca", { hash: "gioco=timeline&stanza=" + C, x: 370, profilo: gt("🐸", "verde") });
    var S = await W.apriTel("Sara", { hash: "gioco=timeline&stanza=" + C, x: 555, profilo: gt("🐼", "rosso") });
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 4; }, 10000)) no("non entrano in 4");
    var tel = { Paky: P, Giulia: G, Luca: L, Sara: S };
    // la fila: 20 pallini, il mio segnato, gli altri 3 presi coi nomi
    if (!await W.aspetta(function () { return Object.keys(tel).every(function (n) { var f = fila(tel[n]); return f && f.n === 20 && Object.keys(f.presi).length === 3; }); }, 6000))
      no("la fila dei colori non è giusta: " + Object.keys(tel).map(function (n) { return n + "=" + JSON.stringify(fila(tel[n])); }).join(" · "));
    if (fila(G).mio !== "Blu" || fila(P).mio !== "Oro") no("i colori di partenza: Giulia " + fila(G).mio + ", Paky " + fila(P).mio);
    if (!pallino(G, "Oro").disabled) no("il colore di Paky si può toccare");
    // Giulia prende il viola: tutti la vedono viola
    pallino(G, "Viola").click();
    if (!await W.aspetta(function () { return Object.keys(tel).every(function (n) { return coloreDi(tel[n], n === "Giulia" ? "Tu" : "Giulia") === "Viola"; }); }, 5000))
      no("Giulia ha toccato il viola ma non tutti la vedono viola: " + Object.keys(tel).map(function (n) { return n + "=" + coloreDi(tel[n], n === "Giulia" ? "Tu" : "Giulia"); }).join(", "));
    if (fila(L).presi.Viola !== "Giulia") no("nella fila di Luca il viola non è di Giulia");
    // Luca e Sara toccano la menta insieme: vince uno solo, l'altro resta col suo e lo legge
    pallino(L, "Menta").click(); pallino(S, "Menta").click();
    await W.dorme(1500);
    var mL = coloreDi(P, "Luca"), mS = coloreDi(P, "Sara");
    if ((mL === "Menta") === (mS === "Menta")) no("menta a tutti e due o a nessuno: Luca " + mL + ", Sara " + mS);
    var vince = mL === "Menta" ? "Luca" : "Sara", perde = vince === "Luca" ? "Sara" : "Luca";
    if (coloreDi(P, perde) !== (perde === "Luca" ? "Verde" : "Rosso")) no(perde + " ha perso la menta ma ha cambiato colore: " + coloreDi(P, perde));
    if (!await W.aspetta(function () { var p = tel[perde].document.querySelector(".pillola, .pillole"); return /l'ha appena preso/.test(T(tel[perde])); }, 4000)) no(perde + " non legge che il colore l'ha preso " + vince);
    // il colore del profilo non cambia
    if (G.__fp.gettone.c[0] !== "blu") no("il colore del profilo di Giulia è cambiato: " + JSON.stringify(G.__fp.gettone));
    // Giulia ricarica: tiene il viola
    G = await W.ricarica("Giulia"); tel.Giulia = G;
    if (!await W.aspetta(function () { return coloreDi(P, "Giulia") === "Viola" && coloreDi(G, "Tu") === "Viola"; }, 8000)) no("Giulia ricarica e non ha più il viola (" + coloreDi(P, "Giulia") + ")");
    // Paky (host) prende il turchese
    pallino(P, "Turchese").click();
    if (!await W.aspetta(function () { return coloreDi(L, "Paky") === "Turchese" && coloreDi(P, "Tu") === "Turchese"; }, 5000)) no("Paky ha toccato il turchese ma non si vede (" + coloreDi(L, "Paky") + ")");
    // la partita: i colori nella foto del gioco
    W.clicca(P, /Comincia|Inizia|Gioca/, ".sl-go");
    if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non parte");
    await W.dorme(800);
    var gio = vm(C).giocatori || [], kDi = function (n) { var x = gio.filter(function (p) { return p.nome === n; })[0]; return x && x.omino && x.omino.k; };
    if (kDi("Giulia") !== "viola" || kDi("Paky") !== "turchese" || kDi(vince) !== "menta") no("nella partita i colori sono " + JSON.stringify(gio.map(function (p) { return p.nome + ":" + (p.omino && p.omino.k); })));
    if (P.document.querySelector(".sl-colori:not([hidden])")) no("a partita cominciata c'è ancora la fila dei colori");
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    return "Giulia viola (anche dopo la ricarica), " + vince + " menta e " + perde + " no (l'ha letto), Paky turchese; nella partita gli stessi colori";
  } });

  COPIONE.aggiungi("gt11", { nome: "Colore nella Sala: si cambia nella Sala, vale nel gioco della Sala e resta se la Sala passa al vice", fai: async function () {
    var r = await A.salaConAmici(["Giulia", "Luca"]), S = r.S, P = r.w.Paky, G = r.w.Giulia, L = r.w.Luca;
    if (!await W.aspetta(function () { var f = fila(G); return f && f.n === 20; }, 6000)) no("nella Sala di Giulia non c'è la fila dei colori («" + T(G).slice(0, 80) + "»)");
    pallino(G, "Pesca").click();
    if (!await W.aspetta(function () { return coloreDi(P, "Giulia") === "Pesca" && coloreDi(L, "Giulia") === "Pesca"; }, 6000)) no("nella Sala Giulia non diventa pesca (" + coloreDi(P, "Giulia") + ", " + coloreDi(L, "Giulia") + ")");
    var m = (vm(S).membri || []).filter(function (x) { return x.nome === "Giulia"; })[0];
    if (!m || !m.omino || m.omino.k !== "pesca") no("nella foto della Sala Giulia non è pesca: " + JSON.stringify(m && m.omino));
    // il gioco della Sala: Giulia è pesca anche lì (e nella sua saletta Luca cambia colore: vale anche nella Sala)
    var C = await A.lanciaDallaSala("Paky", S, "La linea del tempo");
    if (!await W.aspetta(function () { return coloreDi(P, "Giulia") === "Pesca" && coloreDi(L, "Giulia") === "Pesca"; }, 8000)) no("nel gioco della Sala Giulia non è pesca (" + coloreDi(P, "Giulia") + ", " + coloreDi(L, "Giulia") + ")");
    if (!await W.aspetta(function () { return pallino(L, "Menta"); }, 4000)) no("nella saletta del gioco della Sala non c'è la fila dei colori");
    pallino(L, "Menta").click();
    if (!await W.aspetta(function () { return coloreDi(P, "Luca") === "Menta" && coloreDi(G, "Luca") === "Menta"; }, 6000)) no("nel gioco della Sala Luca non diventa menta (" + coloreDi(P, "Luca") + ")");
    if (!await W.aspetta(function () { var x = (vm(S).membri || []).filter(function (y) { return y.nome === "Luca"; })[0]; return x && x.omino && x.omino.k === "menta"; }, 6000)) no("la menta di Luca non arriva nella foto della Sala");
    W.clicca(P, /‹/); await W.dorme(600);   // (si torna nella Sala)
    // il vice: Paky sparisce, la Sala passa a Giulia (o Luca); i colori restano
    A.muore("Paky");
    if (!await W.aspetta(function () { var v = vm(S); return v && v.gen >= 2; }, 60000)) no("la Sala non passa al vice");
    await W.dorme(1500);
    if (coloreDi(L, "Giulia") !== "Pesca" && coloreDi(L, "Tu") !== "Pesca") {
      var vede = coloreDi(L, "Giulia");
      if (vede !== "Pesca") no("dopo il vice Giulia non è più pesca per Luca (" + vede + ")");
    }
    var m2 = (vm(S).membri || []).filter(function (x) { return x.nome === "Giulia"; })[0];
    if (!m2 || !m2.omino || m2.omino.k !== "pesca") no("dopo il vice nella foto della Sala Giulia è " + JSON.stringify(m2 && m2.omino));
    return "Giulia pesca nella Sala; Paky sparisce, la Sala passa al vice (gen " + vm(S).gen + ") e Giulia resta pesca";
  } });

  COPIONE.aggiungi("gt12", { nome: "Niente fila dei colori sullo stesso telefono né a partita cominciata", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0 });
    if (!await W.aspetta(function () { return home(P); }, 6000)) no("la home non arriva");
    var tess = await W.aspetta(function () { return [].find.call(P.document.querySelectorAll(".tessera"), function (t) { return /Tris/.test(t.textContent); }); }, 4000);
    tess.click(); await W.dorme(400);
    W.clicca(P, /stesso telefono|Sullo stesso/i); await W.dorme(600);
    if (P.document.querySelector(".sl-colori:not([hidden])")) no("sullo stesso telefono c'è la fila dei colori");
    return "sullo stesso telefono niente fila dei colori";
  } });
  COPIONE.aggiungi("gt13", { nome: "Profilo ricordato: chiudi e riapri, ricarica, link di un amico; «Esci» e poi «Rientra come…» / «Entra come…»", fai: async function () {
    var gt = function (e, c) { return { gettone: { g: 1, e: e, c: [c] } }; };
    var dentro = function (w, n) { return home(w) && !ing(w) && w.__fp && w.__fp.nome === n; };
    // 1) entrato senza password: chiudi e riapri, ricarica, link di un amico → mai l'ingresso
    var P = await W.apriTel("Tel1", { x: 0, profilo: false });
    if (!await W.aspetta(function () { return ing(P); }, 8000)) no("non si apre l'ingresso");
    var nome = nomeIng(P);
    if (!/Ho già un profilo/.test((P.document.querySelector(".bp-gia-grande") || {}).textContent || "")) no("non c'è il tasto grande «🔑 Ho già un profilo»");
    W.clicca(P, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return dentro(P, nome); }, 8000)) no("toccato «Gioca» non si entra");
    P = await W.chiudiApp("Tel1");
    if (!await W.aspetta(function () { return dentro(P, nome); }, 8000)) no("chiusa e riaperta l'app non si è dentro («" + T(P).slice(0, 80) + "»)");
    P = await W.ricarica("Tel1");
    if (!await W.aspetta(function () { return dentro(P, nome); }, 8000)) no("ricaricando non si è dentro («" + T(P).slice(0, 80) + "»)");
    // 2) «Esci» senza password: l'avviso dice che lo ritrovi qui, poi «🔑 Rientra come …» (un tocco)
    fermaSi();
    try {
      if (!await W.aspetta(function () { return W.clicca(P, /Profilo/, ".menu-sotto button, nav button, button"); }, 4000)) no("non trovo «Profilo»");
      await W.aspetta(function () { return P.document.querySelector(".st-password"); }, 4000);
      if (!W.clicca(P, /Esci dal profilo/)) no("non c'è «Esci dal profilo»");
      var box = await W.aspetta(function () { return P.document.querySelector(".conferma-sfondo"); }, 3000);
      if (!box || !/solo su questo telefono/.test(box.textContent) || box.textContent.indexOf("Rientra come " + nome) < 0) no("l'avviso di «Esci» senza password: «" + (box && box.textContent) + "»");
      await W.dorme(800);
      if (!W.clicca(P, /Esci lo stesso/)) no("non si tocca «Esci lo stesso»");
    } finally { riprendiSi(); }
    if (!await W.aspetta(function () { return ing(P); }, 6000)) no("uscito non si vede l'ingresso");
    var b = P.document.querySelector(".bp-gia-grande");
    if (!b || b.textContent.indexOf("Rientra come " + nome) < 0) no("l'ingresso non propone «Rientra come " + nome + "» («" + (b && b.textContent) + "»)");
    if (!W.clicca(P, /Un altro profilo/, ".bp-ing-link")) no("manca «Un altro profilo»");
    await W.aspetta(function () { return P.document.querySelector(".bp-entra"); }, 3000);
    W.clicca(P, /Non ho un profilo/);
    if (!await W.aspetta(function () { return ing(P); }, 4000)) no("da «Entra» non si torna all'ingresso");
    P.document.querySelector(".bp-gia-grande").click();
    if (!await W.aspetta(function () { return dentro(P, nome); }, 8000)) no("«Rientra come " + nome + "» non fa entrare («" + T(P).slice(0, 80) + "»)");
    if (P.localStorage.getItem("sg-profilo-uscito")) no("rientrato, il telefono ricorda ancora «uscito»");
    // il link di un amico: dritto nella stanza, mai l'ingresso
    var H = await W.apriTel("Host", { x: 185, profilo: gt("⚡", "oro") }), C = await W.apriStanza(H, "Tris");
    P = await W.ricarica("Tel1", { hash: "gioco=tris&stanza=" + C });
    if (!await W.aspetta(function () { return vm(C).avvId && JSON.stringify(vm(C)).indexOf("\"" + nome + "\"") >= 0; }, 8000)) no("dal link di un amico non entra dritto nella stanza («" + T(P).slice(0, 80) + "»)");
    if (ing(P)) no("dal link di un amico rivede l'ingresso");
    // 3) «Esci» col profilo con la password: «🔑 Entra come Bea» → Bentornato col nome, basta la password
    W.contoFinto("Bea", "segreto1");
    var Q = await W.apriTel("Tel2", { x: 370, profilo: false });
    if (!await W.aspetta(function () { return ing(Q); }, 8000)) no("non si apre l'ingresso (2)");
    Q.document.querySelector(".bp-gia-grande").click();
    var cc = await W.aspetta(function () { var x = Q.document.querySelectorAll(".bp-entra input.link-campo"); return x.length >= 2 && x; }, 4000);
    if (!cc) no("«Ho già un profilo» non apre «Entra col tuo profilo»");
    cc[0].value = "Bea"; cc[1].value = "segreto1"; W.clicca(Q, /^Entra/);
    if (!await W.aspetta(function () { return dentro(Q, "Bea"); }, 8000)) no("Bea non entra");
    if (!await W.aspetta(function () { return W.clicca(Q, /Profilo/, ".menu-sotto button, nav button, button"); }, 4000)) no("non trovo «Profilo» (Bea)");
    await W.aspetta(function () { return Q.document.querySelector(".st-password"); }, 4000);
    W.clicca(Q, /Esci dal profilo/);   // (la conferma «Sei sicuro?» la tocca il copione)
    if (!await W.aspetta(function () { return ing(Q); }, 6000)) no("Bea uscita non vede l'ingresso");
    Q = await W.chiudiApp("Tel2");
    if (!await W.aspetta(function () { return ing(Q); }, 8000)) no("riaprendo dopo «Esci» non si vede l'ingresso");
    var bq = Q.document.querySelector(".bp-gia-grande");
    if (!bq || bq.textContent.indexOf("Entra come Bea") < 0) no("l'ingresso non propone «Entra come Bea» («" + (bq && bq.textContent) + "»)");
    bq.click();
    var pw = await W.aspetta(function () { var s = Q.document.querySelector(".bp-bentornato"); return s && /Bentornato, Bea/.test(s.textContent) && s.querySelector("input.bp-pwd"); }, 4000);
    if (!pw) no("«Entra come Bea» non apre «Bentornato, Bea» con la password");
    pw.value = "segreto1"; W.clicca(Q, /^Entra/);
    if (!await W.aspetta(function () { return dentro(Q, "Bea"); }, 8000)) no("Bea non rientra con la password");
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    return nome + ": chiusa, ricaricata e dal link sempre dentro; «Esci» → «Rientra come " + nome + "» (un tocco); Bea: «Esci» → «Entra come Bea» → Bentornato";
  } });

  // gt14: (7 dic 2026, il proprietario: «noi glielo ricordiamo sempre») il promemoria della password: il pallino sul «Profilo» del menu
  //       e «Metti una password» in cima al profilo finché la password non c'è; la riga sopra il menu della home quando arriva un
  //       trofeo o un pacchetto (al massimo una volta al giorno, dopo gli avvisi dei trofei, mai fuori dalla home); con la password
  //       niente pallino né promemoria; la prima volta anche dopo 3 partite.
  // (27 dic 2026) dal 21 dic chi arriva gioca da ospite: il profilo SENZA password non nasce più, ce l'ha solo chi era entrato prima. Lo si rifà qui
  async function comePrima(w, nome) {
    var a = {}; a[String(nome).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")] = "casuale-lunga-1"; w.localStorage.setItem("sg-accesso-auto", JSON.stringify(a));
    await w.SGNube.crea(nome, "casuale-lunga-1", "🙂"); await W.dorme(300); w.localStorage.removeItem("sg-pw-promemoria"); w.localStorage.removeItem("sg-pw-conti");
    w.SGCuore.schermataHome(); await W.dorme(300); if (!w.SGCuore.senzaPassword()) no("il profilo senza password non si riesce a rifare");
  }
  COPIONE.aggiungi("gt14", { nome: "Il promemoria della password: pallino sul Profilo, in cima al profilo, la riga con trofei e pacchetti (una volta al giorno)", fai: async function () {
    var P = await W.apriTel("Pw", { x: 0, profilo: false }), statPrima = W.__statFinte, pk = 0;
    if (!await W.aspetta(function () { return ing(P); }, 8000)) no("non si apre l'ingresso");
    var nome = nomeIng(P); W.clicca(P, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return home(P) && P.document.querySelector(".menu-sotto"); }, 8000)) no("non arriva la home");
    await comePrima(P, nome);
    var C = P.SGCuore, d = function () { return P.document; }, riga = function () { return d().querySelector(".pw-ricorda"); };
    var pall = function () { return d().querySelector(".menu-sotto .ms-io .pallino-pw"); };
    if (!pall()) no("senza password non c'è il pallino sul «Profilo»");
    // il profilo: «Metti una password» in cima
    W.clicca(P, /Profilo/, ".menu-sotto .ms-io");
    if (!await W.aspetta(function () { return d().querySelector(".st-password"); }, 5000)) no("il profilo non si apre");
    var b = d().querySelector(".st-password"), primo = b.parentNode.firstElementChild;
    if (primo !== b || !b.classList.contains("in-cima") || !/Metti una password/.test(b.textContent)) no("«Metti una password» non è in cima al profilo («" + (primo && primo.textContent || "").slice(0, 40) + "»)");
    if (!pall()) no("nel profilo non c'è il pallino sul «Profilo»");
    // niente da perdere: niente riga
    C.schermataHome(); await W.dorme(2800);
    if (riga()) no("la riga del promemoria esce anche senza niente da perdere");
    var conti = JSON.parse(P.localStorage.getItem("sg-pw-conti") || "null");
    if (!conti || conti.t !== 0 || conti.k !== 0) no("i conti di partenza non sono segnati (" + JSON.stringify(conti) + ")");
    // un trofeo nuovo, ma gli avvisi dei trofei sono ancora in giro: si aspetta
    var nT = 2, occupato = true;
    C.trofeiSbloccati = function () { var o = {}; for (var i = 0; i < nT; i++) o["x|" + i] = { gioco: "tris", livello: "bronzo" }; return o; };
    C.avvisiTrofei = function () { return occupato; };
    C.schermataHome(); await W.dorme(3200);
    if (riga()) no("la riga esce mentre ci sono gli avvisi dei trofei");
    occupato = false;
    if (!await W.aspetta(riga, 4000)) no("finiti gli avvisi dei trofei la riga non arriva");
    await W.dorme(600);   // (la riga sale in 0,3 s: si misura da ferma)
    var t = riga().textContent, r = riga().getBoundingClientRect(), m = d().querySelector(".menu-sotto").getBoundingClientRect();
    if (!/Hai 2 trofei: metti una password così non li perdi/.test(t)) no("il testo della riga: «" + t + "»");
    if (!/Mettila ora/.test(t) || !/Dopo/.test(t)) no("mancano «Mettila ora» o «Dopo»: «" + t + "»");
    if (r.bottom > m.top + 1 || r.top < 0 || r.right > P.innerWidth + 1) no("la riga non sta sopra il menu (" + Math.round(r.top) + "-" + Math.round(r.bottom) + ", menu da " + Math.round(m.top) + ")");
    W.clicca(P, /^Dopo$/, ".pw-ricorda button");
    if (!await W.aspetta(function () { return !riga(); }, 2000)) no("«Dopo» non chiude la riga");
    // lo stesso giorno, un altro trofeo: niente
    nT = 3; C.schermataHome(); await W.dorme(3000);
    if (riga()) no("la riga esce due volte nello stesso giorno");
    // il giorno dopo, un trofeo nuovo, ma si è già andati via dalla home: mai fuori dalla home; poi in home sì
    P.localStorage.setItem("sg-pw-giorno", JSON.stringify("2000-1-1")); nT = 4;
    C.schermataHome(); await W.dorme(200); W.clicca(P, /Profilo/, ".menu-sotto .ms-io"); await W.dorme(3200);
    if (riga() || d().querySelector(".pw-ricorda")) no("la riga esce fuori dalla home");
    C.schermataHome();
    if (!await W.aspetta(riga, 4000)) no("il giorno dopo, col trofeo nuovo, la riga non torna");
    if (!/Hai 4 trofei/.test(riga().textContent)) no("il giorno dopo: «" + riga().textContent + "»");
    // un pacchetto della Mini Asta, il giorno dopo ancora
    P.localStorage.setItem("sg-pw-giorno", JSON.stringify("2000-1-2"));
    W.__statFinte = function (n, g) { if (n === "Pw" && g === "astafanta") return { pk: { "2026-27": pk } }; return statPrima ? statPrima(n, g) : null; };
    pk = 1; C.schermataHome();
    if (!await W.aspetta(function () { return riga() && /pacchetto/.test(riga().textContent); }, 4000)) no("col pacchetto nuovo la riga non arriva («" + (riga() ? riga().textContent : "niente") + "»)");
    if (!/Hai un pacchetto di figurine: metti una password così non lo perdi/.test(riga().textContent)) no("il testo del pacchetto: «" + riga().textContent + "»");
    // «Mettila ora» → la password → niente pallino né promemoria
    W.clicca(P, /Mettila ora/, ".pw-ricorda button");
    if (!await W.aspetta(function () { return d().querySelector(".bp-password .bp-pwd[name=new-password]"); }, 4000)) no("«Mettila ora» non apre la password");
    var inp = d().querySelector(".bp-password .bp-pwd[name=new-password]"); inp.value = "segreta99"; inp.dispatchEvent(new P.Event("input", { bubbles: true }));
    W.clicca(P, /Salva la password/, "button");
    if (!await W.aspetta(function () { return home(P) && !d().querySelector(".bp-password"); }, 6000)) no("salvata la password non si torna alla home");
    await W.dorme(300);
    if (pall()) no("con la password c'è ancora il pallino");
    P.localStorage.setItem("sg-pw-giorno", JSON.stringify("2000-1-3")); nT = 6; pk = 3; C.schermataHome(); await W.dorme(3000);
    if (riga()) no("con la password esce ancora la riga");
    W.clicca(P, /Profilo/, ".menu-sotto .ms-io");
    if (!await W.aspetta(function () { return d().querySelector(".st-password"); }, 5000)) no("il profilo non si apre (dopo)");
    if (/Metti una password/.test(d().querySelector(".st-password").textContent) || d().querySelector(".st-password.in-cima")) no("con la password il profilo dice ancora «Metti una password» in cima");
    W.__statFinte = statPrima;
    // la prima volta, senza trofei: dopo 3 partite
    var Q = await W.apriTel("Pw3", { x: 380, profilo: false });
    if (!await W.aspetta(function () { return ing(Q); }, 8000)) no("Pw3: non si apre l'ingresso");
    W.clicca(Q, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return home(Q) && Q.document.querySelector(".menu-sotto"); }, 8000)) no("Pw3: non arriva la home");
    await comePrima(Q, "Lince Vecchia");
    Q.SGCuore.totaliGiocato = function () { return { p: 3, t: 600 }; };
    Q.SGCuore.schermataHome();
    if (!await W.aspetta(function () { return Q.document.querySelector(".pw-ricorda"); }, 4000)) no("dopo 3 partite la prima riga non arriva");
    var tq = Q.document.querySelector(".pw-ricorda").textContent;
    if (!/Hai già giocato 3 partite: metti una password così non perdi il profilo/.test(tq)) no("il testo delle 3 partite: «" + tq + "»");
    var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
    return nome + ": pallino e «Metti una password» in cima; riga dopo gli avvisi dei trofei («Hai 2 trofei…»), una volta al giorno, mai fuori dalla home; «Hai un pacchetto di figurine…»; con la password niente; Pw3: «Hai già giocato 3 partite…»";
  } });
})();
