/* =========================================================
   GIOCO — "Nomi, Cose e Città"
   Un telefono solo. Ogni giro esce UNA lettera uguale per
   tutti: a turno ciascuno riempie le categorie con parole
   che iniziano con quella lettera. Poi il gruppo VOTA parola
   per parola: se più della metà dà l'ok vale 10 punti, 5 se
   due hanno scritto la stessa parola, 0 se bocciata o vuota.
   Le categorie stanno in data/ncc-categorie.js; qui il gioco
   aggiunge quelle scritte dai giocatori (salvate sul telefono).
   ========================================================= */
(function () {
  "use strict";

  var LETTERE = "ABCDEFGILMNOPRSTV".split(""); // lettere comode in italiano
  var DIFFICILI = ["U", "Z"];                  // in più, se l'avete scelto nelle regole
  var K_PERSO = "sg_ncc_perso";
  var K_SCELTE = "sg_ncc_scelte";   // le categorie scelte l'ultima volta (solo i nomi)
  var K_SALVATI = "sg_ncc_salvati"; // partite online già salvate nei trofei (anche dopo una ricarica)
  var K_BOZZA = "sg_ncc_bozza";     // il foglio che sto scrivendo online (se la pagina si ricarica lo ritrovo)
  var MAX_CAT = 8, MIN_CAT = 3;
  var PUNTI_OK = 10;      // parola valida e unica
  var PUNTI_DOPPIA = 5;   // parola valida ma scritta anche da un altro
  var SALVATI_NCC = {};
  function sessioneNcc() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function leggiLS(k, def) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
  function scriviLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  // posti con i pari merito: stessi punti = stesso posto (lista già in ordine di punti)
  function conPosti(lista) { return lista.map(function (p) { return { p: p, pos: 1 + lista.filter(function (q) { return q.punti > p.punti; }).length }; }); }
  function medaglia(pos) { return ["🥇", "🥈", "🥉"][pos - 1] || pos + "°"; }
  function nomiInsieme(n) { return n.length <= 1 ? (n[0] || "") : n.slice(0, -1).join(", ") + " e " + n[n.length - 1]; }

  // I progressi si accumulano durante i giri e si salvano una volta sola alla fine.
  function nuovoProgresso() { return { paroleValide: 0, paroleDoppie: 0, giriCompleti: 0, giriPerfetti: 0 }; }
  function registraProgresso(g, cats, risposte, valida, esito) {
    var p = g._trofei || (g._trofei = nuovoProgresso());
    var piene = 0, giuste = 0, doppie = 0;
    cats.forEach(function (_, ci) {
      if (risposte[ci]) piene++;
      if (valida[ci]) { giuste++; if (esito[ci] === PUNTI_DOPPIA) doppie++; }
    });
    p.paroleValide += giuste; p.paroleDoppie += doppie;
    if (piene === cats.length) p.giriCompleti++;
    if (giuste === cats.length) p.giriPerfetti++;
  }
  function salvaTrofeiNcc(t, sessione, id, nome, giocatore, vittoria, online) {
    if (!giocatore || !giocatore._trofei) return;
    if (t.prova || (t.linkParams && t.linkParams.prova) || !window.SGNube || !SGNube.disponibile() || !SGNube.pronto()) return;
    var prof = SGNube.profilo(); if (!prof || !prof.nome) return;
    // Online è autorevole l'host; ogni telefono salva soltanto i propri dati.
    // Sul telefono condiviso conta il posto col nome del profilo.
    if (!online && String(nome || "").trim().toLowerCase() !== String(prof.nome).trim().toLowerCase()) return;
    var chiave = String(sessione || "") + "|" + String(id || "");
    if (SALVATI_NCC[chiave]) return;
    var giaFatti = leggiLS(K_SALVATI, []); if (!Array.isArray(giaFatti)) giaFatti = [];
    if (online && giaFatti.indexOf(chiave) >= 0) return;   // ricaricato sul podio: questa partita è già salvata
    SALVATI_NCC[chiave] = true;
    if (online) { giaFatti.push(chiave); scriviLS(K_SALVATI, giaFatti.slice(-30)); }
    var stat = giocatore._trofei, inc = [["partite", 1]];
    if (vittoria) inc.push(["vinte", 1]);
    if (online) inc.push(["partiteOnline", 1]);
    if (online && vittoria) inc.push(["vinteOnline", 1]);
    ["paroleValide", "paroleDoppie", "giriCompleti", "giriPerfetti"].forEach(function (k) { if (stat[k]) inc.push([k, stat[k]]); });
    SGNube.salvaProgressi(null, "nomicose", inc, [["puntiMax", giocatore.punti || 0]], []);
  }

  function catPerso() { try { return JSON.parse(localStorage.getItem(K_PERSO)) || []; } catch (e) { return []; } }
  function salvaPerso(a) { try { localStorage.setItem(K_PERSO, JSON.stringify(a)); } catch (e) {} }

  // una lettera che in questa partita non è ancora uscita (usate = lista che si allunga; finite tutte si ricomincia)
  function letteraACaso(usate, difficili) {
    var tutte = difficili ? LETTERE.concat(DIFFICILI) : LETTERE;
    var libere = tutte.filter(function (l) { return usate.indexOf(l) < 0; });
    if (!libere.length) { var ultima = usate[usate.length - 1]; usate.length = 0; libere = tutte.filter(function (l) { return l !== ultima; }); }
    var l = libere[Math.floor(Math.random() * libere.length)];
    usate.push(l);
    return l;
  }
  // per decidere se due parole sono "uguali": senza maiuscole, accenti e articolo ("la iena" = "Iena", "Cantù" = "cantu")
  function norm(s) { var p = pulisci(s); return chiaveP(p.replace(ARTICOLI, "")) || chiaveP(p) || String(s || "").trim().toLowerCase(); }

  // tutte le categorie che si possono scegliere (per ritrovarle dal nome)
  function tutteCat() {
    var d = window.SG_NCC_CATEGORIE || {}, l = [];
    ["normali", "serata", "black"].forEach(function (k) { (d[k] || []).forEach(function (c) { l.push(c); }); });
    (d.pacchetti || []).forEach(function (p) { (p.categorie || []).forEach(function (c) { l.push(c); }); });
    return l.concat(catPerso());
  }
  // almeno 3 categorie: se ne mancano aggiungo le classiche (Nome, Città, …) dopo quelle scelte
  function completaCat(lista) {
    var c = (lista || []).slice(0, MAX_CAT), d = window.SG_NCC_CATEGORIE || { normali: [] };
    for (var i = 0; c.length < MIN_CAT && i < d.normali.length; i++) {
      if (!c.some(function (x) { return x.testo === d.normali[i].testo; })) c.push(d.normali[i]);
    }
    return c;
  }

  // ---- le risposte giuste partono già col pollice su ----
  // "giusta" = inizia con la lettera del giro ed è nell'elenco della sua categoria (file parole/ncc.js, caricato solo per questo gioco)
  var PAROLE = null;   // { "Città": { "milano": 1, … }, … }
  function pulisci(s) { s = String(s || "").toLowerCase(); try { s = s.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) {} return s.replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ").trim(); }
  var ARTICOLI = /^(il|lo|la|i|gli|le|l|un|uno|una)\s+/;
  function chiaveP(s) { return s.replace(/\s+/g, ""); }
  function preparaParole() {
    if (PAROLE || !window.SG_NCC_PAROLE) return;
    var P = {};
    Object.keys(window.SG_NCC_PAROLE).forEach(function (cat) {
      var set = {}, n = 0;
      String(window.SG_NCC_PAROLE[cat]).split("|").forEach(function (w) { var p = pulisci(w); if (!p) return; n++; set[chiaveP(p)] = 1; set[chiaveP(p.replace(ARTICOLI, ""))] = 1; });
      if (n >= 20) P[cat] = set;   // un elenco vuoto o troppo corto vale come "niente elenco": conta solo la lettera
    });
    PAROLE = P;
  }
  function caricaParole() {
    if (window.SG_NCC_PAROLE) { preparaParole(); return Promise.resolve(PAROLE); }
    if (!caricaParole.p) caricaParole.p = new Promise(function (ok) {
      var sc = document.createElement("script"); sc.src = "parole/ncc.js"; sc.async = true;
      sc.onload = function () { preparaParole(); ok(PAROLE); };
      sc.onerror = function () { caricaParole.p = null; ok(null); };   // senza elenco si gioca come prima
      document.head.appendChild(sc);
    });
    return caricaParole.p;
  }
  // forme da cercare: com'è scritta, senza articolo, e dal plurale al singolare (gatti→gatto, banche→banca, ciliegie→ciliegia)
  function formeP(p) {
    var u = p.replace(ARTICOLI, ""), f = [p, u];
    if (u.indexOf(" ") < 0 && u.length > 3) {
      if (/chi$/.test(u)) f.push(u.replace(/chi$/, "co"));
      if (/ghi$/.test(u)) f.push(u.replace(/ghi$/, "go"));
      if (/che$/.test(u)) f.push(u.replace(/che$/, "ca"));
      if (/ghe$/.test(u)) f.push(u.replace(/ghe$/, "ga"));
      if (/i$/.test(u)) f.push(u.replace(/i$/, "o"), u.replace(/i$/, "e"), u.replace(/i$/, "a"), u.replace(/i$/, "io"));
      if (/e$/.test(u)) f.push(u.replace(/e$/, "a"));
    }
    return f.map(chiaveP);
  }
  // false = lettera sbagliata o parola che il gioco non conosce; true = giusta; null = categoria senza elenco (inventata o "black"): conta solo la lettera
  function rispostaGiusta(testo, cat, lettera) {
    if (!iniziaBene(testo, cat, lettera)) return false;
    var set = PAROLE && cat && PAROLE[cat.testo];
    if (!set) return null;
    return formeP(pulisci(testo)).some(function (k) { return !!set[k]; });
  }
  // comincia con la lettera del giro? (con o senza articolo; per le persone vale anche il cognome)
  function iniziaBene(testo, cat, lettera) {
    var p = pulisci(testo); if (!p) return false;
    var l = pulisci(lettera).charAt(0), senza = p.replace(ARTICOLI, ""), pezzi = senza.split(" ");
    var persona = /personaggio|cantante|calciatore|allenatore|rapper|telecronista|cantautore/i.test((cat && cat.testo) || "");
    return senza.charAt(0) === l || p.charAt(0) === l || (persona && pezzi[pezzi.length - 1].charAt(0) === l);
  }
  // ✋ STOP: si può fermare tutti solo con TUTTE le caselle piene di parole con la lettera giusta (come sulla carta)
  function quanteBuone(parole, cats, lettera) { return cats.filter(function (c, k) { return iniziaBene((parole || [])[k], c, lettera); }).length; }
  // ⏱️ I TEMPI (26 dic 2026, il proprietario: «per ogni categoria io direi di mettere almeno 13 secondi… magari ci giocano persone che sono
  //  anche un po' più lente a scrivere… appena uno clicca stop, scala il timer… Trova un metodo bilanciato»). Il tempo della manche è
  //  SEC_CAT secondi per ogni categoria in gioco (di partenza 15: 5 categorie = 75 s). Ogni ✋ STOP (tutte le caselle con la lettera
  //  giusta) TOGLIE secondi al tempo che resta: il primo 10, il secondo 5, il terzo 5, dal quarto niente (TAGLI; il proprietario,
  //  27 dic: «meglio lasciare più tempo alle persone, quindi il primo toglie 10, il secondo 5, il terzo 5 e poi basta»; «uno che è primo
  //  skippa tutte le categorie e fa restare a tutti a 10 secondi»: per questo NON è un tetto). MIN_RESTA: il minimo tecnico, il conto
  //  non scende sotto 3 secondi per un taglio. Finiti tutti si chiude subito. «Ho finito» non toglie niente.
  var SEC_CAT = [12, 15, 20], SEC_CAT_BASE = 15;
  var TAGLI = [10000, 5000, 5000], MIN_RESTA = 3000, GRAZIA_RIP = 20000;
  function taglioN(k) { return TAGLI[k] || 0; }   // quanto toglie il k-esimo STOP (da 0)
  function tempoManche(imp, cats) {   // in millisecondi: secondi per categoria × categorie (le regole vecchie col tempo intero valgono ancora)
    var sc = +((imp && imp.secCat) || 0), n = (cats && cats.length) || 5;
    if (SEC_CAT.indexOf(sc) >= 0) return sc * n * 1000;
    if (imp && +imp.secondi > 0) return +imp.secondi * 1000;
    return SEC_CAT_BASE * n * 1000;
  }

  SG.registra({
    id: "nomicose",
    nome: "Nomi, Cose e Città",
    icona: "✍️",
    descrizione: "Esce una lettera, riempi le categorie con parole che iniziano così, poi votate insieme quali valgono.",
    giocatoriMin: 2,
    giocatoriMax: 10,
    postiOnline: 10,   // posti online
    riprende: true,    // se l'host ricarica a metà partita, la partita riprende da dove era (t.ripresa)
    riserva: true,   // online: se l'host sparisce del tutto (telefono spento), un amico porta avanti la partita
    ritardatari: "turno",   // online: chi arriva a partita cominciata gioca dal giro dopo (con 0 punti)
    difficolta: 2,   // Media — quanto vale vincerlo nel torneo
    modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Vi passate il telefono: scrive uno alla volta", amici: true }],
    regole: [
      "Per scrivere ci sono <b>15 secondi per ogni categoria</b> (5 categorie = 75 secondi): nelle regole si sceglie anche 12 o 20.",
      "Ogni giro esce una <b>lettera</b> uguale per tutti (nella stessa partita non esce due volte): ognuno riempie le categorie con parole che iniziano con quella lettera.",
      "Poi si <b>vota</b> al tabellone, una categoria alla volta: il tasto <b>👍 / 👎</b> accanto a ogni parola dice se vale. Si cambia idea toccando di nuovo; con <b>⋯</b> ognuno vota per conto suo.",
      "Le parole <b>giuste</b> (con la lettera giusta e che il gioco conosce) partono già con <b>👍 da tutti</b>; quelle con la lettera sbagliata o che il gioco non conosce partono bocciate: basta un tocco per cambiare voto.",
      "Se <b>più della metà</b> approva la parola vale <b>10 punti</b>; se due hanno scritto la <b>stessa</b> parola (anche con o senza articolo) valgono <b>5</b> a testa; se è bocciata o vuota, <b>0</b>.",
      "✋ <b>STOP</b> (se l’host lo lascia acceso): come sulla carta, chi riempie <b>tutte le caselle</b> con parole che iniziano con la lettera giusta tocca <b>STOP</b> e il tempo di chi scrive ancora <b>scende di 10 secondi</b>; il secondo STOP toglie altri 5 secondi, il terzo altri 5, poi basta. Quando hanno finito tutti si passa subito ai voti.",
      "Si gioca un certo numero di giri: alla fine vince chi ha più punti. A pari punti si vince insieme.",
      "<b>Online</b> (ognuno dal suo telefono): si scrive tutti nello stesso momento, poi al tabellone ognuno vota dal suo telefono. Una parola <b>vale</b> se non la boccia almeno metà degli altri."
    ],

    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      var dati = window.SG_NCC_CATEGORIE || { normali: [], black: [] };
      // le categorie dell'ultima volta (per nome); la prima volta le 5 classiche
      var scelte = [], salvate = leggiLS(K_SCELTE, null), tutte = tutteCat();
      // (26 dic 2026) chi aveva ancora le 5 di partenza di prima (con Nazione) passa alle nuove: Mestiere al posto di Nazione
      if (Array.isArray(salvate) && salvate.length === 5 && ["Nome di persona", "Città", "Nazione", "Animale", "Colore"].every(function (n) { return salvate.indexOf(n) >= 0; })) { salvate = salvate.map(function (n) { return n === "Nazione" ? "Mestiere" : n; }); scriviLS(K_SCELTE, salvate); }
      if (Array.isArray(salvate)) salvate.forEach(function (n) {
        var c = tutte.filter(function (x) { return x.testo === n; })[0];
        if (c && scelte.length < MAX_CAT && !isScelta(c)) scelte.push(c);
      });
      if (!scelte.length) dati.normali.slice(0, 5).forEach(function (c) { scelte.push(c); });
      dove.categorie = scelte;   // sempre lo stesso elenco: lo cambio, non lo sostituisco
      dove.secCat = SEC_CAT_BASE; dove.secondi = 0;   // ⏱️ (secondi per categoria; secondi = 0: il tempo intero di prima non vale più)
      dove.round = 2;
      dove.difficili = false;
      dove.modo = "telefono";
      if (aiuti.modo) dove.modo = aiuti.modo;   // come giocare l'avete già scelto prima
      else if (!aiuti.torneo && !aiuti.sala) {   // nella sala si gioca sempre online
        box.appendChild(el("div", { class: "etichetta", text: "Come si gioca" }));
        var nota = el("div", { class: "link-avviso", hidden: "hidden" }), bT, bO;
        var scegliModo = function (m) {
          dove.modo = m;
          bT.className = "modo-chip" + (m === "telefono" ? " attiva" : ""); bO.className = "modo-chip" + (m === "online" ? " attiva" : "");
          nota.hidden = (m !== "online");
          nota.textContent = (window.SGNet && SGNet.disponibile())
            ? "Apri una stanza e manda il codice: tutti scrivono insieme, ognuno dal suo telefono, e poi votate al tabellone."
            : "Qui il collegamento non è disponibile. Funziona quando il gioco è aperto dal sito pubblicato online.";
        };
        bT = el("button", { class: "modo-chip attiva", onclick: function () { scegliModo("telefono"); } }, [
          el("span", { class: "mi", text: "📱" }), el("div", {}, [el("div", { class: "mt", text: "Un telefono solo" }), el("div", { class: "ms", text: "Si passa di mano" })])]);
        bO = el("button", { class: "modo-chip", onclick: function () { scegliModo("online"); } }, [
          el("span", { class: "mi", text: "🔗" }), el("div", {}, [el("div", { class: "mt", text: "Ognuno dal suo" }), el("div", { class: "ms", text: "Tutti scrivono insieme" })])]);
        box.appendChild(el("div", { class: "modo-griglia" }, [bT, bO]));
        box.appendChild(nota);
      }

      // le categorie si riconoscono dal nome (le mie categorie vengono rilette e sono oggetti nuovi)
      function isScelta(c) { return scelte.some(function (x) { return x.testo === c.testo; }); }
      var tasti = [];   // { c, chip }: per ridipingere tutti i tasti della stessa categoria
      function ridipingi() { tasti.forEach(function (x) { x.chip.className = "cat-chip" + (isScelta(x.c) ? " attiva" : ""); }); }
      function salvaScelte() { scriviLS(K_SCELTE, scelte.map(function (x) { return x.testo; })); }
      function toggle(c) {
        if (isScelta(c)) { for (var i = scelte.length - 1; i >= 0; i--) if (scelte[i].testo === c.testo) scelte.splice(i, 1); }
        else if (scelte.length >= MAX_CAT) { avvisoMax(); return; }
        else scelte.push(c);
        ridipingi(); aggiornaConta(); salvaScelte(); testoT();
      }
      function chipDi(c) {
        var chip = el("button", { class: "cat-chip" + (isScelta(c) ? " attiva" : ""), onclick: function () { toggle(c); } }, [
          el("span", { class: "ci", text: c.emoji }),
          el("span", { text: c.testo }),
          el("span", { class: "spunta", text: "✓" })
        ]);
        tasti.push({ c: c, chip: chip });
        return chip;
      }

      var conta = el("p", { class: "modulo-nota" }), toMax = null;
      function aggiornaConta() {
        conta.textContent = scelte.length + (scelte.length === 1 ? " categoria scelta" : " categorie scelte")
          + (scelte.length < MIN_CAT ? " · ne servono almeno 3: se mancano aggiungo io le classiche" : "")
          + (scelte.length >= MAX_CAT ? " · massimo " + MAX_CAT : "");
      }
      function avvisoMax() {
        var testo = "Massimo " + MAX_CAT + " categorie: togline una per sceglierne un'altra.";
        conta.textContent = testo;
        clearTimeout(toMax); toMax = setTimeout(aggiornaConta, 2600);
        // anche in basso sullo schermo, dove si sta toccando
        var v = document.getElementById("nc-max");
        if (!v) { v = el("div", { id: "nc-max", style: "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:50;max-width:88%;text-align:center;background:var(--o-rosso);color:#fff;font-weight:800;padding:9px 14px;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.35);pointer-events:none" }); document.body.appendChild(v); }
        v.textContent = testo; clearTimeout(avvisoMax.to);
        avvisoMax.to = setTimeout(function () { if (v.parentNode) v.parentNode.removeChild(v); }, 2600);
      }
      function tastiDi(lista) { var g = el("div", { class: "cat-griglia", "data-pp-tutte": "no" });   // (al massimo 8 categorie: niente «Tutte»)
      lista.forEach(function (c) { g.appendChild(chipDi(c)); }); return g; }
      function griglia(titolo, lista) {
        box.appendChild(el("div", { class: "etichetta", text: titolo }));
        box.appendChild(tastiDi(lista));
      }
      // un gruppo che si apre toccando il titolo (aperto se dentro c'è già qualcosa di scelto)
      function gruppo(titolo, lista, dopo) {
        var d = el("details", { style: "margin:4px 0 8px" });
        d.appendChild(el("summary", { class: "etichetta", style: "cursor:pointer", text: titolo + " · " + lista.length }));
        d.appendChild(tastiDi(lista));
        if (dopo) d.appendChild(dopo);
        if (lista.some(isScelta)) d.open = true;
        box.appendChild(d);
      }

      box.appendChild(conta);
      griglia("Categorie classiche", dati.normali);
      if (dati.serata && dati.serata.length) griglia("🎉 Da serata", dati.serata);
      (dati.pacchetti || []).forEach(function (p) {
        gruppo(p.emoji + " Pacchetto " + p.nome, p.categorie, el("button", { class: "btn btn-fantasma", text: "Gioca solo col pacchetto " + p.nome, onclick: function () {
          scelte.length = 0; p.categorie.slice(0, 6).forEach(function (c) { scelte.push(c); });
          ridipingi(); aggiornaConta(); salvaScelte();
        } }));
      });
      if (dati.black && dati.black.length) gruppo("😈 Black humor", dati.black);

      box.appendChild(el("div", { class: "etichetta", text: "✏️ Le tue categorie" }));
      var gP = el("div", { class: "cat-griglia" });
      box.appendChild(gP);
      function disegnaPerso() {
        tasti = tasti.filter(function (x) { return !gP.contains(x.chip); });
        while (gP.firstChild) gP.removeChild(gP.firstChild);
        catPerso().forEach(function (c) {
          var riga = el("div", { style: "display:flex;gap:6px;align-items:stretch" });
          riga.appendChild(chipDi(c));
          riga.appendChild(el("button", { class: "togli", text: "×", "aria-label": "Elimina", onclick: function () {
            salvaPerso(catPerso().filter(function (x) { return x.testo !== c.testo; }));
            for (var i = scelte.length - 1; i >= 0; i--) if (scelte[i].testo === c.testo) scelte.splice(i, 1);
            disegnaPerso(); ridipingi(); aggiornaConta(); salvaScelte();
          } }));
          gP.appendChild(riga);
        });
      }
      disegnaPerso();

      var campo = el("input", { class: "link-campo", type: "text", maxlength: "28", placeholder: "Es. Un supereroe, Una scusa…" });
      var aggiungi = el("button", { class: "btn btn-fantasma", text: "＋ Aggiungi la categoria", onclick: function () {
        var testo = (campo.value || "").trim();
        if (testo.length < 2) return;
        var lista = catPerso(), nuova = { emoji: "✏️", testo: testo };
        if (!lista.some(function (x) { return x.testo === testo; })) { lista.push(nuova); salvaPerso(lista); }
        campo.value = "";
        disegnaPerso();
        var piena = !isScelta(nuova) && scelte.length >= MAX_CAT;
        if (!isScelta(nuova) && !piena) scelte.push(nuova);
        ridipingi(); salvaScelte();
        if (piena) avvisoMax(); else aggiornaConta();
      } });
      box.appendChild(campo);
      box.appendChild(aggiungi);

      box.appendChild(el("div", { class: "etichetta", text: "Tempo per scrivere" }));
      var bt = {}, notaT = el("p", { class: "modulo-nota" });
      function testoT() { var n = Math.max(MIN_CAT, Math.min(MAX_CAT, scelte.length)); notaT.textContent = "Per ogni categoria: con " + n + " categorie sono " + (dove.secCat * n) + " secondi."; }
      function scegliSec(v) { dove.secCat = v; SEC_CAT.forEach(function (x) { bt[x].className = "modo-chip" + (v === x ? " attiva" : ""); }); testoT(); }
      var gT = el("div", { class: "modo-griglia" });
      [[12, "Svelto"], [15, "Normale"], [20, "Con calma"]].forEach(function (x) {
        var v = x[0];
        bt[v] = el("button", { class: "modo-chip" + (v === SEC_CAT_BASE ? " attiva" : ""), onclick: function () { scegliSec(v); } }, [
          el("div", {}, [ el("div", { class: "mt", text: v + " sec" }), el("div", { class: "ms", text: x[1] }) ]) ]);
        gT.appendChild(bt[v]);
      });
      box.appendChild(gT); box.appendChild(notaT); testoT();

      box.appendChild(el("div", { class: "etichetta", text: "Quanti giri" }));
      var br = {};
      function scegliRound(v) { dove.round = v; [1, 2, 3].forEach(function (x) { br[x].className = "modo-chip" + (v === x ? " attiva" : ""); }); }
      var gR = el("div", { class: "modo-griglia" });
      [1, 2, 3].forEach(function (v) {
        br[v] = el("button", { class: "modo-chip" + (v === 2 ? " attiva" : ""), onclick: function () { scegliRound(v); } }, [
          el("div", {}, [ el("div", { class: "mt", text: v === 1 ? "1 giro" : v + " giri" }) ]) ]);
        gR.appendChild(br[v]);
      });
      box.appendChild(gR);

      box.appendChild(el("div", { class: "etichetta", text: "Lettere" }));
      var bL = [];
      function scegliLett(v) { dove.difficili = v; bL[0].className = "modo-chip" + (!v ? " attiva" : ""); bL[1].className = "modo-chip" + (v ? " attiva" : ""); }
      bL[0] = el("button", { class: "modo-chip attiva", onclick: function () { scegliLett(false); } }, [ el("div", {}, [ el("div", { class: "mt", text: "Solo le comode" }) ]) ]);
      bL[1] = el("button", { class: "modo-chip", onclick: function () { scegliLett(true); } }, [ el("div", {}, [ el("div", { class: "mt", text: "Anche U e Z" }), el("div", { class: "ms", text: "per esperti" }) ]) ]);
      box.appendChild(el("div", { class: "modo-griglia" }, [bL[0], bL[1]]));

      // ✋ STOP come sulla carta: di partenza acceso, l'host lo può spegnere
      dove.stop = true;
      box.appendChild(el("div", { class: "etichetta", text: "✋ STOP" }));
      var bS = [];
      function scegliStop(v) { dove.stop = v; bS[0].className = "modo-chip" + (v ? " attiva" : ""); bS[1].className = "modo-chip" + (!v ? " attiva" : ""); }
      bS[0] = el("button", { class: "modo-chip attiva", onclick: function () { scegliStop(true); } }, [ el("div", {}, [ el("div", { class: "mt", text: "Sì" }) ]) ]);
      bS[1] = el("button", { class: "modo-chip", onclick: function () { scegliStop(false); } }, [ el("div", {}, [ el("div", { class: "mt", text: "No" }) ]) ]);
      box.appendChild(el("div", { class: "modo-griglia" }, [bS[0], bS[1]]));
      box.appendChild(el("p", { class: "modulo-nota", text: "Come sulla carta: chi riempie tutte le caselle con la lettera giusta tocca ✋ STOP e il tempo degli altri scende di 10 secondi. Il secondo STOP toglie altri 5 secondi, il terzo altri 5, poi basta." }));

      aggiornaConta();
    },

    avvia: function (t) {
      var imp = t.impostazioni || {};
      if (t.linkParams && t.linkParams.stanza) return ospiteNcc(t, t.linkParams.stanza);
      caricaParole();
      var cats = completaCat(imp.categorie);   // meno di 3? aggiungo le classiche
      if (imp.modo === "online") return hostNcc(t, cats, imp);
      var st = {
        sessioneTrofei: sessioneNcc(),
        g: t.giocatori.map(function (n, i) { var PR = window.SGCuore && SGCuore.prepara; return { nome: n, omino: (PR && PR.gettoneScelto && PR.gettoneScelto(n, i)) || null, punti: 0, _trofei: nuovoProgresso() }; }),
        cats: cats, secondi: tempoManche(imp, cats) / 1000, giri: imp.round || 2, usate: [], difficili: !!imp.difficili, stop: imp.stop !== false,
        giro: 0, lettera: null, risposte: [], voti: []
      };
      // si gioca nello studio del game show: sigla, poi il primo giro
      st.t = t;
      assicuraStileN();
      st.S = ST.crea(t, st.g.map(function (g) { return { nome: g.nome, omino: g.omino }; }), { io: -1, esci: t.esci, titolo: "Nomi, Cose e Città", logo: ["NOMI, COSE", "E CITTÀ"] });
      ST.apertura(st.S).then(function () { iniziaGiro(t, st); });
    }
  });

  // =========================================================
  //  NELLO STUDIO DEL GAME SHOW (condiviso: js/studio.js)
  //  La lettera esce sul maxischermo; a turno la telecamera va su chi scrive
  //  e poi si stringe sul suo FOGLIO; alla fine si va al TABELLONE (maxischermo):
  //  categoria per categoria si vedono le parole di tutti e si vota.
  // =========================================================
  var ST = window.SGStudio;
  var MANO = "'Segoe Print','Bradley Hand','Chalkboard SE','Marker Felt','Comic Sans MS',cursive";
  function assicuraStileN() {
    if (document.getElementById("sg-ncc-css")) return;
    var s = document.createElement("style"); s.id = "sg-ncc-css";
    s.textContent = [
      // estrazione della lettera
      ".nc-estr{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center}",
      ".nc-giro{font-size:18px;font-weight:900;letter-spacing:.2em;text-transform:uppercase;color:var(--o-oro-testo)}",
      ".nc-slot{width:210px;height:230px;border-radius:30px;display:flex;align-items:center;justify-content:center;font-size:170px;font-weight:900;line-height:1;color:var(--o-tasto-testo);",
        "background:var(--o-tasto);box-shadow:0 12px 30px rgba(0,0,0,.45),inset 0 -10px 18px rgba(0,0,0,.16),inset 0 0 0 1px rgba(255,255,255,.18)}",
      ".nc-slot.fermo{animation:ncClac .5s cubic-bezier(.3,1.6,.5,1)}",
      "@keyframes ncClac{0%{transform:none}35%{transform:scale(1.1)}100%{transform:none}}",
      ".nc-sotto{font-size:22px;font-weight:800}",
      ".nc-cats{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:94%}",
      ".nc-cats span{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta);box-shadow:inset 0 0 0 1px var(--o-filo);border-radius:99px;padding:5px 11px;font-weight:800;font-size:15px}",
      // il maxischermo mentre si scrive (si vede anche da lontano)
      ".nc-grande{font-size:210px;font-weight:900;line-height:1;color:var(--o-oro-testo);text-shadow:0 0 44px rgba(224,34,90,.55),0 6px 18px rgba(0,0,0,.45)}",
      ".nc-chi{font-size:34px;font-weight:900}",
      ".nc-fatti{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;max-width:96%}",
      ".nc-fatti span{display:flex;align-items:center;gap:6px;font-size:22px;font-weight:800;background:rgba(255,255,255,.1);border-radius:99px;padding:4px 12px 4px 4px}",
      ".nc-fatti span.ok{background:rgba(52,209,122,.2);box-shadow:inset 0 0 0 1px var(--o-verde)}",
      ".nc-fatti .fac,.nc-tab-su .fac,.nc-cl .fac,.nc-chi2 .fac{border-radius:50%;overflow:hidden;background:rgba(255,255,255,.12);flex:0 0 auto}",
      ".nc-fatti .fac{width:36px;height:36px}",
      ".nc-fatti .fac svg,.nc-tab-su .fac svg,.nc-cl .fac svg,.nc-chi2 .fac svg{width:100%;height:100%;display:block}",
      // il foglio (la telecamera ci entra dentro)
      ".nc-foglio{position:absolute;inset:0;z-index:21;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:calc(12px + env(safe-area-inset-top)) 12px 120px;background:rgba(10,12,24,.72);opacity:0;pointer-events:none;transition:opacity .25s}",
      ".nc-foglio.on{opacity:1;pointer-events:auto}",
    ".nc-conf-testo{color:#fff;font-weight:800;text-align:center;font-size:1.02rem;text-shadow:0 2px 6px rgba(0,0,0,.6)}.nc-conf-riga{display:flex;gap:8px}.nc-conf-riga .btn{flex:1;min-width:0;margin:0}",
      ".nc-carta{position:relative;margin:0 auto;max-width:460px;border-radius:6px 6px 12px 12px;padding:16px 14px 20px 46px;color:#1d2a5c;",
        "background:linear-gradient(90deg,transparent 34px,rgba(229,57,53,.55) 34px,rgba(229,57,53,.55) 36px,transparent 36px),repeating-linear-gradient(#fffdf4 0 35px,#bcd5f0 35px 36px),#fffdf4;",
        "box-shadow:0 18px 40px rgba(0,0,0,.5);transform-origin:50% 100%;animation:ncEntra .6s cubic-bezier(.2,1.2,.4,1) both}",
      ".nc-foglio.via .nc-carta{animation:ncEsce .35s ease-in forwards}",
      "@keyframes ncEntra{from{transform:translateY(45%) scale(.22) rotate(-7deg);opacity:0}to{transform:none;opacity:1}}",
      "@keyframes ncEsce{to{transform:translateY(60%) scale(.3) rotate(6deg);opacity:0}}",
      ".nc-testa{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}",
      ".nc-chi2{display:flex;align-items:center;gap:8px;font-family:" + MANO + ";font-size:24px;font-weight:700;min-width:0}",
      ".nc-chi2 .fac{width:42px;height:42px;background:#ece5cc}",
      ".nc-lett{flex:0 0 auto;width:66px;height:66px;border-radius:50%;border:3px solid #e53935;color:#e53935;display:flex;align-items:center;justify-content:center;font-family:" + MANO + ";font-size:46px;font-weight:700;transform:rotate(-8deg)}",
      ".nc-tempo{height:6px;border-radius:3px;background:rgba(29,42,92,.15);overflow:hidden;margin:2px 0 12px}",
      ".nc-tempo i{display:block;height:100%;width:100%;background:#1d2a5c;transform-origin:0 50%;will-change:transform}",
      ".nc-tempo.poco i{background:#e53935}",
      ".nc-riga{display:block;margin-bottom:8px}",
      ".nc-riga .c{display:block;font-size:13px;font-weight:800;color:#5a6aa0;text-transform:uppercase;letter-spacing:.06em}",
      ".nc-riga input{width:100%;border:0;border-bottom:2px dashed rgba(29,42,92,.3);background:transparent;font-family:" + MANO + ";font-size:26px;color:#1d2a5c;padding:2px 2px 4px;outline:none;border-radius:0}",
      ".nc-riga input:focus{border-bottom-color:#e53935}",
      "@media (max-height:760px){.nc-foglio.fitto .nc-carta{padding-top:10px;padding-bottom:12px}.nc-foglio.fitto .nc-riga{margin-bottom:2px}.nc-foglio.fitto .nc-riga .c{font-size:11.5px}.nc-foglio.fitto .nc-riga input{font-size:21px;padding:0 2px 2px}.nc-foglio.fitto .nc-lett{width:48px;height:48px;font-size:34px}.nc-foglio.fitto .nc-chi2{font-size:19px}.nc-foglio.fitto .nc-chi2 .fac{width:32px;height:32px}.nc-foglio.fitto .nc-chi2 span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nc-foglio.fitto .nc-tempo{margin-bottom:6px}}",
      // il foglietto sul leggio
      ".nc-foglietto{position:absolute;left:15%;top:-.5em;width:2.3em;height:1.5em;border-radius:.1em;transform:rotate(-8deg);box-shadow:0 .1em .25em rgba(0,0,0,.35);",
        "background:repeating-linear-gradient(#fffdf4 0 .3em,#bcd5f0 .3em .34em)}",
      ".nc-foglietto.scritto{background:repeating-linear-gradient(#fffdf4 0 .2em,#1d2a5c .2em .26em,#fffdf4 .26em .34em)}",
      // il tabellone (maxischermo, da vicino)
      ".nc-tab{flex:1;min-height:0;display:flex;flex-direction:column}",
      ".nc-tab-testa{text-align:center;margin:2px 0 8px}",
      ".nc-tab-testa small{display:block;font-size:12px;font-weight:800;letter-spacing:.15em;text-transform:uppercase;color:var(--o-tenue)}",
      ".nc-tab-cat{font-size:24px;font-weight:900;color:var(--o-oro-testo)}",
      ".nc-tab-righe{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:8px;padding-bottom:10px;perspective:600px}",
      ".nc-tab-riga{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta);box-shadow:inset 0 0 0 1px var(--o-filo);border-radius:14px;padding:8px 10px;animation:ncGiraRiga .5s ease both}",
      "@keyframes ncGiraRiga{from{transform:rotateX(90deg);opacity:0}to{transform:none;opacity:1}}",
      ".nc-tab-su{display:flex;align-items:center;gap:8px}",
      ".nc-tab-su .fac{width:34px;height:34px}",
      ".nc-tab-su .chi{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.15}",
      ".nc-tab-su .nm{font-size:12px;font-weight:800;color:var(--o-tenue);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".nc-tab-su .parola{font-family:inherit;font-style:normal;font-size:19px;font-weight:800;letter-spacing:.01em;color:var(--o-testo,#fff);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",   // ✍️ (26 dic 2026, il proprietario: la scritta a mano «lasciamola solamente come sfondo prima di scrivere»: qui si legge, carattere dell'app)
      // con tanti giocatori le righe si stringono (si vede tutto senza scorrere)
      ".nc-tab-righe.tanti{gap:4px;padding-bottom:2px}.nc-tab-righe.tanti .nc-tab-riga{padding:3px 8px}.nc-tab-righe.tanti .nc-tab-su .fac{width:28px;height:28px}.nc-tab-righe.tanti .chi{line-height:1.08}.nc-tab-righe.tanti .nm{font-size:11px}",
      ".nc-tab-righe.tanti .parola{font-size:16px}.nc-tab-righe.tanti .nc-tg,.nc-tab-righe.tanti .nc-piu,.nc-tab-righe.tanti .nc-mio{height:30px}",
      ".nc-tab-su .parola.vuota{color:var(--o-tenue);font-family:inherit;font-size:14px}",
      ".nc-esito{flex:0 0 auto;font-size:12px;font-weight:900;padding:3px 8px;border-radius:99px;background:rgba(214,60,74,.2);color:var(--o-rosso-testo)}",
      ".nc-esito.si{background:rgba(52,209,122,.2);color:var(--o-verde)}",
      ".nc-esito.doppia{background:color-mix(in srgb,var(--n-monete) 22%,transparent);color:var(--n-monete)}",
      ".nc-voti{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}",
      ".nc-voti button{border:0;border-radius:99px;padding:6px 10px;font:inherit;font-size:12px;font-weight:800;cursor:pointer;background:rgba(255,255,255,.12);color:#fff;opacity:.85}",
      ".nc-voti button.on{background:rgba(52,209,122,.22);box-shadow:inset 0 0 0 1px var(--o-verde);color:var(--o-verde);opacity:1}",
      ".nc-voti button.tutti{background:rgba(224,34,90,.2);color:var(--o-oro-testo)}",
      // classifica del giro (maxischermo)
      ".nc-clas{flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px}",
      ".nc-clas h2{margin:0 0 6px;text-align:center;font-size:26px}",
      ".nc-cl{display:flex;align-items:center;gap:10px;padding:6px 12px 6px 6px;border-radius:14px;background:rgba(255,255,255,.07);animation:ncGiraRiga .45s ease both}",
      ".nc-cl.primo{background:color-mix(in srgb,var(--n-monete) 18%,transparent);border:1px solid color-mix(in srgb,var(--n-monete) 50%,transparent)}",
      ".nc-cl .pos{width:28px;text-align:center;font-weight:900}",
      ".nc-cl .fac{width:40px;height:40px}",
      ".nc-clas.tanti{gap:5px}", ".nc-clas.tanti h2{font-size:22px;margin-bottom:2px}", ".nc-clas.tanti .nc-cl{padding:3px 12px 3px 6px}", ".nc-clas.tanti .nc-cl .fac{width:32px;height:32px}",
      ".nc-cl .nm{flex:1;font-weight:800;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".nc-cl .pt{font-weight:900;color:var(--n-monete)}",
      ".nc-cl .pi{font-size:12px;font-weight:800;color:var(--o-verde);margin-left:4px}",
      // 🌙 Notte vivace: la classifica FINALE è una schermata dell'app (.oro): stesso vetro e stesso filo d'oro della classifica della Sala.
      // La classifica del giro, dentro lo studio, non è .oro e resta com'era.
      ".oro .nc-cl{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta);color:var(--o-testo);box-shadow:inset 0 0 0 1px var(--o-filo),inset 0 1px 0 rgba(255,255,255,.06),0 10px 24px -14px rgba(0,0,0,.8)}",
      ".oro .nc-cl.primo{border:0;background:radial-gradient(120% 160% at 0% 0%,color-mix(in srgb,var(--n-monete) 13%,transparent),color-mix(in srgb,var(--n-monete) 0%,transparent) 58%),linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta);box-shadow:inset 0 0 0 1.5px var(--n-monete),inset 0 1px 0 rgba(255,255,255,.08),0 12px 26px -12px color-mix(in srgb,var(--n-monete) 50%,transparent)}",
      ".oro .nc-cl .fac{background:var(--o-fondo-2)}",
      ".oro .nc-cl .pos{font-family:var(--o-tit);color:var(--o-oro-testo)}",
      ".oro .nc-cl .pos .emo[data-e='🥇']{--emo-col:var(--n-monete)}",
      ".oro .nc-cl .pos .emo[data-e='🥈']{--emo-col:var(--o-m-argento-i)}",
      ".oro .nc-cl .pos .emo[data-e='🥉']{--emo-col:var(--o-m-bronzo-i)}",
      ".oro .nc-cl .pt{color:var(--o-tenue)}",
      ".oro .nc-cl.primo .pt{color:var(--n-monete)}",
      ".oro .nc-cl .pi{color:var(--o-verde)}",
      // online: il mio voto (ognuno vota dal suo telefono), le attese, la lobby
      ".nc-mio{flex:0 0 auto;border:0;border-radius:99px;height:34px;padding:0 12px;font:inherit;font-size:14px;font-weight:900;cursor:pointer;white-space:nowrap}",
      ".nc-mio.si{background:rgba(52,209,122,.2);box-shadow:inset 0 0 0 1.5px var(--o-verde);color:var(--o-verde)}",
      ".nc-mio.no{background:rgba(214,60,74,.22);box-shadow:inset 0 0 0 1.5px var(--o-rosso-testo);color:var(--o-rosso-testo)}",
      ".nc-attesa{margin:0;text-align:center;font-weight:800;color:var(--o-tenue)}",
      // chi guarda soltanto: in basso il posto della targhetta del core ("👀 Guardi · 😂 · ✕")
      ".st-vista.st-con-targa .st-barra{padding-bottom:calc(64px + env(safe-area-inset-bottom))}.st-vista.st-con-targa.con-barra .st-sch-in{padding-bottom:152px}",
      ".nc-con-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",
      ".nc-lobby{display:flex;align-items:center;gap:10px;padding:6px 10px 6px 6px;border-radius:12px;margin-bottom:6px;background:rgba(255,255,255,.06);font-weight:700}",
      ".nc-lobby .fac{width:38px;height:38px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.1);flex:0 0 auto}",
      ".nc-lobby .fac svg{width:100%;height:100%;display:block}",
      ".nc-cats-lobby{justify-content:flex-start;max-width:none}",
      // gli ultimi 5 secondi: il numero grande sopra il foglio
      ".nc-conto{position:absolute;top:calc(14px + env(safe-area-inset-top));right:14px;z-index:23;width:76px;height:76px;border-radius:50%;display:flex;align-items:center;justify-content:center;",
        "font-size:46px;font-weight:900;color:#fff;background:#e53935;box-shadow:0 6px 18px rgba(0,0,0,.45);pointer-events:none;opacity:0}",
      ".nc-conto.on{animation:ncConto .9s ease-out both}",
      "@keyframes ncConto{0%{transform:scale(1.6);opacity:0}25%{transform:scale(1);opacity:1}80%{opacity:1}100%{transform:scale(.9);opacity:.15}}",
      // un telefono solo: un tasto per parola (vale / non vale) e ⋯ per i voti di ognuno
      ".nc-tg{flex:0 0 auto;border:0;border-radius:99px;min-width:44px;height:34px;padding:0 10px;font:inherit;font-size:17px;font-weight:900;cursor:pointer}",
      ".nc-tg.si{background:rgba(52,209,122,.2);box-shadow:inset 0 0 0 1.5px var(--o-verde);color:var(--o-verde)}",
      ".nc-tg.no{background:rgba(214,60,74,.22);box-shadow:inset 0 0 0 1.5px var(--o-rosso-testo);color:var(--o-rosso-testo)}",
      ".nc-piu{flex:0 0 auto;border:0;border-radius:99px;width:34px;height:34px;font:inherit;font-size:16px;font-weight:900;cursor:pointer;background:rgba(255,255,255,.12);color:#fff}",
      ".nc-voti[hidden]{display:none}",
      // ✋ STOP: il tasto (si accende quando tutte le caselle sono piene con la lettera giusta) e la scritta grande in alto
      ".nc-stop-btn{background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,0)),rgba(214,60,74,.28)!important;box-shadow:inset 0 0 0 1.5px var(--o-rosso-testo)!important;color:#fff!important;font-weight:900;letter-spacing:.04em}",
      ".nc-stop-btn.grande{animation:ncStopPulsa .7s ease-in-out infinite alternate}",
      ".nc-stop-btn:disabled{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta)!important;box-shadow:inset 0 0 0 1px var(--o-filo)!important;color:var(--o-tenue)!important;opacity:1}",
      "@keyframes ncStopPulsa{to{transform:scale(1.04)}}",
      ".nc-stop{position:absolute;left:50%;top:calc(8px + env(safe-area-inset-top));z-index:24;transform:translateX(-50%);display:flex;align-items:center;gap:12px;width:max-content;max-width:94%;box-sizing:border-box;",
        "padding:8px 10px 8px 16px;border-radius:18px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,0)),#3a1020;color:#fff;box-shadow:inset 0 0 0 1.5px var(--o-rosso-testo),0 8px 24px rgba(0,0,0,.55),0 0 28px rgba(214,60,74,.35);pointer-events:none;animation:ncStopEntra .45s cubic-bezier(.3,1.6,.5,1) both}",
      ".nc-stop-t{font-weight:900;font-size:19px;line-height:1.15}",
      ".nc-stop-n{flex:0 0 auto;min-width:54px;height:54px;border-radius:50%;background:var(--o-rosso);color:#fff;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900}",
      ".nc-stop-n:empty{display:none}",
      ".nc-stop-meno{position:absolute;right:6px;bottom:-14px;font-style:normal;font-weight:900;font-size:15px;color:#fff;background:var(--o-rosso);border-radius:99px;padding:1px 8px;opacity:0;pointer-events:none}",
      ".nc-stop-meno.on{animation:ncMeno 3.2s ease-out both}",
      "@keyframes ncMeno{0%{opacity:0;transform:translateY(-6px)}8%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0;transform:translateY(6px)}}",
      "@keyframes ncStopEntra{from{transform:translateX(-50%) scale(.4);opacity:0}to{transform:translateX(-50%) scale(1);opacity:1}}",
      ".nc-con-stop .nc-foglio{padding-top:calc(84px + env(safe-area-inset-top))}",
      ".nc-con-stop .nc-conto{display:none}",
      // chi guarda senza giocare
      ".nc-guardi{position:absolute;left:50%;top:calc(8px + env(safe-area-inset-top));transform:translateX(-50%);z-index:22;max-width:92%;text-align:center;",
        "background:var(--o-carta-piena);color:var(--o-oro-testo);font-weight:800;font-size:13px;padding:6px 12px;border-radius:99px;pointer-events:none}"
    ].join("");
    document.head.appendChild(s);
  }
  function fac(el, g, cls) { return el("span", { class: "fac" + (cls ? " " + cls : ""), html: ST.avatarDi(g) }); }
  function tick(freq) {
    var c = SG.audioCtx && SG.audioCtx(); if (!c) return;
    try { var o = c.createOscillator(), g = c.createGain(), n = c.currentTime; o.type = "square"; o.frequency.setValueAtTime(freq, n);
      g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(0.1, n + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, n + 0.05);
      o.connect(g); g.connect(c.destination); o.start(n); o.stop(n + 0.06); } catch (e) {}
  }
  // "tempo scaduto!": un ronzio basso da quiz
  function tempoScaduto() {
    var c = SG.audioCtx && SG.audioCtx(); if (!c) return;
    try { var o = c.createOscillator(), g = c.createGain(), n = c.currentTime; o.type = "sawtooth"; o.frequency.setValueAtTime(190, n); o.frequency.linearRampToValueAtTime(150, n + 0.55);
      g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(0.12, n + 0.02); g.gain.setValueAtTime(0.12, n + 0.45); g.gain.exponentialRampToValueAtTime(0.0001, n + 0.6);
      o.connect(g); g.connect(c.destination); o.start(n); o.stop(n + 0.62); } catch (e) {}
  }

  // "✋ STOP!": due colpi di clacson da quiz (e sui telefoni degli altri una vibrazione: è un momento di gioco)
  function suonoStop(vibra) {
    var c = SG.audioCtx && SG.audioCtx();
    if (c) try {
      [[0, 523], [0.17, 392]].forEach(function (x) {
        var o = c.createOscillator(), g = c.createGain(), n = c.currentTime + x[0];
        o.type = "square"; o.frequency.setValueAtTime(x[1], n);
        g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(0.13, n + 0.01); g.gain.setValueAtTime(0.13, n + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, n + 0.16);
        o.connect(g); g.connect(c.destination); o.start(n); o.stop(n + 0.17);
      });
    } catch (e) {}
    if (vibra) try { navigator.vibrate && navigator.vibrate([70, 50, 70]); } catch (e) {}
  }
  // la scritta grande "✋ STOP di Paky!" in alto con i secondi che restano (non copre la lettera: il foglio scende un po').
  // scade = quando finisce il tempo (Date.now()); conta = false: senza secondi (sullo stesso telefono, il tempo lo dice il foglio)
  function cartelloStop(S, el, testo, scade, conta, opz) {
    if (!S || !S.vivo()) return null;
    var vecchio = S.vista.querySelector(".nc-stop"); if (vecchio) vecchio.parentNode.removeChild(vecchio);
    var num = el("b", { class: "nc-stop-n" }), meno = el("i", { class: "nc-stop-meno" }), box = el("div", { class: "nc-stop", role: "status" }, [ el("span", { class: "nc-stop-t", text: testo }), conta === false ? null : num, conta === false ? null : meno ]);
    S.vista.appendChild(box); S.vista.classList.add("nc-con-stop");
    var ultimo = -1, tic = null, finito = false;
    function via() { clearInterval(tic); if (box.parentNode) box.parentNode.removeChild(box); if (!S.vista.querySelector(".nc-stop")) S.vista.classList.remove("nc-con-stop"); }
    function passo() {
      if (!S.vivo() || !box.parentNode) return via();
      if (conta === false) return;
      var r = Math.max(0, Math.ceil((scade - Date.now()) / 1000));
      if (r !== ultimo) { ultimo = r; num.textContent = String(r); if (r > 0 && r <= 10) tick(r <= 3 ? 990 : 760); }
      if (r <= 0 && !finito) { finito = true; setTimeout(via, 600); }
    }
    passo(); tic = setInterval(passo, 200);
    if (opz && opz.meno) { meno.textContent = "−" + opz.meno; meno.classList.add("on"); }
    // ⏱️ un altro STOP: il conto scende di colpo e accanto compare «−5» (solo opacità e spostamento: niente lampeggio)
    function taglia(nuovaScade, quanto, nuovoTesto) {
      if (nuovoTesto && box.firstChild) box.firstChild.textContent = nuovoTesto;
      if (!box.parentNode || nuovaScade >= scade - 300) return;
      scade = nuovaScade; ultimo = -1; passo();
      meno.textContent = "−" + Math.max(1, Math.round(quanto / 1000));
      meno.classList.remove("on"); void meno.offsetWidth; meno.classList.add("on");
    }
    return { via: via, taglia: taglia };
  }

  // la fine della puntata: un vincitore, oppure il pareggio con tutti i primi accesi insieme
  async function finaleStudio(S, primi, sotto) {
    if (primi.length <= 1) return ST.finale(S, primi.length ? primi[0] : -1, sotto);
    await ST.finale(S, -1, sotto);
    if (!S.vivo()) return;
    ST.lampo(S);
    primi.forEach(function (i) { ST.accendi(S, i, true); ST.faccia(S, i, "esulta"); });
    ST.terzo(S, null, "Pareggio!", nomiInsieme(primi.map(function (i) { return S.gioc[i] ? S.gioc[i].nome : ""; })) + " · " + sotto, "🤝");
    ST.pubblico(S, "ovazione"); ST.coriandoli();
    await ST.dorme(3000); ST.viaTerzo(S); ST.tutteNormali(S);
  }

  // ---- un giro: una lettera per tutti ----
  async function iniziaGiro(t, st) {
    var S = st.S; if (!S.vivo()) return;
    st.lettera = letteraACaso(st.usate, st.difficili);
    st.risposte = st.g.map(function () { return st.cats.map(function () { return ""; }); });
    st.voti = st.g.map(function () { return st.cats.map(function () { return st.g.map(function () { return false; }); }); });
    st.votiPronti = {};
    st.fatti = st.g.map(function () { return false; });
    st.stopDi = null; st.stops = [];   // ✋ chi ha fatto STOP in questo giro e in quanto tempo
    st.g.forEach(function (g, i) { ST.puntiLeggio(S, i, g.punti, 0); foglietto(st, i, false); });
    await estraiLettera(st);
    // con lo STOP chi scrive per primo non ha mai il tempo accorciato: a ogni giro si comincia da uno diverso
    var parte = st.stop ? st.giro % st.g.length : 0;
    for (var k = 0; k < st.g.length; k++) {
      if (!S.vivo()) return;
      await turnoScrittura(st, (parte + k) % st.g.length);
    }
    if (!S.vivo()) return;
    ST.accendiSolo(S, -1);
    await ST.largo(S, 800);
    ST.terzo(S, null, "Tutti hanno scritto!", "Andiamo al tabellone 📋", "📋");
    ST.pubblico(S, "applauso");
    await ST.dorme(1600); ST.viaTerzo(S);
    for (var ci = 0; ci < st.cats.length; ci++) {
      if (!S.vivo()) return;
      await tabellone(st, ci);
    }
    if (!S.vivo()) return;
    calcolaPunti(st);
    await rivelaPunti(t, st);
  }

  // la lettera esce dal maxischermo come una slot machine
  async function estraiLettera(st) {
    var S = st.S, el = st.t.el;
    ST.viaBarra(S); ST.accendiSolo(S, -1);
    await ST.suSchermo(S, 800);
    ST.fermaTimer(S); ST.vuota(S.sch);
    // la slot machine: le lettere scorrono veloci e rallentano piano piano fino a fermarsi (tac… tac…… tac)
    var slot = ST.rullo(S, { cls: "nc-slot", alt: 230, voci: LETTERE, ultima: st.lettera, durata: 3600, scatto: function (k) { tick(k % 2 ? 640 : 820); } });
    var sotto = el("div", { class: "nc-sotto", text: "La lettera è…" });
    S.sch.appendChild(el("div", { class: "nc-estr" }, [ el("div", { class: "nc-giro", text: "Giro " + (st.giro + 1) + " di " + st.giri }), slot.el, sotto ]));
    ST.FX.rullo(3.4);
    await slot.via();
    slot.el.classList.add("fermo"); sotto.textContent = "Tutte le parole con la " + st.lettera + "!";
    ST.FX.applauso();
    await ST.dorme(1100);
    var cats = el("div", { class: "nc-cats" });
    st.cats.forEach(function (c) { cats.appendChild(el("span", { text: c.emoji + " " + c.testo })); });
    S.sch.firstChild.appendChild(cats);
    await ST.dorme(1300);
  }
  // il maxischermo mentre si scrive: la lettera enorme e chi ha già finito
  function schermoScrittura(st, i) {
    var S = st.S, el = st.t.el;
    ST.fermaTimer(S); ST.vuota(S.sch);
    var fatti = el("div", { class: "nc-fatti" });
    st.g.forEach(function (g, k) { fatti.appendChild(el("span", { class: st.fatti[k] ? "ok" : "" }, [ fac(el, g), el("span", { text: (st.stops.indexOf(k) >= 0 ? "✋ " : st.fatti[k] ? "✅ " : "") + g.nome }) ])); });
    S.sch.appendChild(el("div", { class: "nc-estr" }, [
      el("div", { class: "nc-giro", text: "Giro " + (st.giro + 1) + " di " + st.giri }),
      el("div", { class: "nc-grande", text: st.lettera }),
      el("div", { class: "nc-chi", text: i != null ? "✍️ Scrive " + st.g[i].nome : "📋 Tutti hanno scritto" }),
      fatti
    ]));
  }
  function foglietto(st, i, scritto) { fogliettoS(st.S, i, scritto); }
  function fogliettoS(S, i, scritto) {
    var X = S.L[i]; if (!X) return;
    var f = X.el.querySelector(".nc-foglietto");
    if (!f) { f = document.createElement("div"); f.className = "nc-foglietto"; var piano = X.el.querySelector(".piano"); if (piano) piano.appendChild(f); }
    f.classList.toggle("scritto", !!scritto);
  }
  async function turnoScrittura(st, i) {
    var S = st.S, g = st.g[i], uno = st.g.length === 1;
    schermoScrittura(st, i);
    await ST.stacco(S, i, uno ? "Tocca a te scrivere!" : "Passa il telefono a " + g.nome);
    if (!uno) await ST.aspettaTasto(S, "📱 Sono " + g.nome + (g.nome.length > 11 ? " ▶" : ", tocca a me ▶"));
    if (!S.vivo()) return;
    ST.accendiSolo(S, i); ST.testoLeggio(S, i, "✍️ scrive");
    await ST.suLeggio(S, i, 400);
    ST.lampo(S);
    // ✋ STOP sullo stesso telefono (27 dic 2026): si scrive uno alla volta, quindi ogni STOP toglie i suoi secondi (10, 5, 5) al tempo di
    //  chi scrive DOPO; è lo stesso conto dell'online, dove tutti scrivono insieme sullo stesso orologio
    var tolti = st.stops.reduce(function (a, x, k) { return a + taglioN(k); }, 0), ms = st.secondi * 1000 - tolti, cart = null;
    if (st.stops.length) {
      var chiS = st.stops.length === 1 ? "✋ STOP di " + st.g[st.stops[0]].nome : "✋ " + st.stops.length + " STOP prima di te";
      cart = cartelloStop(S, st.t.el, chiS + ": tu hai " + Math.round(ms / 1000) + " secondi (−" + Math.round(tolti / 1000) + ")", 0, false);
    }
    st.risposte[i] = await apriFoglio(S, st.t.el, g, st.lettera, st.cats, ms, { stop: st.stop });   // la telecamera "entra" nel foglio: si scrive
    if (cart) cart.via();
    if (!S.vivo()) return;
    st.fatti[i] = true; foglietto(st, i, true);
    var fermati = !!st.risposte[i].stop, mioTaglio = fermati ? taglioN(st.stops.length) : 0;
    if (fermati) { if (st.stopDi == null) st.stopDi = i; st.stops.push(i); }
    ST.testoLeggio(S, i, fermati ? "✋ STOP!" : "✅ fatto"); ST.faccia(S, i, "esulta");
    schermoScrittura(st, i);
    if (fermati && st.fatti.some(function (f) { return !f; })) {
      ST.terzo(S, i, "✋ STOP di " + g.nome + "!", mioTaglio ? "Chi scrive dopo ha " + Math.round(mioTaglio / 1000) + " secondi in meno" : "Il tempo resta quello", "✋");
      ST.pubblico(S, "applauso");
      await ST.dorme(1800); ST.viaTerzo(S);
    } else await ST.dorme(700);
    ST.faccia(S, i, null);
  }
  // il foglio a righe: la lettera cerchiata, una riga per categoria, il tempo è una matita che si accorcia
  // ms = quanto tempo c'è; si chiude con "Ho finito", quando scade il tempo o se lo chiude il gioco (S._chiudiFoglio). Restituisce le parole.
  // opz.iniziali = parole già scritte (chi rientra le ritrova); opz.onCambia(parole, subito) = a ogni lettera (subito: lasciata la casella)
  function apriFoglio(S, el, g, lettera, cats, ms, opz) {
    opz = opz || {};
    return new Promise(function (fine) {
      var foglio = el("div", { class: "nc-foglio" + (cats.length > 5 ? " fitto" : "") }), campi = [], chiuso = false;
      function parole() { return campi.map(function (inp) { return (inp.value || "").trim(); }); }
      var barraT = el("i"), tempo = el("div", { class: "nc-tempo" }, [barraT]);
      var carta = el("div", { class: "nc-carta" }, [
        el("div", { class: "nc-testa" }, [ el("div", { class: "nc-chi2" }, [ fac(el, g), el("span", { text: g.nome }) ]), el("div", { class: "nc-lett", text: lettera }) ]),
        tempo
      ]);
      cats.forEach(function (c) {
        var inp = el("input", { type: "text", maxlength: "30", autocomplete: "off", autocapitalize: "words", spellcheck: "false", placeholder: "con la " + lettera + "…" });
        inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); var k = campi.indexOf(inp); if (campi[k + 1]) campi[k + 1].focus(); else inp.blur(); } });
        if (opz.iniziali && opz.iniziali[campi.length]) inp.value = String(opz.iniziali[campi.length]).slice(0, 30);
        if (opz.onCambia) {
          inp.addEventListener("input", function () { if (!chiuso) opz.onCambia(parole(), false); });
          inp.addEventListener("change", function () { if (!chiuso) opz.onCambia(parole(), true); });
        }
        campi.push(inp);
        carta.appendChild(el("label", { class: "nc-riga" }, [ el("span", { class: "c", text: c.emoji + " " + c.testo }), inp ]));
      });
      foglio.appendChild(carta);
      S.vista.appendChild(foglio);
      S.rec.classList.remove("on");   // sul foglio niente scritta "IN ONDA" sopra la lettera
      requestAnimationFrame(function () { foglio.classList.add("on"); });
      setTimeout(function () { foglio.classList.add("on"); }, 90);   // anche se lo schermo non ha ancora ridisegnato
      // il tempo: la barra si accorcia (solo transform), gli ultimi 10 secondi diventa rossa
      // (con lo STOP di un altro il tempo si accorcia: S._tempoFoglio(ms che restano), mai più lungo di prima)
      var partita = false, t0 = Date.now(), fineAt = t0 + ms, toPoco = null, toFine = null, toConto = [];
      function parti() { if (partita) return; partita = true; var resta = Math.max(0, fineAt - Date.now()); barraT.style.transform = "scaleX(" + Math.min(1, resta / ms).toFixed(4) + ")"; void barraT.offsetWidth; barraT.style.transition = "transform " + resta + "ms linear"; barraT.style.transform = "scaleX(0)"; }
      requestAnimationFrame(function () { requestAnimationFrame(parti); });
      setTimeout(parti, 120);
      // gli ultimi 5 secondi: tic-tac e il numero grande 5-4-3-2-1 (con lo STOP i secondi li dice la scritta grande in alto)
      var conto = el("div", { class: "nc-conto" });
      S.vista.appendChild(conto);
      function programma() {
        clearTimeout(toPoco); clearTimeout(toFine); toConto.forEach(clearTimeout); toConto = [];
        var resta = Math.max(0, fineAt - Date.now());
        toPoco = setTimeout(function () { tempo.classList.add("poco"); }, Math.max(0, resta - 10000));
        toFine = setTimeout(function () { tempoScaduto(); chiudi(); }, resta);
        [5, 4, 3, 2, 1].forEach(function (n) {
          var quando = resta - n * 1000; if (quando < 0) return;
          toConto.push(setTimeout(function () {
            if (chiuso || S.vista.classList.contains("nc-con-stop")) return;
            conto.textContent = String(n); conto.classList.remove("on"); void conto.offsetWidth; conto.classList.add("on");
            tick(n === 1 ? 990 : 760);
          }, quando));
        });
      }
      programma();
      // (allunga: la partita è ripresa e l'host ha ridato il tempo intero: solo allora il tempo può crescere)
      S._tempoFoglio = function (resta, allunga) {
        if (chiuso) return;
        var nuova = Date.now() + Math.max(0, resta);
        if (allunga ? Math.abs(nuova - fineAt) < 300 : nuova >= fineAt - 300) return;   // (con lo STOP il tempo non si allunga mai)
        fineAt = nuova;
        if (allunga) { if (resta > ms) ms = resta; if (resta > 10000) tempo.classList.remove("poco"); }
        barraT.style.transition = "none"; barraT.style.transform = "scaleX(" + Math.min(1, resta / ms).toFixed(4) + ")"; void barraT.offsetWidth;
        barraT.style.transition = "transform " + Math.max(0, resta) + "ms linear"; barraT.style.transform = "scaleX(0)";
        programma();
      };
      var fattoStop = false;
      function chiudi() {
        if (chiuso) return; chiuso = true; clearTimeout(toFine); clearTimeout(toPoco); toConto.forEach(clearTimeout);
        if (conto.parentNode) conto.parentNode.removeChild(conto);
        var scritte = parole(); S._chiudiFoglio = null; S._tempoFoglio = null; S._spegniStop = null;
        if (fattoStop) scritte.stop = true;   // (chi l'ha aperto sa che è stato uno STOP)
        scritte.ms = Date.now() - t0;          // quanto ci ha messo
        try { if (document.activeElement) document.activeElement.blur(); } catch (e) {}
        ST.viaBarra(S);
        foglio.classList.add("via");
        setTimeout(function () { foglio.classList.remove("on"); setTimeout(function () { if (foglio.parentNode) foglio.parentNode.removeChild(foglio); fine(scritte); }, 260); }, 330);
      }
      S._chiudiFoglio = chiudi;
      // "Ho finito" chiede conferma (con quante caselle mancano): un tocco per sbaglio non chiude il foglio.
      // ✋ STOP (opz.stop): accanto c'è "✋ STOP 3/5", che si accende quando tutte le caselle hanno una parola con la lettera giusta;
      // allora resta solo "✋ STOP!", grande: un tocco ferma tutti (come gridarlo sulla carta)
      var barraOra = null, bStop = null;
      function buone() { return quanteBuone(parole(), cats, lettera); }
      function tastoFinito() {
        var n = opz.stop ? buone() : 0, piena = opz.stop && n === cats.length;
        barraOra = piena ? "stop" : "finito";
        var bFin = el("button", { class: "btn btn-primario", text: "Ho finito ▶", onclick: chiediConferma });
        if (!opz.stop) { bStop = null; ST.barra(S, [ bFin ]); return; }
        bStop = el("button", { class: "btn btn-primario nc-stop-btn" + (piena ? " grande" : ""), text: piena ? "✋ STOP!" : "✋ STOP " + n + "/" + cats.length, onclick: faiStop });
        if (!piena) bStop.disabled = true;
        ST.barra(S, piena ? [ bStop ] : [ el("div", { class: "nc-conf-riga" }, [ bFin, bStop ]) ]);
      }
      function faiStop() { if (chiuso || !opz.stop || buone() < cats.length) return; fattoStop = true; suonoStop(false); chiudi(); }
      // lo STOP l'ha fatto un altro: il mio tasto STOP sparisce (resta "Ho finito")
      S._spegniStop = function () { if (chiuso || !opz.stop) return; opz.stop = false; if (barraOra !== "conferma") tastoFinito(); };
      // a ogni lettera: si cambia solo la scritta del tasto (o il tasto, se lo STOP si accende o si spegne)
      if (opz.stop) campi.forEach(function (inp) {
        inp.addEventListener("input", function () {
          if (chiuso || !opz.stop || barraOra === "conferma") return;
          var n = buone(), piena = n === cats.length;
          if (piena !== (barraOra === "stop")) return tastoFinito();
          if (bStop && !piena) { var tx = "✋ STOP " + n + "/" + cats.length; if (bStop.textContent !== tx) bStop.textContent = tx; }
        });
      });
      function chiediConferma() {
        if (chiuso) return;
        barraOra = "conferma";
        var vuote = campi.filter(function (inp) { return !(inp.value || "").trim(); }).length;
        ST.barra(S, [
          el("div", { class: "nc-conf-testo", text: vuote ? "Ti " + (vuote === 1 ? "manca 1 casella" : "mancano " + vuote + " caselle") + ": hai finito davvero?" : "Hai finito davvero? Dopo non puoi più cambiare." }),
          el("div", { class: "nc-conf-riga" }, [
            el("button", { class: "btn btn-fantasma", text: "✏️ Continuo", onclick: tastoFinito }),
            el("button", { class: "btn btn-primario", text: "✅ Sì, ho finito", onclick: chiudi }) ])
        ]);
      }
      tastoFinito();
      setTimeout(function () { try { if (campi[0]) campi[0].focus({ preventScroll: true }); } catch (e) {} }, 650);
    });
  }

  // ---- il tabellone: una categoria alla volta, le parole di tutti e i voti ----
  function tabellone(st, ci) {
    var S = st.S, el = st.t.el, c = st.cats[ci];
    return new Promise(async function (fine) {
      if (!S.shot || S.shot() !== S.R.schermo) await ST.suSchermo(S, 800);
      ST.fermaTimer(S); ST.vuota(S.sch);
      var righe = el("div", { class: "nc-tab-righe" + (st.g.length > 6 ? " tanti" : "") });
      S.sch.appendChild(el("div", { class: "nc-tab" }, [
        el("div", { class: "nc-tab-testa" }, [ el("small", { text: "📋 Tabellone · lettera " + st.lettera + " · " + (ci + 1) + " di " + st.cats.length }), el("div", { class: "nc-tab-cat", text: c.emoji + " " + c.testo }) ]),
        righe
      ]));
      // le parole giuste partono col pollice su di tutti; le altre (lettera sbagliata o sconosciute) partono giù
      if (!(st.votiPronti || (st.votiPronti = {}))[ci]) {
        st.votiPronti[ci] = true;
        st.g.forEach(function (_, a) { var w = st.risposte[a][ci]; if (w && rispostaGiusta(w, c, st.lettera) !== false) st.g.forEach(function (_, k) { if (k !== a) st.voti[a][ci][k] = true; }); });
      }
      var votanti = st.g.length - 1, aggiorna = [];
      function vale(a) { if (!st.risposte[a][ci]) return false; var si = st.voti[a][ci].reduce(function (n, v, k) { return n + (k !== a && v ? 1 : 0); }, 0); return si * 2 > votanti; }
      // le parole uguali valgono di meno, ma solo tra quelle approvate (come nel calcolo dei punti): si ricontrolla tutto a ogni voto
      function aggiornaTutte() { var conta = {}; st.g.forEach(function (_, a) { if (vale(a)) { var w = norm(st.risposte[a][ci]); conta[w] = (conta[w] || 0) + 1; } }); aggiorna.forEach(function (f) { f(conta); }); }
      // ogni parola ha UN tasto (👍 vale / 👎 non vale, deciso a voce dal gruppo); con ⋯ si aprono i voti di ognuno
      st.g.forEach(function (g, a) {
        var testo = st.risposte[a][ci], riga = el("div", { class: "nc-tab-riga" });
        riga.style.animationDelay = (a * 0.12) + "s";
        var esito = el("span", { class: "nc-esito" }), tg = null, voti = null, bottoni = [];
        aggiorna.push(function (conta) {
          if (!testo) { esito.textContent = "0"; esito.className = "nc-esito"; return; }
          var si = st.voti[a][ci].reduce(function (n, v, k) { return n + (k !== a && v ? 1 : 0); }, 0), ok = vale(a);
          var doppia = ok && conta[norm(testo)] >= 2;
          esito.textContent = ok ? (doppia ? "uguale · 5" : "+10") : (votanti > 1 ? si + "/" + votanti + " · 0" : "0");
          esito.className = "nc-esito" + (ok ? (doppia ? " doppia" : " si") : "");
          if (tg) { tg.className = "nc-tg " + (ok ? "si" : "no"); tg.textContent = ok ? "👍" : "👎"; tg.setAttribute("aria-label", ok ? "Vale: tocca per bocciarla" : "Non vale: tocca per approvarla"); }
          bottoni.forEach(function (p) { p(); });
        });
        var su = el("div", { class: "nc-tab-su" }, [ fac(el, g), el("div", { class: "chi" }, [ el("span", { class: "nm", text: g.nome + (st.stops.indexOf(a) >= 0 ? " · ✋ STOP" : "") }),
          el("span", { class: "parola" + (testo ? "" : " vuota"), text: testo || "— vuoto" }) ]), esito ]);
        riga.appendChild(su);
        if (testo && votanti > 0) {
          tg = el("button", { class: "nc-tg" });
          tg.addEventListener("click", function () { var nuovo = !vale(a); st.g.forEach(function (_, k) { if (k !== a) st.voti[a][ci][k] = nuovo; }); aggiornaTutte(); });
          su.appendChild(tg);
          if (votanti > 1) {
            voti = el("div", { class: "nc-voti", hidden: "hidden" });
            st.g.forEach(function (gg, k) {
              if (k === a) return;   // l'autore non vota sé stesso
              var b = el("button", {});
              bottoni.push(function () { var on = st.voti[a][ci][k]; b.className = on ? "on" : ""; b.textContent = (on ? "👍 " : "👎 ") + gg.nome; });
              b.addEventListener("click", function () { st.voti[a][ci][k] = !st.voti[a][ci][k]; aggiornaTutte(); });
              voti.appendChild(b);
            });
            su.appendChild(el("button", { class: "nc-piu", text: "⋯", "aria-label": "Voti di ognuno", onclick: function () { voti.hidden = !voti.hidden; } }));
            riga.appendChild(voti);
          }
        }
        righe.appendChild(riga);
      });
      aggiornaTutte();
      var ultimo = ci === st.cats.length - 1;
      ST.barra(S, [ el("button", { class: "btn btn-primario", text: ultimo ? "🧮 Calcola i punti" : "Avanti ▶", onclick: function () { ST.viaBarra(S); fine(); } }) ]);
    });
  }

  // ---- calcolo punti del giro ----
  function calcolaPunti(st) {
    var votanti = st.g.length - 1;
    // 1) validità di ogni casella
    var valida = st.g.map(function (_, a) {
      return st.cats.map(function (_, ci) {
        var testo = st.risposte[a][ci];
        if (!testo) return false;
        var si = st.voti[a][ci].reduce(function (n, v, k) { return n + (k !== a && v ? 1 : 0); }, 0);
        return si * 2 > votanti;
      });
    });
    // 2) per ogni categoria, chi ha una parola valida uguale a un altro prende meno
    var esito = st.g.map(function () { return st.cats.map(function () { return 0; }); });
    st.cats.forEach(function (_, ci) {
      var conteggio = {};
      st.g.forEach(function (_, a) { if (valida[a][ci]) { var w = norm(st.risposte[a][ci]); conteggio[w] = (conteggio[w] || 0) + 1; } });
      st.g.forEach(function (_, a) {
        if (!valida[a][ci]) { esito[a][ci] = 0; return; }
        var w = norm(st.risposte[a][ci]);
        esito[a][ci] = conteggio[w] >= 2 ? PUNTI_DOPPIA : PUNTI_OK;
      });
    });
    // 3) somma
    st.g.forEach(function (gg, a) {
      var tot = esito[a].reduce(function (n, p) { return n + p; }, 0);
      gg.punti += tot;
      gg._ultimo = { esito: esito[a], valida: valida[a], tot: tot };
      registraProgresso(gg, st.cats, st.risposte[a], valida[a], esito[a]);
    });
  }

  // i punti scorrono sui leggii, poi la classifica del giro sul maxischermo
  async function rivelaPunti(t, st) {
    var S = st.S, el = t.el;
    ST.viaBarra(S);
    await ST.largo(S, 900);
    ST.terzo(S, null, "Fine giro " + (st.giro + 1), "Ecco i punti!", "🏁");
    for (var i = 0; i < st.g.length; i++) {
      var tot = st.g[i]._ultimo ? st.g[i]._ultimo.tot : 0;
      ST.puntiLeggio(S, i, st.g[i].punti, tot || 0);
      ST.faccia(S, i, tot > 0 ? "esulta" : "triste");
      await ST.dorme(320);
    }
    ST.pubblico(S, "applauso");
    await ST.dorme(1700); ST.viaTerzo(S); ST.tutteNormali(S);
    var ordine = conPosti(st.g.slice().sort(function (x, y) { return y.punti - x.punti; }));
    var ultimo = (st.giro + 1 >= st.giri);
    if (ultimo) {
      var primi = ordine.filter(function (o) { return o.pos === 1; }).map(function (o) { return st.g.indexOf(o.p); });
      await finaleStudio(S, primi, ordine[0].p.punti + " punti");
      var mioNome = t.nomeProfilo && t.nomeProfilo();
      var mioIndice = st.g.findIndex(function (gg) { return String(gg.nome).trim().toLowerCase() === String(mioNome || "").trim().toLowerCase(); });
      if (mioIndice >= 0) salvaTrofeiNcc(t, st.sessioneTrofei, st.g[mioIndice].nome, st.g[mioIndice].nome, st.g[mioIndice], primi.indexOf(mioIndice) >= 0 && st.g[mioIndice].punti > 0, false);   // a 0 punti non vince nessuno
      return t.fine(ordine.map(function (o) { return { nome: o.p.nome, punti: o.p.punti, pos: o.pos }; }));
    }
    await ST.suSchermo(S, 800);
    ST.fermaTimer(S); ST.vuota(S.sch);
    var box = el("div", { class: "nc-clas" }, [ el("h2", { text: "🏁 Classifica dopo il giro " + (st.giro + 1) }) ]);
    ordine.forEach(function (o, k) {
      var gg = o.p, r = el("div", { class: "nc-cl" + (o.pos === 1 ? " primo" : "") }, [
        el("span", { class: "pos", text: medaglia(o.pos) }), fac(el, gg), el("span", { class: "nm", text: gg.nome }),
        el("span", { class: "pt", text: String(gg.punti) }), el("span", { class: "pi", text: "+" + (gg._ultimo ? gg._ultimo.tot : 0) })
      ]);
      r.style.animationDelay = (k * 0.1) + "s";
      box.appendChild(r);
    });
    if (box.children.length > 7) box.classList.add("tanti");
    S.sch.appendChild(box);
    await ST.aspettaTasto(S, "Prossimo giro ▶");
    st.giro += 1;
    iniziaGiro(t, st);
  }

  // =========================================================
  //  ONLINE — ognuno scrive dal suo telefono, tutti nello stesso momento.
  //  L'host tiene lo stato (lettera, tempo, parole, voti, punti) e lo manda a tutti;
  //  ogni telefono ha il suo studio e la sua regia (i momenti dello spettacolo uno dopo l'altro).
  //  Al tabellone ognuno vota dal suo telefono: una parola vale finché non la boccia almeno metà degli altri.
  // =========================================================
  var DURATA_LETTERA = 7400;    // la slot machine della lettera sui telefoni
  var ANTICIPO_FOGLIO = 1600;   // la telecamera va sul leggio e si apre il foglio: poi parte il tempo
  var GRAZIA = 2500;            // finito il tempo, aspetto i fogli che arrivano un po' in ritardo
  var TEMPO_VOTO = 90000;       // al massimo, per ogni categoria del tabellone
  function senzaReteN(t) {
    var s = t.schermata({ chiara: true, icona: "🔗", titolo: "Serve il sito pubblicato", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5",
      text: "La modalità \"ognuno dal suo telefono\" funziona quando il gioco è aperto dal sito pubblicato online. Da un file locale non è disponibile: intanto usa \"Un telefono solo\"." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }
  function erroreN(t, txt) {
    var s = t.schermata({ chiara: true, icona: "⚠️", titolo: "Ops" });
    s._contenuto.appendChild(t.el("p", { text: txt, style: "font-size:1.05rem;line-height:1.5" }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "🏠 Torna all'inizio", onclick: t.esci }));
    t.mostra(s);
  }

  function hostNcc(t, cats, imp) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaReteN(t);
    var nomeHost = (t.giocatori && t.giocatori[0]) || "Host";
    var IO = t.mioId || "host";   // io che tengo la partita ("host", o l'amico che ha preso il posto dell'host)
    var H = { sessioneTrofei: sessioneNcc(), fase: "lobby", codice: "…", pronta: false, cats: cats, secondi: imp.secondi || 0, secCat: imp.secCat || 0, giri: imp.round || 2, difficili: !!imp.difficili,
      giro: 0, lettera: null, usate: [], giriFatti: 0, interrotta: false, sigla: false, risultatoDato: false,
      players: [{ id: IO, nome: nomeHost, omino: ST.mioAvatar(nomeHost), punti: 0, _trofei: nuovoProgresso() }],
      risposte: {}, bozze: {}, fatti: {}, voti: {}, ci: 0, pronti: {}, scadenza: 0, tabT0: 0, votoScade: 0, corto: false, ultimo: null, to: null,
      stop: imp.stop !== false, stopDi: null, stops: [], tagli: [],   // ✋ STOP acceso? e chi l'ha fatto in questo giro
      avanti: {},   // alla classifica del giro: chi ha toccato "⏩ Avanti" (più di metà = si parte subito)
      rip: 0,       // quante volte la partita è ripresa (l'host ha ricaricato): chi sta scrivendo ha di nuovo il tempo intero
      guarda: [],   // guarda: nella Sala, chi non è stato scelto per giocare (guarda soltanto)
      prossimi: [] };   // chi è arrivato a partita cominciata: { id, nome, omino }, entra all'inizio del giro dopo
    // la partita di prima (l'host ha ricaricato la pagina o riaperto l'app: t.ripresa): si riprende da lì.
    // Gli amici non si danno per usciti: si aspettano ("attesi") e rientrano da soli; chi non torna entro 10 secondi esce
    var R0 = t.ripresa && t.ripresa.stato, ripresa = !!(R0 && R0.fase && R0.fase !== "lobby" && R0.players), attesi = {}, tAttesi = null;
    if (ripresa) {
      H = R0; H.to = null; H.pronta = false; H.guarda = H.guarda || []; H.avanti = H.avanti || {}; H.rip = H.rip || 0; H.prossimi = H.prossimi || [];
      H.players.forEach(function (p) { if (p.id !== IO && !p.via) attesi[p.id] = 1; });
      H.prossimi.forEach(function (x) { attesi[x.id] = 1; });
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function pres() { return H.players.filter(function (p) { return !p.via; }); }
    function prossimo(id) { return H.prossimi.some(function (x) { return x.id === id; }); }
    // chi aspettava entra in partita (all'inizio di un giro, o nella saletta della partita dopo) con 0 punti e i suoi trofei da zero
    function entrano() {
      H.prossimi.forEach(function (x) { if (!pById(x.id) && H.players.length < 10) H.players.push({ id: x.id, nome: x.nome, omino: x.omino || null, punti: 0, _trofei: nuovoProgresso() }); });
      H.prossimi = [];
    }
    function clearTo() { if (H.to) { clearTimeout(H.to); H.to = null; } }
    function pulisciR(r) { return H.cats.map(function (_, ci) { return String((r && r[ci]) || "").trim().slice(0, 30); }); }
    function privato(id, m) { if (id === IO) return m.t === "tardi" ? avvisoTardi(RN, m.bozza) : null; m.to = id; rete.inviaVeloce(m); }
    // "⚙️ Regole" in saletta: categorie, secondi, giri e lettere (gli amici vedono subito le categorie cambiate)
    t.onRegole = function (im) {
      if (H.fase !== "lobby") return;
      if (im.categorie && im.categorie.length) H.cats = completaCat(im.categorie);
      H.secondi = im.secondi || 0; H.secCat = im.secCat || 0; H.giri = im.round || 2; H.difficili = !!im.difficili; H.stop = im.stop !== false;
      bd();
    };
    var cb = { sonoHost: true, myId: IO,
      onComincia: comincia,
      onRisposte: function (r) { risposte(IO, r); },
      onStop: function (r) { stop(IO, r); },
      onAvantiGiro: function () { avanti(IO, H.giro); },
      onBozza: function (r) { bozza(IO, r); },
      onVoto: function (a, ci, si) { voto(IO, a, ci, si); },
      onPronto: function (ci) { pronto(IO, ci); },
      onAvanti: function () { if (H.fase === "tabellone") prossimaCat(); },
      onProssimo: prossimoGiro, onNuova: nuova,
      onEsci: function (ok) {
        if (ok !== true && H.fase !== "lobby" && H.fase !== "fine") return t.conferma("Chiudere la partita per tutti?", null, "Esci", function () { cb.onEsci(true); });   // un tocco sbagliato non chiude il gioco a tutti
        clearTo(); clearTimeout(tAttesi); t.ricorda(null); rete.chiudi(); t.esci();
      } };
    // chi se ne va (o, dopo una ripresa, non è tornato in tempo)
    function addio(id) {
      delete attesi[id];
      if (H.guarda.indexOf(id) >= 0) { H.guarda.splice(H.guarda.indexOf(id), 1); bd(); return; }
      if (prossimo(id)) { H.prossimi = H.prossimi.filter(function (x) { return x.id !== id; }); bd(); return; }   // aspettava il giro dopo: via e basta
      if (H.fase === "lobby") { H.players = H.players.filter(function (p) { return p.id !== id; }); bd(); return; }
      var p = pById(id); if (!p || p.via) return;
      p.via = true; controlla(); bd();
    }
    var rete = SGNet.ospita("nomicose", {
      onCodice: function (c) { H.codice = c; bd(); },
      onConnesso: function () { H.pronta = true; bd(); },
      onAddio: addio,
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        if (m.t === "join") {
          delete attesi[id];   // (dopo una ripresa: è tornato)
          var p = pById(id), nomeJ = String(m.nome || "Amico").slice(0, 16);
          // nella Sala gioca solo chi è stato scelto: gli altri guardano (col loro id nella foto)
          if (!p && (H.guarda.indexOf(id) >= 0 || (t.puoSedersi && !t.puoSedersi(id, nomeJ)))) { if (H.guarda.indexOf(id) < 0) H.guarda.push(id); bd(); return; }
          if (!p && H.fase === "lobby" && H.players.length < 10) H.players.push({ id: id, nome: String(m.nome || "Amico").slice(0, 16), omino: ST.avatarValido(m.omino), punti: 0, _trofei: nuovoProgresso() });
          // a partita cominciata: aspetta il giro dopo (il giro in corso non cambia: lettera, fogli e voti restano di chi c'era).
          // Se non c'è più posto guarda soltanto
          else if (!p && H.fase !== "lobby" && !prossimo(id) && H.players.length + H.prossimi.length < 10) H.prossimi.push({ id: id, nome: nomeJ, omino: ST.avatarValido(m.omino) });
          else if (p && p.via && H.fase !== "fine") { p.via = false; controlla(); }   // era uscito (o senza rete): rientra nella partita
          // si scrive e non ha ancora consegnato: le parole che l'host ha già di lui (la sua bozza) gli tornano, se non le ha più
          if (p && !p.via && H.fase === "scrittura" && !H.fatti[id] && H.bozze[id]) privato(id, { t: "bozza", k: chiaveBozza(id), r: H.bozze[id] });
          bd();   // a chi rientra rimando la foto (col tempo che resta, se si scrive)
        }
        else if (m.t === "risposte") risposte(id, m.r);
        else if (m.t === "stop") stop(id, m.r);
        else if (m.t === "avanti") avanti(id, m.g);
        else if (m.t === "bozza") bozza(id, m.r);
        else if (m.t === "voto") voto(id, m.a, m.ci, m.si);
        else if (m.t === "pronto") pronto(id, m.ci);
      },
      // (arriva solo se il primo collegamento non riesce: a partita cominciata la rete si ricollega da sola)
      onErrore: function () { if (!H.pronta) { clearTo(); clearTimeout(tAttesi); t.ricorda(null); erroreN(t, "Non riesco ad aprire la stanza. Controlla la connessione e riprova."); } }
    }, { ripresa: ripresa });   // (gli amici non tornano in saletta: la partita riprende)
    if (!rete) return senzaReteN(t);
    if (ripresa && rete.codice) H.codice = rete.codice;
    // la chiave del foglio a metà di un giocatore (la stessa che usa il suo telefono per ritrovarlo)
    function chiaveBozza(id) { return H.sessioneTrofei + "|" + H.giro + "|" + H.lettera + "|" + id; }
    function vm() {
      var o = { sessioneTrofei: H.sessioneTrofei, fase: H.fase, codice: H.codice, pronta: H.pronta, giro: H.giro, giri: H.giri, lettera: H.lettera, secondi: H.secondi, cats: H.cats, rip: H.rip || 0,
        difficili: H.difficili, interrotta: H.interrotta, giriFatti: H.giriFatti, stopAcceso: H.stop, stopDi: H.stopDi, stops: H.stops || [], tagli: H.tagli || [],
        taglio: H.taglio || 0, players: H.players.map(function (p) { return { id: p.id, nome: p.nome, omino: p.omino || null, punti: p.punti, via: !!p.via, trofei: p._trofei || null }; }),
        fatti: Object.keys(H.fatti), guarda: H.guarda.slice() };
      if (H.prossimi.length) o.prossimi = H.prossimi.map(function (x) { return x.id; });   // chi gioca dal giro dopo
      if (H.fase === "scrittura" || H.fase === "punti") o.rimMs = Math.max(0, H.scadenza - Date.now());
      if (H.fase === "tabellone") {
        o.ci = H.ci; o.pronti = Object.keys(H.pronti); o.corto = H.corto; o.resta = Math.max(0, H.votoScade - Date.now());
        o.tab = H.players.map(function (p) { return { id: p.id, parola: (H.risposte[p.id] || [])[H.ci] || "", no: Object.keys(((H.voti[p.id] || {})[H.ci]) || {}) }; });
      }
      if (H.fase === "punti" || H.fase === "fine") o.ultimo = H.ultimo;
      if (H.fase === "punti") o.avanti = Object.keys(H.avanti);
      return o;
    }
    function bd() { var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegnaNccVM(t, v, cb); vici(); }
    // (host di riserva) chi porta avanti la partita se sparisco: prima chi guarda (non gioca: non ha niente da perdere)
    var viciK = "";
    function vici() { var k = H.guarda.join(","); if (k !== viciK && t.vici) { viciK = k; t.vici(H.guarda.length ? H.guarda.slice() : null); } }
    // la partita com'è adesso, per riprenderla se ricarico la pagina (tutto H tranne il timer; in saletta niente).
    // Le parole e i voti restano qui (e nella copia per il vice); nella foto vanno solo quando si vota
    function ricorda() {
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {}; Object.keys(H).forEach(function (k) { if (k !== "to") s[k] = H[k]; });
      t.ricorda(s);
    }
    // la ripresa: si scrive di nuovo col tempo intero (chi ha consegnato ha già fatto, gli altri ritrovano il foglio a
    // metà), al tabellone si resta sulla stessa categoria coi voti già dati, la classifica del giro finisce il suo tempo
    function riprendi() {
      var f = H.fase;
      tAttesi = setTimeout(function () { Object.keys(attesi).forEach(addio); }, 10000);
      if (f === "fine") return bd();
      if (f === "apertura" || !H.lettera) return nuovoGiro();
      if (f === "lettera") { bd(); H.to = setTimeout(scrittura, DURATA_LETTERA); return; }
      if (f === "scrittura") {
        H.rip = (H.rip || 0) + 1;
        var ms = H.stopDi ? GRAZIA_RIP : tempoManche(H, H.cats) + ANTICIPO_FOGLIO;   // (dopo uno STOP: 20 secondi per chiudere)
        H.scadenza = Date.now() + ms; bd();
        H.to = setTimeout(tabellone, ms + GRAZIA); return;
      }
      if (f === "tabellone") {
        var resta = Math.max(TEMPO_CORTO, (t.ripresa.ora(H.votoScade) || 0) - Date.now());
        H.tabT0 = 0; bd(); tempoVoto(resta); return;
      }
      if (f === "punti") {   // la classifica del giro: il tempo che restava (almeno 5 secondi)
        var resta2 = Math.max(5000, (t.ripresa.ora(H.scadenza) || 0) - Date.now());
        H.avanti = {}; H.scadenza = Date.now() + resta2; bd(); H.to = setTimeout(prossimoGiro, resta2); return;
      }
      nuovoGiro();
    }
    function comincia() {
      if (H.fase !== "lobby" || H.players.length < 2) return;
      H.giro = 0; H.lettera = null; H.usate = []; H.giriFatti = 0; H.interrotta = false; H.risultatoDato = false;
      H.players.forEach(function (p) { p.punti = 0; p._trofei = nuovoProgresso(); });
      if (H.sigla) return nuovoGiro();   // dalla seconda partita nella stessa stanza niente sigla: si parte subito
      H.sigla = true;
      H.fase = "apertura"; bd();   // la sigla dello studio, uguale su tutti i telefoni
      H.to = setTimeout(nuovoGiro, ST.durataApertura(H.players.length));
    }
    function nuovoGiro() {
      clearTo();
      entrano();   // chi è arrivato durante il giro di prima gioca da questo
      if (t.aCheSiamo) t.aCheSiamo("Giro " + (H.giro + 1) + " di " + H.giri);   // (nella Sala, per chi è fuori)
      H.lettera = letteraACaso(H.usate, H.difficili); H.risposte = {}; H.bozze = {}; H.fatti = {}; H.voti = {}; H.ci = 0; H.pronti = {}; H.ultimo = null; H.corto = false; H.stopDi = null; H.stops = []; H.tagli = []; H.avanti = {};
      H.fase = "lettera"; bd();
      H.to = setTimeout(scrittura, DURATA_LETTERA);
    }
    function scrittura() {
      clearTo();
      var ms = tempoManche(H, H.cats);
      H.fase = "scrittura"; H.taglio = 0; H.scadenza = Date.now() + ms + ANTICIPO_FOGLIO; bd();
      H.to = setTimeout(tabellone, ms + ANTICIPO_FOGLIO + GRAZIA);
    }
    // mentre si scrive ognuno manda ogni tanto il suo foglio a metà: se il foglio vero arriva tardi valgono queste parole
    function bozza(id, r) {
      var p = pById(id); if (H.fase !== "scrittura" || !p || p.via || H.fatti[id]) return;
      H.bozze[id] = pulisciR(r);
    }
    function risposte(id, r) {
      var p = pById(id); if (!p || p.via || H.fatti[id]) return;
      if (H.fase === "scrittura") { H.risposte[id] = pulisciR(r); H.fatti[id] = true; controlla(); bd(); return; }
      if (H.fase !== "tabellone" || H.ci !== 0) return;
      if (Date.now() - H.tabT0 < RITARDO_OK) {   // arrivato appena dopo il taglio: vale ancora (il tabellone sui telefoni non è ancora apparso)
        H.risposte[id] = pulisciR(r); H.fatti[id] = true; delete H.voti[id]; votiPartenzaDi(p); bd(); return;
      }
      H.fatti[id] = true;
      privato(id, { t: "tardi", bozza: !!H.bozze[id] });   // troppo tardi: glielo dico
    }
    // ✋ STOP: le sue parole valgono come consegnate e il tempo che resta agli altri si ACCORCIA: −10 il primo, −5 il secondo, −5 il
    // terzo, poi niente (mai sotto MIN_RESTA). H.tagli = un elemento per ogni STOP: { id, s = secondi tolti davvero } (per la scritta).
    // Se lo STOP non vale (caselle non tutte buone, regola spenta) è un foglio consegnato e basta
    function stop(id, r) {
      var p = pById(id); if (H.fase !== "scrittura" || !p || p.via || H.fatti[id]) return;
      var rr = pulisciR(r);
      if (!H.stop || quanteBuone(rr, H.cats, H.lettera) < H.cats.length) return risposte(id, r);
      H.risposte[id] = rr; H.fatti[id] = true;
      if (!H.stopDi) H.stopDi = id;
      H.stops = (H.stops || []).concat([id]);
      var ora = Date.now(), giu = taglioN(H.stops.length - 1), nuova = Math.min(H.scadenza, Math.max(ora + MIN_RESTA, H.scadenza - giu));
      var tolti = Math.max(0, Math.round((H.scadenza - nuova) / 1000));
      if (tolti > 0) { H.scadenza = nuova; clearTo(); H.to = setTimeout(tabellone, nuova - ora + GRAZIA); }
      H.tagli = (H.tagli || []).concat([{ id: id, s: tolti }]);
      controlla(); bd();
    }
    function tabellone() {
      clearTo();
      pres().forEach(function (p) { if (!H.fatti[p.id] && H.bozze[p.id]) H.risposte[p.id] = H.bozze[p.id]; });   // chi non ha consegnato: vale la sua ultima bozza
      votiDiPartenza();
      H.fase = "tabellone"; H.ci = 0; H.pronti = {}; H.corto = false; H.tabT0 = Date.now(); bd();
      tempoVoto(TEMPO_VOTO);
    }
    function tempoVoto(ms) { clearTo(); H.votoScade = Date.now() + ms; H.to = setTimeout(prossimaCat, ms); }
    // le parole non giuste (lettera sbagliata o sconosciute) partono bocciate da tutti: basta un "Vale" per cambiare
    function votiDiPartenza() { H.players.forEach(votiPartenzaDi); }
    function votiPartenzaDi(p) {
      H.cats.forEach(function (cat, ci) {
        var w = (H.risposte[p.id] || [])[ci]; if (!w || rispostaGiusta(w, cat, H.lettera) !== false) return;
        var v = H.voti[p.id] || (H.voti[p.id] = {}), c = v[ci] || (v[ci] = {});
        H.players.forEach(function (q) { if (q.id !== p.id) c[q.id] = true; });
      });
    }
    function voto(id, a, ci, si) {
      if (H.fase !== "tabellone" || ci !== H.ci || id === a || !pById(id) || !pById(a)) return;
      var v = H.voti[a] || (H.voti[a] = {}), c = v[ci] || (v[ci] = {});
      if (si) delete c[id]; else c[id] = true;   // si segna solo chi la boccia
      bd();
    }
    function pronto(id, ci) {
      if (H.fase !== "tabellone" || ci !== H.ci || !pById(id)) return;
      H.pronti[id] = true; controlla();
      // più della metà ha votato: chi manca ha ancora 20 secondi, non 90
      var p = pres(), quanti = p.filter(function (q) { return H.pronti[q.id]; }).length;
      if (H.fase === "tabellone" && quanti < p.length && quanti * 2 > p.length && H.votoScade - Date.now() > TEMPO_CORTO) { H.corto = true; tempoVoto(TEMPO_CORTO); }
      bd();
    }
    function prossimaCat() {
      clearTo();
      if (H.ci + 1 < H.cats.length) { H.ci++; H.pronti = {}; H.corto = false; bd(); tempoVoto(TEMPO_VOTO); return; }
      calcola();
    }
    // chi ha finito di scrivere / di votare: quando ci sono tutti si va avanti senza aspettare il tempo
    function controlla() {
      if (H.fase === "lobby" || H.fase === "fine") return;
      if (pres().length < 2) {   // è rimasto uno solo: la partita si interrompe (nessuno vince)
        clearTo(); H.ultimo = H.ultimo || { tot: {} }; H.interrotta = true; H.fase = "fine"; return;
      }
      if (H.fase === "scrittura" && pres().every(function (p) { return H.fatti[p.id]; })) { clearTo(); H.to = setTimeout(tabellone, 1400); }
      if (H.fase === "tabellone" && pres().every(function (p) { return H.pronti[p.id]; })) { clearTo(); H.to = setTimeout(prossimaCat, 700); }
      if (H.fase === "punti") {   // è uscito qualcuno: forse "⏩ Avanti" l'ha già toccato più di metà di chi resta
        var n = pres().filter(function (q) { return H.avanti[q.id]; }).length;
        if (n && n * 2 > pres().length) prossimoGiro();
      }
    }
    // i punti del giro: vale se più della metà degli altri non l'ha bocciata; uguale a un'altra valida = 5
    function calcola() {
      clearTo();
      var presenti = pres(), idsP = presenti.map(function (p) { return p.id; }), votanti = presenti.length - 1, tot = {}, validPer = {}, esitoPer = {};
      presenti.forEach(function (p) { tot[p.id] = 0; });
      H.cats.forEach(function (_, ci) {
        var valida = {}, conta = {};
        presenti.forEach(function (p) {
          var w = (H.risposte[p.id] || [])[ci] || "";
          if (!w) { valida[p.id] = false; return; }
          var no = Object.keys(((H.voti[p.id] || {})[ci]) || {}).filter(function (id) { return id !== p.id && idsP.indexOf(id) >= 0; }).length;
          valida[p.id] = (votanti - no) * 2 > votanti;
          if (valida[p.id]) { var k = norm(w); conta[k] = (conta[k] || 0) + 1; }
        });
        presenti.forEach(function (p) {
          var ok = !!valida[p.id], doppia = ok && conta[norm((H.risposte[p.id] || [])[ci])] >= 2;
          (validPer[p.id] || (validPer[p.id] = []))[ci] = ok;
          (esitoPer[p.id] || (esitoPer[p.id] = []))[ci] = ok ? (doppia ? PUNTI_DOPPIA : PUNTI_OK) : 0;
          if (ok) tot[p.id] += doppia ? PUNTI_DOPPIA : PUNTI_OK;
        });
      });
      presenti.forEach(function (p) {
        p.punti += tot[p.id];
        registraProgresso(p, H.cats, H.risposte[p.id] || [], validPer[p.id] || [], esitoPer[p.id] || []);
      });
      H.ultimo = { tot: tot }; H.giriFatti++; H.avanti = {};
      H.fase = (H.giro + 1 >= H.giri) ? "fine" : "punti";
      // la classifica del giro: l'host tocca "Prossimo giro ▶" (che conta) oppure si va avanti da soli
      if (H.fase === "punti") { var dur = 4000 + H.players.length * 320 + 12000; H.scadenza = Date.now() + dur; H.to = setTimeout(prossimoGiro, dur); }
      bd();
      if (H.fase === "fine") daiRisultato();
    }
    // a fine partita: i nomi col loro posto (pari punti = stesso posto; chi è uscito in fondo). Serve al torneo e dà gli XP a tutti
    function daiRisultato() {
      if (H.risultatoDato || !t.risultato) return;
      H.risultatoDato = true;
      var ord = conPosti(pres().sort(function (a, b) { return b.punti - a.punti; })), cl = ord.map(function (o) { return { nome: o.p.nome, punti: o.p.punti, pos: o.pos }; });
      H.players.forEach(function (p) { if (p.via) cl.push({ nome: p.nome, punti: p.punti, pos: ord.length + 1 }); });
      t.risultato(cl);
    }
    function prossimoGiro() { if (H.fase === "punti") { clearTo(); H.giro++; nuovoGiro(); } }
    // "⏩ Avanti" alla classifica del giro: se lo tocca più di metà di chi gioca si parte subito (se no c'è il conto alla rovescia)
    function avanti(id, g) {
      var p = pById(id); if (H.fase !== "punti" || g !== H.giro || !p || p.via) return;
      H.avanti[id] = 1;
      var pr = pres(), n = pr.filter(function (q) { return H.avanti[q.id]; }).length;
      if (n * 2 > pr.length) return prossimoGiro();
      bd();
    }
    function nuova() {   // "Nuova partita": stessa stanza, si torna nella saletta (chi è uscito non c'è più, chi aspettava entra)
      if (H.fase !== "fine") return;
      clearTo();
      H.players = pres(); entrano();   // (e chi aspettava)
      // chi tiene la partita è il primo (in saletta ha la corona); se l'ha presa guardando (host di riserva), si siede
      if (!pById(IO)) { H.guarda = H.guarda.filter(function (x) { return x !== IO; }); H.players.push({ id: IO, nome: nomeHost, omino: ST.mioAvatar(nomeHost), punti: 0 }); }
      H.players.sort(function (a, b) { return (b.id === IO) - (a.id === IO); });
      H.players.forEach(function (p) { p.punti = 0; p._trofei = nuovoProgresso(); });
      H.sessioneTrofei = sessioneNcc();   // partita nuova: i trofei contano anche questa (e ripartono da zero)
      H.fase = "lobby"; H.giro = 0; H.lettera = null; H.ultimo = null; H.interrotta = false; H.risposte = {}; H.bozze = {}; H.fatti = {}; H.voti = {};
      bd();
    }
    // la Rivincita dei tasti di fine comuni: tutti di nuovo nella saletta (il core fa il 3-2-1)
    t.onRivincita = nuova;
    if (ripresa) riprendi(); else disegnaNccVM(t, vm(), cb);
  }
  var RITARDO_OK = 2500;   // un foglio che arriva entro 2,5 secondi dall'inizio del tabellone vale ancora
  var TEMPO_CORTO = 20000; // al tabellone, quando più della metà ha votato

  function ospiteNcc(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaReteN(t);
    var el = t.el, G = { myId: null, vm: null, rete: null, nome: "", msg: null, ultimoJoin: 0 };
    var cb = { sonoHost: false, myId: null,
      onRisposte: function (r) { G.rete && G.rete.invia({ t: "risposte", r: r }); },
      onStop: function (r) { G.rete && G.rete.invia({ t: "stop", r: r }); },
      onAvantiGiro: function (g) { G.rete && G.rete.invia({ t: "avanti", g: g }); },
      onBozza: function (r) { G.rete && G.rete.invia({ t: "bozza", r: r }); },
      onVoto: function (a, ci, si) { G.rete && G.rete.invia({ t: "voto", a: a, ci: ci, si: si }); },
      onPronto: function (ci) { G.rete && G.rete.invia({ t: "pronto", ci: ci }); },
      onEsci: function (ok) {
        var f = G.vm && G.vm.fase;
        if (ok !== true && f && f !== "lobby" && f !== "fine" && idxN(G.vm, G.myId) >= 0) return t.conferma("Uscire dalla partita?", null, "Esci", function () { cb.onEsci(true); });
        if (G.rete) G.rete.chiudi(); t.esci();
      } };
    function disegna() { if (G.vm) { cb.myId = G.myId; disegnaNccVM(t, G.vm, cb); } }
    function entra() { G.ultimoJoin = Date.now(); G.rete.invia({ t: "join", nome: G.nome, omino: ST.mioAvatar(G.nome) }); }
    schermaNome();
    function schermaNome() {
      var s = t.schermata({ chiara: true, icona: "✍️", titolo: "Entra nella partita", sotto: "Stanza " + codice.toUpperCase(), indietro: t.esci });
      var input = el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      G.msg = el("div", { class: "link-avviso" });
      s._contenuto.appendChild(input); s._contenuto.appendChild(G.msg);
      var bEntra = el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () {
        try { SG.audioCtx && SG.audioCtx(); } catch (e) {}
        G.nome = (input.value || "Amico").trim() || "Amico"; G.msg.textContent = "Collegamento in corso…"; collega();
      } });
      s._piede.appendChild(bEntra);
      t.mostra(s);
      if (t.nomeProfilo && t.nomeProfilo()) { input.value = t.nomeProfilo(); bEntra.click(); }   // entra da solo col nome del profilo di questo telefono
    }
    function collega() {
      G.rete = SGNet.entra(codice, {
        onAperto: function (id) { G.myId = id; entra();
          setTimeout(function () { if (!G.vm && G.msg) G.msg.textContent = "Non trovo la partita. Controlla il codice, o l'host non ha ancora aperto la stanza…"; }, 8000); },
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== G.myId) return;   // era per un altro telefono
          if (m.t === "vm") {
            // (in saletta senza di me: "sono entrato" lo ripete da solo il collegamento)
            G.vm = m.vm;
            disegna();
          }
          else if (m.t === "tardi") avvisoTardi(RN, m.bozza);
          else if (m.t === "bozza") {   // le mie parole di questo giro, che l'host aveva già: se il telefono non le ha più, le ritrovo nel foglio
            var sv = leggiLS(K_BOZZA, null);
            if (m.k && Array.isArray(m.r) && !(sv && sv.k === m.k)) scriviLS(K_BOZZA, { k: m.k, r: m.r });
          }
        },
        // l'host ha chiuso la stanza apposta (se sparisce e non torna, "La stanza è chiusa" lo dice il core):
        // sulla classifica finale resta la classifica, con la scritta giusta
        onChiuso: function () {
          if (G.vm && G.vm.fase === "fine") { cb.chiusa = true; if (RN && RN.notaFine) { RN.notaFine.textContent = NOTA_CHIUSA_N; RN.notaFine.hidden = false; } return; }
          erroreN(t, "🚪 L'host ha chiuso la partita.");
        },
        // (solo se il primo collegamento non riesce)
        onErrore: function () { erroreN(t, "Problema di collegamento. Controlla la connessione e riprova."); }
      });
    }
  }

  // un avviso in alto sullo studio (sparisce da solo)
  function avvisoStudio(R, testo, ms) {
    if (!R || !R.S || !R.S.vivo()) return;
    var a = R.t.el("div", { class: "nc-guardi", text: testo });
    R.S.vista.appendChild(a);
    setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, ms || 4500);
  }
  function avvisoTardi(R, conBozza) {
    avvisoStudio(R, conBozza ? "⏰ Il tuo foglio è arrivato tardi: valgono le parole salvate pochi secondi prima" : "⏰ Il tuo foglio è arrivato tardi: questa volta le tue parole non contano", 5000);
  }

  // ---- ogni telefono: lobby, poi lo studio con la sua regia ----
  var RN = null;
  // chi guarda soltanto (col link "guarda", fuori dal torneo a eliminazione): le faccine e l'uscita le dà la targhetta del core
  function conTargaN(t) { return !!(t && t.guarda && !t.eliminazione); }
  function faccineN(t) { return conTargaN(t) || !t.faccine ? null : t.faccine(); }
  function idxN(vm, id) { for (var i = 0; i < vm.players.length; i++) if (vm.players[i].id === id) return i; return -1; }
  function disegnaNccVM(t, vm, cb) {
    assicuraStileN();
    if (vm.fase === "lobby") { RN = null; return lobbyN(t, vm, cb); }
    // lo studio si fa una volta per partita (e di nuovo se l'host ricomincia dopo la fine)
    // (e da capo se il tavolo è un altro: l'amico che prende il posto dell'host sparito, Passo 5, non usa lo studio di quando era ospite)
    var ids = vm.players.map(function (p) { return p.id; }).join("|");
    if (!RN || RN.t !== t || (!RN.S.vivo() && (vm.fase !== "fine" || !RN.fineFatta))) {
      RN = { t: t, cb: cb, usciti: {}, ids: ids };
      RN.S = ST.crea(t, vm.players, { io: idxN(vm, cb.myId), esci: function () { cb.onEsci(); }, titolo: "Nomi, Cose e Città", logo: ["NOMI, COSE", "E CITTÀ"] });
      if (conTargaN(t)) RN.S.vista.classList.add("st-con-targa");   // chi guarda soltanto: il posto della targhetta del core in basso
      vm.players.forEach(function (p, i) { ST.puntiLeggio(RN.S, i, p.punti, 0); });
      // (chi è arrivato a partita iniziata aspetta il giro dopo: "✋ Partita in corso: giochi dal prossimo turno" lo scrive il core)
    } else if (RN.ids !== ids && RN.S.vivo()) {   // è entrato chi aspettava il giro dopo: rifaccio i leggii (i posti di prima restano gli stessi)
      RN.ids = ids; RN.usciti = {};
      RN.S.impostaGiocatori(vm.players, idxN(vm, cb.myId));
      vm.players.forEach(function (p, i) { ST.puntiLeggio(RN.S, i, p.punti, 0); });
      if (RN.S.shot) ST.camera(RN.S, RN.S.shot(), 0);
    }
    RN.vm = vm; RN.cb = cb; RN.vmTs = Date.now();
    if (vm.fase !== "scrittura" && RN.S._chiudiFoglio) RN.S._chiudiFoglio();   // il tempo è finito per tutti: il foglio si chiude
    // la partita è ripresa (l'host aveva ricaricato) mentre scrivo: il mio foglio ha di nuovo tutto il tempo dell'host
    if (vm.fase === "scrittura" && vm.rip && RN.kRip !== vm.rip) { RN.kRip = vm.rip; if (RN.S._tempoFoglio && !vm.stopDi) RN.S._tempoFoglio(vm.rimMs || 0, true); }
    else if (vm.rip) RN.kRip = vm.rip;
    if (vm.fase === "scrittura" && vm.stopDi) mostraStop(RN, vm);   // (subito, anche mentre la regia è sul foglio)
    else if (RN.cartStop && vm.fase !== "scrittura") { RN.cartStop.via(); RN.cartStop = null; }
    regiaTickN(RN);
  }
  // ✋ qualcuno ha fatto STOP: a chi scrive il tempo si accorcia di 10 secondi (poi 5 e 5), su tutti i telefoni la scritta col conto e «−10»
  function testoStop(R, vm, id) { var p = vm.players[idxN(vm, id)]; return id === R.cb.myId ? "✋ Hai fatto STOP!" : "✋ STOP di " + (p ? p.nome : "…") + "!"; }
  function mostraStop(R, vm) {
    var k = vm.sessioneTrofei + "|" + vm.giro;
    if (R.kStop === k) return tagliStop(R, vm);
    if (!R.S.vivo()) return;
    var tagli = vm.tagli || [], ult = tagli[tagli.length - 1] || { id: vm.stopDi, s: 0 };
    R.kStop = k; R.kTaglio = tagli.length;
    var S = R.S, i = idxN(vm, ult.id), io = ult.id === R.cb.myId;
    var resta = Math.max(0, (vm.rimMs || 0) - (Date.now() - R.vmTs));
    if (S._tempoFoglio) S._tempoFoglio(resta);
    R.cartStop = cartelloStop(S, R.t.el, testoStop(R, vm, ult.id), Date.now() + resta, true, { meno: ult.s || 0 });
    suonoStop(!io);
    if (i >= 0) { ST.testoLeggio(S, i, "✋ STOP!"); ST.faccia(S, i, "esulta"); setTimeout(function () { if (S.vivo()) ST.faccia(S, i, null); }, 1800); }
    if (R.chiNodo) R.chiNodo.textContent = testoStop(R, vm, ult.id);
    R.kFatti = null; aggiornaFatti(R, vm);
  }
  // ⏱️ un altro STOP: il foglio e la scritta si accorciano dei suoi secondi (il tempo lo dice chi tiene la partita), la scritta dice chi
  function tagliStop(R, vm) {
    var tagli = vm.tagli || [], n = tagli.length; if (n <= (R.kTaglio || 0) || !R.S.vivo()) return;
    var nuovi = tagli.slice(R.kTaglio || 0), s = nuovi.reduce(function (a, x) { return a + (x.s || 0); }, 0), ult = nuovi[nuovi.length - 1]; R.kTaglio = n;
    var resta = Math.max(0, (vm.rimMs || 0) - (Date.now() - R.vmTs)), S = R.S, i = idxN(vm, ult.id);
    if (S._tempoFoglio) S._tempoFoglio(resta);
    if (R.cartStop && R.cartStop.taglia) R.cartStop.taglia(Date.now() + resta, s * 1000, testoStop(R, vm, ult.id));
    if (R.chiNodo) R.chiNodo.textContent = testoStop(R, vm, ult.id);
    if (i >= 0) ST.testoLeggio(S, i, "✋ STOP!");
    suonoStop(ult.id !== R.cb.myId);
  }
  async function regiaTickN(R) {
    if (R.corre) { R.ancora = true; return; }
    R.corre = true;
    try {
      for (var giri = 0; giri < 40; giri++) {
        R.ancora = false;
        var fatto = await regiaPassoN(R);
        if (!fatto && !R.ancora) break;
      }
    } catch (e) {} finally { R.corre = false; }
  }
  // devo ancora scrivere? (rientrato dopo essere uscito, o la prima volta ero fuori)
  function devoScrivere(R, vm) {
    var io = idxN(vm, R.cb.myId), me = vm.players[io];
    return io >= 0 && me && !me.via && (vm.fatti || []).indexOf(R.cb.myId) < 0 && R.foglioGiro !== vm.giro && !R.S._chiudiFoglio;
  }
  // un passo della regia: true se ha fatto un momento dello spettacolo (poi si guarda lo stato più recente)
  async function regiaPassoN(R) {
    var vm = R.vm, S = R.S;
    if (!S.vivo()) return false;
    vm.players.forEach(function (p, i) {
      if (p.via && !R.usciti[p.id]) { R.usciti[p.id] = true; ST.fuori(S, i, true); ST.testoLeggio(S, i, "👋 uscito", true); }
      else if (!p.via && R.usciti[p.id]) { delete R.usciti[p.id]; ST.fuori(S, i, false); ST.puntiLeggio(S, i, p.punti, 0); }   // è rientrato
    });
    var kG = vm.giro;
    if (vm.fase === "apertura") {
      if (R.aperturaFatta) return false;
      R.aperturaFatta = true; await ST.apertura(S); return true;
    }
    R.aperturaFatta = true;
    if (vm.fase === "lettera") {
      if (R.kLettera === kG) return false;
      R.kLettera = kG;
      vm.players.forEach(function (p, i) { if (!p.via) { ST.puntiLeggio(S, i, p.punti, 0); fogliettoS(S, i, false); } });
      await estraiLettera({ S: S, t: R.t, giro: vm.giro, giri: vm.giri, lettera: vm.lettera, cats: vm.cats });
      return true;
    }
    if (vm.fase === "scrittura") {
      if (R.kScrivi !== kG || devoScrivere(R, vm)) { R.kScrivi = kG; R.kLettera = kG; await scriviOnline(R); return true; }
      // ho consegnato ma l'host non mi ha ancora tra i "fatti" (messaggio perso, o ero fuori per un attimo): lo rimando
      var mio = vm.players[idxN(vm, R.cb.myId)], inv = R.inviate;
      if (mio && !mio.via && inv && inv.giro === vm.sessioneTrofei + "|" + vm.giro && (vm.fatti || []).indexOf(R.cb.myId) < 0 && Date.now() - inv.ts > 2000) { inv.ts = Date.now(); (inv.stop ? R.cb.onStop : R.cb.onRisposte)(inv.r); }
      aggiornaFatti(R, vm); aggiornaAttesaN(R, vm); return false;
    }
    if (vm.fase === "tabellone") {
      var kT = kG + "|" + vm.ci, kP = vm.players.map(function (p) { return p.via ? 0 : 1; }).join("");
      if (R.kTab !== kT) { R.kTab = kT; R.kTabP = kP; R.kScrivi = kG; await tabelloneOnline(R, vm); return true; }
      if (R.kTabP !== kP && R.righeTab) { R.kTabP = kP; await tabelloneOnline(R, vm, true); return true; }   // qualcuno è uscito o rientrato: ridisegno le righe
      aggiornaTab(R, vm); return false;
    }
    if (vm.fase === "punti" || vm.fase === "fine") {
      if (R.kPunti !== kG && !vm.interrotta) { R.kPunti = kG; await puntiOnline(R, vm); return true; }
      if (vm.fase === "fine") {
        if (R.fineFatta) return false;
        R.fineFatta = true; await finaleOnline(R, vm); return true;
      }
      if (R.kClas !== kG) { R.kClas = kG; await classificaOnline(R, vm); return true; }
      aggiornaAvanti(R, vm);
      return false;
    }
    return false;
  }
  // chi guarda: se intanto l'host l'ha messo tra chi gioca dal giro dopo, la riga lo dice (cambia solo la scritta)
  // (12 nov 2026: senza la telecamera la riga si scrive prima che arrivi la foto con «prossimi»)
  function aggiornaAttesaN(R, vm) {
    if (idxN(vm, R.cb.myId) >= 0 || (vm.prossimi || []).indexOf(R.cb.myId) < 0) return;
    var p = R.S.barraEl.querySelector(".nc-attesa"), tx = "✋ Giochi dal prossimo giro: intanto guarda!";
    if (p && /^👀/.test(p.textContent)) p.textContent = tx;
  }
  // tutti scrivono insieme: la telecamera va sul mio leggio e si apre il MIO foglio
  async function scriviOnline(R) {
    var S = R.S, el = R.t.el, cb = R.cb, vm = R.vm, io = idxN(vm, cb.myId), me = vm.players[io];
    schermoScritturaOnline(R, vm);
    if (io < 0 || !me || me.via || (vm.fatti || []).indexOf(cb.myId) >= 0) {   // guarda, o ha già consegnato: le faccine mentre gli altri scrivono
      await ST.suSchermo(S, 800);
      if (S.vivo() && R.vm.fase === "scrittura") ST.barra(S, [ el("p", { class: "nc-attesa", text: io < 0 && (R.vm.prossimi || []).indexOf(cb.myId) >= 0 ? "✋ Giochi dal prossimo giro: intanto guarda!"
        : io < 0 && (R.vm.guarda || []).indexOf(cb.myId) >= 0 ? "👀 Questa volta guardi: gioca chi è stato scelto." : io < 0 || !me || me.via ? "👀 Stai guardando: alla prossima partita giochi anche tu." : "Fatto! Aspettiamo gli altri…" }), faccineN(R.t) ]);
      return;
    }
    R.foglioGiro = vm.giro;
    ST.accendiSolo(S, io); ST.testoLeggio(S, io, "✍️ scrive");
    ST.terzo(S, io, "Si scrive tutti insieme!", "Parole con la " + vm.lettera, "✍️");
    await ST.suLeggio(S, io, 700);
    ST.viaTerzo(S); ST.lampo(S);
    if (R.vm.fase !== "scrittura") return;   // intanto il tempo è finito
    var rim = Math.max(3000, (R.vm.rimMs || 0) - (Date.now() - R.vmTs));   // il tempo che resta secondo l'host
    // il foglio a metà resta sul telefono (se la pagina si ricarica lo ritrovo) e ogni tanto va all'host
    var chiave = vm.sessioneTrofei + "|" + vm.giro + "|" + vm.lettera + "|" + cb.myId, salvata = leggiLS(K_BOZZA, null);
    var iniziali = salvata && salvata.k === chiave && Array.isArray(salvata.r) ? salvata.r : null;
    var ora = iniziali, inviata = "", toB = null;
    function mandaBozza() { toB = null; if (!ora || !cb.onBozza) return; var s = JSON.stringify(ora); if (s === inviata) return; inviata = s; cb.onBozza(ora); }
    if (iniziali) mandaBozza();
    var parole = await apriFoglio(S, el, me, vm.lettera, vm.cats, rim, { iniziali: iniziali, stop: !!R.vm.stopAcceso, onCambia: function (r, subito) {
      ora = r; scriviLS(K_BOZZA, { k: chiave, r: r });
      if (subito) { clearTimeout(toB); mandaBozza(); } else if (!toB) toB = setTimeout(mandaBozza, 2000);
    } });
    clearTimeout(toB);
    if (!S.vivo()) return;
    var fermati = !!parole.stop;   // ✋ ho fatto STOP io (anche dopo altri: toglie i suoi secondi, se ne restano da togliere)
    (fermati ? cb.onStop : cb.onRisposte)(parole);
    R.inviate = { giro: vm.sessioneTrofei + "|" + vm.giro, r: parole, ts: Date.now(), stop: fermati };   // se l'host non lo riceve, lo rimando
    fogliettoS(S, io, true); ST.testoLeggio(S, io, fermati ? "✋ STOP!" : "✅ fatto"); ST.faccia(S, io, "esulta");
    await ST.suSchermo(S, 800);
    ST.faccia(S, io, null);
    if (R.vm.fase === "scrittura") ST.barra(S, [ el("p", { class: "nc-attesa", text: "Fatto! Aspettiamo gli altri…" }), faccineN(R.t) ]);
  }
  function schermoScritturaOnline(R, vm) {
    var S = R.S, el = R.t.el;
    ST.fermaTimer(S); ST.vuota(S.sch);
    R.listaFatti = el("div", { class: "nc-fatti" }); R.kFatti = null;
    S.sch.appendChild(el("div", { class: "nc-estr" }, [
      el("div", { class: "nc-giro", text: "Giro " + (vm.giro + 1) + " di " + vm.giri }),
      el("div", { class: "nc-grande", text: vm.lettera }),
      R.chiNodo = el("div", { class: "nc-chi", text: vm.stopDi ? testoStop(R, vm, ((vm.tagli || []).slice(-1)[0] || { id: vm.stopDi }).id) : "✍️ Scrivono tutti" }),
      R.listaFatti
    ]));
    aggiornaFatti(R, vm);
  }
  function aggiornaFatti(R, vm) {
    var S = R.S, el = R.t.el, fatti = vm.fatti || [], k = fatti.join("|") + "#" + vm.players.map(function (p) { return p.via ? 0 : 1; }).join("");
    if (R.kFatti === k) return;
    R.kFatti = k;
    if (R.listaFatti) {
      ST.vuota(R.listaFatti);
      vm.players.forEach(function (p) { if (p.via) return; var ok = fatti.indexOf(p.id) >= 0;
        R.listaFatti.appendChild(el("span", { class: ok ? "ok" : "" }, [ fac(el, p), el("span", { text: ((vm.stops || []).indexOf(p.id) >= 0 ? "✋ " : ok ? "✅ " : "") + p.nome }) ])); });
    }
    vm.players.forEach(function (p, i) { if (p.via) return; var ok = fatti.indexOf(p.id) >= 0; fogliettoS(S, i, ok); ST.testoLeggio(S, i, (vm.stops || []).indexOf(p.id) >= 0 ? "✋ STOP!" : ok ? "✅ fatto" : "✍️ scrive"); });
  }
  // il tabellone: una categoria alla volta, le parole di tutti; io voto le parole degli altri dal mio telefono
  async function tabelloneOnline(R, vm, ridisegna) {
    var S = R.S, el = R.t.el, cb = R.cb, ci = vm.ci, c = vm.cats[ci] || { emoji: "", testo: "" };
    ST.viaBarra(S); R.righeTab = null; R.kBarra = null; R.kVotati = null;
    if (ci === 0 && !ridisegna) {   // prima categoria: si va al tabellone
      ST.accendiSolo(S, -1); await ST.largo(S, 800);
      ST.terzo(S, null, "Tutti hanno scritto!", "Andiamo al tabellone 📋", "📋"); ST.pubblico(S, "applauso");
      await ST.dorme(1500); ST.viaTerzo(S);
      if (!S.vivo()) return;
    }
    if (!S.shot || S.shot() !== S.R.schermo) await ST.suSchermo(S, 800);
    vm = R.vm; if (vm.fase !== "tabellone" || vm.ci !== ci) return;   // intanto si è andati avanti
    ST.fermaTimer(S); ST.vuota(S.sch);
    var righe = el("div", { class: "nc-tab-righe" + (vm.players.filter(function (p) { return !p.via; }).length > 6 ? " tanti" : "") });
    S.sch.appendChild(el("div", { class: "nc-tab" }, [
      el("div", { class: "nc-tab-testa" }, [ el("small", { text: "📋 Tabellone · lettera " + vm.lettera + " · " + (ci + 1) + " di " + vm.cats.length }), el("div", { class: "nc-tab-cat", text: c.emoji + " " + c.testo }) ]),
      righe
    ]));
    R.mieiNo = {}; R.righeTab = {};
    var io = idxN(vm, cb.myId);
    (vm.tab || []).forEach(function (w, a) {
      var p = vm.players[a]; if (!p || p.via) return;
      var riga = el("div", { class: "nc-tab-riga" }), esito = el("span", { class: "nc-esito" });
      riga.style.animationDelay = (a * 0.12) + "s";
      var su = el("div", { class: "nc-tab-su" }, [ fac(el, p), el("div", { class: "chi" }, [ el("span", { class: "nm", text: (p.id === cb.myId ? "Tu" : p.nome) + ((vm.stops || [vm.stopDi]).indexOf(p.id) >= 0 ? " · ✋ STOP" : "") }),
        el("span", { class: "parola" + (w.parola ? "" : " vuota"), text: w.parola || "— vuoto" }) ]), esito ]);
      riga.appendChild(su);
      if (w.parola && p.id !== cb.myId && io >= 0 && !vm.players[io].via) {   // il mio voto, sulla stessa riga
        var b = el("button", { class: "nc-mio" });
        R.mieiNo[p.id] = (w.no || []).indexOf(cb.myId) >= 0;
        var pinta = function () { var no = R.mieiNo[p.id]; b.className = "nc-mio" + (no ? " no" : " si"); b.textContent = no ? "👎 No" : "👍 Vale"; b.setAttribute("aria-label", no ? "Non vale: tocca per approvarla" : "Vale: tocca per bocciarla"); };
        b.addEventListener("click", function () { R.mieiNo[p.id] = !R.mieiNo[p.id]; pinta(); cb.onVoto(p.id, ci, !R.mieiNo[p.id]); aggiornaTab(R, R.vm); });
        pinta(); su.appendChild(b);
      }
      R.righeTab[p.id] = esito;
      righe.appendChild(riga);
    });
    aggiornaTab(R, vm);
  }
  function aggiornaTab(R, vm) {
    var S = R.S, el = R.t.el, cb = R.cb;
    if (!R.righeTab || vm.fase !== "tabellone") return;
    var presenti = vm.players.filter(function (p) { return !p.via; }), idsP = presenti.map(function (p) { return p.id; }), votanti = presenti.length - 1;
    var stato = {}, conta = {};
    (vm.tab || []).forEach(function (w, a) {
      var p = vm.players[a]; if (!p || p.via || !w.parola) return;
      var no = (w.no || []).filter(function (id) { return id !== p.id && idsP.indexOf(id) >= 0; });
      if (p.id !== cb.myId && R.mieiNo && R.mieiNo[p.id] != null) {   // il mio voto lo conosco già (anche se l'host non l'ha ancora rimandato)
        no = no.filter(function (id) { return id !== cb.myId; }); if (R.mieiNo[p.id]) no.push(cb.myId);
      }
      var si = votanti - no.length, ok = si * 2 > votanti;
      stato[p.id] = { ok: ok, si: si };
      if (ok) { var k = norm(w.parola); conta[k] = (conta[k] || 0) + 1; }
    });
    (vm.tab || []).forEach(function (w, a) {
      var p = vm.players[a], e = p && R.righeTab[p.id]; if (!e) return;
      if (!w.parola || !stato[p.id]) { e.textContent = "0"; e.className = "nc-esito"; return; }
      var s2 = stato[p.id], doppia = s2.ok && conta[norm(w.parola)] >= 2;
      e.textContent = s2.ok ? (doppia ? "uguale · 5" : "+10") : (votanti > 1 ? s2.si + "/" + votanti + " · 0" : "0");
      e.className = "nc-esito" + (s2.ok ? (doppia ? " doppia" : " si") : "");
    });
    var pronti = vm.pronti || [], io = idxN(vm, cb.myId), gioco = io >= 0 && !vm.players[io].via;
    var sonoPronto = pronti.indexOf(cb.myId) >= 0 || R.prontoCi === vm.giro + "|" + vm.ci;
    // chi ha già votato: la spunta sul suo leggio
    var kV = vm.ci + "#" + pronti.join("|") + "#" + idsP.join("|");
    if (R.kVotati !== kV) { R.kVotati = kV; presenti.forEach(function (p) { ST.testoLeggio(S, idxN(vm, p.id), pronti.indexOf(p.id) >= 0 ? "✅ votato" : "🗳️ vota"); }); }
    var mancano = presenti.filter(function (p) { return pronti.indexOf(p.id) < 0 && !(p.id === cb.myId && sonoPronto); }).map(function (p) { return p.id === cb.myId ? "te" : p.nome; });
    // l'host può andare avanti senza aspettare quando ha votato più della metà
    var avanti = cb.sonoHost && sonoPronto && mancano.length > 0 && (presenti.length - mancano.length) * 2 > presenti.length;
    var k = vm.ci + "|" + (sonoPronto ? 1 : 0) + "|" + mancano.join(",") + "|" + (vm.corto ? 1 : 0) + "|" + (avanti ? 1 : 0);
    if (R.kBarra === k) return;
    R.kBarra = k;
    var ultima = vm.ci === vm.cats.length - 1;
    // il tempo del tabellone lo tiene l'host (90 secondi, 20 quando più della metà ha votato): il conto si vede sul tasto o sotto
    var sec = Math.max(1, Math.round(((vm.resta != null ? vm.resta : 90000) - (Date.now() - R.vmTs)) / 1000));
    var kC = "nc-tab|" + vm.sessioneTrofei + "|" + vm.giro + "|" + vm.ci + "|" + (vm.corto ? 1 : 0);
    if (gioco && !sonoPronto) {
      var bV = el("button", { class: "btn btn-primario", text: ultima ? "✅ Ho votato: i punti!" : "✅ Ho votato, avanti ▶",
        onclick: function () { R.prontoCi = vm.giro + "|" + vm.ci; cb.onPronto(vm.ci); aggiornaTab(R, R.vm); } });
      ST.barra(S, [ bV ]);
      R.t.contoAvanti(bV, sec, null, kC);
    } else {
      var conto = mancano.length ? el("span", { class: "nc-conto" }) : null;
      ST.barra(S, [
        el("p", { class: "nc-attesa" }, [ document.createTextNode(mancano.length ? "Aspettiamo: " + mancano.join(", ") + " · " : "Si va avanti…"), conto ]),
        avanti ? el("button", { class: "btn btn-fantasma", text: "⏭ Avanti senza aspettare", onclick: function () { ST.viaBarra(S); cb.onAvanti && cb.onAvanti(); } }) : null,
        faccineN(R.t)
      ]);
      if (conto) R.t.contoAvanti(conto, sec, null, kC);
    }
  }
  // i punti del giro scorrono sui leggii
  async function puntiOnline(R, vm) {
    var S = R.S, tot = (vm.ultimo && vm.ultimo.tot) || {};
    ST.viaBarra(S); ST.accendiSolo(S, -1); ST.viaTerzo(S);
    await ST.largo(S, 900);
    ST.terzo(S, null, "Fine giro " + (vm.giro + 1), "Ecco i punti!", "🏁");
    for (var i = 0; i < vm.players.length; i++) {
      var p = vm.players[i]; if (p.via) continue;
      var d = tot[p.id] || 0;
      ST.puntiLeggio(S, i, p.punti, d);
      ST.faccia(S, i, d > 0 ? "esulta" : "triste");
      await ST.dorme(320);
    }
    ST.pubblico(S, "applauso");
    await ST.dorme(1700); ST.viaTerzo(S); ST.tutteNormali(S);
  }
  function ordineN(vm) { return conPosti(vm.players.filter(function (p) { return !p.via; }).sort(function (x, y) { return y.punti - x.punti; })); }
  async function classificaOnline(R, vm) {
    var S = R.S, el = R.t.el, cb = R.cb, tot = (vm.ultimo && vm.ultimo.tot) || {};
    await ST.suSchermo(S, 800);
    ST.fermaTimer(S); ST.vuota(S.sch);
    var box = el("div", { class: "nc-clas" }, [ el("h2", { text: "🏁 Classifica dopo il giro " + (vm.giro + 1) }) ]);
    ordineN(vm).forEach(function (o, k) {
      var p = o.p, r = el("div", { class: "nc-cl" + (o.pos === 1 ? " primo" : "") }, [
        el("span", { class: "pos", text: medaglia(o.pos) }), fac(el, p), el("span", { class: "nm", text: p.nome + (p.id === cb.myId ? " (tu)" : "") }),
        el("span", { class: "pt", text: String(p.punti) }), el("span", { class: "pi", text: "+" + (tot[p.id] || 0) })
      ]);
      r.style.animationDelay = (k * 0.1) + "s";
      box.appendChild(r);
    });
    if (box.children.length > 7) box.classList.add("tanti");   // in 7-10 righe più strette: tutte sopra il tasto «Avanti»
    S.sch.appendChild(box);
    R.kAvanti = null; aggiornaAvanti(R, R.vm);
  }
  // sotto la classifica del giro: "⏩ Avanti 12" (a zero si va avanti da soli; se lo tocca più di metà, subito).
  // Toccato: "Si va avanti tra 12…" e quanti l'hanno toccato. Chi guarda vede solo il conto. Il tempo lo tiene l'host
  function aggiornaAvanti(R, vm) {
    var S = R.S, el = R.t.el, cb = R.cb;
    if (vm.fase !== "punti" || R.kClas !== vm.giro) return;
    var io = idxN(vm, cb.myId), gioco = io >= 0 && !vm.players[io].via, giro = vm.sessioneTrofei + "|" + vm.giro;
    var pres = vm.players.filter(function (p) { return !p.via; }), si = (vm.avanti || []).filter(function (id) { return pres.some(function (p) { return p.id === id; }); });
    var toccato = gioco && (si.indexOf(cb.myId) >= 0 || R.avantiGiro === giro);
    var k = giro + "|" + (toccato ? 1 : 0) + "|" + si.length + "|" + pres.length;
    if (R.kAvanti === k) return;
    R.kAvanti = k;
    var sec = Math.max(1, Math.round(((vm.rimMs || 12000) - (Date.now() - R.vmTs)) / 1000)), kC = "nc-giro|" + giro;
    var fn = cb.sonoHost ? function () { ST.viaBarra(S); cb.onProssimo(); } : null;
    var quanti = si.length ? el("p", { class: "nc-attesa", text: "⏩ " + si.length + " su " + pres.length + " vogliono andare avanti" }) : null;
    var nodo;
    if (gioco && !toccato) nodo = el("button", { class: "btn btn-primario", text: "⏩ Avanti", onclick: function () { R.avantiGiro = giro; cb.onAvantiGiro(vm.giro); aggiornaAvanti(R, R.vm); } });
    else nodo = el("p", { class: "nc-attesa" });
    if (!gioco && (vm.prossimi || []).indexOf(cb.myId) >= 0) quanti = el("p", { class: "nc-attesa", text: "✋ Al prossimo giro giochi anche tu!" });   // (chi aspettava)
    ST.barra(S, [ nodo, quanti, faccineN(R.t) ]);
    R.t.contoAvanti(nodo, sec, fn, kC);
  }
  async function finaleOnline(R, vm) {
    var S = R.S, ordine = ordineN(vm), primi = ordine.filter(function (o) { return o.pos === 1; }).map(function (o) { return idxN(vm, o.p.id); });
    var io = idxN(vm, R.cb.myId), mio = io >= 0 ? vm.players[io] : null;
    // trofei: solo chi era ancora in partita; se la partita si è interrotta, solo se si è giocato almeno un giro intero
    if (mio && !mio.via && (!vm.interrotta || vm.giriFatti >= 1)) {
      salvaTrofeiNcc(R.t, vm.sessioneTrofei, mio.id, mio.nome, { punti: mio.punti, _trofei: mio.trofei || nuovoProgresso() }, !vm.interrotta && primi.indexOf(io) >= 0 && mio.punti > 0, true);
    }
    if (vm.interrotta) {   // sono usciti gli altri: nessuno vince
      ST.viaBarra(S); ST.fermaTimer(S); ST.logoSchermo(S); ST.accendiSolo(S, -1);
      await ST.largo(S, 900);
      ST.terzo(S, null, "Partita interrotta", "Sono usciti gli altri giocatori", "👋");
      await ST.dorme(2400); ST.viaTerzo(S);
    } else await finaleStudio(S, primi, (ordine[0] ? ordine[0].p.punti : 0) + " punti");
    if (RN !== R) return;   // intanto l'host ha già fatto ripartire (siamo nella saletta)
    fineN(R.t, vm, R.cb, ordine, R);
  }
  function fineN(t, vm, cb, ordine, R) {
    var el = t.el, primi = ordine.filter(function (o) { return o.pos === 1; }).map(function (o) { return o.p.nome; });
    var titolo = vm.interrotta ? "Partita interrotta" : primi.length > 2 ? "Pareggio in " + primi.length + "!" : primi.length > 1 ? "Pareggio tra " + nomiInsieme(primi) + "!" : primi.length ? "Vince " + primi[0] + "!" : "Fine partita";
    var s = t.schermata({ chiara: true, icona: vm.interrotta ? "👋" : primi.length > 1 ? "🤝" : "🏆", titolo: titolo, sotto: vm.interrotta ? "Sono usciti gli altri giocatori" : "Nomi, Cose e Città" });
    var box = el("div", { style: "display:flex;flex-direction:column;gap:8px" });
    ordine.forEach(function (o) {
      var p = o.p;
      box.appendChild(el("div", { class: "nc-cl" + (o.pos === 1 && !vm.interrotta ? " primo" : "") }, [
        el("span", { class: "pos", text: vm.interrotta ? "·" : medaglia(o.pos) }), fac(el, p), el("span", { class: "nm", text: p.nome + (p.id === cb.myId ? " (tu)" : "") }),
        el("span", { class: "pt", text: p.punti + " punti" })
      ]));
    });
    s._contenuto.appendChild(box);
    var fa = faccineN(t);   // le faccine mentre si guarda la classifica
    if (fa) { fa.style.marginTop = "10px"; s._contenuto.appendChild(fa); }
    // i tasti di fine comuni (all'host e a chi ha giocato), se li disegna il core: allora niente tasti nostri.
    // La nota resta nascosta: serve solo se l'host chiude la stanza.
    // (chi guarda soltanto: i tasti del core se ci sono, se no la targhetta "👀 Guardi · ✕" basta: niente Esci nostro)
    var haGiocato = cb.sonoHost || idxN(vm, cb.myId) >= 0, targa = conTargaN(t);
    if (targa) s.classList.add("nc-con-targa");
    if ((haGiocato || targa) && t.tastiFine(s._piede, cb.sonoHost ? { host: true, nuova: cb.onNuova, esci: cb.onEsci } : { host: false, esci: cb.onEsci })) {
      if (!cb.sonoHost) {
        var nC = el("p", { class: "modulo-nota", style: "text-align:center", text: cb.chiusa ? NOTA_CHIUSA_N : "" });
        if (!cb.chiusa) nC.hidden = true;
        if (R) R.notaFine = nC;
        s._contenuto.appendChild(nC);
      }
    } else if (cb.sonoHost) {
      s._piede.appendChild(el("button", { class: "btn btn-primario", text: "🔄 Nuova partita", onclick: function () { (t.rigiocaRegole && t.rigiocaRegole()) || cb.onNuova(); } }));
      s._piede.appendChild(el("button", { class: "btn btn-fantasma", text: "🏁 Fine", onclick: cb.onEsci }));
    } else {
      var nota = el("p", { class: "modulo-nota", style: "text-align:center", text: cb.chiusa ? NOTA_CHIUSA_N
        : !haGiocato && (vm.guarda || []).indexOf(cb.myId) >= 0 ? "👀 Questa volta hai guardato."
        : !haGiocato && (vm.prossimi || []).indexOf(cb.myId) >= 0 ? "✋ Sei dentro: alla prossima partita giochi anche tu!"
        : targa ? "👀 Hai guardato: se l'host fa un'altra partita, entri anche tu." : "⏳ Aspetta l'host: se fa un'altra partita, torni da solo nella saletta." });
      if (R) R.notaFine = nota;
      s._piede.appendChild(nota);
      if (!targa) s._piede.appendChild(el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: cb.onEsci }));
    }
    t.mostra(s);
  }
  var NOTA_CHIUSA_N = "🚪 L'host ha chiuso la stanza.";
  // la saletta d'attesa (uguale per tutti i giochi): sotto, le categorie e il tempo scelti dall'host
  function lobbyN(t, vm, cb) {
    var el = t.el, cc = el("div", { class: "nc-cats nc-cats-lobby" });
    (vm.cats || []).forEach(function (c) { cc.appendChild(el("span", { text: c.emoji + " " + c.testo })); });
    // (coi gettoni piccoli le categorie sono già nelle regole qui sotto; agli amici si scrivono ancora se ce n'è una inventata da chi ospita)
    var perso = catPerso().map(function (c) { return c.testo; }), note = tutteCat().map(function (c) { return c.testo; }).filter(function (x) { return perso.indexOf(x) < 0; });
    var tutteNote = (vm.cats || []).every(function (c) { return note.indexOf(c.testo) >= 0; });
    var info = el("div", { class: cb.sonoHost || tutteNote ? "sl-doppione" : "" }, [ el("div", { class: "etichetta", text: "Categorie" + (vm.difficili ? " · anche U e Z" : "") + (vm.stopAcceso ? " · ✋ STOP" : "") }), cc ]);
    var extra = [info];
    // ("Sto entrando…" lo scrive già la saletta: qui solo la stanza piena)
    var guardo = !cb.sonoHost && (vm.guarda || []).indexOf(cb.myId) >= 0;   // nella Sala: non sono stato scelto, guardo
    if (!cb.sonoHost && !guardo && idxN(vm, cb.myId) < 0 && vm.players.length >= 10) extra.unshift(el("p", { class: "link-avviso", text: "La stanza è piena (10 giocatori): se qualcuno esce entri tu." }));
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: 2, testoComincia: "Via ▶",
      giocatori: vm.players.map(function (p, i) { return { id: p.id, nome: p.nome, omino: p.omino || null, host: i === 0, tu: p.id === cb.myId }; }),
      extra: extra, attesa: "Aspetta che l'host dia il via: poi scrivete tutti insieme!", spettatore: guardo ? "👀 Questa volta guardi" : null,
      onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
})();
