// 🏟️ L'ARENA (2 dic 2026, chat «🏟️ L'Arena»; ramo arena, NON pubblicato): il simulatore raccontato alla Hunger Games.
// 24 sfidanti in 12 coppie (le fanno i giocatori: amici, famosi a caso, Bot), il motore (arena-motore.js) gioca da solo,
// il racconto (arena-racconto.js, frasi in data/arena-frasi.js) lo racconta, e noi guardiamo: sopra la mappa coi posti e i
// sentieri (proposta A, mappa 2 scelte dal proprietario), sotto un momento alla volta. Tappa 3: sullo stesso telefono.
// Studio, proposte e decisioni: D:\SG-arena-prove (studio.md, piano.md, proposte/LEGGIMI.md).
(function () {
  "use strict";
  var ID = "arena";
  var M = window.SGArenaMotore, RAC = window.SGArenaRacconto, F = window.SGArenaFamosi;
  var IDX = null;   // le frasi pronte (RAC.prepara), fatte una volta
  function indice() { if (!IDX) IDX = RAC.prepara(window.SG_ARENA_FRASI || {}); return IDX; }

  // ---------------- le coppie e i colori ----------------
  var STEMMI = [["🐺", "Lupi"], ["🦅", "Aquile"], ["🐉", "Draghi"], ["🐻", "Orsi"], ["🐍", "Serpi"], ["🦂", "Scorpioni"],
    ["🐝", "Vespe"], ["🐗", "Cinghiali"], ["🐊", "Coccodrilli"], ["🦌", "Cervi"], ["🐆", "Leopardi"], ["🦏", "Rinoceronti"]];
  var COL_GIOCO = "#c9cee6";   // chi porta il gioco (Bot e famosi a caso): argento
  var COL_GIOCATORI = ["#ff4d4d", "#ff2e88", "#48c8ff", "#a6e84a", "#ffd23f", "#9a6bff", "#ff9a3c", "#2fe0c8", "#2fd06f", "#4f7bff", "#e05cff", "#f2f3fa"];
  var BOT_GEN = { matt: "m", angela: "f", rosa: "f", peppe: "m", gina: "f", toto: "m", ciro: "m", lella: "f" };
  var TIPI = ["forte", "furbo", "fortuna", "simpa"];

  // ---------------- la mappa (posti, coordinate della proposta L) ----------------
  var LU = { forz: [172, 176], vetta: [170, 54], vulc: [300, 54], bosco: [54, 108], lago: [306, 212], palude: [46, 252], rovine: [110, 300], grotte: [226, 300], relitto: [318, 318] };
  var ZN = {
    forz: { n: "Forziere", e: "🧰", c: "#ffc247", f: ["#4a3c16", "#231b0a"] }, vetta: { n: "Vetta", e: "🏔️", c: "#b39bff", f: ["#2c3060", "#191b38"] },
    vulc: { n: "Vulcano", e: "🌋", c: "#ff6a55", f: ["#4a1a14", "#200b09"] }, bosco: { n: "Bosco", e: "🌲", c: "#3ee0a8", f: ["#0f3a28", "#0b2a1e"] },
    lago: { n: "Lago", e: "🐟", c: "#4fd8ff", f: ["#0f3a5c", "#08203a"] }, palude: { n: "Palude", e: "🍄", c: "#b8d45a", f: ["#2a3312", "#151a08"] },
    rovine: { n: "Rovine", e: "🏛️", c: "#e9d3a0", f: ["#3a3320", "#1f1b10"] }, grotte: { n: "Grotte", e: "🦇", c: "#ff9a4a", f: ["#36210f", "#21140a"] },
    relitto: { n: "Relitto", e: "🚢", c: "#c89a6a", f: ["#2e2216", "#17110a"] }
  };
  var BESTIE = { vetta: ["🐦", "i corvi"], vulc: ["🐜", "le formiche di fuoco"], bosco: ["🐕", "i cani selvatici"], lago: ["🐍", "le anguille giganti"],
    palude: ["🪱", "le sanguisughe"], rovine: ["🐒", "le scimmie"], grotte: ["🦇", "i pipistrelli giganti"], relitto: ["🦀", "i granchi giganti"], forz: ["🐾", "le bestie"] };
  var STRETTA = { mare: ["🌊", "Il mare sale", "il mare"], eruzione: ["🌋", "L'eruzione", "la lava"], frana: ["🪨", "La frana", "la frana"],
    nebbia: ["🌫️", "La nebbia velenosa", "la nebbia"], ultima: ["🔥", "L'anello di fuoco", "l'anello di fuoco"], banchetto: ["🎁", "Il banchetto", ""], bestie: ["🐾", "Le bestie", ""] };
  var OGG_E = { coltello: "🔪", ascia: "🪓", arco: "🏹", kit: "🩹", cibo: "🍖", borraccia: "💧", corda: "🪢", tagliola: "🪤", mani: "💥", niente: "💥" };
  var CAUSA = { fame: "la fame", sete: "la sete", freddo: "il freddo della notte", gas: "il gas del Vulcano", malattia: "la febbre della Palude", ferite: "le ferite" };

  // ---------------- piccoli aiuti di disegno ----------------
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>'"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", "\"": "&quot;" }[c]; }); }
  function emoUrl(ch) { return window.SGGettone && SGGettone.url ? SGGettone.url(ch) : null; }
  // un'emoji 3D (le immagini dell'app); se l'immagine non c'è, quella del telefono
  function em(ch, px) {
    if (ch === "pistola") return '<span class="ar-em" style="width:' + px + 'px;height:' + px + 'px">' + PISTOLA + "</span>";
    if (ch === "lancia") return '<span class="ar-em" style="width:' + px + 'px;height:' + px + 'px">' + LANCIA + "</span>";
    var u = emoUrl(ch);
    if (!u) return '<span class="ar-em t" style="font-size:' + Math.round(px * .82) + 'px">' + ch + "</span>";
    return '<img class="ar-em" alt="" src="' + u + '" style="width:' + px + "px;height:" + px + 'px" onerror="this.outerHTML=\'<span class=&quot;ar-em t&quot; style=&quot;font-size:' + Math.round(px * .82) + 'px&quot;>' + ch + '</span>\'">';
  }
  function emOgg(o, px) { return o === "pistola" || o === "lancia" ? em(o, px) : em(OGG_E[o] || "💥", px); }
  var PISTOLA = '<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M6 18h48a4 4 0 0 1 4 4v6a3 3 0 0 1-3 3H26l-3 4h-6z" fill="#8f98b5" stroke="#2a2f45" stroke-width="1.5"/>' +
    '<path d="M17 35h7l2 4c0 4-2 6-5 7l-4 14H6l7-22z" fill="#6a4426" stroke="#2a1a0e" stroke-width="1.5"/><path d="M27 31c0 6 2 8 6 8" fill="none" stroke="#454c66" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="8" y="21" width="44" height="3" rx="1.5" fill="#fff" opacity=".35"/></svg>';
  var LANCIA = '<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M10 56L48 18" stroke="#8a5a35" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M44 14l14-8-8 14-6 2z" fill="#cfd6ea" stroke="#3a4060" stroke-width="1.5"/><path d="M40 22l6-6" stroke="#2a2f45" stroke-width="3"/></svg>';
  // la faccia di uno sfidante (foto o gettone), col contorno del colore di chi l'ha portato
  function facciaHTML(sl, px, cls) {
    var dentro = sl && sl.foto ? '<img alt="" src="' + esc(sl.foto) + '" loading="lazy" onerror="this.parentNode.classList.add(\'rotta\');this.remove()">' :
      sl && sl.em ? em(sl.em, Math.round(px * .7)) : '<span class="ar-piu">＋</span>';
    return '<span class="ar-tk ' + (cls || "") + (sl && sl.foto ? "" : " gt") + '" style="--c:' + (sl && sl.col || COL_GIOCO) + ";width:" + px + "px;height:" + px + 'px">' + dentro +
      (sl && sl.foto && sl.em ? "" : "") + "</span>";
  }

  // ---------------- lo stile ----------------
  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      ".schermata.ar-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden;background:#0d1020}",
      ".schermata.ar-piena>.testa,.schermata.ar-piena>.piede{display:none}",
      ".schermata.ar-piena>.contenuto{height:100%;margin:0;padding:0}",
      ".ar-scena{position:relative;height:var(--alt,100dvh);box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden;color:#f4f5fb;user-select:none;-webkit-user-select:none;padding-top:env(safe-area-inset-top);background:radial-gradient(120% 50% at 50% 0%,rgba(224,34,90,.13),transparent 62%),#0d1020}",
      ".ar-barra{flex:none;height:46px;display:flex;align-items:center;gap:8px;padding:0 10px}",
      ".ar-tondo{width:36px;height:36px;flex:none;border-radius:50%;border:1px solid rgba(255,255,255,.1);background:rgba(30,36,62,.6);color:inherit;font:inherit;font-size:1.15rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}",
      ".ar-fase{flex:1;min-width:0;font-weight:850;font-size:1.02rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:6px}",
      ".ar-vivi{flex:none;display:flex;align-items:center;gap:4px;height:30px;padding:0 10px;border-radius:15px;background:rgba(10,12,24,.72);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);font-size:.78rem;font-weight:700;color:#a6acc8;white-space:nowrap}",
      ".ar-vivi b{color:#f4f5fb;font-size:.95rem}",
      ".ar-em{display:inline-block;vertical-align:middle;object-fit:contain;flex:none}.ar-em.t{line-height:1;width:auto;height:auto}",
      // la faccia
      ".ar-tk{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:50%;overflow:hidden;background:#20243e;box-shadow:0 0 0 2px var(--c),0 2px 6px rgba(0,0,0,.55)}",
      ".ar-tk img:not(.ar-em){width:100%;height:100%;object-fit:cover;object-position:50% 22%;display:block}",
      ".ar-tk.gt{background:radial-gradient(circle at 50% 35%,#2a3052,#151a2e)}",
      ".ar-tk.vuota{background:rgba(255,255,255,.04);box-shadow:0 0 0 1.5px rgba(255,255,255,.28);border:1.5px dashed transparent}",
      ".ar-tk.rotta:after{content:'🙂';font-size:60%}",
      ".ar-piu{font-size:1.2em;font-weight:900;color:#ff5c8a}",
      ".ar-tk.fuori>*{filter:grayscale(1) brightness(.55)}",
      ".ar-tk.fuori:before{content:'';position:absolute;inset:0;z-index:2;background:linear-gradient(45deg,transparent 46.5%,#ff3b4f 46.5%,#ff3b4f 53.5%,transparent 53.5%),linear-gradient(-45deg,transparent 46.5%,#ff3b4f 46.5%,#ff3b4f 53.5%,transparent 53.5%);opacity:.9}",
      // la mappa
      ".ar-mappa{flex:none;position:relative;margin:0 auto;overflow:hidden;border-radius:16px}",
      ".ar-isola{position:absolute;left:0;top:0;width:360px;height:372px;transform-origin:0 0}",
      ".ar-isola>svg{position:absolute;inset:0;width:100%;height:100%}",
      ".ar-zlab{position:absolute;transform:translate(-50%,-50%);height:20px;padding:0 7px;border-radius:10px;display:flex;align-items:center;gap:3px;font-size:10px;font-weight:800;letter-spacing:.02em;background:rgba(8,10,22,.82);box-shadow:inset 0 0 0 1.2px var(--zc);color:var(--zc);white-space:nowrap;z-index:3;transition:opacity .5s}",
      ".ar-zlab .ar-em{width:13px;height:13px}",
      ".ar-zlab.chiuso{color:#bfefff;background:rgba(6,30,50,.92)}",
      ".ar-qui{position:absolute;left:0;top:0;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;z-index:2;pointer-events:none;opacity:0;border:2px solid var(--zc,#ffc247);box-shadow:0 0 18px var(--zc,#ffc247),inset 0 0 14px var(--zc,#ffc247);transition:opacity .4s}",
      ".ar-qui.si{opacity:.85;animation:arQui 1.6s ease-in-out infinite}",
      "@keyframes arQui{50%{transform:var(--qt) scale(1.12);opacity:.5}}",
      ".ar-p{position:absolute;left:0;top:0;z-index:4;transition:transform .85s cubic-bezier(.4,.1,.25,1),opacity .5s;will-change:transform}",
      ".ar-p .ar-tk{transition:transform .5s}",
      ".ar-p.spento{opacity:.5}.ar-p.via{opacity:0;pointer-events:none}",
      ".ar-p.acc{z-index:6}",
      ".ar-p .nm{position:absolute;left:50%;top:100%;transform:translate(-50%,2px);font-size:9.5px;font-weight:850;white-space:nowrap;text-shadow:0 0 3px #000,0 0 3px #000,0 1px 2px #000;opacity:0;transition:opacity .4s}",
      ".ar-p.acc.nomi .nm{opacity:1}",
      ".ar-p.morto .nm{color:#ff8a95}",
      ".ar-notte{position:absolute;inset:0;z-index:5;pointer-events:none;background:radial-gradient(120% 90% at 70% 10%,rgba(20,24,70,.25),rgba(3,5,20,.62));opacity:0;transition:opacity 1.2s}",
      ".ar-mappa.notte .ar-notte{opacity:1}",
      ".ar-luna{position:absolute;left:8px;top:6px;z-index:6;opacity:0;transition:opacity 1.2s}.ar-mappa.notte .ar-luna{opacity:1}",
      // la scheda del momento
      ".ar-giu{flex:1;min-height:0;display:flex;padding:8px 10px calc(10px + env(safe-area-inset-bottom))}",
      ".ar-ev{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;gap:9px;padding:12px 14px 10px;border-radius:20px;background:rgba(30,36,62,.62);border:1px solid rgba(255,255,255,.09);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 10px 26px rgba(0,0,0,.35);overflow:hidden;cursor:pointer}",
      ".ar-ev-testa{flex:none;display:flex;align-items:center;gap:8px;font-size:.78rem;font-weight:750;color:#a6acc8;min-height:24px}",
      ".ar-ev-testa .dx{margin-left:auto}",
      ".ar-pill{display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 10px;border-radius:12px;font-size:.78rem;font-weight:750;color:#fff;background:rgba(10,12,24,.72);box-shadow:inset 0 0 0 1.3px var(--zc,rgba(255,255,255,.2));white-space:nowrap}",
      ".ar-pill .ar-em{width:15px;height:15px}",
      ".ar-chi{flex:none;display:flex;align-items:center;justify-content:center;gap:12px;min-height:40px}",
      ".ar-chi .lato{display:flex;align-items:center}.ar-chi .lato .ar-tk+.ar-tk{margin-left:-8px}",
      ".ar-frase{flex:none;font-size:var(--fs,17px);line-height:1.38;font-weight:560}",
      ".ar-frase b{font-weight:850}",
      ".ar-pills{flex:none;display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
      ".ar-campana{display:inline-flex;align-items:center;gap:6px;padding:5px 12px 5px 8px;border-radius:14px;font-weight:800;font-size:.86rem;color:#ffd7dc;background:rgba(214,60,74,.2);box-shadow:inset 0 0 0 1px rgba(255,107,120,.5)}",
      ".ar-campana .ar-em{width:18px;height:18px}",
      ".ar-punti{margin-top:auto;flex:none;display:flex;justify-content:center;gap:5px;padding-top:2px}",
      ".ar-punti i{width:6px;height:6px;border-radius:3px;background:rgba(255,255,255,.18);transition:width .3s,background .3s}",
      ".ar-punti i.fatto{background:rgba(255,92,138,.55)}.ar-punti i.si{width:18px;background:#ff2e88}",
      ".ar-intro{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center}",
      ".ar-intro .big{font-size:1.9rem;font-weight:900;display:flex;align-items:center;gap:10px}",
      ".ar-intro .sotto{font-size:1rem;color:#a6acc8;font-weight:650;line-height:1.35;max-width:300px}",
      ".ar-conto-t{display:flex;align-items:center;gap:10px}.ar-conto-t b{display:block;font-size:1.25rem;font-weight:900}.ar-conto-t span{font-size:.82rem;color:#a6acc8;font-weight:650}",
      ".ar-conto-g{flex:1;min-height:0;width:100%;margin:0 auto;display:grid;grid-template-columns:repeat(var(--cc,3),minmax(0,1fr));gap:8px;align-content:safe center}",
      ".ar-caduto{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:14px;background:rgba(10,12,24,.45);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);text-align:center;min-width:0}",
      ".ar-caduto .n{font-weight:850;font-size:.86rem;line-height:1.15;max-width:100%;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}",
      ".ar-caduto .c{font-size:.72rem;color:#ff9aa5;font-weight:700;line-height:1.2}",
      ".ar-conto-t.picc .ar-em{width:26px!important;height:26px!important}.ar-conto-t.picc b{font-size:1.05rem}.ar-conto-t.picc span{font-size:.76rem}",
      ".ar-conto-l{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:5px 8px;align-content:safe center}",
      ".ar-conto-l .r{display:flex;align-items:center;gap:7px;min-width:0;padding:4px 6px;border-radius:12px;background:rgba(10,12,24,.45)}",
      ".ar-conto-l .tx{min-width:0;display:flex;flex-direction:column;line-height:1.12}",
      ".ar-conto-l b{font-size:.8rem;font-weight:850;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".ar-conto-l span{font-size:.68rem;font-weight:700;color:#ff9aa5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".ar-conto-l.picc{gap:3px 6px}.ar-conto-l.picc .r{padding:2px 5px}.ar-conto-l.picc b{font-size:.74rem}.ar-conto-l.picc span{font-size:.62rem}",
      ".ar-conto-g.picc{gap:5px}.ar-conto-g.picc .ar-caduto{padding:5px 2px;gap:2px}.ar-conto-g.picc .ar-caduto .n{font-size:.74rem}.ar-conto-g.picc .ar-caduto .c{font-size:.64rem}",
      ".ar-nessuno{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font-size:1rem;color:#a6acc8;font-weight:650;line-height:1.4}",
      // il duello e chi vince (a tutto schermo)
      ".ar-tutto{position:absolute;inset:0;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:calc(20px + env(safe-area-inset-top)) 18px calc(18px + env(safe-area-inset-bottom));text-align:center;background:radial-gradient(90% 60% at 50% 35%,rgba(255,194,71,.18),transparent 70%),radial-gradient(120% 80% at 50% 100%,rgba(224,34,90,.18),transparent 70%),#0b0e1c;animation:arEntra .5s ease both}",
      "@keyframes arEntra{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}",
      ".ar-vs{display:flex;align-items:flex-start;justify-content:center;gap:10px;width:100%}",
      ".ar-vs .lato{display:flex;flex-direction:column;align-items:center;gap:8px;flex:1;min-width:0}",
      ".ar-vs .lato b{font-size:1.12rem;font-weight:900;line-height:1.15;max-width:100%;overflow-wrap:anywhere}",
      ".ar-vs .lato span{font-size:.8rem;color:#a6acc8;font-weight:700;display:flex;flex-direction:column;align-items:center;gap:2px}.ar-vs .lato span i{font-style:normal;display:flex;align-items:center;gap:4px;white-space:nowrap}",
      ".ar-vs .vs{margin-top:28px;font-size:2.6rem;font-weight:950;color:#ffc247;text-shadow:0 0 18px rgba(255,194,71,.6);animation:arPulsa 1.2s ease-in-out infinite}",
      "@keyframes arPulsa{50%{transform:scale(1.12)}}",
      ".ar-tit{font-size:.9rem;font-weight:800;color:#ffe2b0;display:flex;align-items:center;gap:6px}",
      ".ar-corona{font-size:2.6rem;line-height:1;margin-bottom:-14px;position:relative;z-index:2}",
      ".ar-vince-n{font-size:2rem;font-weight:950;line-height:1.1}",
      ".ar-tutto>*{flex:none}",
      ".ar-vince-s{font-size:.9rem;color:#a6acc8;font-weight:700}",
      ".ar-vince-f{font-size:1rem;line-height:1.4;font-weight:560;max-width:330px}",
      ".ar-premi{width:100%;max-width:360px;display:flex;flex-direction:column;gap:7px}",
      ".ar-premio{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;background:rgba(30,36,62,.62);border:1px solid rgba(255,255,255,.09);text-align:left}",
      ".ar-premio .tx{flex:1;min-width:0}.ar-premio .tx span{display:block;font-size:.72rem;color:#a6acc8;font-weight:700}.ar-premio .tx b{display:block;font-size:.92rem;font-weight:850;line-height:1.2}",
      ".ar-premio .tks{display:flex}.ar-premio .tks .ar-tk+.ar-tk{margin-left:-8px}",
      ".ar-btn{min-height:50px;border:0;border-radius:16px;font:inherit;font-weight:850;font-size:1.02rem;cursor:pointer;color:#fff;background:linear-gradient(180deg,#ff3f78,#e0225a);box-shadow:0 8px 22px rgba(224,34,90,.35);padding:0 18px}",
      ".ar-btn.vetro{background:rgba(30,36,62,.7);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}",
      // le coppie (prima della partita: qui si può scorrere)
      ".ar-lista{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:2px 10px 10px}",
      ".ar-nota{font-size:.8rem;color:#a6acc8;font-weight:650;line-height:1.35;margin:2px 4px 10px}",
      ".ar-et{font-size:.72rem;font-weight:850;letter-spacing:.08em;color:#ff5c8a;margin:12px 4px 6px}",
      ".ar-cps{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
      ".ar-cp{min-width:0;border-radius:16px;padding:8px 8px 7px;background:rgba(30,36,62,.6);border:1px solid rgba(255,255,255,.08);box-shadow:inset 0 2px 0 -1px var(--c)}",
      ".ar-cp-t{display:flex;align-items:center;gap:5px;font-size:.78rem;font-weight:850;margin-bottom:6px;min-width:0}",
      ".ar-cp-t .ar-em{width:18px;height:18px}.ar-cp-t .di{margin-left:auto;font-size:.68rem;color:var(--c);font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:60%}",
      ".ar-cp-due{display:grid;grid-template-columns:1fr 1fr;gap:4px}",
      ".ar-sl{min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px 2px;border-radius:12px;cursor:pointer}",
      ".ar-sl:active{background:rgba(255,255,255,.05)}",
      ".ar-sl .n{max-width:100%;font-size:.76rem;font-weight:800;line-height:1.12;text-align:center;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}",
      ".ar-sl .n.vuoto{color:#ff5c8a}.ar-sl .n.lungo,.ar-caduto .n.lungo{font-size:.66rem}",
      ".ar-gen{display:flex;gap:3px}",
      ".ar-gen button{width:28px;height:24px;border-radius:8px;border:0;font:inherit;font-size:.82rem;font-weight:900;cursor:pointer;color:#a6acc8;background:rgba(10,12,24,.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);padding:0}",
      ".ar-gen button.si{color:#fff;background:#e0225a;box-shadow:none}",
      ".ar-gen.manca button{box-shadow:inset 0 0 0 1.5px #ffc247;color:#ffe2b0}",
      ".ar-cerca{font-size:.72rem;color:#a6acc8;font-weight:700}",
      ".ar-piede{flex:none;display:flex;gap:8px;padding:8px 10px calc(10px + env(safe-area-inset-bottom));border-top:1px solid rgba(255,255,255,.06);background:rgba(13,16,32,.92)}",
      ".ar-piede .ar-btn{flex:1}.ar-piede .ar-btn.vetro{flex:none;padding:0 14px}",
      // il foglio per fare uno sfidante
      ".ar-velo{position:absolute;inset:0;z-index:40;background:rgba(3,5,14,.62);display:flex;align-items:flex-end;animation:arVelo .25s ease both}",
      "@keyframes arVelo{from{opacity:0}to{opacity:1}}",
      ".ar-foglio{width:100%;max-height:92%;overflow-y:auto;box-sizing:border-box;padding:12px 14px calc(14px + env(safe-area-inset-bottom));border-radius:22px 22px 0 0;background:#151a2e;box-shadow:0 -10px 30px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.08);display:flex;flex-direction:column;gap:10px;animation:arSu .28s cubic-bezier(.2,.9,.3,1) both}",
      "@keyframes arSu{from{transform:translateY(40px)}to{transform:none}}",
      ".ar-f-su{display:flex;align-items:center;gap:12px}",
      ".ar-f-su input{flex:1;min-width:0;height:46px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(10,12,24,.6);color:#fff;font:inherit;font-size:1.08rem;font-weight:750;padding:0 12px;outline:none}",
      ".ar-f-su input:focus{border-color:#ff2e88}",
      ".ar-f-riga{display:flex;gap:8px;flex-wrap:wrap;align-items:center}",
      ".ar-chip{height:36px;padding:0 12px;border-radius:18px;border:0;font:inherit;font-size:.86rem;font-weight:750;cursor:pointer;color:#f4f5fb;background:rgba(30,36,62,.8);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}",
      ".ar-chip.si{background:rgba(224,34,90,.25);box-shadow:inset 0 0 0 1.5px #ff2e88}",
      ".ar-chip.picc{height:30px;padding:0 10px;font-size:.78rem}",
      ".ar-chip .ar-em{width:18px;height:18px}",
      ".ar-tri{display:inline-block;width:18px;height:13px;border-radius:3px;background:linear-gradient(90deg,#1fa654 33.3%,#fff 33.3%,#fff 66.6%,#e5323e 66.6%);box-shadow:0 0 0 1px rgba(0,0,0,.25)}",
      ".ar-f-et{font-size:.7rem;font-weight:850;letter-spacing:.08em;color:#a6acc8;margin-top:2px}",
      ".ar-caso{width:100%}",
      ".ar-foto-g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}",
      ".ar-foto-g button{position:relative;aspect-ratio:1;border:0;border-radius:12px;overflow:hidden;padding:0;cursor:pointer;background:#20243e}",
      ".ar-foto-g img{width:100%;height:100%;object-fit:cover;object-position:50% 22%;display:block}",
      ".ar-foto-g span{position:absolute;left:0;right:0;bottom:0;padding:10px 4px 3px;font-size:.62rem;font-weight:750;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.8));text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".ar-msg{font-size:.82rem;color:#a6acc8;font-weight:650;text-align:center;padding:4px}",
      ".ar-avviso{position:absolute;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:45;max-width:86%;padding:10px 16px;border-radius:14px;background:#2a1220;color:#ffe2ea;font-weight:750;font-size:.9rem;box-shadow:0 8px 24px rgba(0,0,0,.5),inset 0 0 0 1px #ff2e88;text-align:center;animation:arVelo .2s ease both}"
    ].join("");
    document.head.appendChild(st);
  }

  // =====================================================================
  //   1 · LE COPPIE (chi entra nell'arena)
  // =====================================================================
  var ULTIME = null;   // le coppie dell'ultima partita (stessi giocatori: si ritrovano alla Rivincita)
  function prefCaso() { try { var x = JSON.parse(localStorage.getItem("sg-arena-caso") || "{}"); return { mondo: x.mondo || "tutti", paese: x.paese || "mondo" }; } catch (e) { return { mondo: "tutti", paese: "mondo" }; } }
  function salvaCaso(o) { try { localStorage.setItem("sg-arena-caso", JSON.stringify(o)); } catch (e) {} }

  function nuoveCoppie(t) {
    var gioc = (t.giocatori || []).slice(0, 12), C = [];
    var io = t.nomeProfilo ? t.nomeProfilo() : "";
    for (var i = 0; i < 12; i++) C.push({ st: STEMMI[i], da: i < gioc.length ? i : -1, s: [{}, {}] });
    gioc.forEach(function (n, i) {
      var g = null;
      try { g = n === io && t.mioOmino ? t.mioOmino(n) : (window.SGGettone ? SGGettone.riserva(n) : null); } catch (e) {}
      C[i].s[0] = { nome: String(n).slice(0, 18), gen: "", em: g && g.e || "🙂", col: COL_GIOCATORI[i % 12] };
      C[i].s[1] = { col: COL_GIOCATORI[i % 12] };
    });
    // i Bot, in coppia tra loro, nelle prime coppie libere; le altre coppie libere: famosi a caso
    var bot = [];
    try { bot = (SG.bot && SG.bot.prendi) ? SG.bot.prendi(8, { escludi: gioc }) : []; } catch (e) {}
    var k = gioc.length;
    for (var b = 0; b + 1 < bot.length && k < 12; b += 2, k++) C[k].s = [slotBot(bot[b]), slotBot(bot[b + 1])];
    for (; k < 12; k++) C[k].s = [{ caso: 1 }, { caso: 1 }];
    return C;
  }
  function slotBot(b) { return { nome: b.nome, gen: BOT_GEN[b.id] || "m", em: (b.omino && b.omino.e) || "🤖", bot: b.id, col: COL_GIOCO }; }
  function lungo(n) { n = String(n || ""); return n.length > 13 || n.split(" ").some(function (w) { return w.length >= 9; }); }
  function pieno(sl) { return !!(sl && sl.nome); }
  function nomiUsati(C) { var u = {}; C.forEach(function (c) { c.s.forEach(function (s) { if (s.nome) u[s.nome.toLowerCase()] = 1; }); }); return u; }

  function schermataCoppie(t, C) {
    stile();
    var el = t.el, s = t.schermata({}); s.classList.add("ar-piena");
    var sc = el("div", { class: "ar-scena" });
    var bar = el("div", { class: "ar-barra" }, [
      el("button", { class: "ar-tondo", text: "‹", onclick: function () { t.esci(); } }),
      el("div", { class: "ar-fase", html: em("🏟️", 22) + " Le coppie" }),
      el("span", { class: "ar-vivi", html: "🧍 <b>24</b> sfidanti" })
    ]);
    var lista = el("div", { class: "ar-lista" });
    var dei = C.filter(function (c) { return c.da >= 0; }).length;
    lista.appendChild(el("div", { class: "ar-nota", text: "Tocca una faccia per cambiarla: un famoso a caso, la foto, un Bot. Con ♂ e ♀ dici lui o lei. Le coppie del gioco le cambi uguale." }));
    var nodi = [];
    function blocco(titolo, filtro) {
      var idx = []; C.forEach(function (c, i) { if (filtro(c)) idx.push(i); });
      if (!idx.length) return;
      lista.appendChild(el("div", { class: "ar-et", text: titolo }));
      var g = el("div", { class: "ar-cps" });
      idx.forEach(function (i) { g.appendChild(cartaCoppia(i)); });
      lista.appendChild(g);
    }
    function cartaCoppia(i) {
      var c = C[i], col = c.da >= 0 ? COL_GIOCATORI[c.da % 12] : COL_GIOCO;
      var di = c.da >= 0 ? "di " + (t.giocatori[c.da] || "") : "";   // (le coppie del gioco lo dice già il titolo sopra)
      var card = el("div", { class: "ar-cp", style: "--c:" + col }, [
        el("div", { class: "ar-cp-t", html: em(c.st[0], 18) + "<span>" + esc(c.st[1]) + "</span><span class='di'>" + esc(di) + "</span>" })
      ]);
      var due = el("div", { class: "ar-cp-due" });
      [0, 1].forEach(function (k) { var n = el("div", { class: "ar-sl" }); nodi[i * 2 + k] = n; disegnaSlot(i, k); due.appendChild(n); });
      card.appendChild(due);
      return card;
    }
    function disegnaSlot(i, k) {
      var n = nodi[i * 2 + k], sl = C[i].s[k]; if (!n) return;
      n.innerHTML = "";
      var col = C[i].da >= 0 ? COL_GIOCATORI[C[i].da % 12] : COL_GIOCO; sl.col = col;
      var faccia = el("span", { html: pieno(sl) ? facciaHTML(sl, 46) : facciaHTML(null, 46, "vuota") });
      n.appendChild(faccia);
      n.appendChild(el("span", { class: "n" + (pieno(sl) ? "" : " vuoto") + (pieno(sl) && lungo(sl.nome) ? " lungo" : ""), text: pieno(sl) ? sl.nome : (sl.attesa ? "Cerco…" : "Aggiungi") }));
      if (pieno(sl)) {
        var gb = el("div", { class: "ar-gen" + (sl.gen ? "" : " manca") });
        [["m", "♂"], ["f", "♀"]].forEach(function (x) {
          gb.appendChild(el("button", { class: sl.gen === x[0] ? "si" : "", text: x[1], "aria-label": x[0] === "m" ? "lui" : "lei", onclick: function (ev) {
            ev.stopPropagation(); sl.gen = x[0]; disegnaSlot(i, k);
          } }));
        });
        n.appendChild(gb);
      } else if (sl.attesa) n.appendChild(el("span", { class: "ar-cerca", text: "🎲" }));
      n.onclick = function () { apriFoglio(i, k); };
    }
    blocco(dei > 1 ? "LE VOSTRE COPPIE" : "LA TUA COPPIA", function (c) { return c.da >= 0; });
    blocco("LE COPPIE DEL GIOCO", function (c) { return c.da < 0; });

    // i famosi a caso che mancano (in fila, uno alla volta, senza doppioni)
    function riempiCaso(soloVuoti, poi) {
      var da = [];
      C.forEach(function (c, i) { c.s.forEach(function (sl, k) { if ((soloVuoti && !pieno(sl)) || (!soloVuoti && sl.caso && !pieno(sl))) da.push([i, k]); }); });
      if (!da.length) return poi && poi();
      da.forEach(function (x) { C[x[0]].s[x[1]].attesa = 1; disegnaSlot(x[0], x[1]); });
      var p = prefCaso(), q = 0, gm = Math.random() < .5;
      (function uno() {
        if (!document.body.contains(sc)) return;
        if (q >= da.length) return poi && poi();
        var x = da[q++], sl = C[x[0]].s[x[1]];
        gm = !gm;
        F.prendi({ mondo: p.mondo, paese: p.paese, gen: sl.gen || (gm ? "m" : "f") }, nomiUsati(C), function (f) {
          var col = sl.col; C[x[0]].s[x[1]] = { nome: f.nome, gen: f.gen, foto: f.foto, em: f.em, caso: 1, col: col };
          disegnaSlot(x[0], x[1]); uno();
        });
      })();
    }

    // il foglio per fare uno sfidante
    function apriFoglio(i, k) {
      var sl = C[i].s[k], bozza = { nome: sl.nome || "", gen: sl.gen || "", foto: sl.foto || "", em: sl.em || "", bot: sl.bot || "", caso: sl.caso || 0, col: sl.col };
      var velo = el("div", { class: "ar-velo", onclick: function (e) { if (e.target === velo) chiudi(); } });
      var fg = el("div", { class: "ar-foglio" });
      var anteprima = el("span", { html: facciaHTML(bozza.nome ? bozza : null, 64, bozza.nome ? "" : "vuota") });
      var campo = el("input", { type: "text", maxlength: "20", placeholder: k ? "Il compagno" : "Lo sfidante", value: bozza.nome, autocomplete: "off", enterkeyhint: "done" });
      campo.addEventListener("input", function () { bozza.nome = campo.value.replace(/\s+/g, " ").slice(0, 20); bozza.caso = 0; bozza.bot = ""; });
      fg.appendChild(el("div", { class: "ar-f-su" }, [anteprima, campo]));
      var gen = el("div", { class: "ar-f-riga" });
      function disegnaGen() { gen.innerHTML = ""; [["m", "♂ Lui"], ["f", "♀ Lei"]].forEach(function (x) { gen.appendChild(el("button", { class: "ar-chip" + (bozza.gen === x[0] ? " si" : ""), text: x[1], onclick: function () { bozza.gen = x[0]; disegnaGen(); } })); }); }
      disegnaGen(); fg.appendChild(gen);
      function rifaiAnteprima() { anteprima.innerHTML = facciaHTML(bozza.nome || bozza.foto || bozza.em ? bozza : null, 64, bozza.nome || bozza.foto || bozza.em ? "" : "vuota"); }
      // 🎲 un famoso a caso
      var p = prefCaso();
      var bCaso = el("button", { class: "ar-btn ar-caso", text: "🎲 Un famoso a caso", onclick: function () {
        bCaso.disabled = true; bCaso.textContent = "🎲 Cerco…";
        var u = nomiUsati(C); if (bozza.nome) u[bozza.nome.toLowerCase()] = 1;
        F.prendi({ mondo: p.mondo, paese: p.paese, gen: bozza.gen }, u, function (f) {
          bCaso.disabled = false; bCaso.textContent = "🎲 Un altro a caso";
          bozza.nome = f.nome; bozza.gen = f.gen; bozza.foto = f.foto; bozza.em = f.em; bozza.caso = 1; bozza.bot = "";
          campo.value = f.nome; disegnaGen(); rifaiAnteprima(); griglia.innerHTML = "";
          if (f.senzaRete) msg.textContent = "📶 Senza rete: esce un nome della riserva, senza foto.";
        });
      } });
      fg.appendChild(bCaso);
      var mondi = el("div", { class: "ar-f-riga" }), paesi = el("div", { class: "ar-f-riga" });
      function disegnaPref() {
        mondi.innerHTML = ""; paesi.innerHTML = "";
        F.MONDI.forEach(function (m) { mondi.appendChild(el("button", { class: "ar-chip picc" + (p.mondo === m.k ? " si" : ""), html: em(m.e, 18) + " " + esc(m.n), onclick: function () { p.mondo = m.k; salvaCaso(p); disegnaPref(); } })); });
        if (p.mondo !== "cartoni") F.PAESI.forEach(function (m) { paesi.appendChild(el("button", { class: "ar-chip picc" + (p.paese === m.k ? " si" : ""), html: (m.k === "italia" ? '<span class="ar-tri"></span>' : em(m.e, 18)) + " " + esc(m.n), onclick: function () { p.paese = m.k; salvaCaso(p); disegnaPref(); } })); });
      }
      disegnaPref();
      fg.appendChild(mondi); fg.appendChild(paesi);
      // la foto: cerca su Wikipedia, dal telefono, un'emoji, un Bot
      fg.appendChild(el("div", { class: "ar-f-et", text: "LA FOTO" }));
      var file = el("input", { type: "file", accept: "image/*", style: "display:none" });
      file.addEventListener("change", function () { var f = file.files && file.files[0]; if (f) fotoDaFile(f, function (u) { if (u) { bozza.foto = u; bozza.em = ""; rifaiAnteprima(); } }); file.value = ""; });
      var riga = el("div", { class: "ar-f-riga" }, [
        el("button", { class: "ar-chip", text: "🔍 Cerca la foto", onclick: function () {
          var q = (campo.value || "").trim(); if (!q) { msg.textContent = "Scrivi prima il nome, poi cerca la foto."; campo.focus(); return; }
          msg.textContent = "🔍 Cerco «" + q + "» su Wikipedia…"; griglia.innerHTML = "";
          F.cercaFoto(q, function (l) {
            if (!document.body.contains(fg)) return;
            msg.textContent = l.length ? "Tocca la foto giusta:" : "📶 Nessuna foto trovata per «" + q + "».";
            l.forEach(function (x) { griglia.appendChild(el("button", { html: '<img alt="" loading="lazy" src="' + esc(x.src) + '">' + (x.nome ? "<span>" + esc(x.nome) + "</span>" : ""), onclick: function () { bozza.foto = x.src; bozza.em = ""; rifaiAnteprima(); msg.textContent = "✓ Foto scelta"; } })); });
          });
        } }),
        el("button", { class: "ar-chip", text: "📷 Dal telefono", onclick: function () { file.click(); } }),
        el("button", { class: "ar-chip", text: "🙂 Emoji", onclick: function () {
          var l = window.SGGettone ? SGGettone.lista() : [{ e: "🙂" }]; bozza.em = l[Math.floor(Math.random() * l.length)].e; bozza.foto = ""; rifaiAnteprima();
        } }),
        el("button", { class: "ar-chip", text: "🤖 Un Bot", onclick: function () {
          var u = nomiUsati(C), tutti = []; try { tutti = SG.bot.tutti(); } catch (e) {}
          var liberi = tutti.filter(function (b) { return !u[b.nome.toLowerCase()] || b.nome === sl.nome; }), b = liberi[Math.floor(Math.random() * liberi.length)] || tutti[0];
          if (!b) return; var x = slotBot(b); bozza.nome = x.nome; bozza.gen = x.gen; bozza.em = x.em; bozza.foto = ""; bozza.bot = x.bot; bozza.caso = 0;
          campo.value = x.nome; disegnaGen(); rifaiAnteprima();
        } }),
        file
      ]);
      fg.appendChild(riga);
      var msg = el("div", { class: "ar-msg" }), griglia = el("div", { class: "ar-foto-g" });
      fg.appendChild(msg); fg.appendChild(griglia);
      fg.appendChild(el("button", { class: "ar-btn", text: "✓ Fatto", onclick: function () {
        bozza.nome = (campo.value || "").replace(/\s+/g, " ").trim().slice(0, 20);
        if (!bozza.nome) { msg.textContent = "Scrivi un nome o tocca «🎲 Un famoso a caso»."; return; }
        if (!bozza.foto && !bozza.em) bozza.em = window.SGGettone ? SGGettone.riserva(bozza.nome).e : "🙂";
        C[i].s[k] = { nome: bozza.nome, gen: bozza.gen, foto: bozza.foto, em: bozza.em, bot: bozza.bot, caso: bozza.caso, col: bozza.col };
        disegnaSlot(i, k); chiudi();
      } }));
      velo.appendChild(fg); sc.appendChild(velo);
      function chiudi() { if (velo.parentNode) velo.parentNode.removeChild(velo); }
    }

    var avviso = null;
    function dici(tx) {
      if (avviso && avviso.parentNode) avviso.parentNode.removeChild(avviso);
      avviso = el("div", { class: "ar-avviso", text: tx }); sc.appendChild(avviso);
      var a = avviso; setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 2600);
    }
    var bVia = el("button", { class: "ar-btn", text: "▶ Si comincia", onclick: function () {
      // prima lui/lei di tutti quelli fatti dai giocatori; i posti vuoti li riempie il gioco
      for (var i = 0; i < 12; i++) for (var k = 0; k < 2; k++) {
        var sl = C[i].s[k];
        if (pieno(sl) && !sl.gen) { dici("♂ o ♀? Tocca lui o lei per " + sl.nome); if (nodi[i * 2 + k]) nodi[i * 2 + k].scrollIntoView({ block: "center", behavior: "smooth" }); return; }
      }
      bVia.disabled = true; bVia.textContent = "🎲 Arrivano gli ultimi…";
      riempiCaso(true, function () { ULTIME = { chi: (t.giocatori || []).join("|"), C: C }; partita(t, C); });
    } });
    var piede = el("div", { class: "ar-piede" }, [
      el("button", { class: "ar-btn vetro", text: "🎲 Tutti a caso", onclick: function () {
        t.conferma("Rifare a caso le coppie del gioco?", "Le vostre coppie restano come sono.", "🎲 Rifai", function () {
          C.forEach(function (c, i) { if (c.da < 0) c.s = [{ caso: 1, col: COL_GIOCO }, { caso: 1, col: COL_GIOCO }]; c.s.forEach(function (x, k) { disegnaSlot(i, k); }); });
          riempiCaso(false);
        });
      } }),
      bVia
    ]);
    sc.appendChild(bar); sc.appendChild(lista); sc.appendChild(piede);
    s._contenuto.appendChild(sc);
    t.mostra(s);
    riempiCaso(false);
  }
  // una foto del telefono: piccola (240 px), solo su questo telefono
  function fotoDaFile(f, cb) {
    try {
      var r = new FileReader();
      r.onload = function () {
        var im = new Image();
        im.onload = function () {
          var L = 240, k = Math.min(1, L / Math.min(im.width, im.height)), w = Math.round(im.width * k), h = Math.round(im.height * k);
          var c = document.createElement("canvas"); c.width = Math.min(w, L); c.height = Math.min(h, L);
          c.getContext("2d").drawImage(im, (c.width - w) / 2, (c.height - h) / 4, w, h);
          try { cb(c.toDataURL("image/jpeg", .82)); } catch (e) { cb(null); }
        };
        im.onerror = function () { cb(null); };
        im.src = r.result;
      };
      r.onerror = function () { cb(null); };
      r.readAsDataURL(f);
    } catch (e) { cb(null); }
  }

  // =====================================================================
  //   2 · LA MAPPA
  // =====================================================================
  var ARCHI = M.ARCHI;
  function deco(id, x, y) {
    if (id === "vetta") return [[-24, 26], [0, 38], [24, 28]].map(function (q) { var b = y + 12, t = b - q[1], X = x + q[0];
      return '<path d="M' + (X - 18) + "," + b + " L" + X + "," + t + " L" + (X + 18) + "," + b + ' Z" fill="#454a85"/><path d="M' + X + "," + t + " L" + (X + 18) + "," + b + " L" + (X + 3) + "," + b + ' Z" fill="#2c3062"/><path d="M' + X + "," + t + " L" + (X - 6) + "," + (t + 10) + " L" + X + "," + (t + 8) + " L" + (X + 6) + "," + (t + 10) + ' Z" fill="#eef0ff" opacity=".85"/>'; }).join("");
    if (id === "vulc") return '<circle cx="' + x + '" cy="' + (y - 14) + '" r="26" fill="url(#ar_lava)"/><path d="M' + (x - 38) + "," + (y + 28) + " L" + (x - 10) + "," + (y - 14) + " L" + (x + 10) + "," + (y - 14) + " L" + (x + 38) + "," + (y + 28) + ' Z" fill="#3a1612"/>' +
      '<ellipse cx="' + x + '" cy="' + (y - 14) + '" rx="10" ry="3.5" fill="#ff8a3a"/>';
    if (id === "lago") return '<ellipse cx="' + x + '" cy="' + (y + 10) + '" rx="44" ry="25" fill="#0c4a74"/><ellipse cx="' + (x - 6) + '" cy="' + (y + 6) + '" rx="27" ry="12" fill="#1a6c9c" opacity=".55"/>';
    if (id === "grotte") return [[-22, 16, 15], [20, 4, 12], [2, 30, 9]].map(function (q) { return '<path d="M' + (x + q[0] - q[2]) + "," + (y + q[1]) + " a" + q[2] + "," + q[2] + " 0 0 1 " + 2 * q[2] + ",0 v6 h-" + 2 * q[2] + ' z" fill="#080404" stroke="#ff9a4a" stroke-opacity=".5"/>'; }).join("");
    if (id === "rovine") return [[-30, 30], [-14, 18], [12, 26], [28, 12]].map(function (q) { return '<rect x="' + (x + q[0] - 4) + '" y="' + (y + 22 - q[1]) + '" width="8" height="' + q[1] + '" fill="#8a7a55"/><rect x="' + (x + q[0] - 6) + '" y="' + (y + 20 - q[1]) + '" width="12" height="3.5" fill="#b8a676"/>'; }).join("");
    if (id === "bosco") return [[-30, -6], [-12, -16], [8, -10], [28, -2], [-26, 22], [32, 24], [-4, 34], [14, 30]].map(function (q) { var X = x + q[0], Y = y + q[1];
      return '<path d="M' + X + "," + (Y - 15) + ' l-9,15 h18 z" fill="#1f7a54"/><path d="M' + X + "," + (Y - 22) + ' l-7,12 h14 z" fill="#2a9a6a"/>'; }).join("");
    if (id === "palude") return [[-24, 4], [16, 14], [-4, 26], [26, -6]].map(function (q) { return '<ellipse cx="' + (x + q[0]) + '" cy="' + (y + q[1]) + '" rx="12" ry="5" fill="#2e3a14"/>'; }).join("");
    if (id === "relitto") return '<path d="M' + (x - 30) + "," + (y + 6) + " L" + (x + 26) + "," + (y - 4) + " L" + (x + 20) + "," + (y + 14) + " L" + (x - 24) + "," + (y + 22) + ' Z" fill="#4a3220"/><path d="M' + (x - 4) + "," + (y + 2) + " L" + (x - 2) + "," + (y - 28) + '" stroke="#7a5a3a" stroke-width="2.5"/>';
    if (id === "forz") return '<circle cx="' + x + '" cy="' + (y - 6) + '" r="54" fill="url(#ar_luce)"/>';
    return "";
  }
  // V = { chiusi: { posto: tipo }, ponte: rotto }
  function svgIsola(V) {
    V = V || { chiusi: {} };
    var ids = Object.keys(LU);
    var defs = '<radialGradient id="ar_luce" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffc247" stop-opacity=".5"/><stop offset="1" stop-color="#ffc247" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="ar_lava" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff6a2a" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a2a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="ar_mare" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#0f3561"/><stop offset=".6" stop-color="#091f3d"/><stop offset="1" stop-color="#050f22"/></radialGradient>' +
      '<radialGradient id="ar_terra" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#17301f"/><stop offset="1" stop-color="#0e1f16"/></radialGradient>' +
      '<linearGradient id="ar_bur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1d10"/><stop offset=".35" stop-color="#05060b"/><stop offset=".7" stop-color="#05060b"/><stop offset="1" stop-color="#2a1d10"/></linearGradient>' +
      ids.map(function (id) { return '<linearGradient id="ar_g_' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + ZN[id].f[0] + '"/><stop offset="1" stop-color="' + ZN[id].f[1] + '"/></linearGradient>'; }).join("");
    function sentiero(a) {
      var p1 = LU[a[0]], p2 = LU[a[1]], x1 = p1[0], y1 = p1[1], x2 = p2[0], y2 = p2[1];
      if (a[2] === "ponte") {
        var X = function (y) { return x1 + (x2 - x1) * (y - y1) / (y2 - y1); };
        var assi = function (ya, yb) { var s = ""; for (var y = ya; y <= yb; y += 6) s += '<rect x="' + (X(y) - 7).toFixed(1) + '" y="' + y + '" width="14" height="3.2" rx="1" fill="#b08a5a"/>'; return s; };
        var corde = function (ya, yb) { return '<path d="M' + (X(ya) - 8).toFixed(1) + "," + ya + " L" + (X(yb) - 8).toFixed(1) + "," + yb + " M" + (X(ya) + 8).toFixed(1) + "," + ya + " L" + (X(yb) + 8).toFixed(1) + "," + yb + '" stroke="#d9c08a" stroke-width="1.3" opacity=".8"/>'; };
        var fuori = '<path d="M' + x1 + "," + y1 + " L" + X(96).toFixed(1) + ",96 M" + X(172).toFixed(1) + ",172 L" + x2 + "," + y2 + '" stroke="#d9c08a" stroke-width="2.4" stroke-dasharray="1 7" stroke-linecap="round" opacity=".75"/>';
        if (V.ponte) return fuori + assi(96, 116) + corde(94, 118) + assi(152, 172) + corde(150, 174) +
          '<g transform="translate(' + X(134).toFixed(1) + ',134)"><circle r="11" fill="#2a0c12" stroke="#ff6b78" stroke-width="1.6"/><path d="M-5,-5 L5,5 M5,-5 L-5,5" stroke="#ff6b78" stroke-width="2.4" stroke-linecap="round"/></g>';
        return fuori + assi(96, 172) + corde(94, 174);
      }
      var mx = (x1 + x2) / 2 + (y2 - y1) * .08, my = (y1 + y2) / 2 - (x2 - x1) * .08, op = V.chiusi[a[0]] || V.chiusi[a[1]] ? .3 : 1;
      return '<g opacity="' + op + '"><path d="M' + x1 + "," + y1 + " Q" + mx + "," + my + " " + x2 + "," + y2 + '" fill="none" stroke="#120d06" stroke-width="7" opacity=".55" stroke-linecap="round"/>' +
        '<path d="M' + x1 + "," + y1 + " Q" + mx + "," + my + " " + x2 + "," + y2 + '" fill="none" stroke="#d9c08a" stroke-width="2.4" stroke-dasharray="1 7" stroke-linecap="round" opacity=".75"/></g>';
    }
    var CHIUSO = { mare: ["#0a3a5e", "#4fd8ff", "#9fe4ff"], eruzione: ["#4a0e08", "#ff6a2a", "#ffb07a"], frana: ["#2a2620", "#a89a80", "#d8ccb0"], nebbia: ["#25302a", "#9fb8a8", "#d0e0d6"], ultima: ["#4a1206", "#ff7a2a", "#ffd07a"] };
    function nodo(id) {
      var p = LU[id], x = p[0], y = p[1], z = ZN[id], r = id === "forz" ? 27 : 21, ch = V.chiusi[id];
      if (ch) { var c = CHIUSO[ch] || CHIUSO.mare;
        return '<g><circle cx="' + x + '" cy="' + y + '" r="' + (r + 14) + '" fill="' + c[0] + '" opacity=".92"/><circle cx="' + x + '" cy="' + y + '" r="' + (r + 14) + '" fill="none" stroke="' + c[1] + '" stroke-width="1.4" stroke-dasharray="5 4"/>' +
          [[-16, -10], [8, 2], [-6, 14], [14, -16], [18, 18]].map(function (q) { return '<path d="M' + (x + q[0] - 8) + "," + (y + q[1]) + ' q4,-3.5 8,0 t8,0" fill="none" stroke="' + c[2] + '" stroke-width="1.4" opacity=".7"/>'; }).join("") + "</g>"; }
      var u = emoUrl(z.e);
      return '<g><g transform="translate(' + x + " " + (y - 4) + ") scale(.72) translate(" + (-x) + " " + (-y) + ')" opacity=".55">' + deco(id, x, y) + "</g>" +
        '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 3) + '" fill="none" stroke="' + z.c + '" stroke-width="5" opacity=".3"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#ar_g_' + id + ')" stroke="' + z.c + '" stroke-width="1.8"/>' +
        (u ? '<image href="' + u + '" x="' + (x - r * .62) + '" y="' + (y - r * .62) + '" width="' + r * 1.24 + '" height="' + r * 1.24 + '"/>' : "") + "</g>";
    }
    var isola = "M30,70 C62,18 140,10 200,14 C262,18 332,26 346,82 C358,134 354,200 348,262 C342,322 332,358 280,364 C220,370 140,368 88,352 C38,336 12,300 10,240 C8,180 4,112 30,70 Z";
    var burrone = "M236,124 L252,117 L270,125 L288,116 L306,124 L324,115 L342,123 L356,118 L356,146 L340,152 L322,143 L304,153 L286,144 L268,152 L250,143 L236,149 Z";
    var stelle = ""; for (var i = 0; i < 26; i++) stelle += '<circle cx="' + ((i * 97 + 13) % 360) + '" cy="' + ((i * 53 + 7) % 372) + '" r="' + (i % 3 ? .6 : 1) + '" fill="#fff" opacity="' + (.12 + (i % 4) * .06) + '"/>';
    return '<svg viewBox="0 0 360 372" xmlns="http://www.w3.org/2000/svg"><defs>' + defs + '</defs><rect width="360" height="372" fill="url(#ar_mare)"/>' + stelle +
      '<path d="' + isola + '" fill="none" stroke="#c9b07a" stroke-width="12" opacity=".28"/><path d="' + isola + '" fill="url(#ar_terra)"/>' +
      '<ellipse cx="300" cy="222" rx="40" ry="28" fill="#0c3d60" opacity=".5"/><path d="' + burrone + '" fill="url(#ar_bur)" stroke="#6a5236" stroke-width="1.2"/>' +
      ARCHI.map(sentiero).join("") + ids.map(nodo).join("") + "</svg>";
  }
  function labHTML(V) {
    V = V || { chiusi: {} };
    return Object.keys(LU).map(function (id) {
      var p = LU[id], x = p[0], y = id === "relitto" ? p[1] + 36 : p[1] - (id === "forz" ? 41 : 35), ch = V.chiusi[id];
      var e = ch ? (STRETTA[ch] || STRETTA.mare)[0] : ZN[id].e;
      return '<div class="ar-zlab' + (ch ? " chiuso" : "") + '" style="--zc:' + (ch ? "#4fd8ff" : ZN[id].c) + ";left:" + x + "px;top:" + y + 'px">' + em(e, 13) + esc(ZN[id].n) + "</div>";
    }).join("") + '<div class="ar-zlab" style="--zc:#d9c08a;left:262px;top:134px;height:18px;font-size:9px">🌉 Ponte</div>';
  }
  // dove mettere le facce intorno a un posto (anelli, senza coprire l'etichetta in alto)
  var ANELLI = (function () {
    var out = [];
    [[31, [145, 35, 180, 0, 215, 325, 110, 70]], [52, [160, 20, 125, 55, 195, 345, 230, 310, 90, 250, 290, 0]], [72, [140, 40, 170, 10, 110, 70, 200, 340, 230, 310, 90, 255, 285, 180, 0, 150]]].forEach(function (a) {
      a[1].forEach(function (g) { out.push([a[0], g]); });
    });
    return out;
  })();
  function postiFacce(pos, ordine) {
    var per = {}, out = {};
    ordine.forEach(function (i) { var c = pos.charAt(i); if (c === "9" || c === "") return; var p = M.POSTI[+c]; (per[p] = per[p] || []).push(i); });
    Object.keys(per).forEach(function (p) {
      var c = LU[p], extra = p === "forz" ? 6 : 0;
      per[p].forEach(function (i, k) {
        var a = ANELLI[k % ANELLI.length], r = a[0] + extra + Math.floor(k / ANELLI.length) * 8, g = a[1] * Math.PI / 180;
        var x = Math.max(13, Math.min(347, c[0] + r * Math.cos(g))), y = Math.max(13, Math.min(359, c[1] + r * Math.sin(g)));
        out[i] = [x, y];
      });
    });
    return out;
  }
  // il nome sulla mappa: corto («Johannes Brahms» → «Brahms», «Vincent van Gogh» → «van Gogh»)
  function nomeMappa(n) {
    var p = String(n || "").split(" ");
    if (p.length < 2) return n;
    for (var j = 1; j < p.length; j++) if (/^[IVX]+$/.test(p[j])) return p.slice(0, j + 1).join(" ");   // «Pietro I di Russia» → «Pietro I»
    var u = p[p.length - 1], i = p.length - 1;
    if (u.length < 3 || /^[IVX]+$/.test(u)) { var d = p.slice(0, 2).join(" "); return n.length <= 13 ? n : d.length <= 13 ? d : p[0]; }
    while (i > 1 && /^(van|von|de|di|da|del|della|der|le|la|du|dos|do)$/.test(p[i - 1])) i--;
    var c = p.slice(i).join(" ");
    return c.length <= 13 ? c : u;
  }
  var ANG_PED = [255, 285, 315, 345, 15, 45, 75, 105, 135, 165, 195, 225];
  function postiPedane() { // prima del via: ogni coppia sulla sua pedana intorno al Forziere
    var out = {}, c = LU.forz;
    for (var cp = 0; cp < 12; cp++) {
      var g = ANG_PED[cp] * Math.PI / 180, cs = Math.cos(g), sn = Math.sin(g);
      out[cp * 2] = [c[0] + 57 * cs, c[1] + 57 * sn]; out[cp * 2 + 1] = [c[0] + 80 * cs, c[1] + 80 * sn];
    }
    return out;
  }

  // =====================================================================
  //   3 · LA PARTITA
  // =====================================================================
  function caricaUsate() { try { var u = JSON.parse(localStorage.getItem("sg-arena-usate") || "{}"); return u && typeof u === "object" ? u : {}; } catch (e) { return {}; } }
  function salvaUsate(u) {
    try {
      var k = Object.keys(u).filter(function (x) { return x !== "__n"; });
      if (k.length > 4000) { k.sort(function (a, b) { return u[a] - u[b]; }).slice(0, k.length - 4000).forEach(function (x) { delete u[x]; }); }
      localStorage.setItem("sg-arena-usate", JSON.stringify(u));
    } catch (e) {}
  }
  function mescola(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  function partita(t, C) {
    stile();
    var el = t.el, tono = (t.impostazioni || {}).tono === "leggero" ? "leggero" : "crudo";
    // gli sfidanti: indice = coppia × 2 + posto; i tipi li dà il gioco (sei per tipo, a caso)
    var tipi = mescola([].concat(TIPI, TIPI, TIPI, TIPI, TIPI, TIPI));
    var S = [], visti = {};
    C.forEach(function (c, cp) { c.s.forEach(function (sl, k) {
      var n = sl.nome || "Sfidante", base = n, j = 2; while (visti[n.toLowerCase()]) n = base + " " + (j++); visti[n.toLowerCase()] = 1;
      S.push({ nome: n, gen: sl.gen === "f" ? "f" : "m", foto: sl.foto || "", em: sl.em || "", col: c.da >= 0 ? COL_GIOCATORI[c.da % 12] : COL_GIOCO, da: c.da, cp: cp, tipo: tipi[cp * 2 + k] });
    }); });
    var P = M.nuova(S.map(function (x) { return { nome: x.nome, gen: x.gen, tipo: x.tipo, cp: x.cp }; }), { seme: (Math.random() * 4294967295) >>> 0, crudo: tono === "crudo" });
    var I = indice(), usate = caricaUsate();

    // la scena
    var s = t.schermata({}); s.classList.add("ar-piena");
    var sc = el("div", { class: "ar-scena" });
    var fase = el("div", { class: "ar-fase" }), vivi = el("span", { class: "ar-vivi" });
    var bPausa = el("button", { class: "ar-tondo", text: "⏸", "aria-label": "pausa", onclick: function () { G.pausa = !G.pausa; bPausa.textContent = G.pausa ? "▶" : "⏸"; if (!G.pausa) programma(1200); else clearTimeout(G.tm); } });
    sc.appendChild(el("div", { class: "ar-barra" }, [
      el("button", { class: "ar-tondo", text: "‹", onclick: function () { G.pausa = true; clearTimeout(G.tm); t.conferma("Uscire dall'Arena?", "La partita finisce qui.", "Esci", function () { salvaUsate(usate); t.esci(); }); } }),
      fase, vivi, bPausa ]));
    var mappa = el("div", { class: "ar-mappa" }), isola = el("div", { class: "ar-isola" });
    var V = { chiusi: {}, ponte: false };
    var svgBox = el("div", { html: svgIsola(V) }), labs = el("div", { html: labHTML(V) });
    isola.appendChild(svgBox); isola.appendChild(labs);
    var qui = el("div", { class: "ar-qui" }); isola.appendChild(qui);
    var facce = S.map(function (x, i) {
      var f = el("div", { class: "ar-p", html: facciaHTML(x, 22) + '<span class="nm">' + esc(nomeMappa(x.nome)) + "</span>" });
      isola.appendChild(f); return f;
    });
    isola.appendChild(el("div", { class: "ar-notte" }));
    isola.appendChild(el("div", { class: "ar-luna", html: em("🌙", 26) }));
    mappa.appendChild(isola);
    var giu = el("div", { class: "ar-giu" }), ev = el("div", { class: "ar-ev", onclick: function () { if (!G.fine) avanti(); } });
    giu.appendChild(ev);
    sc.appendChild(mappa); sc.appendChild(giu);
    s._contenuto.appendChild(sc);
    t.mostra(s);

    // misure: la mappa larga quanto lo schermo, ma lascia alla scheda almeno ~240 px
    function misura() {
      if (!document.body.contains(sc)) return window.removeEventListener("resize", misura);
      var W = sc.clientWidth || 360, H = sc.clientHeight || 640, k = Math.min(W / 360, Math.max(170, H - 46 - 244) / 372, 1.3);
      mappa.style.width = Math.round(360 * k) + "px"; mappa.style.height = Math.round(372 * k) + "px";
      isola.style.transform = "scale(" + k + ")";
      if (G && G.rifai) G.rifai(); else adattaFrase();
    }
    window.addEventListener("resize", misura);
    misura();

    var G = { coda: [], i: -1, pausa: false, tm: null, fine: false, giorno: 0, primaConto: S.map(function (x, i) { return i; }), ultimiPos: null };
    // le facce sulla mappa: pos = una cifra a testa; acc = chi c'entra (più grandi, col nome); morti = chi esce in questo momento
    function metti(pos, acc, morti) {
      acc = acc || []; morti = morti || [];
      var ord = S.map(function (x, i) { return i; });
      var dove = pos ? postiFacce(pos, ord) : postiPedane();
      facce.forEach(function (f, i) {
        var d = dove[i], morto = morti.indexOf(i) >= 0;
        if (!d) { if (!f.classList.contains("via")) f.classList.add("via"); return; }
        var a = acc.indexOf(i) >= 0, sc2 = a ? 1.36 : 1;
        f.style.transform = "translate(" + d[0].toFixed(1) + "px," + d[1].toFixed(1) + "px) translate(-50%,-50%) scale(" + sc2 + ")";
        f.classList.toggle("via", false);
        f.classList.toggle("acc", a);
        f.classList.toggle("nomi", a && acc.length <= 3);
        f.classList.toggle("spento", !!acc.length && !a);
        f.classList.toggle("morto", morto);
        var tk = f.firstChild; if (tk && tk.classList) tk.classList.toggle("fuori", morto);
      });
    }
    function contaVivi(pos) { var n = 0; for (var i = 0; i < 24; i++) if (pos.charAt(i) !== "9") n++; return n; }
    function nomeFase(tipo, g) { return tipo === "via" ? em("🔔", 20) + " Il via" : tipo === "giorno" ? em("☀️", 20) + " Giorno " + g : em("🌙", 20) + " Notte " + g; }

    // prepara una fase: il motore la gioca tutta, poi la coda dei momenti da mostrare
    function nuovaFase() {
      if (P.fine) return false;
      var tipo = P.tipo, g = P.g, prima = M.vivi(P).length;
      var E = M.fase(P, []);
      var duello = E.filter(function (e) { return e.k === "duello"; })[0];
      if (duello) {
        G.coda.push({ k: "vs", e: duello });
      } else G.coda.push({ k: "intro", tipo: tipo, g: g, n: prima });
      var vis = [];
      E.forEach(function (e) { if (e.vis) RAC.righe(e).forEach(function (x) { x.pos = e.pos; vis.push(x); }); });
      vis.forEach(function (e, j) {
        var f = RAC.scegli(I, e, P, { usate: usate, tono: tono });
        var morti = e.k === "regalo" ? [] : P.s.filter(function (q) { return q.morto && q.morto.n === e.n; }).map(function (q) { return q.i; });
        G.coda.push({ k: "ev", e: e, testo: f ? f.testo : "", morti: morti, num: j + 1, tot: vis.length, tipo: tipo, g: g });
      });
      if (!P.fine && (tipo === "via" || tipo === "notte")) G.coda.push({ k: "conto", tipo: tipo, g: g });
      if (P.fine) G.coda.push({ k: "vince" });
      return true;
    }
    function avanti() {
      clearTimeout(G.tm);
      if (G.fine || !document.body.contains(sc)) return;
      var vs = sc.querySelector(".ar-tutto.vs"); if (vs) vs.parentNode.removeChild(vs);
      G.i++;
      if (G.i >= G.coda.length) { if (!nuovaFase()) return; }
      var q = G.coda[G.i];
      if (!q) return;
      if (q.k === "intro") return mostraIntro(q);
      if (q.k === "ev") return mostraEv(q);
      if (q.k === "conto") return mostraConto(q);
      if (q.k === "vs") return mostraVs(q);
      if (q.k === "vince") return mostraVince();
    }
    function programma(ms) { clearTimeout(G.tm); if (G.pausa || G.fine) return; G.tm = setTimeout(function () { if (!document.body.contains(sc)) return; avanti(); }, ms); }

    function mostraIntro(q) {
      G.rifai = null; qui.classList.remove("si");
      fase.innerHTML = nomeFase(q.tipo, q.g);
      vivi.innerHTML = "🧍 <b>" + q.n + "</b> in gara";
      mappa.classList.toggle("notte", q.tipo === "notte");
      var sotto = q.tipo === "via" ? "Ogni coppia sulla sua pedana. Al gong: chi corre al Forziere, chi prende un sentiero e scappa." :
        q.tipo === "giorno" ? (q.g === 1 ? "Il primo sole sull'Arena. Ognuno cerca acqua, cibo e un posto sicuro." : "Sorge il sole. In gara restano in " + q.n + ".") :
        "Cala il buio sull'Arena. Chi dorme, chi fa la guardia, chi va a caccia.";
      if (q.tipo === "via") metti(null, []); else if (G.ultimiPos) metti(G.ultimiPos, []);
      ev.innerHTML = '<div class="ar-intro"><div class="big">' + nomeFase(q.tipo, q.g) + '</div><div class="sotto">' + esc(sotto) + "</div></div>";
      programma(q.tipo === "via" ? 4200 : 2400);
    }
    function grassetto(testo, nomi) {
      var h = esc(testo);
      nomi.filter(Boolean).sort(function (a, b) { return b.length - a.length; }).forEach(function (n) {
        var r = new RegExp("(^|[^\\wÀ-ÿ])(" + esc(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![\\wÀ-ÿ])", "g");
        h = h.replace(r, "$1\u0001$2\u0002");
      });
      return h.replace(/\u0001/g, "<b>").replace(/\u0002/g, "</b>");
    }
    function pillDi(e) {
      var k = e.k, x = e.x || {};
      if (/^via_/.test(k)) return '<span class="ar-pill" style="--zc:#ffc247">' + em("🔔", 15) + " Il via</span>";
      if (k === "speciale" && x.tipo === "bestie") { var bb = BESTIE[e.p] || BESTIE.forz; return '<span class="ar-pill" style="--zc:' + (ZN[e.p] || ZN.forz).c + '">' + em(bb[0], 15) + " " + esc(bb[1].replace(/^./, function (c) { return c.toUpperCase(); })) + "</span>"; }
      if (k === "speciale" || k === "stretta" || k === "fuga") { var st = STRETTA[x.tipo] || STRETTA.mare; return '<span class="ar-pill" style="--zc:#4fd8ff">' + em(st[0], 15) + " " + esc(st[1]) + "</span>"; }
      if (k === "ponte") return '<span class="ar-pill" style="--zc:#d9c08a">🌉 Il Ponte di corda</span>';
      if (k === "regalo") return '<span class="ar-pill" style="--zc:#ff9a4a">' + em("🪂", 15) + " Un regalo dal cielo</span>";
      if (k === "duello") return '<span class="ar-pill" style="--zc:#ffc247">⚔️ Il duello</span>';
      if (k === "muove" && e.p2) return '<span class="ar-pill" style="--zc:' + ZN[e.p2].c + '">' + em(ZN[e.p].e, 15) + " " + esc(ZN[e.p].n) + " → " + esc(ZN[e.p2].n) + "</span>";
      var p = e.p && ZN[e.p] ? e.p : null;
      return p ? '<span class="ar-pill" style="--zc:' + ZN[p].c + '">' + em(ZN[p].e, 15) + " " + esc(RAC.POSTO[p][0].replace(/^./, function (c) { return c.toUpperCase(); })) + "</span>" : "";
    }
    function mezzoDi(e) {
      var k = e.k, x = e.x || {};
      if (k === "regalo") return em("🪂", 30) + emOgg(e.o, 30);
      if (k === "bestie") return em((BESTIE[e.p] || BESTIE.forz)[0], 38);
      if (k === "natura") return em({ sete: "💧", fame: "🍖", freddo: "🧊", gas: "🌫️", malattia: "🦠" }[x.causa] || "🌫️", 36);
      if (k === "trappola" || k === "trappola_mette") return em("🪤", 36);
      if (k === "speciale" && x.tipo === "bestie") return em((BESTIE[e.p] || BESTIE.forz)[0], 40);
      if (k === "speciale" || k === "stretta" || k === "fuga") return em((STRETTA[x.tipo] || STRETTA.mare)[0], 38);
      if (k === "ponte") return em("🪓", 34);
      if (k === "alleanza" || k === "via_insieme") return em("🤝", 34);
      if (k === "abbandona") return em("💨", 32);
      if (k === "cura") return em("🩹", 34);
      if (k === "beve" || k === "borraccia") return em("💧", 34);
      if (k === "mangia") return em("🍖", 34);
      if (k === "pesca") return em("🎣", 34);
      if (k === "caccia") return em("🏹", 34);
      if (k === "riparo") return em("⛺", 34);
      if (k === "nascondi") return em("🌿", 34);
      if (k === "muove") return em(ZN[e.p2] ? ZN[e.p2].e : "🧭", 32);
      if (k === "colore") return em(ZN[e.p] ? ZN[e.p].e : "🌙", 30);
      if (e.o) return emOgg(e.o, 36);
      if (RAC.LOTTA[k] || k === "via_scontro") return em("💥", 34);
      return "";
    }
    function chiDi(e) { // [sinistra, destra]
      var k = e.k;
      if (k === "alleanza") return [e.m || e.a || [], []];
      if (k === "ponte") return [e.a || [], e.v || []];
      if (k === "speciale") { var x = e.x || {}, in_ = x.posti ? [] : (e.a || []).slice(); if (x.posti && e.pos) for (var i = 0; i < 24; i++) { var c = e.pos.charAt(i); if (c !== "9" && x.posti.indexOf(M.POSTI[+c]) >= 0) in_.push(i); } return [[], in_.slice(0, 6)]; }
      if (k === "regalo") return [[], e.a || []];
      return [e.a || [], e.v || []];
    }
    function mostraEv(q) {
      var e = q.e, lr = chiDi(e), tutti = lr[0].concat(lr[1]);
      fase.innerHTML = nomeFase(q.tipo, q.g);
      vivi.innerHTML = "🧍 <b>" + contaVivi(e.pos) + "</b> in gara";
      // i cambi della mappa: posti chiusi, ponte tagliato
      var x = e.x || {}, rifai = false;
      if (e.k === "speciale" && x.posti && x.tipo && STRETTA[x.tipo] && x.tipo !== "banchetto" && x.tipo !== "bestie") { x.posti.forEach(function (p) { if (!V.chiusi[p]) { V.chiusi[p] = x.tipo; rifai = true; } }); }
      if (e.k === "ponte" && !V.ponte) { V.ponte = true; rifai = true; }
      if (rifai) { svgBox.innerHTML = svgIsola(V); labs.innerHTML = labHTML(V); }
      metti(e.pos, tutti, q.morti);
      G.ultimiPos = e.pos;
      var dove = e.k === "muove" ? e.p2 : e.p;
      if (dove && LU[dove] && !/^via_/.test(e.k)) { var tq = "translate(" + LU[dove][0] + "px," + LU[dove][1] + "px)"; qui.style.setProperty("--qt", tq); qui.style.transform = tq; qui.style.setProperty("--zc", ZN[dove].c); qui.classList.add("si"); }
      else qui.classList.remove("si");
      var morti = q.morti;
      G.rifai = carta; carta();
      if (morti.length) vibra(morti.length > 1 ? [40, 60, 40] : 35);
      var len = q.testo.length;
      programma(Math.max(4200, Math.min(9000, 2300 + len * 46)) + (morti.length ? 600 : 0));
      function carta() {
      var px = tutti.length <= 2 ? 58 : tutti.length <= 4 ? 46 : 36;
      if (giu.clientHeight < 270) px = Math.round(px * .78);
      function lato(l) { return '<div class="lato">' + l.map(function (i) { return facciaHTML(S[i], px, morti.indexOf(i) >= 0 ? "fuori" : ""); }).join("") + "</div>"; }
      var nomi = S.map(function (x) { return x.nome; });
      var h = '<div class="ar-ev-testa">' + pillDi(e) + '<span class="dx">' + q.num + " / " + q.tot + "</span></div>" +
        '<div class="ar-chi">' + (lr[0].length ? lato(lr[0]) : "") + mezzoDi(e) + (lr[1].length ? lato(lr[1]) : "") + "</div>" +
        '<div class="ar-frase">' + grassetto(q.testo, tutti.map(function (i) { return S[i].nome; }).concat(e.k === "regalo" ? [e.D] : []).concat(nomi.filter(function (n) { return q.testo.indexOf(n) >= 0; }))) + "</div>" +
        (morti.length ? '<div class="ar-pills">' + morti.map(function (i) { return '<span class="ar-campana">' + em("🔔", 18) + " " + esc(S[i].nome) + " è fuori</span>"; }).join("") + "</div>" : "") +
        '<div class="ar-punti">' + Array.apply(null, { length: Math.min(q.tot, 14) }).map(function (_, k) { var j = q.tot > 14 ? Math.round((q.num - 1) * 13 / (q.tot - 1)) : q.num - 1; return '<i class="' + (k < j ? "fatto" : k === j ? "si" : "") + '"></i>'; }).join("") + "</div>";
      ev.innerHTML = h;
      adattaFrase();
      }
    }
    function adattaFrase() {
      var f = ev.querySelector(".ar-frase"); if (!f) return;
      var fs = ev.clientHeight > 330 ? 19 : 17.5; f.style.setProperty("--fs", fs + "px");
      for (var n = 0; n < 14 && ev.scrollHeight > ev.clientHeight + 1 && fs > 12.5; n++) { fs -= .5; f.style.setProperty("--fs", fs + "px"); }
    }
    function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
    function causa(q, corto) {
      var m = q.morto || {}, da = m.da >= 0 ? (corto ? nomeMappa(S[m.da].nome) : S[m.da].nome) : "";
      if (m.come === "trappola") return "la tagliola" + (da ? " di " + da : "");
      if (m.come === "ponte") return "il Ponte, tagliato" + (da ? " da " + da : "");
      if (m.come === "bestie") return (BESTIE[q.posto] || BESTIE.forz)[1];
      if (STRETTA[m.come] && STRETTA[m.come][2]) return STRETTA[m.come][2];
      if (CAUSA[m.come] && !da) return CAUSA[m.come];
      return da ? "da " + da : "l'Arena";
    }
    function mostraConto(q) {
      // (il conto arriva dopo tutti i momenti della fase: chi non è più in gara da quello di prima)
      var caduti = G.primaConto.filter(function (i) { return !P.s[i].vivo; }).sort(function (a, b) { return P.s[a].morto.n - P.s[b].morto.n; });
      G.primaConto = G.primaConto.filter(function (i) { return caduti.indexOf(i) < 0; });
      var resto = G.primaConto.length;
      fase.innerHTML = em("🔔", 20) + " Il conto"; qui.classList.remove("si");
      vivi.innerHTML = "🧍 <b>" + resto + "</b> in gara";
      if (G.ultimiPos) metti(G.ultimiPos, []);
      var titolo = q.tipo === "via" ? "Il conto del via" : "Il conto della notte";
      G.rifai = carta; carta();
      programma(Math.max(4200, 2800 + caduti.length * 900));
      function carta() {
      var h = '<div class="ar-conto-t">' + em("🔔", 40) + "<div><b>" + titolo + "</b><span>" + (caduti.length ? caduti.length + (caduti.length === 1 ? " rintocco" : " rintocchi") + " · restano " + resto : "Restano " + resto) + "</span></div></div>";
      if (!caduti.length) h += '<div class="ar-nessuno">🔕 Nessun rintocco: ' + (q.tipo === "via" ? "al via non è uscito nessuno." : "da ieri non è uscito nessuno.") + "</div>";
      else {
        var prove = [[3, 58], [3, 48], [4, 44], [4, 38]], np = caduti.length;
        var griglia = function (cc, px) { cc = Math.min(cc, np); return '<div class="ar-conto-g' + (px < 40 ? " picc" : "") + '" style="--cc:' + cc + ";max-width:" + cc * 128 + 'px">' + caduti.map(function (i) { var q2 = P.s[i];
          return '<div class="ar-caduto">' + facciaHTML(S[i], px, "fuori") + '<span class="n' + (lungo(S[i].nome) ? " lungo" : "") + '">' + esc(S[i].nome) + '</span><span class="c">' + esc(causa(q2)) + "</span></div>"; }).join("") + "</div>"; };
        // tanti: una lista su due colonne (faccia piccola, nome e come)
        var lista = function (px, picc) { return '<div class="ar-conto-l' + (picc ? " picc" : "") + '">' + caduti.map(function (i) {
          return '<div class="r">' + facciaHTML(S[i], px, "fuori") + '<div class="tx"><b>' + esc(S[i].nome) + "</b><span>" + esc(causa(P.s[i], true)) + "</span></div></div>"; }).join("") + "</div>"; };
        var fatto = false;
        for (var t2 = 0; t2 < prove.length && !fatto; t2++) { ev.innerHTML = h + griglia(prove[t2][0], prove[t2][1]); fatto = ev.scrollHeight <= ev.clientHeight + 1; }
        if (!fatto) { ev.innerHTML = h.replace('class="ar-conto-t"', 'class="ar-conto-t picc"') + lista(34); fatto = ev.scrollHeight <= ev.clientHeight + 1; }
        if (!fatto) ev.innerHTML = h.replace('class="ar-conto-t"', 'class="ar-conto-t picc"') + lista(28, true);
        h = ev.innerHTML;
      }
      ev.innerHTML = h;
      }
    }
    function mostraVs(q) {
      G.rifai = null;
      var e = q.e, a = S[e.a[0]], b = S[e.v[0]];
      fase.innerHTML = "⚔️ Gli ultimi due"; vivi.innerHTML = "🧍 <b>2</b> in gara";
      mappa.classList.remove("notte");
      var tutto = el("div", { class: "ar-tutto vs", onclick: function () { chiudiVs(); } , html:
        '<div class="ar-tit">' + em("🧰", 18) + " Il Forziere · le altre zone sono chiuse</div>" +
        '<div class="ar-vs"><div class="lato">' + facciaHTML(a, 112) + "<b>" + esc(a.nome) + "</b><span>" + squadra(a) + '</span></div><div class="vs">VS</div><div class="lato">' + facciaHTML(b, 112) + "<b>" + esc(b.nome) + "</b><span>" + squadra(b) + "</span></div></div>" +
        '<div class="ar-vince-s">Tutti gli altri sono fuori. Ne resterà uno solo.</div>' });
      sc.appendChild(tutto);
      vibra([30, 80, 30]);
      function chiudiVs() { clearTimeout(G.tm); if (tutto.parentNode) tutto.parentNode.removeChild(tutto); avanti(); }
      clearTimeout(G.tm); if (!G.pausa) G.tm = setTimeout(function () { if (document.body.contains(sc)) chiudiVs(); }, 4200);
    }
    function squadra(x) { var st = C[x.cp].st; return "<i>" + em(st[0], 16) + " " + esc(st[1]) + "</i><i>" + esc(x.da >= 0 ? "di " + (t.giocatori[x.da] || "") : "del gioco") + "</i>"; }
    function diChi(x) { return x.da >= 0 ? "l'ha portat" + (x.gen === "f" ? "a " : "o ") + (t.giocatori[x.da] || "") : "del gioco"; }
    function mostraVince() {
      G.fine = true; clearTimeout(G.tm);
      salvaUsate(usate);
      var w = P.vince, W = S[w], giorni = P.g;
      var fv = RAC.scegli(I, { k: "vince", a: [w], f: P.f, x: { u: P.s[w].uccisi } }, P, { usate: usate, tono: tono });
      var pr = M.premi(P), righe = [];
      pr.forEach(function (r) {
        if (r.k === "eliminazioni") righe.push([em("⚔️", 24), "Più eliminazioni", S[r.a[0]].nome + " · " + r.n, r.a]);
        if (r.k === "alleanza") { var nn = r.a.map(function (i) { return S[i].nome; }), tx = nn.length > 3 ? nn.slice(0, 2).join(", ") + " e altri " + (nn.length - 2) : nn.join(", ").replace(/, ([^,]*)$/, " e $1");
          righe.push([em("🤝", 24), "L'alleanza più lunga", tx + " · " + r.n + (r.n === 1 ? " giorno" : " giorni"), r.a]); }
        if (r.k === "traditore") righe.push([em("🐍", 24), "Il traditore", S[r.a[0]].nome, r.a]);
      });
      var tutto = el("div", { class: "ar-tutto" });
      function fai(px) { tutto.innerHTML =
        '<div class="ar-corona">' + em("👑", Math.round(px / 3)) + "</div>" + facciaHTML(W, px) +
        '<div class="ar-vince-n">' + esc(W.nome) + " vince!</div>" +
        '<div class="ar-vince-s">' + giorni + (giorni === 1 ? " giorno" : " giorni") + " · " + P.s[w].uccisi + (P.s[w].uccisi === 1 ? " eliminato" : " eliminati") + " · " + esc(diChi(W)) + "</div>" +
        (fv ? '<div class="ar-vince-f">' + grassetto(fv.testo, [W.nome]) + "</div>" : "") +
        '<div class="ar-premi">' + righe.map(function (r) { return '<div class="ar-premio">' + r[0] + '<div class="tx"><span>' + esc(r[1]) + "</span><b>" + esc(r[2]) + '</b></div><div class="tks">' + r[3].slice(0, 3).map(function (i) { return facciaHTML(S[i], 34); }).join("") + "</div></div>"; }).join("") + "</div>";
        tutto.appendChild(el("button", { class: "ar-btn", text: "Avanti ▶", style: "width:100%;max-width:360px;flex:none", onclick: function () { t.fine(classifica()); } }));
      }
      sc.appendChild(tutto);
      G.rifai = function () { for (var px = 150; px >= 70; px -= 10) { fai(px); if (tutto.scrollHeight <= tutto.clientHeight + 1) break; } };
      G.rifai();
      vibra([60, 90, 60, 90, 120]);
    }
    // la classifica dei giocatori: conta lo sfidante loro che è andato più avanti
    function classifica() {
      var ordine = P.s.slice().sort(function (a, b) { if (a.i === P.vince) return -1; if (b.i === P.vince) return 1; return (b.morto ? b.morto.n : 1e9) - (a.morto ? a.morto.n : 1e9); });
      var posto = {}; ordine.forEach(function (s2, k) { posto[s2.i] = k + 1; });
      var out = (t.giocatori || []).map(function (n, j) {
        var miei = S.map(function (x, i) { return i; }).filter(function (i) { return S[i].da === j; }).sort(function (a, b) { return posto[a] - posto[b]; });
        var best = miei.length ? miei[0] : -1;
        return { nome: n, pos: best >= 0 ? posto[best] : 99, punti: best >= 0 ? (posto[best] === 1 ? "👑 " + S[best].nome + " vince" : S[best].nome + " · " + posto[best] + "°") : "" };
      });
      out.sort(function (a, b) { return a.pos - b.pos; });
      var p = 0, prec = null; out.forEach(function (x, k) { if (x.pos !== prec) { p = k + 1; prec = x.pos; } x.pos = p; });
      return out;
    }
    // si parte
    window.__arena = { P: P, S: S, G: G, avanti: avanti };   // (per le prove e le foto)
    avanti();
  }

  // =====================================================================
  SG.registra({
    id: ID, nome: "L'Arena", icona: "🏟️", tema: "oro",
    descrizione: "24 sfidanti, un'isola e un solo vincitore: fate le vostre coppie e guardate come va a finire.",
    giocatoriMin: 1, giocatoriMax: 12, difficolta: 1,
    modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Ognuno fa la sua coppia, poi si guarda tutti insieme", amici: true, min: 1 }],
    regole: [
      "Nell'Arena entrano <b>24 sfidanti in 12 coppie</b>. Ognuno di voi fa la sua coppia: un amico, un famoso, chi volete. Le coppie che restano le riempie il gioco con i Bot e con <b>famosi a caso</b>.",
      "Poi si guarda: l'Arena va avanti da sola, <b>giorno e notte</b>, e racconta cosa succede. Si corre al Forziere, ci si allea, ci si tradisce, si cade nelle trappole, si scappa dal mare che sale.",
      "La mappa dice sempre <b>dove sono tutti</b>: ci si incontra solo nello stesso posto, e i posti lontani sono davvero lontani.",
      "Ogni notte suona <b>il conto</b>: chi è uscito e come. Alla fine restano in due, e il duello decide chi vince.",
      "Vince chi ha portato <b>lo sfidante che arriva più avanti</b>. Tocca la scheda per andare avanti più in fretta."
    ],
    riassunto: function (imp) { return imp.tono === "leggero" ? "😅 Leggero" : "🩸 Crudo"; },
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      dove.tono = "crudo";
      box.appendChild(el("div", { class: "etichetta", text: "Come si racconta" }));
      var g = el("div", { class: "modo-griglia", style: "grid-template-columns:1fr 1fr" });
      [["crudo", "🩸 Crudo", "Le eliminazioni come sono"], ["leggero", "😅 Leggero", "Niente sangue: si esce e basta"]].forEach(function (x) {
        var b = el("button", { class: "modo-chip" + (x[0] === "crudo" ? " attiva" : ""), style: "justify-content:center;flex-direction:column", onclick: function () {
          dove.tono = x[0]; [].forEach.call(g.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
        } }, [el("div", { class: "mt", text: x[1] }), el("div", { class: "ms", text: x[2] })]);
        g.appendChild(b);
      });
      box.appendChild(g);
    },
    avvia: function (t) {
      stile();
      var chi = (t.giocatori || []).join("|");
      var C = ULTIME && ULTIME.chi === chi ? ULTIME.C : nuoveCoppie(t);
      schermataCoppie(t, C);
    }
  });
})();
