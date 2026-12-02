// 🏟️ L'Arena · i famosi a caso e la ricerca delle foto (2 dic 2026).
// «🎲 A caso»: una ricerca su Wikidata (con QLever, il servizio gratuito dell'Università di Friburgo: risponde in 0,3-3 s,
// senza chiave, e si può usare dalle pagine web) dà fino a 500 famosi con nome italiano, genere e foto libera (Commons).
// Nessun filtro (deciso dal proprietario il 2 dic 2026: «non teniamo fuori nessuno»). Si sceglie solo il mondo e il paese.
// Le liste restano sul telefono un giorno; senza rete esce un nome dalla piccola riserva qui sotto (senza foto, col gettone).
// «🔍 Cerca la foto»: Wikipedia in italiano (solo le foto libere delle pagine) e Commons. Niente di nostro viaggia: solo il nome cercato.
(function () {
  "use strict";
  var QL = "https://qlever.dev/api/wikidata";
  var PRE = "PREFIX wd: <http://www.wikidata.org/entity/>\nPREFIX wdt: <http://www.wikidata.org/prop/direct/>\nPREFIX wikibase: <http://wikiba.se/ontology#>\n" +
    "PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>\nPREFIX schema: <http://schema.org/>\n";
  // i mondi: quello che fa una persona (P106) o quando è nata; i cartoni sono personaggi (P31)
  var MONDI = [
    { k: "tutti", n: "Tutti", e: "🎲", q: "" },
    { k: "cinema", n: "Cinema", e: "🎬", q: "?p wdt:P106 ?o . VALUES ?o { wd:Q33999 wd:Q10800557 wd:Q10798782 wd:Q2526255 wd:Q3282637 }" },
    { k: "musica", n: "Musica", e: "🎤", q: "?p wdt:P106 ?o . VALUES ?o { wd:Q177220 wd:Q639669 wd:Q36834 wd:Q2252262 wd:Q488205 wd:Q753110 wd:Q855091 wd:Q130857 wd:Q183945 }" },
    { k: "sport", n: "Sport", e: "⚽", q: "?p wdt:P106 ?o . VALUES ?o { wd:Q937857 wd:Q3665646 wd:Q10833314 wd:Q378622 wd:Q11338576 wd:Q2309784 wd:Q11513337 wd:Q10843402 wd:Q11774891 wd:Q19204627 wd:Q10871364 wd:Q15117302 wd:Q4009406 wd:Q11607585 wd:Q13474373 wd:Q628099 wd:Q13381753 wd:Q15972912 wd:Q13382576 } . { ?p wdt:P54 ?sq } UNION { ?p wdt:P1532 ?pp } UNION { ?p wdt:P641 ?sp }" },
    { k: "tv", n: "TV e web", e: "📺", q: "?p wdt:P106 ?o . VALUES ?o { wd:Q947873 wd:Q13590141 wd:Q245068 wd:Q18545066 wd:Q17125263 wd:Q94791573 wd:Q2906862 wd:Q2722764 }" },
    { k: "storia", n: "Storia", e: "🏛️", q: "?p wdt:P569 ?d . FILTER(YEAR(?d) < 1900)" },
    { k: "cartoni", n: "Cartoni e giochi", e: "🐭", cartoni: 1 }
  ];
  var PAESI = [{ k: "mondo", n: "Tutto il mondo", e: "🌍" }, { k: "italia", n: "Italia", e: "🇮🇹" }];
  var GEN = { m: "FILTER(?gg IN (wd:Q6581097, wd:Q2449503))", f: "FILTER(?gg IN (wd:Q6581072, wd:Q1052281))" };
  var DONNA = { Q6581072: 1, Q1052281: 1 };
  function query(mondo, paese, gen) {
    var M = MONDI.filter(function (x) { return x.k === mondo; })[0] || MONDI[0];
    var g = GEN[gen] || "";
    if (M.cartoni) return PRE + "SELECT ?p (SAMPLE(?n) AS ?nome) (SAMPLE(?gg) AS ?g) (SAMPLE(?im) AS ?img) (MAX(?s) AS ?sl) WHERE {\n" +
      "?p wdt:P31 ?c . VALUES ?c { wd:Q15711870 wd:Q1114461 wd:Q1569167 wd:Q80447738 wd:Q15773347 wd:Q95074 wd:Q15632617 wd:Q15773317 wd:Q3658341 wd:Q2088357 }\n" +
      "?p wikibase:sitelinks ?s . FILTER(?s > 25)\n?p rdfs:label ?n . FILTER(LANG(?n) = \"it\")\n" +
      "?it schema:about ?p ; schema:isPartOf <https://it.wikipedia.org/> .\nOPTIONAL { ?p wdt:P18 ?im } OPTIONAL { ?p wdt:P21 ?gg }\n" + g +
      "\n} GROUP BY ?p ORDER BY DESC(?sl) LIMIT 400";
    return PRE + "SELECT ?p (SAMPLE(?n) AS ?nome) (SAMPLE(?gg) AS ?g) (SAMPLE(?im) AS ?img) (MAX(?s) AS ?sl) WHERE {\n" +
      "?p wdt:P31 wd:Q5 ; wdt:P18 ?im ; wikibase:sitelinks ?s . FILTER(?s > " + (paese === "italia" ? 15 : 40) + ")\n" +
      "?p rdfs:label ?n . FILTER(LANG(?n) = \"it\")\n?it schema:about ?p ; schema:isPartOf <https://it.wikipedia.org/> .\nOPTIONAL { ?p wdt:P21 ?gg }\n" +
      (M.q || "") + "\n" + (paese === "italia" ? "?p wdt:P19/wdt:P17 wd:Q38 ." : "") + "\n" + g +
      "\n} GROUP BY ?p ORDER BY DESC(?sl) LIMIT 500";
  }
  // il nome per la partita: «Wolfgang Amadeus Mozart» → «Mozart»; quelli corti restano interi
  var ROMANI = /^[IVXLCDM]+$/;
  function nomeCorto(n) {
    n = String(n || "").replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
    if (n.length <= 20) return n;
    var dt = /^(\S+) .+? detto (.+)$/.exec(n); // «Lorenzo de' Medici detto il Magnifico» → «Lorenzo il Magnifico»
    if (dt && (dt[1] + " " + dt[2]).length <= 20) return dt[1] + " " + dt[2];
    var di = /^(.+?) (di|da|del|della|dello|dei|degli|delle|d') /.exec(n); // «Madre Teresa di Calcutta» → «Madre Teresa», «Elisabetta II del Regno Unito» → «Elisabetta II»
    if (di && di[1].length <= 20 && di[1].split(" ").length <= 3) return di[1];
    var p = n.split(" ");
    while (p.length > 2 && /^[a-zà-ù]/.test(p[p.length - 1])) p.pop(); // «Alexandre Dumas padre» → «Alexandre Dumas»
    if (p.join(" ").length <= 20) return p.join(" ");
    var u = p[p.length - 1];
    if (p.length >= 2 && u.length >= 4 && /^[A-ZÀ-Ý]/.test(u) && !ROMANI.test(u)) return u;
    return n;
  }
  function fotoDa(img) {
    if (!img) return "";
    var f = String(img).replace(/^https?:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\//, "");
    return "https://commons.wikimedia.org/wiki/Special:FilePath/" + f + "?width=200";
  }
  var LISTE = {}, CODA = {};
  function chiave(mondo, paese, gen) { return [mondo || "tutti", mondo === "cartoni" ? "mondo" : (paese || "mondo"), gen || "x"].join("|"); }
  function leggi(k) {
    if (LISTE[k]) return LISTE[k];
    try { var x = JSON.parse(localStorage.getItem("sg-arena-famosi") || "{}")[k]; if (x && Date.now() - x.t < 864e5 && x.l && x.l.length) return (LISTE[k] = x.l); } catch (e) {}
    return null;
  }
  function salva(k, l) {
    LISTE[k] = l;
    try { var tutto = JSON.parse(localStorage.getItem("sg-arena-famosi") || "{}"); Object.keys(tutto).forEach(function (q) { if (Date.now() - tutto[q].t > 864e5) delete tutto[q]; });
      tutto[k] = { t: Date.now(), l: l }; localStorage.setItem("sg-arena-famosi", JSON.stringify(tutto)); } catch (e) {}
  }
  // cb(lista o null): la lista di un mondo; le richieste uguali aspettano la stessa risposta
  function carica(mondo, paese, gen, cb) {
    var k = chiave(mondo, paese, gen), l = leggi(k);
    if (l) return cb(l);
    if (CODA[k]) return CODA[k].push(cb);
    CODA[k] = [cb];
    var finito = false, fine = function (lista) { if (finito) return; finito = true; var c = CODA[k] || []; delete CODA[k]; c.forEach(function (f) { try { f(lista); } catch (e) {} }); };
    var tempo = setTimeout(function () { fine(null); }, 12000);
    try {
      fetch(QL, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/sparql-results+json" },
        body: "query=" + encodeURIComponent(query(mondo, paese, gen)) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          clearTimeout(tempo);
          var visti = {}, lista = [];
          ((j.results || {}).bindings || []).forEach(function (b) {
            var n = nomeCorto(b.nome && b.nome.value); if (!n || visti[n]) return; visti[n] = 1;
            var g = b.g ? String(b.g.value).split("/").pop() : "";
            lista.push([n, DONNA[g] ? "f" : "m", b.img ? String(b.img.value).replace(/^https?:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\//, "") : "", +(b.sl && b.sl.value) || 1]);
          });
          if (lista.length) salva(k, lista);
          fine(lista.length ? lista : null);
        })
        .catch(function () { clearTimeout(tempo); fine(null); });
    } catch (e) { clearTimeout(tempo); fine(null); }
  }
  // la riserva senza rete: nomi che tutti conoscono, col gettone
  var RISERVA = [["Napoleone", "m", "👑"], ["Cleopatra", "f", "🐍"], ["Leonardo", "m", "🎨"], ["Giulio Cesare", "m", "🏛️"], ["Marie Curie", "f", "🧪"], ["Mozart", "m", "🎻"],
    ["Frida Kahlo", "f", "🌺"], ["Galileo", "m", "🔭"], ["Giovanna d'Arco", "f", "⚔️"], ["Dante", "m", "📜"], ["Colombo", "m", "⛵"], ["Garibaldi", "m", "🧣"],
    ["Caravaggio", "m", "🖌️"], ["Maria Antonietta", "f", "🍰"], ["Totò", "m", "🎩"], ["Sophia Loren", "f", "🎬"], ["Einstein", "m", "💡"], ["Elisabetta I", "f", "👑"],
    ["Michelangelo", "m", "🗿"], ["Nefertiti", "f", "🏺"], ["Marco Polo", "m", "🧭"], ["Rita Levi-Montalcini", "f", "🧠"], ["Verdi", "m", "🎼"], ["Caterina de' Medici", "f", "💍"],
    ["Pelé", "m", "⚽"], ["Serena Williams", "f", "🎾"], ["Elvis", "m", "🎸"], ["Madonna", "f", "🎤"], ["Topolino", "m", "🐭"], ["Wonder Woman", "f", "🦸"],
    ["Sherlock Holmes", "m", "🔎"], ["Lara Croft", "f", "🏹"], ["Super Mario", "m", "🍄"], ["Biancaneve", "f", "🍎"], ["Batman", "m", "🦇"], ["Mulan", "f", "🗡️"]];
  function scegliPeso(l, usati) {
    var ok = l.filter(function (x) { return !usati[x[0].toLowerCase()]; });
    if (!ok.length) ok = l;
    var pesi = ok.map(function (x) { return Math.pow(x[3] || 1, 1.6) * (x[2] ? 1 : .45); }), tot = pesi.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * tot;
    for (var i = 0; i < ok.length; i++) { r -= pesi[i]; if (r <= 0) return ok[i]; }
    return ok[ok.length - 1];
  }
  // cb({ nome, gen, foto, em }): un famoso a caso (usati: { "nome in minuscolo": 1 } da non ripetere)
  function prendi(o, usati, cb) {
    o = o || {}; usati = usati || {};
    carica(o.mondo, o.paese, o.gen, function (l) {
      if (!l || !l.length) {
        var r = RISERVA.filter(function (x) { return (!o.gen || x[1] === o.gen) && !usati[x[0].toLowerCase()]; });
        if (!r.length) r = RISERVA;
        var x = r[Math.floor(Math.random() * r.length)];
        return cb({ nome: x[0], gen: x[1], foto: "", em: x[2], senzaRete: true });
      }
      var y = scegliPeso(l, usati);
      cb({ nome: y[0], gen: y[1], foto: fotoDa(y[2]), em: "" });
    });
  }
  // 🔍 la ricerca della foto: cb([{ src, nome }]) (al massimo 12; le prime dalle pagine di Wikipedia, poi Commons)
  function cercaFoto(q, cb) {
    q = String(q || "").trim(); if (!q) return cb([]);
    var out = [], visti = {}, conta = 0;
    function metti(src, nome) { if (!src || visti[src] || out.length >= 12) return; visti[src] = 1; out.push({ src: src, nome: nome || "" }); }
    function fatto() { if (++conta === 2) cb(out); }
    function prendiJ(url, f) {
      var tm = setTimeout(function () { tm = null; fatto(); }, 9000);
      fetch(url).then(function (r) { return r.json(); }).then(function (j) { if (!tm) return; clearTimeout(tm); try { f(j); } catch (e) {} fatto(); })
        .catch(function () { if (!tm) return; clearTimeout(tm); fatto(); });
    }
    var wiki = [], com = [];
    prendiJ("https://it.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=8&prop=pageimages&piprop=thumbnail&pithumbsize=240&pilicense=free&gsrsearch=" + encodeURIComponent(q), function (j) {
      var p = (j.query || {}).pages || {};
      Object.keys(p).map(function (k) { return p[k]; }).sort(function (a, b) { return (a.index || 0) - (b.index || 0); }).forEach(function (x) { if (x.thumbnail) wiki.push([x.thumbnail.source, x.title]); });
    });
    prendiJ("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url&iiurlwidth=240&gsrsearch=" + encodeURIComponent(q + " filetype:bitmap"), function (j) {
      var p = (j.query || {}).pages || {};
      Object.keys(p).map(function (k) { return p[k]; }).sort(function (a, b) { return (a.index || 0) - (b.index || 0); }).forEach(function (x) { var ii = (x.imageinfo || [])[0]; if (ii && ii.thumburl) com.push([ii.thumburl, ""]); });
    });
    var cbVero = cb; cb = function () { wiki.forEach(function (x) { metti(x[0], x[1]); }); com.forEach(function (x) { metti(x[0], x[1]); }); cbVero(out); };
  }
  window.SGArenaFamosi = { MONDI: MONDI, PAESI: PAESI, prendi: prendi, carica: carica, cercaFoto: cercaFoto, nomeCorto: nomeCorto, query: query, RISERVA: RISERVA };
})();
