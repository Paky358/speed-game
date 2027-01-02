// 🔒 PROVE: I DATI DEGLI ALTRI SOLO COME TESTO (22 dic 2026). Profili, schede pubbliche e amici FINTI (BR.pubblici, BR.amicizie).
// Uso: prova.js --carica sicurezza/prove.js --prova sx1,sx2,sx3
// sx1: schede pubbliche finte con un pezzo di codice INNOCUO nel nome e nell'emoji (se si eseguisse conterebbe in window.__xss):
//      classifica dei trofei, pagina del giocatore (anche coi numeri sbagliati), richiesta di amicizia, Allenatori, record della
//      Mini Asta. Il nome si vede come testo, l'emoji sbagliata come 🙂, nessun pezzo di codice diventa vero, mai __xss; le schede
//      normali (gettone, emoji, nomi con accenti e simboli) come prima.
// sx2: la saletta: entra un amico col codice nel nome e nel gettone: il nome come testo, il gettone di riserva, mai __xss.
// sx3: chi ha il profilo legge la scheda del proprietario per uid, non più cercandola per nome (una scheda finta col nome
//      «IL PAPPONE» non conta).
(function () {
  "use strict";
  var W = window, A = COPIONE.aiuti, T = A.T, no = A.no;
  var SPIA = "top.__xss=(top.__xss||0)+1";
  var NOME_X = "Zio<img src=x onerror=\"" + SPIA + "\">", NOME_B = "<b>Bello</b>", EMO_X = "<img src=x onerror=\"" + SPIA + "\">", EMO_B = "<b>x</b>", EMO_M = "🦊<i>";
  function errori(w) { return (w.__err || []).filter(function (e) { return !/ResizeObserver/.test(e); }); }
  function q(w, s) { return w.document.querySelector(s); }
  function qa(w, s) { return [].slice.call(w.document.querySelectorAll(s)); }
  // il codice è diventato vero? (un'immagine o un grassetto nati da un nome)
  function vero(w) {
    var r = [];
    if (W.__xss) r.push("eseguito " + W.__xss + " volte");
    if (qa(w, "img[src='x']").length) r.push(qa(w, "img[src='x']").length + " img nate dal nome");
    qa(w, "#app b, #app i").forEach(function (b) { if (/^(Bello|x)$/.test(b.textContent) && !b.closest(".al-stemma")) r.push("<" + b.tagName.toLowerCase() + "> nato dal nome: " + b.textContent); });
    return r;
  }
  function fanta(w) { return w.SGCuore.giochi.filter(function (y) { return y.id === "astafanta"; })[0]; }
  function kitDi(P, quale, fvs) {   // 5 calciatori veri (P, D, C, C, A) della fascia «quale» (come preferiti/asta-albo.js)
    var L = P.SG_FANTA_CALCIATORI, ruoli = ["P", "D", "C", "C", "A"], usati = {};
    return ruoli.map(function (r, i) {
      var l = (L[r] || {})[quale] || [], s = l.filter(function (y) { return !usati[y]; })[0]; usati[s] = 1;
      var m = /^(.*) \((.*)\)$/.exec(s); return [m[1], m[2], r, fvs[i], ""].join("|");
    });
  }
  function rec(P, w, quale, fvs, n, t) {
    var p = fvs.reduce(function (a, b) { return a + b; }, 0), r = { p: p, q: 0, n: n, t: t, w: w, k: kitDi(P, quale, fvs) }, qq = 0;
    r.k.forEach(function (s) { var a = s.split("|"), v = +((P.SG_FANTA_QUOTAZIONI || {}).valori || {})[a[0] + " (" + a[1] + ")"]; qq += v > 0 ? v : 1; });
    r.q = qq; r.ts = t; return r;
  }
  async function aspettaCarica(w, sel, ms) { await W.aspetta(function () { return q(w, sel); }, ms || 10000); await W.dorme(500); }

  COPIONE.aggiungi("sx1", { nome: "Il codice nel nome e nell'emoji: classifica, giocatore, amicizia, Allenatori, record — solo testo", fai: async function () {
    W.__xss = 0; var BR = W.BR; BR.pubblici = {}; BR.amicizie = [];
    var P = await W.apriTel("Paky", { x: 0, profilo: { amici: ["finto-x1", "finto-x2", "finto-ok"] } }), note = [];
    if (!await W.aspetta(function () { return q(P, ".home") && P.SGCuore && P.SGCuore.allenatori; }, 12000)) no("la home non arriva");
    var AL = P.SGCuore.allenatori, M = AL._.numMese(AL._.meseDi(Date.now())), G = P.SGGettone;
    var okG = G && G.COLORI ? { g: 1, e: "🦊", c: [G.COLORI[0].k, G.COLORI[6].k] } : null;
    var S = {
      "finto-x1": { uid: "finto-x1", nome: NOME_X, emoji: EMO_X, omino: null, trofei: 5, liv: { bronzo: "<img src=x onerror=\"" + SPIA + "\">", oro: 2 }, giochi: { astafanta: "<b>x</b>", quiz: 1 } },
      "finto-x2": { uid: "finto-x2", nome: NOME_B, emoji: EMO_B, omino: null, trofei: 4 },
      "finto-x3": { uid: "finto-x3", nome: "Mezzo", emoji: EMO_M, omino: null, trofei: 3 },
      "finto-ok": { uid: "finto-ok", nome: "Gigì & Totò ⚽", emoji: "🐯", omino: null, gettone: okG, trofei: 6 }
    };
    S["finto-x1"].al_astafanta = M * 100000 + 900; S["finto-x1"].alx_astafanta = { m: M, n: 30 };
    S["finto-x2"].al_astafanta = M * 100000 + 800; S["finto-x2"].alx_astafanta = { m: M, n: 28 };
    S["finto-ok"].al_astafanta = M * 100000 + 700; S["finto-ok"].alx_astafanta = { m: M, n: 25 };
    Object.keys(S).forEach(function (k) { BR.pubblici[k] = S[k]; });
    // 1) la classifica dei trofei (Tutti)
    P.SGNube.classificaGenerale = function () { return Promise.resolve(Object.keys(S).map(function (k) { return JSON.parse(JSON.stringify(S[k])); })); };
    BR.amicizie.push({ da: "finto-x4", a: "finto-Paky", nome: "Paky", daNome: NOME_X, daEmoji: EMO_X, daOmino: null, t: Date.now() });
    P.SGCuore.schermataAmici("generale"); await aspettaCarica(P, ".am-riga .am-fac", 10000);
    var righe = qa(P, ".am-riga");
    var rx = righe.filter(function (r) { return /Zio<img/.test(r.textContent); })[0], rb = righe.filter(function (r) { return r.textContent.indexOf(NOME_B) >= 0; })[0];
    var rm = righe.filter(function (r) { return /Mezzo/.test(r.textContent); })[0], ro = righe.filter(function (r) { return /Gigì & Totò ⚽/.test(r.textContent); })[0];
    if (!rx || !rb || !rm || !ro) no("classifica: non vedo i nomi come testo («" + T(P).slice(0, 300) + "»)");
    [["Zio", rx], ["<b>", rb], ["Mezzo", rm]].forEach(function (c) { var e = c[1].querySelector(".am-emo"); if (!e || e.textContent !== "🙂") no("classifica: l'emoji di " + c[0] + " è «" + (e ? e.innerHTML : "—") + "» (voluto 🙂)"); });
    var eo = ro.querySelector(".am-fac svg") || ro.querySelector(".am-emo");   // (la classifica finta non passa dal gettone: la sua emoji vera)
    if (!eo || (eo.tagName !== "svg" && eo.textContent !== "🐯")) no("classifica: Gigì non ha più la sua faccina (" + ro.querySelector(".am-fac").innerHTML.slice(0, 80) + ")");
    var v = vero(P); if (v.length) no("classifica: " + v.join(" · "));
    note.push("classifica " + righe.length + " righe");
    // 2) la pagina del giocatore (coi numeri sbagliati)
    rx.click(); await aspettaCarica(P, ".am-fac-grande", 5000);
    var gr = q(P, ".am-fac-grande .am-emo");
    if (!gr || gr.textContent !== "🙂") no("giocatore: l'emoji grande è «" + (gr ? gr.innerHTML : "—") + "»");
    var sm = qa(P, ".sm-num b").map(function (b) { return b.textContent; }).join(",");
    if (!/^0,0,2,0,0$/.test(sm)) no("giocatore: i numeri dei livelli sono «" + sm + "» (voluto 0,0,2,0,0)");
    var sub = qa(P, ".sg-sub").map(function (b) { return b.textContent; });
    if (sub.some(function (t) { return /NaN|<|undefined/.test(t); })) no("giocatore: " + sub.filter(function (t) { return /NaN|<|undefined/.test(t); }).join(" | "));
    v = vero(P); if (v.length) no("giocatore: " + v.join(" · "));
    note.push("giocatore ok (" + sub.length + " giochi)");
    // 3) la richiesta di amicizia
    P.SGCuore.schermataAmici("richieste"); await W.aspetta(function () { return qa(P, ".am-riga").some(function (r) { return /vuole essere tuo amico/.test(r.textContent); }); }, 8000); await W.dorme(400);
    var rq = qa(P, ".am-riga").filter(function (r) { return /vuole essere tuo amico/.test(r.textContent); })[0];
    if (!rq) no("amicizia: la richiesta non si vede («" + T(P).slice(0, 300) + "»)");
    if (!/Zio<img/.test(rq.textContent)) no("amicizia: il nome non si vede come testo: «" + rq.textContent + "»");
    var re = rq.querySelector(".am-emo"); if (!re || re.textContent !== "🙂") no("amicizia: l'emoji è «" + (re ? re.innerHTML : "—") + "»");
    v = vero(P); if (v.length) no("amicizia: " + v.join(" · "));
    note.push("amicizia ok");
    // 4) gli Allenatori
    P.SGCuore.schermataClassifica("allenatori"); await aspettaCarica(P, ".al-riga", 10000);
    var ar = qa(P, ".al-riga"), ax = ar.filter(function (r) { return /Zio<img/.test(r.textContent); })[0], ab = ar.filter(function (r) { return r.textContent.indexOf(NOME_B) >= 0; })[0], ao = ar.filter(function (r) { return /Gigì/.test(r.textContent); })[0];
    if (!ax || !ab || !ao) no("Allenatori: non vedo i nomi come testo («" + T(P).slice(0, 300) + "»)");
    [ax, ab].forEach(function (r) { var e = r.querySelector(".am-emo"); if (!e || e.textContent !== "🙂") no("Allenatori: emoji «" + (e ? e.innerHTML : "—") + "»"); });
    if (!ao.querySelector(".al-fac svg")) no("Allenatori: Gigì non ha il suo gettone");
    v = vero(P); if (v.length) no("Allenatori: " + v.join(" · "));
    note.push("Allenatori " + ar.length + " righe");
    // 5) i record della Mini Asta
    P.SGCuore.schermataAmici("albo");
    if (!await W.aspetta(function () { return q(P, ".alb-scelte") && !q(P, ".alb-lista.carica"); }, 30000)) no("la pagina dei record non arriva");
    var pa = fanta(P).provaAlbo, ora = Date.now(), wk = pa.settimanaDi(ora);
    [["finto-x1", "A", [10, 10, 10, 11, 11]], ["finto-x2", "C", [8, 9, 10, 10, 11]], ["finto-ok", "B", [7, 8, 8, 8, 9]]].forEach(function (z, i) {
      var r = rec(P, wk, z[1], z[2], 4, ora - 5000 - i * 1000), d = BR.pubblici[z[0]];
      d.aRs = r; d.aS = pa.chiave(r, "meno"); d.aSc = pa.chiave(r, "piu"); d.aRw = r; d.aW = r.w * 1e6 + pa.chiave(r, "meno"); d.aWc = r.w * 1e6 + pa.chiave(r, "piu");
    });
    P.SGCuore.schermataAmici("albo");
    if (!await W.aspetta(function () { return qa(P, ".alb-lista .alb-riga").length >= 3; }, 15000)) no("record: le righe non arrivano («" + T(P).slice(0, 300) + "»)");
    await W.dorme(400);
    var lr = qa(P, ".alb-lista .alb-riga"), lx = lr.filter(function (r) { return /Zio<img/.test(r.textContent); })[0], lb = lr.filter(function (r) { return r.textContent.indexOf(NOME_B) >= 0; })[0];
    if (!lx || !lb) no("record: non vedo i nomi come testo: " + lr.map(function (r) { return r.textContent; }).join(" | "));
    [lx, lb].forEach(function (r) { var e = r.querySelector(".am-emo"); if (!e || e.textContent !== "🙂") no("record: emoji «" + (e ? e.innerHTML : "—") + "»"); });
    v = vero(P); if (v.length) no("record: " + v.join(" · "));
    note.push("record " + lr.length + " righe");
    if (W.__xss) no("il codice è stato eseguito " + W.__xss + " volte");
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    return "mai eseguito, nomi come testo, emoji sbagliate = 🙂, i gettoni veri restano: " + note.join(" · ");
  } });

  COPIONE.aggiungi("sx2", { nome: "La saletta: un amico col codice nel nome e nel gettone — solo testo", fai: async function () {
    W.__xss = 0;
    var P = await W.apriTel("Paky", { x: 0, salaSempre: true });
    var S = await A.apriSalaNuova("Paky");
    var X = await W.apriTel("Xss", { hash: "sala=" + S, x: 185, salaSempre: true, profilo: { nome: "Zio<img src=x onerror=\"" + SPIA + "\">", emoji: EMO_X, gettone: { g: 1, e: EMO_X, c: ["x\"><img src=x onerror=\"" + SPIA + "\">", "rosso"] } } });
    if (!await W.aspetta(function () { return ((A.vm(S).membri) || []).length === 2; }, 10000)) no("l'amico non entra nella Sala (" + ((A.vm(S).membri) || []).length + ")");
    await W.dorme(1500);
    var nomi = qa(P, ".sl-targhe .sl-nome").map(function (t) { return t.textContent; }).join(" | ");
    if (!/Zio<img/.test(nomi)) no("saletta: il nome non si vede come testo: «" + nomi + "»");
    [P, X].forEach(function (w, i) { var v = vero(w); if (v.length) no("saletta (" + (i ? "amico" : "Paky") + "): " + v.join(" · ")); });
    if (W.__xss) no("il codice è stato eseguito " + W.__xss + " volte");
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    return "saletta: «" + nomi + "», mai eseguito";
  } });

  COPIONE.aggiungi("sx3", { nome: "Chi ha il profilo legge la scheda del proprietario per uid, non per nome", fai: async function () {
    var BR = W.BR; BR.letteUid = [];
    var vera = { uid: "uid-pap", nome: "IL PAPPONE", ordine: ["quiz"], prova: "vera" };
    var P = await W.apriTel("Giulia", { x: 0, prima: function (w) { w.__uidSchede = { p: "uid-pap", s: "uid-sery" }; w.__schedaUid = function (u) { return Promise.resolve(u === "uid-pap" ? JSON.parse(JSON.stringify(vera)) : null); }; } });
    if (!await W.aspetta(function () { return q(P, ".home") && P.SGCuore; }, 12000)) no("la home non arriva");
    P.SGNube.cercaNome = function (n) { return Promise.resolve({ uid: "finto-copia", nome: n, prova: "copia" }); };
    await W.dorme(5200);   // (la copia di 5 s della prima lettura)
    var sch = await P.SGCuore.schedaDelProprietario();
    if (!sch || sch.prova !== "vera") no("la scheda del proprietario è «" + JSON.stringify(sch) + "» (voluta quella letta per uid)");
    var ss = await P.SGCuore.schedaAiutoFacce();
    if (ss && ss.prova === "copia") no("la scheda di chi fa le facce è stata cercata per nome");
    if (!(BR.letteUid || []).some(function (x) { return /uid-pap/.test(x); })) no("nessuna lettura per uid: " + JSON.stringify(BR.letteUid));
    if (errori(P).length) no("errori: " + errori(P).join(" | "));
    return "per uid: " + JSON.stringify(BR.letteUid) + ", la scheda col nome copiato non conta";
  } });
})();
