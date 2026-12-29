// 📣 I NOSTRI SOCIAL nella testata della prima schermata (28 dic 2026): caricare prima numeri/prove.js.
// so1: le foto e le misure a 320, 360, 412 e sul computer, app installata e no (W.__pfOpz = { tag: "prima" } = solo foto, senza controlli).
// so3: l'ospite che ha già giocato, dal browser.
// so2: i tocchi contati, i collegamenti giusti, le Speed Coins restano nel Profilo, la ruota del giorno si apre, la pagina Numeri.
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, no = A.no, IO = { nome: "IL PAPPONE", uid: "finto-pappone", coins: 12500, level: 7 };
  if (!W.misuraTel) W.misuraTel = function (nome, L, Al, x) { var f = document.getElementById("tel-" + nome); if (!f) return; f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px"; try { f.contentWindow.dispatchEvent(new f.contentWindow.Event("resize")); } catch (e) {} };
  if (!W.scatta) W.scatta = async function () {};
  function daApp(ww) { var mm = ww.matchMedia.bind(ww); ww.matchMedia = function (q) { return /standalone/.test(q) ? { matches: true, media: q, addListener: function () {}, addEventListener: function () {} } : mm(q); }; }
  async function home(nome, app, L, Al, prof) {
    var w = await W.apriTel(nome, { x: 0, profilo: prof || IO, prima: app ? daApp : null });
    if (!await W.aspetta(function () { return w.document.querySelector(".home .home-titolo"); }, 15000)) no(nome + ": la home non arriva");
    W.misuraTel(nome, L, Al, 0); await W.dorme(500);
    w.SGCuore.schermataHome ? w.SGCuore.schermataHome() : w.SG.home && w.SG.home(); await W.dorme(900); w.scrollTo(0, 0); await W.dorme(200);
    return w;
  }
  var INDIRIZZI = { ig: "https://www.instagram.com/revelhouse.it/", tk: "https://www.tiktok.com/@revelhouse.it", yt: "https://www.youtube.com/@revelhouse_it" };

  COPIONE.aggiungi("so1", { nome: "I segni dei social nella testata: misure e foto", fai: async function () {
    var tag = (W.__pfOpz || {}).tag || "dopo", righe = [], male = [];
    var B = (W.__pfOpz || {}).basso;   // (basso = la prova con «Installa l'app» fisso sopra il menu, solo per le foto)
    var giri = B ? [[320, 640, 0], [360, 740, 0], [412, 915, 0]] : [[320, 640, 0], [360, 740, 0], [412, 915, 0], [600, 900, 0], [1366, 768, 0], [320, 640, 1], [360, 740, 1], [412, 915, 1], [1366, 768, 1]];
    if (B) tag = "basso";
    for (var i = 0; i < giri.length; i++) {
      var L = giri[i][0], Al = giri[i][1], app = giri[i][2], nome = "So" + L + (app ? "a" : "b"), w = await home(nome, app, L, Al), d = w.document;
      if (B) { var st = d.createElement("style"); st.textContent = ".oro.home.home-menu-sotto .ms-installa{ position:fixed; z-index:39; left:12px; right:12px; bottom:78px; min-height:38px; background:#3a1230; }"; d.head.appendChild(st); await W.dorme(200); }
      await W.scatta(nome, "home-" + tag + "-" + L + (app ? "-app" : "-browser"));
      var h = d.querySelector(".home-titolo"), hero = d.querySelector(".home-hero"), so = [].slice.call(d.querySelectorAll(".ms-social a")), ins = d.querySelector(".ms-installa"), r = h.getBoundingClientRect();
      var p = [], attesi = 3, tes = d.querySelector(".griglia-giochi .tessera");
      if (tag === "dopo") {
        if (so.length !== attesi) p.push("segni " + so.length + " invece di " + attesi);
        if (!!ins === !!app) p.push("tasto Installa sbagliato");
        if (d.querySelector(".ms-monete")) p.push("c'è ancora la pillola");
        so.forEach(function (a) { var b = a.getBoundingClientRect(); if (b.width < 42 || b.height < 44) p.push("area " + b.width + "x" + b.height); if (b.left < r.right - 1) p.push("tocca il titolo"); if (b.right > w.innerWidth) p.push("esce dallo schermo"); if (w.getComputedStyle(a).color !== "rgb(255, 92, 138)") p.push("colore " + w.getComputedStyle(a).color); });
        if (ins && so.length) { var bi = ins.getBoundingClientRect(), bs = so[2].getBoundingClientRect(), sotto1 = bi.top >= bs.bottom, accanto = bi.left >= bs.right; if (!sotto1 && !accanto) p.push("i segni toccano Installa"); if (sotto1 !== (L < 520)) p.push("Installa " + (sotto1 ? "sotto" : "accanto")); }
      }
      if (r.height > parseFloat(w.getComputedStyle(h).fontSize) * 2) p.push("titolo su due righe");
      if (d.scrollingElement.scrollWidth > w.innerWidth + 1 || hero.scrollWidth > hero.clientWidth + 11) p.push("scorre di lato");
      righe.push(L + (app ? " app" : " browser") + ": " + so.length + " segni, titolo " + w.getComputedStyle(h).fontSize + ", testata alta " + Math.round(hero.getBoundingClientRect().height) + ", prime tessere a " + Math.round(tes.getBoundingClientRect().top) + (p.length ? " ✗ " + p.join(", ") : ""));
      if (p.length) male.push(righe[righe.length - 1]);
      var fr = document.getElementById("tel-" + nome); if (fr) fr.remove();
    }
    if (male.length && tag === "dopo") no(male.join(" · "));
    return righe.join(" · ");
  } });

  // so3: il caso più affollato: l'ospite dal browser che ha già giocato (segni, «Installa l'app» e «Salva il tuo profilo» insieme)
  COPIONE.aggiungi("so3", { nome: "Ospite che ha già giocato, dal browser: testata, Installa e Salva il profilo", fai: async function () {
    var mis = [[320, 640], [360, 740], [412, 915]], righe = [], male = [];
    for (var i = 0; i < mis.length; i++) {
      var nome = "Osp" + mis[i][0], w = await W.apriTel(nome, { x: 0, profilo: false }), d = w.document;
      await W.aspetta(function () { return d.querySelector(".bp-gioca"); }, 10000); W.clicca(w, /Gioca/, ".bp-gioca"); await W.aspetta(function () { return d.querySelector(".home .home-titolo"); }, 10000);
      W.misuraTel(nome, mis[i][0], mis[i][1], 0); w.SGCuore.totaliGiocato = function () { return { p: 3 }; }; w.SGCuore.schermataHome(); await W.dorme(900); w.scrollTo(0, 0); await W.dorme(200);
      var av = d.querySelector(".osp-avviso"), ins = d.querySelector(".ms-installa"), t = d.querySelector(".griglia-giochi .tessera"); if (!av || !ins || d.querySelectorAll(".ms-social a").length !== 3) no(nome + ": manca qualcosa (avviso " + !!av + ", installa " + !!ins + ")");
      if (av.getBoundingClientRect().top < ins.getBoundingClientRect().bottom) male.push(nome + " si toccano"); if (d.scrollingElement.scrollWidth > w.innerWidth + 1) male.push(nome + " scorre di lato");
      righe.push(mis[i][0] + ": prime tessere a " + Math.round(t.getBoundingClientRect().top)); await W.scatta(nome, "ospite-" + mis[i][0]); var fr = document.getElementById("tel-" + nome); if (fr) fr.remove();
    }
    if (male.length) no(male.join(" · ")); return righe.join(" · ");
  } });

  COPIONE.aggiungi("so2", { nome: "I segni dei social: collegamenti, tocchi contati, monete nel Profilo, pagina Numeri", fai: async function () {
    W.__NU.invii = []; W.__NU.giu = false; W.__NU.finti = null;
    var w = await home("Soc", 1, 412, 915, { nome: "Soc", uid: "finto-soc", coins: 12500 }), d = w.document, err = [], aperti = 0;
    w.addEventListener("error", function (e) { err.push(String(e.message)); }); w.addEventListener("unhandledrejection", function (e) { err.push("promessa " + String(e.reason && e.reason.message || e.reason)); });
    w.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".ms-social")) { if (!e.defaultPrevented) aperti++; e.preventDefault(); } });   // (niente siti veri durante la prova)
    Object.keys(INDIRIZZI).forEach(function (k) {
      var a = d.querySelector('.ms-social a[data-social="' + k + '"]'); if (!a) no("manca " + k);
      if (a.href !== INDIRIZZI[k] || a.target !== "_blank" || !/noopener/.test(a.rel) || !/^Revel House su /.test(a.getAttribute("aria-label"))) no("collegamento " + a.outerHTML.slice(0, 200));
    });
    [["ig", 1], ["tk", 2], ["yt", 1]].forEach(function (x) { for (var i = 0; i < x[1]; i++) d.querySelector('.ms-social a[data-social="' + x[0] + '"]').click(); });
    if (aperti !== 4) no("tocchi arrivati al collegamento: " + aperti);
    if (!d.querySelector(".home .home-titolo")) no("la home sotto è cambiata");
    w.SGNumeri.manda(); await W.dorme(900);
    var t = {}; W.__NU.invii.filter(function (x) { return x.tel === "Soc"; }).forEach(function (x) { Object.keys(x.lotto).forEach(function (g) { Object.keys(x.lotto[g]).forEach(function (c) { t[c] = (t[c] || 0) + x.lotto[g][c]; }); }); });
    if (t["m.so_ig"] !== 1 || t["m.so_tk"] !== 2 || t["m.so_yt"] !== 1) no("tocchi contati: " + JSON.stringify(t));
    // le monete: restano nel Profilo, e quando cambiano (ruota, premi) la home non si rompe
    w.SGCuore.schermataAccesso(w.SG.home || function () {}); await W.dorme(900);
    var prof = d.body.textContent; if (!/Speed Coins/.test(prof)) no("nel Profilo non ci sono più le Speed Coins («" + prof.slice(0, 200) + "»)");
    var ruota = "ruota non provata"; if (w.SGNube.ruota) { w.SG.ruotaDelGiorno(function () {}); await W.dorme(700); ruota = d.querySelector(".rg-disco") ? "ruota aperta" : "RUOTA NON APERTA"; if (/NON/.test(ruota)) no(ruota); }
    if (w.SGCuore.premiaPartita) try { w.SGCuore.premiaPartita(); } catch (e) { ruota += " (premiaPartita senza partita: " + e.message + ")"; }
    if (err.length) no("errori: " + err.join(" | "));
    // la pagina Numeri di IL PAPPONE: la sezione nuova coi conti
    var P = await W.apriTel("PadSoc", { x: 0, profilo: { nome: "IL PAPPONE", uid: "finto-pappone" } }); await W.aspetta(function () { return P.document.querySelector(".home"); }, 10000);
    var g = P.SGNumeri.giorno(); W.__NU.finti = [{ id: g, dati: { n: 5, a: 20, m: { so_ig: 3, so_tk: 1200, so_yt: 0 }, g: {}, f: { diretto: 5 } } }];
    P.SGCuore.schermataNumeri(function () {}); await W.aspetta(function () { return P.document.querySelector('details.nu-box[data-id="social"]'); }, 10000);
    var s = P.document.querySelector('details.nu-box[data-id="social"]'); if (!s) no("manca la sezione «I nostri social»"); s.open = true; await W.dorme(300);
    if (!/1\.203 tocchi/.test(s.textContent) || !/Instagram3/.test(s.textContent) || !/TikTok1\.200/.test(s.textContent) || !/YouTube0/.test(s.textContent)) no("sezione social: " + s.textContent);
    W.misuraTel("PadSoc", 360, 740, 0); await W.dorme(400); s.scrollIntoView({ block: "center" }); await W.dorme(300); await W.scatta("PadSoc", "numeri-social-360"); W.__NU.finti = null;
    return JSON.stringify(t) + " · " + ruota;
  } });
})();
