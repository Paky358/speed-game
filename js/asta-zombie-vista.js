// 🧟 L'ASTA · il racconto di sopravvivenza, la schermata (3 dic 2026). Disegna UN passo del racconto fatto da SGAstaZombie.gioca:
// in alto gli zaini di tutti (i 4 posti: chi usa cosa adesso, cosa ha perso, chi è ferito, chi è fuori), sotto la carta del momento
// come nell'Arena (chi, con cosa, la frase, com'è finita). Si aggiorna solo quello che cambia: lo stesso nodo passo dopo passo.
// opz: { nomi: [..], gettoni: [ { e, col } ] (l'emoji e il colore di ognuno), conta: nodo per il conto alla rovescia (facoltativo) }
(function (radice) {
  "use strict";
  var POSTI = ["arma", "rifugio", "trasporto", "compagno"];
  var NOMI_POSTO = { arma: "🔪 Arma", rifugio: "🏠 Rifugio", trasporto: "🚗 Trasporto", compagno: "🤝 Compagno" };
  var SPIEGA = { orda: "Arriva un'orda: tocca alle armi.", fuga: "Bisogna scappare: tocca ai mezzi.", fame: "Le scorte sono finite: tocca ai compagni.",
    notte: "Cala il buio: tocca ai rifugi.", assedio: "L'orda bussa ai rifugi.", ferita: "Qualcuno si fa male: tocca ai compagni.",
    panico: "Il panico si diffonde: tocca ai compagni." };
  var TC = { A: "255,194,71", B: "196,205,224", C: "214,140,96" };   // la luce del medaglione: oro, argento, bronzo (come le fasce)

  function el(tag, cls, testo) { var n = document.createElement(tag); if (cls) n.className = cls; if (testo != null) n.textContent = testo; return n; }
  function stile() {
    if (document.getElementById("zb-stile")) return;
    var s = el("style"); s.id = "zb-stile";
    s.textContent = [
      ".zb{position:relative;height:100%;display:flex;flex-direction:column;gap:8px;padding:8px 10px 10px;box-sizing:border-box;font-family:var(--o-tit);color:var(--o-testo);}",
      ".zb-testa{display:flex;align-items:center;gap:8px;min-height:40px;}",
      ".zb-esci{width:38px;height:38px;flex:none;border-radius:12px;border:0;color:#fff;font:inherit;font-weight:900;background:rgba(21,26,46,.85);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);}",
      ".zb-fase{flex:1;min-width:0;font-weight:900;font-size:1.1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".zb-vivi{flex:none;padding:5px 11px;border-radius:99px;background:rgba(21,26,46,.85);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);font-weight:900;font-size:.92rem;}",
      ".zb-vivi small{font-weight:700;color:var(--o-tenue);font-size:.78rem;}",
      // gli zaini
      ".zb-zaini{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:5px;justify-content:center;}",
      ".zb-z{display:flex;align-items:center;gap:8px;padding:4px 8px;border-radius:14px;background:var(--o-carta);box-shadow:inset 0 0 0 1px var(--o-filo);transition:opacity .4s;flex:1 1 0;min-height:0;max-height:62px;}",
      ".zb-zaini.pochi .zb-z{max-height:88px;gap:10px;padding:6px 10px;}.zb-zaini.pochi .zb-g{width:48px;height:48px;font-size:1.7rem;}.zb-zaini.pochi .zb-o{width:46px;height:46px;font-size:1.55rem;}.zb-zaini.pochi .zb-p{gap:6px;}.zb-zaini.pochi .zb-n{font-size:1.05rem;}",
      "@media (max-width:370px){.zb-zaini.pochi .zb-o{width:42px;height:42px;font-size:1.4rem;}.zb-zaini.pochi .zb-p{gap:4px;}}",
      ".zb-z.ora{box-shadow:inset 0 0 0 1.5px var(--n-lampone),0 8px 18px -10px rgba(224,34,90,.7);background:var(--o-carta-viva);}",
      ".zb-z.fuori{opacity:.38;}",
      ".zb-g{flex:none;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.25rem;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 2.5px var(--gc,#fff);position:relative;}",
      ".zb-g .x{position:absolute;inset:0;display:none;align-items:center;justify-content:center;font-size:1.3rem;}",
      ".zb-z.fuori .zb-g .x{display:flex;}.zb-z.fuori .zb-g .e{visibility:hidden;}",
      ".zb-n{flex:1;min-width:0;font-weight:900;font-size:.92rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".zb-n i{font-style:normal;font-size:.85rem;margin-left:3px;}",
      ".zb-p{flex:none;display:flex;gap:4px;}",
      ".zb-o{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.15rem;position:relative;",
        "background:radial-gradient(circle at 50% 40%,rgba(var(--tc),.36),rgba(var(--tc),.06) 66%),rgba(255,255,255,.04);box-shadow:inset 0 0 0 1.5px rgba(var(--tc),.45);transition:transform .3s,opacity .3s;}",
      ".zb-o.vuoto{background:none;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12);border:0;}",
      ".zb-o.perso{opacity:.45;}.zb-o.perso::after{content:'';position:absolute;left:4px;right:4px;top:50%;height:2.5px;border-radius:2px;background:#ff5c7a;transform:rotate(-35deg);}",
      ".zb-o.usa{transform:scale(1.18);box-shadow:inset 0 0 0 2px rgba(var(--tc),.95),0 0 14px rgba(var(--tc),.8);}",
      // la carta del momento
      ".zb-carta{flex:none;position:relative;display:flex;flex-direction:column;gap:10px;padding:12px 14px 12px;border-radius:20px;",
        "background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,0) 50%),var(--o-carta-piena);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 0 0 1px rgba(255,255,255,.1),0 16px 34px -16px rgba(0,0,0,.9);}",
      ".zb-c-testa{display:flex;align-items:center;gap:8px;}",
      ".zb-chip{display:inline-flex;align-items:center;gap:5px;padding:4px 11px;border-radius:99px;font-weight:900;font-size:.86rem;background:rgba(255,194,71,.12);color:var(--n-monete);box-shadow:inset 0 0 0 1.5px rgba(255,194,71,.55);}",
      ".zb-num{margin-left:auto;font-weight:900;font-size:.86rem;color:var(--o-tenue);}",
      ".zb-chi{display:flex;align-items:center;justify-content:center;gap:16px;min-height:86px;}",
      ".zb-chi .zb-g{width:70px;height:70px;font-size:2.4rem;box-shadow:inset 0 0 0 3.5px var(--gc,#fff);}",
      ".zb-chi .zb-o{width:70px;height:70px;font-size:2.3rem;}",
      ".zb-chi .zb-o svg{width:60%;height:60%;}",
      ".zb-chi .zb-con{font-size:1.2rem;color:var(--o-tenue);}",
      ".zb-ogg{margin-top:-4px;text-align:center;font-size:.8rem;font-weight:800;color:var(--o-tenue);}",
      ".zb-frase{font-size:1.14rem;line-height:1.35;font-weight:600;min-height:3.9em;}",
      ".zb-frase b{font-weight:900;color:#fff;}",
      ".zb-frase .bt{display:block;margin-top:4px;font-size:.96rem;font-weight:700;color:var(--o-tenue);}",
      ".zb-es{align-self:flex-start;display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;font-weight:900;font-size:.92rem;}",
      ".zb-es.ok{background:rgba(62,224,168,.14);color:#4fe8b2;box-shadow:inset 0 0 0 1.5px rgba(62,224,168,.5);}",
      ".zb-es.cava{background:rgba(255,194,71,.12);color:var(--n-monete);box-shadow:inset 0 0 0 1.5px rgba(255,194,71,.5);}",
      ".zb-es.male{background:rgba(224,34,90,.18);color:#ff7a9c;box-shadow:inset 0 0 0 1.5px rgba(255,79,134,.55);}",
      ".zb-att{position:absolute;top:-11px;right:14px;padding:3px 10px;border-radius:99px;font-weight:800;font-size:.74rem;background:#2a1830;color:#ffb36b;box-shadow:inset 0 0 0 1px rgba(255,154,74,.55);max-width:70%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".zb-piede{display:flex;align-items:center;gap:10px;margin-top:2px;}",
      ".zb-nav{width:46px;height:46px;flex:none;border-radius:50%;border:0;color:#fff;font-size:1.1rem;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);}",
      ".zb-pall{flex:1;display:flex;justify-content:center;flex-wrap:wrap;gap:4px;}",
      ".zb-pall i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.18);}.zb-pall i.ok{background:rgba(255,255,255,.45);}.zb-pall i.on{width:16px;border-radius:4px;background:var(--o-oro);}",
      // la fase: la carta grande col titolo
      ".zb-carta.fase{align-items:center;text-align:center;gap:6px;padding:20px 14px 14px;}",
      ".zb-carta.fase .em{font-size:3rem;line-height:1;}",
      ".zb-carta.fase .t{font-size:1.5rem;font-weight:900;}",
      ".zb-carta.fase .s{font-size:1rem;font-weight:700;color:var(--o-tenue);}",
      ".zb-carta.fase .zb-piede{align-self:stretch;}",
      ".zb.notte{--zb-cielo:rgba(79,110,255,.18);}",
      ".zb-carta.fine{align-items:center;text-align:center;}",
      ".zb-carta.fine .zb-g{width:92px;height:92px;font-size:3.1rem;box-shadow:inset 0 0 0 4px var(--gc,#fff),0 0 34px rgba(255,194,71,.5);}",
      ".zb-carta.fine .t{font-size:1.45rem;font-weight:900;color:var(--n-monete);}",
      ".zb-carta.deciso{box-shadow:inset 0 0 0 1.5px rgba(255,194,71,.6),0 16px 34px -16px rgba(0,0,0,.9);}",
      ".zb-carta.deciso .zb-chip{background:rgba(224,34,90,.18);color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,79,134,.6);}"
    ].join("");
    document.head.appendChild(s);
  }

  // lo stato degli zaini al passo i: rifà dall'inizio gli effetti dei momenti fino a i (compreso)
  function statoAl(r, i, n) {
    var S = []; for (var k = 0; k < n; k++) S.push({ fuori: false, ferito: false, persi: {} });
    for (var j = 0; j <= i && j < r.momenti.length; j++) {
      var m = r.momenti[j]; if (m.k !== "m") continue;
      var s = S[m.chi];
      if (m.fuori) s.fuori = true;
      if (m.eff === "ferito") s.ferito = true;
      if (m.cura) s.ferito = false;
      if ((m.eff === "perde" || m.eff === "scappa") && m.ogg) s.persi[m.posto] = (s.persi[m.posto] || 0) + 1;
    }
    return S;
  }
  // l'oggetto di un posto all'inizio (gli zaini finali dicono cosa è rimasto e cosa si è perso; all'inizio c'erano tutti e due)
  function oggettiDi(z) {
    return POSTI.map(function (p) { var x = z.posti.filter(function (q) { return q.posto === p; })[0] || {}; return [x.perso, x.ogg].filter(Boolean); });
  }
  // un'emoji che il telefono non sa disegnare (le più nuove sui telefoni vecchi): ✨ al posto del quadratino vuoto (come nel gioco)
  var EMO_OK = {}, EMO_VUOTO = null;
  function emojiVa(e) {
    if (!e || EMO_OK[e] != null) return e ? EMO_OK[e] : true;
    var ok = true;
    try {
      var c = document.createElement("canvas"); c.width = 24; c.height = 24;
      var x = c.getContext("2d"), px = function (t) { x.clearRect(0, 0, 24, 24); x.fillText(t, 2, 2); return Array.prototype.join.call(x.getImageData(0, 0, 24, 24).data, ","); };
      x.textBaseline = "top"; x.font = "18px sans-serif"; x.fillStyle = "#000";
      if (EMO_VUOTO == null) EMO_VUOTO = px(String.fromCodePoint(0x10FFFD));
      ok = px(e) !== EMO_VUOTO;
    } catch (er) {}
    return (EMO_OK[e] = ok);
  }
  function emojiHTML(e) {
    if (/^svg:/.test(e || "")) { var svg = radice.SG_ICONE && radice.SG_ICONE[e]; return svg || "🔫"; }
    return null;
  }
  function medaglione(o, cls) {
    var n = el("span", "zb-o" + (cls ? " " + cls : ""));
    if (!o) { n.classList.add("vuoto"); return n; }
    n.style.setProperty("--tc", TC[o.tier] || TC.C);
    var h = emojiHTML(o.emoji); if (h) n.innerHTML = h; else n.textContent = emojiVa(o.emoji) ? o.emoji : "✨";
    return n;
  }
  function gettone(g) { var n = el("span", "zb-g"); n.style.setProperty("--gc", g.col); n.appendChild(el("span", "e", g.e)); n.appendChild(el("span", "x", "💀")); return n; }
  function nomeB(frase, nome) {   // il nome in grassetto dentro la frase
    var f = document.createDocumentFragment(), pz = frase.split(nome);
    pz.forEach(function (t, i) { if (i) f.appendChild(el("b", null, nome)); f.appendChild(document.createTextNode(t)); });
    return f;
  }
  function esito(m, nome) {
    if (m.es === "ok") return ["ok", m.cura ? "💚 " + nome + " guarisce" : "✅ " + nome + " si salva"];
    if (m.es === "male") return ["male", "💀 " + nome + " è fuori"];
    if (m.eff === "ferito") return ["cava", "🩹 " + nome + ": una ferita"];
    if (m.eff === "scappa") return ["cava", "🏃 Il compagno scappa"];
    return ["cava", "❌ " + nome + " perde " + (m.posto === "rifugio" ? "il rifugio" : m.posto === "trasporto" ? "il mezzo" : "l'arma")];
  }

  // monta: box (il nodo dove disegnare), r (il racconto), opz → { vai(i), n }
  function monta(box, r, opz) {
    stile();
    opz = opz || {};
    var G = opz.gettoni, nomi = r.nomi, N = nomi.length;
    var root = el("div", "zb oro"); box.appendChild(root);
    var testa = el("div", "zb-testa"), esci = el("button", "zb-esci", "‹"), fase = el("div", "zb-fase"), vivi = el("div", "zb-vivi");
    testa.appendChild(esci); testa.appendChild(fase); testa.appendChild(vivi); root.appendChild(testa);
    var zaini = el("div", "zb-zaini" + (N <= 4 ? " pochi" : "")); root.appendChild(zaini);
    var righe = r.zaini.map(function (z, i) {
      var riga = el("div", "zb-z"), g = gettone(G[i]), nm = el("div", "zb-n"), p = el("div", "zb-p");
      nm.appendChild(document.createTextNode(nomi[i])); var fer = el("i", null, ""); nm.appendChild(fer);
      var ogg = oggettiDi(z), slot = ogg.map(function (l) { var x = medaglione(l[0]); p.appendChild(x); return { n: x, l: l }; });
      riga.appendChild(g); riga.appendChild(nm); riga.appendChild(p); zaini.appendChild(riga);
      return { riga: riga, fer: fer, slot: slot };
    });
    var carta = el("div", "zb-carta"); root.appendChild(carta);
    // i passi: i momenti e le fasi, poi il finale, il momento che ha deciso, gli zaini
    var passi = r.momenti.map(function (m, i) { return { k: m.k, i: i }; });
    passi.push({ k: "deciso", i: r.deciso });
    var faseOra = null;
    function vai(p) {
      var P = passi[p], m = r.momenti[P.i], S = statoAl(r, P.k === "deciso" ? r.momenti.length : P.i, N);
      for (var q = P.i; q >= 0; q--) if (r.momenti[q].k === "fase") { faseOra = r.momenti[q]; break; }
      fase.textContent = P.k === "fine" || P.k === "deciso" ? "🌅 L'alba" : (faseOra.notte ? "🌙 Notte " : "☀️ Giorno ") + faseOra.g;
      root.classList.toggle("notte", !!(faseOra && faseOra.notte));
      var nv = S.filter(function (s) { return !s.fuori; }).length;
      vivi.innerHTML = ""; vivi.appendChild(document.createTextNode("🧍 " + nv + " ")); vivi.appendChild(el("small", null, nv === 1 ? "in piedi" : "in piedi"));
      // gli zaini
      righe.forEach(function (R0, i) {
        var s = S[i];
        R0.riga.classList.toggle("fuori", s.fuori);
        R0.riga.classList.toggle("ora", !!(m && m.k === "m" && m.chi === i && P.k !== "deciso") || (P.k === "fine" && m.chi === i));
        R0.fer.textContent = s.ferito ? "🩹" : "";
        R0.slot.forEach(function (sl, k) {
          var posto = POSTI[k], persi = s.persi[posto] || 0, ora = sl.l[Math.min(persi, sl.l.length - 1)], nuovo = medaglione(persi >= sl.l.length ? sl.l[sl.l.length - 1] : ora, persi >= sl.l.length ? "perso" : "");
          if (m && m.k === "m" && m.chi === i && m.posto === posto && P.k !== "deciso") nuovo.classList.add("usa");
          sl.n.replaceWith(nuovo); sl.n = nuovo;
        });
      });
      // la carta
      carta.className = "zb-carta"; carta.innerHTML = "";
      var tot = passi.length;
      function piede() {
        var pd = el("div", "zb-piede"), a = el("button", "zb-nav", "◀"), b = el("button", "zb-nav", "▶"), pl = el("div", "zb-pall");
        a.onclick = function () { if (p > 0) vai(p - 1); }; b.onclick = function () { if (p < tot - 1) vai(p + 1); };
        for (var z = 0; z < Math.min(tot, 30); z++) { var on = Math.round(p / Math.max(1, tot - 1) * (Math.min(tot, 30) - 1)); pl.appendChild(el("i", z < on ? "ok" : z === on ? "on" : "")); }
        pd.appendChild(a); pd.appendChild(pl); pd.appendChild(b); return pd;
      }
      if (P.k === "fase") {
        carta.classList.add("fase");
        carta.appendChild(el("div", "em", m.e));
        carta.appendChild(el("div", "t", (m.notte ? "Notte " : "Giorno ") + m.g + " · " + m.nome));
        carta.appendChild(el("div", "s", SPIEGA[m.tipo]));
      } else if (P.k === "m" || P.k === "deciso") {
        var mm = r.momenti[P.i];
        if (P.k === "deciso") carta.classList.add("deciso");
        var ct = el("div", "zb-c-testa");
        ct.appendChild(el("span", "zb-chip", P.k === "deciso" ? "🎬 Il momento che ha deciso" : NOMI_POSTO[mm.posto]));
        if (P.k !== "deciso") ct.appendChild(el("span", "zb-num", (p + 1) + " / " + tot));
        carta.appendChild(ct);
        if (mm.att) carta.appendChild(el("div", "zb-att", "📢 Il rumore di prima: " + mm.att.toLowerCase()));
        // senza l'oggetto (perso prima, o il compagno scappato): si vede quello che non c'è più, sbarrato
        var vuoto = !mm.ogg && (((r.zaini[mm.chi] || {}).posti || []).filter(function (q) { return q.posto === mm.posto; })[0] || {}).perso;
        var chi = el("div", "zb-chi"); chi.appendChild(gettone(G[mm.chi])); chi.appendChild(el("span", "zb-con", "+")); chi.appendChild(medaglione(mm.ogg || vuoto, mm.ogg ? "" : "perso"));
        carta.appendChild(chi);
        carta.appendChild(el("div", "zb-ogg", mm.ogg ? mm.ogg.nome : vuoto ? "Senza più: " + vuoto.nome : "Niente"));
        var fr = el("div", "zb-frase"); fr.appendChild(nomeB(mm.fatto, nomi[mm.chi]));
        if (mm.battuta) { var bt = el("span", "bt"); bt.appendChild(nomeB(mm.battuta, nomi[mm.chi])); fr.appendChild(bt); }
        carta.appendChild(fr);
        var es = esito(mm, nomi[mm.chi]); carta.appendChild(el("div", "zb-es " + es[0], es[1]));
      } else if (P.k === "fine") {
        carta.classList.add("fine");
        carta.appendChild(gettone(G[m.chi]));
        carta.appendChild(el("div", "t", "🏆 " + nomi[m.chi] + " sopravvive!"));
        var ff = el("div", "zb-frase"); ff.appendChild(nomeB(m.fatto, nomi[m.chi]));
        if (m.battuta) { var b2 = el("span", "bt"); b2.appendChild(nomeB(m.battuta, nomi[m.chi])); ff.appendChild(b2); }
        carta.appendChild(ff);
      }
      carta.appendChild(piede());
    }
    vai(0);
    return { vai: vai, n: passi.length, passi: passi };
  }

  var API = { monta: monta };
  radice.SGAstaZombieVista = API;
})(typeof window !== "undefined" ? window : this);
