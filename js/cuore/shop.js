/* =========================================================
   PEZZO DEL CUORE — 🛍️ LO SHOP (2 gen 2027)
   Una voce del menu sotto. Il proprietario: «apriamo una categoria shop da mettere sotto»; «non voglio che lo shop sia dentro al
   profilo, è brutto». Solo Speed Coins, mai soldi veri. Dentro, per ora, le voci d'ingresso; il secondo scaffale sarà lo sfondo del
   nome. Avatar, casa e il resto restano fermi. Decisioni: docs/shop.md.
   UNO SCAFFALE IN PIÙ = UNA RIGA IN SCAFFALI (o cuore.scaffaliShop.push({...}) da un altro pezzo del cuore):
   { id, nome, sotto (la scritta piccola della linguetta), si() si vede?, disegna(corpo, S) riempie il suo pezzo }.
   S = { rifai() riapre lo Shop su questo scaffale (dopo una pagina sua o il salvataggio del profilo), soldi() aggiorna le monete in alto }.
   Con uno scaffale solo c'è il suo titolo; da due in su le linguette in alto, come nella Classifica.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore; if (!cuore) return;
  var el = cuore.el, svuota = cuore.svuota, cifre = cuore.cifre;
  var SHOP = true;   // false = la voce del menu sparisce
  var SCAFFALI = [
    { id: "voci", nome: "Voci d'ingresso", sotto: "In saletta", si: function () { return !!(cuore.voci && cuore.voci.acceso()); },
      disegna: function (corpo, S) { cuore.voci.shop({ dentro: corpo, rifai: S.rifai, soldi: S.soldi }); } }
  ];
  function visibili() { return SCAFFALI.filter(function (z) { return !z.si || z.si(); }); }
  function shopAperto() { return SHOP && visibili().length > 0; }
  function profilo() { try { return (window.SGNube && SGNube.profilo && SGNube.profilo()) || null; } catch (e) { return null; } }
  // le monete: del profilo, o quelle che l'ospite ha sul telefono
  function monete() { var p = profilo(); if (p) return +p.coins || 0; try { return +(SGNube.progressione() || {}).coins || 0; } catch (e) { return 0; } }

  function schermataShop(quale) {
    var vedo = visibili(); if (!shopAperto()) return cuore.schermataHome();
    var ora = vedo.filter(function (z) { return z.id === quale; })[0] || vedo[0];
    stile();
    var s = cuore.schermata({ titolo: "Shop", indietro: cuore.tornaHome }); s._menu = "shop"; s.classList.add("sh-pagina");
    var tt = s.querySelector(".testa h1"); tt.parentNode.parentNode.insertBefore(el("span", { class: "emo sh-ico", "data-e": "borsa", "aria-hidden": "true" }), tt.parentNode);   // (la borsa a linea, la stessa del menu)
    var num = el("b"), sal = el("span", { class: "sh-soldi" }, [ el("span", { class: "emo", "data-e": "🪙", text: "🪙" }), num ]);
    s.querySelector(".testa").appendChild(sal);
    function soldi() { var n = monete(); num.textContent = cifre(n); sal.setAttribute("aria-label", "Hai " + cifre(n) + " Speed Coins"); }
    soldi();
    if (!profilo() && cuore.salvaOspite) {   // 👤 l'ospite: cosa può fare adesso e cosa col profilo
      s._contenuto.appendChild(el("div", { class: "sh-ospite" }, [
        el("span", { text: "Da ospite usi le cose gratis. Per comprare e tenere le Speed Coins salva il profilo." }),
        el("button", { class: "btn btn-primario", text: "Salva il profilo", onclick: function () { zitto(); var t = function () { schermataShop(ora.id); }; cuore.salvaOspite(t, t); } })
      ]));
    }
    var tasti = {}, corpo = el("div", { class: "sh-scaffale" });
    if (vedo.length > 1) {
      var fila = el("div", { class: "am-schede cl-sezioni", role: "group" });
      vedo.forEach(function (z) {
        tasti[z.id] = el("button", { class: "am-tab", onclick: function () { if (z !== ora) { zitto(); apri(z); } } }, [ el("span", { text: z.nome }), z.sotto ? el("small", { text: z.sotto }) : null ]);
        fila.appendChild(tasti[z.id]);
      });
      s._contenuto.appendChild(fila);
    }
    s._contenuto.appendChild(corpo);
    function apri(z) {   // (si rifà solo lo scaffale, mai la pagina)
      ora = z; Object.keys(tasti).forEach(function (k) { tasti[k].classList.toggle("attiva", k === z.id); tasti[k].setAttribute("aria-pressed", k === z.id ? "true" : "false"); });
      svuota(corpo);
      if (vedo.length < 2) corpo.appendChild(el("h2", { class: "sh-titolo", text: z.nome }));
      z.disegna(corpo, { rifai: function () { schermataShop(z.id); }, soldi: soldi });
    }
    apri(ora);
    // chi se ne va (‹ o un'altra voce del menu) non si porta dietro la voce che sta suonando
    s.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".testa, .menu-sotto")) zitto(); }, true);
    cuore.mostra(s);
  }
  function zitto() { if (cuore.voci && cuore.voci.zitto) cuore.voci.zitto(); }

  function stile() {
    if (document.getElementById("sh-stile")) return;
    var st = document.createElement("style"); st.id = "sh-stile";
    st.textContent = [
      ".sh-pagina .testa h1{ font-size:1.6rem; } .sh-pagina .testa .sh-ico{ font-size:1.8rem; }",
      ".sh-soldi{ margin-left:auto; flex:none; display:inline-flex; align-items:center; gap:6px; min-height:36px; padding:0 13px; border-radius:99px; background:var(--o-carta); box-shadow:inset 0 0 0 1px var(--o-filo); color:var(--n-monete); font-size:.95rem; font-variant-numeric:tabular-nums; --ic:var(--n-monete); }",
      ".sh-titolo{ margin:0 0 4px; font-size:1.1rem; font-weight:800; line-height:1.25; color:var(--o-testo); }",
      ".sh-ospite{ display:flex; align-items:center; gap:12px; margin:0 0 14px; padding:10px 12px; border-radius:16px; background:var(--o-crema); box-shadow:inset 0 0 0 1px rgba(224,34,90,.45); font-size:.82rem; line-height:1.35; color:var(--o-testo); }",
      ".sh-ospite > span{ flex:1; min-width:0; } .oro .sh-ospite .btn{ flex:none; width:auto; min-height:44px; padding:0 14px; font-size:.86rem; }"
    ].join("\n");
    document.head.appendChild(st);
  }

  // ---- al cuore ----
  cuore.schermataShop = schermataShop; cuore.shopAperto = shopAperto; cuore.scaffaliShop = SCAFFALI;
})();
