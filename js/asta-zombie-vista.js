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
      // (nel gioco) la schermata dell'Asta col racconto: alta come lo schermo, niente testata né piede, il racconto prende tutto
      ".schermata.as-zb{height:var(--alt,100dvh);max-height:var(--alt,100dvh);min-height:0;padding:0;display:flex;flex-direction:column;overflow:hidden;}",
      ".schermata.as-zb>.testa,.schermata.as-zb>.piede{display:none;}.schermata.as-zb>.contenuto{flex:1 1 0;min-height:0;padding:0;margin:0;overflow:hidden;display:flex;flex-direction:column;}.schermata.as-zb>.contenuto>.zb{flex:1 1 auto;height:auto;min-height:0;}",
      ".schermata.as-zb.as-targa{padding-bottom:calc(60px + env(safe-area-inset-bottom));}",
      ".zb{position:relative;height:100%;display:flex;flex-direction:column;gap:8px;padding:8px 10px 10px;box-sizing:border-box;font-family:var(--o-tit);color:var(--o-testo);}",
      ".zb-testa{display:flex;align-items:center;gap:8px;min-height:40px;}",
      ".zb-esci{width:38px;height:38px;flex:none;border-radius:12px;border:0;color:#fff;font:inherit;font-weight:900;background:rgba(21,26,46,.85);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);}",
      ".zb-fase{flex:1;min-width:0;font-weight:900;font-size:1.1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".zb-vivi{flex:none;padding:5px 11px;border-radius:99px;background:rgba(21,26,46,.85);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);font-weight:900;font-size:.92rem;}",
      ".zb-vivi small{font-weight:700;color:var(--o-tenue);font-size:.78rem;}",
      // gli zaini (3 dic 2026 sera, il proprietario: «vedo un ombrello, vedo un albero e non capisco nulla… togliamo le emoticon di ognuno
      // di noi, rimane solamente il nome più in alto… schede con la figura dell'oggetto e che cos'è l'oggetto»): il nome intero sopra, sotto
      // 4 schede (2 per riga) con la figura e il nome scritto. Cinque misure (lx, l0, l1, l2, l3: le sceglie misura() secondo lo spazio, la più grande che ci sta), se non basta
      // la più piccola gli zaini scorrono. Chi è fuori diventa una riga sola col nome e le figure piccole.
      ".zb-zaini{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:6px;justify-content:flex-start;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;--th:44px;--te:26px;--tf:11.5px;--tl:3;}",
      ".zb-zaini.lx{--th:84px;--te:46px;--tf:15px;--tl:3;gap:10px;}.zb-zaini.l0{--th:68px;--te:38px;--tf:13.5px;--tl:3;gap:8px;}",
      ".zb-zaini.lx .zb-n{font-size:1.25rem;}.zb-zaini.l0 .zb-n{font-size:1.1rem;}.zb-zaini.lx .zb-z,.zb-zaini.l0 .zb-z{gap:7px;padding:9px 10px 10px;}.zb-zaini.lx .zb-p,.zb-zaini.l0 .zb-p{gap:7px;}.zb-zaini.lx .zb-t,.zb-zaini.l0 .zb-t{gap:10px;padding:0 10px 0 8px;border-radius:14px;}",
      ".zb-zaini.l1{--th:56px;--te:32px;--tf:12.5px;--tl:3;}.zb-zaini.l2{--th:46px;--te:27px;--tf:11.5px;--tl:3;}.zb-zaini.l3{--th:36px;--te:22px;--tf:10.5px;--tl:2;}",
      ".zb-zaini::-webkit-scrollbar{display:none;}",
      ".zb-z{flex:none;display:flex;flex-direction:column;gap:5px;padding:7px 8px 8px;border-radius:14px;background:var(--o-carta);box-shadow:inset 0 0 0 1px var(--o-filo);transition:opacity .4s;}",
      ".zb-z.ora{box-shadow:inset 0 0 0 1.5px var(--n-lampone),0 8px 18px -10px rgba(224,34,90,.7);background:var(--o-carta-viva);}",
      ".zb-n{font-weight:900;font-size:.98rem;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 2px;}",
      ".zb-n .pt{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--gc,#fff);margin-right:7px;vertical-align:1px;}",
      ".zb-n i{font-style:normal;font-size:.88rem;margin-left:4px;}",
      ".zb-p{display:grid;grid-template-columns:1fr 1fr;gap:5px;}",
      ".zb-t{height:var(--th);min-width:0;display:flex;align-items:center;gap:7px;padding:0 8px 0 6px;border-radius:11px;position:relative;box-sizing:border-box;",
        "background:radial-gradient(circle at 18% 50%,rgba(var(--tc),.24),rgba(var(--tc),.05) 60%),rgba(255,255,255,.03);box-shadow:inset 0 0 0 1.5px rgba(var(--tc),.42);transition:box-shadow .3s,opacity .3s;}",
      ".zb-t .em{flex:none;width:var(--te);height:var(--te);display:flex;align-items:center;justify-content:center;font-size:calc(var(--te) * .82);line-height:1;position:relative;}",
      ".zb-t .em svg{width:88%;height:88%;}",
      ".zb-t .nm{flex:1;min-width:0;font-size:var(--tf);line-height:1.17;font-weight:800;color:var(--o-testo);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:var(--tl);overflow:hidden;overflow-wrap:break-word;}",
      ".zb-t.vuoto{background:none;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12);}.zb-t.vuoto .nm{color:var(--o-tenue);}",
      ".zb-t.usa{box-shadow:inset 0 0 0 2.5px rgba(var(--tc),1),0 0 16px rgba(var(--tc),.75);background:radial-gradient(circle at 18% 50%,rgba(var(--tc),.42),rgba(var(--tc),.12) 70%),rgba(255,255,255,.05);}",
      ".zb-t.perso{opacity:.5;}.zb-t.perso .nm{text-decoration:line-through;text-decoration-color:#ff5c7a;text-decoration-thickness:2px;}",
      ".zb-t.perso .em::after{content:'';position:absolute;left:0;right:0;top:50%;height:2.5px;border-radius:2px;background:#ff5c7a;transform:rotate(-35deg);}",
      ".zb-z.fuori{opacity:.42;flex-direction:row;align-items:center;gap:8px;padding:6px 10px;}",
      ".zb-z.fuori .zb-n{flex:1;}.zb-z.fuori .zb-p{display:flex;gap:4px;flex:none;}",
      ".zb-z.fuori .zb-t{height:24px;width:24px;padding:0;background:none;box-shadow:none;}.zb-z.fuori .zb-t .nm{display:none;}.zb-z.fuori .zb-t .em{width:22px;height:22px;font-size:18px;}",
      ".zb-o{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.15rem;position:relative;",
        "background:radial-gradient(circle at 50% 40%,rgba(var(--tc),.36),rgba(var(--tc),.06) 66%),rgba(255,255,255,.04);box-shadow:inset 0 0 0 1.5px rgba(var(--tc),.45);transition:transform .3s,opacity .3s;}",
      ".zb-o.vuoto{background:none;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12);border:0;}",
      ".zb-o.perso{opacity:.45;}.zb-o.perso::after{content:'';position:absolute;left:4px;right:4px;top:50%;height:2.5px;border-radius:2px;background:#ff5c7a;transform:rotate(-35deg);}",
      ".zb-g{flex:none;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.25rem;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 2.5px var(--gc,#fff);position:relative;}",
      ".zb-g .x{position:absolute;inset:0;display:none;align-items:center;justify-content:center;font-size:1.3rem;}",
      // la carta del momento
      ".zb-carta{flex:none;position:relative;display:flex;flex-direction:column;gap:8px;padding:12px 14px 12px;border-radius:20px;",
        "background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,0) 50%),var(--o-carta-piena);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 0 0 1px rgba(255,255,255,.1),0 16px 34px -16px rgba(0,0,0,.9);}",
      ".zb-c-testa{display:flex;align-items:center;gap:8px;}",
      ".zb-chip{display:inline-flex;align-items:center;gap:5px;padding:4px 11px;border-radius:99px;font-weight:900;font-size:.86rem;background:rgba(255,194,71,.12);color:var(--n-monete);box-shadow:inset 0 0 0 1.5px rgba(255,194,71,.55);}",
      ".zb-num{margin-left:auto;font-weight:900;font-size:.86rem;color:var(--o-tenue);}",
      ".zb-chi{display:flex;align-items:center;justify-content:center;gap:14px;min-height:64px;}",
      ".zb-chi .zb-g{width:60px;height:60px;font-size:2.05rem;box-shadow:inset 0 0 0 3px var(--gc,#fff);}",
      ".zb-chi .zb-o{width:60px;height:60px;font-size:1.95rem;}",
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
      ".zb-att{width:fit-content;margin:-2px auto 0;padding:3px 10px;border-radius:12px;font-weight:800;font-size:.74rem;line-height:1.25;background:#2a1830;color:#ffb36b;box-shadow:inset 0 0 0 1px rgba(255,154,74,.55);max-width:100%;box-sizing:border-box;text-align:center;}",
      ".zb-piede{display:flex;align-items:center;gap:10px;margin-top:2px;}",
      ".zb-corpo{flex:1 1 auto;display:flex;flex-direction:column;gap:8px;}.zb-carta.fase .zb-corpo,.zb-carta.fine .zb-corpo{justify-content:center;}.zb-carta.fase .zb-corpo,.zb-carta.fine .zb-corpo{align-items:center;text-align:center;gap:6px;}",
      ".zb-mid{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;}.zb-mid .zb-dice{font-size:.8rem;}",
      ".zb-nav:disabled{opacity:.3;}.zb-nav.via{visibility:hidden;}",
      ".zb-torna{position:relative;border:0;border-radius:99px;padding:9px 16px;font:inherit;font-weight:900;font-size:.9rem;color:#fff;background:var(--n-lampone);box-shadow:0 6px 16px -6px rgba(224,34,90,.7);}",
      ".zb-nuovo{position:absolute;right:-6px;top:-13px;padding:2px 7px;border-radius:99px;background:#ffc247;color:#0d1020;font-size:.66rem;font-weight:900;line-height:1.3;}",
      ".zb-dice{font-size:.84rem;font-weight:800;color:var(--o-tenue);text-align:center;}.zb-dice.zb-lampo{animation:zbLampo .9s;}@keyframes zbLampo{0%,60%{color:#fff;transform:scale(1.08);}100%{transform:none;}}",
      ".zb-carta.dietro{box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.25),0 16px 34px -16px rgba(0,0,0,.9);}",
      ".zb-g .e{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;overflow:hidden;}.zb-g .e img{width:100%;height:100%;object-fit:cover;}",
      ".zb-nav{width:46px;height:46px;flex:none;border-radius:50%;border:0;color:#fff;font-size:1.1rem;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);}",
      ".zb-pall{display:flex;justify-content:center;flex-wrap:wrap;gap:4px;}",
      ".zb-pall i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.18);}.zb-pall i.ok{background:rgba(255,255,255,.45);}.zb-pall i.on{width:16px;border-radius:4px;background:var(--o-oro);}",
      // la fase: la carta grande col titolo
      ".zb-carta.fase{align-items:center;text-align:center;gap:6px;padding:20px 14px 14px;}",
      ".zb-carta.fase .em{font-size:3rem;line-height:1;}",
      ".zb-carta.fase .t{font-size:1.5rem;font-weight:900;}",
      ".zb-carta.fase .s{font-size:1rem;font-weight:700;color:var(--o-tenue);}",
      ".zb-carta.fase .zb-piede{align-self:stretch;}",
      ".zb.notte{--zb-cielo:rgba(79,110,255,.18);}",
      ".zb-carta.fine{align-items:center;text-align:center;}.zb-carta .zb-piede{align-self:stretch;}",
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
  // la scheda di un oggetto nello zaino: la figura e il nome scritto (cls: "perso", "usa"); niente oggetto = scheda vuota
  function scheda(o, cls) {
    var n = el("span", "zb-t" + (cls ? " " + cls : "")), f = el("span", "em"), nm = el("span", "nm");
    if (!o) { n.classList.add("vuoto"); nm.textContent = "—"; n.appendChild(f); n.appendChild(nm); return n; }
    n.style.setProperty("--tc", TC[o.tier] || TC.C);
    var h = emojiHTML(o.emoji); if (h) f.innerHTML = h; else f.textContent = emojiVa(o.emoji) ? o.emoji : "✨";
    nm.textContent = o.nome; n.title = o.nome;
    n.appendChild(f); n.appendChild(nm); return n;
  }
  // il gettone di chi gioca: la faccia la dà il gioco (opz.faccia(i): un nodo, la sua immagine), se no un'emoji; il contorno del suo colore
  function gettone(G, i) {
    var g = G(i), n = el("span", "zb-g"); n.style.setProperty("--gc", g.col || "#fff");
    var f = el("span", "e");
    if (g.nodo) f.appendChild(g.nodo); else f.textContent = g.e || "🙂";
    n.appendChild(f); n.appendChild(el("span", "x", "💀")); return n;
  }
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
  // (prima del 3 dic 2026 sera) quanto restava un passo sullo schermo prima di andare avanti da soli: oggi si va avanti solo col tocco
  function passoMs(r, P) {
    if (P.k === "fase") return 2600;
    if (P.k === "fine") return 7000;
    if (P.k === "deciso") return 7000;
    var m = r.momenti[P.i], tx = m.fatto + " " + (m.battuta || "");
    return Math.max(4200, Math.min(9000, 2300 + tx.length * 46)) + (m.fuori ? 600 : 0);
  }
  function passiDi(r) { var l = r.momenti.map(function (m, i) { return { k: m.k, i: i }; }); if ((r.momenti[r.deciso] || {}).k === "m") l.push({ k: "deciso", i: r.deciso }); return l; }   // (con l'elicottero il finale è già il momento che decide)

  // monta: box (il nodo dove disegnare), r (il racconto), opz:
  //   faccia(i) → { nodo | e, col }: la faccia e il colore di ognuno
  //   avanti(p): manda avanti il racconto dal passo p (null = lo manda avanti un altro, chi(): online gli ospiti)
  //   onEsci(): il tasto ‹
  // → { live(p): dove è arrivato il racconto (ognuno può guardare indietro sul suo telefono), n: quanti passi, passi, vai, root }
  // (3 dic 2026 sera) Niente tempo: il racconto va avanti SOLO col tocco (▶ o il dito) di chi lo manda avanti.
  function monta(box, r, opz) {
    stile();
    opz = opz || {};
    var G = opz.faccia || function (i) { return { e: "🙂", col: "#fff" }; }, nomi = r.nomi, N = nomi.length;
    var root = el("div", "zb oro"); box.appendChild(root);
    var testa = el("div", "zb-testa"), esci = el("button", "zb-esci", "‹"), fase = el("div", "zb-fase"), vivi = el("div", "zb-vivi");
    esci.onclick = function () { if (opz.onEsci) opz.onEsci(); };
    testa.appendChild(esci); testa.appendChild(fase); testa.appendChild(vivi); root.appendChild(testa);
    // gli zaini: il nome (col puntino del suo colore) e sotto le 4 schede
    var zaini = el("div", "zb-zaini l2"); root.appendChild(zaini);
    var righe = r.zaini.map(function (z, i) {
      var riga = el("div", "zb-z"), nm = el("div", "zb-n"), p = el("div", "zb-p"), pt = el("span", "pt"), nt = document.createTextNode(nomi[i]), fer = el("i", null, "");
      pt.style.setProperty("--gc", (G(i) || {}).col || "#fff");
      nm.appendChild(pt); nm.appendChild(nt); nm.appendChild(fer);
      var slot = oggettiDi(z).map(function (l) { var x = scheda(l[0]); p.appendChild(x); return { n: x, l: l, k: "" }; });
      riga.appendChild(nm); riga.appendChild(p); zaini.appendChild(riga);
      return { riga: riga, nt: nt, fer: fer, slot: slot, k: "" };
    });
    var carta = el("div", "zb-carta"); root.appendChild(carta);
    var corpo = el("div", "zb-corpo"); carta.appendChild(corpo);
    // ◀ ▶ in fondo alla carta; al centro i puntini, o «Torna al punto» (con «Nuovo ▶») quando si guarda indietro
    var pd = el("div", "zb-piede"), bInd = el("button", "zb-nav", "◀"), mid = el("div", "zb-mid"), bAv = el("button", "zb-nav", "▶"), pl = el("div", "zb-pall");
    var bTorna = el("button", "zb-torna", "▶ Torna al punto"), nuovo = el("span", "zb-nuovo", "Nuovo ▶"), dice = el("div", "zb-dice", "");
    bInd.setAttribute("aria-label", "Indietro"); bAv.setAttribute("aria-label", "Avanti");
    mid.appendChild(pl); pd.appendChild(bInd); pd.appendChild(mid); pd.appendChild(bAv); carta.appendChild(pd);
    var passi = passiDi(r), tot = passi.length, NV = { i: 0, live: 0, nuovo: 0, da: Date.now(), tm: null, misura: "" };
    function guardoDietro() { return NV.i < NV.live; }
    // la carta del momento (anche per misurare la più alta: misura())
    function disegnaCarta(p) {
      var P = passi[p], m = r.momenti[P.i];
      carta.className = "zb-carta"; corpo.innerHTML = "";
      if (P.k === "fase") {
        carta.classList.add("fase");
        corpo.appendChild(el("div", "em", m.e));
        corpo.appendChild(el("div", "t", (m.notte ? "Notte " : "Giorno ") + m.g + " · " + m.nome));
        corpo.appendChild(el("div", "s", SPIEGA[m.tipo]));
      } else if (P.k === "m" || P.k === "deciso") {
        var mm = r.momenti[P.i];
        if (P.k === "deciso") carta.classList.add("deciso");
        var ct = el("div", "zb-c-testa");
        ct.appendChild(el("span", "zb-chip", P.k === "deciso" ? "🎬 Il momento che ha deciso" : NOMI_POSTO[mm.posto]));
        if (P.k !== "deciso") ct.appendChild(el("span", "zb-num", (p + 1) + " / " + tot));
        corpo.appendChild(ct);
        if (mm.att) corpo.appendChild(el("div", "zb-att", "📢 Il rumore di prima: " + mm.att.toLowerCase()));
        // senza l'oggetto (perso prima, o il compagno scappato): si vede quello che non c'è più, sbarrato
        var vuoto = !mm.ogg && (((r.zaini[mm.chi] || {}).posti || []).filter(function (q2) { return q2.posto === mm.posto; })[0] || {}).perso;
        var chi = el("div", "zb-chi"); chi.appendChild(gettone(G, mm.chi)); chi.appendChild(el("span", "zb-con", "+")); chi.appendChild(medaglione(mm.ogg || vuoto, mm.ogg ? "" : "perso"));
        corpo.appendChild(chi);
        corpo.appendChild(el("div", "zb-ogg", mm.ogg ? mm.ogg.nome : vuoto ? "Senza più: " + vuoto.nome : "Niente"));
        var fr = el("div", "zb-frase"); fr.appendChild(nomeB(mm.fatto, nomi[mm.chi]));
        if (mm.battuta) { var bt = el("span", "bt"); bt.appendChild(nomeB(mm.battuta, nomi[mm.chi])); fr.appendChild(bt); }
        corpo.appendChild(fr);
        var es = esito(mm, nomi[mm.chi]); corpo.appendChild(el("div", "zb-es " + es[0], es[1]));
      } else if (P.k === "fine") {
        carta.classList.add("fine");
        corpo.appendChild(gettone(G, m.chi));
        corpo.appendChild(el("div", "t", "🏆 " + nomi[m.chi] + " sopravvive!"));
        var ff = el("div", "zb-frase"); ff.appendChild(nomeB(m.fatto, nomi[m.chi]));
        if (m.battuta) { var b2 = el("span", "bt"); b2.appendChild(nomeB(m.battuta, nomi[m.chi])); ff.appendChild(b2); }
        corpo.appendChild(ff);
      }
    }
    function disegna(p) {
      var P = passi[p], m = r.momenti[P.i], S = statoAl(r, P.k === "deciso" ? r.momenti.length : P.i, N), faseOra = null;
      for (var q = P.i; q >= 0; q--) if (r.momenti[q].k === "fase") { faseOra = r.momenti[q]; break; }
      fase.textContent = P.k === "fine" || P.k === "deciso" || !faseOra ? "🌅 L'alba" : (faseOra.notte ? "🌙 Notte " : "☀️ Giorno ") + faseOra.g;
      var nv = S.filter(function (s) { return !s.fuori; }).length;
      vivi.innerHTML = ""; vivi.appendChild(document.createTextNode("🧍 " + nv + " ")); vivi.appendChild(el("small", null, "in piedi"));
      var oraR = null;
      righe.forEach(function (R0, i) {
        var s = S[i], ora = !!(m && m.k === "m" && m.chi === i && P.k !== "deciso") || (P.k === "fine" && m.chi === i);
        R0.riga.classList.toggle("fuori", s.fuori);
        R0.riga.classList.toggle("ora", ora); if (ora) oraR = R0.riga;
        var tx = (s.fuori ? "💀 " : "") + nomi[i]; if (R0.nt.data !== tx) R0.nt.data = tx;
        R0.fer.textContent = s.ferito && !s.fuori ? "🩹" : "";
        R0.slot.forEach(function (sl, k) {   // (si rifà solo la scheda che cambia: niente lampeggio)
          var posto = POSTI[k], persi = s.persi[posto] || 0, via = persi >= sl.l.length && sl.l.length > 0, o = via ? sl.l[sl.l.length - 1] : sl.l[persi];
          var usa = m && m.k === "m" && m.chi === i && m.posto === posto && P.k !== "deciso", key = (o ? o.nome : "") + "|" + via + "|" + usa;
          if (key === sl.k) return;
          var nuovoN = scheda(o, (via ? "perso" : "") + (usa ? " usa" : ""));
          sl.n.replaceWith(nuovoN); sl.n = nuovoN; sl.k = key;
        });
      });
      disegnaCarta(p);
      pl.innerHTML = "";
      var np = Math.min(tot, 30), on = Math.round(p / Math.max(1, tot - 1) * (np - 1));
      for (var z = 0; z < np; z++) pl.appendChild(el("i", z < on ? "ok" : z === on ? "on" : ""));
      // gli zaini che scorrono: chi gioca adesso sempre in vista (si muove solo la lista, mai la pagina)
      if (oraR && zaini.scrollHeight > zaini.clientHeight + 1) {
        var su = oraR.offsetTop - zaini.offsetTop, giu = su + oraR.offsetHeight;
        if (su < zaini.scrollTop || giu > zaini.scrollTop + zaini.clientHeight) zaini.scrollTo({ top: Math.max(0, su - 6), behavior: "smooth" });
      }
    }
    // le misure, quando la schermata c'è: la carta alta almeno quanto un momento di lunghezza media (così quasi mai salta da un passo
    // all'altro), poi la misura più grande delle schede che ci sta; se non ci sta neanche la più piccola, gli zaini scorrono (dall'alto:
    // non si spostano quando la carta cambia altezza) e chi gioca adesso resta in vista
    function misura() {
      if (!root.isConnected || !root.clientHeight) return;
      var k = root.clientWidth + "x" + root.clientHeight; if (k === NV.misura) return; NV.misura = k;
      carta.style.minHeight = "";
      var lun = function (j) { var x = r.momenti[passi[j].i]; return (x.fatto || "").length + (x.battuta || "").length + (x.att ? 60 : 0); };
      var mm = []; for (var j = 0; j < tot; j++) if (passi[j].k === "m") mm.push(j);
      mm.sort(function (a, b) { return lun(a) - lun(b); });
      var cand = mm.length ? [mm[Math.floor(mm.length * 0.6)]] : [];   // (un momento un po' più lungo della metà: i più lunghi crescono, e gli zaini scorrono)
      var h = 0; cand.forEach(function (j) { disegnaCarta(j); h = Math.max(h, carta.offsetHeight); });
      disegnaCarta(NV.i); carta.classList.toggle("dietro", guardoDietro());
      if (h) carta.style.minHeight = h + "px";
      var base = "zb-zaini ";
      // la misura più grande dove gli zaini ci stanno e nessuna parola va a capo a metà («Rompighiaccio»)
      var cv = document.createElement("canvas").getContext("2d");
      function paroleIntere() {
        var nm = zaini.querySelectorAll(".zb-z:not(.fuori) .zb-t .nm"); if (!nm.length || !cv) return true;
        var cs = getComputedStyle(nm[0]); cv.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
        for (var k = 0; k < nm.length; k++) {
          var w = nm[k].clientWidth, pp = (nm[k].textContent || "").split(/\s+/);
          for (var j = 0; j < pp.length; j++) if (cv.measureText(pp[j]).width > w + 0.5) return false;
        }
        return true;
      }
      ["lx", "l0", "l1", "l2", "l3"].some(function (l) { zaini.className = base + l; return zaini.scrollHeight <= zaini.clientHeight + 1 && paroleIntere(); }) || (zaini.className = base + "l3");
    }
    if (window.ResizeObserver) new ResizeObserver(function () { if (root.isConnected) requestAnimationFrame(misura); }).observe(root);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { NV.misura = ""; misura(); });
    function navMostra() {
      var dietro = guardoDietro();
      bInd.disabled = NV.i <= 0;
      bAv.classList.toggle("via", !dietro && !opz.avanti);
      carta.classList.toggle("dietro", dietro);
      clearTimeout(NV.tm);
      mid.innerHTML = "";
      if (dietro) { mid.appendChild(bTorna); if (NV.nuovo) bTorna.appendChild(nuovo); else if (nuovo.parentNode) bTorna.removeChild(nuovo); }
      else {
        mid.appendChild(pl);
        if (!opz.avanti) { dice.textContent = "⏳ Va avanti " + (opz.chi ? opz.chi() : "chi tiene la partita"); mid.appendChild(dice); }   // (online gli ospiti: chi tocca per tutti)
      }
    }
    function vai(i) { NV.i = Math.max(0, Math.min(NV.live, i)); if (NV.i === NV.live) NV.nuovo = 0; disegna(NV.i); navMostra(); }
    function indietro() { if (NV.i > 0) vai(NV.i - 1); }
    function prossimo() {
      if (guardoDietro()) return vai(NV.i + 1);
      if (Date.now() - NV.da < 450) return;   // (un doppio tocco non salta un momento)
      if (opz.avanti) return opz.avanti(NV.live);
      dice.classList.remove("zb-lampo"); void dice.offsetWidth; dice.classList.add("zb-lampo");
    }
    bInd.onclick = function (e) { e.stopPropagation(); indietro(); };
    bAv.onclick = function (e) { e.stopPropagation(); prossimo(); };
    bTorna.onclick = function (e) { e.stopPropagation(); vai(NV.live); };
    // scorrere col dito: a sinistra avanti, a destra indietro (non sopra gli zaini che scorrono in su e in giù)
    var dito = null;
    root.addEventListener("pointerdown", function (e) { dito = e.button > 0 ? null : { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId }; });
    function lascia(e) {
      if (!document.body.contains(root)) return window.removeEventListener("pointerup", lascia);
      var d = dito; dito = null;
      if (!d || e.pointerId !== d.id) return;
      var dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (Math.abs(dx) < 50 || Math.abs(dx) < 1.4 * Math.abs(dy) || Date.now() - d.t > 900) return;
      if (dx < 0) prossimo(); else indietro();
    }
    window.addEventListener("pointerup", lascia);
    function live(p) {
      p = Math.max(0, Math.min(tot - 1, p));
      var era = NV.live, dietro = guardoDietro();
      NV.live = p;
      if (p !== era) NV.da = Date.now();
      if (dietro && p > era) NV.nuovo = 1;
      if (!dietro || p < NV.i) { NV.i = p; disegna(p); }
      navMostra();
      misura();
    }
    live(0);
    return { live: live, n: tot, passi: passi, vai: vai, root: root };
  }

  var API = { monta: monta, passoMs: passoMs, passiDi: passiDi };
  radice.SGAstaZombieVista = API;
})(typeof window !== "undefined" ? window : this);
