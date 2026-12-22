// 🃏 Black Jack, partite intere di controllo (vedi motore.js). conti: mani scelte (Black Jack, raddoppio, dividi, assicurazione, resa, sballo,
//   tutto e zero) giocate insieme da un ospite appena arrivato (412) e da un profilo (360), coi conti scritti nel diario. locale: in 3.
//   due e sei: online; in sei uno ricarica a metà mano e uno esce.
const TIT = "Black Jack";
const tessera = async (M, n) => { await M.dorme(1000); await M.aspetta(([n, t]) => { const x = [].find.call(window.finestra(n).document.querySelectorAll(".tessera"), t0 => (t0.querySelector("h2") || {}).textContent === t); if (x) x.click(); return !!x; }, [n, TIT], 6000, "la tessera"); await M.dorme(900); };
// le mani scelte: [carte nell'ordine in cui escono, cosa si tocca]
const MANI = [
  ["black jack", "A♠ 9♦ K♥ 8♣", []],
  ["raddoppia", "6♠ 6♦ 5♥ 10♣ 10♦ 9♠", ["Raddoppia"]],
  ["dividi", "8♠ 6♣ 8♥ 10♥ 3♦ 10♠ 10♣ K♦", ["Dividi", "Carta", "Stai"]],
  ["assicurato, il banco ha BJ", "10♠ A♥ 9♣ K♣", ["Assicuro"]],
  ["assicurato, il banco non ha BJ, pari", "10♥ A♦ 7♠ 6♠", ["Assicuro", "Stai"]],
  ["resa", "10♦ 10♣ 6♥ 7♦", ["Resa"]],
  ["sballa", "10♣ 10♠ 5♦ 8♠ K♠", ["Carta"]],
  ["tutto e perde", "10♠ 10♥ 8♦ 9♥", ["Stai"]],
  ["500 di prova", "10♦ 7♥ 9♦ 10♥", ["Stai"]]
];
const avvia = async M => M.ev(() => {   // il registro del tavolo di ogni telefono e chi gioca da solo, coi tempi di una persona
  if (window.__BJ0) return; const T0 = Date.now(), B = window.__BJ0 = { righe: [], ultimo: {}, fermo: {}, piano: {}, k: {}, da: {} };
  B.bt = (n, re) => { const w = window.finestra(n), d = w && w.document; return d && [].find.call(d.querySelectorAll(".bj-hero button"), b => b.offsetParent && !b.disabled && re.test(b.textContent.trim())); };
  B.testo = n => { const d = window.finestra(n).document, h = d.querySelector(".bj-hero"), b = d.querySelector(".bjr-matt-nome"), t = d.querySelector(".bj-turno"); return ((t ? t.innerText : "") + " ‖ " + (b ? b.innerText : "") + " ‖ " + (h ? h.innerText : "")).replace(/\s+/g, " "); };
  setInterval(() => { document.querySelectorAll("iframe").forEach(f => { try {
    const n = f.id.slice(4), t = B.testo(n); if (t !== B.ultimo[n] && t.length > 8) { B.ultimo[n] = t; B.righe.push(n.padEnd(8) + " " + t); }
    if (B.fermo[n] || !B.piano[n]) return;
    const x = B.piano[n](n); if (!x) { B.k[n] = null; return; }
    const k = t.replace(/▶\d+|tra \d+/g, "") + x[0].textContent.replace(/\d+$/, "");   // (senza il conto alla rovescia della mano nuova)
     if (B.k[n] !== k) { B.k[n] = k; B.da[n] = Date.now(); return; }
    if (Date.now() - B.da[n] >= x[1]) { B.righe.push(n.padEnd(8) + " 👉 " + x[0].textContent.trim()); B.k[n] = null; x[0].click(); }
  } catch (e) {} }); }, 120);
  // chi segue il consiglio; chi tiene la partita apre la mano nuova
  B.normale = (mani) => { let fatte = {}; return n => { let b;
    if ((b = B.bt(n, /^Punta /))) return [b, 1300]; if ((b = B.bt(n, /^No$/))) return [b, 1200];
    if (B.bt(n, /^Stai$/)) return [window.finestra(n).document.querySelector(".bj-hero .bj-cons:not([disabled])") || B.bt(n, /^Stai$/), 1500];
    if ((b = B.bt(n, /^Nuova mano/))) { const g = window.finestra(n).document.querySelector(".bj-esiti"); const c = B.fatte = B.fatte || {}; c[n] = c[n] || 0; if (c[n] >= mani - 1) return [B.bt(n, /Basta così/), 3000]; return [{ textContent: "Nuova mano", click: () => { c[n]++; B.bt(n, /^Nuova mano/).click(); } }, 2600]; }
    return null; }; };
});
const scarica = async M => { for (const r of await M.ev(() => window.__BJ0.righe.splice(0))) M.scrivi("· " + r); };
// fino alla classifica di tutti i telefoni dati
async function fino(M, tel, durante, max) {
  const t0 = Date.now(); let fatte = 0;
  for (;;) {
    await M.foto("tavolo"); await scarica(M); await M.dorme(900);
    if (durante && fatte < durante.length && await durante[fatte].quando()) { M.scrivi("— " + durante[fatte].nome); await durante[fatte].fai(); fatte++; }
    const fine = await M.ev(tel => tel.every(n => { const w = window.finestra(n); return !w || !w.document.querySelector(".bj-wrap") || /Classifica|Ci sto|Bella partita|si gioca ancora|Rivincita|Rigioca/.test(w.document.body.innerText); }), tel);
    if (fine) break; if (Date.now() - t0 > (max || 420000)) throw new Error("la partita non finisce");
  }
  for (let i = 0; i < 4; i++) { await M.dorme(1000); await M.foto("fine"); } await scarica(M);
  for (const n of tel) M.scrivi("fine " + n + ": " + (await M.testo(n)).slice(0, 500));
}
const prepara = async (M, n, altri) => {
  await M.clicca(n, /Su questo telefono/); await M.dorme(1000); await M.foto("prepara");
  for (let i = 0; i < altri; i++) { await M.ev(n => { const p = window.finestra(n).document.querySelector(".pp-piu"); if (p) p.click(); }, n); await M.dorme(600); await M.clicca(n, /^\s*(Fatto|Aggiungi)\s*$/, ".pp-foglio button"); await M.dorme(300); }
  M.scrivi("prepara " + n + ": " + (await M.testo(n)).slice(0, 500)); await M.foto("prepara-pronti");
};
const via = async (M, n) => { await M.clicca(n, /Si gioca|Comincia|Gioca|Inizia/, ".btn-primario"); };
const online = async (M, primo, nomi, mani, durante) => {
  if (!await M.clicca(primo, /apro io/i)) await M.clicca(primo, /Con gli amici|Online/i, ".modo-grande");
  await M.dorme(900); await M.foto("prima-della-stanza", "A"); M.scrivi("prima della stanza: " + (await M.testo(primo)).slice(0, 500)); await M.clicca(primo, /Apri la stanza/);
  const C = await M.aspetta(n => { const b = window.finestra(n).document.querySelector(".sl-cod b"); return b && /^[A-Z0-9]{4}$/.test(b.textContent) ? b.textContent : null; }, primo, 8000, "il codice"); M.C = C;
  for (let i = 0; i < nomi.length; i++) { const [n, o] = nomi[i]; await M.apri(n, i + 1, Object.assign({ hash: "gioco=blackjack&stanza=" + C }, o)); if (o && o.profilo === false) { await M.dorme(1500); await M.foto("ospite-dal-link"); await M.nomeOspite(n); await M.clicca(n, /Entra|Gioca|▶/, ".bp-come .btn-primario, .bp-gioca"); } await M.dorme(700); }
  await M.dorme(1800); await M.foto("saletta"); await M.aspetta(n => window.clicca(window.finestra(n), /Comincia/), primo, 6000, "«Comincia»");
  const tutti = [primo].concat(nomi.map(x => x[0])); await avvia(M); await M.ev(([t, m]) => t.forEach(n => { window.__BJ0.piano[n] = window.__BJ0.normale(m); }), [tutti, mani]);
  for (let i = 0; i < 4; i++) { await M.dorme(700); await M.foto("si-comincia"); }
  await fino(M, tutti, durante && durante(C));
};
const fase = (M, C) => M.ev(C => { const v = window.COPIONE.aiuti.vm(C) || {}; return { fase: v.fase, turno: (v.giocatori || [])[v.turno] && v.giocatori[v.turno].nome, mano: v.mano, g: (v.giocatori || []).map(g => g.nome + " " + g.fiches + "/" + g.puntata + (g.via ? " via" : "")) }; }, C);
module.exports = { telefoni: 6, carica: ["preferiti/blackjack.js"], giri: {
  conti: async M => {
    await require("./quiz.js").apriDaOspite(M, "Tik", 0, TIT);
    await M.apri("Paky", 1, {}); await tessera(M, "Paky");
    M.scrivi("ospite prima: " + await M.ev(() => window.finestra("Tik").localStorage.getItem("sg-ospite")));
    for (const n of ["Tik", "Paky"]) { await M.ev(([n, l]) => window.COPIONE.aiuti.bjTrucca(window.finestra(n), l), [n, MANI.map(m => m[1]).join(" ").split(" ")]); await prepara(M, n, 0); }
    await avvia(M); for (const n of ["Tik", "Paky"]) await via(M, n);
    await M.ev(MANI => { const B = window.__BJ0; ["Tik", "Paky"].forEach(n => { let m = -1, i = 0;
      B.piano[n] = n => { let b; const giu = (b, ms, f) => [{ textContent: b.textContent, click: () => { f && f(); b.click(); } }, ms];
        if ((b = B.bt(n, /500 di prova/))) return [b, 3500];
        if ((b = B.bt(n, /^Punta /))) { const pr = m + 1; if (/^tutto/.test((MANI[pr] || [""])[0])) b = B.bt(n, /^Tutto/); return giu(b, 1500, () => { m = pr; i = 0; B.righe.push(n + " ===== " + (MANI[m] || ["oltre"])[0]); }); }
        const c = MANI[m] && MANI[m][2][i];
        if (B.bt(n, /^(Stai|Assicuro)$/)) { b = c && B.bt(n, new RegExp("^" + c + "$")); if (b) return giu(b, 1800, () => i++); return [B.bt(n, /^Stai$/) || B.bt(n, /^No$/), 6000]; }
        if ((b = B.bt(n, /^Nuova mano/))) { if (m >= MANI.length - 1) return [B.bt(n, /Basta così/), 3000]; return [b, 2500]; }
        return null; }; }); }, MANI);
    await fino(M, ["Tik", "Paky"]);
    M.scrivi("ospite dopo: " + await M.ev(() => window.finestra("Tik").localStorage.getItem("sg-ospite")));
  },
  locale: async M => {
    await require("./quiz.js").apriDaOspite(M, "Tik", 0, TIT); await prepara(M, "Tik", 2); await M.apri("Paky", 1, {}); await tessera(M, "Paky"); await prepara(M, "Paky", 2);
    await avvia(M); await M.ev(() => ["Tik", "Paky"].forEach(n => { window.__BJ0.piano[n] = window.__BJ0.normale(3); })); for (const n of ["Tik", "Paky"]) await via(M, n); await fino(M, ["Tik", "Paky"]);
  },
  due: async M => { await require("./quiz.js").apriDaOspite(M, "Tik", 0, TIT); await online(M, "Tik", [["Giulia"]], 4); },
  sei: async M => { await M.apri("Paky", 0, {}); await tessera(M, "Paky"); await online(M, "Paky", [["Giulia"], ["Tik", { profilo: false }], ["Mariantonietta B"], ["Luca"], ["Ugo"]], 4, C => [
    { nome: "Luca ricarica a metà mano", quando: async () => { const f = await fase(M, C); return f.fase === "gioca" && f.mano >= 1; }, fai: async () => {
      M.scrivi("prima: " + JSON.stringify(await fase(M, C))); const t = Date.now(); const nw = M.ev(() => { const f = document.getElementById("tel-Luca"), css = f.style.cssText; return window.ricarica("Luca", {}).then(() => { document.getElementById("tel-Luca").style.cssText = css; }); });
      await nw; await M.foto("ricaricato"); await M.aspetta(() => !!window.finestra("Luca").document.querySelector(".bj-wrap"), null, 20000, "Luca di nuovo al tavolo"); M.scrivi("⏱️ Luca di nuovo al tavolo in " + (Date.now() - t) + " ms: " + JSON.stringify(await fase(M, C))); await M.foto("ricaricato-al-tavolo"); } },
    { nome: "Ugo esce a metà mano", quando: async () => { const f = await fase(M, C); return f.fase === "gioca" && f.mano >= 2; }, fai: async () => {
      await M.ev(() => { clearInterval(window.__autoConferma); window.__autoConferma = null; window.__siFermo = true; window.__BJ0.fermo.Ugo = 1; const b = [].find.call(window.finestra("Ugo").document.querySelectorAll("button"), b => b.offsetParent && (/^\s*‹/.test(b.textContent) || b.getAttribute("aria-label") === "Esci")); if (b) b.click(); });
      await M.dorme(700); await M.foto("ugo-esce"); M.scrivi("Ugo ‹: " + (await M.testo("Ugo")).slice(-260)); await M.ev(() => { const b = [].filter.call(window.finestra("Ugo").document.querySelectorAll("button"), b => b.offsetParent && /esco|Esci|mi alzo/i.test(b.textContent)).pop(); if (b) b.click(); });
      await M.dorme(800); await M.foto("ugo-uscito"); M.scrivi("dopo: " + JSON.stringify(await fase(M, C))); } }]); }
} };
