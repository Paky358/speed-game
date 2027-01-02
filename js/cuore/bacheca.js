/* =========================================================
   PEZZO DEL CUORE — 🏛️ LA BACHECA DEI GRADI (2 gen 2027, chat «📏 Saletta», dal Cervello; decisioni del proprietario in
   docs/giochi/astafanta-classifica.md, «La bacheca dei gradi»: «dobbiamo lasciare trofei importanti in bacheca»).
   Ogni mese giocato nella classifica degli allenatori (js/cuore/allenatori.js) lascia una TARGA che resta per sempre.
   UNA TARGA è un testo corto: "202612|8|1130|74|3" = il mese | il gradino più alto toccato nel mese (0-9) | i punti finali | le partite
   (0 = non si sa) | il posto tra le persone («0» = ancora da contare, «-» = oltre il 150° o mai stato nella classifica di tutti).
   DOVE STA (una lista di testi, niente liste dentro le liste): profilo privato targhe.<gioco>, scheda pubblica alt_<gioco>, l'ospite sul
   telefono (sg-ospite, targhe.<gioco>; salvando il profilo entrano nel profilo).
   QUANDO SI SCRIVE: aprendo l'app (anche senza giocare) e SEMPRE prima della prima partita del mese nuovo, che copre i dati di prima.
   CHI LEGGE la targa di un altro scarta quelle impossibili (leggi).
   COME SI VEDE (interruttore VISTA): la bacheca nel Profilo (sezioneProfilo) e nella scheda che si apre toccando una riga della classifica
   (scheda); la TARGHETTA del mese scorso dietro al nome (fascia) in «Trova la partita», in saletta e al tavolo della Mini Asta. Nell'online
   viaggia un testo corto, "202612|8|1" = mese | gradino | posto se sul podio (perJoin, corta). Chi non ce l'ha resta com'era.
   Pezzo del cuore (js/core.js): vedi AGENTS.md.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  var MAX_TARGHE = 60, N_SOPRA = 150;      // cinque anni di mesi; quante schede al massimo si leggono per sapere il posto
  var VISTA = false;                       // "tutti" | "proprietario" (solo IL PAPPONE) | false = le targhe si salvano ma non si vedono
  var ASPETTO = "A";                       // A = la fascia, B = la targhetta di metallo, C = il gagliardetto (foto in D:/SG-bacheca/foto; sceglie il proprietario)
  var K_PUBB = "sg-targhe-pubb";           // l'ultima lista arrivata nella scheda pubblica (uid e testo): finché non è questa si riprova
  function A() { return cuore.allenatori._; }
  function giochi() { return Object.keys(A().GIOCHI); }
  function nube() { return window.SGNube || null; }
  function profilo() { var N = nube(); try { return N && N.disponibile && N.disponibile() ? N.profilo() : null; } catch (e) { return null; } }
  function ospite() { var N = nube(); try { return !profilo() && N && N.ospite ? N.ospite() : null; } catch (e) { return null; } }
  function chi() { return profilo() || ospite(); }
  function meseTesto(n) { return Math.floor(n / 100) + "-" + ("0" + n % 100).slice(-2); }

  // ---- il testo di una targa ----
  function scrivi(t) { return [t.mm, t.g, t.p, t.n, t.pos].join("|"); }
  function leggiUna(s) {
    var x = typeof s === "string" && s.length < 40 ? /^(\d{6})\|(\d)\|(\d{1,5})\|(\d{1,4})\|(\d{1,3}|-)$/.exec(s) : null;
    return x ? { mm: +x[1], m: meseTesto(+x[1]), g: +x[2], p: +x[3], n: +x[4], pos: x[5] === "-" ? "-" : +x[5] } : null;
  }
  // una targa possibile? Il mese è chiuso e c'era la classifica; i punti e il gradino ci stanno con le partite giocate
  function possibile(t, gioco) {
    var a = A(), G = a.GIOCHI[gioco], ult = a.GRADI.length - 1, mese = t.mm % 100; if (!G || mese < 1 || mese > 12) return false;
    if (t.mm < a.numMese(G.da) || t.mm >= a.numMese(a.meseDi(a.ora())) || t.g > ult) return false;
    var part = t.mm === a.numMese(G.da) ? 0 : a.GRADI[Math.max(0, ult - a.GIU_MESE)].soglia;   // (il primo mese sono partiti tutti da zero)
    var max = part + a.MAX_PUNTI * (t.n || a.MAX_PARTITE_GIORNO * 31);
    return t.n <= a.MAX_PARTITE_GIORNO * 31 && t.p <= max && a.GRADI[t.g].soglia <= max && t.g >= a.gradoDi(t.p);
  }
  // la lista di una persona (una scheda pubblica o il mio profilo) → le targhe buone, una per mese, dalla più nuova
  function leggi(lista, gioco) {
    var visti = {}, out = [];
    (Array.isArray(lista) ? lista : []).slice(0, MAX_TARGHE * 2).forEach(function (s) { var t = leggiUna(s); if (t && !visti[t.mm] && possibile(t, gioco)) { visti[t.mm] = 1; out.push(t); } });
    return out.sort(function (x, y) { return y.mm - x.mm; });
  }
  function grezze(gioco) { var P = chi(), l = P && P.targhe && P.targhe[gioco]; return Array.isArray(l) ? l : []; }
  function mie(gioco) { return leggi(grezze(gioco), gioco || "astafanta"); }

  // ---- il mese chiuso, da quello che c'è nei miei dati ----
  // (le ultime partite contate su QUESTO telefono, solo le mie: servono per il gradino più alto e per chi ha già perso la copia del mese)
  function partiteDel(gioco, a, m) {
    var F = cuore.leggiL("sg-allenatori-fatte", null) || {};
    return (a.u || []).map(function (id) { return F[gioco + "|" + id]; }).filter(function (e) { return e && e.mese === m && e.dopo; });
  }
  function chiuse(gioco) {
    var a0 = A(), P = chi(), a = P && P.allenatori && P.allenatori[gioco], M = a0.meseDi(a0.ora()), out = [];
    if (!a || !a.m) return out;
    function metti(m, p, n, x, pos) {
      var g = Math.max(a0.gradoDi(p), +x || 0); partiteDel(gioco, a, m).forEach(function (e) { g = Math.max(g, +e.dopo.g || 0); });
      var t = { mm: a0.numMese(m), m: m, g: g, p: Math.max(0, Math.round(p)), n: Math.max(0, Math.round(n)), pos: pos }; if (possibile(t, gioco)) out.push(t);
    }
    var po = profilo() ? 0 : "-";   // (l'ospite non è mai stato nella classifica di tutti)
    if (a0.numMese(a.m) < a0.numMese(M) && +a.n > 0) metti(a.m, +a.p || 0, +a.n, a.x, po);
    if (a.c && a.c.m && +a.c.n > 0) metti(a.c.m, +a.c.p || 0, +a.c.n, a.c.x, po);
    else if (a.m === M) {   // (l'ospite che ha già rigiocato prima del 2 gen 2027: la copia del mese non c'era, restano le ultime partite)
      var prima = a0.mesePrima(M, 1), l = partiteDel(gioco, a, prima); if (l.length) metti(prima, +l[l.length - 1].dopo.p || 0, 0, 0, "-");
    }
    return out;
  }
  // mette in bacheca i mesi chiusi che mancano. true se ha cambiato qualcosa. Non aspetta la rete
  function chiudi(gioco) {
    try {
      if (!cuore.allenatori.visibile() || !chi()) return false;
      var l = grezze(gioco).slice(), cambiata = false;
      chiuse(gioco).forEach(function (t) {
        var i = -1; l.forEach(function (s, j) { var x = leggiUna(s); if (x && x.mm === t.mm) i = j; });
        if (i < 0) { l.push(scrivi(t)); cambiata = true; return; }
        var v = leggiUna(l[i]);   // (la stessa: cambia solo se ora si sa di più, es. l'ultima partita del mese arrivata dopo)
        if (t.n > v.n || (t.n === v.n && t.g > v.g)) { t.g = Math.max(t.g, v.g); l[i] = scrivi(t); cambiata = true; }
      });
      if (cambiata) salva(gioco, l);
      return cambiata;
    } catch (e) { return false; }
  }
  function salva(gioco, l) {
    l = l.slice().sort().slice(-MAX_TARGHE); var P = chi(), N = nube(); if (!P) return;
    P.targhe = P.targhe || {}; P.targhe[gioco] = l;
    try { if (N.salvaTarghe) N.salvaTarghe(gioco, l); } catch (e) {}
    pubblica(gioco);
  }
  // la copia nella scheda pubblica: una scrittura sola quando la lista è cambiata; se non passa ci riprova la prossima apertura
  function pubblica(gioco) {
    var P = profilo(), N = nube(), l = P ? grezze(gioco) : []; if (!l.length || !N.scriviScheda) return;
    var u = ((N.utente && N.utente()) || {}).uid || P.uid || "", firma = u + " " + gioco + " " + l.join(" ");
    if (cuore.leggiL(K_PUBB, "") === firma) return;
    var campi = {}; campi["alt_" + gioco] = l;
    try { N.scriviScheda(campi).then(function () { cuore.scriviL(K_PUBB, firma); }, function () {}); } catch (e) {}
  }

  // ---- il mio posto nel mese chiuso (tra le persone, come in «♾️ Di sempre»): si conta una volta sola, dal secondo giorno del mese nuovo ----
  function contaPosto(gioco) {
    var a = A(), N = nube(), M = a.meseDi(a.ora()); if (!profilo() || !N.classificaCampo || a.partiRoma(a.ora()).day < 2) return Promise.resolve(false);
    var t = mie(gioco).filter(function (x) { return x.pos === 0 && x.m === a.mesePrima(M, 1); })[0]; if (!t) return Promise.resolve(false);
    var b = t.mm * 100000;
    function quanti(campo, da, fino, fa) { return N.classificaCampo(campo, N_SOPRA, { sopra: da, max: fino, pagine: 1, valido: function (x) { return !!fa(x, gioco, t.m); } }).then(function (l) { return l.length; }); }
    return Promise.all([ quanti("al_" + gioco, b + t.p, b + 99999, a.rigaPassata), quanti("alm_" + gioco + "_" + t.mm, t.p, 99999, a.rigaCopia) ]).then(function (q) {
      var n = q[0] + q[1] + 1, l = grezze(gioco).map(function (s) { var x = leggiUna(s); if (x && x.mm === t.mm) { x.pos = n > N_SOPRA ? "-" : n; return scrivi(x); } return s; });
      salva(gioco, l); return true;
    }, function () { return false; });
  }

  // ---- all'apertura dell'app ----
  function avvia(volte) {
    if (!chi()) { if (volte < 12) setTimeout(function () { avvia(volte + 1); }, 5000); return; }
    var N = nube(), ora = N && N.oraServer ? N.oraServer() : Promise.resolve(null);
    Promise.resolve(ora).then(function (o) {
      if (o == null) return;   // (senza l'ora vera non si chiude niente: un telefono con la data sbagliata farebbe una targa finta)
      giochi().forEach(function (g) { chiudi(g); pubblica(g); contaPosto(g); });
    }).catch(function () {});
  }
  setTimeout(function () { avvia(0); }, 6000);

  // =========================================================
  //  COME SI VEDE
  // =========================================================
  var el = cuore.el;
  function vista() {
    if (window.__bacheca !== undefined) return !!window.__bacheca;   // (solo le prove e le foto)
    return VISTA === "tutti" || (VISTA === "proprietario" && !!(cuore.eProprietario && cuore.eProprietario()));
  }
  function aspetto() { return window.__bachecaAspetto || ASPETTO; }
  function nomeMese(t) { return A().MESI[t.mm % 100 - 1]; }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  var MED = { 1: "🥇", 2: "🥈", 3: "🥉" };
  function podio(t) { return t.pos >= 1 && t.pos <= 3 ? t.pos : 0; }

  // ---- la targhetta che viaggia nell'online: solo il mese scorso ----
  function corta(t) { return t ? t.mm + "|" + t.g + "|" + podio(t) : undefined; }
  function scorsa(l) { var a = A(), mm = a.numMese(a.mesePrima(a.meseDi(a.ora()), 1)); return (l || []).filter(function (t) { return t.mm === mm; })[0] || null; }
  function perJoin(gioco) { try { return vista() ? corta(scorsa(mie(gioco))) : undefined; } catch (e) { return undefined; } }
  function delPersonaggio(k) { try { return vista() && cuore.personaggi.acceso() ? corta(scorsa(cuore.personaggi.targhe(k))) : undefined; } catch (e) { return undefined; } }
  // quella di un altro telefono: il testo buono, o undefined (mai fidarsi: entra nella pagina solo come numeri)
  function ok(s, gioco) {
    var x = typeof s === "string" && s.length < 14 ? /^(\d{6})\|(\d)\|([0-3])$/.exec(s) : null, a = A(); if (!x) return undefined;
    var mm = +x[1], G = a.GIOCHI[gioco || "astafanta"];
    return mm % 100 >= 1 && mm % 100 <= 12 && mm >= a.numMese(G.da) && mm === a.numMese(a.mesePrima(a.meseDi(a.ora()), 1)) ? s : undefined;
  }
  function daCorta(s, gioco) { if (!vista() || !(s = ok(s, gioco))) return null; var x = s.split("|"); return { mm: +x[0], g: +x[1], pos: +x[2] }; }
  // la fascia dietro al nome: si mette per prima dentro il riquadro del nome, che prende la classe «bh-con». piccola = al tavolo (solo il
  // colore e lo stemma). null = niente targa: il riquadro resta com'era
  // LA FASCIA HA DUE PARTI SEPARATE (2 gen 2027, il proprietario venderà «lo sfondo del nome» nello Shop):
  //   .bh-grado   = il grado del mese scorso (scritta, stemma, filo del podio): si guadagna e basta, MAI in vendita;
  //   .bh-cornice = lo sfondo dietro al nome: oggi uno stile solo, «base», che prende il colore del grado.
  // Uno stile nuovo = una riga in CORNICI e la sua classe co-<id> nel CSS. Può esserci la cornice senza grado (chi non ha la targa) e il
  // grado senza cornice comprata (base). La vendita, e come la cornice viaggia nell'online, non stanno qui.
  var CORNICI = { base: 1 };
  function corniceOk(c) { return typeof c === "string" && Object.prototype.hasOwnProperty.call(CORNICI, c) ? c : "base"; }
  function fascia(s, piccola, cornice) {
    var t = daCorta(s), E = t && cuore.allenatori.etichetta(t.g), co = corniceOk(cornice); if (!vista() || (!t && co === "base")) return null;
    var grado = !t ? null : el("span", { class: "bh-grado" + (t.pos ? " pod p" + t.pos : "") }, [
      piccola ? null : el("span", { class: "bh-f-t" }, [ el("small", { text: cap(nomeMese(t)) }), el("b", { text: E.corto + (t.pos ? " · " + t.pos + "°" : "") }) ]),
      cuore.allenatori.stemma(t.g, "bh-f-s") ].filter(Boolean));
    return el("span", { class: "bh-fascia bh-" + aspetto() + (t ? " al-g" + t.g : "") + (piccola ? " piccola" : ""), title: t ? cap(nomeMese(t)) + " · " + E.nome : "" }, [ el("span", { class: "bh-cornice co-" + co }), grado ].filter(Boolean));
  }
  // mette, cambia o toglie la fascia di un riquadro (solo se è cambiata: niente lampeggio)
  function mettiFascia(nodo, s, piccola, cornice) {
    var co = corniceOk(cornice), k = !vista() ? "" : co === "base" ? s || "" : (s || "") + "#" + co; if ((nodo._bh || "") === k) return; nodo._bh = k;
    var v = nodo.querySelector(":scope > .bh-fascia"); if (v) v.remove();
    var f = k ? fascia(s, piccola, co) : null; if (f) nodo.insertBefore(f, nodo.firstChild);
    nodo.classList.toggle("bh-con", !!f); nodo.classList.toggle("bh-congrado", !!(f && f.querySelector(".bh-grado")));
  }

  // ---- la bacheca ----
  function targa(t, grande) {
    var E = cuore.allenatori.etichetta(t.g), pos = podio(t);
    return el("div", { class: "bh-targa bh-" + aspetto() + " al-g" + t.g + (grande ? " grande" : "") + (pos ? " pod p" + pos : "") + (t.corso ? " corso" : "") }, [
      cuore.allenatori.stemma(t.g, "bh-s"),
      el("div", { class: "bh-t" }, [
        el("small", { class: "bh-mese", text: cap(nomeMese(t)) + " " + Math.floor(t.mm / 100) }),
        el("b", { class: "bh-nome", text: E.nome }),
        el("span", { class: "bh-det", text: t.corso ? "in corso" : pos ? MED[pos] + " " + pos + "° del mese" : grande ? cuore.cifre(t.p) + " punti" + (t.n ? " · " + cuore.cifre(t.n) + (t.n === 1 ? " partita" : " partite") : "") : cuore.cifre(t.p) + " punti" })
      ])
    ]);
  }
  function piuAlta(l) { return l.slice().sort(function (x, y) { return y.g - x.g || (podio(x) || 9) - (podio(y) || 9) || y.p - x.p || y.mm - x.mm; })[0]; }
  // la più alta in grande, poi le altre dalla più nuova. corso = il mese di adesso (solo per me). max = quante se ne vedono
  function parete(l, corso, max) {
    var su = piuAlta(l), altre = l.filter(function (t) { return t !== su; }); if (corso) altre.unshift(corso); if (max) altre = altre.slice(0, max);
    return el("div", { class: "bh-parete" }, [ su ? targa(su, true) : null, altre.length ? el("div", { class: "bh-griglia" }, altre.map(function (t) { return targa(t); })) : null ].filter(Boolean));
  }
  function inCorso(gioco) { var m = cuore.allenatori.mio(gioco); return m.n ? { mm: A().numMese(m.mese), g: m.g, p: m.p, n: m.n, pos: 0, corso: true } : null; }
  function sezioneProfilo(gioco) {
    gioco = gioco || "astafanta"; if (!vista() || !cuore.allenatori.visibile()) return null;
    chiudi(gioco);
    var l = mie(gioco), c = inCorso(gioco), VISTE = 3, box = el("div", { class: "bh-profilo" }, [ el("div", { class: "etichetta", text: "🏆 La tua bacheca" }) ]);
    if (!l.length) {
      box.appendChild(el("p", { class: "modulo-nota bh-vuota", text: c ? "A fine mese qui arriva la tua prima targa della Mini Asta, e resta per sempre." : "Ogni mese giocato online alla Mini Asta ti lascia qui una targa col tuo grado, per sempre." }));
      if (c) box.appendChild(el("div", { class: "bh-griglia" }, [ targa(c) ]));
      return box;
    }
    box.appendChild(parete(l, c, VISTE));
    if (l.length - 1 + (c ? 1 : 0) > VISTE) box.appendChild(el("button", { class: "bh-tutte", type: "button", text: "Vedi tutte le " + l.length + " targhe", onclick: function () { scheda({ nome: "La tua bacheca", targhe: l, corso: c, mia: true }); } }));
    return box;
  }
  // la scheda di una persona (toccando la sua riga in classifica): il suo gettone, il grado di adesso e la bacheca.
  // o = { nome, gettone, omino, emoji, g, p, targhe, uid: solo per le altre persone: i loro primi tre posti si vedono se tornano con l'albo }
  function scheda(o) {
    if (!vista() || document.querySelector(".bh-velo")) return;
    function via() { if (velo.parentNode) velo.parentNode.removeChild(velo); }
    var l = o.targhe || [], vere = l, corpo = el("div", { class: "sl-foglio-corpo" }), E = o.g != null ? cuore.allenatori.etichetta(o.g) : null;
    var testa = o.mia ? el("b", { class: "bh-sc-nome", text: o.nome }) : el("div", { class: "bh-sc-chi" }, [ cuore.allenatori.faccina(o),
      el("span", {}, [ el("b", { class: "bh-sc-nome", text: o.nome }), E ? el("small", { text: "Adesso: " + E.nome + (o.p != null ? " · " + cuore.cifre(o.p) + " punti" : "") }) : null ].filter(Boolean)) ]);
    var velo = el("div", { class: "sl-velo bh-velo", role: "dialog", "aria-label": "Bacheca di " + o.nome, onclick: function (e) { if (e.target === velo) via(); } }, [
      el("div", { class: "sl-foglio bh-foglio" }, [
        el("div", { class: "sl-foglio-testa" }, [ testa, el("button", { class: "sl-foglio-x", type: "button", "aria-label": "Chiudi", text: "✕", onclick: via }) ]),
        corpo ]) ]);
    function riempi() { corpo.replaceChildren(l.length ? parete(l, o.corso) : el("p", { class: "modulo-nota bh-vuota", text: "Ancora nessuna targa: la prima arriva a fine mese." })); }
    if (o.uid && vere.some(podio)) {   // (il posto lo scrive il telefono di ognuno: finché l'albo non lo conferma si vedono i punti)
      l = vere.map(function (t) { return Object.assign({}, t, { pos: 0 }); });
      cuore.allenatori.albo("astafanta").then(function (A0) {
        var si = false; l = vere.map(function (t) { var m = (A0 || []).filter(function (x) { return x.m === t.m; })[0], i = m ? m.righe.map(function (r) { return r.uid; }).indexOf(o.uid) + 1 : 0; if (i) si = true; return Object.assign({}, t, { pos: i }); });
        if (si && velo.parentNode) riempi();
      }, function () {});
    }
    riempi(); document.body.appendChild(velo);
  }

  // =========================================================
  //  AL CUORE
  // =========================================================
  cuore.bacheca = { vista: vista, perJoin: perJoin, delPersonaggio: delPersonaggio, ok: ok, fascia: fascia, mettiFascia: mettiFascia, CORNICI: CORNICI, targa: targa, parete: parete, sezioneProfilo: sezioneProfilo, scheda: scheda,
    chiudi: chiudi, mie: mie, leggi: leggi, pubblica: pubblica, contaPosto: contaPosto, avvia: function () { avvia(0); } };
})();
