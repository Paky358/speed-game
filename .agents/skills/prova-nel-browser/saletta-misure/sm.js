// 📏 MISURE DELLA SALETTA COMUNE (17 dic 2026): la saletta in N giocatori coi nomi lunghi, a varie misure, e chi arriva tardi.
// W.__pfOpz = { nome, gioco: "Parole in Codice", id: "ordine", n: 10, misure: { "Paky": [360,640], ... "*": [...] }, foto: [nomi],
//   tardi: true (la partita comincia, poi arriva l'ultimo: foto subito), giri: [[L,A],...] (le foto a più misure, stessi telefoni) }
(function () {
  "use strict";
  var W = window;
  function no(p) { throw new Error("NO: " + p); }
  if (!W.scatta) W.scatta = async function () {};
  W.misuraTel = function (nome, L, Al, x) {
    var f = document.getElementById("tel-" + nome); if (!f) return;
    f.style.transform = "none"; f.style.width = L + "px"; f.style.height = Al + "px"; f.style.left = (x || 0) + "px"; f.style.top = "0px";
    try { var w = f.contentWindow; void w.document.documentElement.offsetHeight; w.dispatchEvent(new w.Event("resize")); } catch (e) {}
  };
  var NOMI = ["Pierfrancesco", "Mariagiovanna", "Massimiliano", "Gianbattista", "Annamaria", "Bartolomeo", "Cristoforo", "Bernadette", "Ludovica", "Maddalena", "Gianluigi", "Michelangelo"];
  function vis(e) { if (!e || !e.getClientRects().length) return false; var r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; var w = e.ownerDocument.defaultView, cs = w.getComputedStyle(e); return cs.visibility !== "hidden" && +cs.opacity > 0.05; }
  // i guai della saletta: centro che scorre, «Sei dentro» sotto i tasti o fuori, nomi tagliati, pillole sopra la barra
  function guai(w) {
    var d = w.document, pb = [], H = w.innerHeight;
    try {
      var sc = d.querySelector(".saletta-schermo");
      if (sc) {
        var c = sc.querySelector(".contenuto"), piede = sc.querySelector(".piede");
        if (c && c.scrollHeight > c.clientHeight + 1) pb.push("CENTRO SCORRE " + c.scrollHeight + "/" + c.clientHeight);
        var box = sc.querySelector(".sl-attesa");
        if (box && vis(box)) {
          var rb = box.getBoundingClientRect(), rc = c.getBoundingClientRect();
          if (rb.bottom > rc.bottom + 1 || rb.top < rc.top - 1) pb.push("SEI DENTRO NASCOSTO (" + Math.round(rb.top) + "-" + Math.round(rb.bottom) + " centro fino a " + Math.round(rc.bottom) + ")");
        }
        if (piede && piede.getBoundingClientRect().bottom > H + 1) pb.push("TASTI FUORI");
        [].forEach.call(sc.querySelectorAll(".sl-targhe .sl-nome"), function (t) { if (t.classList.contains("esce")) return; if (t.scrollWidth > t.clientWidth + 1 || t.scrollHeight > t.clientHeight + 1) pb.push("NOME TAGLIATO «" + t.textContent.trim() + "» " + t.clientWidth + "/" + t.scrollWidth + " h" + t.clientHeight + "/" + t.scrollHeight); var st = w.getComputedStyle(t).fontSize; if (parseFloat(st) < 8.9) pb.push("NOME PICCOLO «" + t.textContent.trim() + "» " + st); });
      }
      // tutto il resto della schermata: scritte tagliate e fuori
      var sch = d.querySelector(".schermata") || d.body;
      sch.querySelectorAll("*").forEach(function (e) {
        if (!vis(e) || e.childElementCount || !e.textContent.trim() || e.closest(".sl-targhe") || /(^| )emo( |$)/.test(e.className)) return;
        var r = e.getBoundingClientRect(), cs = w.getComputedStyle(e), nm = String(e.className || e.tagName).split(" ")[0];
        if (r.right > w.innerWidth + 1 || r.left < -1 || r.bottom > H + 1 || r.top < -1) pb.push("FUORI " + nm + "«" + e.textContent.trim().slice(0, 22) + "»");
        else if (e.scrollWidth > e.clientWidth + 2 && /hidden|clip|ellipsis/.test(cs.overflow + cs.overflowX + cs.textOverflow)) pb.push("TAGLIATO " + nm + "«" + e.textContent.trim().slice(0, 22) + "»");
      });
      // le pillole («🎉 Sei dentro!»): non sopra la barra in alto né sopra i tasti in basso
      [].forEach.call(d.querySelectorAll(".sg-pillola"), function (p) {
        if (!vis(p)) return; var rp = p.getBoundingClientRect();
        [].forEach.call(sch.querySelectorAll("button, [role=button]"), function (b) {
          if (!vis(b) || b.closest(".sg-pillole")) return; var r = b.getBoundingClientRect();
          if (rp.left < r.right - 1 && r.left < rp.right - 1 && rp.top < r.bottom - 1 && r.top < rp.bottom - 1) pb.push("PILLOLA SOPRA «" + (b.textContent.trim() || b.getAttribute("aria-label") || "tasto").slice(0, 18) + "»");
        });
        pb.push("pillola a " + Math.round(rp.top) + "-" + Math.round(rp.bottom) + " «" + p.textContent.trim().slice(0, 30) + "»");
      });
    } catch (e) { pb.push("(controllo: " + e.message + ")"); }
    return pb.filter(function (x, i, l) { return l.indexOf(x) === i; }).slice(0, 14);
  }
  W.__smGuai = guai;

  COPIONE.aggiungi("smis", { nome: "Misure della saletta comune: N giocatori coi nomi lunghi", fai: async function () {
    var o = W.__pfOpz || {}, run = o.nome || "s", n = o.n || 6, HOST = o.host || "Paky";
    var amici = NOMI.slice(0, n - 1), misure = o.misure || { "*": [360, 640] };
    var fotoDi = o.foto || [HOST, amici[amici.length - 1]];
    W.__pfLog = [];
    var xFoto = 0, posX = {}, nf = 0;
    function metti(nome, m) { m = m || misure[nome] || misure["*"]; if (!m) return; if (posX[nome] == null) { posX[nome] = xFoto; xFoto += Math.max(m[0], 412) + 16; } W.misuraTel(nome, m[0], m[1], posX[nome]); }
    function senzaAnime(w) { var d = w.document; if (!d.getElementById("senza-entrata")) { var st = d.createElement("style"); st.id = "senza-entrata"; st.textContent = ".schermata{ animation:none !important; } .sl-av, .sl-nome{ transition:none !important; }"; d.head.appendChild(st); } }
    async function foto(nome, cosa) {
      var w = W.finestra(nome); if (!w) return;
      var file = run + "-" + String(++nf).padStart(2, "0") + "-" + nome + "-" + cosa;
      var g = guai(w);
      W.__pfLog.push({ file: file, nome: nome, misura: w.innerWidth + "x" + w.innerHeight, guai: g });
      console.log("[pf] " + file + " " + w.innerWidth + "x" + w.innerHeight + " · " + (g.join(" | ") || "tutto a posto"));
      await W.scatta(nome, file);
    }
    var wP = await W.apriTel(HOST, { x: 0, po: true }); metti(HOST);
    var C = await W.apriStanza(wP, o.gioco || "Parole in Codice");
    var entrano = o.tardi ? amici.slice(0, -1) : amici;
    for (var i = 0; i < entrano.length; i++) {
      var w = await W.apriTel(entrano[i], { hash: "gioco=" + (o.id || "ordine") + "&stanza=" + C, x: 3000 }); metti(entrano[i]);
      var quanti = i + 2;
      if (!await W.aspetta(function () { var s = W.statoStanza(C); return s && s.vm && (s.vm.players || s.vm.giocatori || []).length >= quanti || wP.document.querySelectorAll(".sl-targhe .sl-nome:not(.esce)").length >= quanti; }, 10000)) console.log("[pf] " + entrano[i] + " forse non è entrato");
    }
    await W.dorme(1800);
    if (!o.tardi) {
      var giri = o.giri || [null];
      for (var gi = 0; gi < giri.length; gi++) {
        for (var j = 0; j < fotoDi.length; j++) { var ww = W.finestra(fotoDi[j]); if (!ww) continue; senzaAnime(ww); metti(fotoDi[j], giri[gi]); }
        await W.dorme(900);
        for (var k = 0; k < fotoDi.length; k++) await foto(fotoDi[k], giri[gi] ? giri[gi].join("x") : "saletta");
      }
      return "saletta in " + n + ": " + nf + " foto";
    }
    // chi arriva tardi: la partita comincia, poi entra l'ultimo
    if (!await W.aspetta(function () { return W.clicca(wP, /Comincia|Si parte|Parti/); }, 8000)) no("niente «Comincia»");
    await W.dorme(o.attesa || 6000);
    var ult = amici[amici.length - 1];
    var wT = await W.apriTel(ult, { hash: "gioco=" + (o.id || "ordine") + "&stanza=" + C, x: 3000 }); metti(ult); senzaAnime(wT);
    var pil = await W.aspetta(function () { return [].find.call(wT.document.querySelectorAll(".sg-pillola"), function (p) { return /Sei dentro/.test(p.textContent); }); }, 15000);
    if (!pil) console.log("[pf] niente pillola «Sei dentro» per " + ult);
    await W.dorme(300);
    await foto(ult, "tardi");
    await foto(HOST, "host");
    return "tardi: " + nf + " foto";
  } });
})();
