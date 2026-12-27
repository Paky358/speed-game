/* =========================================================
   GIOCO — "L'Infiltrato"
   Un telefono solo. Tutti ricevono la STESSA parola, tranne
   l'impostore, che non la sa (con l'aiutino riceve una parola
   SIMILE oppure solo la categoria). Da 4 giocatori può esserci
   anche la SPIA: riceve una parola simile (mare/lago) e, a
   scelta dell'host, sa di essere la spia oppure no.
   Il telefono si passa di mano: ognuno tiene premuto per
   vedere il suo ruolo in segreto. L'app dice chi inizia e il
   giro; si parla a voce, poi si vota in segreto. Lo spoglio
   svela il più votato; l'impostore scoperto ha un'ultima
   possibilità: indovinare la parola. Una o più mani.
   ONLINE (ognuno dal suo telefono, anche nella Sala): ognuno vede
   la sua parola sul suo telefono (tenendo premuto); gli indizi si
   scrivono di nascosto e si svelano tutti insieme al giro dopo
   (1-3 giri), oppure si dicono a voce; poi si discute, si vota in
   segreto sul telefono, lo spoglio, l'ultima possibilità
   dell'impostore e i punti. Chi rientra ritrova la sua parola;
   chi guarda vede la parola e chi è l'impostore (tenendo premuto).
   Le coppie di parole sono in data/impostore-parole.js.
   ========================================================= */
