// 👤 PROVE DELL'OSPITE (21 dic 2026, chat «🖥️ Server per il lancio», dal Cervello: chi arriva da TikTok gioca SUBITO col solo nome).
// Uso: prova.js --carica numeri/prove.js,ospite/prove.js --prova os1,os2,os3,os4,os5
// (numeri/prove.js serve: i telefoni finti mandano i «+1» dei Numeri a W.__NU.invii al posto di Firebase)
// os1: il link dei video (?da=tiktok#trova) su un telefono nuovo: «Come ti chiami?» subito (senza aspettare Firebase), nome a caso
//      nello stile dei personaggi (mai uno di loro né un Bot), niente password né scelta del gettone, misure normali, un solo tasto
//      lampone; «▶ Gioca» → «Come giocate?» della Mini Asta con «🔎 Trova la partita» lampone in cima; niente su Firebase;
//      nei Numeri: nuovo, «da tiktok», muro visto, ospite. Ricaricando si entra da soli, con lo stesso id.
// os2: l'ospite finisce una partita (Scopa col Bot): XP e statistiche sul telefono; nella home l'invito «💾 Salva il profilo» e il
//      pallino sul Profilo; «Salva»: col nome già di un altro lo dice, con un altro nome il profilo nasce coi punti dell'ospite e
//      col suo gettone; l'ospite sparisce; nei Numeri «ospite che salva».
// os3: il link della stanza di un amico aperto da ospite: «Come ti chiami?» con chi ti aspetta, «▶ Gioca» e si è nella stanza.
//      Un secondo ospite con lo stesso nome nella stessa stanza diventa «… 2».
// os4: il Profilo dell'ospite: «Salva il tuo profilo» in cima, cambia nome (il gettone resta), Classifica e Trofei senza errori;
//      «IL PAPPONE» non si può usare come nome da ospite.
// os5: chi ha già il profilo: niente di nuovo (dritto ai giochi, mai «Come ti chiami?»).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  var NOME_OK = /^[A-Z][a-zA-Zàèéìòù-]+ [A-Z][a-zàèéìòù]+$/;
  var PERSONAGGI = ["panda pigro", "volpe golosa", "koala assonnato", "pinguino stonato", "tigre testarda", "gufo brontolone", "lontra scatenata",
    "riccio arruffato", "lama permaloso", "polpo distratto", "ape canterina", "squalo affamato", "orso musone", "rana birichina", "gatto pasciuto",
    "canguro sbadato", "aquila curiosona", "bradipo lento"];
  function come(w) { return w.document.querySelector(".bp-come"); }
  function nomeCome(w) { var i = w.document.querySelector(".bp-come .bp-ing-nome"); return i ? i.value : ""; }
  function home(w) { return w.document.querySelector(".tessera"); }
  function ospite(w) { try { return JSON.parse(w.localStorage.getItem("sg-ospite") || "null"); } catch (e) { return null; } }
  function vis(e) { if (!e || !e.getClientRects().length) return false; var r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && getComputedStyle(e).visibility !== "hidden"; }
  function firebaseScritto(nome) { return (W.BR.log || []).filter(function (x) { return typeof x === "string" && x.indexOf(nome) >= 0 && /^(PROFILO|SCHEDA|GETTONE|PASSWORD)/.test(x); }); }
  function totali(tel) {
    var o = {};
    (W.__NU ? W.__NU.invii : []).forEach(function (x) { if (tel && x.tel !== tel) return; Object.keys(x.lotto).forEach(function (g) { Object.keys(x.lotto[g]).forEach(function (c) { o[c] = (o[c] || 0) + x.lotto[g][c]; }); }); });
    return o;
  }
  async function svuota(w) { await W.dorme(300); try { w.SGNumeri.manda(); } catch (e) {} await W.dorme(700); }
  function attesi(cosa, t, ecc) { if (!W.__NU) no("manca numeri/prove.js in --carica: senza, i Numeri non si contano (non è un difetto dell'app)"); Object.keys(ecc).forEach(function (c) { if ((t[c] || 0) !== ecc[c]) no(cosa + ": «" + c + "» è " + (t[c] || 0) + " invece di " + ecc[c] + " (" + JSON.stringify(t) + ")"); }); }
  function errori(w) {
    w.__erroriOs = w.__erroriOs || [];
    if (!w.__spiaOs) { w.__spiaOs = 1; w.addEventListener("error", function (e) { w.__erroriOs.push(String(e.message)); }); w.addEventListener("unhandledrejection", function (e) { w.__erroriOs.push("promessa: " + String(e.reason && e.reason.message || e.reason)); }); }
    return w.__erroriOs;
  }
  function spiaTavolo() {
    if (W.__prepOs) return;
    W.__prepOs = W.preparaFinestra;
    W.preparaFinestra = function (w, nome, opz) {
      W.__prepOs(w, nome, opz);
      var d = Object.getOwnPropertyDescriptor(w, "SG");
      Object.defineProperty(w, "SG", { configurable: true, get: d.get, set: function (v) {
        d.set(v);
        var reg = v.registra;
        v.registra = function (g) { if (g && !g.__osAv) { g.__osAv = 1; var av = g.avvia; g.avvia = function (t) { w.__tav = t; return av.apply(this, arguments); }; } return reg.apply(this, arguments); };
      } });
    };
  }
  function azzeraNu() { if (W.__NU) { W.__NU.invii = []; W.__NU.giu = false; } }
  function scrivi(w, campo, v) { campo.value = v; campo.dispatchEvent(new w.Event("input", { bubbles: true })); }

  COPIONE.aggiungi("os1", { nome: "Il link dei video su un telefono nuovo: «Come ti chiami?», «▶ Gioca», Trova la partita, Numeri «da tiktok»", fai: async function () {
    azzeraNu();
    var t0 = Date.now();
    var P = await W.apriTel("Tik", { x: 0, profilo: false, cerca: "da=tiktok", hash: "trova" }); errori(P);
    if (!await W.aspetta(function () { return come(P); }, 8000)) no("il link dei video non apre «Come ti chiami?» («" + T(P).slice(0, 100) + "»)");
    var dopo = Date.now() - t0, d = P.document, s = come(P);
    if (!/Come ti chiami/.test(s.textContent)) no("la schermata non chiede «Come ti chiami?»");
    if (s.querySelector("input[type=password]")) no("c'è un campo password");
    if (s.querySelector(".bp-ing-col, .bp-ing-gettone, .bp-ing-tasto")) no("c'è ancora la scelta del gettone o dei colori");
    var n0 = nomeCome(P);
    if (!NOME_OK.test(n0) || n0.length > 16) no("il nome a caso è strano: «" + n0 + "»");
    // il 🎲: nomi nuovi, mai un personaggio né un Bot
    var bot = (P.SGCuore.botTutti ? P.SGCuore.botTutti() : []).map(function (b) { return String(b.nome).toLowerCase(); }), visti = {};
    var dado = s.querySelector(".sl-dado"); if (!dado) no("manca il 🎲 del nome");
    for (var i = 0; i < 40; i++) {
      var n = i ? (dado.click(), nomeCome(P)) : n0; visti[n] = 1;
      if (PERSONAGGI.indexOf(n.toLowerCase()) >= 0) no("il nome a caso è un personaggio di Trova la partita: «" + n + "»");
      if (bot.indexOf(n.toLowerCase()) >= 0) no("il nome a caso è un Bot: «" + n + "»");
      if (!NOME_OK.test(n) || n.length > 16) no("nome a caso strano: «" + n + "»");
    }
    if (Object.keys(visti).length < 30) no("il 🎲 ripete troppo: " + Object.keys(visti).length + " nomi diversi su 40");
    // un solo tasto lampone, misure normali
    var pieni = [].filter.call(d.querySelectorAll(".btn-primario"), vis);
    if (pieni.length !== 1 || !/Gioca/.test(pieni[0].textContent)) no("i tasti pieni sono " + pieni.length + " (" + pieni.map(function (b) { return b.textContent; }).join(", ") + ")");
    var bG = pieni[0], hG = bG.getBoundingClientRect().height, fG = parseFloat(getComputedStyle(bG).fontSize);
    if (hG > 58 || fG > 18) no("«▶ Gioca» è gigante: alto " + Math.round(hG) + ", scritta " + fG + " px");
    var gia = [].find.call(d.querySelectorAll(".bp-ing-link"), function (b) { return /Ho già un profilo/.test(b.textContent) && vis(b); });
    if (!gia) no("manca «Ho già un profilo: entra» piccolo sotto");
    if (parseFloat(getComputedStyle(gia).fontSize) > fG) no("«Ho già un profilo» non è più piccolo di «Gioca»");
    // (v680) la domanda su una riga sola, anche stretta a 360; il codice per il profilo in fondo e più piccolo
    var h1 = s.querySelector(".bp-testa h1"), rH = h1.getBoundingClientRect(), lh = parseFloat(getComputedStyle(h1).lineHeight) || 30;
    if (rH.height > lh * 1.5 || h1.scrollWidth > h1.clientWidth + 1) no("«Come ti chiami?» non sta su una riga: alto " + Math.round(rH.height));
    if (/trasloco/i.test(s.textContent)) no("c'è ancora la parola «trasloco»");
    var cod = s.querySelector(".bp-ing-sotto .bp-trasloco"); if (cod && parseFloat(getComputedStyle(cod).fontSize) >= parseFloat(getComputedStyle(gia).fontSize)) no("il codice per il profilo non è più piccolo di «Ho già un profilo»");
    await W.scatta("Tik", "os1-come-ti-chiami");
    // «▶ Gioca» col nome a caso
    var nome = nomeCome(P);
    bG.click();
    var cg = await W.aspetta(function () { return /Come giocate/.test(T(P)) && P.document.querySelector(".modo-grande"); }, 15000);
    if (!cg) no("dopo «▶ Gioca» non arriva «Come giocate?» della Mini Asta («" + T(P).slice(0, 120) + "»)");
    var primo = P.document.querySelector(".modo-grande");
    if (!/Trova la partita/.test(primo.textContent) || !/primo/.test(primo.className)) no("il primo riquadro non è «🔎 Trova la partita» lampone: «" + primo.className + " | " + primo.textContent.replace(/\s+/g, " ").slice(0, 60) + "»");
    await W.scatta("Tik", "os1-come-giocate");
    var o = ospite(P), io = P.SGCuore.profiloAttivo();
    if (!o || !o.id || o.nome !== nome) no("l'ospite sul telefono non c'è o ha un altro nome: " + JSON.stringify(o));
    if (!io || !io.ospite || io.nome !== nome || io.id !== o.id) no("per l'app non sono l'ospite: " + JSON.stringify(io));
    if (!io.omino || io.omino.g !== 1) no("l'ospite non ha il gettone");
    if (P.__fp) no("si è creato un profilo su Firebase: " + JSON.stringify(P.__fp));
    if (firebaseScritto("Tik").length) no("qualcosa è andato su Firebase: " + firebaseScritto("Tik").join(" | "));
    // i Numeri
    await svuota(P);
    attesi("Numeri", totali("Tik"), { n: 1, "f.da_tiktok": 1, "m.v": 1, "m.o": 1, "m.f": 0, ap: 0 });
    if (P.location.search.indexOf("da=") >= 0) no("«da=tiktok» è rimasto nell'indirizzo");
    // ricaricando: dentro da soli, stesso ospite
    P = await W.ricarica("Tik"); errori(P);
    if (!await W.aspetta(function () { return home(P) || /Come giocate/.test(T(P)); }, 10000)) no("ricaricando non si entra («" + T(P).slice(0, 100) + "»)");
    if (come(P)) no("ricaricando richiede il nome");
    var o2 = ospite(P); if (!o2 || o2.id !== o.id || o2.nome !== nome) no("ricaricando l'ospite è cambiato: " + JSON.stringify(o2));
    await svuota(P);
    attesi("Numeri dopo la ricarica", totali("Tik"), { n: 1, "m.o": 1 });
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    return "«" + n0 + "» in " + dopo + " ms; «▶ Gioca» → Come giocate? con Trova la partita in cima; ospite " + o.id + "; Numeri " + JSON.stringify(totali("Tik"));
  } });

  COPIONE.aggiungi("os2", { nome: "Ospite: partita finita, invito a salvare, profilo salvato coi punti", fai: async function () {
    azzeraNu(); spiaTavolo();
    var P = await W.apriTel("Osp2", { x: 0, profilo: false, hash: "gioco=scopa&modo=bot" }); errori(P);
    if (!await W.aspetta(function () { return come(P); }, 8000)) no("non si apre «Come ti chiami?»");
    var nome = nomeCome(P);
    W.clicca(P, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return P.__tav; }, 15000)) no("la Scopa col Bot non parte («" + T(P).slice(0, 80) + "»)");
    if (P.document.querySelector(".osp-avviso")) no("l'avviso a salvare c'è già prima di giocare");
    await W.dorme(2500);   // (la partita dura un po': gli XP sono 1 al secondo)
    var cl = [{ nome: nome, pos: 1, punti: 11 }, { nome: "Bot", pos: 2, punti: 4, bot: true }];
    P.__tav.risultato(cl); await W.dorme(200); P.__tav.fine(cl);
    await W.dorme(600);
    var o = ospite(P), gs = o && o.giocato && o.giocato.scopa;
    if (!gs || gs.p !== 1 || gs.v !== 1 || gs.rec !== 11) no("le statistiche dell'ospite: " + JSON.stringify(o && o.giocato));
    if (!(o.xpTot > 0)) no("nessun XP all'ospite: " + JSON.stringify(o));
    var xp = o.xpTot;
    // nella home: l'invito e il pallino
    P.SGCuore.tornaHome();
    var riga = await W.aspetta(function () { var r = P.document.querySelector(".osp-avviso"); return r && /Salva il tuo profilo/.test(r.textContent) && r; }, 8000);
    if (!riga) no("nella home non arriva l'invito «Salva il profilo» («" + T(P).slice(0, 100) + "»)");
    if (!P.document.querySelector(".ms-io .osp-segno")) no("niente «!» sul «Profilo»");
    await W.scatta("Osp2", "os2-invito");
    // «Salva»: il nome è già di un altro
    W.contoFinto(nome, "altrui9");
    W.clicca(P, /Salva/, ".osp-av-va");
    var pwd = await W.aspetta(function () { return P.document.querySelector(".bp-salva-ospite input[type=password]"); }, 5000);
    if (!pwd) no("«Salva» non apre la schermata col nome e la password");
    var cn = P.document.querySelector(".bp-salva-ospite input[name=username]");
    if (!cn || cn.value !== nome) no("il nome non è già scritto (" + (cn && cn.value) + ")");
    await W.scatta("Osp2", "os2-salva");
    scrivi(P, pwd, "segreto9");
    W.clicca(P, /Salva il profilo/, ".bp-salva-ospite .btn-primario");
    var av = await W.aspetta(function () { var x = P.document.querySelector(".bp-salva-ospite .bp-avviso"); return x && /già di un altro/.test(x.textContent) && x.textContent; }, 5000);
    if (!av) no("col nome già preso non lo dice («" + T(P).slice(0, 120) + "»)");
    if (P.__fp) no("col nome preso si è creato un profilo");
    var gt = P.SGCuore.mioGettone();
    scrivi(P, cn, "Ospite Salvato");
    W.clicca(P, /Salva il profilo/, ".bp-salva-ospite .btn-primario");
    if (!await W.aspetta(function () { return P.__fp && P.__fp.nome === "Ospite Salvato" && home(P); }, 8000)) no("il profilo non si salva («" + T(P).slice(0, 120) + "»)");
    var fp = P.__fp, da = fp.__daOspite || {};
    if (!fp.giocato || !fp.giocato.scopa || fp.giocato.scopa.v !== 1) no("le statistiche non sono passate nel profilo: " + JSON.stringify(fp.giocato));
    if (fp.xpTot !== xp) no("gli XP non sono passati: " + fp.xpTot + " invece di " + xp);
    if (!fp.gettone || fp.gettone.e !== gt.e || fp.gettone.c[0] !== gt.c[0]) no("il gettone non è passato: " + JSON.stringify(fp.gettone) + " invece di " + JSON.stringify(gt));
    if (ospite(P)) no("l'ospite c'è ancora dopo il salvataggio");
    var io = P.SGCuore.profiloAttivo(); if (!io || io.ospite || !io.cloud) no("dopo il salvataggio non sono il profilo: " + JSON.stringify(io));
    await svuota(P);
    attesi("Numeri", totali("Osp2"), { "m.o": 1, "m.s": 1, "m.f": 1 });
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    return "ospite «" + nome + "» → Scopa vinta (" + xp + " XP) → invito → nome preso detto → «Ospite Salvato» coi punti e il gettone " + gt.e + "; Numeri " + JSON.stringify(totali("Osp2"));
  } });

  COPIONE.aggiungi("os3", { nome: "Il link di un amico aperto da ospite; due ospiti con lo stesso nome", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0 }), C = await W.apriStanza(P, "Tris");
    var L = await W.apriTel("Luca", { hash: "gioco=tris&stanza=" + C, x: 185, profilo: false }); errori(L);
    if (!await W.aspetta(function () { return come(L); }, 8000)) no("dal link non si apre «Come ti chiami?» («" + T(L).slice(0, 80) + "»)");
    var inv = L.document.querySelector(".bp-come .bp-invito"); if (!inv || !/Tris/.test(inv.textContent)) no("non dice chi ti aspetta («" + (inv && inv.textContent) + "»)");
    await W.scatta("Luca", "os3-link");
    if (A.vm(C).avvId) no("Luca è entrato prima di toccare «Gioca»");
    var nome = nomeCome(L);
    W.clicca(L, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return A.avatarDi(P, nome); }, 8000)) no(nome + " non entra nella saletta del Tris («" + T(L).slice(0, 80) + "»)");
    if (firebaseScritto("Luca").length) no("Firebase: " + firebaseScritto("Luca").join(" | "));
    // un altro ospite che si chiama uguale (nella Sala del Tris ci stanno solo 2 giocatori: provo con la Linea del tempo)
    // (un'altra persona apre la stanza: Paky riaprendo tornerebbe nel suo Tris; due ospiti nuovi scrivono lo stesso nome)
    var S = await W.apriTel("Sara", { x: 0 }), C2 = await W.apriStanza(S, "La linea del tempo"), doppio = "Gufo Matto";
    L = await W.apriTel("Nina", { hash: "gioco=timeline&stanza=" + C2, x: 185, profilo: false }); errori(L);
    if (!await W.aspetta(function () { return come(L); }, 8000)) no("Nina: niente «Come ti chiami?»");
    scrivi(L, L.document.querySelector(".bp-come .bp-ing-nome"), doppio); W.clicca(L, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return A.avatarDi(S, doppio); }, 8000)) no(doppio + " non entra nella Linea del tempo (" + T(S).slice(0, 160) + ")");
    var M = await W.apriTel("Marco", { hash: "gioco=timeline&stanza=" + C2, x: 370, profilo: false }); errori(M);
    if (!await W.aspetta(function () { return come(M); }, 8000)) no("Marco: niente «Come ti chiami?»");
    scrivi(M, M.document.querySelector(".bp-come .bp-ing-nome"), doppio);
    W.clicca(M, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return A.avatarDi(S, doppio + " 2"); }, 8000)) no("il secondo «" + doppio + "» non diventa «" + doppio + " 2» (" + T(S).slice(0, 160) + ")");
    await W.scatta("Sara", "os3-due-uguali");
    if (errori(L).length || errori(M).length) no("errori: " + errori(L).concat(errori(M)).join(" | "));
    return nome + ": link → «▶ Gioca» → nel Tris " + C + "; nella Linea del tempo il secondo «" + doppio + "» è «" + doppio + " 2»";
  } });

  COPIONE.aggiungi("os4", { nome: "Il Profilo dell'ospite: salva, cambia nome, Classifica e Trofei", fai: async function () {
    var P = await W.apriTel("Osp4", { x: 0, profilo: false }); errori(P);
    if (!await W.aspetta(function () { return come(P); }, 8000)) no("non si apre «Come ti chiami?»");
    // «IL PAPPONE» non si può
    var campo = P.document.querySelector(".bp-come .bp-ing-nome");
    scrivi(P, campo, "IL PAPPONE"); W.clicca(P, /Gioca/, ".bp-gioca");
    await W.dorme(400);
    if (!come(P) || ospite(P)) no("da ospite ci si può chiamare IL PAPPONE");
    scrivi(P, campo, "Sara"); W.clicca(P, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return home(P); }, 8000)) no("non arriva la home");
    var gt = P.SGCuore.mioGettone();
    if (!await W.aspetta(function () { return W.clicca(P, /Profilo/, ".menu-sotto button"); }, 4000)) no("non trovo «Profilo»");
    var sal = await W.aspetta(function () { return P.document.querySelector(".st-salva-ospite"); }, 4000);
    if (!sal) no("nel Profilo non c'è «Salva il tuo profilo» («" + T(P).slice(0, 120) + "»)");
    if (P.document.querySelector(".st-salva-ospite") !== P.document.querySelector(".contenuto .st-tasto")) no("«Salva il tuo profilo» non è in cima");
    await W.scatta("Osp4", "os4-profilo");
    W.clicca(P, /Cambia il nome/);
    var c2 = await W.aspetta(function () { return P.document.querySelector(".bp-nome-ospite .bp-ing-nome"); }, 4000);
    if (!c2) no("«Cambia il nome» non si apre");
    scrivi(P, c2, "Sara Bella"); W.clicca(P, /Fatto/);
    if (!await W.aspetta(function () { return P.document.querySelector(".st-salva-ospite") && /Sara Bella/.test(T(P)); }, 4000)) no("il nome nuovo non si vede nel Profilo");
    if (ospite(P).nome !== "Sara Bella") no("l'ospite non ha il nome nuovo");
    var gt2 = P.SGCuore.mioGettone(); if (!gt2 || gt2.e !== gt.e) no("cambiando nome il gettone è cambiato: " + JSON.stringify(gt) + " → " + JSON.stringify(gt2));
    // Classifica e Trofei
    if (!W.clicca(P, /Classifica/, ".menu-sotto button")) no("non trovo «Classifica»");
    await W.dorme(1200);
    if (!/profilo/i.test(T(P))) no("la Classifica non dice che serve il profilo («" + T(P).slice(0, 120) + "»)");
    if (!W.clicca(P, /I tuoi trofei/, ".cl-tass")) no("non trovo «I tuoi trofei»");
    await W.dorme(1200);
    if (firebaseScritto("Osp4").length) no("Firebase: " + firebaseScritto("Osp4").join(" | "));
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    return "IL PAPPONE rifiutato; Sara → Sara Bella col gettone " + gt.e + "; Classifica e Trofei senza errori";
  } });

  COPIONE.aggiungi("os5", { nome: "Chi ha il profilo: niente di nuovo", fai: async function () {
    var P = await W.apriTel("Paky", { x: 0 }); errori(P);
    if (!await W.aspetta(function () { return home(P); }, 8000)) no("chi ha il profilo non arriva ai giochi («" + T(P).slice(0, 80) + "»)");
    if (come(P)) no("chi ha il profilo vede «Come ti chiami?»");
    var io = P.SGCuore.profiloAttivo(); if (!io || io.ospite || !io.cloud) no("profilo: " + JSON.stringify(io));
    if (ospite(P)) no("c'è un ospite col profilo");
    var G = await W.apriTel("Giulia", { x: 185, hash: "trova" }); errori(G);
    if (!await W.aspetta(function () { return /Come giocate/.test(T(G)); }, 15000)) no("col profilo il link dei video non arriva a «Come giocate?»");
    if (come(G)) no("col profilo il link dei video chiede il nome");
    if (errori(P).length || errori(G).length) no("errori: " + errori(P).concat(errori(G)).join(" | "));
    return "profilo: dritto ai giochi; link dei video: dritto a «Come giocate?»";
  } });
  // os6 (22 dic 2026) l'ospite nuovo vede l'ordine del proprietario DAL PRIMO ISTANTE (la Mini Asta per prima), e le tessere non si
  //     spostano dopo: l'ospite non legge la scheda del proprietario, vale l'ordine di partenza scritto nel gioco (ORDINE_PARTENZA)
  COPIONE.aggiungi("os6", { nome: "L'ospite nuovo vede subito l'ordine del proprietario, senza tessere che si spostano", fai: async function () {
    var P = await W.apriTel("Osp6", { x: 0, profilo: false }); errori(P);
    if (!await W.aspetta(function () { return come(P); }, 8000)) no("non si apre «Come ti chiami?»");
    var ordini = [], tess = function () { return [].map.call(P.document.querySelectorAll(".home .griglia-giochi .tessera[data-gioco]"), function (t) { return t.getAttribute("data-gioco"); }).join(); };
    var mo = new P.MutationObserver(function () { var o = tess(); if (o && ordini[ordini.length - 1] !== o) ordini.push(o); });
    mo.observe(P.document.body, { childList: true, subtree: true });
    W.clicca(P, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return tess(); }, 8000)) no("non arriva la home");
    await W.dorme(4000); mo.disconnect();
    var primo = (ordini[0] || "").split(",");
    if (primo[0] !== "astafanta") no("la prima tessera è «" + primo[0] + "», non la Mini Asta");
    if (ordini.length !== 1) no("le tessere si spostano: " + ordini.length + " ordini diversi (" + ordini.map(function (o) { return o.split(",").slice(0, 3).join("/"); }).join(" → ") + ")");
    await W.scatta("Osp6", "os6-home-ospite");
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    return "dal primo istante: " + primo.slice(0, 6).join(", ") + "… (un ordine solo in 4 s)";
  } });

  // 👤 os7-os9 (22 dic 2026): l'ospite legge SOLO le due schede (IL PAPPONE e chi fa le facce) per uid, una lettura ciascuna, copia per
  // 6 ore; niente a metà (ordine e Bot dalla copia: valgono dalla prossima apertura). Col lancio spento (w.__lancio = false) per vedere
  // l'ordine. os7 = lettura concessa, os8 = rifiutata (manca la regola), os9 = uid vuoti (nessuna lettura)
  var FACCE_FINTE = { "provaportiere|2026": { p: 7, c: "biondo", t: "rasato", b: "piena", ts: 1 } };
  function schedaFinta(w) {
    return function (uid) {
      if (uid === "uid-sery") return Promise.resolve({ nome: "Sery", fantaAspetto: { "provadifensore|2026": { p: 1, c: "rosso", t: "corti", b: "niente", ts: 1 } } });
      var bot = w.SG && w.SG.bot ? w.SG.bot.tutti().map(function (b, i) { return { id: b.id, nome: i === 0 ? "Zorro" : b.nome, livello: b.livello, frase: b.frase }; }) : [];
      return Promise.resolve({ nome: "IL PAPPONE", ordineGiochi: ["quiz", "ruota", "astafanta"], bot: bot, fantaAspetto: FACCE_FINTE });
    };
  }
  // 📄 (23 dic 2026) il file del sito con le due schede (schede-pub.json): opz.file = quante ore ha (null = il file non c'è).
  // BR.fileLetti = quante volte un telefono l'ha scaricato
  function fileFinto(w, ore) {
    return function () {
      W.BR.fileLetti = (W.BR.fileLetti || 0) + 1;
      if (ore === null) return Promise.resolve(null);
      var leggi = schedaFinta(w);
      return Promise.all([leggi("uid-pap"), leggi("uid-sery")]).then(function (d) {
        return { v: 1, t: Date.now() - ore * 3600 * 1000, u: { p: "uid-pap", s: "uid-sery" }, p: { ordineGiochi: d[0].ordineGiochi, bot: d[0].bot, fantaAspetto: d[0].fantaAspetto }, s: { fantaAspetto: d[1].fantaAspetto } };
      });
    };
  }
  async function apriOspite(nome, x, opz) {
    var P = await W.apriTel(nome, { x: x, profilo: false, prima: function (w) { w.__lancio = false; w.__uidSchede = opz.uid ? { p: "uid-pap", s: "uid-sery" } : { p: "", s: "" }; /* (os9: come con le costanti vuote) */ if (opz.concessa) w.__schedaUid = schedaFinta(w); if (opz.file !== undefined) w.__schedeFile = fileFinto(w, opz.file); } });
    errori(P);
    var ordini = [], tess = function () { return [].map.call(P.document.querySelectorAll(".home .griglia-giochi .tessera[data-gioco]"), function (t) { return t.getAttribute("data-gioco"); }).join(); };
    var mo = new P.MutationObserver(function () { var o = tess(); if (o && ordini[ordini.length - 1] !== o) ordini.push(o); });
    mo.observe(P.document.body, { childList: true, subtree: true }); var o0 = tess(); if (o0) ordini.push(o0);
    if (await W.aspetta(function () { return come(P) || tess(); }, 8000) && come(P)) W.clicca(P, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return tess(); }, 8000)) no(nome + ": non arriva la home");
    await W.dorme(3000); mo.disconnect(); if (!ordini.length) ordini.push(tess());   // (riaperto: la home c'era già prima di guardarla)
    return { w: P, ordini: ordini };
  }
  function lette() { return (W.BR.letteUid || []).slice(); }
  function copia(P, chi) { try { return JSON.parse(P.localStorage.getItem("sg-scheda-pub-" + chi) || "null"); } catch (e) { return null; } }
  COPIONE.aggiungi("os7", { nome: "L'ospite legge le due schede (concessa): ordine, Bot e facce del proprietario, mai a metà", fai: async function () {
    W.BR.letteUid = [];
    var a = await apriOspite("Osp7", 0, { uid: true, concessa: true });
    var l1 = lette();
    if (l1.length !== 2 || l1.indexOf("Osp7:uid-pap") < 0 || l1.indexOf("Osp7:uid-sery") < 0) no("prima apertura: letture " + JSON.stringify(l1) + " (ne aspettavo 2, una per scheda)");
    if (a.ordini.length !== 1) no("prima apertura: le tessere si spostano (" + a.ordini.length + " ordini)");
    if (a.ordini[0].split(",")[0] !== "astafanta") no("prima apertura: l'ordine è cambiato subito (" + a.ordini[0].split(",").slice(0, 3) + "): doveva valere dalla prossima");
    var cp = copia(a.w, "p"), cs = copia(a.w, "s");
    if (!(cp && cp.d && cp.d.fantaAspetto && cs && cs.d && cs.d.fantaAspetto)) no("la copia delle due schede non è sul telefono");
    if (a.w.SG.bot.tutti()[0].nome === "Zorro") no("i Bot sono cambiati nella prima apertura (dovevano valere dalla prossima)");
    // riaperto: dalla copia, subito, senza leggere di nuovo
    var b = await apriOspite("Osp7", 0, { uid: true, concessa: true });
    var l2 = lette();
    if (l2.length !== 2) no("riaprendo entro 6 ore ha letto di nuovo: " + JSON.stringify(l2));
    if (b.ordini.length !== 1 || b.ordini[0].split(",").slice(0, 3).join() !== "quiz,ruota,astafanta") no("riaprendo: ordine " + b.ordini.map(function (o) { return o.split(",").slice(0, 3).join("/"); }).join(" → ") + " (aspettavo quiz/ruota/astafanta dal primo istante)");
    if (b.w.SG.bot.tutti()[0].nome !== "Zorro") no("riaprendo: i Bot del proprietario non ci sono (" + b.w.SG.bot.tutti()[0].nome + ")");
    // le facce: la Mini Asta le prende all'avvio del gioco
    var sch = await b.w.SGCuore.schedaDelProprietario(), ss = await b.w.SGCuore.schedaAiutoFacce();
    if (!(sch && sch.fantaAspetto && sch.fantaAspetto["provaportiere|2026"] && ss && ss.fantaAspetto && ss.fantaAspetto["provadifensore|2026"])) no("la Mini Asta non riceve le facce delle due schede");
    var l3 = lette(); if (l3.length !== 2) no("chiedere le schede ha letto di nuovo: " + JSON.stringify(l3));
    if (errori(b.w).length) no("errori: " + errori(b.w).join(" | "));
    return "1ª apertura: 2 letture, nessun cambio a metà; riaperto: ordine quiz/ruota/astafanta, Bot «Zorro», facce delle due schede, 0 letture in più";
  } });
  COPIONE.aggiungi("os8", { nome: "L'ospite: lettura rifiutata (manca la regola) = tutto come oggi, niente errori, niente raffica", fai: async function () {
    W.BR.letteUid = [];
    var a = await apriOspite("Osp8", 0, { uid: true, concessa: false });
    var l1 = lette();
    if (l1.length !== 2) no("letture " + JSON.stringify(l1) + " (ne aspettavo 2)");
    if (a.ordini.length !== 1 || a.ordini[0].split(",")[0] !== "astafanta") no("ordine: " + a.ordini.map(function (o) { return o.split(",").slice(0, 3).join("/"); }).join(" → "));
    var pil = [].map.call(a.w.document.querySelectorAll(".sg-pillola"), function (p) { return p.textContent.trim(); }).filter(function (t) { return !/Benvenut/.test(t); });
    if (pil.length) no("a schermo: " + pil.join(" | "));
    if (errori(a.w).length) no("errori: " + errori(a.w).join(" | "));
    var sch = await a.w.SGCuore.schedaDelProprietario(); if (sch) no("una scheda c'è lo stesso?");
    var b = await apriOspite("Osp8", 0, { uid: true, concessa: false });
    if (lette().length !== 2) no("riaprendo ha riprovato subito: " + JSON.stringify(lette()));
    if (b.ordini.length !== 1 || b.ordini[0].split(",")[0] !== "astafanta") no("riaprendo: ordine cambiato");
    return "rifiutata: 2 tentativi, poi nessuno fino alle 6 ore; home come oggi, nessun errore né scritta";
  } });
  COPIONE.aggiungi("os9", { nome: "L'ospite con gli uid vuoti: nessuna lettura", fai: async function () {
    W.BR.letteUid = [];
    var a = await apriOspite("Osp9", 0, { uid: false, concessa: true });
    await a.w.SGCuore.schedaDelProprietario(); await a.w.SGCuore.schedaAiutoFacce();
    if (lette().length) no("ha letto: " + JSON.stringify(lette()));
    if (a.ordini.length !== 1 || a.ordini[0].split(",")[0] !== "astafanta") no("ordine cambiato");
    if (errori(a.w).length) no("errori: " + errori(a.w).join(" | "));
    return "uid vuoti: 0 letture, tutto come oggi";
  } });
  COPIONE.aggiungi("os10", { nome: "📄 L'ospite col file del sito: niente letture a Firebase, stesse facce, stesso ordine, stessi Bot", fai: async function () {
    W.BR.letteUid = []; W.BR.fileLetti = 0;
    var a = await apriOspite("Osp10", 0, { uid: true, concessa: true, file: 1 });
    if (lette().length) no("prima apertura: letture a Firebase " + JSON.stringify(lette()) + " (con il file: nessuna)");
    if (W.BR.fileLetti !== 1) no("prima apertura: il file scaricato " + W.BR.fileLetti + " volte (voluto 1)");
    if (a.ordini.length !== 1 || a.ordini[0].split(",")[0] !== "astafanta") no("prima apertura: le tessere si spostano o l'ordine è cambiato subito (" + a.ordini.map(function (o) { return o.split(",").slice(0, 3).join("/"); }).join(" → ") + ")");
    var cp = copia(a.w, "p"), cs = copia(a.w, "s");
    if (!(cp && cp.f === 1 && cp.d && cp.d.fantaAspetto && cs && cs.f === 1 && cs.d && cs.d.fantaAspetto)) no("la copia delle due schede dal file non è sul telefono: " + JSON.stringify(cp).slice(0, 120));
    var b = await apriOspite("Osp10", 0, { uid: true, concessa: true, file: 1 });
    if (lette().length || W.BR.fileLetti !== 1) no("riaprendo: Firebase " + lette().length + ", file " + W.BR.fileLetti + " (voluti 0 e 1: la copia vale 3 ore)");
    if (b.ordini.length !== 1 || b.ordini[0].split(",").slice(0, 3).join() !== "quiz,ruota,astafanta") no("riaprendo: ordine " + b.ordini.map(function (o) { return o.split(",").slice(0, 3).join("/"); }).join(" → "));
    if (b.w.SG.bot.tutti()[0].nome !== "Zorro") no("riaprendo: i Bot del proprietario non ci sono (" + b.w.SG.bot.tutti()[0].nome + ")");
    var sch = await b.w.SGCuore.schedaDelProprietario(), ss = await b.w.SGCuore.schedaAiutoFacce();
    if (!(sch && sch.fantaAspetto && sch.fantaAspetto["provaportiere|2026"] && sch.fantaAspetto["provaportiere|2026"].c === "biondo" && ss && ss.fantaAspetto && ss.fantaAspetto["provadifensore|2026"])) no("la Mini Asta non riceve le facce dal file");
    // dopo 3 ore e mezza: si riscarica il file (non Firebase)
    ["p", "s"].forEach(function (k) { var c = copia(b.w, k); c.t -= 3.5 * 3600 * 1000; b.w.localStorage.setItem("sg-scheda-pub-" + k, JSON.stringify(c)); });
    var c3 = await apriOspite("Osp10", 0, { uid: true, concessa: true, file: 1 });
    if (lette().length || W.BR.fileLetti !== 2) no("dopo 3 ore e mezza: Firebase " + lette().length + ", file " + W.BR.fileLetti + " (voluti 0 e 2)");
    [a.w, b.w, c3.w].forEach(function (w) { if (errori(w).length) no("errori: " + errori(w).join(" | ")); });
    return "con il file: 0 letture a Firebase (prima 2), un file per apertura, copia 3 ore; ordine quiz/ruota/astafanta e Bot «Zorro» dalla seconda apertura come prima, facce giuste";
  } });
  COPIONE.aggiungi("os11", { nome: "📄 Il file vecchio (9 ore: il sito non si è ricostruito) o mancante: l'ospite legge Firebase come prima", fai: async function () {
    var x = [];
    for (var i = 0; i < 2; i++) {
      W.BR.letteUid = []; W.BR.fileLetti = 0;
      var a = await apriOspite("Osp11" + i, 0, { uid: true, concessa: true, file: i ? null : 9 });
      if (lette().length !== 2) no((i ? "file mancante" : "file vecchio") + ": letture a Firebase " + JSON.stringify(lette()) + " (volute 2, come prima)");
      var cp = copia(a.w, "p"); if (!(cp && !cp.f && cp.d && cp.d.fantaAspetto)) no((i ? "file mancante" : "file vecchio") + ": la copia non viene da Firebase");
      if (errori(a.w).length) no("errori: " + errori(a.w).join(" | "));
      x.push((i ? "mancante" : "vecchio") + ": 2 letture, file " + W.BR.fileLetti);
    }
    return x.join(" · ");
  } });
  // os7 (27 dic 2026) L'AVVISO E IL «!»: alla prima apertura niente; dopo una partita, a ogni riapertura l'avviso coi numeri veri sopra le tessere (mai sopra di
  //     loro) e il «!» sul Profilo; ✕ lo toglie fino alla riapertura; le tessere restano a un tocco; un tocco apre «Salva il profilo»; salvato: niente più. Chi ha il profilo: niente
  COPIONE.aggiungi("osav", { nome: "L'avviso al rientro e il «!» sul Profilo", fai: async function () {
    var mis = (W.__pfOpz && W.__pfOpz.misura) || [360, 640], tag = mis.join("x");
    var P = await W.apriTel("Osp7", { x: 0, profilo: false }); errori(P); if (W.misuraTel) W.misuraTel("Osp7", mis[0], mis[1], 0);
    function avv(w) { return w.document.querySelector(".osp-avviso"); } function segno(w) { return w.document.querySelector(".menu-sotto .ms-io .osp-segno"); }
    if (!await W.aspetta(function () { return come(P); }, 8000)) no("non si apre «Come ti chiami?»");
    W.clicca(P, /Gioca/, ".bp-gioca");
    if (!await W.aspetta(function () { return home(P); }, 8000)) no("non arriva la home"); await W.dorme(1800);
    if (avv(P) || segno(P)) no("alla prima apertura c'è già l'avviso o il «!»");
    await W.scatta("Osp7", "avviso-" + tag + "-0-prima-apertura");
    // tre partite finite, un livello e un po' di Speed Coins: l'app si chiude e si riapre
    var o = ospite(P); o.giocato = { astafanta: { p: 2, t: 900, u: Date.now() }, scopa: { p: 1, t: 200, v: 1, u: Date.now() } }; o.level = 3; o.xpTot = 260; o.coins = 1240; P.localStorage.setItem("sg-ospite", JSON.stringify(o));
    P = (await W.chiudiApp("Osp7")) || W.finestra("Osp7"); P = W.finestra("Osp7") || P; if (W.misuraTel) W.misuraTel("Osp7", mis[0], mis[1], 0);
    if (!await W.aspetta(function () { return home(P) && avv(P); }, 15000)) no("al rientro niente avviso («" + T(P).slice(0, 100) + "»)");
    if (mis[0] >= 900) { P.SGCuore.schermataHome(); await W.dorme(300); if (!/questo computer/.test(avv(P).textContent)) no("sul computer dice «telefono»"); }   // (la finestra si è allargata dopo il disegno)
    errori(P); await W.dorme(1500);
    var tx = avv(P).textContent.replace(/\s+/g, " ");
    if (!/Hai 3 partite, il livello 3 e 1\.240 Speed\sCoins solo su questo (telefono|computer)/.test(tx)) no("il testo: «" + tx + "»");
    if (!vis(segno(P))) no("niente «!» sul Profilo");
    var ra = avv(P).getBoundingClientRect(), tt = [].filter.call(P.document.querySelectorAll(".home .tessera"), vis), r0 = tt[0].getBoundingClientRect();
    if (ra.bottom > r0.top) no("l'avviso copre le tessere"); if (ra.height > 76) no("avviso troppo alto: " + Math.round(ra.height)); if (ra.right > P.innerWidth + 1) no("l'avviso esce di lato");
    if (P.document.documentElement.scrollWidth > P.innerWidth + 1) no("la pagina scorre di lato");
    if (r0.top + 60 > P.innerHeight) no("la prima tessera è troppo giù");
    await W.scatta("Osp7", "avviso-" + tag + "-1-rientro");
    // ✕: via finché non si riapre l'app; il «!» resta
    P.document.querySelector(".osp-av-x").click(); if (avv(P)) no("il ✕ non toglie l'avviso");
    W.clicca(P, /Profilo/, ".menu-sotto .ms-io"); await W.dorme(700); if (!segno(P)) no("nel Profilo il «!» sparisce"); P.SGCuore.schermataHome(); await W.dorme(400);
    if (avv(P)) no("chiuso, torna nella stessa apertura"); if (!segno(P)) no("il «!» sparisce col ✕");
    // riaperta: di nuovo, e un tocco apre il salvataggio
    await W.chiudiApp("Osp7"); P = W.finestra("Osp7"); if (W.misuraTel) W.misuraTel("Osp7", mis[0], mis[1], 0);
    if (!await W.aspetta(function () { return home(P) && avv(P); }, 15000)) no("riaperta l'app l'avviso non torna"); errori(P);
    P.document.querySelector(".osp-av-va").click();
    var pwd = await W.aspetta(function () { return P.document.querySelector(".bp-salva-ospite input[type=password]"); }, 5000); if (!pwd) no("il tocco non apre «Salva il profilo»");
    if (!P.document.querySelector(".bp-salva-ospite input[name=username]").value) no("il nome non è già scritto");
    await W.dorme(500); await W.scatta("Osp7", "avviso-" + tag + "-2-salva");
    scrivi(P, pwd, "segreto9"); W.clicca(P, /Salva il profilo/, ".bp-salva-ospite .btn-primario");
    if (!await W.aspetta(function () { return P.__fp && home(P); }, 8000)) no("il profilo non si salva"); await W.dorme(600);
    if (avv(P) || segno(P)) no("salvato il profilo restano l'avviso o il «!»"); await svuota(P); var tn = totali("Osp7"); if (W.__NU && (!tn["m.sa_avviso"] || !tn["m.sd_avviso"])) no("nei Numeri manca «salvato dall'avviso»: " + JSON.stringify(tn));
    await W.scatta("Osp7", "avviso-" + tag + "-3-salvato");
    // chi ha il profilo da sempre
    var G = await W.apriTel("Giulia7", { x: 400 }); if (!await W.aspetta(function () { return home(G); }, 8000)) no("Giulia non arriva alla home"); await W.dorme(1500);
    if (avv(G) || segno(G)) no("chi ha il profilo vede l'avviso o il «!»");
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    return tag + ": prima apertura niente; al rientro «" + tx + "», alto " + Math.round(ra.height) + ", prima tessera a " + Math.round(r0.top) + "; ✕, riapertura, salvataggio, profilo vero ok";
  } });
})();
