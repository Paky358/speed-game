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
      ".ar-barra{flex:none;height:46px;display:flex;align-items:center;gap:6px;padding:0 8px}",
      ".ar-tondo{width:36px;height:36px;flex:none;border-radius:50%;border:1px solid rgba(255,255,255,.1);background:rgba(30,36,62,.6);color:inherit;font:inherit;font-size:1.15rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}",
      ".ar-fase{flex:1;min-width:0;font-weight:850;font-size:1.02rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:6px}",
      ".ar-vivi{flex:none;display:flex;align-items:center;gap:3px;height:30px;padding:0 9px;border-radius:15px;background:rgba(10,12,24,.72);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);font-size:.78rem;font-weight:700;color:#a6acc8;white-space:nowrap}",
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
      // ◀ ▶ avanti e indietro tra i momenti (3 dic 2026): in fondo alla scheda; i puntini vanno in mezzo, «Torna al punto» quando si guarda indietro
      ".ar-giu{position:relative}",
      ".ar-ev.nav{padding-bottom:52px}",
      ".ar-ev.nav .ar-punti{position:absolute;left:58px;right:58px;bottom:22px;margin:0;padding:0;flex-wrap:nowrap;overflow:hidden}",
      ".ar-ev.nav.dietro .ar-punti{visibility:hidden}",
      ".ar-nav{position:absolute;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));height:52px;z-index:31;display:flex;align-items:center;justify-content:space-between;padding:0 7px;box-sizing:border-box;pointer-events:none}",
      ".ar-nav.no{display:none}",
      ".ar-nv{pointer-events:auto;width:42px;height:42px;flex:none;border-radius:50%;border:1px solid rgba(255,255,255,.13);background:rgba(13,16,32,.72);color:#f4f5fb;font:inherit;font-size:1rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 4px 12px rgba(0,0,0,.3)}",
      ".ar-nv:disabled{visibility:hidden}",
      ".ar-nv.via{visibility:hidden}",
      ".ar-nv-m{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;position:relative}",
      ".ar-torna{pointer-events:auto;position:relative;border:none;border-radius:999px;padding:9px 15px;background:#e0225a;color:#fff;font:inherit;font-size:.86rem;font-weight:850;cursor:pointer;white-space:nowrap;box-shadow:0 4px 14px rgba(224,34,90,.35)}",
      ".ar-nuovo{position:absolute;right:-6px;top:-13px;padding:2px 7px;border-radius:999px;background:#ffc247;color:#0d1020;font-size:.66rem;font-weight:900;line-height:1.3;animation:arNuovo 1.4s ease-in-out infinite}",
      "@keyframes arNuovo{0%,100%{opacity:1}50%{opacity:.55}}",
      ".ar-nv-dice{font-size:.78rem;font-weight:750;color:#a6acc8;text-align:center;animation:arEntra .25s ease both}",
      ".ar-nv-t{position:absolute;left:22px;right:22px;bottom:4px;height:2px;border-radius:1px;background:rgba(255,255,255,.28);transform-origin:left center;transform:scaleX(0)}",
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
      ".ar-conto-l.tre{grid-template-columns:1fr 1fr 1fr}.ar-conto-l.tre .r{gap:4px;padding:2px 3px}.ar-conto-l.tre b{font-size:.68rem}.ar-conto-l.tre span{font-size:.58rem}",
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
      // telefono basso e nomi lunghi: tutto un filo più raccolto, così «Avanti» resta intero
      ".ar-tutto.fitto{gap:8px;padding-top:calc(8px + env(safe-area-inset-top));padding-bottom:calc(12px + env(safe-area-inset-bottom))}.ar-tutto.fitto .ar-vince-n{font-size:1.5rem}.ar-tutto.fitto .ar-vince-s{font-size:.8rem}.ar-tutto.fitto .ar-vince-f{font-size:.86rem;line-height:1.3}.ar-tutto.fitto .ar-premi{gap:5px}.ar-tutto.fitto .ar-premio{padding:5px 10px}.ar-tutto.fitto .ar-premio .tx b{font-size:.84rem}",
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
      ".ar-sl .n.vuoto{color:#ff5c8a}.ar-sl .n.lungo,.ar-caduto .n.lungo{font-size:.66rem}.ar-sl .n.lungo{-webkit-line-clamp:3}",
      ".ar-gen{display:flex;gap:3px}",
      ".ar-gen button{width:28px;height:24px;border-radius:8px;border:0;font:inherit;font-size:.82rem;font-weight:900;cursor:pointer;color:#a6acc8;background:rgba(10,12,24,.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);padding:0}",
      ".ar-gen button.si{color:#fff;background:#e0225a;box-shadow:none}",
      ".ar-gen.manca button{box-shadow:inset 0 0 0 1.5px #ffc247;color:#ffe2b0}",
      ".ar-cerca{font-size:.72rem;color:#a6acc8;font-weight:700}",
      ".ar-piede{flex:none;display:flex;gap:8px;padding:8px 10px calc(10px + env(safe-area-inset-bottom));border-top:1px solid rgba(255,255,255,.06);background:rgba(13,16,32,.92)}",
      ".ar-fine-foto{display:flex;justify-content:center;margin-top:12px}.ar-fine-foto .btn{width:auto;min-width:0;padding:0 26px}",
      ".ar-vince-piede{display:flex;gap:8px;width:100%;max-width:360px;flex:none}.ar-vince-piede .ar-btn{flex:1;white-space:nowrap}.ar-vince-piede .ar-btn.vetro{flex:none;padding:0 16px}",
      ".ar-piede .ar-btn{flex:1;min-width:0;padding:0 8px;white-space:nowrap}.ar-piede .ar-btn.vetro{flex:none;padding:0 14px}",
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
      ".ar-f-chi{display:flex;gap:8px}.ar-f-chi .ar-caso{width:auto;flex:1;min-width:0;white-space:nowrap}.ar-f-chi .ar-bot{flex:none;padding:0 14px;white-space:nowrap}",
      ".ar-foto-g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}",
      ".ar-incolla{min-height:58px;margin:8px 0 0;border-radius:14px;border:1.5px dashed rgba(255,46,136,.7);background:rgba(224,34,90,.08);outline:0;display:flex;align-items:center;justify-content:center;color:#a6acc8;font-weight:700;font-size:.9rem;caret-color:transparent;overflow:hidden;max-height:58px}",
      ".ar-incolla:empty::before{content:\"📋 Tieni premuto qui\"}",
      "@media (max-height:700px){.ar-incolla{min-height:48px;max-height:48px}}",
      ".ar-gbox{margin-top:8px}.ar-gbox:empty{display:none}",
      ".ar-gcerca{width:100%;border:0;border-radius:16px;padding:11px 14px;font:inherit;color:#f4f5fb;background:rgba(30,36,62,.8);box-shadow:inset 0 0 0 1.5px rgba(79,216,255,.5);display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;cursor:pointer}",
      ".ar-gcerca b{font-size:1rem;font-weight:850}.ar-gcerca span{font-size:.84rem;color:#a6acc8;font-weight:650;line-height:1.3}",
      ".ar-gincolla{width:100%;box-shadow:inset 0 0 0 1.5px #ff2e88!important}",
      ".ar-gnota{font-size:.84rem;color:#a6acc8;font-weight:650;line-height:1.35;text-align:center;margin:8px 4px 0}",
      ".ar-glink{border:0;background:none;color:#ff7aa8;font:inherit;font-weight:800;padding:0;cursor:pointer;text-decoration:underline}",
      ".ar-foto-g button{position:relative;aspect-ratio:1;border:0;border-radius:12px;overflow:hidden;padding:0;cursor:pointer;background:#20243e}",
      ".ar-foto-g img{width:100%;height:100%;object-fit:cover;object-position:50% 22%;display:block}",
      ".ar-foto-g span{position:absolute;left:0;right:0;bottom:0;padding:10px 4px 3px;font-size:.62rem;font-weight:750;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.8));text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".ar-msg{font-size:.82rem;color:#a6acc8;font-weight:650;text-align:center;padding:4px}",
      ".ar-avviso{position:absolute;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:45;max-width:86%;padding:10px 16px;border-radius:14px;background:#2a1220;color:#ffe2ea;font-weight:750;font-size:.9rem;box-shadow:0 8px 24px rgba(0,0,0,.5),inset 0 0 0 1px #ff2e88;text-align:center;animation:arVelo .2s ease both}",
      // online: le coppie degli altri, chi è pronto, il posto della targhetta di chi guarda
      ".ar-cp.ferma .ar-sl{cursor:default}.ar-cp.ferma .ar-sl:active{background:none}",
      ".ar-gen button:disabled{cursor:default}",
      ".ar-pronti{flex:none;display:flex;justify-content:space-between;gap:8px;padding:6px 14px 0;font-size:.8rem;font-weight:750;color:#a6acc8;min-height:22px}",
      ".ar-pr-c{color:#ffe2b0}",
      ".ar-scena.targa{padding-bottom:calc(62px + env(safe-area-inset-bottom))}",
      ".schermata.ar-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",
      ".ar-attesa{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;font-size:1.1rem;padding:20px}",
      ".ar-conto-x{display:flex;flex-direction:column;align-items:center;gap:4px;margin-top:6px;font-size:.92rem;font-weight:750;color:#a6acc8}.ar-cx-n{color:#f4f5fb}.ar-cx-c{color:#ffe2b0}",
      // i fogli: la scommessa, il regalo
      ".ar-sh{gap:9px}",
      ".ar-sh-t{flex:none;display:flex;align-items:center;gap:10px}.ar-sh-t>div{flex:1;min-width:0}.ar-sh-t b{display:block;font-size:1.12rem;font-weight:900;line-height:1.2}.ar-sh-t span{display:block;font-size:.8rem;color:#a6acc8;font-weight:650;line-height:1.3}",
      ".ar-sh-g{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px 4px}",
      ".ar-sh-c{min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;padding:5px 1px 4px;border:0;border-radius:12px;background:none;color:inherit;font:inherit;cursor:pointer}",
      ".ar-sh-c span{max-width:100%;font-size:.62rem;font-weight:800;line-height:1.1;text-align:center;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.ar-sh-c span.lungo{font-size:.56rem}.ar-sh-c span.lungo2{font-size:.5rem}",
      ".ar-sh-c.si{background:rgba(224,34,90,.25);box-shadow:inset 0 0 0 1.5px #ff2e88}",
      ".ar-sh-doni{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}",
      ".ar-sh-d{min-width:0;height:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;border-radius:14px;background:rgba(30,36,62,.8);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);color:#f4f5fb;font:inherit;font-size:.7rem;font-weight:800;cursor:pointer;padding:0 2px}",
      ".ar-sh-d span{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".ar-sh-d.si{background:rgba(224,34,90,.25);box-shadow:inset 0 0 0 1.5px #ff2e88}",
      ".ar-sh-p{flex:none;display:flex;gap:8px}.ar-sh-p .ar-btn{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ar-sh-p .ar-btn.vetro{flex:none;padding:0 16px}",
      ".ar-btn:disabled{opacity:.55;cursor:default}",
      // 📜 Rileggi
      ".ar-foglio.ar-leggi{height:88%;max-height:88%;overflow:hidden;padding-bottom:calc(8px + env(safe-area-inset-bottom))}",
      ".ar-lg-l{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:6px;padding:2px 2px 8px}",
      ".ar-lg-f{flex:none;display:flex;align-items:center;gap:6px;margin-top:8px;font-size:.86rem;font-weight:900;color:#ffe2b0}",
      ".ar-lg-e{flex:none;display:flex;align-items:flex-start;gap:8px;padding:7px 9px;border-radius:12px;background:rgba(30,36,62,.55)}",
      ".ar-lg-e.morte{box-shadow:inset 3px 0 0 #ff3b4f}",
      ".ar-lg-e .tks{display:flex;flex:none;padding-top:2px}.ar-lg-e .tks .ar-tk+.ar-tk{margin-left:-7px}",
      ".ar-lg-e .tx{flex:1;min-width:0;font-size:.84rem;line-height:1.36;font-weight:560}.ar-lg-e .tx b{font-weight:850}",
      ".ar-lg-c{flex:none;display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:12px;background:rgba(214,60,74,.14);box-shadow:inset 0 0 0 1px rgba(255,107,120,.35)}",
      ".ar-lg-c.oro{background:rgba(255,194,71,.12);box-shadow:inset 0 0 0 1px rgba(255,194,71,.4)}",
      ".ar-lg-c .tx{min-width:0}.ar-lg-c b{display:block;font-size:.84rem;font-weight:900}.ar-lg-c span{display:block;font-size:.78rem;color:#ffc3ca;font-weight:650;line-height:1.3}"
    ].join("");
    document.head.appendChild(st);
  }

  // =====================================================================
  //   1 · LE COPPIE (chi entra nell'arena)
  // =====================================================================
  var ULTIME = null;   // le coppie dell'ultima partita (stessi giocatori: si ritrovano alla Rivincita)
  function prefCaso() { try { var x = JSON.parse(localStorage.getItem("sg-arena-caso") || "{}"); return { mondo: x.mondo || "tutti", paese: x.paese || "mondo" }; } catch (e) { return { mondo: "tutti", paese: "mondo" }; } }
  function salvaCaso(o) { try { localStorage.setItem("sg-arena-caso", JSON.stringify(o)); } catch (e) {} }

  // le 12 coppie: prima quelle dei giocatori (ognuno la sua: lui e un posto da riempire), poi i Bot a due a due, poi i famosi a caso.
  // gioc: [{ nome, e (l'emoji del suo gettone), id (online) }]
  function nuoveCoppie(gioc) {
    gioc = gioc.slice(0, 12);
    var C = [];
    for (var i = 0; i < 12; i++) C.push({ st: STEMMI[i], da: i < gioc.length ? i : -1, di: i < gioc.length ? String(gioc[i].nome).slice(0, 16) : "", pid: i < gioc.length ? gioc[i].id || "" : "", s: [{}, {}] });
    gioc.forEach(function (g, i) { C[i].s[0] = { nome: String(g.nome).slice(0, 18), gen: "", em: g.e || "🙂" }; C[i].s[1] = {}; });
    var bot = [];
    try { bot = (SG.bot && SG.bot.prendi) ? SG.bot.prendi(8, { escludi: gioc.map(function (g) { return g.nome; }) }) : []; } catch (e) {}
    // (24 dic 2026) mai un Bot col gettone di chi gioca: al suo posto entra un famoso a caso (il gettone di un Bot non cambia mai)
    bot = bot.map(slotBot).filter(function (b) { return !gioc.some(function (g) { return (g.e || "🙂") === b.em; }); });
    var k = gioc.length;
    for (var b = 0; b < bot.length && k < 12; b += 2, k++) C[k].s = [bot[b], bot[b + 1] || { caso: 1 }];
    for (; k < 12; k++) C[k].s = [{ caso: 1 }, { caso: 1 }];
    return C;
  }
  // l'emoji del gettone di un giocatore: il mio dal profilo, gli altri quello che mandano (o quello di riserva)
  function emojiDi(t, nome, omino) {
    if (omino && omino.g && omino.e) return omino.e;
    var g = null;
    try { if (t && t.nomeProfilo && nome === t.nomeProfilo() && t.mioOmino) g = t.mioOmino(nome); } catch (e) {}
    if (!(g && g.e)) try { g = window.SGGettone ? SGGettone.riserva(nome) : null; } catch (e) {}
    return g && g.e || "🙂";
  }
  function colCoppia(c) { return c.da >= 0 ? COL_GIOCATORI[c.da % 12] : COL_GIOCO; }
  function slotBot(b) { return { nome: b.nome, gen: BOT_GEN[b.id] || "m", em: (b.omino && b.omino.e) || "🤖", bot: b.id }; }
  // (24 dic 2026) un cognome lungo resta su una riga sola: si rimpicciolisce solo quel nome, finché la parola più lunga ci sta (mai «Kovalevskaj-a»)
  function stringiNomi(box, sel, min) {
    [].forEach.call(box.querySelectorAll(sel), function (n) {
      if (!n.clientWidth) return;
      for (var p = parseFloat(getComputedStyle(n).fontSize); n.scrollWidth > n.clientWidth && p > min; ) { p = Math.max(min, p - .25); n.style.fontSize = p + "px"; }
      if (n.scrollWidth > n.clientWidth && min < 7) { n.style.maxWidth = "calc(100% + 6px)"; n.style.margin = "0 -3px"; }   // («Schwarzenegger»: un filo oltre la sua colonna)
      if (n.scrollWidth > n.clientWidth) n.style.overflowWrap = "anywhere";   // (una parola smisurata: meglio a capo che tagliata)
    });
  }
  function lungo(n) { n = String(n || ""); return n.length > 13 || n.split(" ").some(function (w) { return w.length >= 9; }); }
  function pieno(sl) { return !!(sl && sl.nome); }
  function nomiUsati(C) { var u = {}; C.forEach(function (c) { c.s.forEach(function (s) { if (s.nome) u[s.nome.toLowerCase()] = 1; }); }); return u; }
  // uno sfidante che arriva da un altro telefono: solo campi semplici e corti (la foto: Wikimedia o una foto piccola del telefono)
  function slotPulito(x) {
    x = x || {};
    var f = typeof x.foto === "string" ? x.foto : "";
    var foto = /^https:\/\/(commons|upload)\.wikimedia\.org\//.test(f) && f.length < 700 || /^data:image\/jpeg;base64,/.test(f) && f.length < 24000 ? f : "";
    var nome = String(x.nome || "").replace(/\s+/g, " ").trim().slice(0, 24);
    if (!nome) return {};
    var o = { nome: nome, gen: x.gen === "f" ? "f" : x.gen === "m" ? "m" : "", foto: foto, em: String(x.em || "").slice(0, 16) };
    if (x.caso) o.caso = 1;
    if (x.bot) o.bot = String(x.bot).slice(0, 16);
    return o;
  }
  function coppiePulite(C) {
    if (!Array.isArray(C) || C.length !== 12) return null;
    return C.map(function (c, i) {
      c = c || {};
      var s = Array.isArray(c.s) ? c.s : [];
      return { st: STEMMI[i], da: +c.da >= 0 && +c.da < 12 ? +c.da : -1, di: String(c.di || "").slice(0, 16), pid: String(c.pid || "").slice(0, 40), s: [slotPulito(s[0]), slotPulito(s[1])] };
    });
  }

  // «Le coppie». on (solo online): { mio (la mia coppia, -1 = nessuna), host, cambia(i, k, sl) (uno sfidante cambiato da me),
  //   pronto(si), onVia() (chi tiene la partita fa cominciare, a posti pieni), onEsci, targa }.
  // Torna { sc, aggiorna(C nuove), slot(i, k), info(vm), vai(forza) } per quello che arriva dalla rete.
  function schermataCoppie(t, C, on) {
    stile();
    var el = t.el, s = t.schermata({}); s.classList.add("ar-piena");
    var sc = el("div", { class: "ar-scena" + (on && on.targa ? " targa" : "") });
    var bar = el("div", { class: "ar-barra" }, [
      el("button", { class: "ar-tondo", text: "‹", onclick: function () { if (on) on.onEsci(); else t.esci(); } }),
      el("div", { class: "ar-fase", html: em("🏟️", 22) + " Le coppie" }),
      el("span", { class: "ar-vivi", html: "🧍 <b>24</b> sfidanti" })
    ]);
    var lista = el("div", { class: "ar-lista" });
    var dei = C.filter(function (c) { return c.da >= 0; }).length;
    function puo(i) { return !on || (on.mio >= 0 && i === on.mio) || (on.host && C[i].da < 0); }
    function cambiato(i, k) { if (on && on.cambia) on.cambia(i, k, C[i].s[k]); }
    lista.appendChild(el("div", { class: "ar-nota", text: !on ? "Tocca una faccia per cambiarla: un famoso a caso, la foto, un Bot. Con ♂ e ♀ dici lui o lei. Le coppie del gioco le cambi uguale." :
      on.mio >= 0 ? "Fai la tua coppia: tocca una faccia per cambiarla (un famoso a caso, la foto, un Bot) e dì lui o lei con ♂ e ♀." + (on.host ? " Le coppie del gioco le cambi tu." : "") :
      "Gli altri fanno le loro coppie: questa partita la guardi." }));
    var nodi = [];
    function blocco(titolo, filtro) {
      var idx = []; C.forEach(function (c, i) { if (filtro(c, i)) idx.push(i); });
      if (!idx.length) return;
      lista.appendChild(el("div", { class: "ar-et", text: titolo }));
      var g = el("div", { class: "ar-cps" });
      idx.forEach(function (i) { g.appendChild(cartaCoppia(i)); });
      lista.appendChild(g);
    }
    function cartaCoppia(i) {
      var c = C[i], col = colCoppia(c);
      var di = c.da >= 0 ? (on && i === on.mio ? "tu" : "di " + c.di) : "";   // (le coppie del gioco lo dice già il titolo sopra)
      var card = el("div", { class: "ar-cp" + (puo(i) ? "" : " ferma"), style: "--c:" + col }, [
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
      sl.col = colCoppia(C[i]);
      var mio = puo(i);
      n.appendChild(el("span", { html: pieno(sl) ? facciaHTML(sl, 46) : facciaHTML(null, 46, "vuota") }));
      n.appendChild(el("span", { class: "n" + (pieno(sl) ? "" : " vuoto") + (pieno(sl) && lungo(sl.nome) ? " lungo" : ""), text: pieno(sl) ? sl.nome : sl.attesa ? "Cerco…" : mio ? "Aggiungi" : "…" }));
      if (pieno(sl)) {
        var gb = el("div", { class: "ar-gen" + (sl.gen || !mio ? "" : " manca") });
        [["m", "♂"], ["f", "♀"]].forEach(function (x) {
          if (!mio && sl.gen !== x[0]) return;   // (le coppie degli altri: solo il segno scelto)
          var b = el("button", { class: sl.gen === x[0] ? "si" : "", text: x[1], "aria-label": x[0] === "m" ? "lui" : "lei", onclick: function (ev) {
            ev.stopPropagation(); if (!mio) return; sl.gen = x[0]; disegnaSlot(i, k); cambiato(i, k);
          } });
          gb.appendChild(b);
        });
        n.appendChild(gb);
      } else if (sl.attesa) n.appendChild(el("span", { class: "ar-cerca", text: "🎲" }));
      n.onclick = mio ? function () { apriFoglio(i, k); } : null;
    }
    if (!on) blocco(dei > 1 ? "LE VOSTRE COPPIE" : "LA TUA COPPIA", function (c) { return c.da >= 0; });
    else {
      blocco("LA TUA COPPIA", function (c, i) { return c.da >= 0 && i === on.mio; });
      blocco("LE COPPIE DEGLI AMICI", function (c, i) { return c.da >= 0 && i !== on.mio; });
    }
    blocco("LE COPPIE DEL GIOCO", function (c) { return c.da < 0; });

    // i famosi a caso che mancano (in fila, uno alla volta, senza doppioni). Online lo fa solo chi tiene la partita
    function riempiCaso(soloVuoti, poi) {
      if (on && !on.host) return poi && poi();
      var da = [];
      C.forEach(function (c, i) { c.s.forEach(function (sl, k) { if (!pieno(sl) && (soloVuoti || sl.caso)) da.push([i, k]); }); });
      if (!da.length) return poi && poi();
      da.forEach(function (x) { C[x[0]].s[x[1]].attesa = 1; disegnaSlot(x[0], x[1]); });
      var p = prefCaso(), q = 0, gm = Math.random() < .5;
      (function uno() {
        if (!document.body.contains(sc)) return;
        if (q >= da.length) return poi && poi();
        var x = da[q++], sl = C[x[0]].s[x[1]];
        if (pieno(sl)) return uno();   // (intanto l'ha fatto qualcuno)
        gm = !gm;
        F.prendi({ mondo: p.mondo, paese: p.paese, gen: sl.gen || (gm ? "m" : "f") }, nomiUsati(C), function (f) {
          if (!pieno(C[x[0]].s[x[1]])) { C[x[0]].s[x[1]] = { nome: f.nome, gen: f.gen, foto: f.foto, em: f.em, caso: 1 }; cambiato(x[0], x[1]); }
          disegnaSlot(x[0], x[1]);
          uno();
        });
      })();
    }

    // il foglio per fare uno sfidante
    function apriFoglio(i, k) {
      var sl = C[i].s[k], bozza = { nome: sl.nome || "", gen: sl.gen || "", foto: sl.foto || "", em: sl.em || "", bot: sl.bot || "", caso: sl.caso || 0, col: colCoppia(C[i]) };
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
      // 🤖 un Bot sceglie CHI è lo sfidante (nome, lui/lei, faccia): sta accanto al famoso a caso, non sotto «La foto» (3 dic 2026)
      var bBot = el("button", { class: "ar-btn vetro ar-bot", text: "🤖 Un Bot", onclick: function () {
        var u = nomiUsati(C), tutti = []; try { tutti = SG.bot.tutti(); } catch (e) {}
        var ug = {}; C.forEach(function (c) { c.s.forEach(function (x) { if (x !== sl && x.em && !x.bot) ug[x.em] = 1; }); });
        var liberi = tutti.filter(function (b) { return !u[b.nome.toLowerCase()] || b.nome === sl.nome; }), soli = liberi.filter(function (b) { return !(b.gettone && ug[b.gettone.e]); });
        if (soli.length) liberi = soli;   // (prima i Bot con un gettone che non ha nessuno)
        var b = liberi[Math.floor(Math.random() * liberi.length)] || tutti[0];
        if (!b) return; var x = slotBot(b); bozza.nome = x.nome; bozza.gen = x.gen; bozza.em = x.em; bozza.foto = ""; bozza.bot = x.bot; bozza.caso = 0;
        campo.value = x.nome; disegnaGen(); rifaiAnteprima(); griglia.innerHTML = ""; gbox.innerHTML = ""; togliZona(); msg.textContent = "";
      } });
      fg.appendChild(el("div", { class: "ar-f-chi" }, [bCaso, bBot]));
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
      file.addEventListener("change", function () { var f = file.files && file.files[0]; if (f) fotoDaFile(f, function (u) { if (u) { bozza.foto = u; bozza.em = ""; rifaiAnteprima(); } }, on ? 96 : 240); file.value = ""; });
      // 🌐 la foto da Google (3 dic 2026, il proprietario: «un tasto che mi porta su Google, copio la foto, torno e la incollo»)
      // (scelta B del proprietario: Google sta in fondo alle foto trovate, «Nessuna va bene? Cerca su Google», poi «Incolla la foto copiata»)
      var zona = null, gbox = el("div", { class: "ar-gbox" });
      var NON_FOTO = "Non hai copiato una foto: su Google tienila premuta, tocca «Copia immagine» e torna qui.";
      function boxGoogle(trovate) {
        gbox.innerHTML = ""; togliZona();
        gbox.appendChild(el("button", { class: "ar-gcerca", onclick: apriGoogle }, [
          el("b", { text: trovate ? "🌐 Nessuna va bene? Cerca su Google" : "🌐 Cercala su Google" }),
          el("span", { text: "Tieni premuta la foto, tocca «Copia immagine» e torna qui." }) ]));
      }
      function apriGoogle() {
        var q = (campo.value || "").trim(); if (!q) { msg.textContent = "Scrivi prima il nome."; campo.focus(); return; }
        window.open("https://www.google.com/search?udm=2&q=" + encodeURIComponent(q), "_blank");
        gbox.innerHTML = ""; togliZona();
        gbox.appendChild(el("button", { class: "ar-btn vetro ar-gincolla", text: "📋 Incolla la foto copiata", onclick: function () { incolla(); } }));
        gbox.appendChild(el("div", { class: "ar-gnota" }, ["Su Google tieni premuta la foto e tocca «Copia immagine». ", el("button", { class: "ar-glink", text: "Riapri Google", onclick: apriGoogle })]));
      }
      function togliZona() { if (zona && zona.parentNode) zona.parentNode.removeChild(zona); zona = null; }
      function presa(u) {
        if (!document.body.contains(fg)) return;
        if (!u) { msg.textContent = NON_FOTO; return; }
        bozza.foto = u; bozza.em = ""; rifaiAnteprima(); griglia.innerHTML = ""; gbox.innerHTML = ""; togliZona(); msg.textContent = "✓ Foto incollata";
      }
      function daBlob(b) { if (!b || !/^image\//.test(b.type || "image/")) return presa(null); fotoDaFile(b, presa, on ? 96 : 240); }
      // un indirizzo copiato («Copia indirizzo immagine»): prima come file; se il sito non lo lascia leggere, la foto col suo indirizzo
      function daTesto(tx) {
        tx = String(tx || "").trim();
        if (/^data:image\//.test(tx)) { fetch(tx).then(function (r) { return r.blob(); }).then(daBlob, function () { presa(null); }); return; }
        if (!/^https?:\/\/\S+$/.test(tx)) return presa(null);
        fetch(tx).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { if (!/^image\//.test(b.type)) throw 0; daBlob(b); }).catch(function () {
          var im = new Image(); im.onload = function () { presa(tx.length < 700 ? tx : null); }; im.onerror = function () { presa(null); }; im.src = tx;
        });
      }
      // dove il telefono non lascia leggere gli appunti dal tasto: un riquadro dove tenere premuto e scegliere «Incolla»
      function chiediZona() {
        if (!zona) { zona = el("div", { class: "ar-incolla", contenteditable: "true", inputmode: "none", text: "" }); gbox.appendChild(zona); }
        msg.textContent = "Tieni premuto nel riquadro qui sotto e scegli «Incolla».";
        try { zona.focus(); } catch (e) {}
      }
      function incolla() {
        var cl = navigator.clipboard;
        if (!cl || !cl.read) return chiediZona();
        msg.textContent = "📋 Incollo…";
        cl.read().then(function (items) {
          var img = null, txt = null;
          (items || []).forEach(function (it) { (it.types || []).forEach(function (ty) { if (!img && /^image\//.test(ty)) img = [it, ty]; if (!txt && ty === "text/plain") txt = it; }); });
          if (img) return img[0].getType(img[1]).then(daBlob);
          if (txt) return txt.getType("text/plain").then(function (b) { return b.text(); }).then(daTesto);
          presa(null);
        }).catch(function () { chiediZona(); });
      }
      function suIncolla(e) {
        if (!document.body.contains(fg)) return document.removeEventListener("paste", suIncolla, true);
        var d = e.clipboardData; if (!d) return;
        var f = null, it = d.items || [];
        for (var j = 0; j < it.length && !f; j++) if (it[j].kind === "file" && /^image\//.test(it[j].type)) f = it[j].getAsFile();
        if (!f && d.files && d.files[0] && /^image\//.test(d.files[0].type)) f = d.files[0];
        if (f) { e.preventDefault(); return daBlob(f); }
        if (zona && (e.target === zona || zona.contains(e.target))) {
          e.preventDefault();
          var m = /<img[^>]+src="([^"]+)"/i.exec(d.getData("text/html") || "");
          daTesto(m ? m[1].replace(/&amp;/g, "&") : d.getData("text/plain"));
        }
      }
      document.addEventListener("paste", suIncolla, true);
      var riga = el("div", { class: "ar-f-riga ar-f-foto" }, [
        el("button", { class: "ar-chip", text: "🔍 Cerca la foto", onclick: function () {
          var q = (campo.value || "").trim(); if (!q) { msg.textContent = "Scrivi prima il nome, poi cerca la foto."; campo.focus(); return; }
          msg.textContent = "🔍 Cerco «" + q + "» su Wikipedia…"; griglia.innerHTML = ""; gbox.innerHTML = ""; togliZona();
          F.cercaFoto(q, function (l) {
            if (!document.body.contains(fg)) return;
            msg.textContent = l.length ? "Tocca la foto giusta:" : "📶 Nessuna foto trovata per «" + q + "».";
            boxGoogle(l.length > 0);
            l.forEach(function (x) { griglia.appendChild(el("button", { html: '<img alt="" loading="lazy" src="' + esc(x.src) + '">' + (x.nome ? "<span>" + esc(x.nome) + "</span>" : ""), onclick: function () { bozza.foto = x.src; bozza.em = ""; rifaiAnteprima(); msg.textContent = "✓ Foto scelta"; } })); });
          });
        } }),
        el("button", { class: "ar-chip", text: "📷 Dalla galleria", onclick: function () { file.click(); } }),
        el("button", { class: "ar-chip", text: "🙂 Emoji", onclick: function () {
          var l = window.SGGettone ? SGGettone.lista() : [{ e: "🙂" }]; bozza.em = l[Math.floor(Math.random() * l.length)].e; bozza.foto = ""; rifaiAnteprima();
        } }),
        file
      ]);
      fg.appendChild(riga);
      var msg = el("div", { class: "ar-msg" }), griglia = el("div", { class: "ar-foto-g" });
      fg.appendChild(msg); fg.appendChild(griglia); fg.appendChild(gbox);
      fg.appendChild(el("button", { class: "ar-btn", text: "✓ Fatto", onclick: function () {
        bozza.nome = (campo.value || "").replace(/\s+/g, " ").trim().slice(0, 20);
        if (!bozza.nome) { msg.textContent = "Scrivi un nome o tocca «🎲 Un famoso a caso»."; return; }
        if (!bozza.foto && !bozza.em) bozza.em = window.SGGettone ? SGGettone.riserva(bozza.nome).e : "🙂";
        C[i].s[k] = { nome: bozza.nome, gen: bozza.gen, foto: bozza.foto, em: bozza.em };
        if (bozza.bot) C[i].s[k].bot = bozza.bot;
        if (bozza.caso) C[i].s[k].caso = 1;
        disegnaSlot(i, k); chiudi(); cambiato(i, k);
      } }));
      velo.appendChild(fg); sc.appendChild(velo);
      function chiudi() { document.removeEventListener("paste", suIncolla, true); if (velo.parentNode) velo.parentNode.removeChild(velo); }
    }

    var avviso = null;
    function dici(tx) {
      if (avviso && avviso.parentNode) avviso.parentNode.removeChild(avviso);
      avviso = el("div", { class: "ar-avviso", text: tx }); sc.appendChild(avviso);
      var a = avviso; setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 2600);
    }
    // prima lui/lei di tutti quelli fatti da me; i posti vuoti li riempie il gioco
    function mancaGenere() {
      for (var i = 0; i < 12; i++) for (var k = 0; k < 2; k++) {
        var sl = C[i].s[k];
        if (puo(i) && pieno(sl) && !sl.gen) { dici("♂ o ♀? Tocca lui o lei per " + sl.nome); if (nodi[i * 2 + k]) nodi[i * 2 + k].scrollIntoView({ block: "center", behavior: "smooth" }); return true; }
      }
      return false;
    }
    var stato = el("div", { class: "ar-pronti" }), piede = el("div", { class: "ar-piede" }), bVia = null, bPronto = null, sonoPronto = false, avviato = false;
    // si comincia: i posti vuoti li riempie il gioco. forza = è finito il tempo (niente domande: chi non ha lui/lei lo sceglie il gioco)
    function vai(forza) {
      if (avviato) return;
      if (!forza && mancaGenere()) return;
      avviato = true;
      if (bVia) { bVia.disabled = true; bVia.textContent = "🎲 Arrivano gli ultimi…"; }
      riempiCaso(true, function () {
        if (on) return on.onVia();
        ULTIME = { chi: (t.giocatori || []).join("|"), C: C }; partita(t, C);
      });
    }
    if (!on || on.host) {
      bVia = el("button", { class: "ar-btn", text: "▶ Si comincia", onclick: function () { vai(false); } });
      piede.appendChild(el("button", { class: "ar-btn vetro", text: on ? "🎲 A caso" : "🎲 Tutti a caso", onclick: function () {
        t.conferma("Rifare a caso le coppie del gioco?", on ? "Le coppie dei giocatori restano come sono." : "Le vostre coppie restano come sono.", "🎲 Rifai", function () {
          C.forEach(function (c, i) { if (c.da < 0) { c.s = [{ caso: 1 }, { caso: 1 }]; cambiato(i, 0); cambiato(i, 1); } c.s.forEach(function (x, k) { disegnaSlot(i, k); }); });
          riempiCaso(false);
        });
      } }));
      piede.appendChild(bVia);
    } else if (on.mio >= 0) {
      bPronto = el("button", { class: "ar-btn", text: "✅ La mia coppia è pronta", onclick: function () {
        if (!sonoPronto && mancaGenere()) return;
        sonoPronto = !sonoPronto; disegnaPronto(); on.pronto(sonoPronto);
      } });
      piede.appendChild(bPronto);
    }
    function disegnaPronto() { if (bPronto) { bPronto.textContent = sonoPronto ? "↩ Cambio ancora qualcosa" : "✅ La mia coppia è pronta"; bPronto.classList.toggle("vetro", sonoPronto); } }
    sc.appendChild(bar); sc.appendChild(lista);
    if (on) sc.appendChild(stato);
    if (piede.firstChild) sc.appendChild(piede);
    s._contenuto.appendChild(sc);
    t.mostra(s);
    riempiCaso(false);
    var kConto = null;
    return {
      sc: sc, C: C, vai: vai,
      // uno sfidante cambiato da un altro telefono (o da chi tiene la partita): solo quello si ridisegna
      slot: function (i, k, sl) { if (sl) C[i].s[k] = sl; disegnaSlot(i, k); },
      // tutte le coppie da chi tiene la partita (chi entra, chi ricarica): si ridisegna solo chi è cambiato, mai la mia coppia
      aggiorna: function (C2) {
        C2.forEach(function (c, i) {
          if (on && i === on.mio) return;
          [0, 1].forEach(function (k) {
            if (JSON.stringify(slotPulito(C[i].s[k])) !== JSON.stringify(slotPulito(c.s[k]))) { C[i].s[k] = c.s[k]; disegnaSlot(i, k); }
          });
        });
      },
      // chi è pronto e quanto manca (dalla foto della partita online)
      info: function (vm) {
        var chi = vm.players.filter(function (p) { return !p.via && p.id !== vm.tiene; }), n = chi.filter(function (p) { return (vm.pronti || []).indexOf(p.id) >= 0; }).length;
        var tx = chi.length ? "✅ " + n + " su " + chi.length + (n === 1 && chi.length === 1 ? " è pronto" : " pronti") : "";
        var k = "cp|" + vm.gid + "|" + (vm.rip || 0);
        if (k !== kConto) {
          kConto = k;
          stato.innerHTML = ""; stato.appendChild(el("span", { class: "ar-pr-n" })); stato.appendChild(el("span", { class: "ar-pr-c" }));
          if (bVia) t.contoAvanti(bVia, vm.resta || 120, function () { vai(true); }, k);
          else t.contoAvanti(stato.lastChild, vm.resta || 120, null, k, "Si comincia tra ");
        }
        if (stato.firstChild.textContent !== tx) stato.firstChild.textContent = tx;
      }
    };
  }
  // una foto del telefono: piccola (240 px; online 96 px, perché viaggia a tutti)
  function fotoDaFile(f, cb, L) {
    try {
      var r = new FileReader();
      r.onload = function () {
        var im = new Image();
        im.onload = function () {
          L = L || 240; var k = Math.min(1, L / Math.min(im.width, im.height)), w = Math.round(im.width * k), h = Math.round(im.height * k);
          var c = document.createElement("canvas"); c.width = Math.min(w, L); c.height = Math.min(h, L);
          c.getContext("2d").drawImage(im, (c.width - w) / 2, (c.height - h) / 4, w, h);
          try { cb(c.toDataURL("image/jpeg", L < 200 ? .72 : .82)); } catch (e) { cb(null); }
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
    if (p.length > 2 && /^(Papa|San|Santo|Santa|Re|Regina|Sir|Lady|Madre)$/.test(p[0])) { p = p.slice(1); n = p.join(" "); }   // «Papa Benedetto XVI» → «Benedetto XVI»
    if (p.length < 2) return n;
    for (var j = 1; j < p.length; j++) if (/^[IVX]+$/.test(p[j])) return p.slice(0, j + 1).join(" ");   // «Pietro I di Russia» → «Pietro I»
    if (/^(di|del|della|dei|degli|da)$/.test(p[1]) || /^d['’]/i.test(p[1])) return p[0];   // «Vittoria del Regno Unito» → «Vittoria»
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
  //   3 · LA PARTITA: il regista (solo dati: uguale sullo stesso telefono e online, e si ricorda)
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
  var DONI_N = { coltello: "Coltello", arco: "Arco", pistola: "Pistola", kit: "Kit medico", cibo: "Cibo", borraccia: "Borraccia", corda: "Corda", tagliola: "Tagliola" };

  // gli sfidanti: indice = coppia × 2 + posto; i tipi li dà il gioco (sei per tipo, a caso). Chi non ha lui/lei: a caso
  function sfidantiDa(C) {
    var tipi = mescola([].concat(TIPI, TIPI, TIPI, TIPI, TIPI, TIPI)), S = [], visti = {};
    C.forEach(function (c, cp) { c.s.forEach(function (sl, k) {
      var n = sl.nome || "Sfidante", base = n, j = 2; while (visti[n.toLowerCase()]) n = base + " " + (j++); visti[n.toLowerCase()] = 1;
      S.push({ nome: n, gen: sl.gen === "f" ? "f" : sl.gen === "m" ? "m" : Math.random() < .5 ? "m" : "f", foto: sl.foto || "", em: sl.em || "", col: colCoppia(c),
        da: c.da, di: c.di || "", pid: c.pid || "", cp: cp, tipo: tipi[cp * 2 + k] });
    }); });
    return S;
  }
  // chi gioca, dalle coppie: gioc[da] = { nome, id }
  function giocDa(C) { var g = []; C.forEach(function (c) { if (c.da >= 0) g[c.da] = { nome: c.di, id: c.pid || "" }; }); return g; }
  function posDi(P) { return P.s.map(function (s) { return s.vivo ? M.POSTI.indexOf(s.posto) : 9; }).join(""); }

  // il regista: il motore gioca una fase alla volta, il racconto la scrive, e ne escono i «momenti» da mostrare (q), uno dopo l'altro.
  // Ogni momento ha tutto quello che serve per disegnarlo (posizioni, posti chiusi, chi esce): chi arriva a metà lo vede giusto.
  function nuovoRegista(S, opz) {
    var tono = opz.tono === "leggero" ? "leggero" : "crudo";
    var P = M.nuova(S.map(function (x) { return { nome: x.nome, gen: x.gen, tipo: x.tipo, cp: x.cp }; }), { seme: (Math.random() * 4294967295) >>> 0, crudo: tono === "crudo" });
    return { P: P, tono: tono, regali: opz.regali !== false, coda: [], id: 0, V: { chiusi: {}, ponte: false }, prima: S.map(function (x, i) { return i; }), doni: [], pos: null };
  }
  function itemMs(q) {
    if (q.k === "intro") return q.tipo === "via" ? 4200 : 2600;
    if (q.k === "ev") return Math.max(4200, Math.min(9000, 2300 + q.testo.length * 46)) + (q.morti.length ? 600 : 0);
    if (q.k === "conto") return Math.max(4400, 2800 + q.caduti.length * 900);
    if (q.k === "vs") return 4600;
    return 0;
  }
  function rgFase(D, S, I, usate) {
    var P = D.P; if (P.fine) return false;
    var tipo = P.tipo, g = P.g, prima = M.vivi(P).length, pos0 = P.f === 0 ? null : posDi(P);
    function vc() { return JSON.parse(JSON.stringify(D.V)); }
    var E = M.fase(P, D.doni); D.doni = [];
    var duello = E.filter(function (e) { return e.k === "duello"; })[0], q = [];
    if (duello) q.push({ k: "vs", a: duello.a[0], b: duello.v[0], pos: pos0, V: vc() });
    else q.push({ k: "intro", tipo: tipo, g: g, n: prima, pos: pos0, V: vc() });
    var vis = [];
    E.forEach(function (e) { if (e.vis) RAC.righe(e).forEach(function (x) { x.pos = e.pos; vis.push(x); }); });
    vis.forEach(function (e, j) {
      var vivi = e.pos ? e.pos.split("").filter(function (c) { return c !== "9"; }).length : M.vivi(P).length;   // (quanti in gara in quel momento)
      var f = RAC.scegli(I, e, P, { usate: usate, tono: D.tono, corte: RAC.quotaCorte(vivi) }), x = e.x || {};
      var morti = e.k === "regalo" ? [] : P.s.filter(function (s) { return s.morto && s.morto.n === e.n; }).map(function (s) { return s.i; });
      if (e.k === "speciale" && x.posti && STRETTA[x.tipo] && x.tipo !== "banchetto" && x.tipo !== "bestie") x.posti.forEach(function (p) { if (!D.V.chiusi[p]) D.V.chiusi[p] = x.tipo; });
      if (e.k === "ponte") D.V.ponte = true;
      D.pos = e.pos;
      q.push({ k: "ev", e: { k: e.k, a: e.a, v: e.v, m: e.m, p: e.p, p2: e.p2, o: e.o, D: e.D, pos: e.pos, x: { tipo: x.tipo, posti: x.posti, causa: x.causa } },
        testo: RAC.conBattuta(D.bat || (D.bat = {}), f, null, RAC.quotaBattuta(vivi)), morti: morti, num: j + 1, tot: vis.length, tipo: tipo, g: g, V: vc() });
    });
    if (!P.fine && (tipo === "via" || tipo === "notte")) {
      var cad = D.prima.filter(function (i) { return !P.s[i].vivo; }).sort(function (a, b) { return P.s[a].morto.n - P.s[b].morto.n; });
      D.prima = D.prima.filter(function (i) { return cad.indexOf(i) < 0; });
      q.push({ k: "conto", tipo: tipo, g: g, caduti: cad.map(function (i) { var m = P.s[i].morto || {}; return { i: i, come: m.come || "", da: m.da >= 0 ? m.da : -1, p: P.s[i].posto }; }),
        resto: D.prima.length, pos: posDi(P), V: vc() });
      // 🪂 ogni tanto (dopo la prima notte e poi una notte sì e una no) chi è fuori o guarda manda un regalo: arriva al mattino
      if (tipo === "notte" && D.regali && g % 2 === 1 && D.prima.length >= 3) q.push({ k: "sponsor", g: g, pos: posDi(P), vivi: D.prima.slice(), V: vc() });
    }
    if (P.fine) {
      // chi vince: la frase intera, col fatto e la battuta (è il finale)
      var w = P.vince, fv = RAC.scegli(I, { k: "vince", a: [w], f: P.f, x: { u: P.s[w].uccisi } }, P, { usate: usate, tono: D.tono });
      var ord = P.s.slice().sort(function (a, b) { if (a.i === w) return -1; if (b.i === w) return 1; return (b.morto ? b.morto.n : 1e9) - (a.morto ? a.morto.n : 1e9); });
      var posti = []; ord.forEach(function (s, k) { posti[s.i] = k + 1; });
      q.push({ k: "vince", w: w, giorni: P.g, uccisi: P.s[w].uccisi, testo: fv ? fv.testo : "", premi: M.premi(P), posti: posti, pos: posDi(P), V: vc() });
    }
    q.forEach(function (x) { x.ms = itemMs(x); });
    D.coda = D.coda.concat(q);
    return true;
  }
  function rgProssimo(D, S, I, usate) {
    if (!D.coda.length && !rgFase(D, S, I, usate)) return null;
    var q = D.coda.shift(); q.id = ++D.id; return q;
  }
  function viviDi(D) { return D.P.s.filter(function (s) { return s.vivo; }).map(function (s) { return s.i; }); }
  // la classifica dei giocatori: conta lo sfidante loro che è andato più avanti (🎯 = ha indovinato chi vince)
  function classificaGioc(gioc, S, posti, punte, w) {
    var out = [];
    gioc.forEach(function (g, j) {
      if (!g) return;
      var miei = S.map(function (x, i) { return i; }).filter(function (i) { return S[i].da === j; }).sort(function (a, b) { return posti[a] - posti[b]; });
      var best = miei.length ? miei[0] : -1, pp = best >= 0 ? posti[best] : 99;
      var indov = (punte || []).some(function (p) { return p.k === (g.id || g.nome) && p.i === w; });
      out.push({ nome: g.nome, id: g.id, pos: pp, punti: (best >= 0 ? (pp === 1 ? "👑 " + S[best].nome + " vince" : S[best].nome + " · " + pp + "°") : "") + (indov ? " · 🎯" : "") });
    });
    out.sort(function (a, b) { return a.pos - b.pos; });
    var p = 0, prec = null; out.forEach(function (x, k) { if (x.pos !== prec) { p = k + 1; prec = x.pos; } x.pos = p; });
    return out;
  }
  function elencoNomi(l) { return l.length > 1 ? l.slice(0, -1).join(", ") + " e " + l[l.length - 1] : l[0] || ""; }

  // =====================================================================
  //   📸 LA FOTO DELLA PARTITA da mandare nel gruppo: chi vince (grande, con la sua foto), il podio, i premi della partita,
  //   chi l'aveva detto e com'è finita tra di voi. Disegnata su un'immagine; sul telefono si apre la condivisione (WhatsApp…),
  //   se non c'è l'immagine si scarica. Le foto dei famosi vengono da Wikimedia (si possono disegnare: rispondono a tutti);
  //   se una non arriva, o l'immagine non si può salvare, al suo posto il gettone col colore della coppia.
  //   f = { w, giorni, uccisi, testo, premi, presi (null = niente scommessa), p2, p3 }; cl = [{ nome, pos, punti }]
  // =====================================================================
  var SITO = "revelhouse.it", FONT_F = "'SG Testo',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
  function datiFoto(q, S, presi) {
    var p2 = -1, p3 = -1; (q.posti || []).forEach(function (p, i) { if (p === 2) p2 = i; if (p === 3) p3 = i; });
    return { w: q.w, giorni: q.giorni, uccisi: q.uccisi, testo: q.testo || "", premi: q.premi || [], presi: presi || null, p2: p2, p3: p3 };
  }
  function fotoArena(S, f, cl, fatto) {
    var caratteri = document.fonts && document.fonts.load ? document.fonts.load("800 40px 'SG Testo'") : null;   // (prima di disegnare, il carattere dell'app)
    var serve = [f.w, f.p2, f.p3].filter(function (i) { return i >= 0 && S[i]; }), img = {}, manca = serve.length * 2, finito = false;
    (f.premi || []).forEach(function (r) { (r.a || []).slice(0, 1).forEach(function (i) { if (serve.indexOf(i) < 0 && S[i]) { serve.push(i); manca += 2; } }); });
    // una foto da disegnare: quelle di Commons «Special:FilePath» passano da un rimando che non si può disegnare, quindi si chiede
    // a Commons l'indirizzo vero della miniatura (upload.wikimedia.org, che risponde a tutti); al massimo 7 s, poi niente foto
    function carica(src, cb0) {
      var ok = false, tm = setTimeout(function () { cb(null); }, 7000);
      function cb(x) { if (ok) return; ok = true; clearTimeout(tm); cb0(x); }
      function prendi(u) {
        if (!u) return cb(null);
        var im = new Image();
        if (!/^data:/.test(u)) im.crossOrigin = "anonymous";
        im.onload = function () { cb(im); }; im.onerror = function () { cb(null); };
        im.src = u;
      }
      var m = src && /commons\.wikimedia\.org\/wiki\/Special:FilePath\/([^?#]+)/.exec(src);
      if (!m || !window.fetch) return prendi(src);
      var nome; try { nome = decodeURIComponent(m[1]); } catch (e) { nome = m[1]; }
      fetch("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=400&titles=" + encodeURIComponent("File:" + nome))
        .then(function (r) { return r.json(); })
        .then(function (j) { var p = j && j.query && j.query.pages, k = p && Object.keys(p)[0], ii = k && p[k].imageinfo && p[k].imageinfo[0]; prendi(ii && (ii.thumburl || ii.url)); }, function () { cb(null); });
    }
    function pronto() { if (--manca > 0 || finito) return; finito = true; disegna(true); }
    serve.forEach(function (i) {
      carica(S[i].foto, function (im) { img["f" + i] = im; pronto(); });
      carica(S[i].em ? emoUrl(S[i].em) : null, function (im) { img["e" + i] = im; pronto(); });
    });
    if (!manca) { finito = true; disegna(true); }
    function disegna(conFoto) {
      if (caratteri && conFoto === true) { var c0 = caratteri; caratteri = null; return c0.then(function () { disegna(true); }, function () { disegna(true); }); }
      var W = 1080, cv = document.createElement("canvas"); cv.width = W; cv.height = 2600;
      var x = cv.getContext("2d"), F = FONT_F;
      function font(p, px) { x.font = p + " " + px + "px " + F; }
      function corto(s, max) { s = String(s || ""); if (x.measureText(s).width <= max) return s; while (s.length > 1 && x.measureText(s + "…").width > max) s = s.slice(0, -1); return s + "…"; }
      function righe(s, max, n) {
        var par = String(s || "").split(" "), out = [], cur = "";
        par.forEach(function (p) { var pr = cur ? cur + " " + p : p; if (x.measureText(pr).width <= max || !cur) cur = pr; else { out.push(cur); cur = p; } });
        if (cur) out.push(cur);
        if (out.length > n) { out = out.slice(0, n); out[n - 1] = corto(out[n - 1] + " …", max); }
        return out.map(function (r) { return corto(r, max); });
      }
      function rett(X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
      function vetro(X, Y, w, h) { rett(X, Y, w, h, 26); x.fillStyle = "rgba(30,36,62,.62)"; x.fill(); x.strokeStyle = "rgba(255,255,255,.1)"; x.lineWidth = 2; x.stroke(); }
      // la faccia: foto (tagliata a cerchio) o gettone (fondo scuro e l'emoji), col contorno del colore della coppia
      function faccia(i, cx, cy, r) {
        var s = S[i] || {}, fo = conFoto && img["f" + i], e = img["e" + i];
        x.save(); x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.closePath();
        x.fillStyle = "#151a2e"; x.fill(); x.clip();
        if (fo) { var k = Math.max(2 * r / fo.width, 2 * r / fo.height), w = fo.width * k, h = fo.height * k; x.drawImage(fo, cx - w / 2, cy - h / 2.4, w, h); }
        else if (e) x.drawImage(e, cx - r * .72, cy - r * .72, r * 1.44, r * 1.44);
        else if (s.em) { x.textAlign = "center"; x.textBaseline = "middle"; x.font = Math.round(r * 1.2) + "px " + F; x.fillStyle = "#fff"; x.fillText(s.em, cx, cy + r * .06); x.textBaseline = "alphabetic"; }
        else { x.textAlign = "center"; x.textBaseline = "middle"; font("900", Math.round(r * .9)); x.fillStyle = "#a6acc8"; x.fillText((s.nome || "?").charAt(0).toUpperCase(), cx, cy + r * .04); x.textBaseline = "alphabetic"; }
        x.restore();
        x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.lineWidth = Math.max(4, r * .07); x.strokeStyle = s.col || COL_GIOCO; x.stroke();
      }
      // lo sfondo: la notte dell'app, una luce lampone in alto e una oro dietro chi vince
      var g = x.createLinearGradient(0, 0, 0, 2600); g.addColorStop(0, "#151a2e"); g.addColorStop(1, "#0d1020"); x.fillStyle = g; x.fillRect(0, 0, W, 2600);
      var rg = x.createRadialGradient(W / 2, 0, 20, W / 2, 0, 700); rg.addColorStop(0, "rgba(224,34,90,.32)"); rg.addColorStop(1, "rgba(224,34,90,0)"); x.fillStyle = rg; x.fillRect(0, 0, W, 800);
      var y = 84;
      x.textAlign = "center"; x.fillStyle = "#f4f5fb"; font("900", 54); x.fillText("🏟️ L'Arena", W / 2, y);
      y += 44; font("700", 28); x.fillStyle = "#a6acc8"; x.fillText("24 sfidanti, un'isola, un solo vincitore", W / 2, y);
      // chi vince
      var Wv = S[f.w] || {}, R = 160, cy = y + 128 + R;
      var og = x.createRadialGradient(W / 2, cy, R * .6, W / 2, cy, R * 2.1); og.addColorStop(0, "rgba(255,194,71,.30)"); og.addColorStop(1, "rgba(255,194,71,0)"); x.fillStyle = og; x.fillRect(0, cy - R * 2.2, W, R * 4.4);
      faccia(f.w, W / 2, cy, R);
      font("400", 92); x.fillText("👑", W / 2, cy - R - 8);
      y = cy + R + 88;
      x.fillStyle = "#ffc247";
      var nm = Wv.nome + " vince!", px = 70; font("900", px); while (px > 40 && x.measureText(nm).width > W - 100) { px -= 4; font("900", px); }
      var rn = righe(nm, W - 100, 2); rn.forEach(function (r, k) { x.fillText(r, W / 2, y + k * (px + 8)); }); y += (rn.length - 1) * (px + 8);
      y += 50; font("700", 32); x.fillStyle = "#a6acc8";
      var chi = Wv.da >= 0 ? "l'ha portat" + (Wv.gen === "f" ? "a " : "o ") + Wv.di : "del gioco";
      x.fillText(corto(f.giorni + (f.giorni === 1 ? " giorno" : " giorni") + " · " + f.uccisi + (f.uccisi === 1 ? " eliminato" : " eliminati") + " · " + chi, W - 100), W / 2, y);
      // la frase di chi vince
      if (f.testo) {
        font("650", 32); var rt = righe(f.testo.replace(/\*\*/g, ""), W - 180, 3), h = rt.length * 44 + 46;
        y += 34; vetro(60, y, W - 120, h); x.fillStyle = "#f4f5fb";
        rt.forEach(function (r, k) { x.fillText(r, W / 2, y + 56 + k * 44); }); y += h;
      }
      // il podio: 2° e 3°
      var pod = [[f.p2, "🥈", "2°"], [f.p3, "🥉", "3°"]].filter(function (p) { return p[0] >= 0 && S[p[0]]; });
      if (pod.length) {
        y += 36; var bw = (W - 120 - 24) / 2, bh = 132;
        pod.forEach(function (p, k) {
          var X = pod.length === 1 ? (W - bw) / 2 : 60 + k * (bw + 24), s = S[p[0]] || {};
          vetro(X, y, bw, bh); faccia(p[0], X + 26 + 46, y + bh / 2, 46);
          x.textAlign = "left"; font("400", 34); x.fillText(p[1], X + 140, y + 54);
          font("850", 32); x.fillStyle = "#f4f5fb"; x.fillText(corto(s.nome, bw - 200), X + 186, y + 54);
          font("650", 24); x.fillStyle = "#a6acc8"; x.fillText(corto(s.da >= 0 ? "di " + s.di : "del gioco", bw - 160), X + 140, y + 94);
        });
        x.textAlign = "center"; y += bh;
      }
      // i premi della partita e la scommessa
      var pr = [];
      (f.premi || []).forEach(function (r) {
        var a = r.a || [], n0 = S[a[0]] ? S[a[0]].nome : "";
        if (r.k === "eliminazioni") pr.push(["⚔️", "Più eliminazioni", n0 + " · " + r.n, a[0]]);
        if (r.k === "alleanza") { var nn = a.map(function (i) { return S[i] ? S[i].nome : ""; }); pr.push(["🤝", "L'alleanza più lunga", (nn.length > 3 ? nn.slice(0, 2).join(", ") + " e altri " + (nn.length - 2) : elencoNomi(nn)) + " · " + r.n + (r.n === 1 ? " giorno" : " giorni"), a[0]]); }
        if (r.k === "traditore") pr.push(["🐍", "Il traditore", n0, a[0]]);
      });
      if (f.presi) pr.push(["🎯", "La scommessa", f.presi.length ? "L'avevano detto: " + elencoNomi(f.presi) : "Nessuno l'aveva indovinato", -1]);
      if (pr.length) {
        y += 24;
        pr.forEach(function (r) {
          var conF = r[3] >= 0 && S[r[3]], mx = W - 120 - 106 - (conF ? 110 : 30);
          font("850", 32); var rr = righe(r[2], mx, 2), bh = rr.length > 1 ? 146 : 104;   // (un premio lungo va a capo, mai tagliato a metà)
          y += 14; vetro(60, y, W - 120, bh);
          x.textAlign = "center"; font("400", 44); x.fillText(r[0], 60 + 56, y + bh / 2 + 16);
          x.textAlign = "left"; font("650", 24); x.fillStyle = "#a6acc8"; x.fillText(r[1], 60 + 106, y + 42);
          font("850", 32); x.fillStyle = "#f4f5fb"; rr.forEach(function (l, k) { x.fillText(l, 60 + 106, y + 82 + k * 42); });
          if (conF) faccia(r[3], W - 60 - 60, y + bh / 2, 36);
          y += bh;
        });
        x.textAlign = "center";
      }
      // com'è finita tra di voi
      if (cl && cl.length) {
        y += 58; font("900", 36); x.fillStyle = "#f4f5fb"; x.fillText("🏆 Tra di voi", W / 2, y); y += 18;
        var due = cl.length > 6, cw = due ? (W - 120 - 20) / 2 : W - 120, rh = due ? 70 : 76, nr = due ? Math.ceil(cl.length / 2) : cl.length;
        var med = cl.map(function (r) { var posto = 1 + cl.filter(function (z) { return z.pos < r.pos; }).length; return ["🥇", "🥈", "🥉"][posto - 1] || posto + "°"; });
        cl.forEach(function (r, k) {
          var col = due ? (k < nr ? 0 : 1) : 0, rr = due ? k % nr : k, X = 60 + col * (cw + 20), Y = y + 14 + rr * (rh + 10);
          rett(X, Y, cw, rh, 20); x.fillStyle = r.pos === 1 ? "rgba(255,194,71,.14)" : "rgba(30,36,62,.55)"; x.fill();
          x.textAlign = "center"; font(/°/.test(med[k]) ? "850" : "400", /°/.test(med[k]) ? 28 : 34); x.fillStyle = "#a6acc8"; x.fillText(med[k], X + 40, Y + rh / 2 + 11);
          x.textAlign = "left"; font("850", due ? 27 : 31); x.fillStyle = "#f4f5fb";
          var nome = corto(r.nome, due ? cw * .42 : cw * .34); x.fillText(nome, X + 78, Y + rh / 2 + 10);
          var wn = x.measureText(nome).width; font("650", due ? 21 : 25); x.fillStyle = r.pos === 1 ? "#ffc247" : "#a6acc8";
          x.textAlign = "right"; x.fillText(corto(String(r.punti || "").replace(/^👑 /, ""), cw - 78 - wn - 40), X + cw - 22, Y + rh / 2 + 9);
        });
        x.textAlign = "center"; y += 14 + nr * (rh + 10);
      }
      // il piede: il nome dell'app
      y += 66; font("900", 34); x.fillStyle = "rgba(255,255,255,.92)"; x.fillText("🏟️ L'Arena · Revel House", W / 2, y);
      y += 42; font("700", 25); x.fillStyle = "rgba(166,172,200,.95)"; x.fillText("Giocate con noi: " + SITO, W / 2, y);
      y += 46;
      var out = document.createElement("canvas"); out.width = W; out.height = y; out.getContext("2d").drawImage(cv, 0, 0);
      var url;
      try { url = out.toDataURL("image/jpeg", .92); }
      catch (e) { if (conFoto) return disegna(false); if (fatto) fatto(false); return; }   // (una foto non si può salvare: senza foto)
      if (window.__ARENA_FOTO) window.__ARENA_FOTO.ultima = url;   // (per le prove)
      condividiFoto(url, "arena.jpg", (Wv.nome || "Chi") + " vince L'Arena 🏟️");
      if (fatto) fatto(true);
    }
  }
  function condividiFoto(url, nomeFile, testo) {
    if (window.__ARENA_FOTO && window.__ARENA_FOTO.finta) return window.__ARENA_FOTO.finta(url);   // (le prove: niente condivisione vera)
    try {
      var bin = atob(url.split(",")[1]), arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      var file = typeof File === "function" ? new File([arr], nomeFile, { type: url.slice(5, url.indexOf(";")) }) : null;
      if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text: testo + " · " + SITO }).catch(function () {});
        return;
      }
    } catch (e) {}
    try { var a = document.createElement("a"); a.href = url; a.download = nomeFile; document.body.appendChild(a); a.click(); a.parentNode.removeChild(a); } catch (e2) {}
  }
  // il tasto «📸 Foto»: mentre la prepara dice «Preparo…», se non riesce «Riprova»
  function tastoFoto(t, cls, fai) {
    var b = t.el("button", { class: cls, text: "📸 Foto", onclick: function () {
      if (b.disabled) return; b.disabled = true; b.textContent = "📸 Preparo…";
      fai(function (ok) { b.disabled = false; b.textContent = ok ? "📸 Foto" : "📸 Riprova"; });
    } });
    return b;
  }

  // =====================================================================
  //   lo schermo della partita: la mappa sopra, il momento sotto, 📜 Rileggi, la scommessa e i regali
  // =====================================================================
  // I momenti tra cui si va avanti e indietro (◀ ▶, o col dito). Guardando indietro, dopo NAV_TORNA secondi senza toccare si torna al punto.
  var NAVIGA = { intro: 1, ev: 1, conto: 1, vs: 1 }, NAV_TORNA = 40;
  // opz: { extra: [tasti in più nella barra], onEsci, onLeggi(aperto), targa, diario (lista da usare),
  //        nav: { avanti(id): va avanti la partita (null = la manda avanti un altro), cambia(dietro): si guarda indietro sì/no, chi(): chi la manda avanti } }
  function vista(t, S, opz) {
    stile();
    var el = t.el;
    var s = t.schermata({}); s.classList.add("ar-piena");
    var sc = el("div", { class: "ar-scena" + (opz.targa ? " targa" : "") });
    var fase = el("div", { class: "ar-fase" }), vivi = el("span", { class: "ar-vivi" });
    var bLeggi = el("button", { class: "ar-tondo", html: em("📜", 20), "aria-label": "Rileggi", title: "Rileggi", onclick: function () { rileggi(); } });
    sc.appendChild(el("div", { class: "ar-barra" }, [el("button", { class: "ar-tondo", text: "‹", onclick: function () { opz.onEsci(); } }), fase, vivi, bLeggi].concat(opz.extra || [])));
    var mappa = el("div", { class: "ar-mappa" }), isola = el("div", { class: "ar-isola" });
    var A = { V: { chiusi: {}, ponte: false }, rifai: null, diario: opz.diario || [], leggi: null, fogli: [] };
    var svgBox = el("div", { html: svgIsola(A.V) }), labs = el("div", { html: labHTML(A.V) });
    isola.appendChild(svgBox); isola.appendChild(labs);
    var qui = el("div", { class: "ar-qui" }); isola.appendChild(qui);
    var facce = S.map(function (x) {
      var f = el("div", { class: "ar-p", html: facciaHTML(x, 22) + '<span class="nm">' + esc(nomeMappa(x.nome)) + "</span>" });
      isola.appendChild(f); return f;
    });
    isola.appendChild(el("div", { class: "ar-notte" }));
    isola.appendChild(el("div", { class: "ar-luna", html: em("🌙", 26) }));
    mappa.appendChild(isola);
    var giu = el("div", { class: "ar-giu" }), ev = el("div", { class: "ar-ev", onclick: function () { if (Date.now() - NAV.sw > 500) prossimo(); } });
    giu.appendChild(ev);
    // ◀ ▶ avanti e indietro tra i momenti già visti; «▶ Torna al punto» = dove è arrivata la partita
    var NAV = { st: [], i: -1, live: null, nuovo: 0, sw: 0, da: 0, idle: null, dice: null, tm: null };
    var bInd = el("button", { class: "ar-nv", text: "◀", "aria-label": "Indietro", onclick: function (e) { e.stopPropagation(); indietro(); } });
    var bAv = el("button", { class: "ar-nv", text: "▶", "aria-label": "Avanti", onclick: function (e) { e.stopPropagation(); prossimo(); } });
    var bTorna = el("button", { class: "ar-torna", html: "▶ Torna al punto", onclick: function (e) { e.stopPropagation(); torna(); } });
    var nuovoEl = el("span", { class: "ar-nuovo", text: "Nuovo ▶" });
    var mid = el("div", { class: "ar-nv-m" }), barT = el("div", { class: "ar-nv-t" });
    var navEl = el("div", { class: "ar-nav no" }, [bInd, mid, bAv, barT]);
    giu.appendChild(navEl);
    sc.appendChild(mappa); sc.appendChild(giu);
    s._contenuto.appendChild(sc);
    t.mostra(s);

    // misure: la mappa larga quanto lo schermo, ma lascia alla scheda almeno ~240 px
    function misura() {
      if (!document.body.contains(sc)) return window.removeEventListener("resize", misura);
      var W = sc.clientWidth || 360, H = sc.clientHeight || 640, k = Math.min(W / 360, Math.max(170, H - 46 - 278 - (opz.targa ? 62 : 0)) / 372, 1.3);
      mappa.style.width = Math.round(360 * k) + "px"; mappa.style.height = Math.round(372 * k) + "px";
      isola.style.transform = "scale(" + k + ")";
      if (A.rifai) A.rifai(); else adattaFrase();
    }
    window.addEventListener("resize", misura);
    misura();

    // le facce sulla mappa: pos = una cifra a testa (null = sulle pedane); acc = chi c'entra (più grandi, col nome); morti = chi esce adesso
    function metti(pos, acc, morti) {
      acc = acc || []; morti = morti || [];
      var dove = pos ? postiFacce(pos, S.map(function (x, i) { return i; })) : postiPedane();
      facce.forEach(function (f, i) {
        var d = dove[i], morto = morti.indexOf(i) >= 0;
        if (!d) { if (!f.classList.contains("via")) f.classList.add("via"); return; }
        var a = acc.indexOf(i) >= 0;
        f.style.transform = "translate(" + d[0].toFixed(1) + "px," + d[1].toFixed(1) + "px) translate(-50%,-50%) scale(" + (a ? 1.36 : 1) + ")";
        f.classList.toggle("via", false);
        f.classList.toggle("acc", a);
        f.classList.toggle("nomi", a && acc.length <= 3);
        f.classList.toggle("spento", !!acc.length && !a);
        f.classList.toggle("morto", morto);
        var tk = f.firstChild; if (tk && tk.classList) tk.classList.toggle("fuori", morto);
      });
    }
    function contaVivi(pos) { var n = 0; for (var i = 0; i < 24; i++) if (pos.charAt(i) !== "9") n++; return n; }
    function mettiV(V) {
      if (!V) return;
      if (JSON.stringify(V) === JSON.stringify(A.V)) return;
      A.V = JSON.parse(JSON.stringify(V)); svgBox.innerHTML = svgIsola(A.V); labs.innerHTML = labHTML(A.V);
    }
    function testa(htmlFase, n, corto) { fase.innerHTML = htmlFase; vivi.innerHTML = "🧍 <b>" + n + "</b>" + (corto ? "" : " in gara"); }
    function via() { var x = sc.querySelector(".ar-tutto"); while (x) { x.parentNode.removeChild(x); x = sc.querySelector(".ar-tutto"); } }
    function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
    function grassetto(testo, nomi) {
      var h = esc(testo);
      nomi.filter(Boolean).sort(function (a, b) { return b.length - a.length; }).forEach(function (n) {
        var r = new RegExp("(^|[^\\wÀ-ÿ])(" + esc(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![\\wÀ-ÿ])", "g");
        h = h.replace(r, "$1\u0001$2\u0002");
      });
      return h.replace(/\u0001/g, "<b>").replace(/\u0002/g, "</b>");
    }
    function nomiIn(testo) { return S.map(function (x) { return x.nome; }).filter(function (n) { return testo.indexOf(n) >= 0; }); }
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
    function causa(c, corto) {
      var da = c.da >= 0 ? (corto ? nomeMappa(S[c.da].nome) : S[c.da].nome) : "";
      if (c.come === "trappola") return "la tagliola" + (da ? " di " + da : "");
      if (c.come === "ponte") return "il Ponte, tagliato" + (da ? " da " + da : "");
      if (c.come === "bestie") return (BESTIE[c.p] || BESTIE.forz)[1];
      if (STRETTA[c.come] && STRETTA[c.come][2]) return STRETTA[c.come][2];
      if (CAUSA[c.come] && !da) return CAUSA[c.come];
      return da ? "da " + da : "l'Arena";
    }
    function adattaFrase() {
      var f = ev.querySelector(".ar-frase"); if (!f) return;
      var fs = ev.clientHeight > 330 ? 19 : 17.5; f.style.setProperty("--fs", fs + "px");
      for (var n = 0; n < 14 && ev.scrollHeight > ev.clientHeight + 1 && fs > 12.5; n++) { fs -= .5; f.style.setProperty("--fs", fs + "px"); }
    }

    // ---- i momenti ----
    function mostraIntro(q) {
      A.rifai = null; qui.classList.remove("si");
      testa(nomeFase(q.tipo, q.g), q.n);
      mappa.classList.toggle("notte", q.tipo === "notte");
      var sotto = q.tipo === "via" ? "Ogni coppia sulla sua pedana. Al gong: chi corre al Forziere, chi prende un sentiero e scappa." :
        q.tipo === "giorno" ? (q.g === 1 ? "Il primo sole sull'Arena. Ognuno cerca acqua, cibo e un posto sicuro." : "Sorge il sole. In gara restano in " + q.n + ".") :
        "Cala il buio sull'Arena. Chi dorme, chi fa la guardia, chi va a caccia.";
      metti(q.pos, []);
      ev.innerHTML = '<div class="ar-intro"><div class="big">' + nomeFase(q.tipo, q.g) + '</div><div class="sotto">' + esc(sotto) + "</div></div>";
    }
    function mostraEv(q, zitto) {
      var e = q.e, lr = chiDi(e), tutti = lr[0].concat(lr[1]), morti = q.morti;
      testa(nomeFase(q.tipo, q.g), contaVivi(e.pos));
      mappa.classList.toggle("notte", q.tipo === "notte");
      metti(e.pos, tutti, morti);
      var dove = e.k === "muove" ? e.p2 : e.p;
      if (dove && LU[dove] && !/^via_/.test(e.k)) { var tq = "translate(" + LU[dove][0] + "px," + LU[dove][1] + "px)"; qui.style.setProperty("--qt", tq); qui.style.transform = tq; qui.style.setProperty("--zc", ZN[dove].c); qui.classList.add("si"); }
      else qui.classList.remove("si");
      A.rifai = carta; carta();
      if (morti.length && !zitto) vibra(morti.length > 1 ? [40, 60, 40] : 35);
      // (se la frase non ci sta nemmeno piccola, le facce si stringono)
      function carta() { for (var k = 0; k < 3; k++) { carta1([1, .8, .62][k]); if (ev.scrollHeight <= ev.clientHeight + 1) break; } }
      function carta1(sc) {
        var px = tutti.length <= 2 ? 58 : tutti.length <= 4 ? 46 : 36;
        if (giu.clientHeight < 270) px = Math.round(px * .78);
        px = Math.round(px * sc);
        function lato(l) { return '<div class="lato">' + l.map(function (i) { return facciaHTML(S[i], px, morti.indexOf(i) >= 0 ? "fuori" : ""); }).join("") + "</div>"; }
        ev.innerHTML = '<div class="ar-ev-testa">' + pillDi(e) + '<span class="dx">' + q.num + " / " + q.tot + "</span></div>" +
          '<div class="ar-chi">' + (lr[0].length ? lato(lr[0]) : "") + mezzoDi(e) + (lr[1].length ? lato(lr[1]) : "") + "</div>" +
          '<div class="ar-frase">' + grassetto(q.testo, tutti.map(function (i) { return S[i].nome; }).concat(e.k === "regalo" ? [e.D] : []).concat(nomiIn(q.testo))) + "</div>" +
          (morti.length ? '<div class="ar-pills">' + morti.map(function (i) { return '<span class="ar-campana">' + em("🔔", 18) + " " + esc(S[i].nome) + " è fuori</span>"; }).join("") + "</div>" : "") +
          '<div class="ar-punti">' + Array.apply(null, { length: Math.min(q.tot, 14) }).map(function (_, k) { var j = q.tot > 14 ? Math.round((q.num - 1) * 13 / (q.tot - 1)) : q.num - 1; return '<i class="' + (k < j ? "fatto" : k === j ? "si" : "") + '"></i>'; }).join("") + "</div>";
        adattaFrase();
      }
    }
    function mostraConto(q) {
      var caduti = q.caduti;
      testa(em("🔔", 20) + " Il conto", q.resto); qui.classList.remove("si");
      mappa.classList.toggle("notte", q.tipo === "notte");
      metti(q.pos, []);
      var titolo = q.tipo === "via" ? "Il conto del via" : "Il conto della notte";
      A.rifai = carta; carta();
      function carta() {
        var h = '<div class="ar-conto-t">' + em("🔔", 40) + "<div><b>" + titolo + "</b><span>" + (caduti.length ? caduti.length + (caduti.length === 1 ? " rintocco" : " rintocchi") + " · restano " + q.resto : "Restano " + q.resto) + "</span></div></div>";
        if (!caduti.length) { ev.innerHTML = h + '<div class="ar-nessuno">🔕 Nessun rintocco: ' + (q.tipo === "via" ? "al via non è uscito nessuno." : "da ieri non è uscito nessuno.") + "</div>"; return; }
        var prove = [[3, 58], [3, 48], [4, 44], [4, 38]], np = caduti.length;
        var griglia = function (cc, px) { cc = Math.min(cc, np); return '<div class="ar-conto-g' + (px < 40 ? " picc" : "") + '" style="--cc:' + cc + ";max-width:" + cc * 128 + 'px">' + caduti.map(function (c) {
          return '<div class="ar-caduto">' + facciaHTML(S[c.i], px, "fuori") + '<span class="n' + (lungo(S[c.i].nome) ? " lungo" : "") + '">' + esc(S[c.i].nome) + '</span><span class="c">' + esc(causa(c)) + "</span></div>"; }).join("") + "</div>"; };
        // tanti: una lista su due colonne (faccia piccola, nome e come)
        var lista = function (px, picc) { return '<div class="ar-conto-l' + (picc ? " picc" : "") + '">' + caduti.map(function (c) {
          return '<div class="r">' + facciaHTML(S[c.i], px, "fuori") + '<div class="tx"><b>' + esc(S[c.i].nome) + "</b><span>" + esc(causa(c, true)) + "</span></div></div>"; }).join("") + "</div>"; };
        var fatto = false;
        // ci sta: niente esce e l'ultima riga resta sopra le frecce ◀ ▶
        var ciSta = function () { var u = ev.lastElementChild.lastElementChild, sotto = parseFloat(getComputedStyle(ev).paddingBottom) || 0; return ev.scrollHeight <= ev.clientHeight + 1 && (!u || u.getBoundingClientRect().bottom <= ev.getBoundingClientRect().bottom - sotto + 2); };
        for (var t2 = 0; t2 < prove.length && !fatto; t2++) { ev.innerHTML = h + griglia(prove[t2][0], prove[t2][1]); fatto = ciSta(); }
        var hp = h.replace('class="ar-conto-t"', 'class="ar-conto-t picc"');
        if (!fatto) { ev.innerHTML = hp + lista(34); fatto = ciSta(); }
        if (!fatto) { ev.innerHTML = hp + lista(28, true); fatto = ciSta(); }
        if (!fatto) ev.innerHTML = hp + lista(24, true).replace('class="ar-conto-l picc"', 'class="ar-conto-l picc tre"');
        stringiNomi(ev, ".ar-conto-l b", 8);
      }
    }
    // la scheda dei regali (e quella della scommessa): un titolo grande e una riga che cambia
    function schedaAttesa(emo, titolo, sotto) {
      A.rifai = null; qui.classList.remove("si");
      ev.innerHTML = '<div class="ar-intro"><div class="big">' + em(emo, 34) + " " + esc(titolo) + '</div><div class="sotto">' + esc(sotto) + '</div><div class="ar-conto-x"></div></div>';
      return ev.querySelector(".ar-conto-x");
    }
    function mostraSponsor(q, ex) {
      testa(em("🪂", 20) + " I regali", viviDiPos(q.pos));
      mappa.classList.remove("notte");
      metti(q.pos, []);
      var chi = ex.chi || [];
      A.sponsor = schedaAttesa("🪂", "I regali dal cielo", chi.length ? elencoNomi(chi) + (chi.length === 1 ? " sceglie" : " scelgono") + " un regalo per chi è ancora in gara. Arriva al mattino." : "Arrivano i regali per chi è ancora in gara.");
    }
    function viviDiPos(pos) { return pos ? contaVivi(pos) : S.length; }
    function mostraVs(q, zitto) {
      A.rifai = null;
      var a = S[q.a], b = S[q.b];
      testa("⚔️ Ultimi due", 2);
      mappa.classList.remove("notte");
      metti(q.pos, []);
      ev.innerHTML = "";
      var tutto = el("div", { class: "ar-tutto vs", onclick: function () { if (Date.now() - NAV.sw > 500) prossimo(); }, html:
        '<div class="ar-tit">' + em("🧰", 18) + " Il Forziere · le altre zone sono chiuse</div>" +
        '<div class="ar-vs"><div class="lato">' + facciaHTML(a, 112) + "<b>" + esc(a.nome) + "</b><span>" + squadra(a) + '</span></div><div class="vs">VS</div><div class="lato">' + facciaHTML(b, 112) + "<b>" + esc(b.nome) + "</b><span>" + squadra(b) + "</span></div></div>" +
        '<div class="ar-vince-s">Tutti gli altri sono fuori. Ne resterà uno solo.</div>' });
      sc.appendChild(tutto);
      if (!zitto) vibra([30, 80, 30]);
    }
    function squadra(x) { var st = STEMMI[x.cp]; return "<i>" + em(st[0], 16) + " " + esc(st[1]) + "</i><i>" + esc(x.da >= 0 ? "di " + x.di : "del gioco") + "</i>"; }
    function diChi(x) { return x.da >= 0 ? "l'ha portat" + (x.gen === "f" ? "a " : "o ") + x.di : "del gioco"; }
    // ex: { presi: [chi l'aveva indovinato] (null = niente scommessa), piede: () => nodo (Avanti, conto) }
    function mostraVince(q, ex) {
      var w = q.w, W = S[w], giorni = q.giorni, righe = [];
      testa(em("👑", 20) + " Chi vince", 1); ev.innerHTML = "";
      (q.premi || []).forEach(function (r) {
        if (r.k === "eliminazioni") righe.push([em("⚔️", 24), "Più eliminazioni", S[r.a[0]].nome + " · " + r.n, r.a]);
        if (r.k === "alleanza") { var nn = r.a.map(function (i) { return S[i].nome; }), tx = nn.length > 3 ? nn.slice(0, 2).join(", ") + " e altri " + (nn.length - 2) : elencoNomi(nn);
          righe.push([em("🤝", 24), "L'alleanza più lunga", tx + " · " + r.n + (r.n === 1 ? " giorno" : " giorni"), r.a]); }
        if (r.k === "traditore") righe.push([em("🐍", 24), "Il traditore", S[r.a[0]].nome, r.a]);
      });
      if (ex.presi) righe.push([em("🎯", 24), "La scommessa", ex.presi.length ? "L'avevano detto: " + elencoNomi(ex.presi) : "Nessuno l'aveva indovinato", []]);
      var tutto = el("div", { class: "ar-tutto" }), pd = ex.piede ? ex.piede() : null;
      function fai(px) {
        tutto.innerHTML =
          '<div class="ar-corona">' + em("👑", Math.round(px / 3)) + "</div>" + facciaHTML(W, px) +
          '<div class="ar-vince-n">' + esc(W.nome) + " vince!</div>" +
          '<div class="ar-vince-s">' + giorni + (giorni === 1 ? " giorno" : " giorni") + " · " + q.uccisi + (q.uccisi === 1 ? " eliminato" : " eliminati") + " · " + esc(diChi(W)) + "</div>" +
          (q.testo ? '<div class="ar-vince-f">' + grassetto(q.testo, [W.nome]) + "</div>" : "") +
          '<div class="ar-premi">' + righe.map(function (r) { return '<div class="ar-premio">' + r[0] + '<div class="tx"><span>' + esc(r[1]) + "</span><b>" + esc(r[2]) + '</b></div><div class="tks">' + r[3].slice(0, 3).map(function (i) { return facciaHTML(S[i], 34); }).join("") + "</div></div>"; }).join("") + "</div>";
        if (pd) tutto.appendChild(pd);
      }
      sc.appendChild(tutto);
      // la faccia si rimpicciolisce finché tutto ci sta col suo margine (in alto la corona, in fondo i tasti)
      function ciSta() {
        var r = tutto.getBoundingClientRect(), a = tutto.firstElementChild.getBoundingClientRect(), b = tutto.lastElementChild.getBoundingClientRect();
        return tutto.scrollHeight <= tutto.clientHeight + 1 && a.top >= r.top + 8 && b.bottom <= r.bottom - 12;
      }
      A.rifai = function () {
        tutto.classList.remove("fitto");
        for (var px = 150; px >= 70; px -= 10) { fai(px); if (ciSta()) return; }
        tutto.classList.add("fitto");
        for (px = 90; px >= 50; px -= 10) { fai(px); if (ciSta()) return; }
      };
      A.rifai();
      vibra([60, 90, 60, 90, 120]);
    }

    // ---- 📜 Rileggi: tutto quello che è successo, dall'inizio ----
    function voce(q) {
      if (q.k === "intro") return { id: q.id, k: "f", tipo: q.tipo, g: q.g };
      if (q.k === "ev") { var lr = chiDi(q.e); return { id: q.id, k: "e", t: q.testo, a: lr[0].concat(lr[1]).slice(0, 6), m: q.morti, D: q.e.D || "" }; }
      if (q.k === "conto") return { id: q.id, k: "c", tipo: q.tipo, m: q.caduti.map(function (c) { return c.i; }) };
      if (q.k === "vs") return { id: q.id, k: "v", a: [q.a, q.b] };
      if (q.k === "vince") return { id: q.id, k: "w", a: [q.w] };
      return null;
    }
    function registra(q) {
      var v = voce(q); if (!v) return;
      if (A.diario.some(function (x) { return x.id === v.id; })) return;
      A.diario.push(v);
      if (A.leggi) { var r = rigaVoce(v); if (r) { var giuInFondo = A.leggi.l.scrollHeight - A.leggi.l.scrollTop - A.leggi.l.clientHeight < 40; A.leggi.l.appendChild(r); if (giuInFondo) A.leggi.l.scrollTop = A.leggi.l.scrollHeight; } }
    }
    function rigaVoce(v) {
      function tk(l, morti, px) { return '<div class="tks">' + l.map(function (i) { return S[i] ? facciaHTML(S[i], px, morti && morti.indexOf(i) >= 0 ? "fuori" : "") : ""; }).join("") + "</div>"; }
      if (v.k === "f") return el("div", { class: "ar-lg-f", html: nomeFase(v.tipo, v.g) });
      if (v.k === "e") return el("div", { class: "ar-lg-e" + (v.m && v.m.length ? " morte" : "") }, [el("div", { html: tk(v.a, v.m, 26) }), el("div", { class: "tx", html: grassetto(v.t, v.a.map(function (i) { return S[i] ? S[i].nome : ""; }).concat(v.D ? [v.D] : []).concat(nomiIn(v.t))) })]);
      if (v.k === "c") return el("div", { class: "ar-lg-c", html: em("🔔", 20) + '<div class="tx"><b>' + (v.tipo === "via" ? "Il conto del via" : "Il conto della notte") + "</b><span>" + (v.m.length ? esc(elencoNomi(v.m.map(function (i) { return S[i].nome; }))) : "Nessun rintocco") + "</span></div>" });
      if (v.k === "v") return el("div", { class: "ar-lg-c oro", html: "⚔️" + '<div class="tx"><b>Gli ultimi due</b><span>' + esc(S[v.a[0]].nome + " contro " + S[v.a[1]].nome) + "</span></div>" });
      if (v.k === "w") return el("div", { class: "ar-lg-c oro", html: em("👑", 20) + '<div class="tx"><b>' + esc(S[v.a[0]].nome) + " vince!</b></div>" });
      return null;
    }
    function rileggi() {
      if (A.leggi) return;
      var velo = el("div", { class: "ar-velo", onclick: function (e) { if (e.target === velo) chiudi(); } });
      var fg = el("div", { class: "ar-foglio ar-leggi" });
      var l = el("div", { class: "ar-lg-l" });
      fg.appendChild(el("div", { class: "ar-sh-t" }, [el("span", { html: em("📜", 28) }), el("div", { html: "<b>Com'è andata</b><span>" + (A.diario.length ? "Tutto quello che è successo, dall'inizio" : "Non è ancora successo niente") + "</span>" }),
        el("button", { class: "ar-tondo", text: "✕", "aria-label": "Chiudi", onclick: function () { chiudi(); } })]));
      A.diario.forEach(function (v) { var r = rigaVoce(v); if (r) l.appendChild(r); });
      fg.appendChild(l);
      velo.appendChild(fg); sc.appendChild(velo);
      l.scrollTop = l.scrollHeight;
      A.leggi = { velo: velo, l: l };
      if (opz.onLeggi) opz.onLeggi(true);
      function chiudi() { if (velo.parentNode) velo.parentNode.removeChild(velo); A.leggi = null; if (opz.onLeggi) opz.onLeggi(false); }
    }
    // il diario arrivato da chi tiene la partita (chi entra a metà): si uniscono, in ordine
    function caricaDiario(l) {
      if (!Array.isArray(l)) return;
      var per = {}; A.diario.concat(l).forEach(function (v) { if (v && v.id) per[v.id] = v; });
      var tutti = Object.keys(per).map(function (k) { return per[k]; }).sort(function (a, b) { return a.id - b.id; });
      A.diario.length = 0; tutti.forEach(function (v) { A.diario.push(v); });
    }

    // ---- i fogli: 🎯 la scommessa e 🪂 il regalo ----
    function foglio(cls) {
      var velo = el("div", { class: "ar-velo" }), fg = el("div", { class: "ar-foglio ar-sh " + cls });
      velo.appendChild(fg); sc.appendChild(velo);
      var f = { velo: velo, fg: fg, chiudi: function () { if (velo.parentNode) velo.parentNode.removeChild(velo); A.fogli = A.fogli.filter(function (x) { return x !== f; }); } };
      A.fogli.push(f);
      return f;
    }
    function testaFoglio(emo, titolo, sotto) { return el("div", { class: "ar-sh-t", html: em(emo, 30) + "<div><b>" + esc(titolo) + "</b><span>" + esc(sotto) + "</span></div>" }); }
    function grigliaFacce(lista, px, scegli) {
      var gr = el("div", { class: "ar-sh-g" });
      lista.forEach(function (i) {
        var x = S[i];
        gr.appendChild(el("button", { class: "ar-sh-c", "data-i": i, html: facciaHTML(x, px) + '<span class="' + (nomeMappa(x.nome).length >= 10 ? "lungo2" : nomeMappa(x.nome).length >= 8 ? "lungo" : "") + '">' + esc(nomeMappa(x.nome)) + "</span>", onclick: function () {
          [].forEach.call(gr.children, function (c) { c.classList.toggle("si", +c.getAttribute("data-i") === i); }); scegli(i);
        } }));
      });
      return gr;
    }
    // 🎯 chi vince? cb(i), oppure cb(-1) se salta
    function punta(titolo, sotto, cb) {
      var f = foglio("ar-punta"), scelto = -1;
      f.fg.appendChild(testaFoglio("🎯", titolo, sotto));
      var bOk = el("button", { class: "ar-btn", text: "Tocca chi vince", disabled: true, onclick: function () { if (scelto < 0) return; f.chiudi(); cb(scelto); } });
      f.fg.appendChild(grigliaFacce(S.map(function (x, i) { return i; }), 40, function (i) { scelto = i; bOk.disabled = false; bOk.textContent = "🎯 Punto su " + nomeMappa(S[i].nome); }));
      stringiNomi(f.fg, ".ar-sh-c span:last-child", 6.5);
      f.fg.appendChild(el("div", { class: "ar-sh-p" }, [el("button", { class: "ar-btn vetro", text: "Salta", onclick: function () { f.chiudi(); cb(-1); } }), bOk]));
      return f;
    }
    // 🪂 un regalo a uno sfidante in gara: cb(i, dono), oppure cb(-1, "") se salta
    function dono(titolo, sotto, vivi, cb) {
      var f = foglio("ar-dono"), a = -1, o = "";
      f.fg.appendChild(testaFoglio("🪂", titolo, sotto));
      var bOk = el("button", { class: "ar-btn", text: "Scegli chi e cosa", disabled: true, onclick: function () { if (a < 0 || !o) return; f.chiudi(); cb(a, o); } });
      function pronto() { bOk.disabled = a < 0 || !o; bOk.textContent = a >= 0 && o ? "🪂 " + DONI_N[o] + " a " + nomeMappa(S[a].nome) : a >= 0 ? "Scegli il regalo" : o ? "Scegli a chi" : "Scegli chi e cosa"; }
      f.fg.appendChild(grigliaFacce(vivi, 40, function (i) { a = i; pronto(); }));
      stringiNomi(f.fg, ".ar-sh-c span:last-child", 6.5);
      var dd = el("div", { class: "ar-sh-doni" });
      M.DONI.forEach(function (x) {
        dd.appendChild(el("button", { class: "ar-sh-d", "data-o": x, html: emOgg(x, 26) + "<span>" + esc(DONI_N[x] || x) + "</span>", onclick: function () {
          o = x; [].forEach.call(dd.children, function (c) { c.classList.toggle("si", c.getAttribute("data-o") === x); }); pronto();
        } }));
      });
      f.fg.appendChild(dd);
      f.fg.appendChild(el("div", { class: "ar-sh-p" }, [el("button", { class: "ar-btn vetro", text: "Salta", onclick: function () { f.chiudi(); cb(-1, ""); } }), bOk]));
      return f;
    }

    // ---- un momento sullo schermo ----
    function disegna(q, ex, zitto) {
      via();
      mettiV(q.V);
      if (q.k === "intro") mostraIntro(q);
      else if (q.k === "ev") mostraEv(q, zitto);
      else if (q.k === "conto") mostraConto(q);
      else if (q.k === "vs") mostraVs(q, zitto);
      else if (q.k === "sponsor") mostraSponsor(q, ex);
      else if (q.k === "vince") mostraVince(q, ex);
    }
    function mostra(q, ex) {
      ex = ex || {};
      var dietro = guardoDietro();
      NAV.live = q; registra(q);
      if (NAVIGA[q.k]) {
        if (!NAV.st.length || NAV.st[NAV.st.length - 1].id !== q.id) { NAV.st.push(q); if (NAV.st.length > 400) NAV.st.shift(); }
        if (dietro) { NAV.nuovo = 1; return navMostra(); }   // (si sta guardando indietro: solo il segno, mai il momento)
        NAV.i = NAV.st.length - 1;
      } else NAV.i = NAV.st.length - 1;   // (i regali e chi vince: sempre sullo schermo, per tutti)
      NAV.nuovo = 0; NAV.da = Date.now();
      ev.classList.toggle("nav", !!NAVIGA[q.k]);
      disegna(q, ex, false);
      navMostra();
    }
    // ---- ◀ ▶ ----
    function guardoDietro() { return !!NAV.live && NAVIGA[NAV.live.k] && NAV.i >= 0 && NAV.i < NAV.st.length - 1; }
    function navOk() { return !!NAV.live && NAVIGA[NAV.live.k] && !A.fogli.length && !A.leggi; }
    function navMostra() {
      var ok = !!NAV.live && NAVIGA[NAV.live.k], dietro = guardoDietro();
      navEl.classList.toggle("no", !ok); ev.classList.toggle("nav", ok); ev.classList.toggle("dietro", ok && dietro);
      if (!ok) { tempo(0); return; }
      bInd.disabled = NAV.i <= 0;
      bAv.classList.toggle("via", !dietro && !(opz.nav && opz.nav.avanti));
      bAv.disabled = false;
      if (dietro) { if (mid.firstChild !== bTorna) { mid.innerHTML = ""; mid.appendChild(bTorna); } if (NAV.nuovo) { if (nuovoEl.parentNode !== bTorna) bTorna.appendChild(nuovoEl); } else if (nuovoEl.parentNode) bTorna.removeChild(nuovoEl); }
      else if (mid.firstChild === bTorna) mid.innerHTML = "";
      barT.style.visibility = dietro ? "hidden" : "";
      if (dietro !== NAV.eraDietro) { NAV.eraDietro = dietro; if (opz.nav && opz.nav.cambia) opz.nav.cambia(dietro); }
      clearTimeout(NAV.idle);
      if (dietro) NAV.idle = setTimeout(function () { if (document.body.contains(sc) && guardoDietro()) torna(); }, NAV_TORNA * 1000);
    }
    function vai(i) {
      NAV.i = Math.max(0, Math.min(NAV.st.length - 1, i));
      var q = NAV.st[NAV.i];
      if (NAV.i === NAV.st.length - 1) NAV.nuovo = 0;
      disegna(q, {}, true);
      navMostra();
    }
    function indietro() { if (!navOk() || NAV.i <= 0) return; vai(NAV.i - 1); }
    function prossimo() {
      if (!navOk()) return;
      if (guardoDietro()) return vai(NAV.i + 1);
      if (Date.now() - NAV.da < 450) return;   // (un doppio tocco non salta un momento)
      if (opz.nav && opz.nav.avanti) return opz.nav.avanti(NAV.live.id);
      dice(opz.nav && opz.nav.chi ? "Va avanti " + opz.nav.chi() : "Va avanti chi tiene la partita");
    }
    function torna() { if (!guardoDietro()) return; vai(NAV.st.length - 1); }
    function dice(tx) {
      if (guardoDietro()) return;
      clearTimeout(NAV.tm); mid.innerHTML = ""; mid.appendChild(el("div", { class: "ar-nv-dice", text: tx }));
      NAV.tm = setTimeout(function () { if (!guardoDietro()) mid.innerHTML = ""; }, 1800);
    }
    // online: la barretta del tempo che resta prima che si vada avanti da soli
    function tempo(ms) {
      if (NAV.anim) { NAV.anim.cancel(); NAV.anim = null; }
      if (!ms || !barT.animate) { barT.style.transform = "scaleX(0)"; return; }
      NAV.anim = barT.animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: ms, easing: "linear", fill: "forwards" });
    }
    // scorrere col dito: a sinistra avanti, a destra indietro
    var dito = null;
    sc.addEventListener("pointerdown", function (e) {
      if (e.button > 0 || !navOk() || (e.target.closest && e.target.closest(".ar-velo,.ar-barra"))) return (dito = null);
      dito = { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId };
    });
    function lascia(e) {
      if (!document.body.contains(sc)) return window.removeEventListener("pointerup", lascia);
      var d = dito; dito = null;
      if (!d || e.pointerId !== d.id) return;
      var dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (Math.abs(dx) < 50 || Math.abs(dx) < 1.4 * Math.abs(dy) || Date.now() - d.t > 900) return;
      NAV.sw = Date.now();
      if (dx < 0) prossimo(); else indietro();
    }
    window.addEventListener("pointerup", lascia);
    window.addEventListener("pointercancel", function () { dito = null; });
    return {
      sc: sc, A: A, mostra: mostra, punta: punta, dono: dono, caricaDiario: caricaDiario, schedaAttesa: schedaAttesa,
      tempo: tempo, nav: { indietro: indietro, avanti: prossimo, torna: torna, dietro: guardoDietro, stato: function () { return { i: NAV.i, n: NAV.st.length, nuovo: NAV.nuovo, live: NAV.live && NAV.live.id, vedo: NAV.st[NAV.i] && NAV.st[NAV.i].id }; } },
      // prima del via: le coppie sulle pedane, la mappa di giorno
      pedane: function () { via(); NAV.live = null; navMostra(); A.rifai = null; qui.classList.remove("si"); mappa.classList.remove("notte"); metti(null, []); testa(em("🎯", 20) + " Scommessa", S.length, true); },
      sponsorConto: function () { return A.sponsor; },
      foglioAperto: function () { return A.fogli.length > 0; },
      chiudiFogli: function () { A.fogli.slice().forEach(function (f) { f.chiudi(); }); }
    };
  }
  function nomeFase(tipo, g) { return tipo === "via" ? em("🔔", 20) + " Il via" : tipo === "giorno" ? em("☀️", 20) + " Giorno " + g : em("🌙", 20) + " Notte " + g; }

  // =====================================================================
  //   la partita sullo stesso telefono
  // =====================================================================
  function partita(t, C) {
    var imp = t.impostazioni || {}, S = sfidantiDa(C), gioc = giocDa(C), I = indice(), usate = caricaUsate();
    var D = nuovoRegista(S, { tono: imp.tono, regali: imp.regali !== "no" });
    var G = { pausa: false, tm: null, q: null, fine: false, leggo: false, foglio: false, dietro: false, punte: [] };
    var bPausa = t.el("button", { class: "ar-tondo", text: "⏸", "aria-label": "pausa", onclick: function () { pausa(!G.pausa); } });
    function pausa(si) { G.pausa = si; bPausa.textContent = si ? "▶" : "⏸"; if (!si) programma(1200); else clearTimeout(G.tm); }
    var Vi = vista(t, S, {
      extra: [bPausa],
      onEsci: function () { pausa(true); t.conferma("Uscire dall'Arena?", "La partita finisce qui.", "Esci", function () { salvaUsate(usate); t.esci(); }); },
      onLeggi: function (aperto) { G.leggo = aperto; if (aperto) clearTimeout(G.tm); else programma(900); },
      // ◀ ▶: chi ha il telefono va avanti (o col dito); guardando indietro la partita aspetta, e riparte quando si torna al punto
      nav: { avanti: function () { if (!G.fine && !G.foglio) avanti(); },
        cambia: function (dietro) { G.dietro = dietro; if (dietro) clearTimeout(G.tm); else programma(G.q ? G.q.ms : 2500); } }
    });
    function programma(ms) { clearTimeout(G.tm); if (G.pausa || G.fine || G.leggo || G.foglio || G.dietro) return; G.tm = setTimeout(function () { if (!document.body.contains(Vi.sc)) return; avanti(); }, ms); }
    function avanti() {
      clearTimeout(G.tm);
      if (G.fine || G.foglio || !document.body.contains(Vi.sc)) return;
      var q = rgProssimo(D, S, I, usate); if (!q) return;
      G.q = q;
      if (q.k === "sponsor") return sponsor(q);
      if (q.k === "vince") return vince(q);
      Vi.mostra(q);
      programma(q.ms);
    }
    // 🎯 prima del via, ognuno punta su chi vince (passandosi il telefono)
    function scommesse(poi) {
      if (imp.scommessa === "no" || !gioc.length) return poi();
      Vi.pedane();
      Vi.schedaAttesa("🎯", "La scommessa", "Prima del via ognuno punta su chi vince. Alla fine si vede chi ha indovinato.");
      var j = 0; G.foglio = true;
      (function uno() {
        while (j < gioc.length && !gioc[j]) j++;
        if (j >= gioc.length) { G.foglio = false; return poi(); }
        var g = gioc[j++];
        Vi.punta(g.nome + ", chi vince?", gioc.length > 1 ? "Tocca lo sfidante su cui punti (gli altri non guardano!)." : "Tocca lo sfidante su cui punti.", function (i) {
          if (i >= 0) G.punte.push({ k: g.nome, nome: g.nome, i: i });
          uno();
        });
      })();
    }
    // 🪂 chi ha già tutti e due i suoi sfidanti fuori manda un regalo (arriva al mattino)
    function sponsor(q) {
      var chi = []; gioc.forEach(function (g, j) { if (g && !S.some(function (x, i) { return x.da === j && D.P.s[i].vivo; })) chi.push(j); });
      if (!chi.length) return avanti();
      Vi.mostra(q, { chi: chi.map(function (j) { return gioc[j].nome; }) });
      var k = 0; G.foglio = true;
      (function uno() {
        if (k >= chi.length) { G.foglio = false; return programma(1500); }
        var g = gioc[chi[k++]];
        Vi.dono(g.nome + ", manda un regalo", "I tuoi sfidanti sono fuori, ma puoi aiutare chi è ancora in gara.", viviDi(D), function (a, o) {
          if (a >= 0 && o) D.doni.push({ a: a, o: o, da: g.nome });
          uno();
        });
      })();
    }
    function vince(q) {
      G.fine = true; salvaUsate(usate);
      var presi = imp.scommessa === "no" ? null : G.punte.filter(function (p) { return p.i === q.w; }).map(function (p) { return p.nome; });
      Vi.mostra(q, { presi: presi,
        piede: function () {
          // 📸 la foto della partita da mandare nel gruppo, accanto ad «Avanti»
          return t.el("div", { class: "ar-vince-piede" }, [
            tastoFoto(t, "ar-btn vetro", function (fatto) { fotoArena(S, datiFoto(q, S, presi), classificaGioc(gioc, S, q.posti, G.punte, q.w), fatto); }),
            t.el("button", { class: "ar-btn", text: "Avanti ▶", onclick: function () { t.fine(classificaGioc(gioc, S, q.posti, G.punte, q.w)); } }) ]);
        } });
    }
    window.__arena = { P: D.P, D: D, S: S, G: G, avanti: avanti, Vi: Vi, foto: function (f, cl, cb) { fotoArena(S, f, cl, cb); } };   // (per le prove e le foto)
    scommesse(avanti);
  }

  // =====================================================================
  //   4 · ONLINE: ognuno dal suo telefono (dal modello del gioco online: ripresa, host di riserva, chi guarda)
  // =====================================================================
  var MIN = 2, MAX = 12, RESPIRO = 5, T_COPPIE = 150, T_PUNTA = 25, T_DONO = 20, T_VINCE = 20;
  // Online va avanti chi tiene la partita (▶ o col dito). Se non tocca, il momento resta FERMO_X volte il tempo per leggerlo,
  // tra FERMO_MIN e FERMO_MAX secondi, poi si va avanti da soli (nessuna schermata resta ferma).
  var FERMO_X = 1.7, FERMO_MIN = 9, FERMO_MAX = 18;
  function fermo(ms) { return Math.round(Math.min(FERMO_MAX * 1000, Math.max(FERMO_MIN * 1000, ms * FERMO_X))); }
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  // quello che questo telefono sa della partita (le coppie, gli sfidanti con le foto, il diario): per gid, uguale su tutti
  var ON = { gid: null };
  function onPer(gid) { if (ON.gid !== gid) ON = { gid: gid, C: null, cv: 0, S: null, diario: [], ui: null, vi: null, n: -1, chiesto: {}, punto: false, dono: -1, fin: null, att: null }; return ON; }
  function senzaFoto(sl) { var y = {}; for (var k in sl) y[k] = sl[k]; if (/^data:/.test(y.foto || "")) y.foto = ""; return y; }
  function coppieSenzaFoto(C) { return C.map(function (c) { return { st: c.st, da: c.da, di: c.di, pid: c.pid, s: c.s.map(senzaFoto) }; }); }
  // le foto del telefono tornano dove i nomi sono gli stessi
  function rimettiFoto(l, da) { if (!l || !da) return; l.forEach(function (x, i) { var y = da[i]; if (y && y.nome === x.nome && !x.foto && y.foto) x.foto = y.foto; }); }
  function rimettiFotoC(C, da) { if (!C || !da) return; C.forEach(function (c, i) { if (da[i]) rimettiFoto(c.s, da[i].s); }); }
  function nuovoGid() { return Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36); }

  function host(t) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var imp = t.impostazioni || {};
    var nomeHost = (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host";
    var IO = t.mioId || "host";
    var H = { fase: "lobby", codice: "…", pronta: false, partita: 0, gid: "", rip: 0, tono: imp.tono === "leggero" ? "leggero" : "crudo", punta: imp.scommessa !== "no", regali: imp.regali !== "no",
      players: [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost) }], guarda: [],
      C: null, cv: 0, pronti: [], scade: 0, S: null, gioc: null, D: null, item: null, punte: [], dono: null, cl: null, Cprec: null };
    var to = null, usate = caricaUsate(), I = indice(), uiC = null, tVm = null;
    // ----- la partita di prima (t.ripresa): l'host ha ricaricato, o (daRiserva) questo telefono la porta avanti -----
    var R = t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players);
    if (riprendo) {
      H = R.stato; H.pronta = false; H.rip = (H.rip || 0) + 1; H.Cprec = null;
      var o0 = onPer(H.gid), sq = R.soloQui || {};
      rimettiFotoC(H.C, sq.C || o0.C); rimettiFoto(H.S, sq.S || o0.S);
      if (sq.diario && sq.diario.length > o0.diario.length) o0.diario = sq.diario;
      H.players.forEach(function (p) { p.forse = false; p.via = p.id !== IO; if (p.id === IO) p.omino = t.mioOmino(p.nome); });   // (gli altri rientrano col loro join)
      H.scade = Math.max(Date.now() + RESPIRO * 1000, R.ora(H.scade || Date.now()));   // (le ore erano sull'orologio di chi teneva la partita)
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function inGuarda(id) { return H.guarda.some(function (x) { return x.id === id; }); }
    function nomeDi(id) { var p = pById(id) || H.guarda.filter(function (x) { return x.id === id; })[0]; return p ? p.nome : ""; }
    function ferma() { if (to) { clearTimeout(to); to = null; } }
    t.onRegole = function (im) { if (H.fase !== "lobby") return; H.tono = im.tono === "leggero" ? "leggero" : "crudo"; H.punta = im.scommessa !== "no"; H.regali = im.regali !== "no"; bd(); };

    var rete = SGNet.ospita(ID, {
      onCodice: function (c) { H.codice = c; bd(); },
      onConnesso: function () { H.pronta = true; bd(); },
      onErrore: function () {
        if (H.pronta) return;
        ferma(); if (rete) rete.chiudi();
        erroreRete(t, "Non riesco ad aprire la stanza.", function () { host(t); });
      },
      onForse: function (id) { var p = pById(id); if (p && !p.forse) { p.forse = true; bd(); } },
      onTornato: function (id) { var p = pById(id); if (p && p.forse) { p.forse = false; bd(); } },
      onAddio: function (id) {
        if (inGuarda(id)) { H.guarda = H.guarda.filter(function (x) { return x.id !== id; }); bd(); controllaDono(); return; }
        var p = pById(id); if (!p) return;
        p.forse = false;
        if (H.fase === "lobby") { H.players = H.players.filter(function (x) { return x.id !== id; }); bd(); return; }
        p.via = true; H.pronti = H.pronti.filter(function (x) { return x !== id; });
        bd();
        if (H.fase === "punta" && tuttiPuntato()) finePunta();
        controllaDono();
      },
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        if (m.t === "join") return join(id, m);
        if (m.t === "chiedi") return manda(id, m.c);
        var p = pById(id), dentro = p && !p.via;
        if (H.fase === "coppie" && dentro && m.t === "slot") return slot(id, m);
        if (H.fase === "coppie" && dentro && m.t === "pronto") { H.pronti = H.pronti.filter(function (x) { return x !== id; }); if (m.si) H.pronti.push(id); return bd(); }
        if (H.fase === "punta" && (dentro || inGuarda(id)) && m.t === "punta") return punta(id, m.i);
        if (H.fase === "gioco" && m.t === "dono") return dono(id, m);
      }
    }, { ripresa: riprendo });
    if (!rete) return senzaRete(t);
    if (riprendo && rete.codice) H.codice = rete.codice;

    function join(id, m) {
      var p = pById(id), nome = String(m.nome || "Amico").slice(0, 16);
      // nella Sala, chi non è tra gli scelti di «Chi gioca?» guarda (ma punta e manda regali); chi arriva a partita cominciata uguale
      if (!p && (!t.puoSedersi(id, nome) || H.fase !== "lobby" || H.players.length >= MAX)) {
        if (!inGuarda(id)) H.guarda.push({ id: id, nome: nome, tardi: H.fase !== "lobby" ? 1 : 0 });
        bd(); mandaTutto(id); return;
      }
      if (!p) H.players.push({ id: id, nome: nome, omino: avatarValido(m.omino) });
      else { p.forse = false; if (p.via && H.fase !== "lobby") p.via = false; if (!p.omino) p.omino = avatarValido(m.omino); }
      bd(); mandaTutto(id);
    }
    function mandaTutto(id) { if (H.C && (H.fase === "coppie")) manda(id, "cp"); if (H.S) { manda(id, "sf"); manda(id, "dr"); } }
    // coppie, sfidanti e diario a un telefono solo (chi entra, chi ricarica, chi ha perso un pezzo): inviaVeloce con «to»
    function manda(id, c) {
      if (id === IO) return;
      if (c === "cp" && H.C) rete.inviaVeloce({ t: "cp", to: id, p: H.gid, cv: H.cv, C: H.C });
      if (c === "sf" && H.S) rete.inviaVeloce({ t: "sf", to: id, p: H.gid, S: H.S });
      if (c === "dr") rete.inviaVeloce({ t: "dr", to: id, p: H.gid, l: onPer(H.gid).diario.slice(-200) });
    }

    // ----- le coppie -----
    function comincia() {
      if (H.fase !== "lobby" || presenti().length < MIN) return;
      ferma();
      H.partita++; H.gid = nuovoGid(); H.fase = "coppie"; H.pronti = []; H.punte = []; H.cl = null; H.item = null; H.dono = null; H.S = null; H.D = null;
      H.players = presenti().slice(0, 12);
      var C = nuoveCoppie(H.players.map(function (p) { return { nome: p.nome, e: emojiDi(t, p.nome, p.omino), id: p.id }; }));
      // la Rivincita: ognuno ritrova la sua coppia, e le coppie del gioco restano
      if (H.Cprec) {
        var gv = H.Cprec.filter(function (c) { return c.da < 0; }), j = 0;
        C.forEach(function (c) {
          var v = c.da >= 0 ? H.Cprec.filter(function (x) { return x.pid && x.pid === c.pid; })[0] : gv[j++];
          if (v) c.s = v.s.map(function (x) { return slotPulito(x).nome ? x : {}; });
        });
      }
      H.Cprec = null;
      H.C = C; H.cv = 1; H.scade = Date.now() + T_COPPIE * 1000;
      var o = onPer(H.gid); o.C = H.C;
      t.aCheSiamo("Si fanno le coppie");
      bd(); rete.inviaVeloce({ t: "cp", p: H.gid, cv: H.cv, C: H.C });
      to = setTimeout(scaduto, T_COPPIE * 1000);
    }
    function scaduto() { if (H.fase !== "coppie") return; if (uiC && document.body.contains(uiC.sc)) uiC.vai(true); else inizia(); }
    // un ospite ha cambiato uno sfidante della SUA coppia
    function slot(id, m) {
      var i = +m.i, k = +m.k; if (!(i >= 0 && i < 12 && (k === 0 || k === 1)) || !H.C || H.C[i].pid !== id) return;
      H.C[i].s[k] = slotPulito(m.sl);
      if (uiC && document.body.contains(uiC.sc)) uiC.slot(i, k);
      cambiato(i, k);
    }
    // uno sfidante cambiato (da un ospite o da me): a tutti solo quello; la foto della partita dopo un attimo
    function cambiato(i, k) {
      H.cv++;
      rete.inviaVeloce({ t: "cs", p: H.gid, cv: H.cv, i: i, k: k, sl: slotPulito(H.C[i].s[k]) });
      if (!tVm) tVm = setTimeout(function () { tVm = null; if (H.fase === "coppie") bd(); }, 600);
    }
    // ----- si comincia: gli sfidanti, poi la scommessa -----
    function inizia() {
      if (H.fase !== "coppie") return;
      ferma();
      H.C.forEach(function (c) { c.s.forEach(function (sl, k) { if (!pieno(sl)) c.s[k] = { nome: "Sfidante", gen: "", em: "🙂" }; }); });   // (senza rete: niente famosi)
      H.S = sfidantiDa(H.C); H.gioc = giocDa(H.C);
      H.D = nuovoRegista(H.S, { tono: H.tono, regali: H.regali });
      var o = onPer(H.gid); o.S = H.S; o.C = H.C; o.diario = [];
      rete.inviaVeloce({ t: "sf", p: H.gid, S: H.S });
      if (H.punta) { H.fase = "punta"; H.scade = Date.now() + T_PUNTA * 1000; t.aCheSiamo("La scommessa"); bd(); to = setTimeout(finePunta, T_PUNTA * 1000); }
      else { H.fase = "gioco"; passo(); }
    }
    function chiPunta() { return presenti().map(function (p) { return p.id; }).concat(H.guarda.map(function (x) { return x.id; })); }
    function tuttiPuntato() { return chiPunta().every(function (id) { return H.punte.some(function (x) { return x.k === id; }); }); }
    function punta(id, i) {
      i = +i; if (!(i >= -1 && i < 24) || H.punte.some(function (x) { return x.k === id; })) return;
      H.punte.push({ k: id, nome: nomeDi(id), i: i });
      bd(); if (tuttiPuntato()) { ferma(); to = setTimeout(finePunta, 900); }
    }
    function finePunta() { if (H.fase !== "punta") return; ferma(); H.fase = "gioco"; passo(); }
    // ----- la partita: un momento alla volta, coi tempi di chi tiene la partita -----
    function passo() {
      ferma();
      if (H.fase !== "gioco") return;
      var q = rgProssimo(H.D, H.S, I, usate);
      if (!q) return fine();
      H.dono = null;
      if (q.k === "sponsor") {
        // 🪂 chi ha i suoi due sfidanti fuori, e chi guarda
        var chi = presenti().filter(function (p) { return !H.S.some(function (x, i) { return x.pid === p.id && H.D.P.s[i].vivo; }); }).map(function (p) { return p.id; })
          .concat(H.guarda.map(function (x) { return x.id; }));
        if (!chi.length) return passo();
        H.dono = { chi: chi, fatti: [] }; q.ms = T_DONO * 1000;
      }
      if (q.k === "vince") { q.ms = T_VINCE * 1000; salvaUsate(usate); if (H.punta) q.presi = H.punte.filter(function (p) { return p.i === q.w; }).map(function (p) { return p.nome; }); }
      var dur = (NAVIGA[q.k] ? fermo(q.ms) : q.ms) / ((window.__ARENA_PROVA || {}).veloce || 1);   // (solo le prove corrono più in fretta)
      H.item = q; H.scade = Date.now() + dur; H.da = Date.now();
      if (q.k === "intro") t.aCheSiamo((q.tipo === "via" ? "Il via" : (q.tipo === "giorno" ? "Giorno " : "Notte ") + q.g) + " · in gara " + q.n);
      bd();
      to = setTimeout(q.k === "vince" ? fine : passo, dur);
    }
    function dono(id, m) {
      var d = H.dono; if (!d || d.chi.indexOf(id) < 0 || d.fatti.indexOf(id) >= 0) return;
      var a = +m.a, o = String(m.o || "");
      d.fatti.push(id);
      if (a >= 0 && a < 24 && H.D.P.s[a] && H.D.P.s[a].vivo && M.DONI.indexOf(o) >= 0) H.D.doni.push({ a: a, o: o, da: nomeDi(id) });
      bd(); controllaDono();
    }
    // tutti i regali scelti (o chi doveva sceglierli non c'è più): si va avanti
    function controllaDono() {
      var d = H.dono; if (H.fase !== "gioco" || !d || !H.item || H.item.k !== "sponsor") return;
      if (d.chi.every(function (x) { var p = pById(x); return d.fatti.indexOf(x) >= 0 || (p ? p.via : !inGuarda(x)); })) { ferma(); H.scade = Date.now() + 1500; to = setTimeout(passo, 1500); }
    }
    function fine() {
      ferma();
      var q = H.item && H.item.k === "vince" ? H.item : null; if (!q || H.fase !== "gioco") return;
      H.cl = classificaGioc(H.gioc, H.S, q.posti, H.punte, q.w); H.vq = datiFoto(q, H.S, q.presi);   // (vq: per la 📸 foto della partita)
      H.fase = "fine"; H.dono = null; bd();
      if (t.risultato) t.risultato(H.cl.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    // «Nuova partita»: tutti nella saletta (chi era arrivato tardi entra), e alla prossima le coppie di prima
    function nuova() {
      if (H.fase !== "fine") return;
      ferma(); H.Cprec = H.C; H.fase = "lobby"; H.cl = null; H.vq = null; H.item = null;
      H.players = presenti();
      H.guarda = H.guarda.filter(function (x) {
        if (x.tardi && H.players.length < MAX && t.puoSedersi(x.id, x.nome)) { H.players.push({ id: x.id, nome: x.nome }); return false; }
        return true;
      });
      bd();
    }
    t.onRivincita = nuova;

    // la «foto» per tutti: MAI le scommesse degli altri (solo chi ha puntato), MAI le coppie intere (viaggiano a parte)
    function vm() {
      var v = { fase: H.fase, codice: H.codice, pronta: H.pronta, partita: H.partita, gid: H.gid, rip: H.rip, tiene: IO, tono: H.tono,
        resta: H.fase === "lobby" || H.fase === "fine" ? 0 : Math.max(1, Math.ceil((H.scade - Date.now()) / 1000)),
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, via: !!p.via, forse: !!p.forse, omino: H.fase === "lobby" ? (p.omino || null) : undefined }; }),
        guarda: H.guarda.map(function (x) { return { id: x.id, nome: x.nome }; }) };
      if (H.fase === "coppie") { v.cv = H.cv; v.pronti = H.pronti; }
      if (H.fase === "punta") v.puntati = H.punte.map(function (x) { return x.k; });
      if (H.fase === "gioco") { v.item = H.item; v.dono = H.dono; v.rm = Math.max(0, H.scade - Date.now()); }
      if (H.fase === "fine") { v.cl = H.cl; v.vq = H.vq || null; }
      return v;
    }
    // la partita da ricordare: senza le foto del telefono (pesano: restano su questo telefono, in soloQui) e senza timer
    function ricorda() {
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {};
      Object.keys(H).forEach(function (k) { if (k !== "Cprec") s[k] = H[k]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, via: !!p.via }; });
      if (H.C) s.C = coppieSenzaFoto(H.C);
      if (H.S) s.S = H.S.map(senzaFoto);
      t.ricorda(s, { C: H.C, S: H.S, diario: onPer(H.gid).diario });
    }
    function bd() { if (tVm) { clearTimeout(tVm); tVm = null; } var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegnaOn(t, v, cbHost); }

    var cbHost = { sonoHost: true, myId: IO,
      dati: function () { return { C: H.C, S: H.S }; },
      coppie: function (ui) { uiC = ui; },
      onComincia: comincia, onNuova: nuova,
      onAvanti: function () { if (H.fase === "gioco" && H.item && H.item.k === "vince") fine(); },
      // ▶ di chi tiene la partita: il momento dopo, per tutti (id = il momento che vede: un tocco vecchio non salta niente)
      onPasso: function (id) { if (H.fase === "gioco" && H.item && H.item.id === id && NAVIGA[H.item.k] && Date.now() - (H.da || 0) > 600) passo(); },
      onSlot: function (i, k) { if (H.fase === "coppie") cambiato(i, k); },
      onVia: inizia,
      onPunta: function (i) { punta(IO, i); },
      onDono: function (a, o) { dono(IO, { a: a, o: o }); },
      onEsci: function () {
        function via() { ferma(); t.ricorda(null); rete.chiudi(); t.esci(); }
        if (H.fase !== "lobby" && H.fase !== "fine") return t.conferma("Chiudere la partita per tutti?", "Gli amici tornano alla home.", "Chiudi", via);
        via();
      } };

    if (riprendo) {
      // qualche secondo di respiro (gli amici rientrano da soli col loro join), poi si va avanti da dove si era
      var resto = Math.max(RESPIRO * 1000, H.scade - Date.now());
      if (H.fase === "coppie") to = setTimeout(scaduto, resto);
      else if (H.fase === "punta") to = setTimeout(finePunta, resto);
      else if (H.fase === "gioco") { H.scade = Date.now() + resto; to = setTimeout(H.item && H.item.k === "vince" ? fine : passo, resto); }
      bd();
      if (H.C && H.fase === "coppie") rete.inviaVeloce({ t: "cp", p: H.gid, cv: H.cv, C: H.C });
      if (H.S) rete.inviaVeloce({ t: "sf", p: H.gid, S: H.S });
    } else bd();
  }

  // ----- l'ospite: disegna le foto di chi tiene la partita e manda solo le sue mosse -----
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var O = { rete: null, myId: null, nome: "", vm: null };
    function manda(m) { if (O.rete) O.rete.invia(m); }
    var cb = { sonoHost: false, myId: null,
      dati: function () { var o = ON; return { C: o.C, S: o.S }; },
      chiedi: function (c) { manda({ t: "chiedi", c: c }); },
      onSlot: function (i, k, sl) { manda({ t: "slot", i: i, k: k, sl: slotPulito(sl) }); },
      onPronto: function (si) { manda({ t: "pronto", si: !!si }); },
      onPunta: function (i) { manda({ t: "punta", i: i }); },
      onDono: function (a, o) { manda({ t: "dono", a: a, o: o }); },
      onEsci: function () {
        function via() { if (O.rete) O.rete.chiudi(); t.esci(); }
        if (t.guarda) return t.conferma("Smetti di guardare?", null, "Esci", via);
        if (O.vm && O.vm.fase !== "lobby" && O.vm.fase !== "fine") return t.conferma("Uscire dalla partita?", null, "Esci", via);
        via();
      } };
    if (t.nomeProfilo()) { O.nome = t.nomeProfilo(); collega(); } else chiediNome();
    function chiediNome() {
      var s = t.schermata({ icona: "🏟️", titolo: "Entra nella partita", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      var input = t.el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      s._contenuto.appendChild(input);
      s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () { O.nome = (input.value || "").trim().slice(0, 16) || "Amico"; collega(); } }));
      t.mostra(s);
    }
    function collega() {
      attesaSchermo(t, "Entro nella partita…");
      O.rete = SGNet.entra(codice, {
        onAperto: function (id) { O.myId = id; cb.myId = id; O.rete.invia({ t: "join", nome: O.nome, omino: t.mioOmino(O.nome) }); },
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== O.myId) return;
          if (m.t === "vm") { O.vm = m.vm; return disegnaOn(t, m.vm, cb); }
          var o = onPer(m.p);
          if (m.t === "cp") {
            var C = coppiePulite(m.C); if (!C) return;
            o.cv = Math.max(o.cv, +m.cv || 0);
            if (o.ui && document.body.contains(o.ui.sc)) o.ui.aggiorna(C); else o.C = C;
            if (O.vm) disegnaOn(t, O.vm, cb);
          } else if (m.t === "cs") {
            if (!o.C) return cb.chiedi("cp");
            var i = +m.i, k = +m.k; if (!(i >= 0 && i < 12 && (k === 0 || k === 1))) return;
            o.cv = Math.max(o.cv, +m.cv || 0);
            if (o.C[i].pid === O.myId) return;   // (la mia coppia la so io)
            var sl = slotPulito(m.sl);
            if (o.ui && document.body.contains(o.ui.sc)) o.ui.slot(i, k, sl); else o.C[i].s[k] = sl;
          } else if (m.t === "sf") {
            if (!Array.isArray(m.S) || m.S.length !== 24) return;
            o.S = m.S.map(function (x, i) { var y = slotPulito(x); return { nome: y.nome || "Sfidante", gen: y.gen || "m", foto: y.foto || "", em: y.em || "", col: /^#[0-9a-f]{6}$/i.test(x.col) ? x.col : COL_GIOCO, da: +x.da >= 0 ? +x.da : -1, di: String(x.di || "").slice(0, 16), pid: String(x.pid || "").slice(0, 40), cp: Math.floor(i / 2) }; });
            if (O.vm) disegnaOn(t, O.vm, cb);
          } else if (m.t === "dr") {
            if (o.vi) o.vi.caricaDiario(m.l); else if (Array.isArray(m.l) && m.l.length > o.diario.length) o.diario = m.l;
          }
        },
        onChiuso: function (perche) { errore(t, perche && perche.sparito ? "Chi teneva la partita non è tornato: la stanza è chiusa." : "La partita è stata chiusa."); },
        onErrore: function () { if (O.rete) O.rete.chiudi(); erroreRete(t, "Non riesco a entrare nella stanza.", collega); }
      });
      if (!O.rete) senzaRete(t);
    }
  }

  // ----- il disegno (uguale per chi tiene la partita e per gli altri) -----
  function disegnaOn(t, vm, cb) {
    if (vm.fase === "lobby") { ON = { gid: null }; return lobbyOn(t, vm, cb); }
    var o = onPer(vm.gid), dati = cb.dati();
    // chi tiene la partita è cambiato (o il gioco è ripartito): le schermate si rifanno da capo
    var ruolo = cb.sonoHost ? "h" : "o";
    if (o.t !== t || o.ruolo !== ruolo) { o.t = t; o.ruolo = ruolo; o.ui = o.vi = o.fin = o.att = null; o.n = -1; o.kp = null; o.dono = -1; }
    if (cb.sonoHost) { o.C = dati.C; o.S = dati.S; }
    if (vm.fase === "fine") { if (vm.vq && !o.S && cb.chiedi && !o.sfFine) { o.sfFine = 1; cb.chiedi("sf"); } if (o.fin && document.body.contains(o.fin)) return; o.fin = finaleOn(t, vm, cb); return; }
    var mio = vm.players.filter(function (p) { return p.id === cb.myId; })[0], gioco = !!mio && !mio.via, guardo = (vm.guarda || []).some(function (x) { return x.id === cb.myId; });
    if (vm.fase === "coppie") {
      if (!o.C) { cb.chiedi("cp"); return attesaOn(t, o, "🏟️ Si fanno le coppie…"); }
      // un pezzo perso per strada: dopo un attimo si chiedono tutte
      if (!cb.sonoHost && vm.cv > o.cv && o.cvChk !== vm.cv) { var cv = o.cvChk = vm.cv; setTimeout(function () { if (ON === o && o.cv < cv) cb.chiedi("cp"); }, 2500); }
      if (!o.ui || !document.body.contains(o.ui.sc)) {
        var im = -1; o.C.forEach(function (c, i) { if (c.da >= 0 && c.pid === cb.myId) im = i; });
        o.ui = schermataCoppie(t, o.C, { mio: t.guarda ? -1 : im, host: cb.sonoHost, cambia: cb.onSlot, pronto: cb.onPronto, onVia: cb.onVia, onEsci: cb.onEsci, targa: !!t.guarda && !t.eliminazione });
        if (cb.coppie) cb.coppie(o.ui);
        o.C = o.ui.C;
      }
      o.ui.info(vm);
      return;
    }
    // la scommessa e la partita: servono gli sfidanti
    if (!o.S) { cb.chiedi("sf"); return attesaOn(t, o, "🏟️ Arrivano gli sfidanti…"); }
    if (!o.vi || !document.body.contains(o.vi.sc)) {
      if (!cb.sonoHost && !o.diario.length) cb.chiedi("dr");
      o.vi = vista(t, o.S, { onEsci: cb.onEsci, targa: !!t.guarda && !t.eliminazione, diario: o.diario,
        nav: { avanti: cb.onPasso ? function (id) { cb.onPasso(id); } : null,
          chi: function () { var v = o.vm, p = v && v.players.filter(function (x) { return x.id === v.tiene; })[0]; return p ? p.nome : "chi tiene la partita"; } } });
      o.n = -1; o.kp = null;
    }
    var vi = o.vi; o.vm = vm;
    if (vm.fase === "punta") {
      var chi = vm.players.filter(function (p) { return !p.via; }).length + (vm.guarda || []).length, n = (vm.puntati || []).length;
      var ho = (vm.puntati || []).indexOf(cb.myId) >= 0, posso = !t.guarda && (gioco || guardo);
      var kp = "pt|" + vm.gid + "|" + (vm.rip || 0);
      if (o.kp !== kp) {
        o.kp = kp; vi.pedane();
        var nodo = vi.schedaAttesa("🎯", "La scommessa", "Prima del via ognuno punta su chi vince. Alla fine si vede chi ha indovinato.");
        nodo.appendChild(t.el("span", { class: "ar-cx-n" })); nodo.appendChild(t.el("span", { class: "ar-cx-c" }));
        t.contoAvanti(nodo.lastChild, vm.resta || T_PUNTA, null, kp, "Si parte tra ");
        o.cx = nodo;
      }
      var tx = "✓ " + n + " su " + chi + (chi === 1 ? " ha puntato" : " hanno puntato");
      if (o.cx && o.cx.firstChild.textContent !== tx) o.cx.firstChild.textContent = tx;
      if (posso && !ho && !o.punto && !vi.foglioAperto()) vi.punta("Chi vince?", "Tocca lo sfidante su cui punti: alla fine si vede chi ha indovinato.", function (i) { o.punto = true; cb.onPunta(i); });
      return;
    }
    if (vm.fase === "gioco") {
      var q = vm.item; if (!q) return;
      if (q.id !== o.n) {
        o.n = q.id;
        vi.chiudiFogli();
        var ex = {};
        if (q.k === "sponsor") ex.chi = ((vm.dono && vm.dono.chi) || []).map(function (id) { var p = vm.players.filter(function (x) { return x.id === id; })[0] || (vm.guarda || []).filter(function (x) { return x.id === id; })[0]; return p ? (p.id === cb.myId ? "tu" : p.nome) : ""; }).filter(Boolean);
        if (q.k === "vince") {
          ex.presi = q.presi || null;
          ex.piede = function () {
            if (cb.sonoHost) { var b = t.el("button", { class: "ar-btn", text: "Avanti ▶", style: "width:100%;max-width:360px;flex:none", onclick: function () { cb.onAvanti(); } }); t.contoAvanti(b, vm.resta || T_VINCE, cb.onAvanti, "vi|" + vm.gid + "|" + (vm.rip || 0)); return b; }
            var p = t.el("div", { class: "ar-vince-s" }); t.contoAvanti(p, vm.resta || T_VINCE, null, "vi|" + vm.gid + "|" + (vm.rip || 0)); return p;
          };
        }
        vi.mostra(q, ex);
        vi.tempo(NAVIGA[q.k] ? Math.max(0, +vm.rm || 0) : 0);
        if (q.k === "sponsor") { var cx = vi.sponsorConto(); if (cx) { cx.appendChild(t.el("span", { class: "ar-cx-n" })); cx.appendChild(t.el("span", { class: "ar-cx-c" })); t.contoAvanti(cx.lastChild, vm.resta || T_DONO, null, "sp|" + vm.gid + "|" + q.id + "|" + (vm.rip || 0), "Arrivano tra "); } }
      }
      if (q.k === "sponsor" && vm.dono) {
        var cx2 = vi.sponsorConto(), d = vm.dono, txd = "✓ " + d.fatti.length + " su " + d.chi.length;
        if (cx2 && cx2.firstChild && cx2.firstChild.textContent !== txd) cx2.firstChild.textContent = txd;
        var tocca = !t.guarda && d.chi.indexOf(cb.myId) >= 0 && d.fatti.indexOf(cb.myId) < 0;
        if (tocca && o.dono !== q.id && !vi.foglioAperto()) {
          o.dono = q.id;
          vi.dono("Manda un regalo", gioco ? "I tuoi sfidanti sono fuori, ma puoi aiutare chi è ancora in gara." : "Guardi la partita: puoi aiutare chi è ancora in gara.",
            (q.vivi || []).filter(function (i) { return i >= 0 && i < 24; }), function (a, ob) { cb.onDono(a, ob); });
        }
      }
    }
  }
  function attesaOn(t, o, testo) {
    if (o.att && document.body.contains(o.att)) return;
    o.att = attesaSchermo(t, testo);
  }
  function attesaSchermo(t, testo) {
    stile();
    var s = t.schermata({}); s.classList.add("ar-piena");
    var sc = t.el("div", { class: "ar-scena" }, [t.el("div", { class: "ar-attesa", html: em("🏟️", 64) + "<b>" + esc(testo) + "</b>" })]);
    s._contenuto.appendChild(sc); t.mostra(s);
    return sc;
  }
  function lobbyOn(t, vm, cb) {
    var dentro = vm.players.some(function (p) { return p.id === cb.myId; });
    var guardano = vm.guarda || [], guardo = guardano.some(function (p) { return p.id === cb.myId; });
    var extra = [];
    if (guardano.length) extra.push(t.el("p", { class: "modulo-nota", text: "👀 Guardano: " + guardano.map(function (p) { return p.id === cb.myId ? "tu" : p.nome; }).join(", ") }));
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: MIN,
      vuoti: Math.max(0, MIN - vm.players.length),
      giocatori: vm.players.map(function (p, i) { return { id: p.id, nome: p.nome, omino: p.omino || null, host: vm.tiene ? p.id === vm.tiene : i === 0, tu: p.id === cb.myId }; }),
      extra: extra,
      spettatore: t.guarda ? "👀 Guardi soltanto" : guardo ? "👀 Questa volta guardi" : !cb.sonoHost && !dentro && vm.players.length >= MAX ? "👀 La stanza è piena: guardi la partita" : false,
      attesa: "Aspetta che l'host cominci!", onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  function finaleOn(t, vm, cb) {
    stile();
    var s = t.schermata({ icona: "🏟️", titolo: "Com'è finita" });
    var targa = !!t.guarda && !t.eliminazione, cl = vm.cl || [], fac = targa ? null : t.faccine();
    if (targa) s.classList.add("ar-fine-targa");
    var ol = t.el("ol", { class: "classifica" + (cl.length > 6 ? " fitta" : "") });
    cl.forEach(function (r) {
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: ["🥇", "🥈", "🥉"][r.pos - 1] || r.pos + "°" }),
        t.el("span", { class: "nome", text: r.id === cb.myId ? r.nome + " (tu)" : r.nome }),
        t.el("span", { class: "punti", text: r.punti }) ]));
    });
    s._contenuto.appendChild(ol);
    // 📸 la foto della partita da mandare nel gruppo (servono gli sfidanti: chi è arrivato alla fine li chiede)
    if (vm.vq) s._contenuto.appendChild(t.el("div", { class: "ar-fine-foto" }, [tastoFoto(t, "btn btn-fantasma", function (fatto) {
      var S2 = onPer(vm.gid).S; if (!S2) { if (cb.chiedi) cb.chiedi("sf"); return fatto(false); }
      fotoArena(S2, vm.vq, cl, fatto);
    })]));
    if (fac) { fac.classList.add("fine-faccine"); s._contenuto.appendChild(fac); }
    if (!cl.some(function (r) { return r.id === cb.myId; })) s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Questa partita l'hai guardata." }));
    if (!t.tastiFine(s._piede, { host: cb.sonoHost, nuova: cb.sonoHost ? cb.onNuova : null, esci: cb.onEsci })) {
      if (cb.sonoHost) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Nuova partita (stessi amici)", onclick: cb.onNuova }));
      else s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Se l'host fa un'altra partita, torni da solo nella saletta." }));
      if (!targa) s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: cb.onEsci }));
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

  // =====================================================================
  SG.registra({
    id: ID, nome: "L'Arena", icona: "🏟️", tema: "oro",
    descrizione: "24 sfidanti, un'isola e un solo vincitore: fate le vostre coppie e guardate come va a finire.",
    giocatoriMin: 1, giocatoriMax: 12, difficolta: 1,
    modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Ognuno fa la sua coppia, poi si guarda tutti insieme", amici: true, min: 1 }],
    postiOnline: MAX,
    ritardatari: "partita",   // chi arriva a partita cominciata guarda (punta e manda regali) ed entra alla prossima
    riprende: true,           // l'host che ricarica ritrova la partita
    riserva: true,            // se l'host sparisce, un amico la porta avanti
    regole: [
      "Nell'Arena entrano <b>24 sfidanti in 12 coppie</b>. Ognuno di voi fa la sua coppia: un amico, un famoso, chi volete. Le coppie che restano le riempie il gioco con i Bot e con <b>famosi a caso</b>.",
      "Prima del via, <b>la scommessa</b>: ognuno punta su chi vince. Alla fine si vede chi l'aveva detto.",
      "Poi si guarda: l'Arena va avanti da sola, <b>giorno e notte</b>, e racconta cosa succede. Si corre al Forziere, ci si allea, ci si tradisce, si cade nelle trappole, si scappa dal mare che sale.",
      "La mappa dice sempre <b>dove sono tutti</b>: ci si incontra nello stesso posto, ma arco e pistola arrivano anche in quello accanto. Con 📜 rileggi tutto quello che è successo.",
      "Ogni notte suona <b>il conto</b>: chi è uscito e come. Chi ha già i suoi due sfidanti fuori, ogni tanto, manda <b>un regalo dal cielo</b> a chi è ancora in gara.",
      "Se alla fine restano in due, decide il duello. Vince chi ha portato <b>lo sfidante che arriva più avanti</b>."
    ],
    riassunto: function (imp) { return [imp.tono === "leggero" ? "😅 Leggero" : "🩸 Crudo", imp.scommessa === "no" ? "" : "🎯 Scommessa", imp.regali === "no" ? "" : "🪂 Regali"].filter(Boolean).join(" · "); },
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      function scelta(chiave, titolo, voci, prima) {
        dove[chiave] = prima;
        box.appendChild(el("div", { class: "etichetta", text: titolo }));
        var g = el("div", { class: "modo-griglia", style: "display:grid;grid-template-columns:1fr 1fr;gap:8px" });
        voci.forEach(function (x) {
          var b = el("button", { class: "modo-chip" + (x[0] === prima ? " attiva" : ""), style: "justify-content:center;flex-direction:column", onclick: function () {
            dove[chiave] = x[0]; [].forEach.call(g.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
          } }, [el("div", { class: "mt", text: x[1] }), el("div", { class: "ms", text: x[2] })]);
          g.appendChild(b);
        });
        box.appendChild(g);
      }
      scelta("tono", "Come si racconta", [["crudo", "🩸 Crudo", "Le eliminazioni come sono"], ["leggero", "😅 Leggero", "Niente sangue: si esce e basta"]], "crudo");
      scelta("scommessa", "🎯 La scommessa", [["si", "🎯 Sì", "Prima del via: chi vince?"], ["no", "🚫 No", "Si guarda e basta"]], "si");
      scelta("regali", "🪂 I regali dal cielo", [["si", "🪂 Sì", "Chi è fuori aiuta chi gioca"], ["no", "🚫 No", "L'Arena fa da sola"]], "si");
    },
    avvia: function (t) {
      stile();
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);   // entrato da un invito (o dalla Sala)
      if ((t.impostazioni || {}).modo === "online") return host(t);
      var chi = (t.giocatori || []).join("|");
      var C = ULTIME && ULTIME.chi === chi ? ULTIME.C : nuoveCoppie((t.giocatori || []).map(function (n) { return { nome: n, e: emojiDi(t, n) }; }));
      schermataCoppie(t, C);
    }
  });
})();
