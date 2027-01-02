// 🛍️ IL MENU NUOVO, LA CLASSIFICA COI TROFEI E LO SHOP (2 gen 2027; docs/shop.md, docs/home.md). Profili finti, motore del suono finto: niente audio.
// Uso: prova.js --porta <porta> --carica voci/prove.js,shop/prove.js,senza-lancio.js --prova sh1,sh2,sh3 --timeout 200
// sh1 il menu ha 5 voci nell'ordine giusto e stanno tutte nello schermo (320, 360, 412, computer); ogni voce apre la sua pagina
// sh2 Classifica: davanti i trofei; «I tuoi trofei» e «Il tuo album» si aprono, «indietro» torna alla Classifica; il menu riporta alla prima pagina
// sh3 lo Shop: monete che scendono, ospite, acquisto, niente riga nel Profilo, e con un secondo scaffale compaiono le linguette
// shf le foto (foto.js)
(function () { "use strict";
  var W = window, V = W.VOCI_AIUTI; function no(p) { throw new Error(p); }
  function q(w, s) { return w.document.querySelector(s); } function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  function voci(w) { return qa(w, ".menu-sotto button").map(function (b) { return b.textContent.replace(/[^\wàèìòù]/g, ""); }); }
  function menu(w, re) { var b = qa(w, ".menu-sotto button").filter(function (b) { return re.test(b.textContent); })[0]; if (!b) no("nel menu manca " + re); b.click(); }
  function attiva(w) { var a = q(w, ".menu-sotto .attiva"); return a ? a.textContent.replace(/[^\w]/g, "") : ""; }
  function errori() { var e = W.erroriTel(); if (e.length) no("errori: " + e.slice(0, 3).join(" / ")); }
  function finte(w) {
    var nomi = ["Chris", "Marta", "Gelso", "Nonna Pina", "Beppe", "Lalla", "Ivan", "Sofi", "Dado", "Teo", "Ines", "Ugo"];
    w.SGNube.classificaGenerale = function () { return Promise.resolve(nomi.map(function (n, i) { return { uid: "F" + i, nome: n, emoji: ["🦊", "🐼", "🦉", "🐸"][i % 4], trofei: 212 - i * 17, liv: { platino: i < 2 ? 1 : 0, diamante: Math.max(0, 6 - i), oro: 20 - i, argento: 48 - i * 3, bronzo: 90 - i * 6 }, livello: 30 - i, prestigio: 0 }; })); };
  }
  async function tel(nome, o) { var w = await W.apriTel(nome, Object.assign({ x: 0, senzaVecchiaSala: true, prima: V.motoreVoci() }, o || {})); return w; }
  async function casa(w) { if (!await W.aspetta(function () { return q(w, ".home [data-gioco]"); }, 15000)) no("la home non arriva"); }
  function dentro(w, sel, cosa) {   // niente fuori dallo schermo né scritte tagliate
    qa(w, sel).forEach(function (n) { if (!n.getClientRects().length) return; var r = n.getBoundingClientRect(); if (r.left < -1 || r.right > w.innerWidth + 1) no(cosa + ": fuori dallo schermo «" + n.textContent.slice(0, 30) + "» a " + w.innerWidth); if (!n.classList.contains("emo") && n.scrollWidth > n.clientWidth + 1 && n.clientWidth) no(cosa + ": scritta tagliata «" + n.textContent.slice(0, 30) + "» a " + w.innerWidth); });
  }
  COPIONE.aggiungi("sh1", { nome: "Il menu sotto: Giochi, Novità, Classifica, Shop, Profilo", fai: async function () {
    var w = await tel("Paky", { profilo: { coins: 6250 } }); await casa(w); var v = voci(w).join(" ");
    if (!/^Giochi Novità Classifica Shop Profilo$/.test(v)) no("il menu è «" + v + "»");
    for (var m of [[320, 568], [360, 640], [412, 915], [1366, 768]]) { W.misuraTel("Paky", m[0], m[1], 0); await W.dorme(250); dentro(w, ".menu-sotto button, .menu-sotto button span", "menu"); var b = qa(w, ".menu-sotto button")[3], ic = q(w, ".menu-sotto .emo[data-e=borsa]"); if (!ic || ic.getBoundingClientRect().width < 18 || !/url/.test(w.getComputedStyle(ic).webkitMaskImage + w.getComputedStyle(ic).maskImage + w.getComputedStyle(ic, "::before").webkitMaskImage)) no("l'icona dello Shop non si vede a " + m[0]); if (b.offsetHeight < 44) no("tasto basso"); }
    W.misuraTel("Paky", 360, 640, 0);
    for (var x of [[/Novit/, "Novit"], [/Classifica/, "Classifica"], [/Shop/, "Shop"], [/Profilo/, "Profilo"], [/Giochi/, "Giochi"]]) { menu(w, x[0]); await W.dorme(500); if (attiva(w).indexOf(x[1]) < 0) no("toccato " + x[1] + " è accesa «" + attiva(w) + "»"); if (qa(w, ".menu-sotto").length !== 1) no("menu " + qa(w, ".menu-sotto").length); }
    // dentro una partita niente menu
    w.SGCuore.schermataModo(w.SGCuore.giochi[0]); await W.dorme(400); if (q(w, ".menu-sotto")) no("il menu è nella pagina del gioco"); errori(); return v;
  } });
  COPIONE.aggiungi("sh2", { nome: "Classifica: i trofei davanti, i propri trofei e l'album dentro", fai: async function () {
    var w = await tel("Paky", { profilo: { coins: 6250 }, prima: function (w) { V.motoreVoci()(w); w.__SG_INDIETRO_PROVA = true; } }); await casa(w); finte(w); W.misuraTel("Paky", 360, 640, 0);
    function sez() { var a = q(w, ".cl-sezioni .attiva"); return a ? a.textContent : ""; }
    menu(w, /Classifica/); await W.dorme(900); if (!/Trofei/.test(sez())) no("si apre «" + sez() + "»"); if (qa(w, ".am-riga").length < 12) no("la lista non c'è");
    if (qa(w, ".cl-sezioni .am-tab").map(function (b) { return b.querySelector("span").textContent.replace(/[^\w]/g, ""); }).join(" ") !== "Trofei Allenatori Record") no("ordine delle sezioni"); dentro(w, ".cl-tass, .cl-tass b, .cl-tass small, .cl-sezioni .am-tab", "Classifica");
    q(w, ".cl-miei").click(); await W.dorme(500); if (!/Colleziona i trofei/.test(W.testo(w))) no("«I tuoi trofei» non si apre"); if (attiva(w) !== "Classifica") no("nei propri trofei è accesa «" + attiva(w) + "»");
    q(w, ".testa button[aria-label=Indietro]").click(); await W.dorme(700); if (!/Trofei/.test(sez())) no("dai propri trofei «indietro» non torna alla Classifica");
    q(w, ".cl-miei").click(); await W.dorme(400); menu(w, /Classifica/); await W.dorme(700); if (!q(w, ".cl-pagina")) no("toccando Classifica dai propri trofei non si torna alla Classifica");
    q(w, ".cl-album").click(); if (!await W.aspetta(function () { return q(w, ".cat-scaff .cat-cop"); }, 20000)) no("l'album non si apre"); if (attiva(w) !== "Classifica") no("nell'album è accesa «" + attiva(w) + "»");
    q(w, ".cat-riga .ind").click(); await W.dorme(700); if (!q(w, ".cl-pagina")) no("dall'album non si torna alla Classifica");
    q(w, ".cl-amici").click(); await W.dorme(600); if (!q(w, ".cl-pagina-amici")) no("gli amici non si aprono"); menu(w, /Classifica/); await W.dorme(500); if (!q(w, ".cl-pagina")) no("dagli amici il menu non riporta alla Classifica");
    w.SGCuore.allenatori.pagina(); await W.dorme(700); if (!/Allenatori/.test(sez())) no("la riga dell'allenatore apre «" + sez() + "»"); menu(w, /Classifica/); errori();
    // l'ospite
    var O = await tel("Ospite", { x: 430, profilo: false }); if (!await W.aspetta(function () { return q(O, ".bp-come .bp-ing-nome"); }, 9000)) no("niente «Come ti chiami?»"); W.clicca(O, /Gioca/, ".bp-gioca"); await casa(O); menu(O, /Classifica/); await W.dorme(700);
    if (!q(O, ".cl-miei") || !/serve il profilo/.test(W.testo(O))) no("l'ospite: «" + W.testo(O).slice(0, 140) + "»"); q(O, ".cl-miei").click(); await W.dorme(400); if (!/Ti serve il profilo/.test(W.testo(O))) no("i trofei dell'ospite"); errori();
    return "trofei, allenatori, record; trofei propri, album e amici dentro, anche da ospite";
  } });
  COPIONE.aggiungi("sh3", { nome: "Lo Shop: monete, ospite, acquisto, e il posto per il secondo scaffale", fai: async function () {
    var w = await tel("Paky", { profilo: { coins: 6250 } }); await casa(w); W.misuraTel("Paky", 360, 640, 0); menu(w, /Profilo/); await W.dorme(500); if (/Voci d'ingresso/.test(W.testo(w))) no("nel Profilo ci sono ancora le voci");
    menu(w, /Shop/); await W.dorme(500); if (!/6\.250/.test(q(w, ".sh-soldi").textContent)) no("monete " + q(w, ".sh-soldi").textContent); if (qa(w, ".vo-c").length !== 15 || !q(w, ".vo-registra")) no("mancano le voci"); if (q(w, ".cl-sezioni") || !/Voci d'ingresso/.test(q(w, ".sh-titolo").textContent)) no("titolo dello scaffale"); if (q(w, ".sh-ospite") || q(w, ".vo-soldi")) no("doppione"); dentro(w, ".testa *, .vo-c b, .vo-c small, .vo-p", "Shop");
    V.carta(w, "Il capo").querySelector(".vo-p").click(); await W.dorme(900); var bc = V.tasto(w, /Compra per/); if (!bc) no("niente «Compra per»"); bc.click(); await W.dorme(600); if (!/5\.750/.test(q(w, ".sh-soldi").textContent)) no("le monete in alto non scendono: " + q(w, ".sh-soldi").textContent); if (!q(w, ".sh-pagina")) no("la pagina si è rifatta");
    // un secondo scaffale: una riga sola, e compaiono le linguette
    w.SGCuore.scaffaliShop.push({ id: "prova", nome: "Sfondo del nome", sotto: "Prova", disegna: function (c, S) { c.appendChild(w.SGCuore.el("p", { class: "x-prova", text: "qui" })); S.soldi(); } }); menu(w, /Giochi/); await W.dorme(300); menu(w, /Shop/); await W.dorme(400);
    var t = qa(w, ".cl-sezioni .am-tab"); if (t.length !== 2 || q(w, ".sh-titolo")) no("linguette " + t.length); dentro(w, ".cl-sezioni .am-tab, .cl-sezioni .am-tab span", "linguette"); t[1].click(); if (!q(w, ".x-prova") || q(w, ".vo-c")) no("il secondo scaffale non si apre"); t[0].click(); if (qa(w, ".vo-c").length !== 15) no("il primo non torna"); errori();
    var O = await tel("Ospite", { x: 430, profilo: false }); if (!await W.aspetta(function () { return q(O, ".bp-come .bp-ing-nome"); }, 9000)) no("niente ingresso"); W.clicca(O, /Gioca/, ".bp-gioca"); await casa(O); menu(O, /Shop/); await W.dorme(400);
    if (!/Da ospite usi le cose gratis/.test(W.testo(O)) || qa(O, ".btn-primario").filter(function (b) { return b.getClientRects().length; }).length !== 1) no("all'ospite non si dice cosa può fare"); q(O, ".sh-ospite .btn").click(); await W.dorme(500); if (q(O, ".sh-pagina")) no("«Salva il profilo» non si apre"); q(O, ".testa button").click(); await W.dorme(500); if (!q(O, ".sh-pagina")) no("da «Salva il profilo» non si torna allo Shop"); errori();
    return "6.250 → 5.750, due scaffali con le linguette, ospite avvisato";
  } });
  COPIONE.aggiungi("shf", { nome: "Le foto di menu, Classifica e Shop", fai: async function () {
    for (var m of (W.__pfOpz.misure || [[360, 640, "piccolo"], [412, 915, "alto"], [1366, 768, "computer"]])) {
      var w = await tel("Paky", { profilo: { coins: 6250, level: 9 } }); await casa(w); finte(w); w.SGNube.progressione = function () { return { level: 9, xp: 120, coins: 6250, prestige: 0, xpTot: 5000, xpGiorno: "" }; }; W.misuraTel("Paky", m[0], m[1], 0); w.SGCuore.schermataHome(); await W.dorme(2500); await W.scatta("Paky", m[2] + "-1-menu");
      menu(w, /Classifica/); await W.dorme(1500); await W.scatta("Paky", m[2] + "-2-classifica"); q(w, ".cl-miei").click(); await W.dorme(700); await W.scatta("Paky", m[2] + "-3-i-tuoi-trofei");
      menu(w, /Shop/); await W.dorme(900); await W.scatta("Paky", m[2] + "-4-shop");
      menu(w, /Profilo/); await W.dorme(700); await W.scatta("Paky", m[2] + "-5-profilo");
      var N = "Ospite" + m[2], O = await tel(N, { x: 0, profilo: false }); W.misuraTel(N, m[0], m[1], 0); document.getElementById("tel-" + N).style.zIndex = 50; if (!await W.aspetta(function () { return q(O, ".bp-come .bp-ing-nome"); }, 9000)) no("niente ingresso"); W.clicca(O, /Gioca/, ".bp-gioca"); await casa(O);
      menu(O, /Classifica/); await W.dorme(800); await W.scatta(N, m[2] + "-6-classifica-ospite"); menu(O, /Shop/); await W.dorme(800); await W.scatta(N, m[2] + "-7-shop-ospite");
      document.getElementById("tel-" + N).remove(); document.getElementById("tel-Paky").remove();
    }
    errori(); return "fatte";
  } });
})();
