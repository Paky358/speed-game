// PROVE DEI NOMI SCRITTI GIUSTI NELLA MINI ASTA (27 dic 2026, data/nomi-giusti.js; il proprietario: «sul tabellone, con le lettere giuste»).
// Uso: prova.js --porta 8957 --carica preferiti/asta.js,preferiti/asta-lettere.js,preferiti/asta-nomi.js --prova ng1,ng2,ng3 --timeout 900
//
// ng1 La tabella: ogni nome è davvero in un listone (oggi o una stagione passata), cambia solo nei segni (mai una lettera in più), niente
//     chiavi né id toccati; la maglia, il campo e la ricerca col nome giusto; tutte le lettere ci sono nel carattere dell'app, anche in
//     maiuscolo (nessuna presa da un altro carattere); un nome coi segni non è mai più largo di prima.
// ng3 Il numero sulla maglia girata: una misura sola dall'1 al 99, sempre dentro il busto con margine, nel carattere del computer e in quello dei telefoni.
// ng2 Online in 3 con SOLO calciatori dal nome coi segni, dall'asta al podio (360x740 e 412x915): in nessuna fase si legge il nome senza segni,
//     né nelle scritte né nei disegni; nessun segno tagliato in alto; nella partita salvata restano i nomi del listone.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no;
  var ANNI = ["2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"];
  function piega(s) { return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ø/g, "o").replace(/Ø/g, "O").replace(/æ/g, "ae").replace(/[đð]/g, "d").replace(/Đ/g, "D").replace(/ł/g, "l").replace(/Ł/g, "L").replace(/ı/g, "i"); }
  async function apri() {
    var w = await W.apriTel("Paky", { x: 0 }); if (w.SG && w.SG.scaricaGioco) await w.SG.scaricaGioco("asta");
    if (!w.SG_NOMI_GIUSTI) no("data/nomi-giusti.js non arriva col gioco");
    var src = await (await fetch("/js/games/asta.js?" + Date.now())).text(), F = {}, ag = "function costruisciMazzoFanta(n) {";
    src = src.replace(ag, "FUORI.numero = numeroMaglia; FUORI.campo = nomeCampo; FUORI.cerca = cercaNome; FUORI.senza = senzaSegni; FUORI.id = idAlbum; FUORI.lettere = lettereVere; " + ag);
    new w.Function("SG", "FUORI", src)({ registra: function () {}, bot: w.SG && w.SG.bot }, F);
    return { w: w, F: F };
  }
  COPIONE.aggiungi("ng1", { nome: "Mini Asta, i nomi scritti giusti: la tabella, le chiavi ferme, la maglia, la ricerca, il carattere e le larghezze", fai: async function () {
    var o = await apri(), w = o.w, F = o.F, T = w.SG_NOMI_GIUSTI, ko = [], nomi = {}, ks = Object.keys(T), tutti = [];
    function prendi(L) { Object.keys(L).forEach(function (r) { Object.keys(L[r]).forEach(function (g) { L[r][g].forEach(function (s) { var m = /^(.*) \((.*)\)$/.exec(s); nomi[m[1]] = 1; tutti.push({ nome: m[1], squadra: m[2], ruolo: r }); }); }); }); }
    prendi(w.SG_FANTA_CALCIATORI); var oggi = tutti.length;
    for (var i = 0; i < ANNI.length; i++) { var f = {}, r = await fetch("/data/fanta-" + ANNI[i] + ".js"); if (!r.ok) no("manca data/fanta-" + ANNI[i] + ".js"); new Function("window", await r.text())(f); Object.keys(f.SG_FANTA_STAGIONI).forEach(function (k) { prendi(f.SG_FANTA_STAGIONI[k].CALCIATORI); }); }
    Object.keys(w.SG_FANTA_IDS || {}).forEach(function (s) { nomi[s.replace(/ \([^(]*\)$/, "")] = 1; });   // (chi è nell'album ma non più nel listone)
    ks.forEach(function (k) {
      if (!nomi[k]) ko.push("«" + k + "» non è in nessun listone"); if (T[k] === k) ko.push("«" + k + "» non cambia");
      if (T[k] !== T[k].normalize("NFC")) ko.push(k + ": segni staccati");
      var a = piega(T[k]).toLowerCase(), b = piega(k).toLowerCase(); if (a !== b && a !== b.replace(/dj/g, "d")) ko.push(k + " → " + T[k] + ": cambia più dei segni");
      if (F.cerca({ nome: k }, "").indexOf(F.senza(k).toLowerCase()) < 0 || F.cerca({ nome: k }, "").indexOf(F.senza(T[k]).toLowerCase()) < 0) ko.push("la ricerca non trova " + k);
    });
    // le chiavi: l'id dell'album è lo stesso con e senza la tabella
    var ids = tutti.slice(0, oggi).map(F.id).join(); w.SG_NOMI_GIUSTI = {}; if (tutti.slice(0, oggi).map(F.id).join() !== ids) ko.push("gli id dell'album cambiano con la tabella"); w.SG_NOMI_GIUSTI = T;
    if (new Set(tutti.slice(0, oggi).map(F.id)).size !== oggi) ko.push("id dell'album doppi");
    [["Modric", "Milan", "MODRIĆ", "Modrić"], ["Calhanoglu", "Inter", "ÇALHANOĞLU", "Çalhanoğlu"], ["Hojlund", "Napoli", "HØJLUND", "Højlund"], ["Yildiz", "Juventus", "YILDIZ", "Yıldız"], ["Celik", "Juventus", "ÇELİK", "Çelik"], ["Martinez L.", "Inter", "MARTÍNEZ", "Martínez"], ["Svilar", "Roma", "SVILAR", "Svilar"]].forEach(function (x) {
      var m = F.numero({ nome: x[0], squadra: x[1] }).nome, c = F.campo(x[0]); if (m !== x[2]) ko.push("sulla maglia «" + m + "» (voluto " + x[2] + ")"); if (c !== x[3]) ko.push("in campo «" + c + "» (voluto " + x[3] + ")"); });
    // il carattere: ogni lettera, minuscola e maiuscola, è dentro «SG Testo» (disegnata uguale con due riserve diverse); le larghezze
    var d = w.document, cx = d.createElement("canvas").getContext("2d"); await F.lettere(); await d.fonts.load("800 40px 'SG Testo'"); await d.fonts.ready;
    var L = {}; ks.forEach(function (k) { (T[k] + (w.SG_NOMI_MAIUSC[T[k]] || T[k].toUpperCase())).split("").forEach(function (c) { if (c > "\x7f") L[c] = 1; }); });
    function largo(t, f) { cx.font = f; return cx.measureText(t).width; }
    function tela(c, ris) { var v = d.createElement("canvas"); v.width = v.height = 90; var g = v.getContext("2d"); g.font = "800 60px 'SG Testo'," + ris; g.fillText(c, 12, 66); return v.toDataURL(); }
    Object.keys(L).forEach(function (c) { if (tela(c, "serif") !== tela(c, "monospace")) ko.push("«" + c + "» non è nel carattere dell'app"); });
    if (tela("ж", "serif") === tela("ж", "monospace")) ko.push("(la prova del carattere non distingue)");
    var piu = { "'SG Testo'": ["", 0], "system-ui": ["", 0] };
    Object.keys(piu).forEach(function (f) { ks.forEach(function (k) { [[k, T[k]], [k.toUpperCase(), w.SG_NOMI_MAIUSC[T[k]] || T[k].toUpperCase()]].forEach(function (y) { var p = "800 40px " + f, x = largo(y[1], p) / largo(y[0], p) - 1; if (x > piu[f][1]) piu[f] = [y[1], x]; }); }); });
    Object.keys(piu).forEach(function (f) { if (piu[f][1] > 0.03) ko.push(piu[f][0] + " è più largo del " + (piu[f][1] * 100).toFixed(1) + "% in " + f); });
    if (ko.length) no(ko.length + ": " + ko.slice(0, 10).join(" | "));
    return ks.length + " nomi, tutti in un listone; id fermi; " + Object.keys(L).length + " lettere tutte nel carattere; al massimo più largo: " + Object.keys(piu).map(function (f) { return f + " " + (piu[f][0] || "nessuno") + " +" + (piu[f][1] * 100).toFixed(1) + "%"; }).join(", ");
  } });

  // i calciatori coi segni al posto di quelli del mazzo (stesso ruolo)
  W.mazzoSegni = function (w, m) {
    var CA = w.SG_FANTA_CALCIATORI, T = w.SG_NOMI_GIUSTI_VERI || w.SG_NOMI_GIUSTI, per = {}, usati = {};
    var primi = ["Modric", "Calhanoglu", "Hojlund", "Yildiz", "Milinkovic-Savic V.", "Celik", "Ostigard", "Alajbegovic", "Gudmundsson A.", "Kolasinac"];
    Object.keys(CA).forEach(function (r) { per[r] = []; Object.keys(CA[r]).forEach(function (g) { CA[r][g].forEach(function (s) { var x = /^(.*) \((.*)\)$/.exec(s); if (T[x[1]]) per[r].push({ nome: x[1], squadra: x[2], tier: g }); }); }); per[r].sort(function (a, b) { var i = primi.indexOf(a.nome), j = primi.indexOf(b.nome); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }); });
    m.forEach(function (c) { var n = usati[c.ruolo] = (usati[c.ruolo] || 0) + 1, x = per[c.ruolo][n - 1]; if (x) { c.nome = x.nome; c.squadra = x.squadra; c.tier = x.tier; } });
  };
  COPIONE.aggiungi("ng2", { nome: "Mini Asta online coi nomi coi segni, dall'asta al podio: mai il nome senza segni, nessun segno tagliato in alto", fai: async function () {
    var NOMI = ["Paky", "Giulia", "Luca"], canv = {}, brutti = {}, tagli = {}, fasi = {}, giusti = {}, visti = {}, fino = Date.now() + 700000, T, re;
    function q(w, s) { return w.document.querySelector(s); }
    function vm(C) { return W.vmDi(C) || {}; }
    function bott(w, sel, r) { return [].slice.call(w.document.querySelectorAll(sel)).filter(function (b) { return r.test(b.textContent) && b.getClientRects().length > 0; })[0] || null; }
    function idDi(n) { return n === "Paky" ? "host" : A.mioId(n); }
    function manda(n, m) { W.reteDi(n).invia(m); }
    function spia(w) { var P0 = w.CanvasRenderingContext2D.prototype, f0 = P0.fillText; P0.fillText = function (t) { canv[String(t)] = 1; return f0.apply(this, arguments); }; }
    var P = await W.apriTel("Paky", { x: 0, pa: true, prima: function (w) { w.__imp = { formato: "fanta", scambi: true }; spia(w); } }), C = await W.apriStanza(P, "Mini Asta Fantacalcio");
    for (var i = 1; i < 3; i++) await W.apriTel(NOMI[i], { hash: "gioco=astafanta&stanza=" + C, x: 185 * i, prima: spia });
    var fL = document.getElementById("tel-Luca"); if (fL) { fL.style.width = "412px"; fL.style.height = "915px"; fL.contentWindow.dispatchEvent(new Event("resize")); }
    if (!await W.aspetta(function () { return (vm(C).giocatori || []).length === 3 && P.SG_NOMI_GIUSTI; }, 20000)) no("non sono entrati in 3");
    T = P.SG_NOMI_GIUSTI; P.__fantaMazzoProva = function (m) { W.mazzoSegni(P, m); };
    W.clicca(P, /Comincia/); if (!await W.aspetta(function () { return vm(C).fase && vm(C).fase !== "lobby"; }, 8000)) no("la partita non comincia");
    var grezzi = {}; Object.keys(T).forEach(function (k) { var b = k.split(" ").filter(function (x) { return !/^[A-Za-zÀ-ÿ]{1,3}\.$/.test(x); }).join(" "); if (b !== T[k].split(" ").filter(function (x) { return !/^\S{1,3}\.$/.test(x); }).join(" ") && ["Martin", "Gomez"].indexOf(b) < 0) { grezzi[b] = 1; } });
    var alt = Object.keys(grezzi).sort(function (a, b) { return b.length - a.length; }); alt = alt.concat(alt.map(function (s) { return s.toUpperCase(); }).filter(function (s) { return s !== "YILDIZ"; }));
    re = new RegExp("(?<![\\p{L}-])(" + alt.join("|") + ")(?![\\p{L}-])", "u");
    var gi = new RegExp("(?<!\\p{L})(" + Object.keys(T).map(function (k) { return T[k].replace(/ \S{1,3}\.$/, ""); }).join("|") + ")(?!\\p{L})", "u"), cv = P.document.createElement("canvas").getContext("2d");
    function guarda() {
      var f = vm(C).fase || "?"; fasi[f] = 1;
      NOMI.forEach(function (n) {
        var w = W.finestra(n); if (!w || !w.document.body) return; var d = w.document, tw = d.createTreeWalker(d.body, 4), t;
        while ((t = tw.nextNode())) {
          var s = t.textContent, e = t.parentElement; if (!e || /SCRIPT|STYLE/.test(e.tagName)) continue;
          var m = re.exec(s); if (m) brutti[f + " · " + e.className + " · «" + s.trim().slice(0, 50) + "»"] = 1;
          var g = gi.exec(s); if (!g || !e.getClientRects().length) continue; giusti[g[1]] = 1; (giusti["@" + f] = giusti["@" + f] || {})[g[1]] = 1;
          if (!/[ČŠŽĆÇİÉÍØÅÖŁĐ]/.test(s)) continue;
          var cs = w.getComputedStyle(e), clip = null; for (var a = e; a && a !== d.body; a = a.parentElement) { if (w.getComputedStyle(a).overflowY !== "visible") { clip = a; break; } }
          if (!clip || /auto|scroll/.test(w.getComputedStyle(clip).overflowY)) continue;
          var an = false; for (a = e; a && a !== d.body; a = a.parentElement) if (a.getAnimations && a.getAnimations().some(function (z) { return z.playState === "running"; })) an = true; if (an) continue;
          cv.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily; var mt = cv.measureText(s.trim()), rg = d.createRange(); rg.selectNodeContents(t); var rr = rg.getBoundingClientRect(), su = clip.getBoundingClientRect().top - (rr.top + mt.fontBoundingBoxAscent - mt.actualBoundingBoxAscent);
          if (su > 0.8 && rr.bottom > clip.getBoundingClientRect().top + 4) { var k = f + " · " + e.className + " · «" + s.trim().slice(0, 30) + "» " + su.toFixed(1) + "px"; tagli[k] = (tagli[k] || 0) + 1; }
        }
      });
    }
    while (Date.now() < fino && !NOMI.every(function (n) { return q(W.finestra(n), ".st-gradini"); })) {
      guarda(); var v = vm(C), a = v.asta;
      var passo = v.fase + (a ? "|" + a.nCarta + "|" + a.offerta : ""); if (passo !== fasi.__p) { fasi.__p = passo; fasi.__t = Date.now(); } if (v.fase === "asta" && Date.now() - fasi.__t > 90000) no("l'asta è ferma da 90 secondi (" + passo + ")");
      if (v.fase === "asta" && a && !visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId]) {
        visti[a.nCarta + "|" + a.offerta + "|" + a.leaderId] = 1;
        var el = v.giocatori.filter(function (g) { return (g.conta[a.ruolo] || 0) < { P: 1, D: 1, C: 2, A: 1 }[a.ruolo]; }).map(function (g) { return g.nome; });
        if (!a.leaderId) { var pr = v.giocatori.filter(function (g) { return el.indexOf(g.nome) >= 0 && g.max >= a.offerta; })[0]; if (pr) { if (pr.nome === "Paky") { var bt = bott(P, ".st-piede .btn", /Lo prendo a/); if (bt) bt.click(); } else manda(pr.nome, { t: "rilancia", n: a.nCarta, prezzo: a.offerta, vista: a.offerta, vl: "", tk: 1 }); } }
        else el.forEach(function (n) { if (idDi(n) === a.leaderId) return; if (n === "Paky") { var bp = bott(P, ".st-piede .btn", /^Passo$/); if (bp) bp.click(); } else manda(n, { t: "passa", n: a.nCarta }); });
      }
      if (v.fase === "scambi" && !fasi.__m) fasi.__m = Date.now();
      if (v.fase === "scambi" && Date.now() - fasi.__m > 3500) { var fi = bott(P, "button", /Inizia la giornata|Si gioca/); if (fi) fi.click(); var ok = bott(P, "button", /Iniziamo/); if (ok) ok.click(); }
      if (v.fase === "fine") {
        if (!fasi.__s) { var qd = q(W.finestra("Giulia"), ".st-gio-riga"); if (qd && q(W.finestra("Giulia"), ".st-bar-vel")) { fasi.__s = 1; qd.click(); await W.dorme(700); guarda(); var ch = bott(W.finestra("Giulia"), "button", /Chiudi|✕/); if (ch) ch.click(); } }
        var bv = q(P, ".st-bar-vel"); if (bv && !bv.classList.contains("on")) bv.click();
        var av = bott(P, ".st-pag-av", /Avanti|Mostra tutta/); if (av && !av.disabled) av.click();
      }
      await W.dorme(250);
    }
    guarda();
    var ko = Object.keys(brutti).slice(0, 12).map(function (k) { return "senza segni: " + k; });
    Object.keys(canv).forEach(function (t) { var m = re.exec(t); if (m) ko.push("disegnato senza segni: «" + t.slice(0, 50) + "»"); });
    Object.keys(tagli).filter(function (k) { return tagli[k] >= 3; }).slice(0, 8).forEach(function (k) { ko.push("segno tagliato in alto: " + k); });
    if (!NOMI.every(function (n) { return q(W.finestra(n), ".st-gradini"); })) ko.push("(la partita non arriva al podio)");
    // nella partita salvata i nomi del listone
    var kit = []; (vm(C).giocatori || []).forEach(function (g) { (g.kit || []).forEach(function (c) { kit.push(c.nome); }); });
    if (kit.length !== 15) ko.push("calciatori nelle rose: " + kit.length); kit.forEach(function (n) { if (/[^\x00-\x7f]/.test(n) && !T[n]) ko.push("nella partita salvata c'è il nome coi segni: " + n); });
    if (ko.length) no(ko.length + ": " + ko.slice(0, 14).join(" | "));
    return "rose: " + kit.map(function (n) { return T[n] || n; }).join(", ") + " · nomi coi segni letti per fase: " + Object.keys(giusti).filter(function (k) { return k[0] === "@"; }).map(function (k) { return k.slice(1) + " " + Object.keys(giusti[k]).length; }).join(", ") + " · disegni guardati " + Object.keys(canv).length;
  } });
  COPIONE.aggiungi("ng3", { nome: "Mini Asta, il numero sulla maglia girata: una misura sola per tutti e sempre dentro il busto", fai: async function () {
    var w = await W.apriTel("Paky", { x: 0 }); if (w.SG && w.SG.scaricaGioco) await w.SG.scaricaGioco("asta");
    var A2 = w.SGAstaArte, src = await (await fetch("/js/asta-maglie.js?" + Date.now())).text(), sag = /var SAGOMA = "([^"]+)"/.exec(src)[1], K = 5, L = 100 * K, mis = {}, ko = [], min = [99, ""];
    async function dis(s) { var im = new Image(); im.src = "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' width='500' height='500'>" + s + "</svg>"); await im.decode(); var c = document.createElement("canvas"); c.width = c.height = L; var g = c.getContext("2d"); g.drawImage(im, 0, 0, L, L); return g.getImageData(0, 0, L, L).data; }
    function lati(d, y, so) { var a = -1, z = -1; for (var x = 0; x < L; x++) if (d[(y * L + x) * 4 + 3] > so) { if (a < 0) a = x; z = x; } return a < 0 ? null : [a / K, (z + 1) / K]; }
    var b = await dis("<path d='" + sag + "' fill='#000'/>");
    for (var n = 1; n <= 99; n++) {
      var t = A2.magliaRetro("Lazio", n, "").match(/<text [^>]*>[^<]*<\/text>/g).pop(); mis[/font-size='([^']*)'/.exec(t)[1] + "|" + / y='([^']*)'/.exec(t)[1]] = 1;
      if (n > 1 && n % 11 && n % 10 !== 4) continue;   // (le cifre sono larghe uguali: bastano i doppi e quelli col 4, il più largo)
      for (var k = 0; k < 2; k++) { var d = await dis(k ? t.replace("Arial Black,Arial", "Arial").replace("font-weight='900'", "font-weight='700'") : t), m = 99; for (var y = 0; y < L; y++) { var q = lati(d, y, 60); if (!q) continue; var r = lati(b, y, 128); if (!r) { m = -1; continue; } m = Math.min(m, q[0] - r[0] - 1.3, r[1] - 1.3 - q[1]); } if (m < min[0]) min = [m, n + (k ? " (telefono)" : " (computer)")]; if (m < 1.5) ko.push(n + (k ? " telefono" : " computer") + ": margine " + m.toFixed(1)); }
    }
    if (Object.keys(mis).length !== 1) ko.push("misure diverse: " + Object.keys(mis).join(", "));
    if (ko.length) no(ko.slice(0, 10).join(" | "));
    return "una misura sola (" + Object.keys(mis)[0].split("|")[0] + "); il più vicino al bordo è il " + min[1] + " con " + min[0].toFixed(1) + " punti su 100 di margine";
  } });
})();
