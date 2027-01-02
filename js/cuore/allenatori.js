/* =========================================================
   PEZZO DEL CUORE — 🏆 LA CLASSIFICA DEGLI ALLENATORI (19 dic 2026, chat «📊 Numeri», dal Cervello; decisioni del proprietario
   in docs/giochi/astafanta-classifica.md). Una classifica da SCALARE, mensile, a dieci gradini (Terza Categoria … Champions):
   «sono un allenatore di Serie B». Per ora solo la Mini Asta del Fanta, fatta in modo che un altro gioco si aggiunga con una riga
   in GIOCHI. Valgono le partite di «🔎 Trova la partita» (tavolo da 4): il gioco chiama a fine partita
     SGCuore.allenatori.partita({ gioco: "astafanta", id, posto, posti, uscito })
   e, dal 22 dic 2026, OGNI partita online, ognuno dal suo telefono (anche tra amici, stanza privata o gruppo): gli stessi punti, da 2 posti in su
   (il proprietario: «è bello anche che uno fa i punti anche contro i propri amici»). Mai in «Gioca coi Bot» né sullo stesso telefono.
   Ogni telefono scrive i suoi punti, una volta per partita (id).
   I DATI
   - nel profilo (privato): allenatori.<gioco> = { m: "2026-12" il mese, p punti, n partite del mese, s partite di protezione
     rimaste dopo una promozione, u: gli id delle ultime 20 partite contate (testi), x il gradino più alto del mese,
     c l'ultimo mese chiuso in cui ha giocato: { m, p, n, x } }. La TARGA di ogni mese chiuso sta a parte: js/cuore/bacheca.js
   - nella scheda pubblica (la leggono tutti, la scrive solo lui: le regole di Firebase di oggi): al_<gioco> = mese×100.000 + punti
     (un campo solo per tutti i mesi: Firestore lo mette in fila da solo, la lettura prende solo il mese) e alx_<gioco> =
     { m: 202612, n partite } per scartare i numeri impossibili.
   - 🔒 (22 dic 2026) IL MESE CHIUSO RESTA: quel campo solo si copre alla prima partita del mese nuovo, e chi era sul podio spariva da «Di
     sempre». Ora ogni partita scrive nella scheda anche la copia dell'ultimo mese chiuso in cui ha giocato: alm_<gioco>_<202612> = punti e
     aln_<gioco>_<202612> = partite (campi a parte: la regola di Firebase non cambia). L'albo legge tutti e due: chi non ha più rigiocato
     ha ancora il campo di sempre, chi ha rigiocato ha la copia.
   - la classifica: i primi N_CLASSIFICA (10) del mese (N letture, tenute TIENI_MS) più la mia riga; il mio posto, se sono più giù, fino a N_SOPRA
     letture; decimo(gioco): i punti del decimo del mese, subito, da quello che c'è in memoria (per i Bot di «Trova la partita»); l'albo d'oro: i primi 3 di ogni mese chiuso (circa 6 letture a mese, tenute sul telefono per sempre).
   L'INTERRUTTORE ALLENATORI: "proprietario" = la vede e la usa solo IL PAPPONE (per tutti gli altri l'app è quella di prima),
   "tutti", false = spenta. Gli stemmi dei gradini li fa Gemini (carte/allenatori/stemma-<n>.webp): finché STEMMI_FOTO è false
   c'è lo scudetto disegnato col CSS (.al-stemma).
   Pezzo del cuore (js/core.js): prende gli aiuti dal cuore («dal cuore») e gli lascia i suoi («al cuore»). Vedi AGENTS.md.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  var ALLENATORI = "tutti";   // "proprietario" | "tutti" | false
  var STEMMI_FOTO = true;            // gli stemmi di Gemini (carte/allenatori/stemma-0…9.webp, 19 dic 2026); false = lo scudetto col CSS
  var GIOCHI = { astafanta: { nome: "Mini Asta del Fanta", da: "2026-12" } };   // da = il primo mese (l'albo parte da lì)
  // i dieci gradini: soglia = i punti per entrarci (vedi la simulazione in D:/SG-allenatori/sim.js)
  var GRADI = [
    { nome: "Terza Categoria", sigla: "3ª", soglia: 0 },
    { nome: "Seconda Categoria", sigla: "2ª", soglia: 80 },
    { nome: "Prima Categoria", sigla: "1ª", soglia: 180 },
    { nome: "Promozione", sigla: "PR", soglia: 300 },
    { nome: "Eccellenza", sigla: "EC", soglia: 430 },
    { nome: "Serie D", sigla: "D", soglia: 570 },
    { nome: "Serie C", sigla: "C", soglia: 720 },
    { nome: "Serie B", sigla: "B", soglia: 880 },
    { nome: "Serie A", sigla: "A", soglia: 1050 },
    { nome: "Champions", sigla: "★", soglia: 1400 }
  ];
  // i punti a tavolo da 4 (1°, 2°, 3°, 4°): più su si sale, meno si prende e più perde l'ultimo; il terzo non perde mai
  var FASCE = [ { fino: 2, p: [40, 25, 10, -5] }, { fino: 5, p: [35, 18, 0, -15] }, { fino: 7, p: [30, 10, 0, -34] }, { fino: 9, p: [28, 8, 0, -42] } ];   // (il 3° non perde mai: parole del proprietario)
  var SCUDO_GRADI = 2;       // fino a Prima Categoria il gradino raggiunto non si perde
  var SCUDO_PARTITE = 3;     // dopo una promozione: 3 partite senza scendere
  var GIU_MESE = 2;          // a inizio mese si riparte 2 gradini più giù (per ogni mese passato)
  var N_CLASSIFICA = 10, N_INTORNO = 2, N_SOPRA = 150;   // solo i primi dieci più la mia riga (il proprietario, 19 dic: «i primi dieci più me, coi Bot sotto il decimo»)
  var DECIMO_MS = 600000, N_ALBO = 3, MESI_ALBO = 6, TIENI_MS = 600000;   // (20 dic: 10 minuti, non 3: Firebase gratis dura di più)
  var MAX_PUNTI = 40, MAX_PARTITE_GIORNO = 60;   // per scartare i numeri impossibili (chi bara col telefono)
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];

  // ---- dal cuore ----
  var emoFx = function (t) { return cuore.emoFx ? cuore.emoFx(t) : t; };   // 🎨 (21 dic 2026) la lente della Mini Asta: vedi emoFx in trofei.js
  var el = cuore.el, cifre = cuore.cifre, leggiL = cuore.leggiL, scriviL = cuore.scriviL;

  function eIlPadrone() { try { return !!(cuore.eProprietario && cuore.eProprietario()); } catch (e) { return false; } }
  function visibile() { return ALLENATORI === "tutti" || (ALLENATORI === "proprietario" && eIlPadrone()) || !!window.__allenatori; }
  // 👤 (27 dic 2026, il proprietario: «per me possiamo anche farlo comparire in classifica, così magari si gasa di più») L'OSPITE FA I PUNTI: stessi
  // conti di tutti, tenuti SOLO sul suo telefono (sg-ospite, allenatori.<gioco>); su Firebase niente finché non salva il profilo. Salvando entrano
  // nel profilo (perProfilo) e nella scheda pubblica (entra). TETTO_OSPITE: la prima scrittura di una scheda può portare al massimo 920 punti (la
  // regola di Firebase): 880 (la soglia della Serie B) più la vittoria dopo ci sta sempre, e salvando non si perde un punto
  var TETTO_OSPITE = 880;
  function ospite() { try { return !profilo() && window.SGNube && SGNube.ospite ? SGNube.ospite() : null; } catch (e) { return null; } }
  function chi() { return profilo() || ospite(); }
  function profilo() { try { return window.SGNube && SGNube.disponibile && SGNube.disponibile() ? SGNube.profilo() : null; } catch (e) { return null; } }

  // ---- il mese (ora italiana, dall'ora del sito se c'è) ----
  function ora() { try { var o = window.SGNube && SGNube.oraNota ? SGNube.oraNota() : null; return o != null ? o : Date.now(); } catch (e) { return Date.now(); } }
  function partiRoma(ms) {
    var p = {};
    try { new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = +x.value; }); }
    catch (e) { var d = new Date(ms + 3600000); p = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() }; }
    return p;
  }
  function meseDi(ms) { var p = partiRoma(ms); return p.year + "-" + ("0" + p.month).slice(-2); }
  function numMese(m) { var x = String(m).split("-"); return +x[0] * 100 + +x[1]; }
  function mesiTra(a, b) { var x = String(a).split("-"), y = String(b).split("-"); return (+y[0] - +x[0]) * 12 + (+y[1] - +x[1]); }
  function mesePrima(m, n) { var x = String(m).split("-"), t = +x[0] * 12 + (+x[1] - 1) - (n || 1); return Math.floor(t / 12) + "-" + ("0" + (t % 12 + 1)).slice(-2); }
  function nomeMese(m) { var x = String(m).split("-"); return MESI[+x[1] - 1] || ""; }
  function giornoDi(ms) { var p = partiRoma(ms); return p.year + "-" + ("0" + p.month).slice(-2) + "-" + ("0" + p.day).slice(-2); }
  function giorniAllaFine() {
    var p = partiRoma(ora()), ult = new Date(Date.UTC(p.year, p.month, 0)).getUTCDate();
    return ult - p.day + 1;
  }

  // ---- gradi e punti ----
  function gradoDi(p) { var g = 0; for (var i = 0; i < GRADI.length; i++) if (p >= GRADI[i].soglia) g = i; return g; }
  function puntiPer(g, posto, posti) {
    posti = Math.max(2, +posti || 4); posto = Math.min(posti, Math.max(1, +posto || posti));
    // (a tavolo da 4 sono i numeri di FASCE; con meno o più posti il primo e l'ultimo prendono gli stessi, in mezzo si scala, e SOLO l'ultimo perde)
    var P = FASCE[FASCE.length - 1].p; for (var f = 0; f < FASCE.length; f++) if (g <= FASCE[f].fino) { P = FASCE[f].p; break; }
    if (posto >= posti) return P[3];
    var x = (posto - 1) * 3 / (posti - 1), i = Math.floor(x + 1e-9);
    return Math.max(0, Math.round(P[i] + (P[i + 1] - P[i]) * (x - i)));
  }
  // l'etichetta di un gradino: { n, nome, sigla, prossimo }
  function etichetta(n) { n = Math.max(0, Math.min(GRADI.length - 1, +n || 0)); var G = GRADI[n]; return { n: n, nome: G.nome, sigla: G.sigla, corto: G.nome.replace(" Categoria", " Cat."), soglia: G.soglia, prossimo: GRADI[n + 1] ? GRADI[n + 1].nome : null }; }

  // ---- lo stato di una persona (dal profilo), già portato al mese di adesso ----
  function grezzo(gioco) { var p = chi(), a = p && p.allenatori && p.allenatori[gioco]; return a && typeof a === "object" ? a : null; }
  function stato(gioco) { return statoDa(grezzo(gioco)); }
  function statoDa(a) {
    var M = meseDi(ora());
    if (!a || !a.m) return { m: M, p: 0, n: 0, s: 0, u: [], x: 0 };
    var st = { m: a.m, p: Math.max(0, +a.p || 0), n: +a.n || 0, s: +a.s || 0, u: (a.u || []).slice(-20), x: +a.x || 0, c: a.c && a.c.m ? a.c : null };
    var passati = mesiTra(st.m, M);
    if (passati > 0) { var g = Math.max(0, gradoDi(st.p) - GIU_MESE * passati); st = { m: M, p: GRADI[g].soglia, n: 0, s: 0, u: st.u, x: g, c: st.n ? { m: st.m, p: st.p, n: st.n, x: Math.max(st.x, gradoDi(st.p)) } : st.c }; }   // (c: il mese che si chiude)
    return st;
  }
  // il mio gradino come lo vuole chi disegna: { g, nome, sigla, p, manca, prossimo, perc, n }
  function mio(gioco) {
    gioco = gioco || "astafanta";
    var st = stato(gioco), g = gradoDi(st.p), G = GRADI[g], N = GRADI[g + 1];
    return { g: g, nome: G.nome, sigla: G.sigla, p: st.p, n: st.n, mese: st.m, manca: N ? N.soglia - st.p : 0, prossimo: N ? N.nome : null,
      perc: N ? Math.max(0, Math.min(1, (st.p - G.soglia) / (N.soglia - G.soglia))) : 1 };
  }

  // ---- la partita (la chiama il gioco) ----
  var K_RIFIUTO = "sg-allenatori-rifiuto";   // l'ora dell'ultima scrittura dei punti rifiutata da Firebase (0 = l'ultima è passata)
  var K_FATTE = "sg-allenatori-fatte";   // { id: esito } delle ultime partite (anche prima che arrivi il profilo)
  var ultimaSenzaId = {};
  function fatte() { var f = leggiL(K_FATTE, null); return f && typeof f === "object" && !Array.isArray(f) ? f : {}; }
  // 🔁 (20 dic 2026) le partite cominciate e non ancora finite («Trova la partita» con altre persone): se chi gioca sparisce e non torna,
  // all'apertura dell'app dopo SOSPESA_MS contano come ultimo posto (come chi esce a metà). La fine vera o l'uscita con Esci le tolgono
  var K_SOSPESE = "sg-allenatori-sospese", SOSPESA_MS = 45 * 60000;
  function sospese() { var S = leggiL(K_SOSPESE, null); return S && typeof S === "object" && !Array.isArray(S) ? S : {}; }
  function sospesa(o) {
    try {
      var id = o && o.id != null ? String(o.id).slice(0, 60) : "", k = (o && o.gioco) + "|" + id; if (!id || !GIOCHI[o.gioco] || fatte()[k]) return;
      var S = sospese(); if (S[k]) return;
      S[k] = { gioco: o.gioco, id: id, posti: +o.posti || 4, t: Date.now() };
      var ks = Object.keys(S); if (ks.length > 5) ks.slice(0, ks.length - 5).forEach(function (x) { delete S[x]; });
      scriviL(K_SOSPESE, S);
    } catch (e) {}
  }
  function togliSospesa(gioco, id) { try { var S = sospese(), k = gioco + "|" + id; if (S[k]) { delete S[k]; scriviL(K_SOSPESE, S); } } catch (e) {} }
  function chiudiSospese(volte) {
    try {
      var S = sospese(), vecchie = Object.keys(S).filter(function (k) { return Date.now() - (+S[k].t || 0) > SOSPESA_MS; });
      if (!vecchie.length) return;
      if (!chi()) { if ((volte || 0) < 6) setTimeout(function () { chiudiSospese((volte || 0) + 1); }, 10000); return; }
      vecchie.forEach(function (k) { var x = S[k]; partita({ gioco: x.gioco, id: x.id, posto: x.posti, posti: x.posti, uscito: true, mostra: false }); togliSospesa(x.gioco, x.id); });
    } catch (e) {}
  }
  setTimeout(chiudiSospese, 8000);
  function partita(o) {
    o = o || {};
    try {
      if (o.id != null && o.gioco) togliSospesa(String(o.gioco), String(o.id).slice(0, 60));   // 🔁 (finita: non è più in sospeso)
      var gioco = String(o.gioco || ""), G = GIOCHI[gioco], P = chi(), osp = !profilo();
      if (!G || !visibile() || !P || !P.nome) return Promise.resolve(null);
      var id = o.id != null ? String(o.id).slice(0, 60) : "", F = fatte();
      if (id && F[gioco + "|" + id]) return Promise.resolve(F[gioco + "|" + id]);   // (la stessa partita due volte: niente punti doppi)
      if (!id) { var t = ultimaSenzaId[gioco] || 0; if (Date.now() - t < 120000) return Promise.resolve(null); ultimaSenzaId[gioco] = Date.now(); }
      if (cuore.bacheca) cuore.bacheca.chiudi(gioco);   // 🏛️ PRIMA di ripartire: la targa del mese chiuso (js/cuore/bacheca.js)
      var st = stato(gioco);
      if (id && st.u.indexOf(id) >= 0) return Promise.resolve(null);
      var posti = Math.max(2, +o.posti || 4), posto = o.uscito ? posti : Math.min(posti, Math.max(1, +o.posto || posti));
      var g0 = gradoDi(st.p), d = puntiPer(g0, posto, posti), np = Math.max(0, st.p + d), g1 = gradoDi(np), protetto = false, s;
      if (g1 < g0 && (g0 <= SCUDO_GRADI || st.s > 0)) { np = GRADI[g0].soglia; g1 = g0; protetto = true; }   // 🛡️ la protezione
      var tetto = osp && np >= TETTO_OSPITE; if (tetto) { np = TETTO_OSPITE; g1 = gradoDi(np); }   // 👤 (vedi sopra)
      s = g1 > g0 ? SCUDO_PARTITE : Math.max(0, st.s - 1);
      var nuovo = { m: st.m, p: np, n: st.n + 1, s: s, u: st.u.concat(id ? [id] : []).slice(-20), x: Math.max(st.x || 0, g1) };
      if (st.c && !osp) nuovo.c = st.c;   // 🔒 il mese chiuso: si riscrive uguale a ogni partita (se una scrittura non passa, ci pensa la prossima)
      var esito = { gioco: gioco, id: id, posto: posto, posti: posti, uscito: !!o.uscito, prima: { p: st.p, g: g0 }, dopo: { p: np, g: g1 },
        delta: np - st.p, su: g1 > g0, giu: g1 < g0, protetto: protetto, mese: st.m };
      if (tetto) esito.tetto = true;
      if (id) { F[gioco + "|" + id] = esito; var ks = Object.keys(F); if (ks.length > 30) ks.slice(0, ks.length - 30).forEach(function (k) { delete F[k]; }); scriviL(K_FATTE, F); }
      salva(gioco, nuovo);
      if (o.mostra !== false) setTimeout(function () { mostraEsito(esito); }, o.attesa != null ? +o.attesa : 2500);
      return Promise.resolve(esito);
    } catch (e) { return Promise.resolve(null); }
  }
  function salva(gioco, nuovo) {
    var N = window.SGNube, P = chi(); if (!N) return;
    if (P) { P.allenatori = P.allenatori || {}; P.allenatori[gioco] = nuovo; }   // (subito nel profilo che ho in mano)
    try { if (N.salvaAllenatori) N.salvaAllenatori(gioco, nuovo); } catch (e) {}
    if (profilo()) scriviPunti(gioco, nuovo);   // (👤 l'ospite: solo sul telefono)
  }
  function scriviPunti(gioco, nuovo) {
    var N = window.SGNube;
    var campi = {}; campi["al_" + gioco] = numMese(nuovo.m) * 100000 + Math.min(99999, nuovo.p); campi["alx_" + gioco] = { m: numMese(nuovo.m), n: nuovo.n };
    if (nuovo.c) { var kc = gioco + "_" + numMese(nuovo.c.m); campi["alm_" + kc] = Math.min(99999, nuovo.c.p); campi["aln_" + kc] = nuovo.c.n; }   // 🔒 la copia del mese chiuso
    campi.al_t = { __ora: 1 };   // l'ora del server: la regola di Firebase contro chi bara la vuole a ogni cambio di punti (docs/giochi/astafanta-classifica.md)
    try {
      if (N.scriviScheda) N.scriviScheda(campi).then(function () { scriviL(K_RIFIUTO, 0); if (leggiL(K_ENTRA, 0)) scriviL(K_ENTRA, 0); }, function (e) {
        if (e && /permission/i.test(String(e.code || e.message || ""))) scriviL(K_RIFIUTO, Date.now());   // Firebase l'ha rifiutata: lo vede IL PAPPONE nella pagina
      });
    } catch (e) {}
    cacheMese = {};
  }

  // 👤 quello che l'ospite porta nel profilo che nasce (lo chiede js/nube.js): i punti del mese di adesso; se il mese è cambiato si riparte due
  // gradini più giù come tutti e il mese chiuso NON si porta (il podio di un mese chiuso non cambia più). null = niente da portare
  function perProfilo(a) {
    var q = null;
    Object.keys(GIOCHI).forEach(function (g) {
      if (!a || !a[g] || !a[g].m) return;
      var st = statoDa(a[g]); delete st.c; st.p = Math.min(TETTO_OSPITE, st.p); st.x = Math.min(st.x, gradoDi(TETTO_OSPITE));
      if (st.n || st.p) { q = q || {}; q[g] = st; }
    });
    return q;
  }
  // e subito in classifica, davanti a tutti: la prima scrittura dei punti nella scheda pubblica. Se non passa (rete) ci riprova la prossima
  // apertura dell'app, o la prossima partita
  var K_ENTRA = "sg-allenatori-entra";
  function entra() {
    if (!profilo()) return;
    if (cuore.bacheca) Object.keys(GIOCHI).forEach(cuore.bacheca.pubblica);   // 🏛️ le targhe fatte da ospite
    Object.keys(GIOCHI).forEach(function (g) { var st = stato(g); if (st.n) { scriviL(K_ENTRA, 1); scriviPunti(g, st); } });
  }
  function riprovaEntra(volte) { if (!leggiL(K_ENTRA, 0)) return; if (profilo()) entra(); else if (volte < 6) setTimeout(function () { riprovaEntra(volte + 1); }, 10000); }
  setTimeout(function () { riprovaEntra(0); }, 9000);

  // ---- leggere la classifica ----
  // una scheda letta → { uid, nome, gettone…, p, g, io } (null se il numero non è credibile)
  function riga(x, gioco, M) {
    var v = +x["al_" + gioco], m = Math.floor(v / 100000), p = v - m * 100000, info = x["alx_" + gioco] || {};
    if (m !== numMese(M) || !(p >= 0)) return null;
    var n = +info.n || 0, gi = partiRoma(ora()).day;
    if (+info.m !== m || n < 1 || p > GRADI[Math.max(0, GRADI.length - 1 - GIU_MESE)].soglia + MAX_PUNTI * n || n > MAX_PARTITE_GIORNO * gi + 5) return null;
    var P = profilo(), io = !!(P && (x.uid === (window.SGNube && SGNube.utente && SGNube.utente() || {}).uid || x.nome === P.nome));
    return { uid: x.uid, nome: x.nome, gettone: x.gettone || null, omino: x.omino || null, emoji: x.emoji, p: p, g: gradoDi(p), n: n, io: io, t: x["alt_" + gioco] };
  }
  function valido(gioco, M) { return function (x) { return !!riga(x, gioco, M); }; }
  function limiti(M) { var b = numMese(M) * 100000; return { min: b, max: b + 99999 }; }
  var cacheMese = {};
  // la classifica del mese: Promise → { righe: [...], mio: riga o null, pos: il mio posto (o null), oltre: true se sono oltre N_SOPRA }
  function classifica(gioco, M) {
    gioco = gioco || "astafanta"; M = M || meseDi(ora());
    var N = window.SGNube, k = gioco + "|" + M, c = cacheMese[k];
    if (c && Date.now() - c.t < TIENI_MS) return Promise.resolve(componi(c.r, gioco, M));
    if (!N || !N.classificaCampo) return Promise.reject(new Error("offline"));
    var L = limiti(M), campo = "al_" + gioco, PG = cuore.personaggi;
    var nomi = PG && gioco === "astafanta" ? Promise.race([PG.aggiornaPresi(), new Promise(function (ok) { setTimeout(ok, 2500); })]) : null;   // (i nomi già di una persona: al massimo 2,5 s)
    var letta = N.classificaCampo(campo, N_CLASSIFICA, { min: L.min, max: L.max, valido: valido(gioco, M) }).then(function (l) {
      var righe = l.map(function (x) { return riga(x, gioco, M); }).filter(Boolean), mia = null, pos = null;
      righe.forEach(function (r, i) { if (r.io && !mia) { mia = r; pos = i + 1; } });
      var st = stato(gioco);
      if (!mia && !st.n) return { righe: righe, mio: null, pos: null, oltre: false };
      // (27 dic 2026) chi sta subito sotto di me: due persone bastano (N_INTORNO)
      var sotto = N.classificaCampo(campo, N_INTORNO + 1, { min: L.min, max: numMese(M) * 100000 + (mia ? mia.p : st.p), pagine: 1, valido: valido(gioco, M) }).then(function (s) { return s.map(function (x) { return riga(x, gioco, M); }).filter(Boolean); }, function () { return []; });
      if (mia) return sotto.then(function (s) { return { righe: righe, mio: mia, pos: pos, oltre: false, sotto: s }; });
      // sono più giù dei primi: quanti ho davanti (al massimo N_SOPRA letture)
      var mioN = numMese(M) * 100000 + st.p, P = profilo();
      mia = { nome: P ? P.nome : "Tu", gettone: P && P.gettone, omino: P && P.omino, p: st.p, g: gradoDi(st.p), n: st.n, io: true };
      return N.classificaCampo(campo, N_SOPRA, { sopra: mioN, max: L.max, pagine: 1, valido: valido(gioco, M) }).then(function (s) {
        var oltre = s.length >= N_SOPRA; return sotto.then(function (d) { return { righe: righe, mio: mia, pos: oltre ? null : s.length + 1, oltre: oltre, sopra: s.map(function (x) { return riga(x, gioco, M); }).filter(Boolean), sotto: d }; });
      }, function () { return { righe: righe, mio: mia, pos: null, oltre: false }; });
    }).then(function (r) { cacheMese[k] = { t: Date.now(), r: r }; segnaDecimo(gioco, M, r); return r; });
    return Promise.all([letta, nomi]).then(function (x) { return componi(x[0], gioco, M); });
  }
  // 👥 (27 dic 2026) la classifica che si vede: le persone lette (r) più i personaggi di «Trova la partita» (js/cuore/personaggi.js), in ordine
  // di punti → { righe: i primi dieci, mio, pos, oltre, intorno: [{ r, pos }] = la mia riga con chi mi sta intorno, se sono fuori dai dieci }
  function componi(r, gioco, M) {
    var visti = {}, veri = [];
    [r.righe, r.sopra, r.mio ? [r.mio] : [], r.sotto].forEach(function (l) { (l || []).forEach(function (x) { var k = x.io ? "io" : x.uid || x.nome; if (!visti[k]) { visti[k] = 1; veri.push(x); } }); });
    var PG = cuore.personaggi, pg = PG && gioco === "astafanta" && M === meseDi(ora()) ? PG.inClassifica(veri) : [];
    var tutti = veri.concat(pg).map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return b.x.p - a.x.p || (b.x.io ? 1 : 0) - (a.x.io ? 1 : 0) || a.i - b.i; }).map(function (y) { return y.x; });
    var out = { righe: tutti.slice(0, N_CLASSIFICA), mio: r.mio, pos: null, oltre: r.oltre, intorno: [] }, io = tutti.map(function (x) { return !!x.io; }).indexOf(true);
    if (!r.mio) return out;
    if (r.oltre || (r.pos == null && io >= N_CLASSIFICA)) { out.intorno = [{ r: r.mio, pos: null }]; return out; }   // (oltre 150 persone davanti, o la conta non è arrivata)
    out.pos = io + 1;
    if (io >= N_CLASSIFICA) for (var i = Math.max(N_CLASSIFICA, io - N_INTORNO); i <= Math.min(tutti.length - 1, io + N_INTORNO); i++) out.intorno.push({ r: tutti[i], pos: i + 1 });
    return out;
  }
  // i punti del decimo di questo mese (un numero), o null se in classifica ci sono meno di dieci persone o il dato non c'è ancora.
  // Non aspetta mai: dà quello che c'è in memoria (anche dal giro di prima dell'app) e, se è vecchio, lo rinfresca dietro le quinte.
  var K_DECIMO = "sg-allenatori-decimo", decimoMem = null, decimoProva = {};
  function memDecimo() { if (!decimoMem) { var d = leggiL(K_DECIMO, null); decimoMem = d && typeof d === "object" && !Array.isArray(d) ? d : {}; } return decimoMem; }
  function segnaDecimo(gioco, M, r) {
    if (!r || M !== meseDi(ora())) return;
    var D = memDecimo(); D[gioco] = { m: M, v: r.righe.length >= 10 ? r.righe[9].p : null, t: Date.now() }; scriviL(K_DECIMO, D);
  }
  // (20 dic 2026, prima del video) per il decimo bastano i primi dieci: niente conta di chi ho davanti (fino a 150 letture
  // ogni 10 minuti a chi gioca alla Mini Asta). La lettura è la stessa della classifica (stessa memoria di un minuto in SGNube).
  function primiDieci(gioco, M) {
    var N = window.SGNube, k = gioco + "|" + M, c = cacheMese[k];
    if (c && Date.now() - c.t < TIENI_MS) { segnaDecimo(gioco, M, c.r); return Promise.resolve(c.r); }
    if (!N || !N.classificaCampo) return Promise.reject(new Error("offline"));
    var L = limiti(M);
    return N.classificaCampo("al_" + gioco, N_CLASSIFICA, { min: L.min, max: L.max, valido: valido(gioco, M) }).then(function (l) {
      var r = { righe: l.map(function (x) { return riga(x, gioco, M); }).filter(Boolean) };
      segnaDecimo(gioco, M, r); return r;
    });
  }
  function decimo(gioco) {
    gioco = gioco || "astafanta";
    try {
      var M = meseDi(ora()), d = memDecimo()[gioco], vale = d && d.m === M;
      if ((!vale || Date.now() - d.t > DECIMO_MS) && GIOCHI[gioco] && profilo() && !(Date.now() - (decimoProva[gioco] || 0) < 60000)) {
        decimoProva[gioco] = Date.now();   // (al massimo un tentativo al minuto, anche se non c'è internet)
        setTimeout(function () { try { primiDieci(gioco, M).catch(function () {}); } catch (e) {} }, 0);
      }
      return vale && typeof d.v === "number" ? d.v : null;
    } catch (e) { return null; }
  }
  // l'albo d'oro: i primi 3 dei mesi chiusi (dal più recente), tenuti sul telefono (un mese chiuso non cambia più).
  // 🔒 (22 dic 2026) si leggono in due posti: il campo di sempre (chi dopo quel mese non ha più giocato) e la copia del mese chiuso (chi ha
  // rigiocato, e il campo di sempre l'ha coperto). Il primo giorno del mese nuovo il podio non si tiene ancora: può arrivare un'ultima scrittura.
  var K_ALBO = "sg-allenatori-albo2";
  function albo(gioco) {
    gioco = gioco || "astafanta";
    var G = GIOCHI[gioco], M = meseDi(ora()), mesi = [], N = window.SGNube;
    for (var i = 1; i <= MESI_ALBO; i++) { var m = mesePrima(M, i); if (mesiTra(G.da, m) < 0) break; mesi.push(m); }
    var A = leggiL(K_ALBO, null); if (!A || typeof A !== "object") A = {};
    return Promise.all(mesi.map(function (m) {
      var k = gioco + "|" + m;
      if (A[k]) return Promise.resolve({ m: m, righe: A[k] });
      if (!N || !N.classificaCampo) return Promise.resolve({ m: m, righe: null });
      var L = limiti(m);
      function leggi(campo, min, max, fa) {
        return N.classificaCampo(campo, N_ALBO, { min: min, max: max, pagine: 2, valido: function (x) { return !!fa(x, gioco, m); } }).then(function (l) { return l.map(function (x) { return fa(x, gioco, m); }).filter(Boolean); });
      }
      return Promise.all([ leggi("al_" + gioco, L.min, L.max, rigaPassata), leggi("alm_" + gioco + "_" + numMese(m), 0, 99999, rigaCopia) ]).then(function (d) {
        var r = d[0].concat(d[1]).sort(function (a, b) { return b.p - a.p || (a.uid < b.uid ? 1 : -1); }).slice(0, N_ALBO);   // (a pari punti l'ordine di Firestore: lo stesso su tutti i telefoni)
        if (mesiTra(m, M) > 1 || partiRoma(ora()).day > 1) { A[k] = r; scriviL(K_ALBO, A); }
        return { m: m, righe: r };
      }).catch(function () { return { m: m, righe: null }; });
    }));
  }
  function rigaPassata(x, gioco, m) {
    var v = +x["al_" + gioco], mm = Math.floor(v / 100000), info = x["alx_" + gioco] || {};
    return mm === numMese(m) && +info.m === mm ? rigaMese(x, v - mm * 100000, +info.n || 0) : null;
  }
  // la copia del mese chiuso: vale solo se il campo di sempre non è più di quel mese (se lo è, conta quello, che Firebase protegge)
  function rigaCopia(x, gioco, m) {
    var k = gioco + "_" + numMese(m);
    return Math.floor(+x["al_" + gioco] / 100000) > numMese(m) ? rigaMese(x, +x["alm_" + k], +x["aln_" + k] || 0) : null;
  }
  function rigaMese(x, p, n) {   // (null = un numero impossibile)
    if (!(p >= 0) || n < 1 || p > GRADI[GRADI.length - 1 - GIU_MESE].soglia + MAX_PUNTI * n || n > MAX_PARTITE_GIORNO * 31) return null;
    return { uid: x.uid || "", nome: x.nome, gettone: x.gettone || null, emoji: x.emoji, p: p, g: gradoDi(p), t: x.alt_astafanta };
  }

  // =========================================================
  //  COME SI VEDE
  // =========================================================
  // lo stemma del gradino: lo scudetto col CSS (colore del gradino, sigla), o la foto di Gemini se STEMMI_FOTO
  function stemma(n, cls) {
    var E = etichetta(n), s = el("span", { class: "al-stemma al-g" + E.n + (cls ? " " + cls : ""), "aria-hidden": "true" }, [ el("b", { text: E.sigla }) ]);
    if (STEMMI_FOTO) { var i = el("img", { src: "carte/allenatori/stemma-" + E.n + ".webp", alt: "" }); i.onerror = function () { i.remove(); s.classList.remove("foto"); }; s.appendChild(i); s.classList.add("foto"); }
    return s;
  }
  function faccina(x) {   // (come la classifica dei trofei: il gettone, o l'avatar, o l'emoji)
    var o = x.omino || x.gettone;
    return el("span", { class: "al-fac", html: o && window.SGOmino ? SGOmino.svg(o, { busto: true }) : "<span class='am-emo'>" + cuore.testoSicuro(cuore.emojiSicura((x.gettone && x.gettone.e) || x.emoji)) + "</span>" });
  }
  // il riquadro grande del mio grado (nella pagina Classifica)
  function riquadroMio(gioco) {
    var m = mio(gioco), E = etichetta(m.g);
    var barra = el("div", { class: "al-barra" }, [ el("i", { style: "transform:scaleX(" + m.perc.toFixed(3) + ")" }) ]);
    return el("div", { class: "al-mio al-g" + m.g }, [
      stemma(m.g, "grande"),
      el("div", { class: "al-mio-t" }, [
        el("small", { text: "Sei un allenatore di" }),
        el("b", { class: "al-mio-nome", text: E.nome }),
        el("span", { class: "al-mio-punti", text: cifre(m.p) + " punti" + (m.n ? " · " + cifre(m.n) + (m.n === 1 ? " partita" : " partite") : "") }),
        barra,
        el("span", { class: "al-mio-manca", text: m.prossimo ? mancano(m.manca, "Ti") + articolo(m.prossimo) : "Sei in cima: ogni punto vale per il primo posto del mese" })
      ])
    ]);
  }
  function mancano(n, ti) { return n === 1 ? ti + " manca 1 punto per " : ti + " mancano " + cifre(n) + " punti per "; }
  function articolo(nome) { return articolo0(nome).replace(/ /g, " "); }   // (niente «Serie» a fine riga e «D» sotto)
  function articolo0(nome) { return /^Serie/.test(nome) ? "la " + nome : /^Champions/.test(nome) ? "la Champions" : /^(Promozione|Eccellenza|Seconda|Prima|Terza)/.test(nome) ? (/^(Eccellenza)/.test(nome) ? "l'" + nome : "la " + nome) : nome; }
  // i dieci gradini in fila (dove sono io)
  function scala(g) {
    var r = el("div", { class: "al-scala", "aria-hidden": "true" });
    GRADI.forEach(function (G, i) { r.appendChild(el("i", { class: "al-g" + i + (i < g ? " fatto" : i === g ? " qui" : "") })); });
    return r;
  }
  function rigaClassifica(r, pos) {
    var med = pos === 1 ? "🥇" : pos === 2 ? "🥈" : pos === 3 ? "🥉" : pos ? pos + "°" : "–", nome = el("b", { text: r.io ? r.nome + " (tu)" : r.nome }), sg = r.pg && cuore.personaggi.segno();
    if (sg) nome.appendChild(sg);   // (il segno accanto ai personaggi: solo IL PAPPONE)
    // 🏛️ toccando la riga si apre la sua bacheca (js/cuore/bacheca.js)
    var B = cuore.bacheca, apre = B && B.vista() ? function () {
      B.scheda({ uid: r.io || r.pg ? null : r.uid || "-", nome: r.nome, gettone: r.gettone, omino: r.omino, emoji: r.emoji, g: r.adesso === false ? null : r.g, p: r.p, targhe: r.io ? B.mie("astafanta") : r.pg ? cuore.personaggi.targhe(r.k) : B.leggi(r.t, "astafanta") });
    } : null;
    return el(apre ? "button" : "div", Object.assign(apre ? { type: "button", onclick: apre } : {}, { class: "al-riga" + (r.io ? " io" : "") + (pos && pos <= 3 ? " podio p" + pos : "") }), [
      el("span", { class: "al-pos" + (pos >= 100 ? " c3" : pos >= 10 ? " c2" : ""), text: med }),
      faccina(r),
      el("span", { class: "al-nome" }, [ nome, el("small", {}, [ stemma(r.g, "mini"), el("span", { text: GRADI[r.g].nome }) ]) ]),
      el("span", { class: "al-punti", text: cifre(r.p) })
    ]);
  }

  // la sezione «⚽ Allenatori» della Classifica (22 dic 2026: la pagina a sezioni sta in js/cuore/classifica.js, SEZIONI). Il mio riquadro e
  // i gradini, poi le scelte piccole: 📅 il mese · ♾️ di sempre (i primi tre di ogni mese chiuso, l'ex «Albo d'oro») · 🪜 i gradini.
  // Cambiando scelta si rifà solo la lista, e quella di prima resta finché non è pronta la nuova (niente lampeggio).
  // 👤 (27 dic 2026) l'ospite che ha giocato vede i suoi punti, il suo gradino e la sua riga, che vede solo lui. Il posto NO: con le regole di
  // Firebase di oggi chi non ha fatto l'accesso non può leggere le schede degli altri (docs/giochi/astafanta-classifica.md)
  function puntiOspite(gioco) { var o = ospite(), st = o && stato(gioco || "astafanta"); return st && st.n ? { p: st.p, n: st.n, g: gradoDi(st.p), nome: o.nome } : null; }
  function sezioneOspite(c, gioco, salva) {
    var mia = puntiOspite(gioco);
    if (mia) {
      c.appendChild(riquadroMio(gioco)); c.appendChild(scala(mia.g));
      var r = rigaClassifica({ io: true, nome: mia.nome, gettone: cuore.mioGettone ? cuore.mioGettone() : null, p: mia.p, g: mia.g }, null);
      c.appendChild(el("div", { class: "al-lista al-osp" }, [ r ]));
      c.appendChild(el("p", { class: "modulo-nota al-nota al-osp-nota", text: "Solo tu ti vedi. Col profilo entri in classifica" + (mia.p > 1 ? " coi tuoi " + cifre(mia.p) + " punti." : ".") }));
      if (salva) c.appendChild(el("button", { class: "btn btn-primario cl-salva", text: "Salva e fatti vedere da tutti", onclick: salva }));
      c.appendChild(spiegaGradini(mia.g));
      return;
    }
    c.appendChild(el("div", { class: "al-mio vuoto" }, [ stemma(0, "grande"), el("div", { class: "al-mio-t" }, [ el("b", { class: "al-mio-nome", text: "Scala i dieci gradini" }), el("span", { class: "al-mio-manca", text: "Dalla Terza Categoria alla Champions: per entrare in classifica serve il profilo." }) ]) ]));
  }
  function sezione(c, gioco, qui) {
    var M = meseDi(ora()), m = mio(gioco), giro = 0;
    c.appendChild(riquadroMio(gioco));
    var rif = +leggiL(K_RIFIUTO, 0) || 0;   // (solo IL PAPPONE: per controllare la regola di Firebase dopo una partita vera)
    if (rif && eIlPadrone()) c.appendChild(el("p", { class: "al-rifiuto", text: "⚠️ Firebase ha rifiutato i punti della tua ultima partita (" + new Date(rif).toLocaleString("it-IT", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) + "): nella classifica di tutti sei rimasto ai punti di prima." }));
    c.appendChild(scala(m.g));
    var corpo = el("div", { class: "al-corpo" });
    c.appendChild(cuore.scelteClassifica([["mese", "📅 " + cap(nomeMese(M))], ["sempre", "♾️ Di sempre"], ["gradini", "🪜 I gradini"]], "mese", apri));
    var scelta = "mese", cmd = gioco === "astafanta" && cuore.personaggi ? cuore.personaggi.comando(function () { apri(scelta); }) : null; if (cmd) c.appendChild(cmd);   // (solo IL PAPPONE)
    c.appendChild(corpo);
    function nota(t, cls) { return el("p", { class: cls || "modulo-nota al-nota", text: t }); }
    function apri(voce) {
      var mioGiro = ++giro; scelta = voce; if (cmd) cmd.hidden = voce !== "mese";
      function metti(l) { if (!qui() || mioGiro !== giro) return false; svuota(corpo); corpo.classList.remove("cl-carica"); l.forEach(function (n) { corpo.appendChild(n); }); return true; }
      if (voce === "gradini") { metti([ spiegaGradini(m.g) ]); return; }
      if (corpo.firstChild) corpo.classList.add("cl-carica"); else corpo.appendChild(nota("Carico la classifica…"));
      if (voce === "sempre") {
        albo(gioco).then(function (l) {
          var pieni = l.filter(function (x) { return x.righe && x.righe.length; });
          if (!pieni.length) return metti([ nota("Qui restano per sempre i primi tre di ogni mese, coi loro punti: si comincia alla fine di " + nomeMese(M) + ".", "al-vuota") ]);
          metti(pieni.map(function (x) {
            return el("div", { class: "al-albo" }, [ el("b", { class: "al-albo-t", text: cap(nomeMese(x.m)) + " " + x.m.slice(0, 4) }) ].concat(x.righe.map(function (r, i) { r.adesso = false; return rigaClassifica(r, i + 1); })));
          }));
        });
        return;
      }
      var gf = giorniAllaFine(), fine = nota("⏳ Il mese finisce tra " + gf + (gf === 1 ? " giorno" : " giorni") + ": poi si riparte due gradini più giù e i primi tre restano in «Di sempre».", "al-fine");
      classifica(gioco, M).then(function (r) {
        if (!r.righe.length && !r.mio) { metti([ el("p", { class: "al-vuota" }, [ "Nessuno in classifica questo mese: la prima partita online ti mette in cima." ]), fine ]); return; }
        var lista = el("div", { class: "al-lista" });   // la lista per tutti, niente podio (il proprietario, 19 dic)
        r.righe.forEach(function (x, i) { lista.appendChild(rigaClassifica(x, i + 1)); });   // solo i primi dieci (19 dic)
        r.intorno.forEach(function (y, i) {   // e sotto, staccata, la mia riga con chi mi sta intorno (27 dic: due sopra e due sotto)
          if (!i && y.pos !== r.righe.length + 1) lista.appendChild(el("div", { class: "al-salto", text: "⋯" }));
          var n = rigaClassifica(y.r, y.pos); if (r.oltre) n.querySelector(".al-pos").textContent = N_SOPRA + "+"; lista.appendChild(n);
        });
        metti([ lista, fine ]);
        var mp = c.querySelector(".al-mio-punti");   // il mio posto anche nel riquadro grande (senza scorrere fino in fondo)
        if (mp && r.mio) mp.textContent = cifre(r.mio.p) + " punti · " + (r.pos ? r.pos + "° del mese" : r.oltre ? "oltre il " + N_SOPRA + "° posto" : cifre(r.mio.n) + " partite");
      }, function () { metti([ nota("Serve internet per vedere la classifica: riprova tra un attimo.") ]); });
    }
    apri("mese");
  }
  // la Classifica aperta su questa sezione (la riga in «Come giocate?»)
  function pagina() { cuore.schermataClassifica("allenatori"); }
  function cap(t) { t = String(t || ""); return t.charAt(0).toUpperCase() + t.slice(1); }
  function svuota(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function apriGioco(gioco) {
    var g = (cuore.giochi || []).filter(function (x) { return x.id === gioco; })[0];
    if (g && cuore.apriGioco) return cuore.apriGioco(g);
    if (cuore.schermataHome) cuore.schermataHome();
  }
  function spiegaGradini(gMio) {
    var box = el("div", { class: "al-gradini" });
    box.appendChild(el("p", { class: "al-spiega" }, [ emoFx("🔎"), " Vale ogni partita online, ognuno dal suo telefono: con «Trova la partita» o con gli amici, gli stessi punti. In 4:" ]));
    var t = el("div", { class: "al-tab-punti" }, [ el("span", { class: "h", text: "" }), el("span", { class: "h", text: "1°" }), el("span", { class: "h", text: "2°" }), el("span", { class: "h", text: "3°" }), el("span", { class: "h", text: "4°" }) ]);
    FASCE.forEach(function (F, i) {
      var da = i ? FASCE[i - 1].fino + 1 : 0;
      t.appendChild(el("span", { class: "f", text: (GRADI[da].nome.replace(" Categoria", "") + " → " + GRADI[F.fino].nome.replace(" Categoria", "")).replace(/Serie /g, "Serie\u00a0") }));
      F.p.forEach(function (x) { t.appendChild(el("span", { class: "n" + (x < 0 ? " meno" : x === 0 ? " zero" : ""), text: (x > 0 ? "+" : "") + x })); });
    });
    box.appendChild(t);
    box.appendChild(el("p", { class: "al-spiega", text: "👥 Più sali, meno prendi e più rischi. Se siete in meno o in più, il primo e l'ultimo prendono gli stessi punti e in mezzo si scala: perde punti solo l'ultimo." }));
    var l = el("div", { class: "al-gradi-lista" });
    GRADI.slice().reverse().forEach(function (G, j) {
      var i = GRADI.length - 1 - j;
      l.appendChild(el("div", { class: "al-gradi-riga" + (i === gMio ? " qui" : "") }, [ stemma(i, "mini"), el("b", { text: G.nome }), el("span", { text: cifre(G.soglia) + " punti" }) ]));
    });
    box.appendChild(l);
    box.appendChild(el("p", { class: "al-spiega", text: "🛡️ Fino alla Prima Categoria il gradino raggiunto non si perde; dopo ogni promozione hai 3 partite senza scendere. Chi esce a metà conta come ultimo. Ogni mese si riparte due gradini più giù." }));
    return box;
  }

  // la riga dentro «Come giocate?» (cuore.schermataModo): il mio grado e quanto manca
  function rigaModo(g) {
    if (!g || !GIOCHI[g.id] || !visibile() || !(profilo() || puntiOspite(g.id))) return null;
    var m = mio(g.id);
    return el("button", { class: "al-riga-modo al-g" + m.g, onclick: function () { pagina(null, g.id); } }, [
      stemma(m.g, "mini"),
      el("span", { class: "t" }, [ el("b", { text: "Allenatore di " + m.nome }), el("small", { text: m.prossimo ? mancano(m.manca, "ti") + articolo(m.prossimo) : cifre(m.p) + " punti: sei in cima" }) ]),
      el("span", { class: "va", text: "›" })
    ]);
  }
  // il grado da mandare nel «join» (rete.js): solo per chi ha il profilo, solo nei giochi della classifica
  function perJoin(gioco) { if (!GIOCHI[gioco] || !visibile() || !profilo()) return null; return mio(gioco).g; }
  // la scritta sotto il nome in saletta (saletta.js): null se non si mostra
  function sottoNome(n) { if (n == null || !visibile() || !(n >= 0)) return null; var E = etichetta(n); return el("small", { class: "sl-grado al-g" + E.n }, [ stemma(E.n, "mini"), el("span", { text: E.corto }) ]); }

  // ---- lo svelamento a fine partita: i punti presi o persi; salire o scendere di gradino in grande, con un po' di suspense ----
  function mostraEsito(es, subito) {
    if (!es || !es.prima || document.querySelector(".al-esito")) return;
    // (24 dic 2026) se c'è un avviso in vista (livello, figurine) copriva questa schermata: si aspetta che se ne vada, e i prossimi restano in fila
    if (subito !== true && document.querySelector(".avviso-trofeo")) {
      var da = Date.now(); cuore.esitoInArrivo = true;
      (function aspetta() { if (document.querySelector(".avviso-trofeo") && Date.now() - da < 5000) { setTimeout(aspetta, 120); return; } cuore.esitoInArrivo = false; mostraEsito(es, true); })();
      return;
    }
    var vibra = function (x) { try { if (navigator.vibrate) navigator.vibrate(x); } catch (e) {} };
    var G0 = GRADI[es.prima.g], N0 = GRADI[es.prima.g + 1], p0 = es.prima.p, p1 = es.dopo.p;
    function perc(p, g) { var a = GRADI[g].soglia, b = GRADI[g + 1] ? GRADI[g + 1].soglia : a + 400; return Math.max(0, Math.min(1, (p - a) / (b - a))); }
    var barraI = el("i"), barra = el("div", { class: "al-barra" }, [ barraI ]);
    barraI.style.transform = "scaleX(" + perc(p0, es.prima.g).toFixed(3) + ")";
    var numero = el("b", { class: "al-es-delta", text: "…" }), nomeG = el("b", { class: "al-es-nome", text: G0.nome });
    var st = stemma(es.prima.g, "grande"), testa = el("div", { class: "al-es-testa", text: es.uscito ? "Sei uscito a metà: conta come ultimo" : "🏆 Classifica allenatori · " + es.posto + "° posto" });
    var sotto = el("div", { class: "al-es-sotto", text: cifre(p0) + " punti" });
    var annuncio = el("div", { class: "al-es-annuncio" });
    // ✋ (21 dic 2026, il proprietario: «clicco esci, per mezzo secondo… appare la schermata dei punti… ma poi sparisce subito e mi riporta
    // l'altra volta alla schermata del podio… ti deve rimanere quella schermata e si deve vedere il punteggio che avanza») la schermata arriva
    // da sola sul podio, spesso proprio mentre il dito va su «🏠 Esci»: quel tocco finiva sul velo scuro e la chiudeva. Ora la chiude SOLO
    // chi gioca: «Avanti» (o «indietro» del telefono, che tocca il velo: i suoi tocchi non sono del dito), mai il velo toccato col dito, e
    // nei primi istanti (i punti che si sommano, e il cambio di gradino) nessun tocco la chiude
    var nata = Date.now(), FERMA_MS = es.su || es.giu ? 2700 : 1500;
    var chiudi = el("button", { class: "btn btn-fantasma al-es-chiudi", type: "button", text: "Avanti", onclick: function () { via(); } });
    var box = el("div", { class: "al-es-box al-g" + es.prima.g, role: "dialog", "aria-live": "polite" }, [ testa, st, nomeG, numero, barra, sotto, annuncio, chiudi ]);
    var fondo = el("div", { class: "al-esito" }, [ box ]);
    fondo.addEventListener("click", function (e) { if (e.target === fondo && !e.isTrusted) via(); });
    document.body.appendChild(fondo);
    requestAnimationFrame(function () { fondo.classList.add("on"); });
    var tempi = [], andata = false;
    function poi(ms, f) { tempi.push(setTimeout(f, ms)); }
    function via() {
      if (andata || Date.now() - nata < FERMA_MS) return;
      andata = true; tempi.forEach(clearTimeout); fondo.classList.remove("on");
      setTimeout(function () { if (fondo.parentNode) fondo.parentNode.removeChild(fondo); if (cuore.prossimoAvviso) try { cuore.prossimoAvviso(); } catch (e) {} }, 300);   // (gli avvisi tenuti in fila: ora)
    }
    // 1) i punti che arrivano (sempre lo stesso ritmo, qualunque sia l'esito)
    poi(500, function () {
      var d = es.delta, t0 = performance.now(), dur = 900;
      numero.classList.add(d > 0 ? "piu" : d < 0 ? "meno" : "zero");
      (function conta() {
        var k = Math.min(1, (performance.now() - t0) / dur), v = Math.round(d * k);
        numero.textContent = (v > 0 ? "+" : v < 0 ? "−" : "") + cifre(Math.abs(v)) + " punti";
        sotto.textContent = cifre(Math.max(0, p0 + Math.round((p1 - p0) * k))) + " punti";
        if (k < 1) requestAnimationFrame(conta); else if (d) vibra(d > 0 ? 15 : [10, 40, 10]);
      })();
      // la barra va verso la nuova posizione; se si cambia gradino si ferma al bordo e… (suspense)
      barraI.style.transition = "transform .9s cubic-bezier(.3,.7,.3,1)";
      if (es.su) barraI.style.transform = "scaleX(1)";
      else if (es.giu) barraI.style.transform = "scaleX(0)";
      else barraI.style.transform = "scaleX(" + perc(p1, es.dopo.g).toFixed(3) + ")";
    });
    // 2) il momento: promosso, retrocesso, salvato dalla protezione, o la riga di quanto manca
    poi(1900, function () {
      if (es.su || es.giu) {
        box.classList.add("cambia");
        poi(650, function () {
          var nuovo = stemma(es.dopo.g, "grande"); st.parentNode.replaceChild(nuovo, st); st = nuovo;
          nomeG.textContent = GRADI[es.dopo.g].nome;
          box.classList.remove("cambia", "al-g" + es.prima.g); box.classList.add(es.su ? "salito" : "sceso", "al-g" + es.dopo.g);
          barraI.style.transition = "none"; barraI.style.transform = "scaleX(" + (es.su ? 0 : 1) + ")";
          requestAnimationFrame(function () { barraI.style.transition = "transform .7s ease-out"; barraI.style.transform = "scaleX(" + perc(p1, es.dopo.g).toFixed(3) + ")"; });
          annuncio.textContent = es.su ? "🎉 Promosso in " + GRADI[es.dopo.g].nome + "!" : "Retrocesso in " + GRADI[es.dopo.g].nome + ": si risale subito";
          vibra(es.su ? [20, 60, 20, 60, 40] : 30);
        });
      } else {
        var N = GRADI[es.dopo.g + 1];
        annuncio.textContent = es.tetto ? "Da ospite arrivi fin qui: col profilo sali ancora" : es.protetto ? "🛡️ Protetto: resti in " + GRADI[es.dopo.g].nome
          : N ? mancano(N.soglia - p1, "Ti") + articolo(N.nome) : "Sei in Champions: ogni punto vale per il primo posto";
      }
    });
  }

  // =========================================================
  //  AL CUORE
  // =========================================================
  cuore.allenatori = {
    perProfilo: perProfilo, entra: entra, puntiOspite: puntiOspite,   // 👤 l'ospite
    visibile: visibile, partita: partita, sospesa: sospesa, togliSospesa: togliSospesa, mostraEsito: mostraEsito, mio: mio, etichetta: etichetta, classifica: classifica, albo: albo, decimo: decimo,
    pagina: pagina, sezione: sezione, sezioneOspite: sezioneOspite, apriGioco: apriGioco, rigaModo: rigaModo, perJoin: perJoin, sottoNome: sottoNome, stemma: stemma, giochi: function () { return Object.keys(GIOCHI); },
    faccina: faccina,
    _: { MESI: MESI, ora: ora, partiRoma: partiRoma, mesePrima: mesePrima, rigaPassata: rigaPassata, rigaCopia: rigaCopia, GIU_MESE: GIU_MESE, MAX_PUNTI: MAX_PUNTI, MAX_PARTITE_GIORNO: MAX_PARTITE_GIORNO, GIOCHI: GIOCHI, GRADI: GRADI, FASCE: FASCE, giornoDi: giornoDi, gradoDi: gradoDi, puntiPer: puntiPer, stato: stato, meseDi: meseDi, numMese: numMese }
  };
  window.SGAllenatori = cuore.allenatori;
})();
