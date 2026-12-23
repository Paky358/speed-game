// PROVE DELLE «👥 DOMANDE GIÀ VISTE DA TUTTI» negli altri giochi (8 dic 2026, chat «💡 Quiz», il Cervello: «la stessa regola per
// gli altri giochi con domande o carte… controlla dove la memoria delle uscite sta solo sul telefono di chi ospita»).
//   prova.js --porta 8996 --carica viste/prove.js --prova vs-pecoranera,vs-balla,vs-impostore,vs-memata,vs-lunghezza,vs-timeline
//     (il secondo pezzo) vs-sipero,vs-scarabocchio,vs-ordine,vs-unaparola,vs-dadoveviene,vs-muro,vs-prezzo
// Per ogni gioco: i dati ridotti a pochi (window.SG_… tagliati appena arrivano), così Giulia può averli visti quasi tutti.
// Giulia li ha visti tutti tranne alcuni («lasciati»); entra nella stanza di Paky (memoria vuota): quello che Paky pesca
// (la sua memoria dopo la prima pesca) dev'essere tutto tra i lasciati. Poi Giulia, da ospite, si segna quello che vede
// (tranne L'Infiltrato: lì le due parole si vedono a fine mano). Col gioco di prima Paky pesca anche tra quelli di Giulia.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, vm = A.vm, no = A.no;
  function F(n) { return W.finestra(n); }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  function mescola(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  // i dati tagliati: il file dei dati scrive window.SG_… e il gioco lo rilegge (sempre tagliato)
  function taglia(nome, fn) { return function (w) { var raw; try { Object.defineProperty(w, nome, { configurable: true, get: function () { return raw == null ? raw : fn(raw); }, set: function (x) { raw = x; } }); } catch (e) {} }; }
  function leggiMem(w, k) { try { return JSON.parse(w.localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function aDi(c) { return String(c.coppie || "").split("|").map(function (s) { return s.split("/"); }).filter(function (p) { return p.length === 2 && p[0].trim() && p[1].trim(); }).map(function (p) { return p[0].trim(); }); }
  function impronta(s) { s = String(s); var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function improntaMuro(s) { var h = 5381; s = String(s); for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  var ACC = { "À": "A", "Á": "A", "È": "E", "É": "E", "Ì": "I", "Í": "I", "Ò": "O", "Ó": "O", "Ù": "U", "Ú": "U" };
  function normO(w) { return String(w || "").toUpperCase().split("").map(function (c) { return ACC[c] || c; }).join("").replace(/[^A-Z]/g, ""); }
  function chiavi(m) { return !m ? [] : Array.isArray(m) ? m.slice() : Object.keys(m); }
  // chi è nella stanza (i giochi chiamano la lista players o giocatori)
  function dentro(C, nome) { var v = vm(C) || {}; return Object.keys(v).some(function (k) { return Array.isArray(v[k]) && v[k].some(function (p) { return p && p.nome === nome; }); }); }

  var GIOCHI = {
    pecoranera: { tessera: "Tutti d'Accordo", amici: ["Giulia", "Luca"], mem: "sg-pecoranera-uscite", dati: "SG_PN_DOMANDE",
      taglia: function (x) { return x.slice(0, 30); },
      tutte: function (P) { return P.SG_PN_DOMANDE.map(function (d) { return d[0]; }); }, lascia: 3 },
    balla: { tessera: "La Balla Colossale", amici: ["Giulia", "Luca"], mem: "sg-balla-viste", dati: "SG_BALLA", attesa: 40000,
      taglia: function (x) { var n = {}; return x.filter(function (d) { if (!d || !d.domanda || !d.rispostaVera) return false; n[d.cat] = (n[d.cat] || 0) + 1; return n[d.cat] <= 4; }); },
      tutte: function (P) { return P.SG_BALLA.map(function (d) { return String(d.domanda).slice(0, 60); }); },
      // (una notizia per argomento, in tre argomenti diversi: «Sceglie chi è ultimo» propone proprio quei tre)
      scegli: function (P) { var per = {}; P.SG_BALLA.forEach(function (d) { (per[d.cat] = per[d.cat] || []).push(String(d.domanda).slice(0, 60)); }); return mescola(Object.keys(per)).slice(0, 3).map(function (c) { return mescola(per[c])[0]; }); } },
    impostore: { tessera: "L'Infiltrato", amici: ["Giulia", "Luca"], mem: "sg_impostore_usate", dati: "SG_IMPOSTORE", segnaFine: true,
      // (le coppie sono scritte «Parola/Simile|Parola/Simile…»: la chiave è la prima parola)
      taglia: function (x) { return x.map(function (c) { return Object.assign({}, c, { coppie: String(c.coppie || "").split("|").slice(0, 5).join("|") }); }); },
      tutte: function (P) { var o = []; P.SG_IMPOSTORE.forEach(function (c) { aDi(c).forEach(function (a) { o.push(a); }); }); return o; },
      scegli: function (P) { var o = []; P.SG_IMPOSTORE.forEach(function (c) { if (!c.spento) aDi(c).forEach(function (a) { o.push(a); }); }); return mescola(o).slice(0, 3); } },
    memata: { tessera: "Memata", amici: ["Giulia", "Luca"], mem: "sg-memata-uscite", dati: "SG_MEMATA",
      prima: function (w) { w.__MEMATA_IMP = { tempo: 25, giri: 3, cambi: 1 }; },
      taglia: function (x) { return x.filter(function (m) { return m && m[6] && m[6].k === "rea" && !m[6].s; }).slice(0, 14); },
      tutte: function (P) { return P.SG_MEMATA.map(function (m) { return m[0]; }); }, lascia: 6 },
    lunghezza: { tessera: "Stessa Lunghezza d'Onda", amici: ["Giulia", "Luca"], mem: "sg-lu-scale", dati: "SG_LUNGHEZZA", attesa: 30000,
      taglia: function (x) { return Object.assign({}, x, { temi: (x.temi || []).map(function (te) { return Object.assign({}, te, { scale: (te.scale || []).slice(0, 3) }); }) }); },
      tutte: function (P) { var o = []; (P.SG_LUNGHEZZA.temi || []).forEach(function (te) { (te.scale || []).forEach(function (s) { var p = String(s).split("|"); if (p.length >= 2) { var k = norm(p[0]) + "|" + norm(p[1]); if (o.indexOf(k) < 0) o.push(k); } }); }); return o; },
      lascia: 4,
      // il sensitivo sceglie la scala (Classico): così la vedono tutti
      passo: function (C) { var v = vm(C) || {}; if (v.passo !== "sceglie" || v.sub !== "scala") return; var p = (v.players || []).filter(function (x) { return x.id === v.sens; })[0], w = p && F(p.nome), c = w && w.document.querySelector(".lu-carta"); if (c) c.click(); } },
    timeline: { tessera: "La linea del tempo", amici: ["Giulia", "Luca"], mem: "sg-tl-viste", dati: "SG_CATEGORIE", mappa: true,
      taglia: function (x) { return x.map(function (c) { return Object.assign({}, c, { eventi: (c.eventi || []).slice(0, 6) }); }); },
      tutte: function (P) { var o = []; P.SG_CATEGORIE.forEach(function (c) { (c.eventi || []).forEach(function (e) { o.push(c.id + "|" + e.titolo); }); }); return o; }, lascia: 8 },
    // ---- il secondo pezzo ----
    // (qui la memoria è fatta di impronte: Giulia ne ha 320 per tipo, le ultime che manda entrando)
    sipero: { tessera: "Sì... però", amici: ["Giulia", "Luca"], mem: "sg-sipero-uscite", attesa: 30000, segnaVicino: true,
      tutte: function (P) { var d = P.SG_SIPERO || {}; return ["bonus", "malus"].reduce(function (o, k) { return o.concat((d[k] || []).map(impronta)); }, []); },
      sceltiVisti: function (P) { var d = P.SG_SIPERO, o = []; ["bonus", "malus"].forEach(function (k) { o = o.concat(mescola(d[k]).slice(0, 320).map(impronta)); }); return o; },
      semina: function (visti, P) { var d = P.SG_SIPERO, o = { bonus: [], malus: [] }; ["bonus", "malus"].forEach(function (k) { d[k].forEach(function (c) { var h = impronta(c); if (visti.indexOf(h) >= 0) o[k].push(h); }); }); return JSON.stringify(o); },
      leggi: function (w) { var m = leggiMem(w, "sg-sipero-uscite") || {}; return (m.bonus || []).concat(m.malus || []); },
      passo: function (C) { W.clicca(F("Paky"), /Si parte/); } },
    scarabocchio: { tessera: "Scarabocchio", amici: ["Giulia", "Luca"], mem: "sg-scara-uscite", mappa: true, attesa: 40000, segnaFine: true,
      tutte: function (P) { return P.__scaraParole ? P.__scaraParole() : []; },
      // (23 dic 2026: 1.837 parole; entrando se ne mandano 1.500: Giulia ne ha viste 1.450, o tutte meno 70)
      sceltiVisti: function (P) { var l = mescola(P.__scaraParole()); return l.slice(0, Math.min(1450, l.length - 70)); } },
    ordine: { tessera: "Parola d'ordine", amici: ["Giulia", "Luca", "Sara"], mem: "sg-ordine-uscite", dati: "SG_ORDINE_PAROLE", mappa: true,
      taglia: function (x) { return x.slice(0, 70); },
      tutte: function (P) { return P.SG_ORDINE_PAROLE.map(normO); }, lascia: 40 },
    unaparola: { tessera: "Una parola sola", amici: ["Giulia", "Luca"], mem: "sg-unaparola-usate", dati: "SG_UNAPAROLA", segnaFine: true,
      taglia: function (x) { return x.map(function (m) { return Object.assign({}, m, { parole: String(m.parole || "").split("|").slice(0, 8).join("|") }); }); },
      tutte: function (P) { var o = []; P.SG_UNAPAROLA.forEach(function (m) { String(m.parole || "").split("|").filter(Boolean).forEach(function (w) { o.push(w); }); }); return o; },
      scegli: function (P) { var o = []; P.SG_UNAPAROLA.forEach(function (m) { if (m.id === "facile" || m.id === "media") o = o.concat(String(m.parole || "").split("|").filter(Boolean)); }); return mescola(o).slice(0, 3); } },
    dadoveviene: { tessera: "Da dove viene?", amici: ["Giulia"], mem: "sg-ddv-usate", dati: "SG_DDV_CARTE", attesa: 30000, segnaFine: true,
      taglia: function (x) { var n = {}; return x.filter(function (c) { if (!c || !c.m) return false; n[c.m] = (n[c.m] || 0) + 1; return n[c.m] <= 6; }); },
      tutte: function (P) { return P.SG_DDV_CARTE.map(function (c) { return c.id; }); },
      scegli: function (P) { var per = {}; P.SG_DDV_CARTE.forEach(function (c) { (per[c.m] = per[c.m] || []).push(c.id); }); var o = []; Object.keys(per).forEach(function (m) { o = o.concat(mescola(per[m]).slice(0, 3)); }); return o; } },
    muro: { tessera: "Il Muro", amici: ["Giulia", "Luca", "Sara"], mem: "sg-muro-uscite", dati: "SG_MURO_DOM", attesa: 30000, segnaFine: true,
      taglia: function (x) { var o = {}; Object.keys(x).forEach(function (a) { o[a] = (x[a] || []).slice(0, 4); }); return o; },
      tutte: function (P) { var D = P.SG_MURO_DOM, o = []; Object.keys(D).forEach(function (a) { D[a].forEach(function (e) { if (e && e.length >= 4) o.push(a + ":" + improntaMuro(e[1])); }); }); return o; },
      scegli: function (P) { var D = P.SG_MURO_DOM, o = []; Object.keys(D).forEach(function (a) { var l = D[a].filter(function (e) { return e && e.length >= 4; }); if (l.length) o.push(a + ":" + improntaMuro(mescola(l)[0][1])); }); return o; } },
    prezzo: { tessera: "Il Prezzo è Giusto", amici: ["Giulia"], mem: "sg-prezzo-visti", attesa: 40000,
      // (i prodotti si tagliano quando sono arrivati tutti: una categoria sola, 30 prodotti)
      riduci: function (P) { var d = P.SG_PREZZO, c = d.prodotti[0].cat, l = d.prodotti.filter(function (p) { return p.cat === c; }).slice(0, 30); d.prodotti.length = 0; l.forEach(function (p) { d.prodotti.push(p); }); },
      tutte: function (P) { return P.SG_PREZZO.prodotti.map(function (p) { return p.id; }); }, lascia: 10 }
  };

  Object.keys(GIOCHI).forEach(function (id) {
    var G = GIOCHI[id];
    COPIONE.aggiungi("vs-" + id, { nome: "👥 " + G.tessera + ": Giulia ha già visto quasi tutto, Paky ospita e pesca solo quello che nessuno ha visto; Giulia da ospite si segna quello che vede", fai: async function () {
      var prima = function (w) { if (G.dati) taglia(G.dati, G.taglia)(w); if (G.prima) G.prima(w); };
      var leggiG = function (w) { return G.leggi ? G.leggi(w) : chiavi(leggiMem(w, G.mem)); };
      ["Paky", "Giulia", "Luca"].forEach(function (n) { var m = W.BR.mem[n]; if (m) delete m.l[G.mem]; });
      var P = await W.apriTel("Paky", { x: 0, prima: prima });
      var C = await W.apriStanza(P, G.tessera);
      if (!await W.aspetta(function () { try { return G.tutte(P).length > 0; } catch (e) { return false; } }, 10000)) return no("i dati del gioco non arrivano sul telefono di Paky");
      if (G.riduci) G.riduci(P);
      var tutte = G.tutte(P), visti, lasciati;
      if (G.sceltiVisti) { visti = G.sceltiVisti(P); lasciati = tutte.filter(function (k) { return visti.indexOf(k) < 0; }); }
      else { lasciati = G.scegli ? G.scegli(P) : mescola(tutte).slice(0, G.lascia || 3); visti = tutte.filter(function (k) { return lasciati.indexOf(k) < 0; }); }
      // la memoria di Giulia prima che apra l'app (come se le avesse viste da ospite o da chi teneva la partita)
      var mG = W.BR.mem.Giulia || (W.BR.mem.Giulia = { l: { "sg-sala-sempre": "0" }, s: {} }), ora = Date.now();
      if (G.semina) mG.l[G.mem] = G.semina(visti, P);
      else if (G.mappa) { var o = {}; visti.forEach(function (k, i) { o[k] = ora - 1000 * (visti.length - i); }); mG.l[G.mem] = JSON.stringify(o); } else mG.l[G.mem] = JSON.stringify(visti);
      for (var i = 0; i < G.amici.length; i++) {
        var n = G.amici[i];
        await W.apriTel(n, { hash: "gioco=" + id + "&stanza=" + C, x: 185 * (i + 1), prima: prima });
        if (!await W.aspetta(function () { return dentro(C, n); }, 9000)) return no(n + " non entra nella stanza");
      }
      await W.dorme(400);
      if (!await W.aspetta(function () { return W.clicca(P, /Comincia/); }, 6000)) return no("Paky non ha «Comincia»");
      // quello che pesca Paky (la sua memoria era vuota)
      var pescati = [], t0 = Date.now();
      while (Date.now() - t0 < (G.attesa || 20000)) {
        if (G.passo) G.passo(C);
        pescati = leggiG(P);
        if (pescati.length && (id !== "lunghezza" || vm(C).scala)) break;
        await W.dorme(250);
      }
      await W.dorme(600); pescati = leggiG(P);
      if (!pescati.length) return no("Paky non ha pescato niente (nella sua memoria non c'è niente)");
      var fuori = pescati.filter(function (k) { return lasciati.indexOf(k) < 0; });
      if (fuori.length) no("Paky ha pescato " + fuori.length + " su " + pescati.length + " già visti da Giulia: «" + fuori.slice(0, 3).join("», «") + "»");
      // Giulia, da ospite, si segna quello che vede
      var segnato = null;
      if (!G.segnaFine) {
        if (!await W.aspetta(function () { if (G.passo) G.passo(C); var mg = leggiG(F("Giulia")); segnato = pescati.filter(function (k) { return mg.indexOf(k) >= 0; })[0]; return !!segnato; }, 30000))
          no("Giulia da ospite non si è segnata niente di quello che ha visto (Paky ha pescato «" + pescati.slice(0, 3).join("», «") + "»)");
      }
      var err = W.erroriTel(); if (err.length) no("errori: " + err.slice(0, 3).join(" | "));
      return "dati: " + tutte.length + ", Giulia ne ha visti " + visti.length + " · Paky ha pescato " + pescati.length + ", tutti tra i " + lasciati.length + " mai visti" +
        (G.segnaFine ? " (le parole Giulia le segna a fine mano)" : " · Giulia si è segnata «" + String(segnato).slice(0, 40) + "»");
    } });
  });
})();
