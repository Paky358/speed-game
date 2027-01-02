// Telefoni finti collegati tra loro (finto broker MQTT), per provare i giochi online in una pagina sola.
// Uso: servi la cartella (es. http://localhost:8973), apri una pagina del sito e incolla questo file nella console
// (o nello strumento javascript del browser, che accetta "await"): prendi la parte PRIMA della riga "===== ESEMPIO =====".
// Poi apri i telefoni con apriTel(nome, { hash, x }) e guidali con clicca(w, /testo/), aspetta(...), testo(w)...
// Profili finti, mai account veri.
//
// Ogni telefono è un iframe con TUTTO finto fin dal primo script della pagina (prima che parta l'app):
// - il broker: BR.retained (messaggi trattenuti), BR.log, BR.perNome[nome] = i suoi collegamenti;
//   il "testamento" (will) parte quando il telefono sparisce, ed è trattenuto se lo chiede il collegamento;
// - la memoria: ogni telefono ha il suo localStorage e il suo sessionStorage (BR.mem[nome]), che restano
//   quando la pagina si ricarica (ricarica) e il sessionStorage si svuota quando l'app si chiude (chiudiApp);
// - il profilo: SGNube finto, già fatto col nome del telefono (il profilo è obbligatorio: senza, l'app apre il benvenuto),
//   oppure { profilo: false } = telefono mai usato (si crea nel benvenuto: SGNube.crea / accedi finti, conti in BR.conti,
//   contoFinto(nome, password) ne prepara uno); w.__offline = true = la parte dei profili non si è caricata (niente rete);
//   il profilo resta nella memoria del telefono quando la pagina si ricarica (come la sessione di Firebase);
// - i fotogrammi delle animazioni arrivano anche con la finestra del browser nascosta (requestAnimationFrame a tempo)
//   e i suoni che non partono non lanciano errori.
// Cose che succedono ai telefoni veri:
//   spegni(nome) / riaccendi(nome)  = schermo bloccato, rete persa (il broker manda il testamento)
//   inciampa(nome, ms)              = la rete salta un attimo: errore + testamento, poi si ricollega da solo
//   ricarica(nome)                  = la pagina si ricarica (stessa scheda: stessa memoria)
//   chiudiApp(nome)                 = l'app si chiude e si riapre (memoria sì, sessionStorage no)
//   congela(nome) / scongela(nome)  = il telefono si ferma (tasca, schermo spento) ma il broker NON se n'è ancora accorto:
//                                     niente testamento, non manda e non riceve; spegni(nome) dopo = il broker se ne accorge
//   apriTel(nome, { orologio: ms }) = l'orologio del telefono è avanti (ms > 0) o indietro: Date.now() e new Date() della
//                                     sua pagina; spostaOrologio(nome, ms) lo cambia a telefono aperto (anche "il giorno dopo")
// Per contare e guardare: contaCollegamenti(nome) (collegamenti aperti da quel telefono, anche le sbirciate),
// BR.storia (ogni messaggio passato su un ".../<codice>/stato": { ms, da, r, topic, p }), BR.nube[uid].liste (le liste
// del profilo: due telefoni con lo stesso uid le vedono uguali), BR.amicizie (le richieste d'amicizia mandate).
// GLI UFFICI POSTALI (Passo 5, l'ufficio di riserva): c'è un broker finto per indirizzo (BR.indirizzi: 0 = HiveMQ, il primo;
// 1 = EMQX, la riserva). Il primo usa BR.clients, BR.retained e BR.storia come sempre (le prove vecchie non cambiano); gli
// altri stanno in BR.uffici[url] = { clients, retained, storia }. pulisci() del copione (BR.retained = {}) li azzera tutti.
//   giuBroker(n, si)      = l'ufficio n è giù (si = false: torna su). Chi era collegato lì cade (niente testamento: il broker
//                           è sparito), chi si collega aspetta; quando torna su, i collegamenti si rifanno da soli
//   lentoBroker(n, ms)    = l'ufficio n ci mette ms a collegare (anche i ricollegamenti); 0 = normale
//   statoStanza(cod, n)   = la foto trattenuta della stanza sull'ufficio n (senza n: il primo)
//   congela(nome, n) / scongela(nome, n) / contaCollegamenti(nome, n) / viviDi(nome, n) = solo l'ufficio n (senza n: tutti)
//   la riserva: di partenza accesa; BR.riserva = false (tutti i telefoni che si aprono) o apriTel(nome, { riserva: false })
//   la spengono (sg-riserva = "0" nella memoria del telefono: un ufficio solo, come prima)
document.open(); document.write('<!doctype html><body style="margin:0;background:#333;position:relative"></body>'); document.close();
window.BR = { clients: [], retained: {}, log: [], perNome: {}, mem: {}, tel: {}, conti: {}, ritardo: 4, nube: {}, amicizie: [], storia: [], congelati: {},
  indirizzi: ["wss://broker.hivemq.com:8884/mqtt", "wss://broker.emqx.io:8084/mqtt"], uffici: {}, giu: {}, lento: {}, riserva: true };
