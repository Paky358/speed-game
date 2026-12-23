// 👋 (24 dic 2026) Si carica DOPO le prove di un gioco: da qui in poi il telefono «Paky» (chi ospita) arriva come ospite nuovo,
// senza profilo: scrive il nome in «Come ti chiami?» e tocca «▶ Gioca». Le prove del gioco non cambiano (es. muro/muro.js, mu1).
// Un altro nome per vedere i nomi lunghi: window.__nomeOspite = "Frisbee Pigrone" (solo per le prove che non cercano «Paky»).
(function () {
  var W = window, prima = W.apriTel;
  if (prima.__ospite) return;
  W.apriTel = async function (nome, o) {
    if (nome !== "Paky" || (o && "profilo" in o) || (W.finestra("Paky") && o && o.ricarica)) return prima.apply(this, arguments);
    var w = await prima.call(this, nome, Object.assign({}, o, { profilo: false }));
    var c = await W.aspetta(function () { w = W.finestra(nome); return w && w.document.querySelector(".bp-ing-nome"); }, 8000);
    if (!c) return w;   // (dopo una ricarica il nome c'è già)
    c.value = W.__nomeOspite || nome; c.dispatchEvent(new w.Event("input", { bubbles: true }));
    await W.dorme(200); W.clicca(w, /Gioca/, ".bp-gioca"); await W.dorme(900);
    return w;
  };
  W.apriTel.__ospite = true;
})();