(function () {
  "use strict";

  var CHIAVE_REGOLE = "sg_impostore_regole", CHIAVE_USATE = "sg_impostore_usate";
  // indizi e giri valgono solo online: "scritti" (di nascosto, svelati insieme) o "voce" (come sul telefono solo)
  // voto: "una" (si vota una volta, com'era) o "elim" (🔪 a eliminazione, alla Undercover); nimp: 1 o 2 impostori (2 solo a
  // eliminazione e da 7 giocatori); conosce: i due impostori si conoscono ("si") oppure no
  // (13 dic 2026, il proprietario: «piace molto il fatto che oltre l'impostore ci sia uno che ha una parola simile… è comunque un
  // civile»): di partenza c'è chi ha la parola simile e NON lo sa, e l'infiltrato sa solo il tema. mani: 0 = si gioca mano dopo mano
  // («Un'altra mano» / «🏁 Basta così»); un numero solo dove la partita deve finire da sola. tema: null = «🎲 Tutti i temi»
  var BASE = { aiuto: "categoria", spia: "nonsa", mani: 0, tempo: 0, tema: null, cat: null, indizi: "scritti", giri: 2, voto: "una", nimp: 1, conosce: "si" };
  // 🎭 il nome di chi ha la parola simile (è un cittadino): UN posto solo, lo sceglie il proprietario. Le frasi lo usano così com'è,
  // senza maschile e femminile che dipendono dal nome (es. «Avete scoperto la spia!», mai «Presa la spia!»)
  var SIM = { ico: "🤫", nome: "Sosia", Nome: "Sosia", il: "il Sosia", Il: "Il Sosia", un: "un Sosia" };   // (13 dic 2026, il proprietario: «Sì, allora chiamano il sosia, non lo chiamano la spia»)
  var VERS_REGOLE = 2;   // (13 dic 2026: le regole salvate prima avevano spia "no" e aiuto "simile" di partenza: si rileggono con quelle nuove)
  // online: quanti giocano e i tempi (in secondi) di ogni momento della mano
  var MIN_ON = 3, MAX_ON = 10;
  var T_INDIZIO = 45, T_LEGGI = 10, T_VOTO = 40, T_ULTIMA = 25, T_ESITO = 20, T_LIBERO = 300, T_FUORI = 12, T_BALLO = 15;
  // 📱 chi ha bloccato il telefono (si parla tanto: lo fanno tutti) resta in partita; se finito il tempo manca ancora il suo
  // indizio o il suo voto, lo si aspetta una volta questi secondi in più (26 ott 2026)
  var T_DORME = 50;

  function rnd(n) { return Math.floor(Math.random() * n); }
  function mischia(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function leggi(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function scrivi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function stessoNome(a, b) { return String(a || "").trim().toLowerCase().slice(0, 16) === String(b || "").trim().toLowerCase().slice(0, 16); }

  // ---- le coppie, divise per categoria ----
  function categorie() {
    return (window.SG_IMPOSTORE || []).filter(function (c) { return c && c.coppie; }).map(function (c) {
      var coppie = c.coppie.split("|").map(function (s) { return s.split("/"); })
        .filter(function (p) { return p.length === 2 && p[0].trim() && p[1].trim(); })
        .map(function (p) { return { a: p[0].trim(), b: p[1].trim(), cat: c.id }; });
      return { id: c.id, icona: c.icona || "🏷️", nome: c.nome || c.id, coppie: coppie, spento: !!c.spento };   // (spento: 🌶️ Serata, fuori da «Tutte»)
    }).filter(function (c) { return c.coppie.length; });
  }

  // 🎲 i temi (13 dic 2026): le categorie dei dati riunite in 12 temi grandi (data/impostore-parole.js, SG_IMPOSTORE_TEMI). Un tema con
  // spento (🌶️ Serata piccante) non entra in «Tutti i temi». Se i temi mancano, ogni categoria è un tema
  function temi(cats) {
    var T = window.SG_IMPOSTORE_TEMI, l = [];
    (Array.isArray(T) ? T : cats.map(function (c) { return { id: c.id, icona: c.icona, nome: c.nome, cats: [c.id], spento: c.spento }; })).forEach(function (t) {
      var cc = (t.cats || []).filter(function (id) { return cats.some(function (c) { return c.id === id; }); });
      if (!cc.length) return;
      var n = 0; cats.forEach(function (c) { if (cc.indexOf(c.id) >= 0) n += c.coppie.length; });
      l.push({ id: t.id, icona: t.icona || "🏷️", nome: t.nome || t.id, cats: cc, spento: !!t.spento, n: n });
    });
    return l;
  }
  function temaDi(cats, id) { return id ? temi(cats).filter(function (t) { return t.id === id; })[0] || null : null; }
  // le categorie in gioco: quelle del tema, oppure (🎲 Tutti i temi) tutte tranne le spente. R.cat: le regole di una volta
  function catInGioco(cats, R) {
    var T = temaDi(cats, R.tema);
    if (T) return T.cats;
    if (R.cat && R.cat.length) return R.cat;
    return cats.filter(function (c) { return !c.spento; }).map(function (c) { return c.id; });
  }
  // il foglio dei temi: un tocco sceglie e chiude (il ✕ e il tasto indietro del telefono chiudono)
  function foglioTemi(el, cats, ora, scelto) {
    stile();   // (22 dic 2026: si apre anche da «Prepariamo la partita», prima della prima partita: senza, i temi erano riquadri bianchi)
    var velo, l = temi(cats), tutte = 0;
    l.forEach(function (t) { if (!t.spento) tutte += t.n; });
    function chiudi() { if (velo && velo.parentNode) velo.parentNode.removeChild(velo); }
    function tasto(id, icona, nome, n) {
      return el("button", { class: "im-tm" + ((ora || null) === id ? " si" : "") + (id === "serata" ? " pic" : ""), type: "button", onclick: function () { chiudi(); scelto(id); } }, [
        el("span", { class: "im-tm-i", text: icona }), el("b", { text: nome }), el("small", { text: fmtN(n) + " coppie" })]);
    }
    var g = el("div", { class: "im-tm-g sg-dal-gioco fig-si" }, [tasto(null, "🎲", "Tutti i temi", tutte)].concat(l.map(function (t) { return tasto(t.id, t.icona, t.nome, t.n); })));
    velo = el("div", { class: "pp-velo oro im-tm-velo", onclick: function (e) { if (e.target === velo) chiudi(); } }, [
      el("div", { class: "pp-foglio im-tm-f" }, [
        el("div", { class: "pp-foglio-testa" }, [el("b", { text: "Il tema" }), el("button", { class: "pp-x", type: "button", "aria-label": "Chiudi", text: "✕", onclick: chiudi })]),
        g, el("p", { class: "modulo-nota sg-dal-gioco fig-si", style: "margin:0;text-align:center", text: "🌶️ Serata piccante esce solo se la scegliete." })])]);
    document.body.appendChild(velo);
  }

  // le regole scelte (anche quelle di una volta: "suggerimento" sì/no)
  function regoleDa(imp) {
    var r = {};
    if (imp && imp.v == null && imp.spia === "no" && !imp.modo) { imp = Object.assign({}, imp); delete imp.spia; if (imp.aiuto === "simile") delete imp.aiuto; }   // (le vecchie di partenza)
    for (var k in BASE) r[k] = imp && imp[k] != null ? imp[k] : BASE[k];
    if (imp && imp.aiuto == null && imp.suggerimento === false) r.aiuto = "buio";
    r.mani = +r.mani > 0 ? Math.min(20, Math.round(+r.mani)) : 0;
    if (r.tema != null && typeof r.tema !== "string") r.tema = null;
    r.voto = r.voto === "elim" ? "elim" : "una";
    r.nimp = +r.nimp === 2 ? 2 : 1;
    r.conosce = r.conosce === "no" ? "no" : "si";
    return r;
  }
  // quanti impostori in una mano con n giocatori (2 solo a eliminazione e da 7) e se c'è posto per la spia (da 4; con 2 impostori da 8)
  function quantiImp(R, n) { return R.nimp === 2 && n >= 7 ? 2 : 1; }   // (13 dic 2026: 2 infiltrati da 7 anche col voto una volta, non solo a eliminazione)
  function spiaPossibile(R, n, nImp) { return R.spia !== "no" && n >= (nImp > 1 ? 8 : 4); }

  // ---- suoni (tutti piccoli, col motore audio comune) ----
  function nota(f, dur, dopo, tipo, vol) {
    var c = SG.audioCtx && SG.audioCtx(); if (!c) return;
    try {
      var o = c.createOscillator(), g = c.createGain(), n = c.currentTime + (dopo || 0);
      o.type = tipo || "triangle"; o.frequency.setValueAtTime(f, n);
      g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(vol || 0.1, n + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, n + dur);
      o.connect(g); g.connect(c.destination); o.start(n); o.stop(n + dur + 0.02);
    } catch (e) {}
  }
  function tic(f) { nota(f || 620, 0.06, 0, "square", 0.05); }
  function rullo() { for (var k = 0; k < 14; k++) nota(180 + (k % 2) * 30, 0.05, k * 0.08, "square", 0.04 + k * 0.003); }
  function fanfara(bella) {
    var seq = bella ? [523, 659, 784, 1047] : [440, 392, 349, 262];
    seq.forEach(function (f, k) { nota(f, bella ? 0.22 : 0.3, k * (bella ? 0.12 : 0.2), "triangle", 0.12); });
  }

  // ---- un tasto che ignora i tocchi appena compare (niente turni saltati col doppio tocco) ----
  function tasto(t, testo, classe, fn) {
    var nato = Date.now(), usato = false;
    var b = t.el("button", { class: "btn " + (classe == null ? "btn-primario" : classe), text: testo, onclick: function () {
      if (usato || Date.now() - nato < 450 || b.style.visibility === "hidden") return;
      usato = true; fn(b);
    } });
    b.sveglia = function () { nato = Date.now(); };
    return b;
  }
  function uscita(t) {
    return function () { t.conferma("Uscire dalla partita?", "I punti di questa partita si perdono.", "Esci", t.esci); };
  }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p || 12); } catch (e) {} }

  // ---- le regole di una mano, senza grafica (uguali sul telefono solo e online) ----
  // il segreto di un giocatore: cosa vede tenendo premuto
  function ruoloInfo(o) {   // o: { imp, spia, spiaSa, aiuto, parola, simile, cat (oggetto categoria), due (2 impostori), socio (il nome dell'altro, se vi conoscete) }
    if (o.imp) {
      var x, chi = o.due ? "Sei un infiltrato!" : "Sei l'infiltrato!";
      if (o.aiuto === "simile") x = { su: chi + " La tua parola è simile ma diversa", grande: o.simile, giu: "Gli altri hanno un'altra parola: mimetizzati" };
      else if (o.aiuto === "categoria") x = { su: chi + " Non hai la parola", grande: "🕵️ Infiltrato", giu: "Categoria: " + (o.cat ? o.cat.icona + " " + o.cat.nome : "?") + ". Ascolta e bluffa" };
      else x = { su: chi + " Non hai la parola", grande: "🕵️ Infiltrato", giu: "Ascolta gli altri e bluffa" };
      // con 2 impostori: chi è l'altro (solo se vi conoscete), una riga che resta a vista anche sulla carta piccola
      if (o.due) x.socio = o.socio ? "🤝 L'altro infiltrato è " + o.socio : "👥 C'è un altro infiltrato: non sai chi";
      return x;
    }
    if (o.spia && o.spiaSa) return { su: "Sei " + SIM.il + "! La tua parola è simile a quella degli altri", grande: o.simile, giu: "Mimetizzati e non farti votare" };
    return { su: "La tua parola è", grande: o.spia ? o.simile : o.parola, giu: "Non dirla ad alta voce" };
  }
  // conti dei voti: il più votato DA SOLO viene accusato (col pareggio nessuno). voti[k] = chi ha votato k (indice) o null
  function contaVoti(n, voti) {
    var conte = []; for (var i = 0; i < n; i++) conte.push(0);
    voti.forEach(function (v) { if (v != null && v >= 0 && v < n) conte[v]++; });
    var max = Math.max.apply(null, conte.concat([0])), piu = [];
    conte.forEach(function (c, k) { if (c === max && max > 0) piu.push(k); });
    return { conte: conte, piu: piu, accusato: piu.length === 1 ? piu[0] : -1 };
  }
  // i punti della mano (spia = -1 se non c'è)
  function puntiMano(n, voti, imp, spia, accusato, indovinato) {
    var imps = Array.isArray(imp) ? imp : [imp], p = [];
    for (var k = 0; k < n; k++) {
      var x = 0;
      if (imps.indexOf(k) >= 0) x = accusato !== k ? 3 : (indovinato ? 2 : 0);
      else {
        if (voti[k] != null && imps.indexOf(voti[k]) >= 0) x += 2;
        else if (spia >= 0 && voti[k] === spia) x += 1;
        if (k === spia && accusato !== k) x += 2;
      }
      p.push(x);
    }
    return p;
  }
  function testiEsito(accusato, imp, spia, indovinato) {
    var imps = Array.isArray(imp) ? imp : [imp], due = imps.length > 1, preso = accusato >= 0 && imps.indexOf(accusato) >= 0;
    if (preso && !indovinato) return { titolo: "Infiltrato scoperto!", icona: "✅", sotto: due ? "Ma l'altro infiltrato se la cava" : "E non ha indovinato la parola" };
    if (preso) return { titolo: "Scoperto… ma ha indovinato!", icona: "🎯", sotto: "Si salva all'ultimo" };
    if (spia >= 0 && accusato === spia) return { titolo: "Avete scoperto " + SIM.il + "!", icona: SIM.ico, sotto: due ? "Ma gli infiltrati se la cavano" : "Ma l'infiltrato se la cava" };
    if (accusato >= 0) return { titolo: "Avete accusato un innocente!", icona: "😇", sotto: due ? "Gli infiltrati l'hanno fatta franca" : "L'infiltrato l'ha fatta franca" };
    return { titolo: "Pareggio nei voti!", icona: "🤝", sotto: due ? "Così gli infiltrati si salvano" : "Così l'infiltrato si salva" };
  }
  // le 6 parole dell'ultima possibilità: la giusta, la simile e altre della stessa categoria (se non bastano, da tutte)
  function scelteUltima(cats, cat, parola, simile) {
    var c = cats.filter(function (x) { return x.id === cat; })[0] || cats[0], esche = [];
    c.coppie.forEach(function (p) { if (p.a !== parola && p.b !== parola) esche.push(p.a, p.b); });
    esche = mischia(esche.filter(function (w) { return w !== simile; }));
    if (esche.length < 4) cats.forEach(function (cc) { if (cc !== c) cc.coppie.forEach(function (p) { esche.push(p.a); }); });
    var scelte = [parola, simile];
    esche.forEach(function (w) { if (scelte.length < 6 && scelte.indexOf(w) < 0) scelte.push(w); });
    return mischia(scelte);
  }
  // un indizio non può contenere la propria parola (nemmeno al plurale: pizza → pizze)
  function norma(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  function radice(w) { return w.length >= 4 ? w.replace(/[aeiou]$/, "") : w; }
  function svelaParola(testo, parola) {
    var a = norma(testo), b = norma(parola);
    if (!a || !b) return false;
    if (a.replace(/ /g, "") === b.replace(/ /g, "")) return true;
    var pa = a.split(" ").map(radice), pb = b.split(" ").filter(function (w) { return w.length >= 3; }).map(radice);
    return pb.some(function (w) { return pa.indexOf(w) >= 0; });
  }
  // 🎬 LA RIVELAZIONE (13 dic 2026): «Sara era…», il rullo UGUALE per ogni esito (2 s; a eliminazione dalla seconda uscita della
  // mano 1,2 s), poi il ruolo in grande. Parole che vanno bene per tutti (mai maschile o femminile indovinato dal nome)
  var RULLO = 2000, RULLO_CORTO = 1200, RULLO_CARTA = 1200;
  function scrittaRuolo(r, nImp) {
    return r === "imp" ? (nImp > 1 ? "UN INFILTRATO! 🕵️" : "L'INFILTRATO! 🕵️") : r === "spia" ? SIM.il.toUpperCase() + "! " + SIM.ico : "INNOCENTE 😇";
  }
  function classeRuolo(r) { return r === "imp" ? "r-imp" : r === "spia" ? "r-spia" : "r-cit"; }
  function vibraEsito() { vibra([40, 60, 40]); }
  // le carte di fine mano, una alla volta: chi era l'infiltrato (se non si è già visto), chi aveva la parola simile (con le due
  // parole grandi), altrimenti la parola. o = { imps: [nomi], impVisto, altro (con 2 infiltrati: uno già visto), sim: nome o null,
  // parola, simile, aiuto, cat }. Torna { nodo, ms }: dopo ms è tutto svelato. vivo(): la schermata c'è ancora
  function carteRivela(el, o, vivo) {
    var nodo = el("div", { class: "im-rv" }), passi = [], ms = 150;
    function carta(classe, pre, testo, parole, conRullo) {
      var r = el("div", { class: "r", text: testo }), w = parole ? el("div", { class: "w" }, parole) : null;
      var c = el("div", { class: "im-rv-c " + classe, style: "opacity:0" }, [el("div", { class: "p" + (conRullo ? " im-puntini" : ""), text: pre }), r, w]);
      nodo.appendChild(c);
      var t0 = ms;
      passi.push([t0, function () { c.style.opacity = "1"; if (conRullo) rullo(); }]);
      passi.push([t0 + (conRullo ? RULLO_CARTA : 0), function () { c.querySelector(".p").classList.remove("im-puntini"); r.classList.add("su"); if (w) w.classList.add("su"); if (conRullo) fanfara(true); }]);
      ms = t0 + (conRullo ? RULLO_CARTA : 0) + 500;
    }
    var tu = o.imps.indexOf("Tu") >= 0;   // (online, sul telefono di chi lo era: «L'infiltrato eri TU», mai «era TU»)
    if (!o.impVisto) carta("imp", o.altro ? "E l'altro infiltrato " + (tu ? "eri" : "era") : o.imps.length > 1 ? "Gli infiltrati " + (tu ? "eravate" : "erano") : "L'infiltrato " + (tu ? "eri" : "era"), o.imps.join(" e ").toUpperCase() + " 🕵️", null, true);
    if (o.sim) carta("spia", (o.impVisto ? SIM.Il : "E " + SIM.il) + (o.sim === "Tu" ? " eri" : " era"), o.sim.toUpperCase() + " " + SIM.ico, [el("b", { text: o.parola }), el("i", { text: "↔" }), el("b", { text: o.simile })], true);
    else carta("par", "La parola era", o.parola, o.aiuto === "simile" ? [el("i", { text: "l'infiltrato aveva" }), el("b", { text: o.simile })] : null, false);
    passi.forEach(function (p) { setTimeout(function () { if (!vivo || vivo()) p[1](); }, p[0]); });
    return { nodo: nodo, ms: ms };
  }
  function pulisciIndizio(s) { return String(s || "").replace(/\s+/g, " ").trim().slice(0, 24); }

  // ---- 🔪 A ELIMINAZIONE (alla Undercover): le regole senza grafica, uguali sul telefono solo e online ----
  // (le "chiavi" sono gli indici sul telefono solo e gli id online; ruolo: "imp", "spia" o "cit")
  // chi ha vinto, con chi è ancora dentro: "cit" se gli impostori sono tutti fuori, "imp" se sono almeno quanti gli altri (in 2 con l'impostore dentro)
  function fineElim(vivi, imps) {
    var dentro = vivi.filter(function (k) { return imps.indexOf(k) >= 0; }).length;
    if (!dentro) return "cit";
    return dentro >= vivi.length - dentro ? "imp" : null;
  }
  // cosa succede dopo un voto: chi esce (acc), oppure pareggio (si rifà il giro), oppure ballottaggio tra i pari (al secondo pareggio
  // di fila); se anche il ballottaggio è pari decide la sorte. V = contaVoti; cand = chi si poteva votare; pari = i pareggi di fila prima
  function decidiElim(V, inBallo, pari, cand, caso) {
    if (V.accusato >= 0) return { acc: V.accusato, pari: 0 };
    var pari2 = V.piu.length ? V.piu : cand;
    if (inBallo) return { acc: pari2[(caso || rnd)(pari2.length)], sorte: true, pari: 0 };
    if (pari + 1 >= 2 && pari2.length >= 2) return { acc: -1, ballo: pari2, pari: pari + 1 };
    return { acc: -1, pari: pari + 1 };
  }
  // i punti a fine mano: +2 a ogni cittadino se vincono (anche a chi è uscito); impostore +1 per ogni giro in cui è restato dentro
  // e +3 se vince; la spia +2 se arriva alla fine senza essere eliminata. Torna { chiave: punti }
  function puntiElim(chi, imps, spia, vince, sopr, fuori) {
    var p = {};
    chi.forEach(function (k) {
      if (imps.indexOf(k) >= 0) p[k] = ((sopr && sopr[k]) || 0) + (vince === "imp" ? 3 : 0);
      else if (k === spia) p[k] = fuori.indexOf(k) < 0 ? 2 : 0;
      else p[k] = vince === "cit" ? 2 : 0;
    });
    return p;
  }
  // "Luca era un cittadino 😇" / "Luca era la spia 🎭" / "Luca era l'infiltrato 🕵️" (con 2 impostori: "un infiltrato")
  function fraseRuolo(nome, ruolo, nImp, tu) {
    var r = ruolo === "imp" ? (nImp > 1 ? "un infiltrato 🕵️" : "l'infiltrato 🕵️") : ruolo === "spia" ? SIM.il + " " + SIM.ico : "innocente 😇";
    return (tu ? "Tu eri " : nome + " era ") + r;
  }
  function testiFineElim(vince, nImp, indovinato, chiIndovina) {
    var tanti = nImp > 1;
    if (vince === "cit") return { titolo: "Vincono i cittadini!", icona: "🎉", sotto: tanti ? "Tutti e due gli infiltrati sono fuori" : "L'infiltrato è fuori" };
    if (indovinato) return { titolo: tanti ? "Vincono gli infiltrati!" : "Vince l'infiltrato!", icona: "🎯", sotto: (chiIndovina || "L'infiltrato") + " ha indovinato la parola all'ultimo" };
    return { titolo: tanti ? "Vincono gli infiltrati!" : "Vince l'infiltrato!", icona: "🕵️", sotto: tanti ? "Sono rimasti tanti quanti i cittadini" : "Siete rimasti in due: l'ha fatta franca" };
  }
  // per le prove (.agents/skills/prova-nel-browser/migliora/impostore.js e migliora2/g1-impostore.js): le regole senza grafica
  window.__impostore = { contaVoti: contaVoti, puntiMano: puntiMano, testiEsito: testiEsito, scelteUltima: scelteUltima, svelaParola: svelaParola, pulisciIndizio: pulisciIndizio, ruoloInfo: ruoloInfo,
    fineElim: fineElim, decidiElim: decidiElim, puntiElim: puntiElim, fraseRuolo: fraseRuolo, quantiImp: quantiImp, spiaPossibile: spiaPossibile, regoleDa: regoleDa,
    categorie: categorie, pescaCoppia: pescaCoppia };

  SG.registra({
    id: "impostore",
    nome: "L'Infiltrato",
    ricordaGente: true,   // sullo stesso telefono i nomi dell'ultima volta restano (anche chiudendo l'app)
    icona: "🕵️",
    tema: "oro",   // 🤍 Bianco e oro: tutte le schermate chiare (lo stile sta in fondo al file)
    descrizione: "Il gioco dell'infiltrato: tutti hanno la stessa parola tranne uno, e forse qualcuno ne ha una simile. Scoprite chi bluffa prima che la faccia franca.",
    giocatoriMin: 3,
    giocatoriMax: 10,
    difficolta: 2,
    modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Vi passate il telefono e guardate la parola in segreto", amici: true }],
    postiOnline: MAX_ON,
    // chi arriva a partita cominciata guarda (col segreto, tenendo premuto) ed entra dalla PROSSIMA MANO con 0 punti
    // (22 nov 2026: prima il gioco non lo diceva e nella Sala «👀 Guarda» mandava ancora il join)
    ritardatari: "mano",
    riprende: true,   // se l'host ricarica o riapre l'app, la partita online riprende da dove era (t.ripresa, t.ricorda)
    riserva: true,    // se l'host sparisce del tutto un amico la porta avanti (gioco lungo, a turni, da 3 a 10: non a due né in tempo reale)
    // la riga "📜 Si gioca così" che gli amici leggono in saletta
    riassunto: function (imp) {
      var r = regoleDa(imp), con = r.spia !== "no", elim = r.voto === "elim", T = temaDi(categorie(), r.tema);
      var aiuto = r.aiuto === "buio" ? "🙈 l'infiltrato non sa niente" : (r.aiuto === "simile" && !con) ? "💡 parola simile all'infiltrato" : "🏷️ l'infiltrato sa il tema";
      // a eliminazione si scrive un indizio a testa per ogni giro (i "giri di indizi" non contano)
      return [T ? T.icona + " " + T.nome : "🎲 Tutti i temi", r.indizi === "voce" ? "🗣️ Indizi a voce" : elim ? "✍️ Indizi scritti" : "✍️ " + (r.giri > 1 ? r.giri + " giri di indizi scritti" : "1 giro di indizi scritti"),
        elim ? "🔪 a eliminazione" : null, r.nimp === 2 ? "👥 2 infiltrati da 7 " + (r.conosce === "si" ? "che si conoscono" : "che non si conoscono") : null, aiuto,
        con ? (r.spia === "sa" ? SIM.ico + " " + SIM.il + " sa di esserlo" : SIM.ico + " c'è " + SIM.il + " (non lo sa)") : null, r.mani > 0 ? r.mani + (r.mani > 1 ? " mani" : " mano") : "mano dopo mano"].filter(Boolean).join(" · ");
    },
    regole: [
      "Uno di voi è l'<b>infiltrato</b>: non ha la parola. Tutti gli altri hanno la stessa parola segreta (tranne il Sosia, se c'è). <b>Sullo stesso telefono</b> il telefono passa di mano: ognuno <b>tiene premuto</b> per vederla in segreto.",
      "Prima si sceglie il <b>tema</b> (Cibo, Calcio e sport, Personaggi famosi…) oppure <b>🎲 Tutti i temi</b>. 🌶️ Serata piccante esce solo se la scegliete apposta.",
      "<b>" + SIM.ico + " " + SIM.Il + "</b>: di partenza uno dei cittadini riceve una parola simile a quella degli altri (mare/lago) e <b>non lo sa</b>: crede di avere quella giusta! Nelle «Altre regole» si può fargli sapere che è " + SIM.il + " o toglierlo. C'è da 4 giocatori in su.",
      "Cosa sa l'infiltrato: solo il <b>tema</b> oppure <b>niente</b>. Senza " + SIM.il + ", si può dargli una parola <b>simile</b> alla vostra.",
      "L'app dice <b>chi inizia</b>: a turno ognuno dice a voce UNA parola legata alla sua, senza svelarla. Poi discutete e <b>votate in segreto</b> chi è l'infiltrato.",
      "Lo spoglio svela il più votato: «Sara era…» <b>l'infiltrato</b> oppure <b>innocente</b>. L'infiltrato scoperto ha un'<b>ultima possibilità</b>: se indovina la parola degli altri si salva e prende <b>+2</b>. In 3 giocatori ha <b>due tentativi</b>.",
      "Punti: chi vota l'infiltrato <b>+2</b>, chi vota " + SIM.il + " <b>+1</b>. L'infiltrato prende <b>+3</b> se non è il più votato (basta un pareggio per salvarsi); " + SIM.il + " <b>+2</b> se si salva. A fine mano si scopre chi era " + SIM.il + ", con le due parole.",
      "Si gioca <b>mano dopo mano</b>: i punti si sommano e a fine mano c'è il totale, con 👑 a chi è in testa. «<b>Un'altra mano</b>» riparte con gli stessi giocatori e una parola nuova; «<b>🏁 Basta così</b>» chiude con la classifica e il vincitore.",
      "<b>Online</b>: ognuno vede la sua parola sul suo telefono. Gli <b>indizi</b> si scrivono di nascosto e si svelano <b>tutti insieme</b> (oppure si dicono a voce, se chi ospita sceglie così). Poi si discute e si vota sul telefono. A fine mano la mano dopo parte da sola; chi ospita può chiudere con «🏁 Basta così».",
      "<b>🔪 A eliminazione</b> (se chi ospita lo sceglie): dopo ogni voto il più votato <b>esce</b> e si scopre chi era. Chi resta fa un altro giro di indizi con la <b>stessa parola</b>, finché l'infiltrato è fuori (vincono i cittadini) o restate in 2 con l'infiltrato dentro (vince lui). L'infiltrato scoperto ha l'ultima possibilità: se indovina la parola, vince lui. Pareggio: nessuno esce e si rifà il giro; al secondo pareggio di fila, <b>ballottaggio</b> solo tra i pari. Chi esce non vota più: guarda.",
      "Punti a eliminazione: <b>+2</b> a ogni cittadino se vincono (anche a chi è uscito). L'infiltrato <b>+1</b> per ogni giro in cui resta dentro e <b>+3</b> se vince; " + SIM.il + " <b>+2</b> se arriva alla fine.",
      "<b>👥 Due infiltrati</b> (da 7 giocatori, nelle «Altre regole»): si sceglie se <b>si conoscono</b> (ognuno vede chi è l'altro) o no. Col voto una volta, chi vota uno dei due prende +2. A eliminazione i cittadini vincono quando sono fuori tutti e due; gli infiltrati quando sono tanti quanti i cittadini rimasti. Con 2 infiltrati " + SIM.il + " c'è da 8 giocatori."
    ],

    impostazioni: function (box, dove, aiuti) {
      stile();
      var el = aiuti.el, cats = categorie(), online = aiuti.modo === "online", TEMI = temi(cats);
      var r = regoleDa(Object.assign({}, leggi(CHIAVE_REGOLE) || {}, dove));
      for (var k in r) dove[k] = r[k];
      if (dove.tema && !temaDi(cats, dove.tema)) dove.tema = null;
      dove.cat = null;   // (13 dic 2026: al posto delle 27 categorie una per una, i temi)
      function salva() { scrivi(CHIAVE_REGOLE, { v: VERS_REGOLE, aiuto: dove.aiuto, spia: dove.spia, tempo: dove.tempo, tema: dove.tema, indizi: dove.indizi, giri: dove.giri, voto: dove.voto, nimp: dove.nimp, conosce: dove.conosce }); }

      var CHIP = "padding:9px 12px;min-height:44px;font-size:.95rem";
      // le scelte principali: tre tasti su una riga (icona sopra, scritta sotto), così stanno in alto senza scorrere
      var CHIP3 = "flex-direction:column;justify-content:center;gap:2px;padding:7px 4px;min-height:54px;min-width:0;font-size:.86rem;line-height:1.15;text-align:center";
      var gruppi = {}, forzato = false;
      function riga(titolo, chiave, opzioni, dove2) {   // (dove2: la parte che si apre; se no in alto)
        var su = dove2 || box;
        su.appendChild(el("div", { class: "etichetta", text: titolo }));
        var tre = opzioni.length === 3;
        var g = el("div", { class: "cat-griglia", style: "gap:8px" + (tre ? ";display:grid;grid-template-columns:repeat(3,minmax(0,1fr))" : opzioni.length === 2 ? ";display:grid;grid-template-columns:repeat(2,minmax(0,1fr))" : "") });
        gruppi[chiave] = opzioni.map(function (o) {
          var b = el("button", { class: "cat-chip", style: tre ? CHIP3 : opzioni.length === 2 ? CHIP + ";min-width:0;justify-content:center;padding:9px 6px" : CHIP, onclick: function () {
            if (b.disabled) return;
            dove[chiave] = o.v;
            if (chiave === "spia" && o.v !== "no" && dove.aiuto === "simile") { dove.aiuto = "categoria"; forzato = true; }   // la parola simile ce l'ha un cittadino
            else if (chiave === "spia" && o.v === "no" && forzato) { dove.aiuto = "simile"; forzato = false; }   // tolta, torna com'era
            else if (chiave === "aiuto") forzato = false;
            aggiorna(); salva();
          } }, [ o.i ? el("span", { class: "ci", text: o.i }) : null, el("span", { text: o.t }) ]);
          b._v = o.v; g.appendChild(b); return b;
        });
        su.appendChild(g);
      }
      // 🎲 il tema: in vista, un tasto solo che apre il foglio coi temi (13 dic 2026: prima 27 categorie in fondo, da scorrere)
      box.appendChild(el("div", { class: "etichetta", text: "Il tema" }));
      var temaB = el("button", { class: "cat-chip attiva im-tema-b", type: "button", onclick: function () {
        foglioTemi(el, cats, dove.tema, function (id) { dove.tema = id; aggiorna(); salva(); });
      } }), temaI = el("span", { class: "ci" }), temaN = el("span", { class: "valore" });
      temaB.appendChild(temaI); temaB.appendChild(temaN); temaB.appendChild(el("span", { class: "im-tema-f", text: "Cambia ▾" }));
      box.appendChild(el("div", { class: "im-tema-riga" }, [temaB]));
      riga(SIM.Il, "spia", [
        { v: "nonsa", i: "🤫", t: "Non lo sa" }, { v: "sa", i: "😏", t: "Sa di esserlo" }, { v: "no", i: "🚫", t: "Niente " + SIM.Nome }]);
      riga("Cosa sa l'infiltrato", "aiuto", [
        { v: "categoria", i: "🏷️", t: "Il tema" }, { v: "buio", i: "🙈", t: "Niente" }, { v: "simile", i: "💡", t: "Parola simile" }]);
      var nota = el("p", { class: "modulo-nota im-nota1", style: "margin:6px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" });
      box.appendChild(nota);
      // online: gli indizi scritti di nascosto (svelati tutti insieme) oppure a voce, come sul telefono solo
      if (online) riga("Gli indizi", "indizi", [{ v: "scritti", i: "✍️", t: "Scritti di nascosto" }, { v: "voce", i: "🗣️", t: "A voce" }]);
      riga("Come si vota", "voto", [{ v: "una", i: "🗳️", t: "Una volta" }, { v: "elim", i: "🔪", t: "A eliminazione" }]);
      var nGioc = Array.isArray(aiuti.giocatori) ? aiuti.giocatori.length : 0;

      // il resto sta in una parte che si apre (🧩 con «Prepariamo la partita» è «⚙️ Altre regole» del core: qui niente tasto)
      var altro = el("div", aiuti.prepara ? {} : { hidden: "hidden" }), riassunto = el("span", { class: "imp-altro-r" });
      var apri = el("button", { class: "imp-altro", type: "button", "aria-expanded": "false", onclick: function () {
        var su = altro.hidden; altro.hidden = !su; apri.setAttribute("aria-expanded", su ? "true" : "false");
        freccia.textContent = su ? "▴" : "▾";
      } }), freccia = el("b", { text: "▾" });
      apri.appendChild(el("b", { text: "Altre scelte", style: "flex:none" }));
      apri.appendChild(riassunto);
      apri.appendChild(freccia);
      apri.style.cssText = "display:flex;align-items:center;gap:10px;width:100%;margin-top:12px;padding:12px 14px;border:0;border-radius:14px;" +
        "background:var(--carta);color:inherit;font:inherit;text-align:left;cursor:pointer";
      riassunto.style.cssText = "flex:1;min-width:0;font-size:.85rem;opacity:.75;overflow:hidden;text-overflow:ellipsis;white-space:nowrap";
      if (!aiuti.prepara) box.appendChild(apri);
      box.appendChild(altro);
      // 👥 due infiltrati (da 7), affiancati a «Si conoscono»
      var boxDue = el("div", { style: "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 10px" });
      var colImp = el("div", { style: "min-width:0" }), colCon = el("div", { style: "min-width:0" });
      boxDue.appendChild(colImp); boxDue.appendChild(colCon); altro.appendChild(boxDue);
      riga("Infiltrati da 7", "nimp", [{ v: 1, i: "🕵️", t: "1" }, { v: 2, i: "👥", t: "2" }], colImp);
      riga("Si conoscono", "conosce", [{ v: "si", i: "🤝", t: "Sì" }, { v: "no", i: "🤫", t: "No" }], colCon);
      var boxGiri = el("div");
      if (online) { riga("Giri di indizi", "giri", [{ v: 1, t: "1 giro" }, { v: 2, t: "2 giri" }, { v: 3, t: "3 giri" }], boxGiri); altro.appendChild(boxGiri); }
      riga(online ? "Tempo per discutere" : "Tempo per parlare", "tempo", [{ v: 0, i: "♾️", t: "Libero" }, { v: 60, t: "1 min" }, { v: 120, t: "2 min" }, { v: 180, t: "3 min" }], altro);
      var notaAltre = el("p", { class: "modulo-nota", style: "margin:6px 0 0" });
      altro.appendChild(notaAltre);

      function aggiorna() {
        for (var ch in gruppi) gruppi[ch].forEach(function (b) {
          var off = ch === "aiuto" && b._v === "simile" && dove.spia !== "no";
          b.disabled = off; b.style.opacity = off ? ".4" : "";
          b.className = "cat-chip" + (dove[ch] === b._v ? " attiva" : "");
        });
        var T = temaDi(cats, dove.tema);
        temaI.textContent = T ? T.icona : "🎲"; temaN.textContent = T ? T.nome : "Tutti i temi";
        // UNA riga sola (13 dic 2026: erano 5 righe che spingevano giù le scelte); il resto è nelle regole
        nota.textContent = dove.spia === "nonsa" ? SIM.ico + " C'è " + SIM.il + ": parola simile, non lo sa (da 4)"
          : dove.spia === "sa" ? SIM.ico + " " + SIM.Il + " sa di esserlo (da 4)"
          : dove.aiuto === "simile" ? "💡 L'infiltrato ha una parola simile"
          : dove.aiuto === "buio" ? "🙈 L'infiltrato non sa niente: bluffa" : "🏷️ L'infiltrato sa solo il tema";
        var due = +dove.nimp === 2;
        colCon.style.visibility = due ? "" : "hidden";   // (resta il suo posto: la pagina non salta)
        boxGiri.hidden = !online || dove.indizi === "voce" || dove.voto === "elim";
        notaAltre.textContent = (due ? "👥 2 infiltrati da 7 giocatori (con meno ce n'è uno solo). " : "") + (dove.tempo === 0 && online ? "Libero: si vota quando più di metà tocca «🗳️ Votiamo» (al massimo 5 minuti)." : "");
        notaAltre.hidden = !notaAltre.textContent;
        riassunto.textContent = (due ? "👥 2 infiltrati · " : "") + (online && dove.indizi !== "voce" && dove.voto !== "elim" ? (dove.giri > 1 ? dove.giri + " giri" : "1 giro") + " · " : "") +
          (dove.tempo ? "⏱️ " + Math.round(dove.tempo / 60) + " min" : "⏱️ libero");
      }
      aggiorna();
      // 🧩 chi gioca cambia (sullo stesso telefono, nella schermata nuova): niente da ridisegnare
      if (aiuti.alCambioGiocatori) aiuti.alCambioGiocatori(function (l) { nGioc = l.length; });
    },

    avvia: function (t) {
      stile();   // (le classi di colore servono anche alle schermate sullo stesso telefono)
      var cats = categorie();
      if (!cats.length) return niente(t);
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);   // entrato da un invito (o dalla Sala)
      if (t.impostazioni && t.impostazioni.modo === "online") return host(t);
      var st = {
        R: regoleDa(t.impostazioni),
        cats: cats,
        g: t.giocatori.map(function (nm) { return { nome: nm, punti: 0, voto: null, piu: 0 }; }),
        mano: 0
      };
      nuovaMano(t, st);
    }
  });

  function niente(t) {
    var s = t.schermata({ icona: "🕵️", titolo: "Mancano le parole", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { text: "Le parole del gioco non sono state caricate." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }

  // 👥 (8 dic 2026, il proprietario: cambiando chi ospita tornavano le stesse domande) la memoria delle uscite la scriveva solo chi
  //   tiene la partita: ora ognuno segna quello che vede (anche da ospite), entrando manda le sue ultime VISTE_AMICI (solo le
  //   impronte, poche lettere) e chi tiene la partita pesca prima quello che non ha visto nessuno, poi quello visto solo dagli amici.
  //   L'ospite a fine mano vede le due parole (parola e simile): le segna tutte e due; la coppia è «vista» se lo è una delle due.
  var VISTE_AMICI = 200, AMICI = {}, ULTIMA_VISTA = null;
  function impronta(s) { s = String(s); var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function vistePerJoin() { var u = leggi(CHIAVE_USATE); return Array.isArray(u) ? u.slice(-VISTE_AMICI).map(impronta) : []; }
  function prendiViste(m) { if (m && Array.isArray(m.viste)) m.viste.slice(-VISTE_AMICI).forEach(function (h) { if (typeof h === "string" && h.length <= 8) AMICI[h] = 1; }); }
  function segnaVista(e) {
    if (!e || typeof e.parola !== "string" || !e.parola || e.parola + "|" + e.simile === ULTIMA_VISTA) return; ULTIMA_VISTA = e.parola + "|" + e.simile;
    var u = leggi(CHIAVE_USATE); if (!Array.isArray(u)) u = [];
    [e.parola, e.simile].forEach(function (w) { if (typeof w === "string" && w) { u = u.filter(function (x) { return x !== w; }); u.push(w); } });
    scrivi(CHIAVE_USATE, u.slice(-200));
  }
  // ---- pesca una coppia: dalle categorie scelte, evitando quelle uscite di recente ----
  function pescaCoppia(st) {
    var pool = [];
    // («Tutte» = tutte tranne quelle spente di partenza, come 🌶️ Serata: entrano solo se l'host le sceglie)
    var inGioco = catInGioco(st.cats, st.R);
    st.cats.forEach(function (c) { if (inGioco.indexOf(c.id) >= 0) pool = pool.concat(c.coppie); });
    if (!pool.length) st.cats.forEach(function (c) { if (!c.spento) pool = pool.concat(c.coppie); });
    var usate = leggi(CHIAVE_USATE); if (!Array.isArray(usate)) usate = [];
    var nuove = pool.filter(function (p) { return usate.indexOf(p.a) < 0; });
    var maiViste = nuove.filter(function (p) { return !AMICI[impronta(p.a)] && !AMICI[impronta(p.b)]; });   // (prima quelle che non ha visto nessuno)
    if (maiViste.length) nuove = maiViste;
    var c = (nuove.length ? nuove : pool)[rnd((nuove.length ? nuove : pool).length)];
    usate = usate.filter(function (x) { return x !== c.a; }); usate.push(c.a);
    scrivi(CHIAVE_USATE, usate.slice(-Math.min(200, Math.max(1, pool.length - 5))));   // le ultime ~200 non tornano
    return c;
  }
  function categoria(st, id) { return st.cats.filter(function (c) { return c.id === id; })[0]; }

  function nuovaMano(t, st) {
    st.mano++;
    var n = st.g.length, R = st.R;
    st.g.forEach(function (gg) { gg.voto = null; gg.piu = 0; });
    var c = pescaCoppia(st), giro = Math.random() < 0.5;   // una volta su due le due parole si scambiano
    st.parola = giro ? c.b : c.a; st.simile = giro ? c.a : c.b; st.cat = c.cat;
    st.impostore = rnd(n);
    st.imps = [st.impostore];
    if (quantiImp(R, n) === 2) { var i2; do { i2 = rnd(n); } while (i2 === st.impostore); st.imps.push(i2); }
    st.spia = -1;
    if (spiaPossibile(R, n, st.imps.length)) { do { st.spia = rnd(n); } while (st.imps.indexOf(st.spia) >= 0); }
    // 🔪 a eliminazione: chi è fuori (in ordine), il giro, i pareggi di fila, il ballottaggio e i giri in cui ogni impostore è restato dentro
    st.elim = R.voto === "elim";
    st.fuori = []; st.turno = 1; st.pari = 0; st.ballo = null; st.sopr = {}; st.ricevuti = []; st.giusti = {}; st.ultimoFuori = null;
    st.g.forEach(function () { st.ricevuti.push(0); });
    st.aiuto = (R.aiuto === "simile" && st.spia >= 0) ? "categoria" : R.aiuto;   // con la spia la parola simile è sua
    st.indovinato = false;
    // chi inizia è a caso, ma l'impostore apre di rado (posizione più difficile):
    // se il sorteggio lo pesca, nel 60% dei casi passo la mano a un altro.
    var ini = rnd(n);
    if (ini === st.impostore && Math.random() < 0.6) { do { ini = rnd(n); } while (ini === st.impostore); }
    st.iniziante = ini;
    rivela(t, st, 0);
  }

  // 🎯 il contenuto al centro dello schermo quando c'è posto (22 nov 2026, scelta A del proprietario): prima stava in alto e
  // sui telefoni alti sotto restava mezzo schermo vuoto. Niente si ingrandisce; se non c'è posto parte dall'alto (margini automatici)
  function centro(s) { s.classList.add("im-centro"); return s; }
  function manoDi(m, mani) { return mani > 0 ? m + " di " + mani : String(m); }
  // 👑 chi è in testa (tutti quelli col punteggio più alto, se è sopra zero)
  function inTesta(punti) { var mx = Math.max.apply(null, punti.concat([0])); return punti.map(function (p) { return mx > 0 && p === mx; }); }
  // 🗳️ chi ha votato chi, già nello spoglio (scelta E): «da Luca e Sara» sotto il nome (tu = «te»). Altri = tutti quelli che
  // hanno votato, tranne lui: se l'hanno votato tutti «da tutti», se tutti tranne uno «da tutti tranne Teo» (in tanti
  // l'elenco intero non ci stava: mai tagliato)
  function daChi(nomi, altri) {
    if (!nomi.length) return "";
    var n = altri ? altri.length : 0;
    if (n >= 3 && nomi.length === n) return "da tutti";
    if (n >= 5 && nomi.length === n - 1) return "da tutti tranne " + altri.filter(function (x) { return nomi.indexOf(x) < 0; })[0];
    return "da " + elenco(nomi);
  }
  // 🎭 perché si prendono quei punti, solo quando c'è la spia (scelta G: prima la spia prendeva +4 o +2 senza spiegazione)
  function puntiSpia(indovinato) {
    return "Punti: chi vota l'infiltrato +2 · chi vota " + SIM.il + " +1 · " + SIM.ico + " se si salva +2 · " + (indovinato ? "infiltrato che indovina +2" : "infiltrato salvo +3");
  }
  function puntiSpiaElim() { return "Punti: cittadini che vincono +2 (anche chi è uscito) · " + SIM.ico + " se arriva alla fine +2 · infiltrato +1 a giro, +3 se vince"; }
  // 🎯 in 3 l'impostore ha DUE tentativi all'ultima possibilità (scelta B, regola di The Chameleon: in 3 basta un errore e per lui è troppo dura)
  function proveUltima(n, nImp) { return n === 3 && (nImp || 1) === 1 ? 2 : 1; }

  // ---- passaggio del telefono (con l'uscita e senza tocchi doppi) ----
  function passa(t, nome, quando) {
    var el = t.el;
    var s = t.schermata({ indietro: uscita(t) });
    s._contenuto.style.display = "flex";
    s._contenuto.appendChild(el("div", { class: "passa" }, [
      el("div", { class: "emoji", text: "🤝" }),
      el("p", { class: "tenue", text: "Passa il telefono a" }),
      el("div", { class: "grande", style: "overflow-wrap:anywhere", text: nome })
    ]));
    s._piede.appendChild(tasto(t, "Sono " + nome + " ▶", "btn-primario", quando));
    t.mostra(s);
  }

  // ---- rivelazione segreta, uno alla volta ----
  function rivela(t, st, i) {
    if (i >= st.g.length) return siComincia(t, st);
    if (i === 0) return schermataRuolo(t, st, 0);   // (13 dic 2026: dalla schermata prima, UN tocco e c'è la prima carta)
    passa(t, st.g[i].nome, function () { schermataRuolo(t, st, i); });
  }

  // cosa vede ognuno: stessa forma e stessi colori per tutti, cambia solo il testo
  function ruolo(st, i) {
    var due = st.imps.length > 1, socio = due && st.R.conosce === "si" ? st.g[st.imps[0] === i ? st.imps[1] : st.imps[0]].nome : null;
    return ruoloInfo({ imp: st.imps.indexOf(i) >= 0, spia: i === st.spia, spiaSa: st.R.spia === "sa", aiuto: st.aiuto, parola: st.parola, simile: st.simile, cat: categoria(st, st.cat),
      due: due, socio: socio });
  }

  function schermataRuolo(t, st, i) {
    var el = t.el, info = ruolo(st, i);
    var s = t.schermata({ icona: "🤫", titolo: st.g[i].nome, sotto: "Solo tu puoi guardare", indietro: uscita(t) });
    s._contenuto.style.cssText = "display:flex;flex-direction:column";
    var STRATO = "position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:18px;text-align:center;transition:opacity .12s";
    // 🤍 la carta: il dorso è scuro con un filo d'oro, il fronte (la parola) è avorio con la cornice dorata
    var coperta = el("div", { class: "im-rl-dorso", style: STRATO }, [
      el("div", { class: "im-rl-dito", text: "👆" }),
      el("div", { class: "im-rl-dt", text: "Tieni premuto qui per vedere" }),
      el("div", { class: "im-rl-dn", text: "Quando lasci il dito si nasconde" })
    ]);
    var dentro = el("div", { class: "im-rl-fronte", style: STRATO + ";opacity:0" }, [
      el("div", { class: "im-rl-su", text: info.su }),
      el("div", { class: "im-rl-parola", style: "font-size:" + (info.grande.length > 16 ? "1.9rem" : "2.7rem") + ";overflow-wrap:anywhere", text: info.grande }),
      el("div", { class: "im-rl-giu", text: info.giu }),
      info.socio ? el("div", { class: "im-rl-socio", text: info.socio }) : null
    ]);
    var carta = el("div", { class: "im-rl-carta", style: "position:relative;flex:1;min-height:220px;border-radius:22px;" +
      "-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;cursor:pointer;overflow:hidden" }, [coperta, dentro]);
    s._contenuto.appendChild(carta);

    var ok = tasto(t, "Ho capito, avanti ▶", "btn-primario", function () { rivela(t, st, i + 1); });
    ok.style.visibility = "hidden";   // compare solo dopo aver visto il ruolo
    s._piede.appendChild(ok);

    var premuto = false;
    function vedi(v) { coperta.style.opacity = v ? "0" : "1"; dentro.style.opacity = v ? "1" : "0"; }
    carta.addEventListener("pointerdown", function (e) {
      e.preventDefault(); premuto = true; vedi(true);
      try { carta.setPointerCapture(e.pointerId); } catch (x) {}
    });
    function lascia() {
      if (!premuto) return; premuto = false; vedi(false);
      if (ok.style.visibility === "hidden") { ok.style.visibility = "visible"; ok.sveglia(); }
    }
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (ev) { carta.addEventListener(ev, lascia); });
    carta.addEventListener("contextmenu", function (e) { e.preventDefault(); });   // niente menu col dito premuto a lungo
    t.mostra(s);
  }

  // ---- si parla: chi inizia, il giro e (se scelto) il tempo ----
  function siComincia(t, st) {
    var el = t.el, n = st.g.length, R = st.R, elim = st.elim;
    var sotto = elim ? (st.turno > 1 ? "Stessa parola" : "Tutti hanno visto la parola") : "Mano " + manoDi(st.mano, R.mani) + " · tutti hanno visto la parola";
    if (elim) sotto += " · mano " + manoDi(st.mano, R.mani);
    var s = t.schermata({ icona: elim ? "🔪" : "🎬", titolo: elim ? "Giro " + st.turno : "Si comincia!", indietro: uscita(t), sotto: sotto });
    centro(s);
    var nImp = st.imps.length;
    var ruoli = "🕵️ " + nImp + (nImp > 1 ? " infiltrati" : " infiltrato") + (st.spia >= 0 ? " · " + SIM.ico + " " + SIM.un + (R.spia === "nonsa" ? " (non\u00a0lo\u00a0sa!)" : "") : "");
    // il giro dei turni, partendo da chi inizia (a eliminazione: solo chi è dentro, e a ogni giro parte il seguente)
    var giroIdx = [];
    for (var k = 0; k < n; k++) { var ix = (st.iniziante + k) % n; if (!elim || !fuoriL(st, ix)) giroIdx.push(ix); }
    if (elim && giroIdx.length) { var sh = (st.turno - 1) % giroIdx.length; giroIdx = giroIdx.slice(sh).concat(giroIdx.slice(0, sh)); }
    s._contenuto.appendChild(el("div", { style: "text-align:center" }, [
      el("div", { class: "modulo-nota", style: "margin:0 0 10px;font-weight:700", text: "In gioco: " + ruoli }),
      el("p", { class: "modulo-nota", style: "margin:0", text: "Inizia" }),
      el("div", { class: "im-inizia-l", style: "font-size:2.4rem;overflow-wrap:anywhere", text: st.g[giroIdx[0]].nome })
    ]));
    var giro = el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px 0" });
    giroIdx.forEach(function (ix, k) {
      giro.appendChild(el("span", { class: "im-pill" + (k === 0 ? " primo" : ""), style: "padding:5px 10px;border-radius:999px;font-size:.9rem;font-weight:700;max-width:46%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap", text: (k + 1) + ". " + st.g[ix].nome }));
    });
    s._contenuto.appendChild(giro);
    if (elim && st.fuori.length) s._contenuto.appendChild(el("p", { class: "modulo-nota", style: "text-align:center;margin:0 0 10px;font-weight:700",
      text: "🚪 Fuori: " + st.fuori.map(function (f) { return st.g[f.i].nome + " " + iconaRuolo(f.ruolo); }).join(", ") }));
    s._contenuto.appendChild(el("p", { class: "modulo-nota", style: "text-align:center;margin:0 0 12px",
      text: elim ? "A turno dite a voce UNA parola nuova legata alla vostra, senza svelarla. Poi discutete: chi esce?" : "A turno dite a voce UNA parola legata alla vostra, senza svelarla. Poi discutete: chi bluffa?" }));
    if (R.tempo > 0) s._contenuto.appendChild(orologio(t, R.tempo));
    s._piede.appendChild(tasto(t, "Andiamo a votare ▶", "btn-primario", function () { if (elim) votaE(t, st); else vota(t, st, 0); }));
    t.mostra(s);
  }

  // il tempo per parlare: parte quando lo toccate, si aggiorna solo la scritta
  function orologio(t, sec) {
    var el = t.el, fine = 0, timer = null, ultimo = -1;
    function mmss(x) { return Math.floor(x / 60) + ":" + ("0" + (x % 60)).slice(-2); }
    var b = el("button", { class: "btn im-orol", style: "font-size:1.4rem;font-weight:900;font-variant-numeric:tabular-nums", text: "⏱️ Avvia il tempo · " + mmss(sec) });
    b.addEventListener("click", function () {
      if (timer) return;
      fine = Date.now() + sec * 1000; tic(880);
      timer = setInterval(passo, 250); passo();
    });
    function passo() {
      if (!document.body.contains(b)) { clearInterval(timer); return; }
      var resta = Math.max(0, Math.ceil((fine - Date.now()) / 1000));
      b.textContent = resta > 0 ? "⏱️ " + mmss(resta) : "⏰ Tempo scaduto: si vota!";
      if (resta === ultimo) return;   // la scritta cambia solo quando cambia il secondo
      ultimo = resta;
      if (resta > 0 && resta <= 5) tic(700);
      if (resta === 0) { clearInterval(timer); b.classList.add("scaduto"); fanfara(false); }
    }
    return b;
  }

  // ---- votazione: ognuno indica in segreto chi crede sia l'impostore ----
  function vota(t, st, i) {
    if (i >= st.g.length) return spoglio(t, st);
    passa(t, st.g[i].nome, function () { schermataVoto(t, st, i); });
  }

  function schermataVoto(t, st, i) {
    var el = t.el, n = st.g.length;
    var s = centro(t.schermata({ icona: "🗳️", titolo: st.g[i].nome + ", chi accusi?", sotto: "Vota in segreto: chi è l'infiltrato?", indietro: uscita(t) }));
    var g = el("div", { style: "display:grid;gap:8px;grid-template-columns:" + (n - 1 > 5 ? "1fr 1fr" : "1fr") });
    st.g.forEach(function (gg, k) {
      if (k === i) return;
      g.appendChild(tasto(t, gg.nome, "", function () { st.g[i].voto = k; vota(t, st, i + 1); }));
    });
    [].forEach.call(g.children, function (b) { b.style.cssText = "font-size:1.1rem;padding:12px 10px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block"; });
    s._contenuto.appendChild(g);
    t.mostra(s); stringiNomi(g.children, 13);
  }

  // conti dei voti: il più votato DA SOLO viene accusato (col pareggio nessuno)
  function conta(st) { return contaVoti(st.g.length, st.g.map(function (gg) { return gg.voto; })); }

  // ---- lo spoglio: i voti escono uno alla volta, poi il verdetto ----
  function spoglio(t, st) {
    var el = t.el, n = st.g.length, V = conta(st);
    st.V = V;
    var s = centro(t.schermata({ icona: "📮", titolo: "Lo spoglio", sotto: "Quanti voti ha preso ognuno, e da chi", indietro: uscita(t) }));
    var griglia = el("div", { style: "display:grid;gap:6px;grid-template-columns:" + (n > 6 ? "1fr 1fr" : "1fr") });
    var bolle = st.g.map(function (gg, k) {
      var bolla = el("span", { class: "im-bolla", style: "min-width:34px", text: "·" });
      var da = el("small", { class: "im-da", text: daChi(st.g.filter(function (x) { return x.voto === k; }).map(function (x) { return x.nome; }),
        st.g.filter(function (x, j) { return j !== k && x.voto != null; }).map(function (x) { return x.nome; })) });
      var riga = el("div", { class: "im-sp-r", style: "padding:7px 10px" }, [
        el("div", { class: "im-sp-n" }, [el("span", { style: "font-weight:700;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap", text: gg.nome }), da]), bolla ]);
      griglia.appendChild(riga);
      return { bolla: bolla, riga: riga, da: da };
    });
    s._contenuto.appendChild(griglia);
    var verdetto = el("div", { style: "text-align:center;margin-top:14px;opacity:0;transform:scale(.9);transition:opacity .3s, transform .3s" });
    var esito1 = el("div", { class: "modulo-nota", style: "margin:0;font-weight:700" });
    var esito2 = el("div", { class: "im-v2l v2", style: "line-height:1.2;margin-top:4px;opacity:0;transform:translateY(8px);transition:opacity .35s, transform .35s" });
    verdetto.className = "im-verdetto posto";
    verdetto.appendChild(esito1); verdetto.appendChild(esito2);
    s._contenuto.appendChild(verdetto);
    var avanti = tasto(t, "Avanti ▶", "btn-primario", function () {
      if (V.accusato >= 0 && st.imps.indexOf(V.accusato) >= 0) ultimaPossibilita(t, st, V.accusato); else esito(t, st);
    });
    avanti.style.visibility = "hidden";
    s._piede.appendChild(avanti);
    t.mostra(s);

    var passi = 0;
    function dopo(ms, fn) { setTimeout(function () { if (document.body.contains(s)) fn(); }, ms); }
    st.g.forEach(function (gg, k) {
      dopo(450 + k * 330, function () {
        bolle[k].da.classList.add("su");
        bolle[k].bolla.textContent = V.conte[k]; bolle[k].bolla.style.transform = "scale(1.35)";
        setTimeout(function () { bolle[k].bolla.style.transform = ""; }, 200);
        tic(500 + V.conte[k] * 90);
      });
      passi = 450 + k * 330;
    });
    dopo(passi + 500, function () {
      V.piu.forEach(function (k) { bolle[k].riga.classList.add("piu"); });
      var rA = V.accusato < 0 ? null : st.imps.indexOf(V.accusato) >= 0 ? "imp" : V.accusato === st.spia ? "spia" : "cit";
      if (!rA) {
        esito1.textContent = V.piu.length ? "Pareggio nei voti!" : "Nessun voto";
        esito2.textContent = "🤝 Nessuno viene accusato";
      } else {
        esito1.textContent = st.g[V.accusato].nome + " era"; esito1.className = "v1 grande im-puntini";
        esito2.textContent = ""; esito2.classList.add(classeRuolo(rA));   // (il ruolo si scrive solo quando si svela)
      }
      verdetto.style.opacity = "1"; verdetto.style.transform = "none";
      rullo();
      dopo(rA ? RULLO : 1400, function () {
        esito1.classList.remove("im-puntini");
        if (rA) esito2.textContent = scrittaRuolo(rA, st.imps.length);
        esito2.style.opacity = "1"; esito2.style.transform = "none"; esito2.classList.add("su");
        fanfara(rA === "imp" || rA === "spia");
        if (rA) vibraEsito();   // la rivelazione: un momento che conta
        avanti.style.visibility = "visible"; avanti.sveglia();
      });
    });
  }

  // ---- ultima possibilità: l'impostore scoperto prova a indovinare la parola (a eliminazione: chi è appena uscito) ----
  function ultimaPossibilita(t, st, chi) {
    var el = t.el, elim = st.elim;
    if (chi == null) chi = st.impostore;
    var nome = st.g[chi].nome;
    var prove = proveUltima(st.g.length, st.imps.length), due = prove > 1;
    var s = centro(t.schermata({ icona: "🎯", titolo: elim ? fraseRuolo(nome, "imp", st.imps.length) : "Ultima possibilità!",
      sotto: elim ? "Ultima possibilità: " + nome + ", indovina la parola degli altri" : nome + ", indovina la parola degli altri", indietro: uscita(t) }));
    var scelte = scelteUltima(st.cats, st.cat, st.parola, st.simile);
    s._contenuto.appendChild(el("p", { class: "modulo-nota", style: "text-align:center",
      text: (due ? "Hai 2 tentativi! " : "") + (elim ? (st.imps.length > 1 ? "Se indovini, vincete tu e l'altro infiltrato. Gli altri: niente aiutini!" : "Se indovini, vinci tu. Gli altri: niente aiutini!")
        : "Se indovini ti salvi e prendi 2 punti. Gli altri: niente aiutini!") }));
    var g = el("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:8px" });
    var esito1 = el("div", { style: "text-align:center;font-size:1.4rem;font-weight:900;margin-top:14px;min-height:2em" });
    var avanti = tasto(t, "Vedi il risultato ▶", "btn-primario", function () { if (elim) dopoUltimaE(t, st, chi); else esito(t, st); });
    avanti.style.visibility = "hidden";
    var scelto = false, sbagliate = 0;
    var bottoni = scelte.map(function (w) {
      var b = tasto(t, w, "im-scl", function () {
        if (scelto || b._no) return;
        // 🎯 in 3, il primo sbaglio non chiude: la parola sbagliata diventa rossa e si sceglie di nuovo (la giusta resta nascosta)
        if (w !== st.parola && sbagliate + 1 < prove) {
          sbagliate++; b._no = true; b.classList.add("sbagliata");
          esito1.textContent = "❌ Sbagliato! Hai ancora un tentativo";
          vibra(25); tic(300);
          return;
        }
        scelto = true;
        st.indovinato = w === st.parola;
        // a eliminazione, se resta dentro un altro impostore la parola NON si svela (la saprebbe anche lui)
        var svela = !elim || st.indovinato || !!fineElim(viviL(st), st.imps);
        bottoni.forEach(function (x) {
          x.disabled = !x._no;   // (le sbagliate di prima restano rosse a vista)
          if (x._w === st.parola && svela) { x.classList.add("giusta"); x.disabled = false; }
        });
        if (!st.indovinato) { b.classList.add("sbagliata"); b.disabled = false; }
        esito1.textContent = st.indovinato ? (elim ? (st.imps.length > 1 ? "🎯 Indovinata! Vincono gli infiltrati!" : "🎯 Indovinata! Vince l'infiltrato!") : "🎯 Indovinata! Si salva!") : (sbagliate ? "❌ Sbagliato di nuovo!" : "❌ Sbagliato!") + (svela ? " La parola era " + st.parola : " La parola resta segreta");
        fanfara(st.indovinato);
        avanti.style.visibility = "visible"; avanti.sveglia();
      });
      b._w = w;
      b.style.cssText = "font-size:1rem;padding:12px 8px;min-width:0;overflow-wrap:anywhere;line-height:1.15";
      g.appendChild(b); return b;
    });
    s._contenuto.appendChild(g);
    s._contenuto.appendChild(esito1);
    s._piede.appendChild(avanti);
    t.mostra(s);
  }

  // ---- statistiche per i trofei: conta SOLO chi ha il profilo attivo sul telefono ----
  function salvaTrofei(st, salvo) {
    var prof = window.SGNube && SGNube.disponibile() && SGNube.profilo();
    if (!prof) return;
    var io = -1;
    st.g.forEach(function (gg, k) { if (io < 0 && stessoNome(gg.nome, prof.nome)) io = k; });
    if (io < 0) return;
    contaTrofei({ io: io, impostore: st.impostore, imps: st.imps, spia: st.spia, voti: st.g.map(function (gg) { return gg.voto; }), conte: st.V.conte, accusato: st.V.accusato,
      aiuto: st.aiuto, iniziante: st.iniziante, ultima: st.mano === 1, salvo: salvo }, st);
  }
  // i contatori di una mano per il giocatore "io" (indice). mem tiene la serie tra le mani (il cloud può arrivare in ritardo)
  function contaTrofei(d, mem) {
    if (!(window.SGNube && SGNube.disponibile() && SGNube.profilo())) return;
    if (mem.serie == null) mem.serie = (SGNube.statGioco("impostore") || {}).serieSmascheratiOra || 0;
    var serie = mem.serie, io = d.io;
    var c = {}, conParola = d.aiuto === "simile", buio = d.aiuto === "buio";
    if (d.ultima) c.partite = 1;   // la partita conta una volta sola (dal 13 dic 2026 alla PRIMA mano: si gioca finché si vuole)
    var imps = d.imps || [d.impostore];
    if (imps.indexOf(io) >= 0) {
      if (conParola) c.impostoreConAiuto = 1;
      if (d.salvo) {
        c.vinteImpostore = 1;
        if (conParola) c.vinteImpAiutoOn = 1; else if (buio) c.vinteImpAiutoOff = 1;
        if (d.conte[io] === 0) { c.vinteImp0Voti = 1; if (buio) c.vinteImpPerfette = 1; }   // nessuno ti ha votato
        if (d.iniziante === io) c.vinteImpApertura = 1;                                      // e aprivi pure il giro
      }
    } else {
      if (d.voti[io] != null && imps.indexOf(d.voti[io]) >= 0) { c.smascherati = 1; if (conParola) c.smascheratiControAiuto = 1; serie++; }
      else serie = 0;
      if (d.accusato === io && io !== d.spia) c.innocenteAccusato = 1;   // il più votato, ma innocente
    }
    mem.serie = serie;
    var incrs = []; for (var k in c) incrs.push([k, c[k]]);
    SGNube.salvaProgressi(null, "impostore", incrs, [["serieSmascheratiMax", serie]], [["serieSmascheratiOra", serie]]);
  }

  // ---- esito della mano + punti ----
  function esito(t, st) {
    var el = t.el, V = st.V, R = st.R, n = st.g.length;
    var accImp = V.accusato >= 0 && st.imps.indexOf(V.accusato) >= 0, salvo = !accImp || st.indovinato;
    var pm = puntiMano(n, st.g.map(function (gg) { return gg.voto; }), st.imps, st.spia, V.accusato, st.indovinato);
    st.g.forEach(function (gg, k) { gg.piu = pm[k]; gg.punti += pm[k]; });
    salvaTrofei(st, salvo);

    var te = testiEsito(V.accusato, st.imps, st.spia, st.indovinato);
    var s = centro(t.schermata({ icona: te.icona, titolo: te.titolo, sotto: te.sotto + " · mano " + manoDi(st.mano, R.mani), indietro: uscita(t) }));
    function vivo() { return document.body.contains(s); }
    // 🎬 le carte: chi era l'infiltrato (se non l'avete già scoperto), chi aveva la parola simile, poi i punti
    var visti = accImp ? [V.accusato] : [], altri = st.imps.filter(function (i) { return visti.indexOf(i) < 0; });
    var cr = carteRivela(el, { imps: altri.map(function (i) { return st.g[i].nome; }), impVisto: !altri.length, altro: visti.length > 0,
      sim: st.spia >= 0 && V.accusato !== st.spia ? st.g[st.spia].nome : null, parola: st.parola, simile: st.simile, aiuto: st.aiuto }, vivo);
    if (st.spia >= 0 && V.accusato === st.spia) cr.nodo.insertBefore(el("p", { class: "im-punti", style: "margin:0", text: SIM.ico + " " + st.g[st.spia].nome + " aveva «" + st.simile + "»" }), cr.nodo.firstChild);
    s._contenuto.appendChild(cr.nodo);
    var dopoV = el("div", { class: "im-dopo giu", style: "display:flex;flex-direction:column;gap:6px;margin-top:8px" });
    if (st.spia >= 0) dopoV.appendChild(el("p", { class: "im-punti", text: puntiSpia(accImp && st.indovinato) }));
    dopoV.appendChild(tabellaPunti(el, st, n, function (gg, k) {
      var voto = gg.voto == null ? "" : "→\u00a0" + st.g[gg.voto].nome;
      var esitoV = gg.voto == null || st.imps.indexOf(k) >= 0 ? "" : st.imps.indexOf(gg.voto) >= 0 ? "✅" : gg.voto === st.spia ? SIM.ico : "❌";
      return { voto: voto, se: esitoV };
    }));
    s._contenuto.appendChild(dopoV);
    piedeMano(t, st, s, cr.ms, dopoV);
    t.mostra(s);
  }
  // la tabella di fine mano: chi, cosa ha votato (o quando è uscito), ✅/❌, i punti della mano e il TOTALE sempre in vista, 👑 a chi è in testa
  function tabellaPunti(el, st, n, riga) {
    var lista = el("div", { style: "display:flex;flex-direction:column;gap:" + (n > 6 ? "3px" : "4px") });
    var testa = inTesta(st.g.map(function (gg) { return gg.punti; }));
    st.g.forEach(function (gg, k) {
      var x = riga(gg, k), r = ruoloL(st, k), segno = r === "imp" ? "🕵️" : r === "spia" ? SIM.ico : "";
      lista.appendChild(el("div", { class: "im-es-r", style: "grid-template-columns:minmax(0,1.45fr) minmax(0,1fr) 1.4em auto 3ch" +
        ";padding:" + (n > 6 ? "3px" : "7px") + " 10px;font-size:" + (n > 6 ? ".9rem" : "1rem") }, [
        el("span", { class: n > 6 ? "" : "due", style: "font-weight:700", text: (testa[k] ? "👑 " : "") + (segno ? segno + " " : "") + gg.nome }),
        el("span", { class: "modulo-nota" + (n > 6 ? "" : " due"), style: "margin:0;font-size:inherit", text: x.voto }),
        el("span", { style: "text-align:center", text: x.se || "" }),
        el("span", { style: "font-weight:900;color:" + (gg.piu ? "var(--verde)" : "var(--testo-tenue)"), text: "+" + gg.piu }),
        el("span", { style: "font-weight:900;text-align:right", text: fmtN(gg.punti) })
      ]));
    });
    return lista;
  }
  // i tasti di fine mano: «Un'altra mano» (un tocco: stessi giocatori, parola nuova) e «🏁 Basta così» (la classifica). Sopra, il tema
  // che si cambia con un tocco. Con un numero di mani fisso (dove la partita deve finire da sola) all'ultima solo la classifica
  function piedeMano(t, st, s, ms, dopoV) {
    var el = t.el, R = st.R, ultima = R.mani > 0 && st.mano >= R.mani;
    var temaB = null;
    if (!ultima) {
      var T = temaDi(st.cats, R.tema);
      temaB = el("button", { class: "im-tema-p", type: "button", text: (T ? T.icona + " " + T.nome : "🎲 Tutti i temi") + " · cambia", onclick: function () {
        foglioTemi(el, st.cats, R.tema, function (id) {
          R.tema = id; var T2 = temaDi(st.cats, id);
          temaB.textContent = (T2 ? T2.icona + " " + T2.nome : "🎲 Tutti i temi") + " · cambia";
          var m = leggi(CHIAVE_REGOLE) || {}; m.tema = id; m.v = VERS_REGOLE; scrivi(CHIAVE_REGOLE, m);
        });
      } });
      s._contenuto.appendChild(temaB);
    }
    var fila = el("div", { class: "im-fine-t" });
    if (ultima) fila.appendChild(tasto(t, "Vedi la classifica 🏆", "btn-primario", function () { t.fine(classifica(st)); }));
    else {
      fila.appendChild(tasto(t, "🏁 Basta così", "btn-fantasma", function () { t.fine(classifica(st)); }));
      fila.appendChild(tasto(t, "Un'altra mano", "btn-primario", function () { nuovaMano(t, st); }));
    }
    fila.style.visibility = "hidden"; if (temaB) temaB.style.visibility = "hidden";
    s._piede.appendChild(fila);
    setTimeout(function () {
      if (!document.body.contains(s)) return;
      if (dopoV) dopoV.classList.remove("giu");
      fila.style.visibility = ""; if (temaB) temaB.style.visibility = "";
      [].forEach.call(fila.children, function (b) { if (b.sveglia) b.sveglia(); });
    }, ms);
  }

  // classifica finale: a pari punti, stesso posto
  function classifica(st) {
    var ord = st.g.slice().sort(function (a, b) { return b.punti - a.punti; });
    return ord.map(function (x, i) {
      var pos = i + 1;
      for (var j = 0; j < i; j++) if (ord[j].punti === x.punti) { pos = j + 1; break; }
      return { nome: x.nome, punti: x.punti, pos: pos };
    });
  }

  // =========================================================
  //  🔪 A ELIMINAZIONE sullo stesso telefono: si vota (solo chi è dentro),
  //  lo spoglio, chi esce si svela; pareggio → si rifà il giro, al secondo
  //  pareggio di fila ballottaggio tra i pari (pari ancora: la sorte).
  // =========================================================
  function iconaRuolo(r) { return r === "imp" ? "🕵️" : r === "spia" ? SIM.ico : "😇"; }
  function fuoriL(st, i) { return st.fuori.some(function (f) { return f.i === i; }); }
  function viviL(st) { var v = []; st.g.forEach(function (gg, i) { if (!fuoriL(st, i)) v.push(i); }); return v; }
  function ruoloL(st, i) { return st.imps.indexOf(i) >= 0 ? "imp" : i === st.spia ? "spia" : "cit"; }
  function soprL(st) { st.imps.forEach(function (i) { if (!fuoriL(st, i)) st.sopr[i] = (st.sopr[i] || 0) + 1; }); }   // un giro in più restato dentro
  function stileNomi(g) { [].forEach.call(g.children, function (b) { b.style.cssText = "font-size:1.1rem;padding:12px 10px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block"; }); }

  function votaE(t, st) {   // il voto del giro (o il ballottaggio): votano solo quelli ancora dentro
    st.g.forEach(function (gg) { gg.voto = null; });
    st.votanti = viviL(st);
    votaEi(t, st, 0);
  }
  function votaEi(t, st, pos) {
    if (pos >= st.votanti.length) return spoglioE(t, st);
    passa(t, st.g[st.votanti[pos]].nome, function () { schermataVotoE(t, st, pos); });
  }
  function schermataVotoE(t, st, pos) {
    var el = t.el, i = st.votanti[pos];
    var cand = (st.ballo || viviL(st)).filter(function (k) { return k !== i; });
    var s = centro(t.schermata({ icona: st.ballo ? "⚖️" : "🗳️", titolo: st.g[i].nome + ", chi esce?",
      sotto: st.ballo ? "Ballottaggio: si vota solo tra i pari" : "Vota in segreto: il più votato esce", indietro: uscita(t) }));
    var g = el("div", { style: "display:grid;gap:8px;grid-template-columns:" + (cand.length > 5 ? "1fr 1fr" : "1fr") });
    cand.forEach(function (k) { g.appendChild(tasto(t, st.g[k].nome, "", function () { st.g[i].voto = k; votaEi(t, st, pos + 1); })); });
    stileNomi(g);
    s._contenuto.appendChild(g);
    t.mostra(s);
  }
  // lo spoglio del giro: si vedono solo quelli che si potevano votare
  function spoglioE(t, st) {
    var el = t.el, n = st.g.length, cand = st.ballo ? st.ballo.slice() : viviL(st);
    var V = contaVoti(n, st.g.map(function (gg) { return gg.voto; }));
    var dec = decidiElim(V, !!st.ballo, st.pari, cand);
    st.dec = dec; st.V = V;
    V.conte.forEach(function (c, k) { st.ricevuti[k] += c; });
    var s = centro(t.schermata({ icona: "📮", titolo: st.ballo ? "Il ballottaggio" : "Lo spoglio", sotto: "Giro " + st.turno + " · quanti voti ha preso ognuno, e da chi", indietro: uscita(t) }));
    var griglia = el("div", { style: "display:grid;gap:6px;grid-template-columns:" + (cand.length > 6 ? "1fr 1fr" : "1fr") });
    var bolle = {};
    cand.forEach(function (k) {
      var bolla = el("span", { class: "im-bolla", style: "min-width:34px", text: "·" });
      var da = el("small", { class: "im-da", text: daChi(st.votanti.filter(function (v) { return st.g[v].voto === k; }).map(function (v) { return st.g[v].nome; }),
        st.votanti.filter(function (v) { return v !== k && st.g[v].voto != null; }).map(function (v) { return st.g[v].nome; })) });
      var riga = el("div", { class: "im-sp-r", style: "padding:7px 10px" }, [
        el("div", { class: "im-sp-n" }, [el("span", { style: "font-weight:700;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap", text: st.g[k].nome }), da]), bolla ]);
      griglia.appendChild(riga); bolle[k] = { bolla: bolla, riga: riga, da: da };
    });
    s._contenuto.appendChild(griglia);
    var verdetto = el("div", { style: "text-align:center;margin-top:14px;min-height:5.4rem;opacity:0;transform:scale(.9);transition:opacity .3s, transform .3s" });
    var esito1 = el("div", { class: "modulo-nota", style: "margin:0;font-weight:700" });
    var esito2 = el("div", { class: "im-v2l", style: "line-height:1.2;margin-top:4px;opacity:0;transform:translateY(8px);transition:opacity .35s, transform .35s;overflow-wrap:anywhere" });
    verdetto.appendChild(esito1); verdetto.appendChild(esito2);
    s._contenuto.appendChild(verdetto);
    var testi = testiSpoglioE(dec, V, function (k) { return st.g[k].nome; });
    var avanti = tasto(t, dec.acc >= 0 ? "Chi era? ▶" : dec.ballo ? "Al ballottaggio ▶" : "Rifate il giro ▶", "btn-primario", function () { dopoSpoglioE(t, st); });
    avanti.style.visibility = "hidden";
    s._piede.appendChild(avanti);
    t.mostra(s);
    var passi = 450;
    function dopo(ms, fn) { setTimeout(function () { if (document.body.contains(s)) fn(); }, ms); }
    cand.forEach(function (k, j) {
      passi = 450 + j * 330;
      dopo(passi, function () { bolle[k].da.classList.add("su"); bolle[k].bolla.textContent = V.conte[k]; bolle[k].bolla.style.transform = "scale(1.35)"; setTimeout(function () { bolle[k].bolla.style.transform = ""; }, 200); tic(500 + V.conte[k] * 90); });
    });
    dopo(passi + 500, function () {
      (dec.acc >= 0 ? [dec.acc] : dec.ballo || V.piu).forEach(function (k) { if (bolle[k]) bolle[k].riga.classList.add("piu"); });
      esito1.textContent = testi.v1; esito2.textContent = testi.v2;
      verdetto.style.opacity = "1"; verdetto.style.transform = "none";
      rullo();
    });
    dopo(passi + 1900, function () {
      esito2.style.opacity = "1"; esito2.style.transform = "none";
      fanfara(dec.acc >= 0);
      avanti.style.visibility = "visible"; avanti.sveglia();
    });
  }
  // le due righe del verdetto (uguali sul telefono solo e online): nome(k) dà il nome
  function elenco(l) { return l.length > 1 ? l.slice(0, -1).join(", ") + " e " + l[l.length - 1] : l.join(""); }   // "Luca, Sara e Giulia"
  function testiSpoglioE(dec, V, nome) {
    if (dec.acc == null) dec = Object.assign({}, dec, { acc: -1 });
    if (dec.sorte) return { v1: "Pari anche al ballottaggio!", v2: "🎲 La sorte sceglie " + nome(dec.acc) + ": esce!" };
    if (dec.acc !== -1) return { v1: "Il più votato è " + nome(dec.acc) + "…", v2: "🚪 Esce dalla partita!" };
    if (dec.ballo) return { v1: "Di nuovo pari!", v2: "⚖️ Ballottaggio tra " + elenco(dec.ballo.map(nome)) };
    return { v1: V.piu.length ? "Pareggio nei voti!" : "Nessun voto", v2: "🤝 Nessuno esce: si rifà il giro" };
  }
  function dopoSpoglioE(t, st) {
    var dec = st.dec; st.pari = dec.pari;
    if (dec.ballo) { st.ballo = dec.ballo; return votaE(t, st); }
    st.ballo = null;
    if (dec.acc < 0) { soprL(st); st.turno++; return siComincia(t, st); }
    var acc = dec.acc, r = ruoloL(st, acc);
    st.fuori.push({ i: acc, ruolo: r, turno: st.turno });
    riveloE(t, st, acc, r, function () {
      if (r === "imp") {
        st.votanti.forEach(function (v) { if (st.g[v].voto === acc) st.giusti[v] = 1; });
        st.indovinato = false;
        return ultimaPossibilita(t, st, acc);
      }
      soprL(st);
      var w = fineElim(viviL(st), st.imps);
      if (w) return esitoE(t, st, w, false, acc);
      st.turno++; siComincia(t, st);
    });
  }
  // 🎬 chi esce: «Sara era…», il rullo, il ruolo. Poi «Avanti» (l'ultima possibilità, la fine o il giro dopo: si vede solo dopo)
  function riveloE(t, st, chi, r, poi) {
    var el = t.el, s = t.schermata({ indietro: uscita(t) });
    s._contenuto.style.cssText = "display:flex;flex-direction:column;justify-content:center;text-align:center;gap:10px";
    var v1 = el("div", { class: "v1 grande im-puntini", text: st.g[chi].nome + " era" });
    var v2 = el("div", { class: "v2 " + classeRuolo(r), style: "opacity:0" });
    var ver = el("div", { class: "im-verdetto su" }, [v1, v2]);
    s._contenuto.appendChild(ver);
    var info = el("div", { style: "visibility:hidden;display:flex;flex-direction:column;gap:4px" });
    s._contenuto.appendChild(info);
    var avanti = tasto(t, "Avanti ▶", "btn-primario", poi);
    avanti.style.visibility = "hidden";
    s._piede.appendChild(avanti);
    t.mostra(s);
    rullo();
    setTimeout(function () {
      if (!document.body.contains(s)) return;
      v1.classList.remove("im-puntini"); v2.textContent = scrittaRuolo(r, st.imps.length); v2.style.opacity = ""; v2.classList.add("su");
      if (r !== "imp") {
        var vivi = viviL(st), impDentro = vivi.filter(function (k) { return st.imps.indexOf(k) >= 0; }).length;
        if (!fineElim(vivi, st.imps)) info.appendChild(el("div", { class: "modulo-nota", style: "margin:6px 0 0;font-weight:700;font-size:1rem",
          text: "Restano in " + vivi.length + " · " + (impDentro > 1 ? "🕵️ 2 infiltrati ancora dentro" : "🕵️ l'infiltrato è ancora dentro") }));
        info.appendChild(el("div", { class: "modulo-nota", style: "margin:0", text: "🚪 Fuori: " + st.fuori.map(function (f) { return st.g[f.i].nome + " " + iconaRuolo(f.ruolo); }).join(", ") }));
      }
      info.style.visibility = "";
      vibraEsito(); fanfara(r !== "cit");
      avanti.style.visibility = "visible"; avanti.sveglia();
    }, st.fuori.length > 1 ? RULLO_CORTO : RULLO);
  }
  function dopoUltimaE(t, st, chi) {
    if (st.indovinato) return esitoE(t, st, "imp", true, null, chi);
    soprL(st);
    var w = fineElim(viviL(st), st.imps);
    if (w) return esitoE(t, st, w, false, null);
    fuoriE(t, st, chi);
  }
  // chi è uscito: il ruolo in grande, poi il giro dopo
  function fuoriE(t, st, chi) {
    var el = t.el, r = ruoloL(st, chi), vivi = viviL(st);
    var impDentro = vivi.filter(function (k) { return st.imps.indexOf(k) >= 0; }).length;
    var s = t.schermata({ indietro: uscita(t) });
    s._contenuto.style.cssText = "display:flex;flex-direction:column;justify-content:center;text-align:center;gap:10px";
    s._contenuto.appendChild(el("div", { style: "font-size:3.6rem;line-height:1", text: iconaRuolo(r) }));
    s._contenuto.appendChild(el("div", { style: "font-size:1.8rem;font-weight:900;line-height:1.15;overflow-wrap:anywhere", text: fraseRuolo(st.g[chi].nome, r, st.imps.length).replace(/ \S+$/, "") }));
    if (r === "imp") s._contenuto.appendChild(el("div", { class: "modulo-nota", style: "margin:0;font-weight:700", text: "E non ha indovinato la parola" }));
    s._contenuto.appendChild(el("div", { class: "modulo-nota", style: "margin:6px 0 0;font-weight:700;font-size:1rem",
      text: "Restano in " + vivi.length + " · " + (impDentro > 1 ? "🕵️ 2 infiltrati ancora dentro" : r === "imp" ? "🕵️ ma c'è ancora un infiltrato!" : "🕵️ l'infiltrato è ancora dentro") }));
    s._contenuto.appendChild(el("div", { class: "modulo-nota", style: "margin:0", text: "🚪 Fuori: " + st.fuori.map(function (f) { return st.g[f.i].nome + " " + iconaRuolo(f.ruolo); }).join(", ") }));
    s._piede.appendChild(tasto(t, "Prossimo giro ▶", "btn-primario", function () { st.turno++; siComincia(t, st); }));
    t.mostra(s);
    vibra([30, 40, 30]);   // la rivelazione del ruolo
    fanfara(r !== "cit");
  }
  // fine della mano a eliminazione: chi ha vinto, chi era chi, quando è uscito ognuno e i punti
  function esitoE(t, st, vince, indovinato, ultimo, chiIndov) {
    var el = t.el, R = st.R, n = st.g.length, chi = st.g.map(function (gg, i) { return i; });
    var pm = puntiElim(chi, st.imps, st.spia, vince, st.sopr, st.fuori.map(function (f) { return f.i; }));
    st.g.forEach(function (gg, k) { gg.piu = pm[k]; gg.punti += pm[k]; });
    salvaTrofeiElim(st, vince);
    var te = testiFineElim(vince, st.imps.length, indovinato, chiIndov != null ? st.g[chiIndov].nome : null);
    var s = centro(t.schermata({ icona: te.icona, titolo: te.titolo, sotto: te.sotto + " · mano " + manoDi(st.mano, R.mani), indietro: uscita(t) }));
    function vivo() { return document.body.contains(s); }
    if (ultimo != null) s._contenuto.appendChild(el("div", { style: "text-align:center;font-weight:900;font-size:1.15rem;margin-bottom:6px;overflow-wrap:anywhere",
      text: fraseRuolo(st.g[ultimo].nome, ruoloL(st, ultimo), st.imps.length) }));
    var dentro = st.imps.filter(function (i) { return !fuoriL(st, i); });
    var cr = carteRivela(el, { imps: dentro.map(function (i) { return st.g[i].nome; }), impVisto: !dentro.length, altro: dentro.length < st.imps.length,
      sim: st.spia >= 0 && !fuoriL(st, st.spia) ? st.g[st.spia].nome : null, parola: st.parola, simile: st.simile, aiuto: st.aiuto }, vivo);
    s._contenuto.appendChild(cr.nodo);
    var dopoV = el("div", { class: "im-dopo giu", style: "display:flex;flex-direction:column;gap:6px;margin-top:8px" });
    if (st.spia >= 0) dopoV.appendChild(el("p", { class: "im-punti", text: puntiSpiaElim() }));
    dopoV.appendChild(tabellaPunti(el, st, n, function (gg, k) {
      var f = st.fuori.filter(function (x) { return x.i === k; })[0];
      return { voto: f ? "🚪 " + f.turno + "° giro" : "🏁 alla fine", se: "" };
    }));
    s._contenuto.appendChild(dopoV);
    piedeMano(t, st, s, cr.ms, dopoV);
    t.mostra(s);
    if (ultimo != null) vibra([30, 40, 30]);
    fanfara(vince === "cit");
  }
  // i trofei a eliminazione, con le stesse voci della partita normale (io, gli impostori e la spia sono "chiavi": indici o id)
  function datiTrofeiElim(o) {   // o: { io, imps, spia, giusti, ricevuti (chiave→voti presi), fuori ([{k, ruolo}]), iniziante, aiuto, ultima, vince, chi (le chiavi in ordine) }
    var ix = function (k) { return k == null ? -1 : o.chi.indexOf(k); };
    var io = ix(o.io), imp = o.imps.indexOf(o.io) >= 0 ? io : ix(o.imps[0]);
    var voti = o.chi.map(function () { return null; });
    if (o.giusti[o.io]) voti[io] = imp;   // ha votato un impostore quando è uscito
    var fuoriIo = o.fuori.filter(function (f) { return f.k === o.io; })[0];
    return { io: io, impostore: imp, spia: ix(o.spia), voti: voti, conte: o.chi.map(function (k) { return o.ricevuti[k] || 0; }),
      accusato: fuoriIo && fuoriIo.ruolo === "cit" ? io : -1, aiuto: o.aiuto, iniziante: ix(o.iniziante), ultima: o.ultima, salvo: o.vince === "imp" };
  }
  function salvaTrofeiElim(st, vince) {
    var prof = window.SGNube && SGNube.disponibile() && SGNube.profilo();
    if (!prof) return;
    var io = -1;
    st.g.forEach(function (gg, k) { if (io < 0 && stessoNome(gg.nome, prof.nome)) io = k; });
    if (io < 0) return;
    var chi = st.g.map(function (gg, i) { return i; }), ric = {};
    st.ricevuti.forEach(function (c, k) { ric[k] = c; });
    contaTrofei(datiTrofeiElim({ io: io, imps: st.imps, spia: st.spia >= 0 ? st.spia : null, giusti: st.giusti, ricevuti: ric,
      fuori: st.fuori.map(function (f) { return { k: f.i, ruolo: f.ruolo }; }), iniziante: st.iniziante, aiuto: st.aiuto, ultima: st.mano === 1, vince: vince, chi: chi }), st);
  }

  // =========================================================
  //  ONLINE — ognuno dal suo telefono (anche nella Sala della serata).
  //  L'HOST tiene la partita vera e manda a tutti la "foto" (vm): mai
  //  segreti nella foto. Le parole vanno a un telefono solo (inviaVeloce
  //  con "to"); chi rientra le richiede ("chiedi") e le ritrova.
  //  Una mano: indizi (1-3 giri, scritti di nascosto e svelati tutti
  //  insieme; oppure a voce) → discussione → voto segreto → spoglio →
  //  ultima possibilità dell'impostore → punti. Poi la mano dopo.
  // =========================================================
  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }   // 1.000
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function trova(vm, id) { var l = (vm && vm.players) || []; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  function presentiVm(vm) { return ((vm && vm.players) || []).filter(function (p) { return !p.via; }); }
  function setTx(n, tx) { if (n && n.textContent !== tx) n.textContent = tx; }
  var MEM = { serie: null, fatti: {} };   // trofei online: la serie tra le mani e le mani già contate (su questo telefono)

  function host(t) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var nomeHost = (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host";
    // io che tengo la partita: "host", oppure (host di riserva) l'id da amico di chi ha preso il posto dell'host sparito
    var IO = t.mioId || "host";
    var H = { fase: "lobby", codice: "…", pronta: false, partita: 0, mano: 0, R: regoleDa(t.impostazioni), cats: categorie(),
      rip: 0,        // quante volte la partita è ripresa (nelle chiavi dei conti: così ripartono da capo su tutti i telefoni)
      respiro: 0,    // dopo una ripresa, fino a quest'ora nessun momento si chiude da solo (gli amici intanto rientrano)
      players: [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), punti: 0, piu: 0 }],
      guarda: [],   // nella Sala: chi non è stato scelto per giocare (guarda soltanto, col suo id nella foto): { id, nome }
      tardi: [],    // arrivati a partita cominciata: guardano (col loro id nella foto, «prossimi») ed entrano alla prossima mano
      tardiI: {},   // il nome e il gettone di chi è arrivato tardi (per metterlo in partita alla mano dopo): id -> { nome, omino }
      pub: [],      // chi guarda soltanto col link (&guarda=1, «👀 Guarda» della Sala): il core non lo mette tra i giocatori; gli mando il segreto
      passo: null, giro: 0, ordine: [], ind: {}, cor: {}, voti: {}, pronti: [], scadenza: 0, to: null,
      seg: null, V: null, vv: null, spoglio: null, ultima: null, esito: null, classifica: null,
      // 🔪 a eliminazione: il giro, chi è fuori ({ id, ruolo, turno }), i pareggi di fila, il ballottaggio (gli id dei pari),
      // i giri restati dentro di ogni impostore, i voti presi in tutta la mano, chi ha votato giusto, l'ultimo uscito
      elim: false, turno: 0, fuori: [], pari: 0, ballo: null, sopr: {}, ricevuti: {}, giusti: {}, ultimoFuori: null, dec: null };
    // ----- la partita di prima (t.ripresa): l'host ha ricaricato la pagina o riaperto l'app, oppure (daRiserva) l'host è
    // sparito e questo telefono la porta avanti. Chi giocava resta dentro "atteso" (rientra da solo col suo join, stesso id:
    // lì gli si rimanda il segreto); chi non torna in 15 secondi esce. L'host sparito (se la porto avanti io) è fuori subito
    var R0 = t.ripresa, riprendo = !!(R0 && R0.stato && R0.stato.fase && R0.stato.fase !== "lobby" && R0.stato.players), attesi = {}, tAttesi = null;
    if (riprendo) {
      H = R0.stato;
      H.to = null; H.pronta = false; H.cats = categorie(); H.rip = H.rip || 0; H.guarda = H.guarda || []; H.tardi = H.tardi || []; H.tardiI = H.tardiI || {}; H.pub = H.pub || [];
      H.players.forEach(function (p) {
        p.forse = false;
        if (p.id === IO) { p.via = false; p.omino = t.mioOmino(p.nome); return; }
        if (R0.daRiserva && p.id === R0.vecchioHost) { p.via = true; return; }
        if (!p.via) attesi[p.id] = 1;
      });
      // (chi guarda e chi è arrivato tardi restano nelle loro liste: rientrano anche loro col join. Se la porto avanti io
      // guardando, resto tra chi guarda: vedo la partita come prima e alla "Nuova partita" mi siedo)
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function iDi(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return i; return -1; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function ferma() { if (H.to) { clearTimeout(H.to); H.to = null; } }
    function dopo(ms, fn) { ferma(); H.to = setTimeout(function () { H.to = null; fn(); }, ms); }
    function scade(sec) { H.scadenza = Date.now() + sec * 1000; }
    // a eliminazione chi è fuori guarda: non scrive, non vota e non conta per «🗳️ Votiamo» / «⏩ Avanti» (tranne a fine mano)
    function eFuori(id) { return H.elim && H.fase === "gioco" && H.passo !== "esito" && H.fuori.some(function (f) { return f.id === id; }); }
    function vivi() { return H.players.filter(function (p) { return !H.fuori.some(function (f) { return f.id === p.id; }); }); }   // ancora dentro (anche chi è sparito un attimo)
    function attivi() { return presenti().filter(function (p) { return !eFuori(p.id); }); }
    // per «🗳️ Votiamo» / «⏩ Avanti» basta più di metà di chi ha il telefono acceso (e di chi l'ha toccato prima di bloccarlo)
    function contano() { return attivi().filter(function (p) { return !p.dorme || H.pronti.indexOf(p.id) >= 0; }); }
    function servono() { return Math.floor(contano().length / 2) + 1; }
    function guardaId(id) { return H.guarda.some(function (x) { return x.id === id; }); }
    function chiave() { return H.partita + "|" + H.mano + "|" + H.passo + "|" + H.giro + "|" + H.turno + (H.ballo ? "b" : ""); }
    function catDi(id) { return H.cats.filter(function (c) { return c.id === id; })[0] || null; }
    function prontiVeri() { return H.pronti.filter(function (id) { var p = pById(id); return p && !p.via && !eFuori(id); }); }
    function ruoloId(id) { var S = H.seg; return !S ? "cit" : S.imps.indexOf(id) >= 0 ? "imp" : id === S.spia ? "spia" : "cit"; }

    // "⚙️ Regole" nella saletta: l'host cambia le impostazioni quando vuole
    t.onRegole = function (im) { if (H.fase !== "lobby") return; H.R = regoleDa(im); bd(); };

    // chi se ne va (uscito apposta, sparito da più di 20 secondi o, dopo una ripresa, non tornato in tempo: sparito = true)
    function addio(id, sparito) {
      delete attesi[id];
      if (guardaId(id)) { H.guarda = H.guarda.filter(function (x) { return x.id !== id; }); bd(); return; }
      if (H.tardi.indexOf(id) >= 0) { H.tardi.splice(H.tardi.indexOf(id), 1); delete H.tardiI[id]; bd(); return; }
      var p = pById(id); if (!p || (p.via && H.fase !== "lobby")) return;
      var bloccato = sparito || p.forse;   // sparito senza salutare (schermo bloccato, app in secondo piano), non uscito apposta
      p.forse = false;
      // nella saletta si toglie e basta (i posti degli altri restano come sono)
      if (H.fase === "lobby") { H.players = H.players.filter(function (x) { return x.id !== id; }); bd(); return; }
      // 📱 a partita iniziata chi ha bloccato il telefono resta in partita col suo ruolo: lo si aspetta (prima, 20 secondi dopo
      // era fuori e con meno di 3 rimasti la partita finiva per tutti). Esce solo chi tocca «Esci» o chi dorme due mani di fila
      if (bloccato && H.fase === "gioco") {
        if (!p.dorme) { p.dorme = true; p.dormeMano = H.partita + "|" + H.mano; }
        controlla(); bd(); return;
      }
      p.via = true; p.dorme = false;   // a partita iniziata resta in classifica, ma non gioca più (se torna riprende il suo posto)
      if (H.fase === "gioco" && presenti().length < MIN_ON) return fine();
      controlla(); bd();
    }
    var rete = SGNet.ospita("impostore", {
      onCodice: function (c) { H.codice = c; bd(); },
      onConnesso: function () { H.pronta = true; bd(); },
      // la stanza non si è proprio aperta (primo collegamento): si riprova da capo. Dopo, la rete che salta la gestisce il core
      onErrore: function () {
        if (H.pronta) return;
        ferma(); clearTimeout(tAttesi); if (rete) rete.chiudi();
        erroreRete(t, "Non riesco ad aprire la stanza.", function () { host(t); });
      },
      onForse: function (id) { var p = pById(id); if (p && !p.forse) { p.forse = true; bd(); } },
      onTornato: function (id) { var p = pById(id); if (p && p.forse) { p.forse = false; bd(); } },
      onAddio: addio,
      // 👀 chi guarda soltanto (link con &guarda=1, «👀 Guarda» della Sala): il core non me lo fa vedere tra i giocatori e
      // butta le sue mosse; gli mando il segreto di chi guarda (parola e impostore, tenendo premuto) e glielo rimando a ogni mano
      onGuarda: function (id) {
        if (!id || pById(id)) return;
        if (H.pub.indexOf(id) < 0) { H.pub.push(id); if (H.pub.length > 30) H.pub.shift(); }
        spettatore(id);
      },
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        var ds = pById(id);
        if (ds && ds.dorme) { ds.dorme = false; if (m.t !== "join") { controlla(); bd(); } }   // 📱 ha riaperto il telefono
        if (m.t === "join") {
          prendiViste(m);
          delete attesi[id];   // (dopo una ripresa: è tornato)
          var p = pById(id), nome = String(m.nome || "Amico").slice(0, 16);
          // nella Sala, se siete più dei posti, gioca chi ha scelto l'host: gli altri guardano (col loro id nella foto)
          if (!p && (guardaId(id) || !t.puoSedersi(id, nome))) {
            if (!guardaId(id)) H.guarda.push({ id: id, nome: nome });
            bd(); spettatore(id); return;
          }
          if (!p && H.fase === "lobby" && H.players.length < MAX_ON)
            H.players.push({ id: id, nome: nome, omino: avatarValido(m.omino), punti: 0, piu: 0 });
          else if (!p) {   // arrivato a partita cominciata (o stanza piena): guarda ed entra alla prossima mano
            if (H.fase !== "lobby" && H.tardi.indexOf(id) < 0) H.tardi.push(id);
            if (H.fase !== "lobby") H.tardiI[id] = { nome: nome, omino: avatarValido(m.omino) };
            bd(); spettatore(id); return;
          }
          // chi rientra (pagina ricaricata, telefono riacceso) ha lo STESSO id: ritrova il suo posto, i suoi punti e la sua parola
          if (p) { p.forse = false; if (!p.omino) p.omino = avatarValido(m.omino); if (p.via && H.fase === "gioco") { p.via = false; controlla(); } }
          bd();
          if (p && H.fase === "gioco") privato(id, segretoDi(id));
          return;
        }
        if (H.fase !== "gioco") return;
        if (m.t === "chiedi") { if (pById(id)) privato(id, segretoDi(id)); else spettatore(id); return; }
        var q = pById(id); if (!q || q.via) return;   // chi guarda soltanto non fa mosse
        if (m.t === "indizio") indizio(id, m.testo);
        else if (m.t === "voto") voto(id, m.chi);
        else if (m.t === "avanti") avanti(id, m.k);
        else if (m.t === "indovina") indovina(id, m.w);
      }
    }, { ripresa: riprendo });   // con la partita ripresa gli amici NON tornano in saletta (leggono "🔁 … la partita riprende")
    if (!rete) return senzaRete(t);
    if (riprendo && rete.codice) H.codice = rete.codice;

    // ----- i segreti: a un telefono solo -----
    function segretoDi(id) {
      var S = H.seg; if (!S) return null;
      // a eliminazione chi è fuori guarda: vede tutto, come chi guarda
      // (tranne l'impostore appena scoperto mentre prova a indovinare: la parola la vedrà dopo)
      if (H.elim && H.fuori.some(function (f) { return f.id === id; }) && !(H.passo === "ultima" && H.ultima && H.ultima.chi === id && H.ultima.scelto == null)) return segretoGuarda(true);
      var imp = S.imps.indexOf(id) >= 0, spia = id === S.spia, due = S.imps.length > 1;
      // 👥 due impostori che si conoscono: il nome dell'altro va SOLO a loro due (mai nella foto per tutti)
      var socio = imp && due && H.R.conosce === "si" ? (pById(S.imps[0] === id ? S.imps[1] : S.imps[0]) || {}).nome || "?" : null;
      var info = ruoloInfo({ imp: imp, spia: spia, spiaSa: H.R.spia === "sa", aiuto: S.aiuto, parola: S.parola, simile: S.simile, cat: catDi(S.cat), due: due, socio: socio });
      // "mia": la parola che ha in mano (serve al suo telefono per non fargliela scrivere come indizio)
      var m = { t: "seg", k: H.partita + "|" + H.mano, info: info, mia: imp ? (S.aiuto === "simile" ? S.simile : null) : spia ? S.simile : S.parola };
      // 🎯 le 6 parole dell'ultima possibilità, quando non vanno nella foto per tutti (vedi ultimaSegreta)
      if (ultimaSegreta() && H.ultima.chi === id) m.ult = { k: chiave(), scelte: H.ultima.scelte };
      return m;
    }
    // chi guarda (e chi è fuori) vede tutto tenendo premuto: la parola e chi è l'impostore
    function segretoGuarda(fuori) {
      var S = H.seg, c = catDi(S.cat), ps = S.spia ? pById(S.spia) : null;
      var imp = S.imps.map(function (id) { var p = pById(id); return p ? p.nome : "?"; }).join(" e ");
      return { t: "seg", k: H.partita + "|" + H.mano, guarda: { parola: S.parola, simile: S.simile, aiuto: S.aiuto, fuori: !!fuori, due: S.imps.length > 1,
        imp: imp, spia: ps ? ps.nome : null, cat: c ? c.icona + " " + c.nome : "" } };
    }
    // ✋ chi è arrivato a partita cominciata vede SOLO la parola, come un cittadino (22 nov 2026, scelta H del proprietario:
    // dalla mano dopo gioca, e se sapesse chi è l'impostore potrebbe dirlo a voce). Chi guarda soltanto continua a vedere tutto
    function segretoTardi() {
      var S = H.seg;
      return { t: "seg", k: H.partita + "|" + H.mano, tardi: 1, mia: null,
        info: { su: "La parola degli altri è", grande: S.parola, giu: "Giochi dalla prossima " + (H.R.mani > 0 && H.mano >= H.R.mani ? "partita" : "mano") + ": shh!" } };
    }
    // il segreto di chi non gioca: chi guarda (col link o scelto nella Sala) tutto, chi è arrivato tardi solo la parola. Chi
    // non è ancora entrato (il suo telefono lo chiede con «chiedi» PRIMA che il suo join arrivi) non riceve niente: il segreto
    // gli arriva col join (prima riceveva quello intero di chi guarda, anche se era arrivato tardi). ignoto: quello di chi guarda
    function segretoSpettatore(id, ignoto) {
      if (H.pub.indexOf(id) >= 0 || guardaId(id)) return segretoGuarda(false);
      if (H.tardi.indexOf(id) >= 0) return segretoTardi();
      return ignoto ? segretoGuarda(false) : null;
    }
    function spettatore(id) {
      if (H.fase !== "gioco" || !H.seg) return;
      privato(id, segretoSpettatore(id));
    }
    function privato(id, m) {
      if (!m) return;
      if (id === IO) { riceviPrivato(cbHost, m); return; }
      m.to = id; rete.inviaVeloce(m);   // (con "to": non resta in stanza e gli altri telefoni lo ignorano)
    }
    // 🔪👥 a eliminazione, se dentro c'è ancora un altro impostore, le 6 parole dell'ultima possibilità NON vanno nella foto:
    // le vedrebbe anche lui (e saprebbe che la parola è una di quelle). Vanno solo a chi deve scegliere, col suo segreto
    function ultimaSegreta() {
      var u = H.ultima;
      return !!(H.elim && u && H.seg && !u.svela && H.seg.imps.some(function (id) { return id !== u.chi && !eFuori(id); }));
    }
    // la "foto" per tutti: SEMPRE con gli id e con "fase"; MAI le parole (solo a fine mano, nell'esito)
    function vm() {
      var u = H.ultima, us = ultimaSegreta();
      return { fase: H.fase, codice: H.codice, pronta: H.pronta, partita: H.partita, mano: H.mano, mani: H.R.mani, tema: H.R.tema || null,
        tiene: IO, rip: H.rip,   // chi tiene la partita (la corona in saletta) e quante volte è ripresa (nelle chiavi dei conti)
        indizi: H.R.indizi, giri: H.elim ? 1 : H.R.giri, passo: H.passo, giro: H.giro, k: chiave(),
        resta: H.fase === "gioco" && H.scadenza ? Math.max(0, Math.ceil((H.scadenza - Date.now()) / 1000)) : 0,   // i secondi che mancano (non l'ora)
        ordine: H.ordine, ind: H.ind, scritto: Object.keys(H.cor), votato: Object.keys(H.voti),
        pronti: prontiVeri(), servono: servono(),
        conSpia: !!(H.seg && H.seg.spia), spiaNonSa: H.R.spia === "nonsa", nImp: H.seg ? H.seg.imps.length : 1,
        // 🔪 a eliminazione: chi è fuori e il suo ruolo (svelato a tutti), il giro, il ballottaggio, l'ultimo uscito
        elim: H.elim, turno: H.turno, fuori: H.fuori, ballo: H.ballo, ultimoFuori: H.ultimoFuori,
        spoglio: H.spoglio,
        ultima: u ? { chi: u.chi, scelte: us ? null : u.scelte, scelto: us && u.scelto ? "?" : u.scelto, giusto: u.giusto, segreta: us || undefined, parola: u.scelto != null && u.svela && H.seg ? H.seg.parola : null,
          prove: (u.prove || 1) > 1 ? u.prove : undefined, no: !us && u.no && u.no.length ? u.no.slice() : undefined } : null,   // (🎯 in 3: i tentativi e le parole già sbagliate)
        esito: H.esito, classifica: H.classifica,
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, piu: p.piu || 0, via: !!p.via, forse: !!p.forse, dorme: !!p.dorme || undefined, fuori: eFuori(p.id) || undefined,
          omino: H.fase === "lobby" ? (p.omino || null) : undefined }; }),
        guarda: H.guarda,
        // ✋ chi è arrivato a partita cominciata: guarda ed entra alla prossima mano (il suo id nella foto: così sa di essere dentro)
        prossimi: H.tardi.length ? H.tardi.slice() : undefined };
    }
    function bd() { var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegna(t, v, cbHost); vici(); punto(); }
    // a che punto è la partita, per chi è nella Sala e non gioca («🎮 Si gioca all'Impostore · mano 2 di 3 · si vota»)
    var PUNTO = { indizi: "indizi", discuti: "si discute", voto: "si vota", spoglio: "lo spoglio", ultima: "ultima possibilità", esito: "fine mano", fuori: "chi esce" };
    function punto() {
      if (!t.aCheSiamo || H.fase !== "gioco") return;
      t.aCheSiamo("mano " + manoDi(H.mano, H.R.mani) + " · " + (PUNTO[H.passo] || ""));
    }
    // la partita da ricordare (se l'host ricarica, o se la porta avanti un amico): tutto H tranne il timer e le parole del
    // gioco (cats: si rileggono), senza avatar (tornano col join), con le scadenze come ORE. I segreti (chi è l'impostore,
    // le parole) ci sono: restano su questo telefono e nella copia per il vice, mai nella foto per tutti. In saletta niente
    function ricorda() {
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {};
      Object.keys(H).forEach(function (k) { if (k !== "to" && k !== "cats") s[k] = H[k]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, piu: p.piu || 0, via: !!p.via }; });
      t.ricorda(s);
    }
    // (host di riserva) chi porta avanti la partita se sparisco: prima chi guarda (vede già tutto: parola e impostore), poi
    // il core aggiunge i primi arrivati
    var viciK = "";
    function vici() {
      if (!t.vici) return;
      var l = H.guarda.map(function (x) { return x.id; }).concat(H.tardi).filter(function (id, i, a) { return id !== IO && a.indexOf(id) === i; });
      var k = l.join(","); if (k === viciK) return;
      viciK = k; t.vici(l.length ? l : null);
    }

    // ----- la partita -----
    function comincia() {
      if (H.fase !== "lobby" || presenti().length < MIN_ON) return;
      H.fase = "gioco"; H.partita++; H.mano = 0; H.classifica = null; H.tardi = [];
      H.players.forEach(function (p) { p.punti = 0; p.piu = 0; });
      nuovaMano();
    }
    // ✋ chi è arrivato a partita cominciata entra adesso, all'inizio della mano, con 0 punti (se c'è posto: al massimo MAX_ON)
    function entrano() {
      H.tardi = H.tardi.filter(function (id) {
        var x = H.tardiI[id];
        if (pById(id) || !x) { delete H.tardiI[id]; return false; }
        if (presenti().length >= MAX_ON) return true;
        H.players.push({ id: id, nome: x.nome, omino: x.omino || null, punti: 0, piu: 0 });
        delete H.tardiI[id];
        return false;
      });
    }
    function nuovaMano() {
      ferma();
      H.mano++;
      entrano();
      var pres = presenti(), R = H.R;
      var c = pescaCoppia(H), giro = Math.random() < 0.5;   // una volta su due le due parole si scambiano
      var nImp = quantiImp(R, pres.length), imps = [], spia = null;
      while (imps.length < nImp) { var x = pres[rnd(pres.length)].id; if (imps.indexOf(x) < 0) imps.push(x); }
      if (spiaPossibile(R, pres.length, nImp)) { do { spia = pres[rnd(pres.length)].id; } while (imps.indexOf(spia) >= 0); }
      H.seg = { parola: giro ? c.b : c.a, simile: giro ? c.a : c.b, cat: c.cat, imp: imps[0], imps: imps, spia: spia,
        aiuto: (R.aiuto === "simile" && spia) ? "categoria" : R.aiuto };   // con la spia la parola simile è sua
      // chi apre il giro: a caso, ma a voce l'impostore apre di rado (come sul telefono solo). Con gli indizi scritti nessuno
      // parla per primo: l'ordine resta tutto a caso (22 nov 2026: era anche l'ordine delle righe degli indizi e del voto, e
      // il primo della lista era l'impostore meno spesso degli altri: un indizio in più per chi lo sapeva)
      var ini = rnd(pres.length);
      if (R.indizi === "voce" && imps.indexOf(pres[ini].id) >= 0 && Math.random() < 0.6 && pres.length > imps.length) { do { ini = rnd(pres.length); } while (imps.indexOf(pres[ini].id) >= 0); }
      H.ordine = pres.slice(ini).concat(pres.slice(0, ini)).map(function (p) { return p.id; });
      H.ordine0 = H.ordine.slice();
      H.ind = {}; H.cor = {}; H.voti = {}; H.pronti = []; H.V = H.vv = H.spoglio = H.ultima = H.esito = null;
      // 🔪 a eliminazione: si riparte dal giro 1, nessuno fuori
      H.elim = R.voto === "elim"; H.turno = H.elim ? 1 : 0; H.fuori = []; H.pari = 0; H.ballo = null; H.sopr = {}; H.ricevuti = {}; H.giusti = {}; H.ultimoFuori = null; H.dec = null;
      H.players.forEach(function (p) { p.piu = 0; });
      // i segreti prima della foto: ognuno la sua parola, chi guarda il segreto intero
      H.players.forEach(function (p) { privato(p.id, segretoDi(p.id)); });
      H.guarda.forEach(function (x) { spettatore(x.id); });
      H.tardi.forEach(spettatore);
      H.pub.forEach(function (id) { if (!pById(id)) spettatore(id); });   // (👀 chi guarda col link)
      if (R.indizi === "voce") iniziaDiscuti(); else iniziaIndizi(1);
    }
    function iniziaIndizi(g) {
      H.passo = "indizi"; H.giro = g; H.cor = {};
      var sec = T_INDIZIO + (g === 1 && H.turno <= 1 ? T_LEGGI : 0);   // al primo giro qualche secondo in più per guardare la parola
      scade(sec); dopo(sec * 1000, chiudiIndizi); bd();
    }
    function indizio(id, testo) {
      if (H.passo !== "indizi" || eFuori(id)) return;
      testo = pulisciIndizio(testo); if (!testo) return;
      var sg = segretoDi(id);
      if (sg && sg.mia && svelaParola(testo, sg.mia)) { privato(id, { t: "no", testo: "🙊 Non puoi scrivere la tua parola!" }); return; }
      H.cor[id] = testo;
      controlla(); bd();
    }
    // gli indizi del giro si svelano tutti insieme (anche "—" per chi non ha scritto). A eliminazione: uno a testa per ogni giro
    // 📱 il tempo è finito ma chi ha bloccato il telefono non ha ancora scritto o votato: lo si aspetta UNA volta T_DORME
    // secondi in più (sui telefoni accesi «⏳ Aspettiamo Giulia 📱»; appena ci sono tutti si chiude subito)
    function aspettaChiDorme(fn) {
      if (H.attesa === chiave()) return false;
      var manca = attivi().some(function (p) { return p.dorme && (H.passo === "voto" ? H.voti[p.id] == null : H.ordine.indexOf(p.id) >= 0 && H.cor[p.id] == null); });
      if (!manca) return false;
      H.attesa = chiave(); scade(T_DORME); dopo(T_DORME * 1000, fn); bd();
      return true;
    }
    function chiudiIndizi() {
      if (H.passo !== "indizi") return;
      if (aspettaChiDorme(chiudiIndizi)) return;
      H.players.forEach(function (p) {
        if (H.ordine.indexOf(p.id) < 0 && H.cor[p.id] == null) return;
        if (eFuori(p.id)) return;
        H.ind[p.id] = (H.ind[p.id] || []).concat([H.cor[p.id] || ""]);
      });
      if (!H.elim && H.giro < H.R.giri) return iniziaIndizi(H.giro + 1);
      iniziaDiscuti();
    }
    function iniziaDiscuti() {
      H.passo = "discuti"; H.giro = 0; H.pronti = [];
      var sec = (H.R.tempo || T_LIBERO) + (H.R.indizi === "voce" && H.turno <= 1 ? T_LEGGI : 0);
      scade(sec); dopo(sec * 1000, iniziaVoto); bd();
    }
    function iniziaVoto() {
      if (H.passo !== "discuti") return;
      H.passo = "voto"; H.voti = {}; H.pronti = []; H.ballo = null;
      scade(T_VOTO); dopo(T_VOTO * 1000, chiudiVoto); bd();
    }
    function voto(id, chi) {
      if (H.passo !== "voto" || chi === id || eFuori(id) || eFuori(chi)) return;
      if (H.ballo && H.ballo.indexOf(chi) < 0) return;   // al ballottaggio si vota solo tra i pari
      var q = pById(chi); if (!q) return;
      H.voti[id] = chi;
      controlla(); bd();
    }
    function chiudiVoto() {
      if (H.passo !== "voto") return;
      if (aspettaChiDorme(chiudiVoto)) return;
      var n = H.players.length;
      H.vv = H.players.map(function (p) { return H.voti[p.id] != null ? iDi(H.voti[p.id]) : null; });
      H.V = contaVoti(n, H.vv);
      var acc = H.V.accusato >= 0 ? H.players[H.V.accusato].id : null, conte = {};
      H.players.forEach(function (p, i) { conte[p.id] = H.V.conte[i]; });
      if (H.elim) return chiudiVotoElim(conte);
      H.rAcc = acc == null ? null : H.seg.imps.indexOf(acc) >= 0 ? "impostore" : acc === H.seg.spia ? "spia" : "innocente";
      H.spoglio = { conte: conte, piu: H.V.piu.map(function (i) { return H.players[i].id; }), acc: acc, da: daChiVoti(), ruolo: null,
        ordine: H.ordine.concat(H.players.map(function (p) { return p.id; }).filter(function (id) { return H.ordine.indexOf(id) < 0 && conte[id]; })) };
      H.passo = "spoglio"; H.giro = 0;
      tempiSpoglio();
    }
    // lo spoglio: i voti (350 ms l'uno), poi «Sara era…» col rullo, e SOLO allora il ruolo va nella foto (svelaAcc). Il rullo dura
    // uguale per ogni esito; a eliminazione dalla seconda uscita della mano è più corto (corto: lo sanno anche i telefoni)
    function tempiSpoglio() {
      var sp = H.spoglio, base = 1000 + sp.ordine.length * 350;
      if (sp.acc == null) { H.scadenza = Date.now() + base + 2600; bd(); return dopo(base + 2600, H.elim ? dopoSpoglioElim : dopoSpoglio); }
      sp.corto = H.elim && H.fuori.length > 0 ? 1 : undefined;
      var r = sp.corto ? RULLO_CORTO : RULLO;
      H.scadenza = Date.now() + base + r + 2600; bd();
      dopo(base + r, svelaAcc);
    }
    function svelaAcc() {
      var sp = H.spoglio; if (H.passo !== "spoglio" || !sp) return;
      var poi = H.elim ? dopoSpoglioElim : dopoSpoglio;
      if (sp.acc == null || sp.ruolo) return poi();
      sp.ruolo = H.rAcc; H.scadenza = Date.now() + 2600; bd();
      dopo(2600, poi);
    }
    // 🗳️ chi ha votato chi, per lo spoglio (scelta E): id votato -> [chi l'ha votato], nell'ordine dei giocatori
    function daChiVoti() {
      var da = {};
      H.players.forEach(function (p) { var c = H.voti[p.id]; if (c != null) (da[c] = da[c] || []).push(p.id); });
      return da;
    }
    // dopo lo spoglio (non a eliminazione): il più votato è l'impostore → l'ultima possibilità, se no la mano si chiude
    function dopoSpoglio() {
      if (H.passo !== "spoglio") return;
      if (H.elim) return dopoSpoglioElim();
      var acc = H.spoglio ? H.spoglio.acc : null;
      if (acc != null && H.seg.imps.indexOf(acc) >= 0) iniziaUltima(acc); else chiudiMano(false);
    }
    // ----- 🔪 a eliminazione: lo spoglio decide chi esce (o pareggio, ballottaggio, sorte) -----
    function chiudiVotoElim(conte) {
      // si potevano votare: quelli ancora dentro (al ballottaggio solo i pari), nell'ordine del giro
      var cand = H.ballo ? H.ballo.slice() : H.ordine.filter(function (id) { return !eFuori(id) && pById(id); });
      if (!H.ballo) vivi().forEach(function (p) { if (cand.indexOf(p.id) < 0) cand.push(p.id); });
      var candI = cand.map(iDi);
      var dec = decidiElim(H.V, !!H.ballo, H.pari, candI);
      H.players.forEach(function (p) { H.ricevuti[p.id] = (H.ricevuti[p.id] || 0) + (conte[p.id] || 0); });
      var acc = dec.acc >= 0 ? H.players[dec.acc].id : null, ballo = dec.ballo ? dec.ballo.map(function (i) { return H.players[i].id; }) : null;
      H.dec = { acc: acc, sorte: !!dec.sorte, ballo: ballo, pari: dec.pari };
      H.rAcc = acc == null ? null : ruoloId(acc) === "imp" ? "impostore" : ruoloId(acc) === "spia" ? "spia" : "innocente";
      H.spoglio = { conte: conte, piu: H.V.piu.map(function (i) { return H.players[i].id; }), acc: acc, elim: true, sorte: !!dec.sorte, ballo: ballo, da: daChiVoti(),
        ruolo: null, ordine: cand, eraBallo: !!H.ballo };
      H.passo = "spoglio"; H.giro = 0;
      tempiSpoglio();
    }
    function dopoSpoglioElim() {
      if (H.passo !== "spoglio") return;
      var dec = H.dec; H.pari = dec.pari;
      if (dec.ballo) {   // secondo pareggio di fila: ballottaggio di 15 secondi solo tra i pari
        H.passo = "voto"; H.voti = {}; H.pronti = []; H.ballo = dec.ballo; H.spoglio = null;
        scade(T_BALLO); dopo(T_BALLO * 1000, chiudiVoto); bd(); return;
      }
      H.ballo = null;
      if (dec.acc == null) { soprElim(); return nuovoTurno(); }   // pareggio: nessuno esce, si rifà il giro
      var acc = dec.acc, r = ruoloId(acc);
      H.fuori.push({ id: acc, ruolo: r, turno: H.turno });
      if (r === "imp") {   // (la parola la vedrà dopo l'ultima possibilità)
        Object.keys(H.voti).forEach(function (v) { if (H.voti[v] === acc) H.giusti[v] = 1; });
        return iniziaUltima(acc);
      }
      privato(acc, segretoGuarda(true));   // chi esce guarda: ora vede tutto tenendo premuto
      soprElim();
      var w = fineElim(vivi().map(function (p) { return p.id; }), H.seg.imps);
      if (w) return chiudiManoElim(w, false, acc);
      iniziaFuori(acc, r);
    }
    function soprElim() { H.seg.imps.forEach(function (id) { if (!H.fuori.some(function (f) { return f.id === id; })) H.sopr[id] = (H.sopr[id] || 0) + 1; }); }
    // chi è uscito: il ruolo in grande, col conto alla rovescia e «⏩ Avanti» (si va avanti subito se lo tocca più di metà)
    function iniziaFuori(id, r, sbaglia) {
      H.ultimoFuori = { id: id, ruolo: r, turno: H.turno, sbaglia: !!sbaglia };
      H.passo = "fuori"; H.giro = 0; H.pronti = [];
      scade(T_FUORI); dopo(T_FUORI * 1000, nuovoTurno); bd();
    }
    function nuovoTurno() {
      if (H.fase !== "gioco") return;
      H.turno++; H.ballo = null; H.cor = {}; H.voti = {}; H.pronti = []; H.V = H.vv = H.spoglio = H.ultima = H.dec = null;
      // l'ordine del giro: solo chi è dentro, e a ogni giro apre il seguente
      var dentro = (H.ordine0 || H.ordine).filter(function (id) { return pById(id) && !H.fuori.some(function (f) { return f.id === id; }); });
      var sh = dentro.length ? (H.turno - 1) % dentro.length : 0;
      H.ordine = dentro.slice(sh).concat(dentro.slice(0, sh));
      if (H.R.indizi === "voce") iniziaDiscuti(); else iniziaIndizi(1);
    }
    function chiudiManoElim(vince, indovinato, ultimo) {
      var S = H.seg, chi = H.players.map(function (p) { return p.id; });
      var pm = puntiElim(chi, S.imps, S.spia, vince, H.sopr, H.fuori.map(function (f) { return f.id; }));
      H.players.forEach(function (p) { p.piu = pm[p.id] || 0; p.punti += p.piu; });
      var chiInd = indovinato && H.ultima ? (pById(H.ultima.chi) || {}).nome : null;
      var te = testiFineElim(vince, S.imps.length, indovinato, chiInd), c = catDi(S.cat);
      H.esito = { elim: true, vince: vince, titolo: te.titolo, icona: te.icona, sotto: te.sotto, imp: S.imps[0], imps: S.imps, spia: S.spia, parola: S.parola, simile: S.simile, aiuto: S.aiuto,
        cat: c ? c.icona + " " + c.nome : "", fuori: H.fuori.slice(), ultimo: ultimo ? { id: ultimo, ruolo: ruoloId(ultimo) } : null, indovinato: !!indovinato,
        ricevuti: H.ricevuti, giusti: H.giusti, iniziante: (H.ordine0 || H.ordine)[0] || null, ultima: H.R.mani > 0 && H.mano >= H.R.mani, prima: H.mano === 1, giocano: chi };
      H.passo = "esito"; H.giro = 0; H.pronti = []; H.ballo = null;
      scade(T_ESITO); dopo(T_ESITO * 1000, avantiEsito); bd();
    }
    // l'impostore scoperto ha un'ultima possibilità: indovinare la parola tra 6
    function iniziaUltima(chi) {
      if (chi == null) chi = H.seg.imp;
      // (🎯 in 3 giocatori due tentativi: quanti erano nella mano, anche se uno nel frattempo è uscito)
      H.ultima = { chi: chi, scelte: scelteUltima(H.cats, H.seg.cat, H.seg.parola, H.seg.simile), scelto: null, giusto: null,
        prove: proveUltima((H.ordine0 || H.ordine).length, H.seg.imps.length), no: [] };
      H.passo = "ultima"; H.giro = 0;
      var q = pById(chi), sec = q && !q.via ? T_ULTIMA + (q.dorme ? T_DORME : 0) : 4;   // (se è uscito, si aspetta poco; 📱 se ha il telefono bloccato, di più)
      scade(sec); dopo(sec * 1000, function () { indovina(chi, null, true); }); bd();
      if (ultimaSegreta()) privato(chi, segretoDi(chi));   // le 6 parole solo a lui
    }
    function indovina(id, w, scaduto) {
      var u = H.ultima;
      if (H.passo !== "ultima" || !u || id !== u.chi || u.scelto != null) return;
      if (!scaduto && u.scelte.indexOf(w) < 0) return;
      u.no = u.no || [];
      if (!scaduto && u.no.indexOf(w) >= 0) return;   // (già sbagliata)
      // 🎯 in 3, il primo sbaglio non chiude: la parola sbagliata va nella foto (la giusta no) e lui sceglie di nuovo,
      // con almeno 10 secondi
      if (!scaduto && w !== H.seg.parola && u.no.length + 1 < (u.prove || 1)) {
        u.no.push(w);
        if (H.scadenza - Date.now() < 10000) { scade(10); dopo(10000, function () { indovina(id, null, true); }); }
        bd(); return;
      }
      u.scelto = scaduto ? "" : w; u.giusto = !scaduto && w === H.seg.parola;
      // a eliminazione, se resta dentro un altro impostore la parola NON si svela (la saprebbe anche lui)
      u.svela = !H.elim || u.giusto || !!fineElim(vivi().map(function (p) { return p.id; }), H.seg.imps);
      scade(3); bd();
      dopo(3000, dopoIndovina);
    }
    // la parola dell'ultima possibilità è stata scelta (o il tempo è finito): si va avanti
    function dopoIndovina() {
      var u = H.ultima; if (H.passo !== "ultima" || !u || u.scelto == null) return;
      if (H.elim) dopoUltimaElim(u); else chiudiMano(u.giusto);
    }
    function dopoUltimaElim(u) {
      if (H.passo !== "ultima") return;
      if (u.giusto) return chiudiManoElim("imp", true, null);   // ha indovinato: vince lui (vincono gli impostori)
      privato(u.chi, segretoGuarda(true));   // ora che ha provato, guarda come gli altri fuori
      soprElim();
      var w = fineElim(vivi().map(function (p) { return p.id; }), H.seg.imps);
      if (w) return chiudiManoElim(w, false, null);
      iniziaFuori(u.chi, "imp", true);   // ne resta un altro: si svela e si va avanti
    }
    function chiudiMano(indovinato) {
      if (H.passo !== "spoglio" && H.passo !== "ultima") return;
      var S = H.seg, n = H.players.length, imp = S.imps.map(iDi), spia = S.spia ? iDi(S.spia) : -1;
      var pm = puntiMano(n, H.vv, imp, spia, H.V.accusato, !!indovinato);
      H.players.forEach(function (p, i) { p.piu = pm[i]; p.punti += pm[i]; });
      var te = testiEsito(H.V.accusato, imp, spia, !!indovinato), c = catDi(S.cat);
      H.esito = { titolo: te.titolo, icona: te.icona, sotto: te.sotto, imp: S.imp, imps: S.imps, spia: S.spia, parola: S.parola, simile: S.simile, aiuto: S.aiuto,
        cat: c ? c.icona + " " + c.nome : "", voti: H.voti, conte: H.spoglio.conte, acc: H.spoglio.acc, indovinato: !!indovinato,
        iniziante: H.ordine[0] || null, ultima: H.R.mani > 0 && H.mano >= H.R.mani, prima: H.mano === 1, giocano: H.players.map(function (p) { return p.id; }) };
      H.passo = "esito"; H.giro = 0; H.pronti = [];
      scade(T_ESITO); dopo(T_ESITO * 1000, avantiEsito); bd();
    }
    // «🗳️ Votiamo» e «⏩ Avanti»: si va avanti subito se lo tocca più di metà (k = il momento giusto: un tocco vecchio non vale)
    function avanti(id, k) {
      if (k && k !== chiave()) return;
      if (H.passo !== "discuti" && H.passo !== "esito" && H.passo !== "fuori") return;
      if (eFuori(id)) return;   // chi è fuori guarda: non decide
      if (H.pronti.indexOf(id) < 0) H.pronti.push(id);
      if (prontiVeri().length >= servono()) { if (Date.now() >= H.respiro) return passoPronti(); controlla(); }   // (nel respiro: dopo)
      bd();
    }
    function passoPronti() { if (H.passo === "discuti") iniziaVoto(); else if (H.passo === "fuori") nuovoTurno(); else avantiEsito(); }
    function avantiEsito() {
      if (H.fase !== "gioco" || H.passo !== "esito") return;
      if (H.R.mani > 0 && H.mano >= H.R.mani) return fine();
      // 📱 chi ha il telefono bloccato da prima di questa mano (non si è visto per una mano intera) non riceve la parola nuova:
      // è come uscito, e se torna rientra. Chi l'ha bloccato in questa mano invece gioca anche la prossima
      var ora = H.partita + "|" + H.mano;
      H.players.forEach(function (p) { if (p.dorme && p.dormeMano !== ora) { p.dorme = false; p.via = true; } });
      if (presenti().length < MIN_ON) return fine();
      nuovaMano();
    }
    // qualcuno ha finito (o è uscito): se ci sono tutti si va avanti senza aspettare il tempo
    // (dopo una ripresa, nei primi secondi di respiro nessun momento si chiude: si ricontrolla quando il respiro finisce)
    var tRespiro = null, uscito = false, chiudo = null;
    function controlla() {
      if (H.fase !== "gioco") return;
      var presto = (H.respiro || 0) - Date.now();
      if (presto > 0) { clearTimeout(tRespiro); tRespiro = setTimeout(function () { tRespiro = null; if (!uscito) controlla(); }, presto + 60); return; }
      var att = attivi();
      // (la chiusura parte UNA volta: chi cambia voto a ripetizione non la sposta più in là)
      if (H.passo === "indizi" && att.every(function (p) { return H.cor[p.id] != null; })) { if (chiudo !== chiave() || !H.to) { chiudo = chiave(); scade(1); dopo(900, chiudiIndizi); } }
      else if (H.passo === "voto" && att.every(function (p) { return H.voti[p.id] != null; })) { if (chiudo !== chiave() || !H.to) { chiudo = chiave(); scade(2); dopo(1500, chiudiVoto); } }
      else if ((H.passo === "discuti" || H.passo === "esito" || H.passo === "fuori") && prontiVeri().length >= servono()) passoPronti();
    }
    function fine() {
      ferma();
      var ord = H.players.slice().sort(function (a, b) { return b.punti - a.punti; });
      H.classifica = ord.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, via: !!p.via, pos: 1 + ord.filter(function (q) { return q.punti > p.punti; }).length }; });
      H.fase = "fine"; H.passo = null; H.scadenza = 0; bd();
      // classifica della serata e XP: i NOMI dei giocatori col loro posto (pari merito = stesso posto)
      if (t.risultato) t.risultato(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    // "Nuova partita": stessa stanza, stessi amici, tutti tornano nella saletta (chi guardava nella Sala resta a guardare)
    function nuova() {
      if (H.fase !== "fine") return;
      ferma(); H.fase = "lobby"; H.passo = null; H.mano = 0; H.classifica = null;
      H.seg = H.V = H.vv = H.spoglio = H.ultima = H.esito = null; H.ordine = []; H.ind = {}; H.cor = {}; H.voti = {}; H.pronti = []; H.scadenza = 0;
      H.elim = false; H.turno = 0; H.fuori = []; H.pari = 0; H.ballo = null; H.ultimoFuori = null; H.dec = null;
      H.players = presenti().filter(function (p) { return !p.dorme; });   // (📱 chi ha il telefono bloccato rientra col suo join)
      // chi tiene la partita è il primo (in saletta ha la corona); se l'ha presa guardando (host di riserva), si siede
      if (!pById(IO)) {
        var g0 = H.guarda.filter(function (x) { return x.id === IO; })[0];
        H.guarda = H.guarda.filter(function (x) { return x.id !== IO; });
        H.players.push({ id: IO, nome: (g0 && g0.nome) || t.nomeProfilo() || nomeHost, omino: t.mioOmino((g0 && g0.nome) || nomeHost), punti: 0, piu: 0 });
      }
      // ✋ chi era arrivato tardi (e aspettava la mano dopo) si siede in saletta: il suo id era nella foto, il join non lo ripete
      var tardi = H.tardi, info = H.tardiI; H.tardi = []; H.tardiI = {};
      tardi.forEach(function (id) { var x = info[id]; if (x && !pById(id) && H.players.length < MAX_ON) H.players.push({ id: id, nome: x.nome, omino: x.omino || null, punti: 0, piu: 0 }); });
      H.players.sort(function (a, b) { return (b.id === IO) - (a.id === IO); });
      H.players.forEach(function (p) { p.punti = 0; p.piu = 0; });
      bd();   // (in saletta bd() fa t.ricorda(null): niente da riprendere)
    }
    t.onRivincita = nuova;

    // ----- la ripresa: ogni momento continua col tempo che restava (mai troppo poco), con almeno 5 secondi di respiro
    // (gli amici intanto rientrano). I punti si danno solo a fine mano (chiudiMano): una mano già chiusa resta chiusa,
    // e sulla classifica finale si resta lì (t.risultato l'aveva già dato chi teneva la partita)
    function riprendi() {
      tAttesi = setTimeout(function () { tAttesi = null; if (!uscito) Object.keys(attesi).forEach(function (id) { addio(id, true); }); }, 15000);   // (📱 forse ha solo il telefono bloccato)
      // i trofei di questa mano li avevo già contati prima di ricaricare
      if (!R0.daRiserva && H.passo === "esito") MEM.fatti[H.codice + "|" + chiave()] = 1;
      if (H.fase !== "gioco") { H.scadenza = 0; return bd(); }
      var ora = Date.now(), resta = H.scadenza ? R0.ora(H.scadenza) - ora : 0, p = H.passo, u = H.ultima, ms, fn;
      function almeno(sec) { return Math.max(resta, sec * 1000); }
      H.rip++; H.respiro = ora + 5000;
      if (p === "indizi") { ms = almeno(12); fn = chiudiIndizi; }
      else if (p === "discuti") { ms = almeno(10); fn = iniziaVoto; }
      else if (p === "voto") { ms = almeno(12); fn = chiudiVoto; }
      else if (p === "spoglio") { ms = almeno(5); fn = svelaAcc; }
      else if (p === "ultima" && u && u.scelto == null) { ms = almeno(10); fn = function () { indovina(u.chi, null, true); }; }
      else if (p === "ultima" && u) { ms = almeno(5); fn = dopoIndovina; }
      else if (p === "fuori") { ms = almeno(6); fn = nuovoTurno; }
      else if (p === "esito") { ms = almeno(6); fn = avantiEsito; }
      else { H.mano = Math.max(0, H.mano - 1); ms = 5000; fn = nuovaMano; }   // (un momento che non c'è: la mano si rifà, nessun punto dato)
      H.scadenza = ora + ms; dopo(ms, fn);
      // il mio segreto (la mia parola, o quello di chi guarda): gli altri lo riavranno col loro join
      if (H.seg) { if (pById(IO)) privato(IO, segretoDi(IO)); else privato(IO, segretoSpettatore(IO, true)); }   // (✋ arrivato tardi: solo la parola)
      bd();
      controlla();   // (se c'erano già tutti: si va avanti appena finisce il respiro)
    }

    var cbHost = { sonoHost: true, myId: IO, seg: null, mio: {}, vm: null, chiedi: null,
      onComincia: comincia, onNuova: nuova,
      onIndizio: function (w) { indizio(IO, w); },
      onVoto: function (chi) { voto(IO, chi); },
      onAvanti: function (k) { avanti(IO, k); },
      onIndovina: function (w) { indovina(IO, w); },
      onBasta: function () { if (H.fase === "gioco" && H.passo === "esito") fine(); },
      onTema: function (id) {
        H.R.tema = id;
        var m = leggi(CHIAVE_REGOLE) || {}; m.tema = id; m.v = VERS_REGOLE; scrivi(CHIAVE_REGOLE, m);
        bd();
      },
      cats: function () { return H.cats; },
      onEsci: function () {
        // uscito apposta: niente da riprendere (t.ricorda(null)), poi si chiude la stanza
        function via() { uscito = true; ferma(); clearTimeout(tAttesi); clearTimeout(tRespiro); t.ricorda(null); rete.chiudi(); t.esci(); }
        // (dalla saletta il core ha già chiesto "Chiudere la stanza per tutti?")
        if (H.fase === "gioco") return t.conferma("Chiudere la partita per tutti?", "Gli amici tornano alla home.", "Chiudi", via);
        via();
      } };
    window.__impHost = { H: function () { return H; }, io: IO };   // (per le prove: passo5/impostore.js)
    if (riprendo) riprendi(); else bd();
  }

  // =========================================================
  //  ONLINE — OSPITE: disegna le foto dell'host e manda solo le sue mosse
  // =========================================================
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var S = { rete: null, nome: "", chiesto: 0 };
    function invia(m) { if (S.rete) S.rete.invia(m); }
    var cb = { sonoHost: false, myId: null, seg: null, mio: {}, vm: null,
      onIndizio: function (w) { invia({ t: "indizio", testo: w }); },
      onVoto: function (chi) { invia({ t: "voto", chi: chi }); },
      onAvanti: function (k) { invia({ t: "avanti", k: k }); },
      onIndovina: function (w) { invia({ t: "indovina", w: w }); },
      // la mia parola non è arrivata (pagina ricaricata, messaggio perso): la richiedo all'host, al massimo ogni 2,5 secondi
      chiedi: function () { if (!S.rete || Date.now() - S.chiesto < 2500) return; S.chiesto = Date.now(); invia({ t: "chiedi" }); },
      onEsci: function () {
        function via() { if (S.rete) S.rete.chiudi(); t.esci(); }
        if (cb.vm && cb.vm.fase === "gioco" && trova(cb.vm, cb.myId)) return t.conferma("Uscire dalla partita?", null, "Esci", via);
        via();
      } };
    if (t.nomeProfilo()) { S.nome = t.nomeProfilo(); collega(); } else chiediNome();   // col profilo si entra da soli
    function chiediNome() {
      var s = t.schermata({ icona: "🕵️", titolo: "Entra nella partita", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      var input = t.el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      s._contenuto.appendChild(input);
      s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () {
        try { SG.audioCtx && SG.audioCtx(); } catch (e) {}
        S.nome = (input.value || "").trim().slice(0, 16) || "Amico"; collega();
      } }));
      t.mostra(s);
    }
    function collega() {
      attesa();
      S.rete = SGNet.entra(codice, {
        // il "join" lo ripete il collegamento finché il mio id non compare nella foto dell'host
        onAperto: function (id) { cb.myId = id; S.rete.invia({ t: "join", nome: S.nome, omino: t.mioOmino(S.nome), viste: vistePerJoin() }); },
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== cb.myId) return;   // era per un altro telefono
          if (m.t === "vm") {
            if (m.vm && m.vm.passo === "esito") segnaVista(m.vm.esito);
            disegna(t, m.vm, cb);
            if (m.vm.fase === "gioco" && !(cb.seg && cb.seg.k === m.vm.partita + "|" + m.vm.mano)) cb.chiedi();
          }
          else if (m.t === "seg" || m.t === "no") riceviPrivato(cb, m);
        },
        onChiuso: function (perche) { errore(t, perche && perche.sparito ? "L'host non è tornato: la stanza è chiusa." : "L'host ha chiuso la partita."); },
        // SOLO se il primo collegamento non è riuscito: si riprova (dopo, la rete che salta la gestisce il core)
        onErrore: function () { if (S.rete) S.rete.chiudi(); erroreRete(t, "Non riesco a entrare nella stanza.", collega); }
      });
      if (!S.rete) senzaRete(t);
    }
    function attesa() {
      var s = t.schermata({ icona: "🕵️", titolo: "Entro nella partita…", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:24px", text: "Collegamento in corso…" }));
      t.mostra(s);
    }
  }

  // un messaggio solo per questo telefono: il segreto della mano, o "non puoi scrivere la tua parola"
  function riceviPrivato(cb, m) {
    if (m.t === "seg") {
      cb.seg = m;
      if (UI && UI.cb === cb && cb.vm && cb.vm.fase === "gioco") { aggiornaCarta(UI, cb.vm, cb); if (m.ult && UI.fase && UI.fase.agg) UI.fase.agg(cb.vm); }
      return;
    }
    if (m.t === "no") {
      cb.mio.ind = null; avviso(m.testo); vibra(30);
      if (UI && UI.cb === cb && UI.fase && UI.fase.zona) UI.fase.zona();
    }
  }

  // =========================================================
  //  ONLINE — DISEGNO (uguale per host e ospiti)
  // =========================================================
  var UI = null;   // la schermata di gioco si costruisce UNA volta e poi si aggiorna a pezzi
  var FIN = null;  // la classifica finale già a schermo: le foto che arrivano dopo non la ridisegnano
  function disegna(t, vm, cb) {
    cb.vm = vm;
    if (vm.fase === "lobby") { UI = FIN = null; return lobby(t, vm, cb); }
    if (vm.fase === "fine") {
      UI = null;
      var kf = "fine|" + vm.partita;
      if (FIN && FIN.k === kf && FIN.t === t && document.body.contains(FIN.s)) return;
      FIN = { k: kf, t: t, s: finale(t, vm, cb) };
      return;
    }
    FIN = null;
    if (!UI || UI.t !== t || UI.cb !== cb || !document.body.contains(UI.s)) UI = creaSchermo(t, cb);
    aggiorna(UI, vm, cb);
  }
  function lobby(t, vm, cb) {
    var dentro = vm.players.some(function (p) { return p.id === cb.myId; });
    var guardano = vm.guarda || [], guardo = guardano.some(function (p) { return p.id === cb.myId; });
    // (le regole scelte dall'host le scrive già il core in saletta, "📜 Si gioca così")
    var extra = [];
    if (guardano.length) extra.push(t.el("p", { class: "modulo-nota", text: "👀 Guardano: " + guardano.map(function (p) { return p.id === cb.myId ? "tu" : p.nome; }).join(", ") }));
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: MIN_ON,
      vuoti: Math.max(0, MIN_ON - vm.players.length),   // solo i posti che mancano per cominciare
      giocatori: vm.players.map(function (p, i) { return { id: p.id, nome: p.nome, omino: p.omino || null, host: vm.tiene ? p.id === vm.tiene : i === 0, tu: p.id === cb.myId }; }),   // (la corona a chi tiene la partita)
      extra: extra,
      spettatore: guardo ? "👀 Questa volta guardi" : !cb.sonoHost && !dentro && vm.players.length >= MAX_ON ? "👀 La stanza è piena: guardi la partita" : false,
      attesa: "Aspetta che l'host cominci!", onComincia: cb.onComincia, onEsci: cb.onEsci });
  }

  function creaSchermo(t, cb) {
    stile();
    var el = t.el, s = t.schermata({}); s.classList.add("im-piena");   // schermo intero: niente titolo, niente scorrimento
    var ui = { t: t, s: s, cb: cb, k: null, fase: null, tempoFine: 0, kTempo: null };
    ui.stato = el("div", { class: "im-stato" });
    ui.tempo = el("div", { class: "im-tempo" });
    ui.carta = cartaSegreta(t);
    ui.corpo = el("div", { class: "im-corpo" });
    ui.piede = el("div", { class: "im-piede" });
    ui.avviso = el("div", { class: "im-avviso" });
    var esci = el("button", { class: "im-esci", type: "button", "aria-label": "Esci", text: "‹", onclick: function () { cb.onEsci(); } });
    // 👀 chi guarda soltanto (t.guarda) ha in basso la targhetta del core («👀 Guardi · 😂 · ✕», alta 44 px): le si lascia il
    // posto (nel torneo a eliminazione la targhetta non c'è)
    ui.targa = !!t.guarda && !t.eliminazione;
    s._contenuto.appendChild(el("div", { class: "im-scena" + (ui.targa ? " im-targa" : "") }, [el("div", { class: "im-barra" }, [esci, ui.stato, ui.tempo]), ui.carta.nodo, ui.corpo, ui.piede, ui.avviso]));
    t.mostra(s);
    // il tempo che scorre (solo la scritta) e, se la mia parola non è arrivata, la richiesta all'host
    ui.timer = setInterval(function () {
      if (!document.body.contains(s)) { if (Date.now() - ui.nato > 2000) clearInterval(ui.timer); return; }
      var v = cb.vm;
      if (ui.tempoFine) {
        var r = Math.max(0, Math.ceil((ui.tempoFine - Date.now()) / 1000));
        setTx(ui.tempo, "⏱️ " + Math.floor(r / 60) + ":" + ("0" + (r % 60)).slice(-2));
        ui.tempo.classList.toggle("poco", r <= 10);
        if (r !== ui.ultimoSec && r > 0 && r <= 5 && trova(v, cb.myId)) tic(700);
        ui.ultimoSec = r;
      } else setTx(ui.tempo, "");
      if (cb.chiedi && v && v.fase === "gioco" && !(cb.seg && cb.seg.k === v.partita + "|" + v.mano)) cb.chiedi();
      if (ui.fase && ui.fase.tic) ui.fase.tic();
    }, 250);
    ui.nato = Date.now();
    return ui;
  }

  // la carta segreta: si tiene premuto per vederla (grande quando arriva la parola, poi piccola in alto)
  function cartaSegreta(t) {
    var el = t.el;
    var su = el("div", { class: "im-c-su" }), grande = el("div", { class: "im-c-grande" }), giu = el("div", { class: "im-c-giu" }), socio = el("div", { class: "im-c-socio" });
    var tx = el("span", { class: "im-c-tx" });
    var coperta = el("div", { class: "im-c-coperta" }, [el("span", { class: "im-c-dito", text: "👆" }), tx]);
    var nodo = el("div", { class: "im-carta" }, [coperta, el("div", { class: "im-c-dentro" }, [su, grande, giu, socio])]);
    var premuto = false;
    nodo.addEventListener("pointerdown", function (e) {
      e.preventDefault(); premuto = true; nodo.classList.add("su");
      try { nodo.setPointerCapture(e.pointerId); } catch (x) {}
    });
    function lascia() { if (!premuto) return; premuto = false; nodo.classList.remove("su"); }
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (ev) { nodo.addEventListener(ev, lascia); });
    nodo.addEventListener("contextmenu", function (e) { e.preventDefault(); });   // niente menu col dito premuto a lungo
    return { nodo: nodo, su: su, grande: grande, giu: giu, socio: socio, tx: tx, sig: null };
  }
  function aggiornaCarta(ui, vm, cb) {
    var c = ui.carta, seg = cb.seg && cb.seg.k === vm.partita + "|" + vm.mano ? cb.seg : null, info, cop;
    var me = trova(vm, cb.myId);
    if (!seg) { info = { su: "", grande: "⏳", giu: "" }; cop = me && !me.fuori ? "Arriva la tua parola…" : "Arriva il segreto…"; }
    else if (seg.guarda) {
      var g = seg.guarda;
      info = { su: "Parola: " + g.parola + (g.spia ? " · " + SIM.ico + " «" + g.simile + "»" : g.aiuto === "simile" ? " · l'infiltrato ha «" + g.simile + "»" : ""),
        grande: "🕵️ " + g.imp, giu: g.spia ? SIM.ico + " " + SIM.Nome + ": " + g.spia : "Shh: non dirlo a chi gioca!" };
      cop = g.fuori ? "Sei fuori · tieni premuto: il segreto" : "Tieni premuto: il segreto (guardi)";
    }
    else { info = seg.info; cop = seg.tardi ? "Tieni premuto: la parola degli altri" : "Tieni premuto: la tua parola"; }   // (✋ chi è arrivato tardi vede solo la parola)
    var sig = JSON.stringify([info, cop]);
    if (c.sig === sig) return;
    c.sig = sig;
    setTx(c.su, info.su); setTx(c.grande, info.grande); setTx(c.giu, info.giu); setTx(c.socio, info.socio || ""); setTx(c.tx, cop);
    c.grande.classList.toggle("lunga", String(info.grande).length > 14);
    // (👥 l'altro impostore: una riga in più dentro la carta. La carta coperta è più alta per TUTTI quando ci sono 2 impostori:
    // 22 nov 2026, prima si allungava solo a loro due e chi sbirciava il telefono del vicino vedeva chi era impostore)
    c.nodo.classList.toggle("due", (vm.nImp || 1) > 1);
  }

  var TESTI_PASSO = { indizi: "✍️ Indizi", discuti: "🗣️ Discutete", voto: "🗳️ Si vota", spoglio: "📮 Lo spoglio", ultima: "🎯 Ultima prova", esito: "🏁 Fine mano", fuori: "🚪 Chi esce" };
  function aggiorna(ui, vm, cb) {
    var me = trova(vm, cb.myId), guardo = !me;
    var passo = (vm.passo === "indizi" && vm.giri > 1 ? "✍️ Indizio " + vm.giro + " di " + vm.giri : vm.passo === "voto" && vm.ballo ? "⚖️ Ballottaggio" : (TESTI_PASSO[vm.passo] || "")) +
      (vm.passo === "discuti" && vm.indizi === "voce" ? " a voce" : "");
    var corta = guardo || me.fuori;   // (chi guarda o è fuori ha già la sua icona davanti: si tolgono le parole)
    if (vm.elim && vm.passo !== "esito") passo = (me && me.fuori ? "" : "🔪 ") + "Giro " + vm.turno + " · " + passo;   // a eliminazione conta il giro (la mano si legge a fine mano: insieme non ci stavano, e a chi è fuori restava «🚪 · 1 · 🔪2»)
    setTx(ui.stato, (guardo ? "👀 " : me.fuori ? "🚪 " : "") + (vm.elim && vm.passo !== "esito" ? "" : (vm.mani > 0 ? (corta ? vm.mano + "/" + vm.mani : "Mano " + vm.mano + "/" + vm.mani) : (corta ? "" : "Mano ") + vm.mano) + " · ") + passo);
    // il tempo: si riparte a ogni momento nuovo (e si corregge se l'host l'ha accorciato)
    var conTempo = vm.passo === "indizi" || vm.passo === "discuti" || vm.passo === "voto" || (vm.passo === "ultima" && vm.ultima && vm.ultima.scelto == null);
    if (!conTempo) ui.tempoFine = 0;
    else {
      var fineNuova = Date.now() + (vm.resta || 0) * 1000;
      if (ui.kTempo !== vm.k || !ui.tempoFine || Math.abs(fineNuova - ui.tempoFine) > 1600) ui.tempoFine = fineNuova;
    }
    ui.kTempo = vm.k;
    // la carta: grande quando la parola è appena arrivata, nascosta a fine mano (le parole sono svelate)
    var primo = ((vm.passo === "indizi" && vm.giro === 1) || (vm.passo === "discuti" && vm.indizi === "voce")) && !(vm.elim && vm.turno > 1);
    ui.carta.nodo.classList.toggle("grande", primo);
    ui.carta.nodo.hidden = vm.passo === "esito" || vm.passo === "fuori";
    aggiornaCarta(ui, vm, cb);
    // il momento della mano: si costruisce una volta (quando cambia), poi si aggiornano solo i pezzi
    if (vm.k !== ui.k) {
      ui.k = vm.k;
      ui.t.svuota(ui.corpo); ui.t.svuota(ui.piede);
      var f = { indizi: fIndizi, discuti: fDiscuti, voto: fVoto, spoglio: fSpoglio, ultima: fUltima, esito: vm.esito && vm.esito.elim ? fEsitoElim : fEsito, fuori: fFuori }[vm.passo];
      ui.fase = (f && f(ui, vm, cb)) || {};
      ui.corpo.scrollTop = 0;
      // 🎯 al centro quando c'è posto (scelta A): tutti i momenti tranne gli indizi, dove si scrive e c'è la tastiera
      stringiNomi(ui.corpo.querySelectorAll(".im-nome,.im-vb>b"), 12);
      ui.corpo.classList.toggle("im-centro", vm.passo !== "indizi");   // (non «centro»: nello stile dell'app .centro centra anche le scritte)
    }
    if (ui.fase.agg) ui.fase.agg(vm);
    if (ui.pGuarda && ui.piede.contains(ui.pGuarda)) setTx(ui.pGuarda, testoGuarda(ui, vm, cb));
  }

  // ---- pezzi comuni dei momenti ----
  function titolo(el, testo, sotto) { return el("div", { class: "im-tit" }, [el("b", { text: testo }), sotto ? el("small", { text: sotto }) : null]); }
  // chi guarda: una riga e le faccine
  function testoGuarda(ui, vm, cb) {
    var scelto = (vm.guarda || []).some(function (x) { return x.id === cb.myId; }), me = trova(vm, cb.myId);
    // ✋ arrivato a partita cominciata: entra alla prossima mano (all'ultima mano: alla prossima partita)
    var aspetto = (vm.prossimi || []).indexOf(cb.myId) >= 0, ultima = vm.mani > 0 && (vm.mano || 0) >= vm.mani;
    return me && me.fuori ? "🚪 Sei fuori: guardi (tieni premuto in alto per il segreto)"
      : ui.targa ? "👀 Guardi soltanto: tieni premuto in alto per il segreto"
      : aspetto ? "👀 Guardi: giochi dalla prossima " + (ultima ? "partita" : "mano") + " (tieni premuto in alto per la parola)"
      : scelto ? "👀 Questa volta guardi: tieni premuto in alto per il segreto" : "👀 Guardi: alla prossima partita giochi anche tu";
  }
  function piedeGuarda(ui, vm, cb) {
    // (la riga si aggiorna a ogni foto: chi arriva a metà di un momento entra nei «prossimi» qualche istante dopo)
    ui.pGuarda = ui.t.el("p", { class: "im-conto", text: testoGuarda(ui, vm, cb) });
    ui.piede.appendChild(ui.pGuarda);
    faccine(ui);
  }
  // gioca davvero in questo momento: è in partita e (a eliminazione) non è fuori
  function giocoIo(vm, cb) { var me = trova(vm, cb.myId); return me && !me.fuori ? me : null; }
  function faccine(ui) { if (ui.targa) return null; var f = ui.t.faccine(); if (f) ui.piede.appendChild(f); return f; }   // (👀 chi guarda col link le ha nella targhetta del core)
  // il tasto "più di metà": «🗳️ Votiamo» / «⏩ Avanti» con quanti l'hanno toccato (il mio tocco resta segnato)
  function tastoPronti(ui, vm, cb, testo, fatto) {
    var el = ui.t.el, me = trova(vm, cb.myId), k = vm.k; if (!me || me.via || me.fuori) return null;
    var tx = el("span", { class: "tx", text: testo }), q = el("span", { class: "quanti" });
    var b = el("button", { class: "btn btn-primario im-pronto", type: "button", onclick: function () {
      if (b.disabled) return;
      cb.mio.pronto = k; agg(cb.vm || vm); cb.onAvanti(k);
    } }, [tx, q]);
    function agg(v) {
      var l = v.pronti || [], mio = cb.mio.pronto === k || l.indexOf(cb.myId) >= 0, n = l.length + (mio && l.indexOf(cb.myId) < 0 ? 1 : 0);
      var manca = Math.max(0, (v.servono || 1) - n);   // (22 nov 2026: prima «0 su 3», sembrava il numero dei giocatori)
      setTx(q, manca ? (manca > 1 ? "ne mancano " + manca : "ne manca 1") : "");
      setTx(tx, mio ? fatto : testo);
      b.disabled = mio;
    }
    agg(vm);
    ui.piede.appendChild(b);
    return { agg: agg };
  }
  function riempiIndizi(el, box, lista, nuovo, k) {
    // da 3 indizi il più nuovo va per primo: se la riga si taglia, sparisce uno vecchio e non quello appena svelato
    var ordine = lista.map(function (w, g) { return g; });
    if (lista.length > 2) ordine.reverse();
    ordine.forEach(function (g) {
      var w = lista[g];
      var ch = el("b", { class: "im-w" + (nuovo && g === lista.length - 1 ? " nuova" : "") + (g === lista.length - 1 && lista.length > 1 ? " ultimo" : "") + (w ? "" : " vuota"), text: w || "—" });
      if (nuovo && g === lista.length - 1) ch.style.animationDelay = (k * 0.22) + "s";   // svelati tutti insieme, uno dopo l'altro
      box.appendChild(ch);
    });
  }
  // gli indizi di tutti, nell'ordine del giro (correnti: ✍️/✅ di chi sta scrivendo)
  function listaIndizi(ui, vm, cb, correnti, nuovi) {
    var el = ui.t.el, ids = (vm.ordine || []).filter(function (id) { return trova(vm, id); });
    // a eliminazione anche chi è fuori, in fondo, col suo ruolo e i suoi indizi di prima (grigio)
    var fuori = vm.elim ? (vm.fuori || []).filter(function (f) { return trova(vm, f.id) && ids.indexOf(f.id) < 0; }) : [];
    var tutti = ids.concat(fuori.map(function (f) { return f.id; }));
    var box = el("div", { class: "im-lista" + (tutti.length > 6 ? " fitta" : "") }), righe = {};
    tutti.forEach(function (id, k) {
      var p = trova(vm, id), ind = el("span", { class: "im-ind" }), segno = el("span", { class: "im-segno" }), f = fuori.filter(function (x) { return x.id === id; })[0];
      riempiIndizi(el, ind, (vm.ind && vm.ind[id]) || [], nuovi && !f, k);
      var r = el("div", { class: "im-riga" + (id === cb.myId ? " io" : "") + (f ? " fuori" : "") }, [el("span", { class: "im-nome", text: (f ? iconaRuolo(f.ruolo) + " " : "") + (id === cb.myId ? "Tu" : p.nome) }), ind, segno]);
      box.appendChild(r); righe[id] = { r: r, segno: segno, f: f };
    });
    return { nodo: box, agg: function (v) {
      tutti.forEach(function (id) {
        var p = trova(v, id) || {}, x = righe[id];
        setTx(x.segno, x.f ? "🚪" : p.via ? "🚪" : correnti && (v.scritto || []).indexOf(id) >= 0 ? "✅" : p.dorme ? "📱" : p.forse ? "📶" : correnti ? "✍️" : "");
        x.r.classList.toggle("via", !!p.via);
      });
    } };
  }
  // quanti giocano davvero in questo momento (presenti e, a eliminazione, non fuori)
  function attiviVm(v) { return presentiVm(v).filter(function (p) { return !p.fuori; }); }
  // 📱 «⏳ Aspettiamo Giulia e Luca 📱»: chi ha il telefono bloccato e non ha ancora fatto (fatti = gli id che hanno fatto)
  function aspettiamo(v, fatti, myId) {
    var l = attiviVm(v).filter(function (p) { return p.dorme && p.id !== myId && (fatti || []).indexOf(p.id) < 0; }).map(function (p) { return p.nome; });
    if (!l.length) return "";
    return " · ⏳ Aspettiamo " + (l.length > 1 ? l.slice(0, -1).join(", ") + " e " + l[l.length - 1] : l[0]) + " 📱";
  }
  // "In gioco: 🕵️ 1 infiltrato · 🎭 1 spia" (a eliminazione anche quanti sono ancora dentro)
  function testoRuoli(vm) {
    var n = vm.nImp || 1, s = "In gioco: 🕵️ " + n + (n > 1 ? " infiltrati" : " infiltrato") + (vm.conSpia ? " · " + SIM.ico + " " + SIM.un + (vm.spiaNonSa ? " (non\u00a0lo\u00a0sa!)" : "") : "");
    if (vm.elim && (vm.fuori || []).length) s += " · 🚪 " + vm.fuori.length + " fuori";
    return s;
  }
  function haIndizi(vm) { return vm.ind && Object.keys(vm.ind).length > 0; }

  // ---- ✍️ gli indizi: si scrive di nascosto, si svelano tutti insieme al giro dopo ----
  function fIndizi(ui, vm, cb) {
    var el = ui.t.el, me = giocoIo(vm, cb), k = vm.k, dopoIl1 = vm.giro > 1 || (vm.elim && vm.turno > 1);
    ui.corpo.appendChild(me ? titolo(el, dopoIl1 ? "✍️ Un altro indizio" : "✍️ Scrivi un indizio",
      vm.elim && vm.turno > 1 ? "Stessa parola: ecco gli indizi dei giri prima, scrivine uno nuovo" : vm.giro > 1 ? "Ecco gli indizi di prima: scrivine un altro, diverso" : "Una parola legata alla tua, senza dirla: si svelano tutti insieme")
      : titolo(el, dopoIl1 ? "✍️ Scrivono un altro indizio" : "✍️ Scrivono un indizio", "Di nascosto: si svelano tutti insieme"));
    var zona = el("div", { class: "im-scrivi" });
    if (me) ui.corpo.appendChild(zona);
    var lista = listaIndizi(ui, vm, cb, true, dopoIl1);
    ui.corpo.appendChild(lista.nodo);
    var conto = el("p", { class: "im-conto" });
    ui.piede.appendChild(conto);
    if (!me) piedeGuarda(ui, vm, cb);
    var disegnato = null;
    function zonaScrivi() {
      if (!me) return;
      var v = cb.vm || vm, mio = cb.mio.ind && cb.mio.ind.k === k ? cb.mio.ind : null;
      var gia = !mio && (v.scritto || []).indexOf(cb.myId) >= 0;   // (rientrato: l'avevo già scritto)
      var stato = mio ? "m:" + mio.testo : gia ? "gia" : "scrivi";
      if (stato === disegnato) return;
      disegnato = stato;
      ui.t.svuota(zona);
      if (mio || gia) {
        zona.appendChild(el("div", { class: "im-fatto" }, [el("span", { text: mio ? "✅ Hai scritto «" + mio.testo + "»" : "✅ Hai scritto il tuo indizio" }),
          el("button", { class: "im-cambia", type: "button", text: "✏️ Cambia", onclick: function () { cb.mio.ind = null; disegnato = null; cb.mio.cambio = k; zonaScrivi(); } })]));
        return;
      }
      var inp = el("input", { type: "text", class: "im-input", maxlength: "24", placeholder: "Il tuo indizio", autocomplete: "off", autocapitalize: "none", enterkeyhint: "send" });
      var b = el("button", { class: "btn btn-primario im-invia", type: "button", text: "Invia" });
      function manda() {
        var w = pulisciIndizio(inp.value);
        if (!w) { inp.focus(); return; }
        var sg = cb.seg && cb.seg.k === v.partita + "|" + v.mano ? cb.seg : null;
        if (sg && sg.mia && svelaParola(w, sg.mia)) { avviso("🙊 Non puoi scrivere la tua parola!"); vibra(30); return; }
        cb.mio.ind = { k: k, testo: w, quando: Date.now() };
        try { inp.blur(); } catch (e) {}
        cb.onIndizio(w); zonaScrivi();
      }
      b.addEventListener("click", manda);
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); manda(); } });
      zona.appendChild(inp); zona.appendChild(b);
      if (cb.mio.cambio === k) { cb.mio.cambio = null; try { inp.focus(); } catch (e) {} }
    }
    zonaScrivi();
    return { zona: zonaScrivi, agg: function (v) {
      lista.agg(v);
      setTx(conto, "✍️ " + (v.scritto || []).length + " su " + attiviVm(v).length + " hanno scritto" + aspettiamo(v, v.scritto, cb.myId));
      // l'indizio non è arrivato all'host (rete saltata): lo rimando
      var mio = cb.mio.ind;
      if (mio && mio.k === k && (v.scritto || []).indexOf(cb.myId) < 0 && Date.now() - mio.quando > 3000) { mio.quando = Date.now(); cb.onIndizio(mio.testo); }
      zonaScrivi();
    } };
  }

  // ---- 🗣️ la discussione: gli indizi svelati (o il giro a voce), poi «🗳️ Votiamo» ----
  function fDiscuti(ui, vm, cb) {
    var el = ui.t.el, me = giocoIo(vm, cb), voce = vm.indizi === "voce";
    var ruoli = testoRuoli(vm);
    var lista = null;
    if (voce) {
      var ini = trova(vm, (vm.ordine || [])[0]);
      ui.corpo.appendChild(titolo(el, "🗣️ A turno, a voce", vm.elim && vm.turno > 1 ? "Stessa parola: ognuno dice UNA parola nuova. Poi discutete: chi esce?"
        : "Ognuno dice UNA parola legata alla sua, senza svelarla. Poi discutete: chi bluffa?"));
      ui.corpo.appendChild(el("div", { class: "im-inizia" }, [el("small", { text: "Inizia" }), el("b", { text: ini ? (ini.id === cb.myId ? "Tu" : ini.nome) : "?" })]));
      var giro = el("div", { class: "im-ordine" });
      (vm.ordine || []).forEach(function (id, k) { var p = trova(vm, id); if (p) giro.appendChild(el("span", { class: k === 0 ? "primo" : "", text: (k + 1) + ". " + (id === cb.myId ? "Tu" : p.nome) })); });
      ui.corpo.appendChild(giro);
      if (vm.elim && (vm.fuori || []).length) ui.corpo.appendChild(el("p", { class: "im-ruoli", text: "🚪 Fuori: " + vm.fuori.map(function (f) { var p = trova(vm, f.id); return (f.id === cb.myId ? "tu" : p ? p.nome : "?") + " " + iconaRuolo(f.ruolo); }).join(", ") }));
    } else {
      ui.corpo.appendChild(vm.elim ? titolo(el, "🗣️ Chi esce?", "Ecco gli indizi: discutete, poi il più votato esce") : titolo(el, "🗣️ Chi bluffa?", "Ecco tutti gli indizi: discutete, poi si vota"));
      lista = listaIndizi(ui, vm, cb, false, true);
      ui.corpo.appendChild(lista.nodo);
    }
    ui.corpo.appendChild(el("p", { class: "im-ruoli", text: ruoli }));
    var tp = me ? tastoPronti(ui, vm, cb, "🗳️ Votiamo", "✅ Votiamo") : null;
    if (me) faccine(ui); else piedeGuarda(ui, vm, cb);
    return { agg: function (v) { if (lista) lista.agg(v); if (tp) tp.agg(v); } };
  }

  // ---- 🗳️ il voto segreto: si può cambiare finché non votano tutti ----
  function fVoto(ui, vm, cb) {
    var el = ui.t.el, me = giocoIo(vm, cb), k = vm.k;
    // si possono votare quelli ancora dentro (a eliminazione chi è fuori no; al ballottaggio solo i pari).
    // A eliminazione anche chi se n'è andato dall'app resta votabile: se no un impostore uscito non si potrebbe più scoprire
    // e i cittadini dovrebbero eliminarsi tra loro finché vince lui
    var cand = (vm.ordine || []).concat(vm.players.map(function (p) { return p.id; }).filter(function (id) { return (vm.ordine || []).indexOf(id) < 0; }))
      .filter(function (id) { var p = trova(vm, id); return p && (!p.via || vm.elim) && !p.fuori && id !== cb.myId && (!vm.ballo || vm.ballo.indexOf(id) >= 0); });
    var sotto = me ? "Vota in segreto: puoi cambiare finché non votano tutti" : "Gli altri votano in segreto";
    ui.corpo.appendChild(vm.ballo ? titolo(el, "⚖️ Ballottaggio!", "Di nuovo pari: si vota solo tra loro, in " + T_BALLO + " secondi")
      : vm.elim ? titolo(el, "🗳️ Chi esce?", me ? "Il più votato esce. Vota in segreto: puoi cambiare finché non votano tutti" : sotto)
      : titolo(el, "🗳️ Chi è l'infiltrato?", sotto));
    // due colonne solo se una non ci sta in altezza (così gli indizi sotto i nomi si leggono interi)
    var griglia = el("div", { class: "im-voti" + (cand.length > 4 && cand.length * 66 + 260 > (window.innerHeight || 640) ? " due" : "") }), bot = {};
    cand.forEach(function (id) {
      var p = trova(vm, id), ind = (vm.ind && vm.ind[id]) || [];
      var b = el("button", { class: "im-vb", type: "button", onclick: function () {
        if (!me || b.disabled) return;
        cb.mio.voto = { k: k, chi: id, quando: Date.now() }; agg(cb.vm || vm); cb.onVoto(id);
      } }, [el("b", { text: p.nome }), ind.length ? el("small", { text: (ind.length > 2 ? ind.slice().reverse() : ind).map(function (w) { return w || "—"; }).join(" · ") }) : null]);   // da 3 indizi il più nuovo per primo
      if (!me) b.disabled = true;
      bot[id] = b; griglia.appendChild(b);
    });
    ui.corpo.appendChild(griglia);
    var conto = el("p", { class: "im-conto" });
    ui.piede.appendChild(conto);
    if (!me) piedeGuarda(ui, vm, cb);
    function agg(v) {
      var mio = cb.mio.voto && cb.mio.voto.k === k ? cb.mio.voto : null;
      cand.forEach(function (id) { var p = trova(v, id) || {}; bot[id].classList.toggle("scelto", !!mio && mio.chi === id); bot[id].classList.toggle("via", !!p.via); });
      var n = (v.votato || []).length, tot = attiviVm(v).length;
      setTx(conto, (mio ? "Hai votato " + (trova(v, mio.chi) || {}).nome + " · " : "") + "✅ " + n + " su " + tot + " hanno votato" + aspettiamo(v, v.votato, cb.myId));
      // il voto non è arrivato all'host (rete saltata): lo rimando
      if (mio && (v.votato || []).indexOf(cb.myId) < 0 && Date.now() - mio.quando > 3000) { mio.quando = Date.now(); cb.onVoto(mio.chi); }
    }
    return { agg: agg };
  }

  // ---- 📮 lo spoglio: i voti escono uno alla volta, poi il verdetto ----
  function fSpoglio(ui, vm, cb) {
    var el = ui.t.el, sp = vm.spoglio || { conte: {}, piu: [], ordine: [] }, k = vm.k, me = giocoIo(vm, cb);
    ui.corpo.appendChild(titolo(el, sp.eraBallo ? "⚖️ Il ballottaggio" : "📮 Lo spoglio", sp.elim ? "Quanti voti ha preso ognuno, e da chi: il più votato esce" : "Quanti voti ha preso ognuno, e da chi"));
    var ids = (sp.ordine || []).filter(function (id) { return trova(vm, id); });
    var griglia = el("div", { class: "im-sp" + (ids.length > 6 ? " fitta" : "") }), righe = {};
    ids.forEach(function (id) {
      var bolla = el("span", { class: "im-bolla", text: "·" });
      // 🗳️ chi l'ha votato (scelta E): esce insieme al numero
      var nomeV = function (v) { return v === cb.myId ? "te" : trova(vm, v).nome; };
      var votanti = [].concat.apply([], Object.keys(sp.da || {}).map(function (c) { return sp.da[c]; })).filter(function (v) { return v !== id && trova(vm, v); });
      var da = el("small", { class: "im-da", text: daChi(((sp.da || {})[id] || []).filter(function (v) { return trova(vm, v); }).map(nomeV), votanti.map(nomeV)) });
      var r = el("div", { class: "im-sp-r" }, [el("div", { class: "im-sp-n" }, [el("span", { class: "im-nome", text: id === cb.myId ? "Tu" : trova(vm, id).nome }), da]), bolla]);
      griglia.appendChild(r); righe[id] = { r: r, bolla: bolla, da: da };
    });
    ui.corpo.appendChild(griglia);
    var v0 = el("div", { class: "modulo-nota", style: "margin:0;font-weight:700" }), v1 = el("div", { class: "v1" }), v2 = el("div", { class: "v2" }), ver = el("div", { class: "im-verdetto posto" + (sp.elim ? " elim" : "") }, [v0, v1, v2]);
    ui.corpo.appendChild(ver);
    if (!me) piedeGuarda(ui, vm, cb);
    function vivo() { return UI === ui && ui.k === k && document.body.contains(ui.s); }
    function dopo(ms, fn) { setTimeout(function () { if (vivo()) fn(); }, ms); }
    var passi = 450;
    ids.forEach(function (id, i) {
      passi = 450 + i * 330;
      dopo(passi, function () {
        var x = righe[id], n = sp.conte[id] || 0;
        x.da.classList.add("su");
        x.bolla.textContent = String(n); x.bolla.style.transform = "scale(1.35)";
        setTimeout(function () { x.bolla.style.transform = ""; }, 200);
        tic(500 + n * 90);
      });
    });
    var vistoA = 0, svelato = false;
    function ruoloCorto(r) { return r === "impostore" ? "imp" : r === "spia" ? "spia" : "cit"; }
    function svela(x) {
      if (svelato || !vistoA || x.acc == null || !x.ruolo) return;
      var manca = (x.corto ? RULLO_CORTO : RULLO) - (Date.now() - vistoA);
      if (manca > 30) return void dopo(manca, function () { svela(x); });
      svelato = true;
      var r = ruoloCorto(x.ruolo);
      v1.classList.remove("im-puntini");
      v2.textContent = scrittaRuolo(r, vm.nImp || 1); v2.className = "v2 " + classeRuolo(r); void v2.offsetWidth; v2.classList.add("su");
      fanfara(r !== "cit");
      if (trova(vm, cb.myId)) vibraEsito();   // la rivelazione: vibra su ogni telefono di chi gioca
    }
    dopo(passi + 500, function () {
      (sp.elim ? (sp.acc != null ? [sp.acc] : sp.ballo || sp.piu || []) : sp.piu || []).forEach(function (id) { if (righe[id]) righe[id].r.classList.add("piu"); });
      var acc = sp.acc != null ? trova(vm, sp.acc) : null, tu = sp.acc === cb.myId;
      if (acc) {   // 🎬 «Sara era…»: il rullo, uguale per ogni esito (a eliminazione sopra, piccolo, chi esce)
        if (sp.elim) v0.textContent = sp.sorte ? "🎲 Pari anche al ballottaggio: la sorte sceglie " + (tu ? "te" : acc.nome) : "🚪 " + (tu ? "Esci tu" : "Esce " + acc.nome);
        v1.textContent = tu ? "Tu eri" : acc.nome + " era"; v1.className = "v1 grande im-puntini";
        ver.classList.add("su"); rullo();
        vistoA = Date.now(); svela((cb.vm && cb.vm.spoglio) || sp);
        return;
      }
      if (sp.elim) {   // 🔪 a eliminazione: pareggio, ballottaggio
        var te = testiSpoglioE({ acc: sp.acc, sorte: sp.sorte, ballo: sp.ballo }, { piu: sp.piu || [] }, function (id) { var p = trova(vm, id); return id === cb.myId ? "TU" : p ? p.nome : "?"; });
        v1.textContent = te.v1; v2.textContent = te.v2;
      } else {
        v1.textContent = (sp.piu || []).length ? "Pareggio nei voti!" : "Nessun voto";
        v2.textContent = "🤝 Nessuno viene accusato";
      }
      ver.classList.add("su");
      rullo();
      dopo(1400, function () { v2.classList.add("su"); fanfara(false); });
    });
    return { agg: function (v) { if (v.spoglio && v.spoglio.acc === sp.acc) svela(v.spoglio); } };
  }

  // ---- 🎯 l'ultima possibilità: solo l'impostore tocca, gli altri guardano ----
  function fUltima(ui, vm, cb) {
    var el = ui.t.el, u = vm.ultima || { scelte: [] }, io = u.chi === cb.myId, chi = trova(vm, u.chi) || { nome: "?" };
    var dueProve = (u.prove || 1) > 1, pr = dueProve ? " (2 tentativi)" : "";   // 🎯 in 3: due tentativi
    if (vm.elim) {   // 🔪 a eliminazione: il ruolo si svela in grande, e se indovina vince lui
      var due = (vm.nImp || 1) > 1;
      ui.corpo.appendChild(rivelaRuolo(el, "imp", fraseRuolo(chi.nome, "imp", vm.nImp || 1, io),
        io ? (due ? "Ultima possibilità: se indovini la parola, vincete tu e l'altro infiltrato" : "Ultima possibilità" + pr + ": se indovini la parola, vinci tu")
          : "Ultima possibilità" + pr + ": se indovina la vostra parola, " + (due ? "vincono gli infiltrati" : "vince l'infiltrato") + "…", true));
    } else
    ui.corpo.appendChild(io ? titolo(el, "🎯 Ultima possibilità!", (dueProve ? "Hai 2 tentativi per indovinare la parola degli altri" : "Indovina la parola degli altri") + ": se ci riesci ti salvi e prendi 2 punti")
      : titolo(el, "🎯 " + chi.nome + ((vm.nImp || 1) > 1 ? " è un infiltrato!" : " è l'infiltrato!"), "Ultima possibilità" + pr + ": sceglie tra queste 6 parole…"));
    // (chi non sceglie vede le parole spente: prima sembravano tasti da toccare)
    var griglia = el("div", { class: "im-scelte" + (io ? "" : " guarda") }), bot = [], mia = null, piene = false, viste = 0;
    // le 6 parole: nella foto, o (con l'altro impostore ancora dentro) solo a chi sceglie, col suo segreto
    function scelteDi(v) {
      var x = v.ultima || {};
      if (x.scelte) return x.scelte;
      return io && cb.seg && cb.seg.ult && cb.seg.ult.k === v.k ? cb.seg.ult.scelte : null;
    }
    function riempi(v) {
      var sc = scelteDi(v); if (piene || !sc) return;
      piene = true; ui.t.svuota(griglia);
      sc.forEach(function (w) {
        var b = el("button", { class: "im-sc", type: "button", text: w, onclick: function () {
          if (!io || b.disabled) return;
          bot.forEach(function (x) { x.disabled = true; }); b.classList.add("mia"); mia = w;
          cb.onIndovina(w);
        } });
        b._w = w; if (!io || (v.ultima || {}).scelto != null) b.disabled = true;
        bot.push(b); griglia.appendChild(b);
      });
    }
    riempi(vm);
    if (!piene && !io) griglia.appendChild(el("p", { class: "im-conto", style: "grid-column:1/-1", text: "🤫 Sceglie tra 6 parole: non si vedono, c'è ancora un infiltrato in gioco" }));
    ui.corpo.appendChild(griglia);
    var ris = el("div", { class: "im-ris" });
    ui.corpo.appendChild(ris);
    if (!io) faccine(ui);
    var mostrato = false;
    return { agg: function (v) {
      riempi(v);
      var x = v.ultima; if (!x || mostrato) return;
      // 🎯 in 3: le parole già sbagliate diventano rosse; chi sceglie può toccarne un'altra (la giusta resta nascosta)
      var no = x.no || [];
      bot.forEach(function (b) { if (no.indexOf(b._w) >= 0 && !b.classList.contains("sbagliata")) { b.classList.remove("mia"); b.classList.add("sbagliata"); } });
      if (no.indexOf(mia) >= 0) mia = null;
      if (io && x.scelto == null) bot.forEach(function (b) { b.disabled = mia != null || no.indexOf(b._w) >= 0; });
      if (no.length > viste) {
        viste = no.length;
        if (x.scelto == null) { ris.textContent = "❌ Sbagliato! " + (io ? "Hai" : chi.nome + " ha") + " ancora un tentativo"; if (trova(v, cb.myId)) vibra(25); tic(300); }
      }
      if (x.scelto == null) return;
      mostrato = true;
      bot.forEach(function (b) {
        b.disabled = true;
        if (b._w === x.parola) b.classList.add("giusta");
        else if (b._w === x.scelto || (x.segreta && b._w === mia)) b.classList.add("sbagliata");
      });
      var ancora = no.length ? " di nuovo" : "";
      ris.textContent = x.giusto ? (v.elim ? ((v.nImp || 1) > 1 ? "🎯 Indovinata! Vincono gli infiltrati!" : "🎯 Indovinata! Vince l'infiltrato!") : "🎯 Indovinata! Si salva!") : x.scelto ? "❌ Sbagliato" + ancora + "!" + (x.parola ? " La parola era «" + x.parola + "»" : " La parola resta segreta") : "⌛ Tempo scaduto!" + (x.parola ? " La parola era «" + x.parola + "»" : " La parola resta segreta");
      fanfara(!x.giusto);
      if (trova(v, cb.myId)) vibra(x.giusto ? [30, 40, 30] : 25);
    } };
  }

  // ---- 🏁 fine mano: chi era chi, le parole, i voti e i punti. Si va avanti col conto, o subito se più di metà tocca «⏩ Avanti» ----
  function fEsito(ui, vm, cb) {
    var el = ui.t.el, e = vm.esito || {}, me = trova(vm, cb.myId);
    var imps = e.imps || [e.imp], ps = e.spia ? trova(vm, e.spia) : null;
    var nome = function (id) { var p = trova(vm, id); return id === cb.myId ? "Tu" : p ? p.nome : "?"; };
    ui.corpo.appendChild(el("div", { class: "im-testa" }, [el("span", { class: "ic", text: e.icona || "🏁" }), el("b", { text: e.titolo || "" }),
      el("small", { text: (e.sotto || "") + " · mano " + manoDi(vm.mano, vm.mani) })]));
    // 🎬 le carte: chi era l'infiltrato (se il voto non l'ha già svelato), chi aveva la parola simile (le due parole), poi i punti
    var visti = imps.indexOf(e.acc) >= 0 ? [e.acc] : [], altri = imps.filter(function (id) { return visti.indexOf(id) < 0; });
    var kE = ui.k, cr = carteRivela(el, { imps: altri.map(nome), impVisto: !altri.length, altro: visti.length > 0,
      sim: ps && e.acc !== e.spia ? nome(e.spia) : null, parola: e.parola, simile: e.simile, aiuto: e.aiuto }, function () { return UI === ui && ui.k === kE; });
    if (ps && e.acc === e.spia) cr.nodo.insertBefore(el("p", { class: "im-punti", style: "margin:0", text: SIM.ico + " " + nome(e.spia) + (e.spia === cb.myId ? " avevi «" : " aveva «") + e.simile + "»" }), cr.nodo.firstChild);
    ui.corpo.appendChild(cr.nodo);
    var dopoV = el("div", { class: "im-dopo giu", style: "display:flex;flex-direction:column;gap:6px" });
    ui.corpo.appendChild(dopoV);
    if (e.spia) dopoV.appendChild(el("p", { class: "im-punti", text: puntiSpia(imps.indexOf(e.acc) >= 0 && e.indovinato) }));   // 🎭 perché quei punti (scelta G)
    // una riga a testa: chi ha votato chi, i punti presi e il totale (👑 a chi è in testa)
    var ids = (e.giocano || []).filter(function (id) { return trova(vm, id); }), fitta = ids.length > 6;
    var testa = inTesta(ids.map(function (id) { return trova(vm, id).punti; }));
    var lista = el("div", { class: "im-es" + (fitta ? " fitta" : "") });
    lista.appendChild(el("div", { class: "im-es-t" }, [el("span"), el("span"), el("span"), el("span", { text: "mano" }), el("span", { text: "tot." })]));
    ids.forEach(function (id, j) {
      var p = trova(vm, id), imp = imps.indexOf(id) >= 0, segno = imp ? "🕵️ " : id === e.spia ? SIM.ico + " " : "", vo = e.voti ? e.voti[id] : null, vp = vo ? trova(vm, vo) : null;
      var voto = vp ? "→\u00a0" + (vo === cb.myId ? "te" : vp.nome) : "";
      // ✅/❌ in una colonnina sua: coi nomi lunghi il voto si taglia, il segno no
      var esitoV = !vp || imp ? "" : imps.indexOf(vo) >= 0 ? "✅" : vo === e.spia ? SIM.ico : "❌";
      lista.appendChild(el("div", { class: "im-es-r cse" + (id === cb.myId ? " io" : "") }, [
        el("span", { class: "nm", text: (testa[j] ? "👑 " : "") + segno + (id === cb.myId ? "Tu" : p.nome) }),
        el("span", { class: "vo", text: voto }),
        el("span", { class: "se", text: esitoV }),
        el("span", { class: "pi" + (p.piu ? "" : " zero"), text: "+" + p.piu }),
        el("span", { class: "tot", text: fmtN(p.punti) })]));
    });
    dopoV.appendChild(lista);
    setTimeout(function () { if (UI === ui && ui.k === kE) dopoV.classList.remove("giu"); }, cr.ms);
    tuttiInVista(ui, kE, dopoV, lista);
    // il conto per tutti ("Si va avanti tra 20…": il tempo lo tiene l'host) e «⏩ Avanti» a chi gioca
    var conto = el("p", { class: "im-conto" });
    ui.piede.appendChild(conto);
    var ripC = contoRip(ui, conto, vm, T_ESITO, "im-esito");
    var tp = me && !me.via ? tastoPronti(ui, vm, cb, e.ultima ? "🏆 Classifica" : "Un'altra mano", e.ultima ? "✅ Classifica" : "✅ Un'altra mano") : null;
    piedeHost(ui, vm, cb, e);
    dopoLeCarte(ui, kE, cr.ms);
    if (me) faccine(ui); else piedeGuarda(ui, vm, cb);
    // i trofei: ognuno conta i suoi, una volta per mano
    var km = vm.codice + "|" + vm.k;
    if (me && !MEM.fatti[km] && ids.indexOf(cb.myId) >= 0) {
      MEM.fatti[km] = 1;
      var ix = function (id) { return id == null ? -1 : ids.indexOf(id); };
      var io = ix(cb.myId), imp = ix(imps[0]), acc = ix(e.acc);
      try {
        contaTrofei({ io: io, impostore: imp, imps: imps.map(ix), spia: ix(e.spia), voti: ids.map(function (id) { var x = e.voti ? e.voti[id] : null; return x ? ix(x) : null; }),
          conte: ids.map(function (id) { return (e.conte && e.conte[id]) || 0; }), accusato: acc, aiuto: e.aiuto, iniziante: ix(e.iniziante),
          ultima: !!e.prima, salvo: imps.indexOf(e.acc) < 0 || e.indovinato }, MEM);
      } catch (er) {}
    }
    if (me && me.piu >= 3) setTimeout(function () { if (UI === ui && ui.k === kE) vibra(20); }, cr.ms);   // tanti punti
    return { agg: function (v) { if (tp) tp.agg(v); ripC(v); } };
  }
  // 📏 (23 dic 2026) in tanti sul telefono piccolo si vedevano solo 4 righe su 10: finché la tabella non ci sta va via la riga che spiega
  // i punti, poi le righe si stringono, poi due colonne senza «chi ha votato chi» (si è appena visto allo spoglio). Prima che compaia: niente salti
  function stringiNomi(nomi, min) {   // il nome che non ci sta: un poco più piccolo (fino a min px), i puntini solo dopo
    [].forEach.call(nomi, function (n) {
      for (var px = parseFloat(window.getComputedStyle(n).fontSize); n.scrollWidth > n.clientWidth && px > min; ) n.style.fontSize = (px = Math.max(min, px - 0.5)) + "px";
    });
  }
  function tuttiInVista(ui, k, dopoV, lista) {
    setTimeout(function () {
      if (UI !== ui || ui.k !== k || !lista.lastChild || !lista.isConnected) return;
      var spiega = dopoV.querySelector(".im-punti");
      function troppo() { return lista.lastChild.getBoundingClientRect().bottom > Math.min(ui.corpo.getBoundingClientRect().bottom, ui.piede.getBoundingClientRect().top) + 1; }
      [function () { if (spiega) spiega.style.display = "none"; }, function () { lista.classList.add("strette"); }, function () { lista.classList.add("coppie"); }].forEach(function (f) { if (troppo()) f(); });
      if (!lista.classList.contains("coppie")) return;
      if (spiega) { spiega.style.display = ""; if (troppo()) spiega.style.display = "none"; }
      stringiNomi(lista.querySelectorAll(".nm"), 10.5);
    }, 0);
  }
  // (22 dic 2026) i tasti di fine mano compaiono quando le carte sono tutte svelate, come sullo stesso telefono: prima bastava che
  // tutti toccassero in fretta «Un'altra mano» e nessuno vedeva chi era l'infiltrato. Il posto c'è già (niente salti)
  function dopoLeCarte(ui, k, ms) {
    var l = [].slice.call(ui.piede.querySelectorAll(".im-pronto,.im-fine-t"));
    l.forEach(function (x) { x.style.visibility = "hidden"; });
    setTimeout(function () { if (UI === ui && ui.k === k) l.forEach(function (x) { x.style.visibility = ""; }); }, ms);
  }
  // 🏁 a fine mano, solo chi tiene la partita: il tema della prossima mano (un tocco) e «🏁 Basta così» (la classifica).
  // Se nessuno tocca, la mano dopo parte da sola col conto (online nessuna schermata resta ferma)
  function piedeHost(ui, vm, cb, e) {
    if (!cb.sonoHost || e.ultima || !cb.onBasta) return;
    var el = ui.t.el, cats = cb.cats ? cb.cats() : null, T = cats ? temaDi(cats, vm.tema) : null;
    var fila = el("div", { class: "im-fine-t", style: "margin-bottom:6px" });
    if (cats) {
      var tb = el("button", { class: "im-tema-p", type: "button", style: "margin:0;flex:1;min-width:0", text: (T ? T.icona + " " + T.nome : "🎲 Tutti i temi") + " · cambia", onclick: function () {
        foglioTemi(el, cats, vm.tema, function (id) {
          var T2 = temaDi(cats, id); tb.textContent = (T2 ? T2.icona + " " + T2.nome : "🎲 Tutti i temi") + " · cambia";
          cb.onTema(id);
        });
      } });
      fila.appendChild(tb);
    }
    fila.appendChild(el("button", { class: "btn btn-fantasma", type: "button", style: "flex:0 0 auto;width:auto;padding:0 14px", text: "🏁 Basta così", onclick: function () {
      ui.t.conferma("Basta così?", "Si chiude la partita e si vede la classifica.", "🏁 Basta così", function () { cb.onBasta(); });
    } }));
    ui.piede.appendChild(fila);
  }

  // ---- 🔪 il ruolo di chi esce, in grande ("Luca era un cittadino 😇") ----
  function rivelaRuolo(el, ruolo, testo, sotto, piccolo) {
    return el("div", { class: "im-riv " + ruolo + (piccolo ? " piccolo" : "") }, [el("span", { class: "ic", text: iconaRuolo(ruolo) }), el("b", { text: testo.replace(/ [^ a-zà-ù]+$/i, "") }), sotto ? el("small", { text: sotto }) : null]);
  }
  function righeFuori(vm, cb) {
    return (vm.fuori || []).map(function (f) { var p = trova(vm, f.id); return (f.id === cb.myId ? "tu" : p ? p.nome : "?") + " " + iconaRuolo(f.ruolo); }).join(", ");
  }
  // ---- 🚪 chi è uscito: il ruolo svelato a tutti, poi il giro dopo col conto (o subito se più di metà tocca «⏩ Avanti») ----
  function fFuori(ui, vm, cb) {
    var el = ui.t.el, u = vm.ultimoFuori || {}, p = trova(vm, u.id) || { nome: "?" }, me = giocoIo(vm, cb), nImp = vm.nImp || 1;
    var impFuori = (vm.fuori || []).filter(function (f) { return f.ruolo === "imp"; }).length, dentro = nImp - impFuori;
    var resta = dentro > 1 ? "🕵️ " + dentro + " infiltrati ancora dentro" : nImp > 1 ? "🕵️ C'è ancora un infiltrato!" : "🕵️ L'infiltrato è ancora dentro";
    var vivi = vm.players.filter(function (x) { return !(vm.fuori || []).some(function (f) { return f.id === x.id; }); }).length;
    ui.corpo.appendChild(el("div", { class: "im-fuori" }, [
      rivelaRuolo(el, u.ruolo, fraseRuolo(p.nome, u.ruolo, nImp, u.id === cb.myId), u.sbaglia ? "Non ha indovinato la parola" : null),
      el("div", { class: "im-resta" }, [el("b", { text: resta }), el("span", { text: "Restano in " + vivi + " · stessa parola, nuovo giro" })]),
      el("p", { class: "im-ruoli", text: "🚪 Fuori: " + righeFuori(vm, cb) })]));
    var conto = el("p", { class: "im-conto" });
    ui.piede.appendChild(conto);
    var ripC = contoRip(ui, conto, vm, T_FUORI, "im-fuori");
    var tp = me ? tastoPronti(ui, vm, cb, "⏩ Avanti", "✅ Avanti") : null;
    if (me) faccine(ui); else piedeGuarda(ui, vm, cb);
    return { agg: function (v) { if (tp) tp.agg(v); ripC(v); } };
  }
  // ---- 🏁 fine mano a eliminazione: chi ha vinto, chi era chi, quando è uscito ognuno, i punti ----
  function fEsitoElim(ui, vm, cb) {
    var el = ui.t.el, e = vm.esito || {}, me = trova(vm, cb.myId), nImp = (e.imps || []).length || 1;
    var nome = function (id) { var p = trova(vm, id); return id === cb.myId ? "tu" : p ? p.nome : "?"; };
    ui.corpo.appendChild(el("div", { class: "im-testa" }, [el("span", { class: "ic", text: e.icona || "🏁" }), el("b", { text: e.titolo || "" }),
      el("small", { text: (e.sotto || "") + " · mano " + manoDi(vm.mano, vm.mani) })]));
    if (e.ultimo) { var pu = trova(vm, e.ultimo.id); ui.corpo.appendChild(el("p", { class: "im-ultimo", text: fraseRuolo(pu ? pu.nome : "?", e.ultimo.ruolo, nImp, e.ultimo.id === cb.myId) })); }
    // 🎬 le carte: gli infiltrati ancora dentro, chi aveva la parola simile (se non è uscito), poi i punti
    var fuoriId = function (id) { return (e.fuori || []).some(function (f) { return f.id === id; }); };
    var dentro = (e.imps || []).filter(function (id) { return !fuoriId(id); });
    var kE = ui.k, cr = carteRivela(el, { imps: dentro.map(function (id) { return nome(id) === "tu" ? "Tu" : nome(id); }), impVisto: !dentro.length, altro: dentro.length < nImp,
      sim: e.spia && !fuoriId(e.spia) ? (e.spia === cb.myId ? "Tu" : nome(e.spia)) : null, parola: e.parola, simile: e.simile, aiuto: e.aiuto }, function () { return UI === ui && ui.k === kE; });
    ui.corpo.appendChild(cr.nodo);
    var dopoV = el("div", { class: "im-dopo giu", style: "display:flex;flex-direction:column;gap:6px" });
    ui.corpo.appendChild(dopoV);
    if (e.spia) dopoV.appendChild(el("p", { class: "im-punti", text: puntiSpiaElim() }));   // 🎭 perché quei punti (scelta G)
    var ids = (e.giocano || []).filter(function (id) { return trova(vm, id); }), fitta = ids.length > 6;
    var testa = inTesta(ids.map(function (id) { return trova(vm, id).punti; }));
    var lista = el("div", { class: "im-es" + (fitta ? " fitta" : "") });
    ids.forEach(function (id, j) {
      var p = trova(vm, id), f = (e.fuori || []).filter(function (x) { return x.id === id; })[0];
      var r = (e.imps || []).indexOf(id) >= 0 ? "imp" : id === e.spia ? "spia" : "cit";
      lista.appendChild(el("div", { class: "im-es-r" + (id === cb.myId ? " io" : "") }, [
        el("span", { class: "nm", text: (testa[j] ? "👑 " : "") + (r !== "cit" ? iconaRuolo(r) + " " : "") + (id === cb.myId ? "Tu" : p.nome) }),
        el("span", { class: "vo", text: f ? "🚪 " + f.turno + "° giro" : "🏁 alla fine" }),
        el("span", { class: "pi" + (p.piu ? "" : " zero"), text: "+" + p.piu }),
        el("span", { class: "tot", text: fmtN(p.punti) })]));
    });
    dopoV.appendChild(lista);
    setTimeout(function () { if (UI === ui && ui.k === kE) dopoV.classList.remove("giu"); }, cr.ms);
    tuttiInVista(ui, kE, dopoV, lista);
    var conto = el("p", { class: "im-conto" });
    ui.piede.appendChild(conto);
    var ripC = contoRip(ui, conto, vm, T_ESITO, "im-esito");
    var tp = me && !me.via ? tastoPronti(ui, vm, cb, e.ultima ? "🏆 Classifica" : "Un'altra mano", e.ultima ? "✅ Classifica" : "✅ Un'altra mano") : null;
    piedeHost(ui, vm, cb, e);
    dopoLeCarte(ui, kE, cr.ms);
    if (me) faccine(ui); else piedeGuarda(ui, vm, cb);
    // i trofei: ognuno conta i suoi, una volta per mano
    var km = vm.codice + "|" + vm.k;
    if (me && !MEM.fatti[km] && ids.indexOf(cb.myId) >= 0) {
      MEM.fatti[km] = 1;
      try {
        contaTrofei(datiTrofeiElim({ io: cb.myId, imps: e.imps || [], spia: e.spia || null, giusti: e.giusti || {}, ricevuti: e.ricevuti || {},
          fuori: (e.fuori || []).map(function (f) { return { k: f.id, ruolo: f.ruolo }; }), iniziante: e.iniziante, aiuto: e.aiuto, ultima: !!e.prima, vince: e.vince, chi: ids }), MEM);
      } catch (er) {}
    }
    if (me && me.piu >= 3) setTimeout(function () { if (UI === ui && ui.k === kE) vibra(20); }, cr.ms);   // tanti punti
    fanfara(e.vince === "cit");
    return { agg: function (v) { if (tp) tp.agg(v); ripC(v); } };
  }

  // il conto «Si va avanti tra N…» (il tempo lo tiene chi tiene la partita). Dopo una ripresa (vm.rip cambia) riparte
  // dai secondi nuovi: il momento è lo stesso (stessa vm.k), ma chi tiene la partita aspetta di nuovo qualche secondo
  function contoRip(ui, nodo, vm, def, pre) {
    var rip = vm.rip || 0, c = ui.t.contoAvanti(nodo, vm.resta || def, null, pre + "|" + vm.k + "|" + rip);
    return function (v) {
      if ((v.rip || 0) === rip) return;
      rip = v.rip || 0; if (c) c.ferma();
      c = ui.t.contoAvanti(nodo, v.resta || def, null, pre + "|" + v.k + "|" + rip);
    };
  }
  function avviso(testo) {
    if (!UI || !testo) return;
    UI.avviso.textContent = testo; UI.avviso.classList.remove("su"); void UI.avviso.offsetWidth; UI.avviso.classList.add("su");
  }
  // medaglie a pari merito: oro, oro, poi argento (posti 1, 1, 3 → 🥇🥇🥈), come la fine partita del core
  function medaglie(posti) {
    var gruppi = 0, prec = null;
    return posti.map(function (p) { if (p !== prec) { gruppi++; prec = p; } return ["🥇", "🥈", "🥉"][gruppi - 1] || p + "°"; });
  }
  function finale(t, vm, cb) {
    var s = t.schermata({ icona: "🏆", titolo: "Classifica finale" });
    // (👀 chi guarda col link ha la targhetta del core in basso, con le faccine: gli si lascia il posto)
    var targa = !!t.guarda && !t.eliminazione, cl = vm.classifica || [], fac = targa ? null : t.faccine();
    if (targa) s.classList.add("im-fine-targa");
    // tanti giocatori (o schermo basso): righe su due colonne, così i tasti restano a vista senza scorrere
    var fitta = cl.length > 6 || cl.length * 71 + 300 + (fac ? 56 : 0) > (window.innerHeight || 640);
    var ol = t.el("ol", { class: "classifica" + (fitta ? " fitta" : "") }), med = medaglie(cl.map(function (r) { return r.pos; }));
    cl.forEach(function (r, i) {
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: med[i] }),
        t.el("span", { class: "nome", text: r.id === cb.myId ? r.nome + " (tu)" : r.nome }),
        t.el("span", { class: "punti", text: fmtN(r.punti) })]));
    });
    s._contenuto.appendChild(ol);
    if (fac) { fac.classList.add("fine-faccine"); s._contenuto.appendChild(fac); }
    if (!cl.some(function (r) { return r.id === cb.myId; })) s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Questa partita l'hai guardata." }));
    else if (cl.some(function (r) { return r.id === cb.myId && r.pos === 1; })) vibra([30, 40, 60]);   // vittoria
    // I TASTI DI FINE LI METTE IL CORE (Rivincita col 3-2-1, Cambia gioco, Ci sto). Solo se torna false, i tasti di sempre
    if (!t.tastiFine(s._piede, { host: cb.sonoHost, nuova: cb.sonoHost ? cb.onNuova : null, esci: cb.onEsci })) {
      if (cb.sonoHost) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Nuova partita (stessi amici)", onclick: cb.onNuova }));
      else s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Se l'host fa un'altra partita, torni da solo nella saletta." }));
      s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: cb.onEsci }));
    }
    t.mostra(s);
    return s;
  }
  function errore(t, testo) {
    var s = t.schermata({ icona: "⚠️", titolo: "Ops" });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: testo }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "🏠 Torna alla home", onclick: t.esci }));
    t.mostra(s);
  }
  // il primo collegamento non è riuscito: "Riprova" rifà il collegamento da capo
  function erroreRete(t, testo, riprova) {
    var s = t.schermata({ icona: "📶", titolo: "Niente rete?", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: testo + " Controlla la connessione e riprova." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Riprova", onclick: riprova }));
    s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Torna alla home", onclick: t.esci }));
    t.mostra(s);
  }
  function senzaRete(t) {
    var s = t.schermata({ icona: "🔗", titolo: "Serve il sito pubblicato", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "Online si gioca quando l'app è aperta dal sito pubblicato." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }

  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      ".schermata.im-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden}",
      ".schermata.im-piena>.testa,.schermata.im-piena>.piede{display:none}",
      ".schermata.im-piena>.contenuto{height:100%;margin:0;padding:0}",
      ".im-scena{position:relative;height:var(--alt,100dvh);box-sizing:border-box;display:flex;flex-direction:column;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 12px calc(10px + env(safe-area-inset-bottom));overflow:hidden}",
      ".im-scena.im-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}.schermata.im-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",   // (👀 il posto della targhetta di chi guarda)
      ".im-barra{display:flex;align-items:center;gap:8px;font-weight:800;flex:none}",
      ".im-esci{flex:none;width:38px;height:38px;border-radius:50%;border:0;background:var(--o-carta);color:var(--o-testo);box-shadow:inset 0 0 0 1px var(--o-filo-oro),var(--o-ombra);font:inherit;font-size:1.3rem;font-weight:900;cursor:pointer}",
      ".im-stato{flex:1;min-width:0;font-size:.92rem;line-height:1.15;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}",   // (22 nov 2026: su due righe, prima si tagliava a 360)
      ".im-tempo{flex:none;font-variant-numeric:tabular-nums;font-weight:900;padding:4px 10px;border-radius:999px;background:var(--o-scuro);color:var(--o-scuro-testo)}",
      ".im-tempo.poco{background:var(--o-rosso);color:#fff}.im-tempo:empty{display:none}",
      // la carta segreta (tieni premuto)
      ".im-carta{position:relative;flex:none;height:46px;border-radius:16px;background:var(--carta);box-shadow:var(--ombra);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none;cursor:pointer;overflow:hidden}",
      ".im-carta.grande{height:clamp(110px,22vh,180px);border-radius:22px}.im-carta[hidden]{display:none}",
      ".im-c-coperta,.im-c-dentro{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;padding:4px 12px;text-align:center;transition:opacity .12s}",
      ".im-c-dentro{opacity:0;flex-direction:column;gap:2px}.im-carta.su .im-c-dentro{opacity:1}.im-carta.su .im-c-coperta{opacity:0}",
      ".im-c-dito{font-size:1.3rem}.im-c-tx{font-weight:800}",
      ".im-carta.grande .im-c-coperta{flex-direction:column;gap:4px}.im-carta.grande .im-c-dito{font-size:2.4rem}.im-carta.grande .im-c-tx{font-size:1.1rem}",
      ".im-c-su,.im-c-giu{font-size:.8rem;opacity:.85;line-height:1.15}",
      ".im-c-grande{font-size:1.2rem;font-weight:900;line-height:1.1;overflow-wrap:anywhere}",
      ".im-carta.grande .im-c-grande{font-size:1.9rem}.im-carta.grande .im-c-grande.lunga{font-size:1.45rem}",
      ".im-carta:not(.grande) .im-c-su,.im-carta:not(.grande) .im-c-giu{display:none}",
      // il corpo del momento
      ".im-corpo{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:8px;overflow:hidden}",
      ".im-tit{display:flex;flex-direction:column;gap:2px;text-align:center;flex:none}.im-tit b{font-size:1.12rem;line-height:1.2}.im-tit small{font-size:.84rem;opacity:.8;line-height:1.25}",
      "html.tastiera .g-impostore .im-tit{display:none}",   // ⌨️ con la tastiera aperta (12 nov 2026): via il titolo, più posto agli indizi degli altri
      ".im-scrivi{display:flex;gap:8px;flex:none}",
      ".im-input{flex:1;min-width:0;height:48px;box-sizing:border-box;border-radius:14px;border:1.5px solid var(--o-filo-oro);background:var(--o-carta);color:var(--o-testo);font:inherit;font-size:1.1rem;font-weight:700;padding:0 12px}",
      ".im-input:focus{outline:none;border-color:var(--o-oro);box-shadow:0 0 0 3px rgba(255,79,134,.18)}",
      ".btn.im-invia{width:auto;margin:0;flex:none;padding:0 18px;min-height:48px}",
      ".im-fatto{flex:1;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:48px;padding:0 6px 0 12px;border-radius:14px;background:var(--o-verde-tenue);box-shadow:inset 0 0 0 1px rgba(52,209,122,.35);font-weight:800;overflow:hidden}",
      ".im-fatto span{min-width:0;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-height:1.2;overflow-wrap:anywhere}",
      ".im-cambia{flex:none;border:0;border-radius:10px;padding:8px 10px;background:var(--o-carta);box-shadow:inset 0 0 0 1px var(--o-filo-oro);color:inherit;font:inherit;font-weight:800;cursor:pointer}",
      ".im-lista{display:grid;gap:5px;align-content:start;min-height:0;overflow:hidden}.im-lista.fitta{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}",
      ".im-riga{display:flex;align-items:center;gap:4px 8px;padding:5px 10px;border-radius:12px;background:var(--o-carta);box-shadow:inset 0 0 0 1px var(--o-filo);min-width:0}",
      ".im-lista.fitta .im-riga{flex-wrap:wrap;padding:4px 7px;font-size:.88rem;gap:2px 5px}.im-lista.fitta .im-nome{flex:1;max-width:none}.im-lista.fitta .im-ind{order:3;flex:1 1 100%}.im-lista.fitta .im-ind:empty{display:none}.im-riga.via{opacity:.45}.im-riga.io{background:var(--o-carta-viva);box-shadow:inset 0 0 0 1.5px var(--o-oro)}",
      ".im-nome{flex:none;max-width:48%;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".im-ind{flex:1;min-width:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:.88rem;line-height:1.25;overflow-wrap:anywhere}",
      ".im-lista.fitta .im-ind{font-size:.78rem}",
      ".im-w{display:inline;font-weight:800}.im-w+.im-w::before{content:\" · \";font-weight:400;opacity:.6}.im-w.ultimo{color:var(--accento)}.im-w.vuota{opacity:.55}",
      ".im-w.nuova{animation:imSvela .5s ease both}",
      "@keyframes imSvela{from{opacity:0}to{opacity:1}}",
      ".im-segno{flex:none;margin-left:auto}",
      ".im-conto{margin:0;text-align:center;font-weight:800;opacity:.85;font-size:.9rem}",
      ".im-piede{flex:none;display:flex;flex-direction:column;gap:6px;align-items:stretch}.im-piede>.sl-faccine{align-self:center;flex:none}",
      ".btn.im-pronto{margin:0;display:flex;align-items:center;justify-content:center;gap:10px}.im-pronto .quanti{font-size:.85rem;opacity:.8;font-weight:700}",
      ".im-ruoli{margin:0;text-align:center;font-weight:700;font-size:.86rem;opacity:.9;flex:none}",
      ".im-inizia{text-align:center;flex:none}.im-inizia small{opacity:.8}.im-inizia b{display:block;font-size:1.8rem;font-weight:900;overflow-wrap:anywhere;line-height:1.1}",
      ".im-ordine{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;flex:none}",
      ".im-ordine span{padding:4px 10px;border-radius:999px;background:var(--carta);font-weight:700;font-size:.88rem;max-width:46%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".im-ordine span.primo{background:var(--o-scuro);color:var(--o-scuro-testo)}",
      // il voto
      ".im-voti{display:grid;gap:6px;align-content:start;min-height:0}.im-voti.due{grid-template-columns:repeat(2,minmax(0,1fr))}",
      ".im-vb{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;min-height:48px;min-width:0;padding:5px 10px;border-radius:14px;border:2px solid transparent;background:var(--carta);color:inherit;font:inherit;text-align:left;cursor:pointer}",
      ".im-vb b{font-size:1rem;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".im-vb small{font-size:.76rem;opacity:.8;max-width:100%;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;overflow-wrap:anywhere;line-height:1.2}",
      ".im-vb.scelto{border-color:var(--accento);background:var(--carta-2)}.im-vb:disabled{cursor:default;color:inherit}.im-vb.via{opacity:.45}",
      // lo spoglio
      ".im-sp{display:grid;gap:5px}.im-sp.fitta{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.im-sp-r .im-nome{flex:1;min-width:0;max-width:none}.im-sp-r .im-bolla{flex:none}",
      ".im-sp-r{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:12px;background:var(--carta);border:2px solid transparent}",
      ".im-sp.fitta .im-sp-r{padding:3px 8px}.im-sp-r.piu{border-color:var(--accento)}",
      // 🗳️ chi ha votato chi (scelta E): sotto il nome, compare insieme al numero (il posto c'è da subito: niente salti)
      ".im-sp-n{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}",
      ".im-da{font-size:.76rem;line-height:1.2;font-weight:650;opacity:0;transition:opacity .3s;overflow-wrap:anywhere}",
      ".im-da.su{opacity:.85}.im-da:empty::before{content:'\\00a0'}.im-sp.fitta .im-da{font-size:.7rem}",
      // 🎯 al centro quando c'è posto (scelta A): i margini automatici centrano e, se non c'è posto, si parte dall'alto senza tagliare
      ".im-corpo.im-centro>:first-child{margin-top:auto!important}.im-corpo.im-centro>:last-child{margin-bottom:auto!important}",
      ".schermata.im-centro>.contenuto{display:flex;flex-direction:column}.schermata.im-centro>.contenuto>:first-child{margin-top:auto!important}.schermata.im-centro>.contenuto>:last-child{margin-bottom:auto!important}",
      // 🎭 perché quei punti (scelta G, solo con la spia)
      ".im-punti{margin:0 0 6px;text-align:center;font-size:.76rem;line-height:1.3;font-weight:650;opacity:.85;flex:none}",
      ".im-bolla{min-width:30px;text-align:center;padding:1px 8px;border-radius:999px;background:var(--carta-2);font-weight:900;transition:transform .2s}",
      ".im-verdetto{text-align:center;opacity:0;transform:scale(.9);transition:opacity .3s,transform .3s;flex:none}.im-verdetto.su{opacity:1;transform:none}",
      ".im-verdetto .v1{font-weight:700;opacity:.9}.im-verdetto.posto{min-height:4.9rem}.im-verdetto.posto.elim{min-height:6.2rem}",
      ".im-verdetto .v2{font-size:1.45rem;font-weight:900;line-height:1.2;margin-top:2px;opacity:0;transform:translateY(8px);transition:opacity .35s,transform .35s}.im-verdetto .v2.su{opacity:1;transform:none}",
      // l'ultima possibilità
      ".im-scelte{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
      ".im-sc{min-height:52px;border-radius:14px;border:2px solid transparent;background:var(--carta);color:inherit;font:inherit;font-weight:800;font-size:1rem;padding:8px;overflow-wrap:anywhere;line-height:1.15;cursor:pointer}",
      ".im-sc:disabled{cursor:default;color:inherit}.im-sc.mia{border-color:var(--accento)}.im-scelte.guarda .im-sc:not(.giusta):not(.sbagliata){opacity:.7;box-shadow:none}",
      ".im-sc.giusta,.im-scl.giusta{background:var(--o-verde);color:var(--o-verde-testo);border-color:var(--o-verde)}.im-sc.sbagliata,.im-scl.sbagliata{background:var(--o-rosso);color:#fff;border-color:var(--o-rosso)}",
      ".im-ris{text-align:center;font-size:1.25rem;font-weight:900;min-height:2.5em;line-height:1.25;flex:none}",
      // fine mano
      ".im-testa{text-align:center;flex:none;line-height:1.15}.im-testa .ic{font-size:1.9rem;display:block}.im-testa b{display:block;font-size:1.25rem}.im-testa small{opacity:.8;font-size:.85rem}",
      ".im-svela{text-align:center;padding:6px 10px;border-radius:14px;background:var(--carta);flex:none}",
      ".im-svela .chi{font-size:1.08rem;font-weight:900;overflow-wrap:anywhere}.im-svela .par{font-size:.9rem;opacity:.92}",
      ".im-es{display:flex;flex-direction:column;gap:3px;min-height:0;overflow:hidden}",
      ".im-es-r{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr) auto 2.6ch;gap:8px;align-items:center;padding:5px 10px;border-radius:10px;background:var(--o-carta);box-shadow:inset 0 0 0 1px var(--o-filo);font-size:.94rem}",
      ".im-es.fitta .im-es-r{padding:2px 8px;font-size:.85rem}.im-es-r.io{background:var(--o-carta-viva);box-shadow:inset 0 0 0 1.5px var(--o-oro)}",
      ".im-es-r span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.im-es-r .nm{font-weight:800}.im-es-r .vo{opacity:.85}",
      // (22 dic 2026) fino a 6 in partita i nomi lunghi vanno su due righe invece di finire coi puntini («👑 🕵️ Sus…»)
      ".im-es:not(.fitta) .im-es-r .nm,.im-es:not(.fitta) .im-es-r .vo,.im-es-r .due{white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-height:1.15}",
      ".im-es-r .se{text-align:center;overflow:visible}.im-es-t{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr) 1.4em auto 2.6ch;gap:8px;padding:0 10px;font-size:.68rem;font-weight:800;opacity:.6;text-align:right;line-height:1;flex:none}",
      ".im-es-r.cse{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr) 1.4em auto 2.6ch}",
      "@media (max-height:700px){.im-es.fitta .im-es-r{padding:1px 8px;font-size:.82rem}}.im-es{overflow-y:auto}",
      ".im-es.strette{gap:2px}.im-es.strette .im-es-r{padding:0 8px;font-size:.8rem;line-height:1.35}",
      ".im-es.coppie{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px 5px}.im-es.coppie .im-es-t{display:none}.im-es.coppie .vo{display:none}.im-es.coppie .im-es-r,.im-es.coppie .im-es-r.cse{grid-template-columns:minmax(0,1fr) auto auto minmax(1.2ch,auto);gap:5px;padding:1px 7px}",
      ".im-es-r .pi{font-weight:900;color:var(--verde)}.im-es-r .pi.zero{color:var(--testo-tenue)}.im-es-r .tot{font-weight:900;text-align:right}",
      ".im-avviso{position:absolute;left:12px;right:12px;top:42%;text-align:center;font-weight:900;font-size:1.05rem;width:fit-content;max-width:calc(100% - 24px);margin:0 auto;padding:10px 18px;border-radius:999px;background:var(--o-scuro);color:var(--o-scuro-testo);box-shadow:var(--o-ombra-alta);opacity:0;pointer-events:none}",
      ".im-avviso.su{animation:imAvviso 1.8s ease}",
      "@keyframes imAvviso{0%{opacity:0;transform:scale(.8)}15%{opacity:1;transform:scale(1.05)}80%{opacity:1}100%{opacity:0}}",
      // 👥 l'altro impostore sulla carta (anche piccola) e 🔪 a eliminazione: chi è fuori, il ruolo svelato in grande
      ".im-c-socio{font-size:.82rem;font-weight:800;line-height:1.15;color:var(--accento)}.im-c-socio:empty{display:none}",
      ".im-carta.due:not(.grande){height:58px}.im-carta.grande .im-c-socio{font-size:.95rem;margin-top:4px}",
      ".im-riga.fuori{opacity:.5}.im-riga.fuori .im-ind{-webkit-line-clamp:1}",
      ".im-fuori{flex:1;display:flex;flex-direction:column;justify-content:center;gap:14px;min-height:0}",
      ".im-riv{text-align:center;flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 12px;border-radius:22px;background:var(--carta);box-shadow:var(--ombra);animation:imRiv .45s ease both}",
      ".im-riv .ic{font-size:3.4rem;line-height:1}.im-riv b{font-size:1.65rem;font-weight:900;line-height:1.15;overflow-wrap:anywhere}.im-riv small{font-size:.92rem;opacity:.85;line-height:1.25}",
      ".im-riv.imp{box-shadow:inset 0 0 0 2px var(--o-rosso),var(--ombra)}.im-riv.spia{box-shadow:inset 0 0 0 2px var(--o-oro),var(--ombra)}.im-riv.cit{box-shadow:inset 0 0 0 2px var(--o-verde),var(--ombra)}",
      ".im-riv.piccolo{padding:8px 10px;gap:2px}.im-riv.piccolo .ic{font-size:2rem}.im-riv.piccolo b{font-size:1.25rem}.im-riv.piccolo small{font-size:.84rem}",
      "@keyframes imRiv{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}",
      ".im-resta{text-align:center;display:flex;flex-direction:column;gap:2px;flex:none}.im-resta b{font-size:1.1rem}.im-resta span{font-size:.88rem;opacity:.85}",
      ".im-ultimo{margin:0;text-align:center;font-weight:900;font-size:1.02rem;flex:none;overflow-wrap:anywhere}",
      // =====================================================================================================
      // 🤍 BIANCO E ORO (tutte le regole sotto .oro.g-impostore: valgono solo nelle schermate chiare di questo gioco)
      // La carta della parola: il dorso è scuro con un filo d'oro (come il dorso di una carta da gioco), il fronte
      // è avorio con la doppia cornice dorata e la parola in carattere elegante. Solo colori, bordi, ombre, caratteri.
      // =====================================================================================================
      // 🌙 la carta è vetro pieno scuro (il dorso di una carta da gioco di notte) con un filo lampone dentro; le scritte chiare
      ".oro.g-impostore .im-carta,.oro.g-impostore .im-rl-carta{background:var(--o-carta-piena);color:var(--o-testo);box-shadow:inset 0 0 0 1px var(--o-filo-oro),var(--o-ombra-alta)}",
      ".oro.g-impostore .im-c-coperta,.oro.g-impostore .im-rl-dorso{color:var(--o-testo)}",
      ".oro.g-impostore .im-c-coperta::before,.oro.g-impostore .im-rl-dorso::before{content:\"\";position:absolute;inset:5px;border-radius:12px;border:1px solid rgba(255,79,134,.45);pointer-events:none}",
      ".oro.g-impostore .im-carta.grande .im-c-coperta::before,.oro.g-impostore .im-rl-dorso::before{inset:8px;border-radius:15px}",
      ".oro.g-impostore .im-c-tx,.oro.g-impostore .im-rl-dt{font-family:var(--o-tit);font-weight:700;letter-spacing:.01em}",
      ".oro.g-impostore .im-carta.grande .im-c-tx{font-size:1.45rem}.oro.g-impostore .im-rl-dt{font-size:1.7rem;font-weight:700}",
      ".oro.g-impostore .im-rl-dito{font-size:3rem}.oro.g-impostore .im-rl-dn{font-size:.9rem;color:var(--o-tenue)}",
      ".oro.g-impostore .im-c-dentro,.oro.g-impostore .im-rl-fronte{background:var(--o-carta-2);color:var(--o-testo);",
      "box-shadow:inset 0 0 0 1.5px var(--o-filo-oro),inset 0 0 0 6px var(--o-carta-piena),inset 0 0 0 7px var(--o-filo-oro);border-radius:inherit}",
      ".oro.g-impostore .im-c-su,.oro.g-impostore .im-c-giu,.oro.g-impostore .im-rl-su,.oro.g-impostore .im-rl-giu{color:var(--o-tenue);opacity:1;font-size:.82rem;line-height:1.25;font-weight:650}",
      ".oro.g-impostore .im-rl-su,.oro.g-impostore .im-rl-giu{font-size:.95rem}",
      ".oro.g-impostore .im-c-grande,.oro.g-impostore .im-rl-parola{font-family:var(--o-tit);font-weight:700;letter-spacing:.005em;color:var(--o-testo)}",
      ".oro.g-impostore .im-c-grande{font-size:1.6rem;line-height:1.05}.oro.g-impostore .im-carta.grande .im-c-grande{font-size:2.5rem}.oro.g-impostore .im-carta.grande .im-c-grande.lunga{font-size:1.85rem}",
      ".oro.g-impostore .im-rl-parola::after{content:\"\";display:block;width:44px;height:1px;background:var(--o-oro);margin:12px auto 0}",
      ".oro.g-impostore.senza-testa>.testa .btn-piccolo{background:var(--o-carta);color:var(--o-testo);box-shadow:inset 0 0 0 1px var(--o-filo-oro),var(--o-ombra)}",
      ".oro.g-impostore .im-c-socio,.oro.g-impostore .im-rl-socio{color:var(--o-oro-testo);font-weight:800}.oro.g-impostore .im-rl-socio{margin-top:4px;font-size:1.05rem}",
      // la barra in alto e i titoli dei momenti
      ".oro.g-impostore .im-stato{color:var(--o-testo);font-weight:800}",
      ".oro.g-impostore .im-tit b,.oro.g-impostore .im-testa b,.oro.g-impostore .im-resta b{font-family:var(--o-tit);font-weight:700;letter-spacing:.005em;color:var(--o-testo)}",
      ".oro.g-impostore .im-tit b{font-size:1.5rem;line-height:1.05}.oro.g-impostore .im-testa b{font-size:1.65rem;line-height:1.05}",
      ".oro.g-impostore .im-tit small,.oro.g-impostore .im-testa small,.oro.g-impostore .im-resta span,.oro.g-impostore .im-riv small{color:var(--o-tenue);opacity:1}",
      ".oro.g-impostore .im-conto,.oro.g-impostore .im-ruoli{color:var(--o-tenue);opacity:1}",
      ".oro.g-impostore .im-pronto .quanti{opacity:1}",   // (sul tasto lampone la scritta piccola resta bianca piena: a .75 scendeva a 3,4:1)
      // righe, pillole, voti
      ".oro.g-impostore .im-nome{color:var(--o-testo)}.oro.g-impostore .im-ind{color:var(--o-testo)}",
      ".oro.g-impostore .im-w.ultimo{color:var(--o-oro-testo)}",
      ".oro.g-impostore .im-riga.fuori,.oro.g-impostore .im-riga.via{background:var(--o-fondo-2)}",
      ".oro.g-impostore .im-ordine span,.oro.g-impostore .im-pill{background:var(--o-carta);color:var(--o-testo);box-shadow:inset 0 0 0 1px var(--o-filo-oro)}",
      ".oro.g-impostore .im-ordine span.primo,.oro.g-impostore .im-pill.primo{background:var(--o-scuro);color:var(--o-scuro-testo);box-shadow:none}",
      ".oro.g-impostore .im-inizia small{color:var(--o-tenue);opacity:1}",
      ".oro.g-impostore .im-inizia b,.oro.g-impostore .im-inizia-l{font-family:var(--o-tit);font-weight:700;color:var(--o-testo)}",
      ".oro.g-impostore .im-inizia b{font-size:2.3rem}",
      ".oro.g-impostore .im-vb,.oro.g-impostore .im-sc,.oro.g-impostore .im-scl{background:var(--o-carta);color:var(--o-testo);border:1.5px solid var(--o-filo-oro);box-shadow:var(--o-ombra)}",
      ".oro.g-impostore .im-vb small{color:var(--o-tenue);opacity:1}",
      ".oro.g-impostore .im-vb.scelto,.oro.g-impostore .im-sc.mia{background:var(--o-carta-viva);border-color:var(--o-oro);box-shadow:0 0 0 1px var(--o-oro),var(--o-ombra)}",
      ".oro.g-impostore .im-vb:disabled,.oro.g-impostore .im-sc:disabled{color:var(--o-testo)}",
      ".oro.g-impostore .im-sc.giusta,.oro.g-impostore .im-scl.giusta{background:var(--o-verde);color:var(--o-verde-testo);border-color:var(--o-verde);box-shadow:none}",   // (scritta scura sul verde: il bianco era a 2:1)
      ".oro.g-impostore .im-sc.sbagliata,.oro.g-impostore .im-scl.sbagliata{background:var(--o-rosso);color:#fff;border-color:var(--o-rosso);box-shadow:none}",
      // 🌙 sul telefono solo questi sono tasti .btn: la regola del vetro dell'app (6 classi) li batteva e il verde/rosso non si vedeva (scritta scura su vetro scuro). Qui la stessa specificità
      ".oro.g-impostore .im-scl.giusta:not(.btn-primario):not(.btn-verde):not(.btn-rosso):not(.btn-fantasma){background:var(--o-verde);color:var(--o-verde-testo);border-color:var(--o-verde);box-shadow:none}",
      ".oro.g-impostore .im-scl.sbagliata:not(.btn-primario):not(.btn-verde):not(.btn-rosso):not(.btn-fantasma){background:var(--o-rosso);color:#fff;border-color:var(--o-rosso);box-shadow:none}",
      // lo spoglio
      ".oro.g-impostore .im-sp-r{background:var(--o-carta);box-shadow:inset 0 0 0 1px var(--o-filo),var(--o-ombra)}",
      ".oro.g-impostore .im-sp-r.piu{background:var(--o-carta-viva);border-color:var(--o-oro);box-shadow:0 0 0 1px var(--o-oro),var(--o-ombra)}",
      ".oro.g-impostore .im-bolla{background:var(--o-fondo-2);color:var(--o-testo);font-weight:800;font-variant-numeric:lining-nums tabular-nums;box-shadow:inset 0 0 0 1px var(--o-filo-oro)}",
      ".oro.g-impostore .im-verdetto .v1{color:var(--o-tenue);opacity:1}",
      ".oro.g-impostore .im-da.su,.oro.g-impostore .im-punti{color:var(--o-tenue);opacity:1}",
      ".oro.g-impostore .im-verdetto .v2,.oro.g-impostore .im-v2l{font-family:var(--o-tit);font-weight:700;font-size:1.9rem;color:var(--o-testo)}",
      // fine mano e chi è uscito
      ".oro.g-impostore .im-svela{background:var(--o-carta);box-shadow:inset 0 0 0 1px var(--o-filo-oro),var(--o-ombra);border-radius:16px;padding:8px 12px}",
      ".oro.g-impostore .im-svela .chi{font-family:var(--o-tit);font-weight:700;font-size:1.3rem}.oro.g-impostore .im-svela .par{color:var(--o-tenue);opacity:1}",
      ".oro.g-impostore .im-es-r .vo{color:var(--o-tenue);opacity:1}.oro.g-impostore .im-es-r .pi{color:var(--o-verde)}.oro.g-impostore .im-es-r .pi.zero{color:var(--o-tenue)}",
      ".oro.g-impostore .im-es-r .tot{font-weight:900}",
      ".oro.g-impostore .im-riv{background:var(--o-carta)}",
      ".oro.g-impostore .im-ris{font-family:var(--o-tit);font-weight:700;font-size:1.45rem}",
      // l'orologio sullo stesso telefono
      ".oro.g-impostore .im-orol.scaduto:not(.btn-primario):not(.btn-verde):not(.btn-rosso):not(.btn-fantasma){background:var(--o-rosso);color:#fff;box-shadow:none}",
      // schermi alti: righe più comode
      "@media (min-height:780px){.im-es-r{padding:8px 12px;font-size:1rem}.im-es.fitta .im-es-r{padding:5px 10px;font-size:.92rem}.im-riga{padding:8px 12px}.im-sp-r{padding:9px 12px}.im-vb{min-height:56px}.im-lista.fitta .im-riga{padding:6px 8px}}",
      // =====================================================================================================
      // 🎲 IL TEMA (13 dic 2026): un tasto solo in «Prepariamo la partita», il foglio coi temi due per riga
      ".im-tema-riga{display:flex}.im-tema-b{flex:1;display:flex;align-items:center;gap:10px;min-height:50px;padding:8px 14px;font-size:1rem;font-weight:800;text-align:left}",
      ".im-tema-b .ci{font-size:1.5rem;line-height:1}.im-tema-b .valore{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.im-tema-f{flex:none;font-size:.8rem;opacity:.75;font-weight:700}",
      ".im-tm-f{max-height:calc(var(--alt,100dvh) - 24px)}.im-tm-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;overflow-y:auto;min-height:0}",
      ".im-tm{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;column-gap:8px;align-items:center;text-align:left;padding:7px 10px;border-radius:14px;border:1.5px solid var(--o-filo,rgba(255,255,255,.12));background:var(--o-carta,rgba(255,255,255,.06));color:inherit;font:inherit;cursor:pointer;min-height:52px}",
      ".im-tm-i{grid-row:1/3;font-size:1.55rem;line-height:1}.im-tm b{font-size:.9rem;line-height:1.1;overflow-wrap:anywhere}.im-tm small{font-size:.7rem;opacity:.7}",
      ".im-tm.si{border-color:var(--o-lampone,#e0225a);background:var(--o-carta-viva,rgba(224,34,90,.18));box-shadow:0 0 0 1px var(--o-lampone,#e0225a)}",
      // 🎬 LA RIVELAZIONE (13 dic 2026): «Sara era…», il rullo uguale per ogni esito, poi il ruolo in grande col suo colore
      ".im-verdetto .v1.grande{font-size:1.35rem;font-weight:900;opacity:1;overflow-wrap:anywhere}",
      ".oro.g-impostore .im-verdetto .v2.r-imp,.im-verdetto .v2.r-imp{color:var(--o-rosso,#ff4f6d);font-size:2.2rem;letter-spacing:.02em}",
      ".oro.g-impostore .im-verdetto .v2.r-cit,.im-verdetto .v2.r-cit{color:var(--o-verde,#3ddc97);font-size:2.2rem;letter-spacing:.02em}",
      ".oro.g-impostore .im-verdetto .v2.r-spia,.im-verdetto .v2.r-spia{color:var(--o-oro,#ffc94d);font-size:2.2rem;letter-spacing:.02em}",
      ".im-verdetto .v2.su.r-imp,.im-verdetto .v2.su.r-cit,.im-verdetto .v2.su.r-spia{animation:imBum .5s ease both}",
      "@keyframes imBum{0%{transform:scale(.6);opacity:0}60%{transform:scale(1.12);opacity:1}100%{transform:none;opacity:1}}",
      ".im-puntini::after{content:'';display:inline-block;width:1.2em;white-space:nowrap;text-align:left;animation:imPun 1s steps(4) infinite}",
      "@keyframes imPun{0%{content:''}25%{content:'.'}50%{content:'..'}75%{content:'...'}}",
      // le rivelazioni di fine mano: una carta alla volta (chi era l'infiltrato, chi aveva la parola simile), poi i punti
      ".im-rv{display:flex;flex-direction:column;gap:6px;flex:none}",
      ".im-rv-c{text-align:center;padding:8px 12px;border-radius:16px;background:var(--o-carta,rgba(255,255,255,.06));box-shadow:inset 0 0 0 1px var(--o-filo-oro,rgba(255,255,255,.12))}",
      ".im-rv-c .p{font-size:.95rem;font-weight:700;opacity:.85}.im-rv-c .r{font-size:1.6rem;font-weight:900;line-height:1.15;overflow-wrap:anywhere;opacity:0;transform:scale(.7)}",
      ".im-rv-c .r.su{animation:imBum .5s ease both}.im-rv-c.imp .r{color:var(--o-rosso,#ff4f6d)}.im-rv-c.spia .r{color:var(--o-oro,#ffc94d)}",
      ".im-rv-c .w{display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px;opacity:0;transition:opacity .35s}.im-rv-c .w.su{opacity:1}",
      ".im-rv-c .w b{font-size:1.15rem;padding:3px 10px;border-radius:10px;background:var(--o-fondo-2,rgba(255,255,255,.08));overflow-wrap:anywhere}.im-rv-c .w i{font-style:normal;opacity:.7;font-size:.85rem}",
      ".im-dopo{transition:opacity .4s}.im-dopo.giu{opacity:0;pointer-events:none}",
      // il totale sempre in vista e 👑 a chi è in testa
      ".im-re{font-size:.9em}",
      ".im-fine-t{display:flex;gap:8px;flex:none}.im-fine-t>.btn{flex:1}",
      ".im-tema-p{display:block;margin:8px auto 6px;padding:6px 12px;border-radius:999px;border:1px solid var(--o-filo-oro,rgba(255,255,255,.2));background:none;color:inherit;font:inherit;font-size:.85rem;font-weight:700;cursor:pointer;opacity:.9}",
    ].join("");
    document.head.appendChild(st);
  }
})();