// gli uffici che non sono il primo si azzerano quando il copione azzera BR.retained (pulisci)
(function () {
  let r0 = BR.retained;
  Object.defineProperty(BR, "retained", { configurable: true, enumerable: true, get: () => r0, set: v => {
    r0 = v;
    Object.keys(BR.uffici || {}).forEach(u => (BR.uffici[u].clients || []).forEach(c => { c.morto = true; c.connected = false; }));
    BR.uffici = {}; BR.giu = {}; BR.lento = {};
  } });
})();
// il numero di un ufficio dal suo indirizzo (un indirizzo nuovo si aggiunge; nessun indirizzo = il primo)
window.numeroUfficio = url => { if (!url) return 0; let i = BR.indirizzi.indexOf(url); if (i < 0) { BR.indirizzi.push(url); i = BR.indirizzi.length - 1; } return i; };
// l'ufficio n (o di un indirizzo): { n, url, clients, retained, storia }
window.ufficio = function (x) {
  const n = typeof x === "number" ? x : numeroUfficio(x), url = BR.indirizzi[n];
  if (!n) return { n: 0, url, get clients() { return BR.clients; }, set clients(v) { BR.clients = v; }, get retained() { return BR.retained; },
    get storia() { return (BR.storia = BR.storia || []); } };
  BR.uffici = BR.uffici || {};
  return BR.uffici[url] = BR.uffici[url] || { n, url, clients: [], retained: {}, storia: [] };
};
const ufficioGiu = n => !!(BR.giu && BR.giu[n]);
// ogni messaggio sullo "stato" di una stanza (foto dell'host, testamenti) resta in BR.storia (per fotoSale del Passo 3);
// quelli degli altri uffici nella storia del loro ufficio (ufficio(1).storia)
window.segnaStoria = function (da, topic, payload, r, n) {
  if (!/\/stato$/.test(topic)) return;
  const s = n ? ufficio(n).storia : (BR.storia = BR.storia || []);
  s.push({ ms: Date.now(), da, r: !!r, topic, p: String(payload) });
  if (s.length > 1500) s.splice(0, 500);
};
// un profilo finto già fatto (per "Hai già un profilo? Entra" e "Bentornato"): contoFinto("Luca", "segreto1")
window.contoFinto = (nome, pwd, extra) => { const k = String(nome).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); BR.conti = BR.conti || {}; BR.conti[k] = { pwd: String(pwd), profilo: Object.assign({ uid: "finto-" + k, nome: String(nome).trim(), fiches: {}, omino: null, coins: 5000, level: 1, xp: 0 }, extra || {}) }; return BR.conti[k].profilo; };
// la finestra di conferma dell'app ("Uscire dalla partita?", "Chiudere la stanza per tutti?") risponde sì da sola,
// come window.confirm: il tasto rosso si accende dopo un attimo e qui viene toccato appena si può, su ogni telefono
if (!window.__autoConferma) window.__autoConferma = setInterval(() => {
  document.querySelectorAll("iframe").forEach(f => { try { const b = f.contentWindow.document.querySelector(".conferma-sfondo .btn-rosso:not([disabled])"); if (b) b.click(); } catch (e) {} });
}, 100);
// un telefono congelato (tutto, o solo su un ufficio: congela(nome, n))
const gelato = (nome, n) => { const g = BR.congelati && BR.congelati[nome]; return g === true || !!(g && g[n]); };
// 🔎 (19 dic 2026, la bacheca di «Trova la partita») le iscrizioni con + e # come nel broker vero: «a/b/+» prende «a/b/x»
window.combacia = function (sub, topic) {
  if (sub === topic) return true;
  if (sub.indexOf("+") < 0 && sub.indexOf("#") < 0) return false;
  const a = sub.split("/"), b = topic.split("/");
  for (let i = 0; i < a.length; i++) { if (a[i] === "#") return true; if (i >= b.length || (a[i] !== "+" && a[i] !== b[i])) return false; }
  return a.length === b.length;
};
window.iscritto = function (k, topic) { if (k.subs.has(topic)) return true; for (const s of k.subs) if (combacia(s, topic)) return true; return false; };
// url = l'ufficio a cui si collega (il finto mqtt.connect(url, o) lo passa; senza: il primo)
window.creaClient = function (nome, opts, url) {
  const n0 = numeroUfficio(url), U = () => ufficio(n0), segno = n0 ? " [u" + (n0 + 1) + "]" : "";
  const c = { nome, opts, url: BR.indirizzi[n0], u: n0, h: {}, subs: new Set(), connected: false, frozen: false, morto: false,
    on(ev, fn) { (this.h[ev] = this.h[ev] || []).push(fn); return this; },
    emit(ev, ...a) { (this.h[ev] || []).forEach(f => { try { f(...a); } catch (e) { BR.log.push("ERR " + nome + ": " + e.message); } }); },
    subscribe(topic, cb) {
      const lista = Array.isArray(topic) ? topic : [topic];
      lista.forEach(t => this.subs.add(t));
      setTimeout(() => { if (cb) cb(null, lista.map(t => ({ topic: t, qos: 0 }))); lista.forEach(t => { const R = U().retained; if (/[+#]/.test(t)) { Object.keys(R).forEach(k => { if (combacia(t, k)) this.deliver(k, R[k], true); }); return; } const r = R[t]; if (r != null) this.deliver(t, r, true); }); }, 5);
      return this;
    },
    unsubscribe(topic) { (Array.isArray(topic) ? topic : [topic]).forEach(t => this.subs.delete(t)); return this; },
    publish(topic, payload, o) {
      if (!this.connected || this.frozen) return this;
      const u = U();
      if (o && o.retain) { if (payload === "") delete u.retained[topic]; else u.retained[topic] = payload; }
      BR.log.push(nome + " → " + topic.split("/").slice(2).join("/") + " " + String(payload).slice(0, 80) + segno);
      if (BR.log.length > 400) BR.log.splice(0, 100);
      segnaStoria(nome, topic, payload, o && o.retain, n0);
      u.clients.forEach(k => { if (k.connected && !k.frozen && iscritto(k, topic)) k.deliver(topic, payload, false); });
      return this;
    },
    deliver(topic, payload, ret) { setTimeout(() => { if (this.connected && !this.frozen) this.emit("message", topic, { toString: () => payload }, { retain: ret }); }, BR.ritardo); },
    // uscita educata (come mqtt.end): niente testamento
    end() { if (!this.connected && this.morto) return this; this.connected = false; this.morto = true; const u = U(); u.clients = u.clients.filter(x => x !== this); setTimeout(() => { this.emit("close"); this.emit("end"); }, 1); return this; },
    // (si collega davvero: se l'ufficio è giù aspetta che torni)
    collegati() {
      if (this.morto) return;
      if (spento(nome)) { this.connected = false; this.frozen = true; const u0 = U(); u0.clients = u0.clients.filter(x => x !== this); return; }   // (telefono spento: niente rete)
      if (ufficioGiu(n0)) { this.connected = false; this.__giuBr = true; return; }
      delete this.__giuBr; this.frozen = false; this.connected = true; this.subs = new Set();
      const u = U(); if (!u.clients.includes(this)) u.clients.push(this);
      this.emit("connect");
    },
    reconnect() { if (this.morto || this.connected) return; this.collegati(); },
    testamento() {
      const w = this.opts && this.opts.will; if (!w) return;
      const u = U();
      if (w.retain) { if (w.payload === "") delete u.retained[w.topic]; else u.retained[w.topic] = w.payload; }
      BR.log.push(nome + " ✝ " + w.topic.split("/").slice(2).join("/") + " " + String(w.payload).slice(0, 60) + segno);
      segnaStoria(nome + " ✝", w.topic, w.payload, w.retain, n0);
      u.clients.forEach(k => { if (k.connected && !k.frozen && iscritto(k, w.topic)) k.deliver(w.topic, w.payload, false); });
    },
    // sparisci() = telefono che si spegne all'improvviso (il broker manda il "testamento"); torna() = si riaccende
    sparisci() { if (!this.connected) return; delete this.__gelo; this.connected = false; this.frozen = true; const u = U(); u.clients = u.clients.filter(x => x !== this); this.testamento(); this.emit("close"); this.emit("offline"); },
    torna() { if (this.morto) return; delete this.__gelo; this.collegati(); },
    // l'ufficio è caduto: il collegamento si chiude (niente testamento: il broker non c'è); torna da solo quando l'ufficio torna
    cadeUfficio() { if (!this.connected || this.morto) return; this.connected = false; this.__giuBr = true; const u = U(); u.clients = u.clients.filter(x => x !== this); this.emit("close"); this.emit("offline"); },
    // la rete salta un attimo: errore, il broker manda il testamento, poi mqtt si ricollega da solo dopo ms
    inciampa(ms) { if (!this.connected) return; this.emit("error", new Error("rete saltata (finta)")); this.sparisci(); setTimeout(() => this.torna(), ms || 2500); }
  };
  U().clients.push(c); (BR.perNome[nome] = BR.perNome[nome] || []).push(c);
  // (un telefono congelato non arriva al broker: il collegamento parte quando si scongela; un ufficio lento ci mette di più;
  // un ufficio giù: si collega quando torna, tranne i collegamenti che non riprovano da soli, reconnectPeriod 0)
  setTimeout(() => {
    if (c.morto) return;
    if (gelato(nome, n0)) { c.__gelo = true; c.frozen = true; const u = U(); u.clients = u.clients.filter(x => x !== c); return; }
    if (spento(nome)) { c.frozen = true; const u = U(); u.clients = u.clients.filter(x => x !== c); return; }   // (spento: parte quando si riaccende)
    if (ufficioGiu(n0)) { c.__giuBr = true; if (opts && opts.reconnectPeriod === 0) c.__maiPiu = true; const u = U(); u.clients = u.clients.filter(x => x !== c); return; }
    c.connected = true; c.emit("connect");
  }, 10 + ((BR.lento && BR.lento[n0]) || 0));
  return c;
};
// tutti i collegamenti di tutti i telefoni (anche la regia)
const tuttiClient = () => Object.keys(BR.perNome || {}).flatMap(n => BR.perNome[n] || []);
// l'ufficio n va giù (si = true, di partenza) o torna su (si = false)
window.giuBroker = function (n, si) {
  n = +n || 0; si = si !== false;
  BR.giu = BR.giu || {};
  if (si) { BR.giu[n] = true; tuttiClient().filter(c => c.u === n).forEach(c => c.cadeUfficio()); BR.log.push("UFFICIO " + n + " GIÙ"); return; }
  delete BR.giu[n]; BR.log.push("UFFICIO " + n + " SU");
  tuttiClient().filter(c => c.u === n && c.__giuBr && !c.morto && !c.__gelo && !c.__maiPiu).forEach(c => {
    setTimeout(() => { if (!c.morto && !c.connected && !c.__gelo && !ufficioGiu(n)) c.collegati(); }, 10 + ((BR.lento && BR.lento[n]) || 0));
  });
};
// l'ufficio n ci mette ms a collegare (0 = normale)
window.lentoBroker = function (n, ms) { BR.lento = BR.lento || {}; if (+ms > 0) BR.lento[+n || 0] = +ms; else delete BR.lento[+n || 0]; };
// una memoria finta (localStorage o sessionStorage) che resta nella pagina dei telefoni
window.memoriaFinta = function (d) {
  return { getItem: k => (Object.prototype.hasOwnProperty.call(d, k) ? d[k] : null), setItem: (k, v) => { d[k] = String(v); },
    removeItem: k => { delete d[k]; }, clear: () => { Object.keys(d).forEach(k => delete d[k]); }, key: i => Object.keys(d)[i] || null, get length() { return Object.keys(d).length; } };
};
// l'orologio spostato di un telefono: Date.now() e new Date() (senza argomenti) danno l'ora vera + w.__orologio.ms
// (Date diventa un "Date" che fa lo stesso, con lo stesso prototype: instanceof Date va ancora)
window.mettiOrologio = function (w) {
  if (w.__dataVera) return;
  const D0 = w.Date, ora = () => D0.now() + ((w.__orologio && w.__orologio.ms) || 0);
  function D(...a) {
    if (!new.target) return new D0(ora()).toString();
    return Reflect.construct(D0, a.length ? a : [ora()], new.target);
  }
  D.prototype = D0.prototype; D.now = ora; D.parse = D0.parse; D.UTC = D0.UTC;
  w.__dataVera = D0; w.Date = D;
};
// sposta l'orologio di un telefono aperto (ms = quanto avanti, negativo = indietro; 0 = ora giusta). Vale anche dopo le ricariche
window.spostaOrologio = function (nome, ms) {
  ms = +ms || 0;
  if (BR.tel[nome]) BR.tel[nome].opz.orologio = ms;
  const w = finestra(nome);
  if (w) { w.__orologio = w.__orologio || { ms: 0 }; w.__orologio.ms = ms; if (ms) mettiOrologio(w); }
  return ms;
};
// tutto finto nella finestra del telefono PRIMA che parta qualsiasi script della pagina
// (la finestra iniziale dell'iframe viene riusata dalla pagina che si carica)
window.preparaFinestra = function (w, nome, opz) {
  opz = opz || {};
  const mem = BR.mem[nome] = BR.mem[nome] || { l: {}, s: {} };
  BR.conti = BR.conti || {};
  const def = (k, get, set) => Object.defineProperty(w, k, { configurable: true, get, set: set || (() => {}) });
  def("localStorage", () => memoriaFinta(mem.l));
  def("sessionStorage", () => memoriaFinta(mem.s));
  const finto = { connect: (url, o) => creaClient(nome, o, url), finto: true };   // (ogni indirizzo è un ufficio postale finto suo)
  def("mqtt", () => finto);   // (lo script vero di mqtt prova a mettersi qui: viene ignorato)
  let sg = null;
  def("SG", () => sg, v => { sg = v; const avvia = v.avviaApp; v.avviaApp = function () { if (!w.__permesso) return; return avvia.apply(v, arguments); }; });   // l'app parte quando lo dico io
  // il profilo finto resta nella memoria del telefono (come la sessione di Firebase): ricaricando c'è ancora.
  // Di partenza ogni telefono ha già il suo profilo (nome del telefono, con l'avatar); { profilo: false } = mai fatto il profilo
  if (!("fp" in mem)) mem.fp = opz.profilo === false ? null : Object.assign({ uid: "finto-" + nome, nome, fiches: {}, omino: null, coins: 5000, level: 1, xp: 0 }, typeof opz.profilo === "object" ? opz.profilo : {});
  Object.defineProperty(w, "__fp", { configurable: true, get: () => mem.fp });
  if (opz.offline) w.__offline = true;
  // l'orologio del telefono (opz.orologio = ms avanti, o indietro se negativo)
  w.__orologio = { ms: +opz.orologio || 0 };
  if (w.__orologio.ms) mettiOrologio(w);
  // la nube finta: BR.nube[uid] = { liste: {…}, amici: […] } (resta tra ricariche e tra telefoni con lo stesso uid)
  const uidMio = () => (mem.fp ? mem.fp.uid || "finto-" + nome : null);
  const nubeDi = u => { BR.nube = BR.nube || {}; return (BR.nube[u] = BR.nube[u] || { liste: {} }); };
  const copia = x => w.JSON.parse(JSON.stringify(x == null ? [] : x));   // (array della pagina del telefono)
  let nube = null;
  def("SGNube", () => nube, v => {
    nube = v;
    const vero = { ospite: v.ospite, aggiungiXp: v.aggiungiXp, contaPartita: v.contaPartita, salvaAllenatori: v.salvaAllenatori, salvaTarghe: v.salvaTarghe };   // 👤 (21 dic 2026) l'ospite resta quello vero di js/nube.js (sul telefono)
    const ascolta = [], avvisa = () => ascolta.slice().forEach(cb => { try { cb(v.profilo()); } catch (e) {} });
    const chiave = n => String(n || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "amico";
    const errore = code => Promise.reject(Object.assign(new Error(code), { code }));
    // w.__offline = true: la parte dei profili non si è caricata (niente internet all'apertura)
    v.disponibile = () => !w.__offline; v.pronto = () => true; v.utente = () => (mem.fp ? { uid: mem.fp.uid || "finto-" + nome } : null);
    // 👤 (22 dic 2026) chi ha fatto l'accesso = un profilo finto; l'ospite legge le due schede per uid (w.__schedaUid finta: senza, è
    // rifiutata come quando manca la regola di Firestore). BR.letteUid conta le letture
    v.conAccesso = () => !!mem.fp;
    // (22 dic 2026) anche chi ha il profilo legge le due schede per uid: senza w.__schedaUid, gli uid veri del proprietario e di chi
    // fa le facce diventano la ricerca per nome di prima (w.SGNube.cercaNome, anche quella finta delle prove), così le prove vecchie non cambiano
    const UID_NOMI = { "EA560ZDIvog1JSKC7U8SQE0Af2q2": "IL PAPPONE", "czpRu2SDTuMlQyvlzRXUdBZAZlJ3": "Sery💗🎀" };
    v.schedaUid = uid => {
      if (w.__schedaUid) { BR.letteUid = (BR.letteUid || []); BR.letteUid.push(nome + ":" + uid); return w.__schedaUid(uid); }
      if (mem.fp && UID_NOMI[uid] && w.SGNube && w.SGNube.cercaNome) return w.SGNube.cercaNome(UID_NOMI[uid]);
      BR.letteUid = (BR.letteUid || []); BR.letteUid.push(nome + ":" + uid); return Promise.reject(new Error("permission-denied"));
    };
    // 😀 i gettoni (13 nov 2026): ogni profilo finto ha già scelto il suo gettone (emoji e 2 colori dal nome, sempre gli stessi),
    // così le prove di prima non si fermano su «Scegli la tua emoji»; opz.senzaGettone = deve ancora sceglierlo (le prove della scelta)
    const gtFinto = () => { const G = w.SGGettone; if (!G || !G.acceso()) return null; const r = G.riserva(nome), i = Math.max(0, G.COLORI.findIndex(x => x.k === r.c[0])); return { g: 1, e: r.e, c: [0, 6].map(d => G.COLORI[(i + d) % G.COLORI.length].k) }; };
    v.profilo = () => {
      const fp = mem.fp;
      if (fp && !fp.__nuovo && !opz.senzaGettone && !fp.gettone) { const g = gtFinto(); if (g) fp.gettone = g; }
      if (fp && w.SGGettone && w.SGGettone.acceso()) {   // (come js/nube.js: .omino col colore della serata)
        if (!fp.__gtOm) { fp.__gtOm = 1; let base = fp.gettone || null; Object.defineProperty(fp, "omino", { configurable: true, enumerable: true, get: () => { const c = w.SGCuore; try { return base && c && c.gtMio ? c.gtMio(base, fp.nome) : base; } catch (e) { return base; } }, set: v => { base = v; } }); }
        return fp;
      }
      if (fp && !fp.omino && !fp.__nuovo && w.SGOmino) fp.omino = w.SGOmino.casuale(nome); return fp;
    };
    v.salvaGettone = g => { if (!mem.fp) return Promise.resolve(); mem.fp.gettone = g; mem.fp.omino = g; BR.log.push("GETTONE di " + nome + ": " + g.e + " " + g.c.join(",")); setTimeout(avvisa, 5); return Promise.resolve(); };
    v.onCambio = cb => { ascolta.push(cb); try { cb(v.profilo()); } catch (e) {} };
    // creare il profilo ed entrare: i conti finti stanno in BR.conti (contoFinto(nome, password) ne prepara uno)
    v.crea = (n, pwd, emoji) => {
      if (w.__offline || w.__reteGiu) return errore("auth/network-request-failed");
      if (BR.conti[chiave(n)]) return errore("auth/email-already-in-use");
      if (String(pwd || "").length < 6) return errore("auth/weak-password");
      const p = { uid: "finto-" + chiave(n), nome: String(n).trim().slice(0, 20), emoji: emoji || "🙂", fiches: {}, omino: null, coins: 1000, level: 1, xp: 0, __nuovo: true };
      const osp = v.ospite && v.ospite();   // 👤 come js/nube.js: quello che l'ospite ha guadagnato entra nel profilo, poi l'ospite si cancella
      if (osp) { ["level", "xp", "prestige", "xpTot", "xpGiorno"].forEach(k => { if (osp[k] != null) p[k] = osp[k]; }); if (+osp.coins > 1000) p.coins = osp.coins; if (osp.allenatori && w.SGAllenatori && w.SGAllenatori.perProfilo) { const al = w.SGAllenatori.perProfilo(osp.allenatori); if (al) { p.allenatori = JSON.parse(JSON.stringify(al)); setTimeout(() => { if (mem.fp === p) w.SGAllenatori.entra(); }, 0); } } if (osp.giocato) p.giocato = JSON.parse(JSON.stringify(osp.giocato)); p.__daOspite = JSON.parse(JSON.stringify(osp)); if (osp.albo && w.SGNube.entraAlbo) setTimeout(() => { if (mem.fp === p) w.SGNube.entraAlbo(osp.albo); }, 0); v.lasciaOspite(); BR.log.push("OSPITE salvato da " + nome + ": " + osp.nome + " → " + p.nome); }
      BR.conti[chiave(n)] = { pwd: String(pwd), profilo: p };
      mem.fp = p; BR.log.push("PROFILO creato da " + nome + ": " + p.nome);
      setTimeout(avvisa, 5); return Promise.resolve(p);
    };
    v.accedi = (n, pwd) => {
      if (w.__offline || w.__reteGiu) return errore("auth/network-request-failed");
      const c = BR.conti[chiave(n)];
      if (!c || c.pwd !== String(pwd)) return errore("auth/invalid-credential");
      mem.fp = c.profilo; setTimeout(avvisa, 5); return Promise.resolve({ user: { uid: c.profilo.uid } });
    };
    v.esci = () => { mem.fp = null; setTimeout(avvisa, 5); return Promise.resolve(); };
    // 🔒 (7 dic 2026, ingresso facile) cambia la password del conto finto (serve la vecchia, come il Firebase vero)
    v.cambiaPassword = (vecchia, nuova) => {
      if (w.__offline || w.__reteGiu) return errore("auth/network-request-failed");
      const c = mem.fp && BR.conti[chiave(mem.fp.nome)];
      if (!c || c.pwd !== String(vecchia)) return errore("auth/invalid-credential");
      if (String(nuova || "").length < 6) return errore("auth/weak-password");
      c.pwd = String(nuova); BR.log.push("PASSWORD cambiata da " + nome); return Promise.resolve();
    };
    v.salvaOmino = (cfg, omini, n) => { if (!mem.fp) return Promise.resolve(); mem.fp.omino = cfg; if (omini) { mem.fp.omini = omini; mem.fp.ominoN = n || 0; } return Promise.resolve(); };
    v.salvaProgressi = (...a) => { if (window.__spiaProgressi) window.__spiaProgressi(nome, a, w); }; v.statGioco = g => (window.__statFinte && window.__statFinte(nome, g)) || ({}); v.salvaFiches = () => {}; v.fiches = () => 1000;   // (24 nov 2026: le prove dei trofei della Mini Asta guardano chi salva e quando)
    v.transazioneStat = (g, fn) => { const st = (window.__statFinte && window.__statFinte(nome, g)) || {}, e = fn(JSON.parse(JSON.stringify(st))); if (e && e.set && window.__spiaProgressi) window.__spiaProgressi(nome, [null, g, [], [], e.set], w); return window.__senzaRete ? Promise.reject(new Error("unavailable")) : Promise.resolve(e); };   // (29 nov 2026: la scrittura sicura dei pacchetti; legge e scrive tutto in un colpo come la transazione vera; __senzaRete = niente rete)
    // le liste del profilo (es. "compagnie"): salvate davvero in BR.nube[uid].liste (di partenza quelle di opz.profilo.liste)
    v.lista = n => {
      const u = uidMio(); if (!u) return copia([]);
      const L = nubeDi(u).liste;
      return copia(Object.prototype.hasOwnProperty.call(L, n) ? L[n] : (mem.fp.liste || {})[n]);
    };
    v.salvaLista = (n, lista) => { const u = uidMio(); if (u) nubeDi(u).liste[n] = JSON.parse(JSON.stringify(lista == null ? [] : lista)); return Promise.resolve(); };
    v.monete = () => 5000; v.cambiaMonete = () => Promise.resolve(5000);
    v.contaPartita = () => {}; v.aggiungiXp = () => null; v.pubblica = () => {};
    // 🔊 (31 dic 2026) le voci d'ingresso: come js/nube.js, sul profilo finto (BR.pagate = [[nome, cosa, prezzo], …]; w.__reteGiu = non riesce)
    v.scegliVoce = id => { if (mem.fp) { mem.fp.voci = Object.assign({}, mem.fp.voci, { scelta: id }); } return Promise.resolve(); };
    v.pagaVoce = o => new Promise((si, no) => setTimeout(() => {
      if (w.__offline || w.__reteGiu || !mem.fp) return no(new Error("offline"));
      const x = Object.assign({ mie: [] }, mem.fp.voci), gia = o.reg ? x.regK === o.regK : x.mie.indexOf(o.id) >= 0;
      if (!gia) { if (mem.fp.coins < o.prezzo) return no(new Error("pochi")); mem.fp.coins -= o.prezzo; (BR.pagate = BR.pagate || []).push([nome, o.reg ? "reg " + o.regK : o.id, o.prezzo]); if (!o.reg) x.mie = x.mie.concat(o.id); }
      if (o.reg) { x.reg = o.reg; x.regK = o.regK; } x.scelta = o.reg ? "reg" : o.id; mem.fp.voci = x; si({ pagato: gia ? 0 : o.prezzo });
    }, 150));
    // 👤 l'ospite (21 dic 2026): mai con un profilo finto; da ospite XP e statistiche vanno sul telefono come nell'app vera
    v.ospite = () => (mem.fp ? null : (vero.ospite ? vero.ospite() : null));
    v.salvaAllenatori = (...a) => (!mem.fp && v.ospite() && vero.salvaAllenatori ? vero.salvaAllenatori(...a) : Promise.resolve());   // (🏆 27 dic 2026: i punti dell'ospite sul telefono; nel profilo finto li mette già js/cuore/allenatori.js)
    v.salvaTarghe = (...a) => { BR.targheSalvate = (BR.targheSalvate || 0) + 1; return !mem.fp && v.ospite() && vero.salvaTarghe ? vero.salvaTarghe(...a) : Promise.resolve(); };   // (🏛️ 2 gen 2027: come i punti)
    v.aggiungiXp = (...a) => (!mem.fp && v.ospite() && vero.aggiungiXp ? vero.aggiungiXp(...a) : null);
    v.contaPartita = (...a) => { if (!mem.fp && v.ospite() && vero.contaPartita) vero.contaPartita(...a); };
    // amici finti: opz.profilo.amici = ["finto-Giulia", …] o BR.nube[uid].amici (vince questa); le schede pubbliche
    // prendono il nome dall'uid (BR.schede = quante letture)
    v.amici = () => { const u = uidMio(), n = u && BR.nube && BR.nube[u]; return n && n.amici ? copia(n.amici) : (mem.fp && mem.fp.amici) || []; };
    // richieste d'amicizia: chiediAmicizia le segna in BR.amicizie ({ da, a, nome }) e risponde "inviata";
    // richieste() le rilegge (arrivate a me / mandate da me, tutte "in attesa": nessuno le accetta da solo)
    v.chiediAmicizia = sch => {
      if (w.__offline || w.__reteGiu || !mem.fp) return errore("offline");
      const da = uidMio(), a = sch && sch.uid; BR.amicizie = BR.amicizie || [];
      if (a && !BR.amicizie.some(r => r.da === da && r.a === a)) BR.amicizie.push({ da, a, nome: (sch && sch.nome) || "", daNome: mem.fp.nome, t: Date.now() });
      BR.log.push("AMICIZIA " + nome + " → " + a);
      return Promise.resolve("inviata");
    };
    v.richieste = () => {
      if (w.__offline || w.__reteGiu || !mem.fp) return errore("offline");
      const me = uidMio(), l = BR.amicizie || [], r = x => Object.assign({ id: x.da + "_" + x.a, stato: "attesa", aNome: x.nome }, x);
      return Promise.resolve(copia({ arrivate: l.filter(x => x.a === me).map(r), inviate: l.filter(x => x.da === me).map(r) }));
    };
    v.schede = uids => { BR.schede = (BR.schede || 0) + 1; return w.__offline || w.__reteGiu ? errore("offline") : Promise.resolve((uids || []).map(u => Object.assign({ uid: u, nome: String(u).slice(6), omino: null }, JSON.parse(JSON.stringify((BR.pubblici || {})[u] || {}))))); };
    // 🏅 (12 dic 2026) le schede pubbliche finte per gli albi d'oro: BR.pubblici[uid] (scriviScheda unisce i campi: { __piu } aggiunge,
    // { __ora } = l'ora «del server», cioè quella vera del computer, BR.oraServerOff = uno scarto apposta); classificaCampo come Firestore
    // (BR.letture = quante schede lette); oraServer = l'ora vera, NON quella del telefono (w.__orologio)
    const oraVera = () => Date.now() + (BR.oraServerOff || 0);
    v.scriviScheda = campi => {
      if (w.__offline || w.__reteGiu || !mem.fp) return errore("offline");
      const u = uidMio(); BR.pubblici = BR.pubblici || {}; const d = BR.pubblici[u] = BR.pubblici[u] || { uid: u, nome: mem.fp.nome };
      const conv = x => x && typeof x === "object" && !Array.isArray(x) ? (x.__ora ? oraVera() : Object.fromEntries(Object.entries(x).map(([k, y]) => [k, conv(y)]))) : x;
      Object.keys(campi || {}).forEach(k => { const x = campi[k]; if (x && x.__piu != null) d[k] = (d[k] || 0) + x.__piu; else d[k] = conv(JSON.parse(JSON.stringify(x))); });
      BR.log.push("SCHEDA di " + nome + ": " + Object.keys(campi || {}).join(","));
      return Promise.resolve();
    };
    v.classificaCampo = (campo, n, opz) => {   // (come js/nube.js: min / max / sopra sullo stesso campo, valido, le pagine dopo)
      if (w.__offline || w.__reteGiu) return errore("offline");
      opz = opz || {}; const ok = opz.valido || (() => true), pag = opz.pagine || 4;
      const tutti = Object.values(BR.pubblici || {}).filter(x => typeof x[campo] === "number" && (opz.min == null || x[campo] >= opz.min) && (opz.max == null || x[campo] <= opz.max) && (opz.sopra == null || x[campo] > opz.sopra)).sort((a, b) => b[campo] - a[campo]);
      const letti = tutti.slice(0, n * pag), buoni = []; let lette = 0;
      for (let i = 0; i < letti.length && buoni.length < n; i++) { lette = i + 1; const x = JSON.parse(JSON.stringify(letti[i])); if (ok(x)) buoni.push(x); }
      BR.letture = (BR.letture || 0) + Math.max(1, Math.ceil(lette / n) * n);
      return Promise.resolve(buoni);
    };
    v.schedePerNomi = chiavi => {   // (27 dic 2026: come js/nube.js; BR.ricerchePg = quante volte, BR.pubblici = i profili veri finti)
      if (w.__offline || w.__reteGiu || !mem.fp) return errore("offline");
      BR.ricerchePg = (BR.ricerchePg || 0) + 1; const ch = n => String(n || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      return Promise.resolve(Object.values(BR.pubblici || {}).filter(x => chiavi.indexOf(ch(x.nome)) >= 0).map(x => ({ nome: x.nome, chiave: ch(x.nome) })));
    };
    v.oraServer = () => Promise.resolve(oraVera()); v.oraNota = () => oraVera();
  });
  w.__err = [];
  w.addEventListener("error", e => w.__err.push((e.message || "errore") + " @" + (e.filename || "").split("/").pop() + ":" + e.lineno));
  w.confirm = () => true; w.alert = () => {};   // le domande "Sei sicuro?" rispondono sì da sole
  // con la finestra del browser nascosta i fotogrammi (requestAnimationFrame) non arrivano e le animazioni dei giochi
  // (es. la regia dello studio) restano ferme: qui arrivano comunque, ogni 16 ms
  w.requestAnimationFrame = cb => w.setTimeout(() => cb(w.performance.now()), 16);
  w.cancelAnimationFrame = id => w.clearTimeout(id);
  // nelle prove i suoni possono non partire (es. spenti apposta su localhost) e allora stop() di un suono lancia un errore:
  // qui l'errore non esce, così non ferma lo spettacolo dello studio (es. la fanfara della classifica finale)
  try {
    const AS = w.AudioScheduledSourceNode && w.AudioScheduledSourceNode.prototype, stop = AS && AS.stop;
    if (stop) AS.stop = function () { try { return stop.apply(this, arguments); } catch (e) {} };
  } catch (e) {}
};
// apre un telefono: opz = { hash: "gioco=tris&stanza=ABCD", x: posizione, profilo: false|{...}, offline: true, prima: w => {...} }
// (offline: la parte dei profili non si carica finché nella pagina non si fa w.__offline = false)
// (prima: si fa prima che parta l'app, anche dopo una ricarica). Restituisce la finestra.
// (profilo: { nome: "Paky", uid: "finto-Paky" } = lo stesso profilo di un altro telefono: apriTel("Paky2", { profilo: … });
//  orologio: ms = l'orologio del telefono avanti o indietro, vedi spostaOrologio)
// (salaSempre: true = "Online" apre la Sala della serata, come per chi gioca. Di partenza i telefoni finti hanno
//  localStorage "sg-sala-sempre" = "0": il percorso di prima, quello degli scenari vecchi. Vale dalla prima apertura
//  del telefono, o quando lo si ripassa ad apriTel; le ricariche tengono la memoria com'è)
window.apriTel = async function (nome, opz) {
  const chiesto = !!(opz && Object.prototype.hasOwnProperty.call(opz, "salaSempre")), nuovo = !BR.mem[nome];
  opz = Object.assign({}, BR.tel[nome] ? BR.tel[nome].opz : {}, opz || {});
  const vecchio = document.getElementById("tel-" + nome); if (vecchio) vecchio.remove();
  if (BR.congelati) delete BR.congelati[nome];   // (un telefono che si apre non è più fermo)
  if (BR.spenti) delete BR.spenti[nome];         // (né spento)
  const f = document.createElement("iframe"); f.id = "tel-" + nome;
  f.src = "/index.html?v=prova" + (opz.cerca ? "&" + opz.cerca : "") + (opz.hash ? "#" + opz.hash : "");   // (cerca: «da=tiktok», come il link dei video)
  const x = opz.x != null ? opz.x : 185 * Object.keys(BR.tel).length;
  f.style.cssText = "position:absolute;top:0;left:" + x + "px;width:360px;height:740px;border:0;background:#000;transform-origin:0 0;transform:scale(.5)";
  document.body.appendChild(f);
  preparaFinestra(f.contentWindow, nome, opz);
  if (nuovo || chiesto) { const l = BR.mem[nome].l; if (opz.salaSempre) delete l["sg-sala-sempre"]; else l["sg-sala-sempre"] = "0"; }
  // l'ufficio di riserva: acceso, salvo opz.riserva = false o BR.riserva = false (vale a ogni apertura, anche le ricariche)
  { const l = BR.mem[nome].l, no = opz.riserva === false || (opz.riserva == null && BR.riserva === false); if (no) l["sg-riserva"] = "0"; else delete l["sg-riserva"]; }
  BR.tel[nome] ={ f, opz: Object.assign({}, opz, { hash: null, cerca: null, x }) };
  await new Promise(r => { f.onload = r; });
  const w = f.contentWindow;
  // i collegamenti da ospite di questo telefono (per mandare mosse a mano: reteDi(nome).invia({...}))
  const ent = w.SGNet && w.SGNet.entra;
  if (ent) w.SGNet.entra = function (cod, cb, o) { const h = ent.apply(this, arguments); if (h) { h.__sala = !!(o && o.tieni); (w.__reti = w.__reti || []).push(h); } return h; };
  // la rete del telefono come la vede l'app (navigator.onLine): giù con w.__offline o w.__reteGiu
  try { Object.defineProperty(w.navigator, "onLine", { configurable: true, get: () => !w.__offline && !w.__reteGiu }); } catch (e) {}
  // 🎡 la Ruota della Fortuna (27 nov 2026): le finestre che spiegano (la partita aspetta 5-9 s) solo con opz.spiega; le prove scritte prima non le aspettano
  if (!opz.spiega) w.__RUOTA_SPIEGA = false;
  if (opz.prima) opz.prima(w);   // (per le prove: es. un gioco finto registrato prima che parta l'app)
  if (!opz.senzaVecchiaSala) vecchiaSala(w);
  if (window.__lancioTel != null && w.__lancio == null) w.__lancio = window.__lancioTel;   // 🚀 dal lancio (22 dic 2026) i giochi «in arrivo» non si aprono: le prove li aprono con --carica .agents/skills/prova-nel-browser/senza-lancio.js
  if (window.__preparaTel && w.__prepara == null) w.__prepara = window.__preparaTel;   // (per confrontare: «no» = tutti i giochi con le schermate di prima)
  w.__permesso = true; w.SG.avviaApp();
  await dorme(300);
  return w;
};
// 🧩 «Prepariamo la partita» (6 dic 2026): sullo stesso telefono «La sala» non c'è più per i giochi passati alla schermata nuova (chi
// gioca sta in fila, coi gettoni, nella stessa schermata delle regole). Le prove scritte prima scrivono i nomi in «.sala-riga input»,
// toccano «＋ Aggiungi giocatore», «.sala-riga .togli» e «Avanti ▶»: qui la lista di prima, invisibile ma vera, dentro la fila nuova
// (gli stessi nomi del core: cambia uno, cambia l'altro). «Avanti ▶» non fa niente (le regole sono già sotto). E «⚙️ Altre regole»
// si apre da solo, così le prove ritrovano le regole dove le cercavano. Per le prove nuove: apriTel(nome, { senzaVecchiaSala: true }).
function vecchiaSala(w) {
  const d = w.document;
  function monta(G) {
    const C = w.SGCuore, gr = C.gruppo, EMO = (C.prepara && C.prepara.EMO) || ["🦊"], NASCOSTO = "position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";
    const sr = d.createElement("div"); sr.className = "pp-vecchia-sala"; sr.style.cssText = NASCOSTO;
    const lista = d.createElement("div"); sr.appendChild(lista);
    const piu = d.createElement("button"); piu.type = "button"; piu.className = "btn btn-fantasma"; piu.textContent = "＋ Aggiungi giocatore";
    piu.onclick = () => { const p = G.querySelector(".pp-piu"); if (p && !p.hidden) { gr.push({ nome: "", emoji: EMO[gr.length % EMO.length] }); G._disegna(); } };
    sr.appendChild(piu); G.appendChild(sr);
    function rifai() {
      if (lista.children.length === gr.length) { [].forEach.call(lista.querySelectorAll("input"), (c, i) => { const v = (gr[i] && gr[i].nome) || ""; if (d.activeElement !== c && c.value !== v) c.value = v; }); return; }
      lista.textContent = "";
      gr.forEach((p, i) => {
        const r = d.createElement("div"); r.className = "sala-riga";
        const c = d.createElement("input"); c.type = "text"; c.value = p.nome || ""; c.placeholder = "Giocatore " + (i + 1);
        c.oninput = () => { if (gr[i]) { gr[i].nome = c.value; G._disegna(); } };
        const x = d.createElement("button"); x.type = "button"; x.className = "togli"; x.textContent = "×";
        x.onclick = () => { if (gr.length > 1) { gr.splice(i, 1); G._disegna(); } };
        r.appendChild(c); r.appendChild(x); lista.appendChild(r);
      });
    }
    rifai();
    new w.MutationObserver(rifai).observe(G.querySelector(".pp-fila"), { childList: true, subtree: true, characterData: true });
    const S = G.closest(".schermata"), P = S && S.querySelector(".piede");
    if (P && !P.querySelector(".pp-vecchio-avanti")) { const a = d.createElement("button"); a.type = "button"; a.className = "btn pp-vecchio-avanti"; a.textContent = "Avanti ▶"; a.style.cssText = NASCOSTO; P.appendChild(a); }
  }
  new w.MutationObserver(() => {
    [].forEach.call(d.querySelectorAll(".pp-gente:not([data-vs])"), G => { G.setAttribute("data-vs", "1"); try { monta(G); } catch (e) { console.error(e); } });
    [].forEach.call(d.querySelectorAll(".pp-altre:not([data-vs])"), A => { A.setAttribute("data-vs", "1"); const t = A.querySelector(".pp-altre-t"); if (t && !A.classList.contains("aperta")) t.click(); });
  })
    .observe(d.documentElement, { childList: true, subtree: true });
}
// l'ultimo collegamento da ospite (non la Sala) ancora aperto di un telefono
window.reteDi = nome => { const w = finestra(nome); return ((w && w.__reti) || []).filter(h => !h.__sala && !(h.stato && h.stato().chiusa)).pop() || null; };
window.vmDi = cod => { const s = statoStanza(cod); return s && (s.vm || s); };
window.finestra = nome => { const f = document.getElementById("tel-" + nome); return f && f.contentWindow; };
// ⏩ Con `prova.js --veloce N` (28 nov 2026, «🧪 Prove veloci») l'orologio della pagina corre N volte più in fretta (window.__veloce = { N, T0 }, messo da
// sg-strumenti/veloce.js) ma il lavoro vero del telefono (caricare un gioco, disegnare) no: quindi le attese di chi PROVA non si dividono tutte per N.
// Le attese corte (fino a 600 ms: «lascia il tempo di disegnare») restano di tempo vero; quelle lunghe (aspettare un conto alla rovescia o un timer
// dell'app) si dividono per N ma mai sotto 600 ms veri; e il tempo massimo di aspetta() è di tempo vero. SENZA --veloce (N = 1) tutto è identico a prima.
window.dorme = ms => new Promise(r => {
  const N = (window.__veloce && window.__veloce.N) || 1;
  setTimeout(r, N > 1 ? (ms <= 600 ? ms * N : Math.max(600 * N, ms)) : ms);   // (setTimeout della pagina: il ritardo si divide per N)
});
window.__RUOTA_SPIEGA = false;   // (la Ruota caricata in questa pagina, per le prove del motore: senza le finestre che spiegano)
// 🎡 la Ruota della Fortuna (dal 27 nov 2026 senza il tasto «Gira»): una spinta vera col dito sul bordo della ruota.
// forza 0-1 (più forte = dito più veloce). Restituisce false se la ruota non si può girare (non «si è svegliata»).
window.spingiRuota = async function (w, forza) {
  const sel = ".ru-alto.tocca .ru-piatto-alto";
  if (!w || !(await aspetta(() => w.document.querySelector(sel), 3000))) return false;
  await dorme(500);   // (la ruota appena sveglia non accetta tocchi per 0,45 s)
  const p = w.document.querySelector(sel); if (!p) return false;
  const r = p.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, R = r.width * 0.42, f = forza == null ? 0.6 : forza;
  const Ev = w.PointerEvent || w.MouseEvent, ev = (t, a) => p.dispatchEvent(new Ev(t, { bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", isPrimary: true, clientX: cx + R * Math.cos(a), clientY: cy + R * Math.sin(a) }));
  const a0 = -0.5, a1 = 0.75, n = 6, dt = Math.round(70 - 55 * f);
  ev("pointerdown", a0);
  // (il tempo tra un pointermove e l'altro è di tempo dell'APP, non di chi prova: l'app misura la velocità del dito con performance.now(), quindi qui si usa
  //  il setTimeout della pagina, che con --veloce è già diviso per N. Con dorme() la spinta a ×3-×5 sembrava N volte più lenta e la ruota non girava)
  for (let k = 1; k <= n; k++) { await new Promise(r => setTimeout(r, dt)); ev("pointermove", a0 + (a1 - a0) * k / n); }
  ev("pointerup", a1);
  return true;
};
// aspetta che cond() sia vera (ogni 100 ms, al massimo ms); restituisce il valore o null
window.aspetta = async function (cond, ms, passo) {
  const V = window.__veloce, N = (V && V.N) || 1, vero = () => N > 1 ? V.T0 + (Date.now() - V.T0) / N : Date.now();   // (con --veloce il tempo massimo è di tempo vero)
  const fine = vero() + (ms || 5000);
  while (vero() < fine) { let v = null; try { v = cond(); } catch (e) {} if (v) return v; await dorme(passo || 100); }
  return null;
};
window.testo = w => (w && w.document && w.document.body ? w.document.body.innerText : "");
// tocca il primo tasto (o tessera) che contiene il testo (o la regex); true se l'ha trovato
window.clicca = function (w, cerca, sel) {
  const re = cerca instanceof RegExp ? cerca : new RegExp(String(cerca).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const n = [...w.document.querySelectorAll(sel || "button, .tessera, .modo-grande, [role=button]")].find(b => re.test(b.innerText || b.textContent || "") && !b.disabled);
  if (!n) return false;
  n.click(); return true;
};
// i collegamenti vivi di un telefono (n: solo quelli dell'ufficio n)
window.viviDi = (nome, n) => (BR.perNome[nome] || []).filter(c => c.connected && !c.morto && (n == null || c.u === n));
// spegni: il telefono non ha più rete, verso NESSUN ufficio (anche i collegamenti nuovi, es. quello di riserva, restano
// fermi finché non si riaccende); riaccendi: tutti i collegamenti fermi ripartono
window.spegni = nome => { BR.spenti = BR.spenti || {}; BR.spenti[nome] = true; viviDi(nome).forEach(c => c.sparisci()); };
window.riaccendi = nome => { if (BR.spenti) delete BR.spenti[nome]; (BR.perNome[nome] || []).filter(c => c.frozen && !c.morto).forEach(c => c.torna()); };
const spento = nome => !!(BR.spenti && BR.spenti[nome]);
window.inciampa = (nome, ms) => viviDi(nome).forEach(c => c.inciampa(ms));
// il telefono si ferma ma il broker non se n'è accorto (niente testamento): non manda e non riceve niente.
// (la pagina va avanti: è solo la rete che tace. spegni(nome) dopo congela = il broker se ne accorge e manda il testamento)
// congela(nome, n) = fermo solo verso l'ufficio n (anche i collegamenti nuovi a quell'ufficio): per gli altri va tutto bene
window.congela = (nome, n) => {
  BR.congelati = BR.congelati || {};
  if (n == null) BR.congelati[nome] = true;
  else if (BR.congelati[nome] !== true) { BR.congelati[nome] = Object.assign({}, BR.congelati[nome] || {}); BR.congelati[nome][n] = true; }
  viviDi(nome, n).forEach(c => { c.__gelo = true; c.frozen = true; const u = ufficio(c.u); u.clients = u.clients.filter(x => x !== c); });
};
// riparte da dove era (gli stessi collegamenti, gli stessi topic: quello che è passato intanto è perso). n: solo l'ufficio n
window.scongela = (nome, n) => {
  const g = BR.congelati && BR.congelati[nome];
  if (n == null || g === true) { if (BR.congelati) delete BR.congelati[nome]; }
  else if (g) { delete g[n]; if (!Object.keys(g).length) delete BR.congelati[nome]; }
  (BR.perNome[nome] || []).filter(c => c.__gelo && !c.morto && !gelato(nome, c.u)).forEach(c => {
    delete c.__gelo; c.frozen = false;
    if (ufficioGiu(c.u)) { c.connected = false; c.__giuBr = true; return; }   // (intanto l'ufficio è caduto: torna con lui)
    const u = ufficio(c.u); if (!u.clients.includes(c)) u.clients.push(c);
    if (!c.connected) { c.connected = true; c.emit("connect"); }   // (nato mentre era fermo)
  });
};
// quanti collegamenti ha aperto quel telefono da quando c'è (ricariche e sbirciate comprese; n: solo verso l'ufficio n)
window.contaCollegamenti = (nome, n) => (BR.perNome[nome] || []).filter(c => n == null || c.u === n).length;
// la pagina si ricarica: i collegamenti cadono di colpo (il broker manda i testamenti), poi la pagina riparte
// senza il "#..." (l'app l'ha già tolto dall'indirizzo) e con la stessa memoria
window.ricarica = async function (nome, opz) {
  (BR.perNome[nome] || []).forEach(c => { if (c.connected) c.sparisci(); c.morto = true; });
  await dorme(50);
  return apriTel(nome, Object.assign({ hash: null }, opz || {}));
};
// l'app si chiude (il sessionStorage si perde) e poi si riapre
window.chiudiApp = async function (nome, opz) {
  (BR.perNome[nome] || []).forEach(c => { if (c.connected) c.sparisci(); c.morto = true; });
  if (BR.mem[nome]) BR.mem[nome].s = {};
  await dorme(50);
  return apriTel(nome, Object.assign({ hash: null }, opz || {}));
};
// il codice dell'ultima stanza aperta (dall'annuncio trattenuto "meta") e la sua foto trattenuta
window.codici = () => Object.keys(BR.retained).filter(k => k.endsWith("/meta")).map(k => k.split("/")[2]);
// (n: la foto trattenuta sull'ufficio n; senza: il primo)
window.statoStanza = (cod, n) => { try { return JSON.parse(ufficio(+n || 0).retained["seratagiochi/v1/" + cod + "/stato"] || "null"); } catch (e) { return null; } };
// 🏷️ (27 nov 2026) 13 giochi hanno un nome nuovo: le prove scritte prima cercano ancora le tessere col nome vecchio.
// nomeOra("Scarabocchio") = "Disegna e Indovina" (i nomi che non sono qui restano come sono).
window.NOMI_NUOVI = { "Scarabocchio": "Disegna e Indovina", "L'Impostore": "L'Infiltrato", "Pecora Nera": "Tutti d'Accordo", "Parola d'ordine": "Parole in Codice",
  "Drop 4": "Quattro in Fila", "Calcio Biliardo": "Calcio a Dischi", "Da dove viene?": "Indovina il Paese", "Sì... però": "Una Vita Perfetta… Quasi", "Horto Muso": "Al Galoppo!",
  "La Ruota della Fortuna": "La Ruota Fortunata", "Il Prezzo è Giusto!": "Indovina il Prezzo", "Il Prezzo è Giusto": "Indovina il Prezzo", "Mini Asta Fantacalcio": "Mini Asta del Fanta", "Glow Hockey": "Air Hockey",
  "La linea del tempo": "La Linea del Tempo", "Il prezzo è giusto": "Indovina il Prezzo", "Indovina il prezzo": "Indovina il Prezzo", "Una parola sola": "Una Parola Sola" };   // (22 dic 2026: le maiuscole alle parole importanti)
window.nomeOra = n => (typeof n === "string" && window.NOMI_NUOVI[n]) || n;
// 📅 (28 dic 2026) dopo «🔎 Trova la partita» si sceglie la stagione: anno = "2018-19" o niente (quest'anno, il primo riquadro)
window.scegliAnno = async function (w, anno) {
  const b = await aspetta(() => { const l = [...w.document.querySelectorAll(".tp-anno")]; return anno ? l.find(x => x.textContent.includes(anno)) : l[0]; }, 8000);
  if (!b) throw new Error("non trovo la scelta della stagione" + (anno ? " " + anno : "")); b.click(); return b;
};
// l'host apre una stanza online di un gioco (nome come nella tessera, es. "Tris"): restituisce il codice
window.apriStanza = async function (w, nomeGioco) {
  nomeGioco = nomeOra(nomeGioco);
  const tess = await aspetta(() => [...w.document.querySelectorAll(".tessera")].find(t => (t.querySelector("h2") || {}).textContent === nomeGioco), 5000);
  if (!tess) throw new Error("non trovo la tessera " + nomeGioco);
  tess.click(); await dorme(200);
  if (!clicca(w, /apro io/) && !clicca(w, /Con gli amici/, ".modo-grande")) throw new Error("non trovo 'Online: apro io la stanza'");   // (🔎 con «Trova la partita» in cima si chiama «Con gli amici»)
  await dorme(200);
  if (!await aspetta(() => clicca(w, /Apri la stanza/), 6000)) throw new Error("non trovo 'Apri la stanza'");
  const cod = await aspetta(() => { const b = w.document.querySelector(".sl-cod b"); return b && /^[A-Z0-9]{4}$/.test(b.textContent) ? b.textContent : null; }, 5000);
  if (!cod) throw new Error("la stanza non ha il codice");
  return cod;
};
// gli errori di tutti i telefoni (script e broker)
window.erroriTel = () => Object.keys(BR.tel).flatMap(n => ((finestra(n) || {}).__err || []).map(e => n + ": " + e)).concat(BR.log.filter(l => l.startsWith("ERR")));

// ===== ESEMPIO =====
// L'host "Paky" apre Parola d'ordine e fanno entrare Giulia, Luca e Sara dal link.
// (per un altro gioco cambia "Parola d'ordine" e "gioco=ordine")
const host = await apriTel("Paky", { x: 0 });
window.CODICE = await apriStanza(host, "Parola d'ordine");
for (const [i, n] of ["Giulia", "Luca", "Sara"].entries()) await apriTel(n, { hash: "gioco=ordine&stanza=" + CODICE, x: 185 * (i + 1) });
await aspetta(() => (statoStanza(CODICE) || { vm: { players: [] } }).vm.players.length === 4, 8000);
"pronti " + CODICE + " · errori: " + erroriTel().length;
